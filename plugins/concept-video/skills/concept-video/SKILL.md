---
name: concept-video
description: Make or redo a concept video (a narrated MP4 of 5 to 10 minutes that explains one idea to a developer who is new to it) in Arunav's approved style. The story is a developer's daily work with real tools (terminal, editor, GitHub, logs), a real-life analogy comes one time near the start in soft 3D, and the film ends with when to use the thing, dos and don'ts. White page, Inter, soft cards in a calm Apple look, black terminal, dark code, round arrows, and each object appears when the voice says its word. Use this skill whenever he asks for a concept video, a lesson video, an explainer, a story video, an analogy or a storyboard for a video, or says that a video is too vague, too long, goes back and forth, is childish or hard to follow, on any learning site and also when he names no style. It replaces the older all-isometric look, so for a video it wins over explainer-video, isometric-lesson-diagrams, venkat-style-video and the video chapter of learning-site.
---

# Concept video

A concept video explains one idea so well that a developer who never read the lesson can say it back and use it at work the same day. Arunav approved this style on the third version of "What MCP is". Everything here comes from what he corrected on the way, so follow it before your own taste.

## The style, so that you do not guess

Look at the pictures in `assets/frames/` first. They are the style; the words only describe it.

- **The opening hooks the viewer and states the problem.** Step 1 has three parts: a drawn person in a real place, the screen of the person (a phone with the chat for a customer, the window of the laptop for a developer), and then, where the cause is hidden, a panel "Behind the scene" with one simple thing that shows what goes wrong. The story is true to life: each step follows from the one before, and nobody would have stopped the fault earlier. Each tool has its own look: a coding agent works in a dark terminal, a customer writes in a chat, a review is a GitHub page. The problem happens in front of the viewer, then the topic gets its name, then a promise says what he can do at the end (`references/opening.md`, `assets/frames/0-the-opening.jpg`).
- **The work of a developer is the story.** From step 2 on: one developer, one concrete job, the tools of a normal day on the screen: an issue, a terminal, an editor, a database, a pull request, a trace. Real products have their name and their logo.
- **The analogy comes one time.** One block of 2 to 4 steps near the start. Then the film stays with the software to the end. His words: "it can just go in one direction, not back and forth". One or two later sentences may look back.
- **Two worlds, two looks.** The real software is **flat**: windows, cards, code, tables. The analogy is **soft 3D**: a room, a lab, people, all with round corners, a thick base and a soft shadow (`assets/objects.jpg`).
- **Professional and calm.** White page with a breath of blue, the font Google Sans Flex (code in Google Sans Code, the panel of the opening in Hanken Grotesk), wide margins, a calm Apple material with deep colours, near-black text and a soft shadow for each card and label, straight graphite glass, the blue of the chat for the thing that the voice names, green for a reply, clay for danger. A terminal is black, code stands in a dark editor. An arrow that turns is one smooth curve. No yellow.
- **People are drawings, from a fixed set.** Grown-up editorial drawings with a thin ink line: large in the opening, a round portrait next to cards and code, standing in the analogy. About 50 people are enough for a whole site; the engine takes them from the set (`references/people.md`).
- **Titles and counter.** The title of each step has the colour of the hero title, 36 units, between medium and semibold ("a little less bold and a little bigger"). The corner says "4 of 16", without the word Step.
- **It grows.** The first sentence shows one or two objects. Each new object comes in at its word. The last picture of a step tells the whole step without the voice.
- **It is not the older look.** Older videos on his sites are isometric from the first frame to the last, or off-white with light code panels. Do not copy them, also when the site is full of them. If a site already has such videos, ask which ones to redo.

`references/style.md` has the exact values and what each kind of step looks like.

## The order of the work

The order matters more than the tools: a wrong story costs a full video, a wrong sentence costs a minute.

1. **Read the lesson.** List the claim, the parts of the real thing, each number with its source, and where a developer meets this on a normal day.
2. **Write the storyboard** (`references/story.md`): the opening, the job, the analogy, the parts, the full job, when to use it, dos and don'ts.
3. **Give it to a fresh reader** (a subagent that knows nothing about it), and repair what the reader did not understand.
4. **Show it to him and wait for his OK.** `pdf` makes a PDF with the last picture of each step. For many videos: one pilot, then a list. If he has approved the pattern for a whole site, go on without asking for each film.
5. **Voice, then pictures** (`references/build.md`). The pictures are timed to the spoken words.
6. **Look and check.** Look at stills of each step, then at the frames of the moving video. The checks find what the eye misses: a late object, a text of 18 units, a card that stands empty.
7. **Publish, and give back.** New objects go into the shared store, so the next video starts richer. The page of the lesson follows the film: same parts, same order, same example (skill learning-site).

## Commands

One command does all steps. `CV` is `engine/cv.py` in this skill; `DIR` is the folder of the video (`story.json`, `scenes.js`).

```bash
python3 $CV DIR doctor          # what this computer has and what is missing (references/setup.md)
python3 $CV DIR new             # a folder with a story.json and a scenes.js to fill in
python3 $CV DIR text            # check the words, write STORYBOARD.md for the reader and for him
python3 $CV DIR pdf             # the storyboard as a PDF with pictures, before any voice
python3 $CV DIR voice time      # record the voice, set the pace, find the time of each word
python3 $CV DIR people          # who of the fixed set plays each person without a name, and who has no drawing
python3 $CV DIR look 3          # stills of step 3 -> look.png; look at each step that you draw
python3 $CV DIR motion 1,12,15  # frames of a movement in step 1, second 12 to 15, before the film
python3 $CV DIR check empty     # errors, late objects, overlaps, small text, cards that stand empty
python3 $CV DIR render frames listen   # the film, frames of it, and the sound against the words
python3 $CV DIR publish         # the film for the site, with .vtt, poster and .json
```

`example/` is the full source of the approved video. Read its `story.json` before you write a storyboard, and its `scenes*.js` before you draw.

## What he asked for, and what he refused

**Do**
- Open with the problem itself, in a scene that a viewer wants to go on watching, and say it in one clear sentence. "The opening problem statement was not very clear. You should onboard the person onto the topic" and "The person viewing the video should get hooked into it" (December 2026). Pale colours, things of one middle size and an empty half of the page made it "dull"; bright red, strong shadows and a strong blue glass were too much.
- Give each card, table, label and bar the calm Apple material (`references/style.md`, `skin.js`): round corners, a hairline, a soft lift, coloured tiles as icons, soft muted gradients. Flat grey boxes looked poor to him.
- Give the central thing of the lesson a body: the object of the opening comes back as a 3D diagram of glass and solid blocks in the steps that explain it, and each part moves at its word (`references/style.md`). "You can follow this 3D diagram strategy for all future videos."
- Show the screens that the viewer knows from his work as they look: a chat on an iPhone, an issue on GitHub, Claude Code in its own style, a black terminal (`references/style.md`).
- Then show a developer who meets this problem today, with the tools on the screen. "The video lacks how each concept relates to the daily work of a developer" ended the version that was only an analogy.
- Give the analogy 10 to 15% of the words, one time. It gives a sense of the topic, no more. `text` measures it.
- Show with a sign what the voice explains: "Ensure you give visual cues whenever you are explaining something or explaining a problem" (26 December 2026). A red frame with a cross on the problem, a green frame with a tick on the cure or the right result, a blue frame on the thing that the voice names; each at its word (`references/build.md`, Marks). An opening shows what was expected and what is wrong.
- Show each told action. When the voice says that grandfather takes the book on his lap and reads, the viewer sees exactly this (26 December 2026).
- Say where a developer meets the topic, how he uses it, and when.
- Build a hard idea in small steps: the need, the smallest example with real input and output, one change, then the name (`references/story.md`).
- Say each part in one plain sentence first: what it is, where it runs, what it does.
- Show the full job as questions: the question, who answers it, what comes back, a tick.
- Compare two things one question at a time, in a table that fills row by row.
- Show the need first, then the thing that meets it, then its name.
- End with when to use it, when something simpler is enough, dos and don'ts with a reason, and one thing to do today.
- If another lesson has a topic, name that lesson and leave the topic out.
- One main person with a common name. A site with many videos has a small cast (`references/story.md`).
- Speak at about 200 words a minute ("~200 (+/- 2%) words per min is good. Keep it that way", 26 December 2026; set `"pace": 199.2` in `cv.json`, the built-in 191.3 is the older wish) with pauses of 0.7 seconds, and put the quiet score under it. On 26 December he said that the speed of "Dataset engineering" (191.3) is right for all films. A film that he finds slow gets its own `"pace"` in story.json. The viewer must be able to switch the score off, to make it louder or quieter, and to choose another one (`references/setup.md`, "The score"). The player shows this speed as 1x.
- The thumbnail of each film is the end of its opening, with the name of the topic in large letters.
- Make one video for each lesson, with chapters, that works on a phone and on a desktop.

**Do not**
- Open with "Nina is a developer", a list of tools or a riddle ("so where do these names come from?"). The viewer must not work out the problem alone.
- Go back and forth between the analogy and the software.
- Say the same sentences as the lesson page or the lesson diagram. The film has the story; details stay on the page.
- Use vague pairs. "Far and near" was not clear; "on your laptop" and "on a computer of GitHub" is.
- Ask the viewer to work out a rule ("ask who decides").
- Invent a step that nobody does, an output that nobody saw, or a person without a reason.
- Praise the analogy or the product.
- Show the finished drawing at the first sentence, or let a card stand empty for more than 6 seconds.
- Use yellow, heavy fonts, thick outlines or very large objects: he called that childish. No tiny text.
- Use an Apple system font in a public film. The license does not allow it.
- Say a week, a day or a lesson number in the video.

## When something is different

- **Put `"style": 2` into `cv.json`** (or `story.json`) for each new film. It turns on all of the look of December 2026. An old film without it stays as it was.
- **He reviews complete films, one at a time** (December 2026): "Film the complete lesson one at a time". Send one, wait for his word, then make the next one. After his yes for a whole site, go on without asking.

- **No voice on this computer** (no Apple Silicon): do all steps except `voice`, and say so. The takes can come from another Mac: copy the folder `voice/`.
- **The words changed:** `takes` finds each old take whose words are the same, also when the step moved. Only the others are recorded.
- **A chat without tools:** do steps 1 to 4. The storyboard is the most valuable part, and it needs no computer.
- **The viewer is not a developer:** keep the shape, and take the daily work of that viewer (a nurse, a shop owner) in place of the developer's.
- **He asks for one picture or a page:** this skill is for videos. For a page or a figure use origin-design-system.
- **He changes a rule:** his newest word wins. Write the change into this skill, so the next site knows it.
