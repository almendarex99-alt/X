// S26 · "YA NO BRILLA" · Nº 13/100 — short vertical ANALÓGICO SANGRIENTO (tipo B): la cámara vieja de vigilancia de una relojería,
// en blanco y negro y sin infrarrojos. Una caja de relojes de los años veinte con las esferas muertas; de noche, a oscuras, la cámara
// graba una esfera encendida y luego a una chica que moja el pincel, se lo mete en la boca y pinta los relojes; cada noche brilla más
// y le quedan menos dientes; escupe un trozo de mandíbula. Él lo tira todo y deja un contador Geiger: la cinta sale negra, pero el
// contador no para. Giro: sube el brillo de la cinta y está sentada en su silla. Ya no brilla, pero sigue ahí (el radio dura 1.600 años).
window.GRADE='rgba(128,128,128,.02)';window.COVER_TEXT=['YA NO','*BRILLA*'];window.COVER_TAG='Nº 13/100';window.COVER_Y=[520,740];window.COVER_TAG_Y=110;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;window.GRAIN_A=.1;window.GRAIN_FPS=12.5;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const TAU=Math.PI*2,PI=Math.PI;const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const pad2=n=>String(n).padStart(2,'0');
const sm=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
const pulse=(u,a,b)=>Math.max(0,Math.sin(PI*seg01(u,a,b)));
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):va.map((v,j)=>lerp(v,vb[j],k))}}return list[list.length-1][1]};
function vn(x,s=0){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i*1.37+s*7.1),hash((i+1)*1.37+s*7.1),u)}
function vn2(x,y,s=0){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);const h=(a,b)=>hash(a*12.9898+b*78.233+s*37.719);
  return lerp(lerp(h(i,j),h(i+1,j),ux),lerp(h(i,j+1),h(i+1,j+1),ux),uy)}
const fbm=(x,y,s=0,o=4)=>{let a=0,w=.5,f=1;for(let k=0;k<o;k++){a+=w*vn2(x*f,y*f,s+k*3.3);w*=.5;f*=2.03}return a};
const gy=(v,a=1)=>`rgba(${clamp(v,0,255)|0},${clamp(v,0,255)|0},${clamp(v,0,255)|0},${a})`;   // gris (todo es en blanco y negro)
const hms=(h,m,s)=>h*3600+m*60+s;
const hmsStr=s=>`${pad2(Math.floor(s/3600)%24)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
function kfv(u,K){if(u<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=ez(u,a[0],b[0]);return a.slice(1).map((v,j)=>lerp(v,b[j+1],k))}return K[K.length-1].slice(1)}
function poly(x,pts){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath()}
// ================== TIEMPOS ==================
const TLF=12.5;                        // el grabador guarda 12,5 imágenes por segundo: la imagen va a saltos
const tl=t=>Math.floor(t*TLF+1e-6)/TLF;
const SCN=s=>LINES.findIndex(l=>l.scene===s);
const ST=s=>LT(SCN(s));
