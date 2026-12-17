# w08/agent_loop.py: an agent loop that you write by hand, with four guards. It runs on the local model, free.
import argparse
import json
import time

import llm

MAX_STEPS = 6                # guard 1: the most model calls for one question
MAX_RUN_TOKENS = 20_000      # guard 2: the most tokens for one run
MAX_SECONDS = 60             # guard 3: the most time for one run. Guard 4 stops exact repeats.
MAX_TOKENS = 1024            # the most tokens for one reply. This is not a limit for the run.
QUESTION = "Did payments PAY-0042 and PAY-0043 go through? If one failed, how much is still due?"

# Invented data and two read-only tools.
BILLS = {"BILL-1001": {"payee": "City Power", "amount_due_usd": 84.20, "due_date": "2026-12-28"},
         "BILL-1002": {"payee": "Metro Water", "amount_due_usd": 41.75, "due_date": "2027-01-03"}}
PAYMENTS = {"PAY-0042": {"bill_id": "BILL-1001", "status": "POSTED"},
            "PAY-0043": {"bill_id": "BILL-1002", "status": "FAILED", "reason": "bank account closed"}}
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
    """Returns (text, is_error). An error is text that the model can act on."""
    table = TABLES.get(name)
    if table is None:
        return f"Unknown tool {name}. Use get_bill or get_payment_status.", True
    key = next(iter(args.values()), "")
    if key not in table:
        return f"No record {key!r}. IDs look like {next(iter(table))}.", True
    return json.dumps({"id": key, **table[key]}), False


def tokens_of(usage):
    """All tokens of one call. Claude reports the cached part of the input in two other fields."""
    cached = (getattr(usage, "cache_read_input_tokens", 0) or 0) + (getattr(usage, "cache_creation_input_tokens", 0) or 0)
    return usage.input_tokens + cached + usage.output_tokens


def call_model(messages, max_tokens=MAX_TOKENS):
    return llm.claude_client().messages.create(model=llm.claude_model(), max_tokens=max_tokens, tools=TOOLS,
                                               messages=messages, **llm.claude_extras())


def run_agent(question, steps=MAX_STEPS, budget=MAX_RUN_TOKENS, seconds=MAX_SECONDS, model=call_model,
              tool=run_tool, trace=False, messages=None):
    """messages: a saved list to go on from (w08/harness.py). If not, the run starts with the question."""
    messages = messages or [{"role": "user", "content": question}]
    used, seen, start = 0, set(), time.monotonic()
    for step in range(1, steps + 1):
        if used > budget:
            return f"Stopped: the run used {used} tokens, over its budget of {budget}."
        if time.monotonic() - start > seconds:
            return f"Stopped: the run took more than {seconds} seconds."
        reply = model(messages)
        used += tokens_of(reply.usage)
        if trace:
            print(f"  call {step}: {len(messages)} messages, {tokens_of(reply.usage)} tokens, {used} in the run")
        messages.append({"role": "assistant", "content": reply.content})
        if reply.stop_reason != "tool_use":   # end_turn is an answer; max_tokens and refusal are not
            text = "".join(b.text for b in reply.content or [] if b.type == "text")
            return text if reply.stop_reason == "end_turn" else f"[{reply.stop_reason}] {text}"
        results = []
        for b in (b for b in reply.content if b.type == "tool_use"):
            call = (b.name, json.dumps(b.input, sort_keys=True))
            if call in seen:   # guard 4
                text, err = "Not run: you already made this exact call. Use the earlier result.", True
            else:
                text, err = tool(b.name, b.input)
            seen.add(call)
            print(f"step {step}: {b.name}({json.dumps(b.input)}) -> {text}")
            results.append({"type": "tool_result", "tool_use_id": b.id, "content": text, "is_error": err})
        messages.append({"role": "user", "content": results})   # all results go in one message
    return f"Stopped: no answer after {steps} steps."


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("question", nargs="*")
    p.add_argument("--steps", type=int, default=MAX_STEPS)
    p.add_argument("--budget", type=int, default=MAX_RUN_TOKENS)
    p.add_argument("--seconds", type=float, default=MAX_SECONDS)
    p.add_argument("--reply", type=int, default=MAX_TOKENS, help="the token limit of one reply")
    p.add_argument("--trace", action="store_true")
    a = p.parse_args()
    print(run_agent(" ".join(a.question) or QUESTION, a.steps, a.budget, a.seconds,
                    model=lambda m: call_model(m, a.reply), trace=a.trace))
