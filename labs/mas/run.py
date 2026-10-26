# mas/run.py: chat with the multi-agent system. Each thread's state is saved in SQLite.
# Run from the repo root: uv run python -m mas.run            (or: uv run python -m mas.run my-thread-id)
# mas/ calls the anthropic SDK directly, so it runs in the main project (no langchain-anthropic needed).
import sqlite3
import sys
from pathlib import Path

from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.errors import GraphRecursionError
from langgraph.types import Command

from mas.graph import build_mas
from mas.state import RECURSION_LIMIT, new_turn

USER_ID = "u-100"   # from login in a real app, never from the model
thread = sys.argv[1] if len(sys.argv) > 1 else "demo-1"
config = {"configurable": {"thread_id": thread, "user_id": USER_ID}, "recursion_limit": RECURSION_LIMIT}
DB = Path(__file__).parent / "mas_checkpoints.db"
mas = build_mas(SqliteSaver(sqlite3.connect(DB, check_same_thread=False)))


def waiting():
    """The approval request this thread is paused on, or None."""
    snap = mas.get_state(config)
    return snap.interrupts[0].value if snap.interrupts else None


def run(payload):
    try:
        if payload is not None:
            mas.invoke(payload, config)
        while ask := waiting():
            yes = input(f"  APPROVE {ask['tool']} {ask['args']}? yes/no: ").strip().lower()
            mas.invoke(Command(resume=yes), config)   # same thread id: it picks up where it paused
    except GraphRecursionError:
        print("bot> Stopped: too many steps. Nothing more will run.")
        return
    state = mas.get_state(config).values
    print("bot>", state["answer"])
    for e in state["trace"]:
        detail = {k: v for k, v in e.items() if k not in ("t", "agent", "kind")}
        print(f"     {e['agent']:<11} {e['kind']:<8} {str(detail)[:90]}")


if waiting():   # the process stopped during an approval: the checkpoint still holds the pause
    print(f"Thread {thread} is waiting for an approval.")
    run(None)
print(f"Thread {thread}. Type quit to stop.")
while (q := input("you> ").strip()) and q != "quit":
    run(new_turn(q))
