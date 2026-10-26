# w08/error_retry.py: does the model recover from a tool error? Instructive, then --vague. (Ollama, free)
import json
import sys

from openai import OpenAI
from good_tools import FIND_BILLS

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
ERROR = ("Error: failed" if "--vague" in sys.argv
         else "Error: No UNPAID bills match payee 'gas'. Try payee '' or status ANY.")
TOOLS = [{"type": "function", "function": {"name": FIND_BILLS["name"], "description": FIND_BILLS["description"],
                                           "parameters": FIND_BILLS["input_schema"]}}]
first_call = {"id": "call_1", "type": "function", "function": {
    "name": "billpay_find_bills", "arguments": json.dumps({"payee": "gas", "status": "UNPAID", "limit": 5})}}
messages = [{"role": "user", "content": "What do I owe on my gas bill?"},
            {"role": "assistant", "content": "", "tool_calls": [first_call]},   # the model's first try
            {"role": "tool", "tool_call_id": "call_1", "content": ERROR}]       # and the error it got back

for run in range(1, 4):   # three runs, because the model's choice varies
    msg = client.chat.completions.create(model="qwen3.5:4b", messages=messages, tools=TOOLS,
                                         reasoning_effort="none").choices[0].message
    if msg.tool_calls:
        print(f"run {run}: calls again with {msg.tool_calls[0].function.arguments}")
    else:
        print(f"run {run}: replies {msg.content[:70]!r}")
