# evals/judge.py
"""LLM judge for ONE failure type: facts the context does not support. Binary verdict, critique first.
It uses a local model, with no key. Optional, with your own key: JUDGE_PROVIDER=claude uses Claude Sonnet 5.5.
Self-test from the repo root: uv run python evals/judge.py
"""
import os

from pydantic import BaseModel

import llm

JUDGE_PROVIDER = os.getenv("JUDGE_PROVIDER", "ollama")   # "ollama" (local) or "claude" (paid)
# A larger model than the bot (qwen3.5:4b). JUDGE_MODEL=<name> selects a different one.
JUDGE_MODEL = os.getenv("JUDGE_MODEL") or {"ollama": "qwen3.5:9b", "claude": "claude-sonnet-5-5"}[JUDGE_PROVIDER]
PROMPT_VERSION = "grounded-v1"      # bump this whenever you edit PROMPT, then recalibrate

PROMPT = """You review answers from the help bot of Acme BillPay, a bill-payment app.

Criterion: every fact in the ANSWER (amounts, times, days, rules, steps) is stated in the CONTEXT.
PASS: all facts are in the context, or the answer says it does not know.
FAIL: any fact is missing from the context, changed, or stretched beyond what the context says.
Judge only this criterion. Ignore tone, length and citation format.

Example FAIL: context says the late fee is $30. Answer says the late fee is $35.
Example FAIL: context says AutoPay runs 2 days before the due date. Answer says it runs on the due date.
Example PASS: context says bank payments are free. Answer says "Paying from your bank costs nothing [1]."

First write a short critique that names each unsupported fact, or says all facts are supported.
Then give the verdict. Reply in JSON with the keys "critique" and "passed".

<context>
{context}
</context>
<question>{question}</question>
<answer>{answer}</answer>"""


class Verdict(BaseModel):
    critique: str    # listed first, so the judge reasons before it decides
    passed: bool


def ask_judge(prompt, schema):
    """One judge call that returns an instance of `schema` (a pydantic class). Shared with pairwise.py."""
    messages = [{"role": "user", "content": prompt}]
    if JUDGE_PROVIDER == "claude":
        import anthropic

        from llm import api_key
        resp = anthropic.Anthropic(api_key=api_key("claude")).messages.parse(
            model=JUDGE_MODEL,
            max_tokens=1500,   # room for the critique, and for any thinking the model does
            messages=messages,
            output_format=schema,
        )
        return resp.parsed_output
    from openai import OpenAI
    client = OpenAI(base_url=llm.local_url(), api_key="ollama")
    resp = client.chat.completions.parse(
        model=JUDGE_MODEL,
        messages=messages,
        response_format=schema,     # Ollama only lets the model write JSON that fits the schema
        temperature=0,
        max_tokens=1500,            # a limit, so that a bad reply cannot run for minutes
        reasoning_effort="none",    # no hidden thinking; the critique is the reasoning
    )
    return resp.choices[0].message.parsed


def judge_grounded(question, answer, context):
    """context is a list of chunk texts. Returns a Verdict."""
    prompt = PROMPT.format(context="\n\n".join(context), question=question, answer=answer)
    return ask_judge(prompt, Verdict)


if __name__ == "__main__":
    print(f"judge: {JUDGE_PROVIDER} {JUDGE_MODEL}")
    context = ["Late fees > Fee amount\nThe late fee is $30."]
    for answer in ["The late fee is $30 [1].", "The late fee is $30, and it doubles after 60 days [1]."]:
        v = judge_grounded("How much is the late fee?", answer, context)
        print("PASS" if v.passed else "FAIL", "|", answer, "|", v.critique)
