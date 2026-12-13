# w10/flip_results.py: pretend a change broke two cases. Marks two passing cases in the newest results file as failed.
# Run: uv run python w10/flip_results.py      (then uv run python evals/gate.py)
import json
from pathlib import Path

newest = sorted((Path(__file__).parent.parent / "evals" / "results").glob("*.jsonl"))[-1]
rows = [json.loads(line) for line in newest.read_text(encoding="utf-8").splitlines()]
flipped = [r for r in rows if r.get("passed")][:2]          # the summary line has no "passed"
for r in flipped:
    r["passed"] = False
newest.write_text("".join(json.dumps(r) + "\n" for r in rows), encoding="utf-8")
print(f"{newest.name}: now failing {[r['id'] for r in flipped]}")
