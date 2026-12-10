# w14/case_compare.py: compare your design notes with the checklist and case studies of this section.
#   uv run python w14/case_compare.py w14/designs/sketch-rag.md
#   uv run python w14/case_compare.py w14/designs/sketch-agent.md --kind agent
# It only matches words, so treat every line as a prompt to look, not as a grade.
import argparse
import json
import re
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("notes")
ap.add_argument("--kind", choices=["rag", "agent"], help="default: guessed from the file name")
args = ap.parse_args()
kind = args.kind or ("agent" if "agent" in args.notes else "rag")
data = json.loads((Path(__file__).parent / "design_checklist.json").read_text(encoding="utf-8"))[kind]
text = Path(args.notes).read_text(encoding="utf-8").lower()


def found(pattern):
    return re.search(pattern, text) is not None


hits = 0
print(f"Checklist ({kind}):")
for item, pattern in data["checklist"]:
    hits += found(pattern)
    print(f"  {'yes ' if found(pattern) else 'MISS'}  {item}")
print(f"  {hits} of {len(data['checklist'])} items mentioned\n\nCase studies from the lesson:")
for name, pattern, lesson in data["cases"]:
    print(f"  {'echoed' if found(pattern) else 'not yet':<8} {name}: {lesson}")
print("\nPick one MISS and one case you did not echo. Add a line for each to your notes.")
