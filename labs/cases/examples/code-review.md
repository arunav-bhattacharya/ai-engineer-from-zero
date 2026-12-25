# Review code with an assistant

## Assumptions
- 60 pull requests per day; a median diff of 180 lines.
- A human approves every comment before the author sees it.

## Flow
1. Get the diff and the files it touches.
2. Then run the linters and tests first; the model sees their output.
3. Then the model drafts at most 5 comments, each tied to a line.
4. A reviewer approves, edits or drops each comment -> only approved comments post.

## Tests
- 20 old pull requests with a known bug seeded back in: the assistant must find at least 15.
- A replay of 50 clean pull requests: at most 1 comment each.

## Failures
- False positives annoy reviewers: track the drop rate, and cut a rule when it passes 50%.
- Model timeout -> post nothing, and the human review goes on as before.

## Cost
- About 9,000 tokens per pull request: about $0.03 per review, $1.80 per day.
