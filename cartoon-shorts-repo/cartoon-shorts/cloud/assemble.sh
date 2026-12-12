#!/usr/bin/env bash
# Mux a silent video with the raw mix, loudness-normalise, QA.   bash assemble.sh silent.mp4 mix_raw.wav out.mp4
set -euo pipefail
V="${1:?silent video}"; A="${2:?mix_raw.wav}"; O="${3:?out.mp4}"
ffmpeg -v error -y -i "$A" -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 2 "${O%.mp4}.audio.wav"
ffmpeg -v error -y -i "$V" -i "${O%.mp4}.audio.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
rm -f "${O%.mp4}.audio.wav"
ffprobe -v error -show_entries format=duration -show_entries stream=width,height,r_frame_rate -of compact "$O"
echo "--- QA (empty = no black/frozen spans)"
ffmpeg -i "$O" -vf "freezedetect=n=0.0005:d=0.4,blackdetect=d=0.05" -an -f null - 2>&1 | grep -E "freeze_start|black_start" || true
ffmpeg -i "$O" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 || true
