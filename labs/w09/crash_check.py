# w09/crash_check.py: kill the worker while a payment waits for a person, start a new one, decide,
# and check the payments table. It starts and stops its own workers, so stop w09/worker.py first.
# First, in another terminal: temporal server start-dev --db-filename temporal.db
# Run: uv run python w09/crash_check.py --tries 5             (yes and no in turn, a kill in each try)
#      uv run python w09/crash_check.py --tries 1 --no-kill   (one normal run, with its history)
import argparse
import asyncio
import contextlib
import io
import runpy
import sqlite3
import subprocess
import sys
import time
import uuid
from collections import Counter
from datetime import date, timedelta
from pathlib import Path

from temporalio.client import Client, WorkflowExecutionStatus
from workflow import AgentInput, BillPayAgent, Decision

from w08 import billpay_tools

HERE = Path(__file__).parent
LOGS = HERE / "crash_logs"
QUESTION = "Pay my power bill in full on its due date."
RIGHT = [("BILL-1001", 8420, (date.today() + timedelta(days=9)).isoformat())]   # the due date in billpay_db.py


def reset_bills():
    with contextlib.redirect_stdout(io.StringIO()):
        runpy.run_path(str(HERE.parent / "w08" / "billpay_db.py"))


def new_rows():
    with contextlib.closing(sqlite3.connect(billpay_tools.DB_PATH)) as conn:
        return conn.execute("SELECT bill_id, amount_cents, pay_date FROM payments WHERE status = 'SCHEDULED'").fetchall()


def start_worker(log):
    return subprocess.Popen([sys.executable, str(HERE / "worker.py")], stdout=log, stderr=subprocess.STDOUT)


async def history(handle):
    """Counts of event types, and of scheduled activities by name."""
    events, acts = Counter(), Counter()
    async for e in handle.fetch_history_events():
        name = e.WhichOneof("attributes").removesuffix("_event_attributes")
        events[name] += 1
        if name == "activity_task_scheduled":
            acts[e.activity_task_scheduled_event_attributes.activity_type.name] += 1
    return events, acts


async def one_try(client, n, yes, kill):
    reset_bills()
    logs = [LOGS / f"try{n}-a.log", LOGS / f"try{n}-b.log"]
    with logs[0].open("w") as log:
        worker = start_worker(log)
        handle = await client.start_workflow(BillPayAgent.run, AgentInput("u-100", QUESTION), task_queue="billpay-agent",
                                             id=f"crash-check-{uuid.uuid4().hex[:8]}")
        pending = None
        while pending is None and (await handle.describe()).status == WorkflowExecutionStatus.RUNNING:
            pending = await handle.query(BillPayAgent.pending_payment)
            await asyncio.sleep(0.5)
        if kill and pending:
            worker.kill()                       # SIGKILL: no clean stop, as in a crash
            worker.wait()
    status_without_worker = (await handle.describe()).status.name if kill and pending else "-"
    with logs[1].open("w") as log:
        if kill and pending:
            worker = start_worker(log)
        t0 = time.monotonic()
        said = "no stop"
        if pending:
            said = await handle.execute_update(BillPayAgent.decide, Decision(pending["request_id"], "u-100", yes))
        update_s = time.monotonic() - t0
        reply = await handle.result()
        worker.terminate()
        worker.wait()
    events, acts = await history(handle)
    asked = sum(p.read_text().count("call_llm: asking") for p in logs if p.exists())
    rows = new_rows()
    right = rows == (RIGHT if yes else []) and pending is not None
    return {"id": handle.id, "answer": "yes" if yes else "no", "said": said, "rows": rows, "right": right,
            "no_worker": status_without_worker, "update_s": update_s, "llm_history": acts["call_llm"],
            "llm_asked": asked, "events": events, "acts": acts, "reply": reply}


async def main(tries, answer, kill):
    LOGS.mkdir(exist_ok=True)
    client = await Client.connect("localhost:7233")
    totals = Counter()
    for n in range(1, tries + 1):
        yes = {"yes": True, "no": False}.get(answer, n % 2 == 1)
        r = await one_try(client, n, yes, kill)
        totals["right"] += r["right"]
        totals["double"] += len(r["rows"]) > 1
        totals["no stop"] += r["said"] == "no stop"
        totals["asked again"] += r["llm_asked"] > r["llm_history"]
        print(f"try {n}: {r['answer']:3} -> {r['said']:8} rows {r['rows']}  without a worker: {r['no_worker']}  "
              f"model calls in history {r['llm_history']}, asked {r['llm_asked']}  update {r['update_s']:.1f} s  "
              f"right: {'yes' if r['right'] else 'no'}", flush=True)
    print(f"\n{tries} tries: right {totals['right']}, double payment {totals['double']}, no stop {totals['no stop']}, "
          f"a model call asked again after the restart {totals['asked again']}")
    print("last run:", r["id"], "| events", sum(r["events"].values()), dict(r["events"]), "| activities", dict(r["acts"]))
    print("last reply:", r["reply"][:200])


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--tries", type=int, default=5)
    p.add_argument("--answer", choices=["yes", "no", "both"], default="both")
    p.add_argument("--no-kill", action="store_true", help="do not kill the worker")
    a = p.parse_args()
    asyncio.run(main(a.tries, a.answer, not a.no_kill))
