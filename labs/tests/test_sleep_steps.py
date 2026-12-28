"""The time lines of the film "Errors, HTTP and async" (pya/sleep_steps.py), with short waits."""
import asyncio

from pya.sleep_steps import bad, good, total


def test_the_async_sleep_overlaps_and_the_normal_one_does_not():
    assert asyncio.run(total(good, 3, 0.1)) < 0.25
    assert asyncio.run(total(bad, 3, 0.1)) >= 0.29
