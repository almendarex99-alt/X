#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s13_head.js rig_nb.js s12_util.js s12_light.js s12_sk.js s12_cast0.js s13_cast.js s13_env.js s13_chair.js s13_hall.js s13_liv.js s13_feed.js s13_ins.js s13_main.js $( [ -f s13_snd.js ] && echo s13_snd.js ) > s13.js && node --check s13.js
