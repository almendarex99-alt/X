// ================== LA SALA 2 (cámara 1) ==================
// Al fondo, contra la pared, la vitrina del muñeco; a la izquierda un panel de la exposición; a la derecha fotos antiguas y el cartel de
// SALIDA (luz de emergencia, siempre encendida). En la pared derecha, una mesa vitrina con juguetes de hojalata. Delante de la vitrina,
// el cordón de terciopelo entre dos postes; en medio de la sala, un banco. La puerta de la sala está en la pared derecha, fuera de plano.
// El cable de la cámara baja suelto por la pared izquierda hasta una caja de empalme (el muñeco tira de él).
const EXIT={x:1.38,y:2.45,z:SZ1-.03};
const CBOX=[SX0+.02,.3,.42];                                  // la caja de empalme del cable (pared izquierda, abajo)
const CLOOP=[SX0+.1,.8,.4];                                    // lo más bajo del lazo del cable
// la cámara en el suelo (después de caerse): mira hacia arriba, a la esquina, de lado
const FCAM={x:-1.0,y:.07,z:1.1,yaw:-2.33,pitch:.16,roll:-.36,F:1050};
let LENS=[FCAM.x+Math.sin(FCAM.yaw)*Math.cos(FCAM.pitch)*.05,FCAM.y+Math.sin(FCAM.pitch)*.05,FCAM.z+Math.cos(FCAM.yaw)*Math.cos(FCAM.pitch)*.05];
function cam3r(c){const K=cam3(c);if(!c.roll)return K;const cr=Math.cos(c.roll),sr=Math.sin(c.roll),tr0=K.tr;
  K.tr=(x,y,z)=>{const v=tr0(x,y,z);return [v[0]*cr-v[1]*sr,v[0]*sr+v[1]*cr,v[2]]};K.P=(x,y,z)=>{const v=K.tr(x,y,z);return v[2]>.06?[...K.pr(v),v[2]]:null};return K}
// ---------- luz ----------
function salaEnv(mode){const env={lights:[],amb:.04,fall:.35,tint:[1,1,1],max:1.45,mode};
  const ex={x:EXIT.x,y:EXIT.y-.1,z:EXIT.z-.1,i:.22,fall:1.1};
  if(mode==='lit'||mode==='day'){[[.3,2.82,2.45,1.05],[-1.0,2.82,1.7,.75],[1.25,2.82,1.7,.7]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.35}));
    env.lights.push({x:.3,y:VIT.top-.06,z:3.22,i:.5,fall:2.2});env.amb=mode==='day'?.13:.06}
  else if(mode==='flashd'){[[.3,2.82,2.45,1.05],[-1.0,2.82,1.7,.75],[1.25,2.82,1.7,.7]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.35}));env.lights.push({x:.3,y:VIT.top-.06,z:3.22,i:.55,fall:2.2});
    const f=FLASH.dir;env.lights.push({x:f[0],y:f[1],z:f[2],i:3.2,fall:.6});env.amb=.16}
  else if(mode==='irf'){env.lights.push(Object.assign(irLight(FCAM,1.7),{fall:.9}));env.lights.push(ex);env.amb=.006;env.ir=1}
  else{env.lights.push(irLight(CAM1,2.4));env.lights.push(ex);env.amb=.012;env.ir=1}return env}
// ---------- texturas ----------
// pared de museo: zócalo de madera oscura con molduras hasta 1 m, moldura de cuadros a 2,2 m, pintura crema con manchas
function museumWall(x,w,h,seed){x.fillStyle='rgb(206,200,184)';x.fillRect(0,0,w,h);
  for(let i=0;i<90;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h*.7,r=20+hash(seed+i*2.3)*80,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,hash(seed+i)<.6?'rgba(120,108,88,.07)':'rgba(255,252,240,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<1400;i++){x.fillStyle=`rgba(70,60,50,${.03+.05*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*w,hash(seed+i*6.7)*h,1.4,1.4)}
  const Y=v=>h-v*WPX;x.fillStyle='rgb(88,66,48)';x.fillRect(0,Y(1.0),w,1.0*WPX);
  for(let px=12;px<w-30;px+=.62*WPX){x.strokeStyle='rgba(30,20,12,.55)';x.lineWidth=2;x.strokeRect(px,Y(.88),.5*WPX,.68*WPX);x.strokeStyle='rgba(255,230,200,.1)';x.strokeRect(px+2,Y(.88)+2,.5*WPX,.68*WPX)}
  x.fillStyle='rgb(70,52,38)';x.fillRect(0,Y(1.03),w,6);x.fillStyle='rgba(255,230,200,.18)';x.fillRect(0,Y(1.03),w,1.5);x.fillStyle='rgb(60,44,32)';x.fillRect(0,Y(.12),w,.12*WPX);
  x.fillStyle='rgb(120,100,76)';x.fillRect(0,Y(2.22),w,5);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,Y(2.22)+5,w,2)}
function salaBackAlb(){return wallAlbedo('sback',SX1-SX0,SHH,(x,w,h)=>{museumWall(x,w,h,81);const X=v=>(v-SX0)*WPX,Y=v=>(SHH-v)*WPX;
  // el panel de la exposición (izquierda)
  x.fillStyle='rgb(40,44,50)';x.fillRect(X(-1.4),Y(2.0),X(-.42)-X(-1.4),Y(1.2)-Y(2.0));x.fillStyle='rgb(226,220,200)';x.font='700 15px Bask';x.textAlign='left';x.fillText('JUGUETES DE AYER',X(-1.33),Y(1.88));
  x.font='400 10px Bask';x.fillText('Muñecos, autómatas y hojalata · 1880-1930',X(-1.33),Y(1.82));fakeText(x,X(-1.33),Y(1.72),X(-.5)-X(-1.33),7,9.5,7,null,'rgba(220,214,196,.55)');
  // fotos antiguas enmarcadas (derecha)
  [[.9,1.2,1.85,1.5],[1.28,1.55,1.75,1.42],[.95,1.18,1.42,1.2]].forEach(([a,b,c,d],i)=>{x.fillStyle='rgb(44,32,22)';x.fillRect(X(a)-3,Y(c)-3,X(b)-X(a)+6,Y(d)-Y(c)+6);x.fillStyle='rgb(196,180,150)';x.fillRect(X(a)+3,Y(c)+3,X(b)-X(a)-6,Y(d)-Y(c)-6);
    x.fillStyle='rgba(70,54,40,.6)';for(let k=0;k<3+i;k++){const cx=X(a)+(k+.5)/(3+i)*(X(b)-X(a)),cy=Y(d)-8;x.beginPath();x.arc(cx,cy-10,3,0,7);x.fill();x.fillRect(cx-3,cy-7,6,10)}});
  // la sombra de la vitrina en la pared
  x.save();x.filter='blur(6px)';x.fillStyle='rgba(0,0,0,.22)';x.fillRect(X(VIT.x0-.03),Y(VIT.cap+.02),X(VIT.x1+.03)-X(VIT.x0-.03),Y(0)-Y(VIT.cap+.02));x.restore()})}
function salaRightAlb(){return wallAlbedo('sright',SZ1-SZ0,SHH,(x,w,h)=>{museumWall(x,w,h,87);const X=z=>(SZ1-z)*WPX,Y=v=>(SHH-v)*WPX;
  // un cartel antiguo de una juguetería (dibujo sencillo de un caballito)
  x.fillStyle='rgb(40,30,22)';x.fillRect(X(3.25),Y(2.05),X(2.45)-X(3.25),Y(1.25)-Y(2.05));x.fillStyle='rgb(210,196,160)';x.fillRect(X(3.25)+6,Y(2.05)+6,X(2.45)-X(3.25)-12,Y(1.25)-Y(2.05)-12);
  const cx=(X(3.25)+X(2.45))/2,cy=(Y(2.05)+Y(1.25))/2;x.fillStyle='rgb(120,50,40)';x.beginPath();x.ellipse(cx,cy+6,22,11,0,0,7);x.fill();x.fillRect(cx+14,cy-14,8,18);x.beginPath();x.ellipse(cx+22,cy-16,8,5,-.4,0,7);x.fill();
  x.strokeStyle='rgb(90,60,40)';x.lineWidth=3;x.beginPath();x.arc(cx,cy+60,40,-2.4,-.74);x.stroke();x.font='700 9px Bask';x.fillStyle='rgb(60,40,30)';x.textAlign='center';x.fillText('JUGUETERÍA',cx,Y(2.05)+20)})}
function salaLeftAlb(){return wallAlbedo('sleft',SZ1-SZ0,SHH,(x,w,h)=>{museumWall(x,w,h,91);const X=z=>(z-SZ0)*WPX,Y=v=>(SHH-v)*WPX;x.fillStyle='rgb(226,222,210)';x.fillRect(X(1.6),Y(1.2),10,14)})}
function salaFrontAlb(){return wallAlbedo('sfront',SX1-SX0,SHH,(x,w,h)=>museumWall(x,w,h,97))}
function salaCeilAlb(){return wallAlbedo('sceil',SX1-SX0,SZ1-SZ0,(x,w,h)=>{x.fillStyle='rgb(226,224,216)';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(90,84,76,${.03+.04*hash(i*1.3)})`;x.fillRect(hash(i*2.9)*w,hash(i*4.3)*h,2,2)}})}
// suelo de tablas de madera (a lo largo), con el barniz gastado por el paso de la gente
const SFPX=110;
function salaFloorAlb(){return txc('sfloor',Math.round((SX1-SX0)*SFPX),Math.round((SZ1-SZ0)*SFPX),(x,w,h)=>{x.fillStyle='rgb(118,84,56)';x.fillRect(0,0,w,h);const bw=.14*SFPX;
  for(let i=0;i*bw<w;i++){let y=-hash(i*3.3)*200;while(y<h){const l=(1.1+hash(i*7.1+y)*1.6)*SFPX,v=hash(i*13.1+y*.37);x.fillStyle=`rgb(${110+v*40|0},${78+v*30|0},${50+v*20|0})`;x.fillRect(i*bw,y,bw,l);
    x.fillStyle='rgba(30,18,10,.55)';x.fillRect(i*bw,y,bw,1.5);for(let k=0;k<4;k++){x.fillStyle=`rgba(60,38,20,${.08+.08*hash(v*31+k)})`;x.fillRect(i*bw+2+hash(v*7+k)*(bw-4),y+4,1,l-8)}y+=l}
    x.fillStyle='rgba(25,15,8,.6)';x.fillRect(i*bw,0,1.5,h)}
  const X=v=>(v-SX0)*SFPX,Z=v=>(SZ1-v)*SFPX;let gr=x.createRadialGradient(X(.2),Z(1.7),10,X(.2),Z(1.7),260);gr.addColorStop(0,'rgba(220,200,170,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*SFPX,(z1-z0)*SFPX);x.restore()};
  sh(SX0,0,SX0+.05,SZ1,.3,6);sh(SX1-.05,0,SX1,SZ1,.3,6);sh(SX0,SZ1-.05,SX1,SZ1,.3,6);sh(VIT.x0-.04,VIT.z0-.04,VIT.x1+.04,VIT.z1,.45,9);sh(1.38,2.28,SX1,3.38,.35,8)})}
// ---------- el estado de la sala en cada momento ----------
// ls: {mo,u,mode,clock,door (rad),letterTop,dollP (postura),people:[{p,cfg,prop}],cam,fallen,cable}
function sState(mo,u){const D=DAYS[mo];const ls={mo,u,mode:D.mode,clock:D.s0+u,door:0,letterTop:0,letterSeat:0,dollP:null,people:[],cam:CAM1,fallen:0,flash:0,cable:null};
  const look=(p,P,k=1)=>dollLook(p,P,k),CAMP=[CAM1B.x,CAM1B.y,CAM1B.z];
  if(mo==='set1'||mo==='flash')ls.dollP=dollSit();
  if(mo==='flash')flashState(ls,u);
  else if(mo==='turn'){const p=dollSit();ls.dollP=look(p,CAMP,ease(seg01(u,TURN[0],TURN[1])))}
  else if(mo==='monW')ls.dollP=look(dollSit(),CAMP);
  else if(mo==='letter'){ls.dollP=look(dollSit(),CAMP);letterState(ls,u)}
  else if(mo==='inside'){const jump=u>=IN_JUMP;ls.letterTop=jump?0:1;ls.dollP=look(dollSit({letter:jump}),CAMP)}
  else if(mo==='n3')n3State(ls,u);
  else if(mo==='morn'||mo==='last'){const p=dollSit({letter:1});look(p,[-1.25,0,.85]);if(mo==='last'){const k=ease(seg01(u,END_LIFT[0],END_LIFT[1]));const q=look(dollSit({letter:1}),CAMP);p.hy=lerp(p.hy,q.hy,k);p.hp=lerp(p.hp,q.hp,k)}ls.dollP=p}
  return ls}
// el director hace fotos con flash (u de la línea 5)
function flashState(ls,u){const x=.64,z=2.32,yaw=Math.atan2(.3-x,3.2-z);const p=standP(x,z,yaw,{stance:.13});p.pitch=.03;const raise=ez(u,.35,1.2);
  lookAt(p,[.3,.75,3.25],1,DIRC);const J0=skJoints(p,DIRC),cam=vC(J0.head,J0.hf.F,.15,J0.hf.U,-.02),R=J0.hf.R;
  const low=[vC(J0.pel,J0.fr.F,.22,J0.fr.U,.2,J0.fr.R,-.1),vC(J0.pel,J0.fr.F,.22,J0.fr.U,.2,J0.fr.R,.1)];
  p.hands=[vM(low[0],vC(cam,R,-.07,J0.hf.F,-.05,J0.hf.U,-.03),raise),vM(low[1],vC(cam,R,.08,J0.hf.F,-.04,J0.hf.U,-.03),raise)];p.elb=[vC([0,0,0],R,-.8,[0,1,0],-.4),vC([0,0,0],R,.8,[0,1,0],-.4)];
  // entre foto y foto se agacha un poco para encuadrar
  const bob=Math.sin(seg01(u,2.2,3.4)*Math.PI)*.06;p.py-=bob;p.hunch=(p.hunch||0)+bob*1.5;
  let fl=0;FL_AT.forEach(a=>{const d=u-a;if(d>=0&&d<.12)fl=Math.max(fl,1-d/.12)});
  ls.people.push({p,cfg:DIRC,slr:1,fl});ls.flash=fl;if(fl>.3)ls.mode='flashd';FLASH.dir=vC(cam,J0.hf.U,.075,J0.hf.F,.04)}
// el vigilante deja la carta encima de la vitrina (u de la línea 9)
const LET_POS=[.36,VIT.cap+.004,3.17];
const GW_IN=mkPath([[1.7,1.25],[1.48,2.2],[.86,2.64]]),GW_OUT=mkPath([[.86,2.64],[1.42,2.3],[1.72,1.35]]);
function letterState(ls,u){const T_IN=[0,1.35];let p,inHand=1;
  if(u<T_IN[1]){const G=gait(GW_IN,GW_IN.L*ez(u,T_IN[0],T_IN[1]),GUARDC,{step:.62});p=walkP(G)}
  else if(u<LET_BACK[0]){const yaw=Math.atan2(LET_POS[0]-.86,LET_POS[2]-2.64);p=standP(.86,2.64,lerpAng(GW_IN.yaw(GW_IN.L),yaw,ez(u,1.3,1.7)),{stance:.12});p.pitch=.04}
  else{const k=ez(u,LET_BACK[0]+.2,LET_BACK[1]);const G=gait(GW_OUT,GW_OUT.L*k,GUARDC,{step:.62});p=walkP(G);if(u<LET_BACK[0]+.45)p.yaw=lerpAng(Math.atan2(LET_POS[0]-.86,LET_POS[2]-2.64),G.yaw,ez(u,LET_BACK[0],LET_BACK[0]+.45))}
  lookAt(p,u<LET_BACK[0]+.2?[.3,1.2,3.2]:[1.6,1.6,1.2],1,GUARDC);
  const J0=skJoints(p,GUARDC);const hold=vC(J0.pel,J0.fr.F,.25,J0.fr.U,.32,J0.fr.R,.12);
  const kU=ez(u,1.25,LET_PLACE[0]),kD=ez(u,LET_PLACE[1],LET_BACK[0]);const top=vC(LET_POS,[0,1,0],.05,vN(vS([.86,0,2.64],[LET_POS[0],0,LET_POS[2]])),.1);
  let hand=u<LET_PLACE[0]?vM(hold,top,kU):u<LET_PLACE[1]?vM(top,vC(LET_POS,[0,1,0],.03),ez(u,LET_PLACE[0],LET_PLACE[1])):vM(vC(LET_POS,[0,1,0],.06),restHand(J0,1),kD);
  if(u>=LET_BACK[0]+.2)hand=null;if(u>=LET_PLACE[1])inHand=0;
  if(hand){p.hands=[restHand(J0,0),hand];p.hdir=[null,vN(vC([0,0,0],J0.fr.F,1,[0,1,0],-.6))]}
  ls.people.push({p,cfg:GUARDC,env:inHand});ls.letterTop=inHand?0:1;ls.letterHand=inHand}
// ---------- la noche del final ----------
const P_WALK=mkPath([[.3,2.78],[-.5,2.56],[-1.08,2.22],[-1.32,1.2],[-1.6,.5]]);
const D_CORNER=Math.atan2(CLOOP[0]-(-1.6),CLOOP[2]-.5);         // mirando al lazo del cable
const D_APP=[-1.4,.73],D_FACE=Math.atan2(FCAM.x-D_APP[0],FCAM.z-D_APP[1]);
function dMix(A,B,k){if(k<=0)return A;if(k>=1)return B;const o={};['x','z','py','pitch','roll','tw','hunch','hy','hp','hr'].forEach(q=>{o[q]=lerp(A[q]||0,B[q]||0,k)});o.yaw=lerpAng(A.yaw||0,B.yaw||0,k);
  const JA=dollJ(A),JB=dollJ(B);o.hands=[0,1].map(j=>vM((A.hands&&A.hands[j])||JA.arms[j].wr,(B.hands&&B.hands[j])||JB.arms[j].wr,k));o.feet=[0,1].map(j=>vM((A.feet&&A.feet[j])||JA.legs[j].an,(B.feet&&B.feet[j])||JB.legs[j].an,k));
  ['toe','hdir','elb','knee'].forEach(q=>{if(A[q]||B[q])o[q]=[0,1].map(j=>{const a=A[q]&&A[q][j],b=B[q]&&B[q][j];return a&&b?vM(a,b,k):(k<.5?a:b)||null})});o.letter=k<.5?A.letter:B.letter;return o}
const dKF=(list,u)=>{const R=x=>typeof x==='function'?x(u):x;if(u<=list[0][0])return R(list[0][1]);for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(u<t1)return dMix(R(a),R(b),ease((u-t0)/(t1-t0)))}return R(list[list.length-1][1])};
// dónde está la puerta: ángulo → esquina libre
const doorEdge=a=>[VIT.x1-Math.cos(a)*(VIT.x1-VIT.x0),VIT.z0-Math.sin(a)*(VIT.x1-VIT.x0)];
const doorPt=(a,d,y)=>[VIT.x1-Math.cos(a)*d,y,VIT.z0-.012-Math.sin(a)*d];   // un punto de la puerta a d metros de la bisagra
function n3Door(u){if(u<N3_DOOR[0])return u>N3_LOCK&&u<N3_LOCK+.12?.01*Math.sin((u-N3_LOCK)*80):0;const k=seg01(u,N3_DOOR[0],N3_DOOR[1]);return VDOOR_OPEN*(1-Math.pow(1-k,2.2))+(k>=1?.012*Math.sin((u-N3_DOOR[1])*14)*Math.exp(-(u-N3_DOOR[1])*5):0)}
function n3State(ls,u){const CAMP=[CAM1B.x,CAM1B.y,CAM1B.z],look=(p,k=1)=>dollLook(p,CAMP,k);ls.door=n3Door(u);
  const deck=VIT.base,sit=look(dollSit({letter:1})),st=look(dollStand(.3,3.1,Math.PI,deck));
  const mid=look(Object.assign(dollStand(.3,3.16,Math.PI,deck),{py:deck+.33,pitch:.3,hunch:.1,feet:[[.345,deck+.03,3.02],[.255,deck+.03,3.03]]}));
  ls.letterSeat=u>N3_STAND[0]+.5?1:0;
  let p;
  if(u<N3_STAND[0])p=sit;
  else if(u<N3_HAND[0]){p=dKF([[N3_STAND[0],sit],[N3_STAND[0]+.6,mid],[N3_STAND[1],st]],u);if(u<N3_STAND[0]+.5)p.letter=1;else p.letter=0}
  else if(u<N3_STEP[0]){p=look(dollStand(.3,3.1,Math.PI,deck));const J0=dollJ(p);
    // la mano en el cristal; empuja la puerta y la acompaña un poco
    const onGlass=[.36,deck+.5,VIT.z0+.005],kH=ez(u,N3_HAND[0],N3_HAND[1]);let hand=vM(dollRest(J0,0),onGlass,kH);
    if(u>N3_DOOR[0]){const a=Math.min(ls.door,.55),d=VIT.x1-.36;const dp=doorPt(a,d,deck+.5);hand=u<N3_DOOR[0]+.5?dp:vM(dp,dollRest(J0,0),ez(u,N3_DOOR[0]+.5,N3_DOOR[0]+.85));p.x=.3;p.z=lerp(3.1,3.04,ez(u,N3_DOOR[0],N3_DOOR[0]+.4));p.pitch=.08*ez(u,N3_DOOR[0],N3_DOOR[0]+.3)}
    p.hands=[hand,null];p.hdir=[vN([0,.4,-1]),null]}
  else if(u<N3_WALK[0]){const k=seg01(u,N3_STEP[0],N3_STEP[1]),A=dollStand(.3,3.04,Math.PI,deck),B=dollStand(.3,2.8,Math.PI,0);
    p=dMix(A,B,ease(k));const fA=A.feet,fB=B.feet,k0=ease(clamp(k*1.6)),k1=ease(clamp(k*1.6-.6));
    p.feet=[vM(fA[0],fB[0],k1),vM(fA[1],fB[1],k0)];p.feet[1][1]+=.05*Math.sin(Math.PI*k0);p.feet[0][1]+=.05*Math.sin(Math.PI*k1);p.py=lerp(A.py,B.py,ease(clamp(k*1.3)))+.02*Math.sin(Math.PI*k);look(p)}
  else if(u<N3_WALK[1]+.3){const d=P_WALK.L*seg01(u,N3_WALK[0],N3_WALK[1]),G=gait(P_WALK,d,DOLLC,{step:.55});p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.05,feet:G.feet};
    const J0=dollJ(p),sw=G.swing||0;p.hands=[vC(J0.arms[0].sh,J0.up.U,-.2,J0.up.F,-.05*sw,J0.up.R,-.02),vC(J0.arms[1].sh,J0.up.U,-.2,J0.up.F,.05*sw,J0.up.R,.02)];look(p)}
  else p=n3Corner(ls,u);
  ls.dollP=p;
  // la cámara: tirones, caída y en el suelo
  if(u>=N3_FALL[0]){ls.fallen=u>=N3_FALL[1]?1:seg01(u,N3_FALL[0],N3_FALL[1]);if(u>=N3_FALL[1])ls.mode='irf'}}
// debajo de la cámara: coge el lazo del cable, tira dos veces, la tira; luego se da la vuelta, se acerca y se agacha delante del objetivo
function n3Corner(ls,u){const base=dollStand(-1.6,.5,D_CORNER,0);const J0=dollJ(base);
  const grab=CLOOP,pull=t0=>Math.sin(seg01(u,t0,t0+.22)*Math.PI);let hand=vM(dollRest(J0,1),vA(grab,[0,.04,0]),ez(u,N3_WALK[1]+.3,N3_TUG[0]-.05));
  hand=vA(hand,[0,-.14*(pull(N3_TUG[0])+pull(N3_TUG[1])),0]);if(u>N3_FALL[0])hand=vM(vA(grab,[0,.04,0]),[-1.66,.52,.36],ez(u,N3_FALL[0],N3_FALL[0]+.25));
  let p=Object.assign({},base,{hands:[dollRest(J0,0),hand],hdir:[null,vN([-.3,.5,-.3])]});dollLook(p,[CAM1B.x,CAM1B.y,CAM1B.z],u<N3_FALL[0]?1:1-ez(u,N3_FALL[0],N3_FALL[1]+.3));
  p.pitch=-.1*(pull(N3_TUG[0])+pull(N3_TUG[1])+(u>N3_FALL[0]?Math.sin(seg01(u,N3_FALL[0],N3_FALL[0]+.3)*Math.PI):0));
  ls.cable={hand:u<N3_APP[0]+.2?dollJ(p).arms[1].ht:null};
  if(u<N3_APP[0])return p;
  // se da la vuelta (pasitos) y se acerca a la cámara
  const kT=seg01(u,N3_APP[0],N3_APP[0]+.5),kW=ez(u,N3_APP[0]+.45,N3_APP[1]);const yaw=lerpAng(D_CORNER,D_FACE,ease(kT));
  const x=lerp(-1.6,D_APP[0],kW),z=lerp(.5,D_APP[1],kW);let q=dollStand(x,z,yaw,0);if(kT<1)q.feet=turnFeet(-1.6,.5,D_CORNER,D_FACE,kT,.045,.03);
  else if(kW<1){const s=dollStand(-1.6,.5,D_FACE,0).feet,e=dollStand(D_APP[0],D_APP[1],D_FACE,0).feet;const k0=ease(clamp(kW*1.7)),k1=ease(clamp(kW*1.7-.7));q.feet=[vM(s[0],e[0],k0),vM(s[1],e[1],k1)];q.feet[0][1]+=.04*Math.sin(Math.PI*k0);q.feet[1][1]+=.04*Math.sin(Math.PI*k1)}
  const Jq=dollJ(q);q.hands=[dollRest(Jq,0),vM(hand,dollRest(Jq,1),ez(u,N3_APP[0],N3_APP[0]+.4))];
  // se agacha: cuclillas, el cuerpo hacia delante, la cara delante del objetivo, la cabeza ladeada
  // se pone a cuatro patas: rodillas al suelo, manos delante, y acerca la cara al objetivo
  const kB=ease(seg01(u,N3_BEND[0],N3_BEND[1])),kL=ease(seg01(u,N3_BEND[0]+.45,N3_BEND[1]+.5));if(kB>0){const F=[Math.sin(D_FACE),0,Math.cos(D_FACE)],R=[Math.cos(D_FACE),0,-Math.sin(D_FACE)];
    const P0=[D_APP[0],D_APP[1]];q.py=lerp(q.py,.23,kB);q.pitch=lerp(.02,lerp(.75,1.12,kL),kB);q.hunch=.18*kB;q.x=P0[0]+F[0]*(-.06*kB+.05*kL);q.z=P0[1]+F[2]*(-.06*kB+.05*kL);
    const kn=j=>{const sd=j?1:-1;return [q.x+R[0]*sd*.05+F[0]*.1,.035,q.z+R[2]*sd*.05+F[2]*.1]};q.feet=[0,1].map(j=>vM(q.feet[j],vC(kn(j),F,-.17,[0,1,0],-.005),kB));
    q.knee=[vC([0,0,0],F,1,[0,1,0],-.6),vC([0,0,0],F,1,[0,1,0],-.6)];q.toe=[vN(vC([0,0,0],F,-1,[0,1,0],-.3)),vN(vC([0,0,0],F,-1,[0,1,0],-.3))];
    q.hands=[0,1].map(j=>{const sd=j?1:-1;return vM(q.hands[j],[q.x+R[0]*sd*.08+F[0]*lerp(.22,.27,kL),.03,q.z+R[2]*sd*.08+F[2]*lerp(.22,.27,kL)],kB)});
    q.hdir=[vN(vC([0,0,0],F,1,[0,1,0],-.2)),vN(vC([0,0,0],F,1,[0,1,0],-.2))];q.elb=[vC([0,0,0],R,-.5,F,-.4,[0,1,0],.6),vC([0,0,0],R,.5,F,-.4,[0,1,0],.6)]}
  dollLook(q,LENS,clamp(kW*1.2));q.hr=(q.hr||0)+.32*ease(seg01(u,15.0,16.2));
  return q}
// la cámara caída apunta (por cómo ha quedado) a donde el muñeco acerca la cara: la cara queda un poco por encima del centro
{const H=dollJ(n3Corner({},N3_BEND[1]+.6)).head,dx=H[0]-FCAM.x,dz=H[2]-FCAM.z;FCAM.yaw=Math.atan2(dx,dz)+.08;FCAM.pitch=Math.atan2(H[1]-FCAM.y,Math.hypot(dx,dz))-.2;
  LENS=[FCAM.x+Math.sin(FCAM.yaw)*Math.cos(FCAM.pitch)*.05,FCAM.y+Math.sin(FCAM.pitch)*.05,FCAM.z+Math.cos(FCAM.yaw)*Math.cos(FCAM.pitch)*.05]}
// la cámara que cae: del soporte al suelo (posición con gravedad, giros) y un rebote
function fallCam(u){if(u<N3_FALL[0]){const c=Object.assign({},CAM1);const pl=t0=>Math.sin(seg01(u,t0+.05,t0+.2)*Math.PI);const j=pl(N3_TUG[0])+pl(N3_TUG[1]);c.pitch-=.05*j;c.yaw+=.02*j;c.y-=.01*j;return c}
  const k=seg01(u,N3_FALL[0],N3_FALL[1]);if(k<1){const e=k*k;return {x:lerp(CAM1B.x,FCAM.x,k),y:lerp(CAM1B.y,FCAM.y,e),z:lerp(CAM1B.z,FCAM.z,k),yaw:lerp(CAM1.yaw,FCAM.yaw+Math.PI*2,ease(k)),pitch:lerp(CAM1.pitch,FCAM.pitch,k)-1.2*Math.sin(k*Math.PI),roll:lerp(0,FCAM.roll,k)+2.2*Math.sin(k*Math.PI),F:1050}}
  const d=u-N3_FALL[1],b=Math.exp(-d*7);return Object.assign({},FCAM,{pitch:FCAM.pitch+.06*Math.sin(d*28)*b,roll:FCAM.roll+.05*Math.sin(d*23)*b,y:FCAM.y+.015*Math.abs(Math.sin(d*18))*b})}
// ---------- el mundo de la sala ----------
function salaWorld(ls,K){const env=salaEnv(ls.mode),ir=!!env.ir;const lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08,.012,1.35);ls.lit=lit;
  const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall(key,alb,P,env);const cpos=K.c;
  // suelo, paredes y techo horneados
  const fA=salaFloorAlb(),fl=bakedWall('sfl',fA,(i,j)=>[SX0+i/SFPX,0,SZ1-j/SFPX],env);
  QB.push({p:[[SX0,0,SZ1],[SX1,0,SZ1],[SX1,0,SZ0],[SX0,0,SZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[SX0,0,SZ1],[SX1,0,SZ1],[SX0,0,SZ0],[SX1,0,SZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4)=>{const b=LB(key,alb,P);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('sback',salaBackAlb(),(i,j)=>[SX0+i/WPX,SHH-j/WPX,SZ1],[[SX0,SHH,SZ1],[SX1,SHH,SZ1],[SX0,0,SZ1],[SX1,0,SZ1]]);
  wall('sright',salaRightAlb(),(i,j)=>[SX1,SHH-j/WPX,SZ1-i/WPX],[[SX1,SHH,SZ1],[SX1,SHH,SZ0],[SX1,0,SZ1],[SX1,0,SZ0]]);
  if(cpos.x<SX0+1.2||ls.fallen)wall('sleft',salaLeftAlb(),(i,j)=>[SX0,SHH-j/WPX,SZ0+i/WPX],[[SX0,SHH,SZ0],[SX0,SHH,SZ1],[SX0,0,SZ0],[SX0,0,SZ1]]);
  if(ls.fallen)wall('sfront',salaFrontAlb(),(i,j)=>[SX1-i/WPX,SHH-j/WPX,SZ0],[[SX1,SHH,SZ0],[SX0,SHH,SZ0],[SX1,0,SZ0],[SX0,0,SZ0]]);
  wall('sceil',salaCeilAlb(),(i,j)=>[SX0+i/WPX,SHH,SZ1-j/WPX],[[SX0,SHH,SZ1],[SX1,SHH,SZ1],[SX0,SHH,SZ0],[SX1,SHH,SZ0]]);
  // el carril de focos del techo
  lineItem(Q,[[.3,SHH-.03,.7],[.3,SHH-.03,2.0],[.3,SHH-.03,3.3]],[60,60,62],.03,{bias:-.5});
  [[.3,2.45],[.3,1.4],[-1.0,1.7],[1.25,1.7]].forEach(([x,z])=>{const on=ls.mode==='lit'||ls.mode==='day'||ls.mode==='flashd';cylItem(Q,x,z,SHH-.2,SHH-.03,.05,.045,[50,50,52],{lit,bias:-.4,post:(g,K)=>{if(on){const q=K.P(x,SHH-.21,z);if(q)glowAt(g,q[0],q[1],K.F*.35/q[2],[255,240,210],.5)}}})});
  // la salida de emergencia (siempre encendida)
  Q.push({p:[[EXIT.x-.17,EXIT.y-.07,EXIT.z],[EXIT.x+.17,EXIT.y-.07,EXIT.z],[EXIT.x+.17,EXIT.y+.07,EXIT.z]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{texQuad(g,K,[[EXIT.x-.17,EXIT.y+.07,EXIT.z],[EXIT.x+.17,EXIT.y+.07,EXIT.z],[EXIT.x-.17,EXIT.y-.07,EXIT.z],[EXIT.x+.17,EXIT.y-.07,EXIT.z]],170,70,x=>{x.fillStyle='rgb(40,180,90)';x.fillRect(0,0,170,70);x.fillStyle='rgb(240,255,240)';x.font='700 30px Inter';x.textAlign='center';x.fillText('SALIDA',85,47)},false);
    const q=K.P(EXIT.x,EXIT.y,EXIT.z);if(q)glowAt(g,q[0],q[1],K.F*.45/q[2],ir?[255,255,255]:[150,255,180],ir?.22:.18)}});
  // la mesa vitrina de la pared derecha con juguetes de hojalata
  cube(Q,S0,1.4,SX1-.02,0,.78,2.3,3.38,[92,66,46],{bias:.02});cube(Q,S0,1.42,SX1-.04,.78,.8,2.32,3.36,[70,30,34]);
  [[1.52,2.55,[150,40,36]],[1.7,2.7,[50,70,120]],[1.55,3.0,[180,150,60]],[1.74,3.18,[90,110,70]]].forEach(([x,z,c],i)=>cube(Q,S0,x-.05,x+.05,.8,.86+.03*(i%2),z-.08,z+.08,c,{bias:.03}));
  glassBox(Q,1.42,SX1-.04,.8,1.0,2.32,3.36,lit,{noFront:0});
  // el banco
  cube(Q,S0,BENCH.x0,BENCH.x1,BENCH.h-.05,BENCH.h,BENCH.z0,BENCH.z1,[120,88,60]);[[BENCH.x0+.06,BENCH.z0+.05],[BENCH.x1-.06,BENCH.z0+.05],[BENCH.x0+.06,BENCH.z1-.05],[BENCH.x1-.06,BENCH.z1-.05]].forEach(([x,z])=>cube(Q,S0,x-.025,x+.025,0,BENCH.h-.05,z-.025,z+.025,[80,58,40]));
  // los postes y el cordón (no los mueve nadie)
  POSTS.forEach(([x,z])=>{cylItem(Q,x,z,0,.02,.13,.13,[150,120,60],{lit,bias:.01});cylItem(Q,x,z,.02,ROPE_H+.05,.022,.022,[176,140,70],{lit,bias:.02,post:(g,K,L)=>{const q=K.P(x,ROPE_H+.07,z);if(q){g.fillStyle=rgbm([200,164,90],L);g.beginPath();g.arc(q[0],q[1],K.F*.035/q[2],0,7);g.fill()}}})});
  {const [a,b]=POSTS,pts=[];for(let i=0;i<=16;i++){const k=i/16;pts.push([lerp(a[0],b[0],k),ROPE_H-.16*Math.sin(Math.PI*k),lerp(a[1],b[1],k)])}lineItem(Q,pts,[140,26,36],.032,{bias:.03})}
  // la vitrina
  vitrineItems(Q,ls,lit,ir);
  // las personas
  ls.people.forEach(pp=>{const J=skJoints(pp.p,pp.cfg);Q.push(figItem(J,pp.cfg,{lit,hl:[0,-.3],eyes:0,ir,bias:.1}));if(pp.slr)slrItem(Q,J,lit,pp.fl||0);if(pp.env){const h=J.arms[1].ht;envItem(Q,h,lit,J.fr,.5)}});
  // el muñeco
  if(ls.dollP){const J=dollJ(ls.dollP);ls.J=J;const inside=J.pel[2]>VIT.z0-.02&&J.pel[1]>VIT.base;Q.push(dollItem(J,{lit:ls.mode==='irf'?(q=>Math.min(.72,lit(q))):lit,lpos:ls.lpos||(ir?[K.c.x,K.c.y,K.c.z]:[.3,2.6,2.2]),bias:ls.dollBias??(inside?-.05:.05)}))}
  // el cable (cuando la cámara ya está en el suelo)
  if(ls.fallen>=1){const cam=[FCAM.x-Math.sin(FCAM.yaw)*.12,.04,FCAM.z-Math.cos(FCAM.yaw)*.12];const h=ls.cable&&ls.cable.hand;const mid=h?[h[0]+.05,.012,h[2]+.12]:[-1.55,.012,.6];
    const pts=[CBOX,[SX0+.08,.02,.45],[-1.72,.012,.52],...(h?[h,mid]:[mid]),[-1.35,.012,.78],cam];lineItem(Q,pts,[30,30,30],.011,{bias:.2})}
  else lineItem(Q,[CBOX,vA(CBOX,[0,.25,0]),vA(CLOOP,[0,0,.02]),[SX0+.02,1.6,.3],[SX0+.02,2.42,.18]],[32,32,32],.011,{bias:.05});
  cube(Q,S0,SX0,SX0+.05,CBOX[1]-.05,CBOX[1]+.05,CBOX[2]-.06,CBOX[2]+.06,[200,198,190]);
  return {QB,Q,env,lit}}
// una caja de cristal (tapa y laterales casi transparentes, con brillos)
function glassQuad(Q,P4,lit,o={}){Q.push({p:P4,c:[200,214,220],a:o.a??.07,bias:o.bias||0,nocull:1,f:(g,K,it)=>{const s=P4.map(p=>K.P(...p));if(s.some(p=>!p))return;
  const L=clamp(lit(vM(P4[0],P4[2],.5)),0,1.2);g.strokeStyle=`rgba(235,240,240,${.22+.25*L})`;g.lineWidth=Math.max(.8,K.F*.003/it.d);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
  // un reflejo en diagonal
  const a=vM(s[0],s[1],.25),b=vM(s[3],s[2],.05),c=vM(s[0],s[1],.4),d=vM(s[3],s[2],.2);g.fillStyle=`rgba(255,255,255,${(o.sheen??.05)*(.4+L)})`;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.lineTo(b[0],b[1]);g.closePath();g.fill();if(o.post)o.post(g,K,it,s,L)}})}
function glassBox(Q,x0,x1,y0,y1,z0,z1,lit,o={}){glassQuad(Q,[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],lit,{bias:.04});glassQuad(Q,[[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0]],lit,{bias:.04});
  glassQuad(Q,[[x0,y1,z0],[x1,y1,z0],[x1,y0,z0],[x0,y0,z0]],lit,{bias:.04})}
function vitrineItems(Q,ls,lit,ir){const V=VIT,wood=[82,58,40],dk=wood.map(v=>v*.8);
  cube(Q,S0,V.x0-.02,V.x1+.02,0,V.base,V.z0-.02,V.z1,wood,{bias:-.02,front:(g,K,it)=>texQuad(g,K,[[V.x0-.02,V.base,V.z0-.021],[V.x1+.02,V.base,V.z0-.021],[V.x0-.02,0,V.z0-.021],[V.x1+.02,0,V.z0-.021]],240,90,x=>{x.fillStyle='rgb(96,68,46)';x.fillRect(0,0,240,90);
    x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=3;x.strokeRect(14,12,212,62);x.strokeStyle='rgba(255,230,200,.12)';x.strokeRect(17,15,206,56);
    // la cartela de la donación
    x.fillStyle='rgb(232,226,206)';x.fillRect(84,32,72,24);x.fillStyle='rgba(40,30,20,.85)';x.font='700 7px Inter';x.textAlign='center';x.fillText('MUÑECO · h. 1900',120,42);x.font='500 6px Inter';x.fillText('Donación anónima, 1997',120,51)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})});
  // el suelo de terciopelo y el fondo
  quadW(Q,[[V.x0,V.base+.002,V.z1],[V.x1,V.base+.002,V.z1],[V.x1,V.base+.002,V.z0],[V.x0,V.base+.002,V.z0]],[100,44,48],{bias:-.3});
  quadW(Q,[[V.x0,V.top,V.z1-.01],[V.x1,V.top,V.z1-.01],[V.x1,V.base,V.z1-.01],[V.x0,V.base,V.z1-.01]],[92,40,46],{bias:-.3});
  // el remate de arriba (con la luz por dentro)
  cube(Q,S0,V.x0-.025,V.x1+.025,V.top,V.cap,V.z0-.025,V.z1,wood,{bias:.05});
  const on=ls.mode==='lit'||ls.mode==='day'||ls.mode==='flashd';if(on)Q.push({p:[[V.x0+.05,V.top-.01,V.z0+.1],[V.x1-.05,V.top-.01,V.z0+.1],[V.x1-.05,V.top-.01,V.z1-.1]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const q=K.P(.3,V.top-.02,3.2);if(q)glowAt(g,q[0],q[1],K.F*.35/q[2],[255,240,210],.35)}});
  // postes de las esquinas
  [[V.x0,V.z0],[V.x1,V.z0],[V.x0,V.z1],[V.x1,V.z1]].forEach(([x,z])=>cube(Q,S0,x-.012,x+.012,V.base,V.top,z-.012,z+.012,dk,{bias:.03}));
  // cristales laterales
  glassQuad(Q,[[V.x0,V.top,V.z0],[V.x0,V.top,V.z1],[V.x0,V.base,V.z1],[V.x0,V.base,V.z0]],lit,{bias:-.05});glassQuad(Q,[[V.x1,V.top,V.z1],[V.x1,V.top,V.z0],[V.x1,V.base,V.z0],[V.x1,V.base,V.z1]],lit,{bias:-.05});
  // la puerta de cristal (gira sobre la bisagra derecha) con la cerradura de latón
  {const a=ls.door,e=doorEdge(a),z0=V.z0-.012;const P4=[[e[0],V.top-.01,e[1]-.0],[V.x1,V.top-.01,z0],[V.x1,V.base+.01,z0],[e[0],V.base+.01,e[1]]];
    glassQuad(Q,P4,lit,{bias:.0,a:.06,sheen:.07,post:(g,K,it,s,L)=>{const lk=K.P(...doorPt(a,V.x1-V.x0-.045,.98));if(lk){const r=K.F*.022/lk[2];g.fillStyle=rgbm([186,150,80],L*1.1+.1);g.fillRect(lk[0]-r*.6,lk[1]-r,r*1.2,r*2);g.fillStyle='rgba(10,8,6,.9)';g.beginPath();g.arc(lk[0],lk[1]-r*.2,r*.22,0,7);g.fill();g.fillRect(lk[0]-r*.08,lk[1]-r*.2,r*.16,r*.5)}
      // la huella de la mano en el cristal (desde la noche del final)
      if((ls.mo==='n3'&&ls.u>N3_HAND[0]+.2)||ls.mo==='morn'||ls.mo==='last'){const hp=K.P(...doorPt(a,V.x1-.36,VIT.base+.5));if(hp){const r=K.F*.03/hp[2];g.fillStyle=`rgba(230,235,235,${.18*clamp(L+.3,0,1)})`;g.beginPath();g.ellipse(hp[0],hp[1],r*.8,r,0,0,7);g.fill()}}}});
    const fr=[[e[0],V.top-.01,e[1]],[V.x1,V.top-.01,z0],[V.x1,V.base+.01,z0],[e[0],V.base+.01,e[1]],[e[0],V.top-.01,e[1]]];lineItem(Q,fr,[70,50,34],.022,{bias:.03});
    lineItem(Q,[vM(fr[0],fr[3],.0),vM(fr[0],fr[3],1)],[120,100,70],.008,{bias:.035})}
  // la sillita y la carta
  dollChair(Q,lit);
  if(ls.letterTop)envItem(Q,LET_POS,lit,null,0);
  if(ls.letterSeat){const p=DCHT(.02,DCH.seat+.004,.02);envItem(Q,p,lit,null,0,-.04)}}
// un sobre: encima de algo (plano) o en la mano (fr: marco del cuerpo)
function envItem(Q,c,lit,fr,tilt,bias=.06){const R=fr?fr.R:[Math.cos(.25),0,-Math.sin(.25)],F=fr?fr.F:[Math.sin(.25),0,Math.cos(.25)],U=fr?vN(vC([0,0,0],[0,1,0],1-tilt,F,tilt)):[0,1,0];
  const ax=fr?U:F;const P4=[vC(c,R,-.08,ax,.05),vC(c,R,.08,ax,.05),vC(c,R,.08,ax,-.05),vC(c,R,-.08,ax,-.05)];
  Q.push({p:P4,c:[236,232,222],bias,nocull:1,f:(g,K,it)=>{const s=P4.map(p=>K.P(...p));if(s.some(p=>!p))return;g.strokeStyle=rgbma([110,104,96],clamp(it.L,0,1.2),.7);g.lineWidth=Math.max(.6,K.F*.0015/it.d);
    g.beginPath();g.moveTo(s[0][0],s[0][1]);g.lineTo((s[2][0]+s[3][0])/2,(s[2][1]+s[3][1])/2);g.lineTo(s[1][0],s[1][1]);g.stroke()}})}
// ---------- los planos de la cámara 1 ----------
const [RC1,rc1]=OFF(W,H);
function salaFrame(g,ls,cam){const K=cam3r(cam);const M=salaWorld(ls,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
function cam1Shot(g,t,mo,u,o={}){const ls=sState(mo,u);let z=o.zoom||1;let cam=CAM1;if(mo==='n3'){cam=fallCam(u);if(ls.fallen>0)z=1}
  const {K}=salaFrame(rc1,ls,cam);let at=o.at||[.3,.9,3.0];
  const J=ls.J;if(at==='doll')at=J?vM(J.head,J.pel,.45):[.3,.7,3.25];else if(at==='head')at=J?J.head:[.3,.8,3.25];else if(at==='top')at=[.3,1.2,3.15];else if(at==='hands')at=J?vM(J.arms[0].ht,J.head,.35):[.3,.6,3.2];
  else if(at==='lock')at=[VIT.x0+.15,.95,VIT.z0];
  const src=digiZoom(RC1,K,at,z);const ir=ls.mode==='ir'||ls.mode==='irf';const falling=ls.fallen>0&&ls.fallen<1;
  cctv(g,src,t,{soft:falling?2.6:.6,con:ir?1.3:1.14,br:(ir?1.1:1.04),noise:ir?.18:.12,flash:ls.flash?.66*ls.flash:0});
  SHOT={kind:'cctv',cam:1,place:'SALA 2',date:DAYS[mo].date,sec:o.clock??ls.clock,zoom:z,ir:ir,audio:o.audio};return ls}
