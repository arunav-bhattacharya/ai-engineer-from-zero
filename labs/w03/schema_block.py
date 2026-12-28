# w03/schema_block.py
# What a schema does to the chances of the next piece, with example numbers. No model call needed.
#   uv run python w03/schema_block.py
AMOUNT = {"about": 50, "1": 30, "4": 10, "maybe": 10}       # the email has an amount: 120.50
NO_AMOUNT = {"not given": 90, "4": 6, "null": 4}            # the message has no amount


def block(chances, allowed):
    """Keep only the pieces that the schema permits."""
    return {piece: c for piece, c in chances.items() if allowed(piece)}


def share_again(left):
    """Divide by the sum, so that all chances together are 100 percent again."""
    total = sum(left.values())
    return {piece: 100 * c / total for piece, c in left.items()}


def number(piece):
    return piece.isdigit()


def number_or_null(piece):
    return number(piece) or piece == "null"


if __name__ == "__main__":
    for title, chances, allowed in (
        ("amount in the email, number or null", AMOUNT, number_or_null),
        ("no amount, number or null", NO_AMOUNT, number_or_null),
        ("no amount, only a number", NO_AMOUNT, number),
    ):
        left = block(chances, allowed)
        print(f"{title}: {chances}")
        print(f"  left {left}, sum {sum(left.values())} -> {share_again(left)}")
