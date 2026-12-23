#!/bin/bash
# tempo.sh <outdir> <tempo> clip1.wav clip2.wav ... : sped-up copies (e.g. 1.05-1.12) to bring D near 40 s without new Speko takes; prints the new paths in order
o=$1; tp=$2; shift 2; mkdir -p $o; i=0
for f in "$@"; do i=$((i+1)); g=$o/c$(printf %02d $i).wav; ffmpeg -y -v error -i "$f" -filter:a atempo=$tp -ar 24000 -ac 1 $g; echo $g; done
