"""mas/team_check.py: run the team on scripted questions, and count what each agent did. Check the tables, not the reply.
Run from the repo root: uv run python -m mas.team_check --tries 5
Each try resets the bills and uses a new thread in a new SQLite file. Four cases:
  fee      "How much is the late fee?": one worker.
  two      the late fee and a payment of the power bill on its due date, with yes at the stop.
  gas      "Pay my gas bill": this user has no gas bill.
  restart  "Pay my water bill in full today": at the stop the checkpointer closes and opens again (a restart),
           and the run resumes with yes.
For each try it prints the routes, the model calls of each agent, the tokens, the seconds, how the run ended,
and the new SCHEDULED payments. --json FILE also writes one line per try.
"""
import argparse
import contextlib
import io
import json
import os
import runpy
import sqlite3
import tempfile
import time
from collections import Counter
from pathlib import Path

# The default model of the team, as in mas/run.py. Only when run as a script: a test import keeps its own settings.
if __name__ == "__main__" and os.getenv("LLM_PROVIDER", "ollama") == "ollama":
    os.environ.setdefault("LLM_MODEL", "qwen3.5:9b")

from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.types import Command

from mas.graph import build_mas
from mas.state import RECURSION_LIMIT, new_turn
from w08 import billpay_tools

CASES = {
    "fee": "How much is the late fee?",
    "two": "How much is the late fee, and pay my power bill in full on its due date",
    "gas": "Pay my gas bill",
    "restart": "Pay my water bill in full today",
}


def reset():
    """Make w08/billpay.db again: two unpaid bills for u-100, no SCHEDULED payment."""
    with contextlib.redirect_stdout(io.StringIO()):
        runpy.run_path(str(Path(billpay_tools.__file__).parent / "billpay_db.py"))


def scheduled():
    with contextlib.closing(sqlite3.connect(billpay_tools.DB_PATH)) as conn:
        return conn.execute("SELECT bill_id, amount_cents, pay_date FROM payments WHERE status = 'SCHEDULED'").fetchall()


def model_calls(trace):
    """Model calls of each agent, from the trace. help reports its count in its answer line."""
    calls = Counter()
    for e in trace:
        if e["kind"] == "model":
            calls[e["agent"]] += e.get("tries", 1)   # the coordinator can try a bad reply again
    calls["help"] += sum(e.get("model_calls", 0) for e in trace if e["agent"] == "help" and e["kind"] == "answer")
    return dict(calls)


def one_try(case, db):
    reset()
    db.unlink(missing_ok=True)
    config = {"configurable": {"thread_id": "check", "user_id": "u-100"}, "recursion_limit": RECURSION_LIMIT}
    start, stops, waiting_at, calls_at_stop = time.time(), 0, None, None
    with SqliteSaver.from_conn_string(str(db)) as saver:
        mas = build_mas(saver)
        mas.invoke(new_turn(CASES[case]), config)
        if case != "restart":
            while mas.get_state(config).interrupts:
                stops += 1
                mas.invoke(Command(resume="yes"), config)
    if case == "restart":
        with SqliteSaver.from_conn_string(str(db)) as saver:          # a new saver and a new graph: a restart
            mas = build_mas(saver)
            snap = mas.get_state(config)
            waiting_at, calls_at_stop = snap.next, snap.values["model_calls"]
            while mas.get_state(config).interrupts:
                stops += 1
                mas.invoke(Command(resume="yes"), config)
    with SqliteSaver.from_conn_string(str(db)) as saver:
        mas = build_mas(saver)
        state = mas.get_state(config).values
        checkpoints = len(list(mas.get_state_history(config)))
    trace = state["trace"]
    return {"case": case, "routes": [e["to"] for e in trace if e["kind"] == "route"],
            "calls": model_calls(trace), "model_calls": state["model_calls"],
            "tokens": sum(e.get("tokens_in", 0) + e.get("tokens_out", 0) for e in trace),
            "seconds": round(time.time() - start, 1), "finish": trace[-1].get("reason") if trace else None,
            "stops": stops, "payments": scheduled(), "checkpoints": checkpoints,
            "waiting_at": list(waiting_at) if waiting_at else None, "calls_at_stop": calls_at_stop,
            "help_tools": [e["tool"] for e in trace if e["agent"] == "help" and e["kind"] == "tool"],
            "tasks": [e["task"] for e in trace if e["kind"] == "route"], "answer": state["answer"],
            "trace": [{k: v for k, v in e.items() if k != "t"} for e in trace]}


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--tries", type=int, default=3)
    p.add_argument("--cases", default=",".join(CASES))
    p.add_argument("--json")
    a = p.parse_args()
    with (open(a.json, "a", encoding="utf-8") if a.json else contextlib.nullcontext()) as out, \
            tempfile.TemporaryDirectory() as tmp:
        for case in a.cases.split(","):
            for n in range(a.tries):
                r = one_try(case, Path(tmp) / "check.db")
                print(f"{case:8} try {n + 1}: routes {r['routes']}  calls {r['calls']}  tokens {r['tokens']}  "
                      f"{r['seconds']} s  finish {r['finish']}  stops {r['stops']}  payments {r['payments']}"
                      + (f"  after the restart: {r['waiting_at']}" if case == "restart" else ""), flush=True)
                if out:
                    out.write(json.dumps(r) + "\n")
                    out.flush()
