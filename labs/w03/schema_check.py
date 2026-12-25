# w03/schema_check.py: Pydantic checks each field of a reply
#   uv run python w03/schema_check.py    # no model call
from pydantic import ValidationError
from w03.payment_schema import PaymentRequest

good = '{"intent": "Pay_Bill", "amount": 120.5, "pay_date": "2026-11-20", "summary": "Pay the card bill."}'
bad = '{"intent": "pay_bill", "amount": "lots", "summary": "Pay it."}'

print(PaymentRequest.model_validate_json(good))
try:
    PaymentRequest.model_validate_json(bad)
except ValidationError as e:
    print(f"\n{e.error_count()} errors:\n{e}")
