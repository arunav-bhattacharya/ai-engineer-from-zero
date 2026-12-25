# w08/rewrite_tool.py
"""The same 20 questions with an old tool and with its new version. Counts correct answers and calls. (Ollama, free)
Run: uv run python w08/rewrite_tool.py        with -v at the end, it prints each call.
"""
import json
import sys
from collections import Counter

from openai import OpenAI

import llm

PAYEES = ["City Power", "Metro Water", "Fast Net", "North Gas", "Blue Phone", "Green Trash"]
BILLS = [{"bill_id": f"BILL-{1001 + i}", "payee": PAYEES[i % 6], "amount_due_usd": 20.25 + 7 * i,
          "status": "UNPAID" if i < 6 else "PAID"} for i in range(24)]
ASK = ["How much do I owe {}?", "What is my open bill from {}?", "Is there something to pay at {}, and how much?",
       "Tell me the amount for {}."]
QUESTIONS = [(ASK[i % 4].format(PAYEES[i % 6]), BILLS[i % 6]["amount_due_usd"]) for i in range(20)]


def tool(name, description, **fields):
    return [{"type": "function", "function": {"name": name, "description": description, "parameters": {
        "type": "object", "properties": {k: {"type": "string", **v} for k, v in fields.items()},
        "required": list(fields), "additionalProperties": False}}}]


OLD = tool("get_data", "Gets data.", id={}, type={})
NEW = tool("find_unpaid_bills",
           "Find the unpaid bills of the signed-in user by company. Use it when the user names a company. "
           "Returns the company and the amount in US dollars. It only reads data.",
           company={"description": "Part of the company name, for example 'power'."})


def run(name, args):
    if name == "get_data":     # it wants the ID of a bill, and its text does not say so
        row = next((b for b in BILLS if b["bill_id"] == args.get("id") and args.get("type") == "bill"), None)
        return json.dumps(row) if row else "error 400"
    rows = [b for b in BILLS if b["status"] == "UNPAID" and args.get("company", "").lower() in b["payee"].lower()]
    return json.dumps([{"company": b["payee"], "amount_usd": b["amount_due_usd"]} for b in rows]) if rows else \
        f"Error: no unpaid bill matches '{args.get('company')}'. Try one word of the company name."


client = OpenAI(base_url=llm.local_url(), api_key="ollama")
for label, tools in (("old tool", OLD), ("new tool", NEW)):
    right, calls, sent = 0, 0, Counter()
    for question, amount in QUESTIONS:
        messages = [{"role": "user", "content": question}]
        for _ in range(8):
            msg = client.chat.completions.create(model="qwen3.5:4b", messages=messages, tools=tools,
                                                 reasoning_effort="none").choices[0].message
            if not msg.tool_calls:
                break
            messages.append(msg)
            for call in msg.tool_calls:
                calls += 1
                sent[call.function.arguments] += 1
                result = run(call.function.name, json.loads(call.function.arguments))
                messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
        right += f"{amount:.2f}" in (msg.content or "")
    print(f"{label}: {right} of {len(QUESTIONS)} correct, {calls / len(QUESTIONS):.1f} calls for each question")
    if "-v" in sys.argv:
        for args, n in sent.most_common(8):
            print(f"   {n} x {args}")
        print("   last answer:", (msg.content or "")[:200].replace("\n", " "))
