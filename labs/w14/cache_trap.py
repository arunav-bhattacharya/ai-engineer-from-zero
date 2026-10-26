# w14/cache_trap.py: a semantic cache returns an old answer when a new question only looks similar.
# Run: uv run python w14/cache_trap.py
CACHE = {"How do I turn on AutoPay?": "Go to Settings, then AutoPay, then pick a date."}
THRESHOLD = 0.6     # reuse the cached answer when the questions are at least this similar


def similar(a, b):
    """Word overlap (Jaccard). Real caches compare embeddings, but the risk is the same."""
    x, y = set(a.lower().strip("?").split()), set(b.lower().strip("?").split())
    return len(x & y) / len(x | y)


for question in ["How do I turn on AutoPay?", "How do I turn off AutoPay?", "When does AutoPay run?"]:
    best = max(CACHE, key=lambda cached: similar(question, cached))
    score = similar(question, best)
    answer = CACHE[best] if score >= THRESHOLD else "(miss: call the model)"
    print(f"{score:.2f}  {question:<28} -> {answer}")
