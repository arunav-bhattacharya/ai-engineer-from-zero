# tests/test_trace_tree.py: the trees of w10/trace_tree.py (no model)
from w10.trace_tree import LINES, one_trace, tree


def test_the_trace_id_keeps_two_customers_apart():
    assert len(one_trace(LINES, 41)) == len(one_trace(LINES, 52)) == 4


def test_the_parent_gives_the_place():
    assert tree(one_trace(LINES, 41)) == ["1 answer", "   2 write the question again", "   3 search", "   4 write the reply"]


def test_a_function_inside_the_search_stands_under_it():
    rows = tree(one_trace(LINES, 41) + [(41, 5, 3, "read a file")])
    assert rows[2:4] == ["   3 search", "      5 read a file"]
