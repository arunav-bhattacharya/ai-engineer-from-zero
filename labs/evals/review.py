# evals/review.py
"""Read each saved output. Mark pass or fail, and note the FIRST thing that went wrong.
Run from the repo root: uv run python evals/review.py
Keys: p = pass, f = fail, c = show the chunks the bot saw, q = stop. Run it again to carry on.
"""
import csv
import json
from pathlib import Path

HERE = Path(__file__).parent
OUTPUTS = HERE / "outputs.jsonl"
LABELS = HERE / "labels.csv"
FIELDS = ["question", "run", "answer", "cited", "verdict", "note", "category"]

rows = [json.loads(line) for line in OUTPUTS.open(encoding="utf-8") if line.strip()]
done = set()
if LABELS.exists():
    done = {(r["question"], r["run"]) for r in csv.DictReader(LABELS.open(encoding="utf-8"))}

is_new = not LABELS.exists()
with LABELS.open("a", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=FIELDS)
    if is_new:
        writer.writeheader()
    for i, row in enumerate(rows, 1):
        if (row["question"], str(row["run"])) in done:
            continue
        print("\n" + "=" * 70 + f"\n[{i} of {len(rows)}]  Q: {row['question']}")
        print("A:", row["answer"])
        print("Cited:", "; ".join(row["cited"]) or "none")
        key = ""
        while key not in ("p", "f"):
            key = input("[p]ass [f]ail [c]hunks [q]uit: ").strip().lower()
            if key == "c":   # show the long part only when you ask for it
                for n, c in enumerate(row["chunks"], 1):
                    print(f"  [{n}] {c['id']}\n      {c['text'][:300]}")
            if key == "q":
                raise SystemExit(f"Stopped. Labels so far are in {LABELS}")
        note = input("First thing that went wrong: ") if key == "f" else ""
        writer.writerow({"question": row["question"], "run": row["run"], "answer": row["answer"],
                         "cited": "; ".join(row["cited"]), "verdict": key, "note": note,
                         "category": ""})   # you fill in category later, when you group the notes
        f.flush()   # each label is saved at once, even if you stop

print(f"\nAll outputs labeled. Open {LABELS} to group your notes.")
