# w08/harness.py: the code around the agent loop of w08/agent_loop.py. It adds a time limit for each tool call,
# a clear FAILED for each tool error, a stop reason, a saved state that a stopped run can go on from, and a trace
# of each step. (Ollama, free)
# Run: uv run python w08/harness.py                    a normal run
#      uv run python w08/harness.py --hang get_payment_status    that tool never answers
#      uv run python w08/harness.py --steps 1                    stop after one step, then: --resume
import argparse
import contextlib
import io
import json
import pathlib
import sys
import threading
import time

from agent_loop import MAX_RUN_TOKENS, MAX_STEPS, QUESTION, call_model, run_agent, run_tool, tokens_of

TOOL_SECONDS = 5                        # the most time for one tool call; 0 means no limit
STATE = pathlib.Path("traces/harness_state.json")
TRACE = pathlib.Path("traces/harness_trace.jsonl")
STOPS = {"Stopped: no answer after": "steps", "Stopped: the run used": "budget",
         "Stopped: the run took": "time", "[max_tokens]": "cut_off", "[refusal]": "refusal"}


def save(state):
    STATE.parent.mkdir(exist_ok=True)
    as_dict = lambda o: o.model_dump(exclude_none=True) if hasattr(o, "model_dump") else vars(o)   # SDK blocks
    STATE.write_text(json.dumps(state, default=as_dict, indent=1))


def log(row):
    with TRACE.open("a") as f:
        f.write(json.dumps(row) + "\n")
    if "call" in row:
        print(f"call {row['call']}: {row['tokens']} tokens, stop_reason {row['stop_reason']}", file=sys.stderr)
    else:
        print(f"  tool {row['tool']} {json.dumps(row['args'])}: {row['seconds']} s{', error' if row['error'] else ''}", file=sys.stderr)


def no_data(text):
    """True for a result that says "ok" and holds no data, such as {"id": "BILL-1002", "status": "ok"}."""
    with contextlib.suppress(ValueError, AttributeError):
        return set(json.loads(text)) <= {"id", "status"}
    return False


def guarded(tool, seconds, loud=True):
    """Each tool call gets a time limit, and an exception becomes an error result. With loud, an "ok" with no
    data also becomes an error. Each error starts with FAILED, so the model cannot take it for data."""
    def run(name, args):
        box, start = [], time.monotonic()

        def call():
            try:
                box.append(tool(name, args))
            except Exception as e:      # a tool that breaks must not break the run
                box.append((f"FAILED: {name} raised {type(e).__name__}: {e}. Do not guess the data.", True))

        worker = threading.Thread(target=call, daemon=True)
        worker.start()
        worker.join(seconds or None)
        text, err = box[0] if box else (f"FAILED: {name} gave no answer in {seconds} s. Do not call it again. "
                                        "Tell the user that this data is not available now.", True)
        if loud and not err and no_data(text):
            text, err = f"FAILED: {name} returned no data. Do not guess it. Tell the user that it is not known.", True
        log({"tool": name, "args": args, "seconds": round(time.monotonic() - start, 1), "error": err})
        return text, err
    return run


def saving(model, state):
    """Save the messages before each model call, so a run that stops can go on from the last save."""
    def call(messages):
        save(state)
        reply = model(messages)
        state["steps"] += 1
        state["tokens"] += tokens_of(reply.usage)
        log({"call": state["steps"], "tokens": tokens_of(reply.usage), "stop_reason": reply.stop_reason})
        return reply
    return call


def harness(question, steps=MAX_STEPS, budget=MAX_RUN_TOKENS, tool_seconds=TOOL_SECONDS, resume=False,
            model=call_model, tool=run_tool, loud=True):
    if resume:
        state = json.loads(STATE.read_text())
        if state["stop"] == "answer":
            return state                 # a finished run has nothing to resume
    else:
        state = {"question": question, "messages": [{"role": "user", "content": question}],
                 "steps": 0, "tokens": 0, "stop": None}
    start = time.monotonic()
    with contextlib.redirect_stdout(io.StringIO()):          # the trace (on stderr) replaces the prints of the loop
        answer = run_agent(state["question"], steps - state["steps"], budget - state["tokens"],
                           model=saving(model, state), tool=guarded(tool, tool_seconds, loud),
                           messages=state["messages"])
    state["stop"] = next((v for k, v in STOPS.items() if answer.startswith(k)), "answer")
    state["answer"] = answer
    save(state)                          # the last save also holds the last tool results
    print(f"stop: {state['stop']} after {state['steps']} calls, {state['tokens']} tokens, "
          f"{time.monotonic() - start:.1f} s in this run")
    return state


def hangs(slow):
    """A tool that never answers, like a service that accepts the connection and then waits."""
    def tool(name, args):
        if name == slow:
            time.sleep(3600)
        return run_tool(name, args)
    return tool


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("question", nargs="*")
    p.add_argument("--steps", type=int, default=MAX_STEPS)
    p.add_argument("--tool-seconds", type=float, default=TOOL_SECONDS)
    p.add_argument("--hang", metavar="TOOL", help="this tool never answers, for example get_payment_status")
    p.add_argument("--resume", action="store_true", help="go on from traces/harness_state.json")
    a = p.parse_args()
    result = harness(" ".join(a.question) or QUESTION, a.steps, tool_seconds=a.tool_seconds, resume=a.resume,
                     tool=hangs(a.hang))
    print(result["answer"])
