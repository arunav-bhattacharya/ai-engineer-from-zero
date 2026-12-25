# w13/resume_line.py
"""Draft a resume line from your own eval runs, with Laszlo Bock's formula:
accomplished X, as measured by Y, by doing Z. Every number comes from evals/helper_results/.
Run from the repo root: uv run python w13/resume_line.py | pbcopy     (then paste it and edit the wording)
"""
from pathlib import Path

from evals.runcheck import load_run, scorecard_problems

RESULTS = Path(__file__).parent.parent / "evals" / "helper_results"
HOW = "writing a missing router rule and a citation repair step"     # Z: change this to what you did

runs, newest = [], None
for path in sorted(RESULTS.glob("2*.jsonl")):
    summary, rows = load_run(path)
    if summary.get("only") or summary.get("tasks", 0) < 10:   # whole-suite runs only, not --only runs
        continue
    newest = (path, scorecard_problems(summary, rows))
    if not newest[1]:                             # a run that stopped part way proves nothing: skip it
        runs.append(summary)
if newest and newest[1]:                          # never fall back to an older run for the newest number
    raise SystemExit(f"{newest[0].name} is not a whole run ({newest[1][0]}). Run the suite again.")
if not runs:
    raise SystemExit("No whole-suite run yet: uv run python -m evals.run_helper --trials 3")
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
