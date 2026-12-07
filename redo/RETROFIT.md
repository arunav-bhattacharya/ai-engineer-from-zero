# Retrofits waiting for the retrofit phase

The owner's order: finish every unfinished lesson first, then retrofit the live lessons with the newer diagram kinds (iso first: usually at most 1 flat or 2.5D step in a tour of up to 7 steps; see ROLLOUT.md "Diagram kinds").

These retrofits are done on week branches and wait here. Nothing in this list is live.

| Lesson | Commit | Change | Verdict |
|---|---|---|---|
| w05d1 | 83ebf3a | step 2 Sequence (step 5 back to iso) | within the limit |
| w05d2 | 55919d9 | step 4 Flowchart with dims (step 6 back to iso) | within the limit |
| w06d1 | 2b584a8 | step 6 Sequence (Postgres runs the whole query) | within the limit |
| w06d2 | 51b781b | step 3 Sequence (6 messages, 2 phases) | within the limit |
| w06d8 | 7bb97f2 | step 6 Flowchart (3 answers) | within the limit; its branch lacks the re-voice 725acf9 |
| w06d9 | d85c875 | step 3 Stack (iso) | within the limit |

The w05 commits are on `claude/redo-week-05-404c83`; Week 5 checked that only the kept flat step differs from the live scene file. The Week 6 commits are on `claude/week-06-retrofit`.

w05d3 (a0b4656 put step 6 back to iso, the same as live), w06d3, w06d4, w06d6 and w06d7: checked, no step needs another kind.

## How to take a retrofit live

Take only the scene file from the commit, never the whole lesson: `golive.sh` copies every lesson file that the week branch changed, and an older branch can bring back older media (w06d8 is one).

1. `git checkout SHA -- redo/site/scenes/LID.js`
2. `$PY redo/pipeline/lesson.py LID build stage` and look at the changed steps, light and dark.
3. Commit, then publish with the next go-live (every live page is rebuilt there).
