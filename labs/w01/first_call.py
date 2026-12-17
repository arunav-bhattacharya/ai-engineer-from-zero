# w01/first_call.py
# Send one question to the local model. Print the reply, the tokens and the time.
import time

from openai import OpenAI

import llm

# Config
BASE_URL = llm.local_url()  # Ollama's OpenAI-compatible API (LM Studio with LLM_PROVIDER=lmstudio)
MODEL = "qwen3.5:4b"  # qwen3.5:9b also runs well on a 32 GB Mac
SYSTEM = "You help users of a bill-payment app. Answer in two sentences."
QUESTION = "What is a late fee, and how can I avoid one?"

# Ollama ignores the key, but the client needs some value.
client = OpenAI(base_url=BASE_URL, api_key="ollama")

start = time.perf_counter()
resp = client.chat.completions.create(
    model=MODEL,
    messages=[
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": QUESTION},
    ],
    temperature=0.2,
    reasoning_effort="none",  # answer directly; qwen3.5 thinks first unless told not to
)
seconds = time.perf_counter() - start
msg = resp.choices[0].message

print(msg.content)
print()
print("thinking chars:", len(getattr(msg, "reasoning", None) or ""))  # Ollama returns thinking here
print("input tokens:  ", resp.usage.prompt_tokens)
print("output tokens: ", resp.usage.completion_tokens)
print(f"time:           {seconds:.1f} s")
