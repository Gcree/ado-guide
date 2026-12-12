#!/bin/bash
# sheet.sh clip.mp4 t1 t2 ...
f=$1; shift; i=0; args=(); for t in "$@"; do ffmpeg -y -loglevel error -ss $t -i clips/$f.mp4 -frames:v 1 -vf "scale=270:480" /tmp/claude-501/s/498318857012/scratchpad/reel/clips/_s$i.png; args+=(-i clips/_s$i.png); i=$((i+1)); done
ffmpeg -y -loglevel error "${args[@]}" -filter_complex hstack=$i clips/sheet-$f.png
