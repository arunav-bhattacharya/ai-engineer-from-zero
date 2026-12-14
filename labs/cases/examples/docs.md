# Keep documentation current

## Assumptions
- About 25 code changes per week touch a public endpoint.

## Flow
1. A merged change with an endpoint diff starts the bot.
2. Then the bot drafts the doc change and opens a pull request; it never publishes.

## Tests
- A doc test in CI: every code example in the docs runs in a clean clone.

## Failures
- A wrong or stale page: a human reviews every pull request from the bot.

## Cost
- About 4,000 tokens per change: about $0.01 per update.
