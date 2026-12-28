# w04/vote_steps.py
# Two small calculations: the sums behind one balance, and when a vote of three helps. No model call needed.
#   uv run python w04/vote_steps.py
BILL = [("bill", 1240), ("first payment", -30), ("second payment", -450), ("late fee", 30)]


def balance_steps(rows):
    """One small sum for each line. Each line starts from the result above it."""
    result, lines = 0, []
    for _, amount in rows:
        result += amount
        lines.append(result)
    return lines


def vote_of_three(right):
    """Of 1,000 votes: all three tries right, exactly two right. Each try is right in `right` of 10 cases,
    the tries do not influence each other, and all wrong tries give the same wrong number."""
    two_right = 1000 * right * right // 100      # the first two tries are right
    all_right = two_right * right // 10
    one_wrong = two_right - all_right            # the third try is wrong
    return all_right, 3 * one_wrong              # the wrong try can be the first, the second or the third


if __name__ == "__main__":
    for (name, amount), result in zip(BILL, balance_steps(BILL)):
        print(f"{name:15} {amount:+6,} -> {result:5,}")
    for right in (8, 4):
        three, two = vote_of_three(right)
        print(f"right {right} of 10: all right {three}, two right {two}, "
              f"vote {three + two} of 1,000, one try {right * 100}")
