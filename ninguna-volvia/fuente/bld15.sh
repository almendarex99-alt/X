#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s15_head.js rig_nb.js s12_util.js s12_light.js s12_sk.js s12_cast0.js s14_feed.js $(ls s15_cast.js s15_ext.js s15_hall.js s15_ins.js 2>/dev/null) s15_main.js $( [ -f s15_snd.js ] && echo s15_snd.js ) > s15.js && node --check s15.js
