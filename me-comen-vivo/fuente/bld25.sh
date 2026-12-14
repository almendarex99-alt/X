#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s25_head.js s25_feed.js s16_insbase.js s25_gore.js s25_shots.js $( [ -f s25_room.js ] && echo s25_room.js ) $( [ -f s25_ins.js ] && echo s25_ins.js ) s25_main.js $( [ -f s25_snd.js ] && echo s25_snd.js ) > s25.js && node --check s25.js
