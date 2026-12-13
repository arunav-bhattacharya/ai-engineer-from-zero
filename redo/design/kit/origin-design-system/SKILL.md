---
name: origin-design-system
description: Build or restyle lesson pages, docs, explainers and diagrams in the Origin design system (ink on warm white paper, one accent colour, flat and isometric diagrams drawn in one style, detailed characters, phone-ready figures). Use when the user asks for the Origin design system, "my design system", "my lesson style", a new lesson page or site in this style, a diagram in this style, or to apply this style to an existing website.
---

# Origin design system

Origin is a design system for lessons: pages, text and diagrams. The idea is **one sheet, two views**. A diagram can be flat or isometric, and both look as if the same pen drew them.

The look in one paragraph: Prussian ink (`#17233F`) on white paper with a little warmth (`#FDFCF9`). One accent colour that means "look here" (marigold `#F5B400` by default). Six pale tints, one role each. One 1.5 px outline. No borders, no rules, no shadows on the page. A reading column of about 78 characters with 18 px text. Code blocks look like the IntelliJ Islands theme.

## What is in this skill

| File | Use it for |
|---|---|
| `references/DESIGN.md` | The full rules: colour, type, layout, blocks, diagrams, phones. **Read it before you design anything.** |
| `references/diagram-kit.md` | Every function of the diagram kit, with a worked figure. Read it before you draw a diagram. |
| `references/existing-site.md` | How to put Origin on a website that already exists. |
| `assets/origin.css` | Tokens, page, blocks, code, figures, the Style menu. |
| `assets/origin.js` | The diagram kit (`window.Origin`). Plain JavaScript, no build step. |
| `assets/characters.js` | The people (customer, engineer, agent, student, librarian, teacher, bot, person). |
| `assets/origin-style.js` | The page controls: the Style menu (theme, accent, paper, text size, text weight, fonts), the "On this page" button, the copy buttons, and the top bar that hides on a scroll down. Optional. |
| `assets/starter.html` | A short page with every block and one figure. Start here. |
| `assets/example-lesson.html`, `assets/example-figures.js` | A full lesson with three figures (sequence, anatomy, isometric system), each with a wide and a phone drawing. |
| `assets/options.html`, `assets/specimen.html` | The options side by side, and the specimen sheet. Open them to see the system. |
| `scripts/textures.py` | Makes the paper textures again, if you change them: `python3 scripts/textures.py path/to/origin.css`. |

## Start a new page or site

1. Read `references/DESIGN.md`.
2. Copy `origin.css`, `origin.js`, `characters.js` and `origin-style.js` from `assets/` into the project. Keep the names.
3. Copy `assets/starter.html` and change the words. Keep the class names: they all start with `o-`.
4. For each figure, choose the kind first (the table "Choose the kind" in DESIGN.md). Draw it flat unless something in the idea has a place.
5. Write one function per figure. It gets `phone` and returns `{ svg, legend }`. Give it to `Origin.mount(sheet, fn)`. See `references/diagram-kit.md`.
6. Check each page at 1280 px and at 390 px, in light and in dark theme. Take a screenshot and look at it.

If the project uses a framework (React, Vue, Svelte, Astro), keep `origin.css` as a global stylesheet and call `Origin.mount` when the figure element is on the page (for example in `useEffect` or `onMount`). Do not turn the tokens into another format unless the user asks.

## Change a site that exists

Read `references/existing-site.md`. The short form:

1. Look first. List the site's fonts, colours, text width, blocks and diagrams. Take screenshots before you change anything.
2. Add the tokens: load `origin.css` (or only its `:root` token blocks) and point the site's own variables at the Origin tokens.
3. Fix reading first: column width, text size, line height. This helps every page at once.
4. Then blocks, then code, then diagrams, one kind at a time.
5. Show the user a before and after of one page before you change the rest.

## Rules you must keep

- **One accent.** It marks the current step, the one thing that changed, one sentence in a section, and the key idea. Nothing else. It is a fill that always touches ink, never a text colour.
- **One hue, one role.** Sky is your code. Mint is a worker or the good path. Peach is input. Lilac is stored text and data. Butter is cache and memory. Stone is ground.
- **No borders.** No line around or under a figure, a code block or a note. Use tone and space.
- **No text under 12 px** at the size the reader sees it. Body text is never under 17 px. A line of text holds about 78 characters, never more than 90.
- **One font in a figure.** Every word in a figure uses `--font-diagram`, also quoted code. The mono font is only for code blocks and inline code.
- **Icons for small actions.** Copy and "On this page" are icon buttons with an `aria-label`. Copy the SVG from `assets/starter.html`.
- **Every figure has a phone drawing.** Under 560 px: the same objects at the same size, shorter links, link words in a numbered legend. A figure never pans and never shrinks to fit.
- **At most three characters in a figure.** Under 56 px tall, use `Origin.badge`.
- **One step, one change.** The current link is ink with an accent mark. Other links are quiet grey.
- **Lines:** solid is a call, dashed is a reply, dotted is "belongs to". No double-headed arrows.
- **Titles are claims** ("Same prompt, two runs, two different replies"), not topics.
- **Simple English.** Short sentences, one idea each.

## Options

The user chose these defaults. Change them only when the user asks.

| Option | Default | How to change |
|---|---|---|
| Theme | light | `<html data-theme="dark">` |
| Accent | marigold | `<html data-accent="coral">`, `teal`, `cobalt`, `violet`, `pink` |
| Paper colour | warm white | `<html data-tone="white">` for pure white |
| Paper texture | plain | `<html data-paper="grain">`, `fibre`, `speckle`, `linen`, `laid`, `grid`, `iso` |
| Text size | 1 (18 px) | `<html style="--fs: 1.1">`, from 0.85 to 1.3 |
| Text weight | 400 | `<html style="--tw: 450">`, from 300 to 600 |
| "On this page" | shown | `<html data-toc="off">` |
| Text font | Atkinson Hyperlegible Next, with Mali for titles | `--font-text` and `--font-display`. One choice: another text font is also the title font. |
| Diagram font | Atkinson Hyperlegible Next | `--font-diagram` |
| Code font | JetBrains Mono | `--font-mono` |

With `origin-style.js` on the page, the reader gets one Style button (an icon) with all of these. Size and weight are sliders. To set the defaults of a course, put this before the script: `<script>window.OriginDefaults = { accent: 'teal', paper: 'grain', tone: 'white', size: 110, weight: 450 };</script>`. Keys: `theme`, `accent`, `tone`, `paper`, `size` (85 to 130), `weight` (300 to 600), `toc`, `text`, `title`, `diagram`, `code`.

Without `origin-style.js`, set the attributes and the CSS variables by hand, and load the fonts yourself.

## Before you say it is done

- Screenshot at 1280 px and 390 px, light and dark. Look at each one.
- No label is cut, no arrow goes through a tag, no page scrolls sideways.
- The accent appears once in each figure.
- Every SVG has an `aria-label` that tells the story in words (`Origin.svg` adds it from the title you give).
