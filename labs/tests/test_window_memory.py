# tests/test_window_memory.py: the numbers of w11/window_memory.py; w11/long_context_kv.py prints the same memory
import pytest

from w11.window_memory import arrives, layer_mb, model_mb, reach, shares


def test_the_global_layers_hold_the_memory():
    assert (layer_mb(131_072), layer_mb(1_024)) == (512, 4)
    assert (model_mb(131_072), model_mb(131_072, 34, 0), model_mb(131_072, 6, 28)) == (2_676, 17_408, 3_184)


def test_a_fact_gets_weaker():
    assert (reach(4, 3), reach(4, 5)) == (9, 15)
    assert arrives(4, 3) == pytest.approx(0.016, abs=0.001)


def test_the_first_token_takes_what_nobody_needs():
    assert [round(s, 2) for s in shares([3, 0, 0, 0, 0])] == [0.83, 0.04, 0.04, 0.04, 0.04]
    assert shares([0, 0, 0, 0]) == [0.25] * 4
