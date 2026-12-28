# w02/attention_steps.py
# Attention, built from the simplest try. Each try uses the same small table.
# Sentence: The card was declined because it had expired.
import math

NAMES = ["thing", "action", "small word"]
# What each word is. Made-up numbers. A real model learns them, and has thousands for each word.
OWN = {
    "card":     [1.0, 0.0, 0.0],
    "was":      [0.0, 0.1, 1.0],
    "declined": [0.2, 1.0, 0.0],
    "because":  [0.0, 0.2, 0.8],
    "it":       [0.4, 0.0, 0.9],
}


def match(a, b):
    """The dot product: multiply number by number, and add."""
    return sum(x * y for x, y in zip(a, b))


def softmax(scores):
    """Scores to shares. e to the power of a score is always above zero. Then divide by the sum."""
    up = [math.exp(s) for s in scores]
    return [u / sum(up) for u in up]


def mix(shares, lists):
    return [sum(s * row[i] for s, row in zip(shares, lists)) for i in range(3)]


def show(row):
    return "  ".join(f"{name} {x:.2f}" for name, x in zip(NAMES, row))


def attend(query, values):
    """One round: scores, shares, mix."""
    scores = [match(query, key) / math.sqrt(3) for key in OWN.values()]
    shares = softmax(scores)
    for word, score, share in zip(OWN, scores, shares):
        print(f"  {word:9} score {score:4.2f}   share {share:5.1%}")
    result = mix(shares, values)
    print("  mix:", show(result))
    return result


own = list(OWN.values())
gives = [[thing, action, 0.0] for thing, action, small in own]   # what a word gives: its meaning, without "small word"

print("Try 1: the same share for each word")
print("  mix:", show(mix([1 / 5] * 5, own)))

print("\nTry 2: compare what each word is")
for word, m in sorted(((w, match(OWN["it"], v)) for w, v in OWN.items()), key=lambda x: -x[1]):
    print(f"  it and {word:9} {m:.2f}")

print("\nTry 3: \"it\" has a second list, the query: which thing?")
attend([3.0, 0.4, 0.0], own)

print("\nTry 4: each word also has a third list, the value")
new = [a + b for a, b in zip(OWN["it"], attend([3.0, 0.4, 0.0], gives))]
print("  it, before:", show(OWN["it"]))
print("  it, after: ", show(new))

print("\nThe second question: what happened?")
attend([0.2, 3.0, 0.0], gives)
print("\nBoth questions in one round")
attend([3.2, 3.4, 0.0], gives)

print("\nWhy e to the power: the scores 2, 1 and -1")
three = [2, 1, -1]
print("  divide by the sum:", "  ".join(f"{s / sum(three):.0%}" for s in three))
print("  softmax:          ", "  ".join(f"{s:.0%}" for s in softmax(three)))
