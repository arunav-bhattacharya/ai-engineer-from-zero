# Retrofits waiting for the retrofit phase

The owner's order: finish every unfinished lesson first, then retrofit the live lessons with the newer diagram kinds (iso first: usually at most 1 flat or 2.5D step in a tour of up to 7 steps; see ROLLOUT.md "Diagram kinds").

These retrofits are done on week branches and wait here. Nothing in this list is live.

| Lesson | Commit | Change | Verdict |
|---|---|---|---|
| w05d1 | 37cc91a | step 2 Sequence, step 5 Flowchart | over the limit: keep at most one |
| w05d2 | 512344a | step 4 Flowchart, step 6 Tiles | over the limit: keep at most one |
| w05d3 | 43418b5 | step 6 Tiles (4 cards) | 4 ordered steps is within iso's range: check whether iso shows it as well |
| w06d1 | 2b584a8 | step 6 Sequence (Postgres runs the whole query) | within the limit |
| w06d2 | 51b781b | step 3 Sequence (6 messages, 2 phases) | within the limit |
| w06d8 | 7bb97f2 | step 6 Flowchart (3 answers) | within the limit; its branch lacks the re-voice 725acf9 |
| w06d9 | d85c875 | step 3 Stack (iso) | within the limit |

w06d3, w06d4, w06d6 and w06d7: checked, no step needs another kind.

## How to take a retrofit live

Take only the scene file from the commit, never the whole lesson: `golive.sh` copies every lesson file that the week branch changed, and an older branch can bring back older media (w06d8 is one).

1. `git checkout SHA -- redo/site/scenes/LID.js`
2. `$PY redo/pipeline/lesson.py LID build stage` and look at the changed steps, light and dark.
3. Commit, then publish with the next go-live (every live page is rebuilt there).
