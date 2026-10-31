# pya/exercises/test_ex4.py: checks for exercise set 4 (pyd4). Run: uv run pytest pya/exercises/test_ex4.py -q
import ex4
import pytest


def test_get_str():
    assert ex4.get_str({"A": "x"}, "A", "d") == "x"
    assert ex4.get_str({}, "A", "d") == "d"


def test_get_float():
    assert ex4.get_float({"T": "2.5"}, "T", 5.0) == 2.5
    assert ex4.get_float({}, "T", 5.0) == 5.0


def test_get_float_bad_text():
    with pytest.raises(ValueError, match="PAYMENTS_TIMEOUT must be a number, got 'abc'") as info:
        ex4.get_float({"PAYMENTS_TIMEOUT": "abc"}, "PAYMENTS_TIMEOUT", 5.0)
    assert isinstance(info.value.__cause__, ValueError)        # chained with `from e`


@pytest.mark.parametrize("raw, want", [("1", True), ("TRUE", True), ("yes", True), ("On", True),
                                       ("0", False), ("false", False), ("", False)])
def test_get_bool(raw, want):
    assert ex4.get_bool({"DEBUG": raw}, "DEBUG") is want


def test_get_bool_default():
    assert ex4.get_bool({}, "DEBUG") is False
    assert ex4.get_bool({}, "DEBUG", default=True) is True


def test_load_settings():
    assert ex4.load_settings({}) == ex4.Settings("http://127.0.0.1:8765", 5.0, False)
    env = {"PAYMENTS_API_URL": "http://127.0.0.1:9000", "PAYMENTS_TIMEOUT": "2.5", "DEBUG": "true"}
    assert ex4.load_settings(env) == ex4.Settings("http://127.0.0.1:9000", 2.5, True)
