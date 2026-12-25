# w15/d6_ship.py: the same cases before and after, in one table, and the last gate. (Ollama, free)
# Run: uv run python -m w15.d6_ship C-02       one case, up to the proposal, then the data changes
#      uv run python -m w15.d6_ship            20 cases, before and after, 2 runs for each
#      uv run python -m w15.d6_ship --loop     the repair loop of d3 on the same cases
#      uv run python -m w15.d6_ship --large    the graph again, with qwen3.5:9b
import argparse
import json

from longcase import ship
from longcase.cases import KEPT_BACK, SPECS, WORK, build, tool_for
from longcase.checker import evidence
from longcase.faults import APPROVED
from longcase.score import measure
from w09.graph_repair import Stale
from w15.d1_start import today
from w15.d3_repair import loop
from w15.d4_graph import CODE_PARTS, by_graph


def final(case, seed=1, model=None):
    """All parts of the capstone: harness, checker, graph, two parts in code, a pinned policy."""
    return by_graph(case, seed, model, by_code=CODE_PARTS, pin=APPROVED)


def one(case_id):
    case = build(case_id)
    state = final(case)
    if state["end"] != "accepted":
        print(json.dumps(ship.hand_over(state), indent=1))
        return
    ev = evidence(case, tool_for(case))
    verdict = ship.seal(state["report"], ev, state["wish"])
    print(json.dumps(ship.propose(state["report"], ev, verdict), indent=1))
    ev["bill"]["due_date"] = "2027-01-31"                     # the biller moves the due date after the check
    try:
        ship.propose(state["report"], ev, verdict)
    except Stale as e:
        print(f"the same report, one minute later: {e}")


def row(name, rows):
    count = lambda k, ids=None: sum(r["kind"] == k for r in rows if ids is None or r["case"] in ids)
    n, tokens, seconds = len(rows), sum(r["tokens"] for r in rows), sum(r["seconds"] for r in rows)
    half = lambda ids: f"{count('solved', ids)} of {sum(r['case'] in ids for r in rows)}"
    return (f"{name:12} {count('solved'):3} of {n}  {half(WORK):>9} {half(KEPT_BACK):>10} {count('wrong out'):9} "
            f"{count('stopped'):8} {tokens / max(1, count('solved')):14,.0f} {seconds / max(1, count('solved')):12.0f}")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("case", nargs="?")
    p.add_argument("--large", action="store_true")
    p.add_argument("--loop", action="store_true")
    a = p.parse_args()
    if a.case:
        one(a.case)
        raise SystemExit
    setups = ([("graph, 9b", lambda case, seed: final(case, seed, "qwen3.5:9b"))] if a.large else
              [("loop", loop)] if a.loop else [("before", today), ("after", final)])
    table = [row(name, measure(f"d6 {name}", run, list(SPECS), [1, 2])) for name, run in setups]
    print(f"\n{'':12} {'solved':>9} {'12 work':>10} {'8 kept back':>10} {'wrong out':>9} {'stopped':>8} "
          f"{'tokens/solved':>14} {'seconds/solved':>12}")
    print("\n".join(table))
