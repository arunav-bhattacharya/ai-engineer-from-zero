# promptlab/standin.py
"""A stand-in model for the prompt experiments (w10d13). Real code, no API: the 'prompt' is a config, and the model
follows it literally. That makes every result reproducible and every failure explainable.
  base rules       a few keywords per label, checked in a fixed order (dispute first)
  examples         few-shot examples for some labels: the model learns their synonyms
  memorised        exact phrases pasted into the prompt from tuning failures (the over-fit move)
  unsure_other     with no match, answer 'other' (else the model guesses 'dispute')
"""
ORDER = ["dispute", "late_fee", "autopay", "moving"]
BASE = {
    "dispute": ["dispute", "charged twice"],
    "late_fee": ["late fee", "late charge"],
    "autopay": ["autopay", "automatic payment"],
    "moving": ["moving", "new address"],
}
EXAMPLES = {
    "dispute": ["overcharged", "refund", "never made", "never ordered", "do not recognise"],
    "late_fee": ["penalty", "overdue"],
    "autopay": ["direct debit"],
    "moving": ["relocat"],
}


def classify(prompt, text):
    t = text.lower()
    for phrase, label in prompt.get("memorised", {}).items():
        if phrase.lower() in t:
            return label
    for label in ORDER:
        words = BASE[label] + (EXAMPLES[label] if label in prompt.get("examples", []) else [])
        if any(w in t for w in words):
            return label
    return "other" if prompt.get("unsure_other") else "dispute"
