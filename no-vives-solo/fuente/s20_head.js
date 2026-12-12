// S20 · "NO VIVES SOLO" · Nº 7/100 — vídeo LARGO HORIZONTAL (1920×1080, 10 min) de terror analógico sangriento (tipo B):
// las cámaras de vigilancia en blanco y negro (con infrarrojos de noche) de un piso de Valladolid en 1997-98, grabadas con un
// vídeo de 24 horas (imagen a saltos, a 12,5 imágenes por segundo). Una mujer vive escondida en el altillo del pasillo y baja de
// noche a beberse la leche. Hecho real de partida: Kasuya (Fukuoka, Japón), mayo de 2008. El resto es ficción del canal.
window.GRADE=null;window.COVER_TEXT=['NO VIVES','*SOLO*'];window.COVER_TAG='Nº 7/100';window.COVER_Y=[228,1010];window.COVER_TAG_Y=250;window.NOZOOM_ALL=1;window.SUBS=1;
window.CAP_Y=[178,282];window.CAP_S=.82;window.SUBS_Y=958;window.SUBS_LH=58;window.SUBS_FS=44;window.SUBS_W=1250;window.SUBS_DX=0;window.BAR_T=230;window.BAR_B=300;
window.NO_AUTO_TRANS=1;window.NOLOOP=1;window.GRAIN_A=.1;window.GRAIN_FPS=12.5;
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
// ================== TIEMPOS ==================
const TLF=12.5;                       // el grabador de 24 h graba 12,5 imágenes por segundo: la imagen va a saltos
const tl=t=>Math.floor(t*TLF+1e-6)/TLF;
const SCN=s=>LINES.findIndex(l=>l.scene===s);  // primera línea de cada escena
const ST=s=>LT(SCN(s));
// los capítulos: la cartela sale en el silencio de antes de su primera línea
const CHAP=[[12,'1','LO QUE FALTA'],[23,'2','LA CÁMARA'],[29,'3','LA PRIMERA CINTA'],[37,'4','EL ALTILLO'],[53,'5','LA POLICÍA'],[59,'6','03:12'],[67,'7','EL PASILLO'],[74,'8','LA INQUILINA'],[79,'9','LA ÚLTIMA PÁGINA'],[87,'10','AHORA']];
const chapAt=t=>{for(const c of CHAP){const i=c[0],a=LT(i-1)+LD(i-1)+.5,b=LT(i)-.12;if(t>=a&&t<b)return {c,k:t-a,len:b-a}}return null};
const TITLE_IN=[LT(2)+LD(2)+.7,LT(3)-.25];   // la cartela del título después del gancho
window.TEXT_HIDE=t=>!!chapAt(t)||(t>=TITLE_IN[0]&&t<TITLE_IN[1]);
