# w15/d2_harness.py: the same loop inside the harness. (Ollama, free)
# Run: uv run python -m w15.d2_harness C-02                  one case, with its trace
#      uv run python -m w15.d2_harness C-02 --crash-at 3     the process dies before call 3
#      uv run python -m w15.d2_harness C-02 --resume         go on from the saved state
#      uv run python -m w15.d2_harness                       the 12 work cases, 3 runs for each
import argparse
import os

from longcase import harness
from longcase.agent import ask
from longcase.cases import WORK, build
from longcase.score import SEEDS, kind, measure


def seeded(seed, model=None):
    return lambda messages, tools=None, schema=None: ask(messages, tools, schema, seed=seed, model=model)


def crash_at(n, model, calls=0):
    """A model call that kills the process. os._exit runs no cleanup, like a power cut."""
    def call(messages, tools=None, schema=None):
        nonlocal calls
        calls += 1
        if calls == n:
            print(f"crash before the answer of call {n}", flush=True)
            os._exit(9)
        return model(messages, tools, schema)
    return call


def show(state):
    for row in state["trace"]:
        print(f"call {row['call']}: {row['tokens']} tokens" if "call" in row else
              f"  {row['tool']} {', '.join(map(str, row['args'].values()))}{'  FAILED' if row['error'] else ''}")
    print(f"stop: {state['stop']}. end: {state['end']}. {state['calls']} calls, {state['tokens']:,} tokens, "
          f"{state['repeats']} repeats stopped")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("case", nargs="?")
    p.add_argument("--crash-at", type=int)
    p.add_argument("--resume", action="store_true")
    a = p.parse_args()
    if a.case:
        case, model = build(a.case), seeded(1)
        state = harness.run(case, crash_at(a.crash_at, model) if a.crash_at else model, resume=a.resume)
        show(state)
        print("this run:", kind(case, state["end"], state["report"]))
    else:
        measure("d2 harness", lambda case, seed: harness.run(case, seeded(seed)), WORK, SEEDS)
