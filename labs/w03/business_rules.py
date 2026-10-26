# w03/business_rules.py: a valid shape can still carry a wrong value (no model call)
from datetime import date
from w03.payment_schema import PaymentRequest


def check(req: PaymentRequest) -> list[str]:
    """Business rules that no JSON schema can express."""
    problems = []
    if req.amount is not None and req.amount <= 0:
        problems.append("amount must be above zero")
    if req.pay_date and date.fromisoformat(req.pay_date) < date.today():
        problems.append("pay_date is in the past")
    return problems


reply = '{"intent": "pay_bill", "amount": -120.5, "pay_date": "2020-01-01", "summary": "Pay it."}'
req = PaymentRequest.model_validate_json(reply)
print("schema: ok")
print("business rules:", check(req) or "ok")
