# w03/length_vs_time.py: output length drives latency (free, local)
import time
from openai import OpenAI

local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

for length in ("in one sentence", "in about 200 words"):
    start = time.perf_counter()
    resp = local.chat.completions.create(
        model="qwen3.5:4b", reasoning_effort="none",  # no hidden thinking, so we time the answer only
        messages=[{"role": "user", "content": f"Explain a payment hold {length}."}])
    secs = time.perf_counter() - start
    print(f"{length:20} {resp.usage.completion_tokens:5} tokens out {secs:6.1f}s")
