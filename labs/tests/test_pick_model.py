# tests/test_pick_model.py: the pick rule of the model lesson. No model call, no key, no network.
from w02 import pick_model

LOCAL_OK = {"local": True, "right": 8, "of": 8, "wait_s": 0.2, "cost": 0.0}


def test_a_hard_limit_comes_before_each_score():
    paid = {"local": False, "right": 8, "of": 8, "wait_s": 0.1, "cost": 0.05}
    best, out = pick_model.pick({"paid": paid, "local": {**LOCAL_OK, "right": 7}}, must_run_locally=True)
    assert best == "local" and out["paid"].startswith("hard limit")


def test_a_model_below_the_quality_bar_is_out_also_when_it_is_free():
    best, out = pick_model.pick({"small": {**LOCAL_OK, "right": 6}, "large": {**LOCAL_OK, "wait_s": 0.4}}, bar=0.85)
    assert best == "large" and out["small"].startswith("quality")


def test_a_slow_model_is_out():
    best, out = pick_model.pick({"slow": {**LOCAL_OK, "wait_s": 3.0}}, max_wait=1.0)
    assert best is None and out["slow"].startswith("wait")


def test_the_cheapest_model_that_passes_wins_and_a_tie_goes_to_the_shorter_wait():
    paid = {"local": False, "right": 8, "of": 8, "wait_s": 0.1, "cost": 0.05}
    results = {"paid": paid, "large": {**LOCAL_OK, "wait_s": 0.25}, "small": {**LOCAL_OK, "wait_s": 0.12}}
    best, out = pick_model.pick(results, must_run_locally=False)
    assert best == "small" and out == {}


def test_the_numbers_in_the_file_give_a_pick():
    best, out = pick_model.pick(pick_model.RESULTS)
    assert best == "qwen3.5:9b" and set(out) == {"qwen3.5:4b", "claude-haiku-5-5"}
