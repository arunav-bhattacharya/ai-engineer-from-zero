# w11/side_by_side.py
# Run the same small task on an open local model and a closed hosted model, then compare.
# Uses llm.py from Week 3. Needs the Ollama app running; the "claude" run needs ANTHROPIC_API_KEY.
#   PROVIDERS=ollama uv run python w11/side_by_side.py              free, local only
#   PROVIDERS=ollama,claude uv run python w11/side_by_side.py       adds five tiny paid calls
#   OLLAMA_MODEL=qwen3.5:9b PROVIDERS=ollama uv run python w11/side_by_side.py
import os
import time

from llm import chat

PROVIDERS = os.getenv("PROVIDERS", "ollama,claude").split(",")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL")          # None means llm.py's default, qwen3.5:4b
SYSTEM = ("You label messages for a bill-payment service. Reply with exactly one label: "
          "payment_status, schedule_payment, cancel_payment, autopay, late_fee or card_update.")
CASES = [  # FAKE support tickets, each with the label a person gave it
    ("Did my electric bill payment go through yesterday?", "payment_status"),
    ("Please pay the water bill on the 15th.", "schedule_payment"),
    ("Stop the payment I set up for Friday.", "cancel_payment"),
    ("Why was I charged a late fee when I paid on time?", "late_fee"),
    ("I got a new debit card. How do I change it?", "card_update"),
]


def run(provider):
    model = OLLAMA_MODEL if provider == "ollama" else None
    right, start = 0, time.perf_counter()
    for text, want in CASES:
        # max_tokens reaches Claude only: llm.py does not pass it to Ollama or OpenAI.
        reply = chat([{"role": "user", "content": text}], system=SYSTEM,
                     provider=provider, model=model, temperature=0, max_tokens=20)
        got = reply.strip().lower().strip(".")
        right += got == want
        if got != want:
            print(f"  [{provider}] wanted {want}, got {got!r}")
    return right, (time.perf_counter() - start) / len(CASES)


for p in PROVIDERS:
    right, secs = run(p)
    print(f"{p:7} {right}/{len(CASES)} right, {secs:.2f} s per message")
