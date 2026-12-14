// S10 · "19 HERCIOS" — short vertical de terror analógico: grabaciones de las cámaras de seguridad de una fábrica (marzo de 1998).
// Hecho real de partida: Vic Tandy (1998, "The Ghost in the Machine"): un extractor nuevo creaba en su laboratorio una onda de ~19 Hz;
// el infrasonido hace vibrar el globo ocular y se ven figuras grises por el rabillo del ojo; su florete, sujeto en un tornillo de banco, vibraba solo.
// El resto es ficción. Lo que se ve tiene su consecuencia: el extractor apagado se queda apagado (palanca en OFF, aspas quietas),
// la hoja de sierra deja de temblar cuando el extractor se para, y la figura está en todas las cintas, cada noche más cerca.
window.CINE=1;window.GRADE='rgba(150,160,170,.05)';window.COVER_TEXT=['19','*HERCIOS*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
const WT=(i,s)=>LT(i)+s;
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600))}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
// ================== LAS NOCHES ==================
// Cada plano enseña una noche (n) en su segundo del día (s). u = segundos desde la referencia de esa noche.
// n=1 02-03-1998 · n=2 03-03 · n=3 05-03 (el tornillo de banco) · n=5 control 05-03 (revisa las cintas) · n=6 esta noche, 06-03
const NIGHT={1:{date:'02-03-1998',s0:hms(1,42,5),t0:()=>LT(3)},2:{date:'03-03-1998',s0:hms(2,17,40),t0:()=>LT(4)},3:{date:'05-03-1998',s0:hms(3,12,20),t0:()=>LT(6)},
  5:{date:'05-03-1998',s0:hms(3,58,10),t0:()=>LT(8)},6:{date:'06-03-1998',s0:hms(2,53,30),t0:()=>LT(13)}};
const nU=(n,t)=>t-NIGHT[n].t0();                 // u de la noche n que se ve en el instante t del vídeo
// ---- noche 1 (línea 3): entra por la puerta del taller y alumbra el extractor nuevo ----
const N1_DOOR=.25,N1_IN=.75,N1_STOP=3.35,N1_FAN=WT(3,3.9)-LT(3);
// ---- noche 2 (líneas 4-5): la ronda, el frío en la nuca, se gira con la linterna ----
const N2_STOP=2.05,N2_NAPE=WT(4,2.05)-LT(4),N2_LOOK=WT(4,3.6)-LT(4),N2_TURN=WT(5,.1)-LT(4),N2_BACK=WT(5,2.55)-LT(4);
// ---- noche 3 (líneas 6-7 y el gancho): la hoja que tiembla, apaga el extractor ----
const N3_WALK=WT(7,-.55)-LT(6),N3_REACH=WT(7,.35)-LT(6),N3_OFF=WT(7,.62)-LT(6),N3_RELAX=WT(7,2.75)-LT(6);
// el gancho: la misma cinta de la noche 3, desde 2,2 s antes de la línea 6
const HOOK_U0=-2.2;
// ---- control, 05-03 (líneas 8-11): mete la cinta y la ve ----
const C5_TAPE=WT(8,.55)-LT(8),C5_IN=WT(8,1.1)-LT(8),C5_PLAY=WT(8,1.55)-LT(8);
// ---- esta noche (12-15) ----
const N6_WALK0=WT(13,.4)-LT(13),N6_WALK1=WT(13,3.25)-LT(13);     // la figura cruza desde la esquina hasta detrás de la silla
const N6_NAPE=WT(13,1.95)-LT(13);                                 // se toca la nuca
const N6_BTN=WT(14,.38)-LT(13);                                   // pulsa el botón del multiplexor: el monitor pasa a la cámara 3
const N6_BEND0=WT(15,.35)-LT(13),N6_BEND1=WT(15,2.9)-LT(13);      // se inclina hasta su oreja
const N6_LOOK=WT(15,4.05)-LT(13);                                 // gira la cabeza hacia la cámara
const N6_LOST=WT(15,6.0)-LT(13);                                  // se pierde la señal
// velocidad del extractor (vueltas/s): 4 aspas a 4,75 vueltas/s = 19 pasos de aspa por segundo
const FAN_RPS=4.75,FAN_TAU=2.1;
function fanOn(n,u){if(n===1||n===2)return true;if(n===3)return u<N3_OFF;return false}
function fanRPS(n,u){if(n===1||n===2)return FAN_RPS;if(n===3)return u<N3_OFF?FAN_RPS:FAN_RPS*Math.exp(-(u-N3_OFF)/FAN_TAU);return 0}
// ángulo de las aspas (vueltas): integral de la velocidad (se para poco a poco tras apagarlo)
function fanAng(n,u){const base={1:.13,2:.61,3:.37,6:.21}[n]||0;if(n===3&&u>N3_OFF)return base+FAN_RPS*N3_OFF+FAN_RPS*FAN_TAU*(1-Math.exp(-(u-N3_OFF)/FAN_TAU));if(n===6||n===5)return .21;return base+FAN_RPS*u}
// la hoja de sierra: amplitud de la vibración (sigue a la onda de 19 Hz; con el extractor parándose, cae con la velocidad al cuadrado)
function bladeAmp(n,u){if(n===1||n===2)return .55;if(n===3){if(u<N3_OFF)return 1;const r=fanRPS(n,u)/FAN_RPS;return r*r>.02?r*r:0}return 0}
