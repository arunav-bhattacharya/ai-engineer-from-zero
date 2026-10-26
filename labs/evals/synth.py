# evals/synth.py
"""Draft synthetic test questions from a few dimensions. You review every one.
Run from the repo root: uv run python evals/synth.py
"""
import itertools
import json
import random
from pathlib import Path

from llm import chat

OUT = Path(__file__).parent / "synthetic_candidates.jsonl"
HOW_MANY = 12
random.seed(7)   # same picks on every run

# Each dimension is one way real questions differ. Pick values from your error analysis.
DIMENSIONS = {
    "topic": ["AutoPay timing", "late fee", "cutoff time", "payment methods",
              "returned payment", "scheduled payments", "card security"],
    "persona": ["new customer", "upset customer who was just charged a fee",
                "busy person typing on a phone"],
    "style": ["clear question", "short with typos", "two questions in one",
              "vague, missing key details"],
}

PROMPT = """Write ONE message that a customer of a bill-payment app might type to its help bot.
Topic: {topic}
Customer: {persona}
Style: {style}
Return only the message text. No quotes. Do not answer it."""



def makes_sense(topic, persona, style):
    """Drop combos your product cannot produce. Here: a brand-new customer has no returned payments yet."""
    return not (persona == "new customer" and topic == "returned payment")


combos = [c for c in itertools.product(*DIMENSIONS.values()) if makes_sense(*c)]
picks = random.sample(combos, HOW_MANY)

with OUT.open("w", encoding="utf-8") as f:
    for topic, persona, style in picks:
        prompt = PROMPT.format(topic=topic, persona=persona, style=style)
        question = chat([{"role": "user", "content": prompt}], temperature=0.9).strip().strip('"')
        row = {"question": question, "topic": topic, "persona": persona, "style": style}
        f.write(json.dumps(row) + "\n")
        print(f"[{style}] {question}")

print(f"\n{len(combos)} sensible combos, {HOW_MANY} drafted into {OUT.name}.")
print("Read each one. Keep the realistic ones, then write their expected facts from the docs.")
