# 1. Workflow first, with one small agent for account questions

Date: 2027-02-03
Status: Accepted

## Context
The helper has three jobs: policy answers, account lookups and preparing a payment.
Policy answers follow the same steps every time. Account questions vary
("what do I owe", "did PAY-0042 go through", "pay my power bill on Friday").
Scheduling a payment moves money, so a wrong action is expensive.

## Decision
- A router call labels each message: policy, account or other.
- Policy is a fixed workflow: the Week 6 bot in rag/ (retrieve, answer with chunk ids, check the ids in code).
- Account is one small agent: a tool loop with two read tools and one tool that only
  requests a payment. It has a step cap of 6.
- Code owns the money rules (amount, date, owner) and the approval. The model only proposes.
- No orchestrator, no multi-agent setup, no cache in version 1.

## Consequences
- Good: each path can be tested on its own, and the router has its own eval cases.
- Good: no prompt or model output can skip the approval, because the model never executes.
- Bad: a wrong router label sends a question down the wrong path. We measure the router.
- Bad: two model calls at least per account turn, so account turns are slower and cost more.
- Revisit if account questions need more than 6 steps, or if the router accuracy drops below 95%.
