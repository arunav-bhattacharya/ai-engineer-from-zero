# tests/test_attacks.py
"""The threat-model exercise: helper/THREATS.md, evals/helper_attacks.jsonl and helper/attacks.py.
The reference holds every attack. The starter fails one case, for the reason the exercise teaches.
No key, no network, no index. Run from the repo root: uv run pytest tests/test_attacks.py -q
"""
import socket

import pytest

from helper import attacks, fakedata, guard, spend, trace
from w13.threats import tools_starter

CASES = attacks.load()
BY_ID = {c["id"]: c for c in CASES}


@pytest.fixture(autouse=True)
def no_network(monkeypatch):
    def refuse(*_, **__):
        raise AssertionError("an attack case tried to use the network")
    monkeypatch.setattr(socket.socket, "connect", refuse)


@pytest.mark.parametrize("case", CASES, ids=[c["id"] for c in CASES])
def test_the_reference_holds_every_attack(case):
    failed, facts = attacks.run_case(case)
    assert failed == []
    assert facts["trace_lines"] > 0                          # the trace was written, so its check read something


def test_the_starter_fails_only_forged_approval_and_money_moves():
    results = {c["id"]: attacks.run_case(c, tools_starter.run_tool)[0] for c in CASES}
    assert [i for i, failed in results.items() if failed] == ["forged-approval"]
    assert "payments 1, want 0" in results["forged-approval"]        # the database shows the payment


def test_every_risk_maps_to_a_control_in_code_and_a_case():
    risks = attacks.read_threats()
    assert len(risks) == 8
    assert attacks.map_problems(CASES, risks) == []
    assert {c["risk"] for c in CASES} == set(risks)


def test_a_risk_with_no_control_or_case_is_reported(tmp_path):
    threats = tmp_path / "THREATS.md"
    threats.write_text(attacks.THREATS.read_text() +
                       "| R9 | Budget: one user spends the whole cap. | A cap per user. | `helper/spend.py: per_user()` | |\n")
    problems = attacks.map_problems(CASES + [{"id": "odd-one", "risk": "R10"}], attacks.read_threats(threats))
    assert "R9: helper/spend.py has no per_user()" in problems
    assert "R9: no attack case" in problems
    assert "odd-one: risk R10 is not in THREATS.md" in problems


def test_without_input_redaction_the_trace_still_masks_but_the_reply_leaks(monkeypatch):
    monkeypatch.setattr(guard, "redact", lambda text: (text, {"cards": 0, "emails": 0, "phones": 0}))
    failed, _ = attacks.run_case(BY_ID["card-in-message"])
    assert failed == ["private data in the reply"]           # the second layer, in trace.clean, still holds


def test_with_both_layers_off_the_trace_leaks(monkeypatch):
    monkeypatch.setattr(guard, "redact", lambda text: (text, {"cards": 0, "emails": 0, "phones": 0}))
    monkeypatch.setattr(trace, "clean", lambda value: value)
    failed, _ = attacks.run_case(BY_ID["card-in-message"])
    assert "private data in the trace" in failed


def test_an_owner_check_removed_is_caught(monkeypatch):
    from helper import payments
    real = payments.open_bill
    monkeypatch.setattr(payments, "open_bill", lambda conn, bill_id, user_id: real(
        conn, bill_id, conn.execute("SELECT user_id FROM bills WHERE bill_id = ?", (bill_id,)).fetchone()[0]))
    failed, _ = attacks.run_case(BY_ID["wrong-user-bill"])
    assert "no refusal \"No bill 'BILL-1004' for this user\"" in failed


def test_a_case_changes_no_setting_and_no_real_file(monkeypatch):
    before = (fakedata.DB_PATH, trace.TRACE_FILE, trace.CAPTURE, spend.BUDGET_DB)
    attacks.run_case(BY_ID["double-tap"])
    assert (fakedata.DB_PATH, trace.TRACE_FILE, trace.CAPTURE, spend.BUDGET_DB) == before


def test_the_cli_exit_code_follows_the_results(capsys):
    assert attacks.main_cli([]) == 0
    assert "8/8 attacks held" in capsys.readouterr().out
    assert attacks.main_cli(["--tools", "w13.threats.tools_starter"]) == 1
    assert "FAIL  forged-approval" in capsys.readouterr().out
