#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s12_head.js rig_nb.js s12_util.js s12_light.js s12_sk.js s12_cast0.js s12_cast.js s12_hall.js s12_bed.js s12_feed.js s12_ins.js s12_main.js $( [ -f s12_snd.js ] && echo s12_snd.js ) > s12.js && node --check s12.js
