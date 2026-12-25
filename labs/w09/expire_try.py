# w09/expire_try.py: silence means no. Shrink the deadline, wait past it, then try to approve.
# Run: uv run python w09/expire_try.py
import time

import approvals as a   # same folder

a.TTL_SECONDS = 2
p = a.propose("u-100", "billpay_schedule_payment", {"bill_id": "BILL-1001", "amount_usd": 84.2, "pay_date": "2030-01-15"})
print("proposed", p["request_id"], "| waiting 3 seconds without an answer")
time.sleep(3)
try:
    a.decide(p["request_id"], "u-100", True, p["digest"])
except a.ApprovalError as e:
    print("approve after the deadline -> refused:", e)
