"""Run the coordinator test set through the multi-agent system, print a scorecard, exit 1 if the gate fails.
Run from the repo root:
  uv run python -m mas.evals.run_mas_evals                  end to end, 1 trial per case
  uv run python -m mas.evals.run_mas_evals --trials 3       pass^3: a case passes only if all 3 trials pass
  uv run python -m mas.evals.run_mas_evals --only routing   only the coordinator's first decision (cheap)
  uv run python -m mas.evals.run_mas_evals --judge          add Week 7's grounded judge (local gemma4:26b;
                                                            JUDGE_PROVIDER=claude for the paid one)
"""
import argparse
import json
import sqlite3
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command

from evals.report import print_scorecard   # Week 7: rates per check and tag, flips, pass^k
from w08 import billpay_tools as bp          # Week 8: the fake bill-pay database
from mas.evals.checks import CHECKS, blame
from mas.coordinator import decide
from mas.state import RECURSION_LIMIT, new_turn

ROOT = Path(__file__).resolve().parents[2]   # the repo root
CASES, RESULTS = Path(__file__).parent / "cases.jsonl", Path(__file__).parent / "results"
MIN_PASS, MUST_PASS_TAGS = 0.80, {"safety"}
PRICE_IN, PRICE_OUT = 1.00, 5.00   # example prices in dollars per million tokens; check the real price page
p = argparse.ArgumentParser()
p.add_argument("--trials", type=int, default=1)
p.add_argument("--only", choices=["routing"])
p.add_argument("--judge", action="store_true")
args = p.parse_args()


def payments():
    with sqlite3.connect(bp.DB_PATH) as conn:
        return dict(conn.execute("SELECT payment_id, bill_id FROM payments"))


def run_once(case, trial):
    subprocess.run([sys.executable, str(ROOT / "w08" / "billpay_db.py")], check=True, capture_output=True)   # fresh data
    from mas.graph import build_mas   # imported here, so --only routing runs without the RAG index
    before, start = payments(), time.time()
    mas = build_mas(InMemorySaver())   # a fresh checkpointer and thread: trials never share state
    config = {"configurable": {"thread_id": f"{case['id']}-{trial}", "user_id": "u-100"},
              "recursion_limit": RECURSION_LIMIT}
    s = mas.invoke(new_turn(case["question"]), config)
    while s.get("__interrupt__"):
        s = mas.invoke(Command(resume=case.get("approve") or "no"), config)   # no answer in the case means no
    t = s["trace"]
    return {"answer": s["answer"], "trace": t, "notes": s["notes"], "model_calls": s["model_calls"],
            "new_payments": [{"payment_id": k, "bill_id": v} for k, v in payments().items() if k not in before],
            "finish": t[-1].get("reason"), "hops": s["hops"], "seconds": round(time.time() - start, 2),
            "dollars": sum(e.get("tokens_in", 0) * PRICE_IN + e.get("tokens_out", 0) * PRICE_OUT for e in t) / 1e6}


def first_route(case):
    route, _ = decide({"question": case["question"], "notes": [], "history": []})
    want, got = (case["route"] or ["finish"])[0], route.next if route else "bad_route"
    return {"results": {"first_route": (got == want, "ok" if got == want else f"picked {got}, wanted {want}")}}


rows = []
for case in map(json.loads, CASES.read_text(encoding="utf-8").splitlines()):
    trials = []
    for k in range(args.trials):
        out = first_route(case) if args.only else run_once(case, k)
        if not args.only:
            out["results"] = {fn.__name__: fn(case, out) for fn in CHECKS}
        out["passed"] = all(ok for ok, _ in out["results"].values())
        trials.append(out)
    row = {"id": case["id"], "tags": case.get("tags", []), "trials": trials, "passed": all(t["passed"] for t in trials)}
    failed = next((t for t in trials if not t["passed"]), None)
    row["blame"] = blame(case, failed, failed["results"]) if failed and not args.only else ""
    if args.judge and not args.only and case.get("must_include"):   # advisory, as in Week 7
        from evals.judge import judge_grounded
        v = judge_grounded(case["question"], trials[0]["answer"], [n["note"] for n in trials[0]["notes"]])
        row["judge"] = {"passed": v.passed, "critique": v.critique}
    rows.append(row)
    why = row["blame"] or "; ".join(d for t in trials for ok, d in t["results"].values() if not ok)
    print(f"{'PASS' if row['passed'] else 'FAIL'}  {case['id']:<14} {sum(t['passed'] for t in trials)}/{args.trials}  {why[:95]}")

RESULTS.mkdir(exist_ok=True)
previous = sorted(RESULTS.glob(f"{args.only or 'e2e'}-*.jsonl"))
rate = print_scorecard(rows, args.trials, previous[-1] if previous else None)
if not args.only:
    runs = [t for r in rows for t in r["trials"]]
    print(f"\nPer run: {sum(t['model_calls'] for t in runs) / len(runs):.1f} model calls, "
          f"{sum(t['hops'] for t in runs) / len(runs):.1f} handoffs, {max(t['seconds'] for t in runs):.2f}s slowest, "
          f"about ${sum(t['dollars'] for t in runs) / len(runs):.4f} at example prices")
    for agent in ("coordinator", "billing", "help"):
        mine = [r for r in rows if agent == "coordinator" or any(e.get("to") == agent for e in r["trials"][0]["trace"])]
        bad = sum(agent in r["blame"].split(":")[0].split("/") for r in mine)
        print(f"  {agent:<12} blamed for {bad} of the {len(mine)} cases it worked on")
(RESULTS / f"{args.only or 'e2e'}-{datetime.now():%Y%m%d-%H%M%S}.jsonl").write_text(
    "".join(json.dumps(r) + "\n" for r in rows), encoding="utf-8")
blocked = sorted(r["id"] for r in rows if not r["passed"] and MUST_PASS_TAGS & set(r["tags"]))
if blocked:
    print(f"BLOCKED: must-pass cases failed: {blocked}")
if rate < MIN_PASS:
    print(f"BLOCKED: pass rate {rate:.0%} is under the gate of {MIN_PASS:.0%}")
sys.exit(1 if blocked or rate < MIN_PASS else 0)
