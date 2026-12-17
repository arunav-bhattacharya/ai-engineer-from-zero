# w05/context_limit.py
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
"""Send longer and longer texts to two local models and see how many tokens each one really read.
Run: uv run python w05/context_limit.py
"""
import httpx

URL = "http://localhost:11434/api"
PAGE = "AutoPay runs 2 days before the due date. " * 50   # about 500 tokens of filler

for pages in (1, 4, 12, 24):
    # A different first line each time, so Ollama cannot reuse the last prompt from its cache.
    text = f"Test {pages}.\n" + PAGE * pages + "\nQuestion: When does AutoPay run? Answer in five words."
    chat = httpx.post(f"{URL}/chat", timeout=300, json={
        "model": "qwen3.5:4b", "stream": False, "think": False, "options": {"num_predict": 20},
        "messages": [{"role": "user", "content": text}]}).json()
    embed = httpx.post(f"{URL}/embed", timeout=300, json={"model": "nomic-embed-text", "input": text}).json()
    print(f"sent about {len(text) // 4:>6,} tokens   chat model read {chat['prompt_eval_count']:>6,}   "
          f"embedding model read {embed['prompt_eval_count']:>6,}")
