# feedback/bias_check.py: are the people who rate typical? Compare bad answers among rated turns and all turns.
# Run: uv run python feedback/bias_check.py      (after feedback/make_fake_logs.py)
import json
from pathlib import Path

FAKE = Path(__file__).parent / "fake"
rated = {json.loads(line)["trace_id"] for line in (FAKE / "feedback.jsonl").open(encoding="utf-8")}
turns = [json.loads(line) for line in (FAKE / "traces.jsonl").open(encoding="utf-8")]


def bad(turn):                     # the fake logs' two wrong answers
    return "on the due date" in turn["output"] or "not sure" in turn["output"]


for name, group in (("all turns", turns), ("rated turns", [t for t in turns if t["trace_id"] in rated])):
    print(f"{name:12} {len(group):5} turns   {sum(map(bad, group)) / len(group):4.0%} bad answers")
