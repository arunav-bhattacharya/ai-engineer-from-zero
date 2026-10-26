# w14/prep_split.py: split your practice hours by the rounds you will face. Each round is its own
# vote in the debrief, so each one gets its share. Run: uv run python w14/prep_split.py w14/loop*.json
import argparse
import json
from collections import Counter

ap = argparse.ArgumentParser()
ap.add_argument("loops", nargs="+", help="one loop file per company")
ap.add_argument("--hours", type=float, default=6, help="practice hours you have each week")
a = ap.parse_args()
rounds = Counter(r["kind"] for path in a.loops for r in json.load(open(path, encoding="utf-8"))["rounds"])
total = sum(rounds.values())
for kind, n in rounds.most_common():
    print(f"{kind:<11} {n} round(s)  ->  {a.hours * n / total:.1f} h a week")
