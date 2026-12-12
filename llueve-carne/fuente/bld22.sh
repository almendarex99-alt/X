#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s22_head.js rig_nb.js s12_util.js s12_light.js s19_sk.js s12_cast0.js s22_feed.js s19_face.js s22_set.js s22_gore.js s16_insbase.js s20_fig.js $( [ -f s22_ins.js ] && echo s22_ins.js ) s22_main.js $( [ -f s22_snd.js ] && echo s22_snd.js ) > s22.js && node --check s22.js
