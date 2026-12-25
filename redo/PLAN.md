# Redo plan: every lesson re-voiced, re-drawn and re-narrated

Status: sample done for w01d4 (RAG in one picture). Waiting for review before the full run.

## Which skill does what

| Skill | Job in this redo |
|---|---|
| **isometric-lesson-diagrams** | Design system, page layout, grid rules, video pipeline, voice playback |
| venkat-style-video | Shape of each video: question, pain, analogy, guess, wrong idea broken, name, limits, moral |
| venkat-voice | Shape of lesson prose: scene, stumble, plan, one running example, bridges, limits |
| asd-ste100 | Wording of every narration line and lesson sentence (STE-style, not certified) |
| my-clone-voices | Algieba (default) and Despina |
| video-making | Not installed in this session. Render checks come from the isometric skill instead: stills of the busiest moment, durations against audio, black-frame scan |

Order of rules when they clash: project rules (brief/BRIEF_v2.md) first, then STE, then Venkat.

## The sample: w01d4

Open it: `python3 redo/pipeline/serve.py redo/sample/w01d4 8765`, then http://localhost:8765. (This server answers byte ranges, so videos can seek; `python -m http.server` cannot.)

- Lesson text: `redo/content/w01d4.json`. 4 sections in STE with a Venkat arc (a bot says "$35", the rule says $25, we fix it, then break it). STE checker 0 issues, `validate_v2` clean.
- Podcast script: `redo/content/w01d4.narration.json`. 6 chapters, 1219 words, 7:50 in Algieba.
- Video: `redo/content/videos/w01d4-why.json`. 8 scenes on the full Venkat arc, 439 words, 3:30.
- Stage (the step-through diagram): `redo/site/scenes/w01d4.js`. 6 steps, all links on the U and V axes.
- House 3D video: `redo/videos/w01d4-why.iso.js`. 3Blue1Brown twin: `redo/videos/w01d4-why.manim.py`.
- Media: `redo/sample/w01d4/video/` (2560 x 1440, 30 fps, 210.7 s each), `vvoice/algieba/`, `audio/algieba/`.

Checks run: stills of every scene and stage step, no overlaps; both videos within 0.05 s of the voice track; no black runs; video plays with the voice, captions show, the Video style switch swaps House 3D and Manim; light and dark themes.

## Pipeline for one lesson

1. **Rewrite the lesson** (`content/v2/wNNdM.json` to `redo/content/`): every paragraph, try box, worked step, quiz, term and recap in STE, shaped by venkat-voice. Run `stecheck2.py` and `validate_v2`.
2. **Rewrite the podcast** (`content/narration/wNN.json`): chapters on the Venkat arc, no contractions, STE check.
3. **Script the videos** (`redo/content/videos/<slug>.json`): one scene per beat pair, STE lines, one open loop paid off.
4. **Draw the stage** (`redo/site/scenes/<lid>.js`): 4 to 7 steps, one per idea, mapped to sections. Stills of every step, checked by eye.
5. **Algieba TTS**: `voice.py` jobs, `tts_run.py`, then `assemble.py --timing=algieba`. This fixes each video's timeline.
6. **Render**: `render_iso.js` (House 3D) and `manim` (twin) on that timeline. Stills first, then the full render, then duration and black-frame checks.
7. **Build the page**: `build_page.py`, then a headless check (layout, stage steps, video and voice, dark theme).
8. **Commit** the lesson (about 25 to 70 MB). Push once per week.

## Phases

- **A. Week 1 end to end** (7 lessons). Checkpoint with you.
- **B. Weeks 0 and 2 to 15**, in course order, one commit per lesson.
- **C. Despina**: TTS for every clip, then `assemble.py --voices=algieba,despina --timing=algieba`. No re-render: Despina fits Algieba's slots, sped up at most 8%.
- **D. New site**: the `redo/site` app replaces `web/` (all lessons in the nav, home page, the worker and sign-in unchanged). Deploy only when you say so.

## Scale and machine time

Course today: 126 lessons, 16 weeks, 341 videos plus 20 animations, 15.2 h of video.
The new videos run longer, because each runs the full arc: the w01d4 slot went from 1:29 to 3:30.

| | All 341 video slots | One video per lesson |
|---|---|---|
| Videos | 341 | 126 (other topics move into the stage and text) |
| Video per style | about 20 h | about 7.4 h |
| Render, both styles (about 1.6x realtime each) | about 64 h | about 24 h |
| Audio per voice (videos plus about 15 h of podcasts) | about 35 h | about 22 h |
| TTS per voice (measured 1.15x faster than realtime) | about 30 h | about 19 h |
| Media added to git | about 9.4 GB | about 4.4 GB |

Renders use the CPU and TTS uses the GPU, so they can overlap. The largest cost is authoring: each video needs its own House 3D frames and Manim scene.
The 20 old animations fold into the stage, which already steps through each lesson's picture.

## Risks

- **Repo size.** The git pack is already 5.0 GiB. GitHub refuses a push over 2 GB and any file over 100 MB, and flags repos past about 5 GB. A commit per lesson keeps pushes small, but the total still grows. Moving media to R2 or Git LFS would fix this. Your call; the plan keeps git, as you asked.
- **Cloudflare asset limit.** Each served file must be under 25 MiB. A 3:30 House 3D video is 12 MB, so keep videos under about 6 minutes, or raise CRF for long ones.
- **LaTeX.** Done: `standalone`, `preview` and `dvisvgm` are installed, and the Manim twin uses LaTeX (Computer Modern). Its `tex()` helper escapes `$` and maps `<b>`, `<i>` and arrows, so scripts stay plain text.
- **Voice clone terms.** Not verified: whether Google's terms allow commercial use of a clone of Gemini output. Check before public or paid use.
- **Old voices.** `us-f` and `in-m` go away; Algieba and Despina replace them.
