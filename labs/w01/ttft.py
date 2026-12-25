# w01/ttft.py
# Measure the two parts of latency: time to first token, and time to write the rest.
import time

from openai import OpenAI

# Config
MODEL = "qwen3.5:4b"
QUESTION = "Explain autopay for a credit card bill in about 100 words."

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

start = time.perf_counter()
first = None
chunks = 0
stream = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": QUESTION}],
    stream=True,
    reasoning_effort="none",  # answer directly, without thinking first
)
for chunk in stream:
    text = chunk.choices[0].delta.content if chunk.choices else None
    if text:
        first = first or time.perf_counter()  # the moment the first words arrive
        chunks += 1
        print(text, end="", flush=True)
end = time.perf_counter()
first = first or end

print(f"\n\ntime to first token: {first - start:.2f} s")
print(f"time for the rest:   {end - first:.2f} s ({chunks} chunks)")
