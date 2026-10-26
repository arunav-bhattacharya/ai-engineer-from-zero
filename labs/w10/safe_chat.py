# w10/safe_chat.py: mask first, then call the model, then mask the reply, then log only masked text.
# Run: uv run python w10/safe_chat.py
import json
import time
from pathlib import Path

from llm import chat
from w10.pii import mask_pii

LOG = Path(__file__).parent / "chat_log.jsonl"
SYSTEM = "You help users of a fake bill-payment app. Card numbers appear masked, like [CARD ending 1234]."


def safe_chat(user_text):
    masked, cards = mask_pii(user_text)
    # A second layer: if the user typed a card number, keep this turn on the local model anyway.
    provider = "ollama" if cards else None
    reply = chat([{"role": "user", "content": masked}], system=SYSTEM, provider=provider)
    reply, _ = mask_pii(reply)          # mask the reply too, in case the model echoes something
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(json.dumps({"ts": round(time.time()), "user": masked, "reply": reply,
                            "cards_masked": cards, "provider": provider or "default"}) + "\n")
    return reply


if __name__ == "__main__":
    print(safe_chat("Why was 4111-1111-1111-1111 charged twice this month?"))
    print(open(LOG, encoding="utf-8").read())
