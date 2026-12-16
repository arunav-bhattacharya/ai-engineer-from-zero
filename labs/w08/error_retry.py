# w08/error_retry.py: does the model recover from a tool error? Instructive, then --vague. (Ollama, free)
import json
import sys
from collections import Counter

from good_tools import FIND_BILLS
from openai import OpenAI

FIRST = {"payee": "gas", "status": "UNPAID", "limit": 5}   # the call that failed
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
ERROR = ("Error: failed" if "--vague" in sys.argv
         else "Error: No UNPAID bills match payee 'gas'. Try payee '' or status ANY.")
TOOLS = [{"type": "function", "function": {"name": FIND_BILLS["name"], "description": FIND_BILLS["description"],
                                           "parameters": FIND_BILLS["input_schema"]}}]
first_call = {"id": "call_1", "type": "function", "function": {
    "name": "billpay_find_bills", "arguments": json.dumps(FIRST)}}
messages = [{"role": "user", "content": "What do I owe on my gas bill?"},
            {"role": "assistant", "content": "", "tool_calls": [first_call]},   # the model's first try
            {"role": "tool", "tool_call_id": "call_1", "content": ERROR}]       # and the error it got back

RUNS = 10
kinds = Counter()
for _ in range(RUNS):
    msg = client.chat.completions.create(model="qwen3.5:4b", messages=messages, tools=TOOLS,
                                         reasoning_effort="none").choices[0].message
    args = json.loads(msg.tool_calls[0].function.arguments) if msg.tool_calls else None
    kind = "answers the user" if args is None else "repeats the same call" if args == FIRST else "tries new arguments"
    if not kinds[kind]:
        print(f"first time it {kind}: {args or msg.content[:150]!r}")
    kinds[kind] += 1
for kind, count in kinds.most_common():
    print(f"{count:2} of {RUNS}  {kind}")
