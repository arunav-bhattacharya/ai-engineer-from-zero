# w02/pair_check.py
# Score pairs of sentences to find where embeddings mislead you.
import math

from openai import OpenAI

import llm

MODEL = "nomic-embed-text"
PREFIX = "clustering: "    # nomic's prefix for grouping similar texts, fine for pair checks
PAIRS = [
    ("My payment went through.", "My payment did not go through."),
    ("Refund of $50 issued.", "Refund of $5,000 issued."),
    ("Pay my bill.", "Settle my card balance."),
    ("Pay my bill.", "Reset my password."),
]


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


client = OpenAI(base_url=llm.local_url(), api_key="ollama")
for left, right in PAIRS:
    resp = client.embeddings.create(model=MODEL, input=[PREFIX + left, PREFIX + right])
    a, b = [d.embedding for d in resp.data]
    print(f"{cosine(a, b):.3f}  {left}  |  {right}")
