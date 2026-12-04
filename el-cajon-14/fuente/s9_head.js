// S9 · "EL CAJÓN 14" — short vertical de terror analógico: grabaciones de las cámaras de seguridad del depósito de un hospital (1997).
// Hecho real de partida: el síndrome de Lázaro (circulación espontánea que vuelve minutos después de parar la reanimación) y las lesiones
// de la reanimación (costillas y esternón rotos). El resto es ficción. Cada cosa tiene su consecuencia: la puerta del 14 rayada por dentro,
// la sábana que se queda en el suelo, el rastro que lleva del 14 a la puerta, la linterna en el suelo, el 15 que no llega a cerrar.
window.CINE=1;window.GRADE='rgba(150,170,160,.05)';window.COVER_TEXT=['EL CAJÓN','*14*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[440,585];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}
const lerpA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
// ---------- vectores 3D ----------
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
// ================== TIEMPOS (segundos del vídeo) ==================
// palabra a palabra: WT(línea, segundos desde que empieza a hablar)
const WT=(i,s)=>LT(i)+s;
const T_GUR=WT(2,1.3);                    // la camilla empuja la puerta del depósito
const T_PUSH=WT(4,.05),T_PUSHE=WT(4,1.75); // mete la bandeja del 14
const T_SHUT=WT(4,1.95),T_LATCH=WT(4,2.95);// cierra la puerta (la empuja y se cierra sola) y baja la palanca
const KNOCKS=[1.58,1.86,2.08,2.62,2.8,2.95,3.3].map(s=>WT(5,s));   // los golpes desde dentro
const K15=[WT(19,2.6),WT(19,4.15)];        // al final, desde dentro del 15
const T_UNL=WT(6,.35),T_DOPEN=WT(6,.55),T_PULL=WT(6,1.45),T_SHEET=WT(6,2.6);
const T_PHONE=WT(8,.3);
const T_SIT=WT(9,.05);
const T_LOFF=WT(10,1.42);                 // se va la luz (las 4:12)
const T_IRSW=T_LOFF+.32;                  // las cámaras pasan a infrarrojos (clic del filtro)
const T_BANG=WT(11,1.0),T_LATCH14=WT(11,1.78),T_OPEN14=WT(11,2.05);   // revienta el cierre y la puerta se abre
const T_ROLL=WT(12,-.25);                 // la bandeja sale rodando
const T_SLIDE=WT(12,.2),T_DROP=WT(12,1.0),T_CRAWL=WT(12,1.25),T_CRAWLE=WT(13,.05);
const T_RISE=WT(13,.05),T_UP=WT(13,1.75);
const T_MOFF=WT(15,.42);                  // apaga el monitor
const T_DING=WT(16,.95),T_DOC=WT(16,1.85);// el ascensor y la doctora
const T_GRAB=WT(17,.2),T_THUD=WT(17,.55),T_JUMP=WT(17,1.55),T_CLOSE15=WT(17,2.55),T_EXIT=WT(17,3.62);
const T_G0=WT(2,.45),T_G1=LE(2)-.25;        // la camilla entra
// ================== RELOJ DEL GRABADOR (segundos del día) ==================
const hms=(h,m,s)=>h*3600+m*60+s;
function dvrSec(t){const L=lineAt(t),i=L.i,k=t-LT(i);
  if(i>=9&&i<=15)return hms(4,12,0)+(t-T_LOFF);
  if(i===16||i===17)return t>=T_JUMP?hms(4,33,41)+(t-T_JUMP):hms(4,31,20)+(t-LT(16));
  if(i>=18)return hms(7,2,9)+(t-LT(18));
  const base=[hms(4,12,0),0,hms(3,40,12),0,hms(3,52,40),hms(4,0,2),hms(4,3,17),0,hms(4,6,5)][i];return base+k}
function clockHM(t){const s=dvrSec(t);return [Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s%60)]}
const pad2=n=>String(n).padStart(2,'0');
function dvrStr(t){const [h,m,s]=clockHM(t);return `${pad2(h)}:${pad2(m)}:${pad2(s)}`}
