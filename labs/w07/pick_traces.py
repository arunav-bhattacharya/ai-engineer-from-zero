# w07/pick_traces.py
# Pick traces to review: some at random, plus outliers (the longest and the slowest answers).
import json
import random
from pathlib import Path

OUTPUTS = Path(__file__).parent.parent / "evals" / "outputs.jsonl"
rows = [json.loads(line) for line in OUTPUTS.open(encoding="utf-8") if line.strip()]

picks = {"random": random.sample(rows, 4),
         "longest": sorted(rows, key=lambda r: len(r["answer"]), reverse=True)[:3],
         "slowest": sorted(rows, key=lambda r: r["seconds"], reverse=True)[:3]}
for why, chosen in picks.items():
    print(why)
    for r in chosen:
        print(f"  {r['seconds']:5.2f}s {len(r['answer'].split()):3} words  run {r['run']}  {r['question'][:55]}")
