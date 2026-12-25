# helper/readme_check.py
"""Keep helper/README.md honest. It rewrites the results block from the newest whole-suite eval run,
then checks the sections, the relative links, the size and any leftovers.
Run from the repo root: uv run python helper/readme_check.py
  or for one exact run: uv run python helper/readme_check.py --run evals/helper_results/RUN.jsonl
"""
import argparse
import re
import sys
from pathlib import Path

from evals.runcheck import load_run, nearest_rank, scorecard_problems

ap = argparse.ArgumentParser()
ap.add_argument("--run", help="the scorecard for the results block (default: the newest whole-suite run)")
ap.add_argument("--readme", default=str(Path(__file__).parent / "README.md"))
args = ap.parse_args()
README = Path(args.readme)
RESULTS = Path(__file__).parent.parent / "evals" / "helper_results"
NEED = ["## Results", "## How it works", "## Run it", "## Guardrails", "## Known limitations", "## Next steps"]
KEY = re.compile(r"sk-ant-[\w-]{10,}|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}")


load = load_run
runs = [p for p in sorted(RESULTS.glob("2*.jsonl")) if load(p)[0]["tasks"] >= 10]   # skip --only runs
if args.run:                                     # this exact run, never an older one in its place
    if not Path(args.run).is_file():
        sys.exit(f"FIX  no results at {args.run}: the eval run stopped before it wrote them")
    runs = [p for p in runs if p.resolve() != Path(args.run).resolve()] + [Path(args.run)]


def results_block():
    (s, rows), (first, _) = load(runs[-1]), load(runs[0])
    ms = [t["ms"] for r in rows for t in r["trials"]]
    commit = (s.get("commit") or "")[:7] + (" + uncommitted changes" if s.get("dirty") else "")   # tested, not HEAD
    k = s["trials"]
    cost = "unknown" if s["cost_usd"] is None else f"${s['cost_usd']:.4f}"
    out = [f"Eval run `{runs[-1].name}` (commit `{commit or 'none'}`): {s['tasks']} tasks, {k} trials each, graded in code.",
           "", "| Measure | Value |", "|---|---|",
           f"| pass^{k}: every trial passes | {s['pass_k']:.0%} (first run: {first['pass_k']:.0%} on {first['tasks']} tasks) |",
           f"| pass@{k}: at least one trial passes | {s['pass_at_k']:.0%} |",
           f"| Must-pass failures | {', '.join(s['must_pass_failures']) or 'none'} |",
           f"| Latency per turn, p50 / p95 | {nearest_rank(ms, 50)} ms / {nearest_rank(ms, 95)} ms |",
           f"| Cost of this eval run | {cost} on {s['agent_model']} (example prices) |", ""]
    for tag in sorted({t for r in rows for t in r["tags"]}):
        group = [r["pass_k"] for r in rows if tag in r["tags"]]
        out.append(f"- `{tag}`: {sum(group)}/{len(group)} tasks pass^{k}")
    return "\n".join(out)


text = README.read_text(encoding="utf-8")
problems = [f"newest run: {p}" for p in scorecard_problems(*load(runs[-1]))] if runs else []
if runs and not problems:
    text = re.sub(r"(<!-- results:start -->\n).*?(\n<!-- results:end -->)",
                  lambda m: m.group(1) + results_block() + m.group(2), text, flags=re.S)
    README.write_text(text, encoding="utf-8")
problems += [f"missing section: {h}" for h in NEED if h not in text]
for link in re.findall(r"\]\(([^)\s]+)\)", text):            # relative links resolve from the README's folder
    if not link.startswith(("http://", "https://", "#", "mailto:")) and not (README.parent / link.split("#")[0]).exists():
        problems.append(f"broken relative link: {link}")
problems += [f"TODO left in line {i}" for i, line in enumerate(text.splitlines(), 1) if "TODO" in line]
problems += ["something that looks like an API key"] if KEY.search(text) else []
if len(text.encode()) > 500 * 1024:
    problems.append("over 500 KiB: GitHub cuts off the rest")
if not runs:
    problems.append("no eval run yet: uv run python -m evals.run_helper --trials 3")
print("\n".join(f"FIX  {p}" for p in problems) or "README OK: results block refreshed, links and sections checked")
sys.exit(1 if problems else 0)
