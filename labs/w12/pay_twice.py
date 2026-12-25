# w12/pay_twice.py
"""Approve one payment, then run the executor twice, as a crash and a retry would. No model call.
Run from the repo root: uv run python w12/pay_twice.py
"""
from helper import fakedata, payments

fakedata.build()                                   # reset helper/data/helper.db
conn = fakedata.connect()
bill = conn.execute("SELECT * FROM bills WHERE bill_id = 'BILL-1001'").fetchone()
req = payments.propose(conn, "u-100", "BILL-1001", bill["amount_due_cents"] / 100, bill["due_date"])
print("proposed:", req["request_id"], req["summary"])
print("decided: ", payments.decide(conn, req["request_id"], "u-100", True))
print("execute: ", payments.execute(conn, req["request_id"]))
print("again:   ", payments.execute(conn, req["request_id"]))      # the retry after a crash
rows = conn.execute("SELECT COUNT(*) FROM payments WHERE bill_id = 'BILL-1001'").fetchone()[0]
print(f"payments for BILL-1001: {rows}")
