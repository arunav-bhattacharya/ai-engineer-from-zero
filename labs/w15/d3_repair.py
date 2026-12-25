# w15/d3_repair.py: measure the checker on labelled reports, then let the repair loop use it. (Ollama, free)
# Run: uv run python -m w15.d3_repair --grid          40 labelled reports, the rules alone (no model)
#      uv run python -m w15.d3_repair --grid --wish   the rules, plus one question to the model about the customer
#      uv run python -m w15.d3_repair C-02            one case, with the open defects of each round
#      uv run python -m w15.d3_repair                 the 12 work cases, 3 runs for each
import argparse

from longcase import harness, labelled
from longcase.cases import WORK, build, tool_for
from longcase.checker import evidence
from longcase.repair import repair
from longcase.score import SEEDS, kind, measure
from longcase.wish import all_defects, read_wish
from w15.d2_harness import seeded


def with_wish():
    wishes = {}                    # one question for each case

    def judge(case, report):
        if case["id"] not in wishes:
            wishes[case["id"]] = read_wish(case["message"])[0]
        return not all_defects(report, evidence(case, tool_for(case)), wishes[case["id"]])
    return judge


def loop(case, seed=1, show=None, model=None):
    model = seeded(seed, model)
    return repair(case, harness.run(case, model), model, show=show)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("case", nargs="?")
    p.add_argument("--grid", action="store_true")
    p.add_argument("--wish", action="store_true")
    a = p.parse_args()
    if a.grid:
        counts, misses = labelled.grid(with_wish()) if a.wish else labelled.grid()
        print(f"good accepted: {counts['good accepted']} of {counts['good']}. "
              f"bad rejected: {counts['bad rejected']} of {counts['bad']}.")
        for label, case, report in misses:
            print(f"  [{label}] {case['id']}: {report['letter'][-95:]}")
    elif a.case:
        case = build(a.case)
        state = loop(case, show=print)
        print(f"end: {state['end']}, {state['stop']}. {state['calls']} calls, {state['tokens']:,} tokens")
        print("this run:", kind(case, state["end"], state["report"]))
    else:
        measure("d3 repair", loop, WORK, SEEDS)
