# helper/checkpoint.py
"""Turn the newest eval run into the numbers you will defend, next to your targets. Writes helper/CHECKPOINT.md.
Run from the repo root after: uv run python -m evals.run_helper --trials 3
  uv run python -m helper.checkpoint     (or run every step in order: zsh helper/checkpoint.sh)
"""
import json
import statistics
import time
from pathlib import Path

ROOT = Path(__file__).parent.parent
RESULTS = ROOT / "evals" / "helper_results"
SCOPE, OUT = ROOT / "helper" / "SCOPE.md", ROOT / "helper" / "CHECKPOINT.md"

latest = sorted(RESULTS.glob("2*.jsonl"))[-1]
lines = [json.loads(x) for x in latest.read_text(encoding="utf-8").splitlines()]
summary, rows = lines[0]["summary"], lines[1:]


def pct(values, p):
    """Nearest-rank percentile. Fine for tens of values; use a real library for thousands."""
    ordered = sorted(values)
    return ordered[max(0, round(p / 100 * len(ordered)) - 1)]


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

Eval run `{latest.name}`: {summary['tasks']} tasks x {summary['trials']} trials, account agent {summary['agent_model']}.

## Numbers
- pass^{summary['trials']}: {summary['pass_k']:.0%}   (pass@{summary['trials']}: {summary['pass_at_k']:.0%})
- Must-pass failures: {', '.join(summary['must_pass_failures']) or 'none'}
- Latency per turn: p50 {statistics.median(ms):.0f} ms, p95 {pct(ms, 95):.0f} ms
- Cost of this eval run: ${summary['cost_usd']:.4f}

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
print(f"Wrote {OUT.relative_to(ROOT)}")
