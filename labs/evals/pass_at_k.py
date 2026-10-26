# evals/pass_at_k.py
"""Functional correctness: run each generated function against unit tests, then compute pass@k.
Run from the repo root: uv run python evals/pass_at_k.py
"""
import math
import subprocess
import sys

# Five answers a model gave to: "Write business_day_before(d): the last weekday before date d."
SAMPLES = [
    "def business_day_before(d):\n    return d - timedelta(days=1)",
    "def business_day_before(d):\n    d -= timedelta(days=1)\n    while d.weekday() >= 5:\n        d -= timedelta(days=1)\n    return d",
    "def business_day_before(d):\n    back = 3 if d.weekday() == 0 else 1\n    return d - timedelta(days=back)",
    "def business_day_before(d):\n    back = {0: 3, 6: 2}.get(d.weekday(), 1)\n    return d - timedelta(days=back)",
    "def business_day_before(d)\n    return d",   # does not even parse
]

TESTS = """
assert business_day_before(date(2026, 11, 18)) == date(2026, 11, 17)   # Wednesday -> Tuesday
assert business_day_before(date(2026, 11, 16)) == date(2026, 11, 13)   # Monday -> Friday
assert business_day_before(date(2026, 11, 15)) == date(2026, 11, 13)   # Sunday -> Friday
assert business_day_before(date(2026, 11, 14)) == date(2026, 11, 13)   # Saturday -> Friday
"""


def passes(code):
    """Run the code and the tests in a separate Python process, with a time limit.
    Generated code is untrusted: in real use, run this inside a container with no network."""
    program = "from datetime import date, timedelta\n" + code + "\n" + TESTS
    try:
        done = subprocess.run([sys.executable, "-c", program], capture_output=True, timeout=5)
    except subprocess.TimeoutExpired:
        return False
    return done.returncode == 0


def pass_at_k(n, c, k):
    """Chance that at least one of k samples passes, given c of n passed (the Codex paper's estimator)."""
    if n - c < k:
        return 1.0
    return 1 - math.comb(n - c, k) / math.comb(n, k)


if __name__ == "__main__":
    results = [passes(code) for code in SAMPLES]
    for i, ok in enumerate(results, start=1):
        print(f"sample {i}: {'pass' if ok else 'fail'}")
    n, c = len(results), sum(results)
    for k in (1, 3):
        print(f"pass@{k} = {pass_at_k(n, c, k):.2f}")
