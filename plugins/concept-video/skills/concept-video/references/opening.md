# The opening scene

[Owner, December 2026] "The opening problem statement / opening slide was not very clear. ... You should onboard the person onto the topic by clearly stating the issue that you are going to discuss in every video." And: "The person viewing the video should get hooked into it. ... Try to make it interesting and visually attractive as much as possible while still maintaining the overall theme."

So step 1 of each film is a scene and a clear statement. The developer with his tools comes in step 2. The example is `example/opening/` (from the film "Context window"): its words in `step1.json`, its drawing in `scenes0.js`, its end in `assets/frames/0-the-opening.jpg`.

## What the viewer must know after 30 seconds
1. **What goes wrong.** He saw it happen.
2. **Who has the problem, and why it hurts**: a wrong answer, a lost payment, a high bill, a lost day.
3. **The name of the topic**, with its meaning in the same sentence.
4. **What he can do at the end of the video.** Two or three things.

## The words: 5 to 8 sentences, 65 to 120 words
- **The hook, 3 to 5 sentences.** The first sentence is already the situation: "A customer writes to your support app: an agent promised my refund by June twelfth." Speak to the viewer: *your* app, *your* bot. No list of tools, no issue, no database, no log file as a start: that is step 2. The viewer must feel: this can happen in my app.
- **Say who writes the answers and which thing gets lost.** A fresh reader stopped at "the model" (which model?) and at "the oldest message falls out" (which one?). So: "An AI model writes the answers ..." and "... the oldest message falls out: the one with the promised date."
- **It gets worse, then the shock.** One wrong result, said flat: "The app says seven to ten business days. It sounds sure, it is wrong, and no error comes."
- **The problem and the name, 1 or 2 sentences.** "This space is the context window: all the text that a model can read for one answer." State the problem. Never make a riddle of it, never "so what happened here?" as the end of step 1.
- **The promise, the last sentence.** "In this video, you see what fills it, what falls out, and how to keep the important facts in."
- Only words that a person knows who uses apps and wrote a little code. The first technical word is the name of the topic. The rules of the voice stay: 20 words, 98 characters, no digits, no contraction, no -ing word for an action.

## The picture: a white studio, not a slide with text
The owner picked this look on 2026-12-25 from three ("The opening page looks dull"), with two corrections: "there is too much drop shadow and the red is also very bright".

- **One thing moves, and this motion IS the problem.** In the example, the card with the date is pushed over the edge of the full window, tips, falls and lands on the floor. Find the motion of your lesson: something vanishes, falls, piles up, runs in a circle, goes through the wrong door, breaks in two, grows too large, comes too late. If the sound is off, the viewer must still see what goes wrong.
- **The person is the one to whom it happens.** Who writes in the app of a company? A customer. So a customer holds the phone, with the label "Customer" (`t.person`, `t.tag`), and the developer comes in step 2 with the issue. "Having Grace chatting on phone is confusing as she is the developer." The developer of the story stands in the opening only when the problem is the developer's own: text that she copies between four windows, a bill, a slow build. Then it is the same person as in the story, with the name. The face changes when the result is wrong (`mood: 'sad'`, a second `t.person` at the same place).
- **Question and answer stand together.** The reply comes directly below the question, as in a chat: the blue bubble of the person, below it the white reply of the app with a tail to the thing that answers (`t.sheet(..., o, 1)`), then "Wrong". The large object stays at its place, so the eye reads one time from left to right.
- **The warm colour comes with the loss.** The important thing is blue like the others as long as all is well. It turns to clay at the moment when it goes wrong, for example when it is pushed over the edge (`t.tint`), and it stays clay. So clay always means: this is lost, wrong or too late.
- **One person, one large object, one warm thing.** The person stands near the viewer, cut at the waist (`t.person`). The object is large: 350 to 550 units high, thick, turned in space. **The glass is the same in all sentences:** a thick block (136 deep), turned 28 to 40 degrees so that its side shows, white and clear inside, with a pale side and a line of light on the floor below it. He chose this from the first picture ("I like the first glass look in this picture. Can we use that style for all the scenes in the opening"), after "The blue glass can be a little more subtle." Later he changed its tone: "Instead of the blue color of the glass, can it be graphite", and the large name of the topic has "a bit more graphite in it and less of blue". The engine does both. No blue fill in it: the cards carry the colour. Keep the cards 44 units from the edge, or the turn puts them on the frame. The warm thing is the clay card (`kind: 'hot'`): it carries the meaning of the story. Nothing else is clay, only the stamp "Wrong". If a second thing is warm, the first one is quiet.
- **Colours:** white page with a breath of blue (`t.light`), calm blue, white, navy text. Clay in place of red. No bright red, no orange, no yellow.
- **Almost no shadow.** A solid side and the turn in space show the depth. One faint light or shade on the floor (`t.caustic` under glass, `t.shade` under a card). Put it behind the object (`z: -300`), or it cuts through it. No coloured shadow, no glow, no drop shadow under cards.
- **Few words, very large or very quiet.** The answer 53, the name of the topic 124, labels 24 to 31. No sentence of text next to the scene.
- **Movement with weight.** Things start slowly, land with a small settle, come from the front (`z` large) into their place. What falls becomes faster and lands. No spin, no bounce without a reason. The camera moves a little during the whole step (`t.sway`).
- **At once:** at sentence 1 the object turns to the viewer and the first words come. Something new or a motion comes at least each four seconds. When things leave, let them go first (0.3 s), then move the object.
- **No title and no step counter:** the step returns `bare: 1`.
- **The end of the step** is the thumbnail of the film on each page, and the poster of the problem: the name in very large letters at the left (`t.name`), its meaning, two or three promises with ticks (`t.promise`), the object with the warm thing at the right.
- **Not the same scene as in the example.** Another motion and another object in each film. Not each time a person with a phone and a glass window. The object can be a machine, a box, a door, a stack, a pipe, a scale: build it from solid pieces in the same material. For a 3D object of the store (plugin iso-objects, `find <word>`), put its drawing in a `t.part`, large, one or two of them.
- Texts stay between x 80 and 1206 and over y 650.

## Tools: `k.studio` (engine, js/studio.js)
`light()`, `person(id, look, o)`, `scene(html, o, id)` (the camera), `glass(id, w, h, inside, {level: 1})` and `level(id, moving, [[ms, 0 to 1, easing], ...])` (a soft light that rises when the space fills), `card(id, text, {kind: 'hot'|'me'|'you', icon, fs, h, w})`, `shade(id, w, h)`, `caustic(id, w, h)`, `tag(x, y, name, what, o)`, `from(x, y, who, lines, o)`, `tint(id, id2, way, at, ms)` (a blue card changes to a clay card on its way), `says(x, y, lines, o, {kind, tail})`, `sheet(x, y, w, h, title, o)`, `words(x, y, size, lines, o)`, `typing` and `dots`, `sure(x, y, o)` (a blue tick), `stamp(x, y, text, o)`, `log(x, y, text, o)`, `note(cx, y, text, o)`, `name(x, y, words, lines, o, '@word')`, `promise(x, y, rows, sentence)`, `part(html, o, pop)` for your own things.

`move(id, moving, [[ms, {x, y, z, rx, ry, rz, s, o}, easing], ...])` with `t.IO`, `t.OUT`, `t.IN`: x, y is the middle of the thing, z goes to the viewer. `on(pose, {x, y, z})` gives the pose of a thing that stands in another one, so it can leave without a jump. **Each entry of `go` must set all moved things**, because a still jumps straight to its sentence (see `rest()` in the example).

Three traps: an `opacity` or a `filter` on a thing with depth makes it flat (use `o` in `move`, it takes the opacity away again). A `t.sway` is not in the time check, each other movement is. Look at the motion, not only at the stills: `cv.py DIR motion 1,12,14.6` gives the frames of these seconds on the clock of the film (`motion.png`).

## Before the voice

Give only the lines of step 1 to a fresh reader (a subagent) and ask: What goes wrong? For whom? Why does it matter? What is the topic? What will I learn? Would I go on? If one answer is wrong or "not clear", write the opening again.

In `story.json`, step 1 has `"open": {"problem": "...", "topic": "...", "promise": "..."}`, and `view` has `"open": [1]`, so that a check can read them.

## To add an opening to a film that exists

Put the new step in front, and move the numbers of all others (scenes `S[n]`, `view`, the chapters of the page). The voice stage finds the old takes by their words, so only the new sentences are recorded. Then make the old first step shorter where it says the same.
