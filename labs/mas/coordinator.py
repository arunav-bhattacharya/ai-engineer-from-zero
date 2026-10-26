# mas/coordinator.py: the supervisor. It plans, writes one ticket at a time, routes, and writes the answer.
import json
import os
from typing import Literal

import anthropic
from langgraph.graph import END
from langgraph.types import Command
from pydantic import BaseModel

from mas.state import MAX_HOPS, MAX_MODEL_CALLS, MAX_VISITS, event

MODEL = os.getenv("MAS_COORDINATOR_MODEL", "claude-haiku-5-5")
client = anthropic.Anthropic(max_retries=2)
SYSTEM = """You are the coordinator of the assistant in a FAKE bill-payment app. You never call tools.
Your workers:
- help: answers policy and FAQ questions from the help docs (fees, AutoPay, cutoff times, payment methods).
- billing: looks up this user's bills and payments, and schedules payments. The user approves each payment.
Pick ONE next step:
- next "help" or "billing", with task: a complete ticket that says what to find or do and what to report.
- next "finish", with answer: the reply to the user, using only facts from the workers' notes.
Send each piece of work once. If a worker could not do it, finish and say so plainly."""


class Route(BaseModel):
    next: Literal["help", "billing", "finish"]
    task: str = ""      # the ticket for the worker
    answer: str = ""    # the reply to the user, when next is "finish"


def decide(state):
    """One model call. The coordinator reads the question and the notes, never billing's scratchpad."""
    prompt = (f"Earlier turns: {json.dumps(state.get('history', [])[-3:])}\n"
              f"User question: {state['question']}\nWorker notes so far: {json.dumps(state['notes'])}")
    resp = client.messages.parse(model=MODEL, max_tokens=1024, system=SYSTEM, output_format=Route,
                                 messages=[{"role": "user", "content": prompt}])
    return resp.parsed_output, resp.usage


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
    calls = state["model_calls"] + 1
    trace = [event("coordinator", "model", tokens_in=usage.input_tokens, tokens_out=usage.output_tokens)]
    if route is None:   # the reply did not fit the schema: fail closed
        return finish(state, "Sorry, something went wrong. Please try again.", "bad_route", calls, trace)
    if route.next == "finish":
        return finish(state, route.answer, "done", calls, trace)
    if sum(n["agent"] == route.next for n in state["notes"]) >= MAX_VISITS:   # ping-pong guard
        return finish(state, give_up, "repeat", calls, trace)
    trace.append(event("coordinator", "route", to=route.next, task=route.task))
    return Command(goto=route.next, update={"task": route.task, "hops": state["hops"] + 1,
                                            "model_calls": calls, "trace": state["trace"] + trace})
