# Release checklist (Phase 6)

Status: LOCAL_CHECKS_PASS / RELEASE_PENDING. The automated checks pass. The pilot (the owner is the first learner) and the live eval run are still open.

## Automated (run before each release)

From the main checkout: `RC_REMOTE=1 bash redo/pipeline/rc_check.sh /tmp/afz-rc`. Each step must say PASS:

- lab tests, quiz items and the quiz checker tests
- lesson code imports: every local import in a code box is shipped by the same or an earlier lesson
- README counts match the course data
- baseline: lessons, records, live list and pages agree; no broken link, missing media file, unknown prerequisite or cycle; lint has only the known w06d10 exception
- the root workflow runs the tests
- the site pages build
- the recovery drill
- the review from a clean copy of the committed labs, with its negative tests: a wrong payment fails the graders, the weak example fails the rubric
- the reference payments without `bill_changed` fail the transfer cases
- a rollback target exists: the live site has earlier deployments

## Manual (owner and status)

| Check | Owner | Status |
|---|---|---|
| Pilot with 3 to 5 learners (`redo/PILOT.md`) | the owner is the first pilot learner (2026-12-14); more learners later | IN PROGRESS |
| Short route timed by a learner before it is advertised | owner, as the pilot learner | IN PROGRESS |
| Media wave: 12 lessons and the videos of the five new lessons (RETROFIT 10.10) | Mac 2 render | DONE |
| iOS full screen video and caption timing by ear (RETROFIT 10.11) | owner, on a phone | DONE (2026-12-14: phone review; its comments fixed) |
| Content licence for lesson text, audio and video (D7: text CC BY-NC-SA 4.0, media all rights reserved) | owner | DONE (2026-12-14) |
| Voice-clone terms for public use of the cloned voice | owner | DONE (2026-12-14: owner accepts the terms and the risk) |
| A live eval run of the capstone on a clean tree (needs a key or Ollama) | owner approved an Ollama run (2026-12-14) | OPEN: the first live run (Ollama qwen3.5:4b, 23 tasks x 3, $0) gave pass^3 78%, pass@3 83%, with 3 must-pass misses (stolen-card mis-routed, pay-water-40 wrong date, pay-too-much 1 of 3). The code ran end to end; a release run needs a stronger model (qwen3.5:9b or Haiku). It also found and fixed: no rag/docs on a clean clone, and a screen that only worked with Claude. |

## Roll back a bad site release

Each go-live is one commit on main and one deploy. To go back:

1. Fastest: `wrangler rollback` (run with the WRANGLER path of `redo/pipeline/golive.sh`) moves the live site to the previous deployment in seconds. `wrangler deployments list` shows the targets; `rc_check.sh` with `RC_REMOTE=1` checks that one exists.
2. Then fix main: `git revert` the go-live commit, and run `bash redo/pipeline/golive.sh --rebuild "rollback: WHY"` from the main checkout, so the next deploy does not bring the bad pages back.
3. Write the rollback in RETROFIT with the commit, the reason and what a learner saw.

The labs have their own tested rollback: `uv run python -m helper.drill` (see `labs/helper/RUNBOOK.md`).
