#!/bin/bash
# Render and finish one concept video on the second Mac, then bring the finished files back to this worktree.
# usage: redo/pipeline/remote-concept.sh LID [render] [finish]     (default: render finish)
# Before it: conceptvideo.py LID check deck jobs, the voice (remote.sh LID-concept tts align) and conceptvideo.py LID clips,
# here. The second Mac has 8 render slots (this Mac has 2), so several concept videos render there at once.
# Up: the sources, the deck, the clips (.work/LID-concept/lines, lens.json). Down: redo/sample/LID/video/LID-concept.*
# and the small work files (raw.vtt, timeline.json, frames.png). raw.mp4 stays on the second Mac.
# The render package (~/.cache/explainer-video, 14 MB) is copied from this Mac; nothing is downloaded.
set -euo pipefail
L=${1:-}; shift || true
[[ $L =~ ^(w[0-9]{2}(d[0-9]+|s)?|pyd[0-9]+)$ ]] || { echo "usage: remote-concept.sh LID [render] [finish]  (bad lesson id: '$L')"; exit 2; }
ST=("$@"); [ ${#ST[@]} -gt 0 ] || ST=(render finish)
for s in "${ST[@]}"; do [[ $s == render || $s == finish ]] || { echo "only render and finish run on the second Mac, not '$s'"; exit 2; }; done
S="$L-concept"
H=${AFZ_REMOTE:-mac2}
R=$(git rev-parse --show-toplevel); NAME=$(basename "$R"); M="afz-mirror/$NAME"
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=15 -o ServerAliveInterval=30 -o ServerAliveCountMax=4)
cd "$R"
[ -f ".work/$S/deck.html" ] && [ -d ".work/$S/lines" ] && [ -f ".work/$S/lens.json" ] && [ -f ".work/$S/poster.png" ] || { echo "remote-concept.sh: run deck, conceptcheck.cjs and clips here first (.work/$S needs deck.html, poster.png, lines/, lens.json)"; exit 2; }
"${SSH[@]}" "$H" "mkdir -p '$M/.work/$S' '$M/redo/sample/$L/video' .cache/explainer-video .cache/afz-redo"
rsync -a -e "${SSH[*]}" ~/.cache/explainer-video/ "$H:.cache/explainer-video/"
rsync -a --delete -e "${SSH[*]}" redo/pipeline redo/content redo/videos redo/site "$H:$M/redo/"
rsync -a -e "${SSH[*]}" redo/course.json "$H:$M/redo/"
# the deck and the clips; the voice takes (clips/, segs/) of the second Mac stay as they are
rsync -a --delete -e "${SSH[*]}" ".work/$S/lines/" "$H:$M/.work/$S/lines/"
rsync -a -e "${SSH[*]}" ".work/$S/deck.html" ".work/$S/lens.json" ".work/$S/poster.png" "$H:$M/.work/$S/"
echo "[remote $H] conceptvideo.py $L ${ST[*]}"
st=0
"${SSH[@]}" "$H" "cd '$M' && export PATH=/opt/homebrew/bin:\$PATH && ~/voice-samples/.venv/bin/python redo/pipeline/conceptvideo.py $L ${ST[*]}" || st=$?
mkdir -p "redo/sample/$L/video"
rsync -a -e "${SSH[*]}" --include="$S.*" --exclude='*' "$H:$M/redo/sample/$L/video/" "redo/sample/$L/video/" || true
for f in raw.vtt timeline.json frames.png; do rsync -a -e "${SSH[*]}" "$H:$M/.work/$S/$f" ".work/$S/" 2>/dev/null || true; done
[ $st = 0 ] && echo "[remote $H] done: $S ${ST[*]}" || echo "[remote $H] FAILED ($st): $S ${ST[*]}"
exit $st
