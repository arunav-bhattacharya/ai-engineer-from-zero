#!/bin/bash
# Run one speech (ASR) check under one of N slots, shared by every session on this Mac.
# usage: bash redo/pipeline/asrslot.sh N CMD [ARGS ...]
# Each faster-whisper check uses 4 threads. Eleven at once on a 12-core Mac made each one 3 to 4 times slower,
# so the checks take a slot (lock files ~/.cache/afz-redo/asr-1.lock ... asr-N.lock) and the rest wait.
# Use N=2 on this Mac (it also voices, renders and builds); rcheck.sh uses N=3 on the second Mac.
# A command that itself exits 75 (EX_TEMPFAIL) would be read as "slot busy" and run again.
n=${1:?usage: asrslot.sh N CMD [ARGS ...]}; shift
[ $# -gt 0 ] || { echo "usage: asrslot.sh N CMD [ARGS ...]"; exit 2; }
d=~/.cache/afz-redo; mkdir -p "$d"; told=0
while :; do
  for i in $(seq 1 "$n"); do
    lockf -k -s -t 0 "$d/asr-$i.lock" "$@"; rc=$?
    [ "$rc" = 75 ] || exit "$rc"
  done
  [ $told = 1 ] || { echo "  waiting for an ASR slot ($n in use)" >&2; told=1; }
  sleep 3
done
