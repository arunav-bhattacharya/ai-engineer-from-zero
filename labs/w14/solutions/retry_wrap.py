# w14/solutions/retry_wrap.py: a model answer for Drill 1. Try the drill before you read it.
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
    for n in range(1, attempts + 1):
        try:
            return fn()
        except RetryableError as e:          # anything else (FatalError, bugs) goes straight up
            if n == attempts:
                raise
            wait = min(cap, base * 2 ** (n - 1)) * rand()       # full jitter
            sleep(max(wait, e.retry_after or 0))                 # never sooner than the server asked
