# w05/why_rag.py
"""Ask the same question twice: closed book, then open book.
Run from the repo root: uv run python w05/why_rag.py
Acme BillPay is a made-up product, so the model cannot know its rules.
"""
from llm import chat

QUESTION = "In Acme BillPay, when does AutoPay run, and what if that day is a holiday?"
CONTEXT = """From the Acme BillPay help center (autopay.md):
AutoPay runs 2 days before the due date. If that day is a weekend
or holiday, it runs the business day before."""
SYSTEM = "Answer only from the context. If the answer is not there, say: I don't know."

# 1. Closed book: the model only has its training data.
closed_book = chat([{"role": "user", "content": QUESTION}])

# 2. Open book: we paste the relevant passage into the prompt.
open_book = chat(
    [{"role": "user", "content": f"Context:\n{CONTEXT}\n\nQuestion: {QUESTION}"}],
    system=SYSTEM,
    temperature=0,
)

print("WITHOUT CONTEXT:\n", closed_book)
print("\nWITH CONTEXT:\n", open_book)
