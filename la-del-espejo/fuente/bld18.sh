#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s18_head.js rig_nb.js s12_util.js s12_light.js s12_sk.js s12_cast0.js s14_feed.js s18_face.js s18_bath.js s16_insbase.js $( [ -f s18_ins.js ] && echo s18_ins.js ) s18_main.js $( [ -f s18_snd.js ] && echo s18_snd.js ) > s18.js && node --check s18.js
