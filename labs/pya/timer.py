# pya/timer.py: use a context manager, then write your own (pyd5)
import time
from contextlib import contextmanager


@contextmanager
def timed(label: str):
    start = time.perf_counter()
    try:
        yield                      # the body of the with block runs here
    finally:
        ms = (time.perf_counter() - start) * 1000
        print(f"{label} took {ms:.0f} ms")


with timed("sleep"):
    time.sleep(0.2)

with open(__file__) as f:          # the file closes itself at the end of the block
    print("first line:", f.readline().strip())
print("closed?", f.closed)

try:
    with timed("failing block"):
        raise ValueError("boom")
except ValueError:
    print("the timer still printed, because of finally")
