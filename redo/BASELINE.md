# Baseline (Phase 0)

Made by `python3 redo/pipeline/baseline.py`. Run it again and compare. It reads files and runs local checks only.

## 0.1 Revision, tree and tools

- Branch: `main`, commit `f7e388f8`
- Working tree: 0 changed or new paths outside `.claude/`, `.work/`, `.wrangler/` and `.tools/`
- Instructions: `README.md`, `redo/ROLLOUT.md`, `redo/RETROFIT.md`, `redo/UPGRADE_PLAN.md`, `redo/UPGRADE_SOURCE_PLAN.md`, `AGENTS.md` (missing), `labs/README.md`
- Tools: python3 `Python 3.15.2`; uv `uv 0.13.15 (4beab0863 2026-12-12 aarch64-apple-darwin)`; node `v24.18.0`; git `git version 2.56.0`; ffmpeg `ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg develo`; temporal `temporal version 1.10.0 (Server 1.32.2, UI 2.56.1)`; ollama `not found`; docker `Docker version 29.5.3, build d1c06ef`; labs venv `Python 3.13.18`
- Ollama server: not running
- Chrome for the page checks: present

## 0.2 Lessons, prerequisites, pages and links

- Course order: 126 core lessons and 7 appendix lessons (133 in all). `course.json` lessons: 133. Lesson records in `redo/content`: 133. Live list: 133. Built pages: 133.
- In the order, no record: 0
- Record, not in the order: 0
- In the order, not live: 0
- Live, not in the order: 0
- Live, no page: 0
- Duplicates in the order: 0
- Prerequisite links: 483. Unknown ids: 0. A prerequisite that comes at or after its lesson: 0
- Prerequisite cycles: 0
- Internal links: 480 distinct links checked in 138 pages. Broken: 0

## 0.3 Minutes, quiz items and media

- Listed minutes, from the lesson records: core 5,332, appendix 303, in all 5,635. From `course.json`: core 5,332, appendix 303. Lessons where the two differ: 0
- Closing questions (`check`): 411. Prediction questions (`guess`): 133. Quiz items in all: 544.
- `python3 redo/pipeline/quizcheck.py`: exit 0, 0 s
    - `guess   133 items   unique longest 0   tied longest 4   over 10% 0   1.25x mean 5   key position 1:19 2:52 3:40 4:22`
    - `check   410 items   unique longest 0   tied longest 11   over 10% 0   1.25x mean 9   key position 1:115 2:112 3:89 4:94`
    - `accepted 1 item(s), left out of the bias report: w00s.check[2]`
    - `baseline  unique longest 0 -> 0   tied longest 15 -> 15   over 10% 0 -> 0   1.25x mean 14 -> 14`
- Videos listed in `media.json`: 375. House 3D files: 375. Manim files: 375. Caption tracks: 375. Missing: 0
- Listen audio in use (mp3 files by voice): algieba 133. Old audio not listed in `media.json`: none. Lessons with a tour: 133.
- Edit classes (from redo/RETROFIT.md section 10): text (P) changes the page only and goes live after its checks; voice (T) changes Listen or the tour and needs new Algieba audio; video (V) changes narration and needs new House 3D and Manim frames, in one media wave.
- Supported platforms (starter README): macOS 14 or newer on Apple Silicon (M1 or newer), with zsh: the course platform. All the steps below are for it. Linux: only `uv sync --locked` and `uv run pytest tests -q` are tested (the CI file runs them on Ubuntu). The services, the Keychain steps and the local models are for macOS.

## 0.4 Labs and deterministic checks

- Labs source: `labs/` at tree `3c15c1d3`; `uv.lock` blob `78669333`; starter file list: 25 entries in `labs/starter/FILES`.
- `python3 redo/pipeline/lint.py LID` for all 133 lessons: 2 errors in w06d10 (2)
- `python3 redo/pipeline/test_quizcheck.py`: exit 0, 0 s
    - `quizcheck tests: OK`
- `.venv/bin/python -m pytest -q tests` (in `labs`): exit 0, 55 s
    - `231 passed in 54.38s`
- Not run here, and why:
    - live model evals (`evals/run_evals.py` without replay): they call paid or local models; Phase 1 release checks need a whole live run on a clean tree
    - Retrieval start (`python -m rag.ingest`): it needs Ollama with `nomic-embed-text`, and the Ollama server is not running
    - durable agent (w09d5): it needs `temporal server start-dev` in another terminal
    - page checks (phone, bounds, text): they run with each go-live in `golive-checked.sh`, against the live site
    - audio and video length match (0.1 s limit): checked when a video is rendered, on Mac 2
