# w11/spec_speedup.py
"""Speculative decoding math from Leviathan et al. (2023), Theorem 3.8.
alpha: the chance that the big model accepts one draft token.
gamma: draft tokens per step. c: the cost of one draft step, as a share of one big-model step.
Run: uv run python w11/spec_speedup.py
"""


def tokens_per_step(alpha, gamma):
    """Expected tokens from one big-model pass: accepted drafts plus the one token it adds."""
    return (1 - alpha ** (gamma + 1)) / (1 - alpha)


def speedup(alpha, gamma, c):
    return tokens_per_step(alpha, gamma) / (gamma * c + 1)


print(f"{'alpha':>5} {'gamma':>5} {'c':>5} {'tokens/step':>12} {'speedup':>8}")
for alpha, gamma, c in [(0.8, 5, 0.05), (0.8, 5, 0.2), (0.5, 5, 0.2), (0.9, 7, 0.05), (0.6, 3, 0.05)]:
    s = speedup(alpha, gamma, c)
    note = "  slower than no draft" if s < 1 else ""
    print(f"{alpha:5.1f} {gamma:5} {c:5.2f} {tokens_per_step(alpha, gamma):12.2f} {s:7.2f}x{note}")

print("\nBest gamma for c = 0.05:")
for alpha in (0.5, 0.7, 0.9):
    best = max(range(1, 21), key=lambda g: speedup(alpha, g, 0.05))
    print(f"  alpha {alpha}: gamma {best}, {speedup(alpha, best, 0.05):.2f}x")
