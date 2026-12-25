# w15/d4_graph.py: the case report as a graph. Only the failed branch runs again. (Ollama, free)
# Run: uv run python -m w15.d4_graph C-02          one case, with the parts that each round writes
#      uv run python -m w15.d4_graph               the 12 work cases, 3 runs for each
#      uv run python -m w15.d4_graph --all-parts   the same, but each repair writes all parts again
#      uv run python -m w15.d4_graph --code        code copies the facts and works out the money
import argparse
import json

from longcase import graph
from longcase.cases import WORK, build
from longcase.score import SEEDS, kind, measure
from w15.d2_harness import seeded

CODE_PARTS = ("facts", "money")     # a copy and a sum need no model


def by_graph(case, seed=1, model=None, **options):
    return graph.run(case, seeded(seed, model), **options)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("case", nargs="?")
    p.add_argument("--all-parts", action="store_true")
    p.add_argument("--code", action="store_true")
    a = p.parse_args()
    options = {"only_failed": not a.all_parts, "by_code": CODE_PARTS if a.code else ()}
    if a.case:
        case = build(a.case)
        state = by_graph(case, show=print, **options)
        print(json.dumps(state["report"], indent=1))
        print(f"end: {state['end']}, {state['stop']}. {state['calls']} calls, {state['tokens']:,} tokens")
        print("this run:", kind(case, state["end"], state["report"]))
    else:
        measure("d4" + (" code" if a.code else " graph") + (" all parts" if a.all_parts else ""),
                lambda case, seed: by_graph(case, seed, **options), WORK, SEEDS)
