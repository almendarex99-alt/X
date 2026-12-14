// S17 · "NO LA MIRES" · Nº 4/100 — short vertical de terror ANALÓGICO SANGRIENTO (tipo B de la rotación): cámaras de vigilancia en
// blanco y negro e infrarrojos de un piso, 1999. CAM 1 encima del armario del dormitorio, mirando a la cama; CAM 2 en el salón, detrás
// del sofá, mirando a la tele y al vídeo VHS.
// Hecho real de partida: hematidrosis. En 2017 dos dermatólogos de Florencia publicaron el caso de una mujer de 21 años que llevaba
// 3 años sangrando por la cara y las palmas sin heridas, a veces dormida o haciendo ejercicio; los episodios más intensos llegaban con
// estrés emocional intenso y duraban de 1 a 5 minutos; mejoró con propranolol. El resto (Marta, la cinta, el salón) es ficción.
// En IR la sangre se ve negra y brilla mojada con los LED de la cámara.
window.CINE=1;window.GRADE='rgba(150,150,150,.03)';window.COVER_TEXT=['NO LA','*MIRES*'];window.COVER_TAG='Nº 4/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
// day: 15 = 15-03-1999 … 9009 = 09-12-2026. s0 = hora del grabador en u = 0 (u = segundos desde el inicio de la línea).
const T307=hms(3,7,0);
const DAYS={
  setup:{date:'15-03-1999',day:15,s0:hms(10,42,10),mode:'day',cam:1},
  cam:{date:'16-03-1999',day:16,s0:T307-3.0,mode:'ir',cam:1},
  eyes:{date:'16-03-1999',day:16,s0:0,mode:'ir',cam:1},
  hook:{date:'16-03-1999',day:16,s0:hms(3,9,12),mode:'ir',cam:1},
  test:{date:'17-03-1999',day:17,s0:hms(3,6,38),mode:'tv',cam:2},
  proof:{date:'17-03-1999',day:17,s0:0,mode:'tv',cam:2},
  realize:{date:'17-03-1999',day:17,s0:0,mode:'tv',cam:2},
  brother:{date:'18-03-1999',day:18,s0:hms(3,6,51),mode:'tv',cam:2},
  climax:{date:'18-03-1999',day:18,s0:hms(3,8,40),mode:'ir',cam:1},
  after:{date:'19-03-1999',day:19,s0:hms(8,12,30),mode:'day',cam:1},
  after2:{date:'26-03-1999',day:26,s0:hms(17,40,12),mode:'sday',cam:2},
  twist:{date:'09-12-2026',day:9009,s0:0,mode:'ir',cam:1},
  end:{date:'09-12-2026',day:9009,s0:0,mode:'ir',cam:1},
  last:{date:'09-12-2026',day:9009,s0:0,mode:'ir',cam:1}};
// grabaciones seguidas: la hora continúa de una línea a la siguiente
DAYS.eyes.s0=DAYS.cam.s0+(LT(5)-LT(4));
DAYS.proof.s0=DAYS.test.s0+(LT(7)-LT(6));DAYS.realize.s0=DAYS.test.s0+(LT(8)-LT(6));
DAYS.end.s0=T307-.5;DAYS.twist.s0=DAYS.end.s0-(LT(14)-LT(13));DAYS.last.s0=DAYS.end.s0+(LT(15)-LT(14));
DAYS.after2.s0=hms(17,40,12);
const clockOf=(mo,u)=>DAYS[mo].s0+u;
// la noche del 17: el vídeo (PLAY en test u=2.3; STOP y PLAY en proof u=3.83 / 4.88), en segundos de reloj
const V_PLAY0=DAYS.test.s0+2.3,V_STOP=DAYS.proof.s0+3.83,V_PLAY1=DAYS.proof.s0+4.88;
// la cinta empieza a las 03:06:57 de la noche del 16 (tapeT = hora de la cinta)
const TAPE0=T307-3.0;
