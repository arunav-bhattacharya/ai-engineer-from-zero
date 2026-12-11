# Redo rollout: one week per session

This file is the brief for each session that redoes one week of lessons. Read all of it before you start.

## The request

The owner asked for every page, paragraph and line of the site to be redone:

- the words in the venkat-voice style (written text) and the venkat-style-video style (video and audio narration),
- every word in ASD-STE100 Simplified Technical English,
- every diagram and video in the isometric-lesson-diagrams design system,
- audio in the cloned voices from the my-clone-voices skill.

Use those four skills. The isometric-lesson-diagrams skill (`~/.claude/skills/isometric-lesson-diagrams/SKILL.md`) is the master recipe: it has the page layout, the geometry rules, the object library, the writing rules, the Listen and video script shapes, the voicing pipeline and the video rules.

Two lessons are done and are the models to copy: **w01d5** (the newest, follow it first) and w01d4. Read all seven w01d5 sources before you write anything.

## Scope of this phase

For each lesson in your week, make:

1. the lesson text (`redo/content/LID.json`),
2. the guided tour (`redo/content/LID.tour.json`) and its stage scenes (`redo/site/scenes/LID.js`),
3. the Listen track (`redo/content/LID.narration.json`),
4. the **first** video only, in House 3D: the script (`redo/content/videos/SLUG.json`) and House 3D (`redo/videos/SLUG.iso.js`). `lesson.py LID check` prints the slug and title of the first video. A lesson with no planned video gets no video.

Male voice (algieba) only. The Female voice and the other videos come later. Do not ask about this.

House 3D first, Manim last. Every lesson and House 3D video is now live, and the Manim phase has started: the owner asked "Can you start doing the Manim videos with background score for all the videos. Do it across both the Macs, and try to finish it faster." See "Manim twins" below.

## Manim twins

Every video gets `redo/videos/SLUG.manim.py`: the 3Blue1Brown-style twin of `SLUG.iso.js`, on the same timeline (`redo/sample/LID/video/SLUG.timeline.json`), so the voice, captions and background score fit both styles with no change. Do not change the script, the voice or the House 3D video.

1. Read the video's script (`redo/content/videos/SLUG.json`), its House 3D source and its timeline. Start from a recent twin (for example `redo/videos/w14d3-workflow.manim.py`): copy its head (TIMELINE, colours, `tex()`, `T()`, `until`, `go`, the scene padding) unchanged, and keep one Scene class per file.
2. Show the same ideas as the House 3D scenes, in Manim's own look: dark background, LaTeX text, shapes, arrows, equations and charts. Each scene waits for its lines by start time and ends at its exact length. Every line is fully drawn by the scene end minus 1.6 s.
3. On-screen text follows the rules above: no week or day numbers, no dashes, STE, made-up companies only.
4. Test at low quality with the real timeline: `TIMELINE=$PWD/redo/sample/LID/video/SLUG.timeline.json /Users/arunav/workspace/claude-code/ai-engineer-from-zero/.tools/mvenv/bin/python -m manim -ql --media_dir .work/LID/mq --disable_caching -v WARNING redo/videos/SLUG.manim.py CLASS`. Grab the busiest frame of each scene with ffmpeg and look at it: nothing clipped, overlapping or off the frame.
5. Render Manim only: `bash redo/pipeline/anyrender.sh LID --only=SLUG,... --styles=manim`. The House 3D files stay as they are. Several lessons may render at once: the dispatcher picks a free slot on either Mac.
6. Check: `ffprobe` shows the Manim video within 0.1 s of the House 3D video, and `~/.cache/afz-redo/asr-venv/bin/python redo/pipeline/latelines.py redo/sample/LID/video/SLUG-manim.mp4` prints no LATE.
7. Commit `redo/videos/SLUG.manim.py` and `redo/sample/LID/video/SLUG-manim.{mp4,jpg}`, then send the parent "LID ready: <sha>". Group a lesson's videos in one commit.

## Where the facts come from

The old lesson is `redo/course.json` → `lessons[LID]`: its sections, terms, worked example, code, sources, numbers and video titles. Keep every fact, number, source and code listing. Re-voice the words; do not add new facts. Copy code blocks unchanged. The new JSON follows the w01d5 shape (`id, title, minutes, goal, guess, terms, sections[{h, body, refs, try}], analogy, diagram, diagram_caption, worked, code, kotlin, mistake, tie_in, task, explain_back, recap, check, deeper, sources, before, iso{intro, learn, steps}`).

## Rules (when two rules conflict: project rules, then STE, then Venkat)

- No em or en dashes anywhere. No contractions anywhere, narration included.
- STE: sentences of 25 words or fewer (20 in a procedure), active voice, no would/could/might/should, no perfect or continuous tenses, few -ing words.
- A list for 3 or more items. Inline links for named sources. At most 2 bold spans per lesson, and only for rules. A try box in every section. No "not X, but Y" framing. Refer to other lessons by lesson id (for example w01d4).
- Never name a real bank or employer: use made-up companies and data.
- No dates on the site. On the page, course time is the week or the lesson id (for example "in Week 3" or w03d2); in speech and in videos, see the next two rules. A fact that carries a date (an API version, a model release) keeps it as month and year only.
- Another lesson, in anything spoken (video, Listen, tour) and in video on-screen text: say its name, as the owner asked ("If you have to reference a previous lesson just mention the lesson name"). For example "In Building a test set, you..." or "the Agentic RAG lesson" (a long name may stop at its colon). The name comes from `redo/course.json` lessons[LID].title. Never a week or day number, never a lesson number ("Lesson 7"), never course time ("yesterday", "next week", "the last lesson"). On the page, the lesson id stays (w08d7): the page shows it as a link with the name.
- Videos never say a week or day number, in the spoken lines or in the on-screen text (House 3D pills, Manim text), as the owner asked ("Don't mention Week # or Day # in the videos"). This covers the course too: "a later lesson on evals", not "Week 7".
- Spoken text (tour, Listen, video): do not write "Here is", "There is", "That is", "It is" or "Let us". The Male voice says them as contractions. Write "The plan:", "Keep this question in mind:" or "One trick helps:" instead. Lines already voiced stay.
- Readers never see the clone names (Algieba, Despina). Say Male voice or Female voice.
- Spoken text (tour `say`, narration, video lines): numbers in words, IDs spelled out ("P one zero zero three"), no code, paths, URLs or symbols.

## The steps for one lesson

Run everything from the repo root with the voice venv: `PY=~/voice-samples/.venv/bin/python`.

1. Write the six sources (five if the lesson has no video).
2. `python3 redo/pipeline/lint.py LID` must print 0 errors. Read the notes too.
3. `$PY redo/pipeline/lesson.py LID check preview stage estills`. Look at every PNG in `.work/LID/stage/` (light and dark) and `.work/LID/est-stills/SLUG/`. Fix overlaps, clipped pills, links off the axes, hidden arrowheads. Repeat until clean.
4. Only for a video that already has a Manim file: test Manim at low quality before the voice run:
   `TIMELINE=$PWD/.work/LID/SLUG.est.timeline.json .tools/mvenv/bin/python -m manim -ql --media_dir .work/LID/mq --disable_caching -v WARNING redo/videos/SLUG.manim.py CLASS` (CLASS is the Scene class in that file)
   (in a worktree, use the main checkout's `.tools/mvenv/bin/python`). Grab one frame per scene with ffmpeg and look at them.
5. `$PY redo/pipeline/lesson.py LID jobs tts align audio stills`. The voice reads whole passages (one take per scene, tour step or Listen paragraph); `align` cuts them into sentences with speech-to-text and voices a bad take again by itself. `tts` and `render` take a machine-wide lock, so they wait while another session voices or renders: that is expected. `align` must end with "0 bad". Read the `CHECK` lines (see the skill) and look at the stills.
   Then hear each sentence alone: `~/.cache/afz-redo/asr-venv/bin/python redo/pipeline/segaudit.py LID`. It reports a word moved across a cut, an ending lost ("fast" for "faster") and cuts with almost no silence. Read each hit and voice a bad take again. It skips words of three letters or fewer, so also look for a sentence that starts or ends loud (a cut inside "You").
6. `$PY redo/pipeline/lesson.py LID render build`. Check with ffprobe that each video and its voice track have the same length (within 0.1 s).
7. Optional browser check: `python3 redo/pipeline/serve.py redo/sample PORT` with your own port (8770 plus your week number), then open `http://localhost:PORT/LID/`.
8. Commit the sources and `redo/sample/LID/` (media stays in git). End the message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

9. Send one line to the parent session: "LID ready: <commit sha>". The parent checks the lesson and makes it live with `redo/pipeline/golive.sh` from the main checkout. A lesson with no planned video is ready after its Listen and tour are committed.
10. Found something to fix in a lesson that is already live (a rule it breaks, a bug, a wrong fact)? Do not fix it now. Send the parent one line: "redo item: LID: what to change, and why". The parent adds it to redo/RETROFIT.md, the tracker, and the fixes are made after every lesson is live.

Then the next lesson. Write a lesson's sources while an earlier lesson waits for the lock.

## The second Mac

A second, faster Mac (ssh host `mac2`) has its own voice lock and render lock. `redo/pipeline/remote.sh` runs the heavy stages there and brings the results back to your worktree:

```
bash redo/pipeline/remote.sh LID jobs tts align audio stills
bash redo/pipeline/remote.sh LID render
$PY redo/pipeline/lesson.py LID build
```

- It sends the sources up, runs `lesson.py` there, and copies `.work/LID/` and `redo/sample/LID/` back, also after a failure, so the `CHECK` lines, metas and stills are here to read.
- Stages that run there: `jobs tts align audio stills render estills`. Run `check`, `preview`, `stage` and `build` here: `preview` and `build` read the other lessons' pages.
- One `remote.sh` per lesson at a time. While it runs for a lesson, do not change that lesson's `.work/LID/` (only `stage/` and `mq/` are safe). Work on other lessons meanwhile.
- To voice one take again, delete its `.wav` and `.txt` in `.work/LID/clips/algieba/` here, then run the stages again: the deletion goes up with the sources.
- In a worktree that is older than this section, run the main checkout's copy: `bash /Users/arunav/workspace/claude-code/ai-engineer-from-zero/redo/pipeline/remote.sh ...`

### Speech checks go there too

Every speech (ASR) check uses faster-whisper with 4 threads. Eleven at once on this 12-core Mac made each one 3 to 4 times slower (a join check took 30 minutes). Run them on the second Mac, which has 18 cores:

```
bash redo/pipeline/rcheck.sh LID redo/pipeline/joincheck.py LID --only V_LID-slug
bash redo/pipeline/rcheck.sh LID redo/pipeline/segaudit.py LID TAKE ...
bash redo/pipeline/rcheck.sh LID /path/to/your/own_check.py ARGS ...
```

- It is read-only. The lesson's `.work/LID`, its page folder (without mp4 and jpg), `redo/pipeline` and `redo/content` go up to a mirror of their own; only the output and the exit status come back. A `remote.sh` that runs for the same lesson is not disturbed.
- Give paths in ARGS relative to the worktree root, never absolute. Your own script runs with `redo/pipeline` on `PYTHONPATH`.
- Up to 3 checks run there at once; more wait for a slot. Start them anyway: the wait is shorter than a crowded run.
- Only if the second Mac is off: `AFZ_LOCAL=1 bash redo/pipeline/rcheck.sh ...` runs it here under one of 2 slots. Never start a speech check here without a slot.
- `align` stays a stage: run it with `remote.sh`.

### Renders go to the first free Mac

Each Mac renders one lesson at a time (its render lock). Six renders once waited on the second Mac while this Mac rendered one. Start every render with the dispatcher instead of `remote.sh LID render`:

```
bash redo/pipeline/anyrender.sh LID [--voices=algieba]
```

- It waits until either Mac's render lock is free, then renders there: the second Mac when both are free (18 cores), else this Mac. The results land in the worktree in both cases.
- The probe is quick and lesson.py still takes the real lock, so a lost race only means a short wait.
- If the second Mac is off, it renders here. `AFZ_LOCAL=1` renders here only.
- A render that already waits on one Mac stays there. Use the dispatcher for the next one.
- Render only what changed: `--only=SLUG,...` (the full slug, or the part after "LID-") limits render, stills and estills to those videos, so a live first video is not rendered again. `--styles=iso` skips Manim. Both pass through the dispatcher and `remote.sh`, for example `anyrender.sh w09d5 --only=retries,update --styles=iso`. A worktree needs main's lesson.py for these; the dispatcher stops and says how if the copy is older.
- In a worktree that is older than this section, run the main checkout's copy by its full path, from inside the worktree.

## Diagram kinds: iso first, mix in a few

The goal is that the reader understands and keeps the concept: each step pairs the best picture of the idea with its analogy and with narration that walks through that picture. Isometric 3D is the house look, and the owner wants the weight on it: most of every lesson stays iso. The skill's "Choose the diagram kind" section has the table of nine kinds and their rules. The library has five more objects:

- `Sequence`: who says what, and when (flat 2D, time runs down, solid request, dashed reply).
- `Flowchart`: decisions and if-then logic (flat 2D, diamonds for questions, yes and no branches).
- `Tiles`: a short ordered process as numbered 2.5D cards.
- `Stack`: levels as slabs (`explode: true` shows the parts of one thing).
- `Spot`: numbered markers for an analogy scene.

Try iso first: numbered packets that run one link after the other show an order, and two links from one object with yes or no pills show a choice. Use `Sequence`, `Flowchart` or `Tiles` only when iso cannot show the idea clearly (more than 4 back-and-forth messages, 3 or more branches, more than 4 ordered steps).

- A tour of up to 7 steps usually gets at most 1 flat or 2.5D step; 8 or more steps, at most 2. A video usually gets at most 2 flat scenes. Go past this only when a flat kind clearly teaches the step better, and say why in your report. `Stack` and `Spot` scenes are iso and do not count. Many lessons need none.
- A step that uses a flat kind returns `grid: false` from `scene()`. Start each lesson with an iso scene. One kind per step.
- Keep each actor's name and material the same across kinds: the Customer is orange and the LLM is blue, as in the iso objects.

To get these objects in an older worktree, cherry-pick the commit that added them (see the parent's message for its sha). If `library.js` conflicts, keep both blocks.

## Retrofit a live lesson

The owner asked for the live lessons to get the mixed kinds too, after every unfinished lesson is done. A retrofit changes only `redo/site/scenes/LID.js`. Do not change the tour script, the narration, the lesson text or the video: the audio stays, so there is no voice, align or render work, and Mac 2 is not needed.

1. Read `redo/content/LID.tour.json`: each step's title and the `say` line of each beat.
2. For each step, use the skill's "Choose the diagram kind" table. Follow the limits in "Diagram kinds" above: at most 1 flat or 2.5D step in a tour of up to 7 steps. Convert a step only when iso cannot show its idea clearly. `Stack` (layers or parts) is iso and is a good fit more often. Keep step 1 iso. Many lessons stay as they are: say so in your report.
3. The new drawing must show what each beat says, in the beat's order (`upto`, `hot`, `active` per beat). Keep each actor's name and material. Every name or number that the voice says and the old step showed stays on screen.
4. A flat step returns `grid: false` from `scene()`.
5. `$PY redo/pipeline/lesson.py LID build stage`. Look at the light and dark still of every changed step. Then open the page with `serve.py` and step through each changed step beat by beat.
6. Commit `redo/site/scenes/LID.js` and `redo/sample/LID/index.html` with the message "LID: mixed diagram kinds". Send one line to the parent: "LID retrofit ready: <sha>".

Order: finish every unfinished lesson first, in the latest design system (mixed kinds included). Retrofit the live lessons only after that.

## Shared files

Other sessions work on other weeks at the same time, on their own branches. To keep the merge easy:

- Do not change `redo/site/app.js`, `lesson.js`, `lesson.css`, `shell.html`, `bundle.js`, `ds.css`, `redo/ROLLOUT.md` or anything in `redo/pipeline/`. If one of them has a bug, note it in your final report instead.
- If a lesson needs an object that is not in the library, add it to `redo/site/library.js` as its own block just before the `/* ---------- Outlines and catalog ---------- */` line, with its `G.name` outline and a catalog entry. Render a sheet of it next to its neighbours and look at it first. Name every added object in your final report.
- Links to lessons that are not built yet show as plain text. That is fine: all pages are rebuilt after the merge.

## Never

- Never push, deploy, run `publish`, or copy into `web/redo/`. That happens after the merge, when the owner asks.
- Never commit `.claude/`, `.wrangler/` or `.work/`.
- Never send the owner's email address anywhere. Never type passwords.

## The final report

List each lesson: done or not, its Listen length and video length, and anything you could not fix. List any library objects you added and any shared-file bugs you found.
