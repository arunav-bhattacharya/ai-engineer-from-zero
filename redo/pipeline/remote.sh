#!/bin/bash
# Run the heavy stages of one lesson on the second Mac, then bring the results back to this worktree.
# usage: redo/pipeline/remote.sh LID STAGE [STAGE ...] [--voices=algieba] [--jobs=8]
#   Stages that run there: jobs tts align audio stills render estills.
#   Run check, preview, stage and build here: preview and build read the other lessons' pages (the playlist).
# The second Mac is the ssh host "mac2" (set AFZ_REMOTE for another). Each worktree gets a mirror folder there,
# ~/afz-mirror/NAME. The sources go up; the lesson's .work/LID and redo/sample/LID come back, also after a failure.
# The second Mac has its own voice lock and render lock, so lessons from several sessions queue there, one at a time.
# Run one remote.sh per lesson at a time. Local-only work (.work/LID/stage, mq, index.html) is kept on the way back.
set -euo pipefail
L=${1:-}; shift || true
[[ $L =~ ^(w[0-9]{2}(d[0-9]+|s)?|pyd[0-9]+)(-concept)?$ ]] || { echo "usage: remote.sh LID STAGE [STAGE ...]  (bad lesson id: '$L')"; exit 2; }
[ $# -gt 0 ] || { echo "no stages given"; exit 2; }
args=(); jobs_set=0
for s in "$@"; do
  case $s in
    jobs|tts|align|audio|stills|render|estills|check) args+=("$s");;
    --jobs=*) args+=("$s"); jobs_set=1;;
    --*) args+=("$s");;
    *) echo "run '$s' here, not on the second Mac"; exit 2;;
  esac
done
[ $jobs_set = 1 ] || args+=("--jobs=8")   # the second Mac has 18 cores
H=${AFZ_REMOTE:-mac2}
R=$(git rev-parse --show-toplevel); NAME=$(basename "$R")
M="afz-mirror/$NAME"                       # under the remote home
MAIN=workspace/claude-code/ai-engineer-from-zero
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=15 -o ServerAliveInterval=30 -o ServerAliveCountMax=4)  # fail fast if mac2 is off the network
cd "$R"
# two runners from one worktree can start together: make the tools link only if it is not there, and let a loser of
# that race go on when the link now exists
PG=$L; [[ $L == *-concept ]] && PG=""   # a concept video slug has no page folder (redo/sample/LID-concept)
"${SSH[@]}" "$H" "mkdir -p '$M/.work/$L' ${PG:+'$M/redo/sample/$PG'} && { [ -L '$M/.tools' ] || ln -s ~/$MAIN/.tools '$M/.tools' 2>/dev/null || [ -L '$M/.tools' ]; }"
# up: whole source folders (so renamed or deleted files follow), the course file, and this lesson's work and page
rsync -a --delete -e "${SSH[*]}" redo/pipeline redo/content redo/videos redo/site "$H:$M/redo/"
rsync -a -e "${SSH[*]}" redo/course.json "$H:$M/redo/"
mkdir -p ".work/$L"
# guard: the next upload deletes on the second Mac what this worktree lacks. A fresh worktree has an empty .work/LID,
# so a plain upload wipes the takes there (hours of voicing). Count the takes it would delete first; stop if this
# worktree has no takes or more than 20 would go. AFZ_SYNC_FORCE=1 deletes them anyway.
if [ -z "${AFZ_SYNC_FORCE:-}" ]; then
  gone=$(rsync -a --delete --dry-run -i -e "${SSH[*]}" ".work/$L/" "$H:$M/.work/$L/" | grep -cE '^\*deleting +clips/.*\.wav$' || true)
  # no clips folder yet (a lesson not voiced here): 0 takes. Without the test, find fails, pipefail fails the $(...)
  # and set -e ended the script here with exit 0 and no message
  have=0; [ -d ".work/$L/clips" ] && have=$(find ".work/$L/clips" -name '*.wav' | wc -l | tr -d ' ')
  if [ "${gone:-0}" -gt 0 ] && { [ "$have" = 0 ] || [ "$gone" -gt 20 ]; }; then
    echo "remote.sh: the upload would delete $gone takes of $L on the second Mac ($have takes here). Stopped."
    echo "  copy them down first:  rsync -a \"$H:$M/.work/$L/clips/\" \".work/$L/clips/\""
    echo "  (a take from another worktree's mirror is under afz-mirror/OTHER/.work/$L/clips/)"
    echo "  or run again with AFZ_SYNC_FORCE=1 to delete them"
    exit 3
  fi
fi
rsync -a --delete -e "${SSH[*]}" ".work/$L/" "$H:$M/.work/$L/"
[ -d "redo/sample/$L" ] && rsync -a --delete -e "${SSH[*]}" "redo/sample/$L/" "$H:$M/redo/sample/$L/"
echo "[remote $H] lesson.py $L ${args[*]}"
st=0
"${SSH[@]}" "$H" "cd '$M' && export PATH=/opt/homebrew/bin:/Library/TeX/texbin:\$PATH HF_HUB_OFFLINE=1 ${AFZ_LOCK_NOWAIT:+AFZ_LOCK_NOWAIT=1} && ~/voice-samples/.venv/bin/python redo/pipeline/lesson.py $L ${args[*]}" || st=$?
# down: what the stages made; keep local-only work that the second Mac never has
[ -n "$PG" ] && mkdir -p "redo/sample/$L"
rsync -a --delete -e "${SSH[*]}" --filter='P /stage/' --filter='P /mq/' --filter='P /media.stub.json' "$H:$M/.work/$L/" ".work/$L/"
[ -z "$PG" ] || rsync -a --delete -e "${SSH[*]}" --exclude='/index.html' "$H:$M/redo/sample/$L/" "redo/sample/$L/"
[ $st = 0 ] && echo "[remote $H] done: $L ${args[*]}" || echo "[remote $H] FAILED ($st): $L ${args[*]}"
exit $st
