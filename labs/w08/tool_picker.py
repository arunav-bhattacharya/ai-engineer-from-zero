# w08/tool_picker.py: which tool does the model pick? Run it, then run it with --swap. (Ollama, free)
import sys
from collections import Counter

from openai import OpenAI

import llm

client = OpenAI(base_url=llm.local_url(), api_key="ollama")
MODEL = "qwen3.5:4b"
FIND = "Search the user's bills by payee name, such as 'power'. Use it when the user names a company."
STATUS = "Get one payment's status by its payment ID, such as PAY-0042. Use it when the user gives a payment ID."
if "--swap" in sys.argv:   # a copy-paste slip: each tool gets the other tool's description
    FIND, STATUS = STATUS, FIND


def tool(name, description, param):
    return {"type": "function", "function": {"name": name, "description": description, "parameters": {
        "type": "object", "properties": {param: {"type": "string"}}, "required": [param]}}}


TOOLS = [tool("billpay_find_bills", FIND, "payee"), tool("billpay_get_payment_status", STATUS, "payment_id")]
QUESTIONS = {"What do I owe City Power?": "billpay_find_bills", "Did PAY-0042 go through?": "billpay_get_payment_status",
             "Show my water bills": "billpay_find_bills", "Is payment PAY-0043 done yet?": "billpay_get_payment_status"}

RUNS = 5   # the choice can change from run to run
for question, want in QUESTIONS.items():
    picks = Counter()
    for _ in range(RUNS):
        msg = client.chat.completions.create(model=MODEL, messages=[{"role": "user", "content": question}],
                                             tools=TOOLS, reasoning_effort="none").choices[0].message
        picks[msg.tool_calls[0].function.name if msg.tool_calls else "(no tool call)"] += 1
    print(f"{picks[want]} of {RUNS} correct  {question:31} -> {', '.join(picks)}")
