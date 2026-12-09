#!/bin/bash
# Run a speech (ASR) check of one lesson on the second Mac, so the checks of several sessions do not crowd this one.
# usage: bash redo/pipeline/rcheck.sh LID SCRIPT [ARGS ...]
#   SCRIPT: a pipeline check (redo/pipeline/joincheck.py, segaudit.py, ...) or your own .py from anywhere.
#   It runs from the root of a mirror of this worktree with the ASR venv and redo/pipeline on PYTHONPATH, so give
#   paths in ARGS relative to the worktree root (.work/LID/...), never absolute.
# Read-only: redo/pipeline, redo/content, this lesson's .work/LID and its page folder (without mp4 and jpg) go up to a
# mirror of their own, ~/afz-mirror/NAME-check (never the remote.sh mirror, which a running remote.sh may be using).
# Nothing comes back but the output and the exit status. Up to 3 checks run there at once; more wait for a slot.
# AFZ_LOCAL=1 runs the check here instead, under a slot of this Mac (2 at once).
# A worktree older than this file: run the main checkout's copy by its full path, from inside the worktree.
set -euo pipefail
L=${1:-}; S=${2:-}
[[ $L =~ ^(w[0-9]{2}(d[0-9]+|s)?|pyd[0-9]+)$ ]] || { echo "usage: rcheck.sh LID SCRIPT [ARGS ...]  (bad lesson id: '$L')"; exit 2; }
[ -f "$S" ] || { echo "no such script: '$S'"; exit 2; }
shift 2
HERE=$(cd "$(dirname "$0")" && pwd)
S=$(cd "$(dirname "$S")" && pwd)/$(basename "$S")
R=$(git rev-parse --show-toplevel); NAME=$(basename "$R"); cd "$R"
ASRPY=~/.cache/afz-redo/asr-venv/bin/python
if [ "${AFZ_LOCAL:-0}" = 1 ]; then
  export HF_HUB_OFFLINE=1 JC_THREADS=${JC_THREADS:-4} PYTHONPATH="redo/pipeline${PYTHONPATH:+:$PYTHONPATH}"
  exec bash "$HERE/asrslot.sh" 2 "$ASRPY" "$S" "$@"
fi
H=${AFZ_REMOTE:-mac2}; M="afz-mirror/$NAME-check"
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=15 -o ServerAliveInterval=30 -o ServerAliveCountMax=4)
"${SSH[@]}" "$H" "mkdir -p '$M/.work/$L' '$M/redo/sample/$L' '$M/.rcheck'"
rsync -a --delete -e "${SSH[*]}" redo/pipeline redo/content "$H:$M/redo/"
rsync -a -e "${SSH[*]}" "$HERE/asrslot.sh" "$S" "$H:$M/.rcheck/"
[ -d ".work/$L" ] && rsync -a --delete -e "${SSH[*]}" ".work/$L/" "$H:$M/.work/$L/"
[ -d "redo/sample/$L" ] && rsync -a --delete -e "${SSH[*]}" --exclude='*.mp4' --exclude='*.jpg' "redo/sample/$L/" "$H:$M/redo/sample/$L/"
q=$(printf ' %q' "$@")
case $S in "$R"/redo/pipeline/*) RS=redo/pipeline/$(basename "$S");; *) RS=.rcheck/$(basename "$S");; esac
echo "[rcheck $H] $(basename "$S") $L$q"
"${SSH[@]}" "$H" "cd '$M' && export PATH=/opt/homebrew/bin:\$PATH HF_HUB_OFFLINE=1 JC_THREADS=${JC_THREADS:-4} PYTHONPATH=redo/pipeline && bash .rcheck/asrslot.sh 3 ~/.cache/afz-redo/asr-venv/bin/python $RS$q"
