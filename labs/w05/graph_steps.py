# w05/graph_steps.py
# How an index walks from neighbor to neighbor, and why it can miss the best offer. All numbers are made up.
# Run: uv run python w05/graph_steps.py
import math

QUESTION = [0.8, 0.3, 0.0]
OFFERS = {"garden chair": [0.0, 0.2, 0.9], "steel ladder": [0.6, 0.6, 0.1],
          "wooden ladder": [0.9, 0.1, 0.0], "apple press": [0.1, 0.9, 0.1]}
# A small net: each offer knows only the offers in its list. The numbers are distances to the question.
LINKS = {"chair": ["steel ladder", "stool"], "steel ladder": ["roof ladder"], "stool": ["best ladder"],
         "roof ladder": [], "best ladder": []}
DISTANCE = {"chair": 9, "steel ladder": 4, "stool": 5, "roof ladder": 6, "best ladder": 1}


def dot(a, b):
    """Multiply at each place, and add the points."""
    return sum(x * y for x, y in zip(a, b))


def cosine_distance(a, b):
    """One minus the score. Only the direction counts."""
    return 1 - dot(a, b) / math.sqrt(dot(a, a) * dot(b, b))


def straight_distance(a, b):
    """The gap between two dots."""
    return math.dist(a, b)


def steps_on_a_line(offers, links):
    """The steps from the first offer to the last one. The links are tried from long to short."""
    left, steps = offers - 1, []
    for link in links:
        steps.append(left // link)
        left %= link
    return steps, left


def search(places, distance=DISTANCE, start="chair"):
    """Follow the links of the closest candidate. The list keeps only the best ones: this number is `places`."""
    kept, open_, compared = [start], [start], [start]
    while open_:
        here = min(open_, key=distance.get)
        open_.remove(here)
        if here not in kept:          # better offers took its place
            continue
        for offer in LINKS[here]:
            if offer not in compared:
                compared.append(offer)
                kept = sorted(kept + [offer], key=distance.get)[:places]
                if offer in kept:
                    open_.append(offer)
    return kept[0], compared


if __name__ == "__main__":
    print("The distance of each offer to the question")
    for name, offer in OFFERS.items():
        points = " + ".join(f"{x * y:.2f}" for x, y in zip(QUESTION, offer))
        far = cosine_distance(QUESTION, offer)
        print(f"  {name:14} {points} = {dot(QUESTION, offer):.2f}   score {1 - far:.2f}   distance {far:.2f}")
    print("\n64 offers in a line, from the first to the last")
    for links in ([1], [16], [16, 4, 1]):
        steps, left = steps_on_a_line(64, links)
        print(f"  links {links}: steps {steps}, together {sum(steps)}, places left {left}")
    print("\nA net of five offers")
    for places, stool in ((1, 5), (2, 5), (2, 7), (1, 3)):
        found, compared = search(places, {**DISTANCE, "stool": stool})
        print(f"  {places} place(s), stool {stool}: found {found}, compared {len(compared)}: {', '.join(compared)}")
    print("\nTwo ways to measure, question [1, 1]")
    for offer in ([3, 3], [1, 0]):
        print(f"  {offer}: cosine distance {abs(cosine_distance([1, 1], offer)):.2f}   straight distance {straight_distance([1, 1], offer):.2f}")
