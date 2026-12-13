# w07/regex_traps.py
# Two traps in text checks, and the guards that fix them. Then the real check from evals/checks.py.
import re

from evals.checks import includes_facts

answer = "The late fee is $30 [1]."
print("'$3' in answer:            ", "$3" in answer)                                    # True: a loose match
print("guarded $3 matches:        ", bool(re.search(r"(?<!\d)\$3(?!\d)", answer)))       # False: no digit after
print("guarded $30 matches:       ", bool(re.search(r"(?<!\d)\$30(?!\d)", answer)))      # True

refusal = "I know the answer: the fee is $30."
print("'no' found in refusal text:", bool(re.search("no", refusal, re.I)))              # True: inside "know"
print("whole word 'no' found:     ", bool(re.search(r"\bno\b", refusal, re.I)))          # False

# includes_facts guards plain numbers with the lookarounds, and compares dollar amounts in cents.
print("30 days in 130 days:       ", includes_facts({"must_include": ["30 days"]}, {"answer": "Pay within 130 days [1]."}))
print("$3 in an answer of $30:    ", includes_facts({"must_include": ["$3"]}, {"answer": answer}))
print("$30 in 'not $30':          ", includes_facts({"must_include": ["$30"]}, {"answer": "The fee is not $30 [1]."}))
print("$30 in '$30.00':           ", includes_facts({"must_include": ["$30"]}, {"answer": "The fee is $30.00 [1]."}))
