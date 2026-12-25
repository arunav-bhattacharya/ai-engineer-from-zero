# w03/fake_overload.py: a fake Messages API server on your Mac that is overloaded. No model, no key, no cost.
#   uv run python w03/fake_overload.py          # sends HTTP 200, two pieces of text, then an error event
#   uv run python w03/fake_overload.py before   # answers HTTP 529 at once, before a stream starts
import json
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

BEFORE = "before" in sys.argv
OVERLOAD = {"type": "error", "error": {"type": "overloaded_error", "message": "Overloaded"}}
count = 0


def event(name, data):
    return f"event: {name}\ndata: {json.dumps(data)}\n\n".encode()


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):  # no access log: the line below is enough
        pass

    def do_POST(self):
        global count
        self.rfile.read(int(self.headers["Content-Length"]))
        count += 1
        print(f"request {count}: answer with HTTP {529 if BEFORE else 200}", flush=True)
        if BEFORE:
            body = json.dumps(OVERLOAD).encode()
            self.send_response(529)  # the failure comes as an HTTP status
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        self.send_response(200)  # a success, at this moment
        self.send_header("Content-Type", "text/event-stream")
        self.end_headers()
        msg = {"id": "msg_fake", "type": "message", "role": "assistant", "model": "fake", "content": [],
               "stop_reason": None, "stop_sequence": None,
               "usage": {"input_tokens": 12, "output_tokens": 1}}
        self.wfile.write(event("message_start", {"type": "message_start", "message": msg}))
        block = {"type": "content_block_start", "index": 0,
                 "content_block": {"type": "text", "text": ""}}
        self.wfile.write(event("content_block_start", block))
        for piece in ("An idempotency ", "key lets a server "):
            delta = {"type": "content_block_delta", "index": 0,
                     "delta": {"type": "text_delta", "text": piece}}
            self.wfile.write(event("content_block_delta", delta))
        self.wfile.write(event("error", OVERLOAD))  # the failure comes after HTTP 200


print(f"fake server at http://127.0.0.1:8099, error {'before' if BEFORE else 'after'} HTTP 200 (Ctrl+C to stop)")
HTTPServer(("127.0.0.1", 8099), Handler).serve_forever()
