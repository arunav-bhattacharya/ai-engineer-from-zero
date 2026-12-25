# w03/sdk_retries.py: count the requests that the SDK sends for one call, with its default settings
#   uv run python w03/sdk_retries.py    # a fake server on your Mac: no model, no key, no cost (about 15 seconds)
import time

import anthropic

from w03 import fake_errors

ASK = [{"role": "user", "content": "hi"}]
server = fake_errors.start()
client = anthropic.Anthropic(base_url=server.url, api_key="fake")  # default: max_retries=2
print(f"default max_retries={client.max_retries}, default read timeout={client.timeout.read:.0f}s")

for mode in ("400", "401", "429", "spend-cap", "500", "529", "flaky"):
    server.count, server.times = 0, []
    start, result = time.perf_counter(), "a reply"
    try:
        client.messages.create(model=f"fake-{mode}", max_tokens=20, messages=ASK)
    except anthropic.APIStatusError as e:
        result = type(e).__name__
    waits = [f"{b - a:.1f}s" for a, b in zip(server.times, server.times[1:])]
    print(f"{mode:10} requests={server.count}  waits={waits}  total={time.perf_counter() - start:.1f}s  -> {result}")
