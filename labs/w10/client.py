# w10/client.py: read the bot's SSE stream the way a web page would, including the error event.
# Run: uv run python w10/client.py "When does AutoPay run?"      (BOT_API=http://localhost:8001 for another port)
import json
import os
import sys

import httpx

URL = os.getenv("BOT_API", "http://localhost:8000") + "/ask/stream"


def main(question):
    event = None
    with httpx.stream("POST", URL, json={"question": question}, timeout=60) as r:
        r.raise_for_status()                    # a 422 or 5xx before the stream starts lands here
        for line in r.iter_lines():
            if line.startswith("event:"):
                event = line.split(":", 1)[1].strip()
            elif line.startswith("data:"):
                data = line.split(":", 1)[1].strip()
                if event == "start":
                    print(f"[request {json.loads(data)['request_id']}]")
                elif event == "token":
                    print(json.loads(data), end="", flush=True)
                elif event == "error":
                    print(f"\n[error] {json.loads(data)['message']}")
                    return 1
                elif event == "done":
                    print()
                    return 0
    print("\n[error] the stream ended without a done event")     # a dropped connection looks like this
    return 1


if __name__ == "__main__":
    sys.exit(main(" ".join(sys.argv[1:]) or "When does AutoPay run?"))
