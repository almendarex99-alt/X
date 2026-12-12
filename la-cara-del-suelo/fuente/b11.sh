#!/bin/bash
# b8.sh "t1,t2,..." [cols] -> s11_sheet.jpg (y fotogramas sueltos s11_p_T.jpg)
cd /tmp/claude-0/-home-user-X/841d1da9-cda0-50db-b713-e6aff5017506/scratchpad/eng
TS="$1"; C=${2:-6}
node frames_x5.js preview s11 "$TS" 2>&1 | grep -E "ERR|rror" | head -5
python3 -I -c "
from PIL import Image
ts='$TS'.split(',');C=$C
R=(len(ts)+C-1)//C
s=Image.new('RGB',(270*C,480*R))
for i,t in enumerate(ts):
  v=float(t);t2=str(int(v)) if v==int(v) else t
  s.paste(Image.open(f's11_p_{t2}.jpg').resize((270,480)),((i%C)*270,(i//C)*480))
s.save('s11_sheet.jpg',quality=85)"
