# w03/stop_reasons.py: read why the model stopped, before you use the text
#   uv run python w03/stop_reasons.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w03/stop_reasons.py   # the paid API: your choice
import time

import llm

QUESTION = "Explain in about 80 words why a bill payment can show as pending."
QUIET = llm.claude_extras()                 # on the local model: no thinking step
THINK = {"thinking": {"type": "adaptive"}}  # the model thinks first, and the thinking uses the cap too

client = llm.claude_client()  # the Claude SDK, on the local model or on the paid API
for cap, extras in [(1024, QUIET), (20, QUIET), (1024, THINK)]:
    start = time.perf_counter()
    resp = client.messages.create(model=llm.claude_model(), max_tokens=cap,
                                  messages=[{"role": "user", "content": QUESTION}], **extras)
    text = "".join(b.text for b in resp.content if b.type == "text")
    thinking = extras.get("thinking", {}).get("type", "default")
    print(f"--- max_tokens={cap}, thinking={thinking}: stop_reason={resp.stop_reason}, "
          f"{resp.usage.output_tokens} tokens out, {len(text.split())} words, {time.perf_counter() - start:.1f}s")
    if resp.stop_reason == "max_tokens":
        print(">> Cut off. Do not use this text as a full answer.")
    print(text[-80:] or "(no text: the thinking used the cap)", "\n")
