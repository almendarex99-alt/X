#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s17_head.js rig_nb.js s12_util.js s12_light.js s12_sk.js s12_cast0.js s14_feed.js s17_face.js s17_room.js s17_world.js $( [ -f s17_salon.js ] && echo s17_salon.js ) s16_insbase.js $( [ -f s17_ins.js ] && echo s17_ins.js ) s17_main.js $( [ -f s17_snd.js ] && echo s17_snd.js ) > s17.js && node --check s17.js
