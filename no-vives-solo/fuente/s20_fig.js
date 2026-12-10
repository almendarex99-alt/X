// ================== LA GENTE ==================
const ELLA={s:.93,skin:[228,222,214],top:[204,200,188],gown:[204,200,188],pants:[228,222,214],shoe:null,hair:'#0a0807',sleeve:'short',kind:'civ',thin:.82,hairF:.05,hairU:.05,hairR:1.0};
const INQ=Object.assign({},ELLA,{top:[120,116,108],gown:null,pants:[80,80,88],shoe:[40,36,34],sleeve:'long',thin:.9});      // la inquilina, en la foto de la ficha
const HIJA=Object.assign({},ELLA,{s:.95,top:[60,60,62],thin:.86});
const YO={s:1,skin:[206,172,148],top:[150,152,150],pants:[56,58,68],shoe:[38,34,30],hair:'#231b15',sleeve:'long',kind:'civ',hairF:.035,hairU:.05,hairR:.98};
const YON=Object.assign({},YO,{top:[216,216,212],sleeve:'short',pants:[96,98,106],shoe:null});
const YO26=Object.assign({},YO,{hair:'#8c8882',top:[74,78,86],pants:[60,62,70],skin:[200,168,146]});
const POL1={s:1.03,skin:[198,164,140],top:[44,50,68],pants:[38,42,56],shoe:[20,20,20],hair:'#15110d',sleeve:'long',kind:'civ',hairF:.03,hairU:.045,hairR:.98};
const POL2=Object.assign({},POL1,{s:.98,skin:[214,180,156],hair:'#3b2d21'});
const hexC=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const PI=Math.PI,yawTo=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]);
// ---------- el pelo largo: cae por su peso desde la cabeza; los mechones de delante le tapan la cara ----------
const HAIRS=Array.from({length:44},(_,i)=>({a:(i/44)*PI*2+.05*Math.sin(i*3.1),l:.82+.32*hash(i*1.7),w:.7+.6*hash(i*2.9),sw:hash(i*4.3)-.5}));
function hairStrands(g,K,J,cfg,L,o,side){const c=J.head,{R,U,F}=J.hf,s=cfg.s||1,cam=K.c,camP=[cam.x,cam.y,cam.z],toC=vN(vS(camP,c));const len=(o.len||.52)*s,veil=o.veil??1,t=o.t||0;
  const q0=K.P(...c);if(!q0)return;const sc=K.F/q0[2],hc=hexC(cfg.hair);g.lineCap='round';const groups={l:[],r:[],b:[]};
  for(const h of HAIRS){const d=vC([0,0,0],F,Math.cos(h.a),R,Math.sin(h.a)),front=Math.cos(h.a),facing=vD(d,toC)>=-.05;if(side==='back'&&facing)continue;if(side==='front'&&!facing)continue;
    if(front>.25&&Math.abs(Math.sin(h.a))<.62&&veil<.5)continue;
    const root=vC(c,U,.072*s,d,.08*s),out=vC(root,d,.03*s),hang=front>.25?len*(.45+.55*veil):len,sway=.015*Math.sin(t*1.4+h.sw*6)*s;
    const tip=vC(out,[0,-1,0],hang*h.l,d,.01*s,R,sway),mid=vC(out,[0,-1,0],hang*h.l*.42,d,.014*s);
    const A=K.P(...root),M=K.P(...mid),B=K.P(...tip);if(!A||!M||!B)continue;const st={A,M,B,h};(side==='back'?groups.b:Math.sin(h.a)<0?groups.l:groups.r).push(st)}
  const mass=list=>{if(list.length<2)return;const pts=hull2(list.flatMap(q=>[q.A,q.M,q.B]));g.fillStyle=rgbma(hc,L*.9,.93);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
  [groups.b,groups.l,groups.r].forEach(list=>{mass(list);list.forEach(({A,M,B,h})=>{g.strokeStyle=rgbm(hc,L*(.7+.5*hash(h.a)));g.lineWidth=Math.max(1,sc*.012*h.w*s);g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(M[0],M[1],B[0],B[1]);g.stroke();
    if(hash(h.a*3)>.55){g.strokeStyle=rgbma([96,92,88],L,.55);g.lineWidth=Math.max(.7,sc*.004);g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(M[0]+1.5,M[1],B[0]+1,B[1]);g.stroke()}})})}
// los ojos que brillan entre el pelo (el infrarrojo rebota en el fondo del ojo)
function eyesThru(g,K,J,cfg,a,o={}){if(a<=0)return;const c=J.head,{R,U,F}=J.hf,s=cfg.s||1,cam=K.c,toC=vN(vS([cam.x,cam.y,cam.z],c));if(vD(F,toC)<.15)return;
  [-1,1].forEach(sd=>{const p=K.P(...vC(c,F,.088*s,U,.012*s,R,sd*.034*s));if(!p)return;const sc=K.F/p[2];const so=g.createRadialGradient(p[0],p[1],0,p[0],p[1],sc*.03);so.addColorStop(0,`rgba(6,6,6,${.95*Math.min(1,a*1.5)})`);so.addColorStop(.6,`rgba(10,10,10,${.6*Math.min(1,a*1.5)})`);so.addColorStop(1,'rgba(10,10,10,0)');g.fillStyle=so;g.beginPath();g.ellipse(p[0],p[1],sc*.03,sc*.022,0,0,7);g.fill();glowAt(g,p[0],p[1],sc*(o.r||.035),[255,255,255],.5*a);g.fillStyle=`rgba(255,255,255,${.95*a})`;g.beginPath();g.arc(p[0],p[1],Math.max(1.2,sc*.0075),0,7);g.fill()})}
// el camisón: un cono de tela del pecho a media pierna (silueta desde cualquier ángulo); se corta en el plano de la pared
function gownDraw(g,K,J,cfg,lit,o){const s=J.s,up=J.up,fr=J.fr,zc=o.zcut;const kn=vM(J.legs[0].kn,J.legs[1].kn,.5),an=vM(J.legs[0].an,J.legs[1].an,.5),hem=vM(kn,an,.3);
  const ring=(c,A,B,ra,rb)=>Array.from({length:14},(_,i)=>{const a=i/14*PI*2;return vC(c,A,Math.cos(a)*ra,B,Math.sin(a)*rb)});
  const lx=vN(vS(J.legs[1].kn,J.legs[0].kn));let P=[...ring(vC(J.chest,up.U,.06*s),up.R,up.F,.14*s,.09*s),...ring(J.pel,fr.R,fr.F,.17*s,.11*s),...ring(hem,fr.R,fr.F,.24*s,.15*s),...ring(vM(J.pel,kn,.55),fr.R,fr.F,.21*s,.13*s),vC(J.legs[0].kn,lx,-.09*s),vC(J.legs[1].kn,lx,.09*s)];
  if(zc){const ax=zc.ax??2;P=P.map(p=>{const q=p.slice();if(zc.keep==='in'&&q[ax]<zc.z)q[ax]=zc.z;if(zc.keep!=='in'&&q[ax]>zc.z)q[ax]=zc.z;return q})}
  const S=P.map(p=>K.P(...p));if(S.some(p=>!p))return;const h=hull2(S),L=lit(J.pel);g.save();g.beginPath();h.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();
  const t=K.P(...J.chest),b=K.P(...hem);const gr=g.createLinearGradient(t[0],t[1],b[0],b[1]);gr.addColorStop(0,rgbm(cfg.gown,L*.95));gr.addColorStop(1,rgbm(cfg.gown.map(v=>v*.8),L*.9));g.fillStyle=gr;g.fill();g.clip();
  g.strokeStyle=rgbma([60,58,54],L,.25);g.lineWidth=Math.max(1,K.F/t[2]*.008);[-.08,.0,.09].forEach(d=>{const a=K.P(...vC(J.pel,fr.R,d*s,fr.F,.1*s)),c=K.P(...vC(hem,fr.R,d*1.6*s,fr.F,.15*s));if(a&&c){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.stroke()}});g.restore()}
// ---------- lo que llevan en las manos ----------
function seg3(g,K,a,b,w,col){const A=K.P(...a),B=K.P(...b);if(!A||!B)return null;const sc=K.F/A[2];g.strokeStyle=col;g.lineWidth=Math.max(1,sc*w);g.lineCap='round';g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();return [A,B,sc]}
function hull2(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
  for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))}
function boxAt(g,K,c,ax,sz,col,L,o={}){const [A,B,C]=ax,pts=[];for(const i of[-1,1])for(const j of[-1,1])for(const k of[-1,1]){const p=K.P(...vC(c,A,i*sz[0]/2,B,j*sz[1]/2,C,k*sz[2]/2));if(!p)return;pts.push(p)}
  const h=hull2(pts);g.fillStyle=rgbm(col,L);g.beginPath();h.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();if(o.line){g.strokeStyle=o.line;g.lineWidth=1.5;g.stroke()}}
const gripAt=(J,j)=>{const a=J.arms[j];return vM(a.wr,a.ht,.5)};
function propDraw(g,K,J,fig,L,ir,t){const P=fig.props||{};
  if(P.knife){const k=P.knife,gp=gripAt(J,k.j??1),bd=vN(k.dir||vS(J.arms[k.j??1].ht,J.arms[k.j??1].wr)),Lh=L(gp);
    seg3(g,K,vC(gp,bd,-.05),vC(gp,bd,.05),.03,rgbm([30,28,26],Lh));const A=K.P(...vC(gp,bd,.05)),B=K.P(...vC(gp,bd,.27)),side=vN(vX(bd,[0,1,0].some?vN(vS([K.c.x,K.c.y,K.c.z],gp)):[0,1,0]));
    if(A&&B){const C=K.P(...vC(gp,bd,.05,side,.022));if(C){g.fillStyle=k.blood?(ir?'rgba(30,28,28,.95)':'rgba(90,14,14,.95)'):rgbm([215,218,222],Math.max(.55,Lh*1.15));g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(C[0],C[1]);g.lineTo(B[0],B[1]);g.closePath();g.fill();
      if(k.glint>0){glowAt(g,lerp(A[0],B[0],.6),lerp(A[1],B[1],.6),K.F/A[2]*.12,[255,255,255],.8*k.glint)}}}}
  if(P.torch){const k=P.torch,gp=gripAt(J,k.j??1),to=k.to,d=vN(vS(to,gp)),Lh=L(gp);seg3(g,K,vC(gp,d,-.08),vC(gp,d,.1),.04,rgbm([40,40,44],Lh));
    const h=K.P(...vC(gp,d,.1)),e=K.P(...to);if(h&&e&&k.on>0){const r=K.F/e[2]*.35;g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(h[0],h[1],e[0],e[1]);gr.addColorStop(0,`rgba(255,250,235,${.28*k.on})`);gr.addColorStop(1,`rgba(255,250,235,${.04*k.on})`);
      const nx=-(e[1]-h[1]),ny=e[0]-h[0],nl=Math.hypot(nx,ny)||1;g.fillStyle=gr;g.beginPath();g.moveTo(h[0],h[1]);g.lineTo(e[0]+nx/nl*r,e[1]+ny/nl*r);g.lineTo(e[0]-nx/nl*r,e[1]-ny/nl*r);g.closePath();g.fill();glowAt(g,h[0],h[1],K.F/h[2]*.1,[255,250,235],.9*k.on);glowAt(g,e[0],e[1],r*1.3,[255,250,235],.22*k.on);g.restore()}}
  if(P.hammer){const k=P.hammer,gp=gripAt(J,k.j??1),d=vN(k.dir||vS(J.arms[k.j??1].ht,J.arms[k.j??1].wr)),Lh=L(gp),hd=vC(gp,d,.22),n=vN(vX(d,[0,0,1]));seg3(g,K,vC(gp,d,-.06),hd,.022,rgbm([120,96,70],Lh));seg3(g,K,vC(hd,n,-.06),vC(hd,n,.05),.035,rgbm([60,60,64],Lh*1.1))}
  if(P.nb){const k=P.nb,c=k.c||vM(gripAt(J,0),gripAt(J,1),.5),F=J.up.F,R=J.up.R;boxAt(g,K,vC(c,J.up.U,.02),[R,vN(vC([0,0,0],F,.8,J.up.U,.6)),vN(vX(R,vN(vC([0,0,0],F,.8,J.up.U,.6))))],[.16,.21,.015],[226,222,206],L(c),{line:'rgba(40,40,40,.5)'})}
  if(P.bottle){const k=P.bottle,gp=gripAt(J,k.j??1);seg3(g,K,vC(gp,[0,1,0],-.07),vC(gp,[0,1,0],.14),.07,rgbm([170,168,150],L(gp)));seg3(g,K,vC(gp,[0,1,0],.14),vC(gp,[0,1,0],.18),.03,rgbm([90,90,90],L(gp)))}
  if(P.carton){const k=P.carton,gp=gripAt(J,k.j??0),up=vN(k.up||[0,1,0]),fw=vN(vX(up,[1,0,0]).some(v=>Math.abs(v)>.1)?vX(up,[1,0,0]):[0,0,1]),sd=vN(vX(up,fw));boxAt(g,K,vC(gp,up,.06),[sd,up,fw],[.07,.22,.07],[236,236,232],L(gp),{line:'rgba(30,30,30,.35)'})}
  if(P.chairH){}}
// ---------- manchas de sangre en el cuerpo y en el suelo ----------
function bodyStain(g,K,J,st,ir,L){const pt={chest:vC(J.chest,J.up.F,.11,J.up.U,.05),belly:vC(J.pel,J.fr.F,.12,J.fr.U,.12),armR:vM(J.arms[1].el,J.arms[1].wr,.45),armL:vM(J.arms[0].el,J.arms[0].wr,.45),handR:J.arms[1].ht,neck:vC(J.nb,J.up.F,.06)};
  const sz={chest:.1,belly:.1,armR:.05,armL:.05,handR:.04,neck:.05};
  for(const q in st){const a=st[q];if(!(a>0)||!pt[q])continue;const p=K.P(...pt[q]);if(!p)continue;const sc=K.F/p[2],r=sc*sz[q]*Math.min(1,a);g.fillStyle=BLD(.92,ir);g.beginPath();
    for(let i=0;i<=16;i++){const an=i/16*PI*2,rr=r*(.7+.5*hash(q.length*3.1+i*1.9));i?g.lineTo(p[0]+Math.cos(an)*rr,p[1]+Math.sin(an)*rr*.85):g.moveTo(p[0]+Math.cos(an)*rr,p[1]+Math.sin(an)*rr*.85)}g.closePath();g.fill();
    if(a>1){g.fillStyle=BLD(.6,ir);g.beginPath();g.ellipse(p[0],p[1]+r*.9,r*.5,r*.9*(a-1),0,0,7);g.fill()}
    g.fillStyle=`rgba(255,255,255,${ir?.35:.25})`;g.beginPath();g.ellipse(p[0]-r*.25,p[1]-r*.3,r*.22,r*.08,-.4,0,7);g.fill()}}
function poolItem(Q,list,ir){if(!list||!list.length)return;const x0=list[0][0],z0=list[0][1];Q.push({p:[[x0-.1,.003,z0],[x0+.1,.003,z0],[x0,.003,z0+.1]],c:[0,0,0],a:0,bias:-8,nocull:1,
  f:(g,K)=>{list.forEach(([x,z,r,sd,a])=>{if(r>.004){stainY(g,K,x,z,r,sd,BLD(a??.93,ir),.004);if(r>.08){const c=K.P(x-r*.25,.005,z-r*.2);if(c){const sc=K.F/c[2];g.fillStyle=`rgba(255,255,255,${ir?.22:.16})`;g.beginPath();g.ellipse(c[0],c[1],sc*r*.35,sc*r*.08,-.2,0,7);g.fill()}}}})}})}
// ---------- poner a una persona en la escena ----------
// fig: {pose, cfg, f (cara), hair:{veil,len,eyes}, bias, zc (corte con una pared), props, stain, lk, t}
function figPush20(Q,fig,lit,env){const ir=env.mode.includes('ir'),cfg=fig.cfg,J=skJoints(toP(fig.pose),cfg);
  const L=q=>Math.min(1.35,lit(q)*(fig.lk||1));const zc=fig.zc;
  const hideHead=zc?(zc.keep==='in'?J.head[zc.ax]<zc.z-.03:J.head[zc.ax]>zc.z+.03):false;
  const fo=Object.assign({ir,lid:1},fig.f||{});
  if(fig.hair&&!hideHead){const hb=vC(J.head,vN(vS([0,0,0],[0,0,0])),0);Q.push({p:[vA(J.head,[0,-.05,0]),vA(J.head,[.01,-.05,0]),vA(J.head,[0,-.04,0])],c:[0,0,0],a:0,nocull:1,bias:(fig.bias||0)-.35,
    f:(g,K)=>hairStrands(g,K,J,cfg,L(J.head),Object.assign({t:fig.t},fig.hair),'back')})}
  const post=(g,K,J)=>{if(fig.stain)bodyStain(g,K,J,fig.stain,ir,L);propDraw(g,K,J,fig,L,ir,fig.t);if(hideHead||fig.noFace)return;
    faceHead(g,K,J.head,J.hf,cfg,Math.min(1.35,L(J.head)),fo);if(fig.hair){hairStrands(g,K,J,cfg,L(J.head),Object.assign({t:fig.t},fig.hair),'front');eyesThru(g,K,J,cfg,fig.hair.eyes||0)}};
  const o=Object.assign({lit:L,hl:[0,-.3],noHead:1,fingers:1,post,bias:fig.bias||0},zc?{zcut:zc}:{},fig.o||{});
  Q.push(figItem16(J,cfg,o));return J}
// ---------- posturas ----------
function stand(x,z,yaw,cfg,o={}){return Object.assign(standP(x,z,yaw,{s:cfg.s}),o)}
const PATHS={};const pathOf=pts=>{const k=JSON.stringify(pts);return PATHS[k]||(PATHS[k]=mkPath(pts))};
function walkAt(pts,k,cfg,o={}){const path=pathOf(pts),G=gait(path,path.L*clamp(k),cfg,{step:o.step||.45*cfg.s,back:o.back});const P=walkP16(G,cfg,{slow:o.slow,pitch:o.pitch});return Object.assign(P,o.set||{})}
// ella: encorvada, con la cabeza gacha, los brazos colgando
const ellaWalk=(pts,k,o={})=>walkAt(pts,k,ELLA,Object.assign({slow:1,pitch:.1,step:.36,set:{hunch:.2,hp:.32}},o));
// tumbada boca arriba: pelvis en (x,z), la cabeza hacia hd [x,z]
function lieUp(x,z,hd,cfg,o={}){const sp=vN([hd[0]-x,0,hd[1]-z]),F0=[-sp[0],0,-sp[2]],yaw=Math.atan2(F0[0],F0[2]),R=[Math.cos(yaw),0,-Math.sin(yaw)],s=cfg.s;
  const P={x,z,yaw,pitch:-PI/2,py:.11*s,feet:[vC([x,.06,z],F0,.86*s,R,-.13),vC([x,.06,z],F0,.84*s,R,.15)],knee:[[0,1,0],[0,1,0]],toe:[[0,1,0],[0,1,0]],
    hands:[vC([x,.04,z],F0,-.05,R,-.34,sp,.18),vC([x,.04,z],F0,.0,R,.36,sp,.1)],elb:[vC([0,0,0],R,-1),vC([0,0,0],R,1)]};return Object.assign(P,o)}
// sentado en el suelo contra la pared, mirando hacia (dx,dz)
function floorSit(x,z,yaw,cfg,o={}){const fr=skFrame(yaw),F=fr.F,R=fr.R;const P={x,z,yaw,py:.16,pitch:-.18,hunch:.28,hp:.42,feet:[vC([x,.07,z],F,.72,R,-.16),vC([x,.07,z],F,.62,R,.2)],knee:[[0,1,0],[0,1,0]],toe:[[0,1,.2],[0,1,.2]],
    hands:[vC([x,.04,z],F,.3,R,-.3),vC([x,.04,z],F,.42,R,.32)],elb:[vC([0,0,0],R,-1),vC([0,0,0],R,1)]};return Object.assign(P,o)}
// de rodillas encima de alguien (a horcajadas), mirando hacia yaw
function astride(x,z,yaw,o={}){const fr=skFrame(yaw),F=fr.F,R=fr.R;return Object.assign({x,z,yaw,py:.5,pitch:.38,hunch:.15,
  feet:[vC([x,.08,z],F,-.24,R,-.24),vC([x,.08,z],F,-.24,R,.24)],knee:[vC([0,0,0],F,1,R,-.25,[0,1,0],-.3),vC([0,0,0],F,1,R,.25,[0,1,0],-.3)],toe:[vC([0,0,0],F,-1,[0,1,0],-.3),vC([0,0,0],F,-1,[0,1,0],-.3)]},o)}
// ---------- bajar del altillo (de cara al armario) ----------
const WZ=2.45,WX=HX0;
const CLIMB=[
  [0,{x:-.98,z:WZ,yaw:-PI/2,pitch:1.57,py:2.22,feet:[[-.78,2.12,2.36],[-.78,2.12,2.58]],hands:[[-1.22,2.12,2.3],[-1.22,2.12,2.6]],knee:[[0,1,0],[0,1,0]]}],
  [1,{x:-.9,z:WZ,yaw:-PI/2,pitch:1.57,py:2.2,feet:[[-.4,1.62,2.34],[-.78,2.12,2.58]],hands:[[-1.2,2.12,2.3],[-1.2,2.12,2.6]],knee:[[1,-.3,-.2],[0,1,0]]}],
  [2,{x:-.86,z:WZ,yaw:-PI/2,pitch:1.57,py:2.19,feet:[[-.4,1.62,2.34],[-.42,1.6,2.58]],hands:[[-1.18,2.12,2.3],[-1.18,2.12,2.6]],knee:[[1,-.3,-.2],[1,-.3,.2]]}],
  [3,{x:-.52,z:WZ,yaw:-PI/2,pitch:1.05,py:1.72,feet:[[-.58,1.03,2.24],[-.58,1.03,2.4]],hands:[[-.7,2.1,2.3],[-.7,2.1,2.62]],knee:[[.9,0,-.9],[.9,0,.9]],elb:[[.3,.4,-1],[.3,.4,1]],hy:0,hp:.3}],
  [4,{x:-.4,z:WZ,yaw:-PI/2,pitch:.55,py:1.0,feet:[[-.4,.075,2.12],[-.4,.075,2.76]],hands:[[-.6,1.02,2.23],[-.6,1.02,2.37]],knee:[[.9,0,-1],[.9,0,1]],elb:[[.4,.3,-1],[.4,.3,1]],hp:.25}],
  [5,{x:-.22,z:WZ,yaw:-PI/2,pitch:.5,py:.52,feet:[[-.3,.075,2.14],[-.3,.075,2.76]],hands:[[-.5,.03,2.28],[-.5,.03,2.62]],knee:[[.8,0,-1],[.8,0,1]],elb:[[.4,.3,-1],[.4,.3,1]],hp:-.2}],
  [6,Object.assign(standP(-.28,WZ,-PI/2,{s:ELLA.s}),{hunch:.2,hp:.3,pitch:.08,hands:[[-.3,.78,WZ-.2],[-.3,.78,WZ+.2]],knee:[[0,0,0].map((v,i)=>i===0?1:v),[1,0,0]],elb:[[.3,-.5,-1],[.3,-.5,1]]})]];
const climbP=k=>kf(CLIMB,k);   // k: 0 (dentro) → 6 (de pie en el suelo)
