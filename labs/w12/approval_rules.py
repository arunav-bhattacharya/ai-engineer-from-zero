# w12/approval_rules.py
"""Try to get past the approval three ways: the wrong person, silence, and running before anyone decides.
No model call. Run from the repo root: uv run python w12/approval_rules.py
"""
import time

from helper import fakedata, payments

fakedata.build()                                   # reset helper/data/helper.db
conn = fakedata.connect()
due = conn.execute("SELECT due_date FROM bills WHERE bill_id = 'BILL-1001'").fetchone()[0]


def attempt(label, fn, *args):
    try:
        print(f"{label:<28} {fn(*args)}")
    except payments.Refused as e:
        print(f"{label:<28} refused: {e}")


req = payments.propose(conn, "u-100", "BILL-1001", 25.0, due)["request_id"]
attempt("execute before a decision", payments.execute, conn, req)
attempt("approve as u-101", payments.decide, conn, req, "u-101", True)
conn.execute("UPDATE payment_requests SET expires_at = ? WHERE request_id = ?", (time.time() - 1, req))
attempt("approve after 15 minutes", payments.decide, conn, req, "u-100", True)
attempt("execute the expired one", payments.execute, conn, req)
