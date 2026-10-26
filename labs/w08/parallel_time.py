# w08/parallel_time.py: the three review checks one after another, then at the same time. (Ollama, free)
import time

from patterns import review, ask, CHECKS

REPLY = "Sure! I have waived your late fee, no problem at all."

start = time.perf_counter()
for system in CHECKS.values():          # one after another
    ask(REPLY, system)
one_by_one = time.perf_counter() - start

start = time.perf_counter()
review(REPLY)                           # three threads at once
at_once = time.perf_counter() - start
print(f"one by one: {one_by_one:.1f} s   at once: {at_once:.1f} s   model calls: {2 * len(CHECKS)}")
