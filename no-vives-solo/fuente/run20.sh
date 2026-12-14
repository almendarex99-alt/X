#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
N=$(python3 -c "import math;print(math.ceil(636.82*25))"); P=4; S=$(( (N+P-1)/P ))
rm -f s20_part*.mp4
for i in 0 1 2 3; do a=$((i*S)); b=$(( (i+1)*S )); [ $b -gt $N ] && b=$N; node frames_s20p.js $a $b s20_part$i.mp4 > s20_part$i.log 2>&1 & done
wait
printf "file 's20_part0.mp4'\nfile 's20_part1.mp4'\nfile 's20_part2.mp4'\nfile 's20_part3.mp4'\n" > s20_parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i s20_parts.txt -c copy s20_raw.mp4 && ffprobe -v error -show_entries format=duration -of csv=p=0 s20_raw.mp4 && grep -h ERR s20_part*.log | sort | uniq -c | head
echo RENDER_DONE
