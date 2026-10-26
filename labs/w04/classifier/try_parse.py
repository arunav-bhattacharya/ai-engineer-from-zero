# w04/classifier/try_parse.py
# Feed the parser the replies that break scoring in real runs. No model call is needed.
from w04.classifier.classify import parse

REPLIES = {
    "clean JSON": '{"category": "fees", "priority": "low", "reason": "Fee question."}',
    "think block first": '<think>Fee or fraud? Fees.</think>\n{"category": "fees", "priority": "low", "reason": "x"}',
    "label not allowed": '{"category": "billing", "priority": "low", "reason": "x"}',
    "prose, no JSON": "This looks like a fee question to me.",
    "cut off": '{"category": "fees", "prior',
}
for name, reply in REPLIES.items():
    print(f"{name:18} -> {parse(reply)}")
