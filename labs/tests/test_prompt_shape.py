"""The shape check of w04/samples.py. No model call."""
from w04.samples import shape_ok

GOOD = "Issue: Autopay ran twice.\nAmount: $58.00\nReference: unknown\nDeadline: unknown"


def test_four_labeled_lines_pass():
    assert shape_ok(GOOD)
    assert shape_ok("\n" + GOOD.replace("\n", "\n\n") + "\n")   # empty lines do not count


def test_an_extra_line_fails():
    assert not shape_ok(GOOD + "\nNote for the engineer: the money left the bank.")


def test_a_changed_label_or_order_fails():
    assert not shape_ok(GOOD.replace("Issue:", "The issue:"))
    assert not shape_ok("Amount: $58.00\nIssue: Autopay ran twice.\nReference: unknown\nDeadline: unknown")


def test_a_paragraph_fails():
    assert not shape_ok("The customer says that autopay ran twice for $58.00.")
