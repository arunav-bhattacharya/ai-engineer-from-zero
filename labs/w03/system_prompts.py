# w03/system_prompts.py: one question, two system prompts
from llm import chat

QUESTION = [{"role": "user", "content": "Can I pay my card bill with another credit card?"}]

SYSTEMS = {
    "plain": None,
    "strict": (
        "You answer questions for a fake bill-payment app. "
        "Policy: bills can be paid only from a linked bank account. "
        "If the policy does not cover the question, say you do not know. "
        "Reply in one sentence."
    ),
}

for name, system in SYSTEMS.items():
    print(f"--- {name}\n{chat(QUESTION, system=system)}\n")
