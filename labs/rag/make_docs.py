# rag/make_docs.py
"""Write 7 short help docs for Acme BillPay, a FAKE bill-payment product.
Every rule, fee and time below is made up for practice.
Run from the repo root: uv run python -m rag.make_docs
"""
from pathlib import Path

DOCS_DIR = Path(__file__).parent / "docs"

DOCS = {
    "autopay.md": """# AutoPay
## Turning AutoPay on
Go to Settings > AutoPay and pick a bank account. AutoPay starts with your next statement.
## Amount options
Pay the minimum due, the full statement balance, or a fixed amount from $25 to $5,000.
## When AutoPay runs
AutoPay runs 2 days before the due date. If that day is a weekend or holiday, it runs the business day before.
## Turning AutoPay off
Turn it off at least 3 days before the due date. If you turn it off later, the next AutoPay may still run.
""",
    "payment-methods.md": """# Payment methods
## Bank account
Pay from a US checking or savings account. Bank payments are free.
## Debit card
Debit card payments post faster but cost $3 per payment.
## Not accepted
You cannot pay with another credit card, a gift card, or cash.
## Adding a bank account
We send two small test deposits. Enter both amounts in the app to confirm the account. This takes 1 to 2 business days.
""",
    "cutoff-times.md": """# Cutoff times
## Same-day posting
Payments made before 8 pm Eastern on a business day post the same day.
## After the cutoff
Payments made after 8 pm Eastern, or on weekends and bank holidays, post the next business day.
## On-time rule
A payment is on time if it posts by 11:59 pm Eastern on the due date.
## Available credit
After a bank payment, your available credit can take up to 3 business days to update.
""",
    "late-fees.md": """# Late fees
## When a late fee applies
If at least the minimum due has not posted by the due date, we charge a late fee.
## Fee amount
The late fee is $30.
## Courtesy waiver
You can ask us to waive one late fee every 12 months. Go to Help > Fees > Request a waiver.
## Credit reporting
We report a payment as late to credit bureaus only when it is 30 or more days past due.
""",
    "scheduled-payments.md": """# Scheduled payments
## Scheduling ahead
You can schedule a one-time payment up to 60 days ahead.
## Editing or cancelling
Edit or cancel a scheduled payment in Activity > Scheduled until 8 pm Eastern the business day before it runs. A payment marked Processing cannot be changed.
## Limits
Each payment can be from $1 to $10,000. You can make up to 3 payments a day.
## Duplicate check
If you submit two payments for the same amount on the same day, we ask you to confirm the second one.
""",
    "failed-payments.md": """# Failed payments
## Why payments fail
Your bank can return a payment for low funds, a closed account, or wrong account details.
## Returned payment fee
A returned payment costs $25, and the payment amount is added back to your balance.
## AutoPay after a return
If an AutoPay payment is returned, AutoPay is paused. Fix the bank account, then turn AutoPay back on.
## No automatic retry
We do not retry a returned payment. Make a new payment from a working account.
""",
    "security.md": """# Security
## Card numbers
The app shows only the last 4 digits of your card. Support will never ask for your full card number or PIN.
## New devices
Signing in on a new device needs a one-time code sent by text or email.
## Suspicious payments
If you see a payment you did not make, lock your card in Settings > Security and call support.
""",
}

DOCS_DIR.mkdir(exist_ok=True)
for name, text in DOCS.items():
    (DOCS_DIR / name).write_text(text, encoding="utf-8")
print(f"Wrote {len(DOCS)} docs to {DOCS_DIR}")
