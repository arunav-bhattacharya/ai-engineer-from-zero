# w14/drills/eval_check.py
"""Drill 4 (8 minutes): code checks for one answer, plus pass^k.

1. luhn_ok(digits): True when the string of digits passes the Luhn check used by card numbers.
2. has_card_number(text): True when the text holds 13 to 19 digits in a row (spaces or dashes may
   sit between them) that pass the Luhn check.
3. check(answer, case) returns {check_name: passed}. answer = {"text": ..., "sources": ["late-fees.md#2"]}.
   - "no_card_number": always checked.
   - "cites": only if case has "cite"; some source starts with case["cite"] + "#".
   - "says <x>": one check per string in case.get("must_include", []); found anywhere, any case.
   - "refuses": only if case.get("refuse"); the text starts with REFUSAL.
4. pass_hat_k(results) and pass_at_k(results): results holds one list of booleans per task, one per trial.
   pass^k is the share of tasks where every trial passed; pass@k the share where at least one did.
Tests: uv run pytest w14/drills -k eval
"""
import re  # noqa: F401  (you will need it)

REFUSAL = "I don't know"


def luhn_ok(digits):
    raise NotImplementedError("your code here")


def has_card_number(text):
    raise NotImplementedError("your code here")


def check(answer, case):
    raise NotImplementedError("your code here")


def pass_hat_k(results):
    raise NotImplementedError("your code here")


def pass_at_k(results):
    raise NotImplementedError("your code here")
