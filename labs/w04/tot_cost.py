# w04/tot_cost.py
"""Count the model calls and tokens of four ways to spend compute at answer time. No model needed.
Tree of thoughts follows the Game of 24 setup of Yao et al. (2023): 3 steps, keep the best 5 states,
and score each candidate thought 3 times. The token counts per call are rough guesses; change them.
Run: uv run python w04/tot_cost.py
     uv run python w04/tot_cost.py --beam 1
"""
import sys


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


STEPS, BEAM, PROPOSALS, VALUE_SAMPLES = 3, arg("--beam", 5), 5, 3
N = 5                                   # tries for the vote and for best-of-N
ANSWER, PROPOSE, VALUE = 300, 150, 40   # output tokens per call, rough guesses


def tree_of_thoughts():
    calls = tokens = 0
    states = 1                          # the first step starts from the question alone
    for _ in range(STEPS):
        candidates = states * PROPOSALS
        calls += states + candidates * VALUE_SAMPLES     # propose from each state, then score each candidate
        tokens += states * PROPOSE + candidates * VALUE_SAMPLES * VALUE
        states = min(BEAM, candidates)                   # keep the best few
    return calls, tokens


rows = {
    "chain of thought, 1 try": (1, ANSWER),
    f"self-consistency, vote of {N}": (N, N * ANSWER),
    f"best-of-{N} with a code check": (N, N * ANSWER),
    f"tree of thoughts, beam {BEAM}": tree_of_thoughts(),
}
print(f"{'method':32} {'calls':>6} {'output tokens':>14} {'vs one try':>11}")
for name, (calls, tokens) in rows.items():
    print(f"{name:32} {calls:6} {tokens:14,} {tokens / ANSWER:10.0f}x")
print("\nGame of 24 with GPT-4 (Yao et al.): chain of thought solved 4%, tree of thoughts with beam 5 solved 74%.")
print("A big gain on a puzzle with a clear check. Measure your own task before you pay for a tree.")
