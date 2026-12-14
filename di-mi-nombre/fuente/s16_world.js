// ================== EL ESTADO DE LA NAVE EN CADA MOMENTO ==================
const GUP=2.9;   // el protector levantado: casi vertical, apoyado contra el carro
// los dos sucesos: Íñigo (14-03, 02:14:12) y Aitor (15-04, 02:16:10)
const EV1={key:'ini',seed:11,dx:0,hz:0,cx:.35,who:INI,E:tau=>ramE(tau,0)};
const EV2={key:'ait',seed:57,dx:-.15,hz:-.08,cx:.20,who:AIT,E:tau=>ramE(tau,0)};
const EXIT=[-3.6,-3.0],AIT_POS0=[-.45,.22],CROUCH=[-1.0,2.25];
const runPath=mkPath([EXIT,[-2.6,-1.0],[-2.4,1.9],[-1.6,2.4],CROUCH]);
const outPath=mkPath([AIT_POS0,[-1.6,-.4],[-2.7,-1.6],EXIT]);
const lookAtP=(p,P,cfg,k=1)=>{const J=skJoints(toP(Object.assign({},p,{hy:0,hp:0})),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.3,1.3),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p};
// la chapa en la mesa
const sheetAt=(z0,z1,o={})=>Object.assign({x0:-.9,x1:1.05,z0,z1,y:SH.ty+.006},o);
function naveState(mo,u){const D=DAYS[mo],T=ABS(D.day,D.s0+u);const ls={mo,u,T,mode:D.mode,clock:D.s0+u,people:[],heads:[],E:SH.E0,guard:0,press:0,tape:null,power:1,
    bladeBlood:null,frontBlood:null,sheets:[],evs:[],old:null,drips:[],mop:null,bucket:null,debris:0,ex:[]};
  const day=D.day;
  // ---- el 14: el turno de noche ----
  if(day===14){const tau=T-CT;
    if(mo==='setup'){const k=ez(u,.5,4.0);ls.sheets.push(sheetAt(lerp(.15,.40,k),lerp(.9,1.15,k)));
      const tc=6.7;ls.E=ramE(u,tc);ls.press=pressAt(u,tc);if(u>tc){ls.sheets[0].z1=SH.tz1;const kf2=seg01(u,tc,tc+.25);ls.sheets.push(sheetAt(SH.tz1+.01+.06*kf2,1.15+.06*kf2,{y:lerp(SH.ty+.006,SH.py+.006,kf2*kf2)}))}
      const pi=Object.assign({},P_STAND,{x:.45,z:.27,hands:[[.22,.875,ls.sheets[0].z0+.12],[.66,.875,ls.sheets[0].z0+.12]],feet:[[.32,.075,.12],[PEDAL.x,u>tc-.5&&u<tc+.9?PEDAL_TOP(ls.press)+.075:.075,u>tc-.5&&u<tc+.9?PEDAL.z-.05:.14]]});
      if(u>tc+.3)lookAtP(pi,[.4,SH.py,1.3],INI,ez(u,tc+.3,tc+.8));ls.people.push({P:pi,cfg:INI});
      const pa=Object.assign({},P_STAND,{x:-.45,z:.25,pitch:.22,hands:[[-.7,.875,ls.sheets[0].z0+.1],[-.25,.875,ls.sheets[0].z0+.1]],feet:[[-.58,.075,.1],[-.32,.075,.12]]});
      lookAtP(pa,u<4.3?[-.4,SH.ty,.7]:[.45,1.55,.3],AIT,u<4.3?1:ez(u,4.3,4.9));if(u>5.8)lookAtP(pa,[-.2,SH.ty,.95],AIT,ez(u,5.8,6.3));ls.people.push({P:pa,cfg:AIT});return ls}
    // la chapa atascada: baja la cuchilla, se queda a medias y vuelve; el trozo de atrás se dobla hacia arriba
    ls.sheets.push(sheetAt(.42,SH.tz1));if(tau>J_STUCK[0]+.25)ls.sheets.push(Object.assign(sheetAt(SH.tz1+.005,1.2),{bend:clamp((tau-J_STUCK[0]-.25)/.2)*.55}));else ls.sheets[0].z1=1.2;
    if(tau<J_STUCK[1]+.5){const s0=J_STUCK[0];ls.E=tau<s0?SH.E0:tau<s0+.25?lerp(SH.E0,1.0,ez(tau,s0,s0+.25)):tau<s0+.75?1.0:lerp(1.0,SH.E0,ez(tau,s0+.75,J_STUCK[1]+.3));ls.press=tau>s0-.2&&tau<s0+.3?1:0}
    else ls.E=ramE(tau,0);if(tau>-1)ls.press=pressAt(tau,0);
    ls.guard=tau<J_GUARD[0]?0:GUP*ez(tau,J_GUARD[0],J_GUARD[1]);
    // Íñigo
    if(tau<0){let P;const hS=(z)=>[[.08,.875,z],[.62,.875,z]];
      if(tau<J_STUCK[0]){P=Object.assign({},P_STAND,{hands:hS(.55)})}
      else if(tau<J_GUARD[0]){P=Object.assign({},P_STAND,{hands:hS(.55)});const k=ez(tau,J_STUCK[0]+.2,J_STUCK[0]+.5)*(1-ez(tau,J_GUARD[0]-.3,J_GUARD[0]));P.hands=P.hands.map(h=>[h[0],h[1]+.12*k,h[2]-.15*k]);
        lookAtP(P,[.4,SH.ty+.15,1.1],INI,ez(tau,J_STUCK[1],J_STUCK[1]+.4))}
      else if(tau<J_LEAN[0]){P=Object.assign({},P_LOOK);const a=ls.guard,k=ez(tau,J_GUARD[0]-.2,J_GUARD[0])*(1-ez(tau,J_GUARD[1],J_GUARD[1]+.35));const ge=[guardEdge(Math.max(a,.02),.12),guardEdge(Math.max(a,.02),.58)];
        P.hands=hS(.62).map((h,j)=>vM(h,ge[j],k))}
      else{P=pmix(P_STAND,P_LEAN,ez(tau,J_LEAN[0],J_LEAN[1]));if(tau>J_FOOT[0])P=pmix(P_LEAN,P_LEANF,ez(tau,J_FOOT[0],J_FOOT[1]));if(tau>J_FOOT[1])P=pmix(P_LEANF,P_LEANP,ls.press)}
      ls.people.push({P,cfg:INI})}
    else{ls.evs.push({ev:EV1,tau})}
    // Aitor: se va a la oficina y vuelve corriendo
    if(tau<J_AITOR_OUT[1]){let P;if(tau<J_AITOR_OUT[0])P=Object.assign({},P_STAND,{x:AIT_POS0[0],z:AIT_POS0[1],hands:null});else{const G=gait(outPath,outPath.L*ez(tau,J_AITOR_OUT[0],J_AITOR_OUT[1]),AIT,{step:.6});P=walkP16(G,AIT)}
      ls.people.push({P,cfg:AIT})}
    else if(tau>A_RUN[0]){let P;if(tau<A_RUN[1]){const G=gait(runPath,runPath.L*clamp((tau-A_RUN[0])/(A_RUN[1]-A_RUN[0])),AIT,{step:.85});P=walkP16(G,AIT,{pitch:.22})}
      else{const yw=Math.atan2(.3-CROUCH[0],1.70-CROUCH[1]);P=pmix(standP(CROUCH[0],CROUCH[1],yw,{stance:.13}),kneelP(CROUCH[0],CROUCH[1],yw,{pitch:.3,sit:.2}),ez(tau,A_CROUCH[0],A_CROUCH[1]));
        P.hands=[[CROUCH[0]+.25,SH.py+.02,CROUCH[1]-.38],[CROUCH[0]+.05,.55,CROUCH[1]-.1]];if(tau>GLAZE[1])P.hands=[[CROUCH[0]-.02,1.05,CROUCH[1]+.05],[CROUCH[0]+.12,1.07,CROUCH[1]-.08]].map((h,j)=>vM(P.hands[j],h,ez(tau,GLAZE[1],GLAZE[1]+.6)));
        lookAtP(P,headAt(tau).c,AIT,1);P.mouth=SHOUT.reduce((m,s)=>Math.max(m,Math.sin(Math.PI*seg01(tau,s,s+.7))),0)}
      ls.people.push({P,cfg:AIT,mouth:P.mouth})}
    return ls}
  // ---- a partir del 18: lo que se queda ----
  ls.old={ini:1};
  if(mo==='after'){ls.tape={};ls.guard=0;ls.mop=mopAt(u);ls.bucket=[1.25,-.55];ls.wash=ez(u,0,1)*1;ls.people.push({P:ls.mop.P,cfg:AIT});return ls}
  if(mo==='back'){ls.tape={};ls.guard=0;ls.press=u>4.0&&u<4.2?ez(u,4.0,4.12):u>=4.2&&u<6.2?1:u>=6.2?1-ez(u,6.2,6.5):0;ls.E=ramE(u,5.42);
    if(u>5.42)ls.bladeBlood=[{x:.34,w:.12,h:.25,a:.9,n:8,col:[150,8,10]}];if(u>5.6)ls.drips=bladeDrips({cx:.35,seed:91,E:tau=>ramE(tau+5.42,5.42)},u-5.42);
    let P=Object.assign(standP(-2.55,3.0,Math.PI/2+.3,{stance:.12}),{pitch:.25,hp:.4});P.hands=[[-2.3,.95,3.35],[-2.2,.95,3.15]];
    if(u>4.1){lookAtP(P,[PEDAL.x,.1,PEDAL.z],AIT,ez(u,4.1,4.5));P.hands=null;P.pitch=.08}if(u>5.45){P=Object.assign(standP(-2.7,2.85,lerpAng(Math.PI/2+.3,2.15,ez(u,5.45,5.9)),{stance:.14}),{pitch:-.05});lookAtP(P,[.35,1.2,.95],AIT,1)}
    ls.people.push({P,cfg:AIT});return ls}
  if(mo==='climax'){const tx=T-XT;ls.tape={broken:u>X_TAPE[0]+.25};ls.guard=GUP*ez(u,X_GUARD[0],X_GUARD[1]);ls.E=ramE(u,X_CUT);ls.press=pressAt(u,X_CUT);
    if(tx<0){let P;const dx=EV2.dx;
      if(u<X_WALK[1]){const path=mkPath([EXIT,[-2.4,-1.6],[-1.2,-.4],[.2,.2]]);const G=gait(path,path.L*ez(u,X_WALK[0],X_WALK[1]),AIT,{step:.5});P=walkP16(G,AIT,{pitch:.12,slow:1});P.hp=.45}
      else if(u<X_GUARD[0]){P=off(P_STAND,dx);const k=Math.sin(Math.PI*seg01(u,X_TAPE[0],X_TAPE[1]));P.hands=[[.0,1.05+.1*k,.45-.15*k],[.45,1.0+.1*k,.45-.2*k]]}
      else if(u<X_LEAN[0]){P=off(P_LOOK,dx);const a=ls.guard,k=ez(u,X_GUARD[0]-.2,X_GUARD[0])*(1-ez(u,X_GUARD[1],X_GUARD[1]+.3));P.hands=[[-.07,.875,.6],[.47,.875,.6]].map((h,j)=>vM(h,guardEdge(Math.max(a,.02),j?.43:-.03),k))}
      else{P=pmix(off(P_STAND,dx),off(P_LEAN,dx),ez(u,X_LEAN[0],X_LEAN[1]));if(u>X_FOOT[0])P=pmix(off(P_LEAN,dx),off(P_LEANF,dx),ez(u,X_FOOT[0],X_FOOT[1]));if(u>X_FOOT[1])P=pmix(off(P_LEANF,dx),off(P_LEANP,dx),ls.press);
        P.feet=P.feet.map((f,j)=>j?[PEDAL.x-.02,f[1],f[2]]:f)}
      ls.people.push({P,cfg:AIT})}
    else ls.evs.push({ev:EV2,tau:tx});return ls}
  if(mo==='twist'){ls.tape={broken:1};ls.guard=GUP;ls.evs.push({ev:EV2,tau:T-XT,still:1});
    let P;if(u<M_WALK[1]){const path=mkPath([EXIT,[-2.6,-1.6],[-1.75,-.55]]);const G=gait(path,path.L*ez(u,M_WALK[0],M_WALK[1]),MAI,{step:.55});P=walkP16(G,MAI)}
    else{P=Object.assign(standP(-1.75,-.55,.75,{stance:.12}),{pitch:-.03});lookAtP(P,[.2,.9,1.4],MAI,1);P.mouth=Math.sin(Math.PI*seg01(u,M_CALL,M_CALL+.75));
      if(u>M_EYES+.35){const k=ez(u,M_EYES+.35,M_EYES+.8);const J=skJoints(toP(P),MAI);P.hands=[vM(restHand(J,0),vC(J.head,J.hf.F,.1,J.hf.R,-.04,J.hf.U,-.07),k),vM(restHand(J,1),vC(J.head,J.hf.F,.1,J.hf.R,.04,J.hf.U,-.08),k)];P.z-=.25*k;P.pitch=-.1*k}}
    ls.people.push({P,cfg:MAI,mouth:P.mouth});return ls}
  // 2026: abandonada
  ls.tape={broken:1,old:1};ls.guard=GUP;ls.power=0;ls.debris=1;ls.evs.push({ev:EV2,tau:1e7,still:1,ghost:1});return ls}
function walkP16(G,cfg,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,cfg),up=J0.up,sw=G.swing||0;const a=o.slow?.4:1;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw*a+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw*a+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
// la fregona (el 18): Aitor friega delante de la cizalla
function mopAt(u){const sw=Math.sin(u*2.4),x=.15+.12*Math.sin(u*.6),z=-.55;const P=Object.assign(standP(x,z,.15,{stance:.15}),{pitch:.3,hp:.5});const head=[x+.25+.3*sw,.02,z+.6+.08*Math.cos(u*2.4)];
  const top=[x+.05,1.2,z+.15];P.hands=[vM(top,head,.12),vM(top,head,.42)];return {P,head,top}}
// ================== EL MUNDO DE LA CAM 1 ==================
function naveWorld(ls,K){const env=env1(ls.mode),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.45);const QA=[],QB=[],QD=[],Q=[];ls.decals={plate:[],table:[]};
  naveShell(Q,QB,ls,env,lit);naveProps(Q,ls,lit);shearItems(Q,ls,lit);
  // la chapa
  ls.sheets.forEach(s=>{const y=s.y;if(s.bend){const z0=s.z0,l=s.z1-s.z0,a=s.bend,z1=z0+l*Math.cos(a),y1=y+l*Math.sin(a);quadW(Q,[[s.x0,y,z0],[s.x1,y,z0],[s.x1,y1,z1],[s.x0,y1,z1]],[176,180,184],{bias:.03})}
    else quadW(Q,[[s.x0,y,s.z0],[s.x1,y,s.z0],[s.x1,y,s.z1],[s.x0,y,s.z1]],[170,174,178],{bias:.02,f:(g,K)=>{const a=K.P(s.x0,y,s.z0),b=K.P(s.x1,y,s.z0);if(a&&b){g.strokeStyle='rgba(240,244,246,.5)';g.lineWidth=1.5;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}})});
  // la mancha que se queda (Íñigo, desde el 14) y la de Aitor (desde el 15-04)
  const decal=(s,fn)=>{if(s!=='floor'){ls.decals[s].push(fn);return}QD.push({p:[[-1,0,-1],[1,0,-1],[0,0,1]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>fn(g,K)})};
  if(ls.old){const age=ls.T-CT,wash=ls.wash||0;['floor','table','plate'].forEach(s=>decal(s,(g,K)=>{poolsAt(EV1,30).filter(p=>p.s===s).forEach(p=>{const q=Object.assign({},p);if(q.r)q.r*=s==='floor'?.62:.7;
      if(s==='floor'&&wash>0&&q.r){g.save();g.globalAlpha=.22;poolDraw(g,K,Object.assign({},q,{r:q.r*1.35,seed:q.seed+40}),lit,age,ir,1);g.restore()}g.save();g.globalAlpha=.82;poolDraw(g,K,q,lit,age,ir,1);g.restore()})}))}
  // los sucesos (el chorro, los charcos, las gotas, el cuerpo y la cabeza)
  ls.evs.forEach(E=>eventItems(Q,decal,E,ls,lit,ir));
  // gotas del filo
  if(ls.drips.length)Q.push({p:[[.2,1,.95],[.5,1,.95],[.35,.8,.95]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{ls.drips.forEach(d=>{const q=K.P(d.x,d.y,d.z);if(!q)return;const s=K.F/q[2];g.fillStyle=ir?'rgba(40,40,40,.9)':rgbma([150,8,10],lit([d.x,d.y,d.z]),.95);g.beginPath();if(d.landed)g.ellipse(q[0],q[1],s*.012,s*.006,0,0,7);else g.ellipse(q[0],q[1],s*.005,s*.009,0,0,7);g.fill()})}});
  if(ls.bladeBlood==null&&ls.old)ls.bladeBlood=[{x:.33,w:.1,h:.15,a:.5,n:4,col:[90,20,16]}];
  // la gente
  ls.people.forEach(pp=>{const P=toP(pp.P),J=skJoints(P,pp.cfg);Q.push(figItem16(J,pp.cfg,{lit:q=>Math.min(1.15,lit(q)),hl:[0,-.3],eyes:0,ir,bias:.1,mouth:pp.mouth||0,fingers:1}))});
  // la fregona y el cubo
  if(ls.mop){const m=ls.mop;lineItem(Q,[m.top,vM(m.top,m.head,.5),m.head],[150,120,80],.025,{bias:.12});Q.push({p:[m.head,vA(m.head,[.1,0,0]),vA(m.head,[0,.1,0])],c:[0,0,0],a:0,bias:.11,f:(g,K)=>{for(let i=0;i<14;i++){const a=K.P(m.head[0],.06,m.head[2]),b=K.P(m.head[0]+(hash(i)-.5)*.3,.005,m.head[2]+(hash(i*3)-.5)*.2);if(a&&b){g.strokeStyle=rgbm([200,196,180],lit(m.head));g.lineWidth=Math.max(1,K.F*.012/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}})}
  if(ls.bucket)cylItem(Q,ls.bucket[0],ls.bucket[1],0,.32,.15,.17,[214,180,40],{lit,bias:.05,topCol:[120,60,60]});
  // 2026: escombros, polvo y papeles
  if(ls.debris){[[-1.2,-.8,.5],[1.9,-.3,1.2],[-.6,2.4,2.1],[2.4,1.8,.3],[-2.0,.9,2.6]].forEach(([x,z,r],i)=>QD.push({p:[[x,0,z],[x+.1,0,z],[x,0,z+.1]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>{polyY(g,K,[[x-.18,z-.12],[x+.2,z-.1],[x+.17,z+.14],[x-.15,z+.12]].map(([a,b])=>[x+(a-x)*Math.cos(r)-(b-z)*Math.sin(r),z+(a-x)*Math.sin(r)+(b-z)*Math.cos(r)]),rgbm([200,196,186],lit([x,0,z])),.004)}}));
    boxQ(Q,-1.9,-1.4,0,.45,-1.6,-1.2,[90,70,50],{bias:.01})}
  return {QA,QB,QD,Q,env,lit}}
// un suceso: charcos, salpicaduras, chorro en el aire, gotas del filo, el cuerpo sin cabeza y la cabeza
function eventItems(Q,decal,E,ls,lit,ir){const ev=E.ev,tau=Math.min(E.tau,40),age=E.tau,dx=ev.dx;
  // charcos y rastros (en el suelo, la mesa y el plato)
  const P=poolsAt(ev,tau);['floor','table','plate'].forEach(s=>decal(s,(g,K)=>{P.filter(p=>p.s===s).forEach(p=>poolDraw(g,K,p,lit,age,ir,E.ghost));
    if(!E.ghost)sprayList(ev).forEach(sp=>{if(sp.tb+sp.th<=tau&&sp.hit.kind===s)splatDraw(g,K,sp,lit,age-(sp.tb+sp.th),ir)})}));
  if(!E.ghost){// salpicaduras de la cara de delante de la bancada y de la hoja, y el chorro en el aire
    Q.push({p:[[SH.x0,.4,SH.tz0-.01],[SH.x1,.4,SH.tz0-.01],[0,.8,SH.tz0-.01]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>sprayList(ev).forEach(sp=>{if(sp.tb+sp.th<=tau&&sp.hit.kind==='front')splatDraw(g,K,sp,lit,age-(sp.tb+sp.th),ir)})});
    Q.push({p:[[SH.x0,ls.E,SH.bz0-.01],[SH.x1,ls.E,SH.bz0-.01],[0,ls.E+.3,SH.bz0-.01]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>sprayList(ev).forEach(sp=>{if(sp.tb+sp.th<=tau&&sp.hit.kind==='blade'){const h=Object.assign({},sp,{hit:Object.assign({},sp.hit,{p:[sp.hit.p[0],sp.hit.p[1]-SH.E1+ls.E,sp.hit.p[2]-.002]})});splatDraw(g,K,h,lit,age-(sp.tb+sp.th),ir)}})});
    if(tau<9)Q.push({p:[[ev.cx-.3,.5,.3],[ev.cx+.3,.5,.3],[ev.cx,1.1,1.2]],c:[0,0,0],a:0,bias:.35,nocull:1,f:(g,K)=>{sprayList(ev).forEach(sp=>{const a=tau-sp.tb;if(a<0||a>=sp.th)return;const at=t=>[sp.p0[0]+sp.v[0]*t,sp.p0[1]+sp.v[1]*t-4.9*t*t,sp.p0[2]+sp.v[2]*t];
      const q1=K.P(...at(a)),q0=K.P(...at(Math.max(0,a-.022)));if(!q1||!q0)return;const s=K.F/q1[2];g.strokeStyle=ir?'rgba(40,40,40,.9)':rgbma([150,10,14],lit(at(a)),.95);g.lineWidth=Math.max(1.1,s*sp.sz*.9);g.lineCap='round';g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke()})}});
    // el hilo que cae por el canto de la mesa
    if(tau>2.4&&tau<14){const x=.36+dx,w=lerp(.022,.006,seg01(tau,3,14));Q.push({p:[[x,.85,SH.tz0-.01],[x+.01,.85,SH.tz0-.01],[x,0,SH.tz0-.05]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const pts=[];for(let i=0;i<=8;i++){const y=SH.ty*(1-i/8),z=SH.tz0-.01-.06*Math.pow(i/8,2);pts.push(K.P(x+Math.sin(i*.9+tau*6)*.004,y,z))}
      if(pts.some(q=>!q))return;g.strokeStyle=ir?'rgba(40,40,40,.9)':rgbma([140,8,10],lit([x,.5,.5]),.95);g.lineWidth=Math.max(1,K.F*w/pts[4][2]);g.lineCap='round';g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}})}
    // gotas del filo de la cuchilla
    const dr=bladeDrips(ev,tau);if(dr.length&&tau<12)Q.push({p:[[ev.cx-.2,1,.95],[ev.cx+.2,1,.95],[ev.cx,.8,.95]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{dr.forEach(d=>{if(d.landed)return;const q=K.P(d.x,d.y,d.z);if(!q)return;const s=K.F/q[2];g.fillStyle=ir?'rgba(40,40,40,.9)':rgbma([150,8,10],lit([d.x,d.y,d.z]),.95);g.beginPath();g.ellipse(q[0],q[1],s*.005,s*.009,0,0,7);g.fill()})}});
    ls.bladeBlood=[{x:ev.cx,w:.14,h:.35,a:.95,n:10,col:bloodCol(age,ir)}];ls.guardBlood=1;
    // el cuerpo sin cabeza (en 2026 ya no está)
    const B=bodyJ(E.still?40:tau,dx),J=Object.assign({},B.J,{nt:B.cut});const pump=tau<9?Math.exp(-tau/3):0;
    Q.push(figItem16(J,ev.who,{lit:q=>Math.min(1.15,lit(q)),hl:[0,-.3],ir,bias:.1,noHead:1,fingers:1,post:(g,K)=>{stumpDraw(g,K,J,B.cut,lit(B.cut),{ir,wet:1});
      // sangre en el buzo: hombros, espalda y el pecho
      const sh=[vC(J.nb,J.up.U,-.06,J.up.F,-.07),vC(J.chest,J.up.F,-.13,J.up.R,.05),vC(J.nb,J.up.U,-.12,J.up.R,-.12,J.up.F,-.05)];sh.forEach((p,i)=>{const q=K.P(...p);if(!q)return;const s=K.F/q[2];g.fillStyle=ir?'rgba(30,30,30,.6)':rgbma([70,6,10],lit(p),.75);g.beginPath();g.ellipse(q[0],q[1],s*(.07-.015*i)*Math.min(1,.4+tau*.3),s*(.05-.01*i)*Math.min(1,.4+tau*.3),i,0,7);g.fill()})}}))}
  // la cabeza
  const Hd=headAt(E.still?40:tau,dx,ev.hz||0);let lid=0,look=null,mouth=0,dead=0,glow=0;
  if(ev===EV1){const T=ls.T-CT;lid=ez(T,EYES_OPEN,EYES_OPEN+.35)*(1-.55*ez(T,GLAZE[0],GLAZE[1]));if(T<.15)lid=.85;else if(T<1.2)lid=lerp(.85,0,ez(T,.15,1.2));
    const ap=ls.people.find(p=>p.cfg===AIT);if(ap){const J=skJoints(toP(ap.P),AIT);look=vM(J.head,[-4.3,5.0,1.7],ez(T,GLAZE[0],GLAZE[1]))}
    mouth=Math.max(0,Math.sin((T-LIPS[0])*Math.PI*2.6))*.45*seg01(T,LIPS[0],LIPS[0]+.1)*(1-seg01(T,LIPS[1]-.1,LIPS[1]));dead=ez(T,GLAZE[0],GLAZE[1])}
  else{const tx=ls.T-XT;if(ls.mo==='climax'){lid=tx<.15?.8:lerp(.8,.15,ez(tx,.15,1.0))}
    else if(ls.mo==='twist'){lid=ez(ls.u,M_EYES,M_EYES+.3);const mp=ls.people.find(p=>p.cfg===MAI);look=mp?skJoints(toP(mp.P),MAI).head:null;dead=.2}
    else{const v=ls.mo==='last'?ls.u+9.89:ls.u;lid=ez(v,E_EYES,E_EYES+.3);look=[-4.3,5.0,1.7];glow=lid;dead=0}}
  Q.push({p:[Hd.c,vA(Hd.c,[.05,0,0]),vA(Hd.c,[0,.05,0])],c:[0,0,0],a:0,bias:.16,f:(g,K)=>{if(E.ghost){g.save();g.globalAlpha=.9}cutHead(g,K,Hd,ev.who,clamp(lit(Hd.c),.05,1.2),{lid,look,mouth,dead,ir,glow,pale:ev===EV1?.35+.4*seg01(ls.T-CT,0,20):.75,blood:1});if(E.ghost)g.restore()}})}
// ---------- el cuadro de la CAM 1 ----------
const [RC1,rc1]=OFF(W,H);
function naveFrame(g,ls,K){const M=naveWorld(ls,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QA,M.env);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.QD,M.env);drawWorld(g,K,M.Q,M.env);return M}
// cámara de 1996 a color (la de infrarrojos, en blanco y negro): óptica con zoom real (se lee más detalle), ruido, croma corrido
function cctvC(g,src,t,o={}){if(o.ir)return cctv(g,src,t,o);sm11.setTransform(1,0,0,1,0,0);sm11.filter=`blur(${o.soft??.55}px)`;sm11.drawImage(src,0,0,540,960);sm11.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`saturate(${o.sat??.82}) contrast(${o.con??1.12}) brightness(${o.br??1.04})`;g.drawImage(SM11,0,0,W,H);g.filter='none';
  // el color corrido de la cinta (el croma se emborrona más que la luz)
  g.globalAlpha=.32;g.globalCompositeOperation='color';g.filter='blur(5px) saturate(1.3)';g.drawImage(SM11,6,0,W,H);g.filter='none';g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(236,246,236)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.95){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.5})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
function cam1Shot(g,t,mo,u,o={}){const ls=naveState(mo,u);let z=o.zoom||1,at=o.at||[.3,.9,.9];if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  const K=cam3(zoomCam(CAM1,at,z));naveFrame(rc1,ls,K);const ir=ls.mode==='ir';
  // sacudida de la cámara con el golpe de la cuchilla
  let sh=0;[CT,XT].forEach(c=>{const d=ls.T-c;if(d>-.02&&d<.35)sh=Math.max(sh,(1-d/.35)*14)});if(mo==='back'&&u>5.42&&u<5.8)sh=(1-(u-5.42)/.38)*10;
  if(sh>0){g.save();g.translate((hash(Math.floor(t*30))-.5)*sh,(hash(Math.floor(t*30)+.5)-.5)*sh)}
  cctvC(g,RC1,t,{ir,soft:.55,con:ir?1.3:1.12,br:ir?1.1:1.04,noise:ir?.18:.12});if(sh>0)g.restore();
  SHOT={kind:'cctv',cam:1,place:'NAVE',date:DAYS[mo].date,sec:ls.clock,zoom:z,ir};return ls}
