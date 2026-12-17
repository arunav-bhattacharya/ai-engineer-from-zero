# w01/embed_peek.py
# Look inside an embedding, then compare a few texts by cosine similarity.
import math

from openai import OpenAI

import llm

# Config
MODEL = "nomic-embed-text"
PREFIX = "search_document: "  # nomic-embed-text expects a task prefix on every text
TEXTS = [
    "a fee for paying after the due date",
    "late payment charge",
    "turn on automatic payments",
    "the payment was good",
    "the payment was bad",
]
PAIRS = [(0, 1), (0, 2), (3, 4)]  # which texts to compare

client = OpenAI(base_url=llm.local_url(), api_key="ollama")
resp = client.embeddings.create(model=MODEL, input=[PREFIX + t for t in TEXTS])
vecs = [d.embedding for d in resp.data]


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


print(f"{len(vecs[0])} numbers per text. The first five: {[round(x, 3) for x in vecs[0][:5]]}\n")
for i, j in PAIRS:
    print(f"{cosine(vecs[i], vecs[j]):.3f}  {TEXTS[i]!r} vs {TEXTS[j]!r}")
