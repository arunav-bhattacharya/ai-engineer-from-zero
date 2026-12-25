# w11/better_prompt.py: score three prompts on the 48 messages that you may read (local model, free)
#   --test   opens the test, one time at the end
import json
import sys
from collections import Counter

from llm import chat
from w11.baseline import LABELS, SYSTEM, TEST

EXAMPLES = {   # our own messages, written without a look into the test file: a test row in the prompt would be a leak
    "payment_status": "Did the money for my gym leave my account?",
    "schedule_payment": "Send $60 to my school on Monday.",
    "cancel_payment": "Do not pay the gym this week, please.",
    "autopay": "Pay my school every month, without me.",
    "late_fee": "What is this extra $10 on my gym bill?",
    "card_update": "My bank sent me a new card. Use that one.",
}
SHORT = "Label this bill-pay message with one of these labels: " + ", ".join(LABELS) + ". Reply with the label only."
PROMPTS = {"names only": SHORT, "rules": SYSTEM,
           "rules + examples": SYSTEM + "\nExamples:\n" + "\n".join(f'"{text}" -> {label}' for label, text in EXAMPLES.items())}

if __name__ == "__main__":
    file = TEST if "--test" in sys.argv else TEST.with_name("valid.jsonl")
    rows = [json.loads(line)["messages"] for line in file.open()]
    print(file.name)
    for name, system in PROMPTS.items():
        misses = Counter()
        for _, question, want in rows:
            got = chat([question], system=system, temperature=0).strip().lower().strip(".")
            if got != want["content"]:
                misses[f"{want['content']} -> {got[:30]}"] += 1
        right = len(rows) - sum(misses.values())
        print(f"{name:17} {right}/{len(rows)} = {right / len(rows):.0%}   misses: {dict(misses)}", flush=True)
