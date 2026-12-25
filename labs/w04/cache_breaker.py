# w04/cache_breaker.py
# A prompt cache reuses only an identical start. How much of two calls' prompts is identical?
import os
from w04.context_builder import RULES


def build(stamp_first, stamp):
    line = f"Current time: {stamp}"
    return f"{line}\n{RULES}" if stamp_first else f"{RULES}\n{line}"


for stamp_first in (True, False):
    a, b = build(stamp_first, "09:00:01"), build(stamp_first, "09:00:02")  # two calls, one second apart
    shared = len(os.path.commonprefix([a, b]))
    print(f"timestamp {'first' if stamp_first else 'last '}: {shared:3} of {len(a)} characters identical")
