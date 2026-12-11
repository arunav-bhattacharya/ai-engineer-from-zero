# Failure log

## late-fee refused one time in three
- Symptom: "how much is the late fee" refused in 2 of 3 trials passing (pass^3 failed).
- Cause: the answer cited `late-fees.md#9`, an id it was never given (trace `11e690c6`).
- Fix: one repair attempt that names the bad id and lists the valid ones (`HELPER_REPAIRS=1` in helper/policy.py).
- Guard: `late-fee` runs three trials on every change. It went from 2 of 3 to 3 of 3; pass^3 80% to 87% on 15 tasks.

## max-payment: the router rule fixed the route, not the answer
- Symptom: "What is the most I can pay in one payment?" now routes to policy and cites scheduled-payments.md, but says nothing about $10,000.
- Cause: retrieval kept four chunks without the Limits chunk. Vector search ranked it first, keyword search 17th, so fusion put it 8th.
- Fix: open. Next: try more candidates plus the reranker from w06d2, and measure recall on the policy questions.
- Guard: `max-payment` stays in the suite.

## cutoff-9pm: the right chunk was kept, the answer used the wrong one
- Symptom: "If I pay at 9 pm, when does it post?" answers with the same-day rule.
- Cause: retrieval kept "After the cutoff" (4th of 4), but the answer step did not compare 9 pm with the 8 pm cutoff.
- Fix: open. Next: put the kept chunk higher, or test qwen3.5:9b for the answer step.
- Guard: `cutoff-9pm` stays in the suite.
