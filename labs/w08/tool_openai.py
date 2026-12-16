# w08/tool_openai.py: the same round trip in the format of OpenAI (the Responses API)
#   uv run python w08/tool_openai.py                       # the local model: no key, no cost
#   LLM_PROVIDER=openai uv run python w08/tool_openai.py   # the paid API: your choice
import json
import sys

from openai import OpenAI

import llm
from bills import DESCRIPTION, NAME, PARAMETERS, QUESTION, SYSTEM, run_tool

if llm.PROVIDER == "openai":
    client, model, extras = OpenAI(api_key=llm.api_key("openai")), llm.MODELS["openai"], {}
else:   # the local server speaks this format too; it ignores the key
    client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
    model, extras = llm.MODELS["ollama"], {"reasoning": {"effort": "none"}}   # no thinking step
question = " ".join(sys.argv[1:]) or QUESTION

TOOLS = [{"type": "function", "name": NAME, "description": DESCRIPTION, "parameters": PARAMETERS, "strict": True}]
items = [{"role": "user", "content": question}]

resp = client.responses.create(model=model, instructions=SYSTEM, input=items, tools=TOOLS, **extras)
calls = [item for item in resp.output if item.type == "function_call"]
if not calls:
    raise SystemExit(f"No tool call. The model said: {resp.output_text}")

items += resp.output   # send back each item that came, also the reasoning items
for call in calls:
    print("raw arguments:", repr(call.arguments))   # a JSON string, not an object
    args = json.loads(call.arguments)
    print("model asks:", call.name, args)
    text, _ = run_tool(call.name, args)
    items.append({"type": "function_call_output", "call_id": call.call_id, "output": text})

resp = client.responses.create(model=model, instructions=SYSTEM, input=items, tools=TOOLS, **extras)
print("answer:", resp.output_text or "none, the model asks for a tool again")
