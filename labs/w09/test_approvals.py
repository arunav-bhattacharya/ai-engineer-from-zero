# w09/test_approvals.py: the path that says no. Run: uv run pytest w09/test_approvals.py -q
import pytest

import approvals as a

CALL = ("u-100", "billpay_schedule_payment", {"bill_id": "BILL-1001", "amount_usd": 84.20})


def test_other_amount_needs_a_new_yes():
    p = a.propose(*CALL)
    other = a.digest(CALL[1], {**CALL[2], "amount_usd": 842.00})
    with pytest.raises(a.ApprovalError, match="changed"):
        a.decide(p["request_id"], "u-100", True, other)


def test_late_yes_is_a_no(monkeypatch):
    monkeypatch.setattr(a, "TTL_SECONDS", -1)
    p = a.propose(*CALL)
    with pytest.raises(a.ApprovalError, match="expired"):
        a.decide(p["request_id"], "u-100", True, p["digest"])


def test_one_yes_pays_one_time():
    p, paid = a.propose(*CALL), []
    a.decide(p["request_id"], "u-100", True, p["digest"])
    pay = lambda tool, args, user: (paid.append(args) or "paid", False)
    a.execute(p["request_id"], pay)
    with pytest.raises(a.ApprovalError, match="not approved"):
        a.execute(p["request_id"], pay)
    assert len(paid) == 1
