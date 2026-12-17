# w02/dupes.py
# Find the support tickets that mean the same thing in different words.
import itertools

import numpy as np
from openai import OpenAI

import llm

TICKETS = [
    "I was billed two times for one purchase.",
    "How do I change my mailing address?",
    "My card was charged twice for the same order.",
    "The app logs me out every few minutes.",
    "Can I set up autopay for my statement?",
]
client = OpenAI(base_url=llm.local_url(), api_key="ollama")
resp = client.embeddings.create(model="nomic-embed-text", input=["clustering: " + t for t in TICKETS])
vecs = np.array([d.embedding for d in resp.data])

pairs = sorted(itertools.combinations(range(len(TICKETS)), 2), key=lambda p: -(vecs[p[0]] @ vecs[p[1]]))
for i, j in pairs[:3]:   # the three closest pairs
    print(f"{vecs[i] @ vecs[j]:.3f}  {TICKETS[i]}  |  {TICKETS[j]}")
