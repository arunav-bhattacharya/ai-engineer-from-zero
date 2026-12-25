# longcase/score.py
"""Count the ends of many runs. Each run is one of three things:
  solved      the case ends the right way (contract.solved)
  wrong out   a wrong report or a wrong end leaves the system as if it were good
  stopped     the run says that it did not finish, so a person takes the case
"""
import json
import os
import pathlib
import time

from longcase.cases import build
from longcase.contract import solved

SEEDS = range(1, int(os.getenv("RUNS", "3")) + 1)      # one seed for each run of a case


def kind(case, end, report):
    if solved(case, end, report):
        return "solved"
    return "stopped" if end == "exhausted" else "wrong out"


def measure(name, run, case_ids, seeds, show=print):
    """run(case, seed) returns a dict with end, report, calls and tokens. Prints one line for each case."""
    rows = []
    for case_id in case_ids:
        case = build(case_id)
        for seed in seeds:
            t = time.monotonic()
            r = run(case, seed)
            rows.append({"case": case_id, "seed": seed, "kind": kind(case, r["end"], r["report"]), "end": r["end"],
                         "stop": r.get("stop"), "calls": r["calls"], "tokens": r["tokens"], "report": r["report"],
                         "seconds": round(time.monotonic() - t, 1), "note": r.get("note", "")})
        mine = rows[-len(seeds):]
        show(f"  {case_id}  " + "  ".join(f"{r['kind']:9} {r['calls']:2} calls {r['tokens']:6,} tok" for r in mine), flush=True)
    folder = pathlib.Path("traces/longcase/runs")
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"{name.replace(' ', '_').replace(',', '')}.json").write_text(json.dumps(rows, indent=1))
    show(line(name, rows), flush=True)
    return rows


def line(name, rows):
    n, count = len(rows), {k: sum(r["kind"] == k for r in rows) for k in ("solved", "wrong out", "stopped")}
    tokens, seconds = sum(r["tokens"] for r in rows), sum(r["seconds"] for r in rows)
    each = f"{tokens / count['solved']:,.0f} tokens and {seconds / count['solved']:.0f} s" if count["solved"] else "no price"
    return (f"{name}: solved {count['solved']} of {n}, wrong out {count['wrong out']}, stopped {count['stopped']}. "
            f"{tokens:,} tokens, {seconds:.0f} s. One solved case: {each}")
