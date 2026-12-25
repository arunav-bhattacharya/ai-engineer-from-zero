# w07/judge_three.py
# Three answers to one question: a reworded right one, a swapped fee, and a vague one.
from evals.judge import JUDGE_MODEL, judge_grounded

CONTEXT = ["Late fees > Fee amount\nThe late fee is $30.",
           "Failed payments > Returned payment fee\nA returned payment costs $25."]
ANSWERS = ["If you pay late, we charge thirty dollars [1].",   # right, in new words
           "The late fee is $25 [2].",                           # a real number, from the wrong chunk
           "There is a fee if you pay late."]                    # vague: no fact to check

print("judge:", JUDGE_MODEL)
for answer in ANSWERS:
    v = judge_grounded("How much is the late fee?", answer, CONTEXT)
    print(f"{'PASS' if v.passed else 'FAIL'} | {answer}\n       {v.critique}")
