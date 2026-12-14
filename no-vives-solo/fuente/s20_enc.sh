#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
FG="[0:v]fps=25,scale=1920:1080,setsar=1,format=yuv420p[a];[1:a]aresample=48000,aformat=channel_layouts=stereo[aa];[2:v]fps=25,scale=1920:1080,setsar=1,format=yuv420p[b];[2:a]aresample=48000,aformat=channel_layouts=stereo[bb];[a][aa][b][bb]concat=n=2:v=1:a=1[v][au]"
X="-c:v libx264 -preset slow -b:v 1020k -maxrate 2200k -bufsize 4000k -x264-params aq-mode=3:aq-strength=0.9 -pix_fmt yuv420p -c:a aac -b:a 128k"
ffmpeg -y -loglevel error -i s20_raw.mp4 -i s20_mix.wav -i endcard_h.mp4 -filter_complex "$FG" -map "[v]" -map "[au]" $X -pass 1 -passlogfile s20_2p -f mp4 /dev/null && \
ffmpeg -y -loglevel error -i s20_raw.mp4 -i s20_mix.wav -i endcard_h.mp4 -filter_complex "$FG" -map "[v]" -map "[au]" $X -pass 2 -passlogfile s20_2p -movflags +faststart s20_final.mp4 && echo ENCODED
