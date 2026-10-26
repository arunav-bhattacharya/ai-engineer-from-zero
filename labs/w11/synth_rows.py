# w11/synth_rows.py
# Ask the local model for new messages for one label, then check each one before it may join training:
# a rule check on the text, and a near-duplicate check against the rows you already have.
#   LABEL=payment_status N=5 uv run python w11/synth_rows.py
import json
import os
from pathlib import Path

from ft_data.near_dupes import minhash, similarity
from llm import chat

LABEL = os.getenv("LABEL", "payment_status")
N = int(os.getenv("N", "5"))
TRAIN = Path(__file__).resolve().parent.parent / "ft_data" / "train.jsonl"
ASK = (f"Write {N} different short messages a customer of a bill-payment app might send, all meaning "
       f"'{LABEL}'. Vary the style: angry, rushed, polite, with typos. One per line, no numbering, no quotes.")

have = [minhash(json.loads(line)["messages"][1]["content"]) for line in TRAIN.open()]
lines = [s.strip(" -•\"") for s in chat([{"role": "user", "content": ASK}], temperature=0.9).splitlines()]
for text in [s for s in lines if s][:N]:
    closest = max(similarity(minhash(text), h) for h in have)
    verdict = "too close to an existing row" if closest >= 0.7 else ("too short" if len(text.split()) < 3 else "keep, after a person checks the label")
    print(f"{closest:.2f}  {text[:70]:70}  {verdict}")
