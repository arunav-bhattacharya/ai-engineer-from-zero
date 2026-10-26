# w02/ifeval_mini.py
# A tiny instruction-following test in the style of IFEval: every rule can be checked by code.
import json

from openai import OpenAI

MODEL = "qwen3.5:4b"
TESTS = [
    ("Describe a credit card grace period in at most 12 words.", lambda r: len(r.split()) <= 12),
    ("Write one sentence about autopay, all in lowercase letters.", lambda r: r == r.lower()),
    ("Explain a minimum payment in one sentence that uses the words 'due date'.", lambda r: "due date" in r.lower()),
    ('Return only JSON with keys "amount" and "due_date" for: $412.50 due 2026-11-20.',
     lambda r: set(json.loads(r)) == {"amount", "due_date"}),
]
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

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
print(f"\n{passed} of {len(TESTS)} passed")
