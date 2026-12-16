# mas/agents.py: the two workers and the human stop. Each worker gets one ticket and writes only its own keys.
import os
from datetime import date
from typing import Literal

from langgraph.types import Command, interrupt

import llm
from mas.state import BILLING_STEPS, MAX_MODEL_CALLS, event
from rag_agent.agent import ask_agent  # agentic RAG from rag_agent/: (text, hits, steps)
from w08.billpay_tools import NEEDS_APPROVAL, TOOLS, run_tool  # the w08/ tools, unchanged

# The model is local (Ollama, through llm.py), so a run is free and needs no key. LLM_PROVIDER=claude: your own key.
MODEL = os.getenv("MAS_BILLING_MODEL") or llm.claude_model()   # LLM_MODEL sets each agent of mas/
SYSTEM = f"""You are the billing agent of a FAKE bill-payment app. Today is {date.today()}.
You get one ticket from the coordinator. Use the tools for every bill, amount, date and status.
To pay, find the bill, then call billpay_schedule_payment once. The app asks the user to approve.
Never ask for a yes in text: the app asks, and the tool result tells you the answer.
End with a short note for the coordinator: what you found or did, with IDs, amounts and dates."""


def report(state, agent, text):
    """A worker reports back by adding one note. It never writes the coordinator's keys."""
    return state["notes"] + [{"agent": agent, "task": state["task"], "note": text}]


def billing(state, config) -> Command[Literal["approve", "coordinator"]]:
    msgs = state["billing_msgs"] or [{"role": "user", "content": state["task"]}]   # private scratchpad
    user_id, calls, trace = config["configurable"]["user_id"], state["model_calls"], []   # user_id from login
    while sum(m["role"] == "assistant" for m in msgs) < BILLING_STEPS and calls < MAX_MODEL_CALLS:
        # 4096: with Claude, hidden thinking and the answer share max_tokens. Ollama: thinking off (llm.py).
        resp = llm.claude_client().messages.create(model=MODEL, max_tokens=4096, system=SYSTEM, tools=TOOLS,
                                                   messages=msgs, **llm.claude_extras())
        calls += 1
        trace.append(event("billing", "model", tokens_in=resp.usage.input_tokens, tokens_out=resp.usage.output_tokens))
        msgs = msgs + [{"role": "assistant", "content": [b.model_dump(exclude_none=True) for b in resp.content]}]
        uses = [b for b in resp.content if b.type == "tool_use"]
        if not uses:   # done: hand a note back and clear the scratchpad
            text = "".join(b.text for b in resp.content if b.type == "text")
            return Command(goto="coordinator", update={"notes": report(state, "billing", text), "billing_msgs": [],
                                                       "model_calls": calls, "trace": state["trace"] + trace})
        results, pending = [], None
        for b in uses:
            if b.name in NEEDS_APPROVAL and pending is None:
                pending = {"id": b.id, "name": b.name, "args": b.input}   # the approve node runs this one
                continue
            text, err = (run_tool(b.name, b.input, user_id) if b.name not in NEEDS_APPROVAL
                         else ("Not executed: one payment per step.", True))
            trace.append(event("billing", "tool", tool=b.name, args=b.input, error=err))
            results.append({"type": "tool_result", "tool_use_id": b.id, "content": text, "is_error": err})
        if pending:   # pause in a separate node, so this loop never runs twice on resume
            return Command(goto="approve", update={"billing_msgs": msgs, "pending": {**pending, "results": results},
                                                   "model_calls": calls, "trace": state["trace"] + trace})
        msgs = msgs + [{"role": "user", "content": results}]
    return Command(goto="coordinator", update={"notes": report(state, "billing", "STOPPED: step limit reached."),
                                               "billing_msgs": [], "model_calls": calls, "trace": state["trace"] + trace})


def approve(state, config) -> Command[Literal["billing"]]:
    """The human stop. On resume LangGraph runs this node again from the top, so nothing runs before interrupt()."""
    p = state["pending"]
    decision = interrupt({"tool": p["name"], "args": p["args"]})   # the runner shows this, then resumes
    if decision == "yes":
        text, err = run_tool(p["name"], p["args"], config["configurable"]["user_id"])   # exactly what the person saw
    else:
        text, err = "Not executed: the user declined this payment.", True
    trace = [event("approve", "approval", decision=decision),
             event("billing", "tool", tool=p["name"], args=p["args"], error=err)]
    result = {"type": "tool_result", "tool_use_id": p["id"], "content": text, "is_error": err}
    msgs = state["billing_msgs"] + [{"role": "user", "content": p["results"] + [result]}]
    return Command(goto="billing", update={"billing_msgs": msgs, "pending": None, "trace": state["trace"] + trace})


def help_agent(state) -> Command[Literal["coordinator"]]:
    # The w08d8 agent keeps its own step limit. approve=never: the help agent may read, but it can never pay.
    text, hits, steps = ask_agent(state["task"], approve=lambda name, args: False)
    calls = sum(s["kind"] in ("route", "model", "check") for s in steps)   # its router and checker are model calls too
    trace = [event("help", "tool", tool=s["name"], args=s.get("args"),
                   error=s.get("result", "").startswith(("Error", "Not "))) for s in steps if s["kind"] == "tool"]
    trace.append(event("help", "answer", sources=[f"{h['source']} > {h['heading']}" for h in hits if h["cited"]],
                       model_calls=calls))
    return Command(goto="coordinator", update={"notes": report(state, "help", text), "trace": state["trace"] + trace,
                                               "model_calls": state["model_calls"] + calls})
