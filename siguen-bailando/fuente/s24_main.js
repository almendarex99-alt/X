// ================== QUÉ PASA EN CADA MOMENTO ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const pulse=(u,a,b)=>Math.max(0,Math.sin(PI*seg01(u,a,b)));
const CAM0=[CAMP.x,CAMP.y,CAMP.z];
const D15='15 AGO 1998',D16='16 AGO 1998';
// ---------- la cámara en la mano: a dónde apunta, el zoom, el pulso y, cuando baila, el bote al ritmo ----------
// o.zl = [[v, zoom, [x,y,z]]...]; o.bob(v) = cuánto bota; o.tilt(v) = cuánto mira hacia abajo (radianes)
function hcam(v,o){const base=o.pos||CAM0,z=mixAt(o.zl.map(([a,zz])=>[a,zz]),v),at=mixAt(o.zl.map(([a,zz,p])=>[a,p]),v);
  let yaw=Math.atan2(at[0]-base[0],at[2]-base[2]),pitch=Math.atan2(at[1]-base[1],Math.hypot(at[0]-base[0],at[2]-base[2]));const hs=(o.shake??1)*(1+.4*(z-1));
  yaw+=hs*(.005*Math.sin(v*1.3)+.0035*Math.sin(v*2.9+1)+.0018*Math.sin(v*7.1));pitch+=hs*(.004*Math.sin(v*1.7+2)+.0025*Math.sin(v*3.7)+.0012*Math.sin(v*9.3));
  let y=base[1],roll=hs*.008*Math.sin(v*.9+.5);
  const b=o.bob?o.bob(v):0;if(b>0){const ph=beatPh(v+(o.bob0||0),BPM_ST)/2,s=Math.abs(Math.sin(ph));pitch+=b*(.05*s-.025);y-=b*.07*s;roll+=b*.045*Math.sin(ph);yaw+=b*.02*Math.sin(ph)}
  if(o.tilt)pitch-=o.tilt(v);return {x:base[0],y,z:base[2],yaw,pitch,F:CAMP.F*z,roll}}
// ---------- el estado base ----------
function sBase(o){return Object.assign({t:0,clock:0,date:D15,stage:0,bulbs:1,abandon:0,bpm:BPM_PD,washes:[],figs:[]},o)}
// el mundo, la gente y lo de encima; la cámara se calcula antes para no pintar a quien no sale
function world3DS(x,rs,C,o={}){const env=plazaEnv(rs);rs._env=env;const K=cam3(C);rs._K=K;const Q=plazaWorld(rs,env);rs.figs.forEach(f=>f(Q,env,K));
  x.setTransform(1,0,0,1,0,0);x.save();if(C.roll){x.translate(W/2,H/2);x.rotate(C.roll);x.scale(1.06,1.06);x.translate(-W/2,-H/2)}
  skyDraw(x);drawWorld(x,K,Q,env);stageLights(x,K,rs);garlands(x,K,rs);if(o.post)o.post(x,K,rs);x.restore();return K}
function sShot(g,t,key,st,co,u,o={}){const off=t-u;heldShot(g,t,key,(x,th)=>{const v=th-off,rs=st(v),C=hcam(v,co);world3DS(rcx,rs,C,o);camcorder(x,RC,th,o.grade?o.grade(v,rs):{});if(o.after)o.after(x,v,rs,th)});
  SHOT={kind:'cam',date:o.date||D15,sec:(o.clock||0)+u,mode:o.mode?o.mode(u):'▶ PLAY'}}
const onScreen=(K,p,m=.3)=>{const q=K.P(p[0],1,p[2]);return q&&q[0]>-W*m&&q[0]<W*(1+m)};
// ---------- la gente de cada momento ----------
const PARTNER=mkCfg(42,{fem:false,cfg:{top:[226,224,216],pants:[50,50,56]}});
function bandFigs(rs,t,o={}){rs.figs.push((Q,env,K)=>BAND.forEach((b,i)=>{const play=o.play?o.play(i):1;if(o.gone&&o.gone(i))return;const P=musPose(b.kind,b.x,b.z,PI,t,i*1.7,{play});
  P.py+=STG.h;P.feet=P.feet.map(f=>vA(f,[0,STG.h,0]));if(P.hands)P.hands=P.hands.map(h=>vA(h,[0,STG.h,0]));const J=pushFig(Q,P,MUSIC,env,{bias:-1.7});if(play>.5)instrItem(Q,J,b.kind,env)}))}
function edgeFigs(rs,t,o={}){rs.figs.push((Q,env,K)=>{EDGE.forEach(p=>{if(!onScreen(K,[p.x,0,p.z]))return;const yaw=Math.atan2(HPOS.x-p.x,HPOS.z-p.z);pushFig(Q,o.clap?clapPose(p.x,p.z,yaw,p.cfg,t,p.i):watchPose(p.x,p.z,yaw,p.cfg,t,p.i,{look:o.look}),p.cfg,env)});
  SITTERS.forEach(p=>{const [x,z,yaw]=p.c;if(!onScreen(K,[x,0,z]))return;const P=sitP(x,z,yaw,p.cfg,{py:.52});if(o.look)lookAtP(P,o.look,p.cfg,.8);pushFig(Q,P,p.cfg,env)})})}
function pairFigs(rs,t,o={}){rs.figs.push((Q,env,K)=>PAIRS.forEach(p=>{if(!onScreen(K,[p.x,0,p.z]))return;
  if(o.clap){const D=[Math.sin(p.th),0,Math.cos(p.th)];[[p.A,1],[p.B,-1]].forEach(([cfg,sg],j)=>{const x=p.x+D[0]*.35*sg,z=p.z+D[2]*.35*sg,yaw=Math.atan2(HPOS.x-x,HPOS.z-z);pushFig(Q,o.clapK>0?clapPose(x,z,yaw,cfg,t,p.i+j):watchPose(x,z,yaw,cfg,t,p.i*3+j,{look:o.look}),cfg,env)});return}
  const [A,B]=pdPair(p.x,p.z,p.th+.4*t*(p.i%2?1:-1),p.A,p.B,t,p.i*.7);pushFig(Q,A,p.A,env);pushFig(Q,B,p.B,env)}))}
const clearView=p=>{const a=Math.atan2(p.x-CAM0[0],p.z-CAM0[2]),b=Math.atan2(HPOS.x-CAM0[0],HPOS.z-CAM0[2]);return !(p.z<HPOS.z&&Math.abs(a-b)<.2)};
const HER_HAIR={veil:0,len:.34,eyes:1};
function herFig(rs,P,o={}){rs.figs.push((Q,env,K)=>{const J=pushFig(Q,P,ELLA24,env,{fig:{hair:HER_HAIR,lk:1.08},f:o.f});rs.herJ=J})}
// los de la plaza que no pueden parar: k(p) = cuánto; unison = todos a la vez; look = mirar a la cámara; adv = avanzar hacia la cámara
function massFigs(rs,t,o={}){rs.figs.push((Q,env,K)=>{const list=o.list||MASS;list.forEach((p,i)=>{const k=o.k?o.k(p,i):1;if(k<=0&&!o.still)return;let x=p.x,z=p.z;if(o.adv){const d=o.adv(p);z-=d;x+=(HPOS.x-x)*.08*d/4}
  if(z<.4||!onScreen(K,[x,0,z],.15))return;const yaw=o.look?Math.atan2(CAM0[0]-x,CAM0[2]-z)+(hash(p.i)-.5)*.5:p.yaw;
  const P=k>0?madPose(x,z,yaw,p.cfg,t,p.i*.37,{k,unison:o.unison,trance:o.trance,off:(hash(p.i*1.3)-.5)*(o.spread??.25),arms:o.arms||p.arms,heavy:o.heavy,head:o.head}):watchPose(x,z,yaw,p.cfg,t,p.i);
  if(o.look)lookAtP(P,[CAM0[0],CAM0[1],CAM0[2]],p.cfg,o.lookK??1);pushFig(Q,P,p.cfg,env,{f:o.look?{lid:1,wide:1,glow:.85*(o.lookK??1),look:CAM0}:o.f})})})}
// ================== LAS ESCENAS ==================
// a las cuatro (gancho y «cuatro»): sin música, solo bombillas; todos pisan a la vez; la tarima vacía con los instrumentos tirados
function cuatroState(u,o={}){const rs=sBase({t:u,clock:o.clock||0,date:D16,abandon:1});massFigs(rs,u,{unison:1,trance:1,head:.5});
  herFig(rs,madPose(HPOS.x,HPOS.z,PI*.95,ELLA24,u,.11,{unison:1,trance:1,head:.45}));return rs}
// 23:41, la verbena normal: la orquesta toca un pasodoble, las parejas bailan, los mayores miran sentados
function cintaState(u){const rs=sBase({t:u,clock:hms(23,41,7)+u,stage:1,bpm:BPM_PD,washes:WASH});bandFigs(rs,u);pairFigs(rs,u);edgeFigs(rs,u);
  rs.figs.push((Q,env,K)=>RING.forEach((p,i)=>{if(!onScreen(K,[p.x,0,p.z])||!clearView(p))return;const yaw=Math.atan2(HPOS.x-p.x,HPOS.z-p.z);pushFig(Q,i%3===0?freePose(p.x,p.z,yaw+PI*.5,p.cfg,u,p.i):watchPose(p.x,p.z,yaw,p.cfg,u,p.i,{sway:i%2?.6:0}),p.cfg,env)}));
  const [A,B]=pdPair(HPOS.x,HPOS.z,.6+.4*u,PARTNER,ELLA24,u,.3);rs.figs.push((Q,env)=>pushFig(Q,A,PARTNER,env));herFig(rs,B);return rs}
const WASH=[{x:-3.8,z:12.4,r:2.6,c:[255,60,60],a:1},{x:-.6,z:11.6,r:2.8,c:[70,110,255],a:1},{x:-2.2,z:13.6,r:2.2,c:[255,190,60],a:.8}];
// 01:02, para la orquesta: todos aplauden; su pareja se aparta y ella sigue sola (k sube); 01:05: el corro alrededor
const UN_CUT=2.55;
function unaState(u){const v=u-UN_CUT,cut=u>=UN_CUT;const rs=sBase({t:u,clock:cut?hms(1,5,12)+v:hms(1,2,31)+u,date:D16,stage:cut?.35:1-.65*ez(u,.4,1.2),bpm:BPM_PD,washes:WASH});
  bandFigs(rs,u,{play:i=>u<.35&&!cut?1:0});edgeFigs(rs,u,{clap:!cut&&u<2.2,look:cut?[HPOS.x,1.3,HPOS.z]:null});
  if(!cut)pairFigs(rs,u,{clap:1,clapK:u<2.0?1:0,look:[HPOS.x,1.3,HPOS.z]});
  rs.figs.push((Q,env,K)=>RING.forEach((p,i)=>{if(!onScreen(K,[p.x,0,p.z])||!clearView(p))return;const yaw=Math.atan2(HPOS.x-p.x,HPOS.z-p.z);pushFig(Q,!cut&&u<2?clapPose(p.x,p.z,yaw,p.cfg,u,p.i):watchPose(p.x,p.z,yaw,p.cfg,u,p.i,{look:[HPOS.x,1.3,HPOS.z],lookK:.9}),p.cfg,env)}));
  // ella: primero el pasodoble sola, luego se le va el cuerpo
  const k=cut?lerp(.55,.8,seg01(v,0,4)):lerp(.18,.5,ez(u,.6,2.5));herFig(rs,madPose(HPOS.x,HPOS.z,PI*.9,ELLA24,u,.11,{k,arms:cut?'up':'limp'}));
  // la pareja: se aparta y aplaude
  if(!cut){const k2=ez(u,.3,1.6),x=lerp(HPOS.x+.25,HPOS.x+1.4,k2),z=lerp(HPOS.z-.2,HPOS.z-1.2,k2);rs.figs.push((Q,env)=>pushFig(Q,k2<1?walkAt([[HPOS.x+.25,HPOS.z-.2],[HPOS.x+1.4,HPOS.z-1.2]],k2,PARTNER,{}):clapPose(x,z,Math.atan2(HPOS.x-x,HPOS.z-z),PARTNER,u,3),PARTNER,env))}
  return rs}
// 01:09, no puede parar: llora y alarga los brazos hacia la gente; un hombre del corro va a sujetarla, ella lo arrastra y él la suelta
const NP={walk:[1.6,2.7],hold:[2.7,4.9],back:[4.9,6.0]};
function nopodiaState(u){const rs=sBase({t:u,clock:hms(1,9,40)+u,date:D16,stage:.3});edgeFigs(rs,u,{look:[HPOS.x,1.3,HPOS.z]});
  const H=madPose(HPOS.x,HPOS.z,PI*.92+.3*Math.sin(u*.8),ELLA24,u,.11,{k:1,arms:u>NP.hold[0]&&u<NP.hold[1]?'clutch':'reach'});herFig(rs,H,{f:{tears:1}});
  const man=RING.find(p=>p.cfg&&!p.cfg.fem&&p.z<HPOS.z)||RING[0];
  rs.figs.push((Q,env,K)=>RING.forEach((p,i)=>{if(p===man||!onScreen(K,[p.x,0,p.z])||!clearView(p))return;const yaw=Math.atan2(HPOS.x-p.x,HPOS.z-p.z);const P=watchPose(p.x,p.z,yaw,p.cfg,u,p.i,{look:[HPOS.x,1.3,HPOS.z]});
    if(i%4===1&&u>2){P.hands=[vC([p.x,0,p.z],[0,1,0],1.5*p.cfg.s,[Math.sin(yaw),0,Math.cos(yaw)],.12),vC([p.x,0,p.z],[0,1,0],1.52*p.cfg.s,[Math.sin(yaw),0,Math.cos(yaw)],.14,[1,0,0],.05)]}pushFig(Q,P,p.cfg,env)}));
  // el hombre
  {const A=[man.x,man.z],B=[HPOS.x+(man.x-HPOS.x)*.18,HPOS.z+(man.z-HPOS.z)*.18];let P;
    if(u<NP.walk[0])P=watchPose(A[0],A[1],Math.atan2(HPOS.x-A[0],HPOS.z-A[1]),man.cfg,u,man.i,{look:[HPOS.x,1.3,HPOS.z]});
    else if(u<NP.walk[1])P=walkAt([A,B],ez(u,NP.walk[0],NP.walk[1]),man.cfg,{});
    else if(u<NP.back[0]){const J=skJoints(toP(H),ELLA24),dr=.25*Math.sin((u-NP.hold[0])*3.1);P=standP(B[0]+dr*.3,B[1],Math.atan2(HPOS.x-B[0],HPOS.z-B[1]),{s:man.cfg.s});P.hands=[J.arms[0].sh,J.arms[1].sh].map(h=>vA(h,[0,-.04,0]));P.pitch=.1;P.roll=.1*Math.sin((u-NP.hold[0])*3.1);P.hp=.1}
    else P=walkAt([B,[B[0]+(A[0]-B[0])*1.4,B[1]+(A[1]-B[1])*1.4]],ez(u,NP.back[0],NP.back[1])*.6,man.cfg,{back:1});
    rs.figs.push((Q,env)=>pushFig(Q,P,man.cfg,env))}
  return rs}
// 01:24 (en «real4»): el corro mirando; a uno se le mueve el pie al ritmo de ella
function corroState(u){const rs=sBase({t:u,clock:hms(1,24,3)+u,date:D16,stage:.3});edgeFigs(rs,u,{look:[HPOS.x,1.3,HPOS.z]});
  herFig(rs,madPose(HPOS.x,HPOS.z,PI*.9,ELLA24,u,.11,{k:1,arms:'up'}));
  rs.figs.push((Q,env,K)=>RING.forEach((p,i)=>{if(!onScreen(K,[p.x,0,p.z])||!clearView(p))return;const yaw=Math.atan2(HPOS.x-p.x,HPOS.z-p.z);pushFig(Q,watchPose(p.x,p.z,yaw,p.cfg,u,p.i,{look:[HPOS.x,1.3,HPOS.z],sway:i===TAPPER?ez(u,.6,1.8):i%5===2?.35*ez(u,1.5,3):0,bpm:110}),p.cfg,env)}));return rs}
const TAPPER=3;
// 01:41, vuelve la orquesta: ella y seis más no pueden parar; algunas parejas bailan todavía; el corro mira
function alcaldeState(u){const rs=sBase({t:u,clock:hms(1,41,22)+u,date:D16,stage:1,bpm:132,washes:WASH});bandFigs(rs,u);edgeFigs(rs,u,{look:[HPOS.x,1.3,HPOS.z]});
  herFig(rs,madPose(HPOS.x,HPOS.z,PI*.9,ELLA24,u,.11,{k:1,arms:'up',bpm:132}));
  rs.figs.push((Q,env,K)=>RING.forEach((p,i)=>{if(!onScreen(K,[p.x,0,p.z])||!clearView(p))return;const yaw=Math.atan2(HPOS.x-p.x,HPOS.z-p.z);const mad=i%3!==2,k=mad?clamp(.55+.45*hash(i*2.2)+.2*seg01(u,0,5)):0;
    pushFig(Q,k>0?madPose(p.x,p.z,yaw+PI*(hash(i)-.5),p.cfg,u,p.i*.71,{k}):watchPose(p.x,p.z,yaw,p.cfg,u,p.i,{look:[HPOS.x,1.3,HPOS.z]}),p.cfg,env)}));
  pairFigs(rs,u);return rs}
// 03:07: la plaza llena; en la tarima, los músicos dejan de tocar uno a uno y se ponen a bailar; luego, abajo, entre la gente
const TR_CUT=3.3,TR_STOP=[.9,1.5,2.0,2.5,2.9];
function tresState(u){const cut=u>=TR_CUT,v=u-TR_CUT;const rs=sBase({t:u,clock:cut?hms(3,8,40)+v:hms(3,7,11)+u,date:D16,stage:cut?.75:1,bpm:132,washes:WASH,abandon:cut?1:0});
  massFigs(rs,u,{k:p=>p.ord<.9?1:0});herFig(rs,madPose(HPOS.x,HPOS.z,PI*.9,ELLA24,u,.11,{k:1,arms:'up'}));
  if(!cut)rs.figs.push((Q,env)=>BAND.forEach((b,i)=>{const stop=u>TR_STOP[i];let P=stop?madPose(b.x,b.z,PI+.4*Math.sin(u+i),MUSIC,u,i*1.9,{k:ez(u,TR_STOP[i],TR_STOP[i]+.6),arms:['up','limp','up','clutch','limp'][i]}):musPose(b.kind,b.x,b.z,PI,u,i*1.7);
    if(b.kind==='drum'&&!stop){}P.py+=STG.h;P.feet=P.feet.map(f=>vA(f,[0,STG.h,0]));if(P.hands)P.hands=P.hands.map(h=>vA(h,[0,STG.h,0]));const J=pushFig(Q,P,MUSIC,env,{bias:-1.7});if(!stop)instrItem(Q,J,b.kind,env)}));
  else rs.figs.push((Q,env,K)=>[[-3.6,13.2],[-1.6,13.8],[-4.6,14.4],[-.4,14.6],[-2.8,15.0]].forEach(([x,z],i)=>pushFig(Q,madPose(x,z,PI+.5*(hash(i)-.5),MUSIC,u,i*1.9,{k:1,arms:['up','limp','up','clutch','limp'][i]}),MUSIC,env)));
  return rs}
// 16 de agosto, 23:58: la noche siguiente, la plaza a rebosar (los del bar también); todos pisan a la vez
const MASS2=(()=>{const o=[];let i=0;for(let z=2.6;z<17.5;z+=.9)for(let x=-6.6;x<=6.2;x+=.92){const jx=(hash(i*2.9)-.5)*.5,jz=(hash(i*4.1)-.5)*.4;if(Math.hypot(x+jx-HPOS.x,z+jz-HPOS.z)<.7){i++;continue}
  o.push({x:x+jx,z:z+jz,i:i+2000,cfg:mkCfg(3000+i),yaw:PI+(hash(i*5.9)-.5)*2,arms:['limp','limp','up','limp','clutch'][(hash(i*6.1)*5)|0],ord:hash(i*7.3)});i++}return o})();
function nocheState(u,o={}){const rs=sBase({t:u,clock:o.clock||hms(23,58,2)+u,date:D16,abandon:1,bulbs:1});
  massFigs(rs,u,{list:MASS2,unison:1,trance:1,head:.45,look:o.look,lookK:o.lookK,adv:o.adv,spread:o.look?.08:.2});
  const hp=o.adv?o.adv({i:-1,x:HPOS.x,z:HPOS.z}):0;const hz=HPOS.z-hp;herFig(rs,(()=>{const P=madPose(HPOS.x,hz,o.look?Math.atan2(CAM0[0]-HPOS.x,CAM0[2]-hz):PI*.95,ELLA24,u,.11,{unison:1,trance:1,head:.4});if(o.look)lookAtP(P,CAM0,ELLA24,o.lookK??1);return P})(),o.look?{f:{lid:1,wide:1,glow:.85*(o.lookK??1),look:CAM0}}:{});return rs}
// ================== LOS PLANOS ==================
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const AT_HER=(y=1.3)=>[HPOS.x,y,HPOS.z];
const LAST={turn:[.15,.9],adv:5.4,face:[8.6,10.1],end:10.25,title:10.9};
const SC={
  hook:(g,t)=>{const u=t-LT(0);sShot(g,t,'hook',v=>cuatroState(v+40),{zl:[[0,1,[-.3,1.25,10]],[3.5,1.18,[-.35,1.3,8.6]],[6,1.5,AT_HER(1.4)]],bob:v=>.18},u,{date:D16,clock:hms(4,2,10)})},
  cinta:(g,t)=>{const u=t-LT(1);if(u<.45){rewind(g,t,u/.45);return}sShot(g,t,'cin',cintaState,{zl:[[.45,1.55,[-2.2,2.8,STG.z0]],[1.8,1.5,[-2.2,2.6,STG.z0]],[3.6,1.05,[-.6,1.2,9]],[6,1.12,[-.8,1.2,8.6]]]},u,{date:D15,clock:hms(23,41,7)})},
  una:(g,t)=>{const u=t-LT(2);if(u<UN_CUT)sShot(g,t,'un0',unaState,{zl:[[0,1.1,[-.9,1.3,9.5]],[2.6,1.25,AT_HER()]]},u,{date:D16,clock:hms(1,2,31)});
    else sShot(g,t,'un1',unaState,{zl:[[UN_CUT,1.25,AT_HER()],[5,1.9,AT_HER(1.35)],[7,2.1,AT_HER(1.4)]]},u,{date:D16,clock:hms(1,5,12)-UN_CUT})},
  nopodia:(g,t)=>{const u=t-LT(3);sShot(g,t,'np',nopodiaState,{zl:[[0,2.1,AT_HER(1.35)],[2.5,2.0,AT_HER(1.3)],[5.2,2.5,AT_HER(1.5)],[7,3.1,AT_HER(1.55)]]},u,{date:D16,clock:hms(1,9,40),post:(x,K,rs)=>tears(x,K,rs)})},
  real1:(g,t)=>insOr(typeof print1Shot!=='undefined'&&print1Shot,g,t),
  real2:(g,t)=>insOr(typeof print2Shot!=='undefined'&&print2Shot,g,t),
  real3:(g,t)=>insOr(typeof print3Shot!=='undefined'&&print3Shot,g,t),
  real4:(g,t)=>{const u=t-LT(7);if(u<3.9){const p=RING[TAPPER];sShot(g,t,'r4',corroState,{zl:[[0,1.5,[p.x,.9,p.z]],[1.0,1.6,[p.x,.7,p.z]],[2.2,2.4,[p.x,.25,p.z]],[3.9,2.6,[p.x,.2,p.z]]]},u,{date:D16,clock:hms(1,24,3)});return}insOr(typeof print4Shot!=='undefined'&&print4Shot,g,t)},
  alcalde:(g,t)=>{const u=t-LT(8);sShot(g,t,'alc',alcaldeState,{zl:[[0,1.0,[-1.2,1.5,11]],[2.6,1.05,[-1.0,1.4,10]],[6.3,1.6,AT_HER(1.4)]]},u,{date:D16,clock:hms(1,41,22)})},
  tres:(g,t)=>{const u=t-LT(9);if(u<TR_CUT)sShot(g,t,'tr0',tresState,{zl:[[0,1.75,[-2.1,2.6,STG.z0]],[TR_CUT,1.85,[-2.1,2.5,STG.z0]]]},u,{date:D16,clock:hms(3,7,11)});
    else sShot(g,t,'tr1',tresState,{zl:[[TR_CUT,1.0,[-1.6,1.6,12]],[7,1.08,[-1.8,1.5,12]]],shake:1.6},u,{date:D16,clock:hms(3,8,40)-TR_CUT})},
  cuatro:(g,t)=>{const u=t-LT(10);sShot(g,t,'cu',v=>cuatroState(v),{zl:[[0,1.05,[-.4,1.3,10]],[7,1.1,[-.4,1.25,9.5]]],bob:v=>.2+1.1*ez(v,3.6,4.6)},u,{date:D16,clock:hms(4,0,12)})},
  tio:(g,t)=>{const u=t-LT(11);sShot(g,t,'tio',v=>cuatroState(v+7),{zl:[[0,1,[-.4,1.25,9.5]],[5,1,[-.4,1.25,9.5]]],bob:v=>1.3,bob0:7,tilt:v=>1.05*ez(v,.2,1.1)*(1-.65*ez(v,3.3,4.2))},u,{date:D16,clock:hms(4,0,19),post:(x,K,rs)=>uncleShadow(x,K,rs.t-7)})},
  bar:(g,t)=>{const u=t-LT(12);if(u<3.7){insOr(typeof barShot!=='undefined'&&barShot,g,t);return}sShot(g,t,'bar',v=>nocheState(v),{zl:[[3.7,1.0,[-.3,1.6,11]],[8,1.12,[-.3,1.5,10]]],bob:v=>1.0},u,{date:D16,clock:hms(23,58,2)-3.7})},
  last:(g,t)=>{const u=t-LT(13);if(u>=LAST.title){titleCard(g,t,u-LAST.title);return}if(u>=LAST.end){snowV(g,t,1);return}
    sShot(g,t,'last',v=>nocheState(v+5,{clock:hms(23,59,31)+v,look:1,lookK:ez(v,LAST.turn[0],LAST.turn[1]),adv:p=>Math.max(0,v-LAST.adv)*(.62+.2*hash(p.i*3.1))*(v>LAST.adv?1:0)}),{zl:[[0,1.05,[-.3,1.5,10]],[LAST.adv,1.0,[-.3,1.55,10]],[9,.95,[-.6,1.45,6]]],bob:v=>1.0-.6*ez(v,LAST.adv,LAST.adv+2)},u,{date:D16,clock:hms(23,59,31),post:(x,K,rs)=>{const v=rs.t-5;if(v>LAST.face[0])herFace(x,v-LAST.face[0])}})}};
// el rebobinado al saltar en la cinta
function rewind(g,t,k){const fi=Math.floor(t*25);heldShot(g,t,'rew',(x,th)=>{x.fillStyle='rgb(18,18,24)';x.fillRect(0,0,W,H);x.save();x.globalAlpha=.6;x.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);x.restore();
  for(let i=0;i<9;i++){const y=(hash(fi*1.3+i)*H)|0;x.fillStyle=`rgba(${120+hash(i)*120|0},${120+hash(i*2)*100|0},${140+hash(i*3)*100|0},.25)`;x.fillRect(0,y,W,8+hash(fi+i)*60)}});SHOT={kind:'vcr',mode:'◀◀ REW'}}
// las lágrimas (un brillo bajo los ojos) cuando la cámara se acerca
function tears(x,K,rs){const J=rs.herJ;if(!J)return;const c=K.P(...J.head);if(!c)return;const sc=K.F/c[2];if(sc<500)return;const hf=J.hf;
  [-1,1].forEach(sd=>{const a=K.P(...vC(J.head,hf.F,.085,hf.R,sd*.035,hf.U,-.01)),b=K.P(...vC(J.head,hf.F,.08,hf.R,sd*.045,hf.U,-.075));if(!a||!b)return;x.save();x.strokeStyle='rgba(255,250,235,.55)';x.lineWidth=Math.max(1,.008*sc);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();x.restore()})}
window.COVER_AT=LT(13)+1.6;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13].map(LT).concat([LT(1)+.45,LT(2)+UN_CUT,LT(7)+3.9,LT(9)+TR_CUT,LT(12)+3.7,LT(13)+LAST.end]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(13)+6.3;
