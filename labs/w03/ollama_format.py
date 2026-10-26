# w03/ollama_format.py: the same ask, with a JSON schema in Ollama's "format" field (free, local)
import json
import httpx

SCHEMA = {
    "type": "object",
    "properties": {"amount": {"type": "number"}, "pay_date": {"type": "string"}},
    "required": ["amount", "pay_date"],
    "additionalProperties": False,
}
body = {
    "model": "qwen3.5:4b",
    "messages": [{"role": "user", "content": 'Reply in JSON: "Please pay 120.50 on 2026-11-20."'}],
    "format": SCHEMA,  # only tokens that keep the reply valid for this schema are allowed
    "stream": False,
    "think": False,  # answer directly, without thinking first
}

ok = 0
for run in range(1, 6):
    reply = httpx.post("http://localhost:11434/api/chat", json=body, timeout=120).json()["message"]["content"]
    ok += isinstance(json.loads(reply), dict)
print(f"{ok} of 5 replies parsed; the last one: {reply}")
