// ================== EL PLANO DE LA CÁMARA DE LA TIENDA ==================
// st: {mode,day,amb,dots,date,clock,ff,box,glowW:{idx:[a,n]},dish,girl,geiger,stain,frag,hand,tooth,lift,gain,menu}
function shopAlbItems(x,st){if(st.box)boxDraw(x,st);dishAlb(x,st);
  LOOSE.forEach((w,i)=>{if(st.hideW&&st.hideW.includes(i))return;watchAlb(x,w.X,w.Y,Object.assign({},w,{numc:st.glowW&&st.glowW[i]?150:96}))});
  if(st.stain)stainDraw(x,st.stain);if(st.frag)fragSmall(x,st.frag);if(st.geiger){geigerAlb(x);geigerNeedle(x,st.geiger.needle||0)}
  if(st.hand)ghostHand(x,st.hand);if(st.girl){girlAlb(x,st.girl);if(st.girl.held)watchAlb(x,st.girl.held.X,st.girl.held.Y,st.girl.held)}
  if(st.tooth)toothDraw(x,st.tooth)}
function shopEmiItems(x,st){if(st.glowW)for(const k in st.glowW){const w=k==='box'?null:LOOSE[+k];if(w){const [a,n]=st.glowW[k];watchEmi(x,w.X,w.Y,w,a,n)}}
  if(st.boxGlow)BOXW.forEach((w,i)=>{if(i<st.boxGlow[1])watchEmi(x,w.X,w.Y,w,st.boxGlow[0],12)});
  if(st.dish)dishEmi(x,st.dish);if(st.girl){girlEmiAll(x,st.girl);if(st.girl.held&&st.girl.heldGlow)watchEmi(x,st.girl.held.X,st.girl.held.Y,st.girl.held,st.girl.heldGlow[0],st.girl.heldGlow[1])}
  if(st.geiger&&st.geiger.led>0){const [X,Y]=GLED();const gr=x.createRadialGradient(X,Y,0,X,Y,26);gr.addColorStop(0,gy(255,st.geiger.led));gr.addColorStop(1,gy(255,0));x.fillStyle=gr;x.beginPath();x.arc(X,Y,26,0,TAU);x.fill();x.fillStyle=gy(255,st.geiger.led);x.beginPath();x.arc(X,Y,5,0,TAU);x.fill()}
  if(st.tip){const [X,Y,a]=st.tip;const gr=x.createRadialGradient(X,Y,0,X,Y,12);gr.addColorStop(0,gy(255,.45*a));gr.addColorStop(1,gy(255,0));x.fillStyle=gr;x.beginPath();x.arc(X,Y,12,0,TAU);x.fill();x.fillStyle=gy(255,a);x.beginPath();x.arc(X,Y,1.8,0,TAU);x.fill()}
  if(st.tooth&&st.tooth.glow){const T=st.tooth;x.fillStyle=gy(255,T.glow);x.beginPath();x.ellipse(T.X,T.Y,7,9,T.rot||0,0,TAU);x.fill()}}
function shopLights(st){const L=[];if(st.glowW)for(const k in st.glowW){const w=LOOSE[+k];if(w){const [a,n]=st.glowW[k];L.push([w.X,w.Y,w.r*6,.55*a*Math.min(1,n/12)])}}
  if(st.boxGlow)L.push([ct(.25,.56)[0],ct(.25,.56)[1],260,.25*st.boxGlow[0]*st.boxGlow[1]/12]);if(st.dish)L.push([DISH.X,DISH.Y,190,.6*st.dish]);
  if(st.girl){L.push(...girlLights(st.girl));if(st.girl.pale)L.push([st.girl.cx,st.girl.cy+st.girl.s*.6,st.girl.s*6.5,.38]);if(st.girl.held&&st.girl.heldGlow)L.push([st.girl.held.X,st.girl.held.Y,110,.25*st.girl.heldGlow[0]*Math.min(1,st.girl.heldGlow[1]/12)])}
  if(st.geiger&&st.geiger.led>0){const [X,Y]=GLED();L.push([X,Y,st.geiger.flash||120,.5*st.geiger.led])}if(st.tip)L.push([st.tip[0],st.tip[1],70,.18*st.tip[2]]);return L}
function shopRender(c,st){if(st.girl)st.girl._z=c.z||1;composeShop(c,{day:st.day||0,amb:st.amb??(st.mode==='n'?.004:0),dots:st.dots||0,street:st.street},x=>shopAlbItems(x,st),x=>shopEmiItems(x,st),()=>shopLights(st))}
// el plano: key, función de estado (v = segundos dentro del plano), keyframes de cámara [t,z,cx,cy]; off = desde dónde cuenta v
function shopShot(g,t,key,u,stF,camK,o={}){const off=t-u;heldShot(g,t,key,(x,th)=>{const v=th-off,st=stF(v),c=kfv(v,camK),cam={z:c[0],cx:c[1],cy:c[2]};shopRender(cam,st);
    const sh=o.shake?o.shake(v):0;x.save();if(sh)x.translate((hash(th*7.1)-.5)*sh,(hash(th*3.3)-.5)*sh);
    cctvCam(x,RC,th,{mode:st.mode,pix:cam.z>2?1+(cam.z-2)*.18:1,gain:st.gain,lift:st.lift,br:st.br,con:st.con,flash:st.flash});x.restore();if(o.after)o.after(x,v,st,th)});
  const v=tl(t)-off,st=stF(v),z=kfv(v,camK)[0];SHOT={kind:'cam',date:st.date,sec:st.clock,zoom:z,ff:st.ff,menu:st.menu||0,lift:st.liftLv||0};return st}
// ---------- cosas sueltas ----------
const FRAGP=(()=>{const [X,Y]=ct(.5,.47);return {X,Y}})();
function stainDraw(x,S){const {X,Y,k=1,seed=4}=S;x.save();x.translate(X,Y);x.scale(1,SQ);x.fillStyle=gy(12,.93);x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=(70+38*vn(i*.6,seed)+22*hash(seed+i))*k;i?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();
  for(let i=0;i<16;i++){const a=hash(seed+i*3.1)*TAU,r=(110+hash(i)*120)*k,rr2=(4+hash(i*2)*12)*k;x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,rr2,0,TAU);x.fill()}
  for(let i=0;i<5;i++){const a=hash(seed+i*7.7)*TAU;x.strokeStyle=gy(12,.9);x.lineWidth=5*k;x.beginPath();x.moveTo(Math.cos(a)*80*k,Math.sin(a)*80*k);x.lineTo(Math.cos(a)*(170+hash(i)*90)*k,Math.sin(a)*(170+hash(i)*90)*k);x.stroke()}
  x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(-20*k,-18*k,30*k,9*k,-.3,0,TAU);x.fill();x.restore()}
function fragSmall(x,F){x.save();x.translate(F.X,F.Y);x.rotate(F.rot||-.25);x.scale(F.s||1,(F.s||1)*.8);
  x.fillStyle=gy(176);x.beginPath();x.moveTo(-44,6);x.quadraticCurveTo(-30,-14,10,-12);x.lineTo(46,-6);x.lineTo(40,12);x.quadraticCurveTo(0,22,-40,16);x.closePath();x.fill();
  x.fillStyle=gy(90);for(let i=0;i<12;i++){x.beginPath();x.arc(-36+hash(i)*74,-6+hash(i*2)*18,2+hash(i*3)*3,0,TAU);x.fill()}
  x.fillStyle=gy(222);x.fillRect(-14,-30,16,22);x.fillRect(8,-28,18,20);x.fillStyle=gy(14,.9);x.beginPath();x.ellipse(30,10,24,10,0,0,TAU);x.fill();x.restore()}
function toothDraw(x,T){x.save();x.translate(T.X,T.Y);x.rotate(T.rot||0);x.fillStyle=gy(222);x.beginPath();x.moveTo(-6,-8);x.quadraticCurveTo(0,-12,6,-8);x.lineTo(5,3);x.lineTo(3,14);x.lineTo(0,6);x.lineTo(-3,14);x.lineTo(-5,3);x.closePath();x.fill();x.fillStyle=gy(14);x.beginPath();x.arc(0,10,3.5,0,TAU);x.fill();x.restore()}
function ghostHand(x,Hd){const {X,Y,k=1}=Hd;x.save();x.translate(X,Y);x.rotate(-.35);x.fillStyle=gy(176,k);x.beginPath();x.ellipse(0,0,34,24,0,0,TAU);x.fill();for(let i=0;i<4;i++){x.beginPath();x.ellipse(-30-(i===0?0:8)+(i-1.5)*2,-14+i*10,22,6,.2,0,TAU);x.fill()}
  x.fillStyle=gy(20,k);for(let i=0;i<4;i++){x.beginPath();x.arc(-50-(i===0?0:8)+(i-1.5)*2,-15+i*10,3.5,0,TAU);x.fill()}x.restore()}
// ---------- el ciclo «moja, afila, pinta» ----------
// devuelve manos, pincel y cosas de la cara para una fase: 'dip' (en el plato), 'lip' (en la boca), 'paint' (en el reloj de la mano izquierda)
const HELD=(()=>{const [X,Y]=ct(.47,.16);return {X:X+6,Y:Y+6,r:24,rot:.3,kind:'w',seed:31}})();
function cycleAt(G,u,K){// K: lista de [t, fase]; interpola la mano derecha entre posturas
  const pos={dip:[DISH.X-6,DISH.Y-18],paint:[HELD.X+38,HELD.Y-30],rest:[HELD.X+70,HELD.Y-10]};const Q=girlPose(Object.assign({},G,{look:G.look}));const mouth=Q.mouth;pos.lip=[mouth[0]+G.s*.75,mouth[1]+G.s*.95];
  let a=K[0],b=K[0];for(let i=0;i<K.length;i++){if(u>=K[i][0])a=K[i];if(u>=K[i][0])b=K[i+1]||K[i]}const k=b===a?1:ez(u,a[0]+(a[2]||0),b[0]);
  const pa=pos[a[1]],pb=pos[b[1]];let R=[lerp(pa[0],pb[0],k),lerp(pa[1],pb[1],k)];const ph=k<.5?a[1]:b[1];
  // pequeños movimientos: dentro de la fase
  if(ph==='paint'){R=[R[0]+Math.sin(u*9)*4,R[1]+Math.cos(u*7)*2]}if(ph==='lip'){R=[R[0]+Math.sin(u*14)*2,R[1]]}
  const tipOff=ph==='lip'?[-G.s*.62,-G.s*.86]:ph==='dip'?[-G.s*.3,G.s*.22]:[-G.s*.55,G.s*.26];const tip=[R[0]+tipOff[0],R[1]+tipOff[1]];const ang=ph==='lip'?.95:ph==='dip'?-1.25:-.7;
  return {R,brush:{tip,ang},ph,inMouth:ph==='lip'?clamp(1-Math.hypot(R[0]-pos.lip[0],R[1]-pos.lip[1])/40):0,k}}
