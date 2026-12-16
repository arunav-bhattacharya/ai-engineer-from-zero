# mas/coordinator.py: the supervisor. It plans, writes one ticket at a time, routes, and writes the answer.
# The model is local (Ollama, through llm.py), so a run is free and needs no key.
# Claude is your choice: LLM_PROVIDER=claude with your own ANTHROPIC_API_KEY in the shell.
import json
import os
from typing import Literal

from langgraph.graph import END
from langgraph.types import Command
from openai import LengthFinishReasonError
from pydantic import BaseModel, ValidationError

import llm
from mas.state import MAX_HOPS, MAX_MODEL_CALLS, MAX_VISITS, event

MODEL = os.getenv("MAS_COORDINATOR_MODEL") or llm.claude_model()   # LLM_MODEL sets each agent of mas/
SYSTEM = """You are the coordinator of the assistant in a FAKE bill-payment app. You never call tools.
Your workers:
- help: answers policy and FAQ questions from the help docs (fees, AutoPay, cutoff times, payment methods).
- billing: looks up this user's bills and payments, and schedules payments. The user approves each payment.
Pick ONE next step:
- next "help" or "billing", with task: a complete ticket that says what to find or do and what to report.
  Put only that worker's part of the question in the ticket.
  For a payment, tell billing to schedule it. The app shows each payment to the user for a yes, so never ask for one.
- next "finish", with answer: the reply to the user, using only facts from the workers' notes.
Send each piece of work once. If a worker could not do it, finish and say so plainly."""


class Route(BaseModel):
    next: Literal["help", "billing", "finish"]
    task: str = ""      # the ticket for the worker
    answer: str = ""    # the reply to the user, when next is "finish"


def ask_model(prompt):
    """Returns (Route or None, tokens in, tokens out). The reply must fit the Route schema."""
    if llm.PROVIDER == "claude":   # 4096: hidden thinking and the answer share max_tokens
        resp = llm.claude_client().messages.parse(model=MODEL, max_tokens=4096, system=SYSTEM, output_format=Route,
                                                  messages=[{"role": "user", "content": prompt}])
        return resp.parsed_output, resp.usage.input_tokens, resp.usage.output_tokens
    # Ollama ignores output_format on its Messages API. Its OpenAI-style API holds the reply to the schema.
    resp = llm._client("ollama").chat.completions.parse(
        model=MODEL, response_format=Route, reasoning_effort="none", max_tokens=512,   # a cap: no endless reply
        messages=[{"role": "system", "content": SYSTEM}, {"role": "user", "content": prompt}])
    return resp.choices[0].message.parsed, resp.usage.prompt_tokens, resp.usage.completion_tokens


def decide(state, tries=2):
    """The coordinator reads the question and the notes, never billing's scratchpad. A reply that does not fit
    the schema, or that runs to the cap, gets one more try. Returns (Route or None, usage); usage counts each try."""
    prompt = (f"Earlier turns: {json.dumps(state.get('history', [])[-3:])}\n"
              f"User question: {state['question']}\nWorker notes so far: {json.dumps(state['notes'])}")
    usage = {"input_tokens": 0, "output_tokens": 0, "calls": 0}
    for _ in range(tries):
        usage["calls"] += 1
        try:
            route, tokens_in, tokens_out = ask_model(prompt)
        except (ValidationError, LengthFinishReasonError) as e:
            usage["error"] = type(e).__name__
            continue
        usage["input_tokens"] += tokens_in
        usage["output_tokens"] += tokens_out
        return route, usage
    return None, usage   # fail closed: the coordinator ends the run with a plain sorry


def finish(state, answer, reason, calls, trace):
    trace = trace + [event("coordinator", "finish", reason=reason)]
    return Command(goto=END, update={"answer": answer, "model_calls": calls, "trace": state["trace"] + trace,
                                     "history": [{"q": state["question"], "a": answer}]})


def coordinator(state) -> Command[Literal["help", "billing", "__end__"]]:
    found = " ".join(n["note"] for n in state["notes"]) or "nothing yet."
    give_up = f"Sorry, I could not finish this. What I found so far: {found}"
    if state["hops"] >= MAX_HOPS or state["model_calls"] >= MAX_MODEL_CALLS:   # the total budget
        return finish(state, give_up, "budget", state["model_calls"], [])
    route, usage = decide(state)
    calls = state["model_calls"] + usage.get("calls", 1)
    trace = [event("coordinator", "model", tokens_in=usage["input_tokens"], tokens_out=usage["output_tokens"],
                   tries=usage.get("calls", 1), **({"error": usage["error"]} if "error" in usage else {}))]
    if route is None:   # the reply did not fit the schema: fail closed
        return finish(state, "Sorry, something went wrong. Please try again.", "bad_route", calls, trace)
    if route.next == "finish":
        return finish(state, route.answer, "done", calls, trace)
    if sum(n["agent"] == route.next for n in state["notes"]) >= MAX_VISITS:   # ping-pong guard
        return finish(state, give_up, "repeat", calls, trace)
    trace.append(event("coordinator", "route", to=route.next, task=route.task))
    return Command(goto=route.next, update={"task": route.task, "hops": state["hops"] + 1,
                                            "model_calls": calls, "trace": state["trace"] + trace})
