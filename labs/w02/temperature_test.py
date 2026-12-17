# w02/temperature_test.py
# Same prompt, several temperatures, several runs each, on the local model.
# Watch the variety change. Local models still accept temperature.
from openai import OpenAI

import llm

MODEL = "qwen3.5:4b"
PROMPT = "Write a one-line reminder that a credit card bill is due on Friday."
TEMPERATURES = [0.0, 0.8, 1.5]   # 0.8 is Ollama's documented default
RUNS = 3

client = OpenAI(base_url=llm.local_url(), api_key="ollama")

for t in TEMPERATURES:
    print(f"\n=== temperature {t} ===")
    replies = []
    for run in range(RUNS):
        resp = client.chat.completions.create(
            model=MODEL,
            messages=[{"role": "user", "content": PROMPT}],
            temperature=t,
            reasoning_effort="none",
        )
        replies.append((resp.choices[0].message.content or "").strip())
        print(f"{run + 1}. {replies[-1]}")
    print(f"distinct replies: {len(set(replies))} of {RUNS}")
