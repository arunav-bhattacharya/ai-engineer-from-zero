# w04/test_time_compute.py
# Spend more compute at answer time: ask N times, then pick one answer.
# Part 1: a majority vote, first over answers with no steps, then over answers with steps.
# Part 2: best-of-N. Keep the shortest draft that passes checks written in code.
from collections import Counter

from llm import chat
from w04.cot_compare import EXPECTED, PROMPTS, final_number

N = 5
TEMPERATURE = 0.8   # the runs must differ; a model that rejects temperature does not get it
SMS = "Write one SMS saying $84.20 is due on Nov 14. Under 160 characters. No links. Reply with the SMS only."


def ask(prompt, n):
    """N separate calls. Each call returns one answer."""
    return [chat([{"role": "user", "content": prompt}], temperature=TEMPERATURE) or "" for _ in range(n)]


def vote(answers):
    """Return the most common answer and its count. None is a reply with no answer line."""
    counts = Counter(a for a in answers if a is not None)
    return counts.most_common(1)[0] if counts else (None, 0)


def failed_checks(text):
    checks = {"length": len(text) <= 160, "amount": "$84.20" in text,
              "date": "Nov 14" in text, "no link": "http" not in text.lower()}
    return [name for name, ok in checks.items() if not ok]


def main():
    for name in ("direct", "step by step"):
        answers = [final_number(reply) for reply in ask(PROMPTS[name], N)]
        winner, count = vote(answers)
        print(f"{name}: {answers}")
        print(f"  vote: {winner} ({count} of {N} agree), correct: {winner == EXPECTED}")
        if count < 0.8 * N:
            print("  weak agreement: send this case to a person")

    best = None
    for i, draft in enumerate(ask(SMS, N), start=1):
        draft = draft.strip()
        failed = failed_checks(draft)
        print(f"draft {i} ({len(draft)} chars): {'pass' if not failed else 'fail: ' + ', '.join(failed)}")
        if not failed and (best is None or len(draft) < len(best)):
            best = draft
    print("chosen:", best or "none passed, so ask a person")


if __name__ == "__main__":
    main()
