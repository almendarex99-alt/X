#!/bin/bash
set -e; cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng; S=..; V=s19
python3 -I audio_bl.py $V
DUR=$(python3 -c "import json;print(json.loads(open('${V}_tl.js').read()[9:-1])['dur'])")
$S/kokoro/venv/bin/python -I $S/place.py w/$V/place.json w/$V/voz ${V}_vtrack.wav $DUR | grep TARDE || true
ffmpeg -y -loglevel error -i ${V}_vtrack.wav -af "highpass=f=80,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=3,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,aecho=0.8:0.7:45|75:0.10|0.06,loudnorm=I=-19:TP=-3:LRA=9" -ar 48000 -ac 2 ${V}_vproc.wav
ffmpeg -y -loglevel error -i ${V}_sfx.wav -af "acompressor=threshold=-26dB:ratio=2.5:attack=8:release=300:makeup=2,loudnorm=I=-16:TP=-2:LRA=12" -ar 48000 ${V}_sfxn.wav
ffmpeg -y -loglevel error -i ${V}_sfxn.wav -i ${V}_vproc.wav -filter_complex "[0:a][1:a]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.5:level=false:attack=1:release=60,aresample=48000[a]" -map "[a]" -ar 48000 -ac 2 ${V}_mix.wav
ffmpeg -hide_banner -i ${V}_mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I|Peak):' | tail -2
ffprobe -v error -show_entries format=duration -of csv=p=0 ${V}_mix.wav
