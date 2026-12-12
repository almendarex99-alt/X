#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
FG="[0:v]fps=30,scale=1080:1920,setsar=1,format=yuv420p[a];[1:a]aresample=48000,aformat=channel_layouts=stereo[aa];[2:v]fps=30,scale=1080:1920,setsar=1,format=yuv420p[b];[2:a]aresample=48000,aformat=channel_layouts=stereo[bb];[a][aa][b][bb]concat=n=2:v=1:a=1[v][au]"
ffmpeg -y -loglevel error -i s12_raw.mp4 -i s12_mix.wav -i endcard_v.mp4 -filter_complex "$FG" -map "[v]" -map "[au]" -c:v libx264 -preset medium -b:v 7400k -pass 1 -passlogfile s12_2p -pix_fmt yuv420p -c:a aac -b:a 192k -f mp4 /dev/null && \
ffmpeg -y -loglevel error -i s12_raw.mp4 -i s12_mix.wav -i endcard_v.mp4 -filter_complex "$FG" -map "[v]" -map "[au]" -c:v libx264 -preset medium -b:v 7400k -pass 2 -passlogfile s12_2p -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart s12_final.mp4 && echo ENCODED
