# w01/context_check.py
# Does a long prompt really fit? Hide one fact at the top of a long fake policy,
# ask for it at the end, and compare what we sent with what the model read.
import httpx
from openai import OpenAI

# Config
MODEL = "qwen3.5:4b"
LINES = 400  # about 7,000 tokens of filler, more than the 4k default
FACT = "Rule 0: the support reference code is BLUE-7."
QUESTION = "What is the support reference code? Reply with the code only."

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

filler = [f"Rule {i}: payments of type {i % 7} post within {i % 5 + 1} business days."
          for i in range(1, LINES + 1)]
prompt = "\n".join([FACT] + filler) + "\n\n" + QUESTION
estimate = len(prompt) // 4  # rough rule: 1 token is about 4 characters of English

resp = client.chat.completions.create(
    model=MODEL, messages=[{"role": "user", "content": prompt}], reasoning_effort="none"
)
answer = resp.choices[0].message.content or ""

# Ollama's own API reports the context size of each loaded model (the CONTEXT column of `ollama ps`).
loaded = httpx.get("http://localhost:11434/api/ps").json().get("models", [])
context = next((m["context_length"] for m in loaded if m["name"] == MODEL), "?")

print("tokens we sent (rough):  ", estimate)
print("tokens the model read:   ", resp.usage.prompt_tokens)
print("context the server uses: ", context)
print("answer:", answer.strip())
if "BLUE-7" in answer:
    print("The fact reached the model.")
else:
    print("The fact never reached the model. Raise the context length, then run this again.")
