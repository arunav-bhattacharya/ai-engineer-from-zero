# w02/ifeval_mini.py: a small test of instructions in the style of IFEval. Code checks each rule.
#   uv run python w02/ifeval_mini.py              # the local model: no key, no cost
#   uv run python w02/ifeval_mini.py qwen3.5:9b   # a second local model, if you pulled it
import json
import sys

from openai import OpenAI

import llm

MODEL = sys.argv[1] if len(sys.argv) > 1 else "qwen3.5:4b"
TESTS = [
    ("Describe a credit card grace period in at most 12 words.", lambda r: len(r.split()) <= 12),
    ("Write one sentence about autopay, all in lowercase letters.", lambda r: r == r.lower()),
    ("Explain a minimum payment in one sentence that uses the words 'due date'.", lambda r: "due date" in r.lower()),
    ('Return only JSON with keys "amount" and "due_date" for: $412.50 due 2026-11-20.',
     lambda r: set(json.loads(r)) == {"amount", "due_date"}),
]
client = OpenAI(base_url=llm.local_url(), api_key="ollama")

passed = 0
for prompt, check in TESTS:
    resp = client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": prompt}], temperature=0, reasoning_effort="none"
    )
    reply = (resp.choices[0].message.content or "").strip()
    try:
        ok = bool(check(reply))
    except ValueError:   # the reply was not valid JSON
        ok = False
    passed += ok
    print(f"{'pass' if ok else 'FAIL'}  {prompt[:48]:48}  -> {reply[:60]!r}")
print(f"\n{MODEL}: {passed} of {len(TESTS)} passed")
