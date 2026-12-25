# w08/raw_or_task.py: two raw endpoints, or one tool for the task? Counts calls, tokens and correct answers. (Ollama, free)
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import json
import os
import sys

import httpx

RUNS = int(os.getenv("RUNS", "10"))
PAYEES = ["City Power", "Metro Water", "Fast Net", "North Gas", "Blue Phone", "Green Trash"]
BILLS = [{"bill_id": f"BILL-{1001 + i}", "payee": PAYEES[i % 6], "amount_due_usd": 20.25 + 7 * i,
          "status": "UNPAID" if i < 6 else "PAID"} for i in range(24)]


def tool(name, description, **fields):
    return {"type": "function", "function": {"name": name, "description": description, "parameters": {
        "type": "object", "properties": {k: {"type": "string", "description": v} for k, v in fields.items()},
        "required": list(fields)}}}


SETS = {
    "raw endpoints": [tool("list_bills", "List the IDs of all bills of the user."),
                      tool("get_bill", "Get one bill by its ID.", bill_id="The bill ID, such as BILL-1001.")],
    "one task tool": [tool("find_unpaid_bills", "Find the unpaid bills of the user by the name of the company.",
                           payee="Part of the company name, such as 'power'.")],
}


def run(name, args):
    if name == "list_bills":
        return [b["bill_id"] for b in BILLS]
    if name == "get_bill":
        return next((b for b in BILLS if b["bill_id"] == args.get("bill_id")), "No such bill. Call list_bills.")
    return [b for b in BILLS if b["status"] == "UNPAID" and args.get("payee", "").lower() in b["payee"].lower()]


def chat(messages, tools):
    for _ in range(3):   # a small model can write a broken call, and the server then returns an error
        reply = httpx.post("http://localhost:11434/api/chat", timeout=300, json={
            "model": "qwen3.5:4b", "messages": messages, "tools": tools, "stream": False, "think": False}).json()
        if "message" in reply:
            return reply
    raise RuntimeError(reply.get("error", "no reply"))


def ask(question, tools, limit=30):
    messages, calls, tokens = [{"role": "user", "content": question}], 0, 0
    while calls < limit:
        reply = chat(messages, tools)
        tokens += reply["prompt_eval_count"] + reply["eval_count"]
        msg = reply["message"]
        if not msg.get("tool_calls"):
            return msg["content"], calls, tokens
        messages.append(msg)
        for call in msg["tool_calls"]:
            calls += 1
            result = run(call["function"]["name"], call["function"]["arguments"])
            messages.append({"role": "tool", "tool_name": call["function"]["name"], "content": json.dumps(result)})
    return "(stopped)", calls, tokens


if __name__ == "__main__":
    for label, tools in SETS.items():
        right = calls = tokens = 0
        for i in range(RUNS):
            bill = BILLS[i % 6]
            text, c, t = ask(f"How much do I owe {bill['payee']}?", tools)
            right, calls, tokens = right + (f"{bill['amount_due_usd']:.2f}" in text), calls + c, tokens + t
            if "-v" in sys.argv:
                print(f"   {c:2} calls, {t:5,} tokens, {text[:90]!r}")
        print(f"{label}: {right} of {RUNS} correct, {calls / RUNS:.1f} calls and {tokens / RUNS:,.0f} tokens for each question")
