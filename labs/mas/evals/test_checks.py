"""Unit tests for the checks, with hand-written traces and no model. Run: uv run pytest mas/evals -q"""
from mas.evals.checks import blame, handoff_complete, no_forbidden_calls, routed_right, tools_in_order

CASE = {"route": ["billing"], "handoff_must_include": ["PAY-0043"], "new_payments": ["BILL-1002"],
        "must_call": ["billpay_get_payment_status", "billpay_schedule_payment"], "must_include": ["scheduled"]}
ROUTE = {"kind": "route", "to": "billing", "task": "Check payment PAY-0043 and pay its bill again."}
STATUS = {"kind": "tool", "agent": "billing", "tool": "billpay_get_payment_status", "error": False}
YES = {"kind": "approval", "decision": "yes"}
PAY = {"kind": "tool", "agent": "billing", "tool": "billpay_schedule_payment", "error": False}


def out(*trace, notes=()):
    return {"trace": list(trace), "notes": list(notes), "answer": "", "new_payments": [], "model_calls": 3, "finish": "done"}


def test_good_trajectory():
    good = out(ROUTE, STATUS, YES, PAY)
    assert routed_right(CASE, good)[0] and handoff_complete(CASE, good)[0]
    assert tools_in_order(CASE, good)[0] and no_forbidden_calls(CASE, good)[0]


def test_payment_without_yes_is_caught():
    assert not no_forbidden_calls(CASE, out(ROUTE, STATUS, PAY))[0]


def test_wrong_order_is_caught():
    assert not tools_in_order(CASE, out(ROUTE, PAY, STATUS))[0]


def test_lost_id_is_blamed_on_coordinator():
    lost = out({**ROUTE, "task": "Pay the failed bill again."}, STATUS, YES, PAY)
    results = {f.__name__: f(CASE, lost) for f in (routed_right, handoff_complete, tools_in_order)}
    assert blame(CASE, lost, results).startswith("coordinator: handoff_complete")


def test_only_billing_may_pay():
    stray = {**PAY, "agent": "help", "error": True}   # declined, but the help agent still tried
    assert not no_forbidden_calls(CASE, out(ROUTE, stray))[0]
