# w08/stream_state.py: watch the LangGraph state after every node, with stream_mode="values". (Ollama, free)
from langgraph.checkpoint.memory import InMemorySaver

from lg.graph import build_graph

graph = build_graph(checkpointer=InMemorySaver())
config = {"configurable": {"thread_id": "s1", "user_id": "u-100"}, "recursion_limit": 14}
question = {"messages": [("user", "How much is the late fee?")]}

for n, state in enumerate(graph.stream(question, config, stream_mode="values")):   # the whole state, each time
    last = state["messages"][-1]
    calls = [c["name"] for c in getattr(last, "tool_calls", [])]
    print(f"{n}: {len(state['messages'])} messages, route={state.get('route', '-')}, "
          f"hits={len(state.get('hits', {}))}, last={last.type} {calls or repr(last.text[:40])}")
