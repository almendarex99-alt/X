#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s9_head.js rig_nb.js s9_sk.js s9_morgue.js s9_cast.js s9_feed.js s9_office.js s9_ins.js s9_main.js s9_snd.js > s9.js && node --check s9.js
