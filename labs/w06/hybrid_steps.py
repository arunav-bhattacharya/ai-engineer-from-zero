# w06/hybrid_steps.py
# Two calculations of hybrid search, built from the simplest try: the weight of a word, and the merge by place.
# The counts 1, 8 and 20 come from our test with 20 texts. The two small texts and their scores are made up.
import math

TEXTS = 20
HAVE = {"R03": 1, "payment": 8, "bank": 20}            # how many of the 20 texts have this word
RIGHT, OTHER = ["bank", "R03"], ["bank", "payment"]    # the words of two small texts


def divided(word):
    """Second try: all texts, divided by the texts with the word."""
    return TEXTS / HAVE[word]


def counted(word):
    """Third try: how many times can you divide this number by 2.7 until 1 is left? This is the logarithm."""
    return math.log(divided(word))


def bm25_weight(word):
    """The weight in BM25: almost the same calculation (as in rag/hybrid.py)."""
    n = HAVE[word]
    return math.log(1 + (TEXTS - n + 0.5) / (n + 0.5))


def score(text, weight):
    """The score of a text: the sum of the weights of its words."""
    return sum(weight(word) for word in text)


def merge(places, fixed=60):
    """The points of one text: 1 / (fixed + place) for each list that has it."""
    return sum(1 / (fixed + place) for place in places)


if __name__ == "__main__":
    print("The weight of a word")
    print(f"  {'':10}{'texts':>6}{'divided':>9}{'counted':>9}{'BM25':>7}")
    for word, n in HAVE.items():
        print(f"  {word:10}{n:6}{divided(word):9.1f}{counted(word):9.2f}{bm25_weight(word):7.2f}")
    print("  20 divided by 2.7, again and again:", *(f"{TEXTS / math.e ** i:.1f}" for i in range(4)))
    print(f"  one of a million texts: {math.log(1_000_000):.1f}")

    print("\nThe score of two texts      right   other")
    for name, weight in (("one point", lambda word: 1), ("divided", divided), ("counted", counted), ("BM25", bm25_weight)):
        print(f"  {name:24}{score(RIGHT, weight):7.2f}{score(OTHER, weight):8.2f}")

    print(f"\nAdd two scales: first text {4.0 + 0.5}, second text {3.0 + 0.9:.1f}")

    print("\nMerge by place       2 and 6   1 on one list   20 and 20   3 and 3")
    for fixed in (0, 1, 60, 1_000_000):
        print(f"  add {fixed:<13,}" + "".join(f"{merge(p, fixed):12.7f}" for p in ([2, 6], [1], [20, 20], [3, 3])))
    print("  one place, add 60:", ", ".join(f"place {p} {merge([p]):.4f}" for p in (1, 2, 6, 20)))
