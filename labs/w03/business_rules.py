# w03/business_rules.py: a valid shape can have a wrong value, so your code checks the values
#   uv run python w03/business_rules.py    # the local model: no key, no cost
from datetime import date

from w03.payment_schema import MESSAGE, PaymentRequest

RUNS = 5
CASES = {
    "clear": MESSAGE,
    "next Friday": "Hi, please pay 120.50 toward my card statement next Friday. Thanks!",
    "off topic": "What is the capital of Australia?",
}


def check(req: PaymentRequest, message: str) -> list[str]:
    """Rules that a JSON schema cannot express. Return the list of problems."""
    problems = []
    if req.amount is not None:
        if req.amount <= 0:
            problems.append("amount is not above zero")
        if f"{req.amount:g}" not in message:  # 120.5 is in "120.50"
            problems.append("amount is not in the message")
    if req.pay_date is not None:
        try:
            date.fromisoformat(req.pay_date)
        except ValueError:
            problems.append("pay_date is not a date")
        if req.pay_date not in message:
            problems.append("pay_date is not in the message")
    return problems


if __name__ == "__main__":
    from w03.extract_openai import extract  # a schema-forced reply from the local model

    for name, message in CASES.items():
        print(f"\n{name}: {message}")
        for run in range(RUNS):
            req = extract(message)  # the shape is always valid
            found = check(req, message)
            print(f"  intent={req.intent} amount={req.amount} pay_date={req.pay_date}  rules: {found or 'ok'}")
