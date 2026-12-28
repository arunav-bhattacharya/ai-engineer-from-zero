# w05/shrink_steps.py
# How a small code stands for a vector, with numbers that you can check by hand. All vectors here are made up.
# w05/shrink_index.py measures the same ways on 20,000 vectors of 768 numbers.
LOW, HIGH = -0.12, 0.12                                       # the range of one number in the vector
QUESTION = [0.9, 0.1]
TEXTS = {"right": [0.8, -0.1], "wrong": [0.1, 0.9]}
PIECE = [0.48, 0.25]                                          # one piece, and its list of typical pieces (as in pq_toy.py)
TYPICAL = [[0.1, 0.1], [0.5, 0.2], [0.2, 0.6], [0.7, 0.7]]


def nearest_mark(number, marks):
    """How many steps from the start of the ruler? Returns the exact number of steps, the mark, and the number read back."""
    step = (HIGH - LOW) / (marks - 1)
    steps = (number - LOW) / step
    mark = round(steps)
    return steps, mark, LOW + mark * step


def match(a, b):
    """The score with full numbers: multiply in pairs, and add the points."""
    return sum(x * y for x, y in zip(a, b))


def bits(vector):
    """One bit for each number: 1 if it is above zero, 0 if not."""
    return [int(x > 0) for x in vector]


def different(a, b):
    """The score with bits: how many are different? Fewer is better."""
    return sum(x != y for x, y in zip(bits(a), bits(b)))


def chance(texts, candidates, codes=4):
    """The right text has the best code. How likely does it get one of the places on the list?"""
    return min(1, candidates / (texts / codes))


def most_similar(piece):
    """The number of the typical piece with the smallest distance."""
    return min(range(len(TYPICAL)), key=lambda i: sum((x - y) ** 2 for x, y in zip(piece, TYPICAL[i])))


if __name__ == "__main__":
    print("One number on a ruler: 0.031")
    for marks in (4, 256):
        steps, mark, back = nearest_mark(0.031, marks)
        print(f"  {marks:3} marks: step {(HIGH - LOW) / (marks - 1):.5f}, {steps:.1f} steps, mark {mark}, "
              f"back {back:.4f}, moved {abs(back - 0.031):.4f}")

    print("\nThe question", QUESTION, "bits", bits(QUESTION))
    for name, text in TEXTS.items():
        points = " + ".join(f"{x * y:.2f}" for x, y in zip(QUESTION, text))
        print(f"  {name}: {points} = {match(QUESTION, text):.2f}   bits {bits(text)}, different {different(QUESTION, text)}")
    by_bits = sorted(TEXTS, key=lambda t: different(QUESTION, TEXTS[t]))
    print("  first by bits:", by_bits[0], "  after the second look:", max(by_bits, key=lambda t: match(QUESTION, TEXTS[t])))

    print("\nTwo bits, four codes")
    for texts, candidates in ((40, 30), (400, 30), (400, 100)):
        print(f"  {texts} texts, {texts // 4} with the best code, {candidates} candidates: chance {chance(texts, candidates):.0%}")

    i = most_similar(PIECE)
    print(f"\nThe piece {PIECE}: number {i} in the list, back {TYPICAL[i]}")
    print("  bits of the piece", bits(PIECE), "  bits of the typical pieces", [bits(t) for t in TYPICAL])
