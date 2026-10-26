# w03/ttft_compare.py: the same request, blocking and then streaming (free, local)
import time
from openai import OpenAI

MODEL = "qwen3.5:4b"
ASK = [{"role": "user", "content": "Explain idempotency keys for payment APIs in about 150 words."}]
local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

start = time.perf_counter()
local.chat.completions.create(model=MODEL, messages=ASK, reasoning_effort="none")
print(f"blocking:  first text after {time.perf_counter() - start:.1f}s (all of it at once)")

start, first = time.perf_counter(), None
for chunk in local.chat.completions.create(model=MODEL, messages=ASK, stream=True, reasoning_effort="none"):
    if first is None and chunk.choices and chunk.choices[0].delta.content:
        first = time.perf_counter() - start
print(f"streaming: first text after {first or 0:.1f}s, done after {time.perf_counter() - start:.1f}s")
