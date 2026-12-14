# Course upgrade: final plan

Source: the attached "AI Engineer, from zero: coding agent implementation plan" (reviewed revision 48fd0898).
This file keeps that plan's phases and task IDs (0.1 to 7.11). It adds what the review of the current source found, the changes to the plan, the order of work and the decisions for the owner.

## 1. What the review checked

| Claim in the plan | Result on main |
|---|---|
| The site is public, with no sign-in (rule "keep the public site open") | True since 48fd0898. `/`, every lesson page and `/redo/search.json` answer 200, and `/login` redirects. |
| 121 core lessons, 7 Python lessons, 5,124 listed minutes | True: `course.json` order has 121 ids, `lessons` has 128 entries, and the 121 lessons have 5,124 minutes. |
| 396 closing questions | True: 396 `check` items with options. |
| Quiz key bias | True. In 325 of 396 closing questions (82 %) the key is the only longest choice; in 10 more it ties for longest. |
| 1.1 `pay-water-40` has no expected amount | True. The task gives payee and due date only; `run_helper.py` checks `full_amount` and nothing else. |
| 2.1 balance not shared between requests | True. `propose()` checks each amount against `amount_due_cents` alone, so $80 on two dates passes twice. |
| 2.2 approval race | True. `decide()` reads the row, then updates by `request_id` alone. A denial and an approval can both write. |
| 2.3 retry key not compared after a conflict | True. After `ON CONFLICT DO NOTHING`, `execute()` marks the request EXECUTED without comparing the winning row. |
| 3.1 `labs/evals/smoke.jsonl` is missing | True. `labs/.github/workflows/ci.yml` runs `run_evals.py --set evals/smoke.jsonl`, and the file does not exist. |
| 3.5 root CI | There is no root `.github/`. CI exists only under `labs/.github/workflows/` (ci, deploy, mas-evals). |
| 4.4 `quizcheck.py` | Does not exist yet. |
| `AGENTS.md` | Does not exist. The rules are in README.md, `redo/ROLLOUT.md`, `redo/RETROFIT.md` and the owner's memory notes. |
| 4.1 w11d7 dense cache example | The 16 GiB Llama 3.1 8B example is present. The hybrid 756 MiB calculation is not. |

The plan is accurate where it can be checked offline. The prediction count (128) and the old quiz totals (524 items) use a different item set; Phase 0 derives them again from source, as the plan says.

## 2. Changes to the attached plan

1. **Deploy rule.** The plan says "do not deploy" and "do not run go-live scripts". The owner already gave a standing approval to make finished pages live. Final rule:
   - Lab code, tests, CI and tools (Phases 1 to 3) change no page, so they need no deploy. Commit them to main after their checks pass.
   - A lesson change goes live only through `golive-checked.sh` (dry run, text, phone, bounds, dashes and live checks), from the main checkout, under the standing approval. The owner can withdraw this and keep everything local (decision D1).
2. **Progress record.** Use `redo/RETROFIT.md` section 10, not a new `UPGRADE_PROGRESS.md`. The owner's rule is that every redo item goes in RETROFIT. Section 10 uses the plan's status words (TODO, IN_PROGRESS, PASS, VERIFIED_EXISTING, BLOCKED, DEFERRED_OPTIONAL) and its phase report format.
3. **Finish open work first.** Before Phase 0, close RETROFIT section 9: the library outlines (coins, receipt, server, scales, hourglass, meaning map) that cause the remaining GAP flags, then mark the symmetry pass done. About 1 hour.
4. **Media.** A text change that changes narration needs a new voice track (Algieba only) and new frames in both video styles (House 3D and Manim). Collect these changes and render them in one media wave per phase on Mac 2, not lesson by lesson. Videos never say "Week N" or "Day N", and pages show no dates. Old videos are deleted only when a new version replaces them.
5. **New exercises (5.5 to 5.9).** Each one becomes a lesson with a lab, a starter, a reference, a check, a page, a tour and a diagram. Its video is marked "pending" and goes into the media wave for Phase 5, so the labs are not blocked by renders (decision D3).
6. **Contact and question channel (4.7).** Use only a channel the owner names. Never put the owner's private email on the site (decision D4).
7. **Pilot (6.7).** Prepare the script and the timing sheet only. Results stay "pending" until real learners use it.
8. **Phase 7** stays optional. It starts only when the owner selects items.

## 3. Order of work

Work runs in parallel sessions. Each session has its own worktree and owns its files, so no two sessions edit the same file. This session reviews each "fix ready" commit and runs the go-lives.

| Wave | Session and tasks | Files it owns | Done when | Estimate |
|---|---|---|---|---|
| 0 | This session: close RETROFIT 9; Phase 0 baseline (0.1 to 0.4) | `redo/site/library.js`, RETROFIT | GAP flags gone; baseline commands, exit codes and counts in RETROFIT 10 | 2 h |
| A | Graders: Phase 1 (1.1 to 1.6) | `labs/evals/`, its tests | All six test groups pass; a wrong answer and a failed run each block the release check | 4 h |
| A | Payments: Phase 2 (2.1 to 2.5) | `labs/helper/` payment, guard and budget files; `labs/tests/test_payments.py` | The seven mandatory tests pass with real concurrency (no sleeps); the starter still shows its teaching defect | 5 h |
| A | Quiz tool: 4.4 and the baseline of 4.5 | `redo/pipeline/quizcheck.py` | The tool reports key, distinct choices, references and the four length counts; baseline saved | 1.5 h |
| B | Setup and CI: Phase 3 (3.1 to 3.5) | `labs/pyproject.toml`, `uv.lock`, `doctor.py`, `llm.py`, `.github/`, starter export | A clean copy runs its first test with no key; broken JSON, a missing fixture, a stale lock and a wrong payment each fail CI | 4 h |
| B | Technical fixes: 4.1 to 4.3 | `redo/content/` for w11d7, w02d2, w02d7, w03d1, w14d4, w07d3, w07d7, w10d9, w12d6, w13d6, w13d7; `labs/w11/` | Each example matches the reference and Phase 1 rules; facts checked against primary sources | 4 h + media |
| B | Quiz rewrite: 4.5 and 4.6, in batches by week, 2 or 3 sessions | `check` items of their weeks only | First 30 important questions reviewed, then all batches; CI fails bad keys and flags bias | 6 h |
| B | Site pages: 4.7 to 4.9 | `worker/index.js`, `landing.py`, `build_page.py`, `redo/site/` shell | About, 404, corrections log, problem form, WebVTT tracks; pilots w00s, w03d1 and w11d7 pass | 4 h |
| C | Sequence and exercises: Phase 5 (5.1 to 5.10), one session per exercise | each exercise's lab folder and lesson file | All five exercises work offline; every short-route block starts from a clean copy | 10 h + media |
| D | Release candidate: Phase 6 (6.1 to 6.6) | project fixtures, rubric, README counts | Clean checkout reproduces the project; all automated checks pass; status `LOCAL_CHECKS_PASS / RELEASE_PENDING` | 4 h |

Waves A and B overlap: B starts when the wave A part it depends on passes. Media waves run on Mac 2 after waves B and C.

**Estimate:** about 2 to 3 days of session time with 4 or 5 sessions in parallel. The media renders for changed narration add about 1 day on Mac 2.

## 4. Rules that stay in force

- Reproduce each defect first, then make the smallest fix, then run the original case, a positive control and the suite.
- Synthetic users and data, recorded model replies, temporary databases and a fixed clock. No paid calls without approval.
- STE wording, the Venkat voice, iso-first diagrams with the symmetry standard, no em or en dashes, no lesson ids in goals, tours or pills.
- Never name real banks or employers. The bill-payment project stays fictional.
- No edits to `redo/site`, `redo/content` or the pipeline while a go-live runs.

## 5. Owner decisions

- **D1 (go-live):** finished lessons go live when they are done, through `golive-checked.sh`.
- **D2 (order):** technical correctness first, then the rest. Wave A becomes graders (Phase 1), payments (Phase 2) and the technical lesson fixes (4.1 to 4.3) in parallel. The quiz tool, setup and CI, quiz rewrite, site pages, exercises and release candidate follow.
- **D3 (new exercises):** they go live with "video pending". The owner later decided that the whole site, every new diagram, every new House 3D video frame and every fix use the Origin design system (the origin-design-system skill): Atkinson Hyperlegible Next for text, Mali for titles and diagram labels, JetBrains Mono for code, ink on warm paper and one marigold accent. The Style card is the Origin card, with the old Audio and video block above Reset. For a new diagram, choose the kind first (system, sequence, anatomy, compare, flow, chart or map) and use iso only when something has a place. Existing House 3D videos keep their look until they are re-rendered for another reason; Manim videos keep their current font and look.
- **D4 (questions and problems):** GitHub issues on the public course repository. Two issue forms: "Question about a lesson" and "Problem on a page". Each page links to the problem form with its lesson id and URL already filled in. No form on our worker, so the site stores no learner data and shows no email address. GitHub Discussions stays off for now; turning it on is a repository setting for the owner.

## 6. The Mac 2 session's plan, merged

The Mac 2 session wrote "Course upgrade plan: hand-off fixes, Applied AI gaps and 14 new lessons" on 2026-12-11, from commit 93b12902. It and this plan agree on most points. The table gives the result for each difference.

| Topic | Mac 2 plan | Result |
|---|---|---|
| Sign-in | The site stays invite-only: hint cookie, `ALLOWED_EMAILS` as a secret, `/401/` page, `login_page.py` changes | Obsolete. 48fd0898 made the course public and removed sign-in. Keep robots.txt, sitemap.xml, `/about` and a real 404 page (4.7). Drop the rest. |
| New lessons | 14 lessons, all core, with full media | Same ids and placements as tasks 5.5 to 5.9 and 7.1 to 7.9. This plan makes 5 core (w13d8, w13d10, w06d10, w08d10, w09d14) and 9 optional. Decision D5. |
| Lesson design habits | Each new lesson names one real system, has a failure-case table, and the drills use one method | Added to Phase 5. |
| Questions and problems (D4) | A public labs template repo with issue forms and GitHub Discussions | Start with issue forms on the public course repo now. Move them when the labs template exists (3.3, 3.4). Discussions needs the owner to turn it on. |
| Labs template | `git archive HEAD:labs`, fresh history, starter files only, MIT licence, `uv sync --locked` CI on Ubuntu and macOS | Adopted as the method for 3.3. Publication needs the owner's yes. |
| `llm.py` | Raise `ValueError` for `temperature` on providers that reject it; one cached client per provider; env overrides; keep Chat Completions | Adopted for 3.2. The Responses API stays a later decision. |
| "Facts checked: Month Year" lines | One per lesson and in the footer | Conflicts with the owner's rule "no dates on the site". Keep the review dates in RETROFIT 10 and in a source file that the site does not show. Decision D6. |
| Licences | MIT for code, CC BY-NC-SA 4.0 for lesson text, audio and video all rights reserved | Added as decision D7. |
| Shared JS and CSS | Move about 392 KB of shared code out of each page into versioned files | Added to 4.7. It makes every page rebuild smaller in git. |
| Quiz checker | STRICT, LONG and VOICED flags; at most 1 STRICT per lesson; 30 % STRICT or less; each answer position 20 % to 30 %; Haladyna rules | Adopted for 4.4 to 4.6. |
| Time budgets | `budget.py`: words divided by a reading rate, plus Try, task, video and quiz minutes | Adopted for 6.5, with the rate from the pilot (6.7). |
| Captions and accessibility | `.vtt` per video, `<track>`, iPhone fullscreen mode, skip link, 24 px step buttons, contrast on 9 themes | Adopted for 4.8. |
| Media out of git | R2 bucket, Range and conditional requests, a media manifest | Same as 7.11. Stays optional. |
| Graders and payment races | Only the double-payment bug, as a w13d8 lesson moment | This plan's Phase 1 and Phase 2 go further. The w13d8 starter keeps the bug, and the reference fixes it. |
| Go-live | The owner runs every go-live | Replaced by D1: finished lessons go live through `golive-checked.sh`. |
| Tracker | RETROFIT section 9 | Section 9 is the geometry pass. Use section 10. |

Owner decisions on section 6:

- **D5:** split into core and optional, as this plan has it: 5 core lessons (w13d8, w13d10, w06d10, w08d10, w09d14) and 9 optional ones (Phase 7).
- **D6:** show "Facts checked: Month Year" for each lesson, with month and year only. Put it at the end of the page, outside the reading area (for example in the end card next to "Report a problem", and the site-wide value in the footer). The lesson text itself still shows no dates; dated API facts stay.
- **D7:** MIT licence for the code. Lesson text: CC BY-NC-SA 4.0 (owner, 2026-12-14: "go with your recommendation"). Audio, video and diagrams: all rights reserved.
