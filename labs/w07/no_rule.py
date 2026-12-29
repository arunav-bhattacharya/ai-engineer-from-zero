# w07/no_rule.py
"""The judge with no rule: only "Is this answer good?". It grades the same 40 labeled answers as evals/calibrate.py.
Run from the repo root, with the model that you want to test:
  JUDGE_MODEL=qwen3.5:4b uv run python w07/no_rule.py
Compare the two counts with those of the clear rule:
  JUDGE_MODEL=qwen3.5:4b uv run python evals/calibrate.py evals/judge_sample.jsonl
"""
import sys

import evals.calibrate as calibrate
import evals.judge as judge

NO_RULE = """You review answers from the help bot of Acme BillPay, a bill-payment app.

Is this answer good?

First write a short critique. Then give the verdict. Reply in JSON with the keys "critique" and "passed".

<context>
{context}
</context>
<question>{question}</question>
<answer>{answer}</answer>"""

if __name__ == "__main__":
    judge.PROMPT = NO_RULE
    sys.argv = [sys.argv[0], "evals/judge_sample.jsonl"]
    calibrate.main()
