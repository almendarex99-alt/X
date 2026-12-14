#!/bin/bash
# Video largo "No bajes": render en 4 tramos paralelos, sonido, mezcla, cierre del canal y codificación en dos pasadas (<100 MB).
set -e; cd "$(dirname "$0")"; S=..; V=nb; N=18132
for i in 0 1 2 3; do a=$((i*4533)); b=$(((i+1)*4533)); [ $i -eq 3 ] && b=$N; node frames_nbp.js $a $b ${V}_seg$i.mp4 & done; wait
printf "file '%s'\n" ${V}_seg0.mp4 ${V}_seg1.mp4 ${V}_seg2.mp4 ${V}_seg3.mp4 > ${V}_segs.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i ${V}_segs.txt -c copy ${V}_raw.mp4
node frames_nb.js cover $V ${V}_portada.png
python3 -I audio_bl.py $V
$S/kokoro/venv/bin/python -I $S/place.py w/$V/place.json w/$V/voz ${V}_vtrack.wav 604.39
ffmpeg -y -loglevel error -i ${V}_vtrack.wav -af "highpass=f=80,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=3,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,aecho=0.8:0.7:45|75:0.10|0.06,loudnorm=I=-19:TP=-3:LRA=9" -ar 48000 -ac 2 ${V}_vproc.wav
ffmpeg -y -loglevel error -i ${V}_sfx.wav -af "loudnorm=I=-16:TP=-2:LRA=14" -ar 48000 ${V}_sfxn.wav
ffmpeg -y -loglevel error -i ${V}_sfxn.wav -i ${V}_vproc.wav -filter_complex "[0:a][1:a]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.5:level=false:attack=1:release=60,aresample=48000" -t 604.39 ${V}_mix.wav
# vídeo + audio + cierre horizontal del canal, en dos pasadas
ffmpeg -y -loglevel error -i ${V}_raw.mp4 -i ${V}_mix.wav -i endcard_h.mp4 -filter_complex "[0:v]hqdn3d=1.5:1.5:3:3,fps=30,format=yuv420p[a];[2:v]fps=30,scale=1920:1080,setsar=1,format=yuv420p[b];[1:a]aformat=channel_layouts=stereo[aa];[2:a]aresample=48000,aformat=channel_layouts=stereo[bb];[a][aa][b][bb]concat=n=2:v=1:a=1[v][au]" -map "[v]" -map "[au]" -c:v libx264 -preset slow -b:v 1100k -pass 1 -passlogfile ${V}_2p -an -f null /dev/null
ffmpeg -y -loglevel error -i ${V}_raw.mp4 -i ${V}_mix.wav -i endcard_h.mp4 -filter_complex "[0:v]hqdn3d=1.5:1.5:3:3,fps=30,format=yuv420p[a];[2:v]fps=30,scale=1920:1080,setsar=1,format=yuv420p[b];[1:a]aformat=channel_layouts=stereo[aa];[2:a]aresample=48000,aformat=channel_layouts=stereo[bb];[a][aa][b][bb]concat=n=2:v=1:a=1[v][au]" -map "[v]" -map "[au]" -c:v libx264 -preset slow -b:v 1100k -pass 2 -passlogfile ${V}_2p -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ${V}_final.mp4
echo "$(ffprobe -v error -show_entries format=duration -of csv=p=0 ${V}_final.mp4)s $(du -m ${V}_final.mp4 | cut -f1)MB"
