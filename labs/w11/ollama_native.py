# w11/ollama_native.py
# Call Ollama's own API to set the context size for one request, then see speed and memory.
# Ollama's own API takes num_ctx and keep_alive per request, so this uses /api/chat directly.
#   uv run python w11/ollama_native.py          or   NUM_CTX=32768 uv run python w11/ollama_native.py
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import json
import os
import urllib.request

BASE = "http://localhost:11434"
MODEL = os.getenv("MODEL", "qwen3.5:4b")
NUM_CTX = int(os.getenv("NUM_CTX", "8192"))   # context window for this request; the default is about 4k
KEEP_ALIVE = os.getenv("KEEP_ALIVE", "10m")   # how long the model stays loaded after the call ("0" unloads it)


def call(path, body=None):
    data = json.dumps(body).encode() if body is not None else None   # no body means GET
    req = urllib.request.Request(BASE + path, data=data, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.load(r)


out = call("/api/chat", {
    "model": MODEL,
    "messages": [{"role": "user", "content": "In two sentences, what is an autopay grace period?"}],
    "stream": False,
    "think": False,                           # qwen3.5 thinks by default; answer directly
    "keep_alive": KEEP_ALIVE,
    "options": {"num_ctx": NUM_CTX, "temperature": 0},
})
print(out["message"]["content"].strip())
secs = out["eval_duration"] / 1e9            # Ollama reports durations in nanoseconds
print(f"prompt tokens {out.get('prompt_eval_count', 0)}, reply tokens {out['eval_count']}, "
      f"{out['eval_count'] / secs:.1f} tokens/s, load {out.get('load_duration', 0) / 1e9:.2f} s")

for m in call("/api/ps")["models"]:          # the same data `ollama ps` prints
    on_gpu = m["size_vram"] / m["size"] if m["size"] else 0
    print(f"{m['name']}: {m['size'] / 1e9:.1f} GB loaded, {on_gpu:.0%} on GPU, context {m.get('context_length', '?')}")
