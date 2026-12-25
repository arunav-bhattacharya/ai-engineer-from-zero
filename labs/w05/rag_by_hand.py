# w05/rag_by_hand.py
"""Retrieve, augment, generate, with a shared-word score instead of embeddings.
Run: uv run python w05/rag_by_hand.py "How much is the late fee?"
"""
import re
import sys

from llm import chat

PASSAGES = [
    "AutoPay runs 2 days before the due date.",
    "Debit card payments cost $3 each. Bank payments are free.",
    "The late fee is $30. You can ask for one waiver every 12 months.",
]
question = " ".join(sys.argv[1:]) or "How much is the late fee?"


def words(text):
    return set(re.findall(r"[a-z0-9$]+", text.lower()))


# 1. Retrieve: score each passage by the words it shares with the question.
scores = [len(words(question) & words(p)) for p in PASSAGES]
best = PASSAGES[scores.index(max(scores))]
print("scores:", scores, "-> retrieved:", best)
# 2. Augment: put the passage in the prompt as numbered context.
prompt = f"Context:\n[1] {best}\n\nQuestion: {question}"
# 3. Generate: the model answers from the context and cites it.
print(chat([{"role": "user", "content": prompt}], system="Answer only from the context. Cite [1]."))
