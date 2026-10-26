"""lg/run.py: chat with the LangGraph agent: threads, streaming, approvals and a JSONL trace.
Run from the repo root:
  uv run python -m lg.run                        in-memory checkpoints: a restart forgets every thread
  uv run python -m lg.run --sqlite --thread t1   checkpoints in lg/threads.db: quit, run again, carry on
"""
import json
import sys
import uuid
from pathlib import Path

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.types import Command

from lg.graph import build_graph

RECURSION_LIMIT = 14     # default: 1,000 in the docs, 10,007 in langgraph 1.2.17. One step is one node run.
TRACE = Path(__file__).parent / "trace.jsonl"


def run_turn(graph, inp, config):
    """Stream one turn: node updates to the trace, draft tokens to the screen. Loops through approvals.
    inp=None means: no new message, just finish a turn that is waiting for approval."""
    while True:
        if inp is not None:
            print("draft> ", end="")
            for part in graph.stream(inp, config, stream_mode=["updates", "messages"], version="v2"):
                if part["type"] == "messages":                   # (token chunk, metadata)
                    chunk, meta = part["data"]
                    if meta["langgraph_node"] == "agent":
                        print(chunk.text, end="", flush=True)
                else:                                            # {node name: what it returned}
                    with TRACE.open("a", encoding="utf-8") as f:
                        f.write(json.dumps({"thread": config["configurable"]["thread_id"], **part["data"]},
                                           default=str) + "\n")
                    print(f"\n  [{', '.join(part['data'])}]", end=" ")
        state = graph.get_state(config)
        if not state.interrupts:                                 # finished, not paused
            break
        print(f"\n  APPROVAL NEEDED: {state.interrupts[0].value}")
        inp = Command(resume="yes" if input("  approve? [y/N] ").strip().lower() == "y" else "no")
    print("\nbot>", state.values["messages"][-1].text)


def main(checkpointer):
    graph = build_graph(checkpointer=checkpointer)
    thread = sys.argv[sys.argv.index("--thread") + 1] if "--thread" in sys.argv else uuid.uuid4().hex[:8]
    config = {"configurable": {"thread_id": thread, "user_id": "u-100"}, "recursion_limit": RECURSION_LIMIT}
    past = graph.get_state(config).values.get("messages", [])
    print(f"Thread {thread}: {len(past)} saved messages. Empty line quits.")
    if graph.get_state(config).interrupts:      # a payment was waiting for approval when we stopped
        run_turn(graph, None, config)
    while q := input("\nyou> ").strip():
        run_turn(graph, {"messages": [("user", q)]}, config)


if __name__ == "__main__":
    if "--sqlite" in sys.argv:
        with SqliteSaver.from_conn_string(str(Path(__file__).parent / "threads.db")) as saver:
            main(saver)
    else:
        main(InMemorySaver())
