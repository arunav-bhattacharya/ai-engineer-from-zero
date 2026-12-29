# w07/search_score_steps.py
"""The place score, the average recall and the limit, with small numbers. No model.
Run: uv run python w07/search_score_steps.py
"""
REAL = [0.8, 0.7, 0.6]      # the best score for each question that the pages answer (made up)
STRANGE = [0.5, 0.4]        # the best score for each question that no page answers (made up)


def place_score(places):
    """Mean reciprocal rank: one divided by the place, then the average."""
    return sum(1 / place for place in places) / len(places)


def average_recall(full, half):
    """full questions have all their texts, half questions have one of two. Return the sum and the average."""
    points = full * 1 + half * 0.5
    return points, points / (full + half)


def try_limit(limit, real=REAL, strange=STRANGE):
    """How many real questions keep a text, and how many strange ones get none?"""
    return sum(s >= limit for s in real), sum(s < limit for s in strange)


if __name__ == "__main__":
    print("Place 1:", place_score([1]), "  place 4:", place_score([4]), "  both:", place_score([1, 4]))
    for full, half in ((16, 2), (17, 1)):
        points, recall = average_recall(full, half)
        print(f"{full} questions with all texts, {half} with a half: {points} of {full + half} = {recall:.0%}")
    for strange in (STRANGE, [0.65, 0.4]):
        print(f"\nReal {REAL}, strange {strange}")
        for limit in (0.45, 0.55, 0.65, 0.68):
            real, none = try_limit(limit, strange=strange)
            print(f"  limit {limit}: {real} of 3 real keep a text, {none} of 2 strange get none")
