# tests/test_judge_sample.py
"""The labeled sample of the judge, and the formula that corrects a fail rate. No model call."""
import json
from pathlib import Path

import pytest

from evals.calibrate import corrected_fail_rate

ROWS = [json.loads(line) for line in (Path(__file__).parent.parent / "evals/judge_sample.jsonl").open(encoding="utf-8")]


def test_the_sample_has_enough_fails_and_passes():
    labels = [row["human"] for row in ROWS]
    assert labels.count("pass") == labels.count("fail") == 20
    assert all(row["question"] and row["answer"] and row["chunks"] for row in ROWS)


def test_the_formula_gives_back_the_true_rate():
    # 100 answers, 20 real fails, TPR 90%, TNR 95%: the judge reports 18 + 4 = 22 fails
    assert corrected_fail_rate(0.22, tpr=0.90, tnr=0.95) == pytest.approx(0.20)


def test_a_coin_flip_judge_cannot_be_corrected():
    with pytest.raises(ValueError):
        corrected_fail_rate(0.5, tpr=0.5, tnr=0.5)
