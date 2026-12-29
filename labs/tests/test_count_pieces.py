"""The numbers of the film "What MCP is" (w09/count_pieces.py)."""
from w09.count_pieces import with_mcp, without_mcp


def test_multiply_without_and_add_with_mcp():
    pairs = [(3, 3), (1, 3), (3, 10)]
    assert [without_mcp(*p) for p in pairs] == [9, 3, 30]
    assert [with_mcp(*p) for p in pairs] == [6, 4, 13]
