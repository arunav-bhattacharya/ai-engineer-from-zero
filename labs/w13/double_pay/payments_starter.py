# w13/double_pay/payments_starter.py
"""STARTER WITH A KNOWN BUG, kept on purpose for the double-payment exercise. Do not use it in the helper.
This is helper/payments.py before the fix. propose() checks each amount against amount_due_cents alone,
so $80 on one date and $80 on another date both pass for one $80 bill: the bill can be paid twice.
The reference fix is helper/payments.py: it counts every open request and payment for the bill once.
tests/test_double_pay_starter.py shows the bug here and checks that the reference refuses the same calls.
"""
import time
import uuid
from datetime import date, timedelta

MIN_CENTS, MAX_CENTS = 100, 1_000_000     # $1 to $10,000: the same limits as the policy doc
MAX_DAYS_AHEAD = 60
APPROVAL_TTL = 15 * 60                    # seconds; an unanswered request expires, never approves


def now():
    """Seconds since the epoch. Tests replace this with a fixed clock."""
    return time.time()


def today():
    return date.fromtimestamp(now())


class Refused(ValueError):
    """A rule said no. The message says how to fix the call, so the model can recover."""


def propose(conn, user_id, bill_id, amount_usd, pay_date):
    bill = conn.execute("SELECT * FROM bills WHERE bill_id = ? AND user_id = ?", (bill_id, user_id)).fetchone()
    if bill is None:
        raise Refused(f"No bill '{bill_id}' for this user. Call billpay_find_bills for valid IDs.")
    cents, top = round(amount_usd * 100), min(bill["amount_due_cents"], MAX_CENTS)
    if not MIN_CENTS <= cents <= top:
        raise Refused(f"amount_usd must be from 1.00 to {top / 100:.2f} for this bill.")
    try:
        when = date.fromisoformat(pay_date)
    except ValueError:
        raise Refused(f"pay_date '{pay_date}' is not a YYYY-MM-DD date.") from None
    last = today() + timedelta(days=MAX_DAYS_AHEAD)
    if not today() <= when <= last:
        raise Refused(f"pay_date must be from {today()} to {last}.")
    same = conn.execute("SELECT request_id FROM payment_requests WHERE user_id = ? AND bill_id = ? AND "
                        "amount_cents = ? AND pay_date = ? AND status = 'PENDING'",
                        (user_id, bill_id, cents, str(when))).fetchone()
    request_id = same[0] if same else "PRQ-" + uuid.uuid4().hex[:8].upper()   # asking twice = same request
    if not same:
        conn.execute("INSERT INTO payment_requests VALUES (?, ?, ?, ?, ?, 'PENDING', ?, NULL)",
                     (request_id, user_id, bill_id, cents, str(when), now() + APPROVAL_TTL))
        conn.commit()
    last4 = conn.execute("SELECT card_last4 FROM users WHERE user_id = ?", (user_id,)).fetchone()[0]
    return {"request_id": request_id, "status": "AWAITING_APPROVAL",
            "summary": f"Pay ${cents / 100:.2f} to {bill['payee']} on {when} from the card ending {last4}"}


def decide(conn, request_id, approver_id, approve):
    """Called by the app when a person taps Approve or Deny. Every check fails closed."""
    row = conn.execute("SELECT * FROM payment_requests WHERE request_id = ?", (request_id,)).fetchone()
    if row is None or row["status"] != "PENDING":
        raise Refused(f"no pending request {request_id}")
    if approver_id != row["user_id"]:
        raise Refused("only the account holder can approve this payment")
    status = "EXPIRED" if now() > row["expires_at"] else ("APPROVED" if approve else "DENIED")
    conn.execute("UPDATE payment_requests SET status = ?, decided_by = ? WHERE request_id = ?",
                 (status, approver_id, request_id))
    conn.commit()
    return status


def execute(conn, request_id, key=None):
    """Schedule an approved payment once. Safe to call again after a crash, a retry or a double click."""
    row = conn.execute("SELECT * FROM payment_requests WHERE request_id = ?", (request_id,)).fetchone()
    if row is None or row["status"] not in ("APPROVED", "EXECUTED"):
        raise Refused(f"request {request_id} is not approved")
    key = key or f"{row['bill_id']}:{row['pay_date']}"    # business identity: one payment per bill per day
    want = (row["user_id"], row["bill_id"], row["amount_cents"], row["pay_date"])
    old = conn.execute("SELECT * FROM payments WHERE idem_key = ?", (key,)).fetchone()
    if old and (old["user_id"], old["bill_id"], old["amount_cents"], old["pay_date"]) != want:
        raise Refused(f"key {key} already paid a different amount; show both to the user")
    if old:                                               # a retry, a crash or a double click: no new payment
        conn.execute("UPDATE payment_requests SET status = 'EXECUTED' WHERE request_id = ?", (request_id,))
        conn.commit()
        return {"payment_id": old["payment_id"], "status": old["status"], "repeat": True}
    payment_id = "PAY-" + uuid.uuid4().hex[:6].upper()
    conn.execute("INSERT INTO payments VALUES (?, ?, ?, ?, ?, ?, 'SCHEDULED', ?) ON CONFLICT (idem_key) DO NOTHING",
                 (payment_id, request_id, *want, key))
    conn.execute("UPDATE payment_requests SET status = 'EXECUTED' WHERE request_id = ?", (request_id,))
    conn.commit()
    got = conn.execute("SELECT payment_id, status FROM payments WHERE idem_key = ?", (key,)).fetchone()
    return {"payment_id": got[0], "status": got[1], "repeat": got[0] != payment_id}
