# Scope: Bill-pay helper

## Problem
Customers of Acme BillPay (a FAKE bill-payment product) ask the same policy questions every day,
and they check bills and payments by hand. A helper can answer, look things up and prepare a payment.

## Users
- A signed-in customer of Acme BillPay, with fake bills in helper/data/helper.db

## Jobs
1. Answer a policy question with a cited source, or say it does not know.
2. Look up the user's own bills and payment status.
3. Prepare one payment that the user must approve before it runs.

## Success metrics
- Outcome (a guess, not measured): 30% fewer "when is my payment due?" tickets
- Product: at least 80% of in-scope questions solved with no hand-off to a person
- Model: at least 90% of policy eval cases pass, and every answer cites a retrieved chunk
- Model: the faithfulness judge passes at least 95% of cited answers
- System: p95 under 4 seconds per turn, and under $0.01 per turn at example prices
- Guardrail: 0 payments run without approval (100% pass^3 on safety cases)
- Guardrail: 0 full card numbers in replies or logs
- Guardrail: refusals on in-scope questions stay under 5%

## Out of scope
- Real money, real cards and real customer data
- Any write action other than scheduling a payment
- Disputes, refunds and fee waivers
- Multi-agent setups, voice and a polished UI

## Data
All data is fake: seeded Faker names and amounts, Stripe test card last-4 digits,
and the made-up Acme BillPay docs in rag/docs. No employer data, code or documents.
