# w14/drills/retry_wrap.py
"""Drill 1 (8 minutes): a retry wrapper for model calls.

Write call_with_retry(fn, attempts=4, base=0.5, cap=8.0, sleep=time.sleep, rand=random.random):
1. Call fn() and return its value as soon as one call succeeds.
2. Retry only RetryableError (429, 529, 5xx). Raise any other error at once, with no retry.
3. Make at most `attempts` calls in total. After the last failure, raise that last error.
4. Before retry n (n = 1, 2, 3...), wait min(cap, base * 2 ** (n - 1)) * rand()  ("full jitter").
5. If the error has a retry_after value (seconds), wait at least that long.
Call sleep(seconds) to wait, so the tests can record the waits instead of sleeping.
Tests: uv run pytest w14/drills -k retry
"""
import random
import time


class RetryableError(Exception):
    def __init__(self, status, retry_after=None):
        super().__init__(f"HTTP {status}")
        self.status, self.retry_after = status, retry_after


class FatalError(Exception):
    def __init__(self, status):
        super().__init__(f"HTTP {status}")
        self.status = status


def call_with_retry(fn, attempts=4, base=0.5, cap=8.0, sleep=time.sleep, rand=random.random):
    raise NotImplementedError("your code here")
