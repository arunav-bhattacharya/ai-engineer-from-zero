# tests/test_layer_steps.py: what w13/layer_steps.py shows
from w13.layer_steps import STEPS, a_stranger_finds, build, the_app_sees


def test_a_deleted_key_is_still_in_its_layer():
    image = build(STEPS)
    assert "key.txt" not in the_app_sees(image)
    assert a_stranger_finds(image, "key.txt") == [(2, "sk-EXAMPLE")]


def test_a_key_that_no_step_copies_is_in_no_layer():
    assert a_stranger_finds(build([STEPS[0]]), "key.txt") == []
