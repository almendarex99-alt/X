// ================== LA GARITA (cámara 3): mesa, monitor de la cámara 2, teléfono de pared, silla ==================
const OX0=-1.6,OX1=1.6,OZ0=0,OZ1=3.2,OH=2.6;
const DK={x0:-1.25,x1:.55,z0:2.5,z1:3.15,h:.75};          // mesa (hueco para las piernas entre x -.85 y .5)
const MONP={cx:-.25,y0:DK.h+.02,z0:2.6,w:.44,h:.38};      // monitor de tubo (pantalla mirando a la sala)
const PHONE={x:OX0+.01,y:1.42,z:1.15};                      // teléfono de pared (pared izquierda)
const CAM3={x:1.45,y:2.42,z:.12,yaw:-.8,pitch:-.42,F:900};
const T_HANG=WT(8,5.0),T_WALK3=WT(8,5.45),T_SIT3=T_SIT,T_ROLL3=T_SIT+.75,T_HIDE0=T_MOFF+.55;
function clockFace(x,wt){x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
  const [h,m,s]=clockHM(wt);const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();
  x.strokeStyle='#b02020';x.lineWidth=2;const sa=s/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
// la silla: rueda hacia atrás cuando se levanta para esconderse
function chairState(wt){if(wt<T_SIT3+.3)return {x:-.2,z:1.72,yaw:-.25};if(wt<T_HIDE0)return {x:-.2,z:lerp(1.72,1.98,ez(wt,T_SIT3+.35,T_ROLL3)),yaw:lerp(-.25,0,ez(wt,T_SIT3+.3,T_ROLL3))};
  const k=ez(wt,T_HIDE0,T_HIDE0+.9);return {x:lerp(-.2,.12,k),z:lerp(1.98,1.38,k),yaw:lerp(0,.55,k)}}
// estado del monitor: 1 encendido; al apagarlo el tubo se cierra en una raya y un punto
const monK=wt=>wt<T_MOFF?1:wt<T_MOFF+.14?1-ez(wt,T_MOFF,T_MOFF+.14)*.92:wt<T_MOFF+.5?.08*(1-ez(wt,T_MOFF+.14,T_MOFF+.5)):0;
// ---------- el celador en la garita ----------
function offAtt(wt){const cs=chairState(wt);
  // al teléfono, de cara al monitor (mira lo que pasa en la cámara 2 mientras habla)
  const PX=-1.18,PZ=1.22,PY=Math.atan2(MONP.cx-PX,MONP.z0-PZ);
  const ear=J=>vC(J.head,J.hf.R,-.085,J.hf.U,-.01,J.hf.F,.0),mouth=J=>vC(J.head,J.hf.R,-.05,J.hf.U,-.12,J.hf.F,.08);
  if(wt<T_WALK3){const sway=.015*Math.sin(wt*1.3),base=standP(PX+sway,PZ,PY,{stance:.12});base.py=.95;base.pitch=.04;base.hy=-.08+.05*Math.sin(wt*.7);base.hp=.08;base.hr=-.12;
    let J=skJoints(base,ATTC);const hs=vM(ear(J),mouth(J),.45),cr=[PHONE.x+.11,PHONE.y+.02,PHONE.z],hang=ez(wt,T_HANG,T_HANG+.4);
    const hand=hang>0?vM(hs,cr,hang):hs;const rest=vC([J.pel[0],.82,J.pel[2]],J.fr.R,.22,J.fr.F,.06);
    base.hands=[wt<T_HANG+.55?hand:vM(cr,vC([J.pel[0],.84,J.pel[2]],J.fr.R,-.22),ez(wt,T_HANG+.4,T_HANG+.8)),rest];base.hdir=[vN(vS(mouth(J),ear(J))),null];
    J=skJoints(base,ATTC);J.handset=hang<1?{a:hang>0?vM(ear(J),[cr[0],cr[1]+.09,cr[2]],hang):ear(J),b:hang>0?vM(mouth(J),[cr[0],cr[1]-.09,cr[2]],hang):mouth(J)}:null;return J}
  // camina a la silla (rodeándola) y se sienta de cara al monitor
  const SX=-.2,SZ=2.14;
  if(wt<T_SIT3){const P=mkPath([[PX,PZ],[-.75,1.95],[-.42,2.16],[SX,SZ]]),d=P.L*ez(wt,T_WALK3,T_SIT3),G=gait(P,d,ATTC,{step:.5});
    const yaw=d>P.L-.25?lerpAng(G.yaw,0,clamp((d-(P.L-.25))/.25)):G.yaw;return skJoints({x:G.x,z:G.z,yaw,py:G.py,pitch:.04,feet:G.feet},ATTC)}
  const seat=(c,pz)=>({x:c.x,z:c.z+.06,yaw:0,py:.6,pitch:-.06,feet:[[c.x-.13,.075,c.z+.42],[c.x+.13,.075,c.z+.4]],knee:[[0,.3,1],[0,.3,1]],hands:[[c.x-.21,DK.h+.03,DK.z0+.1],[c.x+.2,DK.h+.03,DK.z0+.08]],hp:.12});
  if(wt<T_HIDE0){let p;if(wt<T_SIT3+.55){const k=ez(wt,T_SIT3,T_SIT3+.55),st=standP(SX,SZ,0,{stance:.12}),s=seat({x:-.2,z:1.72});p=pMix(Object.assign(st,{pitch:.1}),Object.assign(s,{pitch:.32}),k,ATTC);if(k>.6)p.pitch=lerp(.32,-.06,(k-.6)/.4)}
    else p=seat(cs);
    // se apagan las luces: levanta la cabeza un momento
    if(wt>T_LOFF){p.hp=lerp(p.hp,-.35,ez(wt,T_LOFF+.1,T_LOFF+.4)*(1-ez(wt,T_LOFF+1.4,T_LOFF+2.1)));p.hy=.18*ez(wt,T_LOFF+.1,T_LOFF+.4)*(1-ez(wt,T_LOFF+1.4,T_LOFF+2.1))}
    // apaga el monitor: la mano derecha al botón
    if(wt>T_MOFF-.4){const k=ez(wt,T_MOFF-.4,T_MOFF)*(1-ez(wt,T_MOFF+.1,T_HIDE0));p.hands=[p.hands[0],vM(p.hands[1],[MONP.cx+.16,MONP.y0+.05,MONP.z0-.02],k)];p.pitch+= .12*k}
    return skJoints(p,ATTC)}
  // se escurre de la silla, se arrodilla y se mete de espaldas debajo de la mesa, hecho un ovillo
  const K0=seat({x:-.2,z:1.98}),K1={x:-.2,z:2.16,yaw:0,py:.62,pitch:.62,hunch:.3,feet:[[-.33,.075,2.0],[-.07,.075,1.92]],hands:[[-.42,DK.h+.03,DK.z0+.05],[0,DK.h+.03,DK.z0+.05]],hp:.2},
    K2={x:-.2,z:2.3,yaw:-.6,py:.42,pitch:1.05,hunch:.35,feet:[[-.18,.06,1.86],[.02,.06,1.95]],knee:[[0,-1,0],[0,-1,0]],hands:[[-.38,.03,2.62],[-.02,.03,2.64]],hp:-.3},
    K3={x:-.2,z:2.8,yaw:Math.PI,py:.13,pitch:.9,hunch:.55,feet:[[-.33,.075,2.42],[-.07,.075,2.4]],knee:[[0,1,-.4],[0,1,-.4]],hands:[[-.31,.3,2.5],[-.09,.32,2.48]],hp:.55,hy:.15};
  const L=[[T_HIDE0,K0],[T_HIDE0+.45,K1],[T_HIDE0+.95,K2],[T_HIDE0+1.65,K3]];let p=kfEval(L,wt,ATTC);
  if(wt>T_HIDE0+1.65){p=Object.assign({},K3);const b=Math.sin((wt-T_HIDE0)*5.5)*.012;p.py+=b;p.hy=.15+.25*Math.sin((wt-T_HIDE0)*.9)*ez(wt,T_HIDE0+2,T_HIDE0+2.6)}
  return skJoints(p,ATTC)}
// ---------- lo que se ve en el monitor: la cámara 2 en directo, recortada a 4:3 ----------
const [MONF,monf]=OFF(W,H),[MON43,mon43]=OFF(480,360);
function monFeed(t,wt){morgueFrame(rc9,wt,CAM2,{});cctv(monf,RC9,t,isIR(wt)?'ir':'lit',{soft:1.4});mon43.drawImage(MONF,0,H/2-405,W,810,0,0,480,360);
  mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.fillText('CAM 2',16,30);mon43.textAlign='right';mon43.fillText(dvrStr(wt),464,30);mon43.textAlign='left'}
// ---------- el mundo de la garita ----------
function officeWorld(wt,o={}){const Q=[],QB=[],ir=o.mode==='ir',lit=!ir&&lightsOn(wt),mk_=monK(wt);
  const env={lights:[],amb:ir?.03:lit?.22:.02,fall:ir?.09:.16,tint:ir?[1,1,1]:[1.02,1.0,.94],max:1.35};
  if(ir)env.lights.push({x:CAM3.x-.15,y:CAM3.y-.12,z:CAM3.z+.15,i:2.6,on:1});else if(lit)env.lights.push({x:-.3,y:2.5,z:1.6,i:1.0,on:1});
  if(mk_>0)env.lights.push({x:MONP.cx,y:MONP.y0+.2,z:MONP.z0-.25,i:(ir?.25:.1)*mk_,on:1});
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  // suelo de terrazo, paredes pintadas (zócalo verde oscuro) y techo de placas
  for(let x=OX0;x<OX1-1e-6;x+=.4)for(let z=OZ0;z<OZ1-1e-6;z+=.4){const x2=Math.min(OX1,x+.4),z2=Math.min(OZ1,z+.4);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[150,142,128].map(v=>v*(.95+.08*hash(x*5+z*11))));quadW(QB,[[x,OH,z],[x2,OH,z],[x2,OH,z2],[x,OH,z2]],[184,184,178],{f:tileF(1,1,'rgba(0,0,0,.22)')})}
  const wl=[200,204,184],wd=[96,122,104];
  for(let x=OX0;x<OX1-1e-6;x+=.8){const x2=Math.min(OX1,x+.8);quadW(QB,[[x,OH,OZ1],[x2,OH,OZ1],[x2,1.0,OZ1],[x,1.0,OZ1]],wl);quadW(QB,[[x,1.0,OZ1],[x2,1.0,OZ1],[x2,0,OZ1],[x,0,OZ1]],wd)}
  for(let z=OZ0;z<OZ1-1e-6;z+=.8){const z2=Math.min(OZ1,z+.8);quadW(QB,[[OX0,OH,z],[OX0,OH,z2],[OX0,1.0,z2],[OX0,1.0,z]],wl.map(v=>v*.93));quadW(QB,[[OX0,1.0,z],[OX0,1.0,z2],[OX0,0,z2],[OX0,0,z]],wd.map(v=>v*.93));
    quadW(QB,[[OX1,OH,z2],[OX1,OH,z],[OX1,1.0,z],[OX1,1.0,z2]],wl.map(v=>v*.88));quadW(QB,[[OX1,1.0,z2],[OX1,1.0,z],[OX1,0,z],[OX1,0,z2]],wd.map(v=>v*.88))}
  // puerta (pared derecha) y el fluorescente del techo
  quadW(QB,[[OX1-.005,2.05,2.95],[OX1-.005,2.05,2.1],[OX1-.005,0,2.1],[OX1-.005,0,2.95]],[120,104,84],{bias:.05});
  {const on=lit;obox(QB,-.3,1.6,0,1.25,.3,OH-.07,OH-.005,on?[255,255,248]:[140,140,136],{bias:.02});if(on)QB.push({p:[[-.4,OH-.08,1.6],[-.2,OH-.08,1.6],[-.3,OH-.08,1.7]],c:[0,0,0],a:0,f:(g,K)=>{const p=K.P(-.3,OH-.09,1.6);if(p)glowAt(g,p[0],p[1],K.F*.8/p[2],[240,245,235],.32)}})}
  // reloj (marca la hora del grabador), calendario, el cuadrante de turnos
  QB.push({p:[[.0,2.1,OZ1-.01],[.3,2.1,OZ1-.01],[.3,1.8,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.03,2.12,OZ1-.01],[.29,2.12,OZ1-.01],[.03,1.86,OZ1-.01],[.29,1.86,OZ1-.01]],200,200,x=>clockFace(x,wt),{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[1.12,1.4,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[.72,1.4,OZ1-.01],[1.12,1.4,OZ1-.01]],200,275,x=>x.drawImage(calTex(),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[-1.2,1.75,OZ1-.01],[-.7,1.75,OZ1-.01],[-.7,1.25,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[-1.2,1.75,OZ1-.01],[-.75,1.75,OZ1-.01],[-1.2,1.15,OZ1-.01],[-.75,1.15,OZ1-.01]],180,240,x=>x.drawImage(rosterTex(),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  // teléfono de pared (con el auricular en su horquilla si no lo tiene en la mano)
  cube(Q,S0,PHONE.x,PHONE.x+.07,PHONE.y-.13,PHONE.y+.13,PHONE.z-.09,PHONE.z+.09,[58,56,52]);
  const J=o.noFig?null:offAtt(wt);const hs=J&&J.handset;
  if(!hs)lineItem(Q,[[PHONE.x+.1,PHONE.y+.1,PHONE.z],[PHONE.x+.1,PHONE.y-.1,PHONE.z]],[44,42,40],.045,{bias:.02});
  {const top=hs?hs.b:[PHONE.x+.1,PHONE.y-.11,PHONE.z],pts=[];for(let i=0;i<=24;i++){const k=i/24,b=vM([PHONE.x+.08,PHONE.y-.12,PHONE.z+.04],top,k);b[1]-=Math.sin(k*Math.PI)*(hs?.18:.28);b[0]+=.012*Math.sin(k*60);b[2]+=.012*Math.cos(k*60);pts.push(b)}lineItem(Q,pts,[40,38,36],.009,{bias:.03})}
  if(hs)lineItem(Q,[hs.a,vM(hs.a,hs.b,.5),hs.b],[44,42,40],.045,{bias:-.02});
  // la mesa: tablero, cajonera a la izquierda, panel a la derecha y faldón del fondo (hueco para las piernas)
  const wood=[150,112,76],mt=[112,116,118];
  cube(Q,S0,DK.x0,DK.x1,DK.h-.035,DK.h,DK.z0,DK.z1,wood);
  cube(Q,S0,DK.x0+.02,-.85,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.92),{front:(g,K,it,q)=>{for(let i=0;i<3;i++){const y=.12+i*.21,a=K.P(-1.07,y+.1,DK.z0+.015),b=K.P(-1.03,y+.1,DK.z0+.015);if(a&&b){g.strokeStyle='rgba(30,22,14,.7)';g.lineWidth=Math.max(1,K.F*.012/it.d);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  cube(Q,S0,DK.x1-.04,DK.x1,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.9));
  cube(Q,S0,-.85,DK.x1-.04,.15,DK.h-.035,DK.z1-.05,DK.z1-.03,wood.map(v=>v*.7),{bias:-.12});
  // monitor de tubo: carcasa que se estrecha hacia atrás y la pantalla con la cámara 2
  const M=MONP,mx0=M.cx-M.w/2,mx1=M.cx+M.w/2,my1=M.y0+M.h;
  cube(Q,S0,mx0,mx1,M.y0,my1,M.z0,M.z0+.12,[196,192,178]);cube(Q,S0,mx0+.07,mx1-.07,M.y0+.04,my1-.05,M.z0+.12,M.z0+.42,[180,176,162]);
  Q.push({p:[[mx0+.03,my1-.03,M.z0-.003],[mx1-.03,my1-.03,M.z0-.003],[mx1-.03,M.y0+.06,M.z0-.003],[mx0+.03,M.y0+.06,M.z0-.003]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
    const P4=[[mx0+.035,my1-.035,M.z0-.004],[mx1-.035,my1-.035,M.z0-.004],[mx0+.035,M.y0+.065,M.z0-.004],[mx1-.035,M.y0+.065,M.z0-.004]];
    texQuad(g,K,P4,480,360,x=>{x.fillStyle='#0b0d0c';x.fillRect(0,0,480,360);if(mk_>0){if(mk_>=.99)x.drawImage(MON43,0,0);else{const hh=Math.max(2,360*Math.max(0,(mk_-.08)/.92)),ww=mk_>.08?480:480*mk_/.08;x.globalAlpha=.95;x.drawImage(MON43,(480-ww)/2,(360-hh)/2,ww,hh);x.globalAlpha=1}}
      const gl=x.createLinearGradient(0,0,480,360);gl.addColorStop(0,'rgba(255,255,255,.08)');gl.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,480,360)},{L:mk_>0?1:clamp(it.L*.6,0,1),fk:0,fc:[0,0,0]});
    const c=K.P(M.cx,M.y0+.2,M.z0-.01);if(c&&mk_>0)glowAt(g,c[0],c[1],K.F*.35/c[2],ir?[255,255,255]:[190,230,210],.25*mk_)}});
  // piloto del monitor y el vídeo/multiplexor con su reloj
  Q.push({p:[[mx1-.05,M.y0+.03,M.z0-.01],[mx1-.04,M.y0+.03,M.z0-.01],[mx1-.05,M.y0+.04,M.z0-.01]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const p=K.P(mx1-.05,M.y0+.035,M.z0-.012);if(p)glowAt(g,p[0],p[1],K.F*.03/p[2],mk_>0?[90,255,120]:[255,150,60],.9)}});
  cube(Q,S0,.08,.5,DK.h,DK.h+.09,2.62,2.98,[44,44,46],{front:(g,K,it)=>{const P4=[[.1,DK.h+.08,2.619],[.48,DK.h+.08,2.619],[.1,DK.h+.01,2.619],[.48,DK.h+.01,2.619]];texQuad(g,K,P4,380,70,x=>{x.fillStyle='#262628';x.fillRect(0,0,380,70);x.fillStyle='#0a1a10';x.fillRect(200,16,150,38);x.fillStyle='#5dff8a';x.font='bold 30px monospace';x.fillText(dvrStr(wt).slice(0,5),210,46);x.fillStyle='#3a3a3c';x.fillRect(20,28,150,10);x.fillStyle='#ff3030';x.beginPath();x.arc(185,35,5,0,7);x.fill()},{L:1,fk:0,fc:[0,0,0]})}});
  // libro de registro abierto, bolígrafo y taza
  quadW(Q,[[-.72,DK.h+.004,2.6],[-.38,DK.h+.004,2.6],[-.38,DK.h+.004,2.84],[-.72,DK.h+.004,2.84]],[226,222,206],{bias:.03,f:(g,K,it)=>{g.strokeStyle='rgba(40,40,80,.45)';g.lineWidth=1;for(let i=1;i<9;i++){const a=K.P(-.7,DK.h+.005,2.6+i*.026),b=K.P(-.4,DK.h+.005,2.6+i*.026);if(a&&b){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  cube(Q,S0,-.24-.04,-.24+.04,DK.h,DK.h+.1,2.92,3.0,[200,40,36]);
  // la silla de oficina (cinco patas con ruedas, pistón, asiento y respaldo)
  const cs=chairState(wt),cf=[Math.sin(cs.yaw),0,Math.cos(cs.yaw)],cr=[Math.cos(cs.yaw),0,-Math.sin(cs.yaw)],CP=(r,y,f)=>[cs.x+cr[0]*r+cf[0]*f,y,cs.z+cr[2]*r+cf[2]*f];
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+cs.yaw,e=[cs.x+Math.sin(a)*.3,.06,cs.z+Math.cos(a)*.3];lineItem(Q,[[cs.x,.08,cs.z],e],[34,34,36],.03);obox(Q,e[0],e[2],a,.05,.03,0,.05,[20,20,22])}
  lineItem(Q,[[cs.x,.08,cs.z],[cs.x,.42,cs.z]],[60,60,64],.04);
  obox(Q,cs.x,cs.z,cs.yaw,.46,.46,.42,.49,[52,58,70]);
  const bk=[CP(-.21,.55,-.24),CP(.21,.55,-.24),CP(.21,.95,-.27),CP(-.21,.95,-.27)];quadW(Q,bk,[48,54,66]);quadW(Q,[bk[1],bk[0],bk[3],bk[2]],[40,46,56]);
  lineItem(Q,[CP(0,.44,-.2),CP(0,.6,-.25)],[30,30,32],.03);
  // la figura
  if(J)Q.push(figItem(J,ATTC,{lit:o.lit,hl:ir?[0,0]:[0,-.3]}));
  return {QB,Q,env}}
function calTex(){return txc('cal97',200,275,(x,w,h)=>{x.fillStyle='#f4f1e6';x.fillRect(0,0,w,h);x.fillStyle='#2b4a8a';x.fillRect(0,0,w,70);x.fillStyle='#fff';x.font='bold 24px Inter';x.textAlign='center';x.fillText('NOVIEMBRE',w/2,32);x.font='bold 22px Inter';x.fillText('1997',w/2,60);
  x.fillStyle='#333';x.font='15px Inter';let d=1;for(let r=0;r<5;r++)for(let c=0;c<7;c++){const n=r*7+c-5;if(n>=1&&n<=30){x.fillStyle=n===14?'#c01818':'#333';x.fillText(String(n),20+c*27,100+r*34);if(n<14){x.strokeStyle='rgba(180,20,20,.7)';x.lineWidth=2;x.beginPath();x.moveTo(10+c*27,88+r*34);x.lineTo(30+c*27,104+r*34);x.stroke()}}}
  x.fillStyle='#555';x.font='12px Inter';x.fillText('HOSPITAL PROVINCIAL',w/2,h-12)})}
function rosterTex(){return txc('roster',180,240,(x,w,h)=>{x.fillStyle='#ecebe2';x.fillRect(0,0,w,h);x.fillStyle='#222';x.font='bold 16px Inter';x.fillText('TURNOS NOCHE',14,26);x.font='12px Inter';
  for(let i=0;i<12;i++){x.fillStyle='rgba(30,30,30,.7)';x.fillRect(14,44+i*15,60+hash(i*3.3)*80,4);x.fillRect(150,44+i*15,16,4)}x.fillStyle='rgba(200,160,40,.6)';x.fillRect(10,40+7*15,160,12)})}
function officeFrame(g,t,wt,cam,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),K=cam3(cam),opt={mode,noFig:o.noFig};
  if(monK(wt)>0)monFeed(t,wt);
  const M=officeWorld(wt,opt);
  g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return K}
const [RC3,rc3]=OFF(W,H);
function cam3Shot(g,t,wt,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),z=o.zoom||1;
  const K=officeFrame(rc3,t,wt,CAM3,{mode});const src=digiZoom(RC3,K,o.at||[-.3,.6,2.4],z);cctv(g,src,t,mode,{soft:.7});SHOT={kind:'cctv',cam:3,place:'CONTROL',ir:mode==='ir',zoom:z,wt}}
