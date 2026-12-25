# w04/try_verify.py
# Test the quote check with hand-written replies. No model call is needed.
import json
from w04.grounded_answer import verify

REAL = "A late fee of $30 applies if the minimum payment is not received by the due date."
REPLIES = {
    "real quote": {"quotes": [REAL], "answer": "The late fee is $30."},
    "invented quote": {"quotes": ["Late fees are waived for first-time customers."], "answer": "It is waived."},
    "reworded quote": {"quotes": ["A $30 late fee applies when the minimum is late."], "answer": "It is $30."},
    "no JSON": "Sure! The late fee is $30.",
}
for name, reply in REPLIES.items():
    text = reply if isinstance(reply, str) else json.dumps(reply)
    print(f"{name:15} -> {verify(text)}")
