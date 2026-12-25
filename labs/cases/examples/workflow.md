# Design a workflow with model steps

## Assumptions
- 120,000 statements per month, built on the first day of the month.
- A statement is sent only after its totals reconcile.

## Flow
1. Extract the charges for each account (code, not a model).
2. Then a model writes the plain-English summary of unusual charges.
3. Then code checks the totals: the sum of charges equals the balance change.
4. Then an approval step: a person approves any statement with a flag.
5. Then send, with an idempotency key per statement.

## Tests
- Fixtures with known totals, including a refund and a reversed charge; the reconcile step must catch a 1-cent gap.
- A replay of last month's run in a test account.

## Failures
- A crash mid-run fails one step: the workflow is durable and resumes at the last finished step; the idempotency key stops a second send.
- Model step down: send the statement without the summary.

## Cost
- One model call for about 1 in 10 statements, 800 tokens: about $0.0001 per statement, $12 per month.
