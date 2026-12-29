# w08/flat_rounds.py: after how many rounds with no better number does a repair loop stop?
# The small case of the video "Know when a repair loop is stuck". Run: uv run python w08/flat_rounds.py   (no model, no key)
def stops_after(counts, patience=2):
    """counts[0] is the number before any repair. Returns the round of the stop, or None. The rule of loop_progress.py."""
    lowest, flat = counts[0], 0
    for rnd, count in enumerate(counts[1:], 1):
        flat = 0 if count < lowest else flat + 1
        lowest = min(lowest, count)
        if flat == patience:
            return rnd
    return None


if __name__ == "__main__":
    for name, counts in [("the loop of Olivia", [4, 4, 4]), ("one repaired, one broken", [4, 4, 1]),
                         ("your turn", [5, 5, 3, 3, 3]), ("up and down", [4, 2, 4, 3])]:
        print(f"{name:25} {counts}  one flat round: {stops_after(counts, 1)}   two flat rounds: {stops_after(counts)}")
