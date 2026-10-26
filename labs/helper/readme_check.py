# helper/readme_check.py
"""Keep helper/README.md honest. It rewrites the results block from the newest whole-suite eval run,
then checks the sections, the relative links, the size and any leftovers.
Run from the repo root: uv run python helper/readme_check.py
"""
import json
import re
import subprocess
import sys
from pathlib import Path

README = Path(__file__).parent / "README.md"
RESULTS = Path(__file__).parent.parent / "evals" / "helper_results"
NEED = ["## Results", "## How it works", "## Run it", "## Guardrails", "## Known limitations", "## What I would do next"]
KEY = re.compile(r"sk-ant-[\w-]{10,}|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}")


def load(path):
    lines = [json.loads(x) for x in path.read_text(encoding="utf-8").splitlines()]
    return lines[0]["summary"], lines[1:]


runs = [p for p in sorted(RESULTS.glob("2*.jsonl")) if load(p)[0]["tasks"] >= 10]   # skip --only runs


def results_block():
    (s, rows), (first, _) = load(runs[-1]), load(runs[0])
    ms = sorted(t["ms"] for r in rows for t in r["trials"])
    commit = subprocess.run(["git", "rev-parse", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
    k = s["trials"]
    out = [f"Eval run `{runs[-1].name}` (commit `{commit or 'none'}`): {s['tasks']} tasks, {k} trials each, graded in code.",
           "", "| Measure | Value |", "|---|---|",
           f"| pass^{k}: every trial passes | {s['pass_k']:.0%} (first run: {first['pass_k']:.0%} on {first['tasks']} tasks) |",
           f"| pass@{k}: at least one trial passes | {s['pass_at_k']:.0%} |",
           f"| Must-pass failures | {', '.join(s['must_pass_failures']) or 'none'} |",
           f"| Latency per turn, p50 / p95 | {ms[len(ms) // 2]} ms / {ms[max(0, round(0.95 * len(ms)) - 1)]} ms |",
           f"| Cost of this eval run | ${s['cost_usd']:.4f} on {s['agent_model']} (example prices) |", ""]
    for tag in sorted({t for r in rows for t in r["tags"]}):
        group = [r["pass_k"] for r in rows if tag in r["tags"]]
        out.append(f"- `{tag}`: {sum(group)}/{len(group)} tasks pass^{k}")
    return "\n".join(out)


text = README.read_text(encoding="utf-8")
if runs:
    text = re.sub(r"(<!-- results:start -->\n).*?(\n<!-- results:end -->)",
                  lambda m: m.group(1) + results_block() + m.group(2), text, flags=re.S)
    README.write_text(text, encoding="utf-8")
problems = [f"missing section: {h}" for h in NEED if h not in text]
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
