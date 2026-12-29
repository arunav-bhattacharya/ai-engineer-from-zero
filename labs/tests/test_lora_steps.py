# tests/test_lora_steps.py
"""The hand calculations of LoRA. Run: uv run pytest tests/test_lora_steps.py -q"""
from w11.lora_steps import A, B, GRID, add, as_grid, dot, numbers_in, thin, through

TEXT = [1, 0, 1, 1]


def test_the_thin_way_repairs_one_output():
    assert through(GRID, TEXT) == [2, 3, 1, 4]
    assert dot(A, TEXT) == 2
    assert add(through(GRID, TEXT), thin(A, B, TEXT)) == [2, 7, 1, 4]


def test_no_pattern_no_change():
    assert thin(A, B, [0, 1, 0, 1]) == [0, 0, 0, 0]


def test_the_thin_way_is_a_change_of_the_grid():
    assert as_grid((A, B))[1] == [2, 0, 2, 0]
    assert through(as_grid((A, B)), TEXT) == thin(A, B, TEXT)


def test_two_changes_need_two_pairs():
    wanted = [[0, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 1, 0]]
    one = as_grid(([1, 0, 1, 0], [0, 2, 0, 1]))
    assert sum(x != w for r, s in zip(one, wanted) for x, w in zip(r, s)) == 2
    assert as_grid(([1, 0, 0, 0], [0, 2, 0, 0]), ([0, 0, 1, 0], [0, 0, 0, 1])) == wanted


def test_the_numbers_of_a_real_layer():
    assert numbers_in(4, 1) == (16, 8)
    assert numbers_in(4096, 8) == (16_777_216, 65_536)
