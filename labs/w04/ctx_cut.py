# w04/ctx_cut.py
# Find the silent cut: one long help page, with an account code in the last line.
# The chat model reads all of it. The embedding model has a window of 2,048 tokens, so Ollama cuts the page.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import httpx

URL = "http://localhost:11434/api"
FILLER = "\n".join(f"Line {i}: autopay runs at 6 a.m. on the chosen date." for i in range(600))


def page(code):
    return f"{FILLER}\nThe account code is {code}."


def post(path, **body):
    return httpx.post(f"{URL}/{path}", json={"stream": False, **body}, timeout=300).json()


print(f"rough estimate: {len(page('ZEBRA-42')) // 4} tokens")

r = post("chat", model="qwen3.5:4b", think=False, messages=[
    {"role": "user", "content": page("ZEBRA-42") + "\n\nWhat is the account code? Reply with the code only."}])
print(f"chat model: read {r['prompt_eval_count']} tokens, answer {r['message']['content'].strip()!r}")

a = post("embed", model="nomic-embed-text", input=page("ZEBRA-42"))
b = post("embed", model="nomic-embed-text", input=page("LION-7"))
print(f"embedding model: read {a['prompt_eval_count']} tokens, no error")
print(f"two pages with different codes give the same vector: {a['embeddings'] == b['embeddings']}")

r = post("embed", model="nomic-embed-text", input=page("ZEBRA-42"), truncate=False)
print(f"with truncate=False: {r.get('error', 'no error, the page fits')}")
