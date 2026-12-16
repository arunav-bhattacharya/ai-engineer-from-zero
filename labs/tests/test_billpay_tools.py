# tests/test_billpay_tools.py
"""The write tool pays a bill once, also when the request changes. No model."""
import json
import runpy
import shutil
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
from pathlib import Path

import pytest
from w08 import billpay_tools as bp

LABS = Path(__file__).parents[1]


@pytest.fixture(autouse=True)
def fresh_db(tmp_path, monkeypatch):
    shutil.copy(LABS / "w08" / "billpay_db.py", tmp_path)       # the copy writes its database next to itself
    runpy.run_path(str(tmp_path / "billpay_db.py"))
    monkeypatch.setattr(bp, "DB_PATH", tmp_path / "billpay.db")


def pay(amount=84.20, days=0, bill="BILL-1001"):
    args = {"bill_id": bill, "amount_usd": amount, "pay_date": (date.today() + timedelta(days=days)).isoformat()}
    return bp.run_tool("billpay_schedule_payment", args, "u-100")


def test_the_same_request_returns_the_first_payment():
    first, again = json.loads(pay()[0]), json.loads(pay()[0])
    assert again["repeat"] and again["payment_id"] == first["payment_id"]


def test_another_date_does_not_pay_the_bill_again():
    pay()
    text, is_error = pay(days=1)
    assert is_error and "nothing left to pay" in text


def test_part_payments_stay_within_the_amount_due():
    assert not pay(50)[1]
    text, is_error = pay(50, days=1)
    assert is_error and "at most 34.20" in text
    assert not pay(34.20, days=1)[1]


def test_a_paid_bill_takes_no_payment():
    assert pay(79.10, bill="BILL-1003")[1]


def test_a_failed_payment_does_not_block_the_bill():
    assert not pay(41.75, bill="BILL-1002")[1]


def test_calls_at_the_same_time_pay_once():
    with ThreadPoolExecutor(8) as pool:
        results = list(pool.map(lambda d: pay(days=d), range(8)))
    assert sum(not is_error for _, is_error in results) == 1
