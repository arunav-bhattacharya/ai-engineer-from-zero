"""The numbers of the film "Memory" (w08/chat_size.py). No model call."""
from pathlib import Path

from w08.chat_size import FOLD_AT, KEEP_LAST, chat, next_call


def test_the_same_limits_as_the_lab():
    source = (Path(__file__).parent.parent / "w08/memory.py").read_text()
    assert f"KEEP_LAST = {KEEP_LAST} " in source and f"KEEP_LAST + {FOLD_AT - KEEP_LAST}:" in source


def test_the_summary_grows_by_six_messages():
    assert [chat(n) for n in (10, 12, 14, 16, 18, 36, 40)] == [(0, 10), (6, 6), (6, 8), (6, 10), (12, 6), (30, 6), (30, 10)]


def test_one_call_never_gets_larger_than_twelve_blocks():
    assert next_call(40) == 1200 and next_call(12) == 800
    assert max(next_call(n) for n in range(0, 201, 2)) == 1200
