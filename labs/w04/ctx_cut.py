# w04/ctx_cut.py
# Find the silent cut: a long prompt with a code at the very top, asked for at the very end.
# Uses Ollama's native API, because only it takes num_ctx per request.
import httpx

FILLER = "\n".join(f"Line {i}: autopay runs at 6 a.m. on the chosen date." for i in range(600))
PROMPT = f"The account code is ZEBRA-42.\n{FILLER}\n\nWhat is the account code? Reply with the code only."
print(f"rough estimate: {len(PROMPT) // 4} tokens")

for options in ({}, {"num_ctx": 16384}):
    r = httpx.post("http://localhost:11434/api/chat", timeout=300, json={
        "model": "qwen3.5:4b", "stream": False, "think": False, "options": options,
        "messages": [{"role": "user", "content": PROMPT}],
    }).json()
    print(f"options {options}: model read {r['prompt_eval_count']} tokens, "
          f"answer {r['message']['content'].strip()!r}")
