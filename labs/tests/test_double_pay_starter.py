# tests/test_double_pay_starter.py
"""The double-payment exercise: the starter keeps its bug on purpose, and the reference refuses it.
If the first test fails, someone fixed the starter by mistake, and the exercise has nothing to find.
Run from the repo root: uv run pytest tests/test_double_pay_starter.py -q
"""
from datetime import date, datetime, timedelta

import pytest

from helper import fakedata, payments
from w13.double_pay import payments_starter as starter

TODAY = date.today()
NOON = datetime.combine(TODAY, datetime.min.time()).timestamp() + 12 * 3600
DAY1, DAY2 = str(TODAY + timedelta(days=1)), str(TODAY + timedelta(days=2))


@pytest.fixture
def conn(tmp_path, monkeypatch):
    path = str(tmp_path / "test.db")
    monkeypatch.setattr(fakedata, "day", lambda n: str(TODAY + timedelta(days=n)))
    fakedata.build(path)
    for module in (payments, starter):
        monkeypatch.setattr(module, "now", lambda: NOON)
    conn = fakedata.connect(path)
    conn.execute("INSERT INTO bills VALUES ('BILL-T80', 'u-100', 'Metro Water', 8000, ?, 'UNPAID')",
                 (str(TODAY + timedelta(days=10)),))
    conn.commit()
    return conn


def held(conn):
    return conn.execute("SELECT SUM(amount_cents) FROM payment_requests WHERE bill_id = 'BILL-T80'").fetchone()[0]


def test_the_starter_still_pays_one_bill_twice(conn):
    starter.propose(conn, "u-100", "BILL-T80", 80.0, DAY1)
    starter.propose(conn, "u-100", "BILL-T80", 80.0, DAY2)       # the bug: no refusal
    assert held(conn) == 16_000                                   # $160 requested for an $80 bill


def test_the_reference_refuses_the_second_80(conn):
    payments.propose(conn, "u-100", "BILL-T80", 80.0, DAY1)
    with pytest.raises(payments.Refused, match="already requested or paid"):
        payments.propose(conn, "u-100", "BILL-T80", 80.0, DAY2)
    assert held(conn) == 8_000
