# w07/regex_traps.py
# Two traps in text checks, and the guards that fix them.
import re

answer = "The late fee is $30 [1]."
print("'$3' in answer:            ", "$3" in answer)                                    # True: a loose match
print("guarded $3 matches:        ", bool(re.search(r"(?<!\d)\$3(?!\d)", answer)))       # False: no digit after
print("guarded $30 matches:       ", bool(re.search(r"(?<!\d)\$30(?!\d)", answer)))      # True

refusal = "I know the answer: the fee is $30."
print("'no' found in refusal text:", bool(re.search("no", refusal, re.I)))              # True: inside "know"
print("whole word 'no' found:     ", bool(re.search(r"\bno\b", refusal, re.I)))          # False
