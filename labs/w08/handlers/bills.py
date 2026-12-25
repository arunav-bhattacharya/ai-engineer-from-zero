# w08/handlers/bills.py: the code behind the operations with the tag "bills". Fake data.
BILLS = [
    {"billId": "BILL-1001", "userId": "u-100", "payee": "City Power", "amountDueUsd": 84.20, "dueDate": "2026-12-28", "status": "UNPAID"},
    {"billId": "BILL-1002", "userId": "u-100", "payee": "Metro Water", "amountDueUsd": 41.75, "dueDate": "2027-01-03", "status": "UNPAID"},
    {"billId": "BILL-2001", "userId": "u-200", "payee": "Metro Water", "amountDueUsd": 55.00, "dueDate": "2026-12-30", "status": "UNPAID"},
]


def _mine(user_id):
    return [{k: v for k, v in b.items() if k != "userId"} for b in BILLS if b["userId"] == user_id]


def list_bills(user_id, payee="", status="ANY"):
    return [b for b in _mine(user_id) if payee.lower() in b["payee"].lower() and status in ("ANY", b["status"])]


def get_bill(user_id, bill_id):
    for bill in _mine(user_id):
        if bill["billId"] == bill_id:
            return bill
    raise ValueError(f"No bill '{bill_id}' for this user. Call listBills for the IDs.")
