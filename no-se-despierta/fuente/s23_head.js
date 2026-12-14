// S23 · "NO SE DESPIERTA" · Nº 10/100 — short vertical de terror ANALÓGICO SANGRIENTO (tipo B): la cámara vieja de vigilancia del
// corral de ovejas de un pueblo de Soria, en blanco y negro de día e infrarrojos de noche. Cada noche baja algo a beber de la misma
// oveja y ella no se despierta. Giro: la «mancha» de la esquina de la imagen, que sale en todas las tomas, no está en la lente: es lo
// que baja de noche, colgado al lado de la cámara porque está caliente. Hechos reales de partida: el murciélago vampiro común
// (Desmodus rotundus): se acerca andando, corta, lame, saliva anticoagulante, vuelve a la misma víctima, detecta el calor; el brote
// de 2005 en Maranhão (Brasil): 57 personas mordidas en 45 días en un pueblo sin luz.
window.GRADE='rgba(128,128,128,.02)';window.COVER_TEXT=['NO SE','*DESPIERTA*'];window.COVER_TAG='Nº 10/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;window.GRAIN_A=.12;window.GRAIN_FPS=12.5;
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
const TLF=12.5;                       // el grabador viejo guarda 12,5 imágenes por segundo: la imagen va a saltos
const tl=t=>Math.floor(t*TLF+1e-6)/TLF;
const SCN=s=>LINES.findIndex(l=>l.scene===s);
const ST=s=>LT(SCN(s));
