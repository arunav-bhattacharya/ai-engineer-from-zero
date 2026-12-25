# w06/cross_peek.py
"""Score three (question, chunk) pairs with a cross-encoder, and time it.
Needs once: uv add "sentence-transformers>=6.2"   Run: uv run python w06/cross_peek.py
"""
import time

from sentence_transformers import CrossEncoder

QUESTION = "What does R02 mean?"
CHUNKS = ["R02 Account closed. The bank account is closed. Remove it and add a working account.",
          "R03 No account found. Check the routing and account numbers.",
          "The late fee is $30."]

start = time.perf_counter()
model = CrossEncoder("cross-encoder/ms-marco-MiniLM-L6-v2")   # downloads about 90 MB the first time
print(f"loaded in {time.perf_counter() - start:.1f}s on {model.device}")
start = time.perf_counter()
scores = model.predict([(QUESTION, c) for c in CHUNKS])       # one score per pair, question and chunk read together
print(f"scored {len(CHUNKS)} pairs in {time.perf_counter() - start:.3f}s")
for s, c in sorted(zip(scores, CHUNKS), reverse=True):
    print(f"  {s:6.2f}  {c[:50]}")
