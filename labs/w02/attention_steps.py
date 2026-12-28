# w02/attention_steps.py
# Attention, built from the simplest try. The numbers are small, so you can check each result in your head.
# Sentence: The card was declined because it had expired.
import math

NAMES = ["thing", "action", "small word"]
# Three questions about each word: is it a thing, an action, a small word? 1 is yes, 0 is no.
OWN = {
    "card":     [1, 0, 0],
    "was":      [0, 0, 1],
    "declined": [0, 1, 0],
    "because":  [0, 0, 1],
    "it":       [0, 0, 1],
}
# Three tables. One row for each kind of word: thing, action, small word. A real model learns these numbers.
ASK = [[0, 3, 0],    # a thing looks for an action
       [3, 0, 0],    # an action looks for a thing
       [3, 0, 0]]    # a small word looks for a thing
IS = [[1, 0, 0],     # the key: each word says what it is
      [0, 1, 0],
      [0, 0, 1]]
GIVE = [[1, 0, 0],   # the value: a thing and an action give their meaning
        [0, 1, 0],
        [0, 0, 0]]   # a small word gives nothing
SCALE = 1.0          # a real model divides each score by the square root of the length of a key


def match(a, b):
    """The dot product: multiply place by place, and add. A place gets points only if both lists have something there."""
    return sum(x * y for x, y in zip(a, b))


def times(word, table):
    """A list times a table: take each row as many times as the number of the word says, and add the rows."""
    return [sum(n * row[i] for n, row in zip(word, table)) for i in range(len(table[0]))]


def softmax(scores):
    """Scores to shares. Step 1: e to the power of each score. Step 2: divide by the sum."""
    up = [math.exp(s) for s in scores]
    return [u / sum(up) for u in up]


def show(row):
    return "  ".join(f"{name} {x:.2f}" for name, x in zip(NAMES, row))


def one_round(query, keys, values, words):
    """Scores, shares and mix for one query."""
    scores = [match(query, key) / SCALE for key in keys]
    shares = softmax(scores)
    for word, score, share in zip(words, scores, shares):
        print(f"  {word:9} score {score:4.1f}   e^score {math.exp(score):6.1f}   share {share:4.0%}")
    result = times(shares, values)
    print("  mix:", show(result))
    return result


def layer(lists):
    """All words do their round at the same time. Each one sees only itself and the words before it."""
    new = []
    for i, own in enumerate(lists):
        seen = lists[:i + 1]
        shares = softmax([match(times(own, ASK), times(w, IS)) / SCALE for w in seen])
        mix = times(shares, [times(w, GIVE) for w in seen])
        new.append([a + b for a, b in zip(own, mix)])
    return new


words, own = list(OWN), list(OWN.values())
print("Try 1: the same share for each word")
print("  mix:", show(times([1 / 5] * 5, own)))

print("\nTry 2: compare what each word is")
for word in words:
    print(f"  it and {word:9} {match(OWN['it'], OWN[word])}")

query = times(OWN["it"], ASK)
print("\nTry 3: the table ASK makes the query of \"it\":", query)
one_round(query, own, own, words)

print("\nTry 4: the table GIVE makes the values")
mix = one_round(query, [times(w, IS) for w in own], [times(w, GIVE) for w in own], words)
print("  it, before:", show(OWN["it"]))
print("  it, after: ", show([a + b for a, b in zip(OWN["it"], mix)]))

print("\nWhy e to the power: the scores 2, 1 and -1")
three = [2, 1, -1]
print("  divide by the sum:", "  ".join(f"{s / sum(three):.0%}" for s in three))
print("  e to the power:   ", "  ".join(f"{math.exp(s):.1f}" for s in three))
print("  softmax:          ", "  ".join(f"{s:.0%}" for s in softmax(three)))

print("\nEach word looks only at itself and back (causal mask)")
for i, word in enumerate(words):
    print(f"  {word:9}", "  ".join(f"{s:4.0%}" for s in softmax([match(times(own[i], ASK), w) for w in own[:i + 1]])))

print("\nTwo questions of \"declined\": what was declined, and when?")
seen = own[:3]
for name, q in (("one query for both", [3, 0, 3]), ("head 1: which thing", [3, 0, 0]), ("head 2: which small word", [0, 0, 3])):
    print(f"  {name:25}", "  ".join(f"{w} {s:.0%}" for w, s in zip(words, softmax([match(q, k) for k in seen]))))

print("\nThe second layer: the same tables, the new numbers")
first = layer(own)
for word, row in zip(words, first):
    print(f"  {word:9}", show(row))
query = times(first[4], ASK)
print("  the new query of \"it\":", show(query))
mix = one_round(query, [times(w, IS) for w in first], [times(w, GIVE) for w in first], words)
print("  it, after layer 2:", show([a + b for a, b in zip(first[4], mix)]))
