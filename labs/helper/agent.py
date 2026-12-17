# helper/agent.py
"""The account path: a small tool loop over helper/tools.py. It can only REQUEST a payment;
paying needs a person (see helper/main.py). Imported by helper/main.py.
w13d1: one "chat" span per model call and one "execute_tool" span per tool call.
Local by default: qwen3.5:9b on Ollama, free and with no key (ollama pull qwen3.5:9b once).
The default follows LLM_PROVIDER of llm.py. LLM_PROVIDER=claude (or HELPER_AGENT=claude) uses Claude Haiku
with your own key, which llm.py asks for and never saves or prints.
HELPER_AGENT=openai or google uses the same OpenAI-compatible step with OPENAI_API_KEY or GEMINI_API_KEY;
set HELPER_MODEL, and add the model's price to helper/budget.py first (the spend cap refuses unpriced models).
HELPER_OFFLINE=1 (or HELPER_AGENT=fake) plays recorded replies instead: no model, no network, no cost.
"""
import json
import os
from datetime import date

import anthropic
import openai
from openai import OpenAI

import llm
from helper import command, spend, trace
from helper.tools import TOOLS, run_tool

DEFAULT = {"claude": "claude", "openai": "openai"}.get(llm.PROVIDER, "ollama")   # follows llm.py: local first
PROVIDER = os.getenv("HELPER_AGENT") or ("fake" if os.getenv("HELPER_OFFLINE") == "1" else DEFAULT)
MODEL = os.getenv("HELPER_MODEL") or {"claude": "claude-haiku-5-5", "ollama": "qwen3.5:9b", "fake": "recorded"}.get(PROVIDER)
# OpenAI-compatible providers: (base URL, the variable that holds the key). A local runtime needs no key.
# "ollama" means the local runtime of llm.py: Ollama, or LM Studio with LLM_PROVIDER=lmstudio (the address is in llm.py).
COMPAT = {"ollama": (llm.local_url(), None),
          "openai": (None, "OPENAI_API_KEY"),
          "google": ("https://generativelanguage.googleapis.com/v1beta/openai/", "GEMINI_API_KEY")}
if PROVIDER not in ("claude", "fake", *COMPAT):
    raise SystemExit(f"HELPER_AGENT={PROVIDER}: use claude, ollama, openai, google or fake")
if not MODEL:
    raise SystemExit(f"HELPER_AGENT={PROVIDER} needs HELPER_MODEL, a model id from the provider's model list")
MAX_STEPS = 6                                               # model calls per user message
RETRIES = 1                                                 # one more try after a dropped call, in its own span
RETRYABLE = (anthropic.APIConnectionError, anthropic.RateLimitError, anthropic.InternalServerError,
             openai.APIConnectionError, openai.RateLimitError, openai.InternalServerError)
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
    # max_retries=0: the loop in answer() retries, so each try is a span that the cost report can see.
    chars = len(system_prompt()) + len(json.dumps(TOOLS)) + len(json.dumps(messages, default=str))
    with spend.paid_call(MODEL, chars, 4096) as bill:            # no room left in the app cap: no call
        resp = anthropic.Anthropic(api_key=llm.api_key("claude"), max_retries=0).messages.create(model=MODEL, max_tokens=4096,
                                                                  system=system_prompt(), tools=TOOLS, messages=messages)
        bill(resp.usage.input_tokens, resp.usage.output_tokens)
    messages.append({"role": "assistant", "content": resp.content})
    calls = [(b.id, b.name, b.input) for b in resp.content if b.type == "tool_use"]
    text = "".join(b.text for b in resp.content if b.type == "text")
    return text, calls, resp.usage.input_tokens, resp.usage.output_tokens


def compat_client(provider):
    """An OpenAI SDK client for Ollama, OpenAI or Gemini. The loop retries, so the SDK does not."""
    base, key = COMPAT[provider]
    return OpenAI(base_url=base, api_key=os.environ[key] if key else "ollama", max_retries=0)


def compat_step(messages):
    """The same step through an OpenAI-compatible endpoint. A paid provider goes through the spend cap."""
    full = [{"role": "system", "content": system_prompt()}] + messages
    extra = {"reasoning_effort": "none"} if PROVIDER == "ollama" else {}   # qwen3.5 thinks by default; off is faster
    if PROVIDER == "ollama":
        resp = compat_client(PROVIDER).chat.completions.create(model=MODEL, tools=LOCAL_TOOLS, messages=full, **extra)
    else:
        chars = len(json.dumps(LOCAL_TOOLS)) + len(json.dumps(full, default=str))
        with spend.paid_call(MODEL, chars, 4096) as bill:
            resp = compat_client(PROVIDER).chat.completions.create(model=MODEL, tools=LOCAL_TOOLS, messages=full,
                                                                   max_completion_tokens=4096)
            bill(resp.usage.prompt_tokens, resp.usage.completion_tokens)
    msg = resp.choices[0].message
    calls = [(c.id, c.function.name, json.loads(c.function.arguments or "{}")) for c in msg.tool_calls or []]
    messages.append({"role": "assistant", "content": msg.content or "",
                     **({"tool_calls": [c.model_dump() for c in msg.tool_calls]} if msg.tool_calls else {})})
    return msg.content or "", calls, resp.usage.prompt_tokens, resp.usage.completion_tokens


class FakeProvider:
    """A recording stand-in for the model. It plays recorded replies in order and keeps a copy of every
    request it gets, so a test can read exactly what a model would have seen. No network, no cost.
    A reply is (text, [(call id, tool name, args)]). The last reply repeats when the script runs out."""

    def __init__(self, replies=None):
        self.replies = list(replies or [(OFFLINE_REPLY, [])])
        self.requests = []

    def step(self, messages):
        self.requests.append(json.loads(json.dumps(messages, default=str)))
        text, calls = self.replies.pop(0) if len(self.replies) > 1 else self.replies[0]
        messages.append({"role": "assistant", "content": [{"type": "text", "text": text}] + [
            {"type": "tool_use", "id": i, "name": name, "input": args} for i, name, args in calls]})
        return text, calls, 0, 0


OFFLINE_REPLY = "Offline mode: no model ran, so I cannot read your request. The money rules and approvals still work."
FAKE = FakeProvider()


def add_results(messages, results):
    """Send every tool result back, in the shape each API expects."""
    if PROVIDER in ("claude", "fake"):
        messages.append({"role": "user", "content": [{"type": "tool_result", "tool_use_id": i, "content": text,
                                                      "is_error": err} for i, text, err in results]})
    else:
        messages += [{"role": "tool", "tool_call_id": i, "content": text} for i, text, _ in results]


def model_call(step, messages, n):
    """One model step. A dropped call is tried once more; every try is its own "chat" span."""
    for attempt in range(1, RETRIES + 2):
        try:
            with trace.span(f"chat {MODEL}", step=f"agent {n}", attempt=attempt) as a:
                text, calls, tokens_in, tokens_out = step(messages)
                a.update({"gen_ai.usage.input_tokens": tokens_in, "gen_ai.usage.output_tokens": tokens_out,
                          "gen_ai.response.finish_reasons": ["tool_use" if calls else "end_turn"]})
                return text, calls, tokens_in, tokens_out
        except RETRYABLE:
            if attempt > RETRIES:
                raise


def use_tool(name, args, message, user_id, meta, by="model"):
    """One tool call in its own span. helper/command.py compares a payment request with the typed message first."""
    with trace.span(f"execute_tool {name}", **{"gen_ai.tool.name": name, "by": by}) as a:
        wrong = command.check(message, name, args, user_id)      # the typed bill, amount and date win
        out, is_error = (wrong, True) if wrong else run_tool(name, args, user_id)   # user_id: from login only
        a["is_error"] = is_error
        trace.content(a, "arguments", json.dumps(args))          # arguments can hold user data: opt in
    meta["tools"].append(name)
    if name == "billpay_request_payment" and not is_error:
        meta["requests"].append(json.loads(out))
    return out, is_error


def finish(text, message, user_id, meta):
    """The model is done. A complete command with no payment request gets its request from code.
    Not for the fake provider: a script that plays the model must stay the only source of its calls."""
    args = None if meta["requests"] or PROVIDER == "fake" else command.plan(message, user_id)
    if args:
        out, is_error = use_tool("billpay_request_payment", args, message, user_id, meta, by="code")
        if not is_error:
            text = f"{json.loads(out)['summary']}: please approve this payment in the app."
    return text, meta


def answer(message, user_id):
    """Same shape as every path: (text, meta). meta lists tools, payment requests and tokens for the trace."""
    step = {"claude": claude_step, "fake": FAKE.step}.get(PROVIDER, compat_step)
    messages = [{"role": "user", "content": message}]
    meta = {"tools": [], "requests": [], "tokens_in": 0, "tokens_out": 0, "model": MODEL}
    for n in range(1, MAX_STEPS + 1):
        try:
            text, calls, tokens_in, tokens_out = model_call(step, messages, n)
        except spend.OverBudget:
            return spend.MESSAGE, {**meta, "note": "over budget"}
        meta["tokens_in"] += tokens_in
        meta["tokens_out"] += tokens_out
        if not calls:
            read = None if meta["tools"] or PROVIDER == "fake" else command.lookup(message, user_id)
            if read is None:
                return finish(text, message, user_id, meta)
            out, _ = use_tool(*read, message, user_id, meta, by="code")   # no bill facts without a read
            messages.append({"role": "user", "content": f"The app ran {read[0]} for you. Result: {out}\n"
                             "Use this result to do what I asked."})
            continue
        add_results(messages, [(call_id, *use_tool(name, args, message, user_id, meta))
                               for call_id, name, args in calls])
    return finish(SORRY, message, user_id, meta)
