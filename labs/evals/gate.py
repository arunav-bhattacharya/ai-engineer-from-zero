# evals/gate.py
"""The eval gate for pull requests: compare this run with main's last smoke run, task by task.
ci.yml downloads main's results into evals/results/ first, so the newest file is this run and the one
before it is main's. Run after run_evals, from the repo root: uv run python evals/gate.py
Or name the two files: uv run python evals/gate.py MAIN.jsonl NOW.jsonl
"""
import os
import sys
from pathlib import Path

from evals.runcheck import compare, load_run

RESULTS = Path(__file__).parent / "results"
MAX_DROP = 1      # one case can flip by chance on a small set (the margin of error), two cannot
MANDATORY = {"pii", "adversarial", "must-pass"}   # the must-pass tags of run_evals.py and run_helper.py

if len(sys.argv) == 3:
    main_file, now_file = map(Path, sys.argv[1:])
else:
    files = sorted(RESULTS.glob("*.jsonl"))
    if len(files) < 2:
        print("No results from main yet, so there is nothing to compare. Passing.")
        sys.exit(0)
    main_file, now_file = files[-2], files[-1]
d = compare(load_run(main_file), load_run(now_file), MANDATORY)
if d["problems"]:                                     # unlike runs: a comparison would mean nothing
    sys.exit("BLOCKED: incompatible comparison:\n" + "\n".join(f"  {p}" for p in d["problems"]))
report = [f"Smoke eval: {d['after']}/{len(d['shared'])} pass, main had {d['before']}",
          f"Now failing: {d['regressions'] or 'none'}",
          f"Now passing: {d['gains'] or 'none'}",
          f"New cases: {d['added'] or 'none'}   Removed cases: {d['removed'] or 'none'}"]
print("\n".join(report))
if os.getenv("GITHUB_STEP_SUMMARY"):                  # also show it on the run's summary page
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
        f.write("\n\n".join(report) + "\n")
if d["mandatory_losses"]:                             # a gain elsewhere never pays for a lost must-pass case
    sys.exit(f"BLOCKED: must-pass cases now fail: {d['mandatory_losses']}")
if d["before"] - d["after"] > MAX_DROP:
    sys.exit(f"BLOCKED: {d['before'] - d['after']} fewer cases pass than on main (allowed: {MAX_DROP})")
