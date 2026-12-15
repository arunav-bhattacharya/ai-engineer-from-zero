# w03/stream_openai.py: stream with the Responses API of the OpenAI SDK
#   uv run python w03/stream_openai.py                       # the local model: no key, no cost
#   LLM_PROVIDER=openai uv run python w03/stream_openai.py   # the paid API: your choice
import time

from openai import OpenAI

import llm

PROMPT = "Explain idempotency keys for payment APIs in about 150 words."

if llm.PROVIDER == "openai":
    client, model, extras = OpenAI(api_key=llm.api_key("openai")), llm.MODELS["openai"], {}
else:  # the local server speaks the Responses API too; it ignores the key
    client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
    model, extras = llm.MODELS["ollama"], {"reasoning": {"effort": "none"}}  # no thinking step

start = time.perf_counter()
first, usage, seen = None, None, []

stream = client.responses.create(model=model, input=PROMPT, stream=True, **extras)
for event in stream:
    if event.type not in seen:
        seen.append(event.type)  # the event types, in the order of their first use
    if event.type == "response.output_text.delta":
        if first is None:
            first = time.perf_counter() - start
        print(event.delta, end="", flush=True)
    elif event.type == "response.completed":
        usage = event.response.usage  # the token counts come at the end
    elif event.type in ("response.failed", "response.incomplete", "error"):
        print(f"\n[the stream had a bad end: {event.type}]")
    # the code ignores each other event type on purpose

total = time.perf_counter() - start
print(f"\n\nfirst text after {first or 0:.2f}s, done after {total:.2f}s")
if usage:
    print(f"in={usage.input_tokens} out={usage.output_tokens}")
print(f"event types: {seen}")
