// ================== LO QUE HACE EN LA COCINA, DÍA A DÍA ==================
// Cada función devuelve la postura (p), si está dentro del agujero (bajo el suelo) y lo que lleva en las manos.
const HX=(HOLE.x0+HOLE.x1)/2+.02,HZ=(HOLE.z0+HOLE.z1)/2+.06;
// ---- 07-04: abre la puerta, entra, enciende la luz y deja la bolsa en la mesa ----
const RP1=mkPath([[.88,4.12],[.84,3.5]]),RP2=mkPath([[.84,3.5],[.52,2.85],[.6,2.12],[.62,1.92]]);
const R_PUSH=.24,R_IN0=.62,R_IN1=R_IN0+RP1.L/.9,R_TURN1=R_IN1+.35,R_REACH=R_TURN1-.12,R_LIGHT=R_REACH+.26,R_TURN2=R_LIGHT+.3,R_W0=R_TURN2+.3,R_W1=R_W0+RP2.L/.95,
  R_TURN3=R_W1+.4,R_PLACE=R_TURN3+.42,R_LOOK=R_PLACE+.45;
const R_YAW1=Math.PI+1.0,R_YAW2=RP2.yaw(.05)+2*Math.PI*0;
function doorRent(u){if(u<R_PUSH)return 0;const k=seg01(u,R_PUSH,R_PUSH+.85);return 1.45*(1-Math.pow(1-k,3))+.03*Math.sin(k*9)*(1-k)*(k>0?1:0)}
function manRent(u){const T={bagHand:true};let p;
  if(u<R_IN0){const J0=skJoints(standP(.88,4.12,Math.PI),MANC);p=standP(.88,4.12,Math.PI,{pitch:.06});
    // empuja la puerta con la mano derecha (desde el pasillo)
    const a=doorRent(u),w=DR.x1-DR.x0,hd=[DR.x1-Math.cos(a)*(w-.06),1.0,KZ1-Math.sin(a)*(w-.06)];const reach=ez(u,R_PUSH-.2,R_PUSH)*(1-ez(u,R_PUSH+.2,R_PUSH+.38));
    p.hands=[restHand(J0,0),vM(restHand(J0,1),hd,reach)];p.pitch=.06+.1*reach}
  else if(u<R_IN1){const G=gait(RP1,(u-R_IN0)*.9,MANC,{step:.6});p=walkP(G)}
  else if(u<R_TURN2+.3){// se gira hacia el interruptor (detrás, a la derecha), lo pulsa y vuelve
    const yA=Math.PI,k1=seg01(u,R_IN1,R_TURN1),k2=seg01(u,R_TURN2,R_TURN2+.3),yaw=u<R_TURN2?lerp(yA,R_YAW1,ease(k1)):lerp(R_YAW1,R_YAW2+2*Math.PI,ease(k2));
    const ft=u<R_TURN2?turnFeet(.84,3.5,yA,R_YAW1,k1):turnFeet(.84,3.5,R_YAW1,R_YAW2+2*Math.PI,k2);p={x:.84,z:3.5,yaw,py:.95,pitch:.05,feet:ft};const J0=skJoints(p,MANC);
    const r=ez(u,R_REACH,R_LIGHT-.04)*(1-ez(u,R_LIGHT+.06,R_TURN2+.1));p.hands=[restHand(J0,0),vM(restHand(J0,1),[SWITCH[0]+.01,SWITCH[1]+(u>R_LIGHT?-.012:.01),SWITCH[2]-.03],r)];p.tw=.25*r;p.hy=.35*r}
  else if(u<R_W1){const G=gait(RP2,(u-R_W0)*.95,MANC,{step:.6});p=walkP(G)}
  else{const yA=RP2.yaw(RP2.L),yB=Math.PI/2,k=seg01(u,R_W1,R_TURN3);p={x:.62,z:1.92,yaw:lerpAng(yA,yB,ease(k)),py:.95,pitch:.05,feet:turnFeet(.62,1.92,yA,yB,k)};const J0=skJoints(p,MANC);
    const put=[1.0,TB.h+.02,2.03],k2=ez(u,R_TURN3,R_PLACE),k3=ez(u,R_PLACE+.05,R_PLACE+.35);p.pitch=.05+.22*k2*(1-k3);p.hands=[vM(vM(restHand(J0,0),put,k2),restHand(J0,0),k3),restHand(J0,1)];
    if(u>R_PLACE)T.bagHand=false;
    // mira al suelo, hacia la chimenea
    const lk=ez(u,R_LOOK,R_LOOK+.7);p.hy=.75*lk;p.hp=.38*lk}
  return {p,T}}
// ---- 14-04: de rodillas, frota la mancha con un trapo ----
const SK={x:-1.22,z:2.36,yaw:.42};
function manStain(u){const F=FACES.F1,base=kneelP(SK.x,SK.z,SK.yaw,{pitch:.62,sit:.12});
  const stop=ez(u,S_STOP,S_STOP+.55),rest=kneelP(SK.x,SK.z,SK.yaw,{pitch:.14,sit:.75});let p=pMix(base,rest,stop,MANC);const J0=skJoints(p,MANC);
  const sc=u<S_STOP?1:1-stop,ph=u*2*Math.PI*1.7,hand=[F.x+.03+Math.cos(ph)*.11*sc,.025,F.z-.05+Math.sin(ph)*.07*sc];
  const lh=vC(J0.pel,J0.fr.R,-.28,J0.fr.F,.32);lh[1]=.02;const thighR=vC(J0.pel,J0.fr.R,.1,J0.fr.F,.3,[0,1,0],-.08),thighL=vC(J0.pel,J0.fr.R,-.1,J0.fr.F,.3,[0,1,0],-.08);
  p.hands=[vM(lh,thighL,stop),vM(hand,thighR,stop)];p.hp=.25+.2*stop;return {p,T:{cloth:1}}}
// ---- 15-04: de pie mirando la mancha, que ya tiene ojos; da dos pasos atrás y se tapa la boca ----
const EY0=[-.72,3.1],EY1=[-.3,3.18],EY_YAW=-2.4,EP=mkPath([EY0,EY1]);
function manEyes(u){let p;if(u<E_BACK){p=standP(EY0[0],EY0[1],EY_YAW,{pitch:.12});p.py=.95+.004*Math.sin(u*2)}
  else{const G=gait(EP,EP.L*ez(u,E_BACK,E_BACK+.7),MANC,{step:.3,yaw:EY_YAW});p={x:G.x,z:G.z,yaw:EY_YAW,py:G.py,pitch:.08,feet:G.feet}}
  const J0=skJoints(p,MANC);p.hp=.55-.15*ez(u,E_BACK,E_BACK+.6);const m=ez(u,E_BACK+.75,E_BACK+1.25);const J1=skJoints(p,MANC);
  p.hands=[vM(restHand(J1,0),vC(J1.head,J1.hf.F,.1,J1.hf.U,-.06),m),restHand(J1,1)];p.elb=[vC([0,0,0],J1.up.R,-.6,J1.up.U,-.4),null];return {p,T:{cloth:1}}}
// ---- 16-04, de día: pica la cara (tres golpes) ----
const PK={x:-.47,z:2.6},PK_T=[FACES.F1.x+.04,0,FACES.F1.z-.02],PK_YAW=Math.atan2(PK_T[0]-PK.x,PK_T[2]-PK.z);
function pickS(u){const H=P_HITS;for(let i=0;i<H.length;i++){const h=H[i],r0=(i?H[i-1]+.12:.32),r1=h-.2;if(u<r0)return 0;if(u<r1)return ease(seg01(u,r0,r1));if(u<h){const k=seg01(u,r1,h);return 1-k*k}}return 0}
function manPick(u){const s=pickS(u),p=standP(PK.x,PK.z,PK_YAW,{stance:.16});p.py=lerp(.87,.95,s);p.pitch=lerp(.42,-.06,s);p.hp=lerp(.4,.05,s);
  const fr=skFrame(PK_YAW),F=fr.F,R=fr.R,body=[PK.x,0,PK.z];const Gd=vC(body,F,.3,[0,1,0],.8),dd=vN(vS(PK_T,Gd)),Gu=vC(body,F,-.04,[0,1,0],1.62,R,.05),du=vN(vC([0,0,0],F,-.5,[0,1,0],.86));
  const G=vM(Gd,Gu,s),arc=Math.sin(Math.PI*s)*.12;G[1]+=arc;const d=vN(vM(dd,du,s));p.hands=[G,vC(G,d,lerp(.1,.36,s))];p.elb=[vC([0,0,0],R,-.5,[0,1,0],-.3),vC([0,0,0],R,.5,[0,1,0],-.3)];
  return {p,T:{pick:{G,d,side:R}}}}
const pickHits=u=>P_HITS.filter(h=>u>=h).length;
// ---- 16-04, 10:58: de rodillas, alisa el cemento fresco con la llana ----
function manTrowel(u,cx,cz,kx,kz,yaw){const p=kneelP(kx,kz,yaw,{pitch:.55,sit:.22});const J0=skJoints(p,MANC);
  const h=[cx+Math.sin(u*2.3)*.15+.02,.035,cz+Math.cos(u*1.15)*.07-.04];p.hands=[vC(J0.pel,J0.fr.R,-.14,J0.fr.F,.36,[0,1,0],-.12),h];p.hp=.35;return {p,T:{trowel:{h,yaw:yaw+Math.sin(u*2.3)*.5}}}}
// ---- 17-04: cava (cámara rápida) y la pala choca con algo ----
const DG_LAPSE=2.0,DG_STEPS=8;
const digDepth=u=>u<DG_LAPSE?lerp(.12,.96,Math.floor(u/DG_LAPSE*DG_STEPS)/(DG_STEPS-1)):1.0;
function inHoleP(d,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,y0=-d,c=o.crouch||0;return {x:HX,z:HZ,yaw,py:y0+.95-c,pitch:o.pitch??.1,hp:o.hp??.2,feet:[[HX-R[0]*.13+F[0]*.04,y0+.075,HZ-R[2]*.13+F[2]*.04],[HX+R[0]*.13-F[0]*.04,y0+.075,HZ+R[2]*.13-F[2]*.04]],knee:[vK(F,1),vK(F,1)]}}
function digPose(kind,d,yaw){const fr=skFrame(yaw),F=fr.F,R=fr.R,y0=-d;let p,G,dir,load=0;
  if(kind==='in'){p=inHoleP(d,yaw,{pitch:.32,crouch:.08,hp:.45});const B=[HX+F[0]*.28,y0+.03,HZ+F[2]*.28];dir=vN(vC([0,0,0],F,.22,[0,1,0],-.95));G=vC(B,dir,-1.1)}
  else if(kind==='lift'){p=inHoleP(d,yaw,{pitch:.22,crouch:.05,hp:.3});G=vC([HX,y0+1.02,HZ],F,.12,R,.06);dir=vN(vC([0,0,0],F,1,[0,1,0],-.3));load=1}
  else{const toP=vN([PILE.x-HX,0,PILE.z-HZ]);p=inHoleP(d,yaw,{pitch:.05,hp:.0});G=vC([HX,y0+1.18,HZ],F,.1);dir=vN(vC([0,0,0],toP,1,[0,1,0],.32));load=.4}
  const J0=skJoints(p,MANC);p.hands=[vC(G,dir,.38),G];p.elb=[vC([0,0,0],R,-.6,[0,1,0],-.2),vC([0,0,0],R,.6,[0,1,0],-.2)];return {p,G,dir,load,side:R}}
function manDig(u){const yaw=Math.PI-.15;let r;
  if(u<DG_LAPSE){const i=Math.floor(u/DG_LAPSE*DG_STEPS),kind=['in','lift','throw','in','throw','lift','in','throw'][i%8];r=digPose(kind,digDepth(u),yaw+(hash(i*3.3)-.5)*.5)}
  else if(u<DG_HIT){const k=seg01(u,DG_LAPSE,DG_HIT);const A=digPose('lift',1,yaw),B=digPose('in',1,yaw);r=B;r.p=pMix(A.p,B.p,ease(k),MANC);r.G=vM(A.G,B.G,ease(k));r.dir=vN(vM(A.dir,B.dir,ease(k)));r.load=0;r.p.hands=[vC(r.G,r.dir,.38),r.G]}
  else{r=digPose('in',1,yaw);// se queda quieto; luego se agacha a mirar
    const k=ez(u,DG_HIT+.5,DG_HIT+1.4);r.p.pitch=lerp(.32,.62,k);r.p.py-=.12*k;r.p.hp=lerp(.45,.6,k)}
  return {p:r.p,hole:true,T:{shovel:{G:r.G,d:r.dir,side:r.side,load:r.load}}}}
// ---- 17-04, 11:24: saca el cráneo del fondo y lo deja en el borde ----
const BN_Y=Math.PI-.15,BN_SK0=[HX-.06,-1+.07,HZ-.24],BN_SK2=[HX-.04,.065,HOLE.z0-.14];
function manBones(u){const fr=skFrame(BN_Y),F=fr.F;const down=inHoleP(1,BN_Y,{pitch:1.0,crouch:.3,hp:.4}),up=inHoleP(1,BN_Y,{pitch:.08,hp:.35}),lean=inHoleP(1,BN_Y,{pitch:.45,crouch:.04,hp:.5});
  const k1=ez(u,.18,.95),k2=ez(u,2.45,3.15);let p=k2>0?pMix(up,lean,k2,MANC):pMix(down,up,k1,MANC);const J=skJoints(p,MANC);
  const chest=vC([HX,-1+1.22,HZ],F,.3),sk=k2>0?vM(chest,BN_SK2,k2):vM(BN_SK0,chest,k1);const hold=u<3.2;
  let hands=[vC(sk,J.fr.R,-.075),vC(sk,J.fr.R,.075)];if(!hold){const k3=ez(u,3.2,3.6);hands=hands.map((h,j)=>vM(h,[HX+(j?.24:-.24),.015,HOLE.z0-.03],k3))}p.hands=hands;
  const rot=BN_Y+Math.PI+lerp(.5,0,ez(u,.9,2.2));return {p,hole:true,T:{skull:{c:hold?sk:BN_SK2,yaw:rot}}}}
// ---- 17-04, 13:46: sentado, mirando los cinco cráneos ----
function manSack(u){const c=CH2,fr=skFrame(c.yaw),F=fr.F,R=fr.R,seat=[c.x+F[0]*.04,.45,c.z+F[2]*.04];
  const p={x:seat[0],z:seat[2],yaw:c.yaw,py:.58+.004*Math.sin(u*1.9),pitch:.34,hunch:.2,feet:[vC([c.x,.075,c.z],F,.46,R,-.13),vC([c.x,.075,c.z],F,.44,R,.13)],knee:[vC([0,0,0],F,1,[0,1,0],.5),vC([0,0,0],F,1,[0,1,0],.5)]};
  const J0=skJoints(p,MANC),kn=vC(J0.pel,F,.36,[0,1,0],.0);p.hands=[vC(kn,R,-.02,[0,1,0],.03),vC(kn,R,.02,[0,1,0],.05)];p.elb=[vC([0,0,0],R,-.5,[0,1,0],-.3),vC([0,0,0],R,.5,[0,1,0],-.3)];
  p.hy=.42;p.hp=.25;return {p,T:{}}}
// ---------- todo lo del suelo y los objetos en cada momento ----------
const dayOf=mo=>parseInt(DAYS[mo].date);
function fsFor(mo,u){const m=mi(mo),fs={faces:{},shadows:[]};
  if(mo==='stain'){fs.faces.F1=.3;fs.wet=ez(u,.3,3.2)*.85}
  if(mo==='eyes'){fs.faces.F1=.8;fs.wet=.35}
  if(mo==='pick'){fs.faces.F1=.82;fs.crater=[0,.09,.15,.21][pickHits(u)]}
  if(mo==='trowel'||mo==='rec'||mo==='n1'){fs.patch=1;fs.patchWet=mo==='trowel'?1:mo==='rec'?.85:.7;fs.smooth=mo==='trowel'?.3+.7*ez(u,0,2.6):1;
    if(mo==='n1'){fs.faces.F1=.88*ez(u,N1_F0-N1_CUT,N1_F1-N1_CUT);fs.faceOnPatch=1}}
  if(mo==='dig'||mo==='bones'||mo==='sack'){fs.hole=1;fs.holeD=mo==='dig'?digDepth(u):HOLE.d;fs.dirt=mo==='dig'?.4+.6*clamp(u/DG_LAPSE):1}
  if(m>=mi('fill')){fs.refill=1;fs.refillWet=mo==='fill'?1:0;fs.dirt=mo==='fill'?.55:.25;
    const order=['R1','F2','F3','F4','F5'],mm=['m1','m2','m3','m4','m5'];
    mm.forEach((q,i)=>{if(m>mi(q))fs.faces[order[i]]=1;else if(m===mi(q))fs.faces[order[i]]=MFORM(u)})}
  if(mo==='n6'){fs.faces.F6=ez(u,U6_F0,U6_F1);fs.crack=crackP(u);fs.sink=u>U6_SINK?.045*sinkK(u-U6_SINK):0}
  return fs}
// la grieta avanza a tirones; la losa baja de golpe y rebota un poco
function crackP(u){const k=seg01(u,U6_C0,U6_C1);let p=0;const n=7;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,t0=U6_C0+(U6_C1-U6_C0)*(i/n+.03*hash(i)),t1=t0+(U6_C1-U6_C0)/n*.45;p=Math.max(p,lerp(a,b,ease(seg01(u,t0,t1))));if(u<t0)break}return u>=U6_C1?1:p}
const sinkK=d=>d<=0?0:d<.09?Math.pow(d/.09,2):1+.12*Math.exp(-(d-.09)*14)*Math.sin((d-.09)*40);
let MFORM=u=>1;
function kState(mo,u,o={}){const D=DAYS[mo],m=mi(mo);let mode=D.mode,flash=0,door=0;
  if(mo==='rent'){door=doorRent(u);if(u<R_LIGHT){mode='ir'}else{mode='lit';flash=.75*Math.exp(-(u-R_LIGHT)*3.2)}}
  const fs=fsFor(mo,u),props=[];let man=null;
  if(mo==='rent')man=manRent(u);if(mo==='stain')man=manStain(u);if(mo==='eyes')man=manEyes(u);if(mo==='pick')man=manPick(u);
  if(mo==='trowel')man=manTrowel(u,FACES.F1.x,FACES.F1.z,-1.22,2.36,.42);if(mo==='fill')man=manTrowel(u,(PATCH.x0+PATCH.x1)/2,(PATCH.z0+PATCH.z1)/2-.02,-1.18,2.26,.3);
  if(mo==='dig')man=manDig(u);if(mo==='bones')man=manBones(u);if(mo==='sack')man=manSack(u);
  if(o.noMan)man=null;if(o.man)man=o.man;
  // lo que hay en el suelo y en las manos
  if(mo==='stain'||mo==='eyes')props.push((Q,lit)=>bucketItem(Q,-.1,2.45,lit,[60,70,80]));
  if(mi(mo)>=mi('pick')&&mi(mo)<=mi('fill'))props.push((Q,lit)=>{const cs=[.08,.002,3.3];cementSack(Q,cs,lit,mi(mo)>=mi('trowel'))});
  if(mo==='trowel'||mo==='fill')props.push((Q,lit)=>bucketItem(Q,-.5,2.42,lit,[120,118,112]));
  if(mo==='trowel')props.push((Q,lit)=>{stick(Q,[-.32,.025,2.05],[-.38,.025,2.9],[150,120,80],.03,.02);stick(Q,[-.48,.03,2.88],[-.24,.03,2.95],[70,70,74],.04,.03)});
  if(mo==='dig'||mo==='bones'||mo==='sack'){const ph=mo==='dig'?clamp(u/DG_LAPSE)*.9+.1:1;props.push((Q,lit)=>pileItem(Q,PILE.x,PILE.z,PILE.r*Math.sqrt(ph),PILE.h*ph,lit));
    props.push((Q,lit)=>{stick(Q,[-.42,.025,1.62],[-.6,.025,2.45],[150,120,80],.03,.02);stick(Q,[-.69,.03,2.4],[-.5,.03,2.52],[70,70,74],.04,.03)})}
  if(mo==='bones'||mo==='sack')props.push((Q,lit)=>{stick(Q,[-.56,.03,1.98],[-.2,.03,2.72],[150,120,80],.03,.02);quadW(Q,[[-.25,.01,2.66],[-.13,.01,2.72],[-.06,.01,2.98],[-.2,.01,2.94]],[120,122,126],{bias:.02})});
  if(mo==='sack')props.push((Q,lit)=>{paperItem(Q,-.36,2.92,.46,3.36,lit,7);[[-.22,3.2],[-.04,3.22],[.14,3.19],[.32,3.21],[.06,3.05]].forEach(([x,z],i)=>skullItem(Q,[x,.075,z],Math.atan2(CAM1.x-x,CAM1.z-z)+(hash(i*3)-.5)*.8,lit,{dirt:1}));
    boneItem(Q,[-.3,.02,2.99],[.02,.02,2.97],lit);boneItem(Q,[.08,.02,3.0],[.4,.02,2.98],lit);boneItem(Q,[-.25,.02,3.33],[.05,.02,3.31],lit);sackItem(Q,.62,3.12,lit)});
  if(man){const J=skJoints(man.p,MANC),T=man.T||{};
    // sombra bajo los pies y el cuerpo
    if(!man.hole){fs.shadows.push([J.pel[0],J.pel[2],.38,mode==='day'?.22:.32]);J.legs.forEach(l=>fs.shadows.push([l.an[0],l.an[2],.13,.35]))}
    props.push((Q,lit)=>{if(man.hole){Q.push(figItem(J,MANC,{lit,zcut:{ax:1,z:0,keep:'in'},hl:[0,-.3]}))}else Q.push(figItem(J,MANC,{lit,hl:[0,-.3]}))});
    if(T.bagHand!=null)props.push((Q,lit)=>bagItem(Q,T.bagHand?J.arms[0].wr:[1.0,TB.h,2.03],lit,!T.bagHand));
    if(T.cloth)props.push((Q,lit)=>clothItem(Q,J.arms[1].wr,lit));
    if(T.pick)props.push((Q)=>pickItem(Q,T.pick.G,T.pick.d,T.pick.side));
    if(T.trowel)props.push((Q)=>trowelItem(Q,T.trowel.h,T.trowel.yaw,.03));
    if(T.shovel)props.push((Q)=>shovelItem(Q,T.shovel.G,T.shovel.d,T.shovel.side,T.shovel.load,true));
    if(T.skull&&T.skull.c[1]>=0)props.push((Q,lit)=>skullItem(Q,T.skull.c,T.skull.yaw,lit,{dirt:1,bias:.2}));
    man.J=J}
  if(mo==='pick')P_HITS.forEach((h,i)=>{if(u>=h)props.push((Q,lit)=>chipsItem(Q,PK_T,u-h,lit,i*17+3))});
  const ks={mo,u,mode,door,flash,fs,props,clock:D.s0+u,day:dayOf(mo),man};
  if(o.clock!=null)ks.clock=o.clock;
  // el hombre dentro del agujero: lo de debajo del suelo se pinta antes que el suelo (y el suelo lo tapa salvo por el hueco)
  if(man&&man.hole)ks.pitExtra=(g,K,L)=>{skDraw(g,K,man.J,MANC,{lit:p=>clamp(L(p[1])*1.1,.03,1.2),zcut:{ax:1,z:0,keep:'out'},hl:[0,-.3]});const T=man.T;
    if(T.shovel){const Q2=[];shovelItem(Q2,T.shovel.G,T.shovel.d,T.shovel.side,T.shovel.load);drawWorld(g,K,Q2,kitchenEnv(mode))}
    if(T.skull&&T.skull.c[1]<0)skullDraw(g,K,T.skull.c,T.skull.yaw,L(T.skull.c[1]),{dirt:1})};
  return ks}
// saco de cemento de papel (cerrado; abierto y medio vacío después)
function cementSack(Q,c,lit,open){Q.push({p:[c,vA(c,[.3,0,0]),vA(c,[0,.2,0])],c:[0,0,0],a:0,bias:.04,f:(g,K)=>{const P=[[c[0]-.2,0,c[2]-.13],[c[0]+.2,0,c[2]-.13],[c[0]+.2,0,c[2]+.13],[c[0]-.2,0,c[2]+.13]],h=open?.09:.14,L=lit(c);
  polyFill(g,K,P.map(p=>[p[0],h,p[2]]),rgbm([196,180,150],L*1.05));polyFill(g,K,[P[0],P[1],[P[1][0],h,P[1][2]],[P[0][0],h,P[0][2]]],rgbm([180,164,134],L*.8));polyFill(g,K,[P[1],P[2],[P[2][0],h,P[2][2]],[P[1][0],h,P[1][2]]],rgbm([170,154,124],L*.7));
  const t=K.P(c[0],h+.001,c[2]);if(t){const s=K.F/t[2];g.fillStyle=rgbm([60,60,120],L);g.font=`bold ${Math.max(6,s*.05)|0}px Inter`;g.textAlign='center';g.fillText('CEMENTO',t[0],t[1]+s*.015)}
  if(open){polyFill(g,K,[[c[0]+.08,h+.001,c[2]-.08],[c[0]+.19,h+.001,c[2]-.08],[c[0]+.19,h+.001,c[2]+.08],[c[0]+.08,h+.001,c[2]+.08]],rgbm([130,128,122],L))}}})}
