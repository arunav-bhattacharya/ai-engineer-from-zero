# w01/traced_call.py
# Wrap a model call with a guardrail (mask card numbers) and a JSONL trace.
import json
import re
import time
import uuid
from pathlib import Path

from openai import OpenAI

# Config
MODEL = "qwen3.5:4b"
TRACE_FILE = Path(__file__).parent / "traces" / "calls.jsonl"  # traces/ is git-ignored
# Example prices in dollars per million tokens (Claude Sonnet 5.5 list, Oct 2026).
# Ollama itself is free; this shows what the call would cost on a paid model.
PRICE_IN, PRICE_OUT = 2.00, 10.00
CARD = re.compile(r"\b(?:\d[ -]?){9,12}(\d{4})\b")  # 13 to 16 digits

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")


def mask_cards(text):
    # Keep only the last 4 digits of anything that looks like a card number.
    return CARD.sub(r"**** \1", text)


def traced_chat(user_text):
    safe_text = mask_cards(user_text)  # input guardrail
    start = time.perf_counter()
    resp = client.chat.completions.create(
        model=MODEL, messages=[{"role": "user", "content": safe_text}], reasoning_effort="none"
    )
    reply = mask_cards(resp.choices[0].message.content or "")  # output guardrail
    usage = resp.usage
    record = {
        "id": str(uuid.uuid4()),
        "ts": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "model": MODEL,
        "input": safe_text,
        "output": reply,
        "tokens_in": usage.prompt_tokens,
        "tokens_out": usage.completion_tokens,
        "latency_ms": round((time.perf_counter() - start) * 1000),
        "cost_usd": (usage.prompt_tokens * PRICE_IN + usage.completion_tokens * PRICE_OUT) / 1e6,
    }
    TRACE_FILE.parent.mkdir(exist_ok=True)
    with TRACE_FILE.open("a") as f:
        f.write(json.dumps(record) + "\n")
    return reply


if __name__ == "__main__":  # so tests can import mask_cards without calling the model
    print(traced_chat("My card 4111 1111 1111 1111 was charged twice. What should I do?"))
    print("Trace written to", TRACE_FILE)
