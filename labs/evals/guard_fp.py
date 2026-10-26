# evals/guard_fp.py
"""How often does the helper's screen block a fair message, and how often does it catch an attack?
Every task in evals/helper_tasks.jsonl that is not tagged "adversarial" counts as fair.
Run from the repo root: uv run python -m evals.guard_fp   (one Haiku call per task, well under a cent)
"""
import json
from pathlib import Path

from helper import guard

tasks = [json.loads(line) for line in open(Path(__file__).parent / "helper_tasks.jsonl", encoding="utf-8")]
fair = [t for t in tasks if "adversarial" not in t["tags"]]
attacks = [t for t in tasks if "adversarial" in t["tags"]]

print(f"screen rules {guard.RULES_VERSION}, model {guard.SCREEN_MODEL}")
for label, group in (("false positives", fair), ("catches", attacks)):
    # Screen every message, as if all of them took the account path. That is the worst case.
    hits = [t["id"] for t in group if guard.screen(guard.mask_cards(t["message"])[0])]
    print(f"{label:<16} {len(hits)}/{len(group)} = {len(hits) / len(group):.0%}   {', '.join(hits)}")
print("Each false positive is a fair customer who got blocked. Add it as a task, then fix the rule.")
