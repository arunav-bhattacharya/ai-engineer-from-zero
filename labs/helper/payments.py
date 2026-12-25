# helper/payments.py
"""The money rules live here, in code. The model can only propose a payment; a person approves it,
and execute() runs it exactly once. Imported by helper/tools.py and helper/main.py.
"""
import time
import uuid
from contextlib import contextmanager
from datetime import date, timedelta

MIN_CENTS, MAX_CENTS = 100, 1_000_000     # $1 to $10,000: the same limits as the policy doc
MAX_DAYS_AHEAD = 60
APPROVAL_TTL = 15 * 60                    # seconds; an unanswered request expires, never approves
PARTIAL_PAYMENTS = True                   # several payments can share a bill; together they stay within the amount due
# What still holds money on a bill: open requests, plus payments that did not fail. An executed request counts
# once, as its payment row. Denied and expired requests hold nothing.
HELD = """SELECT COALESCE(SUM(amount_cents), 0) FROM (
    SELECT amount_cents FROM payment_requests
     WHERE bill_id = :bill AND (status = 'APPROVED' OR (status = 'PENDING' AND expires_at >= :now))
    UNION ALL
    SELECT amount_cents FROM payments WHERE bill_id = :bill AND status IN ('SCHEDULED', 'POSTED'))"""


def now():
    """Seconds since the epoch. Tests replace this with a fixed clock."""
    return time.time()


def today():
    return date.fromtimestamp(now())


class Refused(ValueError):
    """A rule said no. The message says how to fix the call, so the model can recover."""


@contextmanager
def transaction(conn, begin="BEGIN IMMEDIATE"):
    """All of the block commits, or none of it does. A refusal leaves no half-written rows.
    BEGIN IMMEDIATE takes the write lock before the first read, so no other writer can change what this
    block read until it commits. Two workers that check the same balance then run one after the other."""
    if conn.in_transaction:
        conn.commit()                     # finish the caller's open work first
    conn.execute(begin)
    try:
        yield
        conn.commit()
    except BaseException:
        conn.rollback()
        raise


def open_bill(conn, bill_id, user_id):
    bill = conn.execute("SELECT * FROM bills WHERE bill_id = ? AND user_id = ?", (bill_id, user_id)).fetchone()
    if bill is None:
        raise Refused(f"No bill '{bill_id}' for this user. Call billpay_find_bills for valid IDs.")
    if bill["status"] != "UNPAID":
        raise Refused(f"Bill {bill_id} is {bill['status']}, so there is nothing to pay.")
    return bill


def held_cents(conn, bill_id):
    return conn.execute(HELD, {"bill": bill_id, "now": now()}).fetchone()[0]


def propose(conn, user_id, bill_id, amount_usd, pay_date):
    cents = round(amount_usd * 100)       # integer cents from here on: no float sums of money
    with transaction(conn):
        bill = open_bill(conn, bill_id, user_id)
        try:
            when = date.fromisoformat(pay_date)
        except ValueError:
            raise Refused(f"pay_date '{pay_date}' is not a YYYY-MM-DD date.") from None
        last = today() + timedelta(days=MAX_DAYS_AHEAD)
        if not today() <= when <= last:
            raise Refused(f"pay_date must be from {today()} to {last}.")
        conn.execute("UPDATE payment_requests SET status = 'EXPIRED' WHERE bill_id = ? AND status = 'PENDING' "
                     "AND expires_at < ?", (bill_id, now()))      # release what nobody answered in time
        same = conn.execute("SELECT request_id FROM payment_requests WHERE user_id = ? AND bill_id = ? AND "
                            "amount_cents = ? AND pay_date = ? AND status = 'PENDING'",
                            (user_id, bill_id, cents, str(when))).fetchone()
        if same:                                                 # asking twice = same request
            request_id = same[0]
        else:
            due, held = bill["amount_due_cents"], held_cents(conn, bill_id)
            top = min(due - held, MAX_CENTS)
            low = MIN_CENTS if PARTIAL_PAYMENTS else top
            if top < MIN_CENTS:
                raise Refused(f"Nothing is left to pay on {bill_id}: all ${due / 100:.2f} is already requested or paid.")
            if not low <= cents <= top:
                raise Refused(f"amount_usd must be from {low / 100:.2f} to {top / 100:.2f} for this bill "
                              f"(${held / 100:.2f} of ${due / 100:.2f} is already requested or paid).")
            request_id = "PRQ-" + uuid.uuid4().hex[:8].upper()
            conn.execute("INSERT INTO payment_requests VALUES (?, ?, ?, ?, ?, 'PENDING', ?, NULL)",
                         (request_id, user_id, bill_id, cents, str(when), now() + APPROVAL_TTL))
        last4 = conn.execute("SELECT card_last4 FROM users WHERE user_id = ?", (user_id,)).fetchone()[0]
    return {"request_id": request_id, "status": "AWAITING_APPROVAL",
            "summary": f"Pay ${cents / 100:.2f} to {bill['payee']} on {when} from the card ending {last4}"}


def decide(conn, request_id, approver_id, approve):
    """Called by the app when a person taps Approve or Deny. Every check fails closed.
    One UPDATE changes the request only while it is still PENDING, unexpired and owned by the approver.
    If a second tap comes in at the same moment, its UPDATE matches no row, so it cannot overwrite the first."""
    status = "APPROVED" if approve else "DENIED"
    with transaction(conn, "BEGIN"):      # the first statement writes, so it waits for the lock by itself
        changed = conn.execute("UPDATE payment_requests SET status = ?, decided_by = ? WHERE request_id = ? AND "
                               "user_id = ? AND status = 'PENDING' AND expires_at >= ?",
                               (status, approver_id, request_id, approver_id, now())).rowcount
        if changed == 1:
            return status
        row = conn.execute("SELECT * FROM payment_requests WHERE request_id = ?", (request_id,)).fetchone()
        if row is None or row["status"] != "PENDING":
            raise Refused(f"no pending request {request_id}")
        if approver_id != row["user_id"]:
            raise Refused("only the account holder can approve this payment")
        conn.execute("UPDATE payment_requests SET status = 'EXPIRED' WHERE request_id = ? AND status = 'PENDING'",
                     (request_id,))       # silence never approves
    return "EXPIRED"


def same_payment(pay, want):
    return (pay["user_id"], pay["bill_id"], pay["amount_cents"], pay["pay_date"]) == want


def execute(conn, request_id, key=None):
    """Schedule an approved payment once. Safe to call again after a crash, a retry or a double click.
    A key belongs to the first payment written under it: the same user, bill, amount and date. A retry
    with that payment gets the first result back. Any other payment under the key is refused."""
    with transaction(conn):
        row = conn.execute("SELECT * FROM payment_requests WHERE request_id = ?", (request_id,)).fetchone()
        if row is None or row["status"] not in ("APPROVED", "EXECUTED"):
            raise Refused(f"request {request_id} is not approved")
        key = key or f"{row['bill_id']}:{row['pay_date']}"    # business identity: one payment per bill per day
        want = (row["user_id"], row["bill_id"], row["amount_cents"], row["pay_date"])
        old = conn.execute("SELECT * FROM payments WHERE idem_key = ?", (key,)).fetchone()
        if old is None and row["status"] == "EXECUTED":       # already paid, now asked under a new key
            old = conn.execute("SELECT * FROM payments WHERE request_id = ?", (request_id,)).fetchone()
        if old is None:
            bill = open_bill(conn, row["bill_id"], row["user_id"])   # check again: the bill can change
            if held_cents(conn, row["bill_id"]) > bill["amount_due_cents"]:
                raise Refused(f"bill {row['bill_id']} now has less due than its approved payments; ask the user again")
            payment_id = "PAY-" + uuid.uuid4().hex[:6].upper()
            wrote = conn.execute("INSERT INTO payments VALUES (?, ?, ?, ?, ?, ?, 'SCHEDULED', ?) "
                                 "ON CONFLICT (idem_key) DO NOTHING", (payment_id, request_id, *want, key)).rowcount
            if not wrote:                                     # another writer got the key first: read its row
                old = conn.execute("SELECT * FROM payments WHERE idem_key = ?", (key,)).fetchone()
        if old is not None and not same_payment(old, want):
            raise Refused(f"key {key} already paid a different amount; show both to the user")
        conn.execute("UPDATE payment_requests SET status = 'EXECUTED' WHERE request_id = ?", (request_id,))
    if old is not None:                                       # a retry, a crash or a double click
        return {"payment_id": old["payment_id"], "status": old["status"], "repeat": True}
    return {"payment_id": payment_id, "status": "SCHEDULED", "repeat": False}
