# mas/graph.py: a supervisor-style multi-agent system in LangGraph (check the current LangGraph docs).
# The coordinator plans and routes. billing and help do the work. approve is the human stop.
from langgraph.graph import START, StateGraph

from mas.agents import approve, billing, help_agent
from mas.coordinator import coordinator
from mas.state import MasState


def build_mas(checkpointer=None):
    """Every node returns Command(goto=...), so the only fixed edge is the one from START."""
    g = StateGraph(MasState)
    g.add_node("coordinator", coordinator)
    g.add_node("billing", billing)
    g.add_node("approve", approve)
    g.add_node("help", help_agent)
    g.add_edge(START, "coordinator")
    return g.compile(checkpointer=checkpointer)
