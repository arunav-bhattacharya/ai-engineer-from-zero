# w05/context_limit.py
"""Send longer and longer prompts to Ollama and see how many tokens it really read.
Run: uv run python w05/context_limit.py
"""
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
PAGE = "AutoPay runs 2 days before the due date. " * 50   # about 500 tokens of filler

for pages in (1, 4, 12, 24):
    # A different first line each time, so Ollama cannot reuse the last prompt from its cache.
    text = f"Test {pages}.\n" + PAGE * pages + "\nQuestion: When does AutoPay run? Answer in five words."
    resp = client.chat.completions.create(
        model="qwen3.5:4b", messages=[{"role": "user", "content": text}], max_tokens=20
    )
    print(f"sent about {len(text) // 4:>6,} tokens   model read {resp.usage.prompt_tokens:>6,}")
