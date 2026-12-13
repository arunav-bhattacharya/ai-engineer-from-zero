# AI Engineer, from zero — Coding agent implementation plan

**Repository** [arunav-bhattacharya/ai-engineer-from-zero](https://github.com/arunav-bhattacharya/ai-engineer-from-zero)  
**Reviewed revision** [48fd0898](https://github.com/arunav-bhattacharya/ai-engineer-from-zero/commit/48fd0898fe50011ad2029948bdbc14a80c1a3250) · 12 December 2026  
**Goal** Give a backend engineer a repeatable way to build, test, operate and defend an AI application. Preserve the public course, existing lesson IDs and the fictional bill-payment project.

## Start here

Give the agent this entire file and a checkout of the repository. No previous conversation or audit is required.

```text
Implement this plan. Start with the first incomplete task in Phase 0.
Continue in priority order through Phase 6 unless I specify a smaller scope.
Inspect the current source. Reproduce each defect before changing its code.
Make the local changes, add tests and run the checks. Do not stop at a proposal.
Keep a progress record so another agent can resume. Follow the approval limits.
Report results after each phase. If work is blocked, continue independent tasks.
Stop before optional Phase 7 unless I select it. Do not publish or deploy.
```

To run one phase, append `Scope = Phase 1 only`. Check the earlier requirements first. To resume, append `Resume from the progress record. Verify the last completed gate.`

| Order | Priority | Outcome | Depends on |
|---|---|---|---|
| 0 | P0 | Reproducible baseline and safe workspace | None |
| 1 | P0 | A wrong answer, incomplete run or stale report fails | 0 |
| 2 | P0 | Payment, privacy and cost controls work under retries | 0. Use 1 to verify results |
| 3 | P1 | A clean starter works. Automated checks protect it | 0. Include 1–2 before closing |
| 4 | P1 | Correct lessons, quizzes and accessible media | 0. Use 3 for integration |
| 5 | P1 | Earlier design practice, five core exercises and a short route | 1–4 |
| 6 | P1 | One graded project and a tested release candidate | 1–5 |
| 7 | P2 | Selected electives, workshops, Kotlin or infrastructure | 6 and selected prerequisites |

P0 defects block a release that relies on the affected results. P1 work completes the core upgrade. P2 work is optional. Keep changes small enough to test and reverse separately.

**Execution scope** There are 46 core tasks and 11 optional tasks. For a first repair pass, run Phases 0–2. If test dependencies are missing, bring forward only the required setup from 3.1. Record it once.

## Rules for all phases

- Read applicable `AGENTS.md` files, `README.md`, `redo/ROLLOUT.md` and `redo/RETROFIT.md`. Follow current repository rules. Use short, direct English in the style of ASD-STE100 Issue 9. Keep identifiers unchanged.
- Work in an isolated local branch or worktree. Protect uncommitted changes. Leave the shared rendering checkout untouched. Avoid concurrent edits to the same pipeline or site files.
- Use the current branch as evidence. The reviewed revision is a reference. Never reset to it. If a fix exists, prove it with a test and record `VERIFIED_EXISTING`. Resolve paths and lesson IDs again if they changed.
- Change source files first. Use the documented build process. Do not hand-edit generated pages, copy into `web/redo/`, or commit `.work/`, `.wrangler/` or `.claude/`. Keep the public site open. Do not restore login, email lists or account APIs.
- Use synthetic users, recorded model replies, temporary databases and a fixed clock. Run offline checks without credentials. Never print secrets, private contacts or learner data.
- Reserve external pushes, publication, deployments, paid calls, cloud resources, license choices, voice permissions and history changes for explicit owner approval. Do not run go-live scripts. Local checks can proceed independently.
- Save progress in `redo/UPGRADE_PROGRESS.md` unless an equivalent tracker exists. Keep the original plan intact. Use the next free tracker section. At the reviewed revision, RETROFIT section 9 covers geometry.
- For every defect, record the failing case first. Apply the smallest correction. Run the original case, a positive control, then the affected suite. Keep known defects only in clearly labeled exercise starters. The final reference must pass.
- Use `TODO`, `IN_PROGRESS`, `PASS`, `VERIFIED_EXISTING`, `BLOCKED` or `DEFERRED_OPTIONAL`. Never mark a skipped check as passed. If a task fails, repair it or record the blocker. Continue only work that does not depend on the failure.

## Phase 0 — Establish the baseline

- [ ] **0.1** Record the branch, commit, working tree status, instructions and available tool versions. Inspect each proposed command before running it. Separate pre-existing failures from new failures.
- [ ] **0.2** Compare `redo/course.json`, `web/redo/live.json` and primary lesson records in `redo/content/`. Exclude tour, narration and video scripts from the lesson count. Resolve prerequisite IDs. Detect duplicates, cycles, missing pages and broken internal links.
- [ ] **0.3** Recompute minutes, check counts, quiz lengths and available media. Record supported platforms. Classify edits as text, voice or video. Inventory old audio before scheduling a new recording.
- [ ] **0.4** Identify the source and reference version of each lab. Run existing deterministic checks. Record unsupported checks and the reason. Save the exact command, exit status and short output for every reproduction.

Reference values only — 121 core lessons, 7 Python lessons, 5,124 + 303 listed minutes, 396 closing questions and 128 predictions. The earlier 5,343-minute estimate differs from the source total of 5,427. Derive all new totals from source.

**Finish when** another agent can identify the starting revision, run the same tests and tell which defects still exist.

## Phase 1 — Repair the graders and release checks

Start in `labs/evals/` and `labs/helper/`. Add offline regression tests under the existing test layout. Keep direct scoring tests independent of model output.

| Task | Implementation | Required result |
|---|---|---|
| 1.1 | In `helper_tasks.jsonl` and `run_helper.py`, add an exact expected amount of 4,000 cents for `pay-water-40`. Check user, bill, amount, date, state and unexpected actions. Preserve full-balance mode. | Accept 4,000. Reject 3,999, 4,001 and 4,100. Change user, bill or date one at a time. Each change fails. |
| 1.2 | Reuse numeric checks from `checks.py`. Compare currency and cents for the claim supported by the cited passage. | Accept $30 and $30.00. Reject $300, $30.01, a negated $30 claim and an unrelated citation. |
| 1.3 | Validate input in `run_helper.py` and `run_evals.py`. Reject nonpositive trials, empty sets, missing fields, duplicate IDs, unknown selectors and cases with no assertions. | Exit nonzero without a valid scorecard. For 23 cases × 3 trials, require 69 unique completed case/trial pairs. Reject partial runs and duplicate pairs. |
| 1.4 | Align `report.py`, `gate.py`, `checkpoint.py` and `readme_check.py`. Compare matching task IDs. List gains and regressions. Show counts. Define pass@3 as at least one success and pass^3 as all three successes. | A mandatory loss blocks release even if another case improves. Reject incompatible comparisons. Nearest-rank p95 of 1 through 36 equals 35. An unknown price appears as unknown. |
| 1.5 | Correct `checkpoint.sh`, `checkpoint.py`, `readme_check.py` and `ship_check.py`. Preserve failures. Pass an exact run ID and result path. Save the tested revision, dirty state, task hash, prompt, model, data version, timestamps and costs at run time. | Leave an old passing report. Stop a new run before it writes results. The check must fail. A complete failed run keeps its own diagnostic report and returns failure. |
| 1.6 | Require the expected suite and version for release. Keep early practice sets separate. Link the manifest to the tested artifact digest when available. | A filtered run, changed dataset or stale commit cannot authorize release. A valid matching run passes. |

Report counts for curated cases. Use a confidence interval only when its assumptions apply. For an independent binomial sample, 12/12 has a 95% Wilson interval of approximately 75.8%–100%.

**Finish when** all six test groups pass. Demonstrate that a deliberately incorrect answer and a failed process each block the release check. Keep the failing examples in automated tests.

## Phase 2 — Protect the simulated payment system

Inspect `labs/helper/payments.py`, `fakedata.py`, `tools.py`, `main.py`, `guard.py`, `agent.py`, `deploy.sh` and `labs/tests/test_payments.py`. Update the matching lesson examples in `w12d5`, `w12d6` and `w13d1` through `w13d6`.

- [ ] **2.1** Define the remaining balance in integer cents. Preserve the documented partial-payment rule. If ambiguous, model the existing partial-payment exercise explicitly and flag the assumption. Count each active reservation or payment once. Release denied and expired reservations. Reject closed bills. Recheck state at execution.
- [ ] **2.2** Make the balance check and reservation atomic. Change a pending request only when the expected user, state and expiry still match. Check the rows affected. Keep approval outside the model.
- [ ] **2.3** Bind a retry key to the approved user, bill, amount and date. After an insert conflict, read and compare the winning record before marking the request executed. Return the original result for an identical retry.
- [ ] **2.4** Remove private fields before tracing and external calls. Use a recording fake provider and log sink. Include screening, retries and fallback calls in the cost report. Provide a true offline path. Label the shared-passcode demo and disposable database accurately.
- [ ] **2.5** Simulate a shared application budget across two workers. Refuse new paid calls when the budget is exhausted. Keep budget notifications and enforcement separate. Test restart behavior.

**Mandatory tests** Use independent database connections and controlled synchronization. Do not depend on sleeps.

| Setup | Expected result |
|---|---|
| $80 due. Request $80 for each of two dates. Repeat concurrently. | Total active commitments never exceed $80. |
| Partial payments enabled. Try $30 plus $50, then repeat from a fresh state with $30 plus $50.01. | First pair succeeds on permitted dates. Second pair exceeds the balance. |
| Bill already paid, or marked paid after approval | No new payment. |
| Approval races denial. Also test an expired request and a different user. | Only one valid transition. No overwritten denial or unauthorized approval. |
| Same key and $10 twice. Then race $10 against $12 on one key. | Identical retries return one ID. Only the winning payload can complete. |
| Worker stops after the write and before acknowledgement | Retry leaves exactly one matching effect. |
| Synthetic private value enters the system | No raw value reaches model requests, logs or traces. Offline mode makes zero external calls. |

**Finish when** the tests above and Phase 1 pass together. Confirm the learner starter still exposes its intended teaching defect and the final solution rejects it.

## Phase 3 — Make setup and automated checks repeatable

- [ ] **3.1** Inspect `labs/pyproject.toml`, `uv.lock`, `doctor.py`, `labs/.github/workflows/ci.yml` and `labs/w10/ci_local.sh`. Resolve FastAPI, Uvicorn and Streamlit in the environments that import them. Regenerate the lock with the project tool. Supply the missing `labs/evals/smoke.jsonl` in the runner's real schema. Keep a recorded-response smoke test separate from live evaluation.
- [ ] **3.2** In `labs/llm.py`, reuse clients by configuration. Support model overrides. Check provider, model and API version before sending sampling settings. Find and migrate affected callers and embedded examples before rejecting unsupported arguments. Test with fake clients. Preserve supported local settings. Avoid an unrelated API migration.
- [ ] **3.3** Build a local starter export from an explicit file list. Include a locked setup, sample configuration, diagnostic command, synthetic data, first offline test and recovery instructions. Exclude solutions, media, credentials and history. Test a clean copy outside the repository. Document macOS and the tested Linux subset. List Mac-only tasks and alternatives.
- [ ] **3.4** Update `w00s` with one startup sequence. Provide a local or archive option. Insert a public template link only after it exists and the owner approves publication. Verify that `labs/helper/README.md` and its checker agree on `Next steps`. Preserve working text.
- [ ] **3.5** Add or extend root CI under `.github/workflows/`. Use a small checkout that includes every input needed by the selected checks. Validate source JSON, lesson order, prerequisites, changed lessons, JavaScript syntax, dependency lock, lint, offline tests and smoke results. Keep deployment out of this workflow.

Example checks from the repository root. Confirm the commands against current project files. Select only tests that can run offline.

```bash
(
  set -e
  cd labs
  uv sync --locked
  uv run ruff check --select E9,F .
  uv run pytest tests/test_payments.py -q
)
node --check worker/index.js
git diff --check
```

Add the exact commands for all new test files to CI and the progress record. Run the same commands locally. Treat missing dependencies as a prerequisite to resolve, not a passing result.

**Finish when** a fresh starter can run its first test without a key. Prove that broken JSON, a missing fixture, a stale lock and a wrong payment result each fail the corresponding check. Use temporary copies for these tests. Record platform checks that still need hardware.

## Phase 4 — Correct the learner material and site

### 4A. Fix technical statements first

- [ ] **4.1** Update `redo/content/w11d7.json`, its tour, narration and relevant video sources. Compare with `w11d6`, `w11d8`, `w11d10` and `w11d11`. Update `labs/w11/check_rebuild.py` and `rebuild_reference.py`.
  - Show the hybrid cache calculation. `(5 × 32,768 + 29 × 1,024) × 4,096 bytes = 756 MiB`. Keep the separate dense example at 16 GiB under its stated assumptions.
  - Specify model, provider and resized image dimensions. Explain direct audio and transcription. Check actual context size, retained input, queue time and cache use before diagnosing a delay.
  - Distinguish a saved training checkpoint from a Temporal heartbeat. Save step 40, report progress at step 45 and recover from the saved state. Identify work to repeat.
  - Test synthetic 13–16 digit identifiers with different separators and short non-sensitive IDs. Add strict mode. An incomplete starter returns failure. The reference passes all seven functions. Retain hints for practice.
- [ ] **4.2** Review `w02d2`, `w02d7`, `w03d1` and `w14d4`. Separate sampling from effort. Check the documented API version and actual requests. Update code, narration, questions and diagrams together. Check changing model IDs, prices, dates and links against primary sources. Record source, scope and review date. Leave unverified facts clearly marked.
- [ ] **4.3** Teach result interpretation in `w07d3`, `w07d7`, `w10d9`, `w12d6` and `w13d6`. Match the Phase 1 calculations and failure rules. Reference the exact tested release in `w13d7`.

### 4B. Correct quiz bias

- [ ] **4.4** Add or extend `redo/pipeline/quizcheck.py`. Read both `guess` and `check`. Verify four distinct choices, key, explanation and spoken references. Count unique longest, tied longest, more than 10% longer than every distractor, and at least 1.25 times the mean distractor length separately.
- [ ] **4.5** Reproduce or explain the historical counts. Of 524 items, 417 had a uniquely longest key, 14 had a tied longest key and 399 exceeded the 10% rule. Start with 30 consequential questions. Then review each remaining section in small batches. Use plausible mistakes, parallel grammar and one defensible answer. Update key and explanation together if choices move.
- [ ] **4.6** Fail CI on invalid answers and broken references. Flag length and position bias for review. Compare each batch with the baseline. Document accepted exceptions. Never add filler to achieve a percentage. Keep the full course rewrite separate from the first release if unfinished.

### 4C. Improve public access and media

- [ ] **4.7** Inspect `worker/index.js`, `redo/pipeline/landing.py`, `build_page.py` and `redo/site/`. Add About, a useful 404 page, corrections log, question channel and a problem form with the lesson ID. Explain local progress storage. Use only verified contact links. Confirm that a missing URL returns 404 and existing lessons, search and media remain public.
- [ ] **4.8** Generate WebVTT files from existing media cues. Add native caption tracks and a chapter transcript. Prevent duplicate captions. Test keyboard focus, skip navigation, contrast across themes, 375-pixel layout and native full-screen playback. Verify speech and caption timing manually on a sample.
- [ ] **4.9** Pilot `w00s`, `w03d1` and `w11d7`. Check both video styles. Then validate every generated media reference. Mark any missing device check, approved audio or render as pending.

**Finish when** corrected examples match the reference, the first quiz batch passes review and the three pilot pages pass available checks. Carry explicit items for any incomplete media or human review into Phase 6. Do not release an affected lesson with conflicting speech and text.

## Phase 5 — Improve the learning sequence

### 5A. Start the project early

- [ ] **5.1** Introduce the project in `w01d1`. Specify the user, allowed action, manual baseline, cost limit, error to avoid and stop condition. Keep detailed scoping in `w12d1`.
- [ ] **5.2** At `w05d1` and `w06d6`, compare keyword and hybrid retrieval on identical questions. Report recall, rank, supported answers, false refusals, time and cost. Reuse the restricted-document example in `w06d5` and the cache demonstration in `w14d2`.
- [ ] **5.3** At `w08d4`, `w08d7` and `w09d5`, compare rules, a fixed workflow and a tool-using agent. Give each design the same inputs and permissions. Score final state, wrong actions, calls, time and total cost. Require a written choice. Let a simple design win.
- [ ] **5.4** At `w09d10` and `w10d5`, test a stalled worker and compare two model sizes on the same routing cases. Show the effects of retries, time limits, wrong routing and fallback costs.

### 5B. Build five required exercises in this order

The IDs below are proposals. Check for conflicts. Preserve old URLs and progress. If an existing lesson already meets an objective, extend it and record the mapping. Add a new lesson to `redo/course.json` only when its starter, checks and prerequisites exist. Keep all order lists consistent. Build the learning sequence independently from the order of implementation.

| Task and placement | Proposed lab files under `labs/` | Acceptance test |
|---|---|---|
| 5.5 · `w13d8` after `w13d2`, before `w13d3` | `helper/THREATS.md` and `evals/helper_attacks.jsonl` | Reuse Phase 2. Add wrong-user, forged approval and misleading source cases. Map each risk to a control. Check actual state and redacted traces. The starter fails for the intended reason. The reference passes. |
| 5.6 · `w13d10` after the local or hosted demo | `helper/RUNBOOK.md`, local drill and cleanup check | Send synthetic traffic to a changed version. Introduce a failing result. Stop new actions, restore the previous version, repeat tests and compare resource inventories. Record recovery time. No hosted account required. |
| 5.7 · `w06d10` after `w06d9` | `rag/ingest_events.py`, `acl_search.py`, `cache_probe.py` | Use two users. Edit, duplicate, delete and revoke access mid-session. Reuse unchanged embeddings. Test two cache thresholds. No denied or stale content reaches results, prompts, cached answers or citations. Report wrong hits and misses. |
| 5.8 · `w08d10` after `w08d6` | `memory/store.py` and `evals/memory_cases.jsonl` | Test 12 cases covering updates, conflicting sources, expiry, deletion, isolation and token limits. Check that deleted information cannot return through summaries or caches. |
| 5.9 · `w09d14` after `w09d5` | `flow/spec.py`, `check.py` and `run.py` | Accept and reorder a valid forward dependency. Reject a cycle, unknown step, unbound input and excess cost before execution. Time out a stalled handover. Replay a saved plan without calling a model. |

Each exercise needs a prediction, a diagram or worked example, failure cases, a starter, a reference solution, an automated check and an explanation of the result. Reuse the same synthetic project. Confirm that each reference passes and that the intended defect fails. A core task must never require an elective.

### 5C. Provide a short route

- [ ] **5.10** Split the long setup and orientation into checkpoints. Add a Python placement check and link `pyd1` through `pyd7` as needed. Offer the following route to experienced backend engineers. Use stable IDs for links. The number column refers to the reviewed lesson order.

| Block | Existing lesson numbers | Stable IDs in order | Additional lessons to summarize or starter state |
|---|---|---|---|
| Foundations | 1, 4, 5, 12, 13, 15 | `w00s`, `w01d2`, `w01d3`, `w02d1`, `w02d2`, `w02d4` | Problem brief, model replies and setup |
| API | 21, 22, 24, 25, 26 | `w03d1`, `w03d2`, `w03d4`, `w03d5`, `w03d6` | 14, 16, 23 |
| Retrieval | 35, 40, 41, 47, 48 | `w05d1`, `w05d6`, `w05d7`, `w06d4`, `w06d5` | 33, 36, 37, 39, 44 and a prepared index |
| Evaluation | 53, 54, 55, 56 | `w07d1`, `w07d2`, `w07d3`, `w07d4` | 44 and graded sample answers |
| Agent | 60, 62, 63, 66 | `w08d1`, `w08d3`, `w08d4`, `w08d7` | 8, 61 and simulated tools |
| Operations | 71, 72, 80, 82, 84 | `w09d4`, `w09d5`, `w10d1`, `w10d3`, `w10d5` | 11, 28, 57, 68, 69 and a prepared worker |

The 29 lessons total 1,235 listed minutes before extra setup. The selection has 22 direct references to 15 omitted lessons. Supply the minimum required files and explanations. Test every block independently from a clean start. Measure actual times before advertising a duration.

**Finish when** all five exercises work offline, every link resolves, each short-route block starts independently and the learner can explain the choice between the three designs.

## Phase 6 — Assess the project and prepare a release candidate

- [ ] **6.1** Require one project that a reviewer can run from a clean copy. Include synthetic data, a locked setup, a short demo, a test report, known limits and a rollback procedure. Accept a private submission.
- [ ] **6.2** Supply one unseen transfer case. Examples include a dispute resolved during review and an incident closed before ticket creation. Provide the starting data, expected state and grader. Each advertised full project option needs equivalent fixtures and tests. Label incomplete options as design exercises.
- [ ] **6.3** Add a strong and a weak example. Ask a reviewer to change one requirement. Save the original answer, feedback, revision and new results. Provide a solo route with an unseen case and a worked answer after submission. Keep assessment cases separate from tuning data.
- [ ] **6.4** Apply the proposed 100-point rubric. Award 15 for the problem and baseline, 15 for source support, 20 for safe actions and recovery, 20 for evaluation, 15 for operation and 15 for transfer. Require 80 points. A prohibited action, duplicate effect, data disclosure or invalid run blocks a pass. Test the rubric with one passing and one failing submission.
- [ ] **6.5** Split the 90-minute mock in `w14d7` into two 45-minute blocks. Report reading, practice and optional viewing time separately. Count alternative formats once. Generate totals from metadata. Update README counts, supported platforms and setup instructions.
- [ ] **6.6** Run the full offline suite. Check the template export, root workflow, local site, lesson sources, internal links, media manifest and recovery drill. Repeat the critical negative tests after the build. Produce a local release checklist with a tested rollback path.
- [ ] **6.7** Prepare a pilot script for 3–5 learners. Time setup, retrieval and recovery. Ask at least one learner to complete the short route. Record assistance, errors and timing ranges. Do not contact participants or invent results. Leave human checks pending until evidence is available.

**Finish when** a clean checkout reproduces the project, all required automated checks pass and every remaining manual check has an owner and status. Report `LOCAL_CHECKS_PASS / RELEASE_PENDING` when pilot, media, environment or rights checks remain. Do not deploy.

## Phase 7 — Optional work in priority order

Run only the selected items. Complete prerequisites first. Use the same lesson and test rules as Phase 5. Keep optional lessons out of the core time estimate.

| Task | Scope and prerequisites | Completion test |
|---|---|---|
| 7.1 · `w13d9` | Protected hosting after `w13d3` and `w13d8`. Use two test users, verified identity, issuer and subject mapping, persistent storage and per-action authorization. Start with a local simulation. | Wrong-user access, expired identity and repeated approval cause no forbidden change. State survives restart. Repeat `w13d10`. Record any untested hosted behavior. |
| 7.2 · `w09d12` | Coding agent after `w09d11`. Use a disposable isolated environment with enforced file, network, time, output and step limits. A Git worktree alone provides no isolation. | Run six small fixture tasks. Require reviewable changes, test results and isolation checks. Keep controls active throughout. |
| 7.3 · `w09d13` | After 7.2, compare no added files, instructions alone, one skill alone and both. Record tool version and loaded instructions. | Six tasks × three repeats × four conditions = 72 trials. Report cost, time, turns and success. Use recorded fixtures until spend approval. A two-condition test supports only a combined comparison. |
| 7.4 · `w10d11` | Evidence-based research after `w10d10`. Use 30 local pages, an evidence ledger, source versions, quotes and claim IDs. Make coding tools optional. | Classify supported, refuted and unresolved claims. Reject a fabricated quote and a genuine quote that does not support the claim. |
| 7.5 · `w10d12` | After 7.4, add eight fact questions and six misleading pages. Keep access limits in application code. | Run three trials per case. Report support and missing evidence separately. Fail a disclosure or planted regression. |
| 7.6 · `w10d13` | Prompt experiments after `w10d10`. Separate tuning, selection and sealed final tests. Limit rounds and cost. | Fixed examples demonstrate acceptance, rejection and rollback. Keep a genuine no-improvement result. Require human approval before release. |
| 7.7 · `w13d11` | Portfolio workshop after `w13d7`. Add the retrieval project as an option. Offer the third project only after 7.5. | Check every selected project in a clean folder. Verify dependencies, results, documentation and absence of secrets. |
| 7.8 · `w14d8` | Career workshop after one reviewed project. Map ten relevant postings to evidence. Use synthetic samples in the course. | Link each résumé statement to a run. Distinguish synthetic results. Identify three gaps and prepare a four-week plan. Send no applications. |
| 7.9 · `w14d9` | Distribute two cases earlier. Cover fact checking, incident response, code review, workflow design and documentation updates. | Five 20-minute designs plus one 10-minute talk require at least 110 minutes. Credit previous cases once. Score assumptions, flow, tests, failures and cost. |
| 7.10 · Kotlin | Share fixtures with Python. Add a typed Kotlin client, Quarkus with pgvector, JUnit checks, Temporal Java SDK workflows, OpenTelemetry and a rollback drill. Keep model training in Python. | With recorded replies, compare source IDs, decisions, database effects and scores. Allow different wording. Test both paths from clean copies. |
| 7.11 · Maintenance | Complete remaining quiz batches and media checks. Measure checkout, build and page transfer costs before moving shared scripts or media. Consider extra tool guides only for a demonstrated gap. | For an approved storage pilot, use a versioned manifest. Compare rebuilt pages, checksums, seeking, partial and conditional responses, missing files and rollback. Keep original media and history until separately authorized. |

## Build and verification procedure

Use this procedure in every phase that changes a lesson. Select the Python environment required by the repository. Replace the sample ID with each affected ID. Check that commands still apply before use.

```bash
LID=w11d7
python3 redo/pipeline/lint.py "$LID"
python3 redo/pipeline/lesson.py "$LID" check preview
```

1. Check all lesson sources, code listings, diagrams, quiz explanations, tour and narration. Review the local preview. Run `stage` and `estills` where supported. Inspect light and dark output.
2. Follow the current rollout instructions for permitted voice, alignment, audio and video work. Reuse unchanged assets. Verify both House 3D and Manim when speech changes. Require no alignment errors. Check the audio and video duration difference against the project limit of 0.1 seconds.
3. Run the local `build` stage when assets are available. Check the result in `redo/sample/`. Never substitute placeholder media for a passing check. Document any untested hardware, missing tools or restricted assets.
4. Review the complete diff. Revert only changes you own if a test exposes a regression. Keep unrelated work. For database changes, test migration and rollback on a disposable copy. Preserve old data until verification.
5. At every phase boundary, update the progress record and report the next eligible task. Use the following format.

```text
Phase and task ID
Status
Base revision and current changes
Files changed
Failure reproduced or existing fix verified
Commands run, exit status and result counts
Evidence location and any tests skipped
Rollback procedure
Remaining blocker and required decision
Next eligible task
```

## Final handoff

List fixes completed, existing fixes verified, failures remaining, deferred options and any decisions still needed. Report exact offline test counts. Separate simulated results from measured live results. Include the final changed-file list, affected lessons, reproduction commands and release status. Keep the owner in control of publication.

