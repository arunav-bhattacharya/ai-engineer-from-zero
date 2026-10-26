# evals/label_judge.py
"""Label saved answers on ONE rule (is every fact in the chunks?), so you can test the judge against you.
Run from the repo root: uv run python evals/label_judge.py 10 evals/judge_dev.jsonl
Keys: p = pass, f = fail, s = skip, q = stop. You see the chunks, and never the judge's verdict.
If you labeled fewer than 2 fails, it adds planted fails: a copy of a passing answer with one number changed.
"""
import json
import random
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent
HOW_MANY = int(sys.argv[1]) if len(sys.argv) > 1 else 10
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else HERE / "judge_dev.jsonl"

rows = [json.loads(line) for line in (HERE / "outputs.jsonl").open(encoding="utf-8") if line.strip()]
rows = [r for r in rows if r["chunks"]]   # refusals with no chunks say nothing about grounding
random.seed(1)
random.shuffle(rows)
done = set()   # never label the same answer twice, so dev and test files never share a row
for old in HERE.glob("judge_*.jsonl"):
    done |= {(r["question"], r["answer"]) for r in map(json.loads, old.open(encoding="utf-8"))}

labeled = []
for row in rows:
    if len(labeled) >= HOW_MANY:
        break
    if (row["question"], row["answer"]) in done:
        continue
    print("\n" + "=" * 70 + f"\n[{len(labeled) + 1} of {HOW_MANY}]  Q: {row['question']}")
    for n, c in enumerate(row["chunks"], 1):
        print(f"  [{n}] {c['text']}")
    print("A:", row["answer"])
    key = input("Is every fact in the answer stated in the chunks? [p]ass [f]ail [s]kip [q]uit: ").strip().lower()
    if key == "q":
        break
    if key in ("p", "f"):
        labeled.append({**row, "human": "pass" if key == "p" else "fail"})
        done.add((row["question"], row["answer"]))


def plant(row):
    """A sure fail: the same answer with its first number changed, such as $30 to $35."""
    m = re.search(r"(?<![\[\d])\d+(?![\]\d])", row["answer"])
    if not m:
        return None
    wrong = row["answer"][:m.start()] + str(int(m.group()) + 5) + row["answer"][m.end():]
    return {**row, "answer": wrong, "human": "fail", "planted": True}


fails = sum(r["human"] == "fail" for r in labeled)
for row in [r for r in labeled if r["human"] == "pass"]:
    if fails >= 2:
        break
    planted = plant(row)
    if planted:
        labeled.append(planted)
        fails += 1

with OUT.open("a", encoding="utf-8") as f:
    f.writelines(json.dumps(r) + "\n" for r in labeled)
print(f"\nAdded {len(labeled)} rows ({fails} fails, {sum('planted' in r for r in labeled)} planted) to {OUT}")
