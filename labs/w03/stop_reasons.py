# w03/stop_reasons.py: see why a reply stopped, with a roomy and a tiny token budget
import anthropic

MODEL = "claude-haiku-5-5"
QUESTION = "Explain in about 120 words why a bill payment can show as pending."

client = anthropic.Anthropic()

for budget in (1024, 40):
    resp = client.messages.create(
        model=MODEL,
        max_tokens=budget,  # a hard cap on hidden thinking plus visible text
        messages=[{"role": "user", "content": QUESTION}],
    )
    text = "".join(b.text for b in resp.content if b.type == "text")
    print(f"--- max_tokens={budget}: stop_reason={resp.stop_reason}, {resp.usage.output_tokens} tokens out")
    print(text or "(no visible text: thinking used the whole budget)")
    if resp.stop_reason == "max_tokens":
        print(">> Cut off. Do not treat this as a complete answer.\n")
