# rag/quote_check.py
"""Ask for an exact quote with each sentence, and check the quote in code. It uses the local model: no key, no cost.
Run from the repo root: uv run python -m rag.quote_check   or   uv run python -m rag.quote_check "your question"
"""
import re
import sys

from llm import chat
from rag.grounded import REFUSAL, gate1

SYSTEM = f"""You answer customer questions about Acme BillPay. Use ONLY the sources.
Write one line for each sentence of the answer, in this form:
sentence [source id] "words copied exactly from that source"
Example: A bank payment is free. [payment-methods.md#0] "Bank payments are free."
Write at most 3 lines, and no other text.
If the sources do not answer the question, reply exactly: {REFUSAL}"""
LINE = re.compile(r'^(?P<sentence>.+?)\s*\[(?P<id>[^\[\]]+)\]\s*"(?P<quote>[^"]+)"[.\s]*$')


def squash(text):
    """Make all spaces the same, so that a line break does not break a match."""
    return " ".join(text.split())


def check_line(line, texts):
    """Return a note for one line. texts maps each id that we sent to its chunk text."""
    m = LINE.match(line.strip())
    if not m:
        return "no id or no quote"
    if m["id"] not in texts:
        return f"unknown id {m['id']}"
    if squash(m["quote"]) not in squash(texts[m["id"]]):
        return "the quote is not in the source"
    return "ok"


def ask(question):
    """Return [(line, note), ...]. An empty list means: gate 1 or the model refused."""
    hits, _ = gate1(question)
    if not hits:
        return []
    sources = "\n\n".join(f"[{h['id']}] {h['text']}" for h in hits)
    reply = chat([{"role": "user", "content": f"Sources:\n\n{sources}\n\nQuestion: {question}"}], system=SYSTEM)
    if REFUSAL in reply:
        return []
    texts = {h["id"]: h["text"] for h in hits}
    return [(line, check_line(line, texts)) for line in reply.strip().splitlines() if line.strip()]


if __name__ == "__main__":
    for q in sys.argv[1:] or ["When does AutoPay run?", "Can I pay with a debit card?", "Can I pay my bill with Bitcoin?"]:
        print(f"\nQ: {q}")
        for line, note in ask(q) or [(REFUSAL, "refused")]:
            print(f"  {note:32} {line}")
