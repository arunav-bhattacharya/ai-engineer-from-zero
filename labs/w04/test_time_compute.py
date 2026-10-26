# w04/test_time_compute.py
# Spend more compute at answer time: ask N times, then pick one answer.
# Part 1, self-consistency: a majority vote over N answers to the bill question.
# Part 2, best-of-N: keep the shortest draft that passes checks written in code.
import re
from collections import Counter
from llm import chat

N = 5
TEMPERATURE = 0.8   # variety is the point; only the local model uses it
EXPECTED = 790.00   # 1240 - 30 - 450 + 30 late fee

QUESTION = """A customer's statement balance is $1,240.00. The minimum payment is $40.00.
The due date is the 20th. They paid $30.00 on the 5th and $450.00 on the 22nd.
A $30.00 late fee is added if less than the minimum is paid by the due date.
What is the balance after both payments and any fee?
Work it out, then end with one final line: ANSWER: <number>"""

SMS = "Write one SMS saying $84.20 is due on Nov 14. Under 160 characters. No links. Reply with the SMS only."


def ask(prompt, n):
    """N separate calls. Ollama's OpenAI endpoint and Claude return one answer per call."""
    return [chat([{"role": "user", "content": prompt}], temperature=TEMPERATURE) or "" for _ in range(n)]


def final_number(reply):
    found = re.findall(r"ANSWER:\s*\$?([\d,]+(?:\.\d+)?)", reply)
    return round(float(found[-1].replace(",", "")), 2) if found else None


def failed_checks(text):
    checks = {"length": len(text) <= 160, "amount": "$84.20" in text,
              "date": "Nov 14" in text, "no link": "http" not in text.lower()}
    return [name for name, ok in checks.items() if not ok]


# Part 1: self-consistency
answers = [final_number(r) for r in ask(QUESTION, N)]
votes = Counter(a for a in answers if a is not None)
winner, count = votes.most_common(1)[0] if votes else (None, 0)
print("answers:", answers)
print(f"majority: {winner} ({count} of {N} agree), correct: {winner == EXPECTED}")
if count < 0.8 * N:
    print("weak agreement, so flag this case for a person")

# Part 2: best-of-N, with a code check as the scorer
best = None
for i, draft in enumerate(ask(SMS, N), start=1):
    draft = draft.strip()
    failed = failed_checks(draft)
    print(f"draft {i} ({len(draft)} chars): {'pass' if not failed else 'fail: ' + ', '.join(failed)}")
    if not failed and (best is None or len(draft) < len(best)):
        best = draft
print("chosen:", best or "none passed, so fall back or ask a person")
print(f"model calls: {2 * N}, where one try each would have been 2")
