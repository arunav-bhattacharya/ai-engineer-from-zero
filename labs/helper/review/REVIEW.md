# Reviewing a capstone project

This guide is for the person who reviews a Bill-pay helper project, and for a learner who reviews their own (the solo route). All data in the project is fake. Nothing in this guide calls a model unless a step says so.

## 1. Get the submission

A learner can submit in one of two ways. Both are private:

- An invitation to a private GitHub repository.
- A zip of the repository with its `.git` folder, so the reviewer can see the commits.

The submission must not contain keys, `.env` files or real data. The reviewer deletes the copy after the review.

## 2. Run it from a clean copy

From the repo root of the submission:

```bash
REVIEW_CLEAN=1 bash helper/review/review.sh review-out submission.json
```

`REVIEW_CLEAN=1` copies only the committed files to `review-out/copy` and runs there, so files that the learner forgot to commit make a step fail. The script needs `uv` and no key. It writes `review-out/REVIEW_REPORT.md` with each command, its exit status and its last lines:

| Step | What it proves |
|---|---|
| locked setup | `uv sync --locked` installs the exact versions in `uv.lock` |
| fake data | the synthetic users and bills build from a fixed seed |
| demo turn, offline | the app starts and answers with no model and no network |
| money rules | the payment tests pass: one payment per bill, race safe approval, idempotent retry |
| graders on recorded replies | the eval graders and the must-pass gate work (not the model). SKIP when the repo has no recorded replies: the live run checks the graders then |
| rollback drill | a bad release is found and rolled back, and the drill checks pass |
| unseen transfer cases | the dispute cases of `helper/transfer/` pass on the learner's payment code |
| two negative steps | a wrong payment fails the graders, and the weak example fails the rubric |
| rubric | the submission scores 80 or more with no blocker |

The two negative steps must fail on purpose. If either one passes, a grader is broken, and the review stops. A SKIP line is not a pass: the report says what it needs.

## 3. The live run and the short demo

Recorded replies prove the graders, not the model. The rubric needs one live eval run:

```bash
uv run python -m evals.run_helper --trials 3
```

It needs Ollama, or a key for the paid model. Commit first: a run made on uncommitted changes is not valid. Put the path of its scorecard (`evals/helper_results/RUN.jsonl`) in `evidence.run` of the submission. The short demo is the learner's two-minute video or GIF, linked from their README.

## 4. Score it

```bash
uv run python helper/review/rubric.py submission.json
```

The rubric has 100 points: problem and baseline 15, source support 15, safe actions and recovery 20, evaluation 20, operation 15 and transfer 15. A pass needs 80 points. Four blockers fail a submission at any score: an action that the brief does not allow, one request with its effect twice, a data disclosure, and an invalid eval run. Three items read their evidence from files that the project made (the run, the transfer result and the drill result). The reviewer fills in the others. Compare with `examples/strong.json` (95, pass) and `examples/weak.json` (48, fail).

## 5. Change one requirement

Pick one requirement and change it. Examples: a lower cost limit per request, a payment limit of $500, or a refusal for questions about other users. The learner fills in `CHANGE_REQUEST.md` with the original results, your feedback, the revision and the new results, from a new run on a clean tree.

## 6. The solo route

With no reviewer, do the same steps on your own project:

1. Run `review.sh` on a clean copy, and fix every failed step.
2. Run the transfer cases on your own code: `uv run python -m helper.transfer.grade`. They are new to you on purpose. Your payment code needs a `bill_changed` function that the bill system calls when a dispute opens or closes.
3. Commit your result with `--save helper/transfer/result.json`. Then read the worked answer in `helper/transfer/answer.py`, and compare.
4. Pick one requirement from section 5, change it yourself, and fill in `CHANGE_REQUEST.md`.
5. Score yourself with the rubric, and be strict.

Do not tune your helper on the transfer cases before you submit. They measure how your design handles a change that you did not plan for. The eval cases in `evals/helper_tasks.jsonl` are for tuning.

## Known limits

- The offline steps prove the code paths, the money rules and the graders. They say nothing about the quality of a live model.
- Only the Bill-pay helper has fixtures, a transfer grader and a rubric. The Dispute desk helper and the On-call runbook helper of the first capstone lesson are design exercises.
- The rollback drill runs on a local model of a hosted service (`helper/release.py`), not on a real hosting account.
- The rubric checks that evidence exists and is valid. A reviewer still reads the README, the traces and the code.

## Roll back a release

The runbook is `helper/RUNBOOK.md`. The drill tests its rollback steps offline:

```bash
uv run python -m helper.drill
```

It releases a version with a cents bug to part of the traffic, finds the wrong replies, moves all traffic back to the last good revision, cancels the bad requests and checks that nothing paid twice.
