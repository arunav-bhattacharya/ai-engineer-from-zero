# w08/break_tools.py: three bad requests, sent straight to the tools. No model.
from datetime import date, timedelta
from billpay_tools import run_tool

today = date.today()
pay = "billpay_schedule_payment"
print(run_tool(pay, {"bill_id": "BILL-1001", "amount_usd": 5000, "pay_date": str(today)}, "u-100"))
print(run_tool(pay, {"bill_id": "BILL-1001", "amount_usd": 84.20, "pay_date": str(today - timedelta(days=1))}, "u-100"))
print(run_tool(pay, {"bill_id": "BILL-2001", "amount_usd": 55.00, "pay_date": str(today)}, "u-100"))
print(run_tool("billpay_find_bills", {"payee": "water"}, "u-100"))
