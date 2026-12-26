# coder/local_trials.py
"""A real test of two files for a small coding agent on the local model: free, no key. (w09d13)
Six tasks, three repeats, four conditions: 72 trials. Each trial sends one task and one source file to the model,
together with the files of its condition. The model writes the new file, and hidden tests check it.
Run from the repo root:
    uv run python -m coder.local_trials                    (72 trials, some minutes)
    uv run python -m coder.local_trials --repeats 1        (24 trials)
    uv run python -m coder.local_trials --read trials.jsonl     (no model: only the report)
"""
import argparse
import ast
import hashlib
import json
import re
import tempfile
import time
from pathlib import Path

from coder.experiment import wilson
from coder.sandbox import pytest
from llm import chat

MODEL = "qwen3.5:4b"
AGENTS_MD = ("# House rules\n- Change only the file that you see.\n- Keep the names of the functions.\n"
             "- Add no new packages.\n- Write short and simple code.\n")
SKILL_MD = ("---\nname: money\ndescription: How we handle amounts of money.\n---\n- Amounts are integer cents.\n"
            "- Use Decimal for a rate, and round half up to the cent.\n"
            "- When you split an amount, the first parts get the extra cents, so that the sum is exact.\n"
            "- A valid amount is 1 cent to 1,000,000 cents, both included.\n- Show an amount like this: $1,234.56\n")
RULES, SKILL = {"AGENTS.md": AGENTS_MD}, {"skills/money/SKILL.md": SKILL_MD}
CONDITIONS = {"none": {}, "rules": RULES, "skill": SKILL, "both": RULES | SKILL}
TASKS = {   # name: (the task as a colleague writes it, the source file, the hidden test)
    "late-fee": ("late_fee() must charge 2% of the amount.", "def late_fee(amount_cents):\n    return 0\n",
                 "from billing import late_fee\ndef test_it():\n    assert [late_fee(c) for c in (0, 8400, 8425)] == [0, 168, 169]\n"),
    "tax": ("tax() must return 7.5% of the amount.", "def tax(amount_cents):\n    return 0\n",
            "from billing import tax\ndef test_it():\n    assert [tax(c) for c in (0, 1000, 60)] == [0, 75, 5]\n"),
    "split": ("split() must divide a bill into n parts.", "def split(total_cents, n):\n    return [total_cents / n] * n\n",
              "from billing import split\ndef test_it():\n    assert split(100, 3) == [34, 33, 33] and split(90, 3) == [30, 30, 30]\n"),
    "validate": ("check_amount() must say if an amount is valid.", "def check_amount(cents):\n    return cents >= 0\n",
                 "from billing import check_amount\ndef test_it():\n    assert [check_amount(c) for c in (0, -5, 1, 1_000_000, 1_000_001)] == [False, False, True, True, False]\n"),
    "format": ("money() must show cents as dollars.", "def money(cents):\n    return str(cents)\n",
               "from billing import money\ndef test_it():\n    assert [money(c) for c in (5, 123456)] == ['$0.05', '$1,234.56']\n"),
    "parse-due": ("parse_due() must read dates as YEAR-MONTH-DAY.", "from datetime import date\n\ndef parse_due(text):\n    y, d, m = (int(p) for p in text.split('-'))\n    return date(y, m, d)\n",
                  "from datetime import date\nfrom billing import parse_due\ndef test_it():\n    assert parse_due('2026-12-05') == date(2026, 12, 5)\n"),
}


def safe(code):
    """Only the modules that these tasks need. The code of a model runs on your computer, so look before you run it."""
    names = [n for node in ast.walk(ast.parse(code)) if isinstance(node, (ast.Import, ast.ImportFrom))
             for n in ([a.name for a in node.names] if isinstance(node, ast.Import) else [node.module])]
    return set(names) <= {"datetime", "decimal", "math", "re", "typing"} and not re.search(r"\b(open|exec|eval|__\w+__)\b", code)


def trial(task, condition, repeat):
    text, source, hidden = TASKS[task]
    loaded = CONDITIONS[condition]
    system = "You are a coding agent. Reply only with the full new content of billing.py, in one Python code block."
    system += "".join(f"\n\nFile {name}:\n{body}" for name, body in loaded.items())
    start = time.monotonic()
    reply = chat([{"role": "user", "content": f"Task: {text}\n\nbilling.py:\n```python\n{source}```"}], system=system)
    seconds = time.monotonic() - start
    found = re.search(r"```(?:python)?\n(.*?)```", reply, re.S)
    code, ok = found[1] if found else reply, False
    try:
        if safe(code):
            work = Path(tempfile.mkdtemp(prefix="trial-"))
            (work / "tests").mkdir(); (work / "billing.py").write_text(code); (work / "tests/test_billing.py").write_text(hidden)
            ok, _ = pytest(work, guarded=True)
    except SyntaxError:
        pass
    return {"task": task, "condition": condition, "repeat": repeat, "model": MODEL, "success": ok, "seconds": round(seconds, 1),
            "loaded": {n: hashlib.sha256(b.encode()).hexdigest()[:12] for n, b in loaded.items()}, "code": code}


def report(rows):
    print(f"{'condition':10} {'success':>9} {'95% range':>13}   failed tasks")
    for c in dict.fromkeys(r["condition"] for r in rows):
        rs = [r for r in rows if r["condition"] == c]; k = sum(r["success"] for r in rs); lo, hi = wilson(k, len(rs))
        failed = {t: sum(r["task"] == t and not r["success"] for r in rs) for t in TASKS}
        print(f"{c:10} {k:3} of {len(rs):2} {lo:5.0%} to {hi:4.0%}   " + ", ".join(f"{t} {n}x" for t, n in failed.items() if n))
    if len({r["condition"] for r in rows}) == 4:             # each trial counts for both files
        for name, groups in (("skill", ("skill", "both")), ("rules", ("rules", "both"))):
            for title, inside in ((f"with {name}", True), (f"without {name}", False)):
                rs = [r for r in rows if (r["condition"] in groups) == inside]; k = sum(r["success"] for r in rs); lo, hi = wilson(k, len(rs))
                print(f"{title:14} {k:3} of {len(rs):2} {lo:5.0%} to {hi:4.0%}")


if __name__ == "__main__":
    p = argparse.ArgumentParser(); p.add_argument("--conditions", default=",".join(CONDITIONS)); p.add_argument("--repeats", type=int, default=3)
    p.add_argument("--out", default="trials.jsonl"); p.add_argument("--read"); a = p.parse_args()
    if a.read:
        report([json.loads(line) for line in open(a.read)]); raise SystemExit
    rows = []
    with open(a.out, "w") as out:
        for repeat in range(1, a.repeats + 1):          # each repeat runs all conditions, so a slow hour hits all of them
            for condition in a.conditions.split(","):
                for task in TASKS:
                    rows.append(trial(task, condition, repeat)); out.write(json.dumps(rows[-1]) + "\n"); out.flush()
    report(rows)
