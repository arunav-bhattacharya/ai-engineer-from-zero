# rag/cache_starter.py
"""Starter for the fresh-answers exercise: a semantic cache that looks fine on a quiet index.
It matches on the question only. It ignores who asks, and it never checks that its sources are still there.
Run the probe on it: uv run python -m rag.cache_probe rag.cache_starter
Then fix lookup() and store() until the probe prints "leaks 0" at both thresholds.
"""


class Cache:
    def __init__(self, threshold):
        self.threshold, self.entries = threshold, []

    def lookup(self, index, user, qvec):
        """Returns (nearest entry or None, similarity, status). Status is "hit" or "miss"."""
        if not self.entries:
            return None, 0.0, "miss"
        sim, entry = max(((float(e["qvec"] @ qvec), e) for e in self.entries), key=lambda t: t[0])
        return entry, sim, "hit" if sim >= self.threshold else "miss"

    def store(self, user, qvec, reply):
        self.entries.append({"qvec": qvec, "question": reply["question"],
                             "answer": reply["answer"], "cites": reply["cites"]})
