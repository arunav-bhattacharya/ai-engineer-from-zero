# The new form of a lesson page: recipe for one lesson

Approved by the owner on 2026-12-24 with the sample "Reranking" (`w06d2`). He asked for the same form on all lessons, with a voice in each lesson diagram.

**The idea:** the page is one flow. The lesson diagram is the map of the page. Each step of the diagram is one part of the page, with the same name and the same order. The lesson video has one chapter for each part. A reader who sees one of the three knows where he is in the other two.

Read `w06d2` first, all four files. It is the example to copy. `w01d5` (with a video) and `w01d8` (without one) are two more good ones:

| File | What it holds |
|---|---|
| `redo/content/LID.json` | The text of the page (the record) |
| `redo/content/LID.tour.json` | The words of the diagram: one step for each part |
| `redo/site/scenes/LID.js` | The drawing: a wide form and a phone form |
| `redo/site/figs/LID.js` | The flat figures in the parts (keep the ones that are there) |

Write only the files of your lessons. Do not change `redo/pipeline`, `redo/site/*.js`, `redo/site/*.css`, another lesson or a video story. Do not commit.

## 1. Read

1. The record, the tour and the scene of the lesson, and its figures.
2. The story of its lesson video, if it has one: `redo/videos/story/LID/story.json` (`steps`, with a title and lines). The list of videos: `redo/site/concepts.json`.
3. Write down for yourself: the one claim of the lesson, the person who has the problem, and 4 to 6 questions. Each question is answered by one part, and its answer raises the next question.

## 2. The parts (the record)

- **4 to 6 parts.** Cut the text again if the old parts do not match the questions. A part has one subject. Its name `h` has 2 to 5 words and says the subject, for example "Found, but not read".
- With a lesson video, the parts follow the order of the video, because each part shows its own chapter.
- The first part starts with the problem of the person, not with a definition. If the lesson has a video, it is the person and the case of the video.
- **Keep every fact.** Each number, table, price, link, command, code file, "You should see" text and source of the old record stays, if it still belongs to the lesson. Do not add a fact, and do not change a number. Do not run the labs again. If two places in the old text disagree, keep both facts out of your own judgement: report it.
- **Numbers of the video:** a measured number that the lesson video says may go into the text, in the same words and with how it was measured (see `facts` or the source line in its story). Where the page and the video differ, the page says so in one sentence.
- **Shorter.** Take out repeats, warm-up sentences and "in this lesson we". The text of the parts gets about 15 to 35% shorter. Facts stay, so do not cut more only to reach a number. Code files, `task`, `check`, `deeper` and `sources` stay as they are, unless a name of a part changed.
- **Words:** ASD-STE100. 20 words or fewer for a sentence (25 for a description), active voice, one idea for a sentence, the same word for the same thing. Action first, steps as a numbered list, a table for a comparison. No contractions. No en dash or em dash. No "simply", "just", "powerful", no "not X but Y" lines, no praise of the lesson. No week, day or date words; dated facts of the outside world stay.
- Only part 1 shows its own `q`. The other parts show it as the "next question" of the part before. So the first sentence of each part must also make sense without the question. A reader can come straight to a part from the list at the side. Do not start with "Yes", "No", "It", "They" or "Sometimes": write "A temperature of zero is not a promise. At zero, …", not "No. At zero, …".
- The case of the video replaces the case of the old page (its person and problem). The facts and labs of the old page stay.
- A part can have no `try`. A lab can move to another part or be split.
- At most 2 bold spans on a page. Put a bold sentence at the end of its paragraph.
- The figures (`fig`) stay with the text that they explain. A part has at most one figure. If a figure shows the same as the diagram, take it out of the part.

Fields that are new or that change:

| Field | What to write |
|---|---|
| `"form": "one-video"` | The page is in the new form |
| `lead` | 2 or 3 sentences under the title: the person, the problem, why it hurts. At most 40 words |
| `goal` | "By the end, you can ..." in at most 25 words. No lesson ids |
| `sections[].h` | The name of the part, the same as the step of the diagram |
| `sections[].q` | The question of the part, at most 15 words |
| `sections[].next` | The question that the next part answers. It is the same question as `q` of the next part, in the same words or shorter. In the last part: one or two sentences that name the lesson that follows and why (`w06d3` in the text becomes a link) |
| `iso` | `intro`: "The map of the lesson. One step for each part." `learn`: 4 to 6 short lines. `steps`: one for each part, with `t` = the name, `sec` = 0, 1, 2 ..., `b` = the captions of the tour as one text, `c` = the rule |
| `task.title` | An order: "Give your own bot a second step". It stands as the last question of the page |

Only for a lesson with a video:

| Field | What to write |
|---|---|
| `video` | The slug, for example `w06d1-concept` |
| `sections[].steps` | `[from, to]`: the steps of the video story that belong to the part, counted from 1. The numbers go up, and all steps of the video are used. A part that the video does not have gets no `steps` |
| `sections[].still` | The best picture of the chapter: `"9.9"` is step 9, at 90% of its time. Near the end of a step the picture is complete; in the middle, a part of it can be half faded. Look at `redo/sample/LID/video/parts/` |

A lesson without a video has no `video`. Its page has no video block, and the rest is the same.

## 3. The words of the diagram (the tour)

- One step for each part. `title` is the name of the part. **2 to 4 beats** in a step, 3 is normal.
- A beat is one spoken sentence of 6 to 16 words. The five or six steps together tell the lesson as one story in about one minute, with the same person from start to end. A person who only hears the voice can follow it.
- The voice names a thing, and at that moment the drawing shows it.
- `say` is what the voice reads when it is not the same as the caption: numbers in words, short forms as they sound ("A P I", "J SON", "sixty percent"). Every beat with a digit, a file name, a command or a short form needs `say`.
- The voice says "here's" for "Here is", so do not use "Here is", "There is", "That is", "It is" or "Let us". Do not end a sentence with spelled letters ("... an A P I."). No sentence of only spelled words.
- `rule`: one for each step, `[kind, title, text]`, kind is `warn`, `insight`, `tip` or `next`. One sentence, or two short ones. No lesson ids here.

## 4. The drawing (the scene)

Copy the structure of `scenes/w06d2.js`: `FORM.wide` and `FORM.phone`, `NAMES`, `STEPS`, `NB`, `HOT`, `HI`, and `scene(s, b, phone)`.

- **Frame:** wide `viewBox` 492 units wide and about 352 high, phone 360 wide and about 400 high. `labels: .9`. This gives labels of 13.7 px on a laptop and 10 px on a phone. A wider frame makes them too small.
- **3 to 6 objects**, the same ones in all steps, at fixed places. A step adds or changes one thing. If the lesson has several stages, keep the main objects and one place whose object changes from step to step.
- **Sizes that work:** the main thing in the middle and four arms of 10 cells (140, 70) wide, 9 cells (126, 63) on a phone. A note at an object on the outer side is at most 130 units wide, or the drawing leaves the middle. With two objects above each other, the note of the upper one goes above it. Use the objects of the old scene and of the store (`redo/site/library.js` has more than 500; look for a name with `python3 ~/workspace/claude-code/iso-objects/plugin/iso.py find WORD`). Draw no new object.
- **The person** is the person of the video, with the same hair and clothes (`redo/videos/story/cast.js`). Without a video: the person of the old scene or a person of the cast who fits.
- **In the middle:** the drawing has the same free space left and right, in each step. The bubbles do not go past the objects. The check allows 12 px.
- **No chips** over the drawing (`hud`), no title in the drawing.
- **A note stands next to its object**: a short card of 2 to 5 words, in the color of its meaning (`violet` found, `sand` neutral, `mint` good, `danger` bad). It comes in at its beat and stays until the step ends. If a step shows a fault and then its repair, the new note or bubble takes the place of the old one. A note never covers an object, an arrow or another note. Good places: 23 units under the name label (`G.under(o) + 23`), beside a small object, or 38 above a tall one.
- **Outlines:** `G.under` puts the name under the object, so it needs the right outline: `G.vdb` for `Cylinder`, not `G.dot`. For long hair give `cut: 'long'` to `Person`.
- **At the edge:** a blue highlight under a person or an object near the frame edge is cut off, and the check does not see it. Leave 24 units there.
- **At 115% labels** notes under the lowest name need room: take 360 for the height if you have them.
- **Bubbles** only for what a person or a bot really says: at most two in a step.
- **Arrows:** a head on each arrow, `both` for a call with an answer. `heads` is `both`, `end` or `none`; for an arrow back, change the two ends (`'start'` does not exist and draws the head at the end). Solid while it works, dashed when it only exists. A dot moves on the arrow in the beat that names it.
- **The phone form is another arrangement**, not a smaller one: the chain goes down in a zigzag. Bubbles have `hold: phone`.
- A step about time or order can be a flat sequence (`D.Sequence`, `grid: false`), as step 3 of `w06d2`. One such step in a lesson is enough.
- `label`: one or two sentences that tell a blind reader what the drawing shows.
- Code comments: ids and names only, nothing private. The repository is public.

## 5. Check and look

```bash
PY=~/voice-samples/.venv/bin/python; export PPTR=/Users/arunav/workspace/claude-code/ai-engineer-from-zero/.tools/node_modules/puppeteer-core
$PY redo/pipeline/lesson.py LID stills                          # only with a video: the pictures of the chapters. The record needs "form": "one-video" first
$PY redo/pipeline/preview.py LID                                # builds .work/preview/lessons/LID/index.html
node redo/pipeline/formcheck.js --all --shot=.work/shots LID    # must print "LID form clean" ("no voice yet" is fine)
TEXTCHECK_URL="file://$PWD/.work/preview/lessons/{lid}/index.html" node redo/pipeline/textcheck.js LID    # must print "all text inside": the release stops at it. A card that you draw behind a name goes into the group of that name
( python3 redo/pipeline/serve.py .work/preview 88NN & K=$!; sleep 1; CHECK_BASE=http://localhost:88NN node redo/pipeline/bounds.js LID; kill $K )   # must print "all inside" (88NN: a free port). A bubble with two lines is higher: 4 units must stay free to each edge of the viewBox
python3 redo/pipeline/lint.py LID                               # the words of the page
```

Then **look at `.work/shots/LID-wide.png` and `LID-phone.png`** (every beat, one row for each step) with your own eyes, and repair what is not good: an object that is cut or too small, a note far from its object, an arrow that goes through a thing, two things that look like one, an empty half. Do this until you would show it to the owner. The check does not see a poor picture.

Read your text one time from top to bottom, as a person who does not know the subject. Does each part answer its question? Does each question lead to the next part?

Put your own scripts and pictures into a folder of your own in the scratchpad (`…/scratchpad/LID/`), because other workers use the same scratchpad.

The voice is recorded later, for all lessons of a batch together. Do not start a voice job.

## 6. Report

For each lesson, at most 8 lines: the claim, the names of the parts, what you took out, facts that disagree, faults that are left.
