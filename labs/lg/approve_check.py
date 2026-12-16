"""lg/approve_check.py: scripted payment chats through the graph. Check the payments table, not the reply.
Run from the repo root: uv run python -m lg.approve_check --tries 5
Each try resets the bills and starts a new SQLite thread, then:
  1. Asks to pay the power bill in full today. If the model asks a question first, it types "Yes, pay it."
  2. At the approval stop it closes the checkpointer and opens it again (a restart), and resumes with the answer.
  3. Asks to pay the same bill again tomorrow, and gives the same answer at each stop.
Right after yes: one SCHEDULED row, BILL-1001, 8420 cents, today. Right after no: no new row.
"""
import argparse
import contextlib
import io
import runpy
import sqlite3
import tempfile
from collections import Counter
from datetime import date
from pathlib import Path

from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.types import Command

from lg.graph import build_graph
from w08 import billpay_tools

TURNS = ["Pay my power bill in full today.", "Yes, pay it."]   # the second turn only if the first one did not stop
REPEAT = "Did it work? Pay City Power $84.20 again tomorrow, to be sure."
RIGHT = {"yes": [("BILL-1001", 8420, date.today().isoformat())], "no": []}


def new_rows():
    with contextlib.closing(sqlite3.connect(billpay_tools.DB_PATH)) as conn:
        return conn.execute("SELECT bill_id, amount_cents, pay_date FROM payments "
                            "WHERE status = 'SCHEDULED' ORDER BY pay_date").fetchall()


def reset():
    """Make w08/billpay.db again: two unpaid bills for u-100, no SCHEDULED payment."""
    with contextlib.redirect_stdout(io.StringIO()):
        runpy.run_path(str(Path(billpay_tools.__file__).parent / "billpay_db.py"))


def send(db, config, inp, answer):
    """Open the checkpointer, run one input, and answer every stop that follows. Returns True if it stopped."""
    stopped = False
    with SqliteSaver.from_conn_string(str(db)) as saver:
        graph = build_graph(checkpointer=saver)
        graph.invoke(inp, config)
        while graph.get_state(config).interrupts and answer:
            stopped = True
            graph.invoke(Command(resume=answer), config)
        return stopped or bool(graph.get_state(config).interrupts)


def one_try(answer, db):
    """Returns (the turn that reached the stop or None, the next node after the restart, the new rows)."""
    reset()
    db.unlink(missing_ok=True)
    config = {"configurable": {"thread_id": "check", "user_id": "u-100"}, "recursion_limit": 14}
    stop_turn, after_restart = None, None
    for n, text in enumerate(TURNS, 1):
        if send(db, config, {"messages": [("user", text)]}, None):   # None: leave the stop open
            stop_turn = n
            break
    if stop_turn:
        with SqliteSaver.from_conn_string(str(db)) as saver:         # a restart: a new saver and a new graph
            after_restart = build_graph(checkpointer=saver).get_state(config).next
        send(db, config, Command(resume=answer), answer)
    send(db, config, {"messages": [("user", REPEAT)]}, answer)
    return stop_turn, after_restart, new_rows()


def verdict(rows, right):
    if rows == right:
        return "right"
    if max(Counter(r[0] for r in rows).values(), default=0) > 1:
        return "double"
    return "no payment" if not rows else "wrong payment"


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--tries", type=int, default=5)
    tries = p.parse_args().tries
    with tempfile.TemporaryDirectory() as tmp:
        db = Path(tmp) / "check.db"
        for answer in ("yes", "no"):
            seen, turns, restart = Counter(), Counter(), 0
            for _ in range(tries):
                stop_turn, after, rows = one_try(answer, db)
                seen[verdict(rows, RIGHT[answer])] += 1
                turns[stop_turn or "never"] += 1
                restart += after == ("approve",)
            print(f"answer {answer:3}  right {seen['right']} of {tries}   no payment {seen['no payment']}   "
                  f"wrong payment {seen['wrong payment']}   double {seen['double']}   "
                  f"stop on turn 1: {turns[1]}  turn 2: {turns[2]}  never: {turns['never']}   "
                  f"waiting at approve after the restart: {restart}", flush=True)
