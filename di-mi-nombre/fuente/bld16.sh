#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s16_head.js rig_nb.js s12_util.js s12_light.js s12_sk.js s12_cast0.js s14_feed.js s16_nave.js s16_cast.js s16_world.js s16_ofi.js s16_insbase.js s16_ins.js s16_main.js $( [ -f s16_snd.js ] && echo s16_snd.js ) > s16.js && node --check s16.js
