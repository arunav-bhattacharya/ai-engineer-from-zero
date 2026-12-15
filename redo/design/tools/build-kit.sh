#!/usr/bin/env bash
# Build the portable Origin skill from the files in this folder.
# Usage: bash tools/build-kit.sh        (run in redo/design)
# Result: kit/origin-design-system/ (the skill) and kit/origin-design-system.zip (upload this one).
set -euo pipefail
cd "$(dirname "$0")/.."
K=kit/origin-design-system
mkdir -p "$K/assets" "$K/references" "$K/scripts"

cp origin.css origin.js characters.js origin-style.js specimen.html "$K/assets/"
sed 's|src="figures.js"|src="example-figures.js"|' options.html > "$K/assets/options.html"
cp figures.js "$K/assets/example-figures.js"
sed 's|src="figures.js"|src="example-figures.js"|' sample.html > "$K/assets/example-lesson.html"
cp tools/textures.py "$K/scripts/textures.py"

# DESIGN.md names the files of this folder. In the skill they live in assets/ under these names.
sed -e 's|`@figures.js`, `@sample.html`|`@example-figures.js`, `@example-lesson.html`|' \
    -e 's|^Rendered samples are in `@samples/`\.$|In the skill, these files are in `assets/`.|' \
    -e 's|see `@USE.md`|see the `SKILL.md` of this skill|' \
    -e 's|`tools/textures.py`|`scripts/textures.py`|' \
    -e 's|`@kit/origin-design-system/references/choose-a-figure.md`|`choose-a-figure.md` (next to this file)|' \
    DESIGN.md > "$K/references/DESIGN.md"

rm -f kit/origin-design-system.zip
(cd kit && zip -qr -X origin-design-system.zip origin-design-system -x '*.DS_Store')
echo "built: $(du -sh "$K" | cut -f1) folder, $(du -h kit/origin-design-system.zip | cut -f1) zip"

# The same zip with the ending .skill. In the Claude app, a .skill file has a button that saves it to the profile.
cp kit/origin-design-system.zip kit/origin-design-system.skill
