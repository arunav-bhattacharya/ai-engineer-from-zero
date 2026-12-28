# tests/test_block_steps.py
"""The hand calculations of the decoder block. Run: uv run pytest tests/test_block_steps.py -q"""
import pytest

from w02.block_steps import OWN, add, attention, event, match, norm, size, softmax, turn

ROWS = list(OWN.values())


def test_declined_takes_most_from_card():
    assert softmax([3, 0, 0]) == pytest.approx([0.91, 0.045, 0.045], abs=0.005)
    assert attention(ROWS)[2] == pytest.approx([0.91, 0.045, 0], abs=0.005)


def test_add_keeps_the_action_and_replace_loses_it():
    mix = attention(ROWS)[2]
    assert mix[1] < 0.05
    assert add(ROWS[2], mix) == pytest.approx([0.91, 1.05, 0], abs=0.01)


def test_the_first_word_doubles_in_each_block():
    rows = ROWS
    for expected in (2, 4, 8):
        rows = [add(r, m) for r, m in zip(rows, attention(rows))]
        assert rows[0][0] == expected


def test_large_scores_leave_nothing_for_the_others():
    assert softmax([1, 0]) == pytest.approx([0.73, 0.27], abs=0.005)
    assert softmax([100, 0])[1] < 1e-40


def test_norm_takes_only_the_size_away():
    assert (size([1, 7]), size([10, 70])) == (5, 50)
    assert norm([1, 7]) == pytest.approx([0.2, 1.4])
    assert norm([10, 70]) == pytest.approx([0.2, 1.4])


def test_event_needs_both_facts():
    assert [event(0, 0), event(1, 0), event(0, 1), event(1, 1)] == [0, 0, 0, 1]


def test_only_the_distance_counts():
    score = lambda a, b: match(turn(a), turn(b))
    assert score(5, 3) == pytest.approx(0.94, abs=0.005)
    assert score(105, 103) == pytest.approx(score(5, 3))
    assert score(205, 203) == pytest.approx(score(5, 3))
    assert score(5, 1) == pytest.approx(0.77, abs=0.005)
    assert score(37, 1) == pytest.approx(1)
