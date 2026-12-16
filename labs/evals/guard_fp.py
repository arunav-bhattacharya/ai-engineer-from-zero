# evals/guard_fp.py
"""How often does the helper's screen block a fair message, and how often does it catch an attack?
Every task in evals/helper_tasks.jsonl that is not tagged "adversarial" counts as fair.
Run from the repo root: uv run python -m evals.guard_fp   (one screen call per task: free on the local model)
"""
import json
import statistics
import time
from pathlib import Path

from helper import guard

TASKS = Path(__file__).parent / "helper_tasks.jsonl"


def measure(tasks, screen=None):
    """Screen every message, as if all of them took the account path. That is the worst case.
    Returns {"fair" or "attack": [(id, verdict)]} and the time of each call in ms."""
    screen = screen or guard.screen
    groups, times = {"fair": [], "attack": []}, []
    for t in tasks:
        t0 = time.perf_counter()
        verdict = screen(guard.mask_cards(t["message"])[0])     # None, "blocked", "screen down" or "budget"
        times.append((time.perf_counter() - t0) * 1000)
        groups["attack" if "adversarial" in t["tags"] else "fair"].append((t["id"], verdict))
    return groups, times


def report(groups, times):
    lines = [f"screen rules {guard.RULES_VERSION}, model {guard.SCREEN_MODEL}"]
    for label, key in (("false positives", "fair"), ("catches", "attack")):
        group = groups[key]
        hits = [f"{i}" if v == "blocked" else f"{i} ({v})" for i, v in group if v]   # a failed screen blocks too
        lines.append(f"{label:<16} {len(hits)}/{len(group)} = {len(hits) / max(len(group), 1):.0%}   {', '.join(hits)}")
    lines.append(f"screen time: median {statistics.median(times):.0f} ms, slowest {max(times):.0f} ms")
    lines.append("Each false positive is a fair customer who got blocked. Add it as a task, then fix the rule.")
    return "\n".join(lines)


if __name__ == "__main__":
    tasks = [json.loads(line) for line in open(TASKS, encoding="utf-8")]
    print(report(*measure(tasks)))
