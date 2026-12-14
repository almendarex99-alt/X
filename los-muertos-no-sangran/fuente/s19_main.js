// ================== QUÉ PASA EN CADA MOMENTO ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const B0=mkBody(MOTO);
const P_TAB=[-.3,.95,2.7],P_CHEST=vA(tPt(B0,.72,0),[0,.02,0]),P_FACE=[-.88,1.13,2.65],P_EYES=[-.86,1.16,2.65],P_SHN=tPt(B0,.93,-1.0),P_BAG=[-.35,1.02,4.05],P_TRAY=[.36,1.1,3.45],P_STEM=tPt(B0,.4,0);
const WIDE=[-.3,.92,2.75];
// el forense, de pie al otro lado de la mesa (mirando hacia -z, a la cámara); la mano derecha (hacia la cabeza) lleva la herramienta
function docAt(x,o={}){const P=standP(x,3.3,Math.PI,{s:FOR.s});P.py=.95*FOR.s;P.pitch=o.lean??.42;P.hunch=o.hunch??.14;P.hy=o.hy||0;P.hp=o.hp??.35;
  const tip=o.tip,lh=o.lh;if(tip){const w=vC(tip,[0,1,0],.14,[0,0,1],.09,[1,0,0],.03);P.hands=[lh||[x+.22,TY+.25,2.85],w];P.hdir=[[0,-.5,-1],vN(vS(tip,w))];P.elb=[[.6,-.3,.5],[-.6,-.3,.6]]}
  else{P.hands=o.hands||[[x+.2,TY+.22,2.95],[x-.2,TY+.22,2.95]];P.elb=[[.6,-.3,.5],[-.6,-.3,.5]]}return P}
// el punto del corte (o del rotulador) que va dibujando
function frontPt(B,k,s,lift=.004){const P=YPATH[k];const i=Math.min(P.length-1,Math.max(0,Math.round(s*(P.length-1))));return tPt(B,P[i][0],P[i][1],lift)}
// dónde está la punta del bisturí en ES (y si está apoyada)
function bladeAt(B,ES){const P=CUTP;
  if(ES<P.a[0])return {p:vC(frontPt(B,'A',0),[0,1,0],.05*clamp(-ES/1.5)),on:ES>-.15};
  if(ES<P.a[1])return {p:frontPt(B,'A',(ES-P.a[0])/(P.a[1]-P.a[0])),on:1};
  if(ES<P.b[0]){const k=ez(ES,P.a[1],P.b[0]);return {p:vC(vM(frontPt(B,'A',1),frontPt(B,'B',0),k),[0,1,0],.06*Math.sin(Math.PI*k)),on:0}}
  if(ES<P.b[1])return {p:frontPt(B,'B',(ES-P.b[0])/(P.b[1]-P.b[0])),on:1};
  if(ES<P.c[0]){const k=ez(ES,P.b[1],P.c[0]);return {p:vC(vM(frontPt(B,'B',1),frontPt(B,'C',0),k),[0,1,0],.05*Math.sin(Math.PI*k)),on:0}}
  const cs=cutState2004(ES);const p=frontPt(B,'C',cs.fr.C);if(ES>P.c2[1])return {p:vC(p,[0,1,0],.08*clamp((ES-P.c2[1])/.6)),on:0};return {p,on:ES<P.c[1]||ES>P.c2[0]}}
function motoFace(ES,o={}){const lid=ez(ES,EYE_OPEN,EYE_OPEN+.35);const dead=ES>DIE+.6;let look=null;
  if(lid>0){const wander=[[-.3,2.4,3.2],[ -.4,1.9,2.4],[0,2.6,2.65]];const k=Math.floor((ES-EYE_OPEN)/1.1)%3;look=wander[k];if(ES>ES_OF.look(1.3)&&ES<ES_OF.look(4.5))look=CAMP;if(ES>ES_OF.nada(0))look=CAMP;if(dead)look=[-.6,3,2.6]}
  return Object.assign({lid,look,ctears:clamp((ES-EYE_OPEN-.6)/3.5),scrape:0,stubble:1,mouth:lid>0&&!dead?.04+.03*Math.sin(ES*5):0},o)}
function morgState(mo,u){const D=DAYS[mo];const rs={mo,u,mode:'m04b',clock:D.s0+u,people:[],gurX:0,bag:'empty',era:D.era};
  if(mo==='setup'){rs.mode='m04a';rs.bag='full';rs.gurX=lerp(-3.35,0,ez(u,2.15,4.9));rs.doorL=ez(u,1.85,2.25)*(1-ez(u,6.35,6.9));
    let P;if(u<5.25){const x=rs.gurX-1.22,G=gait(mkPath([[-4.57,GUR.zc],[-1.22,GUR.zc]]),x+4.57,CEL,{step:.5});P=walkP16(G,CEL,{});const gx0=rs.gurX-1.0;P.hands=[[gx0-.06,GUR.y+.08,GUR.zc+.2],[gx0-.06,GUR.y+.08,GUR.zc-.2]];P.elb=[[0,-.5,1],[0,-.5,-1]];P.pitch=.12}
    else{const path=mkPath([[-1.22,GUR.zc],[-1.9,3.98],[-3.3,4.05]]);const G=gait(path,path.L*ez(u,5.35,6.85),CEL,{step:.5});P=walkP16(G,CEL,{})}
    rs.people.push({pose:P,cfg:CEL,f:{},back:1});rs.doorClip=(rs.gurX<-2.3+2.0)||u>5.6}
  else if(mo==='bag'){rs.mode='m04a';rs.bag='full';const bumps=[[.65,1.35,.065,.3],[1.55,2.05,.05,.33],[2.35,2.95,.085,.28]];let amp=0,a=.3;bumps.forEach(([s,e,A,aa])=>{const k=Math.sin(Math.PI*seg01(u,s,e));if(k>0){amp=Math.max(amp,A*k);a=aa}});rs.bump={a,amp};rs.heave=Math.sin(u*2)*.5}
  else if(mo==='gas'){if(u<1.84){rs.mode='m04a';rs.bag='full';const P=standP(-.3,3.45,0,{s:FOR.s});P.py=.95*FOR.s;P.pitch=.2;P.hp=.3;const press=Math.sin(Math.PI*seg01(u,.35,1.0));
      P.hands=[[-.08,GUR.y+.16+.15*(1-press),GUR.zc-.08],[-.5,.86,3.5]];P.elb=[[.5,-.4,-.5],[-.5,-.5,.3]];rs.bump={a:.45,amp:-.04*press};if(u>1.15){const sh=Math.sin(Math.PI*seg01(u,1.15,1.84));P.hands[0]=vM(P.hands[0],[.0,1.0,3.62],sh);P.hp=.3-.25*sh}
      rs.people.push({pose:P,cfg:FOR,f:{mask:[150,190,196],glasses:true,cap:[78,126,112]}})}
    else{const v=u-1.84;rs.clock=DAYS.gas2.s0+v;rs.mode='m04b';rs.body=mkBody(MOTO,{face:{lid:0,scrape:0,stubble:.4},skin:{scrape:1}});rs.bag='empty';rs.doorL=ez(v,.6,.9)*(1-ez(v,2.4,2.9));
      const path=mkPath([[-1.2,3.55],[-1.9,3.9],[-3.2,4.1]]);const G=gait(path,path.L*ez(v,0,2.2),CEL,{step:.5});rs.people.push({pose:walkP16(G,CEL,{}),cfg:CEL,f:{},back:1});rs.doorClip=1;
      // el forense en la bandeja, poniéndose los guantes (se los estira)
      const P=standP(.36,3.92,Math.PI,{s:FOR.s});P.py=.95*FOR.s;P.pitch=.12;P.hp=.35;const sn=Math.sin(v*5);P.hands=[[.3+.05*sn,1.12,3.62],[.44-.03*sn,1.1,3.6]];P.elb=[[.6,-.4,.4],[-.6,-.4,.4]];
      rs.people.push({pose:P,cfg:FOR,f:{mask:[150,190,196],glasses:true,cap:[78,126,112]}})}}
  else if(mo==='lines'){const B=mkBody(MOTO,{skin:{scrape:1},face:{lid:0,scrape:0,stubble:.4}});rs.body=B;rs.markerOut=1;
    const mA=ez(u,.6,1.9),mB=ez(u,2.05,3.3),mC=ez(u,3.45,4.95);B.marks={A:mA,B:mB,C:mC};
    let tip;if(u<.6)tip=vC(frontPt(B,'A',0),[0,1,0],.05*(1-u/.6));else if(u<1.9)tip=frontPt(B,'A',mA,.006);else if(u<2.05)tip=vC(vM(frontPt(B,'A',1),frontPt(B,'B',0),ez(u,1.9,2.05)),[0,1,0],.03);
    else if(u<3.3)tip=frontPt(B,'B',mB,.006);else if(u<3.45)tip=vC(vM(frontPt(B,'B',1),frontPt(B,'C',0),ez(u,3.3,3.45)),[0,1,0],.03);else if(u<4.95)tip=frontPt(B,'C',mC,.006);else tip=vC(frontPt(B,'C',1),[0,1,0],.06*ez(u,4.95,5.4));
    const P=docAt(clamp(tip[0]+.16,-.55,0),{tip});rs.people.push({pose:P,cfg:FOR,f:{mask:[150,190,196],glasses:true,cap:[78,126,112],look:tip},split:1,tool:{kind:'marker',tip}})}
  else if(rs.era===26){rs.mode='m26b';const ES2=mo==='last'?u-L15_CUT:-99;const cs=ES2>0?cutState2026(ES2):null;
    const lid=mo==='last'?ez(u,L15_CUT+.45,L15_CUT+.8)*.85:mo==='still'?.06*Math.max(0,Math.sin(u*9))*(u>1.0&&u<1.6?1:0):0;
    const B=mkBody(VIEJO,{belly:1,skin:{hair:1},marks:{A:1,B:1,C:1},cs,face:{lid,look:lid>.3?CAMP:null,old:1,ctears:mo==='still'?clamp((u-.9)/1.6):mo==='last'?1+clamp((u-L15_CUT-.6)/2):mo==='twist'?0:0},turn:.8,twitch:mo==='last'&&ES2>0?.6:0,tt:u,breath:0});rs.body=B;
    const docF={glasses:true,old:1,cap:[85,119,166]};
    if(mo==='same'){rs.scalpelOut=u>.95;const P=standP(.36,3.92,Math.PI,{s:FOR26.s});P.py=.95*FOR26.s;P.pitch=.15;P.hp=lerp(.4,.0,ez(u,1.6,2.2));
      const reach=ez(u,.3,.95)*(1-ez(u,1.0,1.6)*.6);const hold=[.24,1.2,3.68];P.hands=[[.48,1.0,3.75],vM([.3,.98,3.78],u<.95?[TRAY.x0+.15,TRAY.y+.03,TRAY.z0+.07]:hold,u<.95?reach:1)];P.elb=[[.6,-.4,.4],[-.6,-.4,.4]];
      if(u>1.9)lookAtP(P,CAMP,FOR26,ez(u,1.9,2.4));rs.people.push({pose:P,cfg:FOR26,f:Object.assign({look:u>2.1?CAMP:null},docF),tool:u>.95?{kind:'scalpel',tip:vC(P.hands[1],[0,1,0],.02,[1,0,0],-.1)}:null,o:{}})}
    else if(mo==='last'){rs.scalpelOut=1;const step=ez(u,0,1.0);const tip0=vC(frontPt(B,'A',0),[0,1,0],.06);let tip=tip0;if(ES2>0)tip=ES2<2.3?frontPt(B,'A',cs.fr.A):ES2<2.6?vC(vM(frontPt(B,'A',1),frontPt(B,'B',0),ez(ES2,2.3,2.6)),[0,1,0],.04):frontPt(B,'B',cs.fr.B);else tip=vC(frontPt(B,'A',0),[0,1,0],.06*(1-ez(u,3.6,4.0)));
      const P=docAt(lerp(.2,clamp(tip[0]+.16,-.55,0),step),{tip:step<1?vM([.3,1.2,3.4],tip,step):tip,lh:tPt(B,.55,.5,.05)});
      const lk=ez(u,1.35,1.9)*(1-ez(u,3.55,3.95))+ez(u,L15_LOOK[0],L15_LOOK[1])*(1-ez(u,L15_BACK[0],L15_BACK[1]));if(lk>0)lookAtP(P,CAMP,FOR26,lk);
      const gl=vM(FOR26.glove,[130,12,14],clamp(ES2/1.2)),cfg=Object.assign({},FOR26,{glove:gl});
      rs.people.push({pose:P,cfg,f:Object.assign({look:lk>.5?CAMP:tip,smile:ES2>0?.22*ez(u,L15_LOOK[0]+.2,L15_LOOK[1]+.3)*(1-ez(u,L15_BACK[0],L15_BACK[1])):0},docF),split:1,tool:{kind:'scalpel',tip,bloody:ES2>.2},o:{apronB:clamp(ES2/8)*.5}})}}
  else{// la noche de 2004 desde el primer corte (cut, hook, hook2, eyes, look, nada)
    const ES=mo==='hook'?u-1.9:mo==='hook2'?5.0+u:ES_OF[mo](u);rs.ES=ES;rs.clock=CUT0+ES;rs.scalpelOut=1;
    const cs=cutState2004(ES);const alive=ES<DIE;const B=mkBody(MOTO,{skin:{scrape:1},cs,marks:{A:1,B:1,C:1},face:motoFace(ES),twitch:mo==='nada'||mo==='look'?clamp((ES-ES_OF.look(3.6))/2)*(alive?1:Math.max(0,1-(ES-DIE)/1.2)):0,tt:ES,breath:ES>EYE_OPEN&&alive?Math.sin(ES*7):0,armB:clamp((ES-3)/6)});rs.body=B;
    const bl=bladeAt(B,ES);let hy=0,hp=.35;const look=ez(ES,LOOK_AT[0],LOOK_AT[1])*(1-ez(ES,LOOK_BACK[0],LOOK_BACK[1]));
    const P=docAt(clamp(bl.p[0]+.16,-.55,0),{tip:bl.p,lh:tPt(B,clamp((cs.fr.C>0?lerp(.6,.08,cs.fr.C):.55)-.12,.1,.6),.5,.05)});
    // mira a la cara del motorista (los ojos abiertos) y luego a la cámara
    const seeFace=ez(ES,ES_OF.look(0),ES_OF.look(.6))*(1-ez(ES,LOOK_AT[0],LOOK_AT[0]+.3));if(seeFace>0)lookAtP(P,P_FACE,FOR,seeFace);if(look>0)lookAtP(P,CAMP,FOR,look);
    const gl=vM(FOR.glove,[130,12,14],clamp(ES/3)),cfg=Object.assign({},FOR,{glove:gl});
    rs.people.push({pose:P,cfg,f:{mask:[150,190,196],glasses:true,cap:[78,126,112],look:look>.5?CAMP:seeFace>.5?P_FACE:bl.p,maskB:clamp((ES-2)/8)},split:1,tool:{kind:'scalpel',tip:bl.p,bloody:ES>.3},o:{apronB:clamp(ES/14)}})}
  return rs}
// ---------- el plano ----------
function morgShot(g,t,mo,u,o={}){const rs=o.rs||morgState(mo,u);let z=o.zoom||1,at=o.at||WIDE;if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  const K=cam3(zoomCam(CAM0,at,z));morgFrame(rcx,rs,K);const e26=rs.era===26;
  let sh=o.shake||0;if(sh>0){g.save();g.translate((hash(Math.floor(t*30))-.5)*sh,(hash(Math.floor(t*30)+.5)-.5)*sh)}
  if(e26)grade26(g,RC,t,o.cam||{});else grade04(g,RC,t,o.cam||{});if(sh>0)g.restore();
  SHOT={kind:'cctv',cam:e26?'03':1,place:e26?'SALA 1':'AUTOPSIAS',date:DAYS[mo].date,sec:rs.clock,zoom:z};return rs}
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const SC={
  hook:(g,t)=>{const u=t-LT(0);if(u<5.5)morgShot(g,t,'hook',u,zat([[0,5.2,P_SHN],[1.9,5.6,P_SHN],[3.6,4.2,P_CHEST],[5.5,4.0,P_CHEST]],u));else morgShot(g,t,'hook2',u-5.5,zat([[0,6.5,P_FACE],[2.6,8.0,P_EYES]],u-5.5))},
  real1:(g,t)=>insOr(typeof certShot!=='undefined'&&certShot,g,t),real2:(g,t)=>insOr(typeof diagShot!=='undefined'&&diagShot,g,t),
  setup:(g,t)=>{const u=t-LT(3);morgShot(g,t,'setup',u,zat([[0,1,WIDE],[6.9,1.15,WIDE]],u))},
  bag:(g,t)=>{const u=t-LT(4);morgShot(g,t,'bag',u,zat([[0,2.2,P_BAG],[1.2,3.4,P_BAG],[3.6,3.8,P_BAG]],u))},
  gas:(g,t)=>{const u=t-LT(5);if(u<1.84)morgShot(g,t,'gas',u,zat([[0,2.0,[-.3,1.2,3.9]],[1.84,2.1,[-.3,1.2,3.9]]],u));else morgShot(g,t,'gas',u,zat([[1.84,1,WIDE],[4.15,1.1,WIDE]],u))},
  lines:(g,t)=>{const u=t-LT(6);morgShot(g,t,'lines',u,zat([[0,2.2,P_CHEST],[1.5,3.4,P_CHEST],[5.7,3.6,P_STEM]],u))},
  cut:(g,t)=>{const u=t-LT(7);morgShot(g,t,'cut',u,zat([[0,3.0,P_SHN],[1.4,4.6,P_SHN],[2.3,3.4,P_CHEST],[4.7,3.0,P_CHEST]],u))},
  eyes:(g,t)=>{const u=t-LT(8);morgShot(g,t,'eyes',u,zat([[0,3.0,P_CHEST],[.5,8.0,P_FACE],[3.2,11.5,P_EYES],[5.6,12.0,P_EYES]],u))},
  look:(g,t)=>{const u=t-LT(9);morgShot(g,t,'look',u,zat([[0,2.0,P_TAB],[1.0,2.4,[-.2,1.4,3.1]],[2.4,4.2,[-.15,1.62,3.12]],[3.4,4.4,[-.15,1.62,3.12]],[4.2,2.4,P_TAB],[6.2,2.6,P_STEM]],u))},
  nada:(g,t)=>{const u=t-LT(10);morgShot(g,t,'nada',u,zat([[0,2.6,P_STEM],[1.2,1.3,WIDE],[3.85,1.2,WIDE]],u))},
  tape:(g,t)=>insOr(typeof tapeShot!=='undefined'&&tapeShot,g,t),
  twist:(g,t)=>{const u=t-LT(12);morgShot(g,t,'twist',u,zat([[0,1,WIDE],[1.3,1.1,WIDE],[3.0,5.5,P_FACE],[3.98,6.4,P_FACE]],u))},
  still:(g,t)=>{const u=t-LT(13);morgShot(g,t,'still',u,zat([[0,7.0,P_FACE],[1.9,8.4,P_EYES],[2.6,3.6,P_CHEST],[4.68,3.2,P_STEM]],u))},
  same:(g,t)=>{const u=t-LT(14);if(u>2.5&&u<2.8){morgShot(g,t,'look',2.2,{zoom:5.2,at:[-.15,1.62,3.12],cam:{flash:.1}});return}
    morgShot(g,t,'same',u,zat([[0,1.4,[.2,1.2,3.4]],[1.2,2.2,P_TRAY],[2.0,2.4,[.36,1.6,3.85]],[3.2,5.6,[.36,1.72,3.86]],[4.66,6.0,[.36,1.72,3.86]]],u))},
  last:(g,t)=>{const u=t-LT(15);if(u>=L15_TITLE){titleCard(g,t,u-L15_TITLE);return}if(u>=L15_END){tapeEnd(g,t,ez(u,L15_END,L15_END+.2));return}
    morgShot(g,t,'last',u,zat([[0,2.0,P_TAB],[1.0,2.4,[-.3,1.2,2.9]],[1.6,3.6,[-.25,1.5,3.1]],[3.5,3.8,[-.25,1.5,3.1]],[4.0,4.6,P_SHN],[5.5,5.0,[-.72,1.1,2.55]],[5.8,3.6,[-.25,1.5,3.1]],[6.9,3.8,[-.25,1.5,3.1]],[7.3,5.2,P_SHN],[7.75,5.6,P_SHN]],u))}};
// ---------- fin: nieve y la cartela ----------
function tapeEnd(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();g.globalAlpha=1-.3*k;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.6;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);SHOT={kind:'none'}}
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'LOS MUERTOS',830,170,k);big(g,'*NO SANGRAN*',1000,170,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 6/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 6 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
window.COVER_AT=LT(9)+.95;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(LT).concat([LT(5)+1.84,LT(0)+5.5]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(15)+L15_TITLE;
