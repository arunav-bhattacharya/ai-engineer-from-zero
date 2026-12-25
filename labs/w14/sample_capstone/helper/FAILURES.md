# Failures (sample: fake numbers for practice; yours live in helper/FAILURES.md)

## late-fee answered "I don't know" in one trial of three
- Symptom: "how much is the late fee" got the refusal in one trial of three.
- Cause: the model cited late-fees.md#9, an id it was never given, so the id check refused.
- Fix: one repair attempt in helper/policy.py lists the valid ids; the check stays strict.
- Guard: the late-fee task runs three trials and must cite late-fees.md.
