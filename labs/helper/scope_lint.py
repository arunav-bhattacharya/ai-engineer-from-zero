# helper/scope_lint.py
"""Check SCOPE.md before you write any code. A vague scope fails here, not halfway through the build.
Run from the repo root: uv run python helper/scope_lint.py   (or another file: ... helper/scope_lint.py my/SCOPE.md)
"""
import re
import sys
from pathlib import Path

from evals.checks import CARD_RE   # the same card-number pattern your evals/checks.py uses

PATH = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent / "SCOPE.md"
NEEDED = ["Problem", "Users", "Jobs", "Success metrics", "Out of scope", "Data"]
MAX_JOBS = 3          # a fourth job is the next project
MIN_OUT_OF_SCOPE = 3  # saying no, in writing, is most of scoping
LEVELS = ["Outcome", "Product", "Model", "Guardrail"]  # System lines are welcome too


def sections(text):
    """Map each '## Heading' to the lines under it."""
    out, current = {}, None
    for line in text.splitlines():
        if line.startswith("## "):
            current = line[3:].strip()
            out[current] = []
        elif current and line.strip():
            out[current].append(line.strip())
    return out


text = PATH.read_text(encoding="utf-8")
s = sections(text)
problems = [f"missing section: {name}" for name in NEEDED if name not in s]

jobs = [x for x in s.get("Jobs", []) if re.match(r"\d+\.", x)]
if not 1 <= len(jobs) <= MAX_JOBS:
    problems.append(f"Jobs: {len(jobs)} numbered jobs (want 1 to {MAX_JOBS})")

for line in s.get("Success metrics", []):
    if not re.search(r"\d", re.sub(r"\bp\d+\b", "", line)):   # a metric without a number is a wish ("p95" alone is not one)
        problems.append(f"Success metric has no number: {line}")
for level in LEVELS:                    # three levels, plus what must not get worse
    if not any(x.startswith(f"- {level}") for x in s.get("Success metrics", [])):
        problems.append(f"Success metrics: add a '- {level}:' line")

if len([x for x in s.get("Out of scope", []) if x.startswith("- ")]) < MIN_OUT_OF_SCOPE:
    problems.append(f"Out of scope: list at least {MIN_OUT_OF_SCOPE} things you will NOT build")

if "fake" not in " ".join(s.get("Data", [])).lower():
    problems.append("Data: say plainly that all data is fake")
if CARD_RE.search(text):
    problems.append("a full card number appears in the file; keep only the last 4 digits")

print("\n".join(f"FAIL  {p}" for p in problems) or f"PASS  {PATH.name}: {len(jobs)} jobs, scope looks testable")
sys.exit(1 if problems else 0)
