#!/bin/bash
# Render one lesson on whichever Mac has a free render lock first: the second Mac (more cores) when both are free.
# usage: bash redo/pipeline/anyrender.sh LID [ARGS ...]   (run it from the worktree root; ARGS go to lesson.py render)
# Without it, every session queues on the second Mac's one render lock while this Mac's render lock sits idle.
# The check is a quick probe (lockf -k -t 0); lesson.py still takes the real lock, so a lost race only means a wait.
# AFZ_LOCAL=1 renders here only (the second Mac is off).
set -uo pipefail
L=${1:-}; shift || true
[[ $L =~ ^(w[0-9]{2}(d[0-9]+|s)?|pyd[0-9]+)$ ]] || { echo "usage: anyrender.sh LID [ARGS ...]  (bad lesson id: '$L')"; exit 2; }
R=$(git rev-parse --show-toplevel) || exit 2; cd "$R" || exit 2
# an older lesson.py ignores --only and --styles and renders every video in both styles: stop instead
case " $* " in *" --only="*|*" --styles="*)
  grep -q '^def picked' redo/pipeline/lesson.py || { echo "[anyrender] this worktree's lesson.py has no --only or --styles. Take main's copy first (check git diff for your own changes):"
    echo "  git show redo/w01d4-sample:redo/pipeline/lesson.py > redo/pipeline/lesson.py"; exit 2; };;
esac
H=${AFZ_REMOTE:-mac2}
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=10)
LK='~/.cache/afz-redo/render.lock'
local_free() { mkdir -p ~/.cache/afz-redo; lockf -k -s -t 0 ~/.cache/afz-redo/render.lock true; }
remote_free() { "${SSH[@]}" "$H" "mkdir -p ~/.cache/afz-redo && lockf -k -s -t 0 $LK true"; }
run_local() {
  echo "[anyrender] $L: render on this Mac"
  export PATH=/opt/homebrew/bin:/Library/TeX/texbin:$PATH HF_HUB_OFFLINE=1
  exec ~/voice-samples/.venv/bin/python redo/pipeline/lesson.py "$L" render "$@"
}
run_remote() { echo "[anyrender] $L: render on $H"; exec bash redo/pipeline/remote.sh "$L" render "$@"; }
[ "${AFZ_LOCAL:-0}" = 1 ] && run_local "$@"
told=0
while :; do
  remote_free; rs=$?
  [ $rs = 0 ] && run_remote "$@"
  local_free && run_local "$@"
  [ $rs = 255 ] && { echo "[anyrender] $H is not reachable: waiting for this Mac's render lock"; run_local "$@"; }
  [ $told = 1 ] || { echo "[anyrender] $L: both render locks are busy, waiting"; told=1; }
  sleep 15
done
