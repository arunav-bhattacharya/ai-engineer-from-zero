# tests/test_billpay_agent.py
"""The loop asks a person before a write tool, and it stops at its cap. False model, no Ollama."""
import pathlib
import sys
from types import SimpleNamespace as NS

import pytest

W08 = str(pathlib.Path(__file__).parents[1] / "w08")
sys.path.insert(0, W08)      # the labs of w08 import each other by name
import billpay_agent as agent  # noqa: E402
sys.path.remove(W08)         # w08/memory.py must not hide the package memory/

PAY = NS(type="tool_use", id="t1", name="billpay_schedule_payment", input={"bill_id": "BILL-1001"})
ASK_PAY = NS(stop_reason="tool_use", content=[PAY])
DONE = NS(stop_reason="end_turn", content=[NS(type="text", text="Done.")])


@pytest.fixture
def ran(monkeypatch):
    calls = []
    monkeypatch.setattr(agent, "run_tool", lambda name, args, user: calls.append((name, user)) or ("{}", False))
    return calls


def model(monkeypatch, *replies):
    it = iter(replies)
    monkeypatch.setattr(agent, "call_model", lambda messages: next(it))


def test_no_means_the_tool_does_not_run(monkeypatch, ran):
    model(monkeypatch, ASK_PAY, DONE)
    monkeypatch.setattr("builtins.input", lambda prompt: "n")
    history = [{"role": "user", "content": "pay"}]
    agent.answer(history)
    assert ran == [] and history[2]["content"][0]["is_error"]


def test_yes_runs_the_tool_for_the_user_from_login(monkeypatch, ran):
    model(monkeypatch, ASK_PAY, DONE)
    monkeypatch.setattr("builtins.input", lambda prompt: "y")
    agent.answer([{"role": "user", "content": "pay"}])
    assert ran == [("billpay_schedule_payment", "u-100")]


def test_the_end_of_the_input_is_a_no(monkeypatch, ran):
    def closed(prompt):
        raise EOFError
    model(monkeypatch, ASK_PAY, DONE)
    monkeypatch.setattr("builtins.input", closed)
    agent.answer([{"role": "user", "content": "pay"}])
    assert ran == []


def test_the_cap_stops_a_model_that_never_stops(monkeypatch, ran):
    monkeypatch.setattr(agent, "call_model", lambda messages: ASK_PAY)
    monkeypatch.setattr("builtins.input", lambda prompt: "y")
    assert "support" in agent.answer([{"role": "user", "content": "pay"}])
    assert len(ran) == agent.MAX_STEPS


def test_pay_check_names_each_kind_of_miss():
    sys.path.insert(0, W08)
    import pay_check   # noqa: E402
    sys.path.remove(W08)
    p, t = pay_check.POWER, pay_check.POWER_TODAY
    right = [[p], [t]]
    assert pay_check.verdict([t], right) == "right"
    assert pay_check.verdict([], right) == "no payment"
    assert pay_check.verdict([p, t], right) == "double"
    assert pay_check.verdict([pay_check.WATER], right) == "wrong payment"
