# w03/retry.py: classify errors, honor retry-after, back off with jitter, then fall back
import random
import time
import anthropic
from llm import chat

MODEL = "claude-haiku-5-5"
MAX_TRIES = 4
BASE_DELAY = 1.0   # seconds; doubles on each try
MAX_DELAY = 30.0
# SDK retries are off so you can watch your own loop. In real code, keep ONE retry layer.
client = anthropic.Anthropic(timeout=20.0, max_retries=0)

RETRYABLE = (
    anthropic.RateLimitError,       # 429 (except the spend cap, checked below)
    anthropic.OverloadedError,      # 529: its own class, NOT a kind of InternalServerError
    anthropic.InternalServerError,  # 500, 503 and other 5xx
    anthropic.APIConnectionError,   # network trouble; APITimeoutError is a subclass
)


def is_spend_cap(err):
    """A spend-cap 429 has no retry-after and keeps failing until access resumes."""
    body = err.body if isinstance(err.body, dict) else {}
    details = body.get("error", {}).get("details") or {}
    return details.get("error_code") == "enforced_spend_limit_reached"


def wait_time(attempt, err):
    try:  # the server may say exactly how long to wait
        return float(err.response.headers["retry-after"])
    except (AttributeError, KeyError, TypeError, ValueError):
        backoff = min(MAX_DELAY, BASE_DELAY * 2 ** (attempt - 1))
        return random.uniform(0, backoff)  # "full jitter": anywhere from 0 to the backoff


def ask(messages):
    for attempt in range(1, MAX_TRIES + 1):
        try:
            resp = client.messages.create(model=MODEL, max_tokens=1024, messages=messages)
            return "".join(b.text for b in resp.content if b.type == "text")
        except anthropic.RateLimitError as e:
            if is_spend_cap(e):  # like a card at its credit limit: stop and alert a human
                print(f"spend cap reached, not retrying (request_id={e.request_id})")
                raise
            last = e
        except RETRYABLE as e:
            last = e
        except anthropic.APIStatusError as e:  # 400, 401, 403, 404, 413: fix the request instead
            print(f"not retryable: {e.status_code} request_id={e.request_id}")
            raise
        if attempt < MAX_TRIES:
            delay = wait_time(attempt, last)
            print(f"attempt {attempt}: {type(last).__name__}, waiting {delay:.1f}s")
            time.sleep(delay)
    print("Claude kept failing, falling back to the local model")
    return chat(messages, provider="ollama")


print(ask([{"role": "user", "content": "Give one tip for handling API rate limits."}]))
