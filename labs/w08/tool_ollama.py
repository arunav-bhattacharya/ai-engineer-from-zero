# w08/tool_ollama.py: the same round trip on a local model, through Ollama's native /api/chat. Free.
import sys

import httpx
from bills import NAME, DESCRIPTION, PARAMETERS, QUESTION, get_bill

URL = "http://localhost:11434/api/chat"
MODEL = "qwen3.5:4b"   # check that `ollama show qwen3.5:4b` lists "tools"; qwen3.5:9b misses fewer calls
question = " ".join(sys.argv[1:]) or QUESTION

TOOLS = [{"type": "function",
          "function": {"name": NAME, "description": DESCRIPTION, "parameters": PARAMETERS}}]
messages = [{"role": "user", "content": question}]


def chat(messages):
    # "think": False asks qwen3.5 to answer without its hidden thinking step, so the call stays fast.
    body = {"model": MODEL, "messages": messages, "tools": TOOLS, "stream": False, "think": False}
    return httpx.post(URL, json=body, timeout=120).json()["message"]


msg = chat(messages)
calls = msg.get("tool_calls") or []
if not calls:
    raise SystemExit(f"No tool call. The model said: {msg.get('content')}")

messages.append(msg)   # the assistant turn with its tool_calls
for call in calls:
    fn = call["function"]
    print("model asks:", fn["name"], fn["arguments"])   # arguments arrive as an object here
    messages.append({"role": "tool", "tool_name": fn["name"], "content": get_bill(**fn["arguments"])})

print("answer:", chat(messages)["content"])
