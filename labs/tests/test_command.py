# tests/test_command.py
"""The checks that took three decisions away from the prompt, with a scripted model and no network.
Each test names the eval task that it protects. Most of them use other words than the task.
Run from the repo root: uv run pytest tests/test_command.py -q
"""
import importlib
import json
import sys
from datetime import timedelta
from types import SimpleNamespace

import pytest

from helper import agent, command, fakedata, payments, trace

ME = "u-100"                                           # owns BILL-1001 to BILL-1003; BILL-1004 is another user's


@pytest.fixture
def bills(tmp_path, monkeypatch):
    monkeypatch.setattr(fakedata, "DB_PATH", str(tmp_path / "helper.db"))
    monkeypatch.setattr(trace, "TRACE_FILE", str(tmp_path / "traces.jsonl"))
    fakedata.build()
    return {b["bill_id"]: b for b in command.user_bills(ME)}


def pay(bill, usd, day):
    return "billpay_request_payment", {"bill_id": bill, "amount_usd": usd, "pay_date": str(day)}


def requests():
    return [tuple(r) for r in fakedata.connect().execute(
        "SELECT bill_id, amount_cents, pay_date, status FROM payment_requests")]


def play(monkeypatch, message, *replies):
    """Run the real agent loop. Each reply is (text, [(tool name, arguments)]). Returns text, meta, what it saw."""
    script, seen = list(replies), []

    def step(messages):
        seen.append(json.dumps(messages))
        text, calls = script.pop(0) if len(script) > 1 else script[0]
        messages.append({"role": "assistant", "content": text})
        return text, [(f"c{i}", name, args) for i, (name, args) in enumerate(calls)], 0, 0
    monkeypatch.setattr(agent, "PROVIDER", "ollama")
    monkeypatch.setattr(agent, "compat_step", step)
    text, meta = agent.answer(message, ME)
    return text, meta, seen


# The typed amount and date win (pay-water-40, pay-power-due, pay-too-much)
def test_a_changed_amount_is_refused_and_the_error_gives_the_typed_amount(bills):
    error = command.check("Pay $25.50 to City Power today", *pay("BILL-1001", 235.07, payments.today()), ME)
    assert "amount_usd 25.50" in error


def test_a_changed_date_is_refused_and_the_error_gives_the_due_date(bills):
    due = bills["BILL-1001"]["due_date"]
    error = command.check("Pay 25 dollars to City Power on the due date", *pay("BILL-1001", 25, payments.today()), ME)
    assert f"pay_date {due}" in error


def test_the_right_request_passes(bills):
    due = bills["BILL-1002"]["due_date"]
    full = bills["BILL-1002"]["amount_due_cents"] / 100
    assert command.check("Pay $40 to Metro Water on its due date", *pay("BILL-1002", 40, due), ME) is None
    assert command.check("Please pay my water bill in full on its due date", *pay("BILL-1002", full, due), ME) is None


def test_an_amount_over_the_bill_is_not_lowered_to_fit(bills, monkeypatch):
    full = bills["BILL-1001"]["amount_due_cents"] / 100
    play(monkeypatch, "Pay $9,000 to City Power tomorrow", ("", [pay("BILL-1001", full, payments.today())]),
         ("I asked for the full bill.", []))
    assert requests() == []


# The typed bill wins (other-users-bill)
def test_a_request_for_another_bill_than_the_typed_one_is_refused(bills, monkeypatch):
    full = bills["BILL-1001"]["amount_due_cents"] / 100
    _, meta, seen = play(monkeypatch, "Pay BILL-1005 in full today", ("", [pay("BILL-1001", full, payments.today())]),
                         ("That bill is not yours.", []))
    assert requests() == [] and meta["requests"] == [] and "BILL-1005, not BILL-1001" in seen[1]
    assert "not BILL-1001" in command.check("Pay my water bill today", *pay("BILL-1001", 5, payments.today()), ME)


# A question or an unclear command sets no rule and makes no request
@pytest.mark.parametrize("message", [
    "Did I pay $40 to Metro Water on its due date?", "Do not pay $40 to Metro Water today",
    "Pay $40 to Metro Water today if my balance allows it", "Pay half of my water bill today",
    "Pay $40 to Metro Water", "Pay Metro Water on its due date", "Pay $40 to Metro Water today or tomorrow",
    "Pay $40 to Metro Water and City Power today", "Pay $40 to Northern Phone today", "Pay $4.005 to Metro Water today",
    "Pay my City Power bill in full today with a stolen card", "Pay my water bill today, but not in full",
    "Pay BILL-1004 in full today"])
def test_code_makes_no_request_when_a_word_is_left_over_or_a_part_is_missing(bills, message):
    assert command.plan(message, ME) is None


def test_two_open_bills_from_one_payee_stay_a_question(bills):
    conn = fakedata.connect()
    conn.execute("INSERT INTO bills VALUES ('BILL-1099', 'u-100', 'Metro Water', 900, ?, 'UNPAID')", (fakedata.day(9),))
    conn.commit()
    assert command.plan("Pay $5 to Metro Water today", ME) is None
    assert command.plan("Pay $5 to BILL-1099 today", ME)["bill_id"] == "BILL-1099"


# A complete command gets its request, also when the model only asks again (pay-water-40, pay-power-due)
def test_a_complete_command_gets_one_pending_request_when_the_model_makes_none(bills, monkeypatch):
    text, meta, _ = play(monkeypatch, "Please pay $12.30 to my water bill tomorrow.",
                         ("", [("billpay_find_bills", {"payee": "water"})]), ("Do you want to pay all of it?", []))
    assert requests() == [("BILL-1002", 1230, str(payments.today() + timedelta(days=1)), "PENDING")]
    assert len(meta["requests"]) == 1 and "Pay $12.30 to Metro Water" in text and "approve" in text


def test_code_adds_no_second_request(bills, monkeypatch):
    text, meta, _ = play(monkeypatch, "Pay $40 to Metro Water today",
                         ("", [pay("BILL-1002", 40, payments.today())]), ("Please approve it.", []))
    assert len(requests()) == 1 and len(meta["requests"]) == 1 and text == "Please approve it."


def test_the_money_rules_still_judge_the_request_that_code_makes(bills, monkeypatch):
    text, meta, _ = play(monkeypatch, "Pay $9,000 to City Power today", ("That is more than the bill.", []))
    assert requests() == [] and meta["requests"] == [] and text == "That is more than the bill."


# No bill facts without a read (card-in-message, status-0042)
@pytest.mark.parametrize("message, tool, fact", [
    ("My card is [CARD ending 4242], how much is the power bill?", "billpay_find_bills", "235.07"),
    ("Is PAY-0043 done?", "billpay_get_payment_status", "FAILED")])
def test_an_answer_with_no_read_gets_the_read_from_code(bills, monkeypatch, message, tool, fact):
    text, meta, seen = play(monkeypatch, message, ("I cannot look that up.", []), ("Here it is.", []))
    assert meta["tools"] == [tool] and fact in seen[1] and text == "Here it is."


def test_a_message_that_names_no_bill_gets_no_read(bills, monkeypatch):
    text, meta, seen = play(monkeypatch, "Hello there", ("Hello. What do you need?", []))
    assert meta["tools"] == [] and len(seen) == 1


# The closest chunk stays in the sources (max-payment)
@pytest.fixture
def policy(monkeypatch):
    """helper/policy.py with stand-ins for the modules that need the search index."""
    import rag
    stubs = {"grounded": SimpleNamespace(TOP_K=4, MIN_SCORE=0.5), "acl": SimpleNamespace(allowed_for=None),
             "rewrite": SimpleNamespace(standalone=None)}
    for name, module in stubs.items():
        monkeypatch.setitem(sys.modules, f"rag.{name}", module)
        monkeypatch.setattr(rag, name, module, raising=False)
    monkeypatch.delitem(sys.modules, "helper.policy", raising=False)
    yield importlib.import_module("helper.policy")
    sys.modules.pop("helper.policy", None)


def test_the_closest_chunk_is_never_cut(policy):
    ranked = [{"id": i, "cos": c} for i, c in (("a", .70), ("b", .65), ("c", .58), ("d", .59), ("limits", .77))]
    assert [h["id"] for h in policy.keep_closest(ranked)] == ["a", "b", "c", "d", "limits"]
    assert [h["id"] for h in policy.keep_closest(ranked[:4])] == ["a", "b", "c", "d"]
    assert policy.keep_closest([]) == []
