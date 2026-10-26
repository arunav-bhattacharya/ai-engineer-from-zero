# w14/story_card.py: fill your two-minute project story with real numbers from the Bill-pay helper.
#   uv run python w14/story_card.py                            your capstone: helper/ and evals/helper_results/
#   uv run python w14/story_card.py --root w14/sample_capstone  a fake sample, to see the shape
# Run your evals first: uv run python -m evals.run_helper --trials 3
import argparse
import json
import re
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("--root", default=".", help="the folder that holds helper/ and evals/ (the repo root)")
root = Path(ap.parse_args().root)
results = root / "evals" / "helper_results"
runs = sorted(results.glob("2*.jsonl"))
if not runs:
    raise SystemExit(f"No eval results in {results}. Run: uv run python -m evals.run_helper --trials 3")
lines = [json.loads(x) for x in runs[-1].read_text(encoding="utf-8").splitlines()]
summary, rows = lines[0]["summary"], lines[1:]
k, n = summary["trials"], summary["tasks"]
ms = sorted(t["ms"] for r in rows for t in r["trials"])
p95 = ms[max(0, round(0.95 * len(ms)) - 1)]
per_turn = summary.get("cost_usd", 0) / max(1, n * k)
failing = [r["id"] for r in rows if not r["pass_k"]]


def section(file, heading=None):
    """Lines of a markdown file, or of one '## heading' section of it."""
    path = root / "helper" / file
    if not path.exists():
        return []
    text = path.read_text(encoding="utf-8")
    if heading:
        part = re.search(rf"^## {heading}\n(.*?)(?=^## |\Z)", text, re.M | re.S)
        text = part.group(1) if part else ""
    return [x.strip() for x in text.splitlines() if x.strip()]


entries = re.split(r"^## ", "\n".join(section("FAILURES.md")), flags=re.M)[1:]
failure = entries[0].splitlines() if entries else ["(no FAILURES.md entry yet: write one before you practice)"]
cuts = [x.lstrip("- ") for x in section("SCOPE.md", "Out of scope")] or ["[from the Out of scope list in SCOPE.md]"]

print(f"STORY CARD (numbers from {runs[-1].name}; every bracket is yours to fill)\n")
print("1. Problem: [who asks what, and what they do today without the helper]")
print("2. Built: a router, a cite-or-refuse policy path, and a small account agent whose")
print("   only write tool requests a payment. A person approves; code pays exactly once.")
print("3. Key decision: workflow first; the agent handles account questions only, because money moves.")
print("4. What broke: " + failure[0])
for part in failure[1:]:
    print("   " + part.lstrip("- "))
print(f"5. Measured: pass^{k} {summary['pass_k']:.0%} on {n} tasks x {k} trials (pass@{k} {summary['pass_at_k']:.0%}); "
      f"must-pass failures: {', '.join(summary['must_pass_failures']) or 'none'}; p95 {p95} ms per turn; "
      f"about ${per_turn:.4f} per turn at example prices.")
print(f"   Sample size: one task moves pass^{k} by about {100 / n:.0f} points.")
print("6. Not built, on purpose: " + "; ".join(cuts[:3]))
print(f"7. Next: fix {', '.join(failing) or 'nothing failing'}; then [one bigger step, with its metric]")
