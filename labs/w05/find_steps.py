# w05/find_steps.py
# How a question finds its page, and what it costs to send every page. The small lists are made up.
# Run: uv run python w05/find_steps.py
TOPICS = ("AutoPay", "a fee", "a card")
PIECES = {"AutoPay piece": [1, 0, 0], "late fee piece": [0, 1, 0]}
QUESTION = [1, 0, 0]                                          # the payment day: only about AutoPay


def score(a, b):
    """Multiply at each topic, and add the points."""
    return sum(x * y for x, y in zip(a, b))


if __name__ == "__main__":
    for name, piece in PIECES.items():
        print(f"{name}: " + " + ".join(f"{x}x{y}" for x, y in zip(QUESTION, piece)) + f" = {score(QUESTION, piece)}")
    every_page, search = 60 * 800, 4 * 200
    print(f"all 60 pages: {every_page:,} tokens for each question")
    print(f"4 pieces: {search} tokens for each question, {every_page // search} times less")
    print(f"1,000 questions: {1000 * every_page:,} tokens or {1000 * search:,} tokens")
