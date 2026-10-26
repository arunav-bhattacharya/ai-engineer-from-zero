# w11/baseline.py
# Score a PROMPTED model on the held-out rows. A fine-tune must beat this number.
# Run uv run python ft_data/make_intents.py first. Pick the model with LLM_PROVIDER=ollama|claude|openai.
import json
import time
from collections import Counter
from pathlib import Path

from llm import PROVIDER, chat

TEST = Path(__file__).resolve().parent.parent / "ft_data" / "test.jsonl"
LABELS = {
    "payment_status": "asks whether a payment went through, or where it is",
    "schedule_payment": "wants a one-time payment sent on a date",
    "cancel_payment": "wants a scheduled one-time payment stopped",
    "autopay": "wants automatic monthly payments turned on, off or changed",
    "late_fee": "asks about or disputes a late fee or penalty",
    "card_update": "wants to change the card or bank account used to pay",
}
SYSTEM = ("You label messages for a bill-payment service.\n"
          + "\n".join(f"- {k}: {v}" for k, v in LABELS.items())
          + "\nReply with the label only.")


if __name__ == "__main__":       # other scripts import SYSTEM without running the eval
    rows = [json.loads(line) for line in TEST.open()]
    right, misses, start = 0, Counter(), time.perf_counter()
    for r in rows:
        text, want = r["messages"][1]["content"], r["messages"][-1]["content"]
        got = chat([{"role": "user", "content": text}], system=SYSTEM, temperature=0).strip().lower().strip(".")
        if got == want:
            right += 1
        else:
            misses[(want, got)] += 1
    secs = (time.perf_counter() - start) / len(rows)

    print(f"{PROVIDER}: {right}/{len(rows)} = {right / len(rows):.0%} right, {secs:.2f} s per message")
    print(f"system prompt: about {len(SYSTEM) // 4} tokens, sent with every message")
    for (want, got), n in misses.most_common(5):
        print(f"  {n}x wanted {want}, got {got!r}")
