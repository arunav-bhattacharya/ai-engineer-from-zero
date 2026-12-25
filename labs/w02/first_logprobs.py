# w02/first_logprobs.py
# Print each token the local model writes, how sure it was, and the runners-up.
# Uses Ollama's native /api/chat, which takes think and options directly and returns logprobs.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import math

import httpx

body = {
    "model": "qwen3.5:4b",
    "messages": [{"role": "user", "content": "Complete in five words: Your credit card payment is"}],
    "stream": False,
    "think": False,          # answer directly, so every token we see is part of the reply
    "logprobs": True,
    "top_logprobs": 3,       # the 3 most likely tokens at each position
    "options": {"temperature": 0, "num_predict": 12},
}
data = httpx.post("http://localhost:11434/api/chat", json=body, timeout=120).json()

for step in data["logprobs"]:
    alts = ", ".join(f"{a['token']!r} {math.exp(a['logprob']):.0%}" for a in step["top_logprobs"])
    print(f"{step['token']!r:14} {math.exp(step['logprob']):6.1%}   runners-up: {alts}")
