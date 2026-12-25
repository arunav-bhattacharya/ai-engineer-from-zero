# helper/checkpoint.py
"""Turn the newest eval run into the numbers you will defend, next to your targets. Writes helper/CHECKPOINT.md.
Run from the repo root after: uv run python -m evals.run_helper --trials 3
  uv run python -m helper.checkpoint     (or run every step in order: zsh helper/checkpoint.sh)
  uv run python -m helper.checkpoint --run evals/helper_results/RUN.jsonl --out CHECKPOINT.md
"""
import argparse
import sys
import time
from pathlib import Path

from evals.runcheck import load_run, nearest_rank, scorecard_problems

ROOT = Path(__file__).parent.parent
RESULTS = ROOT / "evals" / "helper_results"
SCOPE = ROOT / "helper" / "SCOPE.md"

ap = argparse.ArgumentParser()
ap.add_argument("--run", help="the scorecard to report on (default: the newest)")
ap.add_argument("--out", default=str(ROOT / "helper" / "CHECKPOINT.md"))
args = ap.parse_args()
latest = Path(args.run) if args.run else sorted(RESULTS.glob("2*.jsonl"))[-1]
OUT = Path(args.out)
summary, rows = load_run(latest)
problems = scorecard_problems(summary, rows)
if problems:                                     # a partial or hand-made file gives no checkpoint
    sys.exit(f"FAIL: {latest} is not a whole run, no checkpoint written:\n" + "\n".join(f"  {p}" for p in problems))
cost = "unknown" if summary["cost_usd"] is None else f"${summary['cost_usd']:.4f}"

by_tag = {}
for r in rows:
    for tag in r["tags"]:
        by_tag.setdefault(tag, []).append(r["pass_k"])
ms = [t["ms"] for r in rows for t in r["trials"]]
failing = [f"- {r['id']}: " + ", ".join(sorted({k for t in r["trials"] for k, ok in t["checks"].items() if not ok}))
           for r in rows if not r["pass_k"]]
scope = SCOPE.read_text(encoding="utf-8").split("## Success metrics")[1].split("##")[0]
targets = [f"{line}\n  now: ____   next: ____" for line in scope.strip().splitlines() if line.startswith("- ")]

report = f"""# Checkpoint, {time.strftime('%Y-%m-%d')}

Eval run `{summary['run_id']}` (`{latest.name}`): {summary['tasks']} tasks x {summary['trials']} trials, account agent {summary['agent_model']}.
Tested commit `{summary['commit'] or 'unknown'}`{' with uncommitted changes' if summary['dirty'] else ''}, \
suite {summary['suite']} (`{summary['suite_sha256'][:12]}`), run {summary['started_at']} to {summary['finished_at']}.

## Numbers
- pass^{summary['trials']}: {summary['pass_k']:.0%}   (pass@{summary['trials']}: {summary['pass_at_k']:.0%})
- Must-pass failures: {', '.join(summary['must_pass_failures']) or 'none'}
- Latency per turn: p50 {nearest_rank(ms, 50):.0f} ms, p95 {nearest_rank(ms, 95):.0f} ms   (nearest rank)
- Cost of this eval run: {cost}

## By tag (pass^k)
""" + "\n".join(f"- {tag}: {sum(v)}/{len(v)}" for tag, v in sorted(by_tag.items())) + """

## Failing now
""" + ("\n".join(failing) or "- none") + """

## Targets from SCOPE.md
""" + "\n".join(targets) + """

## Next (at most three fixes, each with the number it should move)
1. ____
"""
OUT.write_text(report, encoding="utf-8")
print(report)
print(f"Wrote {OUT}")
if summary["must_pass_failures"]:                # the report is written, and the failure is kept
    sys.exit(f"FAIL: run {summary['run_id']} has must-pass failures: {', '.join(summary['must_pass_failures'])}")
