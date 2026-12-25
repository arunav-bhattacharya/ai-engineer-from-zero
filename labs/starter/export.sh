#!/usr/bin/env bash
# starter/export.sh: write the learner starter to a new folder outside this repo.
#
#   labs/starter/export.sh OUT_DIR [--ref REF] [--git]
#
# It copies only the files in starter/FILES and starter/overlay/, as they are
# in commit REF (default HEAD). Files that are not committed never go out.
# It refuses solutions, lesson scripts, media, keys and local data.
# --git makes a new repo in OUT_DIR with one commit on main (no course history).
# It publishes nothing. Publication needs the owner's approval.
set -euo pipefail

usage() { echo "usage: $0 OUT_DIR [--ref REF] [--git]" >&2; exit 2; }
[ $# -ge 1 ] || usage
OUT="$1"; shift
REF=HEAD; MAKE_GIT=0
while [ $# -gt 0 ]; do
  case "$1" in
    --ref) [ $# -ge 2 ] || usage; REF="$2"; shift 2 ;;
    --git) MAKE_GIT=1; shift ;;
    *) usage ;;
  esac
done

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(git -C "$HERE" rev-parse --show-toplevel)"
git -C "$ROOT" rev-parse --verify -q "$REF^{commit}" >/dev/null || { echo "FAIL: no commit $REF" >&2; exit 1; }

# The output folder must be new or empty, and outside the repo.
mkdir -p "$OUT"
OUT="$(cd "$OUT" && pwd -P)"
case "$OUT/" in "$(cd "$ROOT" && pwd -P)/"*) echo "FAIL: $OUT is inside the repo" >&2; exit 1 ;; esac
[ -z "$(ls -A "$OUT")" ] || { echo "FAIL: $OUT is not empty" >&2; exit 1; }

# A path that matches this pattern never goes into the starter.
FORBIDDEN='(^|/)(solutions?|\.git|\.venv|helper|recorded)(/|$)|(^|/)\.env$|(^|/)\.envrc$|\.(pem|key|db|sqlite3|mp3|mp4|wav|png|jpg|gguf|safetensors)$'

copy() {   # copy SOURCE (a path at REF) to DESTINATION in OUT
  local src="$1" dst="$2"
  if printf '%s\n%s\n' "$src" "$dst" | grep -Eq "$FORBIDDEN"; then
    echo "FAIL: $src is a forbidden path (solutions, media, keys or local data)" >&2; exit 1
  fi
  git -C "$ROOT" cat-file -e "$REF:$src" 2>/dev/null || { echo "FAIL: $src is not in $REF" >&2; exit 1; }
  mkdir -p "$(dirname "$OUT/$dst")"
  git -C "$ROOT" show "$REF:$src" > "$OUT/$dst"
}

count=0
while read -r src dst _; do
  case "$src" in ''|'#'*) continue ;; esac
  copy "labs/$src" "${dst:-$src}"; count=$((count + 1))
done < <(git -C "$ROOT" show "$REF:labs/starter/FILES")

while read -r rel; do
  copy "labs/starter/overlay/$rel" "$rel"; count=$((count + 1))
done < <(git -C "$ROOT" ls-tree -r --name-only "$REF:labs/starter/overlay")

[ ! -f "$OUT/doctor.py" ] || chmod +x "$OUT/doctor.py"
echo "wrote $count files to $OUT from $(git -C "$ROOT" rev-parse --short "$REF")"

if [ "$MAKE_GIT" = 1 ]; then
  git -C "$OUT" init -q -b main
  git -C "$OUT" add -A
  git -C "$OUT" -c user.name=starter -c user.email=starter@example.invalid commit -q -m "starter"
  echo "new repo in $OUT: one commit on main"
fi
