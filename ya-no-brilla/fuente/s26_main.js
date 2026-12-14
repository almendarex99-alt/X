// ================== QUÉ PASA EN CADA MOMENTO ==================
const nightSt=(date,clock,o={})=>Object.assign({mode:'n',date,clock,amb:.004,gain:.4},o);
const daySt=(date,clock,o={})=>Object.assign({mode:'d',date,clock,day:1,gain:0},o);
const gBase=o=>Object.assign({cx:540,cy:812,s:42,look:.1,yaw:0,roll:0,mouth:0,smile:0,gore:0,glow:.35,eyes:1,seed:3,L:[HELD.X-34,HELD.Y+12],held:HELD},o);
const C0=[1,540,960];
// la cara (boca) en pantalla para el zoom
const faceAt=G=>{const Q=girlPose(G);return [Q.mouth[0],Q.mouth[1]-G.s*.45]};
// ---------- gancho: 02-12, 03:07. Pinta; levanta la cara a la cámara y sonríe: los dientes brillan, las encías negras ----------
const HK={look:[4.5,5.3],smile:[5.75,6.25]};
function hookSt(v){const st=nightSt('02-12-2026',hms(3,7,12)+v,{glowW:{0:[.9,12],1:[.9,12],2:[.8,12],4:[.85,12]},boxGlow:[.7,5],dish:.9});
  const G=gBase({glow:.68,gore:1.75,look:lerp(.12,1,ez(v,HK.look[0],HK.look[1])),heldGlow:[.9,7+clamp(v/4)*3]});
  const c=cycleAt(G,v,[[0,'paint'],[.45,'dip'],[1.0,'lip'],[2.2,'paint'],[3.5,'dip'],[4.1,'rest']]);G.R=c.R;G.brush=c.brush;G.lips=c.inMouth;
  G.mouth=c.inMouth*.14+lerp(0,.62,ez(v,HK.smile[0],HK.smile[1]));G.smile=ez(v,HK.smile[0],HK.smile[1]);G.lipGlow=1+c.inMouth*.6;G.brushGlow=c.ph==='dip'?1.3:1;G.drip=1+ez(v,6.2,7.8)*.8;G.gaze=0;
  st.girl=G;return st}
const hookCam=()=>{const G=gBase({look:1}),f=faceAt(G);return [[0,1.5,540,900],[4.4,1.75,540,880],[5.3,2.7,f[0],f[1]+20],[7.9,2.95,f[0],f[1]+26]]};
// ---------- el rastro: 29-11, 17:42, la caja recién dejada en el mostrador ----------
const RS_CUT=2.45;
function rastroSt(v){return daySt('29-11-2026',hms(17,42,5)+v,{box:1})}
// ---------- primera noche: 30-11, 02:51. A oscuras; uno de los relojes muertos se enciende, número a número (una puntita de luz que pinta) ----------
const N1={paint:[1.05,3.75],hands:4.0};
function n1St(v){const st=nightSt('30-11-2026',hms(2,51,40)+v);const w=LOOSE[0],n=12*seg01(v,N1.paint[0],N1.paint[1])+(v>N1.hands?1:0);st.glowW={0:[1,n]};
  if(v>N1.paint[0]-.3&&v<N1.paint[1]+.25){const i=Math.min(11,Math.floor(n)),a=i/12*TAU-PI/2,fr=n-Math.floor(n);const X=w.X+Math.cos(a)*w.r*.67+Math.sin(v*40)*2,Y=w.Y+Math.sin(a)*w.r*.67*SQ-6-(1-fr)*10;st.tip=[X,Y,.9]}return st}
// ---------- segunda noche: 01-12, 03:02. Ella. Moja el pincel, se lo mete en la boca, pinta mis relojes ----------
const N2K=[[0,'paint'],[1.75,'dip'],[2.6,'lip'],[3.95,'paint']];
function n2St(v){const st=nightSt('01-12-2026',hms(3,2,10)+v,{glowW:{0:[.95,12],1:[.9,12]},dish:.85});const G=gBase({glow:.6,gore:.25,look:.16+.1*pulse(v,2.6,3.9),heldGlow:[.95,3+clamp((v-4)/2.3)*6]});
  const c=cycleAt(G,v,N2K);G.R=c.R;G.brush=c.brush;G.mouth=c.inMouth*.16;G.lipGlow=1+c.inMouth*.8;G.brushGlow=v>2.1&&v<2.7?1.4:1;st.girl=G;return st}
const n2Cam=()=>{const G=gBase({look:.25}),f=faceAt(G);return [[0,1,540,960],[1.7,1.3,540,960],[2.55,1.3,540,960],[3.0,3.0,f[0]+30,f[1]+30],[3.9,3.1,f[0]+30,f[1]+30],[4.4,2.3,HELD.X+20,HELD.Y-40],[6.5,2.45,HELD.X+20,HELD.Y-40]]};
// ---------- tercera noche: 02-12, 03:07 (la del gancho). Brilla más; abre la boca: faltan dientes; se le cae uno ----------
const N3={look:[1.6,2.2],open:[2.1,2.5],drop:[3.05,3.85]};
function n3St(v){const st=nightSt('02-12-2026',hms(3,7,40)+v,{glowW:{0:[1,12],1:[1,12],2:[.9,12],3:[.9,12],4:[.95,12]},boxGlow:[.8,7],dish:1});
  const G=gBase({glow:.82,gore:2.3,look:lerp(.15,.85,ez(v,N3.look[0],N3.look[1])),heldGlow:[1,12],drip:1+ez(v,2.4,4.8)*.8});const c=cycleAt(G,v,[[0,'paint'],[1.4,'rest']]);G.R=c.R;G.brush=c.brush;G.mouth=lerp(0,.66,ez(v,N3.open[0],N3.open[1]));G.smile=.3;st.girl=G;
  // el diente que cae (de la fila de arriba) hasta la alfombrilla
  if(v>N3.drop[0]){G.miss=[3];const Q=girlPose(G),T0=Q.P(-.06,MY+.02,.95),T1=[T0[0]-30,ct(.48,.3)[1]];const k=seg01(v,N3.drop[0],N3.drop[1]);const y=lerp(T0[1],T1[1],k*k),x=lerp(T0[0],T1[0],k);
    st.tooth={X:x,Y:y+(k>=1?0:0),rot:v*9*(k<1?1:0),glow:.85};}
  return st}
const n3Cam=()=>{const G=gBase({look:.85}),f=faceAt(G);return [[0,1.05,540,960],[1.6,1.1,540,960],[2.3,3.0,f[0],f[1]+30],[3.0,3.0,f[0],f[1]+30],[3.9,2.4,f[0]-20,ct(.48,.3)[1]-40],[4.9,2.5,f[0]-20,ct(.48,.3)[1]-40]]};
// ---------- cuarta noche: 03-12, 03:11. Tose, escupe: una mancha negra y un trozo; por la mañana sigue ahí ----------
const N4={spit:1.25,cut:2.35,macro:3.9};
function n4St(v){if(v>=N4.cut){return daySt('04-12-2026',hms(8,41,15)+(v-N4.cut),{stain:{X:FRAGP.X,Y:FRAGP.Y+6,k:1,seed:4},frag:{X:FRAGP.X+6,Y:FRAGP.Y-4,s:1}})}
  const st=nightSt('03-12-2026',hms(3,11,2)+v,{glowW:{0:[1,12],1:[1,12],2:[1,12],3:[.95,12],4:[1,12]},boxGlow:[.9,12],dish:1});
  const cough=v<N4.spit?pulse((v*2.6)%1,0,.6)*(v>.2?1:0):0,lunge=pulse(v,N4.spit-.15,N4.spit+.5);
  const G=gBase({glow:.96,gore:3.1,look:.35-lunge*.3+cough*.15,cy:812+lunge*26+cough*6,roll:-.08*cough,mouth:.25+.5*cough+.6*lunge,heldGlow:[1,12],drip:1.4,R:[HELD.X+70,HELD.Y-10]});st.girl=G;
  if(v>N4.spit){const k=ez(v,N4.spit,N4.spit+.18);st.stain={X:FRAGP.X,Y:FRAGP.Y+6,k:.2+.8*k,seed:4};st.frag={X:FRAGP.X+6,Y:FRAGP.Y-4-(1-k)*30,s:1}}return st}
const n4Cam=()=>[[0,1.55,540,930],[N4.cut-.01,1.7,540,950],[N4.cut,1,540,960],[2.5,1,540,960],[3.7,2.7,FRAGP.X,FRAGP.Y],[3.9,2.75,FRAGP.X,FRAGP.Y]];
// ---------- tiro: el contenedor; el contador en el mostrador; se apaga la luz; la cinta, negra ----------
const TI={cctv:1.95,off:4.2,ff:[4.5,6.4]};
const ALLW=[0,1,2,3,4];
function geiLed(v,rate,seed=1){// destellos al azar con esa frecuencia (Hz); cada uno dura ~0,1 s
  let led=0;const n=Math.floor(v*rate*1.3);for(let i=Math.max(0,n-3);i<=n+1;i++){const t0=(i+hash(seed+i*1.7)*.8)/(rate*1.3);if(hash(seed+i*3.3)<.77&&v>=t0&&v<t0+.1)led=1}return led}
function tiroSt(v){const w=v-TI.cctv;if(v<TI.off){return daySt('04-12-2026',hms(20,58,30)+w,{hideW:ALLW,geiger:{needle:.1,led:geiLed(w,.9,2)*.9}})}
  const ffk=seg01(v,TI.ff[0],TI.ff[1]),sec=v<TI.ff[0]?hms(20,58,30)+w:v<TI.ff[1]?lerp(hms(21,0,0),hms(27,7,4),ffk):hms(27,7,4)+(v-TI.ff[1]);
  const off=v<TI.off+.3?(hash(Math.floor(v*25))>.5?1:0):0;
  return Object.assign(off?daySt('04-12-2026',sec,{hideW:ALLW,day:.7}):nightSt(sec>=24*3600?'05-12-2026':'04-12-2026',sec,{hideW:ALLW}),{geiger:{needle:.1,led:geiLed(v,1.1,5)*.8,flash:90},ff:v>=TI.ff[0]&&v<TI.ff[1]?16:0})}
const tiroCam=()=>[[TI.cctv,1,540,960],[TI.off,1.45,GEI.X,GEI.Y-60],[TI.ff[1],1.45,GEI.X,GEI.Y-60],[6.8,1.5,GEI.X,GEI.Y-60]];
// ---------- el contador no para ----------
function geigerSt(v){const rate=lerp(2,26,ez(v,0,3.4));const big=v>3.55&&v<3.66||v>4.28&&v<4.38;const led=big?1:geiLed(v,rate,9);
  const st=nightSt('05-12-2026',hms(3,7,9)+v,{hideW:ALLW,geiger:{needle:.25+.7*ez(v,0,3),led:led*(big?1:.85),flash:big?300:110}});if(big)st.hand={X:GEI.X-170,Y:GEI.Y-10,k:1};return st}
const geigerCam=()=>[[0,1.45,GEI.X,GEI.Y-60],[3.0,2.1,GEI.X-40,GEI.Y-50],[5.1,2.2,GEI.X-50,GEI.Y-50]];
// ---------- el brillo al máximo: está sentada en mi silla (sin mandíbula, sin brillo) ----------
const BR={menu:[.15,4.0],up:[.75,3.2]};
const liftL=k=>({amb:.003+.09*k,dots:.02+.6*k,street:.32*k,gain:.55+.3*k,con:lerp(1.18,1.02,k),br:lerp(1,1.4,k)});   // k: 0 (negro) .. 1 (brillo al máximo)
function seatedG(o={}){return gBase(Object.assign({cy:800,look:.9,gore:4,glow:0,mouth:.55,eyes:1,deadEyes:1,L:null,R:null,held:null,drip:1.6,seed:7,skin:236,pale:1},o))}
function brilloSt(v){const lv=lerp(.5,1,ez(v,BR.up[0],BR.up[1]));const k=Math.pow(clamp((lv-.5)/.5),1.3);
  return nightSt('05-12-2026',hms(3,7,14)+v,Object.assign({hideW:ALLW,geiger:{needle:.95,led:geiLed(v,26,9)*.8,flash:110},girl:seatedG({roll:.04*Math.sin(v*.7)}),menu:v>BR.menu[0]&&v<BR.menu[1]?(v-BR.menu[0]):0,liftLv:lv},liftL(k)))}
// ---------- el final: se levanta; aparece delante; debajo de la cámara, mirando arriba; se corta la cinta ----------
const LS={stand:2.2,front:2.96,under:3.6,glitch:4.6,cut:4.9,title:5.35};
function lastSt(v){const st=nightSt('05-12-2026',hms(3,7,19)+v,Object.assign({hideW:ALLW,geiger:{needle:.98,led:geiLed(v,30,11)*.8,flash:110}},liftL(1)));
  if(v<LS.stand)st.girl=seatedG({roll:.04*Math.sin((v+4)*.7)+.12*ez(v,.4,1.8)});
  else if(v<LS.front)st.girl=seatedG({cy:690,look:.95,roll:.12});
  else if(v<LS.under)st.girl=seatedG({cx:520,cy:1160,s:92,look:.98,front:1,roll:.06});
  else st.under=1;return st}
// la cara debajo de la cámara: se pinta aparte (muy cerca), con la misma luz de la persiana
function underRender(v){const s=lerp(250,330,ez(v,0,1.0)),G=seatedG({cx:540+Math.sin(v*3)*8,cy:930,s,look:1.05,roll:-.05,front:1,mouth:.7,drip:1.4+v*.6,eyes:1});
  G._z=1;const LL=liftL(1);composeShop({z:1,cx:540,cy:960},{amb:LL.amb,dots:LL.dots,street:LL.street},x=>{x.fillStyle=gy(60);x.fillRect(0,0,W,H);girlAlb(x,G)},null,[[540,900,900,.42]])}
// ---------- los planos ----------
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const SC={
  hook:(g,t)=>{const u=t-LT(0);shopShot(g,t,'hook',u,hookSt,hookCam())},
  rastro:(g,t)=>{const u=t-LT(1);if(u<RS_CUT)shopShot(g,t,'ras',u,rastroSt,[[0,1,540,960],[RS_CUT,1.35,330,1150]]);else insOr(typeof boxCloseShot!=='undefined'&&boxCloseShot,g,t)},
  real1:(g,t)=>insOr(typeof sheet1Shot!=='undefined'&&sheet1Shot,g,t),
  real2:(g,t)=>insOr(typeof sheet2Shot!=='undefined'&&sheet2Shot,g,t),
  real3:(g,t)=>insOr(typeof sheet3Shot!=='undefined'&&sheet3Shot,g,t),
  real4:(g,t)=>insOr(typeof sheet4Shot!=='undefined'&&sheet4Shot,g,t),
  real5:(g,t)=>insOr(typeof sheet5Shot!=='undefined'&&sheet5Shot,g,t),
  noche1:(g,t)=>{const u=t-LT(7);shopShot(g,t,'n1',u,n1St,[[0,1.2,540,940],[.9,1.25,540,940],[2.5,4.0,LOOSE[0].X,LOOSE[0].Y-6],[5.4,4.3,LOOSE[0].X,LOOSE[0].Y-6]])},
  noche2:(g,t)=>{const u=t-LT(8);shopShot(g,t,'n2',u,n2St,n2Cam())},
  noche3:(g,t)=>{const u=t-LT(9);shopShot(g,t,'n3',u,n3St,n3Cam())},
  noche4:(g,t)=>{const u=t-LT(10);if(u>=N4.macro){insOr(typeof jawMacroShot!=='undefined'&&jawMacroShot,g,t);return}shopShot(g,t,u<N4.cut?'n4a':'n4b',u,n4St,n4Cam(),{shake:v=>v>N4.spit-.1&&v<N4.spit+.3?14:0})},
  tiro:(g,t)=>{const u=t-LT(11);if(u<TI.cctv){insOr(typeof binShot!=='undefined'&&binShot,g,t);return}shopShot(g,t,'tiro',u,tiroSt,tiroCam())},
  geiger:(g,t)=>{const u=t-LT(12);shopShot(g,t,'gei',u,geigerSt,geigerCam())},
  brillo:(g,t)=>{const u=t-LT(13);shopShot(g,t,'bri',u,brilloSt,[[0,1,540,960],[1.0,1,540,960],[3.4,1.75,540,880],[4.8,1.95,540,860]])},
  last:(g,t)=>{const u=t-LT(14);if(u>=LS.title){titleCard(g,t,u-LS.title);return}if(u>=LS.cut){snowV(g,t,1);return}
    if(u>=LS.under){heldShot(g,t,'und',(x,th)=>{const v=th-(t-u);underRender(v-LS.under);x.save();const gl=v>LS.glitch?1:0;if(gl)x.translate((hash(th*9)-.5)*60,0);cctvCam(x,RC,th,{mode:'n',gain:.95,con:1.02,br:1.4});x.restore();
      if(gl){for(let i=0;i<8;i++){const y=(hash(th*3+i)*H)|0,h=20+hash(i+th)*120;x.drawImage(x.canvas,0,y,W,h,(hash(th*5+i)-.5)*240,y,W,h)}}});SHOT={kind:'cam',date:'05-12-2026',sec:hms(3,7,19)+u,zoom:1,lift:1};return}
    shopShot(g,t,'last'+(u<LS.stand?0:u<LS.front?1:2),u,lastSt,[[0,1.95,540,860],[LS.stand,2.05,540,850],[LS.stand+.01,1.35,540,820],[LS.front,1.4,540,820],[LS.front+.01,1,540,960],[LS.under,1,540,960]])}};
window.COVER_AT=LT(0)+6.9;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT).concat([LT(1)+RS_CUT,LT(10)+N4.cut,LT(10)+N4.macro,LT(11)+TI.cctv,LT(14)+LS.stand,LT(14)+LS.front,LT(14)+LS.under]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(14)+LS.under;
