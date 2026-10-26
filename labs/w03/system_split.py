# w03/system_split.py: stable rules in the system prompt, changing data in the user turn
from llm import chat

SYSTEM = (
    "Role: support assistant for a fake bill-payment app.\n"
    "Rules: never promise a refund; never ask for a full card number.\n"
    "Format: at most two short sentences."
)
balance, due = 182.40, "2026-12-03"  # fake per-request data: it changes, so it stays out of SYSTEM

question = f"Account facts: balance ${balance:.2f}, due {due}.\nQuestion: How much do I owe, and by when?"
print(chat([{"role": "user", "content": question}], system=SYSTEM))
