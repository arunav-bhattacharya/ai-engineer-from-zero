# w06/cite_check.py
"""Gate 2 without a model: feed five made-up replies to generate() and read each note.
Run: uv run python w06/cite_check.py
"""
import rag.grounded as g

HITS = [{"id": "autopay.md#2", "text": "AutoPay > When AutoPay runs\nAutoPay runs 2 days before the due date."},
        {"id": "autopay.md#3", "text": "AutoPay > Turning AutoPay off\nTurn it off at least 3 days before the due date."}]
REPLIES = ["AutoPay runs 2 days before the due date [autopay.md#2].",                # good
           "AutoPay runs 2 days before [autopay.md#2]. You can pause it any time [autopay.md#4].",   # invented id
           "AutoPay runs 2 days before the due date.",                               # no id at all
           "You can pause it any time. AutoPay runs 2 days before [autopay.md#2].",  # one sentence with no id
           "You can turn AutoPay off at any time [autopay.md#3]."]                   # real id, wrong claim

for reply in REPLIES:
    g.chat = lambda *args, reply=reply, **kwargs: reply   # fake the model: return this reply
    text, cited, note = g.generate("When does AutoPay run?", HITS)
    print(f"{note}; cited {cited}; no id: {g.uncited(reply)}")
