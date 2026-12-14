#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s26_head.js s26_feed.js s16_insbase.js s26_shop.js s26_face.js s26_girl.js s26_shots.js $( [ -f s26_macro.js ] && echo s26_macro.js ) $( [ -f s26_ins.js ] && echo s26_ins.js ) s26_main.js $( [ -f s26_snd.js ] && echo s26_snd.js ) > s26.js && node --check s26.js
