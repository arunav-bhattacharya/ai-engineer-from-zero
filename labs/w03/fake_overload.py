# w03/fake_overload.py: a fake Claude server that fails AFTER sending HTTP 200 (local, free)
import json
from http.server import BaseHTTPRequestHandler, HTTPServer


def event(name, data):
    return f"event: {name}\ndata: {json.dumps(data)}\n\n".encode()


class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        self.rfile.read(int(self.headers["Content-Length"]))
        self.send_response(200)  # success, so far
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
        overload = {"type": "error", "error": {"type": "overloaded_error", "message": "Overloaded"}}
        self.wfile.write(event("error", overload))  # the failure arrives after HTTP 200


print("fake Claude at http://127.0.0.1:8099 (Ctrl+C to stop)")
HTTPServer(("127.0.0.1", 8099), Handler).serve_forever()
