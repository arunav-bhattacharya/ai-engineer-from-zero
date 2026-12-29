# w03/cache_steps.py
# Two small calculations: how much of a chat is old text, and when a cache saves money. No model call needed.
#   uv run python w03/cache_steps.py
from w03.cost import cost

MODEL = "claude-sonnet-5-5"                       # example prices, October 2026
INSTRUCTIONS, QUESTION, ANSWER = 1_000, 300, 300  # tokens, the same as in cost.py


def call(n):
    """Call n sends the instructions, all earlier questions and answers, and the new question."""
    return INSTRUCTIONS + (n - 1) * (QUESTION + ANSWER) + QUESTION


def together(n):
    return sum(call(i) for i in range(1, n + 1))


def new(n):
    """The last call holds each text one time, so its size is all the new text."""
    return call(n)


def old(n):
    return together(n) - new(n)


def one_text(tokens, times, cached):
    """Cents to send the same text some times, while the cache still holds it."""
    if not cached:
        return 100 * times * cost(MODEL, tokens_in=tokens)
    return 100 * (cost(MODEL, cache_write=tokens) + (times - 1) * cost(MODEL, cache_read=tokens))


if __name__ == "__main__":
    for n in (1, 2, 3, 20):
        print(f"call {n:2}: {call(n):6,} tokens   together: {together(n):7,}   new: {new(n):6,}   old: {old(n):7,}")
    for times in (1, 2):
        print(f"1,000 tokens, {times} time(s): no cache {one_text(1_000, times, False):.2f} cents, "
              f"cache {one_text(1_000, times, True):.2f} cents")
    write, read = 100 * cost(MODEL, cache_write=new(20)), 100 * cost(MODEL, cache_read=old(20))
    print(f"20 questions: write {write:.2f} + read {read:.2f} = {write + read:.2f} cents, "
          f"no cache {100 * cost(MODEL, tokens_in=together(20)):.2f} cents")
