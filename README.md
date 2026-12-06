# AI Engineer, from zero

A 119-lesson course that takes a backend engineer to AI engineer. One lesson a day, from Sun Nov 1, 2026 to Sat Feb 27, 2027, about 40 minutes each. It starts with "Set up your Mac" (Apple Silicon), and every section ends with a short hands-on "Try it".

Each lesson has:
- written sections with diagrams, analogies and a worked example
- code in Python, with notes for JVM (Kotlin) engineers
- a practice task, a quiz and key terms
- a "Try it" box at the end of every section
- recorded narration in two voices (American female, Indian male)
- narrated HD videos (in progress)

## What is in this repo

| Folder | What it holds |
|---|---|
| `content/v2/` | The lessons, one JSON file per week (`w00.json` to `w14.json`) |
| `content/narration/` | The spoken script for each lesson |
| `site/` | The course website (React + TypeScript + Tailwind) |
| `site/build/index.html` | The built website as one HTML file |
| `site/tools/` | Scripts that compile the lessons, record narration and assemble the site |
| `site/look/` | How the site looks: the stylesheet, the fonts and the script that puts them on the built page |
| `labs/` | The starter repo the lessons build (`~/code/ai-from-zero-labs` on your Mac) |
| `media/audio/` | Narration audio: `us-f/` and `in-m/` (`.webm` + chapter `.json`); older `.ogg` files at the top level |
| `media/video/` | Videos (`.mp4`), posters (`.jpg`) and captions (`.vtt`) |
| `videos/` | Manim scripts for the videos, and the render script |
| `pdf/` | The PDF builder (the PDF itself is not in the repo yet) |
| `brief/` | Writing briefs, the lesson index and the validators |
| `research_notes/` | Research notes behind each week |
| `voice-lab/` | A script that makes voice samples on an Apple Silicon Mac with open TTS models |

## Build the site

```bash
cd site
pnpm install
python3 tools/assemble.py   # compiles content/ and builds the single HTML file
```

## Render a video

Videos use Manim Community 0.22 and the Kokoro voice.

```bash
cd videos
./render_hd.sh w02/w02d3_overflow.py W02D3Overflow w02d3-overflow
```

## Notes

- All company names, people and numbers in examples are made up.
- Paths in the scripts point to the original build machine (`/home/claude/...`). Change them to run things locally.
