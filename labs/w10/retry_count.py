# w10/retry_count.py: count how many model calls one request makes when the model API stays busy (529).
# A fake API on your Mac answers each call, so no key and no paid call. The outer loop stands in for the
# activity retries of Temporal (Durable agents with Temporal), which come on top of the SDK's own retries.
# Run from the repo root: uv run python w10/retry_count.py
import json
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import anthropic

HITS = []


class Busy(BaseHTTPRequestHandler):
    def do_POST(self):
        self.rfile.read(int(self.headers.get("content-length", 0)))
        HITS.append(time.perf_counter())
        body = json.dumps({"type": "error", "error": {"type": "overloaded_error", "message": "Overloaded"}}).encode()
        self.send_response(529)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


def start(port=0):
    server = ThreadingHTTPServer(("127.0.0.1", port), Busy)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def count(url, max_retries=None, outer_attempts=1):
    """Return the model calls that one request made: SDK attempts times outer attempts."""
    HITS.clear()
    extra = {} if max_retries is None else {"max_retries": max_retries}
    client = anthropic.Anthropic(base_url=url, api_key="fake-key-for-a-fake-api", **extra)
    for _ in range(outer_attempts):
        try:
            client.messages.create(model="any", max_tokens=8, messages=[{"role": "user", "content": "hi"}])
        except anthropic.APIStatusError:
            pass
    return len(HITS)


if __name__ == "__main__":
    server = start()
    url = f"http://127.0.0.1:{server.server_port}"
    for label, retries, outer in [("SDK default, no outer retry", None, 1), ("SDK max_retries=0", 0, 1),
                                  ("SDK default, 5 outer attempts", None, 5), ("max_retries=0, 5 outer attempts", 0, 5)]:
        t0 = time.perf_counter()
        print(f"{label:34} {count(url, retries, outer):3} model calls  {time.perf_counter() - t0:4.1f} s")
    server.shutdown()
