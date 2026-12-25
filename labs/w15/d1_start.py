# w15/d1_start.py: the starting number. How many long cases does the helper of today solve? (Ollama, free)
# Run: uv run python -m w15.d1_start C-02        one case, call by call
#      uv run python -m w15.d1_start             the 12 work cases, 3 runs for each
import json
import sys

from longcase.agent import TOOLS, ask, end_of, run_loop, start
from longcase.cases import WORK, build, tool_for
from longcase.score import SEEDS, kind, measure


def today(case, seed=1, show=None, model=None):
    """The helper of today: at most 6 model calls, no repeat check, and no check of the answer."""
    used = {"calls": 0, "tokens": 0}

    def call(messages):
        reply = ask(messages, TOOLS, seed=seed, model=model)
        used["calls"] += 1
        used["tokens"] += reply.tokens
        if show:
            show(f"call {used['calls']}: " + ("; ".join(f"{n} {', '.join(map(str, a.values()))}" for n, a in reply.calls)
                                              or "the answer"))
        return reply
    text, stop = run_loop(start(case), call, tool_for(case))
    end, report = end_of(text, stop)
    return {"end": end, "report": report, "stop": stop, **used}


if __name__ == "__main__":
    if sys.argv[1:]:
        case = build(sys.argv[1])
        print(case["message"])
        r = today(case, show=print)
        print(json.dumps(r["report"], indent=1))
        for k, right in (case["truth"] or {}).items():
            if r["report"] and r["report"].get(k) != right:
                print(f"wrong: {k} is {r['report'].get(k)}, the right value is {right}")
        print(f"stop: {r['stop']}. end: {r['end']}. This run: {kind(case, r['end'], r['report'])}")
    else:
        measure("d1 today", today, WORK, SEEDS)
