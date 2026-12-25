# evals/arena.py
"""Turn many pairwise results into one score per variant (Bradley-Terry), like an arena leaderboard.
No model needed: uv run python evals/arena.py
"""
from collections import defaultdict
from itertools import combinations

# (x, y, winner): winner is x, y or "tie". In real use, these come from evals.pairwise.compare.
RESULTS = (
    [("prompt-v1", "prompt-v2", "prompt-v2")] * 14 + [("prompt-v1", "prompt-v2", "prompt-v1")] * 4
    + [("prompt-v1", "prompt-v2", "tie")] * 2
    + [("prompt-v2", "prompt-v3", "prompt-v3")] * 11 + [("prompt-v2", "prompt-v3", "prompt-v2")] * 9
    + [("prompt-v1", "prompt-v3", "prompt-v3")] * 17 + [("prompt-v1", "prompt-v3", "prompt-v1")] * 3
)


def bradley_terry(results, rounds=500):
    """Give each variant a strength s, so that P(x beats y) = s[x] / (s[x] + s[y]).
    Ties count as half a win for each side. One extra tie per pair keeps an unbeaten variant finite."""
    names = sorted({n for x, y, _ in results for n in (x, y)})
    wins, games = defaultdict(float), defaultdict(float)
    for x, y in combinations(names, 2):        # the extra tie, a small prior
        wins[x] += 0.5; wins[y] += 0.5; games[x, y] += 1; games[y, x] += 1
    for x, y, w in results:
        games[x, y] += 1; games[y, x] += 1
        if w == "tie":
            wins[x] += 0.5; wins[y] += 0.5
        else:
            wins[w] += 1
    s = {n: 1.0 for n in names}
    for _ in range(rounds):   # the standard update: wins divided by expected games won per unit strength
        s = {i: wins[i] / sum(games[i, j] / (s[i] + s[j]) for j in names if j != i) for i in names}
        mean = sum(s.values()) / len(s)
        s = {n: v / mean for n, v in s.items()}
    return s


if __name__ == "__main__":
    s = bradley_terry(RESULTS)
    base = "prompt-v1"
    print(f"{len(RESULTS)} comparisons\n")
    for name in sorted(s, key=s.get, reverse=True):
        print(f"{name}  strength {s[name]:.2f}  chance to beat {base}: {s[name] / (s[name] + s[base]):.0%}")
