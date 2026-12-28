# w05/chunk_steps.py
# Why a chunk with one topic matches better, what the overlap saves, and why a large chunk is mostly useless text.
# The small lists are made up. The words are the real runbook of w05/ask_runbook.py. No model call.
# Run: uv run python w05/chunk_steps.py
import math

QUESTION = [0, 1, 0]                                          # check, restart, call: only about the restart


def score(question, text):
    """Divide the text by its length, then multiply in pairs and add."""
    length = math.sqrt(sum(x * x for x in text))
    return sum(q * x / length for q, x in zip(question, text))


def chunks(words, size=30, overlap=10):
    """The first and the last word of each chunk. The first word of the page is word 1."""
    return [(i + 1, min(i + size, words)) for i in range(0, words - overlap, size - overlap)]


def complete_in(first, last, words=98):
    """Which chunks have the full sentence, from word `first` to word `last`?"""
    return [n for n, (a, b) in enumerate(chunks(words), 1) if a <= first and last <= b]


if __name__ == "__main__":
    print(f"full page with three topics: length {math.sqrt(3):.2f}, score {score(QUESTION, [1, 1, 1]):.2f}")
    print(f"page with four topics: length {math.sqrt(4):.0f}, score {score(QUESTION + [0], [1, 1, 1, 1]):.2f}")
    print(f"chunk with only the restart: score {score(QUESTION, [0, 1, 0]):.2f}")
    print("chunks of 98 words:", chunks(98))
    for name, first, last in (("10 words", 25, 34), ("15 words", 18, 32), ("the warning, 12 words", 38, 49)):
        print(f"sentence from word {first} to {last} ({name}): complete in chunk {complete_in(first, last) or 'none'}")
    for size in (200, 800):
        print(f"14 useful tokens of {size}: {14 / size:.2%}")
