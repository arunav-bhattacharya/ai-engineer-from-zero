# w03/stream_openai.py: stream with the OpenAI Responses API
import time
from openai import OpenAI

MODEL = "gpt-6-luna"
PROMPT = "Explain idempotency keys for payment APIs in about 150 words."

client = OpenAI()  # reads OPENAI_API_KEY
start = time.perf_counter()
first, usage = None, None

stream = client.responses.create(model=MODEL, input=PROMPT, stream=True)
for event in stream:
    if event.type == "response.output_text.delta":
        if first is None:
            first = time.perf_counter() - start
        print(event.delta, end="", flush=True)
    elif event.type == "response.completed":
        usage = event.response.usage  # token counts come at the end
    elif event.type in ("response.failed", "response.incomplete", "error"):
        print(f"\n[stream ended badly: {event.type}]")
    # every other event type is ignored on purpose

total = time.perf_counter() - start
print(f"\n\nfirst text after {first or 0:.2f}s, done after {total:.2f}s")
if usage:
    print(f"in={usage.input_tokens} out={usage.output_tokens} "
          f"(reasoning={usage.output_tokens_details.reasoning_tokens})")
