# w05/make_sample_docs.py
"""Write 5 small FAKE help docs with planted problems, for corpus_stats.py and chunkers.py.
Planted: a near-copy (one word changed), a table, an old version, and a footer in 4 docs.
Run: uv run python w05/make_sample_docs.py
"""
from pathlib import Path

OUT = Path(__file__).parent / "sample_docs"
FOOTER = "\nQuestions? Contact Acme BillPay support at any time, day or night.\n"
AUTOPAY = """# AutoPay
## Turning AutoPay on
Go to Settings > AutoPay and pick a bank account. AutoPay starts with your next statement.
## When AutoPay runs
AutoPay runs 2 days before the due date. If that day is a weekend or holiday, it runs the business day before.
## Turning AutoPay off
Turn it off at least 3 days before the due date. If you turn it off later, the next AutoPay may still run.
"""
DOCS = {
    "autopay.md": AUTOPAY + FOOTER,
    "autopay-faq.md": AUTOPAY.replace("runs 2 days", "runs 3 days") + FOOTER,   # the near-copy
    "fees.md": """# Fees
## Payment fees
| Method | Fee |
|---|---|
| Bank account | Free |
| Debit card | $3 per payment |
## Late fee
The late fee is $30. You can ask us to waive one late fee every 12 months.
""" + FOOTER,
    "fees-2024.md": """# Fees (2024)
## Payment fees
Bank payments are free. Debit card payments cost $2 per payment.
## Late fee
The late fee is $35.
""" + FOOTER,
    "disputes.md": """# Disputes
## Opening a dispute
If you do not recognize a charge, open a dispute in Activity > Charges within 60 days of the statement. \
Pick a reason and add any photos or receipts. We confirm your dispute by email within 1 business day.
## While we review
You do not have to pay the disputed amount while we review it. Interest on that amount is paused. \
Most reviews finish within 30 days.
""",
}

OUT.mkdir(exist_ok=True)
for name, text in DOCS.items():
    (OUT / name).write_text(text, encoding="utf-8")
print(f"Wrote {len(DOCS)} docs to {OUT}")
