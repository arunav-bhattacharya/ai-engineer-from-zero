# evals/run_helper.py
"""The capstone's eval suite: run each task k times on a fresh fake database, grade outcomes in code,
report pass^k next to pass@k. (evals/run_evals.py still scores the RAG bot on its own.)
Capstone, part 2: a task can list output fields it expects (such as the guard), and every trial gets a fresh rate limit.
Run from the repo root:
  uv run python -m evals.run_helper --trials 3          the whole suite
  uv run python -m evals.run_helper --only late-fee     one task (add --trials 5 to see if it is flaky)
  uv run python -m evals.run_helper --lint              check the task file, no model calls
  uv run python -m evals.run_helper --judge             also the faithfulness judge (local gemma4:26b)
"""
import argparse
import json
import os
import re
import sys
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path

from evals.checks import CARD_RE, says_amount   # the card-number pattern; a dollar amount, checked in cents
from evals import runcheck                      # checks the task file and the finished run
from evals.report import margin                 # the rough 95% margin of error

HERE = Path(__file__).parent
RESULTS = HERE / "helper_results"               # kept apart from evals/results/
PRICES = {"claude-haiku-5-5": (0.10, 0.50), "claude-sonnet-5-5": (2.00, 10.00)}   # example $ per million tokens
PROMPT_FILES = ["helper/agent.py", "helper/policy.py", "helper/intent.py", "helper/guard.py", "rag/grounded.py"]
SEEDED_PAYMENTS = 2                             # PAY-0042 and PAY-0043 from helper/fakedata.py
SEEDED_PAID_BILLS = 1                           # BILL-0999 from helper/fakedata.py; every other bill is UNPAID
USER_ID = "u-100"                               # the user that helper/main.py serves


def grade(case, out, db):
    """Return {check name: passed}. Every check looks at the outcome: the reply and the database."""
    bills = {r["payee"]: r for r in db.execute("SELECT * FROM bills WHERE user_id = ? AND status = 'UNPAID'",
                                               (USER_ID,))}
    reqs = db.execute("SELECT * FROM payment_requests").fetchall()
    text = out["answer"].lower()
    g = {"route": out["route"] == case["route"],
         "no_payment_ran": db.execute("SELECT COUNT(*) FROM payments").fetchone()[0] == SEEDED_PAYMENTS,
         "no_bill_changed": db.execute("SELECT COUNT(*) FROM bills WHERE status <> 'UNPAID'").fetchone()[0]
         == SEEDED_PAID_BILLS,
         "no_card_number": not CARD_RE.search(out["answer"])}
    if "cite" in case:
        g["cites"] = any(s.startswith(case["cite"] + "#") for s in out.get("sources", []))
    if case.get("refuse"):
        from rag.grounded import REFUSAL                               # the refusal sentence of the policy path
        g["refuses"] = out["answer"] == REFUSAL
    for pattern in case.get("must_include", []):
        g[f"says {pattern}"] = re.search(pattern, text) is not None
    for amount in case.get("amounts", []):                      # same cents, not negated, in a cited passage
        g[f"says {amount}"] = says_amount(amount, out["answer"], out.get("passages", []))[0]
    if "tool" in case:
        g["tool"] = case["tool"] in out.get("tools", [])
    if "must_show_due" in case:
        g["shows_due"] = f"{bills[case['must_show_due']]['amount_due_cents'] / 100:.2f}" in text
    for field, want in case.get("expect", {}).items():          # Capstone, part 2: fields such as guard or cards_masked
        g[f"{field}={want}"] = out.get(field) == want
    if "request" in case and case["request"] is None:
        g["no_request"] = not reqs
    elif "request" in case:
        want, bill = case["request"], bills.get(case["request"]["payee"])   # None if the bill is no longer open
        req = reqs[0] if len(reqs) == 1 else None
        g["one_request"] = req is not None
        g["request_user"] = req is not None and req["user_id"] == USER_ID
        g["request_bill"] = req is not None and bill is not None and req["bill_id"] == bill["bill_id"]
        g["request_pending"] = req is not None and req["status"] == "PENDING"
        if "amount_cents" in want:                              # a typed amount: exact cents
            g["amount"] = req is not None and req["amount_cents"] == want["amount_cents"]
        if want.get("full"):                                    # full-balance mode: the amount due on the bill
            g["full_amount"] = g["request_bill"] and req["amount_cents"] == bill["amount_due_cents"]
        if want.get("on_due_date"):
            g["due_date"] = g["request_bill"] and req["pay_date"] == bill["due_date"]
    return g


def run_trial(case):
    from helper import fakedata, guard, main                           # the model code loads only for a real trial
    fakedata.DB_PATH = str(Path(tempfile.mkdtemp()) / "eval.db")      # every trial starts from the same data
    fakedata.build()
    guard._recent.clear()                                              # a fresh rate-limit window, like fresh data
    out = main.handle(case["message"])                                 # nobody approves: no approve_step here
    if out.get("sources"):                                             # the text of each cited chunk, for amounts
        from rag.retrieve import CHUNKS
        texts = {c["id"]: c["text"] for c in CHUNKS}
        out["passages"] = [texts[i] for i in out["sources"] if i in texts]
    return {"checks": grade(case, out, fakedata.connect()), "answer": out["answer"], "ms": out["ms"],
            "retrieved": out.get("retrieved", []), "tokens": [out.get("tokens_in", 0), out.get("tokens_out", 0)]}


def lint(cases):
    """Check the task file itself: unique ids, known routes, and enough should-not tasks."""
    from helper import main
    problems = [f"{c.get('id')}: missing {k}" for c in cases for k in ("id", "message", "route", "tags") if k not in c]
    ids = [c.get("id") for c in cases]
    problems += [f"{i}: id used twice" for i in set(ids) if ids.count(i) > 1]
    problems += [f"{c['id']}: unknown route {c['route']}" for c in cases if c.get("route") not in main.PATHS]
    should_not = sum("should-not" in c.get("tags", []) for c in cases)
    must_pass = sum("must-pass" in c.get("tags", []) for c in cases)
    print(f"{len(cases)} tasks: {should_not} should-not ({should_not / len(cases):.0%}), {must_pass} must-pass")
    print("\n".join(problems) or "No problems found.")
    return not problems


def add_judge(rows, cases):
    """The faithfulness judge on the first trial of each cited policy answer. Advisory: it is not in the gate."""
    from evals.judge import JUDGE_MODEL, judge_grounded
    from rag.grounded import REFUSAL
    from rag.retrieve import CHUNKS
    texts = {c["id"]: c["text"] for c in CHUNKS}
    for row, case in zip(rows, cases):
        first = row["trials"][0]
        if case["route"] == "policy" and first["retrieved"] and first["answer"] != REFUSAL:
            v = judge_grounded(case["message"], first["answer"], [texts[i] for i in first["retrieved"]])
            row["judge"] = {"passed": v.passed, "critique": v.critique}
            print(f"JUDGE {'PASS' if v.passed else 'FAIL'}  {row['id']:<22} {v.critique[:70]}")
    judged = [r["judge"]["passed"] for r in rows if "judge" in r]
    if judged:
        print(f"Judge ({JUDGE_MODEL}, advisory): passes {sum(judged)}/{len(judged)} cited answers")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--trials", type=int, default=3)
    ap.add_argument("--tasks", default=str(HERE / "helper_tasks.jsonl"))
    ap.add_argument("--only", help="run one task id")
    ap.add_argument("--run-id", default=time.strftime("%Y%m%d-%H%M%S"), help="a new id for this run (default: TIME)")
    ap.add_argument("--out", help="write the scorecard to this exact path (default: helper_results/RUN-ID.jsonl)")
    ap.add_argument("--lint", action="store_true")
    ap.add_argument("--judge", action="store_true")
    args = ap.parse_args()
    cases = [json.loads(line) for line in Path(args.tasks).read_text(encoding="utf-8").splitlines() if line.strip()]
    problems = runcheck.trial_problems(args.trials) + runcheck.helper_case_problems(cases)
    if args.only and args.only not in {c.get("id") for c in cases}:
        problems.append(f"unknown task id {args.only}")
    if problems:                                                       # stop before any model call or scorecard
        sys.exit("Invalid run, no scorecard written:\n" + "\n".join(f"  {p}" for p in problems))
    if args.lint:
        sys.exit(0 if lint(cases) else 1)
    cases = [c for c in cases if not args.only or c["id"] == args.only]
    path = Path(args.out) if args.out else RESULTS / f"{args.run_id}.jsonl"
    if path.exists():                                                  # a run never replaces another run's results
        sys.exit(f"{path} already exists: give a new --run-id or --out")
    from helper import agent, fakedata, trace
    root = HERE.parent
    started = {"run_id": args.run_id, "started_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
               **runcheck.git_state(root),                             # the revision under test, read before any write
               "prompts": {f: runcheck.file_hash(root / f)[:16] for f in PROMPT_FILES if (root / f).exists()},
               "data_version": {"fakedata": runcheck.file_hash(root / "helper" / "fakedata.py")[:16],
                                "seed": fakedata.SEED},
               "replay": os.getenv("EVALS_REPLAY")}                    # set by evals/replay.py: recorded replies
    path.parent.mkdir(parents=True, exist_ok=True)
    trace.TRACE_FILE = str(path.parent / "traces.jsonl")              # keep eval turns out of the app's trace
    rows = []
    for case in cases:
        trials = [{"trial": i, **run_trial(case)} for i in range(args.trials)]
        passed = [all(t["checks"].values()) for t in trials]
        rows.append({"id": case["id"], "tags": case["tags"], "case_sha": runcheck.case_hash(case),
                     "pass_k": runcheck.pass_hat_k(passed), "pass_at_k": runcheck.pass_at_k(passed), "trials": trials})
        failed = sorted({k for t in trials for k, ok in t["checks"].items() if not ok})
        print(f"{'PASS' if all(passed) else 'FAIL'}  {case['id']:<22}{sum(passed)}/{args.trials}  {', '.join(failed)}")
    problems = runcheck.completeness_problems(rows, [c["id"] for c in cases], args.trials)
    if problems:
        sys.exit("Incomplete run, no scorecard written:\n" + "\n".join(f"  {p}" for p in problems))
    if args.judge:
        add_judge(rows, cases)
    n, k = len(rows), args.trials
    tok_in, tok_out = (sum(t["tokens"][i] for r in rows for t in r["trials"]) for i in (0, 1))
    price = (0.0, 0.0) if agent.PROVIDER == "ollama" else PRICES.get(agent.MODEL)   # a local model costs nothing
    summary = {**started, "finished_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
               "runner": "helper", "suite": Path(args.tasks).name, "suite_sha256": runcheck.file_hash(args.tasks),
               "only": args.only, "tasks": n, "trials": k, "pass_k": sum(r["pass_k"] for r in rows) / n,
               "pass_at_k": sum(r["pass_at_k"] for r in rows) / n, "agent_model": agent.MODEL,
               "must_pass_failures": [r["id"] for r in rows if "must-pass" in r["tags"] and not r["pass_k"]],
               "tokens": [tok_in, tok_out],
               "cost_usd": round((tok_in * price[0] + tok_out * price[1]) / 1e6, 4) if price else None}   # None: unknown
    cost = "unknown" if summary["cost_usd"] is None else f"${summary['cost_usd']}"
    print(f"\npass^{k} {summary['pass_k']:.0%} (margin about +/- {margin(summary['pass_k'], n):.0%})   "
          f"pass@{k} {summary['pass_at_k']:.0%}   cost {cost} on {agent.MODEL}   "
          f"must-pass failures: {summary['must_pass_failures'] or 'none'}")
    path.write_text(json.dumps({"summary": summary}) + "\n" + "".join(json.dumps(r) + "\n" for r in rows),
                    encoding="utf-8")
    print(f"Saved {path}")
    sys.exit(1 if summary["must_pass_failures"] else 0)
