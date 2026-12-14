#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s14_head.js rig_nb.js s12_util.js s12_light.js s12_sk.js s12_cast0.js s14_cast.js s14_doll.js s14_feed.js s14_sala.js s14_gar.js s14_ins.js s14_main.js $( [ -f s14_snd.js ] && echo s14_snd.js ) > s14.js && node --check s14.js
