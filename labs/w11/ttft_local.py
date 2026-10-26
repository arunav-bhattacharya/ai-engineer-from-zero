# w11/ttft_local.py
# Time one streamed reply from the local model: time to first token (TTFT), time per output token (TPOT).
#   uv run python w11/ttft_local.py                 a short prompt, then a long one
#   MODEL=qwen3.5:0.8b uv run python w11/ttft_local.py
import os
import time

from openai import OpenAI

MODEL = os.getenv("MODEL", "qwen3.5:4b")
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
QUESTION = "In three sentences, why can a card payment show as pending?"
LONG = "Our autopay terms: payments run two days before the due date unless you change them. " * 120


def timed(prompt):
    start, first, chunks, usage = time.perf_counter(), None, 0, None
    stream = client.chat.completions.create(model=MODEL, messages=[{"role": "user", "content": prompt}],
                                            max_tokens=120, stream=True, reasoning_effort="none",
                                            stream_options={"include_usage": True})
    for chunk in stream:
        usage = chunk.usage or usage
        if chunk.choices and chunk.choices[0].delta.content:
            first = first or time.perf_counter()
            chunks += 1
    end = time.perf_counter()
    out = usage.completion_tokens if usage else chunks
    tpot = (end - first) / max(out - 1, 1)
    return usage.prompt_tokens if usage else 0, out, first - start, tpot, end - start


timed("hi")                                               # warm up: load the model once
for name, prompt in (("short", QUESTION), ("long", LONG + QUESTION)):
    p, o, ttft, tpot, total = timed(prompt)
    print(f"{name:5} prompt {p:5} tokens: TTFT {ttft * 1000:6.0f} ms, TPOT {tpot * 1000:5.1f} ms "
          f"({1 / tpot:5.1f} tokens/s), {o} tokens in {total:.1f} s")
