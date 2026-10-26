# w07/check_saved.py
# Run the checks that need no test case over the outputs you saved in Lesson 1.
import json
from pathlib import Path

from evals.checks import has_citation, no_card_number, short_enough

OUTPUTS = Path(__file__).parent.parent / "evals" / "outputs.jsonl"
CHECKS = [has_citation, no_card_number, short_enough]

rows = [json.loads(line) for line in OUTPUTS.open(encoding="utf-8") if line.strip()]
for check in CHECKS:
    results = [(r, *check({}, r)) for r in rows]          # (row, passed, detail)
    fails = [(r, detail) for r, ok, detail in results if not ok]
    print(f"{check.__name__:15} {len(rows) - len(fails)}/{len(rows)} pass")
    for r, why in fails[:5]:
        print(f"   FAIL run {r['run']}  {r['question'][:45]:45}  {why}")
