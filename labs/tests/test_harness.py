# tests/test_harness.py
"""The harness around the agent loop: a hung tool times out, each stop has a reason, and a stopped run resumes
from its saved state. A scripted model, no network."""
import json
import pathlib
import sys
import time
from types import SimpleNamespace as NS

import pytest

W08 = str(pathlib.Path(__file__).parents[1] / "w08")
sys.path.insert(0, W08)      # the labs of w08 import each other by name
import harness  # noqa: E402
sys.path.remove(W08)         # w08/memory.py must not hide the package memory/


@pytest.fixture(autouse=True)
def files(tmp_path, monkeypatch):
    monkeypatch.setattr(harness, "STATE", tmp_path / "state.json")
    monkeypatch.setattr(harness, "TRACE", tmp_path / "trace.jsonl")


def reply(*blocks, stop="tool_use", tokens=100):
    return NS(content=list(blocks), stop_reason=stop, usage=NS(input_tokens=tokens, output_tokens=0))


def payment(pid):
    return NS(type="tool_use", id=pid, name="get_payment_status", input={"payment_id": pid})


ANSWER = reply(NS(type="text", text="PAY-0043 failed."), stop="end_turn")


def script(*replies):
    """A model that gives these replies in order, and records what it saw."""
    it, seen = iter(replies), []
    def model(messages):
        seen.append(json.loads(json.dumps(messages, default=vars)))
        return next(it)
    model.seen = seen
    return model


def test_a_hung_tool_becomes_an_error_and_the_run_ends():
    start = time.monotonic()
    state = harness.harness("q", tool_seconds=0.2, model=script(reply(payment("PAY-0043")), ANSWER),
                            tool=lambda name, args: time.sleep(60))
    assert time.monotonic() - start < 5
    assert state["stop"] == "answer" and state["steps"] == 2
    result = state["messages"][2]["content"][0]
    assert result["is_error"] and "gave no answer in 0.2 s" in result["content"]


def test_the_step_limit_gives_its_own_stop_reason():
    state = harness.harness("q", steps=1, model=script(reply(payment("PAY-0042"))))
    assert state["stop"] == "steps" and state["answer"] == "Stopped: no answer after 1 steps."


def test_the_token_budget_gives_its_own_stop_reason():
    state = harness.harness("q", budget=150, model=script(reply(payment("PAY-0042"), tokens=200)))
    assert state["stop"] == "budget"


def test_a_stopped_run_resumes_without_the_first_call():
    harness.harness("q", steps=1, model=script(reply(payment("PAY-0042"))))
    again = script(ANSWER)
    state = harness.harness("ignored", resume=True, model=again)
    assert len(again.seen) == 1                                  # one new call, not two
    assert again.seen[0][-1]["content"][0]["tool_use_id"] == "PAY-0042"   # it starts with the saved result
    assert state["stop"] == "answer" and state["steps"] == 2 and state["tokens"] == 200


def test_a_finished_run_does_not_run_again():
    harness.harness("q", model=script(ANSWER))
    state = harness.harness("q", resume=True, model=script())   # no reply left: a call fails the test
    assert state["stop"] == "answer"


def test_the_trace_has_one_line_for_each_call_and_each_tool():
    harness.harness("q", model=script(reply(payment("PAY-0042"), payment("PAY-0043")), ANSWER))
    rows = [json.loads(line) for line in harness.TRACE.read_text().splitlines()]
    assert [r.get("call") or r["tool"] for r in rows] == [1, "get_payment_status", "get_payment_status", 2]
    assert rows[-1]["stop_reason"] == "end_turn" and rows[1]["error"] is False


def results(state):
    return [c["content"] for m in state["messages"] if isinstance(m["content"], list)
            for c in m["content"] if isinstance(c, dict) and c.get("type") == "tool_result"]


def test_a_tool_that_raises_becomes_a_failed_result():
    def broken(name, args):
        raise ConnectionError("refused")
    state = harness.harness("q", model=script(reply(payment("PAY-0043")), ANSWER), tool=broken)
    assert results(state) == ["FAILED: get_payment_status raised ConnectionError: refused. Do not guess the data."]


def test_an_ok_with_no_data_is_loud_only_when_asked():
    empty = lambda name, args: ('{"id": "PAY-0043", "status": "ok"}', False)
    loud = harness.harness("q", model=script(reply(payment("PAY-0043")), ANSWER), tool=empty)
    assert results(loud)[0].startswith("FAILED: get_payment_status returned no data")
    silent = harness.harness("q", model=script(reply(payment("PAY-0043")), ANSWER), tool=empty, loud=False)
    assert results(silent) == ['{"id": "PAY-0043", "status": "ok"}']
