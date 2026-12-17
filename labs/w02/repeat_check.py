# w02/repeat_check.py: run one prompt many times at temperature 0, and count the different answers
#   uv run python w02/repeat_check.py                       # the local model: no key, no cost
#   LLM_PROVIDER=openai uv run python w02/repeat_check.py   # a paid API: your choice (10 short calls, less than 1 cent)
from openai import OpenAI

import llm

PROMPT = "In about 150 words, explain how a credit card grace period works."
RUNS = 10

if llm.PROVIDER == "openai":
    # GPT-6 Luna accepts reasoning effort "none". Check its model page before you rely on temperature.
    client, model = OpenAI(api_key=llm.api_key("openai")), "gpt-6-luna"
elif llm.is_local():   # Ollama, or LM Studio with LLM_PROVIDER=lmstudio
    client, model = OpenAI(base_url=llm.local_url(), api_key="ollama"), llm.MODELS[llm.local_runtime()]
else:
    raise SystemExit("Claude takes no temperature. Use the local model, or LLM_PROVIDER=openai.")
extra = {"reasoning_effort": "none"}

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
print(f"{llm.PROVIDER} / {model}: {len(set(replies))} distinct replies out of {RUNS}")
for i, text in enumerate(replies[1:], start=2):
    if text != first:
        # Find the first character where this reply splits from reply 1.
        at = next((k for k, (a, b) in enumerate(zip(first, text)) if a != b), min(len(first), len(text)))
        print(f"run {i} splits from run 1 at character {at}: ...{text[max(0, at - 30):at + 30]!r}")
