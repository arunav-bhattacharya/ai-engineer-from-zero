# Respond to an incident

## Assumptions
- Assume a normal rate of 3% of refund requests approved; the alert fires at 2 times the baseline for 15 minutes.

## Flow
1. Detect: the approval-rate alert pages the on-call engineer.
2. Then stop the harm: turn on the kill switch for refund actions.
3. Then send all traffic to the last good revision, and cancel each pending refund from the bad one.
4. Then review: inventory every approval made by the bad revision.

## Tests
- A smoke test of 7 cases before actions resume; the drill runs every month.

## Failures
- Partial cleanup: pending refunds still in flight are listed and a human decides each one.

## Cost
- Each hour of wrong approvals costs the refunds paid; the kill switch caps it at the alert window.
