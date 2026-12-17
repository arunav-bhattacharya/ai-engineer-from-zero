# w11/license_flags.py
# Print the first lines of a local model's license, and flag clauses worth a second look.
# Usage: uv run python w11/license_flags.py qwen3.5:4b
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import json
import sys
import urllib.request

MODEL = sys.argv[1] if len(sys.argv) > 1 else "qwen3.5:4b"
FLAGS = ["monthly active users", "non-commercial", "noncommercial", "built with", "must include",
         "compete", "acceptable use", "research purposes"]

req = urllib.request.Request("http://localhost:11434/api/show", json.dumps({"model": MODEL}).encode(),
                             {"Content-Type": "application/json"})
with urllib.request.urlopen(req, timeout=30) as r:
    text = json.load(r).get("license", "")
if not text:
    raise SystemExit(f"{MODEL}: no license text in Ollama. Read the model card instead.")
lines = [line.strip() for line in text.splitlines() if line.strip()]
print(f"{MODEL}: {len(text.split()):,} words. It starts:")
for line in lines[:3]:
    print("  ", line[:90])
hits = [f for f in FLAGS if f in text.lower()]
print("clauses to read closely:", hits or "none of the usual ones")
