# w09/message_twice.py
"""One yes, and two messages: a step in LangGraph starts again from its first line. Then the repair. No model, no key.
Run: uv run python w09/message_twice.py
"""
from typing import TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt


class State(TypedDict, total=False):
    approved: bool


SENT = []


def send(state):
    SENT.append("Pay $84.20 to City Power?")      # in a real app: a message to the phone of the customer
    return {}


def wait(state):
    return {"approved": interrupt("waiting for the customer") == "yes"}


def send_and_wait(state):
    send(state)                                   # above the pause: this line runs two times
    return wait(state)


def run(label, steps):
    SENT.clear()
    graph = StateGraph(State)
    names = [step.__name__ for step in steps]
    for name, step in zip(names, steps):
        graph.add_node(name, step)
    for start, end in zip([START, *names], [*names, END]):
        graph.add_edge(start, end)
    app = graph.compile(checkpointer=InMemorySaver())
    thread = {"configurable": {"thread_id": "bill-1001"}}
    app.invoke({}, thread)                        # it stops at the pause
    before = len(SENT)
    result = app.invoke(Command(resume="yes"), thread)
    print(f"{label}: approved {result['approved']}, messages before the yes: {before}, after it: {len(SENT)}")


run("send and wait in one step ", [send_and_wait])
run("send in a step of its own ", [send, wait])
