#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s24_head.js rig_nb.js s12_util.js s12_light.js s19_sk.js s12_cast0.js s24_feed.js s19_face.js s16_insbase.js s24_set.js s20_fig.js s24_dance.js s24_face.js $( [ -f s24_ins.js ] && echo s24_ins.js ) s24_main.js $( [ -f s24_snd.js ] && echo s24_snd.js ) > s24.js && node --check s24.js
