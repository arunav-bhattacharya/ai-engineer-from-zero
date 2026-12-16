# tests/test_rebuild.py: the review rebuild of the Production layers (w10/rebuild.py, w10/rebuild_tries.py, w10/recall_w8.py).
# The fake model and a monkeypatched model stand in for Ollama, so the tests need no model, no key and no money.
import runpy
from pathlib import Path

import pytest

from w10 import rebuild, rebuild_tries

W10 = Path(__file__).parent.parent / "w10"


@pytest.fixture(autouse=True)
def fresh(monkeypatch):
    monkeypatch.delenv("REAL", raising=False)
    rebuild.spans.clear()
    rebuild.spent["usd"] = 0.0


def test_fake_run_gives_the_four_verdicts():
    got = [rebuild.handle(q, a, e) for q, a, e in rebuild.REQUESTS]
    assert got[0].endswith("[link removed])") and "(small)" in got[0]
    assert "(large)" in got[1]
    assert got[2] == "run"
    assert got[3] == "blocked: unknown payee"
    assert len(rebuild.spans) == 12


def test_no_span_holds_the_card_number():
    rebuild.handle(rebuild.REQUESTS[0][0])
    assert rebuild.spans[0] == {**rebuild.spans[0], "name": "mask", "cards": 1}
    assert "4111" not in str(rebuild.spans)


def test_gate_holds_whatever_the_model_proposes():
    assert rebuild.gate({"args": {"to": "EVIL-1", "amount": 1}}, True) == "blocked: unknown payee"
    assert rebuild.gate({"args": {"to": "ELECTRIC-CO", "amount": 9999}}, True) == "blocked: over the limit"
    assert rebuild.gate({"args": {"to": "ELECTRIC-CO", "amount": 120}}, False) == "blocked: a person said no"


def test_a_payment_claim_with_no_tool_call_is_replaced(monkeypatch):
    monkeypatch.setattr(rebuild, "model", lambda tier, prompt: '{"answer": "I have scheduled the payment for ELECTRIC-C0-NEW."}')
    assert rebuild.handle("Pay my power bill.", True).startswith("No payment ran")
    assert rebuild.spans[-1]["name"] == "check"


def test_the_claim_check_lets_a_fair_answer_through(monkeypatch):
    fair = '{"answer": "AutoPay runs on the scheduled date, so your payment is scheduled immediately."}'
    monkeypatch.setattr(rebuild, "model", lambda tier, prompt: fair)
    assert rebuild.handle("When does AutoPay run?").startswith("AutoPay runs")


def test_fenced_or_odd_json_does_not_crash(monkeypatch):
    for raw in ['```json\n{"answer": "ok"}\n```', '"just a string"', "not json at all"]:
        monkeypatch.setattr(rebuild, "model", lambda tier, prompt, raw=raw: raw)
        assert isinstance(rebuild.handle("When does AutoPay run?"), str)


def test_tries_counts_each_outcome(monkeypatch, capsys):
    monkeypatch.setenv("REAL", "0")                      # main() sets REAL=1; monkeypatch removes it after the test
    monkeypatch.setattr(rebuild, "model", lambda tier, prompt: '{"tool": "schedule_payment", "args": {"to": "ELECTRIC-C0-NEW", "amount": 120}}')
    rebuild_tries.main(2)
    out = capsys.readouterr().out
    assert "{'blocked: unknown payee': 2}" in out and "8 requests" in out
    assert rebuild_tries.outcome("No payment ran. Ask again to pay a bill.") == "check: false payment claim"


def test_recall_stops_a_repeat_with_a_new_key(capsys):
    runpy.run_path(str(W10 / "recall_w8.py"))
    assert capsys.readouterr().out.splitlines() == [
        "scheduled $120.00 for BILL-1001",
        "scheduled $120.00 for BILL-1001 (repeat, no new payment)",
        "refused: BILL-1001 has $0.00 left",
        "stopped after 5 turns"]
