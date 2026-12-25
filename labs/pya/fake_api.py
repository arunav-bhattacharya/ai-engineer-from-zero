# pya/fake_api.py: a tiny fake payments API on your own Mac, so the HTTP lessons run offline (pyd5, pyd7)
# Start it in a second Terminal tab and leave it running:   uv run python pya/fake_api.py
# Stop it with Ctrl+C. Standard library only; all data is fake.
#   GET  /status/P-1001          200 with a status, or 404 for an unknown id
#   GET  /slow?seconds=2         waits, then answers (for timeouts and async)
#   GET  /flaky                  503, 503, then 200, and again (for retries)
#   POST /summaries              201 with a new id; the same Idempotency-Key gives the same id
import json
import os
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

PORT = int(os.getenv("FAKE_API_PORT", "8765"))
STATUSES = {"P-1001": "settled", "P-1002": "pending", "P-1003": "failed"}
state = {"flaky_calls": 0, "next_summary": 1, "seen_keys": {}}
lock = threading.Lock()


class Handler(BaseHTTPRequestHandler):
    def send_json(self, code: int, body: dict) -> None:
        data = json.dumps(body).encode()
        try:
            self.send_response(code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):   # the client gave up (a timeout), so skip it
            pass

    def do_GET(self) -> None:
        url = urlparse(self.path)
        if url.path.startswith("/status/"):
            pid = url.path.removeprefix("/status/")
            if pid in STATUSES:
                self.send_json(200, {"payment_id": pid, "status": STATUSES[pid]})
            else:
                self.send_json(404, {"error": "unknown payment", "payment_id": pid})
        elif url.path == "/slow":
            seconds = float(parse_qs(url.query).get("seconds", ["1"])[0])
            time.sleep(seconds)
            self.send_json(200, {"slept": seconds})
        elif url.path == "/flaky":
            with lock:
                state["flaky_calls"] += 1
                n = state["flaky_calls"]
            if n % 3:                                     # calls 1 and 2 fail, call 3 works, and so on
                self.send_json(503, {"error": "busy, try again", "call": n})
            else:
                self.send_json(200, {"ok": True, "call": n})
        else:
            self.send_json(404, {"error": "no such path"})

    def do_POST(self) -> None:
        if urlparse(self.path).path != "/summaries":
            return self.send_json(404, {"error": "no such path"})
        length = int(self.headers.get("Content-Length", "0"))
        try:
            body = json.loads(self.rfile.read(length) or b"null")
        except json.JSONDecodeError:
            return self.send_json(400, {"error": "body is not JSON"})
        if not isinstance(body, dict):
            return self.send_json(400, {"error": "body must be a JSON object"})
        key = self.headers.get("Idempotency-Key")
        with lock:
            if key and key in state["seen_keys"]:         # a retry of a request we already handled
                return self.send_json(200, {"id": state["seen_keys"][key], "duplicate": True})
            new_id = f"S-{state['next_summary']:04d}"
            state["next_summary"] += 1
            if key:
                state["seen_keys"][key] = new_id
        self.send_json(201, {"id": new_id, "duplicate": False, "fields": len(body)})

    def log_message(self, fmt: str, *args) -> None:       # one short line per request
        print(f"{self.command} {self.path} -> {args[1]}", flush=True)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"fake API on http://127.0.0.1:{PORT} (Ctrl+C to stop)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")
