// S25 · "ME COMEN VIVO" · Nº 12/100 — short vertical GRÁFICO (tipo A): los vídeos que un chico grabó con el móvil después de volver
// de Costa Rica con un arañazo en el tobillo. Al tercer día es un agujero lleno de larvas de gusano barrenador; en urgencias le sacan
// 42. Giro: las que se cayeron antes del hospital se enterraron en la maceta de su cuarto y salieron moscas; dejó la ventana abierta;
// y esta mañana, debajo de la venda, han vuelto a poner huevos en la herida donde nacieron. Hecho real: Cochliomyia hominivorax.
window.GRADE='rgba(128,128,128,.02)';window.COVER_TEXT=['ME COMEN','*VIVO*'];window.COVER_TAG='Nº 12/100';window.COVER_Y=[520,740];window.COVER_TAG_Y=110;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;window.GRAIN_A=.07;window.GRAIN_FPS=25;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const TAU=Math.PI*2,PI=Math.PI;const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const pad2=n=>String(n).padStart(2,'0');
const sm=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):va.map((v,j)=>lerp(v,vb[j],k))}}return list[list.length-1][1]};
// ruido suave (valor interpolado) para bordes, manchas y temblores
function vn(x,s=0){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i*1.37+s*7.1),hash((i+1)*1.37+s*7.1),u)}
function vn2(x,y,s=0){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);const h=(a,b)=>hash(a*12.9898+b*78.233+s*37.719);
  return lerp(lerp(h(i,j),h(i+1,j),ux),lerp(h(i,j+1),h(i+1,j+1),ux),uy)}
const fbm=(x,y,s=0,o=4)=>{let a=0,w=.5,f=1;for(let k=0;k<o;k++){a+=w*vn2(x*f,y*f,s+k*3.3);w*=.5;f*=2.03}return a};
const rgbk=(c,k=1,a=1)=>`rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`;
const cmix=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
// ================== TIEMPOS ==================
const TLF=25;
const tl=t=>Math.floor(t*TLF+1e-6)/TLF;
const SCN=s=>LINES.findIndex(l=>l.scene===s);
const ST=s=>LT(SCN(s));
