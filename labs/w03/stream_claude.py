# w03/stream_claude.py: print the reply while the model writes it, with the Claude SDK
#   uv run python w03/stream_claude.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w03/stream_claude.py   # the paid API: your choice
import time

import anthropic

import llm

PROMPT = "Explain idempotency keys for payment APIs in about 150 words."

client = llm.claude_client()  # the Claude SDK, on the local model or on the paid API
start = time.perf_counter()
first, shown = None, ""

try:
    with client.messages.stream(
        model=llm.claude_model(),
        max_tokens=1024,
        messages=[{"role": "user", "content": PROMPT}],
        **llm.claude_extras(),  # on the local model: no thinking step
    ) as s:
        for text in s.text_stream:  # only the pieces of text; pings and thinking are not in it
            if first is None:
                first = time.perf_counter() - start
            shown += text
            print(text, end="", flush=True)
        final = s.get_final_message()  # the same object that messages.create returns
except anthropic.APIStatusError as e:
    # An error event can come AFTER HTTP 200. The SDK raises it with status_code 200.
    kind = e.body.get("error", {}).get("type") if isinstance(e.body, dict) else "unknown"
    print(f"\n[stream broke: {kind}, HTTP status {e.status_code}, {len(shown)} characters already shown]")
    raise SystemExit(1)

total = time.perf_counter() - start
print(f"\n\nfirst text after {first or 0:.2f}s, done after {total:.2f}s")
print(f"stop_reason={final.stop_reason} out={final.usage.output_tokens}")
