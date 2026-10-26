# evals/tally.py
"""Count failures by category, after you fill in the category column of labels.csv.
Run from the repo root: uv run python evals/tally.py
"""
import csv
from collections import Counter
from pathlib import Path

LABELS = Path(__file__).parent / "labels.csv"

rows = list(csv.DictReader(LABELS.open(encoding="utf-8")))
fails = [r for r in rows if r["verdict"] == "f"]
print(f"{len(rows)} reviewed, {len(fails)} failed ({len(fails) / max(len(rows), 1):.0%})\n")
print("  n  share  running  category")

counts = Counter(r["category"].strip() or "(no category yet)" for r in fails)
running = 0
for category, n in counts.most_common():
    running += n
    print(f"{n:3d}  {n / len(fails):5.0%}  {running / len(fails):7.0%}  {category}")
