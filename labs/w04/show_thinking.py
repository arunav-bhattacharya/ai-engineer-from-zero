# w04/show_thinking.py
# Does your local model think before it answers? Ollama returns the thinking in a "reasoning" field.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import httpx
from openai import OpenAI

MODEL = "qwen3.5:4b"
info = httpx.post("http://localhost:11434/api/show", json={"model": MODEL}).json()
print("capabilities:", info.get("capabilities"))

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
resp = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Is 1240 - 30 - 450 + 30 more than 800? Answer yes or no."}],
)
msg = resp.choices[0].message
thinking = getattr(msg, "reasoning", None) or ""  # empty when the model did not think
print(f"thinking: {len(thinking.split())} words | answer: {msg.content.strip()!r}")
print("output tokens (thinking + answer):", resp.usage.completion_tokens)
