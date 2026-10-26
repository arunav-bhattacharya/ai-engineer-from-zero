# w11/fake_server.py
# A pretend OpenAI-compatible server that streams slowly, like one busy GPU.
# No model and no GPU needed. Use it to practice benchmarks and load tests.
# Run it in its own terminal tab: uv run python w11/fake_server.py   (SLOTS=4 to shrink the batch)
import os
import json, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 8811
SLOTS = int(os.getenv("SLOTS", "8"))   # how many requests fit in the running batch (think: KV cache room)
PREFILL_MS_PER_TOKEN = 0.5 # reading the prompt: fast, all tokens at once
STEP_MS = 20               # one decode step for a batch of one
STEP_MS_PER_EXTRA = int(os.getenv("STEP_MS_PER_EXTRA", "2"))   # each extra request in the batch makes a step a little slower

slots = threading.Semaphore(SLOTS)
active = [0]
lock = threading.Lock()

def sse(handler, obj):
    handler.wfile.write(f"data: {json.dumps(obj)}\n\n".encode())
    handler.wfile.flush()

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        req = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        prompt = " ".join(m["content"] for m in req["messages"])
        prompt_tokens = max(1, len(prompt) // 4)       # rough rule: 4 characters per token
        n_out = req.get("max_tokens") or 64
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.end_headers()
        with slots:                                    # wait here if the batch is full
            with lock:
                active[0] += 1
            time.sleep(prompt_tokens * PREFILL_MS_PER_TOKEN / 1000)   # prefill
            for i in range(n_out):                     # decode: one token per step
                time.sleep((STEP_MS + STEP_MS_PER_EXTRA * (active[0] - 1)) / 1000)
                sse(self, {"choices": [{"index": 0, "delta": {"content": f"tok{i} "}}]})
            with lock:
                active[0] -= 1
        if req.get("stream_options", {}).get("include_usage"):
            usage = {"prompt_tokens": prompt_tokens, "completion_tokens": n_out,
                     "total_tokens": prompt_tokens + n_out}
            sse(self, {"choices": [], "usage": usage})
        self.wfile.write(b"data: [DONE]\n\n")

print(f"fake server on http://localhost:{PORT}/v1 with {SLOTS} batch slots", flush=True)
ThreadingHTTPServer.request_queue_size = 128     # let many users connect at once
ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
