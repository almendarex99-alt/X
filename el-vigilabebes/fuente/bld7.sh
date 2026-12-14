#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s7_head.js rig_nb.js s7_sets.js s7_nur.js s7_hall.js s7_ins.js s7_env.js s7_main.js > s7.js && node --check s7.js
