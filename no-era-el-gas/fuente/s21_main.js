// ================== QUÉ PASA EN CADA MOMENTO ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const pulse=(u,a,b)=>Math.max(0,Math.sin(PI*seg01(u,a,b)));
// ella: bajita, el pelo blanco y corto, una bata oscura hasta media pierna, zapatillas
const VIEJA={s:.9,skin:[226,214,204],top:[52,48,56],gown:[52,48,56],pants:[198,184,174],shoe:[86,68,62],hair:'#cdc9c3',hair2:'#e2dfda',sleeve:'long',kind:'civ',thin:.86,hairF:.03,hairU:.06,hairR:1.0};
const TEC=Object.assign({},YO,{top:[62,84,118],pants:[48,54,68],hair:'#3a2c22'});
const WIDE=[-.45,.85,2.85],P_BED=[-.75,.65,2.55],P_FACE0=vA(HEAD0,[0,.02,0]),P_BOIL=[BOIL.xc,1.9,4.2],P_PIPE=[BOIL.xc,2.2,4.24],P_FLOOR_DET=[-1.36,.6,3.26];
const SAT_AT=[-.42,.62,2.22];                // donde se sienta ella (el borde de la cama, de cara a la cámara)
// ---------- el estado base y el plano ----------
function sBase(o){return Object.assign({ir:1,t:0,clock:0,people:[],boiler:'new',det:{where:'wall',on:1,ppm:0},sleep:null,pipeOff:0},o)}
function world3DS(x,rs,o){if(window.DBGZ){o=Object.assign({},o,{zoom:DBGZ.z,at:DBGZ.at})}const env=studioEnv(rs),lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.45);const Q=studioWorld(rs,env);
  sleeperItem(Q,rs,lit,env);(rs.people||[]).forEach(f=>figPush20(Q,Object.assign({t:rs.t},f),lit,env));if(rs.extra)rs.extra(Q,lit,env);
  const cam=o.cam||CAMW,K=cam3((o.zoom||1)>1.001?zoomCam(cam,o.at,o.zoom):cam);
  rcx.setTransform(1,0,0,1,0,0);rcx.fillStyle='#000';rcx.fillRect(0,0,W,H);drawWorld(rcx,K,Q,env);if(o.post)o.post(rcx,K,rs);return K}
function sShot(g,t,key,st,zl,u,o={}){const off=t-u;heldShot(g,t,key,(x,th)=>{const v=Math.max(zl[0][0],th-off),rs=st(v);world3DS(x,rs,Object.assign(zat(zl,v),{post:o.post}));wifiCam(x,RC,th,Object.assign({ir:rs.ir},o.grade?o.grade(v,rs):{}))});
  const rs=st(tl(t)-off),z=mixAt(zl.map(([a,z])=>[a,z]),u);SHOT={kind:'wifi',date:rs.date||'11-12-2026',sec:rs.clock,ir:rs.ir,zoom:z,live:o.live,ff:rs.ff??o.ff,alerts:o.alerts};return rs}
// ---------- las figuras ----------
const herFig=(P,rs,o={})=>Object.assign({pose:P,cfg:VIEJA,lk:rs.ir?1.2:1,f:Object.assign({glow:rs.ir?1:0,old:1},o.f||{}),bias:o.bias??.3},o.fig||{});
function herStand(x,z,yaw,o={}){const P=stand(x,z,yaw,VIEJA,Object.assign({hunch:.12,hp:.28},o));return P}
function herSit(rs,o={}){const P=sitP(SAT_AT[0],SAT_AT[2],PI,VIEJA,{py:.6,pitch:-.05,hunch:.16,hp:.22});return Object.assign(P,o)}
const youFig=(P,cfg,o={})=>Object.assign({pose:P,cfg,f:Object.assign({lid:1},o.f||{}),bias:o.bias??.3},o.fig||{});
function headHold(P,cfg,k=1){const J=skJoints(toP(P),cfg);const h=J.head,{R,U,F}=J.hf;if(k<=0)return P;P.hands=[vM(P.hands?P.hands[0]:vC(J.pel,R,-.2),vC(h,R,-.1,F,.02,U,.03),k),vM(P.hands?P.hands[1]:vC(J.pel,R,.2),vC(h,R,.1,F,.02,U,.03),k)];P.elb=[vC([0,0,0],R,-1,F,.5,[0,1,0],-.3),vC([0,0,0],R,1,F,.5,[0,1,0],-.3)];return P}
function youSitEdge(x,cfg,o={}){const P=sitP(x,2.22,PI,cfg,Object.assign({py:.6,pitch:.05,hunch:.25,hp:.5},o));return P}
const YONS=Object.assign({},YON,{hairMinU:.05});
const sleepS=(o={})=>Object.assign({head:HEAD0,F:[0,.8,-.6],f:{lid:0},cfg:YONS},o);
// ================== LAS ESCENAS ==================
// gancho: anoche, 03:05 (antes de que ella desenchufe nada). Ella de pie junto a la cama, él dormido, el detector marca 0.
const HER_HOOK=[-.86,3.5];
function hookState(u){const rs=sBase({ir:1,t:u,clock:hms(3,5,20)+u,date:'11-12-2026',sleep:sleepS()});const P=herStand(HER_HOOK[0],HER_HOOK[1],PI-.35);
  const lk=ez(u,7.6,8.3);lookAtP(P,HEAD0,VIEJA,1);if(lk>0)lookAtP(P,CAMWP,VIEJA,lk);P.hunch=.14+.02*Math.sin(u*.8);rs.people.push(herFig(P,rs,{f:{look:lk>.5?CAMWP:HEAD0}}));return rs}
// la cámara: el 2 de noviembre la pone él (se baja de la silla y se va a la cama); esa noche, en la tarjeta, una sombra al fondo
const CHAIR_C=[1.02,.92,PI*.8];
function camState(u){if(u<3.5){const rs=sBase({ir:0,sun:.75,amb:.32,t:u,clock:hms(17,42,8)+u,date:'02-11-2026',boiler:'old',det:{where:'none'},chairC:CHAIR_C});
    const k=ez(u,.2,2.6);const P=walkAt([[1.0,.95],[.45,1.5],[-.2,1.8],[-.62,1.9]],k,YO,{step:.42});if(u>2.5){const S=youSitEdge(-.62,YO);const kk=ez(u,2.6,3.3);Object.assign(P,pmix(P,S,kk))}
    rs.people.push(youFig(P,YO,{f:{look:u>2.9?[-.4,.7,1.6]:null}}));return rs}
  const v=u-3.5;const rs=sBase({ir:1,t:u,clock:hms(2,41,0)+v*16,date:'03-11-2026',boiler:'old',det:{where:'none'},sleep:sleepS({F:[0,.9,.4]}),ff:16});
  const P=herStand(1.42,3.55,PI-.2,{hunch:.2,hp:.4});rs.people.push(herFig(P,rs,{f:{look:HEAD0},fig:{lk:.3}}));return rs}
// el dolor: una mañana (cabeza entre las manos) y la noche que abre los ojos y la ve
function dolorState(u){if(u<2.9){const rs=sBase({ir:0,sun:.85,amb:.3,t:u,clock:hms(8,41,30)+u,date:'20-11-2026',boiler:'old',det:{where:'none'}});const P=youSitEdge(-.7,YON);P.hp=.55+.05*Math.sin(u*2.2);headHold(P,YON,1);rs.people.push(youFig(P,YON,{f:{lid:.3}}));return rs}
  const v=u-2.9;const lid=ez(v,.6,.9);const lookHer=ez(v,1.3,1.6);const rs=sBase({ir:1,t:u,clock:hms(4,2,11)+v,date:'24-11-2026',boiler:'old',det:{where:'none'},sleep:sleepS({F:vM([.12,.5,-.86],[.05,.8,-.45],ez(v,1.4,2.4)),f:{lid,look:lookHer>.5?[-.86,1.45,3.5]:CAMWP}})});
  const P=herStand(-.86,3.5,PI-.35);lookAtP(P,HEAD0,VIEJA,1);rs.people.push(herFig(P,rs,{f:{look:HEAD0}}));return rs}
// el detector: el 28 de noviembre por la tarde lo enchufa; sube a 187 ppm y pita; el tubo de la caldera vieja, negro de hollín
function detState(u){const ppm=u<2.3?0:lerp(0,187,ez(u,2.3,4.0));const on=u>=1.85,alarm=ppm>50;
  const rs=sBase({ir:0,amb:.12,lamp:1,ceil:1,t:u,clock:hms(19,33,40)+u,date:'28-11-2026',boiler:'old',det:{where:on?'wall':'none',on,ppm,alarm},alarmGlow:alarm?(Math.floor(u*4)%2===0?1:0):0});
  const reach=ez(u,1.1,1.8)*(1-ez(u,2.3,2.9));const P=stand(-1.1,4.06,-PI/2-.25,YO,{pitch:.22*reach+.06,hunch:.1,hp:.3});P.hands=[[-1.0,.95,4.12],vM([-1.12,1.05,3.92],[SX0+.08,1.06,3.79],reach)];P.elb=[[0,-1,0],[0,-.6,.6]];
  const lb=ez(u,4.3,4.9);if(lb>0)lookAtP(P,P_PIPE,YO,lb);else lookAtP(P,DETP,YO,ez(u,.2,.6));rs.people.push(youFig(P,YO));return rs}
// el arreglo: el técnico cambia la caldera (a saltos) y después pasan los días: el detector en 0
function arregloState(u){if(u<3.0){const rs=sBase({ir:0,sun:.8,amb:.3,t:u,clock:hms(10,12,0)+u*16,date:'01-12-2026',boiler:u<1.5?'old':'new',det:{where:'wall',on:1,ppm:0},ff:16});
    const P=stand(BOIL.xc,3.62,0,TEC,{hunch:.05});const up=.5+.5*Math.sin(u*5);P.hands=[[BOIL.xc-.15,1.55+.25*up,4.06],[BOIL.xc+.14,1.75-.2*up,4.06]];P.elb=[[-1,-.3,0],[1,-.3,0]];lookAtP(P,[BOIL.xc,1.7,4.2],TEC,1);rs.people.push(youFig(P,TEC));return rs}
  const v=u-3.0,day=Math.min(9,2+Math.floor(v*2.6));const rs=sBase({ir:0,sun:.8,amb:.3,t:u,clock:hms(12,0,0)+v*3600*4.3,date:pad2(day)+'-12-2026',det:{where:'wall',on:1,ppm:0},ff:64});return rs}
// hoy: 11 de diciembre por la mañana; el detector en el suelo, desenchufado (y el tubo suelto, aunque él no lo ha visto)
function hoyState(u){const rs=sBase({ir:0,sun:.85,amb:.3,t:u,clock:hms(8,52,3)+u,date:'11-12-2026',det:{where:'floor'},pipeOff:1});const P=youSitEdge(-.7,YON);P.hp=.55+.05*Math.sin(u*2);headHold(P,YON,1);rs.people.push(youFig(P,YON,{f:{lid:.3}}));return rs}
// la tarjeta: la noche del 4 de noviembre: ella da la vuelta a la cama despacio; la cámara no avisa
function tarjetaState(u){const rs=sBase({ir:1,t:u,clock:hms(3,21,40)+u,date:'04-11-2026',boiler:'old',det:{where:'none'},sleep:sleepS({F:[0,.85,-.5]})});
  const k=ez(u,.2,4.6);const P=walkAt([[.75,3.5],[.1,3.5],[-.6,3.45]],k,VIEJA,{slow:1,pitch:.08,step:.3,set:{hunch:.18,hp:.32}});lookAtP(P,HEAD0,VIEJA,.8);rs.people.push(herFig(P,rs,{f:{look:HEAD0}}));return rs}
// todas las noches (cada vez más cerca); también después de cambiar la caldera
const NIGHTS=[['06-11-2026',hms(2,58,0),[1.05,3.5,PI-.15],0],['13-11-2026',hms(3,40,0),[.3,3.4,PI-.1],0],['20-11-2026',hms(2,17,0),[-.35,3.38,PI-.3],0],
  ['27-11-2026',hms(4,5,0),[-.82,3.32,PI-.45],.1],['03-12-2026',hms(3,2,0),[-1.06,3.18,PI-.6],.35],['09-12-2026',hms(3,33,0),[-1.0,1.86,.75],.45]];
function nochesState(u){const n=clamp(Math.floor(u/.74),0,NIGHTS.length-1);const [date,c0,[x,z,yaw],bend]=NIGHTS[n];const v=u-n*.74;
  const rs=sBase({ir:1,t:u,clock:c0+v*16,date,boiler:n<4?'old':'new',det:{where:n<4?'none':'wall',on:1,ppm:0},sleep:sleepS({F:[0,.9,n===5?-.3:.4]}),ff:16});
  const P=herStand(x,z,yaw,{pitch:bend,hunch:.15+bend*.3,hp:.3+bend*.4});lookAtP(P,HEAD0,VIEJA,.9);rs.people.push(herFig(P,rs,{f:{look:HEAD0}}));return rs}
// el giro: ella inclinada sobre él; levanta la vista a la cámara
function giroState(u){const rs=sBase({ir:1,t:u,clock:hms(3,34,51)+u,date:'10-12-2026',det:{where:'wall',on:1,ppm:0},sleep:sleepS({F:[0,.9,.3]})});
  const P=herStand(-1.04,3.2,PI-.55,{pitch:.42,hunch:.26,hp:.5});const lk=ez(u,2.7,3.3);lookAtP(P,HEAD0,VIEJA,1);if(lk>0)lookAtP(P,CAMWP,VIEJA,lk);rs.people.push(herFig(P,rs,{f:{look:lk>.5?CAMWP:HEAD0}}));return rs}
// anoche, 03:12: desenchufa el detector, suelta el tubo de la caldera y se sienta en la cama
const A_CUT=[2.3,3.95];
function anocheState(u){const seg=u<A_CUT[0]?0:u<A_CUT[1]?1:2;const base=[hms(3,12,4),hms(3,13,38),hms(3,15,9)][seg],v=u-[0,A_CUT[0],A_CUT[1]][seg];
  const rs=sBase({ir:1,t:u,clock:base+v*4,date:'11-12-2026',sleep:sleepS({F:[0,.9,-.2]}),ff:4});let P;
  if(seg===0){const pull=ez(v,.9,1.5);rs.det={where:v<1.8?'wall':'floor',on:v<1.45,ppm:0};P=stand(-1.2,3.88,-PI/2+.2,VIEJA,{pitch:.3+.25*pull,hunch:.2,hp:.45});P.hands=[[-1.12,.8,4.0],vM([-1.3,1.0,3.8],[SX0+.08,1.06,3.77],ez(v,.5,1.0)*(1-ez(v,1.5,2.0)))];P.elb=[[0,-1,0],[0,-.5,.7]];lookAtP(P,DETP,VIEJA,1)}
  else if(seg===1){rs.det={where:'floor'};rs.pipeOff=ez(v,.7,1.3);P=stand(BOIL.xc+.02,3.7,0,VIEJA,{hunch:.05,hp:-.25});const k=ez(v,.1,.6);P.hands=[vM([BOIL.xc-.2,1.2,3.8],[BOIL.xc-.06,2.12+.05*rs.pipeOff,4.2],k),vM([BOIL.xc+.2,1.2,3.8],[BOIL.xc+.1,2.12+.04*rs.pipeOff,4.18],k)];P.elb=[[-1,-.4,-.2],[1,-.4,-.2]];lookAtP(P,P_PIPE,VIEJA,1)}
  else{rs.det={where:'floor'};rs.pipeOff=1;P=herSit(rs);lookAtP(P,HEAD0,VIEJA,.9)}
  rs.people.push(herFig(P,rs,{f:{look:seg===2?HEAD0:null}}));return rs}
// ahora (en directo, de día): él acostado sin poder levantarse, ella sentada en el borde de la cama mirándolo; al final mira a la cámara
const L14_TURN=[4.3,5.1],L14_END=6.6,L14_TITLE=6.85;
function ahoraState(u,last){const rs=sBase({ir:0,sun:.85,amb:.3,t:u,clock:hms(9,41,12)+u+(last?LT(14)-LT(13):0),date:'11-12-2026',det:{where:'floor'},pipeOff:1,sleep:sleepS({F:[0,.75,-.66],f:{lid:.75,look:CAMWP}})});
  const P=herSit(rs);const lk=last?ez(u,L14_TURN[0],L14_TURN[1]):0;lookAtP(P,HEAD0,VIEJA,.9*(1-lk));if(lk>0)lookAtP(P,CAMWP,VIEJA,lk);rs.people.push(herFig(P,rs,{f:{look:lk>.5?CAMWP:HEAD0}}));return rs}
// ---------- los planos ----------
const herHead=(st,u)=>{const rs=st(u),p=rs.people[0];if(!p)return WIDE;return skJoints(toP(p.pose),p.cfg).head};
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const HOOK_FACE=herHead(hookState,6),GIRO_FACE=herHead(giroState,1),SIT_FACE=herHead(u=>ahoraState(u,1),6);
const SC={
  hook:(g,t)=>{const u=t-LT(0);sShot(g,t,'hook',hookState,[[0,1.75,[-.95,1.0,3.0]],[2.3,1.95,[-.95,1.05,3.05]],[3.3,8.6,DETP],[5.9,9.4,DETP],[6.8,3.4,vA(HOOK_FACE,[0,.1,0])],[9.2,4.4,vA(HOOK_FACE,[0,.1,0])]],u)},
  real1:(g,t)=>insOr(typeof letterShot!=='undefined'&&letterShot,g,t),real2:(g,t)=>insOr(typeof houseShot!=='undefined'&&houseShot,g,t),
  setup:(g,t)=>insOr(typeof listingShot!=='undefined'&&listingShot,g,t),
  cam:(g,t)=>{const u=t-LT(4);if(u<3.5)sShot(g,t,'cam',camState,[[0,1,WIDE],[3.5,1.1,WIDE]],u);else sShot(g,t,'cam2',camState,[[3.5,1.15,WIDE],[6.5,1.3,[.2,1.2,3.4]]],u,{alerts:0})},
  dolor:(g,t)=>{const u=t-LT(5);if(u<2.9)sShot(g,t,'dolor',dolorState,[[0,1.6,[-.7,1.1,2.2]],[2.9,1.8,[-.7,1.15,2.2]]],u);else sShot(g,t,'dolor2',dolorState,[[2.9,4.9,P_FACE0],[4.6,4.5,P_FACE0],[5.6,2.2,[-1.05,1.0,3.0]],[7.4,2.6,[-1.0,1.15,3.2]]],u)},
  detector:(g,t)=>{const u=t-LT(6);sShot(g,t,'det',detState,[[0,1.8,[-1.2,1.1,3.7]],[1.2,6.2,DETP],[3.9,6.8,DETP],[4.9,3.2,P_PIPE],[7.4,3.8,P_PIPE]],u)},
  arreglo:(g,t)=>{const u=t-LT(7);if(u<3.0)sShot(g,t,'arr',arregloState,[[0,1.9,P_BOIL],[3.0,2.1,P_BOIL]],u);else sShot(g,t,'arr2',arregloState,[[3.0,5.5,DETP],[6.9,6.4,DETP]],u)},
  hoy:(g,t)=>{const u=t-LT(8);sShot(g,t,'hoy',hoyState,[[0,1,WIDE],[3.5,1.1,WIDE],[4.5,4.2,P_FLOOR_DET],[6.5,4.8,P_FLOOR_DET]],u)},
  tarjeta:(g,t)=>{const u=t-LT(9);sShot(g,t,'tar',tarjetaState,[[0,1.5,[-.1,1.0,3.1]],[5.6,1.8,[-.4,1.0,3.1]]],u,{alerts:0})},
  noches:(g,t)=>{const u=t-LT(10);sShot(g,t,'noc',nochesState,[[0,1.3,[-.2,.95,3.0]],[5.4,1.45,[-.4,.95,2.9]]],u)},
  giro:(g,t)=>{const u=t-LT(11);sShot(g,t,'giro',giroState,[[0,2.4,GIRO_FACE],[2.6,2.8,GIRO_FACE],[3.3,4.6,GIRO_FACE],[4.9,5.0,GIRO_FACE]],u)},
  anoche:(g,t)=>{const u=t-LT(12);if(u<A_CUT[0])sShot(g,t,'an0',anocheState,[[0,2.4,[-1.4,1.0,3.75]],[A_CUT[0],2.7,[-1.4,.95,3.75]]],u);else if(u<A_CUT[1])sShot(g,t,'an1',anocheState,[[A_CUT[0],2.6,[BOIL.xc,1.85,4.0]],[A_CUT[1],2.9,[BOIL.xc,1.9,4.0]]],u);
    else sShot(g,t,'an2',anocheState,[[A_CUT[1],1.5,[-.7,.85,2.5]],[6.9,1.8,[-.6,.85,2.4]]],u)},
  ahora:(g,t)=>{const u=t-LT(13);sShot(g,t,'aho',u2=>ahoraState(u2,0),[[0,1,WIDE],[4.9,1.45,[-.75,.8,2.4]]],u,{live:1})},
  last:(g,t)=>{const u=t-LT(14);if(u>=L14_TITLE){titleCard(g,t,u-L14_TITLE);return}if(u>=L14_END){snowV(g,t,1);return}
    sShot(g,t,'last',u2=>ahoraState(u2,1),[[0,1.45,[-.75,.8,2.4]],[.9,5.0,DETP],[2.8,5.6,DETP],[3.8,1.8,[-.6,.9,2.35]],[5.0,2.6,SIT_FACE],[5.8,5.4,SIT_FACE],[6.6,6.0,SIT_FACE]],u,{live:1})}};
window.COVER_AT=LT(0)+8.6;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT).concat([LT(4)+3.5,LT(5)+2.9,LT(7)+3.0,LT(12)+A_CUT[0],LT(12)+A_CUT[1],LT(14)+L14_END],[0,1,2,3,4,5].map(i=>LT(10)+i*.74));
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(14)+L14_END;
