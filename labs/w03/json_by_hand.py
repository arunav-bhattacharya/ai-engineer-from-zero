# w03/json_by_hand.py: "reply in JSON" with no schema, parsed the naive way (free, local)
import json
from llm import chat

ASK = [{"role": "user",
        "content": 'Reply in JSON with keys amount and pay_date: "Please pay 120.50 on 2026-11-20."'}]

ok = 0
for run in range(1, 6):
    reply = chat(ASK)
    try:
        json.loads(reply)
        ok += 1
    except json.JSONDecodeError:
        print(f"run {run} did not parse: {reply[:60]!r}")
print(f"{ok} of 5 replies parsed with json.loads")
