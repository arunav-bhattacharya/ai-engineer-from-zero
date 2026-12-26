# src/billsum/client.py: send the summary over HTTP, with a timeout, retries and an idempotency key
import time

import httpx

from billsum.models import Summary

RETRY_STATUS = {429, 500, 502, 503, 504}


def post_summary(client: httpx.Client, url: str, summary: Summary, key: str,
                 attempts: int = 3, sleep=time.sleep) -> dict:
    """POST the summary and return the reply JSON. Retry timeouts, connection errors and 5xx.
    Never retry another 4xx. Every try sends the same Idempotency-Key, so the server can drop duplicates."""
    body = summary.model_dump(mode="json")               # Decimal becomes text, ready for JSON
    last = "no attempt"
    for attempt in range(1, attempts + 1):
        try:
            resp = client.post(url, json=body, headers={"Idempotency-Key": key})
        except httpx.TransportError as e:
            last = type(e).__name__
        else:
            if resp.status_code not in RETRY_STATUS:
                resp.raise_for_status()                  # a 400 or 404 raises here, with no retry
                return resp.json()
            last = f"HTTP {resp.status_code}"
        if attempt < attempts:
            sleep(0.2 * 2 ** (attempt - 1))              # 0.2 s, then 0.4 s
    raise RuntimeError(f"gave up after {attempts} attempts ({last})")
