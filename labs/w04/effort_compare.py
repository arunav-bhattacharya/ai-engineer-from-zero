# w04/effort_compare.py
# The same bill question on Claude at three effort levels.
# Compare accuracy, output tokens (thinking included) and time.
# Needs ANTHROPIC_API_KEY (w00s). 9 short Haiku 5.5 calls: about one cent at example prices.
import re
import time
import anthropic

MODEL = "claude-haiku-5-5"
EFFORTS = ["low", "medium", "high"]
RUNS = 3
EXPECTED = 790.00

QUESTION = """A customer's statement balance is $1,240.00. The minimum payment is $40.00.
The due date is the 20th. They paid $30.00 on the 5th and $450.00 on the 22nd.
A $30.00 late fee is added if less than the minimum is paid by the due date.
What is the balance after both payments and any fee?
End with one final line: ANSWER: <number>"""

client = anthropic.Anthropic()


def final_number(text):
    found = re.findall(r"ANSWER:\s*\$?([\d,]+(?:\.\d+)?)", text)
    return float(found[-1].replace(",", "")) if found else None


def ask(effort):
    start = time.time()
    resp = client.messages.create(
        model=MODEL,
        max_tokens=16000,                   # hard cap on thinking plus visible text
        thinking={"type": "adaptive"},      # the model decides whether to think, and how much
        output_config={"effort": effort},   # how hard to try; current Claude takes no temperature
        messages=[{"role": "user", "content": QUESTION}],
    )
    text = "".join(b.text for b in resp.content if b.type == "text")
    return text, resp.usage.output_tokens, time.time() - start, resp.stop_reason


def main():
    for effort in EFFORTS:
        correct, out_tokens, secs = 0, 0, 0.0
        for _ in range(RUNS):
            text, tokens, seconds, stop = ask(effort)
            if stop == "max_tokens":
                print(f"  {effort}: hit max_tokens, so raise it or lower the effort")
            correct += final_number(text) == EXPECTED
            out_tokens += tokens
            secs += seconds
        print(f"effort {effort:6}  correct {correct}/{RUNS}   "
              f"avg output tokens {out_tokens / RUNS:6.0f}   avg secs {secs / RUNS:5.1f}")


if __name__ == "__main__":
    main()
