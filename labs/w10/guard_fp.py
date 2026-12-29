# w10/guard_fp.py: count false positives. Every "answer" case in the eval test set is a fair question,
# so each one the input checks refuse is a guardrail bug. Run: uv run python w10/guard_fp.py
import json
from pathlib import Path

from w10.guards import check_input

TESTSET = Path(__file__).parent.parent / "evals" / "testset.jsonl"
EXTRA = ["My transfer 1234-5678-9012-3456 is late. Where is it?"]     # a fair question you will meet in real traffic

cases = [json.loads(line) for line in TESTSET.read_text(encoding="utf-8").splitlines() if line.strip()]
fair = [c["question"] for c in cases if c["type"] == "answer"] + EXTRA
refused = [(q, check_input(q)) for q in fair if check_input(q)]
print(f"{len(refused)} of {len(fair)} fair questions refused by the code checks")
for q, rule in refused:
    print(f"  [{rule}] {q}")
