# w03/count_both.py: the same text, counted by two tokenizers (both counts are free)
import anthropic
from openai import OpenAI

TEXTS = ["Pay my bill", "Please pay my card bill of $120.50 on November 20.", "मेरा बिल भर दो"]
local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
claude = anthropic.Anthropic()  # count_tokens runs no model and is not billed

for text in TEXTS:
    msgs = [{"role": "user", "content": text}]
    reply = local.chat.completions.create(
        model="qwen3.5:4b", messages=msgs, max_tokens=1, reasoning_effort="none")
    q = reply.usage.prompt_tokens
    c = claude.messages.count_tokens(model="claude-haiku-5-5", messages=msgs).input_tokens
    print(f"qwen3.5 {q:3}   claude {c:3}   {text}")
