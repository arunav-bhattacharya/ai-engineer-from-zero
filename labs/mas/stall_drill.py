# mas/stall_drill.py
"""A worker that stalls: what time limits, retries and an idempotency key change. Offline, on a fake clock.
Run from the repo root: uv run python mas/stall_drill.py

The billing worker gets six tickets. It answers in time, fails once and then works, finishes a payment
but answers too late, or never answers. Three policies run the same six tickets. Times are EXAMPLES.
"""
CLIENT_GIVES_UP = 30.0   # seconds: the user closes the chat (no time limit of our own)
LIMIT = 2.5              # seconds: our time limit for one worker call
# (ticket, how the worker behaves: list of (seconds, result) for each try; None means it never answers)
TICKETS = [
    ("look up bill B-7", [(1.2, "ok")]),
    ("look up payment P-3", [(0.9, "ok")]),
    ("pay bill B-7 (approved)", [(4.0, "paid"), (1.0, "paid")]),   # the first try pays, but answers after the limit
    ("look up bill B-9", [(None, None), (None, None), (None, None)]),   # stalls every time
    ("look up payment P-5", [(0.3, "error"), (1.1, "ok")]),         # fails fast once, then works
    ("look up bill B-2", [(1.0, "ok")]),
]
POLICIES = {   # name: (time limit, retries after the first try, idempotency key, honest message when all tries fail)
    "no limit": (None, 0, False, False),
    "limit + 2 retries": (LIMIT, 2, False, False),
    "limit + 1 retry + key": (LIMIT, 1, True, True),
}


def run(policy):
    limit, retries, key, honest = POLICIES[policy]
    done = dup = calls = honest_fail = 0
    worst = 0.0
    for name, tries in TICKETS:
        clock, payments, result = 0.0, 0, None
        for attempt in range(retries + 1):
            secs, res = tries[min(attempt, len(tries) - 1)]
            calls += 1
            if res == "paid" and (not key or payments == 0):
                payments += 1            # the worker acts even when we stop waiting
            if secs is None or (limit and secs > limit):
                clock += limit if limit else CLIENT_GIVES_UP
                if not limit:
                    break                # no limit: we wait until the user gives up
                continue                 # timed out: try again
            clock += secs
            if res == "error":
                continue
            result = res
            break
        dup += max(0, payments - 1)
        worst = max(worst, clock)
        if result:
            done += 1
        elif honest:
            honest_fail += 1             # "I did not finish this. A person will check it."
    return {"done": done, "dup": dup, "calls": calls, "worst": worst, "honest": honest_fail}


if __name__ == "__main__":
    print(f"{len(TICKETS)} tickets, one worker that is slow, fails once and stalls; time limit {LIMIT} s\n")
    print(f"{'policy':22} {'done':>5} {'double payments':>16} {'worker calls':>13} {'worst wait (s)':>15} {'honest failures':>16}")
    for p in POLICIES:
        r = run(p)
        print(f"{p:22} {r['done']:>3}/{len(TICKETS)} {r['dup']:>16} {r['calls']:>13} {r['worst']:>15.1f} {r['honest']:>16}")
