# w03/token_bucket.py: a burst gets a 429 where the same number of requests at a steady rate does not
#   uv run python w03/token_bucket.py    # no model call
RATE, CAPACITY = 1.0, 5  # example numbers: the bucket gets 1 request back each second and holds 5 at most


def allowed(arrivals):
    tokens, last, ok = CAPACITY, 0.0, 0
    for t in arrivals:
        tokens = min(CAPACITY, tokens + (t - last) * RATE)  # refill for the time after the last request
        last = t
        if tokens >= 1:
            tokens -= 1
            ok += 1
    return ok


burst = [i * 2 / 30 for i in range(30)]  # 30 requests in 2 seconds
steady = [i * 2.0 for i in range(30)]    # 30 requests in 60 seconds
print(f"burst:  {allowed(burst)} of 30 allowed")
print(f"steady: {allowed(steady)} of 30 allowed")
