# w03/fake_errors.py: a fake Messages API server on your Mac that answers with the error you ask for
#   uv run python w03/fake_errors.py    # serves at http://127.0.0.1:8099 until Ctrl+C
# The other scripts of this lesson start it in a thread. No model, no key, no cost.
# The model name of a request selects the answer: fake-ok, fake-429, fake-529, fake-spend-cap, fake-flaky, fake-slow.
import json
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

TYPES = {400: "invalid_request_error", 401: "authentication_error", 402: "billing_error", 403: "permission_error",
         404: "not_found_error", 413: "request_too_large", 429: "rate_limit_error", 500: "api_error",
         504: "timeout_error", 529: "overloaded_error"}  # the error types of the Claude docs
OK = {"id": "msg_fake", "type": "message", "role": "assistant", "model": "fake", "stop_reason": "end_turn",
      "stop_sequence": None, "usage": {"input_tokens": 5, "output_tokens": 8},
      "content": [{"type": "text", "text": "A fixed reply of the fake server."}]}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):  # no access log
        pass

    def do_POST(self):
        server = self.server
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        server.count += 1  # the scripts read this count
        server.times.append(time.perf_counter())
        mode = str(body.get("model", "")).removeprefix("fake-")
        headers = {}
        if mode == "slow":
            time.sleep(3)  # longer than a short client timeout
        if mode == "flaky":
            mode = "529" if server.count <= 2 else "ok"  # two overloads, then a reply
        if mode in ("ok", "slow"):
            status, out = 200, OK
        elif mode == "spend-cap":  # a 429 that does not clear: no retry-after, and a code in the details
            details = {"error_code": "enforced_spend_limit_reached"}
            status, out = 429, {"type": "error", "error": {"type": "rate_limit_error", "message": "spend cap", "details": details}}
        else:
            status = int(mode)
            out = {"type": "error", "error": {"type": TYPES.get(status, "api_error"), "message": f"fake {status}"}}
            if status == 429:
                headers["retry-after"] = "2"  # seconds
        if status != 200:
            out["request_id"] = f"req_fake_{server.count}"
        data = json.dumps(out).encode()
        try:
            self.send_response(status)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("request-id", f"req_fake_{server.count}")
            for name, value in headers.items():
                self.send_header(name, value)
            self.end_headers()
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):  # the client went away (a timeout)
            pass


def start(port=8099):
    """Start the fake server in a thread. Return it; `server.count` is the number of requests so far."""
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    server.count, server.times = 0, []
    server.url = f"http://127.0.0.1:{server.server_address[1]}"
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


if __name__ == "__main__":
    print(f"fake server at {start().url} (Ctrl+C to stop)")
    threading.Event().wait()
