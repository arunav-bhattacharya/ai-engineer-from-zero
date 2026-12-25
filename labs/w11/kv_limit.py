# w11/kv_limit.py: who waits for a place in the KV cache? A small scheduler with blocks, no GPU and no model.
# Run: uv run python w11/kv_limit.py            (40 customers)
#      uv run python w11/kv_limit.py 120        (more customers than the cache can hold)
import math
import random
import sys

BLOCK, POOL = 16, 99_182 // 16          # tokens in a block, blocks in the cache (the 70B example)
USERS = int(sys.argv[1]) if len(sys.argv) > 1 else 40


def run(limit, reserve=0, steps=4000):
    """Each step writes one token for each running request. A customer asks again after each answer."""
    rng = random.Random(0)
    new = lambda: {"now": rng.randint(900, 1500), "left": rng.randint(100, 700), "since": 0}
    blocks = lambda r: math.ceil(max(r["now"], reserve) / BLOCK)
    waiting, running = [new() for _ in range(USERS)], []
    use, waits, paused, done = [], [], 0, 0
    for step in range(steps):
        while waiting and len(running) < limit and sum(map(blocks, running)) + blocks(waiting[0]) <= POOL:
            r = waiting.pop(0)
            waits.append(step - r["since"])
            running.append(r)
        for r in running:
            r["now"] += 1
            r["left"] -= 1
        while sum(map(blocks, running)) > POOL:      # no free block: pause the newest request
            r = running.pop()
            r["since"] = step
            waiting.insert(0, r)
            paused += 1
        for r in [r for r in running if r["left"] <= 0]:
            running.remove(r)
            done += 1
            waiting.append(new() | {"since": step})
        use.append(sum(map(blocks, running)) / POOL)
    return len(running), sum(use) / steps, sum(waits) / len(waits), done, paused


print(f"{USERS} customers, cache of {POOL:,} blocks")
for name, limit, reserve in [("reserve 8,192 each", 999, 8192), ("blocks, limit 12", 12, 0),
                             ("blocks, limit 40", 40, 0), ("blocks, limit 256", 256, 0)]:
    n, use, wait, done, paused = run(limit, reserve)
    print(f"{name:20} running {n:3}  cache in use {use:4.0%}  mean wait {wait:4.0f} steps  answers {done:4}  paused {paused}")
