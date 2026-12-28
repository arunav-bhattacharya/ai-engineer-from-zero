# tests/test_cache_and_tiles.py: the numbers of w11/cache_and_tiles.py
import pytest

from w11.cache_and_tiles import (FREE_BYTES, SCORES, VALUES, bytes_per_token, each_alone, full, note,
                                 tokens_calculated, with_a_note)


def test_the_store_saves_the_old_tokens():
    assert [tokens_calculated(3, 3, k) for k in (False, True)] == [12, 5]
    assert [tokens_calculated(1_000, 100, k) for k in (False, True)] == [104_950, 1_099]


def test_one_token():
    assert bytes_per_token() == 327_680
    assert FREE_BYTES / bytes_per_token() == pytest.approx(99_182, abs=1)


def test_the_note_gives_the_same_result():
    assert [round(x) for x in note(SCORES, VALUES)] == [23, 21]
    parts, middle = each_alone(SCORES, VALUES)
    assert [round(p, 2) for p in parts] == [0.95, 0.5] and round(middle, 2) == 0.73
    assert with_a_note(SCORES, VALUES) == pytest.approx(full(SCORES, VALUES)) == pytest.approx(0.91, abs=0.005)
