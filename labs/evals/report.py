# evals/report.py
"""Scorecard for run_evals.py: rates per check and per tag, a margin of error, flips, and the judge."""
import json
import math
from collections import defaultdict
from pathlib import Path

CALIBRATION = Path(__file__).parent / "judge_calibration.json"


def margin(p, n):
    """Rough 95% margin of error for a rate p measured on n cases."""
    return 1.96 * math.sqrt(p * (1 - p) / n) if n else 0.0


def show(title, groups):
    print(f"\n{title}")
    for name, oks in groups:
        print(f"  {name:<24} {sum(oks):>3}/{len(oks):<3} {sum(oks) / len(oks):4.0%}")


def print_scorecard(rows, k, previous_file):
    by_check, by_tag = defaultdict(list), defaultdict(list)
    for r in rows:
        for t in r["trials"]:
            for name, (ok, _) in t["results"].items():
                by_check[name].append(ok)
        for tag in r["tags"]:
            by_tag[tag].append(r["passed"])
    show("Checks, over every trial", by_check.items())
    show("Cases by tag", sorted(by_tag.items()))

    if previous_file:   # which cases changed since the last saved run?
        before = {r["id"]: r["passed"] for r in map(json.loads, open(previous_file, encoding="utf-8"))}
        for r in rows:
            if r["id"] in before and before[r["id"]] != r["passed"]:
                print(f"  FLIP  {r['id']}: {'now passes' if r['passed'] else 'now FAILS'} (vs {previous_file.name})")

    judged = [r["judge"]["passed"] for r in rows if "judge" in r]
    if judged:
        raw = 1 - sum(judged) / len(judged)
        print(f"\nJudge (advisory): fails {raw:.0%} of {len(judged)} answers")
        if CALIBRATION.exists():
            from evals.calibrate import corrected_fail_rate
            cal = json.loads(CALIBRATION.read_text())
            print(f"  corrected for TPR {cal['tpr']:.0%} and TNR {cal['tnr']:.0%}: "
                  f"about {corrected_fail_rate(raw, cal['tpr'], cal['tnr']):.0%}")

    n, trials = len(rows), [t["passed"] for r in rows for t in r["trials"]]
    rate = sum(r["passed"] for r in rows) / n
    print(f"\nTrials passed: {sum(trials)}/{len(trials)} = {sum(trials) / len(trials):.0%}")
    print(f"Cases that passed every trial ({k} per case): {sum(r['passed'] for r in rows)}/{n} = {rate:.0%}"
          f"  (margin about +/- {margin(rate, n):.0%})")
    return rate
