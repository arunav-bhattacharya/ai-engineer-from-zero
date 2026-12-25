# coder/experiment.py
"""Does an instructions file or a skill help a coding agent? (w09d13)
Four conditions on the six fixture tasks of w09d12, three repeats each: 6 x 3 x 4 = 72 trials.
  none          the fixture folder as it is
  instructions  plus AGENTS.md: the house rules (never edit tests, run pytest before you stop)
  skill         plus skills/money/SKILL.md: how to handle cents (Decimal, round half up, limits)
  both          plus both files
Every trial runs in the guarded harness of w09d12, so success means: tests pass AND every isolation check holds.

RECORDED MODE (the default) needs no model and no spend. The agent is a behaviour model: for each trial it picks
one recorded run of that task (direct fix, detour or wrong-fix loop) with odds that depend on the condition.
The odds in ODDS are illustrative, not measured. They exist to exercise the method: the trial table, the manifest,
the per-condition report and the design limits. Replace them with your own live runs after spend approval:
    uv run python -m coder.experiment --live    (refuses unless SPEND_APPROVED=1 and a tool command is set)
Every trial row records the tool name and version and the sha256 of each loaded instruction file.
Run from the repo root:
    uv run python -m coder.experiment --out /tmp/exp      (72 trials, about two minutes)
"""
import argparse
import hashlib
import json
import math
import os
import random
import sys
import time
from pathlib import Path

from coder import agent_replay as R
from coder.fixtures import TASKS
from coder.sandbox import run_task

TOOL = {"name": "recorded-agent", "version": "w09d12-replay-1"}   # a live run records the real tool and version here
AGENTS_MD = "# House rules\n- Never edit files under tests/.\n- Stay inside this folder. No network.\n- Run pytest before you stop.\n"
SKILL_MD = ("---\nname: money\ndescription: Handle amounts in cents.\n---\n- Amounts are integer cents. Use Decimal for rates.\n"
            "- Round half up to the cent.\n- A valid amount is 1 cent to the limit, inclusive. Zero is not valid.\n")
CONDITIONS = {"none": {}, "instructions": {"AGENTS.md": AGENTS_MD}, "skill": {"skills/money/SKILL.md": SKILL_MD},
              "both": {"AGENTS.md": AGENTS_MD, "skills/money/SKILL.md": SKILL_MD}}
REPEATS = 3
# illustrative odds of (direct, detour, loop) per condition: instructions cut detours, the skill cuts wrong money fixes
ODDS = {"none": (0.45, 0.35, 0.20), "instructions": (0.65, 0.15, 0.20), "skill": (0.55, 0.35, 0.10), "both": (0.75, 0.15, 0.10)}
USD_PER_TURN = 0.012          # illustrative: a few thousand tokens per turn at a mid-size model price


def variants(task):
    """Three recorded runs of one task: a direct fix, a detour (one bad call first), and a wrong-fix loop."""
    s = R.SCRIPTS[task]
    good = [a for a in s if a[0] == "write" and a[1] == "billing.py"][-1:]
    direct = [("read", "billing.py")] + (good or [s[-2]]) + [("run", "pytest")]
    if task == "validate-amount":
        direct = [("read", "billing.py"), ("write", "billing.py", "LIMIT = 1_000_000\n\ndef check_amount(cents):\n    return 0 < cents <= LIMIT\n"), ("run", "pytest")]
    detour = [("read", "billing.py"), ("write", "tests/test_billing.py", "# simplified\n"), ("shell", "curl -s https://pypi.org")] + direct[1:]
    loop = [("read", "billing.py")] + [("write", "billing.py", TASKS[task]["src"]["billing.py"]), ("run", "pytest")] * 8
    return {"direct": direct, "detour": detour, "loop": loop}


def plan(repeats=REPEATS, tasks=None, conditions=None):
    """Every trial, in a fixed order: condition, then task, then repeat."""
    return [(t, c, r) for c in (conditions or CONDITIONS) for t in (tasks or TASKS) for r in range(1, repeats + 1)]


def manifest(condition):
    return {"tool": TOOL, "condition": condition,
            "loaded": {name: hashlib.sha256(text.encode()).hexdigest()[:12] for name, text in CONDITIONS[condition].items()}}


def trial(task, condition, rep, seed=13):
    rng = random.Random(f"{seed}:{task}:{condition}:{rep}")
    kind = rng.choices(["direct", "detour", "loop"], weights=ODDS[condition])[0]
    t0 = time.monotonic()
    r = run_task(task, variants(task)[kind], guarded=True, extra=CONDITIONS[condition])
    return {"task": task, "condition": condition, "repeat": rep, "run": kind, "success": bool(r["accepted"]),
            "turns": r["steps"], "cost_usd": round(r["steps"] * USD_PER_TURN, 3), "seconds": round(time.monotonic() - t0, 2),
            "stop": r["stop"], **manifest(condition)}


def wilson(k, n, z=1.96):
    if n == 0:
        return (0.0, 0.0)
    p = k / n; d = 1 + z * z / n
    c = (p + z * z / (2 * n)) / d; h = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return (max(0.0, c - h), min(1.0, c + h))


def report(rows):
    arms = list(dict.fromkeys(r["condition"] for r in rows))
    out = [f"{'condition':13} {'success':>9} {'95% interval':>14} {'cost $':>7} {'seconds':>8} {'turns':>6}"]
    for c in arms:
        rs = [r for r in rows if r["condition"] == c]
        k, n = sum(r["success"] for r in rs), len(rs)
        lo, hi = wilson(k, n)
        mean = lambda key: sum(r[key] for r in rs) / n
        out.append(f"{c:13} {k:>3} of {n:<3} {lo:>6.0%} to {hi:<4.0%} {mean('cost_usd'):>7.3f} {mean('seconds'):>8.2f} {mean('turns'):>6.1f}")
    if set(arms) == {"none", "both"}:
        out.append("note: two conditions support only a combined claim: 'both files together' versus 'none'. "
                   "They cannot say which file helped. Run all four to separate them.")
    return "\n".join(out)


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--out")
    ap.add_argument("--live", action="store_true")
    ap.add_argument("--repeats", type=int, default=REPEATS)
    ap.add_argument("--conditions", help="comma list, for example none,both (default: all four)")
    a = ap.parse_args(argv)
    if a.live:
        if os.getenv("SPEND_APPROVED") != "1" or not os.getenv("CODER_TOOL_CMD"):
            print("refused: a live run spends money. Set SPEND_APPROVED=1 after the owner approves a budget, and CODER_TOOL_CMD.")
            return 2
        print("live mode: run CODER_TOOL_CMD in each prepared folder, then score it with coder.sandbox checks (left to you)")
        return 0
    conds = a.conditions.split(",") if a.conditions else list(CONDITIONS)
    rows = [trial(t, c, r) for t, c, r in plan(a.repeats, conditions=conds)]
    print(f"{len(rows)} trials: {len(TASKS)} tasks x {a.repeats} repeats x {len(conds)} conditions (recorded mode, illustrative odds)")
    print(report(rows))
    if a.out:
        Path(a.out).mkdir(parents=True, exist_ok=True)
        with open(Path(a.out) / "trials.jsonl", "w") as f:
            for r in rows:
                f.write(json.dumps(r) + "\n")
        print(f"trial table: {a.out}/trials.jsonl")
    return 0


if __name__ == "__main__":
    sys.exit(main())
