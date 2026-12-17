# helper/spend.py
"""What a turn really cost, and one spend cap for the whole app.
report(): every model call in the trace, priced with the example prices of helper/budget.py. The screen,
each retry and each repair attempt is its own call, so none of them hides from the report.
Budget: a monthly cap shared by every worker through one SQLite file. A paid call reserves its worst case
first and settles to its real cost after. When the cap is used up, no new paid call starts.
Imported by helper/main.py, helper/guard.py and helper/agent.py.
"""
import os
import sqlite3
import time
from contextlib import closing, contextmanager
from pathlib import Path

import llm
from helper.budget import PRICES

FREE = {"recorded", llm.MODELS["lmstudio"]}   # the offline fake provider of helper/agent.py; the local model in LM Studio
_BY_MODEL = {name.split(" ")[0]: price for name, price in PRICES.items()}   # "qwen3.5:4b (local)" -> qwen3.5:4b


def price(model):
    """(dollars per million tokens in, out), or None when the price is unknown."""
    return (0.0, 0.0) if model in FREE else _BY_MODEL.get(model)


def report(calls):
    """calls: one dict per model call, from trace.calls(). A failed call (no reply) counts, at no price.
    cost_usd is None, shown as unknown, when a call that got a reply has no price or no token counts."""
    done = [c for c in calls if not c["failed"]]
    tokens_in = sum(c["tokens_in"] or 0 for c in done)
    tokens_out = sum(c["tokens_out"] or 0 for c in done)
    dollars = 0.0
    for c in done:
        p = price(c["model"])
        if p == (0.0, 0.0):
            continue                      # a local or recorded model: free, with or without token counts
        if p is None or c["tokens_in"] is None or c["tokens_out"] is None:
            dollars = None
            break
        dollars += (c["tokens_in"] * p[0] + c["tokens_out"] * p[1]) / 1_000_000
    return {"calls": len(calls), "failed_calls": len(calls) - len(done), "tokens_in": tokens_in,
            "tokens_out": tokens_out, "cost_usd": "unknown" if dollars is None else round(dollars, 8)}


# The app budget. A file on one disk is enough for two workers on one machine. Cloud Run's disk lives in
# memory, so a new instance starts at zero there: use a shared store (Redis, Postgres) for many instances,
# and keep the spend limit in each provider's console as the last line.
BUDGET_DB = os.getenv("HELPER_BUDGET_DB", str(Path(__file__).parent / "data" / "budget.db"))
CAP_USD = float(os.getenv("HELPER_BUDGET_USD", "5"))   # dollars a month, for the whole app
ALERTS = (0.5, 0.8, 1.0)                  # notify at 50%, 80% and 100% of the cap
NANO = 1_000_000_000                      # money in integer nanodollars: no float sums
MESSAGE = "The helper has used its model budget for this month. Please try again later."
SCHEMA = """CREATE TABLE IF NOT EXISTS spend (period TEXT PRIMARY KEY, nano INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS alerts (period TEXT, level REAL, PRIMARY KEY (period, level));"""


class OverBudget(RuntimeError):
    """No new paid call: the cap is used up, or the model has no price, so its cost is unknown."""


class Budget:
    """One monthly cap for the whole app. Enforcement and notification are separate on purpose:
    reserve() and settle() decide if a paid call may start, and they never send anything.
    alerts() records each threshold that the spend has crossed, once, and it never blocks a call."""

    def __init__(self, path, cap_usd, clock=time.time):
        self.path, self.cap, self.clock = path, round(cap_usd * NANO), clock
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        with closing(self._connect()) as conn:
            conn.executescript(SCHEMA)

    def _connect(self):
        return sqlite3.connect(self.path, timeout=10, isolation_level=None)   # each statement commits by itself

    def period(self):
        return time.strftime("%Y-%m", time.gmtime(self.clock()))

    def reserve(self, dollars):
        """Hold the worst case of one call. Returns a ticket for settle(), or None when the cap would pass.
        One UPDATE checks and adds, so two workers can never both take the last dollar."""
        period, nano = self.period(), round(dollars * NANO)
        with closing(self._connect()) as conn:
            conn.execute("INSERT OR IGNORE INTO spend VALUES (?, 0)", (period,))
            ok = conn.execute("UPDATE spend SET nano = nano + ? WHERE period = ? AND nano + ? <= ?",
                              (nano, period, nano, self.cap)).rowcount
        return (period, nano) if ok else None

    def settle(self, ticket, dollars):
        """Swap the held worst case for the real cost. A worker that dies before this keeps its hold:
        the count can run high until the month ends, but never low."""
        period, nano = ticket
        with closing(self._connect()) as conn:
            conn.execute("UPDATE spend SET nano = nano - ? + ? WHERE period = ?", (nano, round(dollars * NANO), period))

    def spent(self):
        with closing(self._connect()) as conn:
            row = conn.execute("SELECT nano FROM spend WHERE period = ?", (self.period(),)).fetchone()
        return (row[0] if row else 0) / NANO

    def alerts(self):
        """The thresholds crossed since the last call, each one once for all workers. Send them anywhere."""
        period, used, new = self.period(), self.spent() * NANO, []
        with closing(self._connect()) as conn:
            for level in ALERTS:
                if self.cap and used >= level * self.cap and conn.execute(
                        "INSERT OR IGNORE INTO alerts VALUES (?, ?)", (period, level)).rowcount:
                    new.append(level)
        return new


_shared = {}


def shared():
    """The app's budget, read from HELPER_BUDGET_DB and HELPER_BUDGET_USD."""
    key = (BUDGET_DB, CAP_USD)
    if key not in _shared:
        _shared[key] = Budget(*key)
    return _shared[key]


@contextmanager
def paid_call(model, prompt_chars, max_tokens):
    """Wrap one paid model call: with spend.paid_call(model, chars, max_tokens) as bill: ...; bill(tokens_in, tokens_out)
    It reserves the worst case first (about 3 characters a token in, every output token used), then settles to
    the real tokens. A call that fails before a reply settles at zero. A free model reserves nothing."""
    p = price(model)
    if p == (0.0, 0.0):
        yield lambda tokens_in, tokens_out: None
        return
    if p is None:
        raise OverBudget(f"no price for {model}: add it to PRICES in helper/budget.py")
    budget, real = shared(), [0.0]
    ticket = budget.reserve((prompt_chars / 3 * p[0] + max_tokens * p[1]) / 1_000_000)
    if ticket is None:
        raise OverBudget(MESSAGE)
    try:
        yield lambda tokens_in, tokens_out: real.__setitem__(0, (tokens_in * p[0] + tokens_out * p[1]) / 1_000_000)
    finally:
        budget.settle(ticket, real[0])
