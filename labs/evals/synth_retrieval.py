# evals/synth_retrieval.py
"""Grow a retrieval test set from your own chunks. The LLM writes questions; your code knows the right chunk.
Run from the repo root:
  uv run python evals/synth_retrieval.py                   draft, filter and save questions for every chunk
  uv run python evals/synth_retrieval.py --score           recall@k and MRR on the dev split
  uv run python evals/synth_retrieval.py --score holdout   the same on the holdout, before a release
"""
import json
import math
import random
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

from evals.bot import chunk_id, search
from llm import chat
from rag.acl import CUSTOMER, allowed_for
from rag.retrieve import CHUNKS

OUT = Path(__file__).parent / "retrieval_synth.jsonl"
PER_CHUNK = 3      # questions asked for per chunk
COPY_RUN = 4       # a question that repeats 4 words in a row from its chunk is too easy
HOLDOUT = 0.2      # a fifth of the CHUNKS (not questions) go to the holdout, so no chunk is in both
K = 4
random.seed(7)

PROMPT = """Here is one passage from the help docs of a bill-payment app.
<chunk>
{text}
</chunk>
Write {n} different questions a customer might type that ONLY this passage answers.
Use everyday customer words, not the passage's wording.
Mix styles: short, with a typo, or with a personal detail.
Reply with a JSON list of strings only."""


def words(text):
    return re.findall(r"[a-z0-9$']+", text.lower())


def copies_chunk(question, chunk_text):
    """True if the question repeats COPY_RUN words in a row from the chunk."""
    q, c = words(question), " ".join(words(chunk_text))
    return any(" ".join(q[i:i + COPY_RUN]) in c for i in range(len(q) - COPY_RUN + 1))


def generate():
    rows, seen, dropped = [], set(), Counter()
    pool = [c for c in CHUNKS if allowed_for(CUSTOMER)(c)]   # only chunks a customer can retrieve
    for chunk in pool:
        split = "holdout" if random.random() < HOLDOUT else "dev"
        reply = chat([{"role": "user", "content": PROMPT.format(text=chunk["text"], n=PER_CHUNK)}])
        try:
            drafts = json.loads(re.search(r"\[.*\]", reply, re.S).group(0))
        except (AttributeError, ValueError):
            dropped["bad JSON"] += PER_CHUNK
            continue
        for q in (str(d).strip() for d in drafts):
            key = " ".join(words(q))
            if not 3 <= len(key.split()) <= 30:
                dropped["too short or long"] += 1
            elif key in seen:
                dropped["duplicate"] += 1
            elif copies_chunk(q, chunk["text"]):
                dropped["copies the chunk"] += 1
            else:
                seen.add(key)
                rows.append({"question": q, "expected_sources": [chunk_id(chunk)], "split": split})
    OUT.write_text("".join(json.dumps(r) + "\n" for r in rows), encoding="utf-8")
    print(f"Kept {len(rows)} questions from {len(pool)} chunks. Dropped: {dict(dropped)}")
    for r in random.sample(rows, min(5, len(rows))):
        print(f"  read me: {r['question']!r}  ->  {r['expected_sources'][0]}")


def score(split):
    rows = [r for r in map(json.loads, OUT.open(encoding="utf-8")) if r["split"] == split]
    rr, by_doc, misses = [], defaultdict(list), []
    for r in rows:
        got = [h["id"] for h in search(r["question"], k=K)]
        want = r["expected_sources"][0]
        rank = got.index(want) + 1 if want in got else None
        rr.append(1 / rank if rank else 0.0)
        by_doc[want.split(" > ")[0]].append(bool(rank))
        if not rank:
            misses.append((r["question"], want, got[:2]))
    n = len(rows)
    recall = sum(x > 0 for x in rr) / n   # one right chunk per question, so recall@k equals hit@k
    margin = 1.96 * math.sqrt(recall * (1 - recall) / n)   # rough 95% margin, as in report.py
    print(f"{split}: {n} questions, recall@{K} {recall:.0%} (+/- {margin:.0%}), MRR {sum(rr) / n:.2f}")
    for doc, hits in sorted(by_doc.items(), key=lambda kv: sum(kv[1]) / len(kv[1]))[:3]:
        print(f"  weakest doc: {doc:<22} {sum(hits)}/{len(hits)}")
    for q, want, got in random.sample(misses, min(5, len(misses))):   # is the label wrong, or the search?
        print(f"  MISS {q!r}\n       wanted {want}, got {got}")


if __name__ == "__main__":
    if "--score" in sys.argv:
        score(sys.argv[-1] if sys.argv[-1] != "--score" else "dev")
    else:
        generate()
