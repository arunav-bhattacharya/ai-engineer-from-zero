# evals/grid.py
"""Try every mix of retrieval settings on the test set, then print one table: quality, speed and cost.
Run from the repo root:
  uv run python evals/grid.py               retrieval only, every row: embeddings, no chat calls (fast and free)
  uv run python evals/grid.py --answers     also answers the cases for the 4 best rows and runs the code checks
"""
import itertools
import json
import re
import sys
import time
from pathlib import Path

import numpy as np

from evals.checks import ANSWER_CHECKS, REFUSE_CHECKS, same_source
from llm import embed
from rag import ingest
from rag.acl import CUSTOMER, allowed_for
from rag.grounded import generate
from rag.hybrid import BM25, rrf
from rag.rerank import rerank_cross
from rag.retrieve import MIN_SCORE, PROVIDER, QUERY_PREFIX

GRID = {"max_chars": [200, 400, 800], "top_k": [4, 6], "hybrid": [False, True], "rerank": [False, True]}
POOL = 20                         # candidates for fusion and reranking
ANSWER_TOP = 4                    # rows that get the slow answer step (paid on a hosted model)
PRICE_IN, PRICE_OUT = 1.00, 5.00  # example prices: dollars per million tokens for a paid chat model
TESTSET = Path(__file__).parent / "testset.jsonl"
cases = [json.loads(line) for line in TESTSET.open(encoding="utf-8") if line.strip()]


def build_index(max_chars):
    """Chunk the docs at this size and embed them in memory. The saved index is left alone."""
    ingest.MAX_CHARS, ingest.OVERLAP = max_chars, max_chars // 8
    chunks = [c for p in sorted(ingest.DOCS_DIR.glob("*.md")) for c in ingest.chunk_markdown(p)]
    chunks = [c for c in chunks if allowed_for(CUSTOMER)(c)]   # search as a customer, like the bot
    m = np.array(embed([ingest.DOC_PREFIX + c["text"] for c in chunks], provider=PROVIDER), dtype=np.float32)
    return {"chunks": chunks, "vectors": m / np.linalg.norm(m, axis=1, keepdims=True),
            "bm25": BM25([c["text"] for c in chunks])}


def search(ix, question, qv, top_k, hybrid, rerank):
    sims = ix["vectors"] @ qv
    order = list(np.argsort(-sims)[:POOL])
    if hybrid:
        kw = ix["bm25"].scores(question)
        order = [i for i, _ in rrf([[i for i in np.argsort(-kw) if kw[i] > 0][:POOL], order])]
    hits = [{**ix["chunks"][i], "cos": float(sims[i])} for i in order[:POOL if rerank else top_k]]
    if rerank:
        hits = rerank_cross(question, hits, top=top_k)
    return hits if max((h["cos"] for h in hits), default=0) >= MIN_SCORE else []   # gate 1, like the bot


def answer_ok(case, question, hits):
    """Answer with the real prompt, shape the output the way evals/bot.py does, run the code checks."""
    text, _, _ = generate(question, hits)
    for n, h in enumerate(hits, 1):
        text = text.replace(f"[{h['id']}]", f"[{n}]")
    chunks = [{"id": f"{h['source']} > {h['heading']}", "text": h["text"]} for h in hits]
    nums = [int(n) for n in re.findall(r"\[(\d+)\]", text) if 1 <= int(n) <= len(chunks)]
    out = {"question": question, "answer": text, "chunks": chunks, "cited": [chunks[n - 1]["id"] for n in nums]}
    checks = ANSWER_CHECKS if case["type"] == "answer" else REFUSE_CHECKS
    return all(fn(case, out)[0] for fn in checks)


qvecs = {c["id"]: np.array(embed([QUERY_PREFIX + c["question"]], provider=PROVIDER)[0]) for c in cases}
qvecs = {k: v / np.linalg.norm(v) for k, v in qvecs.items()}
rows = []
for size in GRID["max_chars"]:
    ix = build_index(size)
    for k, hyb, rr in itertools.product(GRID["top_k"], GRID["hybrid"], GRID["rerank"]):
        found, ranks, secs, tokens, results = 0, [], [], [], {}
        for c in cases:
            start = time.perf_counter()
            hits = search(ix, c["question"], qvecs[c["id"]], k, hyb, rr)
            secs.append(time.perf_counter() - start)
            tokens.append(sum(len(h["text"]) for h in hits) / 4 + 200)   # about 4 characters per token
            results[c["id"]] = hits
            if c["type"] == "answer":
                ids, want = [f"{h['source']} > {h['heading']}" for h in hits], c["expected_sources"]
                found += sum(any(same_source(w, i) for i in ids) for w in want) / len(want)
                first = next((n for n, i in enumerate(ids, 1) if any(same_source(w, i) for w in want)), None)
                ranks.append(1 / first if first else 0.0)
        rows.append({"chunk": size, "k": k, "hybrid": hyb, "rerank": rr, "results": results,
                     "recall": found / len(ranks), "mrr": sum(ranks) / len(ranks),
                     "p95_ms": 1000 * float(np.percentile(secs, 95)),
                     "cost_1k": 1000 * np.mean(tokens) * PRICE_IN / 1e6 + 1000 * 120 * PRICE_OUT / 1e6})

rows.sort(key=lambda r: (-r["recall"], -r["mrr"], r["cost_1k"]))
ANSWERS = "--answers" in sys.argv
if ANSWERS:   # the slow step, only for the rows worth confirming
    for r in rows[:ANSWER_TOP]:
        start = time.perf_counter()
        r["pass"] = sum(answer_ok(c, c["question"], r["results"][c["id"]]) for c in cases) / len(cases)
        r["answer_s"] = (time.perf_counter() - start) / len(cases)

print(f"{'chunk':>5} {'k':>2} {'hybrid':>6} {'rerank':>6} {'recall':>6} {'MRR':>5} {'search p95':>10} "
      f"{'answer':>7} {'pass':>5} {'$/1k':>6}")
for r in rows:
    ans = f"{r['answer_s']:.1f}s" if "pass" in r else "-"
    ok = f"{r['pass']:.0%}" if "pass" in r else "-"
    print(f"{r['chunk']:>5} {r['k']:>2} {str(r['hybrid']):>6} {str(r['rerank']):>6} {r['recall']:>6.0%} "
          f"{r['mrr']:>5.2f} {r['p95_ms']:>8.1f}ms {ans:>7} {ok:>5} {r['cost_1k']:>6.2f}")

key = "pass" if ANSWERS else "recall"
scored = [r for r in rows if key in r]
best = max(r[key] for r in scored)
close = [r for r in scored if r[key] >= best - 1 / len(cases)]   # one case either way is noise at this size
win = min(close, key=lambda r: (r["cost_1k"], r["p95_ms"]))      # so the cheapest, fastest of those wins
print(f"\nWinner on {key}: chunk {win['chunk']}, k {win['k']}, hybrid {win['hybrid']}, rerank {win['rerank']}"
      f" ({len(close)} rows were within one case of the best)")
