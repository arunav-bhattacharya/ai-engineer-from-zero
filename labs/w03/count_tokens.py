# w03/count_tokens.py: read the token counts of a call from `usage` (the local model: no key, no cost)
#   uv run python w03/count_tokens.py
from openai import OpenAI

local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")  # the local server ignores the key
MODEL = "qwen3.5:4b"
TEXTS = ["Pay my bill", "Please pay my card bill of $120.50 by the 20th.", "मेरा बिल भर दो", "Pay my bill " * 100]

print("input tokens of four texts")
for text in TEXTS:
    reply = local.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": text}], max_tokens=1, reasoning_effort="none")
    print(f"  {reply.usage.prompt_tokens:4} tokens  {len(text):5} characters  {text[:47]}")

print("output tokens of one answer, with the thinking step off and on")
QUESTION = [{"role": "user", "content": "A card bill of 120 dollars is paid in 3 equal parts. "
                                         "How much is one part? Answer with the number only."}]
for label, extra in (("off", {"reasoning_effort": "none"}), ("on", {})):  # with no reasoning_effort, qwen3.5 thinks
    reply = local.chat.completions.create(model=MODEL, messages=QUESTION, **extra)
    answer = reply.choices[0].message.content.strip()
    print(f"  thinking {label:3} {reply.usage.completion_tokens:5} output tokens  answer: {answer}")
