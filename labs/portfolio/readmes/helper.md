# Bill-pay helper: protected hosting

## Problem
A hosted helper must act only for the signed-in user. A wrong user, an expired sign-in or a repeated approval must change nothing.

## Run it
    uv sync
    uv run python -m helper.protected_check
    uv run pytest -q tests/test_protected.py

## Results
`helper.protected: 10 of 10 cases hold` (local simulation with two test users and a test identity provider).

## Limits
The identity provider is a local test double with a test key. Hosted behaviour that this run does not prove is listed in `helper/HOSTING.md`.
