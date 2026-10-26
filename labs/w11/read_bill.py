# w11/read_bill.py
# Turn a bill image into checked JSON with a vision model.
# Local by default: qwen3.5:4b in Ollama reads images. LLM_PROVIDER=claude uses Claude Haiku 5.5.
#   uv run python w11/read_bill.py w11/bill.png        MAX_EDGE=300 uv run python w11/read_bill.py w11/bill.png
import base64
import io
import json
import os
import sys
import urllib.request

import anthropic
from PIL import Image

PROVIDER = os.getenv("LLM_PROVIDER", "ollama")
LOCAL_MODEL = os.getenv("VISION_MODEL", "qwen3.5:4b")   # the course model also takes image input
MAX_EDGE = int(os.getenv("MAX_EDGE", "1000"))           # shrink first: fewer 28x28 patches, fewer tokens
ASK = ('Read this bill. Reply with JSON only: {"biller": string, "due_date": "YYYY-MM-DD", '
       '"amount_due": number}. Use null for anything you cannot read.')


def png_base64(path):
    img = Image.open(path).convert("RGB")
    img.thumbnail((MAX_EDGE, MAX_EDGE))          # keeps the shape
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return base64.b64encode(buf.getvalue()).decode(), img.size


def ask_claude(b64):
    msg = anthropic.Anthropic().messages.create(
        model="claude-haiku-5-5", max_tokens=300,
        messages=[{"role": "user", "content": [
            {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": b64}},
            {"type": "text", "text": ASK},       # image first, then the question
        ]}])
    print("input tokens:", msg.usage.input_tokens)
    return "".join(b.text for b in msg.content if b.type == "text")


def ask_local(b64):
    body = {"model": LOCAL_MODEL, "stream": False, "format": "json", "think": False,
            "messages": [{"role": "user", "content": ASK, "images": [b64]}]}
    req = urllib.request.Request("http://localhost:11434/api/chat", json.dumps(body).encode(),
                                 {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.load(r)["message"]["content"]


b64, size = png_base64(sys.argv[1] if len(sys.argv) > 1 else "w11/bill.png")
print("sent at", size)
raw = ask_claude(b64) if PROVIDER == "claude" else ask_local(b64)
data = json.loads(raw.strip().removeprefix("```json").removesuffix("```"))
problems = [k for k in ("biller", "due_date", "amount_due") if data.get(k) is None]
if not isinstance(data.get("amount_due"), (int, float, type(None))):
    problems.append("amount_due is not a number")
print(data)
print("needs a person to check:", problems or "nothing")
