# w01/workflow_toy.py
# The same question as agent_toy.py, done as a fixed workflow. Code finds the ID and
# runs the lookup; the model is called once, only to write the answer.
import re

from openai import OpenAI

import llm

# Config
MODEL = "qwen3.5:4b"
QUESTION = "Why did payment P-1003 not go through?"
FAKE_PAYMENTS = {"P-1001": "posted", "P-1002": "pending", "P-1003": "failed: card expired"}

client = OpenAI(base_url=llm.local_url(), api_key="ollama")

# Steps 1 and 2 are plain code: find the payment ID, then look it up.
match = re.search(r"\bP-\d{4}\b", QUESTION)
status = FAKE_PAYMENTS.get(match.group(0), "not found") if match else "no payment ID in the question"

# Step 3 is one model call: turn the fact into a short answer.
prompt = (f"Question: {QUESTION}\nFact from our system: {status}\n"
          "Answer the user in one sentence, using only the fact.")
resp = client.chat.completions.create(
    model=MODEL, messages=[{"role": "user", "content": prompt}], reasoning_effort="none"
)
print("status:", status)
print("ANSWER:", resp.choices[0].message.content)
print(f"model calls: 1, input tokens: {resp.usage.prompt_tokens}")
