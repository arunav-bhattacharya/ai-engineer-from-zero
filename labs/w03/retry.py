# w03/retry.py: sort the error, use retry-after, back off with jitter, then fall back
#   uv run python w03/retry.py              # the local model: the first try gives the answer
#   uv run python w03/retry.py flaky        # a fake server: 529 two times, then a reply
#   uv run python w03/retry.py 429          # a rate limit with retry-after: 2
#   uv run python w03/retry.py spend-cap    # a 429 that does not clear
#   uv run python w03/retry.py 401          # an error that you fix
#   uv run python w03/retry.py down         # no server: retries, then the fallback
# No key, no cost. With LLM_PROVIDER=claude and no mode, the loop calls the paid API: your choice.
import random
import sys
import time

import anthropic

import llm
from llm import chat

MAX_TRIES = 4
BASE_DELAY = 1.0   # seconds; the backoff doubles after each try
MAX_DELAY = 30.0

RETRYABLE = (
    anthropic.RateLimitError,       # 429 (but not the spend cap: see below)
    anthropic.OverloadedError,      # 529: its own class, NOT a kind of InternalServerError
    anthropic.InternalServerError,  # 500 and each other 5xx
    anthropic.APIConnectionError,   # network trouble; APITimeoutError is a subclass
)


def is_spend_cap(err):
    """A spend-cap 429 has no retry-after, and it fails until access comes back."""
    body = err.body if isinstance(err.body, dict) else {}
    details = body.get("error", {}).get("details") or {}
    return details.get("error_code") == "enforced_spend_limit_reached"


def wait_time(attempt, err):
    try:  # the server can say exactly how long to wait
        return float(err.response.headers["retry-after"])
    except (AttributeError, KeyError, TypeError, ValueError):
        backoff = min(MAX_DELAY, BASE_DELAY * 2 ** (attempt - 1))
        return random.uniform(0, backoff)  # full jitter: a random time from 0 to the backoff


def ask(messages, client, model, **extras):
    for attempt in range(1, MAX_TRIES + 1):
        try:
            resp = client.messages.create(model=model, max_tokens=1024, messages=messages, **extras)
            return "".join(b.text for b in resp.content if b.type == "text")
        except anthropic.RateLimitError as e:
            if is_spend_cap(e):  # like a card at its credit limit: stop, and tell a person
                print(f"spend cap, no retry (request_id={e.request_id})")
                raise
            last = e
        except RETRYABLE as e:
            last = e
        except anthropic.APIStatusError as e:  # 400, 401, 403, 404, 413: correct the request
            print(f"not retryable: {e.status_code} request_id={e.request_id}")
            raise
        if attempt < MAX_TRIES:
            delay = wait_time(attempt, last)
            print(f"attempt {attempt}: {type(last).__name__}, wait {delay:.1f}s")
            time.sleep(delay)
    print(f"attempt {MAX_TRIES}: {type(last).__name__}. Fallback to the local model")
    return chat(messages, provider="ollama")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "model"
    # The SDK retries are off (max_retries=0), so that this loop is the one layer that retries.
    if mode == "model":
        client = llm.claude_client().with_options(timeout=20.0, max_retries=0)
        model, extras = llm.claude_model(), llm.claude_extras()
    else:
        from w03 import fake_errors
        url = "http://127.0.0.1:9" if mode == "down" else fake_errors.start().url
        client = anthropic.Anthropic(base_url=url, api_key="fake", timeout=20.0, max_retries=0)
        model, extras = f"fake-{mode}", {}
    print(ask([{"role": "user", "content": "Give one tip for API rate limits, in one sentence."}], client, model, **extras))
