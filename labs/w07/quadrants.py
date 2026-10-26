# w07/quadrants.py
# Put each case's retrieval result next to its answer result, and count the four quadrants.
import json
from collections import defaultdict
from pathlib import Path

from evals.bot import ask, search
from evals.checks import includes_facts, same_source

TESTSET = Path(__file__).parent.parent / "evals" / "testset.jsonl"
cases = [c for c in map(json.loads, TESTSET.open(encoding="utf-8")) if c["type"] == "answer"]

quadrants = defaultdict(list)
for case in cases:
    got = [h["id"] for h in search(case["question"])]
    retrieval = "good" if all(any(same_source(w, g) for g in got) for w in case["expected_sources"]) else "bad"
    answer = "good" if includes_facts(case, ask(case["question"]))[0] else "bad"
    quadrants[f"retrieval {retrieval}, answer {answer}"].append(case["id"])
for name, ids in sorted(quadrants.items()):
    print(f"{len(ids):2}  {name:30} {', '.join(ids)}")
