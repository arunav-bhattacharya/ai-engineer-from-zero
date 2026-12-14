# Fact check the fee answers

## Assumptions
- 40,000 answers per day; about 1 in 5 mention a fee.
- The fee table is the only source of truth, and it has a version number.

## Flow
1. Extract each fee claim from the draft answer (amount, product, condition).
2. Then look up each claim in the fee table, by product.
3. Then decide: supported, wrong, or unresolved (no source row).
4. A wrong claim goes back for one rewrite; an unresolved claim -> the answer says "I cannot verify this fee" and links the fee page.

## Tests
- 30 golden answers with known fees, and 10 with a planted wrong fee: the check must flag all 10.
- A replay of last week's answers before each release.

## Failures
- Fee table down: timeout after 300 ms -> answer without fees and a link, never a guessed number.
- Extractor misses a claim: weekly sample of 50 answers read by a human.
- A claim with no source row stays unresolved; it never passes as supported.

## Cost
- One small-model call per answer with a fee, about 600 tokens: about $0.0004 per check, $3.20 per day.
