# w11/cache_and_tiles.py
"""Why a server keeps keys and values, what one token costs, and attention in two tiles by hand.
Run: uv run python w11/cache_and_tiles.py
"""
from math import exp

LAYERS, HEADS, NUMBERS, BYTES = 80, 8, 128, 2      # Llama 3.1 70B: heads for keys and values, 16-bit numbers
FREE_BYTES = (80 - 42.5 - 5) * 1e9                 # memory, minus the model, minus the software
SCORES, VALUES = [3, 0, 0, 0], [1, 0, 1, 0]        # our example: four old tokens, one number for each value


def tokens_calculated(text, answer, keep):
    """How many tokens the model calculates. Without a store, each new token starts again from the first one."""
    return text + answer - 1 if keep else sum(text + i for i in range(answer))


def bytes_per_token():
    return 2 * LAYERS * HEADS * NUMBERS * BYTES    # 2: the key and the value


def note(scores, values):
    """The sum and the mix of one tile, not divided."""
    powers = [exp(s) for s in scores]
    return sum(powers), sum(p * v for p, v in zip(powers, values))


def full(scores, values):
    total, mix = note(scores, values)
    return mix / total


def each_alone(scores, values, tile=2):
    """First try: divide in each tile, then take the middle."""
    parts = [full(scores[i:i + tile], values[i:i + tile]) for i in range(0, len(scores), tile)]
    return parts, sum(parts) / len(parts)


def with_a_note(scores, values, tile=2):
    """Carry the sum and the mix from tile to tile, and divide one time at the end."""
    total = mix = 0
    for i in range(0, len(scores), tile):
        t, m = note(scores[i:i + tile], values[i:i + tile])
        total, mix = total + t, mix + m
    return mix / total


if __name__ == "__main__":
    for text, answer in ((3, 3), (1_000, 100)):
        print(f"text {text:,}, answer {answer}: without a store {tokens_calculated(text, answer, False):,} tokens, "
              f"with a store {tokens_calculated(text, answer, True):,}")
    one = bytes_per_token()
    print(f"one list in one layer: {HEADS * NUMBERS:,} numbers, {HEADS * NUMBERS * BYTES:,} bytes")
    print(f"one token: {one:,} bytes; one gigabyte holds {1e9 / one:,.0f} tokens; {FREE_BYTES / 1e9} GB hold {FREE_BYTES / one:,.0f}")
    print(f"a chat of 1,500 tokens: {1_500 * one / 1e9:.2f} GB")
    print(f"full table: sum {note(SCORES, VALUES)[0]:.0f}, mix {note(SCORES, VALUES)[1]:.0f}, result {full(SCORES, VALUES):.2f}")
    parts, middle = each_alone(SCORES, VALUES)
    print(f"each tile alone: {parts[0]:.2f} and {parts[1]:.2f}, the middle is {middle:.2f}")
    print(f"with a note: {with_a_note(SCORES, VALUES):.2f}")
