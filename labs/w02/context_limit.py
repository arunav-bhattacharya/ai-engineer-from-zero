# w02/context_limit.py
# Hide a fact at the start of a long prompt, then ask for it.
# Compare your estimate with the tokens that the model read. A count far below the estimate means a cut.
from openai import OpenAI

import llm

MODEL = "qwen3.5:4b"
FILLER_LINES = 300     # each line is roughly 25 to 30 tokens, since digits split into many tokens
FACT = "Remember this: the test vault code is 7342."
DISTRACTOR = ""        # later, try: "Note: the old test vault code 7243 was retired."
QUESTION = "What is the test vault code? Reply with the number only."

lines = [
    f"2026-10-{i % 28 + 1:02d} payment pay_{i:05d} amount {100 + i}.00 USD status SETTLED"
    for i in range(FILLER_LINES)
]
lines.insert(len(lines) // 2, DISTRACTOR)   # an empty line when DISTRACTOR is ""
prompt = FACT + "\n\nPayment log:\n" + "\n".join(lines) + "\n\n" + QUESTION
print(f"characters: {len(prompt):,}   estimate at 4 chars per token: {len(prompt) // 4:,}")

client = OpenAI(base_url=llm.local_url(), api_key="ollama")
try:
    resp = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
        reasoning_effort="none",
    )
    print("prompt tokens the model actually saw:", resp.usage.prompt_tokens)
    print("answer:", (resp.choices[0].message.content or "").strip())
except Exception as e:
    print("request failed:", e)
