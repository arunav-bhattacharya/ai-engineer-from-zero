# w02/block_steps.py
# One decoder block in small steps: why it adds, why it has a norm, a feed-forward network and a rotation.
# The words and their numbers are the ones of attention_steps.py. All numbers here are made up, so you can check them.
import math

# Three questions about each word: is it a thing, an action, a small word? 1 is yes, 0 is no.
OWN = {"card": [1, 0, 0], "was": [0, 0, 1], "declined": [0, 1, 0]}
ASK = [[0, 3, 0], [3, 0, 0], [3, 0, 0]]    # the query: a thing looks for an action, the others look for a thing
GIVE = [[1, 0, 0], [0, 1, 0], [0, 0, 0]]   # the value: a small word gives nothing


def match(a, b):
    """The dot product: multiply place by place, and add."""
    return sum(x * y for x, y in zip(a, b))


def times(row, table):
    """A list times a table: take each table row as many times as the number says, and add."""
    return [sum(n * line[i] for n, line in zip(row, table)) for i in range(len(table[0]))]


def softmax(scores):
    top = max(scores)
    up = [math.exp(s - top) for s in scores]
    return [u / sum(up) for u in up]


def attention(rows):
    """The mix for each word. A word sees only itself and the words before it. The key is the row itself."""
    mixes = []
    for i, row in enumerate(rows):
        seen = rows[:i + 1]
        parts = softmax([match(times(row, ASK), key) for key in seen])
        mixes.append(times(parts, [times(r, GIVE) for r in seen]))
    return mixes


def add(a, b):
    return [x + y for x, y in zip(a, b)]


def size(row):
    """The root mean square: each number times itself, the mean, then the square root."""
    return math.sqrt(sum(x * x for x in row) / len(row))


def norm(row):
    return [x / size(row) for x in row]


def event(thing, action):
    """One new number of a feed-forward network: 1 only if both facts are there."""
    return max(0, thing + action - 1)


def turn(position, degrees=10):
    """The arrow (1, 0), turned by an angle that grows with the position."""
    angle = math.radians(position * degrees)
    return [math.cos(angle), math.sin(angle)]


def main():
    words, rows = list(OWN), list(OWN.values())
    show = lambda row: "  ".join(f"{x:.2f}" for x in row)

    print("1. The row of \"declined\" in one head")
    scores = [match(times(OWN["declined"], ASK), key) for key in rows]
    print("  scores:", scores, "  e to the power:", show([math.exp(s) for s in scores]))
    print("  parts: ", show(softmax(scores)))
    mix = attention(rows)[2]
    print("  mix:   ", show(mix), "  (thing, action, small word)")

    print("\n2. Replace the row, or add to it?")
    print("  replace:", show(mix), "  after a second block:", show(attention(attention(rows))[2]))
    after = [add(r, m) for r, m in zip(rows, attention(rows))]
    for word, row in zip(words, after):
        print(f"  add, {word:9}", show(row))

    print("\n3. The numbers grow: \"thing\" of card after each block")
    grow, now = [], rows
    for _ in range(10):
        now = [add(r, m) for r, m in zip(now, attention(now))]
        grow.append(round(now[0][0]))
    print(" ", grow)
    for pair in ([1, 0], [100, 0]):
        print(f"  scores {pair}: parts {show(softmax(pair))}")

    print("\n4. The norm divides a row by its size")
    for row in ([1, 7], [10, 70]):
        print(f"  {row}: size {size(row):.0f}, result {show(norm(row))}")

    print("\n5. A new fact: a thing and an action together")
    for name, thing, action in (("no fact", 0, 0), ("only a thing", 1, 0), ("only an action", 0, 1), ("both", 1, 1)):
        print(f"  {name:15} sum {thing + action}   minus one {thing + action - 1:2}   cut at zero {event(thing, action)}")

    print("\n6. The order: multiply by the position, or turn?")
    print("  arrows (1, 0) and (1, 0):", match([1, 0], [1, 0]), "  (1, 0) and (0, 1):", match([1, 0], [0, 1]))
    for a, b in ((5, 3), (105, 103), (5, 1), (37, 1)):
        print(f"  positions {a:3} and {b:3}: multiply {a * b:6,}   angles {a * 10:5,} and {b * 10:5,}   "
              f"difference {(a - b) * 10:3}   score {match(turn(a), turn(b)):.2f}")


if __name__ == "__main__":
    main()
