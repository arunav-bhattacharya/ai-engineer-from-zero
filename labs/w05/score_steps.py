# w05/score_steps.py
# Which page is closest to the question? The numbers are made up, so you can check them by hand.
# Run: uv run python w05/score_steps.py
import math

QUESTION = [0.8, 0.6, 0]
PAGES = {"A": [0.6, 0.8, 0], "B": [1, 0, 0], "C": [0, 0.6, 0.8]}


def dot(a, b):
    """Multiply the numbers at the same place, and add the results."""
    return sum(x * y for x, y in zip(a, b))


def length(a):
    """Multiply each number by itself, add, and take the square root."""
    return math.sqrt(dot(a, a))


def normalize(a):
    """Divide each number by the length. The direction stays, and the new length is 1."""
    return [x / length(a) for x in a]


def similarity(a, b):
    """The cosine similarity: only the direction counts. A high number is good."""
    return dot(normalize(a), normalize(b))


def distance(a, b):
    """The cosine distance: a low number is good."""
    return 1 - similarity(a, b)


def order(numbers, high_first):
    return " ".join(sorted(numbers, key=numbers.get, reverse=high_first))


if __name__ == "__main__":
    for name, page in PAGES.items():
        points = " + ".join(f"{x * y:.2f}" for x, y in zip(QUESTION, page))
        print(f"page {name}: {points} = {dot(QUESTION, page):.2f}   length {length(page):.2f}")
    print(f"length of the question: {length(QUESTION):.2f}")
    print("\nPage B gets longer, in the same direction")
    for times in (1, 2, 3, 10):
        b = [times * x for x in PAGES["B"]]
        first = "B" if dot(QUESTION, b) > dot(QUESTION, PAGES["A"]) else "A"
        print(f"  {times:2} times: length {length(b):5.2f}   dot {dot(QUESTION, b):.2f} (first: {first})   cosine {similarity(QUESTION, b):.2f}")
    sims = {name: similarity(QUESTION, page) for name, page in PAGES.items()}
    dists = {name: distance(QUESTION, page) for name, page in PAGES.items()}
    print("\nsimilarity:", {k: round(v, 2) for k, v in sims.items()}, "  high to low:", order(sims, True))
    print("distance:  ", {k: round(v, 2) for k, v in dists.items()}, "  low to high:", order(dists, False))
    print("distance, the wrong sort, high to low:", order(dists, True))
