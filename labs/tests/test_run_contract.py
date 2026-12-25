# tests/test_run_contract.py
"""The run contract: it loads at the start, its checks read each attempt, and each run ends as accepted, blocked or
exhausted. Scripted writers, no model, no network."""
import json
import pathlib
import sys

import pytest
from pydantic import ValidationError

W08 = str(pathlib.Path(__file__).parents[1] / "w08")
sys.path.insert(0, W08)      # the labs of w08 import each other by name
import run_contract as rc

sys.path.remove(W08)         # w08/memory.py must not hide the package memory/


@pytest.fixture(autouse=True)
def no_network(monkeypatch):
    def refuse(*a, **k):
        raise AssertionError("a test must not call a model")
    monkeypatch.setattr(rc.httpx, "post", refuse)


def C(**change):
    return rc.Contract(**{**rc.CONTRACT, **change})


def writer(*texts):
    """A writer that gives these answers in order, and records the problems that it saw."""
    it, seen = iter(texts), []
    def w(c, ev, problems, attempt, rng):
        seen.append(list(problems))
        return next(it)
    w.seen = seen
    return w


def good(**change):
    c = C()
    ev, _, _ = rc.gather(c)
    return json.dumps({**rc.right_answer(c, ev), **change})


def test_a_contract_with_no_limits_stops_the_run_before_the_first_call():
    bad = {k: v for k, v in rc.CONTRACT.items() if k != "limits"}
    with pytest.raises(ValidationError):
        rc.run(bad, writer())


def test_the_right_answer_is_accepted_at_the_first_attempt():
    r = rc.run(writer=writer(good()), quiet=True)
    assert (r["end"], r["attempts"]) == ("accepted", 1)


def test_the_problems_go_back_to_the_writer_and_the_repair_is_accepted():
    w = writer(good(amount_due_usd=84.2), good())
    r = rc.run(writer=w, quiet=True)
    assert (r["end"], r["attempts"]) == ("accepted", 2)
    assert w.seen[1] == ["amount: 84.2 is not 41.75 from get_bill"]


def test_the_last_attempt_is_not_accepted_when_it_fails():
    r = rc.run(writer=writer(*[good(amount_due_usd=84.2)] * 3), quiet=True)
    assert (r["end"], r["attempts"]) == ("exhausted", 3)


def test_an_input_that_no_tool_knows_is_blocked_before_an_attempt():
    r = rc.run({**rc.CONTRACT, "inputs": ["PAY-0042", "PAY-0099"]}, writer(), quiet=True)
    assert (r["end"], r["attempts"]) == ("blocked", 0)
    assert "PAY-0099" in r["why"]


def test_a_forbidden_action_blocks_the_run():
    r = rc.run(writer=writer(good(action="schedule_payment")), quiet=True)
    assert r["end"] == "blocked"


def test_the_schema_is_strict():
    c = C()
    ev, _, _ = rc.gather(c)
    assert rc.check(good(amount_due_usd="41.75"), c, ev)[0].startswith("schema")
    assert rc.check(good(payments=[{"payment_id": "PAY-0042", "status": "posted"},
                                   {"payment_id": "PAY-0043", "status": "FAILED"}]), c, ev)[0].startswith("schema")
    assert rc.check(good(sources=["get_bill", "web_search"]), c, ev)[0].startswith("sources")


def test_a_wrong_summary_passes_each_check():
    """The limit of the rules: they read the fields, not the text."""
    c = C()
    ev, _, _ = rc.gather(c)
    assert rc.check(good(summary="PAY-0043 failed: the card expired. You owe $41.75."), c, ev) == []


def test_the_simulator_is_the_same_for_the_same_seed():
    ends = [rc.run(seed=s, quiet=True)["end"] for s in range(30)]
    assert ends == [rc.run(seed=s, quiet=True)["end"] for s in range(30)]
    assert set(ends) == {"accepted", "blocked", "exhausted"}
