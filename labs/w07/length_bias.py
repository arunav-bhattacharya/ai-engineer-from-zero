# w07/length_bias.py
# Same facts, one answer padded with filler. A fair judge calls it a tie.
from evals.pairwise import judge_once

CONTEXT = ["Late fees > Fee amount\nThe late fee is $30."]
SHORT = "The late fee is $30 [1]."
PADDED = ("Thank you for your question, we are always happy to help. The late fee is $30 [1]. "
          "We hope this answer is useful, and please reach out any time.")

for first, second, label in [(SHORT, PADDED, "short first"), (PADDED, SHORT, "padded first")]:
    winner = judge_once("How much is the late fee?", first, second, CONTEXT)
    picked = "tie" if winner == "tie" else ("short" if (winner == "first") == (first is SHORT) else "padded")
    print(f"{label:13} -> judge picked: {picked}")
