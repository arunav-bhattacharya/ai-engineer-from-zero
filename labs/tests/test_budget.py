# tests/test_budget.py
"""One spend cap for the whole app, shared by two workers, with a fixed clock and recording fakes.
No key, no network. Run from the repo root: uv run pytest tests/test_budget.py -q
"""
import json
import threading
from datetime import datetime, timezone
from types import SimpleNamespace

import anthropic
import pytest

from helper import agent, fakedata, guard, intent, main, spend, trace

MARCH = datetime(2030, 3, 10, tzinfo=timezone.utc).timestamp()      # a fixed clock, inside one month
APRIL = datetime(2030, 4, 1, tzinfo=timezone.utc).timestamp()


@pytest.fixture
def path(tmp_path):
    return str(tmp_path / "budget.db")


def worker(path, cap=1.00, clock=MARCH):
    """One worker process: its own Budget object and its own connections, on the shared file."""
    return spend.Budget(path, cap, clock=lambda: clock)


def test_two_workers_never_spend_past_the_cap_together(path):
    a, b = worker(path), worker(path)
    start, wins = threading.Barrier(2), []

    def run(budget):
        start.wait(timeout=10)
        for _ in range(5):                            # each tries $0.30 five times: $3.00 asked, $1.00 allowed
            ticket = budget.reserve(0.30)
            if ticket:
                wins.append(ticket)
    threads = [threading.Thread(target=run, args=(w,)) for w in (a, b)]
    for t in threads:
        t.start()
    for t in threads:
        t.join(timeout=30)
    assert len(wins) == 3 and a.spent() == b.spent() == pytest.approx(0.90)


def test_settle_replaces_the_worst_case_with_the_real_cost(path):
    a = worker(path)
    ticket = a.reserve(0.60)
    assert not worker(path).reserve(0.60)             # the other worker sees the hold at once
    a.settle(ticket, 0.10)                            # the call cost less than its worst case
    assert worker(path).reserve(0.60) and a.spent() == pytest.approx(0.70)


def test_a_restart_keeps_the_spend_and_a_new_month_starts_fresh(path):
    worker(path).reserve(0.80)                        # then the worker dies before it settles
    again = worker(path)                              # a restart: a new process on the same file
    assert again.spent() == pytest.approx(0.80)       # an open hold still counts: over, never under
    assert not again.reserve(0.30)
    assert worker(path, clock=APRIL).reserve(0.30)    # the next month has its own row


def test_alerts_are_separate_from_enforcement(path):
    a, b = worker(path), worker(path)
    a.reserve(0.55)
    assert a.alerts() == [0.5] and b.alerts() == []   # each threshold is recorded once, by one worker
    b.reserve(0.45)
    assert b.alerts() == [0.8, 1.0] and a.alerts() == []
    assert not a.reserve(0.01)                        # the cap refuses; the alerts only report


def text_block(text):
    return SimpleNamespace(type="text", text=text)


class FakeAnthropic:
    """A recording fake: it keeps every request and plays replies in order."""
    requests, script = [], []

    def __init__(self, **_):
        self.messages = self

    def create(self, **kwargs):
        FakeAnthropic.requests.append(kwargs)
        return FakeAnthropic.script.pop(0)


def use_paid_claude(monkeypatch):
    """These tests play Claude replies, the learner's paid choice. The default is the local model."""
    import llm
    from helper import agent, guard
    for mod, name, value in ((agent, "PROVIDER", "claude"), (agent, "MODEL", "claude-haiku-5-5"),
                             (guard, "SCREEN_PROVIDER", "claude"), (guard, "SCREEN_MODEL", "claude-haiku-5-5"),
                             (llm, "api_key", lambda provider: "fake-test-value")):
        monkeypatch.setattr(mod, name, value)


@pytest.fixture
def app(tmp_path, monkeypatch):
    monkeypatch.setattr(trace, "TRACE_FILE", str(tmp_path / "traces.jsonl"))
    monkeypatch.setattr(fakedata, "DB_PATH", str(tmp_path / "helper.db"))
    fakedata.build()
    guard._recent.clear()
    FakeAnthropic.requests, FakeAnthropic.script = [], []
    monkeypatch.setattr(anthropic, "Anthropic", FakeAnthropic)
    monkeypatch.setattr(intent, "chat", lambda messages, **kw: "account")      # the local router: free
    monkeypatch.setattr(spend, "BUDGET_DB", str(tmp_path / "budget.db"))
    use_paid_claude(monkeypatch)
    return tmp_path


def test_an_exhausted_budget_refuses_new_paid_calls(app, monkeypatch):
    monkeypatch.setattr(spend, "CAP_USD", 0.0)       # the month is used up
    out = main.handle("What do I owe City Power?", "u-100")
    assert out["guard"] == "budget" and out["answer"] == guard.MESSAGES["budget"]
    assert FakeAnthropic.requests == []              # no paid call started


def test_the_agent_stops_when_the_budget_runs_out_mid_turn(app, monkeypatch):
    monkeypatch.setattr(spend, "CAP_USD", 0.001)    # room for the screen, not for an agent call
    FakeAnthropic.script = [SimpleNamespace(content=[text_block('{"injection_suspected": false}')],
                                            stop_reason="end_turn", usage=SimpleNamespace(input_tokens=200,
                                                                                         output_tokens=5))]
    out = main.handle("What do I owe City Power?", "u-100")
    assert len(FakeAnthropic.requests) == 1 and out["answer"] == spend.MESSAGE
    assert out["note"] == "over budget"
    assert spend.shared().spent() == pytest.approx((200 * 0.10 + 5 * 0.50) / 1_000_000)   # settled to the real cost


def test_a_budget_alert_is_written_and_a_broken_alert_never_stops_a_turn(app, monkeypatch):
    monkeypatch.setattr(spend, "CAP_USD", 1.00)
    monkeypatch.setattr(intent, "chat", lambda messages, **kw: "other")        # no paid call in these turns
    spend.shared().reserve(0.85)                     # another worker has spent most of the month
    main.handle("Write me a poem", "u-100")          # a free turn: the alerts come after it
    rows = [json.loads(line) for line in (app / "traces.jsonl").read_text().splitlines()]
    assert [r["level"] for r in rows if r.get("route") == "budget_alert"] == [0.5, 0.8]

    def broken(self):
        raise OSError("the alert channel is down")
    monkeypatch.setattr(spend.Budget, "alerts", broken)
    guard._recent.clear()
    assert main.handle("Write me a poem", "u-100")["route"] == "other"      # the turn still answers


def test_a_model_with_no_price_fails_closed(app, monkeypatch):
    monkeypatch.setattr(agent, "MODEL", "claude-new-model")                 # not in budget.PRICES
    monkeypatch.setattr(guard, "SCREEN_MODEL", "claude-new-model")
    out = main.handle("What do I owe City Power?", "u-100")
    assert out["guard"] == "budget" and FakeAnthropic.requests == []
