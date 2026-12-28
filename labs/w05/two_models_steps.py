# w05/two_models_steps.py
# Why two models never fit together, and why a cut vector needs normalize. All lists here are made up.
# Run: uv run python w05/two_models_steps.py
import math

OLD = {"fee page": [1, 0], "card page": [0, 1], "question": [1, 0]}   # first place: fee, second place: card
NEW = {name: v[::-1] for name, v in OLD.items()}                      # the new model has the places the other way
FULL = {"fee page": [0.6, 0, 0.8], "card page": [0.8, 0.6, 0], "question": [0.6, 0, 0.8]}


def score(a, b):
    """Multiply in pairs, and add the points."""
    return sum(x * y for x, y in zip(a, b))


def length(a):
    return math.sqrt(score(a, a))


def normalize(a):
    return [x / length(a) for x in a]


def show(title, pages, question):
    points = {name: round(score(pages[name], question), 2) for name in ("fee page", "card page")}
    print(f"{title}: {points}, first: {max(points, key=points.get)}")
    return points


if __name__ == "__main__":
    show("pages old, question old", OLD, OLD["question"])
    show("pages old, question new", OLD, NEW["question"])
    show("pages new, question new", NEW, NEW["question"])
    print("3 and 4: length", length([3, 4]), "normalized", normalize([3, 4]))
    show("three numbers", FULL, FULL["question"])
    cut = {name: v[:2] for name, v in FULL.items()}
    print("lengths after the cut:", {name: round(length(v), 2) for name, v in cut.items()})
    show("cut to two numbers", cut, cut["question"])
    again = {name: normalize(v) for name, v in cut.items()}
    show("cut and normalized", again, again["question"])
    for size in (768, 3072):
        print(f"{size} numbers x 4 bytes = {size * 4:,} bytes, one million vectors: {size * 4 / 1000:.1f} gigabytes")
