// ================== QUÉ PASA EN CADA MOMENTO ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const pulse=(u,a,b)=>Math.max(0,Math.sin(PI*seg01(u,a,b)));
const FARM=Object.assign({},YO,{top:[92,96,90],pants:[64,62,60],shoe:[52,46,40],hair:'#2a221c'});   // él: chaqueta de faena
const AIM0=[.7,0,5.9];
const yawTo2=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]);
// ---------- el estado base y el plano ----------
function sBase(o){return Object.assign({mode:'n',t:0,clock:0,date:'12-12-2026',ewes:[],vamp:null,people:[],pools:[],drips:[],blob:{a:1},gate:null},o)}
function world3DS(x,rs,o){if(window.DBGZ){o=Object.assign({},o,{zoom:DBGZ.z,at:DBGZ.at})}const env=tenEnv(rs);rs._env=env;const lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.4);
  const Q=tenWorld(rs,env);eweItems(Q,rs.ewes,env);vampItem(Q,rs.vamp,env);(rs.people||[]).forEach(f=>figPush20(Q,Object.assign({t:rs.t},f),lit,env));if(rs.extra)rs.extra(Q,lit,env);
  const K=cam3((o.zoom||1)>1.001?zoomCam(CAMP,o.at,o.zoom):CAMP);x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,W,H);drawWorld(x,K,Q,env);blobDraw(x,K,rs);if(o.post)o.post(x,K,rs);return K}
function sShot(g,t,key,st,zl,u,o={}){const off=t-u;heldShot(g,t,key,(x,th)=>{const v=Math.max(zl[0][0],th-off),rs=st(v),z=zat(zl,v);world3DS(rcx,rs,Object.assign({},z,{post:o.post}));
    const sh=o.shake?o.shake(v):0;x.save();if(sh)x.translate((hash(th*7.1)-.5)*sh,(hash(th*3.3)-.5)*sh);cctvCam(x,RC,th,Object.assign({mode:rs.mode,pix:z.zoom>2.2?1+(z.zoom-2.2)*.22:1},o.grade?o.grade(v,rs):{}));x.restore();if(o.after)o.after(x,v,rs,th)});
  const rs=st(Math.max(zl[0][0],tl(t)-off)),z=mixAt(zl.map(([a,z])=>[a,z]),u);SHOT={kind:'cam',date:rs.date,sec:rs.clock,zoom:z,live:o.live,ff:rs.ff};return rs}
const youFig=(P,cfg,o={})=>Object.assign({pose:P,cfg,f:Object.assign({lid:1},o.f||{}),bias:o.bias??.3},o.fig||{});
// ---------- el rebaño ----------
const EB={x:.45,z:4.55,yaw:PI/2,seed:2,tag:1};                       // la oveja de ahora (la segunda)
const EA={x:-1.1,z:6.35,yaw:PI/2,seed:1,tag:1};                       // la primera
const NFLOCK=[{x:-2.2,z:3.2,yaw:-.6,seed:3},{x:1.95,z:2.55,yaw:2.3,seed:4},{x:-1.75,z:7.9,yaw:1.2,seed:5},{x:1.0,z:7.55,yaw:-2.0,seed:6,turn:-.6},{x:2.45,z:6.0,yaw:3.0,seed:7,turn:.5},{x:-2.75,z:5.3,yaw:.9,seed:8},{x:1.8,z:8.85,yaw:-.4,seed:9}];
const nightEwes=(o={})=>NFLOCK.map(e=>ewe(Object.assign({},e,{t:o.t||0}))).concat(o.noB?[]:[ewe(Object.assign({},EB,{t:o.t||0},o.B||{}))]).concat(o.A?[ewe(Object.assign({},EA,{t:o.t||0},o.A))]:[]);
const DFLOCK=[{x:2.45,z:2.15,yaw:PI/2,graze:1,seed:3},{x:2.4,z:2.9,yaw:PI/2,graze:1,seed:4},{x:2.5,z:3.65,yaw:PI/2,graze:1,seed:5},{x:2.42,z:4.4,yaw:PI/2,graze:1,seed:6},{x:2.48,z:5.15,yaw:PI/2,graze:1,seed:7},{x:-1.6,z:6.8,yaw:.7,seed:8},{x:.2,z:8.0,yaw:-1.4,seed:9,pose:'lie',sleep:0,eyes:1}];
const dayEwes=(o={})=>DFLOCK.map(e=>ewe(Object.assign({pose:'stand'},e,{t:o.t||0})));
const B_T=()=>eweGeo(ewe(EB)).Tt,A_T=()=>eweGeo(ewe(EA)).Tt;
// ---------- el bicho comiendo: la base sale de la garganta de la oveja ----------
function feedAt(T,u,o={}){return vamp(Object.assign({mode:'feed',T:vC(T,[0,1,0],-.01),yaw:PI,t:u,lick:1},o))}
// ================== LAS ESCENAS ==================
// gancho: anoche, 03:12. La mancha de la esquina se mueve, algo cae al suelo justo debajo de la cámara, cruza el corral andando, rodea a la oveja y bebe de su cuello
const HK_DROP=[1.25,1.62],HK_WALK=[1.9,4.95],HK_FEED=4.95;
const HK_PATH=[[-2.4,1.6],[-1.25,2.65],[.35,3.35],[1.6,3.95],[1.8,4.85],[1.15,5.2]];
function hookState(u){const rs=sBase({t:u,clock:hms(3,12,31)+u,date:'12-12-2026',ewes:null,blob:{a:u<HK_DROP[0]?1:0,shift:ez(u,.9,1.2)}});
  const flow=ez(u,HK_FEED+.25,HK_FEED+2.2);rs.ewes=nightEwes({t:u,B:{blood:.25+.55*flow,flow,earTw:pulse(u,5.6,5.9),biteTop:1}});
  if(u>=HK_DROP[0]&&u<HK_DROP[1]){const k=seg01(u,HK_DROP[0],HK_DROP[1]),A=BLOB_A();const p=vM(vC(A,[0,1,0],-.42),[-2.4,0,1.6],k*k);rs.vamp=vamp({mode:'drop',x:p[0],y:p[1],z:p[2],rot:lerp(2.6,.3,k),open:lerp(.3,.9,k),t:u})}
  else if(u>=HK_DROP[1]&&u<HK_FEED){const k=ez(u,HK_WALK[0],HK_WALK[1]),P=vampPath(HK_PATH,k);rs.vamp=vamp({x:P.x,z:P.z,yaw:P.yaw,ph:P.dist/.7*TAU,t:u,mode:u<HK_WALK[0]?'crouch':'walk',front:u<HK_WALK[0]?1:0})}
  else if(u>=HK_FEED)rs.vamp=feedAt(B_T(),u,{up:ez(u,6.35,6.7)*(1-ez(u,7.25,7.6))});
  if(flow>0)rs.pools.push({x:B_T()[0]+.02,z:B_T()[2]-.05,r:.22,grow:flow,seed:3.3});return rs}
// empezó: 21-11, 08:42, de día. La primera oveja con el cuello empapado; él le limpia la sangre con una esponja
const EA_DAY={x:.85,z:3.05,yaw:-.45,seed:1,tag:1,pose:'stand'};
function empezoState(u){const rs=sBase({mode:'d',t:u,clock:hms(8,42,7)+u,date:'25-11-2026',ewes:dayEwes({t:u}).concat([ewe(Object.assign({},EA_DAY,{t:u,blood:1.9,turn:.3*Math.sin(u*.8)}))]),blob:{a:1}});
  const G=eweGeo(ewe(EA_DAY)),sp=[.08*Math.sin(u*5.5),.05*Math.cos(u*5.5)];const pos=[.25,2.45],yaw=yawTo2(pos,[G.T[0],G.T[2]]);const P=stand(pos[0],pos[1],yaw,FARM,{hunch:.42,hp:.45,pitch:.12});
  P.hands=[vC(G.T,G.Hr,sp[0],G.U,sp[1]),vC(G.Bc,G.U,G.c*.9,G.F,-.1)];P.elb=[[-.4,-.6,.3],[.4,-.6,.3]];lookAtP(P,G.T,FARM,.9);rs.people.push(youFig(P,FARM));
  rs.drips=[[G.T[0]+.05,G.T[2]-.04,.05],[G.T[0]-.08,G.T[2]+.05,.035],[G.T[0]+.12,G.T[2]+.1,.03],[G.T[0]-.02,G.T[2]-.15,.04]];
  rs.extra=(Q,lit,env)=>{const B=[.5,0,2.3];Q.push({p:[B,vA(B,[.2,0,0]),vA(B,[0,.3,0])],c:[0,0,0],a:0,bias:.2,f:(g,K)=>bucket(g,K,B,env)})};return rs}
function bucket(g,K,B,env){const L=clamp(lightAt(env,B[0],.15,B[2]),.02,1.4),pts=[];for(let i=0;i<16;i++){const a=i/16*TAU;pts.push([B[0]+Math.cos(a)*.15,.3,B[2]+Math.sin(a)*.15],[B[0]+Math.cos(a)*.12,0,B[2]+Math.sin(a)*.12])}
  const S=pts.map(p=>K.P(...p));if(!S.every(Boolean))return;const h=hull2(S);g.fillStyle=rgbm([150,150,152],L);g.beginPath();h.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const T=[];for(let i=0;i<16;i++){const a=i/16*TAU;T.push(K.P(B[0]+Math.cos(a)*.15,.3,B[2]+Math.sin(a)*.15))}g.fillStyle=rgbm([40,34,32],L);g.beginPath();T.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
// la cámara puesta: 24-11, 12:05; la imagen se mueve mientras la ajusta, la mano se va y él se aleja (todavía no hay mancha)
const CA_CUT=3.3;
function camaraState(u){const v=u-CA_CUT;const rs=sBase({mode:'d',t:u,clock:hms(12,5,31)+v,date:'24-11-2026',ewes:dayEwes({t:u}).concat([ewe(Object.assign({},EA_DAY,{x:-.4,z:5.6,yaw:2.4,t:u,blood:.9}))]),blob:null,noBroom:0});
  const k=ez(v,.75,2.4);const P=walkAt([[-2.95,.9],[-2.3,2.4],[-1.2,4.4],[0,5.6]],k,FARM,{});if(v>.6)rs.people.push(youFig(P,FARM));return rs}
// lo vio bajar: 27-11, 02:51; ya está en el suelo: cruza por la izquierda, rodea a la primera oveja y se pone a beber
const LV_PATH=[[-2.75,1.9],[-2.25,4.2],[-1.95,6.65],[-1.2,7.2],[-.5,6.95]];
function loviState(u){const rs=sBase({t:u,clock:hms(2,51,12)+u,date:'27-11-2026',blob:{a:0}});const flow=ez(u,4.9,6.4);rs.ewes=nightEwes({t:u,B:{},A:{blood:.3+.5*flow,flow,biteTop:1}});
  const k=ez(u,0,4.85);if(u<4.85){const P=vampPath(LV_PATH,k);rs.vamp=vamp({x:P.x,z:P.z,yaw:P.yaw,ph:P.dist/.7*TAU,t:u,front:u>1.9&&u<2.6?1:0})}else rs.vamp=feedAt(A_T(),u,{yaw:PI});return rs}
// murió: 01-12, 08:20, la primera oveja tirada en un charco negro; las otras apelotonadas al fondo. Al día siguiente, de noche, bebe de otra
const MU_CUT=1.62;
const EA_DEAD={x:.25,z:4.35,yaw:1.95,seed:1,pose:'dead',blood:1,tag:1};
const HUDDLE=[{x:-2.35,z:8.35,yaw:2.6},{x:-1.6,z:8.75,yaw:2.9},{x:-2.95,z:7.55,yaw:2.3},{x:-1.05,z:8.1,yaw:-2.8},{x:-2.55,z:9.1,yaw:2.9},{x:-1.9,z:7.6,yaw:2.5},{x:-.6,z:8.9,yaw:-2.6}];
function murioState(u){if(u<MU_CUT){const rs=sBase({mode:'d',t:u,clock:hms(8,20,44)+u,date:'01-12-2026',blob:{a:1},gate:.35});rs.ewes=HUDDLE.map((h,i)=>ewe(Object.assign({pose:'stand',seed:10+i,t:u},h))).concat([ewe(Object.assign({},EA_DEAD,{t:0}))]);
    const G=eweGeo(ewe(EA_DEAD));rs.pools.push({x:G.T[0]+.15,z:G.T[2]+.05,r:.62,seed:7.7},{x:G.Bc[0]-.1,z:G.Bc[2]+.25,r:.3,seed:8.8,a:.7});
    const P=stand(-.55,3.35,yawTo2([-.55,3.35],[G.Bc[0],G.Bc[2]]),FARM,{hunch:.2,hp:.35});P.hands=[vC([-.55,0,3.35],[0,1,0],1.58,[1,0,0],-.05,[0,0,1],.1),[-.42,.86,3.42]];P.elb=[[-1,.4,0],[.4,-.6,.3]];lookAtP(P,G.T,FARM,1);rs.people.push(youFig(P,FARM));return rs}
  const v=u-MU_CUT,rs=sBase({t:u,clock:hms(3,20,42)+v,date:'02-12-2026',blob:{a:0}});const flow=ez(v,.1,2.6);rs.ewes=nightEwes({t:u,B:{blood:.2+.4*flow,flow,biteTop:1}});rs.vamp=feedAt(B_T(),u);rs.pools.push({x:B_T()[0]+.02,z:B_T()[2]-.05,r:.16,grow:flow,seed:4.4});return rs}
// la mancha: ayer, 10:18, de día. Zoom a la esquina; antes, la mancha en otras tomas
const MA_FL=[1.42,1.8,2.18,2.56];
const EB_DAY={x:1.15,z:5.65,yaw:2.7,seed:2,tag:1,pose:'stand',blood:.85};
function manchaState(u){const rs=sBase({mode:'d',t:u,clock:hms(10,18,2)+u,date:'11-12-2026',ewes:dayEwes({t:u}).slice(0,5).concat([ewe(Object.assign({},EB_DAY,{t:u}))]),blob:{a:1}});return rs}
// limpiar: ayer, 10:31. Con la escoba desde abajo: las cerdas barren el cristal; la mancha sigue ahí; él la mira, se queda quieto, suelta la escoba y se va
const LI={sweep:[.25,1.3],look:1.55,shift:2.35,drop:2.75,back:[2.75,4.05],run:[3.95,4.65]};
const LI_POS=[-2.45,1.75];
function limpiarState(u){const rs=sBase({mode:'d',t:u,clock:hms(10,31,6)+u,date:'11-12-2026',ewes:dayEwes({t:u}).slice(0,5).concat([ewe(Object.assign({},EB_DAY,{t:u}))]),blob:{a:1,shift:ez(u,LI.shift,LI.shift+.3)*(1-ez(u,LI.shift+.6,LI.shift+1.2)),claw:ez(u,LI.shift,LI.shift+.25)},noBroom:1});
  const camG=[CAMP.x,0,CAMP.z];let pos=LI_POS.slice(),yaw=yawTo2(LI_POS,[CAMP.x,CAMP.z]);
  if(u>LI.back[0]){const k=ez(u,LI.back[0],LI.back[1]);pos=[lerp(LI_POS[0],-.9,k),lerp(LI_POS[1],4.1,k)]}
  if(u>LI.run[0]){const k=ez(u,LI.run[0],LI.run[1]);pos=[lerp(-.9,1.6,k),lerp(4.1,6.9,k)];yaw=lerpAng(yaw,yawTo2([-.9,4.1],[3.2,7.6]),ez(u,LI.run[0],LI.run[0]+.3))}
  const raise=u<LI.drop?1-ez(u,LI.sweep[1],LI.look):0;const P=u>LI.run[0]+.2?walkAt([[-.9,4.1],[3.2,7.6]],ez(u,LI.run[0],LI.run[1]+.8)*.6,FARM,{}):stand(pos[0],pos[1],yaw,FARM,{hunch:.02,hp:-.1,pitch:-.05});
  const top=vC(BLOB_A(),[0,1,0],-.55,[1,0,0],.2),bt=[pos[0],1.45,pos[1]];
  if(u<LI.drop){const hi=vM(vC(bt,[0,1,0],-.45),vC(bt,[0,1,0],.25),raise),dir=vN(vS(top,hi));P.hands=[vC(hi,dir,.0),vC(hi,dir,-.45)];P.elb=[[-.6,-.4,.3],[.6,-.4,.3]]}
  if(u<LI.run[0])lookAtP(P,u>LI.look?BLOB_A():top,FARM,1);rs.people.push(youFig(P,FARM));
  rs.extra=(Q,lit,env)=>{if(u<LI.drop){const hi=P.hands[0],dir=vN(vS(top,hi)),tip=vC(hi,dir,lerp(.7,1.25,raise));Q.push({p:[hi,tip,vA(hi,[.01,0,0])],c:[0,0,0],a:0,bias:.8,nocull:1,f:(g,K)=>tool(g,K,vC(hi,dir,-.5),tip,'stick',env)})}
    else{const a=[pos[0]+.3,.03,pos[1]-.4],b=[pos[0]-.6,.05,pos[1]-.9];Q.push({p:[a,b,vA(a,[0,.1,0])],c:[0,0,0],a:0,bias:.5,f:(g,K)=>tool(g,K,b,a,'broom',env)})}};
  return rs}
// el barrido de la escoba sobre el cristal (en primerísimo plano, desenfocado) y la cámara que se mueve con el golpe
function sweepAfter(x,v){const k=seg01(v,LI.sweep[0],LI.sweep[1]);if(k<=0||k>=1)return;const cx=lerp(-200,W+260,ease(k)),cy=lerp(1500,500,k);x.save();x.filter='blur(26px)';x.translate(cx,cy);x.rotate(-.5);
  for(let i=0;i<40;i++){const a=hash(i*3.1)-.5;x.strokeStyle=`rgba(${60+hash(i)*80|0},${60+hash(i)*80|0},${60+hash(i)*80|0},.55)`;x.lineWidth=18+hash(i*2)*20;x.beginPath();x.moveTo(a*500,-900);x.lineTo(a*520+(hash(i*5)-.5)*80,700);x.stroke()}x.restore()}
// el calor: anoche, 02:58 (antes de bajar): zoom a la mancha, que brilla con el infrarrojo; dentro, se abre un ojo
const CL_CUT=2.35;
function calorState(u){const v=u-CL_CUT;const rs=sBase({t:u,clock:hms(2,58,14)+v,date:'12-12-2026',ewes:nightEwes({t:u,B:{blood:.6}}),blob:{a:1,eye:ez(v,2.1,2.5),shift:.15*Math.sin(v*1.1)}});return rs}
// ahora (en directo): la esquina vacía. Y al final: vuelve la mancha y baja la cara boca abajo delante del objetivo
const L13={back:3.15,face:[4.3,5.5],eyes:5.35,mouth:6.0,lick:[6.45,7.15],wing:[7.3,7.8],end:8.1,title:9.1};
function ahoraState(u,last){const v=last?u+(LT(13)-LT(12)):u;const rs=sBase({t:v,clock:hms(23,51,20)+v,date:'12-12-2026',ewes:nightEwes({t:v,B:{blood:.65}}),blob:{a:0},live:1});
  if(last){rs.blob={a:ez(u,L13.back,L13.back+.9),shift:ez(u,L13.back,L13.back+.6)};rs.face=u>L13.face[0]?{k:ez(u,L13.face[0],L13.face[1]),eyes:ez(u,L13.eyes,L13.eyes+.25),mouth:ez(u,L13.mouth,L13.mouth+.35),lick:seg01(u,L13.lick[0],L13.lick[1]),wing:seg01(u,L13.wing[0],L13.wing[1]),t:u}:null}
  return rs}
// ---------- los planos ----------
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const CORNER_Z=(z)=>[[0,1,AIM0]];
const SC={
  hook:(g,t)=>{const u=t-LT(0);sShot(g,t,'hook',hookState,[[0,1,AIM0],[4.4,1,AIM0],[5.5,2.5,vC(B_T(),[0,1,0],.12)],[7.6,2.7,vC(B_T(),[0,1,0],.12)]],u)},
  empezo:(g,t)=>{const u=t-LT(1);sShot(g,t,'emp',empezoState,[[0,1,AIM0],[2.5,1,AIM0],[3.7,2.3,vC(eweGeo(ewe(EA_DAY)).T,[0,1,0],.05)],[6,2.45,vC(eweGeo(ewe(EA_DAY)).T,[0,1,0],.05)]],u)},
  vet:(g,t)=>insOr(typeof vetShot!=='undefined'&&vetShot,g,t),
  real1:(g,t)=>insOr(typeof plate1Shot!=='undefined'&&plate1Shot,g,t),real2:(g,t)=>insOr(typeof plate2Shot!=='undefined'&&plate2Shot,g,t),
  brasil:(g,t)=>insOr(typeof newsShot!=='undefined'&&newsShot,g,t),
  camara:(g,t)=>{const u=t-LT(6);if(u<CA_CUT){insOr(typeof mapShot!=='undefined'&&mapShot,g,t);return}sShot(g,t,'cam',camaraState,[[CA_CUT,1,AIM0],[6,1,AIM0]],u,{shake:v=>{const k=v-CA_CUT;return k<1.0?26*(1-k):0},after:(x,v)=>handAfter(x,v-CA_CUT)})},
  lovi:(g,t)=>{const u=t-LT(7);sShot(g,t,'lovi',loviState,[[0,1,AIM0],[1.5,1,AIM0],[2.4,2.0,[-2.2,.35,4.4]],[3.6,1.9,[-2.0,.35,5.8]],[5.2,2.2,vC(A_T(),[0,1,0],.15)],[6.5,2.3,vC(A_T(),[0,1,0],.15)]],u)},
  murio:(g,t)=>{const u=t-LT(8);if(u<MU_CUT)sShot(g,t,'mu0',murioState,[[0,1.15,[.3,.2,4.6]],[MU_CUT,1.25,[.3,.2,4.6]]],u);else sShot(g,t,'mu1',murioState,[[MU_CUT,2.2,vC(B_T(),[0,1,0],.15)],[5,2.35,vC(B_T(),[0,1,0],.15)]],u)},
  mancha:(g,t)=>{const u=t-LT(9);const fi=MA_FL.findIndex((a,i)=>u>=a&&u<(MA_FL[i+1]??a+.38));if(fi>=0&&fi<3){const at=BLOB_A();
      if(fi===0)sShot(g,t,'mf0',v=>hookState(.3),[[MA_FL[0],1.7,at],[MA_FL[1],1.75,at]],u);else if(fi===1)sShot(g,t,'mf1',v=>empezoState(1),[[MA_FL[1],1.7,at],[MA_FL[2],1.75,at]],u);else sShot(g,t,'mf2',v=>murioState(.5),[[MA_FL[2],1.7,at],[MA_FL[3],1.75,at]],u);return}
    sShot(g,t,'man',manchaState,[[0,1,AIM0],[.35,1,AIM0],[1.35,1.75,BLOB_A()],[MA_FL[3],1.75,BLOB_A()],[3.4,1.9,BLOB_A()],[6.5,2.0,BLOB_A()]],u)},
  limpiar:(g,t)=>{const u=t-LT(10);sShot(g,t,'lim',limpiarState,[[0,1,AIM0],[5,1,AIM0]],u,{shake:v=>v>LI.sweep[0]&&v<LI.sweep[1]+.2?30*pulse(v,LI.sweep[0],LI.sweep[1]+.2):0,after:(x,v)=>sweepAfter(x,v)})},
  calor:(g,t)=>{const u=t-LT(11);if(u<CL_CUT){insOr(typeof plate3Shot!=='undefined'&&plate3Shot,g,t);return}sShot(g,t,'cal',calorState,[[CL_CUT,1.2,BLOB_A()],[CL_CUT+1.6,1.85,BLOB_A()],[7.2,2.15,BLOB_A()]],u)},
  ahora:(g,t)=>{const u=t-LT(12);sShot(g,t,'aho',u2=>ahoraState(u2,0),[[0,1,AIM0],[4.1,1,AIM0],[6.9,1.45,BLOB_A()]],u,{live:1})},
  last:(g,t)=>{const u=t-LT(13);if(u>=L13.title){titleCard(g,t,u-L13.title);return}if(u>=L13.end){snowV(g,t,1);return}
    sShot(g,t,'last',u2=>ahoraState(u2,1),[[0,1.45,BLOB_A()],[2.2,1,AIM0],[8.2,1,AIM0]],u,{live:1,post:(x,K,rs)=>{if(rs.face)faceDraw(x,K,rs.face)}})}};
// la mano que suelta la cámara (en primer plano, abajo a la izquierda) después de ponerla
function handAfter(x,v){if(v>1.0||v<0)return;const k=ez(v,0,.9);x.save();x.filter='blur(22px)';x.fillStyle='rgba(40,38,36,.92)';x.translate(lerp(160,-260,k),lerp(1500,2150,k));x.rotate(.5);x.beginPath();x.ellipse(0,0,260,420,0,0,7);x.fill();x.fillRect(-160,200,320,700);x.restore()}
window.COVER_AT=LT(13)+6.4;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13].map(LT).concat([LT(6)+CA_CUT,LT(8)+MU_CUT,...MA_FL.map(a=>LT(9)+a),LT(11)+CL_CUT,LT(13)+L13.end]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(13)+L13.end;
