# Concept videos: the plan

**Now (December 2026):** each lesson has one lesson video with chapters (`redo/NEW-FORM.md`). The concept videos of this plan are the first of them, and the site calls all of them "Lesson videos". `/concepts/` lists them all, `/core/` lists the ones to watch first, and the old address `/videos/` leads to `/concepts/`. The short videos are gone from the site and from its code.

## 0. The style from 2026-12-23 (this section wins over all the older sections below)

Owner (2026-12-23), about version 4 of "What MCP is": "This one looks good." And then: "Do the same thing for all the remaining concept videos in this repo."

The style, the rules, the engine, the checks and the full example are in one place, the plugin `concept-video`: [plugins/concept-video](../plugins/concept-video/skills/concept-video/SKILL.md). The course uses the engine from that folder, and the same folder is saved on the owner's claude.ai account, so other sites and other computers make the same videos. Change a rule there, not here.

The short form:

- **The real software is flat, and the analogy is thin-line 3D.** Navy on off-white, Nunito 24, no yellow. It is not the older look, which is isometric from the first frame to the last.
- **The real thing comes first.** Then an analogy that people do in real life, and each real part moves onto its object when the voice names it.
- **The picture grows with the words.** Each object appears at its word, and the thing that the voice names is navy.
- **One video for phone and desktop,** voice at 201.4 words a minute (since 25 December 2026; before that 212), pauses of 0.7 seconds, the quiet score.
- **Storyboard first.** The owner agrees on the analogy before a voice or a picture is made.

| What | Where |
|---|---|
| Source of a video | `redo/videos/story/LID/`: `story.json` (the words), `scenes*.js` (the pictures), `parts*.js` (what only this video uses) |
| Settings of the course | `redo/videos/story/cv.json` |
| Takes, clips, parts of the video (not in git) | `.work/story/LID/` |
| The four files that the site shows | `redo/sample/LID/video/LID-concept.{mp4,vtt,jpg,json}` |
| The claim under the video | `redo/site/concepts.json` (keep it the same as `claim` in `story.json`) |

```bash
CV=plugins/concept-video/skills/concept-video/engine/cv.py; D=redo/videos/story/w09d1
python3 $CV $D text              # the words, and STORYBOARD.md for the owner
python3 $CV $D voice time check  # the voice, the time of each word, the checks
python3 $CV $D review            # a copy with captions, to send to the owner
python3 $CV $D render publish    # the clean video for the site: the player shows the .vtt
```

Then commit the source and the four files together with the message "LID concept video: <claim>, <length>", and go live with `redo/pipeline/golive-checked.sh LID@SHA`.

**The cast.** Owner (2026-12-23): "In your stories try using a few set of characters with easy to remember common names. Try having 2-4 stories max for a particular character." Nine people carry the 36 videos, at most four each. They and the 35 stories are in `redo/videos/story/stories.json`.

**The speed.** Owner (2026-12-23): "Go ahead with 0.95x as the default speed. The learning site should not show it as 0.95x though." The voice in the file has that pace, so the page starts a new video at 1x and shows 1x. A video is new when its `.json` has `pace` (`publish` writes it). Owner (2026-12-25): "The narration can be at 0.95x of the current speed, but in the page you still show that as 1x." So `pace` is 201.4 now. A film with 212 in its `.json` plays 5% slower on the page (`slow`, build_page.py and app.js) until it is made again.

**The thumbnail.** Owner (2026-12-25): "All the video thumbnails can be the hero title." The poster of each film is the end of its opening, with the name of the topic in large letters. The pictures of the chapters stay as they are.

**The playlist.** Owner (2026-12-23): "Deploy the site whenever a new video is done. And add a new playlist view for the Concept videos." The page `/concepts/` (`videospage.py`, `VPAGE` in app.js) opens on the player with the playlist beside it, under the section titles. It keeps the place, marks the watched videos, and has "New" on each video in this style until all have it. `/concepts/#LID` opens one video.

**The stories.** Owner (2026-12-23): "Go ahead with these stories for now. Just ensure the correctness for each and it matches the characters the way you defined them." They review the finished videos, so no story waits for an OK now.

Status: the 36 videos are redone one by one in the course order, and each goes live when it is done. A lesson keeps its older video until its new one is ready. A video in this style has a folder in `redo/videos/story/`, and its `.json` has `pace`. `redo/pipeline/conceptvideo.py`, `redo/videos/concept/` and `redo/content/concept/` belong to the older style; they stay until the last old video is replaced.

---

The sections below are the older plan (2026-12-17 and 2026-12-18). Section 2 (the lessons, with the real thing of each one) and section 3 (where the videos show) are still right. For the look, the story and the way to build, section 0 wins.

Owner request (2026-12-17): "Create a plan for these concept videos and create a separate sub-section under videos which exclusively talks about these concepts videos. You can also have these concept pages in the lesson pages. Along with the concepts and a story line, you show the actual thing as well in the video. Create a pilot video and I can review it."

Status: plan written. Pilot (w02d3) in progress. The other lessons wait for the owner's review of the pilot.

## 1. What a concept video is

A concept video explains the main idea of one lesson as one story, and then shows the real thing.

- **Form:** the story video of the `learning-site` skill (`references/video.md`). It continues the lesson stage: the same place, people and objects. It plays alone. It explains the whole idea of the page, part by part.
- **Length:** most need 4 to 9 minutes (about 600 to 1,300 spoken words, 10 to 18 steps). 9 minutes is not a limit: owner (2026-12-17): "If some concept needs some more time, let it go beyond 9 mins." No padding.
- **Story:** one simple story. At most three people, with common names that the voice says well. The story is made up. Each fact and number comes from the lesson text.
- **The real thing (owner's addition):** after the story makes a step clear, the video shows the real object: the real request, the real output of the lab run, the real config line or the real number on the test Mac. A real panel has 8 lines or fewer, in the code font, taken from the lesson or the lab output. Nothing on a real panel is typed again by hand. This addition wins over the skill's rule "code only as short names".
- **Order of each idea:** the story picture first, then the name of the concept, then the real thing. "In the story, the desk is full. On your Mac, it looks like this."
- **Words:** narration in ASD-STE100 style: 20 words or fewer for each sentence, active voice, no would, could, might or should. Numbers in words in the voice, digits on the screen.
- **Voice and captions:** Algieba only. Captions in a `.vtt` file, never drawn in the picture.
- **Look:** Origin. Isometric objects from the shared store `iso-objects` or the course's object library. One accent on the thing that the voice names.
- **No series words:** no lesson number, no week, no day, no "last lesson". Name another lesson by its title.

## 2. The lessons

Strong fit (22). The main idea is a mechanism, it has places or a path, and a story explains it better than output alone.

| Lesson | Title | Story picture (first idea) | The real thing |
|---|---|---|---|
| w01d2 | How an LLM writes text | A writer who adds one word at a time | Token probabilities from the local model |
| w01d4 | RAG in one picture | A library that is filled, then searched | The retrieved chunks and the cited answer |
| w01d5 | Agents in one picture | A helper who thinks, uses a tool, looks, repeats | The tool call JSON and the loop log |
| w02d1 | Tokens | Words cut into pieces that a tokenizer learned | Token ids and counts for one sentence |
| w02d2 | Next-token prediction and temperature | Picking a word from a hat | The same prompt at two temperatures |
| w02d3 | Context window | A desk that fills up | The silent cut on the local model, and the count that shows it |
| w02d4 | Embeddings | Texts placed on a map by meaning | Cosine scores of a ranked list |
| w02d5 | Attention (intuition only) | Each word looks at its neighbours | The attention weights of one short sentence |
| w02d8 | How models are trained | One journey: data, scale, post-training | A model card and its numbers |
| w05d1 | Why RAG | One question, three fixes | The grounded answer next to the guess |
| w05d9 | Inside a vector database | The life of one vector, from insert to delete | The index size and the search time |
| w06d1 | Hybrid search | An exact code that vector search misses | BM25 and vector ranks, and the merged list |
| w06d2 | Reranking | 20 candidates, a second reader, the best 4 | Scores before and after the reranker |
| w06d5 | Where RAG breaks | One bad answer, traced back to its stage | The failing chunk and the trace |
| w08d3 | The agent loop | The ways a loop stops | The stop reasons in a real run |
| w08d6 | Memory | A notepad and a filing cabinet | The saved facts and the masked secret |
| w09d1 | What MCP is | Three roles that talk | The list of tools a server gives |
| w09d4 | Human approval steps | A payment that waits for a person | The approval record bound to one request |
| w10d3 | Prompt injection | A planted note, and the gate that holds | The blocked tool call |
| w11d4 | LoRA (intuition) | A small add-on on a big machine | The adapter size next to the model size |
| w11d8 | Inference optimization | Why memory, not compute, limits decode | TTFT, TPOT and goodput under load |
| w11d10 | KV cache blocks and FlashAttention | Shelves of blocks for the cache | The KV cache size from a model config |
| w08d12 | Harness engineering (new optional lesson, owner 2026-12-17) | The crew around one worker: a clock, a budget, a save point | A normal run and a run with a hung tool, side by side |
| w10d15 | Cost per successful task (new optional lesson, owner 2026-12-17) | A shop that counts only the jobs that pass | Tokens per run and the cost per successful task |

Second group (9), owner 2026-12-18: "All six", the tracing lesson, "a meaningful video of Workflow or Agent", and evals.

| Lesson | Title | Story picture (first idea) | The real thing and how to do it |
|---|---|---|---|
| w01d6 | Evals in one picture | A teacher who grades many tries, not one | `w01/eval_toy.py` and `w01/pass_math.py`: trials per case, pass@k |
| w03d6 | Cost, latency, caching | A kitchen that keeps the first half of a recipe ready | `w03/cost.py`, `w03/cache_demo.py`, `w03/batch_demo.py`: the price of a call, the cache hit |
| w04d4 | Context engineering | Packing one small suitcase for a trip | `w04/context_builder.py`: the parts in order, inside the token budget |
| w06d10 | Fresh answers: edits, access and caches | A library where a book changes and a shelf gets locked | The stale answer, the sync, the access filter, `w06/threshold_sweep.py` |
| w08d1 | Tool calling | A clerk who fills in a request form and hands it to your code | `w08/tool_ollama.py`: the tool call JSON, your code runs it, the result goes back |
| w08d4 | Workflow or agent? | Tables first (owner: not every picture is iso 3D) | `w08/three_designs.py`, `w08/count_calls.py`: calls and paths of each design |
| w09d3 | Multi-agent setups | One lead who passes work to helpers and a checker | `w09/supervisor.py`, `w09/cost_math.py`: the handoffs and the cost against one agent |
| w10d1 | Tracing | A parcel with a stamp at each desk | `w10/trace_demo.py`: the spans of one request and the first step that went wrong |
| w11d11 | Long context without quadratic cost | A reader who skims old pages and reads new ones closely | `w11/window_attention.py`, `w11/long_context_kv.py`: the work of full and window attention |

Rules for the second group (owner 2026-12-18: the videos "talk about the actual thing along with the concepts, with examples and how to do it"):
- Each idea: the story picture, the name, then the real thing from the lab run (as before).
- A "How to do it" step near the end: the command that the learner runs, the few lines of the lab code that do the work (a `code` panel), and the output that shows it worked. All from the lesson and its lab files.
- The picture of each step follows the origin-design-system skill (owner 2026-12-18: "Don't limit to flat table only and use your best judgement from the skill origin-design-system"; iso 3D is optional in every concept video). Before you draw a step, write its claim, then ask the choose-a-figure questions in order; the first yes gives the kind:
  1. Numbers to compare: a chart (bars on one scale; `rows`, `split` of figs/kinds.js).
  2. One text or piece of data and its parts: anatomy (`anatomy`, `strip`), or the real thing itself as a code or output panel.
  3. The same thing in two versions (before and after, good and bad): compare (`panels`), or a table.
  4. Two to four parties that talk in turns: a sequence (`seq`).
  5. One thing that moves through stages or changes state: a flow (`flow`, `fan`).
  6. Things that have a place (inside, between, a trip through a system): the isometric scene of the story.
  7. Many items with the same properties, a choice or a checklist: a table.
- How each kind gets into the video (redo/pipeline/conceptvideo.py):
  - Isometric: the scene file redo/videos/concept/LID.js (as before).
  - Flat figure: a panel {"kind": "figure", "kindof": "<kind>", "fig": "<name>", "alone": true}. The function is in redo/videos/concept/LID.figs.js (window.CONCEPT_FIGS = { name: function (phone, st) {...} }, built with window.OriginKinds and window.Origin; st.beat is the beat, so the accent can move to the thing that the voice names). With "from": "lesson" it reuses a figure of the lesson page (redo/site/figs/LID.js).
  - Table: a panel {"kind": "table", "head": [...], "rows": [...]}; a beat's "row" puts the accent on rows.
  - Real thing: an output, code or config panel.
- Origin rules hold in each frame: one claim, one accent on the thing that the voice names, a mirror image about the centre line, 7 objects, 5 steps, 4 parties and 4 words in a label at most; over a limit, split the step. A video mixes kinds as the ideas need.

Possible fit, still open: w06d3 Query rewriting, w09d5 Durable agents (overlaps Harness engineering), w10d2 Guardrails. Left out: w13d1 Tracing (the capstone build; w10d1 has the concept).

Not in scope: builds, reviews, checkpoints, drills, setup, the Python block, API mechanics, the eval method, the capstone and interview preparation.

## 3. Where the videos show

- **The page `/concepts/`:** all lesson videos in course order, with the lesson title, the claim and the length. It plays them in order.
- **The lesson page:** a "Lesson video" block in the lesson, after the stage and before the first part. One poster, one play button, the chapters. No video loads before the reader presses play.

## 4. How each video is made

1. Read the lesson, its stage and its lab output. List each number that the video uses, with its place in the lesson.
2. Write the plan of the story: the place, the people, the stake, one or more steps for each part, the first fix that fails, the turn, the cost or limit, the return. Mark where each real panel goes.
3. Write the story file and the voice text. Run the text checks (lint, the spoken-text check, coursetime).
4. Draw the steps with the course's stage engine and objects. Look at each still: no cut label, nothing in the bottom 118 px, the accent on the thing that the voice names, the diagram check clean.
5. Voice (Algieba) and render (MP4 1920 × 1080, `.vtt`, poster). Check the takes (segaudit, joincheck).
6. Build the lesson page and the playlist page. Go live with the lesson, one go-live for each batch.

Cost on the test Mac, estimated: about 1 hour of writing and checks plus about 30 minutes of voice and render for each video. About 22 hours for the strong group, in batches of 3 to 4, on two Macs.

## 5. Order of the work

1. Pilot: w02d3 Context window. The owner reviews it.
2. Apply the owner's notes to the method and to this plan.
3. The strong group in course order, in batches of 4, with the site sub-section live from the first batch.
4. The possible group, only if the owner asks.
