// ================== EL CUARTO DE CONTROL (cámara 3): mesa, monitor, vídeo y multiplexor, cintas, flexo, silla ==================
const OX0=-1.6,OX1=1.6,OZ0=0,OZ1=3.2,OH=2.6;
const DK={x0:-1.25,x1:.55,z0:2.5,z1:3.15,h:.75};
const MONP={cx:.0,y0:DK.h+.02,z0:2.6,w:.44,h:.38};
const VCR={x0:-.72,x1:-.3,z0:2.6,z1:2.95,h:.09};                 // vídeo de lapso de tiempo
const MUX={x0:-.68,x1:-.34,z0:2.64,z1:2.92,h:.06};                // multiplexor encima del vídeo (botones 1-4)
const TAPES={x:-1.0,z:2.7};                                     // pila de cintas (02-03, 03-03, 05-03)
const LAMP={x:-1.12,z:3.0};
const PHONE={x:OX0+.01,y:1.42,z:1.15};
const CAM3={x:1.25,y:2.35,z:0.45,yaw:-0.765,pitch:-0.532,F:1100};
const CHAIR={x:-.35,z:1.98};
// ---------- qué sale en el monitor ----------
// n=5: pantalla azul del vídeo hasta que pulsa PLAY; luego la cinta del 02-03 · n=6: la cámara 1 en directo; al pulsar el 3, la cámara 3 (esta sala)
const C5_TAPE_U0=.25;     // desde dónde arranca la cinta de la noche 1
function monSrc(n,u){if(n===5)return u<C5_PLAY?{kind:'blue'}:{kind:'tape',n:1,u:C5_TAPE_U0+(u-C5_PLAY)};if(n===6)return u<N6_BTN?{kind:'cam1'}:{kind:'cam3'};return {kind:'off'}}
// ---------- el vigilante sentado ----------
function seatP(){const c=CHAIR;return {x:c.x,z:c.z+.06,yaw:0,py:.6,pitch:-.06,feet:[[c.x-.13,.075,c.z+.42],[c.x+.13,.075,c.z+.4]],knee:[[0,.3,1],[0,.3,1]],hands:[[c.x-.21,DK.h+.03,DK.z0+.1],[c.x+.2,DK.h+.03,DK.z0+.08]],hp:.14}}
const tapeSlot=[(VCR.x0+VCR.x1)/2-.05,DK.h+.055,VCR.z0-.005],playBtn=[VCR.x1-.07,DK.h+.03,VCR.z0-.006],muxBtn=k=>[MUX.x0+.06+k*.075,DK.h+VCR.h+.03,MUX.z0-.006];
function tapeTop(){return [TAPES.x,DK.h+.025*3+.012,TAPES.z]}
function guardCtrl(n,u){const p=seatP();p.py+=.004*Math.sin(u*2.1);
  if(n===5){const L=p.hands[0],R=p.hands[1];
    // la mano izquierda coge la cinta de arriba, la lleva al vídeo y la mete; la derecha pulsa PLAY
    const k1=ez(u,0,C5_TAPE),k2=ez(u,C5_TAPE+.1,C5_IN-.12),k3=ez(u,C5_IN-.12,C5_IN),k4=ez(u,C5_IN+.15,C5_IN+.6);
    let lh=vM(L,tapeTop(),k1);lh=vM(lh,vC(tapeSlot,[0,0,-1],.12),k2);lh=vM(lh,vC(tapeSlot,[0,0,-1],.03),k3);lh=vM(lh,L,k4);
    const r1=ez(u,C5_PLAY-.45,C5_PLAY-.08),r2=ez(u,C5_PLAY+.15,C5_PLAY+.6),rh=vM(vM(R,vC(playBtn,[0,0,-1],.01),r1),R,r2);
    p.hands=[lh,rh];p.pitch=-.06+.1*Math.max(k1*(1-k4),r1*(1-r2));p.tw=-.25*k1*(1-k2)+.15*k2*(1-k4);p.hp=.18+.1*k1*(1-k4);
    // mirando el monitor: se acerca un poco al ver la cinta
    p.pitch+=.08*ez(u,C5_PLAY+.6,C5_PLAY+2.2);return {J:skJoints(p,VIGC),tape:u<C5_IN?(u<C5_TAPE?{at:'stack'}:{at:'hand'}):{at:'in',k:ez(u,C5_IN-.12,C5_IN+.05)}}}
  if(n===6){const R=p.hands[1];
    // el frío en la nuca: la mano derecha detrás del cuello, despacio
    const nk=ez(u,N6_NAPE-.2,N6_NAPE+.25)*(1-ez(u,N6_NAPE+1.2,N6_NAPE+1.6));
    // pulsa el 3 del multiplexor y se queda con la mano ahí, helado
    const b=ez(u,N6_BTN-.55,N6_BTN-.05),press=u>N6_BTN-.05&&u<N6_BTN+.12?.008:0;let rh=vM(R,vC(muxBtn(2),[0,0,-1],.012-press),b);
    const J0=skJoints(p,VIGC);if(nk>0){const tgt=vC(J0.nt,J0.hf.F,-.085,J0.hf.R,.02);rh=vM(rh,tgt,nk);p.elb=[null,vC([0,0,0],J0.up.R,.6,J0.up.U,-.2,J0.up.F,-.2)]}
    p.hands=[p.hands[0],rh];p.hp=.14+.1*nk;
    // al ver la cámara 3: se queda rígido, tiembla, no se gira
    const fr=ez(u,N6_BTN+1.2,N6_BTN+2.2),tr=fr*(.006+.006*ez(u,N6_BEND0,N6_BEND1));p.pitch=-.06-.05*fr+tr*Math.sin(u*41);p.hr=tr*2*Math.sin(u*37+1);p.hunch=.08*fr;
    p.hy=-.05*ez(u,N6_BEND0+.8,N6_BEND1)+tr*Math.sin(u*29);return {J:skJoints(p,VIGC)}}
  return {J:skJoints(p,VIGC)}}
// ---------- la figura, esta noche: cruza desde la esquina, se queda detrás de la silla, se inclina hasta su oreja y mira a la cámara ----------
const GPATH6=mkPath([[-1.45,.7],[-1.0,1.1],[-.58,1.42]]);
const G6_STAND=[-.58,1.42];
function greyCtrl(n,u,G){if(n!==6)return null;const gh=G?G.J.head:[-.2,1.3,1.8];
  const faceYaw=(x,z)=>Math.atan2(gh[0]-x,gh[2]-z);
  if(u<N6_WALK1){const d=GPATH6.L*ez(u,N6_WALK0,N6_WALK1),Gt=gait(GPATH6,d,GREYC,{step:.56,py:.95});const p=greyPose(Gt.x,Gt.z,Gt.yaw,{hp:.1});p.feet=Gt.feet;p.py=Gt.py;
    const J0=skJoints(p,GREYC);p.hands=[0,1].map(j=>vC(J0.arms[j].sh,J0.up.U,-.66*GREYC.s,J0.up.R,(j?1:-1)*.04,J0.up.F,.03+.05*Math.sin(d*3+j*Math.PI)));return skJoints(p,GREYC)}
  const [x,z]=G6_STAND,y0=GPATH6.yaw(GPATH6.L),y1=faceYaw(x,z),k=ez(u,N6_WALK1,N6_WALK1+.8),yaw=lerpAng(y0,y1,k);
  let p=greyPose(x,z,yaw,{hp:.18,pitch:.08});p.feet=turnFeet(x,z,y0,y1,k,.09);
  // se inclina: el cuerpo se dobla hacia delante y la cabeza baja junto a su oreja izquierda
  const bk=ez(u,N6_BEND0,N6_BEND1);if(bk>0){p.pitch=lerp(.08,.62,bk);p.hunch=lerp(.12,.38,bk);p.hp=lerp(.18,-.15,bk);p.hr=lerp(.16,.32,bk);p.x=x+Math.sin(yaw)*.1*bk;p.z=z+Math.cos(yaw)*.1*bk;p.py=lerp(.95,.9,bk)*GREYC.s}
  let J=skJoints(p,GREYC);
  // mira a la cámara: la cabeza gira de golpe, sin mover el cuerpo
  if(u>N6_LOOK-.02){const toC=[CAM3.x-J.head[0],CAM3.y-J.head[1],CAM3.z-J.head[2]],want=Math.atan2(toC[0],toC[2]);let d=want-yaw;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
    const kk=u<N6_LOOK+.16?ease(seg01(u,N6_LOOK,N6_LOOK+.16))*1.08:1+.08*Math.exp(-(u-N6_LOOK-.16)*9)*Math.cos((u-N6_LOOK)*30);p.hy=d*kk;p.hp=lerp(p.hp,-.35,clamp(kk));p.hr=p.hr*.6;J=skJoints(p,GREYC)}
  // las manos: cuelgan muy por debajo de las rodillas; al inclinarse, una se apoya en el respaldo
  return J}
// ---------- el mundo del cuarto de control ----------
function officeWorld(n,u,o={}){const Q=[],QB=[],G=o.noFig?null:guardCtrl(n,u),F=o.noFig?null:greyCtrl(n,u,G),ms=monSrc(n,u);
  const env={lights:[],amb:.03,fall:.55,tint:[1.04,.98,.9],max:1.35};
  env.lights.push({x:LAMP.x+.12,y:1.05,z:LAMP.z-.18,i:.75,on:1});                      // el flexo
  env.lights.push({x:MONP.cx,y:MONP.y0+.2,z:MONP.z0-.25,i:ms.kind==='blue'?.22:.12,on:1});// el monitor
  env.lights.push({x:OX1-.2,y:2.2,z:2.55,i:.06,on:1});                                 // el piloto de emergencia de la puerta
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  for(let x=OX0;x<OX1-1e-6;x+=.4)for(let z=OZ0;z<OZ1-1e-6;z+=.4){const x2=Math.min(OX1,x+.4),z2=Math.min(OZ1,z+.4);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[150,142,128].map(v=>v*(.95+.08*hash(x*5+z*11))));quadW(QB,[[x,OH,z],[x2,OH,z],[x2,OH,z2],[x,OH,z2]],[184,184,178],{f:tileF(1,1,'rgba(0,0,0,.22)')})}
  const wl=[196,198,184],wd=[92,112,124];
  for(let x=OX0;x<OX1-1e-6;x+=.8){const x2=Math.min(OX1,x+.8);quadW(QB,[[x,OH,OZ1],[x2,OH,OZ1],[x2,1.0,OZ1],[x,1.0,OZ1]],wl);quadW(QB,[[x,1.0,OZ1],[x2,1.0,OZ1],[x2,0,OZ1],[x,0,OZ1]],wd)}
  for(let z=OZ0;z<OZ1-1e-6;z+=.8){const z2=Math.min(OZ1,z+.8);quadW(QB,[[OX0,OH,z],[OX0,OH,z2],[OX0,1.0,z2],[OX0,1.0,z]],wl.map(v=>v*.93));quadW(QB,[[OX0,1.0,z],[OX0,1.0,z2],[OX0,0,z2],[OX0,0,z]],wd.map(v=>v*.93));
    quadW(QB,[[OX1,OH,z2],[OX1,OH,z],[OX1,1.0,z],[OX1,1.0,z2]],wl.map(v=>v*.88));quadW(QB,[[OX1,1.0,z2],[OX1,1.0,z],[OX1,0,z],[OX1,0,z2]],wd.map(v=>v*.88))}
  quadW(QB,[[OX1-.005,2.05,2.95],[OX1-.005,2.05,2.1],[OX1-.005,0,2.1],[OX1-.005,0,2.95]],[120,104,84],{bias:.05});
  obox(QB,-.3,1.6,0,1.25,.3,OH-.07,OH-.005,[140,140,136],{bias:.02});
  // reloj, calendario y parte de rondas
  QB.push({p:[[.0,2.1,OZ1-.01],[.3,2.1,OZ1-.01],[.3,1.8,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.03,2.12,OZ1-.01],[.29,2.12,OZ1-.01],[.03,1.86,OZ1-.01],[.29,1.86,OZ1-.01]],200,200,x=>clockFace(x,NIGHT[n].s0+u),{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})});
  {const day=n===5?5:6;QB.push({p:[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[1.12,1.4,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[.72,1.4,OZ1-.01],[1.12,1.4,OZ1-.01]],200,280,x=>calTaller(x,200,280,day),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})})}
  QB.push({p:[[-1.2,1.75,OZ1-.01],[-.7,1.75,OZ1-.01],[-.7,1.25,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[-1.2,1.75,OZ1-.01],[-.75,1.75,OZ1-.01],[-1.2,1.15,OZ1-.01],[-.75,1.15,OZ1-.01]],180,240,x=>x.drawImage(roundsTex(n),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  // teléfono de pared
  cube(Q,S0,PHONE.x,PHONE.x+.07,PHONE.y-.13,PHONE.y+.13,PHONE.z-.09,PHONE.z+.09,[58,56,52]);lineItem(Q,[[PHONE.x+.1,PHONE.y+.1,PHONE.z],[PHONE.x+.1,PHONE.y-.1,PHONE.z]],[44,42,40],.045,{bias:.02});
  {const pts=[];for(let i=0;i<=24;i++){const k=i/24,b=vM([PHONE.x+.08,PHONE.y-.12,PHONE.z+.04],[PHONE.x+.1,PHONE.y-.11,PHONE.z],k);b[1]-=Math.sin(k*Math.PI)*.28;b[0]+=.012*Math.sin(k*60);b[2]+=.012*Math.cos(k*60);pts.push(b)}lineItem(Q,pts,[40,38,36],.009,{bias:.03})}
  // la mesa
  const wood=[150,112,76];
  cube(Q,S0,DK.x0,DK.x1,DK.h-.035,DK.h,DK.z0,DK.z1,wood);
  cube(Q,S0,DK.x0+.02,-.85,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.92));
  cube(Q,S0,DK.x1-.04,DK.x1,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.9));
  cube(Q,S0,-.85,DK.x1-.04,.15,DK.h-.035,DK.z1-.05,DK.z1-.03,wood.map(v=>v*.7),{bias:-.12});
  // el monitor de tubo
  const M=MONP,mx0=M.cx-M.w/2,mx1=M.cx+M.w/2,my1=M.y0+M.h;
  cube(Q,S0,mx0,mx1,M.y0,my1,M.z0,M.z0+.12,[196,192,178]);cube(Q,S0,mx0+.07,mx1-.07,M.y0+.04,my1-.05,M.z0+.12,M.z0+.42,[180,176,162]);
  Q.push({p:[[mx0+.03,my1-.03,M.z0-.003],[mx1-.03,my1-.03,M.z0-.003],[mx1-.03,M.y0+.06,M.z0-.003],[mx0+.03,M.y0+.06,M.z0-.003]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
    const P4=[[mx0+.035,my1-.035,M.z0-.004],[mx1-.035,my1-.035,M.z0-.004],[mx0+.035,M.y0+.065,M.z0-.004],[mx1-.035,M.y0+.065,M.z0-.004]];
    texQuad(g,K,P4,480,360,x=>{x.fillStyle='#0b0d0c';x.fillRect(0,0,480,360);if(ms.kind!=='off')x.drawImage(o.monPrev?MON43P:MON43,0,0);
      const gl=x.createLinearGradient(0,0,480,360);gl.addColorStop(0,'rgba(255,255,255,.08)');gl.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,480,360)},{L:1,fk:0,fc:[0,0,0]});
    const c=K.P(M.cx,M.y0+.2,M.z0-.01);if(c)glowAt(g,c[0],c[1],K.F*.35/c[2],ms.kind==='blue'?[90,120,255]:[190,220,210],.22)}});
  Q.push({p:[[mx1-.05,M.y0+.03,M.z0-.01],[mx1-.04,M.y0+.03,M.z0-.01],[mx1-.05,M.y0+.04,M.z0-.01]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const p=K.P(mx1-.05,M.y0+.035,M.z0-.012);if(p)glowAt(g,p[0],p[1],K.F*.03/p[2],[90,255,120],.9)}});
  // el vídeo (con la ranura, el reloj y PLAY) y, encima, el multiplexor con los botones de cámara
  cube(Q,S0,VCR.x0,VCR.x1,DK.h,DK.h+VCR.h,VCR.z0,VCR.z1,[44,44,46],{front:(g,K,it)=>{const P4=[[VCR.x0+.01,DK.h+VCR.h-.008,VCR.z0-.001],[VCR.x1-.01,DK.h+VCR.h-.008,VCR.z0-.001],[VCR.x0+.01,DK.h+.008,VCR.z0-.001],[VCR.x1-.01,DK.h+.008,VCR.z0-.001]];
    texQuad(g,K,P4,420,80,x=>{x.fillStyle='#262628';x.fillRect(0,0,420,80);x.fillStyle='#0c0c0e';x.fillRect(40,22,190,26);x.fillStyle='#3a3a3c';x.fillRect(44,26,182,18);
      x.fillStyle='#0a1a10';x.fillRect(248,16,110,34);x.fillStyle='#5dff8a';x.font='bold 26px monospace';x.fillText(hmsStr(NIGHT[n].s0+u).slice(0,5),254,42);
      const pl=monSrc(n,u).kind==='tape';x.fillStyle=pl?'#5dff8a':'#2a4a30';x.font='bold 14px monospace';x.fillText(pl?'▶ PLAY':'',254,64);x.fillStyle='#ff3030';x.beginPath();x.arc(370,34,5,0,7);x.fill();
      x.fillStyle='#555';[0,1,2,3].forEach(i=>x.fillRect(250+i*34,66,26,8));x.fillStyle='#8a8a8a';x.font='11px Inter';x.fillText('TIME LAPSE  24H',44,66)},{L:1,fk:0,fc:[0,0,0]})}});
  cube(Q,S0,MUX.x0,MUX.x1,DK.h+VCR.h,DK.h+VCR.h+MUX.h,MUX.z0,MUX.z1,[176,176,170],{front:(g,K,it)=>{const sel=monSrc(n,u).kind==='cam3'?2:0,P4=[[MUX.x0+.01,DK.h+VCR.h+MUX.h-.006,MUX.z0-.001],[MUX.x1-.01,DK.h+VCR.h+MUX.h-.006,MUX.z0-.001],[MUX.x0+.01,DK.h+VCR.h+.006,MUX.z0-.001],[MUX.x1-.01,DK.h+VCR.h+.006,MUX.z0-.001]];
    texQuad(g,K,P4,340,60,x=>{x.fillStyle='#b0b0aa';x.fillRect(0,0,340,60);for(let i=0;i<4;i++){x.fillStyle='#303032';x.fillRect(30+i*72,18,48,30);x.fillStyle='#ddd';x.font='bold 18px Inter';x.textAlign='center';x.fillText(String(i+1),54+i*72,39);
      x.fillStyle=(n===6&&i===sel)?'#ff5030':'#402018';x.beginPath();x.arc(54+i*72,10,4,0,7);x.fill()}},{L:clamp(it.L*1.2,0,1.1),fk:0,fc:[0,0,0]})}});
  // la pila de cintas con sus etiquetas (la de arriba, la del 02-03, la coge y la mete en el vídeo)
  {const tp=G&&G.tape,labels=['05-03','03-03','02-03'];for(let i=0;i<3;i++){if(i===2&&n===5&&tp&&tp.at!=='stack')continue;const y=DK.h+i*.025;tapeBox(Q,TAPES.x,y,TAPES.z,0,labels[i])}
    if(n===5&&tp&&tp.at==='hand'){const h=G.J.arms[0].ht;tapeBox(Q,h[0],h[1]-.012,h[2]+.02,0,'02-03')}
    if(n===5&&tp&&tp.at==='in'&&tp.k<1){const z=lerp(tapeSlot[2]-.04,tapeSlot[2]+.1,tp.k);tapeBox(Q,tapeSlot[0],tapeSlot[1]-.012,z,0,'02-03',{clipZ:VCR.z0})}}
  // el flexo
  {const b=[LAMP.x,DK.h,LAMP.z];cube(Q,S0,b[0]-.07,b[0]+.07,DK.h,DK.h+.02,b[2]-.07,b[2]+.07,[40,40,42]);lineItem(Q,[[b[0],DK.h+.02,b[2]],[b[0]+.02,1.12,b[2]-.05],[b[0]+.12,1.12,b[2]-.18]],[40,40,42],.014,{bias:.02});
    obox(Q,b[0]+.12,b[2]-.2,0,.12,.1,1.04,1.11,[40,40,42],{bias:.03});Q.push({p:[[b[0]+.1,1.03,b[2]-.2],[b[0]+.14,1.03,b[2]-.2],[b[0]+.12,1.03,b[2]-.16]],c:[0,0,0],a:0,bias:.12,f:(g,K)=>{const p=K.P(b[0]+.12,1.03,b[2]-.2);if(p){glowAt(g,p[0],p[1],K.F*.3/p[2],[255,220,160],.45);glowAt(g,p[0],p[1],K.F*.05/p[2],[255,250,235],.9)}}})}
  // libro de registro y la taza
  quadW(Q,[[.25,DK.h+.004,2.62],[.5,DK.h+.004,2.62],[.5,DK.h+.004,2.86],[.25,DK.h+.004,2.86]],[226,222,206],{bias:.03});cube(Q,S0,.44,.5,DK.h,DK.h+.1,2.92,3.0,[230,230,226]);
  // la silla
  const cs={x:CHAIR.x,z:CHAIR.z,yaw:0},cf=[Math.sin(cs.yaw),0,Math.cos(cs.yaw)],cr=[Math.cos(cs.yaw),0,-Math.sin(cs.yaw)],CP=(r,y,f)=>[cs.x+cr[0]*r+cf[0]*f,y,cs.z+cr[2]*r+cf[2]*f];
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3,e=[cs.x+Math.sin(a)*.3,.06,cs.z+Math.cos(a)*.3];lineItem(Q,[[cs.x,.08,cs.z],e],[34,34,36],.03);obox(Q,e[0],e[2],a,.05,.03,0,.05,[20,20,22])}
  lineItem(Q,[[cs.x,.08,cs.z],[cs.x,.42,cs.z]],[60,60,64],.04);obox(Q,cs.x,cs.z,cs.yaw,.46,.46,.42,.49,[52,58,70]);
  const bk=[CP(-.21,.55,-.24),CP(.21,.55,-.24),CP(.21,.95,-.27),CP(-.21,.95,-.27)];quadW(Q,bk,[48,54,66]);quadW(Q,[bk[1],bk[0],bk[3],bk[2]],[40,46,56]);lineItem(Q,[CP(0,.44,-.2),CP(0,.6,-.25)],[30,30,32],.03);
  if(G)Q.push(figItem(G.J,VIGC,{lit:o.lit,hl:[0,-.3]}));
  if(F)Q.push(greyItem(F,o.lit,u,{bias:-.05}));
  return {QB,Q,env,G,F}}
function tapeBox(Q,x,y,z,yaw,label,o={}){const w=.19,d=.105,h=.025;let z1=z+d/2;if(o.clipZ!=null&&z-d/2>o.clipZ)return;
  cube(Q,S0,x-w/2,x+w/2,y,y+h,z-d/2,Math.min(z1,o.clipZ!=null?Math.max(o.clipZ,z-d/2+.001):z1),[26,26,28],{bias:.02,front:(g,K,it)=>{texQuad(g,K,[[x-w/2+.01,y+h-.003,z-d/2-.001],[x+w/2-.01,y+h-.003,z-d/2-.001],[x-w/2+.01,y+.003,z-d/2-.001],[x+w/2-.01,y+.003,z-d/2-.001]],190,26,c=>{c.fillStyle='#1a1a1c';c.fillRect(0,0,190,26);c.fillStyle='#efeee6';c.fillRect(40,3,110,20);c.fillStyle='#202060';c.font='bold 16px Inter';c.textAlign='center';c.fillText(label,95,19)},{L:clamp(it.L*1.25,0,1.1),fk:0,fc:[0,0,0]})}})}
function roundsTex(n){return txc('rounds'+n,180,240,(x,w,h)=>{x.fillStyle='#ecebe2';x.fillRect(0,0,w,h);x.fillStyle='#222';x.font='bold 15px Inter';x.fillText('PARTE DE RONDAS',12,24);x.font='11px Inter';x.fillText('MARZO 1998',12,40);
  const rows=['02/03  01:40  SIN NOVEDAD','03/03  02:15  SIN NOVEDAD','04/03  02:30  SIN NOVEDAD','05/03  03:12  EXTRACTOR','           APAGADO'];rows.forEach((r,i)=>{if(n===5&&i>=3)return;x.fillStyle='rgba(30,30,80,.85)';x.font='italic 11px Inter';x.fillText(r,12,64+i*18)});
  for(let i=0;i<6;i++){x.fillStyle='rgba(30,30,30,.25)';x.fillRect(12,160+i*13,150,1)}})}
// ---------- lo que se ve en el monitor ----------
const [MONF,monf]=OFF(W,H),[MON43,mon43]=OFF(480,360),[MON43P,mon43p]=OFF(480,360),[RCM,rcm]=OFF(W,H);
function monFeed(t,n,u){const ms=monSrc(n,u);mon43p.drawImage(MON43,0,0);
  if(ms.kind==='blue'){mon43.fillStyle='#1428b8';mon43.fillRect(0,0,480,360);mon43.fillStyle='#e8ecff';mon43.font='bold 26px monospace';mon43.fillText('VÍDEO',22,40);if(u>C5_IN)mon43.fillText('▶',22,76);return}
  if(ms.kind==='tape'||ms.kind==='cam1'){const nn=ms.kind==='tape'?ms.n:6,uu=ms.kind==='tape'?ms.u:u-0;const {K}=tallerFrame(rcm,nn,uu,CAM1,{});cctv(monf,RCM,t,{soft:1.4});mon43.drawImage(MONF,0,H/2-405,W,810,0,0,480,360);
    if(ms.kind==='tape')vhsSmall(mon43,t);
    mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.textAlign='left';mon43.fillText('CAM 1',16,30);mon43.textAlign='right';mon43.fillText(NIGHT[nn].date+' '+hmsStr(NIGHT[nn].s0+uu),464,30);mon43.textAlign='left';
    if(ms.kind==='tape'){mon43.fillStyle='rgba(200,225,255,.95)';mon43.fillText('▶ PLAY',16,60)}return}
  if(ms.kind==='cam3'){const {K}=officeFrame(rcm,t,n,u,CAM3,{monPrev:1});cctv(monf,RCM,t,{soft:1.2,br:1.25});mon43.drawImage(MONF,0,470,900,675,0,0,480,360);
    // al cambiar de cámara, la imagen rueda un momento
    const k=u-N6_BTN;if(k<.35){const off=(1-k/.35)*360;mon43.drawImage(MON43,0,0,480,360,0,off-360,480,360);mon43.fillStyle='#000';mon43.fillRect(0,off-8,480,14)}
    mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.textAlign='left';mon43.fillText('CAM 3',16,30);mon43.textAlign='right';mon43.fillText(NIGHT[n].date+' '+hmsStr(NIGHT[n].s0+u),464,30);mon43.textAlign='left'}}
function vhsSmall(x,t){const fi=Math.floor(t*30);for(let i=0;i<3;i++){const y=(hash(fi*.37+i*3.1)*360)|0;x.drawImage(x.canvas,0,y,480,6,(hash(fi+i)-.5)*8,y,480,6)}x.globalAlpha=.5;x.drawImage(NZ10[fi%4],0,0,270,20,0,330,480,30);x.globalAlpha=1}
function officeFrame(g,t,n,u,cam,o={}){const K=cam3(cam);if(!o.monPrev&&monSrc(n,u).kind!=='off')monFeed(t,n,u);const M=officeWorld(n,u,o);
  g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
const [RC3,rc3]=OFF(W,H);
function cam3Shot(g,t,n,u,o={}){const z=o.zoom||1;const {K}=officeFrame(rc3,t,n,u,CAM3,{});const src=digiZoom(RC3,K,o.at||[-.3,.9,2.2],z);cctv(g,src,t,{soft:.7,tint:'rgb(232,228,214)'});
  SHOT={kind:'cctv',cam:3,place:'CONTROL',date:NIGHT[n].date,sec:NIGHT[n].s0+u,zoom:z}}
