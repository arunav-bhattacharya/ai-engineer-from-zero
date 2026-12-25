# Pilot script (Phase 6, task 6.7)

Status: IN PROGRESS. The owner is the first pilot learner (L1). No timed session is written down yet. Nobody else is contacted until the owner names the learners, and no result is written down before it happens.

## Who and what

- 3 to 5 learners: backend engineers who are new to AI engineering. At least one of them takes the short route (`/route/`).
- Each learner uses their own Mac (macOS 14 or newer, Apple Silicon) and their own accounts. Nobody shares a key.
- The facilitator watches and writes things down. They help only when the learner is stuck for 10 minutes, and they record each time they help.

## Sessions

| Session | What the learner does | What the facilitator times |
|---|---|---|
| 1. Setup | The setup lesson to checkpoint 4 (`make doctor` shows no FAIL line) | Minutes to each checkpoint; each FAIL line and its fix |
| 2. Retrieval | The Retrieval block of the short route, from its start state | Minutes per lesson; did `rag.ingest` run the first time |
| 3. Recovery | The rollback lesson, then `uv run python -m helper.drill` with their own `recover()` | Minutes until all drill checks pass |
| 4. Short route (one learner) | All six blocks, in order, over several days | Minutes per block; lessons that they opened from the "read these summaries first" lists |
| 5. Review | `REVIEW_CLEAN=1 bash helper/review/review.sh` on their project, then the rubric | Steps that failed; the rubric score; time to fix |

## Timing sheet

Copy one block per learner. Write ranges across learners only after all sessions end. Write "not done" for a session that did not happen.

```text
Learner: L1 (no names)
Mac: chip / macOS version
Setup: checkpoint 1 __ min, 2 __ min, 3 __ min, 4 __ min. FAIL lines: __
Retrieval: lessons __ min each. ingest first time: yes / no (error: __)
Recovery: __ min. Drill checks passed: __ of 7
Short route: block 1 __ h, 2 __ h, 3 __ h, 4 __ h, 5 __ h, 6 __ h. Summaries opened: __
Review: steps failed __; rubric __ / 100; blockers __
Help given: time, what, why
Errors seen: lesson, step, message
Reading rate: words on one lesson page / minutes to read it = __ words per minute
```

## What the results change

- The reading rate replaces the placeholder in `redo/pipeline/timebudget.py`.
- The measured route time goes on the route page. The home page advertises the route only after that.
- Each error becomes a fix in RETROFIT section 10, with the lesson and the step.
