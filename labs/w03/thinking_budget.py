# w03/thinking_budget.py: the hidden thinking and the visible answer share max_tokens
import llm

if llm.PROVIDER == "claude":
    raise SystemExit("This demo is for the local model. Run it without LLM_PROVIDER.")

client = llm.claude_client()  # the Claude SDK, on the local model
ASK = [{"role": "user", "content": "In one sentence, what is an idempotency key?"}]
CAP = 60  # a small cap, so that you can see it run out

for label, extras in [("thinking on ", {}), ("thinking off", {"thinking": {"type": "disabled"}})]:
    resp = client.messages.create(model=llm.claude_model(), max_tokens=CAP, messages=ASK, **extras)
    text = "".join(b.text for b in resp.content if b.type == "text")
    print(f"{label}: blocks {[b.type for b in resp.content]}, stop_reason {resp.stop_reason}, "
          f"{resp.usage.output_tokens} of {CAP} tokens, answer of {len(text)} characters")
    try:
        resp.content[0].text  # the habit of old tutorials: the first block, by position
    except AttributeError as e:
        print(f"              content[0].text fails: {e}")
