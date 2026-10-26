# w09/cases_table.py: the coordinator test set as a table: route, end state and tags per case.
# Run: uv run python w09/cases_table.py
import json
from pathlib import Path

CASES = Path(__file__).resolve().parents[1] / "mas" / "evals" / "cases.jsonl"
for c in map(json.loads, CASES.read_text(encoding="utf-8").splitlines()):
    print(f"{c['id']:<14} route={str(c['route']):<21} pays={str(c['new_payments']):<14} {','.join(c['tags'])}")
