# w04/share_steps.py
# Why a long text hides the right line, and why the question goes last. All numbers here are made up.
# Run: uv run python w04/share_steps.py
import math


def shares(scores):
    """Softmax: e to the power of each score, then divide by the sum."""
    raised = [round(math.e ** s) for s in scores]             # rounded, as in the video: 20 for score 3, 1 for score 0
    return [r / sum(raised) for r in raised], sum(raised)


def used_again(old, new):
    """Each token sees only the tokens before it. So the server can use its work until the first different token."""
    same = 0
    for a, b in zip(old, new):
        if a != b:
            break
        same += 1
    return same


if __name__ == "__main__":
    for useless in (4, 400):
        part, total = shares([3] + [0] * useless)
        print(f"the right line and {useless} useless tokens: 20 of {total} = {part[0]:.0%}")
    part, total = shares([3, 3])
    print(f"two fee lines with the same score: 20 of {total} = {part[0]:.0%} each")

    rules = [f"rule {i}" for i in range(480)]
    ask = lambda n: [f"question {n}, token {i}" for i in range(20)]
    last = used_again(rules + ask(1), rules + ask(2))
    top = used_again(["9:00"] + rules[1:] + ask(1), ["9:01"] + rules[1:] + ask(2))
    print(f"question last: {last} of 500 used again, {500 - last} new")
    print(f"time at the top: {top} of 500 used again, {500 - top} new")
