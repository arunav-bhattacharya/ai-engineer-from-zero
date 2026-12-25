# w05/similarity.py
"""Similarity, distance, top-k, and a threshold picked from labeled questions.
Run: uv run python w05/similarity.py                       (Ollama, nomic-embed-text, free)
     EMBED_PROVIDER=openai uv run python w05/similarity.py (OpenAI; needs OPENAI_API_KEY, far under a cent)
"""
import os

import numpy as np

from llm import embed

PROVIDER = os.getenv("EMBED_PROVIDER", "ollama")
Q_PRE, D_PRE = ("search_query: ", "search_document: ") if PROVIDER == "ollama" else ("", "")
TOP_K = 3
DOCS = [
    "AutoPay runs 2 days before your due date.",
    "You can pay from a checking or savings account.",
    "Debit card payments cost $3 each.",
    "Payments made after 8 pm Eastern post the next business day.",
    "A $30 late fee applies if the minimum is not paid by the due date.",
    "The office cafeteria serves lunch from noon.",
]
ON_TOPIC = ["When does automatic payment happen?", "Is there a charge to pay by debit card?"]
OFF_TOPIC = ["What is the weather in Paris?", "Recommend a good pasta recipe."]


def unit(m):
    """Scale each vector (or each row of a matrix) to length 1."""
    return m / np.linalg.norm(m, axis=-1, keepdims=True)


doc_vecs = unit(np.array(embed([D_PRE + d for d in DOCS], provider=PROVIDER)))
best = {}
for question in ON_TOPIC + OFF_TOPIC:
    q = unit(np.array(embed([Q_PRE + question], provider=PROVIDER)[0]))
    scores = doc_vecs @ q                        # cosine similarity: higher = closer
    order = np.argsort(-scores)[:TOP_K]          # best TOP_K indexes, highest first
    best[question] = scores[order[0]]
    print(f"\n{question}")
    for i in order:
        print(f"  similarity {scores[i]:.3f}   distance {1 - scores[i]:.3f}   {DOCS[i]}")

low_on = min(best[q] for q in ON_TOPIC)          # weakest best match among real questions
high_off = max(best[q] for q in OFF_TOPIC)       # strongest best match among off-topic ones
print(f"\n[{PROVIDER}] lowest on-topic best: {low_on:.3f}   highest off-topic best: {high_off:.3f}")
if low_on > high_off:
    print(f"Suggested MIN_SCORE for this model: {(low_on + high_off) / 2:.3f} (halfway)")
else:
    print("The groups overlap, so no clean cut. Lean on the 'I don't know' rule and add test questions.")
