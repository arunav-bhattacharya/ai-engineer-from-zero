# DESIGN.md format and the VoltAgent/awesome-design-md collection (research notes)

Snapshot used: a shallow clone of `VoltAgent/awesome-design-md`, `main` at commit `f263c872e7ca1d41581cfee762df0017ce9018cc`, committed 2026-12-11 ("Update README"). Read on 2026-12-13, so this is the December 2026 state. The Google spec was read from `google-labs-code/design.md` `main` (`docs/spec.md`, header says `version: alpha`) on the same day.

Link shorthand used below:
- REPO = https://github.com/VoltAgent/awesome-design-md
- README = https://github.com/VoltAgent/awesome-design-md/blob/main/README.md
- FILE(x) = https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/x/DESIGN.md
- SPEC = https://github.com/google-labs-code/design.md/blob/main/docs/spec.md
- GREADME = https://github.com/google-labs-code/design.md/blob/main/README.md

How much of each file was read: Stripe was read as the complete raw file. Mintlify, Claude, Linear, Notion and Svelte were read with the full markdown body plus the full `colors`, `typography`, `rounded`, `spacing` front matter (the YAML `components:` block was read as names only, because the prose Components section restates the same values). Vercel, GitBook, Anthropic, IBM, Cursor, Supabase, Ollama, Tailwind CSS and Sanity were read in part (front matter tokens, Key Characteristics, Elevation, type principles, grid, Do's and Don'ts, Known Gaps; Sanity: sections 1, 3, 6, 9).

---

## 1. What is DESIGN.md, who defined it, and what is the standard section list and order?

### Takeaway
DESIGN.md is a plain-text design system file (YAML tokens plus markdown prose) defined by Google Labs for Stitch and open-sourced as a draft spec on 2026-04-21. There are now two section lists in circulation: the older 9-section "Stitch + extended" list that the repo README still prints, and the current Google spec list of 10 sections with YAML front matter. In the December 2026 repo, 124 of 134 files use the Google spec headings and only 10 still use the 9 numbered headings.

### Cited Findings

Definition and origin
- The repo README defines it as: "DESIGN.md is a plain-text design system document that AI agents read to generate consistent UI." and "It's just a markdown file. No Figma exports, no JSON schemas, no special tooling. Drop it into your project root and any AI coding agent or Google Stitch instantly understands how your UI should look." — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)
- The README contrasts two files: `AGENTS.md` (read by "Coding agents", defines "How to build the project") and `DESIGN.md` (read by "Design agents", defines "How the project should look and feel"). — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)
- The Google spec defines it as: "DESIGN.md is a self-contained, plain-text representation of a design system. It defines the visual identity of a brand and product, thereby ensuring that these stylistic choices can be followed across design sessions and between different AI agents and tools." — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- The spec says the file has two parts, "human-readable markdown prose and machine-readable YAML design tokens", and "The tokens are the normative values; the prose provides context for how to apply them." — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Google's README describes it as "A format specification for describing a visual identity to coding agents" and says "Tokens give agents exact values. Prose tells them *why* those values exist and how to apply them." — [GREADME](https://github.com/google-labs-code/design.md/blob/main/README.md)
- Google announced on 2026-04-21 (author: Cassia Xu, Software Engineer): "Today, we're open-sourcing the draft specification for DESIGN.md, so it can be used across any single tool or platform." and "DESIGN.md in Stitch lets you export or import your design rules from project to project." — [Google blog](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/)
- The Google repo is licensed Apache 2.0 (LICENSE file header: "Apache License, Version 2.0"). — [google-labs-code/design.md LICENSE](https://github.com/google-labs-code/design.md/blob/main/LICENSE)
- The spec's token system is "inspired by the Design Token JSON spec"; it adopts typed token groups and the `{path.to.token}` reference syntax. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

Section list A: the 9 sections the repo README prints (exact names, exact order)
- README text: "Every file follows the [Stitch DESIGN.md format](https://stitch.withgoogle.com/docs/design-md/specification/) with extended sections:" followed by this table. — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)

| # | Section | What it captures |
|---|---------|-----------------|
| 1 | Visual Theme & Atmosphere | Mood, density, design philosophy |
| 2 | Color Palette & Roles | Semantic name + hex + functional role |
| 3 | Typography Rules | Font families, full hierarchy table |
| 4 | Component Stylings | Buttons, cards, inputs, navigation with states |
| 5 | Layout Principles | Spacing scale, grid, whitespace philosophy |
| 6 | Depth & Elevation | Shadow system, surface hierarchy |
| 7 | Do's and Don'ts | Design guardrails and anti-patterns |
| 8 | Responsive Behavior | Breakpoints, touch targets, collapsing strategy |
| 9 | Agent Prompt Guide | Quick color reference, ready-to-use prompts |

- In files that still use this list the headings are numbered H2s, exactly: `## 1. Visual Theme & Atmosphere`, `## 2. Color Palette & Roles`, `## 3. Typography Rules`, `## 4. Component Stylings`, `## 5. Layout Principles`, `## 6. Depth & Elevation`, `## 7. Do's and Don'ts`, `## 8. Responsive Behavior`, `## 9. Agent Prompt Guide`. These files start with an H1 such as `# Design System Inspired by Sanity` and have no YAML front matter. — [FILE(sanity)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/sanity/DESIGN.md)
- Only 10 files still use it: kraken, lamborghini, lovable, mastercard, runwayml, sanity, spotify, starbucks, tesla, theverge (my count over the clone). — [REPO](https://github.com/VoltAgent/awesome-design-md)

Section list B: the current Google spec (exact names, exact order)
- "Every `DESIGN.md` follows the same structure. Sections can be omitted if they're not relevant to your project, but those present should appear in the sequence listed below. All sections use `<h2>` (`##`) headings. An optional `<h1>` heading may appear for document titling purposes but is not parsed as a section." — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Section order, with aliases: 1. **Overview** (also: "Brand & Style"); 2. **Colors**; 3. **Typography**; 4. **Layout** (also: "Layout & Spacing"); 5. **Elevation & Depth** (also: "Elevation"); 6. **Shapes**; 7. **Motion & Micro-interaction** (also: "Motion & Micro-interactions", "Motion"); 8. **Voice & Content Strategy**; 9. **Components**; 10. **Do's and Don'ts**. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Front matter schema keys: `version` (optional, current "alpha"), `name`, `description` (optional), `omitted` (optional), `colors`, `typography`, `rounded`, `spacing`, `motion`, `components`. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Typography token fields: `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation`. Dimension units allowed: px, em, rem. Motion token fields: `duration`, `delay`, `timingFunction`. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Component properties that are valid tokens: `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`. Variants (hover, active, pressed) are "separate component entries with a related key name". An unknown component property such as `borderColor` is "Accept with warning". — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md); [GREADME](https://github.com/google-labs-code/design.md/blob/main/README.md)
- "At least the `primary` color palette must be defined". "Most design systems have 9 - 15 typography levels." — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Recommended (non-normative) token names: colors `primary`, `secondary`, `tertiary`, `neutral`, `surface`, `on-surface`, `error`; typography `headline-display`, `headline-lg`, `headline-md`, `body-lg`, `body-md`, `body-sm`, `label-lg`, `label-md`, `label-sm`; rounded `none`, `sm`, `md`, `lg`, `xl`, `full`; motion `state-change`, `surface-enter`, `surface-exit`; theme groups `light`, `dark`; breakpoint groups `sm`, `md`, `lg`, `xl`. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Light and dark themes: "mode-agnostic brand and semantic roles can remain at the top level while mode-dependent surface and text tokens are grouped under optional `light` and `dark` sub-maps". — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Custom sections are allowed: an "Unknown section heading" is handled as "Preserve; do not error", with the example `## Iconography`. A duplicate section heading is an error. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- External files can be referenced from prose with a code span of the form `@<path>[#<fragment>]` (for example `@components/button.html#button-primary`), resolved from the directory that holds DESIGN.md. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Tooling: `npx @google/design.md lint DESIGN.md` validates structure, catches broken token references and checks WCAG contrast, returning JSON; `npx @google/design.md diff DESIGN.md DESIGN-v2.md` compares versions. — [GREADME](https://github.com/google-labs-code/design.md/blob/main/README.md)

What the repo files actually use in December 2026 (my tally of H2 headings over all 134 files)
- 71 files: `## Overview | ## Colors | ## Typography | ## Layout | ## Elevation & Depth | ## Shapes | ## Components | ## Do's and Don'ts`. — [REPO](https://github.com/VoltAgent/awesome-design-md)
- 43 files: the same 8 plus `## Responsive Behavior | ## Iteration Guide | ## Known Gaps` (for example Claude, Linear, Notion, Mintlify, Cursor, IBM, Ollama, Apple, Figma, Framer, Raycast, Resend, Airbnb). — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
- 9 files: the same 8 plus `## Responsive Behavior | ## Iteration Guide` (for example Stripe, Supabase). — [FILE(stripe)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md)
- 10 files: the 9 numbered legacy headings. 1 file: a short variant without Shapes or Do's and Don'ts. — [REPO](https://github.com/VoltAgent/awesome-design-md)
- 124 files start with YAML front matter; 74 declare `version: alpha` and 50 declare `version: "DESIGN.md Pro"`. — [REPO](https://github.com/VoltAgent/awesome-design-md)
- No file in the repo has a `motion:` front matter key, a Motion H2, or a Voice H2 (0 of 134), although both are in the Google spec. — [REPO](https://github.com/VoltAgent/awesome-design-md); [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- The most common H3 sub-headings, with file counts: `### Hierarchy` 134, `### Spacing System` 133, `### Principles` 133, `### Grid & Container` 133, `### Do` 133, `### Don't` 133, `### Buttons` 132, `### Font Family` 131, `### Border Radius Scale` 131, `### Whitespace Philosophy` 126, `### Text` 124, `### Surface` 123, `### Decorative Depth` 123, `### Brand & Accent` 123, `### Inputs & Forms` 119, `### Cards & Containers` 118, `### Navigation` 113, `### Note on Font Substitutes` 112, `### Photography Geometry` 100, `### Semantic` 96, `### Signature Components` 83, `### Breakpoints` 61, `### Touch Targets` 60, `### Collapsing Strategy` 62, `### Image Behavior` 51. — [REPO](https://github.com/VoltAgent/awesome-design-md)

### Inferences
- A new DESIGN.md written today should follow list B (Google spec) for the H2 order and add the repo's three extras at the end (`## Responsive Behavior`, `## Iteration Guide`, `## Known Gaps`), because that is what the best current files do and what the linter expects. List A is legacy, although the README still advertises it.
- The mapping between the two lists is direct: Visual Theme & Atmosphere = Overview; Color Palette & Roles = Colors; Typography Rules = Typography; Layout Principles = Layout; Depth & Elevation = Elevation & Depth (plus the new Shapes section, which holds the radius scale); Component Stylings = Components; Agent Prompt Guide = Iteration Guide (the example prompts were dropped in the new layout).
- A custom H2 such as `## Diagrams` or `## Code & Media` is legal under the spec ("Preserve; do not error"), so a course site can add one without breaking the format.

### Gaps
- The official Stitch docs page (https://stitch.withgoogle.com/docs/design-md/specification/, which redirects to stitch.google.com) returned only a page title to my fetch tool (it is rendered client-side). I relied on the GitHub `docs/spec.md`, whose header says it is generated from `spec.mdx`, so the two should match, but I did not confirm that.
- I did not find the date DESIGN.md first shipped inside Stitch (before the 2026-04-21 open-sourcing); the Google blog post does not give one.
- The README's 9-section table is out of step with most files. I found no changelog that explains when the repo migrated.

---

## 2. How is the repo organised, how many systems are there, and in which categories?

### Takeaway
The repo is a README index plus one folder per brand under `design-md/`, each holding a `DESIGN.md` (134 in total). The README still says each site ships `preview.html` and `preview-dark.html`, but in this snapshot no preview HTML is in the repo; previews, downloads and an installer live on getdesign.md.

### Cited Findings
- Top-level contents: `README.md`, `CONTRIBUTING.md`, `LICENSE` (MIT, "Copyright (c) 2026 VoltAgent"), and `design-md/`. — [REPO](https://github.com/VoltAgent/awesome-design-md)
- `design-md/` has 134 brand folders (for example `stripe`, `linear.app`, `mistral.ai`, `x.ai`, `dell-1996`, `nintendo-2001`). Each has a `DESIGN.md` (134 files); 83 folders also have a 209-byte `README.md` stub. There are 0 `preview.html` or `preview-dark.html` files in the clone. — [REPO](https://github.com/VoltAgent/awesome-design-md)
- The stub reads: "Design system details have been moved to: https://getdesign.md/stripe/design-md" and "You can also view previews, dark mode examples, and download options on getdesign.md." — [design-md/stripe/README.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/README.md)
- The README still lists three files per site: `DESIGN.md` ("The design system (what agents read)"), `preview.html` ("Visual catalog showing color swatches, type scale, buttons, cards"), `preview-dark.html` ("Same catalog with dark surfaces"). — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)
- The README badge says "DESIGN.md count-134". The README list has 133 linked entries in 11 categories (my count): AI & LLM Platforms 23; Developer Tools & IDEs 18; Backend, Database & DevOps 18; Productivity & SaaS 15; Design & Creative Tools 8; Fintech & Crypto 13; E-commerce & Retail 7; Media & Consumer Tech 19; Enterprise & Consulting 3; Automotive 7; Retro Web · DESIGN.md Nostalgia 2 (Dell 1996, Nintendo.com 2001). The `slack` folder exists but is not linked in the README, which accounts for 134 vs 133. — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)
- Every README entry links out to `https://getdesign.md/<slug>/design-md` with a one-line mood description, for example "**Claude** - Anthropic's AI assistant. Warm terracotta accent, clean editorial layout" and "**Svelte** - Web framework. Editorial near-white paper, DM Serif Display headlines, manual-like reading pages". — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)
- Usage instructions are two steps: "Copy a site's `DESIGN.md` into your project root" and "Tell your AI agent to use it." — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)
- The getdesign.md page for a brand shows the DESIGN.md text, a "Live Preview" with Light and Dark toggles, a Download button, an MCP setup tab, and a CLI tab with `npx getdesign@latest add mintlify`. — [getdesign.md/mintlify](https://getdesign.md/mintlify/design-md)
- Contributions: "We cannot accept DESIGN.md pull requests to maintain the quality of the existing collection." Fixes to existing files need an issue first. — [CONTRIBUTING.md](https://github.com/VoltAgent/awesome-design-md/blob/main/CONTRIBUTING.md)
- Licensing is mixed. The repo LICENSE is MIT, and the README adds: "The extracted design tokens represent publicly visible CSS values. We do not claim ownership of any site's visual identity." — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md)
- 50 files (those with `version: "DESIGN.md Pro"`, including anthropic, gitbook, svelte, tailwindcss, github, jenkins, nuxt, vite, openai, v0) carry `analyzedBy: getdesign.md` and `license: "getdesign.md License — https://getdesign.md/license"` with the comment "Keep the analyzedBy and license lines when copying or sharing this file." — [FILE(svelte)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/svelte/DESIGN.md)
- The getdesign.md License (last updated 2026-12-02) allows you to "Modify the file and create your own design system from it" and use it in unlimited projects, but forbids you to "Resell, redistribute, sublicense, or publicly republish the file", to use the files to train models or build a competing directory, or to "Present the file as your own original analysis". It also says "You must not use a DESIGN.md to build a product, website, or service that imitates a brand closely enough to cause confusion". — [getdesign.md License](https://getdesign.md/license)
- Some `alpha` files deliberately misspell the brand in metadata: `name: Stripi-Inspired-design-analysis`, `name: Supabaze-Inspired-design-analysis`. — [FILE(stripe)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md); [FILE(supabase)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/supabase/DESIGN.md)
- All files are third-party extractions from public marketing sites, not official brand systems. The Colors section often names the pages sampled, for example "Source pages: mintlify.com/ (homepage), /startups (program page), /pricing (comparison), /docs/components/tabs (live documentation)." — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)

### Inferences
- The repo is now mostly a storefront index for getdesign.md; the DESIGN.md text is still in the repo, the previews are not.
- For a new original file, the safe path is to borrow the structure and the level of detail, not the wording or a brand's look. That fits both the getdesign.md License ("create your own design system from it") and its anti-imitation clause.
- The misspelled brand names look like a trademark precaution; the repo does not say so.

### Gaps
- I did not check git history (shallow clone), so I cannot say when `preview.html` files were removed or when the "Pro" files were added.
- The getdesign.md catalog claims other counts ("Free DESIGN.md 135", "Website catalog 500+" in its nav). I did not verify these; they refer to the site, not the repo.
- Secondary write-ups give old counts (55+ to 84 files); they are out of date relative to the 134 in the clone.

---

## 3. Records for the most relevant DESIGN.md files (calm, reading-first, technical)

### Takeaway
The files closest to a calm course site are Svelte (serif manual), Mintlify (three-column docs), Claude and Anthropic (warm paper, serif plus sans), Ollama (single 720px reading column), Cursor (cream canvas, hairlines), with Stripe, Linear, Notion, Vercel, IBM, GitBook, Supabase and Tailwind CSS as references for discipline: one accent, 16px body at about 1.5 line height, hairlines in place of shadows, and a mono face kept for code.

### Cited Findings

Cross-repo numbers (my tally over the 122 files that have a `body` or `body-md` typography token)
- Body size: 16px in 97 files, 18px in 8, 15px in 6, 14px in 5, 17px in 3. Body line height: median 1.5 (1.5 in 76 files, 1.4 in 10, 1.55 in 9, 1.6 in 6); range 1.1 to 1.75. Most common body family: Inter (24 files, plus 2 "Inter Variable"). Most common code family: JetBrains Mono (8), `ui-monospace` (6), Geist Mono (4), IBM Plex Mono (3). — [REPO](https://github.com/VoltAgent/awesome-design-md)

#### 3.1 Svelte (read in full) — [FILE(svelte)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/svelte/DESIGN.md)
- Mood: "reads like a well-set technical book rather than a product launch."
- Fonts: DM Serif Display (headlines), Georgia (prose), Fira Sans (interface), Fira Mono (code). "All four are open or system fonts, so no substitutes are needed."
- Type scale (size / weight / line height / tracking): display 54px / 500 / 64.8px / 0; heading-md 30px / 500 / 36px; heading-sm 24px / 500 / 28.8px; body-lg (Georgia) 18px / 400 / 27px; body (Georgia) 16px / 400 / 24px; cta (Fira Sans) 20px / 400 / 30px; ui 16px / 400 / 24px; input 14px / 21px; ui-sm 13px / 19.5px; kbd 12px / 20.4px; code (Fira Mono) 14px / 400 / 23.8px. All letter-spacing 0.
- Colours: primary `#d43008` (links, active underlines, bylines); logo-orange `#ff3e00` (logo only); canvas `#ffffff`; surface-raised `#fdfdfd` (docs sidebar, code-block body); surface-bar `#fafafa` (code header, gutter); fill-sunken `#f2f2f2`; hairline `#ebebeb`; ink `#262626`; ink-display `#141414`; ink-muted `#666666`; ink-subtle `#808080`; hero mist `#ebf3f9` to `#d6dee4`.
- Radius: none 0, xs 2px, sm 4px (chips, code blocks, video frame), pill 56px (search only), full 9999px (avatars).
- Depth: level 0 flat; level 1 a 1px hairline border (code block); level 2 "1px `{colors.fill-sunken}` top-left, 2px `{colors.hairline}` bottom-right" (raised chips); level 3 a 5% black fade under the top bar. "Don't add drop shadows to cards".
- Layout: home column 1104px inside 48px gutters; docs are "a 280px sidebar, a 624px text column and a 292px table-of-contents rail"; blog index a 760px column; home bands 100px vertical padding.
- Distinctive: (1) "Serif carries meaning, sans carries mechanics. Anything a reader reads ... is serif; anything a reader operates ... is Fira Sans, usually uppercase at 13px." (2) "Weight never changes: every style is 400 or 500, so hierarchy comes only from size and family." (3) One accent used "as text and 2px underline bars, never as a large fill"; inside docs prose "the links stay ink, not red". Also: "Don't add a second accent colour; syntax colours in code stay inside the code."
- Docs components it names: `docs-sidebar`, `sidebar-link(-active)`, `breadcrumb`, `toc-panel`, `code-block` + `code-block-bar` (36px filename strip with JS/TS toggle and copy button), `docs-pager`, `video-frame` (clipped to 4px radius, thin primary-colour progress bar).

#### 3.2 Mintlify (read in full) — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
- Mood: "polished marketing presentation and developer-grade documentation density."
- Fonts: Inter (all UI and prose), Geist Mono (code, inline code, type signatures). "The brand uses no italic variants of either face".
- Type scale: hero-display 72px / 600 / 1.05 / -2px; display-lg 56px / 600 / 1.10 / -1.5px; heading-1 48px / 600 / 1.10 / -1px; heading-2 36px / 600 / 1.20 / -0.5px; heading-3 28px / 600 / 1.25; heading-4 22px / 600 / 1.30; heading-5 18px / 600 / 1.40; subtitle 18px / 400 / 1.50; body-md 16px / 400 / 1.50; body-sm 14px / 400 / 1.50; caption 13px / 400 / 1.40; micro 12px / 500 / 1.40; micro-uppercase 11px / 600 / 1.40 / +0.5px; button-md 14px / 500 / 1.30; code-md 14px / 400 / 1.50; code-sm 13px / 400 / 1.40; code-inline 13px / 500 / 1.30.
- Colours: primary `#0a0a0a`; brand-green `#00d4a4` (accent CTA, active states), deep `#00b48a`, soft `#7cebcb`; brand-tag `#3772cf`; brand-warn `#c37d0d`; brand-annotate `#1ba673`; brand-error `#d45656`; canvas `#ffffff`; surface `#f7f7f7`; surface-soft `#fafafa`; surface-code `#1c1c1e`; hairline `#e5e5e5`; hairline-soft `#ededed`; ink `#0a0a0a`; charcoal `#1c1c1e` (body); slate `#3a3a3c`; steel `#5a5a5c`; stone `#888888`; muted `#a8a8aa`.
- Radius: xs 4px (inline code), sm 6px (sidebar items), md 8px (inputs, code blocks), lg 12px (cards), xl 16px, xxl 24px, full 9999px (all buttons).
- Shadows: level 0 none with hairline border; 1 `rgba(0, 0, 0, 0.04) 0px 1px 2px 0px`; 2 `rgba(0, 0, 0, 0.08) 0px 4px 12px 0px`; 3 `rgba(0, 0, 0, 0.12) 0px 24px 48px -8px` (hero mockup only); 4 brand-tinted `rgba(0, 212, 164, 0.08) 0px 8px 24px`.
- Layout: "Documentation pages use a strict 3-column grid: left sidebar nav (~240px), center prose (~720px max-width), right TOC (~200px)". Docs sub-section gap 32px; marketing bands 96px. Docs grid collapses "3-column desktop → sidebar-drawer at < 1024px → single-column at < 768px".
- Distinctive: (1) one typeface pair, "never introduce a third typeface"; (2) the accent green is "reserved for accent CTAs and active state indicators only"; (3) explicit reading floor: "Keep documentation prose at `{typography.body-md}` (16px) with 1.50 line-height — never compress" and "Don't reduce documentation line-height below 1.50".
- Docs components it names: `code-block` (dark `#1c1c1e`, 8px radius, 16px padding), `code-block-header` (language label + copy button), `code-inline`, `copy-code-button`, `property-row`, `badge-required`, `badge-type`, `sidebar-nav-item(-active)`, `sidebar-section-header` (11px uppercase), `doc-toc-item(-active)` (active gets an optional left border in the accent).
- Known Gaps listed by the file: no dark-mode tokens, "Animation/transition timings are not extracted; recommend 150–200ms ease", and "Code syntax highlighting palette inside docs is not formalized".

#### 3.3 Claude (read in full) — [FILE(claude)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/claude/DESIGN.md)
- Mood: "the warmest, most editorial interface in the AI-product category"; "feels like a literary publication, not a SaaS marketing page."
- Fonts: Copernicus / Tiempos Headline (serif display), StyreneB / Inter (body, UI), JetBrains Mono (code). Open substitutes named: Cormorant Garamond or EB Garamond for the serif, Inter for the sans.
- Type scale: display-xl 64px / 400 / 1.05 / -1.5px; display-lg 48px / 400 / 1.1 / -1px; display-md 36px / 400 / 1.15 / -0.5px; display-sm 28px / 400 / 1.2 / -0.3px; title-lg 22px / 500 / 1.3; title-md 18px / 500 / 1.4; title-sm 16px / 500 / 1.4; body-md 16px / 400 / 1.55; body-sm 14px / 400 / 1.55; caption 13px / 500 / 1.4; caption-uppercase 12px / 500 / 1.4 / +1.5px; code 14px / 400 / 1.6; button 14px / 500 / 1.0.
- Colours: primary (coral) `#cc785c`, active `#a9583e`; canvas `#faf9f5`; surface-soft `#f5f0e8`; surface-card `#efe9de`; surface-cream-strong `#e8e0d2`; surface-dark `#181715`; surface-dark-elevated `#252320`; surface-dark-soft `#1f1e1b`; hairline `#e6dfd8`; ink `#141413`; body `#3d3d3a`; body-strong `#252523`; muted `#6c6a64`; muted-soft `#8e8b82`; on-dark `#faf9f5`; accent-teal `#5db8a6`; accent-amber `#e8a55a`; success `#5db872`; warning `#d4a017`; error `#c64545`.
- Radius: xs 4px, sm 6px, md 8px (buttons, inputs), lg 12px (cards), xl 16px (hero illustration), pill 9999px (badges).
- Depth: "color-block first, shadow rare"; the only shadow is `0 1px 3px rgba(20,20,19,0.08)`, used rarely. Section rhythm 96px; card padding 32px; max content width about 1200px.
- Distinctive: (1) cream canvas, "Pure white reads as 'any other AI tool'"; (2) serif display at weight 400, "bigger Copernicus serif before bolder weight"; (3) alternating surface modes, "Don't repeat the same surface mode in two consecutive bands". Code windows keep "code legibility at every breakpoint by allowing horizontal scroll within the card rather than wrapping code lines."
- Illustration note (the fullest in the files I read): "Simple line-art illustrations with coral + dark-navy strokes on the cream canvas", "minimal, hand-drawn-feeling, never photorealistic", and "line-art strokes thin slightly on mobile".

#### 3.4 Linear (read in full) — [FILE(linear.app)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md)
- Mood: "software-craft documentation: dense, technical, and quietly luxurious" on a near-black canvas.
- Fonts: Linear Display, Linear Text, Linear Mono (proprietary); substitutes Inter or Geist Sans, JetBrains Mono or Geist Mono.
- Type scale: display-xl 80px / 600 / 1.05 / -3.0px; display-lg 56px / 600 / 1.10 / -1.8px; display-md 40px / 600 / 1.15 / -1.0px; headline 28px / 600 / 1.20 / -0.6px; card-title 22px / 500 / 1.25 / -0.4px; subhead 20px / 400 / 1.40 / -0.2px; body-lg 18px / 400 / 1.50 / -0.1px; body 16px / 400 / 1.50 / -0.05px; body-sm 14px / 400 / 1.50; caption 12px / 400 / 1.40; button 14px / 500 / 1.20; eyebrow 13px / 500 / 1.30 / +0.4px; mono 13px / 400 / 1.50.
- Colours: primary `#5e6ad2`, hover `#828fff`, focus `#5e69d1`; canvas `#010102`; surface-1 `#0f1011`; surface-2 `#141516`; surface-3 `#18191a`; surface-4 `#191a1b`; hairline `#23252a`; hairline-strong `#34343a`; hairline-tertiary `#3e3e44`; ink `#f7f8f8`; ink-muted `#d0d6e0`; ink-subtle `#8a8f98`; ink-tertiary `#62666d`; success `#27a644`.
- Radius: xs 4px, sm 6px, md 8px (all buttons, inputs), lg 12px (cards), xl 16px (screenshot panels), xxl 24px, pill 9999px.
- Depth: a four-step surface ladder plus hairlines, "The brand resists drop shadows on dark almost entirely"; focus ring is "2px `{colors.primary-focus}` outline at 50% opacity".
- Distinctive: (1) surface ladder for hierarchy, "Avoid skipping levels"; (2) accent used only for "brand mark, primary CTA, focus ring, link emphasis"; (3) "Don't use `#000000` true black as the canvas."

#### 3.5 Notion (read in full) — [FILE(notion)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/notion/DESIGN.md)
- Mood: "confident, illustration-rich brand voice" with pastel feature cards over a navy hero.
- Fonts: Notion Sans (Inter-based); fallback Inter.
- Type scale: hero-display 80px / 600 / 1.05 / -2px; display-lg 56px / 600 / 1.10 / -1px; heading-1 48px / 600 / 1.15 / -0.5px; heading-2 36px / 600 / 1.20 / -0.5px; heading-3 28px / 600 / 1.25; heading-4 22px / 600 / 1.30; heading-5 18px / 600 / 1.40; subtitle 18px / 400 / 1.50; body-md 16px / 400 / 1.55; body-sm 14px / 400 / 1.50; caption 13px / 400 / 1.40; micro 12px / 500 / 1.40; micro-uppercase 11px / 600 / 1.40 / +1px; button-md 14px / 500 / 1.30.
- Colours: primary `#5645d4`, pressed `#4534b3`; link-blue `#0075de`; brand-navy `#0a1530`; card tints peach `#ffe8d4`, rose `#fde0ec`, mint `#d9f3e1`, lavender `#e6e0f5`, sky `#dcecfa`, yellow `#fef7d6`, yellow-bold `#f9e79f`, cream `#f8f5e8`, gray `#f0eeec`; canvas `#ffffff`; surface `#f6f5f4`; hairline `#e5e3df`; hairline-strong `#c8c4be`; ink `#1a1a1a`; charcoal `#37352f`; slate `#5d5b54`; steel `#787671`; success `#1aae39`; warning `#dd5b00`; error `#e03131`.
- Radius: xs 4px, sm 6px, md 8px (buttons, inputs), lg 12px (cards), xl 16px, xxl 20px, xxxl 24px, full 9999px (badges and pill tabs only).
- Shadows: 0 none with hairline; 1 `rgba(15, 15, 15, 0.04) 0px 1px 2px 0px`; 2 `rgba(15, 15, 15, 0.08) 0px 4px 12px 0px`; 3 `rgba(15, 15, 15, 0.20) 0px 24px 48px -8px`; 4 `rgba(15, 15, 15, 0.16) 0px 16px 48px -8px`.
- Distinctive: (1) a named set of pastel tints mapped to card variants (`card-feature-peach`, `card-feature-mint` and so on); (2) rectangular 8px buttons, "NOT pills"; (3) separate tokens for CTA purple and inline link blue, "Don't mix link-blue ... with primary-purple ... they have distinct roles". Also "Generous body leading (1.55) for documentation readability".

#### 3.6 Stripe (complete file read) — [FILE(stripe)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md)
- Mood: financial infrastructure on "a deep navy ink, an electric indigo primary, and a recurring atmospheric gradient mesh".
- Fonts: Sohne (`sohne-var`) with `ss01`; substitute Inter at weight 300.
- Type scale: display-xxl 56px / 300 / 1.03 / -1.4px; display-xl 48px / 300 / 1.15 / -0.96px; display-lg 32px / 300 / 1.1 / -0.64px; display-md 26px / 300 / 1.12 / -0.26px; heading-lg 22px / 300 / 1.1 / -0.22px; heading-md 20px / 300 / 1.4 / -0.2px; heading-sm 18px / 300 / 1.4; body-lg 16px / 300 / 1.4; body-md 15px / 300 / 1.4; body-tabular 14px / 300 / 1.4 / -0.42px (`tnum`); button-md 16px / 400 / 1.0; caption 13px / 400 / 1.4 / -0.39px; micro 11px / 300 / 1.4; micro-cap 10px / 400 / 1.15 / +0.1px.
- Colours: primary `#533afd`, deep `#4434d4`, press `#2e2b8c`, soft `#665efd`, subdued `#b9b9f9`; brand-dark-900 `#1c1e54`; ink `#0d253d`; ink-secondary `#273951`; ink-mute `#64748d`; canvas `#ffffff`; canvas-soft `#f6f9fc`; canvas-cream `#f5e9d4`; hairline `#e3e8ee`; hairline-input `#a8c3de`; ruby `#ea2261`; magenta `#f96bee`.
- Radius: xs 4px, sm 6px, md 8px, lg 12px, xl 16px, pill 9999px (all buttons).
- Shadows (blue-tinted): 1 `rgba(0,55,112,0.08) 0 1px 3px`; 2 `rgba(0,55,112,0.08) 0 8px 24px, rgba(0,55,112,0.04) 0 2px 6px`.
- Distinctive: (1) thin weight 300 display with negative tracking, "Don't bump display weight above 300"; (2) tabular figures on every numeric cell; (3) body text is deep navy, "never pure black", and shadows carry the same blue tint.

#### 3.7 Partially read files
- Anthropic: "a quiet, editorial research-lab site on warm ivory paper". Anthropic Sans, Anthropic Serif, Anthropic Mono, JetBrains Mono (code). body 17px / 400 / 25.5px (sans) and body-serif 17px / 400 / 25.5px; lead-serif 21px / 31px; statement 41px / 51px / -0.41px; heading-lg 33px / 700 / 37px; heading-md 26px / 700 / 31px; heading-sm 21px / 700 / 27px; caption 13px / 20px / +0.13px; code 13px / 25.5px. Colours: canvas `#faf9f5`; surface-card `#f5f4ed`; surface-strong `#e8e6dc`; surface-dark `#141413`; hairline `#dedcd1`; hairline-strong `#c2c0b6`; ink `#141413`; ink-muted `#5e5d59`; ink-subtle `#87867f`; ink-faint `#b0aea5`. Radius xs 4, sm 8, md 10, lg 12, xl 16. "No shadows: depth comes from tone steps (ivory, oat, ink) and collage textures." Model pages "narrow prose to a centred 632px column". Distinctive: "Serif is reserved for reading ...; sans handles anything you scan or click"; no chromatic accent in the interface; "Don't box list items", rows are separated by top rules only. — [FILE(anthropic)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/anthropic/DESIGN.md)
- Ollama: "An almost defiantly minimal documentation-first system that treats the home page like a Markdown README". SF Pro Rounded headings, `ui-sans-serif` body, `ui-monospace` code. display-xl 36px / 500 / 1.11; display-lg 30px / 500 / 1.2; heading-lg 24px / 600 / 1.33; heading-md 20px / 500 / 1.4; heading-sm 18px / 500 / 1.56; body-md 16px / 400 / 1.5; body-sm 14px / 400 / 1.43; code-md 16px / 1.5; code-sm 14px / 1.43. Colours: primary and ink `#000000`; charcoal `#525252`; body `#737373`; mute `#a3a3a3`; canvas `#ffffff`; surface-soft `#fafafa`; hairline `#e5e5e5`; hairline-strong `#d4d4d4`; surface-dark `#171717`; focus-ring `rgba(59,130,246,0.5)`. Radius sm 6, md 8, lg 12 (cards), full 9999 (all interactive elements). "The system has no drop-shadow elevation at all." Layout: "~720px content column". Distinctive: the heading scale "compresses tightly (36 → 30 → 24 → 20 → 16) so the page reads as a single readable column rather than a marketing pyramid"; "Code is a first-class component"; one mascot is "the only illustration in the system". — [FILE(ollama)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/ollama/DESIGN.md)
- Cursor: "warm-cream editorial canvas (`#f7f7f4`) instead of the typical dark IDE atmosphere". CursorGothic (substitute Inter), JetBrains Mono. display-mega 72px / 400 / 1.1 / -2.16px; display-lg 36px / 400 / 1.2 / -0.72px; display-md 26px / 400 / 1.25; display-sm 22px / 400 / 1.3; title-md 18px / 600 / 1.4; body-md 16px / 400 / 1.5; body-sm 14px / 1.5; caption 13px / 1.4; caption-uppercase 11px / 600 / +0.88px; code 13px / 1.5. Colours: primary `#f54e00`; ink `#26251e`; body `#5a5852`; muted `#807d72`; hairline `#e6e5e0`; canvas `#f7f7f4`; canvas-soft `#fafaf7`; surface-card `#ffffff`; timeline pastels thinking `#dfa88f`, grep `#9fc9a2`, read `#9fbbe0`, edit `#c0a8dd`, done `#c08532`. "hairline-only depth. No drop shadows, no elevation tiers." Section rhythm 80px. Distinctive: a small pastel palette scoped to one visualisation only, "Don't use timeline pastels on non-timeline UI"; display weight stays at 400. — [FILE(cursor)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/cursor/DESIGN.md)
- Vercel: "a stark black-and-ink duet on near-white canvas". Geist and Geist Mono. display-xl 48px / 600 / 48px / -2.4px; display-lg 32px / 600 / 40px / -1.28px; display-md 24px / 600 / 32px / -0.96px; display-sm 20px / 600 / 28px / -0.6px; body-lg 18px / 28px; body-md 16px / 24px; body-sm 14px / 20px / -0.28px; caption 12px / 16px; caption-mono 12px / 16px; code 13px / 20px. Colours: primary and ink `#171717`; body `#4d4d4d`; mute `#888888`; hairline `#ebebeb`; canvas `#ffffff`; canvas-soft `#fafafa`; link `#0070f3`; error `#ee0000`; warning `#f5a623`. Shadows are stacked: Level 1 `0 0 0 1px #00000014` inset ring; Level 2 `0px 1px 1px #00000005, 0px 2px 2px #0000000a`; Level 4 `0px 2px 2px #0000000a, 0px 8px 16px -4px #0000000a`; "never a single heavy drop-shadow." Distinctive: mono for "the technical layer only" (eyebrows, code); "Weight 600 is the display ceiling"; sentence-case headlines ending with a period. — [FILE(vercel)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/vercel/DESIGN.md)
- IBM: Carbon-faithful, "white surfaces, charcoal type, IBM Blue (#0f62fe) as the single confident accent". IBM Plex Sans. display-xl 76px / 300 / 1.17; display-md 42px / 300 / 1.20; headline 32px / 400 / 1.25; card-title 24px / 400 / 1.33; body-lg 18px / 1.50; body 16px / 400 / 1.50 / +0.16px; body-sm 14px / 1.29 / +0.16px; caption 12px / 1.33 / +0.32px. Colours: primary `#0f62fe`; ink `#161616`; ink-muted `#525252`; canvas `#ffffff`; surface-1 `#f4f4f4`; surface-2 `#e0e0e0`; hairline `#e0e0e0`; success `#24a148`; warning `#f1c21b`; error `#da1e28`. Radius 0 on buttons, cards, inputs. Depth: hairline, then surface change, then a focus ring ("2px `{colors.primary}` outline"); "Skip drop shadows." Distinctive: sentence-case eyebrows; 16-column grid; small positive tracking on body. — [FILE(ibm)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/ibm/DESIGN.md)
- GitBook: "a bright, paper-white documentation brand". General Sans at weight 500 for everything, Geist Mono eyebrows. display 45px / 500 / 1 / -0.9px; heading-lg 32px / 1.2; heading-md 24px / 1.2; title 20px / 1.3; lead 18px / 1.6; body 16px / 1.5; body-sm 14px / 1.6; caption 12px / 1.6; eyebrow (mono) 12px / 600 / +0.24px. Colours: primary and ink `#1c1917`; accent `#fe551b`; canvas `#ffffff`; canvas-soft `#fafaf9`; surface-muted and hairline `#efeeed`; ink-muted `#57534d`; ink-subtle `#79716b`. Shadows: `0 1px 5px rgba(0,0,0,0.05)`, `0 4px 12px rgba(0,0,0,0.15)` (mockup only). Distinctive: "hierarchy comes from size and tracking, not from bold"; "Colour is the second hierarchy tool" (ink for headings, ink-muted for body); orange only for highlight words, badges and mono eyebrows. — [FILE(gitbook)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/gitbook/DESIGN.md)
- Supabase: white and near-black with one emerald CTA. Circular; system mono. display-xxl 64px / 500 / 1.1 / -1.92px; body-lg 18px / 1.55; body-md 16px / 1.5; code 14px / 1.5. Colours: primary `#3ecf8e`; ink `#171717`; ink-mute `#707070`; canvas `#ffffff`; canvas-soft `#fafafa`; canvas-night `#1c1c1c` (code blocks); hairline `#dfdfdf`. Shadows: `0 1px 3px rgba(0,0,0,0.06)`, `0 8px 24px rgba(0,0,0,0.08)`, `0 16px 48px rgba(0,0,0,0.12)`. Distinctive: near-black text on the green button; extra accents "belong inside chart points and integration logos only". — [FILE(supabase)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/supabase/DESIGN.md)
- Tailwind CSS: "a white drafting sheet ruled with almost invisible lines". Inter and IBM Plex Mono. display 96px / 400 / 1 / -4.8px; heading 40px / 500 / 1 / -2px; feature-title 24px / 500; lead 18px / 1.556; body 16px / 400 / 1.75; body-sm 14px / 2; code 13px / 1.846; eyebrow (mono) 12px / 600 / +1.2px. Colours: primary `#000000`; sky `#00a6f4`; pink `#f6339a`; fuchsia `#e12afb`; ink `#030712`; ink-body `#364153`; ink-muted `#4a5565`; hairline `#f2f2f3`; surface-code-raised `#1c202a`. Distinctive: "Everything lands on a 4px step, which lets the rules meet the baselines"; "Small text gets tall lines: 14px on 28"; "The interface is flat. Depth is drawn: isometric icons, a dotted ground in stages"; "Isometric line icons at 2:1"; "Don't use shadows outside demonstrations." — [FILE(tailwindcss)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/tailwindcss/DESIGN.md)
- Sanity (legacy 9-section format): near-black `#0b0b0b` canvas; gray ramp `#0b0b0b` → `#212121` → `#353535` → `#797979` → `#b9b9b9` → `#ededed` → `#ffffff`; CTA `#f36458`; hover `#0052ef`; waldenburgNormal and IBM Plex Mono; body 16px / 400 / 1.50; code body 15px / 1.50; depth "almost entirely **colorimetric** rather than shadow-based". — [FILE(sanity)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/sanity/DESIGN.md)

### Inferences
Ideas that transfer to a reading-heavy course site with code, step-through SVG diagrams and short videos:
- Split type by job. Svelte and Anthropic both give "reading" text one family and "operating" text another. A lesson page can do the same with one prose face, one interface face and one mono face, and forbid a fourth.
- State a reading floor as a rule. Mintlify's "16px with 1.50 line-height — never compress" is easy for an agent to obey; the repo median body line height is 1.5 at 16px, and the reading-first files go to 1.55 (Claude, Notion), 17 to 18px (Anthropic, Svelte) or 1.75 (Tailwind CSS).
- Fix the measure in px. The docs-like files give explicit prose widths: 624px (Svelte), 632px (Anthropic), about 720px (Mintlify, Ollama), with a sidebar of 240 to 280px and a contents rail of about 200 to 292px.
- Use a compressed heading scale for lesson pages. Ollama's 36 → 30 → 24 → 20 → 16 suits long prose better than the 72 to 96px marketing heroes most files document.
- One accent, with a written scope. Every strong file limits the accent to a short list (links, active state, focus ring, one CTA). Cursor shows how to add a second small palette that is scoped to one visual only, which is the pattern a diagram palette needs.
- Prefer hairlines and tone steps over shadows. Svelte, Anthropic, Cursor, IBM, Ollama and Linear all carry depth with 1px borders or surface steps; that leaves shadows free for one job, such as a floating video player.
- Treat code as a component family with its own tokens: block, header bar with filename and copy button, inline code, numbered callouts inside listings (Jenkins has a `callout-number`: "18px disc ... with a ... bold 10.5px numeral"), and a rule for overflow (Claude: horizontal scroll, never wrap).
- Use a warm or off-white canvas and an off-black ink for long reading (Claude `#faf9f5` / `#141413`, Cursor `#f7f7f4` / `#26251e`, Stripe ink `#0d253d`); several files state "never pure black" or "never pure white" as rules.
- Give callouts, tables, pager and contents rail explicit entries. Vite and Nuxt name `callout-tip`, `callout-note`, `docs-table`, `docs-outline`, `docs-toc-link-active`; Svelte names `docs-pager` and `breadcrumb`.

### Gaps
- Raycast, Resend, Framer, Airbnb, Apple and Figma were on the candidate list but I did not read them; they are marketing-led and less relevant to a reading-first product.
- Nine of the fifteen files above were read in part only (see the note at the top).
- All values describe marketing or docs pages as sampled by a third party. Several files warn that proprietary fonts are named "for reference only"; I did not check any value against the live sites.
- Most files give no dark-mode palette for a light brand (Mintlify and Notion list this under Known Gaps), so the repo offers little on paired light and dark tokens for a docs site.

---

## 4. What level of detail do good DESIGN.md files give? One excerpt per section type

### Takeaway
Good files run 21 to 45 KB, carry every value twice (as YAML tokens and as prose or tables that cite the tokens by `{path}`), give exact px, weights, unitless line heights, hex and full `box-shadow` strings, name 20 to 50 components with states as separate entries, and end with short imperative Do and Don't lists. Legacy files add copy-paste example prompts.

### Cited Findings
- File sizes in the clone: Stripe 24.6 KB, Linear 24.4 KB, Claude 33.6 KB, Notion 35.2 KB, Vercel 41.4 KB, Mintlify 44.1 KB, Sanity 21.2 KB; the largest is Hugging Face at 45.0 KB. — [REPO](https://github.com/VoltAgent/awesome-design-md)
- Token counts in the files read: Mintlify has 32 colours, 20 typography tokens, 7 radii, 12 spacing steps and 51 components; Stripe has 20 colours, 15 typography tokens and 15 components; Svelte has 16 colours, 11 typography tokens and 41 components. — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md); [FILE(stripe)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md); [FILE(svelte)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/svelte/DESIGN.md)
- States are documented as default plus pressed/active/focused/disabled. Several files exclude hover by policy: "Per the no-hover policy, hover states are NOT documented. Default and pressed/active states only." — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
- Accessibility detail is thin and mostly about touch targets, for example "Pill buttons render at 36–40px effective height — bumps to 44px on mobile via padding override". — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)

Excerpts (all from `version: alpha` files except where marked; trimmed with `...`)

Front matter (YAML tokens) — [FILE(stripe)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md)
```yaml
---
version: alpha
name: Stripi-Inspired-design-analysis
description: An inspired interpretation of Stripi's design language — ...
colors:
  primary: "#533afd"
  ink: "#0d253d"
  canvas: "#ffffff"
  hairline: "#e3e8ee"
typography:
  display-xxl:
    fontFamily: "sohne-var, 'SF Pro Display', system-ui, -apple-system, sans-serif"
    fontSize: 56px
    fontWeight: 300
    lineHeight: 1.03
    letterSpacing: -1.4px
    fontFeature: ss01
rounded:
  xs: 4px
  pill: 9999px
spacing:
  xxs: 2px
  huge: 64px
components:
  button-primary-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
  button-primary-pill-pressed:
    backgroundColor: "{colors.primary-press}"
---
```

Overview (two or three paragraphs, then a "Key Characteristics" list) — [FILE(claude)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/claude/DESIGN.md)
```markdown
## Overview

Claude.com is the warmest, most editorial interface in the AI-product category. The base atmosphere is a **tinted cream canvas** (`{colors.canvas}` — #faf9f5) — distinctly warm, deliberately not the cool gray-white that every other AI brand uses. ...

**Key Characteristics:**
- Warm cream canvas (`{colors.canvas}` — #faf9f5) with dark warm-ink text (`{colors.ink}` — #141413). The brand's defining color choice.
- Coral primary CTA (`{colors.primary}` — #cc785c). Used scarcely on individual buttons, generously on full-bleed coral callout cards.
```

Colors (grouped H3s: Brand & Accent, Surface, Text, Semantic; each line is name, token, hex, role) — [FILE(stripe)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md)
```markdown
### Surface
- **Canvas** (`{colors.canvas}` — `#ffffff`): Default page background.
- **Canvas Soft** (`{colors.canvas-soft}` — `#f6f9fc`): Cool-tinted off-white used on feature bands beneath the gradient hero.
- **Hairline** (`{colors.hairline}` — `#e3e8ee`): 1px borders on cards and tables.

### Text
- **Ink** (`{colors.ink}` — `#0d253d`): Default body text color across the brand. Deep navy, never pure black.
```

Typography (Font Family, Hierarchy table, Principles, Note on Font Substitutes) — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
```markdown
| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.heading-3}` | 28px | 600 | 1.25 | 0 | Subsection headers, "Tabs" docs page title |
| `{typography.body-md}` | 16px | 400 | 1.50 | 0 | Primary body text |
| `{typography.micro-uppercase}` | 11px | 600 | 1.40 | 0.5px | Sidebar section headers, "REQUIRED" labels |
| `{typography.code-md}` | 14px | 400 | 1.50 | 0 | Code block content |

### Principles
- **Documentation-grade body** (1.50 line-height on 14–16px) ensures comfortable long-form reading in dense docs surfaces
```

Layout (Spacing System, Grid & Container, Whitespace Philosophy) — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
```markdown
### Spacing System
- **Base unit**: 4px (8px primary increment)
- **Section rhythm**: Marketing pages use `{spacing.section-lg}` (96px) between major bands; ... documentation surfaces use `{spacing.xxl}` (32px) between subsections

### Grid & Container
- Documentation pages use a strict 3-column grid: left sidebar nav (~240px), center prose (~720px max-width), right TOC (~200px)
```

Elevation & Depth (a level table with literal CSS, then "Decorative Depth") — [FILE(notion)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/notion/DESIGN.md)
```markdown
| Level | Treatment | Use |
|---|---|---|
| 0 (flat) | No shadow; `{colors.hairline}` border | Default cards, table rows |
| 1 (subtle) | `rgba(15, 15, 15, 0.04) 0px 1px 2px 0px` | Hover-elevated tiles |
| 2 (card) | `rgba(15, 15, 15, 0.08) 0px 4px 12px 0px` | Feature cards |
```

Shapes (Border Radius Scale table, then Photography Geometry) — [FILE(linear.app)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md)
```markdown
| Token | Value | Use |
|---|---|---|
| `{rounded.md}` | 8px | All buttons, form inputs |
| `{rounded.lg}` | 12px | Pricing cards, feature cards, testimonial cards |
| `{rounded.xl}` | 16px | Product screenshot panels |
```

Components (H3 groups such as Buttons, Cards & Containers, Inputs & Forms, Code, Documentation Components, Navigation, Signature Components; one bold backticked name, one sentence of purpose, one bullet of values) — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
```markdown
### Code

**`code-block`** — Syntax-highlighted code container.
- Background `{colors.surface-code}`, text `{colors.on-dark}`, typography `{typography.code-md}`, rounded `{rounded.md}`, padding `{spacing.md}`.

**`doc-toc-item`** + **`doc-toc-item-active`** — Right-rail table-of-contents links.
- Inactive: background transparent, text `{colors.steel}`, typography `{typography.body-sm}`, padding `{spacing.xxs} 0`.
- Active: text `{colors.ink}`, typography `{typography.body-sm-medium}`, optional left-border accent in `{colors.brand-green}`.
```

Do's and Don'ts (two H3 lists of 5 to 10 imperatives, each with a reason) — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
```markdown
### Do
- Pair Inter (UI prose) with Geist Mono (code) — never introduce a third typeface
- Keep documentation prose at `{typography.body-md}` (16px) with 1.50 line-height — never compress

### Don't
- Don't apply heavy shadows on flat documentation cards; reserve elevation for the hero product mockup
- Don't reduce documentation line-height below 1.50 — long-form readability suffers
```

Responsive Behavior (Breakpoints table, Touch Targets, Collapsing Strategy, Image Behavior) — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
```markdown
| Name | Width | Key Changes |
|---|---|---|
| Tablet | 768 – 1023px | 2-column feature grids. Pill-tab nav returns. Documentation sidebar collapses to drawer. Hero scales to 56px. |
| Desktop | 1024 – 1279px | Full 3-column docs grid (sidebar / body / TOC). 3-tier pricing card row. Hero at 72px. |

### Collapsing Strategy
- **Documentation grid**: 3-column desktop → sidebar-drawer at < 1024px → single-column at < 768px
```

Iteration Guide (numbered rules for the agent; current format) — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
```markdown
## Iteration Guide

1. Focus on ONE component at a time. The system has high internal consistency.
2. Reference component names and tokens directly (`{colors.primary}`, `{component-name}-pressed`, `{rounded.full}`) — do not paraphrase.
3. Run `npx @google/design.md lint DESIGN.md` after edits to catch broken refs and contrast issues.
4. Add new variants as separate `components:` entries (`-pressed`, `-disabled`, `-focused`, `-active`).
```

Known Gaps (an honest list of what was not captured) — [FILE(claude)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/claude/DESIGN.md)
```markdown
## Known Gaps

- Animation and transition timings (chat message reveal, code block typewriter effect on the homepage, agentic-flow diagram animations) are not in scope.
- Form validation states beyond `{component.text-input-focused}` are not extracted — error / success states would need a sign-up or feedback flow to confirm.
```

Agent Prompt Guide (legacy format only; Quick Color Reference, Example Prompts, Iteration Guide) — [FILE(sanity)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/sanity/DESIGN.md)
````markdown
## 9. Agent Prompt Guide

### Quick Color Reference
```
Background:      #0b0b0b (near-black canvas)
Surface:         #212121 (elevated cards/containers)
Text Primary:    #ffffff (white on dark)
CTA:             #f36458 (coral-red)
```

### Example Prompts

**Card grid:**
"Build a 3-column card grid on a #0b0b0b background. Each card has a #212121 surface, 1px solid #353535 border, 6px border-radius, and 24px padding. Card titles are 24px white with -0.24px letter-spacing. Body text is 13px #b9b9b9. Add a 13px IBM Plex Mono uppercase tag in #797979 at the top of each card."
````

Legacy Visual Theme & Atmosphere opening (three prose paragraphs, then Key Characteristics) — [FILE(sanity)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/sanity/DESIGN.md)
```markdown
## 1. Visual Theme & Atmosphere

Sanity's website is a developer-content platform rendered as a nocturnal command center -- dark, precise, and deeply structured. The entire experience sits on a near-black canvas (`#0b0b0b`) that reads less like a "dark mode toggle" and more like the natural state of a tool built for people who live in terminals. ...
```

Other format details
- 33 files add an auto-generated `### Examples (illustrative)` block under Components with entries such as `ex-data-table-cell`, `ex-modal-card`, `ex-empty-state-card`, `ex-toast`, described as "Auto-derived kit-mirror demonstration surfaces". — [FILE(vercel)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/vercel/DESIGN.md)
- The spec's own examples are much shorter than the repo files, for example a Do's and Don'ts of four lines: "Do use the primary color only for the single most important action per screen", "Don't mix rounded and sharp corners in the same view", "Do maintain WCAG AA contrast ratios (4.5:1 for normal text)", "Don't use more than two font weights on a single screen". — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- The spec's Voice & Content Strategy example shows the expected granularity for copy rules: tone of voice, capitalization, terminology, button labels, empty/loading/error states, and "Format dates as `YYYY-MM-DD` in tables". — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- The spec's Motion example and tokens: "Motion is quick and understated. ... Nothing loops, and nothing moves purely for decoration. Honor `prefers-reduced-motion`." with `state-change` 100ms ease-out, `surface-enter` 250ms `cubic-bezier(0.2, 0, 0, 1)`, `surface-exit` 150ms `cubic-bezier(0.3, 0, 1, 1)`. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

### Inferences
- The house style that makes these files usable by an agent: every rule is tied to a token, every component line has the same grammar (background, text, typography, rounded, padding, border), and every Don't names the thing it protects. A new file should copy that grammar.
- Component properties outside the spec's eight (for example `border`, `shadow`, `gap`, stroke widths) cannot live in the YAML `components:` block without a lint warning, so the repo files put them in prose bullets. A course-site file will need to do the same for diagram stroke and video-frame rules.
- The example-prompt block was dropped in the new layout, but it is cheap to keep as an extra section and it shows an agent what a correct request looks like for a lesson page, a code block or a diagram figure.
- A realistic size target is 25 to 40 KB. Atlassian's 80 KB file (about 19,800 tokens) was costly when loaded on every task (see section 6), so shorter is better.

### Gaps
- I did not run `npx @google/design.md lint` on any repo file, so I cannot say whether they pass. Some use fields outside the spec (Cursor has `textTransform: uppercase` inside a typography token; GitBook uses `fontWeight: 460`).
- I did not open any `preview.html`, so I have no notes on how the preview catalog is structured.

---

## 5. Does any DESIGN.md in the repo, or the Stitch format, cover illustration, diagram or data-visualisation rules?

### Takeaway
No. The Google spec has no section for illustration, iconography, imagery, diagrams or charts, and none of the 134 repo files has a diagram or data-visualisation section. Coverage stops at a short "Photography Geometry" note, and no file sets motion tokens. Diagram rules for a course site have to be written from scratch as a custom section, which the spec permits.

### Cited Findings
- The spec's ten sections are Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. None covers illustration, icons, images, diagrams or charts. The only mention of icons is as an example of an unknown heading a consumer should keep: "Unknown section heading | Preserve; do not error | `## Iconography`". — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- The token schema has no stroke-width, icon-size, illustration, chart-palette or z-index types; token types are Color, Dimension, Duration, Typography, Motion and Token Reference. — [GREADME](https://github.com/google-labs-code/design.md/blob/main/README.md)
- Heading search over the clone: 0 H2 or H3 headings contain "diagram", "chart", "data vis" or "icon" as a system section (one file has `### Photography & Iconography`). Image guidance sits under `### Photography Geometry` (100 files), `### Photography & Illustration Geometry` (6 files: figma, framer, hashicorp, ibm, intercom, linear.app) or `### Photography & Illustrations` (1 file: claude). — [REPO](https://github.com/VoltAgent/awesome-design-md)
- Keyword counts over all 134 files: "diagram" appears in 12 files (40 hits), "chart" in 14 files, "data vis" in 0, "illustration" in 86, "svg" in 23, "animation" in 30, "transition" in 36, `prefers-reduced-motion` in 1 file, "syntax" in 14, "video" in 41, "callout" in 49, "table of contents" in 1. — [REPO](https://github.com/VoltAgent/awesome-design-md)
- Where diagrams do appear, they are one component entry describing a look, not a rule set:
  - LangChain `agent-graph-diagram`: "Nodes are `{colors.ink}` rectangles or pills with `{colors.on-primary}` mono text in `{typography.mono-label}`, joined by thin sky lines and dotted paths, glowing softly on dark bands." — [FILE(langchain)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/langchain/DESIGN.md)
  - PlanetScale `ascii-diagram`: "VTGate, three Primaries and six Replicas in box-drawing characters, `{typography.diagram}` in `{colors.ink-contrast}`, 889×552px; a dithered fill for the gate, double lines for primaries, dashed connectors with solid triangles ... square corners, padding 16px." — [FILE(planetscale)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/planetscale/DESIGN.md)
  - OpenCode `chart-tile`: "Contains an inline SVG/CSS-drawn ASCII-style sparse-line plot (dotted, abstract — never specific data points) with a `Fig N. <stat label>` caption beneath in `{colors.mute}`." — [FILE(opencode.ai)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/opencode.ai/DESIGN.md)
  - Jenkins `callout-number`: "the numbered markers inside code listings and the explanation list below", an "18px disc in `{colors.callout-ink}` with a `{colors.on-primary}` bold 10.5px numeral". — [FILE(jenkins)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/jenkins/DESIGN.md)
- The fullest illustration guidance found is a few sentences: Claude ("Simple line-art illustrations with coral + dark-navy strokes on the cream canvas"; "minimal, hand-drawn-feeling, never photorealistic"; "line-art strokes thin slightly on mobile") and Tailwind CSS ("Isometric line icons at 2:1"; "Depth is drawn: isometric icons, a dotted ground in stages, 315-degree hatching in gutters"). — [FILE(claude)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/claude/DESIGN.md); [FILE(tailwindcss)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/tailwindcss/DESIGN.md)
- Colour for visualisation is handled by scoping, not by a chart palette: Cursor defines five timeline tokens and says "Don't use timeline pastels on non-timeline UI"; Supabase says extra accents "belong inside chart points and integration logos only"; Svelte says "syntax colours in code stay inside the code". — [FILE(cursor)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/cursor/DESIGN.md); [FILE(supabase)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/supabase/DESIGN.md); [FILE(svelte)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/svelte/DESIGN.md)
- Syntax highlighting palettes are also missing: Mintlify's Known Gaps says "Code syntax highlighting palette inside docs is not formalized"; Vite's docs code block says "syntax colors are content". — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md); [FILE(vite)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/vite/DESIGN.md)
- Motion: the spec has a Motion section and `motion` tokens, but 0 of 134 repo files use them. Files list motion as a gap, for example "Animation/transition timings are not extracted; recommend 150–200ms ease for hover/focus state transitions" (Mintlify) and "agentic-flow diagram animations ... are not in scope" (Claude). — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md); [FILE(claude)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/claude/DESIGN.md)
- Video gets a frame spec only: Svelte's `video-frame` is "clipped to `{rounded.sm}`, 1104px wide, with caption and mute controls top-right and a thin `{colors.primary}` progress bar at the bottom"; Loom's `video-card` is "Surface `{colors.surface}`, `{rounded.lg}`, Elevation 2 shadow, centered cobalt play affordance." No file covers captions, posters, aspect ratio rules or transcripts. — [FILE(svelte)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/svelte/DESIGN.md); [FILE(loom)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/loom/DESIGN.md)

### Inferences
- This is the main gap for a course site. A `## Diagrams` (or `## Diagrams & Media`) section has to be original work. Going by how the repo treats other systems, it should define: a diagram palette as named colour tokens with a written scope (the Cursor pattern); stroke widths, node radius, arrowhead and connector styles as prose rules (the schema has no token type for them); label typography as a named typography token (PlanetScale uses `{typography.diagram}`, LangChain uses `{typography.mono-label}`); a figure frame component with caption style (OpenCode's `Fig N.` caption); numbered step markers shared between diagrams and code (the Jenkins `callout-number`); step-through state rules (current, done, upcoming) as component variants; and motion tokens for step transitions with `prefers-reduced-motion`, using the spec's `motion` schema.
- Because unknown sections are preserved and unknown component properties only raise a warning, such a section stays lint-compatible, but the linter will not check any of it (for example it will not check contrast of diagram label colours unless they are expressed as a component with `backgroundColor` and `textColor`).
- A video block likewise needs original rules (frame, poster, controls, caption and transcript placement); the repo offers only frame styling.

### Gaps
- I searched by headings and keywords, not by reading all 134 files, so a paragraph-level diagram rule in an unread file could have been missed. The keyword counts make a full rule set unlikely.
- I could not read the rendered Stitch docs site, so I cannot rule out a docs page (outside the spec) that discusses imagery. The spec text itself has none.
- I did not look for third-party extensions of DESIGN.md that add chart or diagram tokens.

---

## 6. Known criticisms and limits of DESIGN.md

### Takeaway
The best-documented criticism is cost and coverage: Atlassian's June 2026 test found a DESIGN.md gave about 30% design-system context coverage versus about 80% for its MCP server or skill, at about 92% more tokens, because the whole file loads every time and omits code guidance. Other limits are visible in the repo itself: no motion, no diagrams or charts, no syntax palette, thin accessibility and dark-mode coverage, marketing-page bias, and brand-descriptive prose that an agent cannot act on.

### Cited Findings
- Atlassian (2026-06-15, Kylor Hall and Andrew Campbell) compared four setups on a log-in screen task in a production codebase. Reported averages: no context about 5% coverage, 4.20M tokens; ADS MCP about 80%, 3.75M tokens; ADS skill about 80%, 4.43M tokens; DESIGN.md about 30%, 7.21M tokens, 6m 46s, 45.3 turns. DESIGN.md "required ~92% more tokens" and had "~2.7x the variance in token consumption between runs." They caution: "These results should **not** be seen as conclusive; this blog is not a research paper." — [Atlassian blog](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice)
- Atlassian's stated limits: "A DESIGN.md file, by comparison, loads everything, every time."; their file was 80 KB (about 19,800 tokens) against about 2.5 MB of on-demand guidance, so they had to cut component usage guidance and low-use tokens; "DESIGN.md is a portable snapshot of your design system re-written in prose." and it "intentionally excludes this kind of code guidance", so agents tended to rebuild components instead of importing existing ones. — [Atlassian blog](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice)
- Atlassian's view of where it fits: high-level artistic direction, quick prototyping in unfamiliar environments, interoperability with design tools, and customer theming; "If your agent supports MCP or skills, those will give you better results at reduced cost." — [Atlassian blog](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice)
- The spec is still a draft: `version` is "alpha", and it says "The components specification is actively evolving." — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- The spec's component properties are limited to eight (`backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`); borders, shadows and gaps are not tokens. — [SPEC](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- Limits the repo files admit in their own Known Gaps sections: no dark-mode values ("the brand has not yet shipped a published dark-mode palette"), no animation timings, no validation states, no syntax highlighting palette, hover states "not documented by system policy", mobile behaviour sometimes synthesized ("Mobile screenshots not captured — responsive behavior synthesizes ... from desktop evidence"), and product UI out of scope ("out of scope for this marketing-surface document"). — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md); [FILE(ollama)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/ollama/DESIGN.md); [FILE(claude)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/claude/DESIGN.md)
- Marketing bias is visible in content: across files the common components are pricing cards, hero bands, logo walls, testimonial cards and CTA banners; long-form reading components (table of contents, pager, callouts) appear in a minority (for example "table of contents" appears in 1 file, `### Documentation Components` in 5, `### Code` in 6). — [REPO](https://github.com/VoltAgent/awesome-design-md)
- Brand-copy leakage: component descriptions quote the source site's headlines and customer names, for example `testimonial-card-feature` — "Bright orange large testimonial card with photo + quote ("Cursor — Every YC batch we consistently see ...")" and the hierarchy table's "Marketing hero display ("The intelligent Knowledge Platform")". — [FILE(mintlify)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/mintlify/DESIGN.md)
- Accuracy caveats stated by the repo: files are "provided 'as is' without warranty"; contributors are asked to "Fix incorrect hex values, missing tokens, or weak descriptions". — [README](https://github.com/VoltAgent/awesome-design-md/blob/main/README.md); [CONTRIBUTING.md](https://github.com/VoltAgent/awesome-design-md/blob/main/CONTRIBUTING.md)
- Accessibility is thin and sometimes knowingly below target, for example "`{component.button-icon-circular}` at exactly 36 × 36 — slightly under WCAG 44 but visually centered." Only 1 of 134 files mentions `prefers-reduced-motion`. — [FILE(claude)](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/claude/DESIGN.md); [REPO](https://github.com/VoltAgent/awesome-design-md)
- Reported by search summaries only (I could not open the pages): a UX Planet article, "7 DESIGN.md mistakes that make AI-generated UI worse", is summarized as saying many files open with generic mood statements that give an agent "very little actionable information", that vague token names leave agents guessing, and that "creating DESIGN.md in the project root does not guarantee that AI agent will read it automatically." — [UX Planet (403 on fetch; search snippet only)](https://uxplanet.org/7-design-md-mistakes-that-make-ai-generated-ui-worse-9ec2dfcc44cd)
- Reported by search summaries only: a Kilo blog post warns it is "easy to end up with generic guidance that sounds good but flattens everything into mush"; LinkedIn critics argue the file is injected into context on every UI task and that "LLMs interpret prose rules differently every time". — [Kilo blog (snippet only)](https://blog.kilo.ai/p/design-systems-for-agentic-engineering); [LinkedIn post (snippet only)](https://br.linkedin.com/in/mdgmelo)
- Reported by search summaries only: a remio.ai analysis of the repo says DESIGN.md narrows what counts as acceptable output but cannot ensure pixel-level fidelity, accessibility or full component coverage; a Dev.to write-up notes a request for a button "like Stripe" may still yield a generic blue button. — [remio.ai (snippet only)](https://www.remio.ai/post/voltagent-awesome-goes-viral-but-design-md-tests-a-bigger-promise); [DEV Community (snippet only)](https://dev.to/wonderlab/one-open-source-project-a-day-no-36-awesome-design-md-making-design-specs-truly-readable-for-304d)

### Inferences
- For a self-owned course site the Atlassian finding points to a specific design: keep DESIGN.md short and visual (tokens, type, layout, diagram and media rules, Do and Don't), and keep component code guidance in the codebase or in on-demand files referenced with the spec's `@path` syntax (for example `@components/code-block.html`, `@guides/diagrams.md`), so the whole file is not a 20,000-token load on every task.
- The "too brand-copy focused" criticism applies to the repo's extraction style more than to the format. An original file can avoid it by describing components by role ("lesson callout, tip variant") and not by quoted page copy.
- The three limits suggested in the brief are confirmed with different strength: missing motion is confirmed for the repo (0 files) but no longer true of the format (the spec has Motion tokens); missing diagram rules is confirmed for both; brand-copy focus is confirmed by reading the files, and supported only by snippet-level outside commentary.
- The agent may not read the file unless told to. The repo's own usage step ("Tell your AI agent to use it") supports that; a reference from AGENTS.md or CLAUDE.md is the practical fix.

### Gaps
- Apart from Atlassian's post, I found no measured evaluation of DESIGN.md. The other critical sources are LinkedIn posts, vendor blogs and aggregator pages, read only as search-result summaries; treat them as opinion.
- The UX Planet article returned HTTP 403, so its seven mistakes are not listed here.
- I found no source that tests DESIGN.md on reading-heavy or educational sites, on diagram generation, or on SVG output quality.
- I did not check GitHub issues on either repo for open complaints (the GitHub API was not available for these repos in this session).
