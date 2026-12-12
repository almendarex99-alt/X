#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s23_head.js rig_nb.js s12_util.js s12_light.js s19_sk.js s12_cast0.js s23_feed.js s19_face.js s23_set.js s16_insbase.js s20_fig.js s23_sheep.js s23_vamp.js s23_face.js $( [ -f s23_ins.js ] && echo s23_ins.js ) s23_main.js $( [ -f s23_snd.js ] && echo s23_snd.js ) > s23.js && node --check s23.js
