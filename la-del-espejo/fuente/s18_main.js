// ================== LA CINTA: QUÉ PASA EN CADA MOMENTO ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
// la cabeza de Lucía sentada (para apuntar el zoom) y la de su reflejo (detrás del cristal)
const HEAD0=(()=>skJoints(toP(stoolP()),LUC).head)();
const RHEAD=mref(HEAD0),RFACE=vA(RHEAD,[0,-.01,0]),REYES=vA(RHEAD,[0,.012,0]);
const MIRC=[(MIR.x0+MIR.x1)/2,1.38,ZM],WIDE=[-.05,1.05,2.6],BOTH=[-.08,1.3,2.5];
const LUCF=(o={})=>Object.assign({lid:1,mole:1},o);
const CRE=Object.assign({},LUC);   // la del espejo, ya fuera: la misma ropa
// los momentos de los golpes (u de la línea 9) y de las luces
const KN=[4.62,5.08,5.54],D_OFF=.86,D_NIGHT=2.2,L_ON=.95,T_UP=[.3,1.15],T_WALK=[1.15,4.3],T_DOOR=[2.5,3.3],E_END=2.9,LS_TITLE=4.2;
const TWALK=mkPath([[-.14,1.9],[-.3,1.3],[-.6,.62],[-.6,-.35]]);
function knockHit(u){let h=0;KN.forEach(k=>{const d=u-k;if(d>-.12&&d<.2)h=Math.max(h,d<0?1+d/.12:1-d/.2)});return h}
function bathState(mo,u){const rs={mo,u,mode:'b18lamp',tape:tapeAt(mo,u),cam:{gain:1.55},prints:[],door:0,mshake:0};
  const sway=Math.sin(u*.9)*.03;const base=()=>stoolP({hy:sway*.5,hp:.02+sway*.2});
  const lookM=P=>{const J=skJoints(toP(P),LUC);return mref(J.head)};   // mirarse a los ojos en el espejo
  if(mo==='setup'){rs.mode=u<SET_OFF?'b18on':'b18lamp';rs.cam={gain:u<SET_OFF?1.0:lerp(.55,1.55,ez(u,SET_OFF,SET_OFF+1.0)),flash:0,black:u>SET_OFF&&u<SET_OFF+.12?.8:0};
    const P=stoolP({hy:-.1+.1*ez(u,.8,1.8),hp:.12-.1*ez(u,.8,1.8)});
    // pone el temporizador de cocina (la mano derecha a la repisa) y vuelve a las rodillas
    const k=ez(u,2.3,2.9)*(1-ez(u,3.9,4.5));if(k>0){const J0=skJoints(toP(P),LUC);P.hands=[P.hands[0],vM(P.hands[1],[.3,1.0,2.5],k)];P.elb=[P.elb[0],vM(P.elb[1],[.6,-.4,.3],k)]}
    rs.real={pose:P,cfg:LUC,f:LUCF({look:lookM(P)})};rs.mir=rs.real;rs.timerTurn=ez(u,2.9,3.6)}
  else if(mo==='min3'||mo==='min6'||mo==='hook'||mo==='min9'||mo==='turn'){const P=base();rs.real={pose:P,cfg:LUC,f:LUCF({look:lookM(P)})};const Pm=base();
    const fm={look:lookM(Pm)};
    if(mo==='min3'){fm.noEyes=ez(u,2.1,2.8)}
    if(mo==='min6'){const k=ez(u,1.3,3.2);fm.old=k;fm.long=k*.8;rs.mcfg=Object.assign({},LUC,{hair:k>.5?'#8a847c':'#3a3029',skin:vM(LUC.skin,[214,196,182],k)});rs.mshake=.25*Math.sin(Math.PI*ez(u,1.2,2.4))}
    if(mo==='hook'){const k=ez(u,4.55,5.2),h=ez(u,6.0,6.9);fm.look=k>.5?MCAM:lookM(Pm);fm.wide=.35*k;if(h>0){lookAtP(Pm,MCAM,LUC,.35*h)}}
    if(mo==='min9'||mo==='turn'){fm.look=MCAM;fm.wide=.4;lookAtP(Pm,MCAM,LUC,.3);
      // ella baja la cabeza con los ojos cerrados; el reflejo, no
      const k=mo==='min9'?ez(u,2.4,2.95):1;P.hp=.02+.32*k;rs.real.f.lid=1-k;
      if(mo==='turn'){const kt=ez(u,1.2,2.35);const yaw=lerp(0,2.72,kt);const P2=stoolP({yaw,hp:lerp(.34,.02,ez(u,1.0,1.5)),hy:0});rs.real={pose:P2,cfg:LUC,f:LUCF({lid:ez(u,1.0,1.3),look:kt>.6?CAMP:null})};if(kt>.8)lookAtP(P2,CAMP,LUC,ez(u,2.0,2.6))}}
    rs.mir={pose:Pm,cfg:rs.mcfg||LUC,f:LUCF(fm)}}
  else if(mo==='dark'||mo==='knock'){
    // sigue girada hacia la cámara; el reflejo, de frente, mirando a la cámara
    const P2=stoolP({yaw:2.72,hp:.02});lookAtP(P2,CAMP,LUC,1);rs.real={pose:P2,cfg:LUC,f:LUCF({look:CAMP})};const Pm=base();lookAtP(Pm,MCAM,LUC,.3);const fm={look:MCAM,wide:.4};
    if(mo==='dark'){const fl=u>.55&&u<D_OFF&&hash(Math.floor(u*30))>.45;rs.mode=u<D_OFF?'b18lamp':'b18ir';rs.lampK=fl?.3:1;rs.cam=u<D_OFF?{gain:1.55,black:fl?.5:0}:u<D_NIGHT?{gain:.2,black:1}:{ir:1,gain:lerp(.4,1.0,ez(u,D_NIGHT,D_NIGHT+.35))};rs.ir=u>=D_NIGHT}
    else{rs.mode='b18ir';rs.cam={ir:1,gain:1};rs.ir=1;
      // la mano del reflejo sube hasta el cristal y da tres golpes desde dentro
      const J0=skJoints(toP(Pm),LUC),up=ez(u,1.6,3.0),hit=knockHit(u),z=ZM-.03-.075*(1-hit)*(u>KN[0]-.4?1:0)-.0*up;const hp=[STOOL.x+.17,1.3,z];
      Pm.hands=[Pm.hands[0],vM(Pm.hands[1],hp,up)];Pm.elb=[Pm.elb[0],vM(Pm.elb[1],[.6,-.5,-.2],up)];Pm.hdir=[null,[0,.3,1]];
      rs.mshake=Math.max(0,...KN.map(k=>u>k?Math.exp(-(u-k)*9):0));KN.forEach((k,i)=>{if(u>k)rs.prints.push([STOOL.x+.17+.012*i,1.33-.006*i,.85,1])})}
    fm.glow=rs.ir?.9:0;rs.real.f.glow=rs.ir?.85:0;rs.mir={pose:Pm,cfg:LUC,f:LUCF(fm)}}
  else if(mo==='light'){
    // vuelve la luz: la que está sentada ya es la del espejo (el lunar, al otro lado) y sonríe
    rs.cam={gain:1.55,flash:.55*(1-ez(u,L_ON,L_ON+.5))*(u>L_ON?1:0),black:u<L_ON?1:0};rs.mode=u<L_ON?'b18ir':'b18lamp';if(u<L_ON)rs.cam={ir:1,gain:1};
    const P2=stoolP({yaw:2.72,hp:.02});lookAtP(P2,CAMP,LUC,1);rs.real={pose:P2,cfg:CRE,f:LUCF({mole:-1,look:CAMP,smile:ez(u,1.45,2.3),wide:.15*ez(u,2.5,3.5)})};rs.mir=rs.real;
    KN.forEach((k,i)=>rs.prints.push([STOOL.x+.17+.012*i,1.33-.006*i,.85,1]))}
  else if(mo==='twist'){KN.forEach((k,i)=>rs.prints.push([STOOL.x+.17+.012*i,1.33-.006*i,.85,1]));
    let P;const sit=stoolP({yaw:2.72,hp:.02});if(u<T_WALK[0]){const st=standP(STOOL.x,1.9,Math.PI-.1,{s:LUC.s});st.py=.95*LUC.s;P=pmix(sit,st,ez(u,T_UP[0],T_UP[1]))}
    else{const G=gait(TWALK,TWALK.L*ez(u,T_WALK[0],T_WALK[1]),LUC,{step:.42});P=walkP16(G,LUC,{})}
    lookAtP(P,CAMP,LUC,1-ez(u,2.4,3.0));rs.door=ez(u,T_DOOR[0],T_DOOR[1]);rs.real={pose:P,cfg:CRE,f:LUCF({mole:-1,look:CAMP,smile:.55})};rs.mir=rs.real;
    if(u>T_WALK[1]-.05){rs.real=null;rs.mir=null}}
  else if(mo==='inside'||mo==='end'){KN.forEach((k,i)=>rs.prints.push([STOOL.x+.17+.012*i,1.33-.006*i,.85,1]));rs.door=1;
    // la de verdad, dentro: de pie contra el cristal, las palmas apoyadas, buscando por dónde salir
    const show=mo==='end'||u>.62;if(show){const sx=STOOL.x+.02,P=standP(sx,2.3,0,{s:LUC.s});P.py=.95*LUC.s;const J0=skJoints(toP(P),LUC);const sl=mo==='inside'?Math.sin(Math.max(0,u-1.7)*1.3)*.05*ez(u,1.7,2.5):0;
      P.hands=[[sx-.19+sl,1.44,ZM-.025],[sx+.19+sl,1.42,ZM-.025]];P.elb=[[-.7,-.6,-.2],[.7,-.6,-.2]];P.hdir=[[0,.6,1],[0,.6,1]];P.pitch=.06;lookAtP(P,MCAM,LUC,1);
      rs.mir={pose:P,cfg:LUC,f:LUCF({mole:-1,look:MCAM,wide:.6,mouth:mo==='end'?.12+.25*ez(u,.5,2.0):.18})};rs.inPrints=1}}
  return rs}
// ---------- el plano ----------
function bathShot(g,t,mo,u,o={}){const rs=bathState(mo,u);rs.t=t;let z=o.zoom||1,at=o.at||WIDE;if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  // la cámara está en un trípode, pero el zoom del motor se nota (un poco de temblor al hacer zoom)
  const K=cam3(zoomCam(CAM0,at,z));bathFrame(rcx,rs,K);
  let sh=o.shake||0;if(mo==='knock')sh+=26*rs.mshake;if(sh>0){g.save();g.translate((hash(Math.floor(t*30))-.5)*sh,(hash(Math.floor(t*30)+.5)-.5)*sh)}
  camc(g,RC,t,Object.assign({},rs.cam,o.cam||{}));if(sh>0)g.restore();
  if(!(rs.cam&&rs.cam.black>=1))camOSD(g,t,rs.tape,{ir:rs.cam.ir,zoom:z,batt:mo==='end'||mo==='inside'?1:3});else camOSD(g,t,rs.tape,{zoom:1});
  SHOT={kind:'none'};return rs}
const [RC,rcx]=OFF(W,H);
// ---------- fin de la cinta: nieve y negro ----------
function tapeEnd(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#000';g.fillRect(0,0,W,H);if(k<1){g.save();g.globalAlpha=1-k;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=(1-k)*.6;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3)}SHOT={kind:'none'}}
// ---------- la pantalla negra (la de quien mira el vídeo) ----------
let FACEB=null;
function buildFaceB(){if(FACEB)return;const [c,x]=OFF(W,H);const rs=bathState('end',2.0);rs.prints=[];const P=standP(STOOL.x+.02,2.3,0,{s:LUC.s});P.py=.95*LUC.s;const hd=mref(skJoints(toP(P),LUC).head);const K=cam3(zoomCam(CAM0,vA(hd,[0,-.06,0]),6.5));bathFrame(rcx,rs,K);x.filter='grayscale(1) contrast(1.4) brightness(.9) blur(2px)';x.drawImage(RC,0,0);x.filter='none';FACEB=c}
function blackScreen(g,t,u){g.fillStyle='rgb(4,4,5)';g.fillRect(0,0,W,H);buildFaceB();
  const hit=Math.max(0,...[2.55,2.95,3.35].map(k=>u>k?Math.exp(-(u-k)*10):0));const sx=(hash(Math.floor(t*40))-.5)*30*hit,sy=(hash(Math.floor(t*40)+.3)-.5)*20*hit;
  g.save();g.translate(sx,sy);
  // la cara, apenas, en el cristal negro
  const a=.2*ez(u,.5,2.0)+.12*hit;g.globalAlpha=a;g.globalCompositeOperation='screen';g.drawImage(FACEB,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  // el brillo del cristal del móvil
  const gl=g.createLinearGradient(0,0,W,H);gl.addColorStop(0,'rgba(255,255,255,.07)');gl.addColorStop(.35,'rgba(255,255,255,.015)');gl.addColorStop(.36,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(255,255,255,.03)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  g.restore();SHOT={kind:'none'}}
// ---------- la cartela del final ----------
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'LA DEL',830,200,k);big(g,'*ESPEJO*',1010,200,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 5/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 5 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
// ================== PLANOS ==================
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const SC={
  hook:(g,t)=>{const u=t-LT(0);bathShot(g,t,'hook',u,zat([[0,2.1,BOTH],[2.9,2.3,BOTH],[4.0,4.4,RFACE],[5.9,4.8,RFACE],[6.9,7.6,REYES],[8.15,8.2,REYES]],u))},
  real1:(g,t)=>insOr(typeof expShot!=='undefined'&&expShot,g,t),real2:(g,t)=>insOr(typeof statShot!=='undefined'&&statShot,g,t),
  setup:(g,t)=>{const u=t-LT(3);bathShot(g,t,'setup',u,zat([[0,1.0,WIDE],[3.0,1.25,WIDE],[7.55,1.6,BOTH]],u))},
  min3:(g,t)=>{const u=t-LT(4);bathShot(g,t,'min3',u,zat([[0,3.6,RFACE],[1.9,4.4,RFACE],[2.9,6.0,REYES],[4.6,6.4,REYES]],u))},
  min6:(g,t)=>{const u=t-LT(5);bathShot(g,t,'min6',u,zat([[0,3.4,RFACE],[1.3,4.0,RFACE],[3.4,5.6,RFACE],[5.6,6.0,RFACE]],u))},
  min9:(g,t)=>{const u=t-LT(6);bathShot(g,t,'min9',u,zat([[0,2.2,BOTH],[2.6,2.3,BOTH],[3.4,2.4,BOTH],[4.4,5.2,RFACE],[5.85,5.8,REYES]],u))},
  turn:(g,t)=>{const u=t-LT(7);bathShot(g,t,'turn',u,zat([[0,2.0,BOTH],[2.5,1.8,BOTH],[3.2,1.9,BOTH],[4.6,4.6,RFACE],[5.9,5.2,RFACE]],u))},
  dark:(g,t)=>{const u=t-LT(8);bathShot(g,t,'dark',u,zat([[0,1.8,BOTH],[3.04,1.8,BOTH]],u))},
  knock:(g,t)=>{const u=t-LT(9);bathShot(g,t,'knock',u,zat([[0,1.8,BOTH],[1.4,1.85,BOTH],[3.6,3.0,[-.02,1.3,ZM]],[6.64,3.3,[-.02,1.3,ZM]]],u))},
  light:(g,t)=>{const u=t-LT(10);const J=skJoints(toP((()=>{const P=stoolP({yaw:2.72,hp:.02});lookAtP(P,CAMP,LUC,1);return P})()),LUC);const hf=vA(J.head,[0,-.02,0]);
    bathShot(g,t,'light',u,zat([[0,1.8,BOTH],[L_ON+.2,1.9,hf],[1.4,2.6,hf],[2.5,4.6,hf],[5.56,5.4,hf]],u))},
  left:(g,t)=>insOr(typeof leftShot!=='undefined'&&leftShot,g,t),
  twist:(g,t)=>{const u=t-LT(12);bathShot(g,t,'twist',u,zat([[0,1.25,WIDE],[1.4,1.2,WIDE],[3.4,1.5,[-.1,1.2,ZM]],[5.46,1.8,MIRC]],u))},
  inside:(g,t)=>{const u=t-LT(13);bathShot(g,t,'inside',u,zat([[0,1.5,MIRC],[.6,1.55,MIRC],[1.6,2.6,[-.12,1.35,ZM]],[6.06,4.2,[-.12,1.4,ZM]]],u))},
  end:(g,t)=>{const u=t-LT(14);if(u>=E_END){tapeEnd(g,t,ez(u,E_END,E_END+.5));return}const P=standP(STOOL.x+.02,2.3,0,{s:LUC.s});P.py=.95*LUC.s;lookAtP(P,MCAM,LUC,1);const hd=mref(skJoints(toP(P),LUC).head);
    bathShot(g,t,'end',u,Object.assign(zat([[0,4.2,[-.12,1.4,ZM]],[.4,5.0,hd],[E_END,8.8,hd]],u),{cam:{track:u>E_END-.35?ez(u,E_END-.35,E_END):0}}))},
  last:(g,t)=>{const u=t-LT(15);if(u>=LS_TITLE){titleCard(g,t,u-LS_TITLE);return}blackScreen(g,t,u)}};
window.COVER_AT=LT(0)+7.4;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,8,10,11,12,13,15].map(LT).concat([LT(13)+.62]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});KN.forEach(kk=>{const d=t-(LT(9)+kk);if(d>-.02&&d<.12)a=Math.max(a,.35)});return a};
window.TEXT_OFF=LT(15)+LS_TITLE;
