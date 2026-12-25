# w03/pay_twice.py: a payment service whose first reply comes too late, and three ways to try again
#   uv run python w03/pay_twice.py    # a small server on your Mac: no key, no cost, no real money (about 10 seconds)
import json
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import httpx

PAYMENTS, SAVED = [], {}  # the payments that happened; idempotency key -> the saved reply


class Service(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        bill = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        key = self.headers.get("Idempotency-Key")
        first = not PAYMENTS
        if key is None or key not in SAVED:  # a new key, or no key: move the money
            PAYMENTS.append(bill)
            SAVED[key] = {"payment": f"pay_{len(PAYMENTS)}", "usd": bill["usd"]}
        data = json.dumps(SAVED[key]).encode()
        if first:
            time.sleep(3)  # the money moved, but the reply comes too late
        try:
            self.send_response(200)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            pass


server = ThreadingHTTPServer(("127.0.0.1", 8098), Service)
threading.Thread(target=server.serve_forever, daemon=True).start()


def pay(make_key):
    PAYMENTS.clear(), SAVED.clear()
    for attempt in (1, 2):
        key = make_key()
        try:
            reply = httpx.post("http://127.0.0.1:8098/payments", json={"bill": "BILL-2040", "usd": 62.40},
                               headers={"Idempotency-Key": key} if key else {}, timeout=1.0)
            return f"try {attempt}: {reply.status_code} {reply.json()['payment']}, payments: {len(PAYMENTS)}"
        except httpx.ReadTimeout:
            print(f"  try {attempt}: ReadTimeout, no reply")


if __name__ == "__main__":
    for name, make_key in (("no key", lambda: None), ("a new key in each try", lambda: str(uuid.uuid4())),
                           ("the same key", lambda: "BILL-2040:day-28")):
        print(name)
        print(" ", pay(make_key))
