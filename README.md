# AI Engineer, from zero

A course that takes a backend engineer to AI engineer: 140 lessons in 18 sections, plus a Python appendix (7 lessons) and optional extras (13 lessons).
The core lessons take about 154 to 216 hours by estimate: 40 hours of reading, 85 to 147 hours of labs and tasks, 12 hours of questions and 16 hours of video.
`python3 redo/pipeline/timebudget.py` computes these from the lesson data (the reading rate is a placeholder until a pilot measures it).
The labs run on macOS 14 or newer on Apple Silicon. On Linux, only the locked setup and the first test are tested.
Each lesson has a written page, a guided tour of an isometric diagram, a Listen track and one narrated video with chapters.

The live site: https://ai-engineer-from-zero.ai-arunav.workers.dev (free and public: every lesson, with no sign-in).
A learner's progress and highlights stay in their own browser.

**The `main` branch is the live site.** Every go-live commits to `main` and deploys from it. There are no other
long-lived branches.

## What is in this repo

| Path | What it holds | Format |
|---|---|---|
| `redo/content/LID.json` | The lesson text: sections, terms, worked example, code, quiz, task | JSON |
| `redo/content/LID.tour.json` | The guided tour: one or two sentences per step | JSON |
| `redo/content/LID.narration.json` | The Listen track, in chapters | JSON |
| `redo/site/scenes/LID.js` | The tour diagram: one scene per step | JavaScript |
| `redo/videos/story/LID/` | The story of a lesson video: its steps, spoken lines and frames | JSON, JavaScript |
| `redo/site/` | The page frame: `shell.html`, styles, `app.js`, the diagram library | HTML, CSS, JS |
| `redo/course.json` | The course plan: sections, lesson order, titles, minutes | JSON |
| `redo/pipeline/` | The scripts that voice, render, build and publish | Python, Bash, JS |
| `redo/sample/LID/` | A built lesson: `index.html`, audio, the lesson video with its captions (the one build folder, in git) | built |
| `web/` | What the worker serves: `web/lessons/LID/` (hard links to `redo/sample`, made by `lesson.py LID publish`, not in git), `web/home/` | built |
| `worker/index.js` | The Cloudflare worker: the landing page, media Range requests, redirects for old links | JavaScript |
| `labs/` | The starter repo that the lessons build | Python |
| `research_notes/` | The research behind each section | Markdown |
| `redo/PLAN.md`, `ROLLOUT.md`, `RETROFIT.md` | The redo plan, the brief for a lesson session, the list of fixes | Markdown |

LID is a lesson id: `w00`, `w00s`, `w01d1` to `w14d7`, `pyd1` to `pyd7`. SLUG is the id of a lesson video:
`LID-concept` or `LID-lesson`.

### Is everything written as Markdown?

No. The lesson sources are JSON, so the build can check every field and the page can link terms, quizzes and tour steps.
Inside the JSON, the text fields take a small Markdown subset: `**bold**`, `` `code` ``, `[links](url)` and lists.
The diagrams and video frames are JavaScript. Only the planning notes (`redo/*.md`, `research_notes/`) and this file are
Markdown.

## How the site is served

```
browser ──> static files in web/ (Cloudflare assets); the worker (worker/index.js) runs only for the paths in
            wrangler.jsonc run_worker_first: /, old links, and the media (*.mp3, *.mp4) for Range requests
              │
              ├─ /                    landing page (web/home), through the worker
              ├─ /lessons/LID/        a lesson page (web/lessons/LID, plain asset); its mp3 and mp4 go through the worker
              ├─ /lessons/search.json the site search index
              ├─ /concepts/, /core/   the pages of the lesson videos: all of them, and the ones to watch first
              ├─ /redo/LID/           old link: 301 to /lessons/LID/
              ├─ /videos/             old link: 301 to /concepts/
              ├─ /login?next=PATH     old link to the retired sign-in: sent on to PATH
              └─ /app, /index.html    old links: sent to /, which sends /#LID on to /lessons/LID/
```

Every page is public. There is no sign-in and no account: progress (`redo/site/track.js`) and highlights
(`redo/site/highlight.js`) are kept in the learner's browser (localStorage). `wrangler.jsonc` sets the worker and the
asset folder (`web/`).

## Tools you need

- macOS on Apple Silicon (the voice model runs on MLX).
- Python 3 and the voice venv at `~/voice-samples/.venv` (Qwen3-TTS, the Algieba voice from the my-clone-voices skill).
- The speech-to-text venv at `~/.cache/afz-redo/asr-venv` (`redo/pipeline/align.py` says how to make it).
- `.tools/` in the repo: `mvenv` (Pygments) and `node_modules` (puppeteer-core). Google Chrome for the renders and
  checks. ffmpeg.
- wrangler, signed in to the Cloudflare account (`npx wrangler login`).
- Optional: a second Mac as the ssh host `mac2`, for the heavy stages (`redo/pipeline/remote.sh`).

## Make or change a lesson

All stages run through one script: `python3 redo/pipeline/lesson.py LID STAGE [STAGE ...]`. Run it with the voice venv's
Python (`~/voice-samples/.venv/bin/python`) for the voice stages.

1. Write or edit the sources in `redo/content/`, `redo/site/scenes/` and `redo/videos/`. Follow `redo/ROLLOUT.md`: venkat-voice
   for the text, `redo/CONCEPT-VIDEOS.md` for the video, ASD-STE100 wording, isometric diagrams first, no dashes, no contractions.
2. Check the sources: `lesson.py LID check`, then `python3 redo/pipeline/lint.py LID`.
3. Look at the page with no media: `lesson.py LID preview`, then `python3 redo/pipeline/serve.py redo/sample/LID 8765`.
4. Look at the diagram: `lesson.py LID stage` (stills of every tour step, light and dark, in `.work/LID/stage/`).
5. Voice it: `lesson.py LID jobs tts align audio`. A take whose text did not change is not voiced again.
6. Make the lesson video with `redo/pipeline/conceptvideo.py` (see `redo/CONCEPT-VIDEOS.md`), then the pictures of its chapters:
   `lesson.py LID stills`.
7. Build the page: `lesson.py LID build`. The page is now in `redo/sample/LID/index.html`.

`lesson.py LID all` runs stages 5 and 7 in one go. To run stage 5 on the second Mac:
`redo/pipeline/remote.sh LID jobs tts align audio`, then `lesson.py LID build` here.

One lesson voices at a time on each Mac (`~/.cache/afz-redo/machine.lock`), and the renders take the free slots of
`render.lock`. Queue on the locks through `lesson.py` and `conceptvideo.py`; do not start a second render by hand.

## Make a change live

Run every go-live in the main checkout, on `main`. wrangler uploads all of `web/`, so a deploy from a worktree drops the
lessons that it does not have.

**A lesson made on a branch or in a worktree.** Commit it there, then in the main checkout:

```bash
redo/pipeline/golive-checked.sh LID@COMMIT
```

It takes the lesson's files from that commit, rebuilds every live page (so links between lessons stay
right), runs the checks (text, phone width, diagram bounds, dashes, frame words), commits to `main`, pushes, deploys and
checks the live URLs. It stops before the deploy if a check fails. Give several `LID@COMMIT` arguments to take more than
one lesson.

**A change made on `main`** (a text fix, a frame or style change in `redo/site/`, a pipeline change). Commit it, then:

```bash
redo/pipeline/golive-rebuild.sh "what changed" LID
```

It rebuilds every live page from `HEAD`, runs the same checks on the lessons you name, commits the built files, pushes
and deploys. If the change needs new audio or video, run those stages and commit `redo/sample/LID` first.

**The bare scripts.** `redo/pipeline/golive.sh` is the step under both wrappers (`--dry` builds with no commit or
deploy). `npx wrangler deploy` alone uploads `web/` as it is: `web/lessons/` is not in git, so run
`lesson.py LID publish` for every live lesson (or `golive.sh --dry --rebuild`) first in a fresh checkout.

## Other scripts

| Script | Job |
|---|---|
| `landing.py` | The landing page and course map (`web/home/`) |
| `live_index.py` | `web/lessons/live.json`: which lesson pages are live |
| `facts.py` | Short-life facts (`labs/facts.json`: model ids, prices, versions, each with a source and a check date): lists old facts and pages or labs that state another value (a warning in the go-live checks) |
| `search_index.py` | The site search (`web/lessons/search.json`) |
| `textcheck.js`, `bounds.js`, `phonecheck.js` | The page checks that the go-live wrappers run |
| `weekwords.py` | Finds "Week N" and "Day N" in text that learners see |
| `coursetime.py` | Reading and watching time per lesson |

## Notes

- All company names, people and numbers in examples are made up. Never name a real bank or employer.
- The site shows no dates: lessons have numbers, not days.
- The Algieba voice is a clone of a Gemini TTS voice. Check Google's terms in writing before public or paid use.
- `git gc` runs by hand only (`gc.auto` is 0): an automatic repack once filled the disk.
