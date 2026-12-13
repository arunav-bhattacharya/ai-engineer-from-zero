# w08/tool_openai.py: the same round trip on OpenAI's Responses API.
import json
import sys

from openai import OpenAI
from bills import NAME, DESCRIPTION, PARAMETERS, QUESTION, get_bill

MODEL = "gpt-6-luna"   # check the model page; Luna takes tools on Chat Completions only at effort "none"
client = OpenAI()      # reads OPENAI_API_KEY
question = " ".join(sys.argv[1:]) or QUESTION

# Responses API shape: fields sit at the top level (Chat Completions nests them under "function").
TOOLS = [{"type": "function", "name": NAME, "description": DESCRIPTION,
          "parameters": PARAMETERS, "strict": True}]
items = [{"role": "user", "content": question}]

resp = client.responses.create(model=MODEL, input=items, tools=TOOLS)
calls = [item for item in resp.output if item.type == "function_call"]
if not calls:
    raise SystemExit(f"No tool call. The model said: {resp.output_text}")

items += resp.output   # send back everything it returned, reasoning items included
for call in calls:
    print("raw arguments:", repr(call.arguments))   # a JSON string, not an object
    args = json.loads(call.arguments)
    print("model asks:", call.name, args)
    items.append({"type": "function_call_output", "call_id": call.call_id,
                  "output": get_bill(**args)})

resp = client.responses.create(model=MODEL, input=items, tools=TOOLS)
print("answer:", resp.output_text)
