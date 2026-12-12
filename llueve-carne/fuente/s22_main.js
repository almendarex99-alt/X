// ================== QUÉ PASA EN CADA MOMENTO ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const pulse=(u,a,b)=>Math.max(0,Math.sin(PI*seg01(u,a,b)));
const CAMPO=Object.assign({},YO,{top:[86,98,74],pants:[66,62,58],shoe:[60,48,38],hair:'#2a221c'});   // él: chaqueta verde de campo
const AIM0=[0,1.9,BZ],PILE_A=[.05,.35,BZ-1.3],CLIFF_A=[-1,31,CLZ],DOOR_A=[.25,1.15,BZ-.5],DOOR_A2=[0,1.35,BZ+.2],DOG_A=[1.75,.55,9.35],CHAIN_A=[2.42,.12,9.65],TRAIL_A=[1.15,.35,10.35],EAR_P=[1.0,0,9.05],EAR_A=[1.0,.03,9.05];
// ---------- el estado base y el plano ----------
function sBase(o){return Object.assign({mode:'d',t:0,clock:0,date:'11-12-2026',meat:[],people:[],dog:null,chick:null,doorL:0,doorR:0,wind:1,old:0},o)}
function world3DS(x,rs,o){if(window.DBGZ){o=Object.assign({},o,{zoom:DBGZ.z,at:DBGZ.at})}const env=patioEnv(rs);rs._env=env;const lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.4);
  const Q=patioWorld(rs,env);meatItems(Q,rs,env);vultureItems(Q,rs,env);perchItems(Q,env,rs);dogItem(Q,rs.dog,env);chainItem(Q,rs,env);chickItem(Q,rs.chick,env);
  (rs.people||[]).forEach(f=>figPush20(Q,Object.assign({t:rs.t},f),lit,env));if(rs.extra)rs.extra(Q,lit,env);
  const K=cam3((o.zoom||1)>1.001?zoomCam(CAMP,o.at,o.zoom):CAMP);x.setTransform(1,0,0,1,0,0);skyFill(x,K,rs.mode||'d');drawWorld(x,K,Q,env);if(o.post)o.post(x,K,rs);return K}
function sShot(g,t,key,st,zl,u,o={}){const off=t-u;heldShot(g,t,key,(x,th)=>{const v=Math.max(zl[0][0],th-off),rs=st(v),z=zat(zl,v);world3DS(rcx,rs,Object.assign({},z,{post:o.post}));
    const sh=o.shake?o.shake(v):0;x.save();if(sh)x.translate((hash(th*7.1)-.5)*sh,(hash(th*3.3)-.5)*sh);patioCam(x,RC,th,Object.assign({mode:rs.mode,pix:z.zoom>5?1+(z.zoom-5)*.05:1},o.grade?o.grade(v,rs):{}));x.restore();if(o.after)o.after(x,v,rs,th)});
  const rs=st(Math.max(zl[0][0],tl(t)-off)),z=mixAt(zl.map(([a,z])=>[a,z]),u);SHOT={kind:'cam',date:rs.date,sec:rs.clock,zoom:z,live:o.live,ff:rs.ff};return rs}
const youFig=(P,cfg,o={})=>Object.assign({pose:P,cfg,f:Object.assign({lid:1},o.f||{}),bias:o.bias??.3},o.fig||{});
// ---------- el perro ----------
const DOG_LIE=[2.15,9.3],DOG_BARK=[1.9,9.02];
const yawTo2=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]);
function dogLie(u){return {x:DOG_LIE[0],z:DOG_LIE[1],yaw:-PI*.62,low:1,head:-.3+.25*Math.sin(u*.7),t:u}}
function dogBark(u,o={}){return Object.assign({x:DOG_BARK[0]+.03*Math.sin(u*3),z:DOG_BARK[1],yaw:yawTo2(DOG_BARK,[0,BZ]),low:.15,bark:1,head:.25,t:u,tailDown:1},o)}
// se esconde en la caseta: se levanta, va hacia la boca y se mete
function dogHide(u,u0,from,o={}){const k1=ez(u,u0,u0+.35),k2=ez(u,u0+.3,u0+1.0);if(u>u0+1.15)return {inside:1,glint:o.glint||0,t:u};
  const mouth=[KEN.x0-.25,(KEN.z0+KEN.z1)/2];const x=lerp(from.x,mouth[0],k2),z=lerp(from.z,mouth[1],k2),yaw=lerpAng(from.yaw,PI/2,ez(u,u0+.25,u0+.6));
  return Object.assign({},from,{x,z,yaw,low:lerp(from.low||0,.35,k1),bark:0,head:-.2,t:u,tailDown:1})}
// ---------- la cría ----------
function chickAt(o){return Object.assign({x:0,z:12.4,yaw:PI,rise:1,np:.8,nlen:1.1,hp:-.15,jaw:0,s:1.3,bias:.3},o)}
// ================== LAS ESCENAS ==================
// gancho: ayer, 12:47, de día. Empieza a caer carne delante del pajar, en las sábanas, en el coche; el perro se esconde; un trozo da en la cámara
const HOOK_MEAT=(()=>{const M=mkChunks(11,30,{t0:3.05,t1:6.2,R:1.35});M.push({x:.12,z:9.62,y0:0,tl:2.92,s:.24,seed:5.5,k:'m'},{x:-.45,z:9.9,y0:0,tl:3.18,s:.2,seed:6.6,k:'l'});
  const sx=(i,a)=>lerp(SHEETS[i].x0,SHEETS[i].x1,a);M.push({x:sx(0,.3),z:LINE.z-.1,y0:0,tl:3.62,s:.15,seed:21.1,k:'m',hit:{y:1.55,i:0,a:.3,b:.35,z:LINE.z}},{x:sx(1,.15),z:LINE.z-.1,y0:0,tl:4.3,s:.13,seed:23.3,k:'l',hit:{y:1.75,i:1,a:.15,b:.18,z:LINE.z}},
    {x:sx(0,.7),z:LINE.z-.1,y0:0,tl:5.2,s:.12,seed:25.5,k:'m',hit:{y:1.35,i:0,a:.7,b:.5,z:LINE.z}});
  M.push({x:-2.7,z:6.3,y0:1.43,tl:4.05,s:.16,seed:31.1,k:'m',surf:'car'},{x:2.95,z:9.9,y0:1.17,tl:3.78,s:.13,seed:33.3,k:'g',surf:'ken'},{x:.9,z:4.3,y0:0,tl:5.55,s:.2,seed:41.1,k:'l'},{x:-.7,z:3.5,y0:0,tl:6.05,s:.17,seed:43.3,k:'g'});return M})();
const HOOK_HIT=6.42;
function hookState(u){const rs=sBase({t:u,clock:hms(12,47,3)+u,date:'11-12-2026',meat:HOOK_MEAT,old:22,chain:{}});
  rs.dog=u<3.0?dogLie(u):dogHide(u,3.0,dogLie(3.0));return rs}
function hookAfter(x,v){if(v>=HOOK_HIT-.16&&v<HOOK_HIT){const k=(v-(HOOK_HIT-.16))/.16,cy=lerp(-300,H*.42,k),r=lerp(120,520,k);x.save();x.filter='blur(10px)';x.fillStyle='rgb(120,14,18)';x.beginPath();x.ellipse(W*.6,cy,r,r*1.3,0,0,TAU);x.fill();x.restore()}
  if(v>=HOOK_HIT)lensBlood(x,clamp((v-HOOK_HIT)/1.1),7)}
// setup: el 14 de noviembre; el cortado de los buitres y él recogiendo la carne con la pala
const SETUP_MEAT=mkChunks(31,14,{R:1.2});
const YO_SH=[-.95,9.05];
function setupState(u){const rs=sBase({t:u,clock:hms(11,24,40)+u,date:'14-11-2026',meat:SETUP_MEAT,old:12,dog:dogLie(u),chain:{}});const yaw=yawTo2(YO_SH,[PILE[0],PILE[2]]);
  rs.extra=(Q,lit,env)=>{const ph=u*3.4,c=Math.sin(ph),lift=Math.max(0,Math.cos(ph)),f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)];
    const blade=[YO_SH[0]+f[0]*(1.0+.16*c),.04+.3*lift,YO_SH[1]+f[2]*(1.0+.16*c)];const P=stand(YO_SH[0],YO_SH[1],yaw,CAMPO,{hunch:.3+.08*(1-lift),hp:.35,pitch:.16*(1-lift)});
    const back=vC([YO_SH[0],0,YO_SH[1]],f,.08,[0,1,0],.88,r,.2),front=vM(back,blade,.45);P.hands=[front,back];P.elb=[[-.4,-.6,.4],[.3,-1,-.3]];lookAtP(P,blade,CAMPO,.8);
    const J=figPush20(Q,Object.assign({t:u},youFig(P,CAMPO)),lit,env);shovelItem(Q,J,blade,env,lift>.6)};return rs}
// el pajar: tres días distintos, a saltos; la carne siempre delante del portón
const PJ_CUT=[2.0,3.45];
const PJ_DAYS=[{date:'20-11-2026',c0:hms(12,31,10),ff:8,meat:mkChunks(41,13,{t0:.15,t1:1.95,R:1.2}),old:14},{date:'24-11-2026',c0:hms(13,12,44),ff:8,meat:mkChunks(53,12,{t0:2.05,t1:3.4,R:1.2}),old:16},
  {date:'27-11-2026',c0:hms(12,52,6),ff:0,meat:mkChunks(67,16,{R:1.25}).concat(mkChunks(71,5,{t0:3.6,t1:4.5,R:.9})),old:18}];
function pajarState(u){const d=u<PJ_CUT[0]?0:u<PJ_CUT[1]?1:2,D=PJ_DAYS[d],v=u-[0,PJ_CUT[0],PJ_CUT[1]][d],sp=D.ff||1;
  const rs=sBase({t:u,clock:D.c0+v*sp,date:D.date,meat:D.meat,old:D.old,ff:D.ff||null,vt:u*sp,dog:dogLie(u),chain:{},vsh0:d*2});return rs}
// noche: la carne desaparece de noche (tres momentos) y otra noche el perro le ladra al pajar
const NC_CUT=[.5,1.0,1.45];
const NC_MEAT=mkChunks(79,16,{R:1.25});
function nocheState(u){if(u<NC_CUT[2]){const seg=u<NC_CUT[0]?0:u<NC_CUT[1]?1:2,v=u-[0,NC_CUT[0],NC_CUT[1]][seg];const gone=seg===0?0:seg===1?.5:1;
    const meat=NC_MEAT.map((c,i)=>Object.assign({},c,{gone:hash(i*3.3)<gone?-1:null}));
    return sBase({mode:'n',t:u,clock:[hms(23,12,30),hms(2,31,4),hms(5,48,40)][seg]+v*16,date:seg===0?'04-12-2026':'05-12-2026',meat,old:20,ff:16,dog:{inside:1,glint:.7,t:u},chain:{},nv:0})}
  const v=u-NC_CUT[2];return sBase({mode:'n',t:u,clock:hms(2,14,8)+v,date:'07-12-2026',meat:mkChunks(83,15,{R:1.25}),old:22,dog:dogBark(v,{glint:.75}),chain:{},nv:0})}
// la oreja: el martes 8; zoom digital hasta lo que hay entre la carne (luego, la foto que él le hizo)
const ORE_CUT=1.95;
const ORE_MEAT=mkChunks(91,20,{R:1.3}).filter(c=>Math.hypot(c.x-EAR_P[0],c.z-EAR_P[2])>.32).concat([{x:EAR_P[0],z:EAR_P[2],y0:0,tl:-9,s:.06,seed:99.9,k:'e'}]);
function orejaState(u){return sBase({t:u,clock:hms(13,6,12)+u,date:'08-12-2026',meat:ORE_MEAT,old:24,dog:dogLie(u),chain:{}})}
// la puerta: anoche, 03:09:58 → 03:10:00; el perro ladra; la hoja derecha se abre desde dentro; el perro se esconde
const PU_OPEN=[3.95,4.95];
const NIGHT_MEAT=mkChunks(103,18,{R:1.3});
function puertaState(u){const rs=sBase({mode:'n',t:u,clock:hms(3,9,58.2)+u,date:'12-12-2026',meat:NIGHT_MEAT,old:24,chain:{},nv:0,doorR:.55*ez(u,PU_OPEN[0],PU_OPEN[1])});
  rs.dog=u<3.8?dogBark(u,{glint:.75}):dogHide(u,3.8,dogBark(3.8,{glint:.75}),{glint:.8});if(u>4.4&&rs.dog.glint)rs.dog.peek=1;
  rs.chick=u>PU_OPEN[0]+.5?chickAt({x:.6,z:12.6,glint:ez(u,5.3,5.6)*.8,clipX:[0,DX1],np:.5,hp:-.1}):null;return rs}
// el giro: la misma noche, 03:14; el cuello sale por la rendija, coge un trozo y se lo traga mirando arriba
const GI_CHUNK={x:-.3,z:9.9,y0:0,tl:-9,s:.15,seed:111.1,k:'m'};
const GIRO_MEAT=NIGHT_MEAT.concat([GI_CHUNK]);
function giroState(u){const rs=sBase({mode:'n',t:u,clock:hms(3,14,21)+u,date:'12-12-2026',meat:GIRO_MEAT.map(c=>c===GI_CHUNK&&u>1.55?Object.assign({},c,{gone:1.55}):c),old:24,chain:{},nv:0,doorR:.55,dog:{inside:1,glint:.8,peek:1,t:u}});
  const out=ez(u,.75,1.45)*(1-ez(u,2.9,3.8)),up=ez(u,1.6,2.1)*(1-ez(u,2.9,3.4));const base=[.55,0,11.75];
  const reach=vM(vM([.6,1.4,BZ+.4],[.22,.62,9.98],out),[.5,2.05,10.5],up);const C=chickAt({x:base[0],z:base[2],clipX:[0,DX1],reach,glint:.75,lk:.95,jaw:.35*pulse(u,1.2,1.6)+.5*pulse(u,2.0,2.5)+.3*pulse(u,2.5,2.8),gulp:u>2.05&&u<2.9?ez(u,2.05,2.85):-1});
  {const dIn=vN(vS(CAMPP,reach)),dG=vN([-1,-.8,-.1]),dU=vN([-.8,.85,-.25]);C.look=vA(reach,vN(vM(vM(dIn,dG,out),dU,up)))}rs.chick=C;
  if(u>1.55&&u<2.1)rs.extra=(Q,lit,env)=>{const G=chickGeo(C),tip=vC(G.Hc,G.hd,.42,G.hu,-.1);Q.push({p:[tip,vA(tip,[.1,0,0]),vA(tip,[0,.1,0])],c:[0,0,0],a:0,bias:1.2,nocull:1,f:(g,K)=>drawChunk(g,K,GI_CHUNK,vA(tip,[0,-.12,0]),clamp(lightAt(env,...tip),.05,1.2),0)})};return rs}
// hoy: 10:02, de día; no ha caído nada; la cadena rota, el rastro hasta el portón; él mira la cadena
function hoyState(u){const rs=sBase({t:u,clock:hms(10,2,17)+u,date:'12-12-2026',meat:NIGHT_MEAT.map(c=>Object.assign({},c,{gone:-1})),old:26,chain:{broken:1},trail:1});
  const P=stand(1.55,8.4,yawTo2([1.55,8.4],[2.56,9.2]),CAMPO,{hunch:.12,hp:.2});const lb=ez(u,3.0,3.6);lookAtP(P,lb>0?vM([2.56,.05,9.2],[.3,.8,BZ],lb):[2.56,.05,9.2],CAMPO,1);rs.people.push(youFig(P,CAMPO));return rs}
// ahora (en directo, 17:52, atardeciendo): el portón abierto de par en par; dentro, en lo oscuro, brillan unos ojos
const AH_GLINT=2.62;
function ahoraState(u,last){const v=last?u+(LT(13)-LT(12)):u;const rs=sBase({mode:'k',t:v,clock:hms(17,52,6)+v,date:'12-12-2026',meat:[],old:26,chain:{broken:1},trail:1,doorL:1,doorR:1,nv:6,vshadow:0});
  if(!last){rs.chick=chickAt({z:12.9,glint:ez(u,AH_GLINT,AH_GLINT+.25),np:.18,nlen:.95,rise:.6,clipX:[DX0,DX1],look:CAMPP});return rs}
  // el final: sale, mira a los buitres, mira a la cámara y se lanza
  const walk1=ez(u,0,2.2),walk2=ez(u,L13_RUN[0],L13_RUN[1]),z=lerp(lerp(12.9,10.4,walk1),4.3,walk2);
  const C=chickAt({z,x:lerp(0,.15,walk2),clipX:[DX0,DX1],walk:(u<2.3?1:0)+(u>L13_RUN[0]&&u<L13_RUN[1]+.1?1.6:0),wt:u*(u>L13_RUN[0]?1.8:1),np:lerp(.18,.8,ez(u,1.4,2.3)),nlen:lerp(.95,1.2,ez(u,1.4,2.3)),rise:lerp(.6,1,ez(u,1.2,2.2)),glint:.35,lk:1.1,scrap:1});
  const upk=ez(u,2.1,2.7)*(1-ez(u,3.05,3.45));if(upk>0){C.np=lerp(.8,1.15,upk);C.look=[-6,34,40]}if(u>=3.05)C.look=CAMPP;
  C.jaw=.25*pulse(u,3.9,4.5)+(u>L13_LUNGE[0]?1.05*ez(u,L13_LUNGE[0],L13_LUNGE[0]+.3):0);
  if(u>L13_LUNGE[0]){const k=ez(u,L13_LUNGE[0],L13_LUNGE[1]);const G0=chickGeo(Object.assign({},C,{look:null}));C.reach=vM(G0.neck[12],[CAMPP[0]-.02,CAMPP[1]-.2,CAMPP[2]+.5],k);C.look=CAMPP}
  rs.chick=C;return rs}
const L13_RUN=[4.6,6.15],L13_LUNGE=[6.15,6.62],L13_END=6.86,L13_TITLE=7.25;
// ---------- los planos ----------
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const SC={
  hook:(g,t)=>{const u=t-LT(0);sShot(g,t,'hook',hookState,[[0,1,AIM0],[3.3,1,AIM0],[4.1,3.0,PILE_A],[5.0,3.1,PILE_A],[5.7,1,AIM0]],u,{after:hookAfter,shake:v=>v>=HOOK_HIT&&v<HOOK_HIT+.4?36*(1-(v-HOOK_HIT)/.4):0})},
  real1:(g,t)=>insOr(typeof diaryShot!=='undefined'&&diaryShot,g,t),real2:(g,t)=>insOr(typeof labShot!=='undefined'&&labShot,g,t),
  setup:(g,t)=>{const u=t-LT(3);sShot(g,t,'set',setupState,[[0,1,AIM0],[.45,1,AIM0],[1.7,6.2,CLIFF_A],[3.35,6.8,CLIFF_A],[3.95,1,AIM0]],u)},
  pajar:(g,t)=>{const u=t-LT(4);if(u<PJ_CUT[0])sShot(g,t,'pj0',pajarState,[[0,1,AIM0],[PJ_CUT[0],1,AIM0]],u);else if(u<PJ_CUT[1])sShot(g,t,'pj1',pajarState,[[PJ_CUT[0],1.25,PILE_A],[PJ_CUT[1],1.3,PILE_A]],u);
    else sShot(g,t,'pj2',pajarState,[[PJ_CUT[1],1,AIM0],[4.05,1,AIM0],[4.9,2.3,DOOR_A],[6.4,2.5,DOOR_A]],u)},
  noche:(g,t)=>{const u=t-LT(5);if(u<NC_CUT[2])sShot(g,t,'nc'+(u<NC_CUT[0]?0:u<NC_CUT[1]?1:2),nocheState,[[0,1.3,PILE_A],[NC_CUT[2],1.3,PILE_A]],u);
    else sShot(g,t,'nc3',nocheState,[[NC_CUT[2],1.15,AIM0],[3.35,1.15,AIM0],[4.15,2.7,DOG_A],[6.2,2.9,DOG_A]],u)},
  oreja:(g,t)=>{const u=t-LT(6);if(u>=ORE_CUT){insOr(typeof earPhoto!=='undefined'&&earPhoto,g,t);return}sShot(g,t,'ore',orejaState,[[0,1,AIM0],[.25,1,AIM0],[1.3,6,EAR_A],[ORE_CUT,12,EAR_A]],u)},
  chica:(g,t)=>insOr(typeof newsShot!=='undefined'&&newsShot,g,t),
  puerta:(g,t)=>{const u=t-LT(8);sShot(g,t,'pue',puertaState,[[0,1,AIM0],[1.0,1,AIM0],[2.5,2.0,DOOR_A],[5.0,2.3,DOOR_A],[6.4,2.4,DOOR_A]],u)},
  crias:(g,t)=>insOr(typeof guideShot!=='undefined'&&guideShot,g,t),
  giro:(g,t)=>{const u=t-LT(10);sShot(g,t,'giro',giroState,[[0,2.8,[.5,1.0,BZ-.6]],[1.0,3.8,[.15,.6,BZ-1.0]],[1.5,4.2,[.05,.5,BZ-1.05]],[2.05,3.4,[.4,1.55,BZ-.5]],[4.0,3.2,[.5,1.5,BZ-.4]]],u)},
  hoy:(g,t)=>{const u=t-LT(11);sShot(g,t,'hoy',hoyState,[[0,1,AIM0],[1.15,1,AIM0],[1.95,4.6,CHAIN_A],[2.85,4.9,CHAIN_A],[3.55,2.4,TRAIL_A],[4.4,2.6,TRAIL_A]],u)},
  ahora:(g,t)=>{const u=t-LT(12);sShot(g,t,'aho',u2=>ahoraState(u2,0),[[0,1,AIM0],[.4,1,AIM0],[2.3,2.2,DOOR_A2],[4.9,2.6,DOOR_A2]],u,{live:1})},
  last:(g,t)=>{const u=t-LT(13);if(u>=L13_TITLE){titleCard(g,t,u-L13_TITLE);return}if(u>=L13_END){snowV(g,t,1);return}
    sShot(g,t,'last',u2=>ahoraState(u2,1),[[0,2.6,DOOR_A2],[2.0,2.0,[0,1.7,10.7]],[2.9,1.6,[0,2.5,10.4]],[4.5,1.4,[0,1.9,10.2]],[5.6,1,AIM0]],u,{live:1,after:(x,v)=>{if(v>L13_LUNGE[1]-.22)beakCloseup(x,(v-(L13_LUNGE[1]-.22))/.34)}})}};
window.COVER_AT=LT(0)+6.1;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13].map(LT).concat([LT(4)+PJ_CUT[0],LT(4)+PJ_CUT[1],LT(5)+NC_CUT[0],LT(5)+NC_CUT[1],LT(5)+NC_CUT[2],LT(6)+ORE_CUT,LT(13)+L13_END]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(13)+L13_END;
