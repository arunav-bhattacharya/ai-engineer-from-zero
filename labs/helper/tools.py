# helper/tools.py
"""The account tools. The two read tools are Week 8's, unchanged. The third only REQUESTS a payment;
Week 8's billpay_schedule_payment stays out. No model code here, so every tool runs without a model.
Try it from the repo root (after uv run python -m helper.fakedata): uv run python -m helper.tools
"""
import json

import w08.billpay_tools as week8          # Week 8, Lesson 7: schemas and read functions
from helper import fakedata, payments

READ_TOOLS = [t for t in week8.TOOLS if t["name"] in ("billpay_find_bills", "billpay_get_payment_status")]
REQUEST_TOOL = {
    "name": "billpay_request_payment", "strict": True,
    "description": "Ask the user to approve one payment for one of their bills. This does NOT pay: the app "
                   "shows the user a summary, and they approve or deny it. Find the bill first with "
                   "billpay_find_bills, then call this once. Returns a request_id.",
    "input_schema": week8.obj({"bill_id": week8.text("Bill ID from billpay_find_bills, for example BILL-1001"),
                               "amount_usd": {"type": "number", "description": "US dollars, for example 84.20"},
                               "pay_date": week8.text("YYYY-MM-DD, from today to 60 days ahead")})}
TOOLS = READ_TOOLS + [REQUEST_TOOL]
FUNCTIONS = {"billpay_find_bills": week8.find_bills, "billpay_get_payment_status": week8.get_payment_status,
             "billpay_request_payment": payments.propose}


def run_tool(name, args, user_id):
    """Run one call against helper/data/helper.db. Returns (text, is_error).
    user_id comes from login, never from the model."""
    if name not in FUNCTIONS:
        return f"Unknown tool '{name}'. Available: {', '.join(FUNCTIONS)}.", True
    conn = fakedata.connect()
    try:
        return json.dumps(FUNCTIONS[name](conn, user_id, **args)), False
    except (ValueError, TypeError) as e:      # payments.Refused is a ValueError too
        return f"Error: {e}", True
    finally:
        conn.close()


if __name__ == "__main__":   # every tool, with no model at all
    bills = json.loads(run_tool("billpay_find_bills", {"payee": "power"}, "u-100")[0])
    print("find:   ", bills)
    print("status: ", run_tool("billpay_get_payment_status", {"payment_id": "PAY-0042"}, "u-100")[0])
    bill = next(b for b in bills if b["status"] == "UNPAID")
    req = {"bill_id": bill["bill_id"], "amount_usd": bill["amount_due_usd"], "pay_date": bill["due_date"]}
    print("request:", run_tool("billpay_request_payment", req, "u-100")[0])
    print("again:  ", run_tool("billpay_request_payment", req, "u-100")[0])    # same request_id
    print("other:  ", run_tool("billpay_request_payment", {**req, "bill_id": "BILL-1004"}, "u-100")[0])
