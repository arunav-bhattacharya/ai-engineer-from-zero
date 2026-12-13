# Use Origin in another session

The folder `kit/origin-design-system/` is a **skill**: instructions for Claude, the design rules, and the working files (CSS, the diagram kit, the characters, a starter page). `kit/origin-design-system.zip` is the same folder as one file.

## Set it up once

1. Download `kit/origin-design-system.zip` from this repo.
2. Open claude.ai > **Customize > Skills** (https://claude.ai/customize/skills/yours).
3. Choose **Add > Upload skill** and pick the zip.
4. Start a new session. A session that is already open does not get the skill.

After that, the skill is in every new chat and every new cloud session of Claude Code.

For Claude Code on your computer, also copy the folder to `~/.claude/skills/origin-design-system/`. Cloud sessions do not see that folder, so do both.

## In a session of this repo

You need no setup. Say: "Read `redo/design/kit/origin-design-system/SKILL.md` and follow it."

This repo ignores the `.claude/` folder in git, so the skill cannot load by itself from the repo. If you take `.claude/` out of `.gitignore`, you can copy the folder to `.claude/skills/origin-design-system/`, and then every session of this repo loads it.

## What to say

Start from zero:

> Use the Origin design system. Build a lesson page about vector search with three figures.

Change a site that exists:

> Use the Origin design system on this site. Start with one pilot page and show me before and after.

One diagram:

> Draw a Sequence figure in the Origin design system: Your app and LLM, two calls, the second reply is the one that changed.

With other defaults:

> Use the Origin design system with the teal accent and the grain paper.

## Without the skill

Give the session three things: `DESIGN.md`, `origin.css` and `origin.js` (with `characters.js` if the figure has people). Say "follow DESIGN.md". Many tools read a `DESIGN.md` at the root of a repo by themselves.

## When the system changes

1. Change the files in `redo/design/` (`origin.css`, `origin.js`, `DESIGN.md`, …).
2. Run `bash tools/build-kit.sh` in `redo/design/`. It builds the folder and the zip again.
3. Upload the new zip in the same place. It replaces the old skill.
