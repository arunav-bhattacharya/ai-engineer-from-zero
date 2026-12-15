# w03/system_split.py: stable rules on top, data that changes in the user turn
#   uv run python w03/system_split.py    # the local model: no key, no cost
import random
import time

from llm import chat

POLICY = " ".join(f"Rule {n}: a payment of type {n} posts in {n % 5 + 1} business days." for n in range(1, 61))
SYSTEM = (
    "Role: support assistant for a fake bill-payment app.\n"
    "Rules: never promise a refund; never ask for a full card number.\n"
    "Format: at most two short sentences.\n"
    "Policy: " + POLICY  # a long text that is the same in each call
)
QUESTION = "Question: How much do I owe, and by when?"
# Fake data: a different value in each request. Random, so that no old run has the same prompt in its cache.
BALANCES = [round(random.uniform(20, 400), 2) for _ in range(5)]


def facts(balance):
    return f"Account facts:\n- Balance to pay: ${balance:.2f}\n- Due date: 2026-12-03\n\n"


def timed(messages, system):
    start = time.perf_counter()
    reply = chat(messages, system=system)
    return f"{time.perf_counter() - start:4.1f}s  {reply}"


print("--- data in the user turn: the system prompt is the same in each call")
for balance in BALANCES:
    print(timed([{"role": "user", "content": facts(balance) + QUESTION}], SYSTEM))

print("\n--- data on top of the system prompt: its first lines change in each call")
for balance in BALANCES:
    print(timed([{"role": "user", "content": QUESTION}], facts(balance) + SYSTEM))
