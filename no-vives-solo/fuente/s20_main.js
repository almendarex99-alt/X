// ================== QUÉ PASA EN CADA MOMENTO ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const S_312=3*3600+12*60,KW=[-.95,.9,2.0],HW=[-.1,1.05,4.0],ALT=[-.65,2.3,2.6],ALTIN=[-1.0,2.22,2.65],CAM1P=[CAM1.x,CAM1.y,CAM1.z],CAM2P=[CAM2.x,CAM2.y,CAM2.z];
const pulse=(u,a,b)=>Math.max(0,Math.sin(PI*seg01(u,a,b)));
// ---------- pintar un plano en 3D (a saltos de 1/12,5 s) ----------
function world3D(x,rs,o){if(window.DBGZ&&!o.noClear)o=Object.assign({},o,{zoom:DBGZ.z,at:DBGZ.at});const kit=rs.room==='k',env=kit?kitchenEnv(rs):hallEnv(rs),lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.45);
  const Q=rs.room==='void'?[]:kit?kitchenWorld(rs,env):hallWorld(rs,env);if(rs.room==='void')Object.assign(env,rs.env);poolItem(Q,rs.pools,!!rs.ir);
  (rs.people||[]).forEach(f=>figPush20(Q,Object.assign({t:rs.t},f),lit,env));
  const cam=o.cam||(kit?CAM1:(rs.y26?CAM26:CAM2)),K=cam3((o.zoom||1)>1.001?zoomCam(cam,o.at,o.zoom):cam);
  if(!o.noClear){rcx.setTransform(1,0,0,1,0,0);rcx.fillStyle='#000';rcx.fillRect(0,0,W,H)}drawWorld(rcx,K,Q,env);return K}
function shot3D(g,t,key,stFn,camFn,grade){heldShot(g,t,key,(x,th)=>{const rs=stFn(th);const c=camFn?camFn(th,rs):{};world3D(x,rs,c);cctvH(x,RC,th,Object.assign({ir:rs.ir,digital:rs.y26},grade?grade(th,rs):{}))})}
// ================== LA COCINA: 14-02-1998, 03:12 (la primera cinta) ==================
function kBase(o){return Object.assign({room:'k',ir:1,kdoor:0,fridge:0,fridgeA:0,milk:.6,people:[],clock:S_312},o)}
const ellaFig=(pose,o={})=>Object.assign({pose,cfg:ELLA,hair:{veil:1,len:.55,eyes:0},bias:.3,zc:{ax:0,z:-1.7,keep:'in'},f:{}},o);
const KP_DOOR=[-1.2,1.22],KP_FR=[-.68,2.27],KP_UNDER=[.85,1.0];
const T1P1=[[-2.25,.98],[-1.75,1.08],KP_DOOR],T1P2=[KP_DOOR,[-.62,1.5],[-.42,1.95],KP_FR],T1P3=[KP_FR,[-.1,1.7],[.5,1.18],KP_UNDER];
function t1State(u){const rs=kBase({t:u,clock:S_312+u+58*ez(u,47.5,51)});
  rs.kdoor=.3*ez(u,7.4,12.4)+.95*ez(u,13.0,14.3);const fA=ez(u,27.5,28.4)*(1-ez(u,38.6,39.6));rs.fridgeA=1.75*fA;rs.fridge=clamp(fA*1.5);rs.milk=u>36?.5:.62;
  let P,fo={},hair={veil:1,len:.55,eyes:0},props={};
  if(u<13.6){// detrás de la puerta: solo se le ve la mano en el canto
    const a=rs.kdoor,fe=[KX0+.8*Math.sin(a),1.12,KDOOR.z1-.8*Math.cos(a)];P=stand(-2.05,.86,PI/2,ELLA,{hunch:.2,hp:.35});P.hands=[[-2.1,.75,.7],vC(fe,[-1,0,0],.03,[0,0,1],-.02)];P.elb=[[0,-.4,-1],[0,-.5,-1]];if(u<9.2)P.hands[1]=[-2.05,.75,1.0]}
  else if(u<17.4)P=ellaWalk(T1P1,ez(u,13.6,17.3));
  else if(u<20.6){const A=ellaWalk(T1P1,1),B=stand(KP_DOOR[0],KP_DOOR[1],1.75,ELLA,{hunch:.2,hp:.3,hr:.18,hands:[[-1.26,.8,1.04],[-1.1,.8,1.39]]});P=pmix(A,B,ez(u,17.4,18.8))}
  else if(u<27.2)P=ellaWalk(T1P2,ez(u,20.6,27.2));
  else{// en la nevera
    const turn=ez(u,29.2,30.0)*(1-ez(u,36.4,37.4)),yw=lerp(-PI/2,-2.25,turn);P=stand(KP_FR[0]+.08*turn,KP_FR[1]-.05*turn,yw,ELLA,{hunch:.12,hp:.12,hands:[[-.72,.8,2.07],[-.72,.8,2.47]],elb:[[0,-.3,-1],[0,-.3,1]]});
    const J0=skJoints(toP(P),ELLA);const door=[FRG.x1+.65*Math.sin(rs.fridgeA)+.02,1.0,FRG.z1-.65*Math.cos(rs.fridgeA)];
    if(u<28.4)P.hands[0]=vM(P.hands[0],[FRG.x1+.04,1.02,FRG.z0+.04],ez(u,27.2,27.6));
    else if(u>38.4&&u<39.8)P.hands[0]=door;
    const milkH=vC(MILK0,[1,0,0],.05);
    if(u>=28.3&&u<29.4){P.hands[1]=vM(P.hands[1],milkH,ez(u,28.4,29.3))}
    else if(u>=29.4&&u<37.9){rs.milkHeld=1;const drink=ez(u,30.3,31.0)*(1-ez(u,35.2,36.0));P.hp=lerp(.12,-.55,drink);P.pitch=lerp(0,-.08,drink);
      const J=skJoints(toP(P),ELLA),mouth=vC(J.head,J.hf.F,.1,J.hf.U,-.05),up=vN(vC([0,0,0],J.hf.F,-1,[0,1,0],-1.2)),hold=vC(J.chest,J.up.F,.25,J.up.R,.08,[0,1,0],.05);
      const atM=vC(mouth,up,-.2);P.hands[1]=u<30.0?vM(milkH,hold,ez(u,29.4,30.0)):u<36.3?vM(hold,atM,ez(u,30.0,30.6)):vM(atM,milkH,ez(u,36.3,37.8));
      props.carton={j:1,up:vN(vM([0,1,0],up,drink))};P.hdir=[null,[0,1,0]]}
    else if(u>=37.9&&u<38.6)P.hands[1]=vM(milkH,P.hands[1],ez(u,37.9,38.6));
    if(u>40.8&&u<43.2)lookAtP(P,CAM1P,ELLA,.55*ez(u,40.8,41.8));
    if(u>=43.2){if(u<46.6)P=ellaWalk(T1P3,ez(u,43.2,46.6));else{const A=ellaWalk(T1P3,1),B=stand(KP_UNDER[0],KP_UNDER[1],2.43,ELLA,{hunch:.1,hands:[[.73,.78,.95],[.94,.78,1.19]]});P=pmix(A,B,ez(u,46.6,47.6));
      if(u>46.8){lookAtP(P,CAM1P,ELLA,ez(u,46.8,48.2));P.hunch=lerp(.1,-.05,ez(u,46.8,48.2))}P.hr=.3*ez(u,51.4,53.4);
      hair={veil:1-.62*ez(u,47.6,49.2),len:.55,eyes:ez(u,48.2,48.8)};fo={glow:ez(u,48.4,49),look:CAM1P,mouth:.12*ez(u,50,51)}}}}
  rs.people.push(ellaFig(P,{hair,f:fo,props}));return rs}
const kGrade=(th,rs)=>({});
function kShot(g,t,key,st,zl,u,o={}){shot3D(g,t,key,st,(th)=>zat(zl,th-(t-u)),o.grade);const rs=st(tl(t));const z=mixAt(zl.map(([a,z])=>[a,z]),u);
  SHOT={kind:'cctv',cam:rs.cam26?'01':1,place:'COCINA',date:o.date||'14-02-1998',sec:rs.clock,ir:rs.ir,zoom:z,ff:o.ff,rew:o.rew}}
// ================== EL PASILLO ==================
function hBase(o){return Object.assign({room:'h',ir:1,altA:0,bdoor:.08,people:[],clock:S_312},o)}
const hz=x=>x>.2?{ax:0,z:.65,keep:'out'}:{ax:0,z:-.65,keep:'in'};
const ellaH=(P,o={})=>Object.assign({pose:P,cfg:ELLA,hair:{veil:1,len:.55,eyes:0},bias:.45,zc:hz(P.x),f:{}},o);
const HP_KIT=[[-.28,2.45],[-.05,3.3],[-.3,4.55],[-.9,5.0],[-1.6,5.0]],HP_BED=[[-1.6,5.0],[-.7,4.95],[0,4.3],[.55,3.9],[1.4,3.9]],HP_OUT=[[1.4,3.9],[.42,3.9]],HP_BACK=[[.42,3.9],[.0,3.2],[-.28,2.45]];
function t2State(u){const rs=hBase({t:u,clock:S_312+u+(u>22?95:0)});if(u>25){rs.clock=lerp(S_312+25+95,S_312+39*60+50,seg01(u,25,29));if(u>29)rs.clock=S_312+39*60+50+(u-29)}
  rs.altA=1.35*ez(u,5.2,7.2)*(1-ez(u,41.2,42.5));rs.bdoor=.08+.95*ez(u,23.2,23.9);rs.finger=u>41.0&&u<42.4?1-ez(u,41.8,42.4)*.6:0;
  let P=null,hair={veil:1,len:.55,eyes:0};
  if(u>=8.4&&u<18.3){const k=u<9.8?ez(u,8.4,9.8):u<10.2?1:u<11.4?1+ez(u,10.2,11.4):u<12.6?2:u<14.0?2+ez(u,12.6,14.0):u<14.3?3:u<15.6?3+ez(u,14.3,15.6):u<15.8?4:u<16.8?4+ez(u,15.8,16.8):u<17.0?5:5+ez(u,17.0,18.3);P=climbP(k)}
  else if(u>=18.3&&u<21.6)P=ellaWalk(HP_KIT,ez(u,18.4,21.6));
  else if(u>=22.3&&u<24.8)P=ellaWalk(HP_BED,ez(u,22.3,24.8));
  else if(u>=29.6&&u<36.6){if(u<31.0)P=ellaWalk(HP_OUT,ez(u,29.6,31.0));else{const A=ellaWalk(HP_OUT,1),B=stand(.42,3.9,PI/2,ELLA,{hunch:.22,hp:.2,hr:.15,hands:[[.47,.78,3.7],[.37,.78,4.1]]});P=pmix(A,B,ez(u,31.0,32.6));if(u>32.6)P.hr=.15+.2*ez(u,33.5,35)}}
  else if(u>=36.6&&u<38.2)P=ellaWalk(HP_BACK,ez(u,36.6,38.2));
  else if(u>=38.2&&u<41.2){const k=6-(u<39.0?ez(u,38.2,39.0):u<39.7?1+ez(u,39.0,39.7):u<40.4?2+ez(u,39.7,40.4):u<41.0?3+ez(u,40.4,41.0)*3:6);P=climbP(Math.max(0,k))}
  if(P)rs.people.push(ellaH(P,{hair}));return rs}
function hShot(g,t,key,st,zl,u,o={}){shot3D(g,t,key,st,(th)=>Object.assign(zat(zl,th-(t-u)),o.cam?{cam:o.cam}:{}),o.grade);const rs=st(tl(t));const z=mixAt(zl.map(([a,z])=>[a,z]),u);
  SHOT=rs.y26?{kind:'cam26',cam:o.camN||'02',place:o.place||'PASILLO',date:o.date||'09-12-2026',sec:rs.clock,zoom:z}:{kind:'cctv',cam:2,place:'PASILLO',date:o.date||'15-02-1998',sec:rs.clock,ir:rs.ir,zoom:z,ff:o.ff,pause:o.pause,frame:o.frame,rew:o.rew}}
// ---------- la tercera noche: los clavos ----------
function n3State(u){const rs=hBase({t:u,clock:S_312+(u-4.1),nails:4,bdoor:.08});
  const bl=[[7.2,7.7,.035],[9.0,9.5,.045],[11.4,11.85,.08],[12.4,12.85,.1],[13.3,13.75,.12]];rs.bulge=Math.max(0,...bl.map(([a,b,m])=>m*pulse(u,a,b)));
  rs.altA=1.45*ez(u,14.9,15.2);rs.nailPop=seg01(u,14.9,15.8);rs.bdoor=.08+1.0*ez(u,20.6,21.2)-1.08*ez(u,24.0,26.0);
  let P=null;const knife={j:1,dir:[0,-1,.2],glint:0};
  if(u>=15.5&&u<18.3){const k=u<16.2?2*ez(u,15.5,16.2):u<17.0?2+2*ez(u,16.2,17.0):4+2*ez(u,17.0,18.3);P=climbP(k)}
  else if(u>=18.3&&u<23.2){const pts=[[-.28,2.45],[.15,3.3],[.55,3.9],[1.4,3.9]];P=ellaWalk(pts,u<20.6?ez(u,18.4,20.6)*.72:.72+.28*ez(u,21.0,23.0));if(u>=20.4&&u<21.3){P.hands[0]=[.62,1.0,3.55]}}
  if(P){knife.glint=.6+.4*Math.sin(u*3);rs.people.push(ellaH(P,{props:{knife}}))}return rs}
// ---------- el pasillo: la pelea (dos posturas clave cada vez, a saltos) ----------
const HER_PEL=[-.05,2.95],HER_HEAD=[-.47,2.55],SP=vN([HER_HEAD[0]-HER_PEL[0],0,HER_HEAD[1]-HER_PEL[1]]),HER_YAW=Math.atan2(-SP[0],-SP[2]),HR_=[Math.cos(HER_YAW),0,-Math.sin(HER_YAW)];
const HIM_SIT=[.44,2.08];
const P_HER_DOWN=lieUp(HER_PEL[0],HER_PEL[1],HER_HEAD,ELLA);
const STAB0=18.5,STABP=.89;
function luchaState(u){const rs=hBase({t:u,clock:S_312+19*60+u,altA:1.45,nailPop:1,nails:4,bdoor:u<5.55?.0+.02*Math.sin(u*9)*(u>2?1:0):1.45});
  const stabs=u>STAB0?Math.min(11,Math.floor((u-STAB0)/STABP+.5)):0;
  // él
  let H,E,hk=null,ek=null;const HS={armR:u>5.8?1.3:0,chest:u>STAB0?clamp((u-STAB0)/6)*1.2:0,handR:u>STAB0?1:0};
  if(u<5.8){H=null}
  else if(u<10.2){const pts=[[1.2,3.9],[.35,3.75],[-.05,3.05],[-.18,2.7]];H=walkAt(pts,ez(u,5.8,9.8),YON,{back:1,step:.42});H.hands[0]=vC([H.x,1.15,H.z],[Math.sin(H.yaw),0,Math.cos(H.yaw)],.22,[Math.cos(H.yaw),0,-Math.sin(H.yaw)],.12)}
  const herK=[.08,3.05],himK=[-.18,2.7];
  if(u>=6.6&&u<10.2){const pts=[[1.3,3.9],[.4,3.8],[.12,3.2],herK];E=ellaWalk(pts,ez(u,6.6,10.2),{slow:0,step:.42,set:{hunch:.1,hp:0}});const J=skJoints(toP(E),ELLA);E.hands[1]=vC(J.shC,[0,1,0],.42,J.up.F,.12,J.up.R,.12);ek={j:1,dir:vN(vC([0,0,0],[0,-1,0],.6,J.up.F,1)),glint:.8}}
  if(u>=10.2&&u<13.3){const sh=Math.sin(u*7)*.03;const yH=yawTo(himK,herK),yE=yawTo(herK,himK);const grip=[(himK[0]+herK[0])/2+sh,1.62,(himK[1]+herK[1])/2];
    H=stand(himK[0]+sh,himK[1],yH,YON,{pitch:-.1,hp:-.2,hands:[vC(grip,[0,-1,0],.04),vC(grip,[0,-1,0],.1)],elb:[[-1,-.3,0],[1,-.3,0]]});
    E=stand(herK[0]-sh,herK[1],yE,ELLA,{pitch:.12,hunch:.1,hp:.1,hands:[vC([himK[0],1.35,himK[1]],[Math.sin(yE),0,Math.cos(yE)],-.12),grip],elb:[[0,-.3,-1],[0,.2,1]]});ek={j:1,dir:vN([.2,-1,-.3]),glint:.5}}
  // en el suelo
  const herJ0=skJoints(toP(P_HER_DOWN),ELLA);const astP=vC([HER_PEL[0],0,HER_PEL[1]],SP,.12);const AYAW=Math.atan2(SP[0],SP[2]);
  if(u>=13.3){const pinW=vC([HER_PEL[0],.05,HER_PEL[1]],SP,.72,HR_,.28);
    const Ehere=Object.assign({},P_HER_DOWN,{hands:[P_HER_DOWN.hands[0],u<17.2?pinW:P_HER_DOWN.hands[1]]});
    if(u<14.3){const Ec=stand(herK[0],herK[1],yawTo(herK,himK),ELLA,{pitch:.12,hunch:.1});E=pmix(Ec,Ehere,ez(u,13.3,14.3))}else E=Ehere;
    if(u<17.2)ek={j:1,dir:[0,.2,1],glint:.3};
    const live=u<30;if(live&&u>STAB0){const br=Math.sin(u*2*PI*3.1)*clamp((30-u)/3);E.hunch=.06*br;E.hands=[vC(E.hands[0],[0,1,0],.06*Math.max(0,Math.sin(u*5.3))),E.hands[1]];E.hp=.1*br}
    if(u>=30)lookAtP(E,[-.8,2.32,2.62],ELLA,1)}
  if(u>=13.3&&u<30.2){const A=astride(astP[0],astP[2],AYAW,{hp:.35});const J=skJoints(toP(A),YON);
    const herChest=vC(herJ0.chest,[0,1,0],.06),shL=herJ0.arms[0].sh;let hR;
    if(u<17.2){const pinW=vC([HER_PEL[0],.08,HER_PEL[1]],SP,.72,HR_,.28);A.hands=[pinW,vC(pinW,[0,1,0],.04)];A.pitch=.55}
    else{const ph=u>STAB0?((u-STAB0)/STABP)%1:0,up=u<STAB0?ez(u,17.2,STAB0):.5+.5*Math.cos(2*PI*ph),top=vC(J.shC,[0,1,0],.42,J.up.F,.12,J.up.R,.1);hR=u>28.3?vM(top,herChest,.4):vM(herChest,top,up);A.hands=[vC(shL,[0,1,0],.05),hR];A.elb=[[-1,-.2,0],[1,.2,-.3]];hk={j:1,dir:vN([0,-1,0].map((v,i)=>v+(i===1?0:J.up.F[i]*.25))),blood:u>STAB0+.3,glint:.4}}
    if(u<14.3){const Hs=stand(himK[0],himK[1],yawTo(himK,herK),YON,{pitch:-.1});H=pmix(Hs,A,ez(u,13.3,14.3))}else H=A;
    if(u>=30.2-.01)H=A}
  if(u>=30.2){const A=astride(astP[0],astP[2],AYAW,{hp:.35}),S=floorSit(HIM_SIT[0],HIM_SIT[1],-PI/2,YON,{hp:.5,hands:[[.2,.04,1.75],[.0,.03,2.38]]});H=pmix(A,S,ez(u,30.2,32.4));hk={j:1,dir:[-1,0,.3],blood:1,glint:.2}}
  if(H)rs.people.push({pose:H,cfg:YON,bias:.5,zc:H.x>.4&&u<9?{ax:0,z:.65,keep:'out'}:null,stain:HS,props:hk?{knife:hk}:{},f:{mouth:u>12&&u<30?.3:.08,lid:u>30?.7:1}});
  if(E){const lying=u>=14.3;const HSt={chest:u>STAB0?clamp((stabs)/5)*1.6:0,belly:u>STAB0+3?clamp((stabs-3)/5)*1.4:0,neck:stabs>8?.8:0};
    rs.people.push(ellaH(E,{bias:lying?.2:.45,zc:E.x>.4?{ax:0,z:.65,keep:'out'}:null,hair:{veil:lying?.15:1,len:lying?.16:.55,eyes:lying?(u>30?1:.5):0},stain:HSt,props:ek?{knife:ek}:{},f:{glow:lying&&u>30?1:0,look:u>30?[-.8,2.32,2.62]:null,mouth:lying&&u<30?.35:.18}}))}
  // la sangre del suelo: las gotas de su brazo (de la habitación al armario) y los charcos
  const pools=[];[[.6,3.85],[.42,3.78],[.25,3.6],[.12,3.4],[.0,3.2],[-.08,3.0],[-.14,2.82]].forEach(([x,z],i)=>{const k=clamp((u-6.4-i*.45)/.3);if(k>0)pools.push([x,z,.025+.012*hash(i*3.3),40+i,.9])});
  const hc=vC([HER_PEL[0],0,HER_PEL[1]],SP,.3);pools.push([hc[0],hc[2],.62*ez(u,14.4,30)+.08*(stabs/11),7,.95]);pools.push([HER_PEL[0]+.08,HER_PEL[1]+.05,.36*ez(u,18,30),9,.92]);pools.push([HER_HEAD[0]+.05,HER_HEAD[1]-.05,.22*ez(u,22,32),5,.9]);
  if(u>30.4)pools.push([HIM_SIT[0]-.18,HIM_SIT[1]+.15,.18*ez(u,30.4,38),12,.9]);
  for(let i=0;i<stabs;i++){const a=hash(i*5.1)*6.28,r=.25+.35*hash(i*2.3);pools.push([hc[0]+Math.cos(a)*r,hc[2]+Math.sin(a)*r,.02+.02*hash(i),60+i,.9])}
  rs.pools=pools;return rs}
// ---------- la habitación a oscuras: solo se le ven los ojos ----------
function voidState(u){const P=sitP(0,1.0,PI,ELLA,{py:.55});const k=ez(u,4.5,10.5);P.pitch=lerp(-.05,.22,k);lookAtP(P,[0,.55,0],ELLA,1);P.hr=.22*ez(u,7,9.5);
  const props={};if(u>11.2){const J=skJoints(toP(P),ELLA);P.hands[1]=vM(P.hands[1],vC(J.head,J.up.R,.18,[0,1,0],-.12,J.up.F,.1),ez(u,11.2,12.6));props.knife={j:1,dir:[0,1,-.25],glint:.5+.5*pulse(u,12.6,13.6)+.4*pulse(u,15,16)}}
  return {room:'void',ir:1,t:u,env:{mode:'vir',amb:0,fall:1.2,lights:[{x:-.25,y:.9,z:.2,i:.32+.18*k,fall:2.5}],max:1.2},people:[{pose:P,cfg:ELLA,hair:{veil:.85,len:.55,eyes:ez(u,1.2,2.6)*(1-pulse(u,6.2,6.45))},f:{},props,bias:0}]}}
const VCAM=Object.assign({x:0,y:.55,z:0,F:900},aimCam({x:0,y:.55,z:0},[0,1.2,.95],900));
// ================== 2026 ==================
const CAM1_26=CAM1,CAMR=Object.assign({x:-.4,y:2.4,z:7.0},aimCam({x:-.4,y:2.4,z:7.0},[.1,1.0,2.5],820)),CAMS=Object.assign({x:-1.5,y:2.4,z:3.6},aimCam({x:-1.5,y:2.4,z:3.6},[.6,.9,1.0],820));
function nowHall(u,ir){const rs=hBase({y26:1,ir,t:u,clock:ir?S_312+u:11*3600+20*60+u,lock:1,bdoor:.06,lightsOff:0});return rs}
function gridShot(g,t,u){heldShot(g,t,'grid',(x,th)=>{const v=th-(t-u);const views=[[kBase({y26:1,ir:0,t:v,clock:0}),CAM1],[nowHall(v,0),CAM26],[nowHall(v,0),CAMR],[kBase({y26:1,ir:0,t:v}),CAMS]];
  rcx.setTransform(1,0,0,1,0,0);rcx.fillStyle='#000';rcx.fillRect(0,0,W,H);views.forEach(([rs,cam],i)=>{rcx.save();rcx.translate((i%2)*W/2,Math.floor(i/2)*H/2);rcx.scale(.5,.5);rcx.beginPath();rcx.rect(0,0,W,H);rcx.clip();world3D(x,rs,{cam,noClear:1});rcx.restore()});
  cctvH(x,RC,th,{digital:1})});SHOT={kind:'grid',date:'02-11-2026',sec:11*3600+20*60+u}}
function k26State(u){const rs=kBase({y26:1,ir:0,t:u,clock:7*3600+31*60+u,fridgeA:1.7*ez(u,.2,1.0)*(1-ez(u,7.0,7.8)),cam26:1});rs.fridge=clamp(rs.fridgeA);
  const P=stand(-.6,2.27,-PI/2+.5,YO26,{hunch:.12,hp:.25});const J=skJoints(toP(P),YO26);const eye=vC(J.head,J.hf.F,.32,[0,1,0],-.05);
  if(u>1.0&&u<6.6){rs.milkHeld=1;P.hands=[vC(eye,J.up.R,-.05,[0,1,0],-.1),vM(vC(MILK0,[1,0,0],.05),vC(eye,J.up.R,.06),ez(u,1.0,2.0)*(1-ez(u,5.6,6.6)))];P.hdir=[null,[0,1,0]];lookAtP(P,eye,YO26,1)}
  rs.people.push({pose:P,cfg:YO26,bias:.3,props:u>1.0&&u<6.6?{carton:{j:1}}:{},f:{old:1,stubble:.3}});return rs}
function hijaState(u){const rs=nowHall(u,1);rs.lock=-1;rs.lockSw=Math.sin(u*3)*Math.exp(-u*.2);rs.altA=.55*ez(u,4.2,6.8)+.4*ez(u,6.8,8.0)-.95*ez(u,17.2,18.3);rs.finger=u>17.0&&u<18.3?1:0;
  const out=ez(u,7.2,8.7)*(1-ez(u,15.9,17.1));if(out>0){const P={x:lerp(-1.22,-1.0,out),z:2.95,yaw:2.17,pitch:.6,py:1.78,hunch:.1,hands:[[-.71,2.1,2.4],[-1.0,2.12,2.8]],feet:[[-1.5,2.1,2.6],[-1.5,2.1,2.85]]};
    lookAtP(P,[CAM26.x,CAM26.y,CAM26.z],HIJA,1);const sh=ez(u,11.4,12.6)*(1-ez(u,14.6,15.6));if(sh>0){const J=skJoints(toP(P),HIJA);P.hands[1]=vM(P.hands[1],vC(J.head,J.hf.F,.11,J.hf.U,-.045),sh);P.hdir=[null,[0,1,0]];P.elb=[null,[0,-1,0]]}
    rs.people.push({pose:P,cfg:HIJA,hair:{veil:0,len:.26,eyes:out},f:{glow:out,look:[CAM26.x,CAM26.y,CAM26.z]},bias:.8,zc:{ax:0,z:-.96,keep:'in'}})}return rs}
// ================== DE DÍA: él (las cámaras, el altillo, la policía, los clavos) ==================
function camState(u){const ir=u>15.6;const rs=kBase({ir:ir?1:0,t:u,clock:ir?23*3600+58*60+(u-15.6):15*3600+40*60+u,kdoor:1.25,chair:[1.0,.9,2.49]});let P;
  if(u<5.2){P=stand(1.0,.9,2.49,YO,{});P.py+=.46;P.feet=P.feet.map(f=>vA(f,[0,.46,0]));lookAtP(P,CAM1P,YO,1);const w=Math.sin(u*4)*.03;P.hands=[[1.34+w,2.22,.42],[1.44,2.25-w,.36]];P.elb=[[-.4,-.5,1],[.6,-.5,1]]}
  else if(u<6.4){const A=stand(1.0,.9,2.49,YO,{});A.py+=.46;A.feet=A.feet.map(f=>vA(f,[0,.46,0]));P=pmix(A,stand(1.1,1.25,2.49,YO),ez(u,5.2,6.4))}
  else if(u<9.7)P=walkAt([[1.1,1.25],[.6,1.6],[.1,1.75]],ez(u,6.4,9.5),YO);
  else if(u<13.0){P=stand(.1,1.75,yawTo([.1,1.75],[1.5,.25]),YO);lookAtP(P,CAM1P,YO,1);const J=skJoints(toP(P),YO);const wv=ez(u,9.9,10.4)*(1-ez(u,12.2,12.8));P.hands=[P.hands?P.hands[0]:vC(J.arms[0].sh,[0,1,0],-.55),vC(J.arms[1].sh,[0,1,0],.42*wv-.5*(1-wv),J.up.R,.18*Math.sin(u*9)*wv+.06)]}
  else if(u<15.6){P=walkAt([[.1,1.75],[-.8,1.6],[-1.45,1.66]],ez(u,13.0,15.0),YO);if(u>15.0)P.hands[0]=[-1.68,1.3,1.67]}
  else P=walkAt([[-1.45,1.66],[-1.5,1.1],[-2.4,1.0]],ez(u,15.8,18.2),YO);
  rs.people.push({pose:P,cfg:YO,bias:.3,zc:{ax:0,z:-1.7,keep:'in'},f:{look:u<5.2||(u>9.7&&u<13)?CAM1P:null}});return rs}
function cam2State(u){const nights=[[0,3.0,'10-02-1998',0,6.8],[15.3,19.0,'14-02-1998',0,3.0]];const rs=kBase({ir:0,t:u,kdoor:.25});let date='10-02-1998';
  const night=nights.find(([a,b])=>u>=a&&u<b);if(night){rs.ir=1;rs.clock=lerp(night[3]*3600,night[4]*3600,seg01(u,night[0],night[1]));date=night[2]}
  else if(u<15.3){rs.clock=lerp(7*3600,22*3600,seg01(u,3.0,15.3));rs.sun=seg01(u,3.0,15.3);date=u<9?'10-02-1998':'12-02-1998'}
  else{rs.clock=7*3600+40*60+(u-19)*2;date='14-02-1998'}
  if(u>22.7){rs.ir=1;rs.clock=lerp(7*3600+40*60,S_312-2,ez(u,22.7,24.4));date='14-02-1998';rs.sun=null}
  const add=P=>rs.people.push({pose:P,cfg:YO,bias:.3,zc:{ax:0,z:-1.7,keep:'in'},f:{}});
  if(u>=3.6&&u<5.4)add(walkAt([[-2.3,1.0],[-1.2,1.3],[-.6,2.2]],ez(u,3.6,5.2),YO));
  if(u>=8.5&&u<9.3)add(walkAt([[-.6,2.2],[.2,1.8],[-1.5,1.2],[-2.3,1.0]],ez(u,8.5,9.3),YO));
  if(u>=11.4&&u<13.6)add(sitP(.92,2.5,PI,YO,{}));
  if(u>=19.0&&u<22.7){rs.fridgeA=1.6;rs.fridge=1;rs.milkHeld=1;const P=stand(-.62,2.27,-PI/2+.5,YO,{hunch:.1,hp:.3});const J=skJoints(toP(P),YO),eye=vC(J.head,J.hf.F,.32,[0,1,0],-.05);P.hands=[vC(eye,J.up.R,-.05,[0,1,0],-.1),vC(eye,J.up.R,.06)];P.hdir=[null,[0,1,0]];lookAtP(P,eye,YO,1);
    rs.people.push({pose:P,cfg:YO,bias:.3,props:{carton:{j:1}},f:{}})}
  return {rs,date}}
function cam3State(u){if(u<7.3){const rs=kBase({ir:0,t:u,clock:8*3600+12*60+u});const sh=.02*Math.sin(u*13)*pulse(u,1.5,5.5);const P=stand(-.5,3.02,0,YO,{hp:-.1,hands:[[-.72+sh,1.3,3.74],[-.28-sh,1.3,3.74]],elb:[[-1,-.3,0],[1,-.3,0]]});rs.people.push({pose:P,cfg:YO,bias:.3,f:{}});return rs}
  const v=u-7.3,rs=hBase({ir:0,t:u,clock:18*3600+31*60+v,chair:[.22,.6,2.8],bdoor:.9});let P;
  if(v<2.7){P=stand(.22,.6,2.8,YO,{});P.py+=.46;P.feet=P.feet.map(f=>vA(f,[0,.46,0]));lookAtP(P,CAM2P,YO,1);const w=Math.sin(v*4)*.03;P.hands=[[.36+w,2.28,.24],[.46,2.3-w,.2]];P.elb=[[-.4,-.5,1],[.6,-.5,1]]}
  else if(v<3.5){const A=stand(.22,.6,2.8,YO,{});A.py+=.46;A.feet=A.feet.map(f=>vA(f,[0,.46,0]));P=pmix(A,stand(.2,.95,0,YO),ez(v,2.7,3.5))}
  else P=walkAt([[.2,.95],[.0,3.0],[-.1,5.2],[-.1,6.6]],ez(v,3.5,5.7),YO);
  rs.people.push({pose:P,cfg:YO,bias:.5,f:{look:v<2.7?CAM2P:null}});return rs}
const CH_ALT=[-.3,2.15,-PI/2];
function onChair(x,z,yaw,cfg,o={}){const P=stand(x,z,yaw,cfg,o);P.py+=.46;P.feet=P.feet.map(f=>vA(f,[0,.46,0]));return P}
function altState(u){const rs=hBase({ir:0,t:u,clock:7*3600+41*60+u,chair:CH_ALT,altStuff:1,bdoor:.9});rs.altA=1.5*ez(u,2.6,3.4);let P;
  if(u<1.2)P=stand(-.02,2.2,-PI/2,YO,{});
  else if(u<6.0){P=onChair(-.3,2.15,-PI/2,YO,{});if(u<3.4)P.hands=[[-.4,1.8,2.0],vM([-.45,1.6,2.3],[-.66,2.3,2.33],ez(u,2.2,2.6))];
    else{const rc=ez(u,3.6,4.2);P.pitch=-.18*rc;P.hy=.6*rc;P.hands=[vM([-.4,1.8,2.0],[-.2,2.05,2.08],rc),[-.45,1.65,2.3]];P.elb=[[0,-.5,-1],[0,-.5,1]]}}
  else if(u<15.4)P=stand(.15,1.85,yawTo([.15,1.85],[-.65,2.5]),YO,{hp:-.25});
  else if(u<17.6){P=onChair(-.3,2.15,-PI/2,YO,{hp:.15});const r=ez(u,15.7,16.6)*(1-ez(u,17.2,17.45));P.hands=[[-.45,1.9,2.0],vM([-.4,1.6,2.35],[-.92,2.16,2.5],r)];P.elb=[null,[0,-.4,1]];if(u>17.2)P.pitch=-.2}
  else P=pmix(onChair(-.3,2.15,-PI/2,YO,{pitch:-.2}),stand(.2,1.7,-PI/2+.4,YO,{pitch:-.12}),ez(u,17.6,18.6));
  rs.people.push({pose:P,cfg:YO,bias:.5,f:{}});return rs}
function poliState(u){const rs=hBase({ir:0,t:u,clock:9*3600+22*60+u,chair:CH_ALT,altStuff:1,altA:1.5,bdoor:.9});const tor=u>.8&&u<14.6;let P1,P2,P3;
  if(u<14.6){P1=onChair(-.3,2.15,-PI/2,POL1,{hp:-.1});P1.hands=[[-.66,2.06,2.0],vC([-.5,2.3,2.35],[0,1,0],.03*Math.sin(u*1.3))];P1.elb=[[0,-.5,-1],[0,-.5,1]]}
  else if(u<22.6){P1=stand(-.15,2.0,.3,POL1,{hp:.55,hunch:.12});const J=skJoints(toP(P1),POL1),c=vC(J.chest,J.up.F,.28,[0,1,0],-.12);P1.hands=[vC(c,J.up.R,-.09),vC(c,J.up.R,.09)];P1.elb=[[-1,-.5,0],[1,-.5,0]]}
  else P1=walkAt([[-.15,2.0],[-.1,4.5],[.0,6.9]],ez(u,22.8,26.2),POL1);
  const toYo=yawTo([.15,2.75],[.3,3.6]);
  if(u<6.9){P2=stand(.15,2.75,yawTo([.15,2.75],[-.6,2.4]),POL2,{hp:-.2})}
  else if(u<14.6){P2=stand(.15,2.75,toYo,POL2,{});const J=skJoints(toP(P2),POL2);P2.hands=[null,vC(J.chest,J.up.F,.3,J.up.R,.15,[0,1,0],.05*Math.sin(u*5))];P2.hands[0]=vC(J.arms[0].sh,[0,1,0],-.55)}
  else if(u<22.6){const lf=Math.sin(u*2*PI*2.2)*.5+.5;P2=stand(.15,2.75,toYo-.6,POL2,{hp:-.25-.12*lf,pitch:-.06*lf});P2.py+=.012*lf;const J=skJoints(toP(P2),POL2);P2.hands=[vC(J.arms[0].sh,[0,1,0],-.55),vC(J.head,J.hf.F,.3,J.hf.R,.08,[0,1,0],-.05)]}
  else P2=walkAt([[.15,2.75],[.15,4.8],[.1,6.9]],ez(u,23.0,26.4),POL2);
  P3=stand(.3,3.6,yawTo([.3,3.6],[-.2,2.4]),YO,{hp:u>22.6?-.35:0,hy:u>9.4&&u<11.2?.3*Math.sin(u*7):0});{const J=skJoints(toP(P3),YO),c=vC(J.chest,J.up.F,.18,[0,1,0],-.08);P3.hands=[vC(c,J.up.R,.07),vC(c,J.up.R,-.07)];P3.elb=[[-1,-.4,.4],[1,-.4,.4]]}
  if(u<26.3)rs.people.push({pose:P1,cfg:POL1,bias:.5,props:tor?{torch:{j:1,to:ALTIN,on:1}}:u<22.6?{nb:{}}:{},f:{}});
  if(u<26.5)rs.people.push({pose:P2,cfg:POL2,bias:.5,props:u>=14.6&&u<22.6?{bottle:{j:1}}:{},f:{mouth:u>=14.6&&u<22.6?.35:0}});
  rs.people.push({pose:P3,cfg:YO,bias:.5,f:{}});if(tor)rs.torch=1;return rs}
function clavosState(u){const ir=u>=5.0;const rs=hBase({ir:ir?1:0,t:u,clock:ir?23*3600+41*60+u:18*3600+52*60+u,chair:ir?null:CH_ALT,nails:Math.min(4,Math.floor(Math.max(0,u-.3)/.9)),bdoor:ir?.9-.82*ez(u,7.4,8.4):.9});let P,pr={};
  if(u<4.3){P=onChair(-.3,2.15,-PI/2,YO,{hp:.05});const i=Math.min(3,Math.floor(Math.max(0,u-.3)/.9)),ph=((u-.3)/.45)%1,nail=[-.6,WARD.a0+.06+.12*i,WARD.zm+.02];
    const hit=.5+.5*Math.cos(2*PI*ph),back=vC(nail,[1,0,0],.32,[0,1,0],.22,[0,0,1],.1),strike=vC(nail,[1,0,0],.24,[0,0,1],.04);const hand=vM(strike,back,hit);P.hands=[vC(nail,[1,0,0],.04,[0,-1,0],.03,[0,0,1],-.05),hand];P.elb=[[0,-.5,-1],[.3,-.4,1]];pr.hammer={j:1,dir:vN(vS(vC(nail,[1,0,0],.03),hand))}}
  else if(u<5.0)P=stand(.0,2.3,-PI/2,YO,{});
  else if(u<7.3)P=walkAt([[.0,2.3],[.3,3.6],[.6,3.9],[1.4,3.9]],ez(u,5.1,7.2),YO);
  if(P)rs.people.push({pose:P,cfg:YO,bias:.5,zc:P.x>.3?{ax:0,z:.65,keep:'out'}:null,props:pr,f:{}});return rs}
// ================== LAS ESCENAS ==================
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const L95END=LT(95)+LD(95)+.35,TAPE_END=L95END+.55;
const SC0={
  hook:(g,t)=>{const u=t-LT(0);
    if(u<7.74)kShot(g,t,'hookA',th=>t1State(9.0+(th-LT(0))*.42),[[0,1,KW],[3,1.1,KW],[7.7,1.9,[-1.6,1.15,1.0]]],u);
    else if(u<13.62)kShot(g,t,'hookB',th=>t1State(31.0+(th-LT(1))*.5),[[7.74,2.1,[-.9,1.3,2.25]],[13.6,2.5,[-.9,1.4,2.25]]],u);
    else if(t<LT(2)+LD(2)+.25)kShot(g,t,'hookC',th=>t1State(51.6+(th-LT(2))*.3),[[13.62,3.4,[.85,1.56,.98]],[16,3.6,[.85,1.56,.98]]],u,{grade:()=>({flash:0})});
    else snowH(g,t,1),SHOT={kind:'none'}},
  jp:(g,t)=>insOr(typeof jpShot!=='undefined'&&jpShot,g,t),jp2:(g,t)=>insOr(typeof phoneShot!=='undefined'&&phoneShot,g,t),jp3:(g,t)=>insOr(typeof closetShot!=='undefined'&&closetShot,g,t),
  piso:(g,t)=>insOr(typeof pisoShot!=='undefined'&&pisoShot,g,t),leche:(g,t)=>insOr(typeof lecheShot!=='undefined'&&lecheShot,g,t),
  cam:(g,t)=>{const u=t-LT(23);kShot(g,t,'cam',th=>camState(th-LT(23)),[[0,1,KW],[9.7,1,KW],[10.5,1.5,[.1,1.3,1.75]],[12.8,1.5,[.1,1.3,1.75]],[13.5,1,KW]],u,{date:'09-02-1998',grade:(th)=>({flash:.6*pulse(th-LT(23),15.5,15.8)})})},
  cam2:(g,t)=>{const u=t-LT(25),r=cam2State(tl(t)-LT(25));const ff=u<22.7?(u>19&&u<22.7?2:48):null;kShot(g,t,'cam2',th=>cam2State(th-LT(25)).rs,[[0,1,KW]],u,{date:r.date,ff:u>24.4?null:ff,rew:u>22.7&&u<24.4,grade:th=>{const v=th-LT(25);return {track:v>22.7&&v<24.4?1:0,noise:v>22.7&&v<24.4?.35:.16}}})},
  t1:(g,t)=>{const u=t-LT(29);kShot(g,t,'t1',th=>t1State(th-LT(29)),[[0,1,KW],[7.4,1,KW],[9,1.4,[-1.5,1.1,1.1]],[12.5,1.5,[-1.5,1.1,1.1]],[14,1,KW],[27.3,1,KW],[29,1.7,[-.9,1.2,2.25]],[38.6,1.7,[-.9,1.2,2.25]],[40,1,KW],[46.8,1,KW],[49.8,3.3,[.85,1.56,.98]],[55,3.5,[.85,1.56,.98]]],u)},
  cam3:(g,t)=>{const u=t-LT(37);if(u<7.3)kShot(g,t,'cam3a',th=>cam3State(th-LT(37)),[[0,1.3,[-.5,1.3,3.4]]],u,{date:'14-02-1998'});else hShot(g,t,'cam3b',th=>cam3State(th-LT(37)),[[7.3,1,HW]],u,{date:'14-02-1998'})},
  t2:(g,t)=>{const u=t-LT(39),ff=u>25&&u<29?48:null;hShot(g,t,'t2',th=>t2State(th-LT(39)),[[0,1,HW],[5,1,HW],[7.5,1.8,ALT],[12.6,1.8,ALT],[14,1.25,[-.4,1.5,2.8]],[18,1.25,[-.4,1.5,2.8]],[19,1,HW],[29.6,1,HW],[31.5,1.6,[.4,1.4,3.9]],[36.3,1.6,[.4,1.4,3.9]],[37.5,1.2,[-.3,1.5,2.8]],[40.5,1.4,[-.5,1.9,2.6]],[42,2.3,ALT]],u,{ff})},
  alt:(g,t)=>{const u=t-LT(46);hShot(g,t,'alt',th=>altState(th-LT(46)),[[0,1.15,[-.3,1.5,2.6]],[6,1.15,[-.3,1.5,2.6]],[9.5,3.3,[-.85,2.3,2.62]],[15.3,3.5,[-.85,2.3,2.62]],[16.2,1.6,[-.5,1.8,2.4]]],u);altInsert(g,u)},
  lib:(g,t)=>insOr(typeof libShot!=='undefined'&&libShot,g,t),
  poli:(g,t)=>{const u=t-LT(53);hShot(g,t,'poli',th=>poliState(th-LT(53)),[[0,1.2,[-.1,1.5,2.8]],[22,1.2,[-.1,1.5,2.8]],[24,1,HW]],u)},
  clavos:(g,t)=>{const u=t-LT(57);hShot(g,t,'clavos',th=>clavosState(th-LT(57)),[[0,1.5,[-.4,1.9,2.3]],[4.3,1.5,[-.4,1.9,2.3]],[5,1,HW]],u,{grade:th=>({flash:.5*pulse(th-LT(57),4.95,5.25)})})},
  n3:(g,t)=>{const u=t-LT(59);
    if(u<29.2){hShot(g,t,'n3',th=>n3State(th-LT(59)),[[0,1,HW],[4.5,1,HW],[9,2.0,ALT],[14.9,2.1,ALT],[15.8,1.2,[-.2,1.5,2.8]],[18.4,1.2,[-.2,1.5,2.8]],[19.5,1,HW],[26,1.3,[.5,1.3,3.9]],[29.2,1.6,[.6,1.2,3.9]]],u,{date:'16-02-1998'});return}
    if(u<29.6){snowH(g,t,1);SHOT={kind:'none'};return}
    heldShot(g,t,'void',(x,th)=>{const v=th-LT(59)-29.6;const rs=voidState(v);world3D(x,rs,{cam:zoomCam(VCAM,[0,1.22,.95],1+.35*ez(v,4,11))});cctvH(x,RC,th,{ir:1,br:.95,noise:.3,vig:.9})});SHOT={kind:'none'}},
  lucha:(g,t)=>{const u=t-LT(67);hShot(g,t,'lucha',th=>luchaState(th-LT(67)),[[0,1,HW],[5,1,HW],[6,1.15,[-.05,1.2,3.1]],[13,1.3,[-.1,1.0,2.9]],[34.9,1.3,[-.1,1.0,2.9]],[38.5,2.2,[-.38,.3,2.62]],[41,2.35,[-.4,.3,2.6]],[43.4,2.6,ALT]],u,{date:'16-02-1998'})},
  ates:(g,t)=>insOr(typeof atesShot!=='undefined'&&atesShot,g,t),for:(g,t)=>insOr(typeof forShot!=='undefined'&&forShot,g,t),
  rev:(g,t)=>{const u=t-LT(84),fr=31940+Math.floor(Math.min(u,4.6)/.55)+(u>4.6?Math.floor((u-4.6)/2.2):0);const st=()=>Object.assign(luchaState(36),{eyes2:ez(u,10.8,12.6),clock:S_312+19*60+36});
    hShot(g,t,'rev'+(u<4.6?Math.floor(u/.55):'z'),th=>{const r=luchaState(36);r.eyes2=ez(th-LT(84),10.8,12.6);r.t=36;return r},[[0,1,HW],[4.6,1,HW],[9,2.6,ALT],[12,4.4,[-.8,2.26,2.76]],[17.8,4.9,[-.8,2.26,2.76]]],u,{date:'16-02-1998',pause:1,frame:fr,grade:th=>({con:1.25+.15*ez(th-LT(84),10,13)})})},
  now:(g,t)=>{const u=t-LT(87);
    if(u<5.1){gridShot(g,t,u);return}
    if(u<13.1){hShot(g,t,'k26',th=>k26State(th-LT(87)-5.1),[[5.1,1.4,[-.7,1.3,2.3]]],u,{cam:CAM1,camN:'01',place:'COCINA',date:'01-12-2026'});return}
    if(u<19.0){hShot(g,t,'h26',th=>nowHall(th-LT(87),0),[[13.1,1,HW],[18.8,2.6,[-.65,2.3,2.62]]],u,{date:'02-12-2026'});return}
    if(u<23.3){insOr(typeof carton26Shot!=='undefined'&&carton26Shot,g,t);return}
    hShot(g,t,'hija',th=>hijaState(th-LT(87)-23.3),[[23.3,1,HW],[27.5,1.2,[-.3,1.6,2.8]],[30.5,1.5,[-.5,1.9,2.7]],[33.5,2.5,[-.7,2.28,2.62]],[41.7,2.7,[-.7,2.28,2.62]]],u)},
  last:(g,t)=>{if(t>=TAPE_END){titleCard(g,t,t-TAPE_END);return}if(t>=L95END){snowH(g,t,1);SHOT={kind:'none'};return}
    const u=t-LT(94);hShot(g,t,'last',th=>{const r=nowHall(th-LT(94)+20,1);r.lock=-1;r.lockSw=Math.sin((th-LT(94))*2.2)*.6;return r},[[0,1,HW],[7.5,1.5,ALT]],u)}};
const SC={};for(const k in SC0)SC[k]=(g,t,...a)=>{const ch=chapAt(t);if(ch){chapterCard(g,t,ch);return}if(t>=TITLE_IN[0]&&t<TITLE_IN[1]){titleCard(g,t,t-TITLE_IN[0]);return}SC0[k](g,t,...a)};
window.COVER_AT=LT(29)+50.6;
window.DATE=()=>'';
const CUTS=[3,6,8,10,12,17,19,21,23,25,29,37,39,46,49,53,57,59,67,74,79,84,87,94].map(LT).concat([LT(0)+7.74,LT(0)+13.62,LT(37)+7.3,LT(59)+29.2,LT(87)+5.1,LT(87)+13.1,LT(87)+19,LT(87)+23.3,L95END,TAPE_END]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=TAPE_END;
