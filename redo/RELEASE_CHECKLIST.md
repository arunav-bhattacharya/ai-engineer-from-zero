# Release checklist (Phase 6)

Status: LOCAL_CHECKS_PASS / RELEASE_PENDING. The automated checks pass. The pilot, the media wave and the content licence are still open.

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
| Pilot with 3 to 5 learners (`redo/PILOT.md`) | owner names the learners | PENDING |
| Short route timed by a learner before it is advertised | pilot | PENDING |
| Media wave: 12 lessons and the videos of the five new lessons (RETROFIT 10.10) | Mac 2 render | PENDING |
| iOS full screen video and caption timing by ear (RETROFIT 10.11) | owner, on a phone | PENDING |
| Content licence for lesson text, audio and video (D7: all rights reserved for now) | owner | PENDING |
| Voice-clone terms for public use of the cloned voice | owner | PENDING |
| A live eval run of the capstone on a clean tree (needs a key or Ollama) | owner or a reviewer | PENDING |

## Roll back a bad site release

Each go-live is one commit on main and one deploy. To go back:

1. Fastest: `wrangler rollback` (run with the WRANGLER path of `redo/pipeline/golive.sh`) moves the live site to the previous deployment in seconds. `wrangler deployments list` shows the targets; `rc_check.sh` with `RC_REMOTE=1` checks that one exists.
2. Then fix main: `git revert` the go-live commit, and run `bash redo/pipeline/golive.sh --rebuild "rollback: WHY"` from the main checkout, so the next deploy does not bring the bad pages back.
3. Write the rollback in RETROFIT with the commit, the reason and what a learner saw.

The labs have their own tested rollback: `uv run python -m helper.drill` (see `labs/helper/RUNBOOK.md`).
