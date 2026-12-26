# tests/test_faults.py
"""The faults that need no model (longcase/faults.py): each run must stop with a reason, and with no model call."""
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).parents[1]))
from longcase import graph
from longcase.cases import build, tool_for
from longcase.faults import APPROVED, empty_tool, wrong_policy


def no_model(*args):
    raise AssertionError("the model must not run")


@pytest.fixture(autouse=True)
def own_folder(tmp_path, monkeypatch):
    monkeypatch.setattr(graph.harness, "STATES", tmp_path)      # the saved states of the test go into a new folder


@pytest.mark.parametrize("fault, pin, reason", [
    (empty_tool, None, "get_bill returned no data"),
    (wrong_policy, APPROVED, "the policy is not the one"),
])
def test_a_fault_stops_the_run_with_a_reason(fault, pin, reason):
    case = build("C-02")
    tool, _ = fault(case, no_model)
    state = graph.run(case, no_model, tool, pin=pin)
    assert state["end"] == "exhausted" and reason in state["stop"]
    assert state["calls"] == 0 and state["report"] is None


def test_no_record_is_an_answer():
    case = build("C-02")
    healthy = tool_for(case)
    state = graph.run(case, no_model, lambda name, args: ("no record", True) if name == "get_payment" else healthy(name, args))
    assert state["end"] == "blocked" and state["stop"].startswith("no record")
