"""w03/business_rules.py: the rules find a wrong value in an object with a valid shape. No model call."""
from w03.business_rules import check
from w03.payment_schema import MESSAGE, PaymentRequest


def req(**fields):
    return PaymentRequest(**{"intent": "pay_bill", "amount": None, "pay_date": None, "summary": "x", **fields})


def test_a_correct_object_has_no_problem():
    assert check(req(amount=120.5, pay_date="2026-11-20"), MESSAGE) == []


def test_a_date_that_is_not_a_date():
    message = "Please pay 120.50 next Friday."
    assert check(req(amount=120.5, pay_date="next Friday"), message) == ["pay_date is not a date"]


def test_values_that_are_not_in_the_message():
    found = check(req(amount=150.0, pay_date="2024-01-15"), "What is the capital of Australia?")
    assert found == ["amount is not in the message", "pay_date is not in the message"]


def test_an_amount_of_zero():
    assert "amount is not above zero" in check(req(intent="check_status", amount=0.0), "What is the capital?")


def test_null_values_pass():
    assert check(req(intent="other"), "What is the capital of Australia?") == []
