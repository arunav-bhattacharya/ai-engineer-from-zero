# w14/quiz.py: a timed self-quiz. It picks random cards, times each answer and records every miss.
#   uv run python w14/quiz.py --n 8                 8 cards from the course flashcards
#   uv run python w14/quiz.py --from w03 --from w09  only cards from those lessons
#   uv run python w14/quiz.py --grep temperature    only cards that mention a word
#   uv run python w14/quiz.py --deck drill          the 24 interview cards with core points
#   uv run python w14/quiz.py --misses              cards you still miss, worst first
# Answer out loud, press Return, then mark yourself. Missed and slow cards come back first next time.
import argparse
import json
import random
import re
import time
from collections import Counter
from datetime import date
from pathlib import Path

HERE = Path(__file__).parent
DECKS = {"cards": HERE / "flashcards.json", "drill": HERE / "drill_cards.json"}
LOG = HERE / "quiz_log.jsonl"          # one line per answer: card, seconds, hit or miss


def load(deck):
    raw = json.loads(DECKS[deck].read_text(encoding="utf-8"))
    if deck == "cards":
        return raw                     # each card: id, lesson (such as w05d3), front, back
    return [{"id": c["id"], "lesson": c["from"], "front": c["q"],
             "back": "\n".join(f"- {p}" for p in c["core"]) + (f"\nTrap: {c['trap']}" if c.get("trap") else "")}
            for c in raw]


ap = argparse.ArgumentParser()
ap.add_argument("--deck", choices=DECKS, default="cards")
ap.add_argument("--n", type=int, default=8)
ap.add_argument("--from", dest="src", action="append", help="a lesson id or its start, such as w03; repeat it")
ap.add_argument("--grep", help="only cards whose text contains this word")
ap.add_argument("--limit", type=int, default=60, help="seconds before an answer counts as slow")
ap.add_argument("--seed", type=int)
ap.add_argument("--misses", action="store_true")
a = ap.parse_args()
log = [json.loads(x) for x in LOG.read_text(encoding="utf-8").splitlines()] if LOG.exists() else []

if a.misses:
    newest = {r["id"]: r["hit"] for r in log}      # a card you got right on its latest try drops off the list
    misses = Counter(r["front"] for r in log if not r["hit"] and not newest[r["id"]])
    for front, n in misses.most_common(10):
        print(f"{n} miss(es)  {front}")
    raise SystemExit(0 if misses else "No misses logged yet.")

cards = load(a.deck)
if a.src:
    cards = [c for c in cards if any(re.search(rf"\b{re.escape(p)}", c["lesson"]) for p in a.src)]
if a.grep:
    cards = [c for c in cards if a.grep.lower() in (c["front"] + c["back"]).lower()]
last = {r["id"]: r for r in log}       # the newest answer per card
rank = lambda c: 0 if c["id"] in last and not last[c["id"]]["hit"] else (    # missed on its latest try
    1 if c["id"] not in last else 2 if last[c["id"]]["seconds"] > a.limit else 3)  # new, slow, fine
if not cards:
    raise SystemExit("No cards match. Try another --from or --grep.")
random.seed(a.seed)
random.shuffle(cards)
todo = sorted(cards, key=rank)[: a.n]

results = []
for i, card in enumerate(todo, 1):
    print(f"\n[{i}/{len(todo)}] ({card['lesson']}) {card['front']}")
    start = time.monotonic()
    input("  Answer out loud, then press Return. ")
    seconds = round(time.monotonic() - start, 1)
    back = card["back"].replace("\n", "\n        ")
    print(f"  {seconds} s{'  (slow)' if seconds > a.limit else ''}\n  Back: {back}")
    hit = input("  Did you get every point? [y/n] ").strip().lower().startswith("y")
    results.append({"date": str(date.today()), "deck": a.deck, "id": card["id"], "lesson": card["lesson"],
                    "front": card["front"], "seconds": seconds, "hit": hit})

with LOG.open("a", encoding="utf-8") as f:
    f.writelines(json.dumps(r) + "\n" for r in results)
hits = sum(r["hit"] for r in results)
if results:
    print(f"\nHit {hits}/{len(results)}, average {sum(r['seconds'] for r in results) / len(results):.0f} s. "
          f"Misses saved to {LOG.relative_to(HERE.parent)}; they come back first next time.")
