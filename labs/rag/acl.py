# rag/acl.py
"""Filter by user BEFORE ranking, so restricted chunks never reach the prompt.
Run from the repo root: uv run python -m rag.acl
"""
from rag.hybrid import hybrid

EVERYONE = {"customer", "staff"}
# Who may read each doc. Real systems store this on every chunk at ingest (a column or metadata).
# Safe default: a doc that is not listed here is visible to nobody, so a new doc cannot leak by accident.
ACCESS = {
    "autopay.md": EVERYONE, "payment-methods.md": EVERYONE, "cutoff-times.md": EVERYONE,
    "late-fees.md": EVERYONE, "scheduled-payments.md": EVERYONE, "failed-payments.md": EVERYONE,
    "security.md": EVERYONE, "return-codes.md": EVERYONE,
    "staff-fee-waivers.md": {"staff"},
}
CUSTOMER = {"id": "cust-1001", "roles": {"customer"}}   # fake users for practice
AGENT = {"id": "agent-7", "roles": {"staff"}}


def allowed_for(user):
    """A keep() filter for hybrid(): True only if this user may read the chunk's doc."""
    def keep(chunk):
        return bool(ACCESS.get(chunk["source"], set()) & user["roles"])
    return keep


if __name__ == "__main__":
    question = "Can you waive a second late fee for me this year?"
    print("no filter:", [h["id"] for h in hybrid(question)])
    for user in (CUSTOMER, AGENT):
        print(f"{user['id']:9}:", [h["id"] for h in hybrid(question, keep=allowed_for(user))])
