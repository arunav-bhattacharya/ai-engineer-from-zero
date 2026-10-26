# w13/resume_line.py
"""Draft a resume line from your own eval runs, with Laszlo Bock's formula:
accomplished X, as measured by Y, by doing Z. Every number comes from evals/helper_results/.
Run from the repo root: uv run python w13/resume_line.py | pbcopy     (then paste it and edit the wording)
"""
import json
from pathlib import Path

RESULTS = Path(__file__).parent.parent / "evals" / "helper_results"
HOW = "writing a missing router rule and a citation repair step"     # Z: change this to what you did

runs = []
for path in sorted(RESULTS.glob("2*.jsonl")):
    summary = json.loads(path.open(encoding="utf-8").readline())["summary"]
    if summary["tasks"] >= 10:                    # whole-suite runs only, not --only runs
        runs.append(summary)
first, last = runs[0], runs[-1]
if last["must_pass_failures"]:
    raise SystemExit(f"Fix the must-pass failures first: {last['must_pass_failures']}")
k = last["trials"]
if first["tasks"] == last["tasks"]:
    print(f"Raised pass^{k} on a {last['tasks']}-task eval suite from {first['pass_k']:.0%} to {last['pass_k']:.0%} "
          f"by {HOW}.")
else:                                             # different suites: say so, or the comparison misleads
    print(f"Raised pass^{k} from {first['pass_k']:.0%} on a {first['tasks']}-task eval suite to {last['pass_k']:.0%} "
          f"on a {last['tasks']}-task suite by {HOW}.")
