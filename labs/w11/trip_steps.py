# w11/trip_steps.py
"""Fast serving by hand: the time of one memory trip, places that fill again, and guessed words.
Run: uv run python w11/trip_steps.py
"""
MEMORY_GB_PER_S, MODEL_GB = 3_350, 16      # data sheet of the H100; 8 billion weights with 16 bits
ANSWERS = [1, 9, 1, 9]                     # our example: the tokens of four answers
GUESS = ["your", "payment", "is", "open"]  # our example: the small model writes these words
OWN = ["your", "payment", "was", None]     # the word of the large model at each place


def trips_per_second():
    return MEMORY_GB_PER_S / MODEL_GB


def fixed_groups(answers, places):
    """Each group runs until its longest answer is ready."""
    return sum(max(answers[i:i + places]) for i in range(0, len(answers), places))


def refill(answers, places):
    """After each step, a free place takes the next answer."""
    queue, running, steps = list(answers), [], 0
    while queue or running:
        while queue and len(running) < places:
            running.append(queue.pop(0))
        steps += 1
        running = [left - 1 for left in running if left > 1]
    return steps


def check(guess, own):
    """Keep the guesses up to the first wrong one, and there take the word of the large model."""
    kept = []
    for small, large in zip(guess, own):
        kept.append(large)
        if small != large:
            break
    return kept


if __name__ == "__main__":
    n = trips_per_second()
    print(f"one trip: {1000 / n:.1f} thousandths of a second, {n:.0f} trips in one second")
    print(f"tokens in one second: one user {n:.0f}, eight users {8 * n:,.0f}")
    print(f"answers {ANSWERS}, two places: fixed groups {fixed_groups(ANSWERS, 2)} steps, refill {refill(ANSWERS, 2)} steps")
    words = check(GUESS, OWN)
    print(f"one trip with guesses gives {len(words)} words: {' '.join(words)}")
