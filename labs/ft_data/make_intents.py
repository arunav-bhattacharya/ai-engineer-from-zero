# ft_data/make_intents.py
# Build a small FAKE labelled set of bill-pay support messages, in the chat format mlx-lm reads.
# Each label has six wording templates: four go to train, the fifth to valid and the sixth to test,
# so valid.jsonl and test.jsonl use wording that train.jsonl never shows.
# Run: uv run python ft_data/make_intents.py
import json
import random
from pathlib import Path

OUT = Path(__file__).parent                  # writes ft_data/train.jsonl, valid.jsonl, test.jsonl
SYSTEM = "Label this bill-pay message."      # Lesson 6 trains with this exact line
random.seed(7)
BILLERS = ["power", "water", "phone", "internet", "gas", "insurance", "credit card", "rent"]
DAYS = ["Friday", "the 15th", "tomorrow", "next Monday", "the 1st", "payday"]
TEMPLATES = {  # templates 0-3: train, 4: valid, 5: test
    "payment_status": ["Did my {b} payment go through?", "Has the {b} bill been paid yet?",
                       "I can't tell if my {b} payment posted.", "Where is my {b} payment? It still says pending.",
                       "Is my {b} payment still processing?", "Was the money for {b} taken out yet?"],
    "schedule_payment": ["Pay my {b} bill on {d}.", "Can you set up a {b} payment for {d}?",
                         "I want to pay {b} {d}, the full amount.", "Schedule $80 to {b} on {d}.",
                         "Line up a {b} payment for {d}.", "Please send the {b} payment {d}."],
    "cancel_payment": ["Cancel the {b} payment I set for {d}.", "Stop my {b} payment, I paid it already.",
                       "Don't send the {b} payment on {d}.", "Undo the {b} payment I just scheduled.",
                       "Please scrap the {b} payment on {d}.", "I need to call off the {b} payment."],
    "autopay": ["Turn off autopay for {b}.", "Can {b} be paid automatically every month?",
                "Switch my {b} autopay to {d}.", "Set up automatic payments for {b}.",
                "I want {b} on a recurring monthly payment.", "Stop paying {b} on its own each month."],
    "late_fee": ["Why did I get a late fee on {b}?", "I paid {b} on time but was charged a fee.",
                 "Can you remove the {b} late charge?", "There's a penalty on my {b} bill. Why?",
                 "Explain the {b} fee I got for paying late.", "The {b} bill has an extra fee I don't understand."],
    "card_update": ["I have a new debit card for {b}.", "Change the card I use to pay {b}.",
                    "My card for {b} expired. How do I update it?", "Use my other bank account for {b} from now on.",
                    "I'd like to pay {b} with a different card.", "Replace the card on file for {b} payments."],
}


def chat_row(text, label):
    """One training example: system line, the user's message, and the label as the reply."""
    return {"messages": [{"role": "system", "content": SYSTEM},
                         {"role": "user", "content": text},
                         {"role": "assistant", "content": label}]}


splits = {"train": [], "valid": [], "test": []}
for label, temps in TEMPLATES.items():
    for i, t in enumerate(temps):
        split = "train" if i < 4 else ("valid" if i == 4 else "test")
        for b in BILLERS:
            splits[split].append(chat_row(t.format(b=b, d=random.choice(DAYS)), label))
for name, rows in splits.items():
    random.shuffle(rows)
    with open(OUT / f"{name}.jsonl", "w") as f:
        f.writelines(json.dumps(r) + "\n" for r in rows)
    print(f"ft_data/{name}.jsonl: {len(rows)} rows")
