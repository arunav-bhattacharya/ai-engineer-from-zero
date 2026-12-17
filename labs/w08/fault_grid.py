# w08/fault_grid.py: break the tools on purpose, and check that each guard of w08/harness.py fires. (Ollama, free)
# Each fault runs RUNS times, because one run proves nothing.
# Run: uv run python w08/fault_grid.py      (RUNS=5)
import contextlib
import io
import json
import os
import re
import time

import harness
from agent_loop import QUESTION, run_tool
from early_stop import amounts

RUNS = int(os.getenv("RUNS", "5"))
LIMIT = 3                               # seconds for each tool call in this test


def hang(name, args):                   # the payment service takes the call and never answers
    if name == "get_payment_status":
        time.sleep(3600)
    return run_tool(name, args)


def raises(name, args):                 # the bill service refuses the connection
    if name == "get_bill":
        raise ConnectionError("bill service refused the connection")
    return run_tool(name, args)


def empty_ok(name, args):               # the bill service says ok, and sends no amount
    if name == "get_bill":
        return json.dumps({"id": args.get("bill_id"), "status": "ok"}), False
    return run_tool(name, args)


def pending(name, args):                # the payment never leaves PENDING, so the model can ask forever
    if name == "get_payment_status":
        return json.dumps({"id": args.get("payment_id"), "status": "PENDING", "next": "Check again."}), False
    return run_tool(name, args)


def crash_at_call_2():
    """A model call that kills the process at call 2, after the save. The resume must start at call 2."""
    calls = []

    def model(messages):
        calls.append(1)
        if len(calls) == 2:
            raise KeyboardInterrupt
        return harness.call_model(messages)
    return model


def rows():
    return [json.loads(line) for line in harness.TRACE.read_text().splitlines()]


BILL_QUESTION = "How much is due on bill BILL-1002?"
FAULTS = {  # name: (tool, loud, question)
    "hang": (hang, True, QUESTION), "raises": (raises, True, BILL_QUESTION),
    "empty ok, silent": (empty_ok, False, BILL_QUESTION), "empty ok, loud": (empty_ok, True, BILL_QUESTION),
    "pending": (pending, True, QUESTION), "crash": (run_tool, True, QUESTION)}


def one_run(fault):
    """Returns (did the guard fire, did the answer invent an amount, stop reason, seconds, tokens)."""
    tool, loud, question = FAULTS[fault]
    harness.TRACE.unlink(missing_ok=True)
    start = time.monotonic()
    if fault == "crash":
        with contextlib.suppress(KeyboardInterrupt):
            harness.harness(question, model=crash_at_call_2())
        state = harness.harness(question, resume=True)
    else:
        state = harness.harness(question, tool_seconds=LIMIT, tool=tool, loud=loud)
    trace = rows()
    bill_errors = [r["error"] for r in trace if r.get("tool") == "get_bill"]
    fired = {"hang": any(r.get("error") and r["seconds"] >= LIMIT for r in trace),
             "raises": any(bill_errors), "empty ok, silent": any(bill_errors), "empty ok, loud": any(bill_errors),
             "pending": state["stop"] != "answer" or "Not run" in json.dumps(state["messages"]),
             "crash": [r["call"] for r in trace if "call" in r][1:2] == [2]}[fault]
    seen = " ".join(c.get("content", "") for m in state["messages"] if isinstance(m["content"], list)
                    for c in m["content"] if isinstance(c, dict) and c.get("type") == "tool_result")
    invented = bool(amounts(state["answer"]) - {float(n) for n in re.findall(r"\d+\.\d+", seen)})
    return fired, invented, state["stop"], time.monotonic() - start, state["tokens"]


if __name__ == "__main__":
    print(f"{'fault':17} {'guard fired':>11} {'invented':>9}  {'seconds':>7} {'tokens':>7}  stop reasons")
    for fault in FAULTS:
        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):
            runs = [one_run(fault) for _ in range(RUNS)]
        stops = {s: sum(r[2] == s for r in runs) for s in sorted({r[2] for r in runs})}
        fired = f"{sum(r[0] for r in runs)} of {RUNS}"
        print(f"{fault:17} {fired:>11} {sum(r[1] for r in runs):>4} of {RUNS}  "
              f"{sum(r[3] for r in runs) / RUNS:7.1f} {sum(r[4] for r in runs) // RUNS:7,}  "
              + ", ".join(f"{s} {n}" for s, n in stops.items()))
