// S19 · "LOS MUERTOS NO SANGRAN" · Nº 6/100 — short vertical de terror GRÁFICO (tipo A de la rotación): la cámara de seguridad A COLOR
// de la sala de autopsias de un depósito, de noche. 2004: traen a un motorista en una bolsa; la bolsa se mueve; el forense dice que son
// gases, le pinta las líneas de la autopsia y corta; sale sangre (estaba vivo); el forense mira a la cámara y sigue cortando.
// 2026: el celador que lo vio todo en el monitor está en la misma mesa (un infarto, dicen), con las líneas pintadas, y el forense es el mismo.
// Hecho real de partida: 7-1-2018, Asturias: un preso de 29 años de Villabona, dado por muerto por tres médicos, despertó en la bolsa en
// el Instituto de Medicina Legal de Oviedo con las marcas de la autopsia ya pintadas. El resto es ficción.
window.CINE=1;window.GRADE='rgba(150,150,150,.03)';window.COVER_TEXT=['LOS MUERTOS','*NO SANGRAN*'];window.COVER_TAG='Nº 6/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
// ES: «segundos del suceso» de la noche de 2004 (0 = el primer corte, 02:58:10). Líneas 7 a 10 seguidas; el gancho salta dentro.
const CUT0=hms(2,58,10);
const ES_OF={cut:u=>u-.3,eyes:u=>(LT(8)-LT(7))-.3+u,look:u=>(LT(9)-LT(7))-.3+u,nada:u=>(LT(10)-LT(7))-.3+u};
// el corte (ES): el brazo cercano de la Y (hombro derecho → esternón), el lejano y el tallo (esternón → pubis), con la pausa de la mirada
const CUTP={a:[0,2.6],b:[3.1,5.6],c:[6.0,10.4],c2:[13.6,17.4],cStop:.42};   // el tallo se para al 42 % (ES 10.4) y sigue en 13.6
const EYE_OPEN=ES_OF.eyes(.55),LOOK_AT=[ES_OF.look(1.05),ES_OF.look(1.6)],LOOK_BACK=[ES_OF.look(3.25),ES_OF.look(3.6)],DIE=ES_OF.nada(2.4);
// ES2: la noche de 2026 (0 = el corte, línea 15 u = 4.0)
const L15_CUT=4.0,L15_LOOK=[5.7,6.2],L15_BACK=[7.0,7.3],L15_END=7.75,L15_TITLE=7.95;
const DAYS={
  setup:{date:'13-11-2004',s0:hms(2,31,40),era:4},bag:{date:'13-11-2004',s0:hms(2,44,58),era:4},gas:{date:'13-11-2004',s0:hms(2,49,30),era:4},
  gas2:{date:'13-11-2004',s0:hms(2,53,2),era:4},lines:{date:'13-11-2004',s0:hms(2,55,20),era:4},
  cut:{date:'13-11-2004',s0:CUT0-.3,era:4},hook:{date:'13-11-2004',s0:CUT0-1.9,era:4},hook2:{date:'13-11-2004',s0:CUT0+5.0,era:4},
  eyes:{date:'13-11-2004',s0:CUT0+ES_OF.eyes(0),era:4},look:{date:'13-11-2004',s0:CUT0+ES_OF.look(0),era:4},nada:{date:'13-11-2004',s0:CUT0+ES_OF.nada(0),era:4},
  twist:{date:'09-12-2026',s0:hms(3,8,21),era:26},still:{date:'09-12-2026',s0:hms(3,8,21)+(LT(13)-LT(12)),era:26},
  same:{date:'09-12-2026',s0:hms(3,11,47),era:26},last:{date:'09-12-2026',s0:hms(3,11,47)+(LT(15)-LT(14)),era:26}};
