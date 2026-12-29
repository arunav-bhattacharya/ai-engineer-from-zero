# w11/lora_steps.py
"""LoRA by hand: a grid of 4 x 4 and a thin way beside it. All numbers are made up for the example.
Run: uv run python w11/lora_steps.py        (the large example that learns is w11/lora_toy.py)
"""
GRID = [[2, 0, 0, 0],        # the frozen weights: one row for each output
        [1, 1, 0, 2],
        [0, 3, 1, 0],
        [1, 0, 2, 1]]
A = [1, 0, 1, 0]             # one row: which pattern does the adapter look for?
B = [0, 2, 0, 0]             # one column: what does each output get for one point?


def dot(row, numbers):
    """Multiply place by place, and add."""
    return sum(r * n for r, n in zip(row, numbers))


def through(grid, numbers):
    return [dot(row, numbers) for row in grid]


def thin(a, b, numbers):
    """A gives one number, the points. B gives each output its part of them."""
    points = dot(a, numbers)
    return [points * b_i for b_i in b]


def as_grid(*pairs):
    """Each number of a column times each number of its row, and the pairs added."""
    return [[sum(b[i] * a[j] for a, b in pairs) for j in range(4)] for i in range(4)]


def add(x, y):
    return [i + j for i, j in zip(x, y)]


def numbers_in(width, rank):
    return width * width, rank * (width + width)


if __name__ == "__main__":
    text = [1, 0, 1, 1]
    print("frozen grid gives      ", through(GRID, text))
    print("points of A            ", dot(A, text))
    print("thin way gives         ", thin(A, B, text))
    print("both added             ", add(through(GRID, text), thin(A, B, text)))
    print("other text, points of A", dot(A, [0, 1, 0, 1]))
    print("A and B as one grid    ", as_grid((A, B)), "gives", through(as_grid((A, B)), text))
    print("wanted: input 1 adds 2 to output 2, input 3 adds 1 to output 4")
    print("  one pair ", as_grid(([1, 0, 1, 0], [0, 2, 0, 1])))
    print("  two pairs", as_grid(([1, 0, 0, 0], [0, 2, 0, 0]), ([0, 0, 1, 0], [0, 0, 0, 1])))
    for width, rank in ((4, 1), (4096, 1), (4096, 8)):
        print("width %s, rank %s: grid {:,}, A and B {:,}".format(*numbers_in(width, rank)) % (width, rank))
