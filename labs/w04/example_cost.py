# w04/example_cost.py
# How many input tokens do the examples add to every call? Ollama counts them for you.
from openai import OpenAI
from w04.few_shot_billers import zero_shot, pairs, inline

import llm

client = OpenAI(base_url=llm.local_url(), api_key="ollama")
LINE = "ACH PMT OAKRDG GAS UTIL 0918"

for name, build in [("zero-shot", zero_shot), ("pairs", pairs), ("inline", inline)]:
    system, messages = build(LINE)
    resp = client.chat.completions.create(
        model="qwen3.5:4b",
        messages=[{"role": "system", "content": system}] + messages,
        reasoning_effort="none",  # Ollama: no thinking, so the call is quick
        max_tokens=20,            # we only need the input count
    )
    print(f"{name:10} input tokens {resp.usage.prompt_tokens}")
