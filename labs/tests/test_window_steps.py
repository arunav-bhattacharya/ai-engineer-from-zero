# tests/test_window_steps.py: the numbers of w02/window_steps.py (no model, no key)
from w02.window_steps import BYTES_PER_TOKEN, call, first_too_long, memory_gb, together


def test_the_chat_grows_by_the_same_amount():
    assert [call(n) for n in (1, 2, 3, 4)] == [560, 870, 1180, 1490]
    assert together(4) == 4100
    assert call(20) == 6450 and together(20) == 70100


def test_the_first_call_that_does_not_fit():
    assert first_too_long(4096) == 13
    assert call(12) == 3970 and call(13) == 4280


def test_memory_grows_with_the_window():
    assert BYTES_PER_TOKEN == 128 * 1024
    assert memory_gb(4096) == 0.5
    assert memory_gb(32 * 4096) == 16
