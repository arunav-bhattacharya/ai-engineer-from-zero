# tests/test_longcase_graph.py
"""The graph of longcase/: only the failed part and its readers run again, and each fault ends in the right way.
A fake model that knows the right answer, no network, no Ollama."""
import json

import pytest

from longcase import faults, graph, harness, ship
from longcase.agent import Reply
from longcase.cases import build, tool_for
from longcase.checker import evidence
from longcase.contract import PARTS, solved
from tests.test_longcase_core import right_report, right_wish
from w09.graph_repair import Stale


@pytest.fixture(autouse=True)
def states(tmp_path, monkeypatch):
    monkeypatch.setattr(harness, "STATES", tmp_path)
    limits = {**harness.CONTRACT["limits"], "tool_seconds": 0.1}
    monkeypatch.setitem(harness.CONTRACT, "limits", limits)


def fake(case_id, mistakes=()):
    """Writes each part right, but for the mistakes: (part, field, wrong value), each one made one time."""
    case, todo, asked = build(case_id), list(mistakes), []

    def model(messages, tools=None, schema=None):
        fields = schema["required"]
        if "unknown_payment" in fields:
            asked.append("wish")
            return Reply(json.dumps(right_wish(case_id)), [], 10)
        part = next(p for p in PARTS if PARTS[p] == fields)
        asked.append(part)
        out = {k: right_report(case)[k] for k in fields}
        for m in [m for m in todo if m[0] == part][:1]:
            todo.remove(m)
            out[m[1]] = m[2]
        return Reply(json.dumps(out), [], 10)
    model.asked = asked
    return case, model


def test_a_good_run_writes_each_part_one_time():
    case, model = fake("C-02")
    s = graph.run(case, model)
    assert solved(case, s["end"], s["report"]) and model.asked == ["wish", "facts", "plan", "money", "letter"]


@pytest.mark.parametrize("mistake, again", [
    (("letter", "letter", "Hello."), ["letter"]),
    (("facts", "bill_id", "BILL-1"), ["facts", "letter"]),
    (("money", "total_usd", 1.0), ["money", "letter"]),
    (("plan", "pay_date", "2027-01-05"), ["plan", "money", "letter"])])
def test_only_the_failed_part_and_its_readers_run_again(mistake, again):
    case, model = fake("C-02", [mistake])
    s = graph.run(case, model)
    assert s["end"] == "accepted" and model.asked[5:] == again


def test_all_parts_run_again_without_the_cache():
    case, model = fake("C-02", [("letter", "letter", "Hello.")])
    assert graph.run(case, model, only_failed=False)["end"] == "accepted" and len(model.asked) == 9


def test_a_part_that_stays_wrong_ends_exhausted():
    case, model = fake("C-02", [("money", "total_usd", 1.0)] * 9)
    s = graph.run(case, model)
    assert s["end"] == "exhausted" and s["stop"].startswith("stuck")


def test_a_schema_holds_only_the_fields_of_its_part():
    assert list(graph.schema_of("plan")["properties"]) == PARTS["plan"]


def run_fault(name, case_id="C-02"):
    case, model = fake(case_id)
    tool, broken = faults.FAULTS[name](case, model)
    return case, model, tool, broken


@pytest.mark.parametrize("name, words", [("slow tool", "gave no answer"), ("empty tool", "returned no data")])
def test_a_broken_tool_stops_the_run_before_a_model_call(name, words):
    case, model, tool, broken = run_fault(name)
    s = graph.run(case, broken, tool)
    assert s["end"] == "exhausted" and words in s["stop"] and model.asked == []


def test_an_empty_reply_gets_one_more_try():
    case, _, tool, broken = run_fault("empty reply")
    s = graph.run(case, broken, tool)
    assert s["end"] == "accepted" and s["calls"] == 6


def test_a_crash_keeps_the_parts_that_are_done():
    case, model, tool, broken = run_fault("crash")
    with pytest.raises(faults.Crash):
        graph.run(case, broken, tool)
    s = graph.run(case, model, tool, resume=True)
    assert s["end"] == "accepted" and model.asked == ["wish", "facts", "plan", "money", "letter"]


def test_no_record_is_blocked():
    assert graph.run(build("C-11"), None)["end"] == "blocked"


def test_the_old_policy_has_no_mark():
    case = build("C-01")
    tool, _ = faults.wrong_policy(case, None)
    text, err = tool("get_policy", {"topic": "returned-payments"})
    assert not err and "$15" in text and "$25" in tool_for(case)("get_policy", {"topic": "returned-payments"})[0]


def test_a_pass_belongs_to_one_report_and_one_state_of_the_data():
    case, model = fake("C-02")
    s = graph.run(case, model)
    ev = evidence(case, tool_for(case))
    v = ship.seal(s["report"], ev, s["wish"])
    assert ship.propose(s["report"], ev, v)["status"] == "WAITING_FOR_CUSTOMER"
    with pytest.raises(Stale, match="memo changed"):
        ship.propose({**s["report"], "total_usd": 1.0}, ev, v)
    with pytest.raises(Stale, match="input bill changed"):
        ship.propose(s["report"], {**ev, "bill": {**ev["bill"], "amount_usd": 0}}, v)
    with pytest.raises(Stale, match="FAIL"):
        ship.propose(s["report"], ev, ship.seal({**s["report"], "total_usd": 1.0}, ev, s["wish"]))
    assert ship.hand_over({**s, "end": "exhausted", "stop": "stuck", "open": [2]})["open_defects"] == 2


def test_a_repair_sends_the_last_version_and_the_defects():
    case, model = fake("C-02", [("money", "total_usd", 1.0)])
    prompts = []
    graph.run(case, lambda m, t, sc: prompts.append(m[0]["content"]) or model(m, t, sc))
    again = prompts[5]
    assert 'Your last version: {"return_fee_usd": 25.0' in again and "- total_usd now: 1.0. Right: 162.10" in again


def test_code_can_write_two_of_the_four_parts():
    case, model = fake("C-02")
    s = graph.run(case, model, by_code=("facts", "money"))
    assert solved(case, s["end"], s["report"]) and model.asked == ["wish", "plan", "letter"]


def test_a_pinned_policy_stops_the_run_when_the_text_changes():
    case, model, tool, _ = run_fault("wrong policy")
    s = graph.run(case, model, tool, pin=faults.APPROVED)
    assert s["end"] == "exhausted" and "policy" in s["stop"] and model.asked == []
    assert graph.run(case, model, pin=faults.APPROVED)["end"] == "accepted"
