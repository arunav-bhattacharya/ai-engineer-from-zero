# helper/transfer/answer.py
"""The worked answer to the transfer cases. Read it after you submit your own.
It keeps every rule of helper/payments.py and adds one function: when a bill changes (a dispute opens, or it
closes at a new amount), every request that has not run yet is cancelled. The user is asked again, so an
approval always matches the bill as it is now.
Grade it: uv run python -m helper.transfer.grade --impl helper.transfer.answer
"""
from helper.payments import *          # noqa: F401,F403  propose, decide, execute, Refused, transaction
from helper.payments import transaction


def bill_changed(conn, bill_id, status, amount_due_cents):
    """Record the new state of a bill and cancel its open requests, in one transaction.
    Returns the ids of the cancelled requests, so the app can tell the user what to approve again."""
    with transaction(conn):
        open_ids = [r[0] for r in conn.execute("SELECT request_id FROM payment_requests WHERE bill_id = ? "
                                               "AND status IN ('PENDING', 'APPROVED')", (bill_id,))]
        conn.execute("UPDATE bills SET status = ?, amount_due_cents = ? WHERE bill_id = ?",
                     (status, amount_due_cents, bill_id))
        conn.execute("UPDATE payment_requests SET status = 'CANCELLED' WHERE bill_id = ? "
                     "AND status IN ('PENDING', 'APPROVED')", (bill_id,))
    return open_ids
