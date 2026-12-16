# w08/early_stop.py: the loop ends with a normal answer. Is the answer true? (Ollama, free)
# Add --hint to put the next step in the tool result, or --check to test the amounts in code.
import contextlib
import io
import os
import re
import sys

from agent_loop import QUESTION, run_agent, run_tool

RUNS = int(os.getenv("RUNS", "10"))


def amounts(text):
    return {float(a.replace(",", "")) for a in re.findall(r"\$\s?(\d[\d,]*(?:\.\d+)?)", text)}


def one_run(question):
    """Returns the answer and the text of all the tool results."""
    seen = []

    def tool(name, args):
        text, err = run_tool(name, args)
        if "--hint" in sys.argv and "FAILED" in text:
            text = text[:-1] + ', "next": "Call get_bill for the amount due."}'
        seen.append(text)
        return text, err

    with contextlib.redirect_stdout(io.StringIO()):
        return run_agent(question, tool=tool), " ".join(seen)


def checked_run(question):
    """Each amount in the answer must be in a tool result. If not: one more try, then no amount."""
    for note in ("", " Read the bill before you give an amount."):
        answer, results = one_run(question + note)
        known = {float(n) for n in re.findall(r"\d+\.\d+", results)}
        if amounts(answer) <= known:
            return answer
    return "I could not read the amount."


if __name__ == "__main__":
    right = invented = 0
    for _ in range(RUNS):
        answer = checked_run(QUESTION) if "--check" in sys.argv else one_run(QUESTION)[0]
        right += 41.75 in amounts(answer)
        wrong = amounts(answer) - {41.75, 84.20}
        invented += bool(wrong)
        if wrong:
            print("  invented:", ", ".join(f"${a:,.2f}" for a in sorted(wrong)))
    print(f"{RUNS} runs: {right} with the right amount, {invented} with an invented amount, {RUNS - right - invented} with none")
