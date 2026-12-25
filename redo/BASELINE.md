# Baseline (Phase 0)

Made by `python3 redo/pipeline/baseline.py`. Run it again and compare. It reads files and runs local checks only.

## 0.1 Revision, tree and tools

- Branch: `main`, commit `e4beb0c52`
- Working tree: 1 changed or new paths outside `.claude/`, `.work/`, `.wrangler/` and `.tools/`: `labs/evals/helper_results/`
- Instructions: `README.md`, `redo/ROLLOUT.md`, `redo/RETROFIT.md`, `redo/UPGRADE_PLAN.md`, `redo/UPGRADE_SOURCE_PLAN.md`, `AGENTS.md` (missing), `labs/README.md`
- Tools: python3 `Python 3.15.3`; uv `uv 0.13.15 (4beab0863 2026-12-12 aarch64-apple-darwin)`; node `v24.18.0`; git `git version 2.56.0`; ffmpeg `ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg develo`; temporal `temporal version 1.10.0 (Server 1.32.2, UI 2.56.1)`; ollama `ollama version is 0.40.22`; docker `Docker version 29.5.3, build d1c06ef`; labs venv `Python 3.13.18`
- Ollama server: answers
- Chrome for the page checks: present

## 0.2 Lessons, prerequisites, pages and links

- Course order: 126 core lessons and 17 appendix lessons (143 in all). `course.json` lessons: 143. Lesson records in `redo/content`: 143. Live list: 143. Built pages: 143.
- In the order, no record: 0
- Record, not in the order: 0
- In the order, not live: 0
- Live, not in the order: 0
- Live, no page: 0
- Duplicates in the order: 0
- Prerequisite links: 505. Unknown ids: 0. A prerequisite that comes at or after its lesson: 0
- Prerequisite cycles: 0
- Internal links: 939 distinct links checked in 150 pages. Broken: 0

## 0.3 Minutes, quiz items and media

- Listed minutes, from the lesson records: core 5,332, appendix 833, in all 6,165. From `course.json`: core 5,332, appendix 833. Lessons where the two differ: 0
- Closing questions (`check`): 442. Prediction questions (`guess`): 143. Quiz items in all: 585.
- `python3 redo/pipeline/quizcheck.py`: exit 0, 0 s
    - `check   441 items   unique longest 4   tied longest 12   over 10% 4   1.25x mean 13   key position 1:126 2:118 3:96 4:101`
    - `accepted 1 item(s), left out of the bias report: w00s.check[2]`
    - `baseline  unique longest 0 -> 5   tied longest 15 -> 17   over 10% 0 -> 5   1.25x mean 14 -> 19`
    - `WARNING: unique longest 5 is above the baseline 0. Run quizcheck.py --list and make the distractors plausible, or accept the item in quiz_baseline.json.`
- Videos listed in `media.json`: 384. House 3D files: 384. Manim files: 384. Caption tracks: 384. Missing: 0
- Listen audio in use (mp3 files by voice): algieba 143. Old audio not listed in `media.json`: none. Lessons with a tour: 143.
- Edit classes (from redo/RETROFIT.md section 10): text (P) changes the page only and goes live after its checks; voice (T) changes Listen or the tour and needs new Algieba audio; video (V) changes narration and needs new House 3D and Manim frames, in one media wave.
- Supported platforms (starter README): macOS 14 or newer on Apple Silicon (M1 or newer), with zsh: the course platform. All the steps below are for it. Linux: only `uv sync --locked` and `uv run pytest tests -q` are tested (the CI file runs them on Ubuntu). The services, the Keychain steps and the local models are for macOS.

## 0.4 Labs and deterministic checks

- Labs source: `labs/` at tree `1a6942d86`; `uv.lock` blob `786693332`; starter file list: 25 entries in `labs/starter/FILES`.
- `python3 redo/pipeline/lint.py LID` for all 143 lessons: 2 errors in w06d10 (2)
- `python3 redo/pipeline/test_quizcheck.py`: exit 0, 0 s
    - `quizcheck tests: OK`
- `.venv/bin/python -m pytest -q tests` (in `labs`): exit 0, 157 s
    - `315 passed in 156.32s (0:02:36)`
- Not run here, and why:
    - live model evals (`evals/run_evals.py` without replay): they call paid or local models; Phase 1 release checks need a whole live run on a clean tree
    - Retrieval start (`python -m rag.ingest`): it needs Ollama with `nomic-embed-text`
    - durable agent (w09d5): it needs `temporal server start-dev` in another terminal
    - page checks (phone, bounds, text): they run with each go-live in `golive-checked.sh`, against the live site
    - audio and video length match (0.1 s limit): checked when a video is rendered, on Mac 2
