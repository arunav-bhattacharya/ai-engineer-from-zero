# w04/grounded_answer.py
# Answer only from sources, with quotes that code checks before anyone sees the answer.
# Then count three outcomes: correct, abstained ("I don't know") and wrong.
import json
import re
from llm import chat

FALLBACK = "I don't have that information."
SOURCES = {
    "late-fees": "A late fee of $30 applies if the minimum payment is not received by the due date. "
                 "One late fee per year can be waived on request.",
    "autopay": "Autopay runs at 6 a.m. on the chosen date. If that date is a weekend, "
               "it runs on the next business day.",
}
# (question, a phrase a correct answer must contain, or FALLBACK when the sources cannot answer)
TESTS = [
    ("How much is the late fee?", "$30"),
    ("If my autopay date is a Sunday, when does it run?", "next business day"),
    ("Can I pay my bill in euros?", FALLBACK),
    ("Can you waive two late fees this year?", "one late fee"),
]

SOURCE_BLOCK = "\n".join(f'<source id="{k}">{v}</source>' for k, v in SOURCES.items())
SYSTEM = f"""<sources>
{SOURCE_BLOCK}
</sources>

You answer customer questions for a bill-payment app, using only the sources above.
It is fine to say you don't know. A wrong answer costs the customer money; "I don't know" does not.
First copy the exact sentences you rely on, then write a short answer.
If the sources do not answer the question, set answer to "{FALLBACK}" and quotes to [].
Reply with JSON only: {{"quotes": ["exact sentence from a source"], "answer": "short answer"}}"""


def norm(text):
    return " ".join(str(text).lower().split())


def verify(reply):
    """Return (answer, status). Show the answer only if every quote is in a source."""
    text = re.sub(r"<think>.*?</think>", "", reply or "", flags=re.S)
    match = re.search(r"\{.*\}", text, re.S)
    try:
        data = json.loads(match.group(0)) if match else {}
    except json.JSONDecodeError:
        data = {}
    if not data:
        return FALLBACK, "blocked: no valid JSON"
    answer, quotes = data.get("answer", FALLBACK), data.get("quotes", [])
    if answer == FALLBACK:
        return FALLBACK, "model said it does not know"
    corpus = norm(" ".join(SOURCES.values()))
    if not quotes or not all(norm(q).rstrip(".") in corpus for q in quotes):
        return FALLBACK, "blocked: a quote was not found in the sources"
    return answer, "verified"


def main():
    counts = {"correct": 0, "abstained": 0, "wrong": 0}
    for question, expect in TESTS:
        answer, status = verify(chat([{"role": "user", "content": question}], system=SYSTEM))
        if answer == FALLBACK:
            outcome = "correct" if expect == FALLBACK else "abstained"
        else:
            outcome = "correct" if expect != FALLBACK and expect.lower() in answer.lower() else "wrong"
        counts[outcome] += 1
        print(f"Q: {question}\nA: {answer}\n   [{status}] -> {outcome}\n")
    print(counts)


if __name__ == "__main__":
    main()
