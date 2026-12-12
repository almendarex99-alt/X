# voces: r = locutora de la emisora (onda corta), w = vecina tras la puerta, m = mi propia voz grabada y devuelta por la radio
import json,os,shutil,subprocess
d=os.path.dirname(os.path.abspath(__file__));L=json.load(open(os.path.join(d,'lines.json')))
F={'r':'asetrate=22050*1.2,aresample=22050,atempo=0.8333,highpass=f=420,lowpass=f=2900,tremolo=f=0.7:d=0.25,acompressor=threshold=-24dB:ratio=4,aecho=0.7:0.5:70:0.22,volume=1.5',
   'w':'asetrate=22050*1.16,aresample=22050,atempo=0.862,highpass=f=200,lowpass=f=1700,aecho=0.7:0.6:40|90:0.3|0.2,volume=1.6',
   'm':'highpass=f=350,lowpass=f=3000,tremolo=f=0.5:d=0.2,aecho=0.8:0.6:90:0.3,acompressor=threshold=-24dB:ratio=4,volume=1.5'}
for i,l in enumerate(L):
    v=l['voice']
    if v=='n':continue
    p=os.path.join(d,'voz',f'{i:02d}.wav');o=p[:-4]+'_orig.wav'
    if not os.path.exists(o):shutil.copy(p,o)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',o,'-af',F[v],p],check=True);print('fx',i,v)
