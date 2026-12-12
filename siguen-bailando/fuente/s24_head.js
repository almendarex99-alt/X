// S24 · "SIGUEN BAILANDO" · Nº 11/100 — short vertical de terror ANALÓGICO SIN SANGRE (tipo C): la cinta VHS de la videocámara de un
// tío, grabada en la verbena de las fiestas de un pueblo en agosto de 1998. A la una, cuando para la orquesta, una mujer sigue
// bailando sola y no puede parar; a las tres bailan cuarenta, también los músicos; a las cuatro ya no hay música y solo se oyen
// los pies. Giro: la cámara también baila (el tío no podía soltarla); al día siguiente pusieron la cinta en el bar y los que la
// vieron salieron a bailar. Ahora la estás viendo tú. Hecho real de partida: la epidemia de baile de Estrasburgo (julio de 1518).
window.GRADE='rgba(128,128,128,.02)';window.COVER_TEXT=['SIGUEN','*BAILANDO*'];window.COVER_TAG='Nº 11/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;window.GRAIN_A=.1;window.GRAIN_FPS=25;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const TAU=Math.PI*2;const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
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
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// ================== TIEMPOS ==================
const TLF=25;                         // la videocámara: 25 imágenes por segundo
const tl=t=>Math.floor(t*TLF+1e-6)/TLF;
const SCN=s=>LINES.findIndex(l=>l.scene===s);
const ST=s=>LT(SCN(s));
