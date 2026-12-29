# w10/guard_count.py
# Two small calculations about a check: what it stops on a normal day, and when a second model saves time.
#   uv run python w10/guard_count.py


def normal_day(messages=1000, bad=10, found=(11, 30), false_stops=(4, 30)):
    """The shares of the test (11 of 30 bad, 4 of 30 fair) on a day with few bad messages."""
    return round(bad * found[0] / found[1]), round((messages - bad) * false_stops[0] / false_stops[1])


def units(messages, stopped, small=1, large=2):
    """The time of the large model alone, and of the small one with a second look at the stopped messages."""
    return messages * large, messages * small + stopped * large


if __name__ == "__main__":
    right, wrong = normal_day()
    print(f"1,000 messages, 10 bad: {right} bad and {wrong} fair ones stop, together {right + wrong}")
    print("a check that stops 1 of 10 fair messages:", normal_day(1000, 0, false_stops=(1, 10))[1], "of 1,000 customers")
    for stopped in (3, 15, 20):
        alone, row = units(30, stopped)
        print(f"30 messages, {stopped} stopped: large alone {alone}, in a row {row}")
