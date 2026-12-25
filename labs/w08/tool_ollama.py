# w08/tool_ollama.py: the same round trip in the format of Ollama (/api/chat), on the local model
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import sys

import httpx
from bills import DESCRIPTION, NAME, PARAMETERS, QUESTION, SYSTEM, run_tool

URL = "http://localhost:11434/api/chat"
MODEL = "qwen3.5:4b"   # `ollama show qwen3.5:4b` must list "tools"
question = " ".join(sys.argv[1:]) or QUESTION

TOOLS = [{"type": "function",
          "function": {"name": NAME, "description": DESCRIPTION, "parameters": PARAMETERS}}]
messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": question}]


def chat(messages):
    # "think": False: no hidden thinking step, so the call is fast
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
    text, _ = run_tool(fn["name"], fn["arguments"])
    messages.append({"role": "tool", "tool_name": fn["name"], "content": text})

print("answer:", chat(messages)["content"] or "none, the model asks for a tool again")
