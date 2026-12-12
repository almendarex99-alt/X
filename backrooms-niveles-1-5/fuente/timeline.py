# Línea de tiempo del video largo de Backrooms (niveles 1-5) a partir de la voz real
import json,wave,os
d=os.path.dirname(os.path.abspath(__file__));L=json.load(open(os.path.join(d,'lines.json')))
t=1.4;out=[]
for i,l in enumerate(L):
    with wave.open(os.path.join(d,'voz',f'{i:02d}.wav')) as w: dur=w.getnframes()/w.getframerate()
    if i:
        p=L[i-1];g=.5
        if l['scene']!=p['scene']:g=.95
        if l['scene'].startswith('chapter'):g=2.0
        if p['scene'].startswith('chapter'):g=1.3
        if l['fx']=='stinger':g+=.9
        t+=g
    out.append(dict(i=i,t=round(t,3),dur=round(dur,3),scene=l['scene'],label=l['label'],text=l['text'],fx=l['fx']));t+=dur
for i,o in enumerate(out): o['end']=out[i+1]['t'] if i+1<len(out) else round(t+7,3)
DUR=round(t+7,2)
json.dump({'dur':DUR,'lines':out},open(os.path.join(d,'timeline.json'),'w'),ensure_ascii=False)
open(os.path.join(d,'..','..','bl_tl.js'),'w').write('const TL='+json.dumps({'dur':DUR,'lines':out},ensure_ascii=False)+';')
json.dump([{'t':o['t'],'end':o['end'],'text':o['text']} for o in out],open(os.path.join(d,'place.json'),'w'),ensure_ascii=False)
def ts(x):h=int(x//3600);m=int(x%3600//60);s=x%60;return f'{h:02d}:{m:02d}:{int(s):02d},{int((s%1)*1000):03d}'
with open(os.path.join(d,'bl.srt'),'w',encoding='utf8') as f:
    for k,o in enumerate(out,1):f.write(f"{k}\n{ts(o['t'])} --> {ts(o['t']+o['dur'])}\n{o['text']}\n\n")
names={'1':'Zona Habitable','2':'Pasillos de Servicio Abandonados','3':'Estación Eléctrica','4':'Oficina Abandonada','5':'Hotel del Terror'}
ch=[('0:00','Intro: el Nivel 0')]
for o in out:
    if o['scene'].startswith('chapter:'):
        n=o['scene'].split(':')[1];s=int(o['t']-1.0);ch.append((f'{s//60}:{s%60:02d}',f'Nivel {n}: {names[n]}'))
    if o['scene']=='outro':s=int(o['t']-.5);ch.append((f'{s//60}:{s%60:02d}','Fin de la cinta y créditos'))
open(os.path.join(d,'capitulos.txt'),'w').write('\n'.join(f'{a} {b}' for a,b in ch)+'\n')
print('DUR',DUR,'s =',round(DUR/60,2),'min');print(open(os.path.join(d,'capitulos.txt')).read())
