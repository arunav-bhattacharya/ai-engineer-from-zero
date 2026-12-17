# w03/ttft_compare.py: the same request, as a blocking call and as a stream
#   uv run python w03/ttft_compare.py          # the local model: no key, no cost
#   uv run python w03/ttft_compare.py think    # a short question with the thinking step on (about 1 minute)
import sys
import time

from openai import OpenAI

import llm

MODEL = "qwen3.5:4b"
local = OpenAI(base_url=llm.local_url(), api_key="ollama")  # the local server ignores the key

if "think" in sys.argv:
    ask = [{"role": "user", "content": "Why can a card payment show as pending? Answer in two sentences."}]
    start, thought, text = time.perf_counter(), None, None
    for chunk in local.chat.completions.create(model=MODEL, messages=ask, stream=True):  # the thinking step is on
        delta = chunk.choices[0].delta if chunk.choices else None
        if delta is not None and thought is None and getattr(delta, "reasoning", None):
            thought = time.perf_counter() - start  # Ollama sends the thinking in the field `reasoning`
        if delta is not None and text is None and delta.content:
            text = time.perf_counter() - start
    print(f"thinking on: first thinking piece after {thought or 0:.1f}s, first text after {text or 0:.1f}s, "
          f"done after {time.perf_counter() - start:.1f}s")
    raise SystemExit

ASK = [{"role": "user", "content": "Explain idempotency keys for payment APIs in about 150 words."}]
start = time.perf_counter()
local.chat.completions.create(model=MODEL, messages=ASK, reasoning_effort="none")
print(f"blocking:  first text after {time.perf_counter() - start:.2f}s (all the text at one time)")

start, first = time.perf_counter(), None
for chunk in local.chat.completions.create(model=MODEL, messages=ASK, stream=True, reasoning_effort="none"):
    if first is None and chunk.choices and chunk.choices[0].delta.content:
        first = time.perf_counter() - start
print(f"streaming: first text after {first or 0:.2f}s, done after {time.perf_counter() - start:.2f}s")
