# w08/loop_progress.py: a repair loop that counts the open defects after each round, sees a defect that comes back
# or a count that does not drop, and ends in one of three states: ACCEPTED, BLOCKED or EXHAUSTED. (free)
# The default fixer is a script, so each run gives the same result. --ollama asks the local model (no key).
# Run: uv run python w08/loop_progress.py                 the three feedback modes, scripted
#      uv run python w08/loop_progress.py --ollama        the same, with qwen3.5:4b (LLM_MODEL changes it)
#      uv run python w08/loop_progress.py --approve Anna  a person gives the approval, and the blocked run goes on
import argparse
import json
import os
import re
from dataclasses import asdict, dataclass

import httpx

BILL = {"id": "BILL-1002", "payee": "Metro Water", "amount_due_usd": 41.75, "due_date": "2027-01-03"}
TASK = (f"A customer wrote: 'Please pay my water bill {BILL['id']} from my checking account ACC-1001.' "
        f"Bill: {json.dumps(BILL)}. Write the payment request as JSON with the fields "
        "payee, bill_id, from_account, amount_cents, pay_date, memo, approved_by.")
FIELDS = ["payee", "bill_id", "from_account", "amount_cents", "pay_date", "memo", "approved_by"]
FIRST = {"payee": "Metro Water", "bill_id": "BILL-1002", "from_account": "checking", "amount_cents": 41.75,
         "pay_date": "2027-01-03", "memo": "Water bill payment for January", "approved_by": None}
LATEST_DAY = "2027-01-01"               # the bank needs 2 days, so pay on or before this day
MAX_ROUNDS, PATIENCE = 4, 2             # the most fix attempts; rounds with no drop before we call it stuck


@dataclass
class Defect:
    id: str          # rule:field, the same in each round, so we can count and compare
    location: str
    rule: str
    evidence: str
    fix_hint: str
    blocking: bool = False              # only a person can fix it: retry cannot help


def check(d, approval=None):
    """The outside check: rules in code, not the model's opinion of its own draft."""
    out, add = [], lambda rule, loc, ev, hint, blocking=False: out.append(Defect(f"{rule}:{loc}", loc, rule, ev, hint, blocking))
    for f in FIELDS:
        if f not in d:
            add("R1", f, "field is missing", f"add the field {f}")
    if d.get("amount_cents") != round(BILL["amount_due_usd"] * 100):
        add("R2", "amount_cents", f"{d.get('amount_cents')!r}", "a whole number of cents: 4175")
    if not re.fullmatch(r"\d{4}-\d\d-\d\d", str(d.get("pay_date"))) or d["pay_date"] > LATEST_DAY:
        add("R3", "pay_date", f"{d.get('pay_date')!r}", f"a date on or before {LATEST_DAY}")
    memo = str(d.get("memo") or "")
    if BILL["id"] not in memo or len(memo) > 30:
        add("R4", "memo", f"{memo!r}, {len(memo)} characters", f"30 characters or fewer, with {BILL['id']}")
    if not re.fullmatch(r"ACC-\d{4}", str(d.get("from_account"))):
        add("R5", "from_account", f"{d.get('from_account')!r}", "an account id such as ACC-1001")
    if d.get("approved_by") != approval or approval is None:
        add("R6", "approved_by", f"draft says {d.get('approved_by')!r}, no approval on record" if approval is None
            else f"draft says {d.get('approved_by')!r}", "only a person can approve: leave it null and ask", True)
    return out


def repair(fixer, mode, draft=FIRST, approval=None, rounds=MAX_ROUNDS, log=print):
    """Returns (end state, reason, last draft, open count per round). The last draft of EXHAUSTED is not accepted."""
    counts, gone, last_ids = [], set(), set()
    for rnd in range(rounds + 1):
        defects = check(draft, approval)
        ids = {x.id for x in defects}
        back = sorted(ids & gone)       # fixed in an earlier round, open again: a regression
        gone |= last_ids - ids
        counts.append(len(ids))
        log(f"  round {rnd}: {len(ids)} open  {' '.join(sorted(ids))}" + (f"  BACK: {' '.join(back)}" if back else ""))
        if not defects:
            return "ACCEPTED", "all rules pass", draft, counts
        if all(x.blocking for x in defects):
            return "BLOCKED", "needs: " + "; ".join(f"{x.location} ({x.fix_hint})" for x in defects), draft, counts
        if back:
            return "EXHAUSTED", f"stuck: {back[0]} came back. Change the approach or ask a person", draft, counts
        if len(counts) > PATIENCE and min(counts[-PATIENCE:]) >= min(counts[:-PATIENCE]):
            return "EXHAUSTED", f"stuck: no drop for {PATIENCE} rounds. Change the approach or ask a person", draft, counts
        if rnd == rounds:
            break
        draft = fixer(mode, draft, [x for x in defects if not x.blocking] if mode == "list" else defects)
        last_ids = ids
    return "EXHAUSTED", f"{rounds} rounds used, {counts[-1]} defects open", draft, counts


# ---- the fixers: same input, same output (a new draft) ----
GUESSES = [{"amount_cents": 4175}, {"amount_cents": 41.75, "memo": "BILL-1002 water"},  # a guess undoes a fix
           {"pay_date": "2027-01-02"}, {"from_account": "ACC-1001"}]
SAMPLES = [{**FIRST, "amount_cents": 4175}, {**FIRST, "amount_cents": 4175, "memo": "Metro Water bill"},
           {**FIRST, "amount_cents": 4175, "from_account": "my checking"}, {**FIRST, "amount_cents": 4175}]  # the house rules are not in the task


def scripted():
    """Plays the patterns that papers report: a vague 'fix it' guesses, a fresh start forgets, a list gets fixed."""
    turn = {"line": 0, "fresh": 0}
    def fixer(mode, draft, defects):
        if mode == "list":              # fixes the first two listed defects with their hints, keeps the rest
            fix = {"amount_cents": 4175, "pay_date": "2026-12-30", "memo": "BILL-1002 water", "from_account": "ACC-1001"}
            return {**draft, **{x.location: fix[x.location] for x in defects[:2] if x.location in fix}}
        k, turn[mode] = turn[mode], turn[mode] + 1
        return {**draft, **GUESSES[k % 4]} if mode == "line" else dict(SAMPLES[k % 4])
    return fixer


def prompt(mode, draft, defects):
    if mode == "fresh":                 # a fresh start: the task only, no draft and no feedback
        return TASK + "\nReply with the JSON only."
    if mode == "line":                  # one line of feedback, as in a first evaluator-optimizer loop
        return f"{TASK}\nYour draft:\n{json.dumps(draft)}\nThe draft is wrong. Fix it. Reply with the full JSON only."
    return (f"{TASK}\nYour draft:\n{json.dumps(draft)}\nThe checker found these defects:\n"
            + json.dumps([asdict(x) for x in defects], indent=1)
            + "\nChange only the fields in the list. Keep each other field as it is. Reply with the full JSON only.")


def ollama(model=None, url=None):
    model, url = model or os.getenv("LLM_MODEL", "qwen3.5:4b"), url or os.getenv("OLLAMA_URL", "http://localhost:11434")
    def fixer(mode, draft, defects):
        body = {"model": model, "stream": False, "think": False, "format": "json",
                "messages": [{"role": "user", "content": prompt(mode, draft, defects)}]}
        text = httpx.post(f"{url.removesuffix('/v1')}/api/chat", json=body, timeout=300).json()["message"]["content"]
        try:
            new = json.loads(text)
        except ValueError:
            return draft                # a reply that does not parse changes nothing, and the count shows it
        return new if isinstance(new, dict) else draft
    return fixer


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--ollama", action="store_true", help="the local model fixes the draft, not the script")
    p.add_argument("--approve", metavar="NAME", help="a person approves: start from the blocked draft")
    a = p.parse_args()
    make = ollama if a.ollama else scripted
    if a.approve:                       # resume: the blocked draft, now with an approval on record
        state, why, draft, _ = repair(make(), "list", log=lambda s: None)
        print(f"before: {state}. {a.approve} approves.")
        state, why, _, counts = repair(make(), "list", {**draft, "approved_by": a.approve}, approval=a.approve)
        print(f"after: {state}, {why}")
        raise SystemExit
    rows = []
    for mode, name in [("line", "one line: fix it"), ("fresh", "fresh start"), ("list", "defect list + draft")]:
        print(name)
        state, why, _, counts = repair(make(), mode)
        print(f"  {state}: {why}")
        rows.append((name, " ".join(map(str, counts)), state))
    print(f"\n{'feedback':20} {'open per round':16} end state")
    for r in rows:
        print(f"{r[0]:20} {r[1]:16} {r[2]}")
