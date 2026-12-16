# w08/handlers/payments.py: the code behind the operations with the tag "payments". Fake data, in memory.
import hashlib

from w08.handlers.bills import get_bill

PAYMENTS = {"PAY-0042": {"userId": "u-100", "billId": "BILL-1001", "amountUsd": 84.20, "status": "POSTED"},
            "PAY-0043": {"userId": "u-100", "billId": "BILL-1002", "amountUsd": 41.75, "status": "FAILED", "reason": "bank account closed"},
            "PAY-0044": {"userId": "u-100", "billId": "BILL-1002", "amountUsd": 41.75, "status": "SCHEDULED"}}


def _show(payment_id):
    return {"paymentId": payment_id, **{k: v for k, v in PAYMENTS[payment_id].items() if k != "userId"}}


def list_payments(user_id, status="ANY"):
    return [_show(i) for i, p in PAYMENTS.items() if p["userId"] == user_id and status in ("ANY", p["status"])]


def get_payment(user_id, payment_id):
    if PAYMENTS.get(payment_id, {}).get("userId") != user_id:
        raise ValueError(f"No payment '{payment_id}' for this user. Call listPayments for the IDs.")
    return _show(payment_id)


def get_receipt(user_id, payment_id):
    if get_payment(user_id, payment_id)["status"] != "POSTED":
        raise ValueError(f"{payment_id} is not posted, so it has no receipt.")
    return {"paymentId": payment_id, "confirmation": "C-" + payment_id[-4:]}


def create_payment(user_id, bill_id, amount_usd, pay_date):
    bill = get_bill(user_id, bill_id)
    if not 0 < amount_usd <= bill["amountDueUsd"]:
        raise ValueError(f"amountUsd must be above 0 and at most {bill['amountDueUsd']}.")
    # The ID comes from the request, so the same request gives the same payment and not a second one.
    payment_id = "PAY-" + hashlib.sha256(f"{user_id}|{bill_id}|{amount_usd}|{pay_date}".encode()).hexdigest()[:6].upper()
    PAYMENTS.setdefault(payment_id, {"userId": user_id, "billId": bill_id, "amountUsd": amount_usd,
                                     "payDate": pay_date, "status": "SCHEDULED"})
    return _show(payment_id)


def cancel_payment(user_id, payment_id):
    if get_payment(user_id, payment_id)["status"] != "SCHEDULED":
        raise ValueError(f"{payment_id} is not SCHEDULED, so it cannot stop now.")
    PAYMENTS[payment_id]["status"] = "CANCELLED"
    return _show(payment_id)
