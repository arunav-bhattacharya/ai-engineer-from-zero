# rag/ask.py
"""Upgraded bot: follow-up rewrite, permission filter, hybrid search, optional rerank,
answers that cite chunk ids, two gates, and a JSONL log of every turn.
Run from the repo root: uv run python -m rag.ask   (chat; empty line quits)   or   uv run python -m rag.ask "one question"
Set RERANK=1 to rerank 20 chunks down to 4. The first RAG bot lives on as rag/ask_v1.py.
"""
import json
import os
import sys
import time
from pathlib import Path

from rag.acl import CUSTOMER, allowed_for
from rag.grounded import TOP_K, gate1, generate
from rag.rerank import rerank_cross
from rag.rewrite import standalone

RERANK = os.getenv("RERANK") == "1"
POOL = 20 if RERANK else TOP_K        # a wide pool only when a reranker narrows it again
LOG = Path(__file__).parent / "log.jsonl"


def answer(question, history=None, user=CUSTOMER):
    """Return (answer_text, hits): the same shape as before, so smoke.py and later evals keep working.
    hits are the chunks the model saw (empty if gate 1 refused), each marked cited True or False."""
    start = time.perf_counter()
    search_q = standalone(history or [], question)                   # 1. resolve follow-ups
    hits, best = gate1(search_q, k=POOL, keep=allowed_for(user))     # 2. filter, hybrid search, gate 1
    if RERANK and hits:
        hits = rerank_cross(search_q, hits, top=TOP_K)               # 3. optional rerank
    text, cited, note = generate(search_q, hits)                     # 4. cite ids, gate 2
    hits = [{**h, "cited": h["id"] in cited} for h in hits]
    with LOG.open("a", encoding="utf-8") as f:                       # 5. one JSON line per turn
        f.write(json.dumps({"ts": round(time.time()), "user": user["id"], "question": question,
                            "search": search_q, "best_cos": round(best, 3), "rerank": RERANK,
                            "retrieved": [h["id"] for h in hits], "cited": cited, "note": note,
                            "seconds": round(time.perf_counter() - start, 2)}) + "\n")
    return text, hits


def show(text, hits):
    print(f"bot> {text}")
    for h in hits:
        if h["cited"]:                     # list only the chunks the answer actually cites
            print(f"     [{h['id']}] {h['source']} > {h['heading']}")


if __name__ == "__main__":
    if len(sys.argv) > 1:                  # one question, then exit (handy for side-by-side checks)
        show(*answer(" ".join(sys.argv[1:])))
        sys.exit()
    history = []
    print(f"Ask about Acme BillPay (rerank {'on' if RERANK else 'off'}). Empty line quits.")
    while question := input("\nyou> ").strip():
        text, hits = answer(question, history)
        show(text, hits)
        history += [{"role": "user", "content": question}, {"role": "assistant", "content": text}]
