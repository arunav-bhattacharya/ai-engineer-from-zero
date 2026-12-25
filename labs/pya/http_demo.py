# pya/http_demo.py: plain HTTP calls with httpx (pyd5). Start pya/fake_api.py first.
import httpx

BASE = "http://127.0.0.1:8765"

resp = httpx.get(f"{BASE}/status/P-1001", timeout=2.0)       # one quick call
print(resp.status_code, resp.json())

with httpx.Client(base_url=BASE, timeout=2.0) as client:     # one client, many calls
    resp = client.get("/status/P-9999")
    print(resp.status_code, resp.json())
    try:
        resp.raise_for_status()                              # 4xx or 5xx becomes an exception
    except httpx.HTTPStatusError as e:
        print("HTTPStatusError:", e.response.status_code)

    try:
        client.get("/slow", params={"seconds": 3}, timeout=1.0)
    except httpx.TimeoutException as e:
        print("timed out:", type(e).__name__)
