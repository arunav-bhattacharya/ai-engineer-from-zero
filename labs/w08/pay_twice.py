# w08/pay_twice.py: what runs again after an interrupt? One bill, one yes, two versions of the node. (No model, no key)
from typing import TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt

paid = []


class State(TypedDict, total=False):
    bill: str
    approved: bool


def wrong(state):                                  # pays first, then asks
    paid.append(state["bill"])
    return {"approved": interrupt("Pay this bill?") == "yes"}


def approve(state):                                # only asks
    return {"approved": interrupt("Pay this bill?") == "yes"}


def tools(state):                                  # pays, after the stop
    if state["approved"]:
        paid.append(state["bill"])
    return {}


for name, nodes in [("wrong", [wrong]), ("right", [approve, tools])]:
    g = StateGraph(State).add_sequence(nodes)
    g.add_edge(START, nodes[0].__name__)
    g.add_edge(nodes[-1].__name__, END)
    graph, config = g.compile(checkpointer=InMemorySaver()), {"configurable": {"thread_id": name}}
    paid.clear()
    graph.invoke({"bill": "BILL-1001"}, config)    # stops at interrupt()
    before = len(paid)
    graph.invoke(Command(resume="yes"), config)    # the yes, on the same thread
    print(f"{name}: payments before the yes: {before}, in total: {len(paid)}")
