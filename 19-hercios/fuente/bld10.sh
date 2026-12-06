#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s10_head.js rig_nb.js s10_util.js s10_sk.js s10_cast.js s10_taller.js s10_feed.js s10_office.js s10_ins.js s10_main.js $( [ -f s10_snd.js ] && echo s10_snd.js ) > s10.js && node --check s10.js
