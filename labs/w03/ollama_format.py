# w03/ollama_format.py: the same request with JSON mode, and then with a JSON schema
#   uv run python w03/ollama_format.py         # a schema in the field "format"
#   uv run python w03/ollama_format.py json    # JSON mode: the word "json" in the field "format"
# The local model: no key, no cost.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import collections
import json
import sys

import httpx

RUNS = 20
SCHEMA = {
    "type": "object",
    "properties": {"amount": {"type": "number"}, "pay_date": {"type": "string"}},
    "required": ["amount", "pay_date"],
    "additionalProperties": False,
}
JSON_MODE = "json" in sys.argv
body = {
    "model": "qwen3.5:4b",
    "messages": [{"role": "user",
                  "content": 'Give the amount and the pay date as JSON: "Please pay 120.50 on 2026-11-20."'}],
    "format": "json" if JSON_MODE else SCHEMA,  # with a schema, the server blocks each token that breaks it
    "stream": False,
    "think": False,  # no thinking step
}

shapes = collections.Counter()
for run in range(RUNS):
    reply = httpx.post("http://localhost:11434/api/chat", json=body, timeout=120).json()["message"]["content"]
    data = json.loads(reply)  # the two modes give text that parses
    # one shape = the names of the fields and the type of each value
    shapes[", ".join(f"{name}: {type(value).__name__}" for name, value in data.items())] += 1

print(f"{'JSON mode' if JSON_MODE else 'schema'}: {RUNS} of {RUNS} replies parsed, {len(shapes)} different shape(s)")
for shape, count in shapes.most_common():
    print(f"  {count:2} x  {shape}")
