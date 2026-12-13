# Use Origin in another session

The folder `kit/origin-design-system/` is a **skill**: instructions for Claude, the design rules, and the working files (CSS, the diagram kit, the characters, a starter page). `kit/origin-design-system.zip` is the same folder as one file.

## Set it up once

1. Get `kit/origin-design-system.skill` (Claude sends it in the chat, or download it from this repo).
2. In the Claude app, the file card has a button to save it as a skill. Click it.
   If you do not see the button: open claude.ai > **Customize > Skills** (https://claude.ai/customize/skills/yours), choose **Add > Upload skill**, and pick the file. The `.zip` in the same folder is the same thing.
3. Start a new session. A session that is already open does not get the skill.

After that, the skill is in every new chat and every new cloud session of Claude Code.

For Claude Code on your computer, also unzip the file to `~/.claude/skills/origin-design-system/`. Cloud sessions do not see that folder, so do both.

## It is the default

The skill tells Claude to use Origin for every web page, also when you do not name it. You do not need to say "use Origin".

- To use another style one time, say so: "no design system" or "use the style of this site".
- A site that has its own design system is not changed by itself. Claude asks first.
- To be extra sure, add this line in claude.ai > Settings > Profile, in your preferences: "For every web page, use my origin-design-system skill."
- The old skill `isometric-lesson-diagrams` is still on. Origin is told to win, but if the old one still gets picked, turn it off in Customize > Skills.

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
2. Run `bash tools/build-kit.sh` in `redo/design/`. It builds the folder, the zip and the `.skill` file again.
3. Save or upload the new file in the same place. It replaces the old skill.
