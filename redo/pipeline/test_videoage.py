#!/usr/bin/env python3
"""Short tests for videoage.py. Run: python3 redo/pipeline/test_videoage.py   (or pytest on this file)"""
import pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import videoage as V  # noqa: E402

OLD = V.words("A token is a small chunk of text. The model reads tokens and not letters, so a long word can be three tokens.")


def test_small_edit_is_not_a_rewrite():
    assert V.agreement(OLD, [V.words("A token is a small chunk of text. The model reads tokens, not letters, so one long word can be three tokens.")]) > 0.8


def test_rewrite_counts():
    assert V.agreement(OLD, [V.words("Run the script. It prints one number for each line. That number is the count that your provider bills.")]) < V.SAME


def test_a_part_that_moved():
    assert V.agreement(OLD, [V.words("Another part, about cost."), OLD]) == 1.0


def test_code_does_not_count():
    assert V.words("One.\n```\nx = 1\n```\nTwo.") == ["one", "two"]


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn(); print("ok", name)
