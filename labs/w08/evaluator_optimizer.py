# w08/evaluator_optimizer.py: one call writes, another grades, repeat until it passes.
import os
from llm import chat

MAX_ROUNDS = 3
JUDGE = os.getenv("JUDGE_PROVIDER")      # set to "claude" for a stronger grader (as in LLM as judge)
RUBRIC = """You grade a reply to a bill-payment customer against the facts.
Rules: it states the amount and date from the facts; it promises nothing beyond the facts.
Answer PASS, or FAIL followed by one line on what to fix."""

def write(facts, feedback=None):
    prompt = f"Facts: {facts}\nWrite a short, friendly reply to the customer."
    if feedback:
        prompt += f"\nYour last draft failed review. Fix this: {feedback}"
    return chat([{"role": "user", "content": prompt}])

def grade(facts, draft):
    if len(draft.split()) > 80:                          # code check first: free and exact
        return "FAIL: too long, keep it under 80 words."
    return chat([{"role": "user", "content": f"Facts: {facts}\n\nReply:\n{draft}"}],
                system=RUBRIC, provider=JUDGE)

def run(facts):
    feedback = None
    for round_no in range(1, MAX_ROUNDS + 1):
        draft = write(facts, feedback)
        verdict = grade(facts, draft)
        print(f"round {round_no}: {verdict.strip()[:70]}")
        if verdict.strip().upper().startswith("PASS"):
            return draft
        feedback = verdict
    return draft + "\n[flagged for human review]"

if __name__ == "__main__":
    print(run("Payment PAY-0050 of $100.00 to ACC-1001 is scheduled for the 15th. No fee applies."))
