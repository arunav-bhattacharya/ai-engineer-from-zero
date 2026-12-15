# evals/calibrate.py
"""Measure the judge against YOUR labels before you trust it. Here "fail" is the positive class.
Input: rows copied from outputs.jsonl, each with your label added: "human": "pass" or "fail".
Run from the repo root:
  uv run python evals/calibrate.py evals/judge_sample.jsonl        40 labeled answers of the course, to see it work
  uv run python evals/calibrate.py evals/judge_dev.jsonl           tune the prompt against this file
  uv run python evals/calibrate.py evals/judge_test.jsonl --save   measure once at the end, and save the rates
"""
import json
import sys
from collections import Counter
from pathlib import Path

SAVED = Path(__file__).parent / "judge_calibration.json"


def corrected_fail_rate(observed, tpr, tnr):
    """Undo the judge's own mistakes in a raw fail rate (same formula as the judgy package)."""
    if tpr + tnr <= 1:
        raise ValueError("The judge is no better than a coin flip on your labels. Fix it first.")
    return min(1.0, max(0.0, (observed + tnr - 1) / (tpr + tnr - 1)))


def main():
    from evals.judge import judge_grounded   # imported here, so run_evals can use the formula without a key
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    path = Path(files[0] if files else "evals/judge_dev.jsonl")
    rows = [json.loads(line) for line in path.open(encoding="utf-8") if line.strip()]
    pairs = Counter()   # (your label, judge label) -> count
    for row in rows:
        v = judge_grounded(row["question"], row["answer"], [c["text"] for c in row["chunks"]])
        judge = "pass" if v.passed else "fail"
        pairs[(row["human"], judge)] += 1
        if judge != row["human"]:
            print(f"DISAGREE  you={row['human']}  judge={judge}  Q: {row['question']}")
            print(f"          A: {row['answer'][:120]}\n          judge: {v.critique}\n")
    fails = pairs[("fail", "fail")] + pairs[("fail", "pass")]
    passes = pairs[("pass", "pass")] + pairs[("pass", "fail")]
    if not fails or not passes:
        sys.exit("The file needs both real passes and real fails.")
    tpr, tnr = pairs[("fail", "fail")] / fails, pairs[("pass", "pass")] / passes
    print(f"{len(rows)} rows: {fails} you failed, {passes} you passed")
    print(f"TPR {tpr:4.0%}  real fails the judge caught  ({pairs[('fail', 'fail')]}/{fails})")
    print(f"TNR {tnr:4.0%}  real passes the judge passed ({pairs[('pass', 'pass')]}/{passes})")
    print("Aim for both above 90% before the judge may gate anything.")
    if "--save" in sys.argv:
        SAVED.write_text(json.dumps({"file": str(path), "tpr": tpr, "tnr": tnr, "rows": len(rows)}))
        print(f"Saved to {SAVED}")


if __name__ == "__main__":
    main()
