# w01/exact_vs_check.py
# Why exact asserts break on model output. This fake "model" states the same fact in
# different words, the way a real one does. An exact match fails often; a check on the
# one fact that matters passes every time.
import random

# Config
RUNS = 10
EXPECTED = "The late fee is $25."
PHRASINGS = [  # all correct, all worded differently
    "The late fee is $25.",
    "You'll pay a $25 late fee.",
    "A late payment costs $25.",
    "Late fee: $25, charged after 5 pm on the due date.",
]


def fake_model(question):
    return random.choice(PHRASINGS)


exact = check = 0
for _ in range(RUNS):
    reply = fake_model("How much is the late fee?")
    exact += reply == EXPECTED  # what a classic unit test asserts
    check += "$25" in reply  # a code check on the fact itself
print(f"exact match passed {exact}/{RUNS}")
print(f"fact check passed  {check}/{RUNS}")
