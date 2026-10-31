# pya/payment_demo.py: validate JSON text into a Payment, and back (pyd3)
from decimal import Decimal

from pya.models import Payment

text = '{"payment_id": "P-1001", "biller": "Power Co", "amount": "84.20", "status": "settled", "paid_on": "2026-11-03"}'

p = Payment.model_validate_json(text)           # JSON text -> checked object
print(repr(p))
print(p.amount + Decimal("1.00"), p.paid_on.year)
print(p.model_dump())                            # object -> dict
print(p.model_dump_json())                       # object -> JSON text

row = {"payment_id": "P-1002", "biller": "Net Co", "amount": 59.99, "status": "pending"}
print(Payment.model_validate(row))               # dict -> checked object
