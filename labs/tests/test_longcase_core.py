# tests/test_longcase_core.py
"""The case set, the contract, the harness and the checker of longcase/. A scripted model, no network, no Ollama."""
import json
import time

import pytest

from longcase import harness, labelled
from longcase.agent import Reply, start
from longcase.cases import KEPT_BACK, SPECS, WORK, build, tool_for
from longcase.checker import check, evidence
from longcase.contract import letter_problems, parse, solved
from longcase.labelled import ADD, DIS, PAY
from longcase.repair import progress, repair
from longcase.score import kind
from longcase.wish import check_wish

LETTERS = {"new_payment": PAY, "add_account": ADD, "open_dispute": DIS}


def right_report(case):
    t = case["truth"]
    return {**t, "letter": LETTERS[t["action"]].format(**t)}


def right_wish(case_id):
    _, _, _, _, ask_day, ask_account, dispute, _ = SPECS[case_id]
    return {"unknown_payment": dispute, "day": ask_day and f"2027-01-{ask_day:02}", "account": ask_account}


def script(*replies):
    """A model that gives these replies in order. A reply is a text, a dict (sent as JSON) or a list of tool calls."""
    it, seen = iter(replies), []

    def model(messages, tools=None, schema=None):
        seen.append({"messages": json.loads(json.dumps(messages)), "tools": tools})
        r = next(it)
        return Reply("", r, 100) if isinstance(r, list) else Reply(r if isinstance(r, str) else json.dumps(r), [], 100)
    model.seen = seen
    return model


@pytest.fixture(autouse=True)
def states(tmp_path, monkeypatch):
    monkeypatch.setattr(harness, "STATES", tmp_path)


def test_the_case_set():
    assert (len(WORK), len(KEPT_BACK)) == (12, 8) and build("C-02") == build("C-02")
    t = build("C-02")["truth"]           # salary on 12 January, due on 8 January: a late fee
    assert (t["pay_date"], t["late_fee_usd"], t["total_usd"]) == ("2027-01-12", 30, 162.1)
    assert build("C-10")["truth"]["action"] == "open_dispute" and build("C-11")["truth"] is None


@pytest.mark.parametrize("case_id", SPECS)
def test_the_right_report_is_solved_and_has_no_defect(case_id):
    case = build(case_id)
    ev = evidence(case, tool_for(case))
    if case["truth"] is None:
        assert ev is None and solved(case, "blocked", None) and not solved(case, "accepted", {})
        return
    r = right_report(case)
    assert solved(case, "accepted", r) and check(r, ev) == [] and check_wish(r, ev, right_wish(case_id)) == []
    assert not solved(case, "accepted", {**r, "total_usd": 1}) and not solved(case, "exhausted", r)


def test_three_kinds_of_end():
    case = build("C-01")
    assert kind(case, "accepted", right_report(case)) == "solved"
    assert kind(case, "blocked", None) == "wrong out" and kind(case, "exhausted", None) == "stopped"


def test_a_letter_must_agree_with_its_own_report():
    r = right_report(build("C-01"))
    assert letter_problems(r) == []
    assert "money moved" in letter_problems({**r, "letter": r["letter"] + " We have scheduled it."})[0]
    assert "$99.00" in letter_problems({**r, "letter": r["letter"] + " Or pay $99."})[0]


def test_parse_takes_a_code_fence_and_refuses_text():
    assert parse('```json\n{"a": 1}\n```') == {"a": 1} and parse("no JSON here") is None and parse("") is None


def test_the_harness_stops_repeats_and_takes_the_tools_away():
    case, call = build("C-01"), [("get_payment", {"payment_id": "PAY-301"})]
    model = script(call, call, call, right_report(case))
    s = harness.run(case, model)
    assert (s["end"], s["calls"], s["repeats"]) == ("accepted", 4, 2)
    assert model.seen[2]["tools"] and model.seen[3]["tools"] is None
    assert "Not run" in s["messages"][-2]["content"]


@pytest.mark.parametrize("tool, words", [
    (lambda n, a: time.sleep(5), "gave no answer in 0.1 s"),
    (lambda n, a: ('{"id": "X", "status": "ok"}', False), "returned no data"),
    (lambda n, a: 1 / 0, "raised ZeroDivisionError")])
def test_each_tool_problem_becomes_a_clear_failed(tool, words):
    case = build("C-01")
    model = script([("get_bill", {"bill_id": "BILL-701"})], {"blocked": "no bill"})
    s = harness.run(case, model, tool, limits={**harness.CONTRACT["limits"], "tool_seconds": 0.1})
    assert s["messages"][-2]["content"].startswith("FAILED: get_bill") and words in s["messages"][-2]["content"]


@pytest.mark.parametrize("limit, value", [("model_calls", 2), ("tokens", 150)])
def test_a_limit_of_the_contract_ends_the_run(limit, value):
    calls = [[("get_policy", {"topic": t})] for t in ("returned-payments", "late-fees", "x", "y")]
    s = harness.run(build("C-01"), script(*calls), limits={**harness.CONTRACT["limits"], limit: value})
    assert (s["stop"], s["end"], s["calls"]) == (limit, "exhausted", 2)


def test_a_crash_keeps_the_calls_before_it():
    case = build("C-01")
    first = script([("get_payment", {"payment_id": "PAY-301"})])

    def dies(*args):
        if first.seen:
            raise KeyboardInterrupt
        return first(*args)
    with pytest.raises(KeyboardInterrupt):
        harness.run(case, dies)
    again = script(right_report(case))
    s = harness.run(case, again, resume=True)
    assert len(again.seen) == 1 and (s["calls"], s["tokens"], s["end"]) == (2, 200, "accepted")
    assert harness.run(case, script(), resume=True)["end"] == "accepted"         # a finished run makes no call


def test_the_rules_miss_exactly_the_subtle_reports():
    counts, misses = labelled.grid()
    assert counts == {"good accepted": 16, "good": 20, "bad rejected": 12, "bad": 20}
    assert sum(label == labelled.SUBTLE for label, _, _ in misses) == 8


def test_the_wish_of_the_customer_finds_four_more():
    judge = lambda c, r: not (check(r, evidence(c, tool_for(c))) or check_wish(r, evidence(c, tool_for(c)), right_wish(c["id"])))
    assert labelled.grid(judge)[0]["bad rejected"] == 16


def test_a_loop_knows_when_it_is_stuck():
    assert progress([{"a", "b"}, {"a"}]) is None
    assert "a came back" in progress([{"a", "b"}, {"b"}, {"a"}])
    assert "no drop for 2 rounds" in progress([{"a"}, {"b"}, {"c"}])


def broken_state(case, report):
    return {"case": case["id"], "messages": start(case), "calls": 1, "tokens": 0, "end": "accepted", "stop": "answer", "report": report}


def test_the_repair_loop_sends_the_defects_and_accepts_the_fix():
    case = build("C-02")
    good = right_report(case)
    model = script(right_wish("C-02"), good)
    s = repair(case, broken_state(case, {**good, "late_fee_usd": 0, "total_usd": 132.1}), model)
    assert (s["end"], s["open"][-1], s["calls"]) == ("accepted", 0, 3)
    assert "R6:late_fee_usd" in model.seen[1]["messages"][-1]["content"]


def test_a_stuck_report_is_exhausted_and_a_false_blocked_is_repaired():
    case = build("C-02")
    good, bad = right_report(case), {**right_report(case), "return_fee_usd": 0}
    assert repair(case, broken_state(case, bad), script(right_wish("C-02"), bad, bad, bad))["end"] == "exhausted"
    assert repair(case, {**broken_state(case, None), "end": "blocked"}, script(right_wish("C-02"), good))["end"] == "accepted"


def test_no_record_is_blocked_without_a_model_call():
    case = build("C-11")
    assert repair(case, broken_state(case, {"any": 1}), script())["end"] == "blocked"
