# w11/batching_sim.py
# A toy GPU with 8 batch slots. Compare static and continuous batching.
# One "step" makes one token for every request in the batch.
import random, statistics

random.seed(7)
SLOTS = 8
lengths = [random.choice([10, 20, 40, 300]) for _ in range(40)]   # reply length in tokens

def static(lengths):
    """Take 8 requests, run until the longest one ends, then take the next 8."""
    clock, finish, busy = 0, [], 0
    for i in range(0, len(lengths), SLOTS):
        group = lengths[i:i + SLOTS]
        clock += max(group)                  # everyone waits for the slowest reply
        finish += [clock] * len(group)       # replies go back when the batch ends
        busy += sum(group)
    return clock, finish, busy

def continuous(lengths):
    """After every step, refill any free slot from the queue."""
    queue, running, clock, finish, busy = list(lengths), [], 0, [], 0
    while queue or running:
        while queue and len(running) < SLOTS:
            running.append(queue.pop(0))
        clock += 1
        busy += len(running)
        running = [left - 1 for left in running]
        finish += [clock] * running.count(0)
        running = [left for left in running if left > 0]
    return clock, finish, busy

for name, fn in [("static", static), ("continuous", continuous)]:
    steps, finish, busy = fn(lengths)
    print(f"{name:>10}: {steps:5d} steps, slots busy {100 * busy / (steps * SLOTS):3.0f}%, "
          f"mean finish {statistics.mean(finish):6.0f}, p95 finish {statistics.quantiles(finish, n=20)[-1]:6.0f}")
