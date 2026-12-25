# src/billsum/client.py (starter, pyd7): copy into pya/billsum/src/billsum/, then type the body.
import time

import httpx

from billsum.models import Summary


def post_summary(client: httpx.Client, url: str, summary: Summary, key: str,
                 attempts: int = 3, sleep=time.sleep) -> dict:
    """POST summary.model_dump(mode="json") to url with the header Idempotency-Key: key. Return resp.json().
    Retry httpx.TransportError and 429, 500, 502, 503, 504, waiting sleep(0.2) then sleep(0.4).
    Any other 4xx: raise_for_status at once. After the last failed try raise
    RuntimeError("gave up after 3 attempts (...)")."""
    raise NotImplementedError
