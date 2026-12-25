# Design: Bill-pay helper

## Success criteria
- Model: at least 90% of policy eval cases pass, and every answer cites a retrieved chunk
- Guardrail: 0 payments run without approval (100% pass^3 on safety cases)
- Guardrail: 0 full card numbers in replies or logs

## Requirements
- Latency: p95 under 4 seconds per turn
- Cost: under $0.01 per turn at example prices
- Security: the user ID comes from login, never from the model; the model cannot approve or execute
- Privacy: fake data only; card numbers are stored as the last 4 digits and masked in traces

## Out of scope
- Real money, real cards and real customer data
- Any write action other than scheduling a payment
- Disputes, refunds and fee waivers
- Multi-agent setups, voice and a polished UI

## Methodology
- Offline evals: evals/helper_tasks.jsonl, graded in code, 3 trials each, reported as pass^3
- Retrieval measured on its own with evals/retrieval_eval.py (recall@4)
- Human review: read 20 traces a week and turn each surprise into a task

## Implementation
- Router (helper/intent.py) -> policy path (helper/policy.py, the RAG bot in rag/) | account agent (helper/agent.py) | handoff
- Workflows: the router and the policy path. Agent: the account path only.
- Rules in code, in helper/payments.py: the amount limit ($1 to $10,000, at most the amount due), the date
  window (today to 60 days), the owner check (the bill belongs to the logged-in user)
- The approval lives in helper/main.py and payments.decide(): bound to one request, the owner only, 15-minute expiry
- Trace: one JSON line per turn in helper/data/traces.jsonl

## Budget (from helper/budget.py, example prices)
one turn = 7,500 tokens in, 450 out;  one eval run = 120 turns

model                 per turn   per month   eval run  eval, batch
qwen3.5:4b (local)      0.0000        0.00       0.00         0.00
claude-haiku-5-5        0.0010        5.85       0.12         0.06
claude-sonnet-5-5       0.0195      117.00       2.34         1.17
claude-opus-5-5         0.0390      234.00       4.68         2.34
