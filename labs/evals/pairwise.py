# evals/pairwise.py
"""Pairwise judge: which of two answers is better? Asks twice with the order swapped.
Uses the same judge as judge.py: local by default, JUDGE_PROVIDER=claude for Claude (paid, 2 calls per pair).
Self-test from the repo root: uv run python evals/pairwise.py
"""
from typing import Literal

from pydantic import BaseModel

from evals.judge import ask_judge

PROMPT = """You compare two answers from the help bot of Acme BillPay, a bill-payment app.
Criterion: which answer helps the customer more, using only facts stated in the CONTEXT?
A shorter answer is not worse. Never prefer an answer because it is longer.
First write a short critique, then name the winner: "first", "second" or "tie".
Reply in JSON with the keys "critique" and "winner".

<context>
{context}
</context>
<question>{question}</question>
<first>{first}</first>
<second>{second}</second>"""


class Preference(BaseModel):
    critique: str    # listed first, so the judge reasons before it decides
    winner: Literal["first", "second", "tie"]


def judge_once(question, first, second, context):
    prompt = PROMPT.format(context="\n\n".join(context), question=question, first=first, second=second)
    return ask_judge(prompt, Preference).winner


def compare(question, a, b, context):
    """Returns "a", "b" or "tie". A split verdict (each wins once) counts as a tie."""
    one = judge_once(question, a, b, context)   # a shown first
    two = judge_once(question, b, a, context)   # b shown first
    a_score = (one == "first") + (two == "second")
    b_score = (one == "second") + (two == "first")
    return "a" if a_score > b_score else "b" if b_score > a_score else "tie"


def win_rate(results, side="b"):
    """Share of comparisons that side won. Each tie counts as half a win."""
    return (results.count(side) + 0.5 * results.count("tie")) / len(results)


if __name__ == "__main__":
    context = ["Late fees > Fee amount\nThe late fee is $30. It is charged once per missed due date."]
    question = "How much is the late fee?"
    old = "There is a fee if you pay late. Please pay on time to avoid it."     # version A
    new = "The late fee is $30, charged once for each missed due date [1]."    # version B
    results = [compare(question, old, new, context)]
    print("verdict:", results[0])
    print(f"B win rate: {win_rate(results):.0%} over {len(results)} comparison")
