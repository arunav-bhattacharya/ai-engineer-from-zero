# tests/test_quant_steps.py
"""The hand calculations of quantization. Run: uv run pytest tests/test_quant_steps.py -q"""
import pytest

from w11.quant_steps import WEIGHTS, bytes_per_token, chat_gb, quantize, reads_per_second


def test_one_large_weight_makes_the_step_large():
    assert quantize(WEIGHTS)[1] == [3, -7, 1, 6]
    step, small = quantize(WEIGHTS + [3.1])
    assert step == pytest.approx(0.44, abs=0.005)
    assert small == [0, -1, 0, 1, 7]


def test_the_memory_of_the_chat():
    assert bytes_per_token() == 131_072
    assert chat_gb(4_096) == pytest.approx(0.5, abs=0.05)
    assert chat_gb(32_768) == pytest.approx(4.3, abs=0.05)


def test_the_memory_sets_the_speed():
    assert reads_per_second(480, 16) == 30
    assert reads_per_second(480, 5) == 96
