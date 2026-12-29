# tests/test_fit_steps.py: the numbers of w11/fit_steps.py
from w11.fit_steps import bytes_per_token_and_layer, customer_mb, customers, free_mb, layer_mb


def test_one_customer():
    assert bytes_per_token_and_layer() == 4_096
    assert (layer_mb(32_768), layer_mb(1_024)) == (128, 4)
    assert (customer_mb(32_768, False), customer_mb(32_768)) == (4_352, 756)


def test_how_many_fit():
    assert round(free_mb(), -2) == 14_700
    assert (customers(32_768, False), customers(32_768)) == (3, 19)
    assert customers(16_384, False) == 6
