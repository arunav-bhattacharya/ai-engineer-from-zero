# w09/langgraph_approval.py: an approval pause in LangGraph. interrupt() stops the graph and saves
# its state; Command(resume=...) continues it on the same thread_id. No model, so the flow is clear.
# Run: uv run python w09/langgraph_approval.py yes   (LangGraph moves fast, so check the current docs)
import sys
from typing import TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt


class State(TypedDict, total=False):
    bill_id: str
    amount_usd: float
    approved: bool
    result: str


runs = {"approve": 0}


def propose(state):   # in a real agent, a model call fills these in
    return {"bill_id": "BILL-1001", "amount_usd": 84.20}


def approve(state):
    runs["approve"] += 1
    print(f"  approve node starts (run {runs['approve']})")   # on resume, the node runs again from the top
    answer = interrupt({"question": f"Pay ${state['amount_usd']:.2f} for {state['bill_id']}?"})
    return {"approved": answer == "yes"}


def pay(state):
    if not state["approved"]:
        return {"result": "not paid"}
    return {"result": f"scheduled {state['bill_id']} for ${state['amount_usd']:.2f} (fake)"}


graph = StateGraph(State)
for name, fn in (("propose", propose), ("approve", approve), ("pay", pay)):
    graph.add_node(name, fn)
graph.add_edge(START, "propose")
graph.add_edge("propose", "approve")
graph.add_edge("approve", "pay")
graph.add_edge("pay", END)
app = graph.compile(checkpointer=InMemorySaver())   # in-memory is lost on restart; use Postgres for real

config = {"configurable": {"thread_id": "bill-review-1"}}
first = app.invoke({}, config)
print("paused with:", first["__interrupt__"][0].value)
print("next step saved:", app.get_state(config).next)
reply = sys.argv[1] if len(sys.argv) > 1 else "yes"
final = app.invoke(Command(resume=reply), config)
print("result:", final["result"])
print("checkpoints saved on this thread:", len(list(app.get_state_history(config))))
