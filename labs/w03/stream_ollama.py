# w03/stream_ollama.py: stream from a local model with Chat Completions
import time
from openai import OpenAI

MODEL = "qwen3.5:4b"
PROMPT = "Explain idempotency keys for payment APIs in about 150 words."

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
start = time.perf_counter()
first = None

stream = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": PROMPT}],
    stream=True,
    stream_options={"include_usage": True},  # adds a last chunk with token counts
    reasoning_effort="none",  # qwen3.5 thinks first by default; delete this line to see the delay
)
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        if first is None:
            first = time.perf_counter() - start
        print(chunk.choices[0].delta.content, end="", flush=True)
    if chunk.usage:  # only the last chunk has usage (and no choices)
        print(f"\n\nin={chunk.usage.prompt_tokens} out={chunk.usage.completion_tokens}")

total = time.perf_counter() - start
print(f"first text after {first or 0:.2f}s, done after {total:.2f}s")
