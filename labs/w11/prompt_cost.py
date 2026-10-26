# w11/prompt_cost.py
# What does a long prompt cost at volume? Compare baseline.py's label rules with a fine-tune's one-liner.
# Ollama reports the real prompt tokens, so this sends one call with each system prompt.
from openai import OpenAI

from w11.baseline import SYSTEM as LONG       # the prompted baseline's label rules

SHORT = "Label this bill-pay message."         # what a fine-tuned model needs
MESSAGES_PER_DAY = 2_000_000
PRICE_PER_M = 1.00                             # example price: dollars per million input tokens

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
for name, system in (("long", LONG), ("short", SHORT)):
    resp = client.chat.completions.create(model="qwen3.5:4b", reasoning_effort="none", max_tokens=12,
                                          messages=[{"role": "system", "content": system},
                                                    {"role": "user", "content": "Stop my water payment."}])
    tokens = resp.usage.prompt_tokens
    per_month = tokens * MESSAGES_PER_DAY * 30 / 1e6 * PRICE_PER_M
    print(f"{name:5}: {tokens:4} prompt tokens per call -> ${per_month:,.0f} a month at this example price")
