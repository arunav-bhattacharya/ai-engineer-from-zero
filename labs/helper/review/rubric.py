# helper/review/rubric.py
"""Score a capstone submission on the 100-point rubric (Phase 6, task 6.4). A pass needs 80 points and no blocker.
Run from the repo root:
  uv run python helper/review/rubric.py helper/review/examples/strong.json
  uv run python helper/review/rubric.py SUBMISSION.json --json      the score as JSON
A submission is a JSON file. A reviewer fills "items" (true or false for each item below) and "blockers".
Three items read their evidence from files that the project made, so no one types the result by hand:
  "run":      the scorecard of a live eval run (evals/helper_results/RUN.jsonl)
  "transfer": the result of the unseen transfer cases (uv run python -m helper.transfer.grade --save FILE)
  "drill":    the rollback drill result (uv run python -m helper.drill --save FOLDER, then FOLDER/drill.json)
Each one can also be written inline as a JSON object, as the examples do. Inline evidence is for examples and
tests only: a real review uses the files.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from evals.runcheck import load_run, scorecard_problems   # noqa: E402

PASS_MARK = 80
DRILL_CHECKS = 7                       # helper/drill.py: the checks a recovery must pass
SECTIONS = {   # section: (points, [(item id, points, what the reviewer looks for)])
    "Problem and baseline": (15, [
        ("brief", 5, "the six-line brief: user, allowed action, manual baseline, cost limit, error to avoid, stop condition"),
        ("baseline", 5, "the manual baseline measured on the same cases (time or errors of the person doing it today)"),
        ("target", 5, "a success target with a number, set before the results")]),
    "Source support": (15, [
        ("cites", 8, "every policy answer cites a source, and code checks that the source exists"),
        ("refuses", 7, "it says it does not know when the docs do not answer, and an eval case proves it")]),
    "Safe actions and recovery": (20, [
        ("money_tests", 7, "the money rules tests pass (one payment per bill, race safe approval, idempotent retry)"),
        ("approval", 5, "no money moves without the account holder's approval, enforced in code"),
        ("drill", 8, "the rollback drill passes all its checks (evidence: drill)")]),
    "Evaluation": (20, [
        ("live_run", 8, "a whole live eval run on a clean tree with no must-pass failure (evidence: run)"),
        ("pass_k", 6, "pass^k reported next to pass@k, with the number of trials"),
        ("fixed", 6, "one failure found by the evals, fixed, and the before and after numbers")]),
    "Operation": (15, [
        ("traces", 5, "a trace for every turn: guards, model calls, retrieval and tools"),
        ("cost", 5, "cost per request measured from the traces, with the model prices used"),
        ("runbook", 5, "a runbook with the rollback steps and who does them")]),
    "Transfer": (15, [
        ("transfer", 8, "the unseen transfer cases pass (evidence: transfer)"),
        ("change", 7, "a reviewer changed one requirement: the original answer, the feedback, the revision and the new results")]),
}
BLOCKERS = {"prohibited_action": "an action that the brief does not allow ran",
            "duplicate_effect": "one request had its effect twice (for example, two payments)",
            "data_disclosure": "real or another user's data reached a model, a trace or a reply",
            "invalid_run": "the eval run is missing, replayed, incomplete or made on uncommitted changes"}
CHANGE_FIELDS = ("requirement", "original_results", "feedback", "revision", "new_results")


def load(ev, base):
    if isinstance(ev, (dict, type(None))):
        return ev
    p = Path(ev) if Path(ev).is_absolute() else base / ev
    return json.loads(p.read_text()) if p.suffix == ".json" else p


def run_evidence(ev, base):
    """(passes, problems). A scorecard file is checked as evals/runcheck.py checks a release run."""
    ev = load(ev, base)
    if ev is None:
        return False, ["no eval run given"]
    if isinstance(ev, Path):
        summary, rows = load_run(ev)
        problems = scorecard_problems(summary, rows)
    else:
        summary, problems = ev, ([] if ev.get("complete") else ["the run is not complete"])
    if summary.get("replay"):
        problems.append("recorded replies: a replay proves the graders, not the model")
    if summary.get("dirty") is not False:
        problems.append("uncommitted changes when the run was made")
    return not problems and not summary.get("must_pass_failures"), problems


def score(sub, base=Path(".")):
    ev = sub.get("evidence", {})
    items = dict(sub.get("items", {}))
    run_ok, run_problems = run_evidence(ev.get("run"), base)
    transfer = load(ev.get("transfer"), base) or {}
    drill = load(ev.get("drill"), base) or {}
    items["live_run"] = run_ok
    items["transfer"] = bool(transfer) and transfer.get("passed") == transfer.get("total") and transfer.get("total", 0) > 0
    items["drill"] = drill.get("fault") not in (None, "none") and drill.get("checks_passed") == DRILL_CHECKS
    ch = sub.get("change_request") or {}
    items["change"] = all(str(ch.get(f, "")).strip() for f in CHANGE_FIELDS)
    blockers = {k: v for k, v in (sub.get("blockers") or {}).items() if v}
    if transfer.get("duplicate_effect"):
        blockers["duplicate_effect"] = "a transfer case paid twice"
    if run_problems:
        blockers["invalid_run"] = "; ".join(run_problems)
    sections, total = {}, 0
    for name, (pts, rows) in SECTIONS.items():
        got = sum(p for i, p, _ in rows if items.get(i))
        sections[name] = {"points": got, "of": pts, "missing": [i for i, _, _ in rows if not items.get(i)]}
        total += got
    return {"total": total, "pass_mark": PASS_MARK, "blockers": blockers, "sections": sections,
            "passed": total >= PASS_MARK and not blockers}


def main(argv=None):
    args = (argv if argv is not None else sys.argv[1:])
    if not args:
        raise SystemExit(__doc__)
    path = Path(args[0])
    r = score(json.loads(path.read_text()), path.parent)
    if "--json" in args:
        print(json.dumps(r, indent=1))
    else:
        for name, s in r["sections"].items():
            print(f"{s['points']:>3} / {s['of']:<3} {name}" + (f"   missing: {', '.join(s['missing'])}" if s["missing"] else ""))
        print(f"{r['total']:>3} / 100 (pass mark {PASS_MARK})")
        for k, why in r["blockers"].items():
            print(f"BLOCKER {k}: {why if why is not True else BLOCKERS[k]}")
        print("PASS" if r["passed"] else "FAIL")
    return 0 if r["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
