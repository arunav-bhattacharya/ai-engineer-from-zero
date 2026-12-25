# w04/cot_compare.py
# One bill question with two prompts: the answer only, and the answer after written steps.
# It uses the local model. chat() turns the thinking of that model off, so only the prompt is different.
import re
import time
from llm import chat

RUNS = 5
EXPECTED = 790.00  # 1240 - 30 - 450 + 30 fee (only $30 was paid by the due date)

QUESTION = """A customer's statement balance is $1,240.00. The minimum payment is $40.00.
The due date is the 20th. They paid $30.00 on the 5th and $450.00 on the 22nd.
A $30.00 late fee is added if less than the minimum is paid by the due date.
What is the balance after both payments and any fee?"""

PROMPTS = {
    "direct": QUESTION + "\n\nReply with only one line: ANSWER: <number>",
    "step by step": QUESTION + "\n\nWork through it step by step. "
                    "End with one final line: ANSWER: <number>",
}


def final_number(reply):
    """Take the last 'ANSWER: <number>' line, or None if there is none."""
    found = re.findall(r"ANSWER:\s*\$?([\d,]+(?:\.\d+)?)", reply or "")
    return float(found[-1].replace(",", "")) if found else None


def trial(prompt):
    correct, words, seconds = 0, 0, 0.0
    for _ in range(RUNS):
        start = time.time()
        reply = chat([{"role": "user", "content": prompt}])
        seconds += time.time() - start
        words += len((reply or "").split())
        correct += final_number(reply) == EXPECTED
    return correct, words / RUNS, seconds / RUNS


def main():
    for name, prompt in PROMPTS.items():
        correct, words, secs = trial(prompt)
        print(f"{name:13} correct {correct}/{RUNS}   avg words {words:5.0f}   avg secs {secs:5.1f}")


if __name__ == "__main__":
    main()
