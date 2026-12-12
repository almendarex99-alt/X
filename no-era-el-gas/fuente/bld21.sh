#!/bin/bash
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
cat s21_head.js rig_nb.js s12_util.js s12_light.js s19_sk.js s12_cast0.js s21_feed.js s19_face.js s21_set.js s16_insbase.js s20_fig.js $( [ -f s21_ins.js ] && echo s21_ins.js ) s21_main.js $( [ -f s21_snd.js ] && echo s21_snd.js ) > s21.js && node --check s21.js
