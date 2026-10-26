# w07/note_to_case.py
# Turn each fail note in evals/labels.csv into a test-case skeleton. You fill in the facts and
# sources from the docs yourself, then paste the line into evals/testset.jsonl.
import csv
import json
import re
from pathlib import Path

LABELS = Path(__file__).parent.parent / "evals" / "labels.csv"

seen = set()
for row in csv.DictReader(LABELS.open(encoding="utf-8")):
    if row["verdict"] != "f" or row["question"] in seen:
        continue
    seen.add(row["question"])
    case_id = "-".join(re.findall(r"[a-z0-9]+", row["question"].lower())[:3])
    print(f"# note: {row['note']}  (category: {row['category'] or 'none yet'})")
    print(json.dumps({"id": case_id, "question": row["question"], "type": "answer",
                      "must_include": [], "expected_sources": [], "tags": [row["category"] or "todo"]}))
