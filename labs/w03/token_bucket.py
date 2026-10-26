# w03/token_bucket.py: why a burst trips a limit that the same average never would (no model call)
RATE, CAPACITY = 1.0, 5  # example numbers: refills 1 request per second, holds at most 5


def allowed(arrivals):
    tokens, last, ok = CAPACITY, 0.0, 0
    for t in arrivals:
        tokens = min(CAPACITY, tokens + (t - last) * RATE)  # refill for the time since the last request
        last = t
        if tokens >= 1:
            tokens -= 1
            ok += 1
    return ok


burst = [i * 2 / 30 for i in range(30)]  # 30 requests inside 2 seconds
steady = [i * 2.0 for i in range(30)]    # 30 requests spread over 60 seconds
print(f"burst:  {allowed(burst)} of 30 allowed")
print(f"steady: {allowed(steady)} of 30 allowed")
