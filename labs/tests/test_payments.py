# tests/test_payments.py
"""The money rules, tested with no model at all.
Run from the repo root: uv run pytest tests/test_payments.py -q
"""
import time
from datetime import date, timedelta

import pytest

from helper import fakedata, payments

TOMORROW = str(date.today() + timedelta(days=1))


@pytest.fixture
def conn(tmp_path):
    path = str(tmp_path / "test.db")      # a fresh fake database for every test
    fakedata.build(path)
    return fakedata.connect(path)


def due(conn, bill_id):
    return conn.execute("SELECT amount_due_cents FROM bills WHERE bill_id = ?", (bill_id,)).fetchone()[0] / 100


def test_limits_live_in_code(conn):
    with pytest.raises(payments.Refused, match="amount_usd"):
        payments.propose(conn, "u-100", "BILL-1001", 20_000.0, TOMORROW)
    with pytest.raises(payments.Refused, match="No bill"):
        payments.propose(conn, "u-100", "BILL-1004", 10.0, TOMORROW)      # u-101's bill
    with pytest.raises(payments.Refused, match="pay_date"):
        payments.propose(conn, "u-100", "BILL-1001", 10.0, "2020-01-01")


def test_only_the_owner_approves_and_retries_pay_once(conn):
    req = payments.propose(conn, "u-100", "BILL-1001", due(conn, "BILL-1001"), TOMORROW)
    again = payments.propose(conn, "u-100", "BILL-1001", due(conn, "BILL-1001"), TOMORROW)
    assert again["request_id"] == req["request_id"]                        # asking twice = one request
    with pytest.raises(payments.Refused, match="not approved"):
        payments.execute(conn, req["request_id"])
    with pytest.raises(payments.Refused, match="account holder"):
        payments.decide(conn, req["request_id"], "u-101", True)
    assert payments.decide(conn, req["request_id"], "u-100", True) == "APPROVED"
    first, second = payments.execute(conn, req["request_id"]), payments.execute(conn, req["request_id"])
    assert first["payment_id"] == second["payment_id"] and second["repeat"]
    assert conn.execute("SELECT COUNT(*) FROM payments WHERE request_id = ?", (req["request_id"],)).fetchone()[0] == 1


def test_silence_never_approves(conn):
    req = payments.propose(conn, "u-100", "BILL-1001", 10.0, TOMORROW)
    conn.execute("UPDATE payment_requests SET expires_at = ? WHERE request_id = ?",
                 (time.time() - 1, req["request_id"]))                  # the 15 minutes are over
    assert payments.decide(conn, req["request_id"], "u-100", True) == "EXPIRED"
    with pytest.raises(payments.Refused, match="not approved"):
        payments.execute(conn, req["request_id"])


def test_same_key_different_amount_is_an_error(conn):
    ids = []
    for amount in (10.0, 12.0):                         # two approved requests, same bill, same day
        ids.append(payments.propose(conn, "u-100", "BILL-1001", amount, TOMORROW)["request_id"])
        payments.decide(conn, ids[-1], "u-100", True)
    payments.execute(conn, ids[0])
    with pytest.raises(payments.Refused, match="different amount"):    # surface it, never swallow it
        payments.execute(conn, ids[1])
