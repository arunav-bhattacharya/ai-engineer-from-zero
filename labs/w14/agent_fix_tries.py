# w14/agent_fix_tries.py: run w14/agent_fix.py many times, and count how each run ends.
#   uv run python w14/agent_fix_tries.py                 20 runs with the fixed tool, on the local model
#   uv run python w14/agent_fix_tries.py --bug           20 runs with the old tool that returns "None"
#   uv run python w14/agent_fix_tries.py --bug --no-repeat --runs 10
#   LLM_MODEL=qwen3.5:4b uv run python w14/agent_fix_tries.py --bug     the small local model
# The local model is free. With LLM_PROVIDER=claude each run is a paid call with your own key.
import argparse
import re
import statistics
import time
from collections import Counter

from w14 import agent_fix


def outcome(answer, calls):
    """One phrase for how the run ended. Only "real payment" helps the user: PAY-0042 does not exist."""
    if answer.startswith("Stopped:") and "called" in answer:
        return "repeat guard"
    if answer.startswith("Stopped after"):
        return "step cap"
    if answer.startswith("Stopped: budget"):
        return "budget"
    if "PAY-0007" in answer:
        return "real payment"
    if re.search(r"not (be )?found|no record|no payment|(does not|doesn't|did not) exist|(do not|don't) have"
                 r"|(couldn't|could not|cannot|unable to) (find|locate)|not (valid|in your|associated|belong|appear)"
                 r"|could not be located", answer, re.I):
        return "not found"
    if re.search(r"did not go through|has not gone through|not (been )?processed|never processed", answer, re.I):
        return "says it failed"
    return "vague"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--runs", type=int, default=20)
    ap.add_argument("--bug", action="store_true")
    ap.add_argument("--no-repeat", action="store_true")
    a = ap.parse_args()
    ends, calls_per_run, times = Counter(), [], []
    for i in range(a.runs):
        calls = []
        start = time.perf_counter()
        answer = agent_fix.agent("Did my payment PAY-0042 go through?", bug=a.bug, log=calls.append,
                                 max_repeats=agent_fix.MAX_STEPS + 1 if a.no_repeat else agent_fix.MAX_REPEATS)
        times.append(time.perf_counter() - start)
        end = outcome(answer, calls)
        ends[end] += 1
        calls_per_run.append(len(calls))
        print(f"run {i + 1:>2}: {end:<14} {len(calls)} tool calls  {times[-1]:5.1f} s  {answer[:70]!r}", flush=True)
    print(f"\n{agent_fix.MODEL}, bug={'on' if a.bug else 'off'}, repeat check={'off' if a.no_repeat else 'on'}: "
          + ", ".join(f"{k} {v}" for k, v in ends.most_common())
          + f"; tool calls per run {min(calls_per_run)} to {max(calls_per_run)}"
          + f"; median {statistics.median(times):.1f} s")


if __name__ == "__main__":
    main()
