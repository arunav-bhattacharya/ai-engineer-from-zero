# w14/confidential_check.py: flag lines in a story that may say too much about your employer.
# It only flags; you decide. Run: uv run python w14/confidential_check.py w14/star.md
import re
import sys

I = re.I
RISKS = [  # (pattern, flags, why)
    (r"\b\d[\d,.]*\s*(million|billion)\b|\b\d{1,3}(,\d{3})+\b", I, "a real-looking volume or amount"),
    (r"\b[A-Z][a-z]+[A-Z]\w*\b", 0, "a name that looks internal (CamelCase, like PayHub)"),
    (r"\b(system|service|platform|team|customer|partner) (called|named)\b", I, "a named system, team or customer"),
    (r"\b(incident|outage|postmortem|sev ?\d)\b", I, "an incident: keep it to the pattern"),
    (r"\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* \d{4}\b", I, "a dated event"),
]
for n, line in enumerate(open(sys.argv[1], encoding="utf-8"), 1):
    for pattern, flags, why in RISKS:
        if re.search(pattern, line, flags):
            print(f"line {n}: {why}\n    {line.strip()[:90]}")
print("Done. Rewrite each flagged line as a pattern: what you did and why, with no names or real numbers.")
