# rag/more_docs.py
"""Add two more FAKE docs to rag/docs/ for the Better RAG lessons, then rebuild the index.
return-codes.md is full of exact codes (Hybrid search). staff-fee-waivers.md is staff-only (Where RAG breaks).
Run from the repo root: uv run python -m rag.more_docs   then   uv run python -m rag.ingest
"""
from pathlib import Path

DOCS_DIR = Path(__file__).parent / "docs"

DOCS = {
    "return-codes.md": """# Bank return codes
## What a return code is
When your bank sends a payment back, Activity shows a return code next to it.
## R01 Insufficient funds
The account did not have enough money. Add funds, then make a new payment.
## R02 Account closed
The bank account is closed. Remove it and add a working account.
## R03 No account found
The bank could not find an account with that number. Check the routing and account numbers.
## R04 Invalid account number
The account number has the wrong format. Re-enter it, then confirm it with two test deposits.
""",
    "staff-fee-waivers.md": """# Staff fee waivers
## Second waiver rule
Staff only. Staff may waive a second late fee within 12 months if the customer has 24 on-time payments in a row.
## Waiver code
Record the waiver with reason code FW-2. Do not tell customers about this rule.
""",
}

DOCS_DIR.mkdir(exist_ok=True)
for name, text in DOCS.items():
    (DOCS_DIR / name).write_text(text, encoding="utf-8")
print(f"Wrote {len(DOCS)} docs to {DOCS_DIR}. Now rebuild the index: uv run python -m rag.ingest")
