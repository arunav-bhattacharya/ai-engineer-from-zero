# w02/repeat_check.py
# Run one prompt many times at temperature 0 and count the distinct answers.
# Local by default. Set PROVIDER=openai (and OPENAI_API_KEY) to try a hosted model.
import os

from openai import OpenAI

PROVIDER = os.getenv("PROVIDER", "ollama")   # "ollama" or "openai"
PROMPT = "In about 150 words, explain how a credit card grace period works."
RUNS = 10

if PROVIDER == "openai":
    # GPT-6 Luna accepts reasoning effort "none". Check its model page before you rely on temperature.
    client, model, extra = OpenAI(), "gpt-6-luna", {"reasoning_effort": "none"}
else:
    client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
    model, extra = "qwen3.5:4b", {"reasoning_effort": "none"}

replies = []
for run in range(RUNS):
    resp = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": PROMPT}],
        temperature=0,
        **extra,
    )
    replies.append(resp.choices[0].message.content or "")

first = replies[0]
print(f"{PROVIDER} / {model}: {len(set(replies))} distinct replies out of {RUNS}")
for i, text in enumerate(replies[1:], start=2):
    if text != first:
        # Find the first character where this reply splits from reply 1.
        at = next((k for k, (a, b) in enumerate(zip(first, text)) if a != b), min(len(first), len(text)))
        print(f"run {i} splits from run 1 at character {at}: ...{text[max(0, at - 30):at + 30]!r}")
