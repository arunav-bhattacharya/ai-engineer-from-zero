# evals/retrieval_eval.py
"""Score retrieval on its own, with no chat model call: did the right chunks come back in the top k?
Uses the cases in evals/testset.jsonl. Run from the repo root: uv run python evals/retrieval_eval.py
"""
import json
from pathlib import Path

from evals.bot import search
from evals.checks import same_source

TESTSET = Path(__file__).parent / "testset.jsonl"
K = 4                      # TOP_K in rag/grounded.py is what the bot uses. Try 6 too.
MIN_SCORE = 0.5            # copy the bot's threshold from rag/retrieve.py
SWEEP = [0.3, 0.4, 0.5, 0.6, 0.7]

cases = [json.loads(line) for line in TESTSET.open(encoding="utf-8") if line.strip()]
answerable = [c for c in cases if c["type"] == "answer"]
off_topic = [c for c in cases if "out-of-scope" in c.get("tags", [])]
ranked = {c["id"]: search(c["question"], k=K) for c in cases}   # one search per case, reused below


def kept(case, threshold):
    """Chunk ids the bot would keep at this threshold, best first. Like gate 1: all of them, or none."""
    hits = ranked[case["id"]]
    return [h["id"] for h in hits] if max((h["score"] for h in hits), default=0.0) >= threshold else []


def is_right(case, chunk_id):
    return any(same_source(want, chunk_id) for want in case["expected_sources"])


hit = recall = rr = 0.0
for case in answerable:
    want, got = case["expected_sources"], kept(case, MIN_SCORE)
    found = [w for w in want if any(same_source(w, g) for g in got)]
    rank = next((i for i, g in enumerate(got, 1) if is_right(case, g)), None)
    hit += bool(found)
    recall += len(found) / len(want)
    rr += 1 / rank if rank else 0.0
    if len(found) < len(want):
        print(f"MISS  {case['id']}: wanted {want}\n      got {got}")

n = len(answerable)
print(f"\n{n} answerable cases, k={K}, min_score={MIN_SCORE}")
print(f"hit@{K}     {hit / n:.0%}   at least one right chunk came back")
print(f"recall@{K}  {recall / n:.0%}   share of the needed chunks that came back")
print(f"MRR        {rr / n:.2f}   1.00 means a right chunk was always ranked first")

print("\nthreshold   answer cases with a right chunk   off-topic cases with no chunks")
for t in SWEEP:
    hits = sum(any(is_right(c, g) for g in kept(c, t)) for c in answerable)
    empty = sum(not kept(c, t) for c in off_topic)
    print(f"  {t:.2f}      {hits:>2}/{n}                             {empty}/{len(off_topic)}")
