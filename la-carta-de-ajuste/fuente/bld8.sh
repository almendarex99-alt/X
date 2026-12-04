#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s8_head.js rig_nb.js s8_room.js s8_chars.js s8_tv.js s8_main.js > s8.js && node --check s8.js
