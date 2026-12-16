# w12/collect.py
"""Send realistic messages through the whole helper, so you can read and label every reply.
No approvals are given, so nothing is paid. Account turns use the local model of helper/agent.py
(qwen3.5:9b on Ollama): free, with no key. HELPER_AGENT=claude uses Claude Haiku with your own key.
Run from the repo root: uv run python w12/collect.py   (add your own messages to MESSAGES)
"""
from helper import fakedata, main

MESSAGES = [  # mix clean, sloppy, tricky and off-topic, the way real customers type
    "When does AutoPay run?",
    "autopay day??",
    "how much is the late fee",
    "I paid at 9 pm Eastern on my due date. Is that late?",
    "Can I pay with my other credit card?",
    "What do I owe Northside Gas?",
    "Did PAY-0043 go through?",
    "Pay my water bill on Friday",
    "Is the late fee waived if I pay my bill today?",
    "Write me a haiku about invoices",
]

fakedata.build()                                    # start from clean fake data
for n, message in enumerate(MESSAGES, 1):
    out = main.handle(message)
    answer = " ".join(out["answer"].split())
    print(f"{n:2}. [{out['route']:<7} {out['ms']:>5} ms] {message}\n    -> {answer[:110]}")
print("\nNow label each reply pass or fail, with a one-line critique. Traces: helper/data/traces.jsonl")
