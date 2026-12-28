# w13/token_steps.py
# A signature made by hand, in three tries. Made-up small numbers, no library.
#   uv run python w13/token_steps.py
# A real signature uses a hash and numbers with hundreds of digits: helper/identity.py checks one.

BOB, ALICE = 14, 13            # the number in the body of the token
SECRET = 7                     # only the sign-in service knows it
PUBLIC, SIZE = 3, 55           # everybody can know these two


def check_sum(user):
    """Try 1: a calculation that everybody can do."""
    return user * 3


def last_digit(user, secret=SECRET):
    """Try 2: a secret in the calculation, as in w09/review_steps.py. The app must know the secret too."""
    return secret * user % 10


def sign(user):
    """Try 3: multiply the user number by itself, seven times in the product, and keep the rest after division by 55."""
    return user ** SECRET % SIZE


def opened(signature):
    """The app needs only the public numbers: three times in the product, then the rest."""
    return signature ** PUBLIC % SIZE


if __name__ == "__main__":
    print("try 1, check sum:  Bob", check_sum(BOB), " Alice", check_sum(ALICE), " Bob can calculate both")
    print("try 2, last digit: Bob", SECRET * BOB, "->", last_digit(BOB), " Alice", SECRET * ALICE, "->", last_digit(ALICE))
    s = sign(BOB)
    first = s * s
    rest = first % SIZE
    print("try 3, two numbers: signature of Bob", s)
    print(f"  check: {s} x {s} = {first}, {first // SIZE} x {SIZE} = {first - rest}, rest {rest}")
    print(f"         {rest} x {s} = {rest * s}, {rest * s // SIZE} x {SIZE} = {rest * s - opened(s)}, rest {opened(s)}")
    print("  the body says 13, the signature gives", opened(s), "->", "good" if opened(s) == ALICE else "refused")
