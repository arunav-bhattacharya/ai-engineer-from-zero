# w11/read_bill.py
# Turn a bill image into checked JSON with a vision model. One request shape for both paths: an image block, then the question.
#   uv run python w11/read_bill.py w11/bill.png                     the local model (qwen3.5:4b reads images): no key, no cost
#   MAX_EDGE=120 uv run python w11/read_bill.py w11/bill.png        shrink first, and watch the values go wrong
#   LLM_PROVIDER=claude uv run python w11/read_bill.py w11/bill.png a paid API: your choice and your key (one call, under 1 cent)
import base64
import io
import json
import os
import re
import sys

from PIL import Image

import llm

MAX_EDGE = int(os.getenv("MAX_EDGE", "1000"))   # shrink first: fewer patches, fewer tokens, a faster first reply
ASK = ('Read this bill. Reply with JSON only: {"biller": string, "due_date": "YYYY-MM-DD", '
       '"amount_due": number}. Use null for anything you cannot read.')
FIELDS = ("biller", "due_date", "amount_due")


def png_base64(path, max_edge=MAX_EDGE):
    img = Image.open(path).convert("RGB")
    img.thumbnail((max_edge, max_edge))          # keeps the shape; never makes an image larger
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return base64.b64encode(buf.getvalue()).decode(), img.size


def ask(b64, client=None, model=None):
    """One Messages API call. llm.claude_client() is the local model unless LLM_PROVIDER=claude."""
    client = client or llm.claude_client()
    msg = client.messages.create(
        model=model or llm.claude_model(), max_tokens=300, **llm.claude_extras(),
        messages=[{"role": "user", "content": [
            {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": b64}},
            {"type": "text", "text": ASK},       # image first, then the question
        ]}])
    used = msg.usage.input_tokens + (getattr(msg.usage, "cache_read_input_tokens", 0) or 0)
    return "".join(b.text for b in msg.content if b.type == "text"), used


def parse(raw):
    """The JSON object in the reply. Some models wrap it in a code fence."""
    found = re.search(r"\{.*\}", raw, re.DOTALL)
    return json.loads(found.group(0)) if found else {}


def problems(data):
    """What a person must check. A wrong value in the right shape passes this check: compare it with the biller's record."""
    found = [k for k in FIELDS if data.get(k) is None]
    amount = data.get("amount_due")
    if amount is not None and (isinstance(amount, bool) or not isinstance(amount, (int, float))):
        found.append("amount_due is not a number")
    due = data.get("due_date")
    if due is not None and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(due)):
        found.append("due_date is not YYYY-MM-DD")
    return found


if __name__ == "__main__":
    b64, size = png_base64(sys.argv[1] if len(sys.argv) > 1 else "w11/bill.png")
    print("sent at", size)
    raw, used = ask(b64)
    data = parse(raw)
    print(data)
    print("input tokens:", used)
    print("needs a person to check:", problems(data) or "nothing")
