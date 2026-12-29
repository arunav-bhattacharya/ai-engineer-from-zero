# w09/replay_steps.py
# Replay in a few lines: a new worker runs the same code from the top and takes each finished result from the history.
# The second part adds the waits between the tries. Plain Python: no Temporal, no model, no key.
#   uv run python w09/replay_steps.py
HISTORY = [("ask the model", "find the bill"), ("find the bill", "wool bill, $96.50"), ("ask the model", "pay this bill")]
CODE = ["ask the model", "find the bill", "ask the model", "wait for the yes", "pay"]


def replay(code, history):
    """Go down the code and the history together. Return the lines of this walk, and how it ends."""
    walk = []
    for number, step in enumerate(code, 1):
        if number > len(history):
            return walk, f"line {number}: no result for '{step}', so the real work goes on here"
        name, result = history[number - 1]
        if name != step:
            return walk, f"line {number}: the code wants '{step}', the history has '{name}': stop with an error"
        walk.append(f"line {number}: {step} -> {result}")
    return walk, "all steps are finished"


def pay_day(hour, minute):
    """A rule that asks the clock: before 18:00 the app pays today."""
    return "today" if (hour, minute) < (18, 0) else "tomorrow"


def waits(tries, first=2, limit=30):
    """The wait before each new try: two times as long each time, up to the limit."""
    return [min(first * 2 ** n, limit) for n in range(tries)]


if __name__ == "__main__":
    for title, code in (("the same code", CODE), ("a new first step", ["run a tool"] + CODE),
                        ("a new step after the second one", CODE[:2] + ["run a tool"] + CODE[2:])):
        walk, end = replay(code, HISTORY)
        print(title, *walk, end, sep="\n  ")
    print("17:59 ->", pay_day(17, 59), "| 18:05 ->", pay_day(18, 5))
    w = waits(5)
    print("waits", w, "= tries after", [sum(w[:n + 1]) for n in range(5)], "seconds")
    print("100 runs in the first minute: one try each second", 100 * 60, "| with these waits", 100 * len(w))
    print("with no limit:", waits(8, limit=10**6))
