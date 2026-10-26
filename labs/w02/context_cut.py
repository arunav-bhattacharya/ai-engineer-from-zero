# w02/context_cut.py
# Send one long prompt with two window sizes, and watch the small window cut it without an error.
# Uses Ollama's native /api/chat, which takes num_ctx per request. The OpenAI-style endpoint cannot.
import httpx

MODEL = "qwen3.5:4b"
WINDOWS = [4096, 16384]   # 4096 is Ollama's default on a 32 GB Mac
FACT = "Remember this: the test vault code is 7342."
DISTRACTOR = ""           # later, try: "Note: the old test vault code 7243 was retired."
QUESTION = "What is the test vault code? Reply with the number only."

lines = [f"2026-10-{i % 28 + 1:02d} payment pay_{i:05d} amount {100 + i}.00 USD status SETTLED" for i in range(300)]
lines.insert(len(lines) // 2, DISTRACTOR)   # an empty line when DISTRACTOR is ""
prompt = FACT + "\n\nPayment log:\n" + "\n".join(lines) + "\n\n" + QUESTION
print(f"characters: {len(prompt):,}   estimate at 4 chars per token: {len(prompt) // 4:,}")

for window in WINDOWS:
    body = {"model": MODEL, "messages": [{"role": "user", "content": prompt}], "stream": False,
            "think": False, "options": {"num_ctx": window, "temperature": 0}}
    data = httpx.post("http://localhost:11434/api/chat", json=body, timeout=300).json()
    secs = data["prompt_eval_duration"] / 1e9   # time to read the prompt, in seconds
    print(f"window {window:6,}: model saw {data['prompt_eval_count']:6,} prompt tokens "
          f"(read in {secs:.1f}s)  answer: {data['message']['content'].strip()!r}")
