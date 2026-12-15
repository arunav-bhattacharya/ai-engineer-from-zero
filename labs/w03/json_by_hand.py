# w03/json_by_hand.py: "reply in JSON" with no schema, and json.loads on the reply
#   uv run python w03/json_by_hand.py    # the local model: no key, no cost
import json

from llm import chat

RUNS = 20
ASK = [{"role": "user",
        "content": 'Reply in JSON with keys amount and pay_date: "Please pay 120.50 on 2026-11-20."'}]

ok = 0
for run in range(1, RUNS + 1):
    reply = chat(ASK)
    try:
        json.loads(reply)
        ok += 1
    except json.JSONDecodeError:
        print(f"run {run} did not parse: {reply[:40]!r}")
print(f"{ok} of {RUNS} replies parsed with json.loads")
