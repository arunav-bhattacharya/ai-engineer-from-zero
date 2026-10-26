# w03/stream_claude.py: print Claude's reply while it is being written
import time
import anthropic

MODEL = "claude-haiku-5-5"
PROMPT = "Explain idempotency keys for payment APIs in about 150 words."

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY
start = time.perf_counter()
first, shown = None, ""

try:
    with client.messages.stream(
        model=MODEL,
        max_tokens=1024,
        messages=[{"role": "user", "content": PROMPT}],
    ) as s:
        for text in s.text_stream:  # text pieces only; pings and thinking are skipped
            if first is None:
                first = time.perf_counter() - start
            shown += text
            print(text, end="", flush=True)
        final = s.get_final_message()  # the same object messages.create would return
except anthropic.APIStatusError as e:
    # An error event can arrive AFTER the HTTP 200. The SDK raises it with status_code 200.
    kind = e.body.get("error", {}).get("type") if isinstance(e.body, dict) else "unknown"
    print(f"\n[stream broke: {kind}, HTTP status {e.status_code}, {len(shown)} characters already shown]")
    raise SystemExit(1)

total = time.perf_counter() - start
print(f"\n\nfirst text after {first or 0:.2f}s, done after {total:.2f}s")
print(f"stop_reason={final.stop_reason} in={final.usage.input_tokens} out={final.usage.output_tokens}")
