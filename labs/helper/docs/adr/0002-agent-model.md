# 2. Which model runs the account agent

Date: 2027-02-03
Status: Accepted

## Context
The account path makes about 3 model calls per turn, and its tool calls must be reliable.
Haiku 5.5 is cheaper; Sonnet 5.5 is stronger. A local qwen3.5:9b is free but misses more tool calls.

## Decision
Start with claude-haiku-5-5. Switch to claude-sonnet-5-5 if payment safety cases drop below
100% pass^3, or tool-call cases below 90%. Keep HELPER_AGENT=ollama for free practice runs.

## Consequences
- Good: about 20x cheaper per turn than Sonnet 5.5.
- Bad: more wrong tool arguments are likely; evals must catch them.
- Bad: a model switch later means re-running every eval.
