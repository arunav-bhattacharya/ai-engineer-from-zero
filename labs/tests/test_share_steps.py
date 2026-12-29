"""The numbers of the film "Context engineering" (w04/share_steps.py). No model call."""
from w04.share_steps import shares, used_again


def test_more_useless_tokens_make_the_share_small():
    part, total = shares([3, 0, 0, 0, 0])
    assert total == 24 and round(part[0], 2) == 0.83
    part, total = shares([3] + [0] * 400)
    assert total == 420 and round(part[0], 2) == 0.05


def test_two_equal_lines_get_one_half_each():
    assert shares([3, 3]) == ([0.5, 0.5], 40)


def test_the_server_can_use_only_the_same_start():
    rules = list(range(480))
    assert used_again(rules + ["a"] * 20, rules + ["b"] * 20) == 480
    assert used_again(["9:00"] + rules, ["9:01"] + rules) == 0
