# helper/agent.py
"""The account path: a small tool loop over helper/tools.py. It can only REQUEST a payment;
paying needs a person (see helper/main.py). Imported by helper/main.py.
Week 13: one "chat" span per model call and one "execute_tool" span per tool call.
Claude Haiku by default (about a tenth of a cent a turn at example prices).
HELPER_AGENT=ollama runs it free on your Mac with qwen3.5:9b (ollama pull qwen3.5:9b once).
"""
import json
import os
from datetime import date

import anthropic
from openai import OpenAI

from helper import trace
from helper.tools import TOOLS, run_tool

PROVIDER = os.getenv("HELPER_AGENT", "claude")              # "claude" or "ollama"
MODEL = os.getenv("HELPER_MODEL") or {"claude": "claude-haiku-5-5", "ollama": "qwen3.5:9b"}[PROVIDER]
MAX_STEPS = 6                                               # model calls per user message
SORRY = "Sorry, I could not finish that. Please contact support."
LOCAL_TOOLS = [{"type": "function", "function": {"name": t["name"], "description": t["description"],
                                                 "parameters": t["input_schema"]}} for t in TOOLS]


def system_prompt():
    return (f"You help Acme BillPay users with their own bills. Today is {date.today()}. Use the tools for every "
            "bill, amount, date and status; never guess. To pay, find the bill, then call billpay_request_payment "
            "once. Then tell the user to approve the payment in the app. If a tool returns an error, explain it.")


def claude_step(messages):
    """One Claude call. Returns (text, [(call id, tool name, args)], tokens in, tokens out)."""
    # 4096, not 1024: hidden thinking and the answer share max_tokens (Haiku 5.5 thinks by default).
    resp = anthropic.Anthropic().messages.create(model=MODEL, max_tokens=4096, system=system_prompt(),
                                                 tools=TOOLS, messages=messages)
    messages.append({"role": "assistant", "content": resp.content})
    calls = [(b.id, b.name, b.input) for b in resp.content if b.type == "tool_use"]
    text = "".join(b.text for b in resp.content if b.type == "text")
    return text, calls, resp.usage.input_tokens, resp.usage.output_tokens


def ollama_step(messages):
    """The same step on the local model, through Ollama's OpenAI-compatible endpoint."""
    client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
    resp = client.chat.completions.create(model=MODEL, tools=LOCAL_TOOLS, reasoning_effort="none",
                                          messages=[{"role": "system", "content": system_prompt()}] + messages)
    msg = resp.choices[0].message
    calls = [(c.id, c.function.name, json.loads(c.function.arguments or "{}")) for c in msg.tool_calls or []]
    messages.append({"role": "assistant", "content": msg.content or "",
                     **({"tool_calls": [c.model_dump() for c in msg.tool_calls]} if msg.tool_calls else {})})
    return msg.content or "", calls, resp.usage.prompt_tokens, resp.usage.completion_tokens


def add_results(messages, results):
    """Send every tool result back, in the shape each API expects."""
    if PROVIDER == "claude":
        messages.append({"role": "user", "content": [{"type": "tool_result", "tool_use_id": i, "content": text,
                                                      "is_error": err} for i, text, err in results]})
    else:
        messages += [{"role": "tool", "tool_call_id": i, "content": text} for i, text, _ in results]


def answer(message, user_id):
    """Same shape as every path: (text, meta). meta lists tools, payment requests and tokens for the trace."""
    step = claude_step if PROVIDER == "claude" else ollama_step
    messages = [{"role": "user", "content": message}]
    meta = {"tools": [], "requests": [], "tokens_in": 0, "tokens_out": 0, "model": MODEL}
    for n in range(1, MAX_STEPS + 1):
        with trace.span(f"chat {MODEL}", step=f"agent {n}") as a:
            text, calls, tokens_in, tokens_out = step(messages)
            a.update({"gen_ai.usage.input_tokens": tokens_in, "gen_ai.usage.output_tokens": tokens_out,
                      "gen_ai.response.finish_reasons": ["tool_use" if calls else "end_turn"]})
        meta["tokens_in"] += tokens_in
        meta["tokens_out"] += tokens_out
        if not calls:
            return text, meta
        results = []
        for call_id, name, args in calls:
            with trace.span(f"execute_tool {name}", **{"gen_ai.tool.name": name}) as a:
                out, is_error = run_tool(name, args, user_id)        # user_id from login, never from the model
                a["is_error"] = is_error
                trace.content(a, "arguments", json.dumps(args))      # arguments can hold user data: opt in
            meta["tools"].append(name)
            if name == "billpay_request_payment" and not is_error:
                meta["requests"].append(json.loads(out))
            results.append((call_id, out, is_error))
        add_results(messages, results)
    return SORRY, meta
