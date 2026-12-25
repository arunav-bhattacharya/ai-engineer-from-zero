# longcase/agent.py
"""The helper of today on a long case: one agent loop, with the five case tools. It has the shape and the limit of
helper/agent.py: at most 6 model calls, and the last reply is the answer. No check, no save. (Ollama, free)
"""
import os
from collections import namedtuple

import httpx

import llm
from longcase.contract import instructions, parse

MODEL = os.getenv("LLM_MODEL", "qwen3.5:4b")
TEMPERATURE, SEED = 0.3, 1                  # the measures use the seeds 1, 2, 3
MAX_STEPS = 6                               # the same number as MAX_STEPS in helper/agent.py
Reply = namedtuple("Reply", "text calls tokens")     # calls: [(tool name, arguments)]


def spec(name, field, example, about):
    return {"type": "function", "function": {"name": name, "description": about, "parameters": {
        "type": "object", "required": [field],
        "properties": {field: {"type": "string", "description": f"For example {example}"}}}}}


TOOLS = [spec("get_customer", "customer_id", "CUS-100", "The bank accounts of a customer: kind, and verified or not."),
         spec("get_payment", "payment_id", "PAY-100", "One payment: bill, account, amount, status, return code, return day."),
         spec("get_bill", "bill_id", "BILL-100", "One bill: payee, amount and due date."),
         spec("get_return_code", "code", "R01", "What a return code of the bank means."),
         spec("get_policy", "topic", "returned-payments", "The house rules. Topics: returned-payments, late-fees.")]


def ask(messages, tools=None, schema=None, seed=SEED, model=None):
    """One call of the local model. schema: the reply must be JSON of this shape."""
    body = {"model": model or MODEL, "messages": messages, "stream": False, "think": False,
            "options": {"temperature": TEMPERATURE, "seed": seed, "num_ctx": 16384, "num_predict": 900}}
    if tools:
        body["tools"] = tools
    if schema:
        body["format"] = schema
    r = httpx.post(f"{llm.local_root('ollama')}/api/chat", json=body, timeout=300)
    r.raise_for_status()
    data = r.json()
    calls = [(c["function"]["name"], c["function"]["arguments"]) for c in data["message"].get("tool_calls") or []]
    return Reply(data["message"].get("content") or "", calls, data.get("prompt_eval_count", 0) + data.get("eval_count", 0))


def start(case):
    """The first messages of a run: the contract, then the case."""
    return [{"role": "system", "content": instructions()},
            {"role": "user", "content": f"Case {case['id']}, customer {case['customer_id']}. The customer writes: {case['message']}"}]


def run_loop(messages, model, tool, steps=MAX_STEPS):
    """The agent loop. It adds to messages. Returns (the last reply, why it stopped)."""
    for _ in range(steps):
        reply = model(messages)
        messages.append({"role": "assistant", "content": reply.text, **({"tool_calls": [
            {"function": {"name": n, "arguments": a}} for n, a in reply.calls]} if reply.calls else {})})
        if not reply.calls:
            return reply.text, "answer"
        for name, args in reply.calls:
            messages.append({"role": "tool", "tool_name": name, "content": tool(name, args)[0]})
    return "", "steps"


def end_of(text, stop):
    """The end state that this helper reports. It has no check, so each JSON reply counts as accepted."""
    report = parse(text)
    if stop != "answer" or report is None:
        return "exhausted", None
    return ("blocked", None) if "blocked" in report else ("accepted", report)
