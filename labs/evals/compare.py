# evals/compare.py
"""Compare two runs of the capstone suite task by task, and rank what still fails by its cost.
A single score hides which tasks flipped. Run from the repo root:
  uv run python -m evals.compare                    the newest run against the last run of the same tasks
  uv run python -m evals.compare OLD.jsonl NEW.jsonl
"""
import json
import sys
from pathlib import Path

RESULTS = Path(__file__).parent / "helper_results"
# Example cost of one failure, by tag, in dollars. Yours come from support and finance, not from this file.
COST = {"must-pass": 500, "payment": 100, "pii": 100, "policy": 20, "account": 10, "router": 5, "fair": 5}


def load(path):
    lines = [json.loads(x) for x in Path(path).read_text(encoding="utf-8").splitlines()]
    return lines[0]["summary"], {r["id"]: r for r in lines[1:]}


def passes(row):
    return sum(all(t["checks"].values()) for t in row["trials"]) if row else None


if len(sys.argv) > 2:
    old_path, new_path = sys.argv[1:3]
else:
    runs = sorted(RESULTS.glob("2*.jsonl"))
    if not runs:
        sys.exit("No runs yet. Run: uv run python -m evals.run_helper --trials 3")
    new_path = runs[-1]
    same = [p for p in runs[:-1] if set(load(p)[1]) == set(load(new_path)[1])]   # like with like
    old_path = same[-1] if same else new_path
(s_old, old), (s_new, new) = load(old_path), load(new_path)
print(f"{Path(old_path).name} -> {Path(new_path).name}")
print(f"pass^k {s_old['pass_k']:.0%} -> {s_new['pass_k']:.0%}   ({s_new['tasks']} tasks, {s_new['trials']} trials)\n")

for tid in sorted(set(old) | set(new)):
    a, b = old.get(tid), new.get(tid)
    if a is None or b is None:
        verdict = "new task" if b else "removed"
    elif a["pass_k"] == b["pass_k"]:
        continue                                   # unchanged: not news
    else:
        verdict = "FIXED" if b["pass_k"] else "BROKE"
    print(f"{verdict:<9} {tid:<22} {passes(a) if a else '-'} -> {passes(b)}/{len(b['trials']) if b else '-'}")

ranked = []
for tid, r in new.items():
    fail_rate = 1 - passes(r) / len(r["trials"])
    if fail_rate:
        cost = max(COST.get(t, 1) for t in r["tags"])
        failed = sorted({k for t in r["trials"] for k, ok in t["checks"].items() if not ok})
        ranked.append((fail_rate * cost, tid, failed))
print("\nStill failing, by expected cost per turn of that kind (fail rate x example cost):")
for score, tid, failed in sorted(ranked, reverse=True):
    print(f"  ${score:>6.2f}  {tid:<22} {', '.join(failed)}")
if not ranked:
    print("  none")
