# w03/stacked_retries.py: tries multiply when several layers retry (no model call)
calls = 0


def provider():  # a provider in the middle of an outage: every call fails
    global calls
    calls += 1
    raise ConnectionError("provider is down")


def with_retries(fn, tries):
    def wrapped():
        for attempt in range(1, tries + 1):
            try:
                return fn()
            except ConnectionError:
                if attempt == tries:
                    raise
    return wrapped


sdk = with_retries(provider, 3)     # the SDK: 1 call plus 2 retries
loop = with_retries(sdk, 3)         # your own retry loop
temporal = with_retries(loop, 3)    # a Temporal retry policy
try:
    temporal()
except ConnectionError:
    print(f"one user request -> {calls} calls to the provider")
