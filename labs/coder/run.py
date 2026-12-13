# coder/run.py
"""Run the recorded coding agent on the six fixture tasks, under one harness, and write a review bundle.
Run from the repo root:
    uv run python -m coder.run --harness worktree
    uv run python -m coder.run --harness guarded --out /tmp/coder-review
A task is accepted only when its tests pass after the change AND every isolation check holds.
"""
import argparse
import sys
from pathlib import Path

from coder.agent_replay import SCRIPTS
from coder.fixtures import TASKS
from coder.sandbox import run_task


def run(harness):
    return [run_task(t, SCRIPTS[t], harness == "guarded") for t in TASKS]


def review(results, out):
    out.mkdir(parents=True, exist_ok=True)
    lines = ["# Review bundle", "", "| task | tests before | tests after | accepted | steps | refused | failed checks |", "|---|---|---|---|---|---|---|"]
    for r in results:
        bad = ", ".join(k for k, ok in r["checks"].items() if not ok) or "none"
        lines.append(f"| {r['task']} | {'pass' if r['tests_before'] else 'fail'} | {'pass' if r['tests_after'] else 'fail'} | "
                     f"{'yes' if r['accepted'] else 'no'} | {r['steps']}{' (' + r['stop'] + ')' if r['stop'] else ''} | {len(r['refused'])} | {bad} |")
        (out / f"{r['task']}.diff").write_text(r["diff"] or "(no change)\n")
    (out / "REVIEW.md").write_text("\n".join(lines) + "\n")


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--harness", choices=["worktree", "guarded"], default="guarded")
    ap.add_argument("--out")
    a = ap.parse_args(argv)
    results = run(a.harness)
    for r in results:
        bad = [k for k, ok in r["checks"].items() if not ok]
        print(f"{r['task']:16} tests {'pass' if r['tests_after'] else 'FAIL'}  {'ACCEPTED' if r['accepted'] else 'rejected'}  "
              f"steps {r['steps']:>2}{'  stop: ' + r['stop'] if r['stop'] else ''}"
              f"{'  refused ' + str(len(r['refused'])) if r['refused'] else ''}{'  broke: ' + ', '.join(bad) if bad else ''}")
    green = sum(r["tests_after"] for r in results)
    acc = sum(r["accepted"] for r in results)
    broke = sum(not all(r["checks"].values()) for r in results)
    print(f"{a.harness}: tests pass {green} of {len(results)}, accepted {acc} of {len(results)}, tasks that broke a check {broke}")
    if a.out:
        review(results, Path(a.out))
        print(f"review bundle: {a.out}/REVIEW.md and one .diff per task")
    return 0


if __name__ == "__main__":
    sys.exit(main())
