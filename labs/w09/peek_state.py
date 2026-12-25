# w09/peek_state.py: print one thread's shared state, key by key, from the mas/ checkpoints.
# Run: uv run python w09/peek_state.py demo-1
import sqlite3
import sys
from pathlib import Path

from langgraph.checkpoint.sqlite import SqliteSaver

from mas.graph import build_mas

DB = Path(__file__).resolve().parents[1] / "mas" / "mas_checkpoints.db"
mas = build_mas(SqliteSaver(sqlite3.connect(DB, check_same_thread=False)))
config = {"configurable": {"thread_id": sys.argv[1] if len(sys.argv) > 1 else "demo-1"}}
for key, value in mas.get_state(config).values.items():
    print(f"{key:<13} {str(value)[:90]}")
