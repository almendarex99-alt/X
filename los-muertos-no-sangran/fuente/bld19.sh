#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s19_head.js rig_nb.js s12_util.js s12_light.js s19_sk.js s12_cast0.js s14_feed.js s19_face.js s19_morg.js s16_insbase.js $( [ -f s19_ins.js ] && echo s19_ins.js ) s19_main.js $( [ -f s19_snd.js ] && echo s19_snd.js ) > s19.js && node --check s19.js
