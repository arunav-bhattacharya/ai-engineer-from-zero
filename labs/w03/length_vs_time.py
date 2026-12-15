# w03/length_vs_time.py: the time of a call, by its tokens in and its tokens out (the local model: no key, no cost)
#   uv run python w03/length_vs_time.py
import time

from openai import OpenAI

local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")  # the local server ignores the key
MODEL = "qwen3.5:4b"
RULE = "Rule: a payment that you schedule after 8 pm posts on the next business day. "
# The time in the first line makes this prompt new, so the server cannot use an earlier copy of it.
LONG = f"Request {time.time()}. " + RULE * 220 + "Reply with OK."
CASES = [
    ("short in, 1 sentence out", "Explain a payment hold in one sentence.", {}),
    ("short in, 200 words out", "Explain a payment hold in about 200 words.", {}),
    ("long in, 1 token out", LONG, {"max_tokens": 1}),
]

local.chat.completions.create(model=MODEL, reasoning_effort="none", max_tokens=1,
                              messages=[{"role": "user", "content": "Hello"}])  # this call loads the model
for label, prompt, limit in CASES:
    start = time.perf_counter()
    resp = local.chat.completions.create(
        model=MODEL, reasoning_effort="none",  # no thinking step, so the time is the time of the answer
        messages=[{"role": "user", "content": prompt}], **limit)
    secs = time.perf_counter() - start
    print(f"{label:26} {resp.usage.prompt_tokens:5} in {resp.usage.completion_tokens:4} out {secs:5.1f}s")
