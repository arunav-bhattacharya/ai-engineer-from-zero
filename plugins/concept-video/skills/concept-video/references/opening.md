# The opening scene

[Owner, December 2026] "The opening problem statement / opening slide was not very clear. ... You should onboard the person onto the topic by clearly stating the issue that you are going to discuss in every video." And: "The person viewing the video should get hooked into it. ... Try to make it interesting and visually attractive as much as possible while still maintaining the overall theme."

So step 1 of each film is a scene and a clear statement. The developer with his tools comes in step 2. The words of a good opening: `example/opening/step1.json` (the film "Context window"). The pictures: `example/opening-drawn/`. The scene in `example/opening/scenes0.js` is the form before 25 December 2026, only for a film without `"style": 2`.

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

## The picture: a drawn person in a real place, and one simple thing

[Owner, 25 December 2026, about the openings before] "I don't like the opening scene. It looks way too childish and generic. Every situation is different but somehow the style is somehow consistent." All openings had a cartoon person at the left, a block at the right and a bubble at the top. The new form has his yes: `example/opening-drawn/kitchen.js`, `office.js`, `street.js`, and the picture `assets/frames/0-the-opening.jpg`. It needs `"style": 2`.

- **A person in a place.** `KIT.ink.room(id, 'sam-kitchen', 'left', o)`: a kitchen in the evening, an office in the morning, a street. The place says who this is before a word comes. It is pale, in the colours of the slides, and it runs out softly into the white page. "I liked the background around the person.. dont remove it."
- **Each opening has another staging than the one before and after it:** the side of the person, the place, the time of day, near or far. Take a finished pair from `assets/people/places` when person and place fit the story. A pair may come back in another lesson, but not in two lessons that follow each other.
- **The person is the one to whom it happens.** Who writes in the app of a company? A customer. So a customer holds the phone, with the label "Customer" (`t.tag`), and the developer comes in step 2. "Having Grace chatting on phone is confusing as she is the developer." The developer stands in the opening only when the problem is the developer's own.
- **The face changes at the word.** The worried picture lies over the calm one: `I.fade(id + 'q', mv, at, 380, 0, 1)`. Not slower: for 0.7 seconds one sees two hands. A person who looks at the viewer or into the room blinks (`I.lids`, `I.blink`). A person who looks down at a phone does not.
- **One thing, as simple as possible.** "Keep as simple as possible": a list on a panel of clear glass, a shelf of blocks, a board with a number. Draw it with `KIT.ink.box`: a thin ink line, flat colour, a breath of paper grain. No glow, no photo-like shine, nearly no shadow, directly on the white page, never on a dark field. The clear glass panel is a finished picture: `I.src('glass-panel')`.
- **One thing moves, and this motion IS the problem.** The bars turn blue one after the other, and then one turns clay again. A payment slides over all blocks and lands in Pay. The board turns around, and its back shows the wrong answers. If the sound is off, the viewer must still see what goes wrong.
- **Colours:** blue is right or not decided, clay is wrong or lost, slate is a neutral number, pale blue is a part. No sand brown, no green, no yellow, no bright red in an opening.
- **Question and answer stand together.** The blue bubble of the person, below it the white reply of the app with a tail to the thing that answers (`t.says`, `t.sheet(..., o, 1)`), then "Wrong".
- **Few words, very large or very quiet.** The name of the topic 84 to 104, labels 24 to 30. No sentence of text next to the scene.
- **At once:** the person and the first thing stand there from the first word. Something new comes at least each four seconds.
- **No title and no counter:** the step returns `bare: 1`.
- **The end of the step** is the thumbnail of the film: the name in very large letters at the left (`t.name`), its meaning, two or three promises with ticks (`t.promise`), and the thing. A person at the right side may stay.
- Texts stay between x 80 and 1206 and over y 650. A label never lies on a cup, a paper or a hand. The name of the person stands at y 594: lower down, the captions of the player lie on it.

## Tools: `KIT.ink` (engine, js/ink.js)
`room(id, place, side, o, lids)` person in a place, side `left` or `right`; `box(pose, w, h, {c, d, r, z, at})` a drawn box, colours `glass blue clay slate white sky mist steel navy blush`; `word(pose, text, dy, z, size, colour, dx)` a word that stands exactly on it; `svg(...)` puts boxes on the page; `piece(id, [x, y], html)` a thing that moves as one, with `t.move`; `fade(id, mv, at, ms, from, to)`; `lids(eyes, skin)` and `blink(id, [seconds], length)`; `at(pose, x, y, z)` the place of a point on the page; `src(name)` a finished picture. A pose is `{x, y, rx, ry}`. All boxes of one thing share one pose and differ in `at`, so they stand in one space.

Measure before you film: `motion 1,0,38,0.6` gives a picture each 1.7 seconds (the last number is pictures for each second, not the number of pictures).

## Tools: `k.studio` (engine, js/studio.js), for bubbles, labels, names, and for the diagrams of the later steps
`light()`, `person(id, look, o)`, `scene(html, o, id)` (the camera), `glass(id, w, h, inside, {level: 1})` and `level(id, moving, [[ms, 0 to 1, easing], ...])` (a soft light that rises when the space fills), `card(id, text, {kind: 'hot'|'me'|'you', icon, fs, h, w})`, `shade(id, w, h)`, `caustic(id, w, h)`, `tag(x, y, name, what, o)`, `from(x, y, who, lines, o)`, `tint(id, id2, way, at, ms)` (a blue card changes to a clay card on its way), `says(x, y, lines, o, {kind, tail})`, `sheet(x, y, w, h, title, o)`, `words(x, y, size, lines, o)`, `typing` and `dots`, `sure(x, y, o)` (a blue tick), `stamp(x, y, text, o)`, `log(x, y, text, o)`, `note(cx, y, text, o)`, `name(x, y, words, lines, o, '@word')`, `promise(x, y, rows, sentence)`, `part(html, o, pop)` for your own things.

`move(id, moving, [[ms, {x, y, z, rx, ry, rz, s, o}, easing], ...])` with `t.IO`, `t.OUT`, `t.IN`: x, y is the middle of the thing, z goes to the viewer. `on(pose, {x, y, z})` gives the pose of a thing that stands in another one, so it can leave without a jump. **Each entry of `go` must set all moved things**, because a still jumps straight to its sentence (see `rest()` in the example).

Three traps: an `opacity` or a `filter` on a thing with depth makes it flat (use `o` in `move`, it takes the opacity away again). A `t.sway` is not in the time check, each other movement is. Look at the motion, not only at the stills: `cv.py DIR motion 1,12,14.6` gives the frames of these seconds on the clock of the film (`motion.png`).

## Before the voice

Give only the lines of step 1 to a fresh reader (a subagent) and ask: What goes wrong? For whom? Why does it matter? What is the topic? What will I learn? Would I go on? If one answer is wrong or "not clear", write the opening again.

In `story.json`, step 1 has `"open": {"problem": "...", "topic": "...", "promise": "..."}`, and `view` has `"open": [1]`, so that a check can read them.

## To add an opening to a film that exists

Put the new step in front, and move the numbers of all others (scenes `S[n]`, `view`, the chapters of the page). The voice stage finds the old takes by their words, so only the new sentences are recorded. Then make the old first step shorter where it says the same.
