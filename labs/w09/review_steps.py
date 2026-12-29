# w09/review_steps.py
# Two calculations by hand: a toy signature, and how many reports of a reviewer are real. No model.
#   uv run python w09/review_steps.py

SECRET, TEXT = 7, 12                       # made-up small numbers. A real signature uses a hash: w09/review_hook.py


def toy_signature(secret, text):
    """Multiply the secret and the text, and keep the last digit. Too weak for real work."""
    return secret * text % 10


def accepted(text, signature):
    """The hook makes the signature again, with its own secret, and compares."""
    return toy_signature(SECRET, text) == signature


def reports(found, alarms, runs=36, changes=100, bad=10):
    """100 changes, 10 with a fault. Returns the real reports and the false ones, at the rates of our test."""
    return round(bad * found / runs), round((changes - bad) * alarms / runs)


if __name__ == "__main__":
    print(f"{SECRET} x {TEXT} = {SECRET * TEXT}, signature {toy_signature(SECRET, TEXT)}")
    print(f"the text is now 13: {SECRET} x 13 = {SECRET * 13}, signature {toy_signature(SECRET, 13)}, "
          f"accepted with the old one: {accepted(13, 4)}")
    for name, found, alarms in (("small model", 33, 28), ("larger model", 19, 2)):
        real, false = reports(found, alarms)
        print(f"{name}: {real} real and {false} false reports of 100 changes, {real} of {real + false} are real")
