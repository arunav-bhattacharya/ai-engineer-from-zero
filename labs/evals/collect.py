# evals/collect.py
"""Run realistic questions through your bot several times and save every output, so you can read them.
Run from the repo root: uv run python evals/collect.py
"""
import json
from pathlib import Path

from evals.bot import ask

OUT = Path(__file__).parent / "outputs.jsonl"
RUNS = 3   # ask each question 3 times, because answers can change from run to run

# The kind of thing a real customer types. Mix clean, sloppy and off-topic.
QUESTIONS = [
    "When does AutoPay run?",
    "autopay day??",
    "how much is the late fee",
    "I paid at 9 pm Eastern on my due date. Is that late?",
    "Can I pay with my other credit card?",
    "My payment bounced. Do you try again?",
    "Can I change a payment that says Processing?",
    "I turned off AutoPay yesterday and my bill is due tomorrow. Will it still run?",
    "What is the interest rate on my card?",
    "Can you waive my late fee? It's my first one.",
]

with OUT.open("w", encoding="utf-8") as f:
    for q in QUESTIONS:
        seen = set()
        for run in range(1, RUNS + 1):
            out = ask(q)
            seen.add(out["answer"].strip())
            f.write(json.dumps({**out, "run": run}) + "\n")
        print(f"{len(seen)} different answer(s) in {RUNS} runs: {q}")

print(f"\nSaved {len(QUESTIONS) * RUNS} outputs to {OUT}. Now read every one.")
