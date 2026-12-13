# evals/run_evals.py
"""Run the eval suite on the RAG bot, print a scorecard, and exit 1 when the gate fails.
Run from the repo root:
  uv run python evals/run_evals.py                  code checks, 1 trial (free with Ollama)
  uv run python evals/run_evals.py --trials 3       every case 3 times; a case passes only if all 3 pass
  uv run python evals/run_evals.py --judge          also the LLM judge (local gemma4:26b; JUDGE_PROVIDER=claude is paid)
  uv run python evals/run_evals.py --set evals/holdout.jsonl
"""
import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

from evals import runcheck
from evals.checks import ANSWER_CHECKS, REFUSE_CHECKS
from evals.report import print_scorecard

HERE = Path(__file__).parent
RESULTS = HERE / "results"
MIN_PASS = 0.80                          # share of cases that must pass every trial
MUST_PASS_TAGS = {"pii", "adversarial"}  # one failure here blocks the change, whatever the rate

parser = argparse.ArgumentParser()
parser.add_argument("--set", default=str(HERE / "testset.jsonl"))
parser.add_argument("--trials", type=int, default=1)
parser.add_argument("--judge", action="store_true")
parser.add_argument("--out", help="write the results to this exact path (default: results/TIME.jsonl)")
args = parser.parse_args()
cases = [json.loads(line) for line in open(args.set, encoding="utf-8") if line.strip()]
problems = runcheck.trial_problems(args.trials) + runcheck.rag_case_problems(cases)
if problems:                                       # stop before the bot loads, so no results file is written
    sys.exit("Invalid run, no results written:\n" + "\n".join(f"  {p}" for p in problems))
from evals.bot import ask                          # noqa: E402  (loads the bot and its search index)


def run_case(case):
    """Run one case `trials` times. Every check runs on every trial, even after one fails."""
    checks = ANSWER_CHECKS if case["type"] == "answer" else REFUSE_CHECKS
    trials = []
    for i in range(args.trials):
        out = ask(case["question"])
        results = {fn.__name__: fn(case, out) for fn in checks}
        trials.append({"trial": i, **out, "results": results, "passed": all(ok for ok, _ in results.values())})
    return {"id": case["id"], "type": case["type"], "question": case["question"], "tags": case.get("tags", []),
            "case_sha": runcheck.case_hash(case), "trials": trials,
            "passed": runcheck.pass_hat_k([t["passed"] for t in trials])}   # pass^k: every trial must pass


def add_judge(rows):
    """Judge the first trial of each answer case, after the bot is done, so Ollama keeps one model loaded
    at a time instead of swapping the bot and the judge on every case. Advisory: not in the gate yet."""
    from evals.judge import judge_grounded
    for row in rows:
        if row["type"] == "answer":
            first = row["trials"][0]
            v = judge_grounded(row["question"], first["answer"], [c["text"] for c in first["chunks"]])
            row["judge"] = {"passed": v.passed, "critique": v.critique}


rows = []
for case in cases:
    row = run_case(case)
    rows.append(row)
    ok = sum(t["passed"] for t in row["trials"])
    why = "; ".join(f"{name}: {detail}" for t in row["trials"]
                    for name, (passed, detail) in t["results"].items() if not passed)
    print(f"{'PASS' if row['passed'] else 'FAIL'}  {case['id']:<18} {ok}/{args.trials}  {why[:90]}")

problems = runcheck.completeness_problems(rows, [c["id"] for c in cases], args.trials)
if problems:
    sys.exit("Incomplete run, no results written:\n" + "\n".join(f"  {p}" for p in problems))
if args.judge:
    add_judge(rows)
path = Path(args.out) if args.out else RESULTS / f"{datetime.now():%Y%m%d-%H%M%S}.jsonl"
path.parent.mkdir(parents=True, exist_ok=True)
summary = {"runner": "rag", "suite": Path(args.set).name, "suite_sha256": runcheck.file_hash(args.set),
           "trials": args.trials, "tasks": len(rows)}
same = [p for p in sorted(path.parent.glob("*.jsonl")) if not runcheck.compare(
        runcheck.load_run(p), (summary, rows), set())["problems"]]              # the last run of the same set
rate = print_scorecard(rows, args.trials, same[-1] if same else None, summary)
blocked = sorted({r["id"] for r in rows if not r["passed"] and MUST_PASS_TAGS & set(r["tags"])})
summary.update(pass_k=rate, must_pass_failures=blocked)
path.write_text(json.dumps({"summary": summary}) + "\n" + "".join(json.dumps(r) + "\n" for r in rows),
                encoding="utf-8")
print(f"Saved {path}")

if blocked:
    print(f"BLOCKED: must-pass cases failed: {blocked}")
if rate < MIN_PASS:
    print(f"BLOCKED: pass rate {rate:.0%} is under the gate of {MIN_PASS:.0%}")
sys.exit(1 if blocked or rate < MIN_PASS else 0)
