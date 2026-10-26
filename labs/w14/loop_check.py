# w14/loop_check.py: find the gaps in your map of an interview loop, and print what to ask the recruiter.
#   uv run python w14/loop_check.py w14/loop.json
#   uv run python w14/loop_check.py w14/loop.json --email | pbcopy    a draft email, on the clipboard
#   uv run python w14/loop_check.py w14/loop.json --evidence          does the file you will show exist?
import argparse
import json
from pathlib import Path

UNKNOWN = {"unknown", "assumed", "?", ""}
QUESTIONS = {
    "ai_policy": "Is any AI assistant allowed in this round? If so, which tools, and should I say when I use it?",
    "language": "Which languages can I use? Is Kotlin fine, or do you expect Python?",
    "format": "What is the setup: a shared doc, an online editor, or my own IDE and repo?",
}
PREP = {  # where to review in this course, by round kind
    "screen": "Lesson 14.1, plus a 60-second 'why AI engineering' answer",
    "take_home": "Weeks 5 to 7 (RAG and evals) and the Week 13 README",
    "coding": "Lesson 14.5 drills, timed",
    "algorithms": "two timed algorithm problems a week (outside this course)",
    "design": "Lessons 14.2 and 14.3, with the capacity scripts",
    "deep_dive": "Lesson 14.6 and your CHECKPOINT.md",
    "values": "Two STAR stories, one with an honest disagreement",
}

ap = argparse.ArgumentParser()
ap.add_argument("path", nargs="?", default=str(Path(__file__).parent / "loop.json"))
ap.add_argument("--email", action="store_true", help="print a draft email to the recruiter")
ap.add_argument("--evidence", action="store_true", help="check the evidence file for each round")
a = ap.parse_args()
loop = json.load(open(a.path, encoding="utf-8"))
gaps = [(r["name"], k) for r in loop["rounds"] for k in QUESTIONS if str(r.get(k, "")).strip().lower() in UNKNOWN]

if a.email:
    print(f"Subject: Questions about the {loop['role']} interview rounds\n\nHi,\n\n"
          "Thanks for the outline. A few quick questions, so I prepare the right way:\n")
    for name in dict.fromkeys(n for n, _ in gaps):
        print(f"{name}:\n" + "".join(f"- {QUESTIONS[k]}\n" for n, k in gaps if n == name))
    print("Thanks,\n[your name]")
    raise SystemExit

print(f"{loop['company']}: {loop['role']}, {len(loop['rounds'])} rounds, "
      f"{sum(r['minutes'] for r in loop['rounds'])} minutes in all\n")
for i, r in enumerate(loop["rounds"], 1):
    asks = [k for n, k in gaps if n == r["name"]]
    print(f"{'ASK' if asks else 'ok '} {i}. {r['name']:<18} {r['minutes']:>4} min   AI: {r.get('ai_policy', '?')}")
    print(f"       prep: {PREP.get(r['kind'], 'no prep note for this kind of round')}")
    if a.evidence:
        ev = r.get("evidence", "")
        print(f"       evidence: {ev or '(none listed)'} -> {'found' if ev and Path(ev).exists() else 'MISSING'}")
if gaps:
    print("\nFor the recruiter, one line per gap:")
    for name, k in gaps:
        print(f"- {name}: {QUESTIONS[k]}")
else:
    print("\nNo gaps. Still confirm the AI rule out loud at the start of each round.")
