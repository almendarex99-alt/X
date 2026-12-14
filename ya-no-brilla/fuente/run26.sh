#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
N=$(python3 -c "import math;print(math.ceil(93.63*30))"); P=4; S=$(( (N+P-1)/P ))
rm -f s26_part*.mp4
for i in 0 1 2 3; do a=$((i*S)); b=$(( (i+1)*S )); [ $b -gt $N ] && b=$N; node frames_s26p.js $a $b s26_part$i.mp4 > s26_part$i.log 2>&1 & done
wait
printf "file 's26_part0.mp4'\nfile 's26_part1.mp4'\nfile 's26_part2.mp4'\nfile 's26_part3.mp4'\n" > s26_parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i s26_parts.txt -c copy s26_raw.mp4 && ffprobe -v error -show_entries format=duration -of csv=p=0 s26_raw.mp4 && grep -h ERR s26_part*.log | sort | uniq -c | head
echo RENDER_DONE
