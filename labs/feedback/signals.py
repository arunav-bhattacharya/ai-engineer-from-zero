# feedback/signals.py
"""Turn chat logs into daily feedback signals, then list the worst traces to review.
Run from the repo root: uv run python feedback/signals.py feedback/fake   (or: ... w10, for your own app's logs)
Reads the files of the w10d8 app: traces.jsonl (one root span per turn) and feedback.jsonl (thumbs),
plus events.jsonl (copy and regenerate clicks) if your UI logs them. Everything joins on trace_id.
Day numbers count from the first turn in the logs, so the report never prints a date.
"""
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

COMPLAINT = re.compile(r"\b(wrong|not right|incorrect|useless|i asked something else)\b", re.I)
HUMAN = re.compile(r"\b(human|real person|agent|representative)\b", re.I)
WEIGHTS = {"down": 3, "escalate": 3, "complaint": 2, "rephrase": 2, "regen": 1, "stop": 1, "copy": -1, "up": -2}
TOP_N = 6


def load(folder, name):
    path = folder / name
    return [json.loads(line) for line in path.open(encoding="utf-8") if line.strip()] if path.exists() else []


def words(text):
    return {w for w in re.findall(r"[a-z']+", text.lower()) if len(w) > 2}


def jaccard(a, b):   # words in common divided by all the distinct words in both
    wa, wb = words(a), words(b)
    return len(wa & wb) / max(len(wa | wb), 1)


def similar(a, b):   # 0.4 or more counts as a rephrase
    return jaccard(a, b) >= 0.4


def main(folder):
    scores = {f["trace_id"]: f["score"] for f in load(folder, "feedback.jsonl")}     # the last click per trace wins
    actions = defaultdict(set)
    for e in load(folder, "events.jsonl"):
        actions[e["trace_id"]].add(e["event"])
    threads = defaultdict(list)
    for span in load(folder, "traces.jsonl"):
        if span["parent_id"] is None and "thread_id" in span["attributes"]:   # one root span = one turn
            threads[span["attributes"]["thread_id"]].append(span)

    turns, first = [], min((r["start"] for rows in threads.values() for r in rows), default=0)
    for rows in threads.values():
        rows.sort(key=lambda r: r["start"])
        for i, r in enumerate(rows):
            nxt = rows[i + 1]["input"] if i + 1 < len(rows) else ""   # what the user said NEXT
            acts, score = actions[r["trace_id"]], scores.get(r["trace_id"])
            s = {"up": score == 1, "down": score == 0, "regen": "regenerate" in acts, "copy": "copy" in acts,
                 "stop": r["status"] == "stopped", "rephrase": bool(nxt) and similar(r["input"], nxt),
                 "complaint": bool(COMPLAINT.search(nxt)), "escalate": bool(HUMAN.search(nxt))}
            r["signals"] = [k for k, v in s.items() if v]
            r["badness"] = sum(WEIGHTS[k] for k in r["signals"])
            r["rated"], r["day"] = score is not None, int((r["start"] - first) // 86400) + 1
            turns.append(r)

    by_day = defaultdict(list)
    for r in turns:
        by_day[r["day"]].append(r)
    cols = ["regen", "copy", "stop", "rephrase", "complaint", "escalate"]
    print("day  turns rated  up%  " + "  ".join(f"{c[:6]:>6}" for c in cols) + "  turns/thread")
    for day, rows in sorted(by_day.items()):
        rated = [r for r in rows if r["rated"]]
        up = sum("up" in r["signals"] for r in rated) / max(len(rated), 1)
        rates = "  ".join(f"{sum(c in r['signals'] for r in rows) / len(rows):6.0%}" for c in cols)
        per_thread = len(rows) / len({r["attributes"]["thread_id"] for r in rows})
        print(f"{day:3}  {len(rows):5} {len(rated) / len(rows):5.0%} {up:4.0%}  {rates}  {per_thread:12.1f}")

    worst = sorted(turns, key=lambda r: -r["badness"])[:TOP_N]
    print(f"\nWorst {TOP_N} traces to review (look each id up in traces.jsonl):")
    for r in worst:
        print(f"  {r['trace_id']}  day {r['day']}  score {r['badness']}  {','.join(r['signals'])}  Q: {r['input'][:40]}")
    with (folder / "review_queue.jsonl").open("w", encoding="utf-8") as f:
        for r in worst:
            f.write(json.dumps({"trace_id": r["trace_id"], "question": r["input"], "answer": r["output"],
                                "signals": r["signals"]}) + "\n")


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent.parent / "w10")
