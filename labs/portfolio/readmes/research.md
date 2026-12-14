# Research agent with an evidence ledger

## Problem
A research agent cites quotes that can be made up, stale or empty, and reads pages that can lie or give orders.

## Run it
    uv run python -m research.ledger research/ledger_agent.jsonl
    uv run python -m research.attack
    uv run pytest -q tests/test_research.py tests/test_attack.py

## Results
The ledger gives `5 supported, 4 refuted, 3 unresolved`. With limits in code, the planted regression gives `release gate for candidate: FAIL`.

## Limits
30 local fake pages and recorded agent behaviour with illustrative odds. A live agent needs the same checks on real pages and a spend approval.
