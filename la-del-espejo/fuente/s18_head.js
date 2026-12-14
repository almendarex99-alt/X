// S18 · "LA DEL ESPEJO" · Nº 5/100 — short vertical de terror ANALÓGICO SIN SANGRE (tipo C de la rotación): una cinta de vídeo casera
// (videocámara de 1998 en un trípode), un baño de un piso, de noche. Lucía, de 14 años, se sienta en un taburete frente al espejo con
// una lamparita detrás para un trabajo de clase; su hermano (el narrador) lo graba.
// Hecho real de partida: la «ilusión de la cara extraña en el espejo» (Giovanni Caputo, Universidad de Urbino, revista Perception, 2010):
// 50 adultos jóvenes se miraron 10 minutos en un espejo con muy poca luz; a menos de un minuto empezaban a ver cosas; el 66 % vio su
// cara muy deformada, el 48 % seres fantásticos o monstruosos, el 28 % una persona desconocida, el 18 % la cara de un padre o una
// madre (10 % fallecidos, 8 % vivos) y el 18 % la cara de un animal. El resto (Lucía, la cinta, el cambio) es ficción.
window.CINE=1;window.GRADE='rgba(150,140,120,.03)';window.COVER_TEXT=['LA DEL','*ESPEJO*'];window.COVER_TAG='Nº 5/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600)%24)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
const ABS=(day,s)=>day*86400+s;
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
const S0E=sec(0,0,0,0);
// ================== LA CINTA ==================
// Una sola grabación seguida, el 14-03-1998. El contador de la cinta (minutos del experimento) y la hora de la videocámara.
// c0 = contador en u = 0 (u = segundos desde el inicio de la línea). La luz grande se apaga en setup u = SET_OFF: ahí empieza el minuto 0.
const SET_OFF=6.5,CLK0=hms(22,31,4);
const TAPE={hook:9*60+2,setup:.5,min3:3*60+4,min6:6*60+3,min9:9*60+14};
TAPE.turn=TAPE.min9+(LT(7)-LT(6));TAPE.dark=TAPE.turn+(LT(8)-LT(7));TAPE.knock=TAPE.dark+(LT(9)-LT(8));TAPE.light=TAPE.knock+(LT(10)-LT(9));
TAPE.twist=9*60+55.5;TAPE.inside=TAPE.twist+(LT(13)-LT(12))+14;TAPE.end=TAPE.inside+(LT(14)-LT(13));
const tapeAt=(mo,u)=>TAPE[mo]+u;
const cntStr=s=>{s=Math.max(0,s);return `${Math.floor(s/3600)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`};
const clkStr=s=>{const c=CLK0+s;return `${pad2(Math.floor(c/3600)%24)}:${pad2(Math.floor(c/60)%60)}`};
