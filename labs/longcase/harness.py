# longcase/harness.py
"""The harness around the loop of longcase/agent.py. The loop does not change. The harness gives it limits, a clear
FAILED for each tool problem, a stop for repeats, a saved state, and a resume after a crash.
"""
import json
import pathlib
import threading
import time

from longcase.agent import TOOLS, ask, end_of, run_loop, start
from longcase.cases import tool_for
from longcase.contract import CONTRACT

STATES = pathlib.Path("traces/longcase")        # one file for each case


class Stop(Exception):
    """A limit of the contract. The message is the stop reason."""


def within(seconds, work):
    """Run work() and wait at most this long. Returns (result, problem)."""
    box = []

    def call():
        try:
            box.append((work(), None))
        except Exception as e:                  # a broken service must not break the run
            box.append((None, f"raised {type(e).__name__}: {e}"))
        except BaseException as e:              # but a crash or Ctrl+C must reach the program
            box.append((None, e))
    worker = threading.Thread(target=call, daemon=True)
    worker.start()
    worker.join(seconds)
    if box and isinstance(box[0][1], BaseException):
        raise box[0][1]
    return box[0] if box else (None, f"gave no answer in {seconds} s")


def save(state):
    """Write a new file, then swap it in. A crash in the middle of a save leaves the old file whole."""
    STATES.mkdir(parents=True, exist_ok=True)
    new = STATES / f"{state['case']}.new"
    new.write_text(json.dumps(state, indent=1))
    new.replace(STATES / f"{state['case']}.json")


def load(case):
    return json.loads((STATES / f"{case['id']}.json").read_text())


def guarded(tool, state, seconds):
    """A tool call that cannot hang, cannot fail in silence, and does not run two times in one case."""
    def run(name, args):
        key = json.dumps([name, args], sort_keys=True)
        if key in state["seen"]:
            state["repeats"] += 1
            return "Not run: you already made this exact call. Use the earlier result, and write the report.", True
        result, problem = within(seconds, lambda: tool(name, args))
        text, err = result or ("", True)
        if not problem and not err and set(json.loads(text)) <= {"id", "status"}:
            problem = "returned no data"
        if problem:
            text, err = f"FAILED: {name} {problem}. Do not guess the data.", True
        state["trace"].append({"tool": name, "args": args, "error": err})
        if not err:
            state["seen"].append(key)           # a call that failed can run again
        return text, err
    return run


def saving(model, state, limits):
    """Save before each model call, count the calls and the tokens, and stop at a limit."""
    begin = time.monotonic()

    def call(messages):
        save(state)
        left = limits["seconds"] - (time.monotonic() - begin)
        for name, over in [("model_calls", state["calls"] >= limits["model_calls"]),
                           ("tokens", state["tokens"] >= limits["tokens"]), ("seconds", left <= 0)]:
            if over:
                raise Stop(name)
        tools = None if state["repeats"] >= 2 else TOOLS    # it goes in a circle: take the tools away, so it must answer
        reply, problem = within(left, lambda: model(messages, tools))
        state["calls"] += 1
        if problem:
            raise Stop(f"the model {problem}")
        state["tokens"] += reply.tokens
        state["trace"].append({"call": state["calls"], "tokens": reply.tokens})
        return reply
    return call


def run(case, model=ask, tool=None, resume=False, limits=CONTRACT["limits"]):
    """One case inside the harness. Returns the state: messages, calls, tokens, trace, stop, end, report."""
    if resume:
        state = load(case)
        if state["stop"]:
            return state                        # a finished run has nothing to resume
    else:
        state = {"case": case["id"], "messages": start(case), "calls": 0, "tokens": 0, "repeats": 0, "seen": [],
                 "trace": [], "stop": None, "end": None, "report": None}
    try:
        text, state["stop"] = run_loop(state["messages"], saving(model, state, limits),
                                       guarded(tool or tool_for(case), state, limits["tool_seconds"]),
                                       steps=limits["model_calls"] + 1)
    except Stop as e:
        text, state["stop"] = "", str(e)
    state["end"], state["report"] = end_of(text, state["stop"])
    save(state)
    return state
