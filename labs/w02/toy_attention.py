# w02/toy_attention.py
# Attention for one token, with tiny made-up vectors.
# Real models learn these numbers and use far more of them per token.
import math

# Keys: what each token offers to others.
KEYS = {
    "card":     [1.0, 0.0, 0.0],
    "was":      [0.0, 0.1, 1.0],
    "declined": [0.2, 1.0, 0.0],
    "because":  [0.0, 0.2, 0.8],
    "it":       [0.5, 0.0, 0.3],
}
# Values: what each token passes on (made up: [thing-ness, action-ness]).
VALUES = {
    "card": [1.0, 0.0], "was": [0.0, 0.2], "declined": [0.1, 1.0],
    "because": [0.0, 0.1], "it": [0.4, 0.0],
}
# Query: what "it" is looking for (roughly: a thing it could refer to).
QUERY_IT = [3.0, 0.4, 0.0]
SCALE = math.sqrt(len(QUERY_IT))   # real models divide by the square root of the vector size


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


# 1. Score: dot product of the query with every key, then scale.
scores = {tok: dot(QUERY_IT, key) / SCALE for tok, key in KEYS.items()}
# 2. Normalize: softmax turns scores into weights that add up to 1.
exps = {tok: math.exp(s) for tok, s in scores.items()}
total = sum(exps.values())
weights = {tok: e / total for tok, e in exps.items()}
# 3. Mix: weighted sum of the value vectors.
mixed = [sum(weights[tok] * VALUES[tok][i] for tok in KEYS) for i in range(2)]

print("token      score   weight")
for tok in KEYS:
    bar = "#" * round(weights[tok] * 40)
    print(f"{tok:9} {scores[tok]:6.2f}   {weights[tok]:5.1%}  {bar}")
print("\nupdate for 'it':", [round(x, 2) for x in mixed])
