#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s11_head.js rig_nb.js s11_util.js s11_sk.js s11_cast.js s11_kitchen.js s11_kact.js s11_bed.js s11_feed.js s11_ins.js s11_main.js $( [ -f s11_snd.js ] && echo s11_snd.js ) > s11.js && node --check s11.js
