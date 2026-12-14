// S16 · "DI MI NOMBRE" · Nº 3/100 — short vertical de terror GRÁFICO (tipo A de la rotación): cámaras de seguridad A COLOR de un taller
// de chapa de Barakaldo, 1996. CAM 1 en lo alto de la nave, mirando a la cizalla grande («la guillotina») desde atrás y de lado;
// CAM 2 en la oficina (la mesa, el walkie de Íñigo en su cargador, la ventana a la nave y la puerta).
// Hecho real de partida: Orléans, 28 de junio de 1905: el doctor Beaurieux llamó por su nombre a la cabeza de Henri Languille, recién
// guillotinado; contó que los párpados se levantaron y los ojos le miraron dos veces, y a la tercera ya no (unos 25-30 segundos; relato
// discutido). El resto (Barakaldo, 1996, el taller, las cámaras) es ficción.
// Consecuencias que se quedan: la mancha del suelo no se va nunca; el precinto; el walkie en su cargador; la mancha del plato de atrás.
window.CINE=1;window.GRADE='rgba(150,150,150,.03)';window.COVER_TEXT=['DI MI','*NOMBRE*'];window.COVER_TAG='Nº 3/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
// ================== LOS MOMENTOS ==================
// day: 14 = 14-03-1996, 18 = 18-03-1996, 46 = 15-04-1996, 9000 = 08-12-2026. s0 = hora del grabador en u = 0.
// La noche del 14: la cuchilla baja a las 02:14:12 (C). Las líneas 4 a 7 son la misma grabación, seguida.
const C_CUT=hms(2,14,12),CT=ABS(14,C_CUT);
const DAYS={
  setup:{date:'14-03-1996',day:14,s0:hms(2,5,12),mode:'lit',cam:1},
  jam:{date:'14-03-1996',day:14,s0:C_CUT-6.59,mode:'lit',cam:1},
  drop:{date:'14-03-1996',day:14,s0:C_CUT-.55,mode:'lit',cam:1},
  call:{date:'14-03-1996',day:14,s0:C_CUT+8.31,mode:'lit',cam:1},
  call2:{date:'14-03-1996',day:14,s0:C_CUT+13.75,mode:'lit',cam:1},
  hook:{date:'14-03-1996',day:14,s0:C_CUT+4.56,mode:'lit',cam:1},
  after:{date:'18-03-1996',day:18,s0:hms(10,20,5),mode:'day',cam:1},
  back:{date:'15-04-1996',day:46,s0:C_CUT-4.2,mode:'lit',cam:1},
  walkie:{date:'15-04-1996',day:46,s0:C_CUT-4.2+7.4,mode:'office',cam:2},
  go:{date:'15-04-1996',day:46,s0:C_CUT-4.2+7.4+6.72,mode:'office',cam:2},
  climax:{date:'15-04-1996',day:46,s0:hms(2,16,2),mode:'lit',cam:1},
  twist:{date:'15-04-1996',day:46,s0:hms(7,2,30),mode:'day',cam:1},
  end:{date:'08-12-2026',day:9000,s0:hms(2,14,5),mode:'ir',cam:1},
  last:{date:'08-12-2026',day:9000,s0:hms(2,14,5)+9.89,mode:'ir',cam:1}};
const clockOf=(mo,u)=>DAYS[mo].s0+u;
const absOf=(mo,u)=>ABS(DAYS[mo].day,clockOf(mo,u));
// la noche del 14 (relativo a la cuchilla, en segundos): Aitor se va a la oficina, Íñigo se queda solo
const J_AITOR_OUT=[-6.5,-4.6],J_STUCK=[-5.35,-4.55],J_GUARD=[-3.95,-3.25],J_LEAN=[-2.85,-1.6],J_FOOT=[-.42,-.22],J_FALL=[0,.2];
const B_JERK=[0,1.6],B_SLIDE=[1.6,2.7],B_KNEEL=[2.7,3.35],B_DOWN=[3.35,3.9];
const A_RUN=[7.6,9.35],A_CROUCH=[9.35,9.8];
const SHOUT=[9.9,14.35,16.65],EYES_OPEN=10.6,LIPS=[14.95,15.95],GLAZE=[17.15,17.9];
// 15-04, 02:16: Aitor (u de la línea 12)
const X_WALK=[.2,3.9],X_TAPE=[3.95,4.5],X_GUARD=[4.7,5.4],X_LEAN=[5.6,6.9],X_FOOT=[7.9,8.3],X_CUT=8.55,X_STATIC=11.3;
const XT=ABS(46,hms(2,16,2)+X_CUT);
// 15-04, 07:02: Maite (u de la línea 13)
const M_WALK=[0,1.7],M_CALL=1.85,M_EYES=2.85;
// 2026 (u de la línea 14; la 15 sigue la misma grabación)
const E_NAME=5.4,E_EYES=9.89+.95,E_STATIC=9.89+2.25,E_TITLE=9.89+2.7;
