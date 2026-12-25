# pya/retry_http.py: retry with backoff around an httpx call (pyd5). Start pya/fake_api.py first.
import time

import httpx

RETRY_STATUS = {429, 500, 502, 503, 504}       # worth another try later


def get_with_retry(client: httpx.Client, url: str, attempts: int = 4, base_delay: float = 0.2) -> httpx.Response:
    for attempt in range(1, attempts + 1):
        try:
            resp = client.get(url)
        except httpx.TransportError as e:      # timeouts and connection errors
            print(f"attempt {attempt}: {type(e).__name__}")
        else:
            if resp.status_code not in RETRY_STATUS:
                resp.raise_for_status()        # other 4xx: our mistake, so fail now
                return resp
            print(f"attempt {attempt}: HTTP {resp.status_code}")
        if attempt < attempts:
            time.sleep(base_delay * 2 ** (attempt - 1))    # 0.2 s, 0.4 s, 0.8 s
    raise RuntimeError(f"gave up after {attempts} attempts: {url}")


with httpx.Client(base_url="http://127.0.0.1:8765", timeout=2.0) as client:
    resp = get_with_retry(client, "/flaky")
    print("success:", resp.json())
