// S15 · "NINGUNA VOLVÍA" · Nº 2/100 — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche)
// en una casa aislada del Pirineo de Huesca, febrero de 2001: CAM 1 en la borda, mirando a la puerta de la casa (la nieve, la leñera,
// la chimenea) y CAM 2 en la entrada (la puerta, el llavero, la escalera empinada del desván y su trampilla).
// Hecho real de partida: Hinterkaifeck (Baviera, 1922). Días antes del crimen, el granjero contó que había huellas en la nieve que
// venían del bosque y ninguna volvía, que oía pasos en el desván y que le faltaba una llave; después alguien dio de comer a los
// animales y salía humo por la chimenea. El resto (Huesca, 2001, las cámaras) es ficción.
// Consecuencias que se quedan: las huellas se quedan en la nieve hasta que nieva otra vez; las huellas mojadas se secan en manchas;
// el llavero se queda sin las llaves; la manta y la lata se quedan en el suelo; la leñera tiene cada vez menos leña.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['NINGUNA','*VOLVÍA*'];window.COVER_TAG='Nº 2/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
const ABS=(day,s)=>day*86400+s;
// ================== LOS MOMENTOS ==================
// Cada plano enseña un momento con su cámara, su fecha, su hora de grabador (s0 = hora en u = 0) y su luz.
// day: el día del mes (2001); 2026 va aparte (day 900 = 08-12-2026, 901 = 09-12-2026)
const DAYS={
  hook:{date:'04-02-2001',day:4,s0:hms(3,20,0)-3.7,mode:'ir',cam:1},    night:{date:'04-02-2001',day:4,s0:hms(3,20,0)-1.8,mode:'ir',cam:1},
  set1:{date:'02-02-2001',day:2,s0:hms(16,32,10),mode:'bare',cam:1},     set2:{date:'02-02-2001',day:2,s0:hms(16,32,10)+5.85,mode:'lit',cam:2},
  own:{date:'03-02-2001',day:3,s0:hms(9,40,52),mode:'day',cam:1},
  inside:{date:'04-02-2001',day:4,s0:hms(3,20,18),mode:'ir',cam:2},
  keys:{date:'05-02-2001',day:5,s0:hms(9,12,40),mode:'day',cam:2},       guards:{date:'05-02-2001',day:5,s0:hms(12,41,5),mode:'day',cam:2},
  leave:{date:'05-02-2001',day:5,s0:hms(17,56,30),mode:'dusk',cam:1},
  climax:{date:'06-02-2001',day:6,s0:hms(3,19,57),mode:'ir',cam:2},
  morning:{date:'06-02-2001',day:6,s0:hms(8,43,12),mode:'day',cam:1},
  endDay:{date:'08-12-2026',day:900,s0:hms(13,12,40),mode:'day',cam:1}, endNight:{date:'09-12-2026',day:901,s0:hms(3,20,0)-4.7,mode:'ir',cam:1}};
// la hora del grabador (con avance rápido en algunos tramos: [u0,u1,velocidad])
const LAPSE={own:[[1.5,4.6,3]],leave:[[3.2,5.25,120]]};
function clockOf(mo,u){const D=DAYS[mo];let s=D.s0+u;(LAPSE[mo]||[]).forEach(([a,b,k])=>{if(u>a)s+=(Math.min(u,b)-a)*(k-1)});return s}
const lapseOf=(mo,u)=>{let r=null;(LAPSE[mo]||[]).forEach(([a,b,k])=>{if(u>a&&u<b)r='x'+k});return r};
const absOf=(mo,u)=>ABS(DAYS[mo].day,clockOf(mo,u));
// ---- CAM 1: las huellas del forastero (r = 0 a las 03:20:00 del 04-02) ----
const STR_N=9,STR_DT=.42;
// ---- CAM 1: la salida a por leña del día 3 (tau = 0 cuando abre la puerta; la grabación va a x3) ----
const OWN_T0=ABS(3,hms(9,40,52)+1.5);
const TRIP={open:[0,.5],out:[.5,4.0],pick:[4.0,5.6],back:[5.6,9.0],close:[9.0,9.5]};
// ---- CAM 1: la noche del 05 al 06: sale «a por leña» sin nadie (la misma ruta) — sólo se ven sus huellas por la mañana ----
const CLX_T0=ABS(6,hms(3,20,9));
// ---- CAM 1: 2026 (u de la línea 14) ----
const E_CUT=4.22,E_OPEN=[4.7,5.3],E_OUT=[5.5,7.8],E_LIFT=[7.85,8.5],E_BACK=[8.6,10.9],E_CLOSE=[11.05,11.55],E_SMOKE=11.8,E_TOCAM=[12.15,13.15],E_STATIC=13.4,E_TITLE=13.8;
// ---- CAM 2: la primera noche (u de la línea 7; la línea 8 sigue la misma grabación) ----
const IN_FLOOR0=2.3,IN_DT=.29;                                   // la primera huella mojada y el paso
const U8=t=>t-LT(8)+(LT(8)-LT(7));                               // la línea 8 sigue la grabación de la 7
const HT_JIG=[7.0,7.45],HT_DUST=[8.0,10.4];                      // la trampilla se entreabre y se cierra; el polvo de los pasos de arriba (u de la 7)
// ---- CAM 2: las llaves (u de la línea 9) y la Guardia Civil (u de la línea 10) ----
const K_REACH=[0,.9],K_POCK=[1.0,1.7],K_WALK=[1.75,3.0],K_OPEN=[3.0,3.5];
const G_CLIMB=[0,1.5],G_LOOK=[1.5,3.6],G_BLANK=3.9,G_CAN=4.5,G_KEYS=5.75,G_DOWN=[6.35,8.0];
// ---- CAM 2: la noche del final (u de la línea 12) ----
const C_DUST=3.9,C_LID=[4.4,5.35],C_STAIR=[6.1,8.4],C_FLOOR=[8.55,9.55],C_LOCK=9.8,C_DOOR=[10.05,10.75],C_STATIC=11.05;
// ---- CAM 1: por la mañana (u de la línea 13) ----
const HOOK_END=LE(0);
