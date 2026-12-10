#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s20_head.js rig_nb.js s12_util.js s12_light.js s19_sk.js s12_cast0.js s20_feed.js s19_face.js s20_set.js s16_insbase.js s20_fig.js s20_ins.js s20_main.js $( [ -f s20_snd.js ] && echo s20_snd.js ) > s20.js && node --check s20.js
