# w08/agent_loop.py: a hand-rolled agent loop on Claude with three guards. agent_loop_local.py runs it free.
import json
import sys

import anthropic

MODEL = "claude-haiku-5-5"   # try claude-sonnet-5-5 for harder tasks
MAX_STEPS = 6                # guard 1: most model calls for one question
MAX_RUN_TOKENS = 20_000      # guard 2: token budget for the whole run, checked before each call
client = anthropic.Anthropic()

# Fake data and two read-only tools.
BILLS = {"BILL-1001": {"payee": "City Power", "amount_due_usd": 84.20, "due_date": "2026-12-28"},
         "BILL-1002": {"payee": "Metro Water", "amount_due_usd": 41.75, "due_date": "2027-01-03"}}
PAYMENTS = {"PAY-0042": {"bill_id": "BILL-1001", "amount_usd": 84.20, "status": "POSTED"},
            "PAY-0043": {"bill_id": "BILL-1002", "amount_usd": 41.75, "status": "FAILED",
                         "reason": "bank account closed"}}
TABLES = {"get_bill": BILLS, "get_payment_status": PAYMENTS}


def one_id(field, example):
    return {"type": "object", "additionalProperties": False, "required": [field],
            "properties": {field: {"type": "string", "description": f"For example {example}"}}}


TOOLS = [
    {"name": "get_bill", "strict": True, "input_schema": one_id("bill_id", "BILL-1001"),
     "description": "Get one bill's payee, amount due and due date as JSON. Read only."},
    {"name": "get_payment_status", "strict": True, "input_schema": one_id("payment_id", "PAY-0042"),
     "description": "Get one payment's status (POSTED, SCHEDULED or FAILED), its bill_id and, "
                    "if it failed, the reason. Read only."},
]


def run_tool(name, args):
    """Returns (text, is_error). An error is text the model can act on."""
    table = TABLES.get(name)
    if table is None:
        return f"Unknown tool {name}. Use get_bill or get_payment_status.", True
    key = next(iter(args.values()), "")
    if key not in table:
        return f"No record {key!r}. IDs look like {next(iter(table))}.", True
    return json.dumps({"id": key, **table[key]}), False


def run_agent(question):
    messages, used, seen = [{"role": "user", "content": question}], 0, set()
    for step in range(1, MAX_STEPS + 1):
        if used > MAX_RUN_TOKENS:
            return f"Stopped: run budget spent ({used} tokens)."
        resp = client.messages.create(model=MODEL, max_tokens=1024, tools=TOOLS, messages=messages)
        used += resp.usage.input_tokens + resp.usage.output_tokens
        messages.append({"role": "assistant", "content": resp.content})
        if resp.stop_reason != "tool_use":   # end_turn, max_tokens, refusal and so on
            text = "".join(b.text for b in resp.content if b.type == "text")
            return text if resp.stop_reason == "end_turn" else f"[{resp.stop_reason}] {text}"
        results = []
        for b in (b for b in resp.content if b.type == "tool_use"):
            call = (b.name, json.dumps(b.input, sort_keys=True))   # guard 3: no exact repeats
            if call in seen:
                text, err = "Not run: you already made this exact call. Use the earlier result.", True
            else:
                text, err = run_tool(b.name, b.input)
            seen.add(call)
            print(f"step {step}: {b.name}({b.input}) -> {text[:70]}")
            results.append({"type": "tool_result", "tool_use_id": b.id, "content": text, "is_error": err})
        messages.append({"role": "user", "content": results})   # every result, one message
    return f"Stopped after {MAX_STEPS} steps without a final answer."


if __name__ == "__main__":
    question = " ".join(sys.argv[1:])
    print(run_agent(question or "Did payments PAY-0042 and PAY-0043 go through? If one failed, how much is still due?"))
