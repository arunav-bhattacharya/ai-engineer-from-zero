# w06/one_number.py
"""Two customers, and only one number is different. Can the fast search see it?
Needs the index of rag/ and the local embedding model, the same as w06/emma_pool.py.
Run: uv run python w06/one_number.py          (the fast search, and the time for all texts)
     uv run python w06/one_number.py --llm    (the chat model reads the question and the text together)
"""
import math
import sys

QUESTIONS = ["I agreed to 40 dollars, but you tried to take 60.",
             "I agreed to 40 dollars, but you tried to take 40."]
PROMPT = ("Question of a customer: {question}\n\nHelp text: {text}\n\n"
          "How well does this help text answer the question? Give 0 to 10 points. Reply with the number only.")


def similarity(a, b):
    """Cosine similarity: multiply in pairs, add, divide by the two lengths."""
    return sum(x * y for x, y in zip(a, b)) / math.sqrt(sum(x * x for x in a) * sum(y * y for y in b))


def seconds_for(texts, seconds_per_text=1):
    """The second step reads each text one time, after the question comes."""
    return texts * seconds_per_text


if __name__ == "__main__":
    from emma_pool import HITS, RIGHT, fast_search
    from llm import chat, embed
    from rag.hybrid import PROVIDER, QUERY_PREFIX

    one, two = embed([QUERY_PREFIX + q for q in QUESTIONS], provider=PROVIDER)
    print(f"Similarity of the two questions: {similarity(one, two):.2f}")
    right = next(h["text"] for h in HITS if h["id"] == RIGHT)
    for question in QUESTIONS:
        place = [h["id"] for h in fast_search(question)].index(RIGHT) + 1
        print(f"{question}\n  fast search: {RIGHT} at place {place}")
        if "--llm" in sys.argv:
            message = PROMPT.format(question=question, text=right)
            print("  chat model, points:", chat([{"role": "user", "content": message}], temperature=0).strip())
    for texts in (20, 10_000):
        print(f"{texts:6,} texts, one second each: {seconds_for(texts):6,} s = {seconds_for(texts) / 3600:.1f} hours")
