# w03/stacked_retries.py: tries multiply when more than one layer retries
#   uv run python w03/stacked_retries.py        # three layers of 3 tries (about 12 seconds)
#   uv run python w03/stacked_retries.py one    # only the SDK retries
# A fake server on your Mac that is overloaded: no model, no key, no cost.
import sys
import time

import anthropic

from w03 import fake_errors

LOOP_TRIES, WORKFLOW_TRIES = (1, 1) if "one" in sys.argv else (3, 3)
server = fake_errors.start()
client = anthropic.Anthropic(base_url=server.url, api_key="fake")  # layer 1, the SDK: 1 request and 2 retries


def sdk_call():
    return client.messages.create(model="fake-529", max_tokens=20, messages=[{"role": "user", "content": "hi"}])


def with_retries(fn, tries):
    def wrapped():
        for attempt in range(1, tries + 1):
            try:
                return fn()
            except anthropic.APIStatusError:
                if attempt == tries:
                    raise
    return wrapped


loop = with_retries(sdk_call, LOOP_TRIES)       # layer 2: your own retry loop
workflow = with_retries(loop, WORKFLOW_TRIES)   # layer 3: the retry policy of a workflow engine
start = time.perf_counter()
try:
    workflow()
except anthropic.APIStatusError:
    print(f"one user request -> {server.count} requests to the server, in {time.perf_counter() - start:.1f}s")
