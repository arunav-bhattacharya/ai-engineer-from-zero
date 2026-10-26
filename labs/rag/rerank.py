# rag/rerank.py
"""Second stage: rerank a wide pool of hybrid hits and keep the best few.
Needs once: uv add "sentence-transformers>=6.2"   (it pulls in PyTorch; the model downloads on first use)
Run from the repo root: uv run python -m rag.rerank "Can I get my money back?"   (add --llm to use the chat model)
"""
import json
import re
import sys
import time

from llm import chat
from rag.hybrid import hybrid

POOL = 20     # wide first stage: a reranker can only reorder what it is given
TOP = 4       # what the chat model will see
CROSS_MODEL = "cross-encoder/ms-marco-MiniLM-L6-v2"   # small; uses the Mac GPU (mps) on its own; English web search data
_cross = None


def rerank_cross(question, hits, top=TOP):
    """Cross-encoder: reads the question and one chunk together, one score per pair."""
    global _cross
    if _cross is None:
        from sentence_transformers import CrossEncoder   # slow import, so load once
        _cross = CrossEncoder(CROSS_MODEL)
    scores = _cross.predict([(question, h["text"]) for h in hits])
    ranked = sorted(zip(hits, scores), key=lambda p: p[1], reverse=True)
    return [{**h, "rerank": float(s)} for h, s in ranked[:top]]


PROMPT = """Score how well each passage answers the question, from 0 (unrelated) to 10 (answers it fully).
Reply with JSON only, one score per passage id, like {{"p0": 7, "p1": 0}}.

Question: {question}

{passages}"""


def rerank_llm(question, hits, top=TOP):
    """LLM as reranker: one call scores every passage. A broken reply keeps the hybrid order."""
    passages = "\n\n".join(f"p{i}: {h['text']}" for i, h in enumerate(hits))
    reply = chat([{"role": "user", "content": PROMPT.format(question=question, passages=passages)}], temperature=0)
    try:
        raw = json.loads(re.search(r"\{.*\}", reply, re.S).group(0))
        scores = [float(raw[f"p{i}"]) for i in range(len(hits))]
    except (AttributeError, ValueError, KeyError, TypeError):
        scores = [-i for i in range(len(hits))]   # fallback: first-stage order
    ranked = sorted(zip(hits, scores), key=lambda p: p[1], reverse=True)
    return [{**h, "rerank": s} for h, s in ranked[:top]]


if __name__ == "__main__":
    use_llm = "--llm" in sys.argv
    question = " ".join(a for a in sys.argv[1:] if a != "--llm") or "Can I get my money back if a payment fails?"
    pool = hybrid(question, k=POOL)
    print("hybrid top 4:", [h["id"] for h in pool[:TOP]])
    start = time.perf_counter()
    best = rerank_llm(question, pool) if use_llm else rerank_cross(question, pool)
    print(f"reranked {len(pool)} in {time.perf_counter() - start:.2f}s with {'the LLM' if use_llm else 'a cross-encoder'}:")
    for h in best:
        print(f"  {h['rerank']:7.2f}  {h['id']}")
