// S12 · "SONÁMBULO" — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche) en un piso de
// Madrid, marzo de 1999: CAM 1 en el recibidor (mira por el pasillo hacia la puerta de casa) y CAM 2 en el dormitorio.
// Hecho real de partida: Kenneth Parks (Toronto, 24-05-1987) se levantó dormido, condujo unos 23 km hasta casa de sus suegros, mató a su
// suegra e hirió a su suegro; no recordaba nada; el jurado lo absolvió (1988) y el Supremo de Canadá lo confirmó (1992). El resto es ficción.
// Consecuencias: cada vuelta deja huellas de barro (se quedan en el suelo); la puerta que se deja abierta se queda abierta; la llave se queda
// en el cajón; la campanilla se queda en el picaporte; el que entra deja huellas en el pasillo y en el dormitorio; por la mañana él tiene
// los pies llenos de barro y las sábanas manchadas.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['EL QUE ENTRA','*TAMBIÉN SOY YO*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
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
const WT=(i,s)=>LT(i)+s;
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600)%24)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// ================== LOS MOMENTOS ==================
// Cada plano enseña un momento con su cámara, su fecha, su hora de grabador (s0 = hora en u = 0) y su luz.
const FLASH={};
const DAYS={
  set2:{date:'12-03-1999',s0:hms(23,48,10),mode:'lit',cam:2},  set1:{date:'12-03-1999',s0:hms(23,51,2),mode:'lit',cam:1},
  n1:{date:'13-03-1999',s0:hms(3,12,0)-1.3,mode:'ir',cam:2},   n1h:{date:'13-03-1999',s0:hms(3,13,41),mode:'ir',cam:1},
  n1b:{date:'13-03-1999',s0:hms(4,40,17),mode:'ir',cam:1},     lock:{date:'13-03-1999',s0:hms(23,6,44),mode:'lit',cam:1},
  n2:{date:'14-03-1999',s0:hms(3,13,20),mode:'ir',cam:1},      n3s:{date:'15-03-1999',s0:hms(3,12,10),mode:'ir',cam:2},
  n3h:{date:'15-03-1999',s0:hms(4,40,2),mode:'ir',cam:1},      n3b:{date:'15-03-1999',s0:0,mode:'ir',cam:2},
  mw:{date:'15-03-1999',s0:hms(8,1,14),mode:'day',cam:2},      md:{date:'15-03-1999',s0:hms(8,3,27),mode:'day',cam:1},
  mp:{date:'15-03-1999',s0:hms(8,5,12),mode:'day',cam:1},      mf:{date:'15-03-1999',s0:hms(8,6,2),mode:'day',cam:2}};
// ---- tiempos de cada plano (u = segundos desde que empieza ese momento) ----
const T_SET1=WT(4,2.2),T_N1=WT(4,3.4);                   // «y otra en la entrada» / «La primera noche…»
const N1_UP=1.33;                                         // «me levanté»: se incorpora de golpe
const T_N1H=WT(5,.96);                                    // «Abrí la puerta de casa»: la puerta de casa
const H1_OPEN=.55,H1_OUT=1.5;                             // abre (u) / sale
const B1_IN=.45;                                          // vuelve: aparece en la puerta (u)
const LK_TURN=[.62,.98],LK_DRAW=[1.85,2.05,2.2,2.38,2.6],LK_BELL=[3.35,4.5];   // giros de llave / cajón: abre, suelta, cierra / campanilla
const N2_AT=1.75,N2_RATTLE=[1.95,2.4],N2_LAPSE=2.8,N2_X=1200;                   // llega a la puerta / la sacude / cámara rápida
const S3_LAPSE=1.3,S3_END=hms(4,39,31);                                         // la noche durmiendo (cámara rápida hasta las 04:39)
const H3_RING=1.32,H3_KEY=[2.85,3.55],H3_HANDLE=4.25,H3_OPEN=[4.45,5.6],H3_IN=5.25;   // campanilla, dos vueltas de llave, picaporte, abre, entra
const T_MD=WT(11,1.95);                                   // «La llave seguía en el cajón»: corte a la mañana
const U3B=t=>t-LT(12);                                    // el dormitorio, 04:40: u = 0 al empezar la línea 12 (y el gancho igual)
DAYS.n3b.s0=DAYS.n3h.s0+(LT(12)-LT(10));
const B3_OPEN=[.1,1.0],B3_WALK=[.75,2.2],B3_GO=4.85,B3_LEAN=[5.85,6.75],B3_LOOK=[6.8,7.15],B3_CUT=WT(13,2.55)-LT(12);
const HOOK_END=LE(0),HK_J=5.6,HK_TO=6.72;   // el gancho salta (con corte) al momento en que mira a la cámara
const W_UP=[.3,1.25],W_JUMP=1.25,W_JUMPS=38;              // la mañana: se despierta, se incorpora; salto de grabación al borde de la cama
const T_MP=WT(15,.0),T_MF=WT(15,1.95);                    // el pasillo con las huellas / el dormitorio, el final
const F_BELL=.9,F_LOOK=[1.0,1.45],F_HANDLE=[1.55,2.0],F_CRACK=[1.95,2.6],F_STATIC=2.85;   // (u del final) campanilla en el pasillo, gira la cabeza, el picaporte baja, se abre una rendija, estática
