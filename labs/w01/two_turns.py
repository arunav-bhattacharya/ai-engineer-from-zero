# w01/two_turns.py
# The model has no memory. To ask a follow-up, we resend the history ourselves.
from openai import OpenAI

import llm

# Config
MODEL = "qwen3.5:4b"
FOLLOW_UP = "Make it shorter: one sentence."

client = OpenAI(base_url=llm.local_url(), api_key="ollama")


def ask(messages):
    resp = client.chat.completions.create(model=MODEL, messages=messages, reasoning_effort="none")
    print(f"(sent {len(messages)} messages, {resp.usage.prompt_tokens} input tokens)")
    return resp.choices[0].message.content


history = [{"role": "user", "content": "Explain autopay for credit card bills in 3 sentences."}]
first = ask(history)
print("FIRST:\n", first, "\n")

# Follow-up WITH history: the model sees the earlier question and answer.
history += [
    {"role": "assistant", "content": first},
    {"role": "user", "content": FOLLOW_UP},
]
print("WITH HISTORY:\n", ask(history), "\n")

# Follow-up WITHOUT history: the model has no idea what "it" means.
print("NO HISTORY:\n", ask([{"role": "user", "content": FOLLOW_UP}]))
