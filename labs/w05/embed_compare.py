# w05/embed_compare.py
"""Look at real embeddings: size, length, similarity, normalizing, shortening.
Run: uv run python w05/embed_compare.py            (Ollama only, free)
     uv run python w05/embed_compare.py --openai   (also OpenAI; needs OPENAI_API_KEY, costs far under a cent)
"""
import sys

import numpy as np

from llm import embed

PAIRS = [
    ("How do I cancel a scheduled payment?", "Steps to stop a payment I set up earlier"),
    ("How do I cancel a scheduled payment?", "Debit card payments cost $3 each"),
]
SHORT = 256   # keep only the first 256 numbers, to see what shortening does
PROVIDERS = ["ollama", "openai"] if "--openai" in sys.argv else ["ollama"]


def unit(v):
    """Same direction, length 1."""
    return v / np.linalg.norm(v)


for provider in PROVIDERS:
    # nomic-embed-text wants task prefixes; OpenAI's model does not.
    q_pre, d_pre = ("search_query: ", "search_document: ") if provider == "ollama" else ("", "")
    texts = [t for a, b in PAIRS for t in (q_pre + a, d_pre + b)]
    vecs = [np.array(v) for v in embed(texts, provider=provider)]

    print(f"\n{provider}: {len(vecs[0])} dimensions")
    print(f"  length as returned:          {np.linalg.norm(vecs[0]):.3f}")
    print(f"  length after normalizing:    {np.linalg.norm(unit(vecs[0])):.3f}")
    print(f"  length after cutting to {SHORT}: {np.linalg.norm(unit(vecs[0])[:SHORT]):.3f}  (normalize again!)")
    for n, (a, b) in enumerate(PAIRS):
        score = unit(vecs[2 * n]) @ unit(vecs[2 * n + 1])   # dot of unit vectors = cosine
        print(f"  cosine {score:.3f}  '{a}' vs '{b}'")
