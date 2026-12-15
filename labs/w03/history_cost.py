# w03/history_cost.py: each turn sends the full list again, so the input grows
#   uv run python w03/history_cost.py    # the local model: no key, no cost
from openai import OpenAI

local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")  # the local server ignores the key
SYSTEM = "You are a support assistant for a fake bill-payment app. Reply in at most two sentences."
QUESTIONS = [
    "My name is Sam and my card bill is due on the 20th.",
    "Can I move the due date to the 25th?",
    "Is there a fee for that?",
    "What if I pay half now?",
    "Which bank account do you use?",
    "Can I add a second account?",
    "How long does a payment take?",
    "Why is my last payment pending?",
    "Can you send me a receipt?",
    "What is my name, and when is my bill due?",
]

history, total = [], 0
for turn, question in enumerate(QUESTIONS, 1):
    history.append({"role": "user", "content": question})
    resp = local.chat.completions.create(
        model="qwen3.5:4b", reasoning_effort="none",  # no thinking step, so each turn is fast
        messages=[{"role": "system", "content": SYSTEM}] + history)
    history.append({"role": "assistant", "content": resp.choices[0].message.content})
    total += resp.usage.prompt_tokens
    print(f"turn {turn:2}: {len(history) - 1:2} messages sent, {resp.usage.prompt_tokens:4} input tokens")

print(f"input tokens of the {len(QUESTIONS)} turns together: {total}")
print(f"last reply: {history[-1]['content']}")
