# rag/retrieve.py
"""Find the chunks closest to a question.
Try it from the repo root: uv run python -m rag.retrieve "When does AutoPay run?"
"""
import json
import sys
from pathlib import Path

import numpy as np

from llm import embed

INDEX_DIR = Path(__file__).parent / "index"
TOP_K = 4
MIN_SCORE = 0.5   # starting guess for nomic-embed-text. Tune it on your own scores (see the task).

if not (INDEX_DIR / "vectors.npy").exists():
    sys.exit("No index yet. Run: uv run python -m rag.ingest")

VECTORS = np.load(INDEX_DIR / "vectors.npy")
CHUNKS = json.loads((INDEX_DIR / "chunks.json").read_text(encoding="utf-8"))
META = json.loads((INDEX_DIR / "meta.json").read_text(encoding="utf-8"))
PROVIDER = META["embed_provider"]       # always search with the model that built the index
QUERY_PREFIX = META["query_prefix"]     # and with the matching query prefix


def retrieve(question, k=TOP_K, min_score=MIN_SCORE):
    """Return up to k chunks, best first. Each is a dict with id, source, heading, text, score."""
    q = np.array(embed([QUERY_PREFIX + question], provider=PROVIDER)[0], dtype=np.float32)
    if q.shape[0] != VECTORS.shape[1]:   # a different model slipped in: fail loudly, not silently
        raise ValueError(f"Question vector has {q.shape[0]} dims, index has {VECTORS.shape[1]}. Rebuild the index.")
    q /= np.linalg.norm(q)
    scores = VECTORS @ q                 # one cosine similarity per chunk (higher = closer)
    best = np.argsort(-scores)[:k]
    return [{**CHUNKS[i], "score": float(scores[i])} for i in best if scores[i] >= min_score]


if __name__ == "__main__":
    question = " ".join(sys.argv[1:]) or "When does AutoPay run?"
    print(f"Question: {question}  (index: {META['embed_model']}, {META['dims']} dims)")
    for hit in retrieve(question, min_score=-1.0):   # show every top-k score, even weak ones
        verdict = "keep" if hit["score"] >= MIN_SCORE else "drop"
        print(f"  {hit['score']:.3f}  {verdict}  {hit['source']} > {hit['heading']}")
