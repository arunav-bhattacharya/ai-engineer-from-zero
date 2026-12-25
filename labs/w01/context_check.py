# w01/context_check.py
# Did the model read the whole text? Send one long policy to two local models,
# and compare the window of each model with the number of tokens that it read.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import httpx
from openai import OpenAI

# Config
URL = "http://localhost:11434"
CHAT = "qwen3.5:4b"
EMBED = "nomic-embed-text"  # turns a text into a list of numbers; its window is 2,048 tokens
LINES = 400  # about 7,500 tokens
FACT = "Rule 0: the support reference code is BLUE-7."
QUESTION = "What is the support reference code? Reply with the code only."

filler = [f"Rule {i}: payments of type {i % 7} post within {i % 5 + 1} business days."
          for i in range(1, LINES + 1)]
policy = "\n".join([FACT] + filler)


def window(model):
    """The context size of a loaded model (the CONTEXT column of `ollama ps`)."""
    loaded = httpx.get(f"{URL}/api/ps").json().get("models", [])
    return next((m["context_length"] for m in loaded if m["name"].startswith(model)), "?")


def embed(text, truncate=True):
    body = {"model": EMBED, "input": text, "truncate": truncate}
    return httpx.post(f"{URL}/api/embed", json=body, timeout=120).json()


# 1. The chat model: the fact is in the first line, and the question is at the end.
client = OpenAI(base_url=f"{URL}/v1", api_key="ollama")
resp = client.chat.completions.create(
    model=CHAT, messages=[{"role": "user", "content": policy + "\n\n" + QUESTION}], reasoning_effort="none"
)
print("chat model:      window", window(CHAT), "| tokens read", resp.usage.prompt_tokens)
print("answer:         ", (resp.choices[0].message.content or "").strip())

# 2. The embedding model: two policies that differ only in the last line.
one = embed(policy + "\nLast rule: refunds take 5 days.")
two = embed(policy + "\nLast rule: refunds take 90 days.")
print("embedding model: window", window(EMBED), "| tokens read", one["prompt_eval_count"])
print("same numbers for the two policies:", one["embeddings"] == two["embeddings"])

# 3. The same text again. Now Ollama must not cut it.
print("with truncate=False:", embed(policy, truncate=False).get("error", "no error, the text fits"))
