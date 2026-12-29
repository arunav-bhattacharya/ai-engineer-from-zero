"""The small case of the film "LangGraph hands-on" (w08/reducer_steps.py), and the same with LangGraph. No model call."""
import pytest

from w08.reducer_steps import FOUND, STATE, add, put


def test_replace_loses_the_request_and_add_keeps_it():
    assert put(STATE, {"approved": True}, {}) == {**STATE, "approved": True}
    assert put(STATE, FOUND, {})["messages"] == FOUND["messages"]
    assert put(STATE, FOUND, {"messages": add})["messages"] == STATE["messages"] + FOUND["messages"]


def test_langgraph_adds_messages_and_replaces_a_plain_field():
    graph = pytest.importorskip("langgraph.graph")

    class State(graph.MessagesState):
        approved: bool

    g = graph.StateGraph(State)
    g.add_node("tools", lambda state: {"messages": [("ai", "one bill")], "approved": True})
    g.add_edge(graph.START, "tools")
    out = g.compile().invoke({"messages": [("user", "pay my power bill"), ("ai", "search")], "approved": False})
    assert len(out["messages"]) == 3 and out["approved"] is True
