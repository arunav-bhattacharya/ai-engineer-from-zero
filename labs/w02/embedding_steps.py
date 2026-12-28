# w02/embedding_steps.py
# The score of an embedding search, built from the simplest try. The numbers are made up, so you can check them by hand.
# A real model gives 768 numbers for each text, and nobody chooses the topics.
import math


def match(a, b):
    """The dot product: multiply the two numbers of each topic, and add the points."""
    return sum(x * y for x, y in zip(a, b))


def length(a):
    """The length of the arrow: multiply each number by itself, add, and take the square root."""
    return math.sqrt(match(a, a))


def cosine(a, b):
    """The points, divided by both lengths. Only the direction of the two arrows counts."""
    return match(a, b) / (length(a) * length(b))


def show(name, a, b):
    points = " + ".join(f"{x * y:.2f}" for x, y in zip(a, b))
    print(f"  {name:22} {points} = {match(a, b):5.2f}   lengths {length(a):.2f} and {length(b):.2f}   cosine {cosine(a, b):.2f}")


if __name__ == "__main__":
    print("One topic: add or multiply?")
    for a, b in ((1, 1), (1, 0), (0, 0), (-1, -1), (1, -1)):
        print(f"  {a:2} and {b:2}   add {a + b:2}   multiply {a * b:2}")

    print("\nYes or no: payment, login, food")
    show("reset your password", [1, 0, 0], [0, 1, 0])
    show("payment declined", [1, 0, 0], [1, 0, 0])

    print("\nMuch or a little: payment, login, food")
    show("payment declined", [0.9, 0.1, 0], [0.8, 0.2, 0])
    show("reset your password", [0.9, 0.1, 0], [0.1, 0.9, 0.1])

    print("\nA long page: payment, login")
    show("short page", [1, 0], [1, 0])
    show("short page, two times", [1, 0], [2, 0])
    show("long page", [1, 0], [3, 3])
    show("only login", [1, 0], [0, 1])

    print("\nTwo other texts")
    show("1, 2 and 3, 4", [1, 2], [3, 4])

    print("\nTraining: one pair, before and after a small move")
    show("before", [1, 0], [0, 1])
    show("after", [0.8, 0.2], [0.2, 0.8])
