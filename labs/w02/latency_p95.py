# w02/latency_p95.py
# Time to first token and full reply time over several runs, as p50 and p95, like any service.
import statistics
import time

from openai import OpenAI

MODEL = "qwen3.5:4b"
RUNS = 10
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

first, full = [], []
for _ in range(RUNS):
    start, ttft = time.perf_counter(), None
    stream = client.chat.completions.create(
        model=MODEL, stream=True, reasoning_effort="none",
        messages=[{"role": "user", "content": "In one sentence, what is autopay?"}],
    )
    for chunk in stream:
        if ttft is None and chunk.choices and chunk.choices[0].delta.content:
            ttft = time.perf_counter() - start   # includes any hidden thinking before the answer
    first.append(ttft or 0.0)
    full.append(time.perf_counter() - start)


for name, values in (("first token", first), ("full reply", full)):
    q = statistics.quantiles(values, n=100, method="inclusive")   # q[49] is p50, q[94] is p95
    print(f"{name:11}: p50 {q[49]:.2f}s  p95 {q[94]:.2f}s  slowest {max(values):.2f}s")
