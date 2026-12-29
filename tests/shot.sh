#!/bin/sh
# Usage: tests/shot.sh <out.png> <width,height> <url-relative-to-tests> [virtual-ms]
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
P="$TEMP/rb-shot-$$-$RANDOM"
"$EDGE" --headless --disable-gpu --no-first-run --hide-scrollbars --user-data-dir="$P" --window-size="$2" --virtual-time-budget="${4:-1500}" --screenshot="$1" "file:///C:/Users/istine/esl-reward-board/tests/$3" >/dev/null 2>&1
rm -rf "$P"
