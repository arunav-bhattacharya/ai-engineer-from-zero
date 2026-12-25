# helper/design_check.py
"""The design checklist: is DESIGN.md complete, does it agree with SCOPE.md, and does every ADR
record a real trade-off? Reads files only.
Run from the repo root: uv run python helper/design_check.py   (add --new to start DESIGN.md from a skeleton)
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent
DESIGN, SCOPE, ADR_DIR = HERE / "DESIGN.md", HERE / "SCOPE.md", HERE / "docs" / "adr"
SECTIONS = ["Success criteria", "Requirements", "Out of scope", "Methodology", "Implementation"]
MONEY_RULES = ["amount", "date", "owner", "approval"]   # each one needs a home in code
MIN_ADRS = 2


def sections(text):
    """Map each '## Heading' to its filled-in lines (lines with ____ still count as blank)."""
    out, current = {}, None
    for line in text.splitlines():
        if line.startswith("## "):
            current = line[3:].strip()
            out[current] = []
        elif current and line.strip() and "____" not in line:
            out[current].append(line.strip())
    return out


if "--new" in sys.argv and not DESIGN.exists():
    DESIGN.write_text("# Design: Bill-pay helper\n\n" + "".join(f"## {s}\n____\n\n" for s in SECTIONS),
                      encoding="utf-8")
text = DESIGN.read_text(encoding="utf-8") if DESIGN.exists() else ""
d = sections(text)
checks = [(bool(d.get(s)), f"DESIGN.md: '{s}' is filled in") for s in SECTIONS]


def has_number(words):
    return any(any(w in line.lower() for w in words) and re.search(r"\d", line) for line in d.get("Requirements", []))


checks.append((has_number(["latency", "p95"]), "Requirements: a latency target with a number"))
checks.append((has_number(["cost", "$"]), "Requirements: a cost-per-turn target with a number"))
impl = " ".join(d.get("Implementation", [])).lower()
checks += [(rule in impl, f"Implementation: says where the {rule} rule lives in code") for rule in MONEY_RULES]

scope_out = sections(SCOPE.read_text(encoding="utf-8")).get("Out of scope", []) if SCOPE.exists() else []
missing = [x for x in scope_out if x not in d.get("Out of scope", [])]
checks.append((bool(scope_out) and not missing,
               "Out of scope: matches SCOPE.md" + (f" (missing: {missing[0]})" if missing else "")))
checks.append(("per turn" in text and "eval run" in text, "Budget: the helper/budget.py table is pasted in"))

adrs = sorted(ADR_DIR.glob("*.md"))
checks.append((len(adrs) >= MIN_ADRS, f"ADRs: {len(adrs)} in helper/docs/adr (want {MIN_ADRS} or more)"))
for p in adrs:
    t = p.read_text(encoding="utf-8")
    parts = all(h in t for h in ("Status:", "## Context", "## Decision", "## Consequences"))
    checks.append((parts and bool(re.search(r"^- Bad", t, re.M)),
                   f"{p.name}: status, context, decision, consequences, and a '- Bad' line"))

for ok, line in checks:
    print(("PASS  " if ok else "FAIL  ") + line)
failed = sum(not ok for ok, _ in checks)
print(f"\n{len(checks) - failed}/{len(checks)} design checks pass")
sys.exit(1 if failed else 0)
