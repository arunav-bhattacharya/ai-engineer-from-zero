# Lesson design plan

Draft for review, 13 December 2026. Page reviewed: `redo/w04d1` (Anatomy of a good prompt), desktop, phone and dark theme.

Nothing on the live site has changed. Everything here is a proposal with samples.

- Evidence: `reports/Lesson design system research.md`
- Design system draft: `redo/design/DESIGN.md`
- Samples: `redo/design/samples/` (open `redo/design/sample.html` for the live version)

## 1. What is wrong on the page today

Ordered by how much each one costs the reader.

| # | Finding | Why it matters |
|---|---|---|
| 1 | **Lines are too long.** The text column is 836 px at about 16 px, which is 105 to 110 characters per line. | Every guide stops at 75 to 90. WCAG AAA stops at 80. Readers tire and lose their place. |
| 2 | **One diagram, then 15,000 px of prose.** Parts 1 to 6 have no figure next to their words. | Words next to their picture is one of the strongest effects in learning research (d about 0.6 to 0.8). |
| 3 | **The diagram is isometric, but the idea is not spatial.** The four objects never move. The real content, the parts of the prompt, floats as flat pills on the left. | Depth costs attention and pays back only when place matters. |
| 4 | **Diagram text is too small and hard to tell apart.** Comfortaa 700 at 9 to 10.5 px. On a phone an 11 px label shows at about 5 px. In Comfortaa, "analyst" reads close to "onalyst". | Every design system that gives a number says 12 px minimum. |
| 5 | **Everything looks the same.** Key idea, try-it, expected result and notes are all grey text on white. | The reader cannot scan. Clear blocks give the efficient "layer-cake" scan. |
| 6 | **Two looks on one page.** The stage is white with Instrument Sans. The videos are beige with Comfortaa. | The page should feel like one hand made it. |
| 7 | **Colour carries too many meanings.** Pills are green, purple, tan, black and red. The legend explains four dots, not the pills. All arrows are dashed. | A reader should learn the colour code once and reuse it. |
| 8 | **The stage auto-plays.** | Learner-paced steps teach better, and WCAG asks for a pause control on motion over 5 seconds. |
| 9 | **Small things.** Some links are browser-default blue. Code is 12 px and long lines are cut. On a phone the course list comes before the lesson. Section labels are 11 px. | Polish and reach. |

What already works well: simple writing, a story at the start of each part, "try it" with "you should see", the worked example, the recap. Keep all of that.

## 2. The design system: Origin

Idea: **one sheet, two views.** An architect draws a flat plan and an angled view of the same building, and they belong together because the pen is the same. So a lesson diagram can be flat or isometric, and the style stays the same.

- **Colour:** Prussian ink (`#17233F`) on white paper with a little warmth (`#FDFCF9`). One accent that means "look here": marigold (`#F5B400`) by default, eight other options. Six pale tints, one role each.
- **Paper:** warm white or pure white. Plain by default. Four textures as options: grain, fibre, speckle, grid.
- **Type:** three choices. Text (with titles), diagrams, code. The default is Mali titles with Atkinson Hyperlegible Next text, Atkinson in diagrams and JetBrains Mono for code. Small labels use the text font. Text and diagram labels each have a size slider and a weight slider. Titles get lighter and heavier with the text. One column: text, code and figures share one right edge.
- **Reading:** one column of 700 px with about 86 characters per line, 18 px text, 1.62 line height. The list "On this page" can be hidden; then a line holds about 90.
- **Code:** the IntelliJ Islands theme, light and dark. A block follows the page theme; the reader can keep code light or dark.
- **Clean page:** no borders, no rules, no frames. One Style button holds every option. Style, Copy and "On this page" are icon buttons. The top bar moves away on a scroll down and comes back on a scroll up.
- **Diagrams:** one 1.5 px outline, four kinds of line, one step mark, one tag. Every object has a flat drawing and an isometric drawing.
- **Phones:** every figure has a second drawing for phones. Objects keep their size, links get shorter, link words move to a numbered legend.
- **Mark:** three isometric axes that meet in a marigold dot. Every drawing starts at zero.

It is original. I read the awesome-design-md files for their format and their level of detail, and copied no brand.

### Which kind of diagram

Ask: does anything in this idea have a place?

| The idea | Draw |
|---|---|
| Things in places that talk to each other, layers, a trip | Isometric system scene |
| Order in time | Flat sequence |
| Parts of a text, prompt or payload | Flat anatomy |
| Before and after | Flat compare |
| Steps of a process | Flat flow |
| Numbers | Chart |

For `w04d1` that gives: sequence (Part 1), anatomy (Part 2), system scene (Part 3). All three are in the sample.

## 3. Changes to the isometric-lesson-diagrams skill

1. **Rename the idea, not only the name.** The skill becomes "lesson diagrams" with a first step: choose the kind from the table above. Isometric is one kind of six.
2. **Add a flat form for every object** (Device, Block, Cylinder, Server, Slab, document, chip) with the same outline, tint and tag.
3. **Change the diagram font.** Comfortaa goes. Labels use the text face at 12.5 px semibold. Minimum 12 px at the size the reader sees.
4. **Replace pills with tags and plain notes.** Tags name objects. Notes label links. No sticker shadow.
5. **Fix the line grammar.** Solid is a call, dashed is a reply, dotted is "belongs to". No double-headed arrows. Every link has a label.
6. **One accent.** Only the current step is marigold. Other links go quiet grey. Drop the "at most two highlights" rule for "exactly one change per step".
7. **Flat tones, no gradients.** Three tones per material, light from the upper left.
8. **Make objects bigger.** 14 to 16 grid nodes between linked objects, so the scene fills the sheet.
9. **Tags never sit on links.** If a link runs under an object, the tag moves to the free side.
10. **Every figure gets a head and a caption, and no border:** FIG. n, a claim title, a caption, and an `aria-label` that tells the story.
11. **No auto-play by default.** Keep Play, Pause, arrows, R and Space.
12. **Videos use the same sheet, tints and text face** as the page figures.
13. **Style menu gets clearer.** One button. Theme, accent (nine), paper colour (two), paper texture (five), and one switch (text, diagrams, code) with a font list, a size slider and a weight slider under it. A font list shows every name in its own font, in alphabetical order. It keeps 78 of the fonts of the main site. The 12 palettes go, because each one changes what a colour means.
14. **Phone rule.** Every figure has a phone drawing. Objects keep their size, link words move to a legend. Nothing pans, nothing shrinks under 12 px.
15. **Characters come from one baked file** (`characters.js`), with a badge form for small places.
16. **Add to the check step:** look at each figure in its wide and its phone drawing, in dark theme and in greyscale.

The geometry rules (grid nodes, axis-only links, Connect, geocheck) stay. They are good.

## 4. Order of work

1. **You choose the direction.** Colours, faces, the figure style. We change the samples until you like them.
2. **Lock DESIGN.md** and move it to the repo root. Turn the tokens into `ds.css`.
3. **Page shell:** column width, text size, blocks, code blocks, phone order. This is CSS only and helps all 121 lessons at once.
4. **Diagram kit:** flat forms, new labels, new lines in `bundle.js`. Update `geocheck`.
5. **Pilot on `w04d1`:** add the two flat figures, redraw the stage. Compare before and after.
6. **Update the skill** with section 3.
7. **Roll out** section by section. Videos last, because a re-render is the slowest step.

## 5. Choices

Decided:

- **Accent:** marigold is the default. Coral, mint, cobalt, violet and pink are bright options. Teal, navy and graphite are deep options.
- **Fonts:** one choice for titles and text (default: Mali titles, Atkinson text), one for diagrams, one for code. Small labels use the text font. A figure uses one font for all its words.
- **Code theme:** IntelliJ Islands, light and dark.
- **Table of contents:** can be hidden with an icon button. The text column then gets wider.
- **Lead:** the summary line under the title is muted grey.
- **People:** the detailed characters, re-inked. At most three per figure. A phone drawing keeps them large. Small places use the badge.
- **Paper:** white with a little warmth (`#FDFCF9`) or pure white, plain by default, seven textures as options (cotton and dots are gone).
- **Frames:** no border on or under a diagram. The page has no rules.

Still open:

- **Paper texture:** do you want one of the textures as the default, or plain?
- **Next figure kinds to draw:** compare, flow, chart, map.

## 6. Use Origin in another session

See `USE.md`. In short: the folder `kit/origin-design-system/` is a skill. Upload `kit/origin-design-system.zip` once at claude.ai > Customize > Skills, and every new session can use it.
