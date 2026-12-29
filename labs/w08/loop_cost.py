# w08/loop_cost.py: why a long agent run gets expensive so fast. The numbers of the video "The agent loop". (No model, no key)
# Run: uv run python w08/loop_cost.py
START, TURN = 500, 150       # example: tokens of the first call, and tokens that each turn adds to the list
BUDGET = 20_000              # the token limit of agent_loop.py


def call_sizes(calls, start=START, added=None):
    """Tokens of each call. added: the tokens of the new lines after each call (always TURN, if you give nothing)."""
    added = added or [TURN] * (calls - 1)
    return [start + sum(added[:n]) for n in range(calls)]


def times_paid(calls):
    """How often the lines of all turns go out again: calls - 1 for the first turn, then one less for each turn."""
    return sum(range(calls))


def stops_before(sizes, budget=BUDGET):
    """The first call that does not start, because the sum of the calls before it is over the budget."""
    used = 0
    for n, size in enumerate(sizes, 1):
        if used > budget:
            return n
        used += size
    return None


if __name__ == "__main__":
    for calls in (3, 6, 12):
        sizes = call_sizes(calls)
        print(f"{calls:2} calls: {calls} x {START} + {times_paid(calls)} x {TURN} = {sum(sizes):,} tokens")
    print("the first three calls:", call_sizes(3))
    long_file = call_sizes(6, added=[5000, TURN, TURN, TURN, TURN])   # turn one reads one long file
    print("with one long file:", long_file)
    print(f"after five calls: {sum(long_file[:5]):,} tokens, so call {stops_before(long_file)} does not start")
