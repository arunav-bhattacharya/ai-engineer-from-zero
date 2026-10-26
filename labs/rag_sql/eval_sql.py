# rag_sql/eval_sql.py
"""Execution accuracy: run the model's SQL and the gold SQL, then compare the rows they return.
Run from the repo root: uv run python -m rag_sql.eval_sql
"""
import json
from pathlib import Path

from rag_sql.ask_sql import sql_for
from rag_sql.guard import run_sql

GOLD = Path(__file__).parent / "gold.jsonl"


def same_rows(got, want, ordered):
    """Equal results? Round floats to cents. Ignore row order unless the gold SQL sorts."""
    def norm(rows):
        return [tuple(round(v, 2) if isinstance(v, float) else v for v in r) for r in rows]
    got, want = norm(got), norm(want)
    return got == want if ordered else sorted(got, key=repr) == sorted(want, key=repr)


items = [json.loads(line) for line in GOLD.read_text(encoding="utf-8").splitlines() if line.strip()]
passed = 0
for item in items:
    _, want, _ = run_sql(item["gold_sql"])          # the gold answer, computed fresh from the data
    result = sql_for(item["question"])              # the model's SQL after checks and repairs
    ok = result is not None and same_rows(result["rows"], want, "order by" in item["gold_sql"].lower())
    passed += ok
    print(f"{'PASS' if ok else 'FAIL'}  {item['question']}")
    if not ok:
        print(f"      model: {result['sql'] if result else 'no SQL'}\n      gold:  {item['gold_sql']}")
print(f"\nExecution accuracy: {passed}/{len(items)} = {passed / len(items):.0%}")
