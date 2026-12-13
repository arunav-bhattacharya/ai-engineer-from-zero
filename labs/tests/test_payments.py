# tests/test_payments.py
"""The money rules, tested with no model at all, on a fixed clock.
Run from the repo root: uv run pytest tests/test_payments.py -q
"""
import sqlite3
import threading
from datetime import date, datetime, timedelta

import pytest

from helper import fakedata, payments

TODAY = date.today()                                  # read once: every test sees the same day
NOON = datetime.combine(TODAY, datetime.min.time()).timestamp() + 12 * 3600
TOMORROW, LATER = str(TODAY + timedelta(days=1)), str(TODAY + timedelta(days=2))


@pytest.fixture
def db(tmp_path, monkeypatch):
    path = str(tmp_path / "test.db")                  # a fresh fake database for every test
    monkeypatch.setattr(fakedata, "day", lambda n: str(TODAY + timedelta(days=n)))   # bill dates from TODAY
    monkeypatch.setattr(payments, "now", lambda: NOON)   # a fixed clock: the time never moves by itself
    fakedata.build(path)
    return path


@pytest.fixture
def conn(db):
    return fakedata.connect(db)


def due(conn, bill_id):
    return conn.execute("SELECT amount_due_cents FROM bills WHERE bill_id = ?", (bill_id,)).fetchone()[0] / 100


def add_bill(conn, bill_id, cents, user_id="u-100"):
    """A bill with a round amount, so the sums in a test are easy to read."""
    conn.execute("INSERT INTO bills VALUES (?, ?, 'Metro Water', ?, ?, 'UNPAID')",
                 (bill_id, user_id, cents, str(TODAY + timedelta(days=10))))
    conn.commit()
    return bill_id


def held(conn, bill_id):
    return payments.held_cents(conn, bill_id)


class Paused:
    """A connection that stops once, just before one SQL statement, and runs a hook there.
    The hook waits on an event or a barrier, so the test controls the timing without sleeps."""

    def __init__(self, conn, starts_with, hook):
        self._conn, self._starts, self._hook, self._done = conn, starts_with, hook, False

    def execute(self, sql, *args):
        if not self._done and sql.lstrip().startswith(self._starts):
            self._done = True
            self._hook()
        return self._conn.execute(sql, *args)

    def __getattr__(self, name):
        return getattr(self._conn, name)


def race(db, *jobs):
    """Run each job in its own thread, on its own connection. Returns each result, or the exception it raised."""
    out = [None] * len(jobs)

    def run(i, job):
        conn = fakedata.connect(db)
        try:
            out[i] = job(conn)
        except Exception as e:                        # keep it: the test checks what kind of failure it was
            out[i] = e
        finally:
            conn.close()
    threads = [threading.Thread(target=run, args=(i, job)) for i, job in enumerate(jobs)]
    for t in threads:
        t.start()
    for t in threads:
        t.join(timeout=30)
    return out


def approve(conn, bill_id, amount, pay_date):
    req = payments.propose(conn, "u-100", bill_id, amount, pay_date)
    assert payments.decide(conn, req["request_id"], "u-100", True) == "APPROVED"
    return req["request_id"]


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


def test_silence_never_approves(conn, monkeypatch):
    req = payments.propose(conn, "u-100", "BILL-1001", 10.0, TOMORROW)
    monkeypatch.setattr(payments, "now", lambda: NOON + payments.APPROVAL_TTL + 1)   # the 15 minutes are over
    assert payments.decide(conn, req["request_id"], "u-100", True) == "EXPIRED"
    with pytest.raises(payments.Refused, match="not approved"):
        payments.execute(conn, req["request_id"])


def test_same_key_different_amount_is_an_error(conn):
    ids = [approve(conn, "BILL-1001", amount, TOMORROW) for amount in (10.0, 12.0)]   # same bill, same day
    payments.execute(conn, ids[0])
    with pytest.raises(payments.Refused, match="different amount"):    # surface it, never swallow it
        payments.execute(conn, ids[1])


# The balance is shared by every request for a bill (task 2.1).

def test_two_dates_cannot_pay_one_bill_twice(conn):
    bill = add_bill(conn, "BILL-T80", 8000)
    payments.propose(conn, "u-100", bill, 80.0, TOMORROW)
    with pytest.raises(payments.Refused, match="already requested or paid"):
        payments.propose(conn, "u-100", bill, 80.0, LATER)               # the same $80 on another date


def test_partial_payments_add_up_to_the_balance(conn):
    bill = add_bill(conn, "BILL-T80", 8000)
    payments.propose(conn, "u-100", bill, 30.0, TOMORROW)
    payments.propose(conn, "u-100", bill, 50.0, LATER)                   # $30 + $50 = $80: allowed
    fresh = add_bill(conn, "BILL-T81", 8000)
    payments.propose(conn, "u-100", fresh, 30.0, TOMORROW)
    with pytest.raises(payments.Refused, match="50.00"):
        payments.propose(conn, "u-100", fresh, 50.01, LATER)            # one cent over the balance


def test_an_executed_payment_counts_once(conn):
    bill = add_bill(conn, "BILL-T80", 8000)
    payments.execute(conn, approve(conn, bill, 30.0, TOMORROW))          # a request and a payment, one $30
    payments.propose(conn, "u-100", bill, 50.0, LATER)
    with pytest.raises(payments.Refused, match="already requested or paid"):
        payments.propose(conn, "u-100", bill, 1.0, str(TODAY + timedelta(days=3)))   # $30 + $50 + $1


def test_denied_and_expired_requests_release_the_balance(conn, monkeypatch):
    bill = add_bill(conn, "BILL-T80", 8000)
    denied = payments.propose(conn, "u-100", bill, 80.0, TOMORROW)
    assert payments.decide(conn, denied["request_id"], "u-100", False) == "DENIED"
    unanswered = payments.propose(conn, "u-100", bill, 80.0, LATER)      # the denial freed the $80
    monkeypatch.setattr(payments, "now", lambda: NOON + payments.APPROVAL_TTL + 1)
    fresh = payments.propose(conn, "u-100", bill, 80.0, str(TODAY + timedelta(days=3)))   # so did the expiry
    assert fresh["request_id"] != unanswered["request_id"]
    status = conn.execute("SELECT status FROM payment_requests WHERE request_id = ?",
                          (unanswered["request_id"],)).fetchone()[0]
    assert status == "EXPIRED"


def test_a_closed_bill_takes_no_payment(conn):
    with pytest.raises(payments.Refused, match="nothing to pay"):
        payments.propose(conn, "u-100", "BILL-0999", 10.0, TOMORROW)    # the seeded bill is PAID


def test_a_bill_paid_after_approval_runs_no_payment(conn):
    request_id = approve(conn, "BILL-1001", 10.0, TOMORROW)
    conn.execute("UPDATE bills SET status = 'PAID' WHERE bill_id = 'BILL-1001'")   # paid some other way
    conn.commit()
    before = conn.execute("SELECT COUNT(*) FROM payments").fetchone()[0]
    with pytest.raises(payments.Refused, match="nothing to pay"):
        payments.execute(conn, request_id)
    assert conn.execute("SELECT COUNT(*) FROM payments").fetchone()[0] == before


@pytest.mark.parametrize("lowered_to, runs", [(5000, False), (8000, True)], ids=["below the approved", "to the approved"])
def test_a_bill_lowered_after_approval_runs_no_bigger_payment(conn, lowered_to, runs):
    bill_id = add_bill(conn, "BILL-2001", 10000)
    request_id = approve(conn, bill_id, 80.0, TOMORROW)
    conn.execute("UPDATE bills SET amount_due_cents = ? WHERE bill_id = ?", (lowered_to, bill_id))   # a credit came in
    conn.commit()
    if runs:                                                   # exactly the balance is still fine
        assert payments.execute(conn, request_id)["status"] == "SCHEDULED"
        assert payments_for(conn, bill_id) == [(8000, f"{bill_id}:{TOMORROW}")]
        return
    with pytest.raises(payments.Refused, match="less due than its approved payments"):
        payments.execute(conn, request_id)
    assert payments_for(conn, bill_id) == []                   # no money moved
    status = conn.execute("SELECT status FROM payment_requests WHERE request_id = ?", (request_id,)).fetchone()[0]
    assert status == "APPROVED"                                # the user is asked again, nothing is marked paid


# Two workers at the same moment (task 2.2): independent connections, a barrier, no sleeps.

def test_concurrent_requests_never_hold_more_than_the_bill(db, conn):
    bill = add_bill(conn, "BILL-T80", 8000)
    start = threading.Barrier(8)

    def ask(days):
        def job(c):
            start.wait(timeout=10)                    # all eight leave together
            return payments.propose(c, "u-100", bill, 80.0, str(TODAY + timedelta(days=days)))
        return job
    out = race(db, *[ask(days) for days in range(1, 9)])
    assert [type(r) for r in out].count(dict) == 1, out          # one request wins
    assert all(isinstance(r, (dict, payments.Refused)) for r in out), out   # the rest get a reason, not a crash
    assert held(conn, bill) == 8000


def test_the_balance_check_and_the_reservation_share_one_write_lock(db, conn):
    bill = add_bill(conn, "BILL-T80", 8000)
    reading, go, result = threading.Event(), threading.Event(), {}

    def pause():
        reading.set()
        go.wait(timeout=10)

    def first():
        c = fakedata.connect(db)
        try:
            result["first"] = payments.propose(Paused(c, "SELECT * FROM bills", pause), "u-100", bill, 80.0, TOMORROW)
        finally:
            c.close()
    worker = threading.Thread(target=first)
    worker.start()
    assert reading.wait(timeout=10)                   # the first worker is about to read the bill
    probe = sqlite3.connect(db, timeout=0)
    try:
        with pytest.raises(sqlite3.OperationalError, match="locked"):
            probe.execute("BEGIN IMMEDIATE")          # no other writer can get in before its insert
    finally:
        probe.close()
        go.set()
        worker.join(timeout=10)
    assert result["first"]["status"] == "AWAITING_APPROVAL"


def test_approval_racing_denial_makes_one_decision(db, conn):
    bill = add_bill(conn, "BILL-T80", 8000)
    request_id = payments.propose(conn, "u-100", bill, 80.0, TOMORROW)["request_id"]
    both = threading.Barrier(2)                      # both have read PENDING; now both try to write

    def tap(yes):
        return lambda c: payments.decide(Paused(c, "UPDATE payment_requests", lambda: both.wait(timeout=10)),
                                         request_id, "u-100", yes)
    out = race(db, tap(True), tap(False))
    won = [r for r in out if isinstance(r, str)]
    assert len(won) == 1, out                        # one decision, and the other is refused
    assert all(isinstance(r, (str, payments.Refused)) for r in out), out
    final = conn.execute("SELECT status FROM payment_requests WHERE request_id = ?", (request_id,)).fetchone()[0]
    assert final == won[0]                           # nobody overwrote the winner


def test_a_decision_needs_the_owner_and_a_live_request(conn, monkeypatch):
    bill = add_bill(conn, "BILL-T80", 8000)
    request_id = payments.propose(conn, "u-100", bill, 80.0, TOMORROW)["request_id"]
    with pytest.raises(payments.Refused, match="account holder"):
        payments.decide(conn, request_id, "u-101", True)
    row = conn.execute("SELECT status, decided_by FROM payment_requests WHERE request_id = ?", (request_id,)).fetchone()
    assert tuple(row) == ("PENDING", None)           # the stranger changed nothing
    monkeypatch.setattr(payments, "now", lambda: NOON + payments.APPROVAL_TTL + 1)
    assert payments.decide(conn, request_id, "u-100", True) == "EXPIRED"
    with pytest.raises(payments.Refused, match="no pending request"):
        payments.decide(conn, request_id, "u-100", True)   # a late tap cannot bring it back


# The retry key is bound to the payment it first made (task 2.3).

class WorkerStopped(Exception):
    """The process died: the reply never reached the caller."""


class StopsAtCommit:
    """A connection whose worker stops at commit time, after the write lands or before it does."""

    def __init__(self, conn, after_write):
        self._conn, self._after = conn, after_write

    def commit(self):
        if self._after:
            self._conn.commit()
        raise WorkerStopped

    def __getattr__(self, name):
        return getattr(self._conn, name)


def payments_for(conn, bill_id):
    return [tuple(r) for r in conn.execute("SELECT amount_cents, idem_key FROM payments WHERE bill_id = ?",
                                           (bill_id,))]


def test_a_key_conflict_is_compared_with_the_winner(conn):
    ids = [approve(conn, "BILL-1001", amount, TOMORROW) for amount in (10.0, 12.0)]
    key = f"BILL-1001:{TOMORROW}"

    def winner_lands_first():                         # a $10 payment the first lookup did not see
        conn.execute("INSERT INTO payments VALUES ('PAY-WIN', ?, 'u-100', 'BILL-1001', 1000, ?, 'SCHEDULED', ?)",
                     (ids[0], TOMORROW, key))
    with pytest.raises(payments.Refused, match="different amount"):
        payments.execute(Paused(conn, "INSERT INTO payments", winner_lands_first), ids[1])
    status = conn.execute("SELECT status FROM payment_requests WHERE request_id = ?", (ids[1],)).fetchone()[0]
    assert status == "APPROVED"                        # the $12 request did not complete
    assert payments_for(conn, "BILL-1001") == []       # and the refusal rolled the whole write back


def test_identical_retries_return_one_payment(db, conn):
    first = approve(conn, "BILL-1001", 10.0, TOMORROW)
    start = threading.Barrier(2)
    out = race(db, *[lambda c: (start.wait(timeout=10), payments.execute(c, first))[1]] * 2)   # a double click
    assert out[0]["payment_id"] == out[1]["payment_id"], out
    assert sorted(r["repeat"] for r in out) == [False, True]
    second = approve(conn, "BILL-1001", 10.0, TOMORROW)    # the same $10 again, as a new request
    assert payments.execute(conn, second)["payment_id"] == out[0]["payment_id"]
    assert payments_for(conn, "BILL-1001") == [(1000, f"BILL-1001:{TOMORROW}")]


def test_10_racing_12_on_one_key_lets_one_payload_complete(db, conn):
    ids = [approve(conn, "BILL-1001", amount, TOMORROW) for amount in (10.0, 12.0)]
    start = threading.Barrier(2)

    def run(request_id):
        def job(c):
            start.wait(timeout=10)
            return payments.execute(c, request_id)
        return job
    out = race(db, run(ids[0]), run(ids[1]))
    won = [i for i, r in enumerate(out) if isinstance(r, dict)]
    assert len(won) == 1, out
    assert isinstance(out[1 - won[0]], payments.Refused) and "different amount" in str(out[1 - won[0]])
    assert payments_for(conn, "BILL-1001") == [((1000, 1200)[won[0]], f"BILL-1001:{TOMORROW}")]
    statuses = [conn.execute("SELECT status FROM payment_requests WHERE request_id = ?", (i,)).fetchone()[0]
                for i in ids]
    assert statuses[won[0]] == "EXECUTED" and statuses[1 - won[0]] == "APPROVED"


@pytest.mark.parametrize("after_write", [True, False], ids=["stops after the write", "stops before the write"])
def test_a_worker_that_stops_leaves_one_payment_after_the_retry(db, conn, after_write):
    request_id = approve(conn, "BILL-1001", 10.0, TOMORROW)
    worker = fakedata.connect(db)
    with pytest.raises(WorkerStopped):
        payments.execute(StopsAtCommit(worker, after_write), request_id)
    worker.close()                                    # the process is gone; an open write rolls back
    retry = payments.execute(fakedata.connect(db), request_id)
    assert retry["repeat"] is after_write             # after the write: the first payment comes back
    assert payments_for(conn, "BILL-1001") == [(1000, f"BILL-1001:{TOMORROW}")]


def test_an_executed_request_pays_nothing_new_under_another_key(conn):
    request_id = approve(conn, "BILL-1001", 10.0, TOMORROW)
    first = payments.execute(conn, request_id)
    again = payments.execute(conn, request_id, key="run-2:activity-1")   # a new run of the workflow
    assert again == {**first, "repeat": True}
    assert len(payments_for(conn, "BILL-1001")) == 1
