# rag/grounded.py
"""Answer only from retrieved chunks, cite chunk ids, refuse when the docs do not support an answer.
Run from the repo root: uv run python -m rag.grounded   or   uv run python -m rag.grounded "question one" "question two"
"""
import re
import sys

from llm import chat
from rag.hybrid import hybrid
from rag.retrieve import MIN_SCORE   # the cosine threshold from rag/retrieve.py

TOP_K = 4
REFUSAL = "I don't know based on the Acme BillPay docs."   # the same refusal as the first RAG bot
SYSTEM = f"""You answer customer questions about Acme BillPay, a bill-payment product.
Rules:
- Use ONLY the sources. Never use outside knowledge.
- End every sentence with the id of its source in square brackets, like [autopay.md#2].
- Use only ids that appear in the sources.
- If the sources do not answer the question, reply exactly: {REFUSAL}
- Keep the answer under 80 words."""


def gate1(question, k=TOP_K, keep=None):
    """Hybrid search, then refuse early if even the closest chunk is not similar enough."""
    hits = hybrid(question, k=k, keep=keep)
    best = max((h["cos"] for h in hits), default=0.0)
    return (hits if best >= MIN_SCORE else []), best


def cited_ids(reply):
    """Every id inside [brackets]. Handles [a.md#1, b.md#2] too."""
    groups = re.findall(r"\[([^\[\]]+)\]", reply)
    return {part.strip() for g in groups for part in g.split(",") if part.strip()}


def uncited(reply):
    """The sentences that have no id. A reply can pass gate 2 and still have some."""
    parts = re.split(r"(?<=[.!?\]])\s+(?=[A-Z])", reply.strip())
    return [p for p in parts if p and not re.search(r"\[[^\[\]]+\]", p)]


def generate(question, hits):
    """Return (answer, cited ids, note). Gate 2 rejects answers with no ids or with ids we never sent."""
    if not hits:
        return REFUSAL, [], "gate 1: nothing similar enough"
    sources = "\n\n".join(f"[{h['id']}] {h['text']}" for h in hits)    # sources first, question last
    reply = chat([{"role": "user", "content": f"Sources:\n\n{sources}\n\nQuestion: {question}"}],
                 system=SYSTEM, temperature=0).strip()
    if REFUSAL in reply:
        return REFUSAL, [], "model refused"
    cited, sent = cited_ids(reply), {h["id"] for h in hits}
    if not cited:
        return REFUSAL, [], f"gate 2: no citations in {reply[:60]!r}"
    if not cited <= sent:
        return REFUSAL, [], f"gate 2: unknown ids {sorted(cited - sent)}"
    return reply, sorted(cited), "ok"


if __name__ == "__main__":
    questions = sys.argv[1:] or ["When does AutoPay run?", "Can I pay my bill with Bitcoin?",
                                 "What is the capital of France?"]
    for q in questions:
        hits, best = gate1(q)
        text, cited, note = generate(q, hits)
        print(f"\nQ: {q}   (best cosine {best:.2f})\nA: {text}\n   {note}; cited {cited}")
        if note == "ok" and uncited(text):
            print(f"   sentences with no id: {uncited(text)}")
