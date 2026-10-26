# evals/gate.py
"""The eval gate for pull requests: compare this run with main's last smoke run.
ci.yml downloads main's results into evals/results/ first, so the newest file is this run and the one
before it is main's. Run after run_evals, from the repo root: uv run python evals/gate.py
"""
import json
import os
import sys
from pathlib import Path

RESULTS = Path(__file__).parent / "results"
MAX_DROP = 1      # one case can flip by chance on a small set (Week 7's margin of error), two cannot


def passed(path):
    return {r["id"]: r["passed"] for r in map(json.loads, path.read_text(encoding="utf-8").splitlines())}


files = sorted(RESULTS.glob("*.jsonl"))
if len(files) < 2:
    print("No results from main yet, so there is nothing to compare. Passing.")
    sys.exit(0)
main, now = passed(files[-2]), passed(files[-1])
shared = sorted(main.keys() & now.keys())
drop = sum(main[i] for i in shared) - sum(now[i] for i in shared)
report = [f"Smoke eval: {sum(now[i] for i in shared)}/{len(shared)} pass, main had {sum(main[i] for i in shared)}",
          f"Now failing: {[i for i in shared if main[i] and not now[i]] or 'none'}",
          f"Now passing: {[i for i in shared if now[i] and not main[i]] or 'none'}"]
print("\n".join(report))
if os.getenv("GITHUB_STEP_SUMMARY"):                  # also show it on the run's summary page
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
        f.write("\n\n".join(report) + "\n")
if drop > MAX_DROP:
    sys.exit(f"BLOCKED: {drop} fewer cases pass than on main (allowed: {MAX_DROP})")
