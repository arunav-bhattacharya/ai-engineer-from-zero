# w11/loss_steps.py
"""What a loss says, why one loss rises while the other falls, and the size of a step. Made-up numbers.
Run: uv run python w11/loss_steps.py
"""
import math


def loss(share):
    """The loss for one answer: 0 for a share of 100%, and 0.7 more each time the share is halved."""
    return -math.log(share) + 0.0      # + 0.0 turns -0.0 into 0.0


def mean_loss(shares):
    return sum(map(loss, shares)) / len(shares)


def walk(rate, steps, goal=10.0, number=0.0):
    """One number moves to its best value. Each step is the distance times the learning rate."""
    way = [number]
    for _ in range(steps):
        number += rate * (goal - number)
        way.append(number)
    return way


if __name__ == "__main__":
    for share in (1, 0.9, 0.5, 0.25, 0.125, 0.01):
        print(f"share {share:6.1%}: loss {loss(share):.1f}")
    early, late = [0.8] * 10, [0.99] * 9 + [0.01]
    print(f"early: ten times 80%               mean loss {mean_loss(early):.2f}")
    print(f"later: nine times 99%, one time 1% mean loss {mean_loss(late):.2f}")
    print(f"practice messages, all 99%         mean loss {mean_loss([0.99] * 10):.2f}")
    for rate in (0.5, 0.01, 3):
        print(f"learning rate {rate}: {walk(rate, 3)}")
    print(f"learning rate 0.01, after 100 steps: {walk(0.01, 100)[-1]:.1f}")
    print("steps for 192 messages in groups of 4:", 192 // 4, "  messages in 100 steps:", 100 * 4)
