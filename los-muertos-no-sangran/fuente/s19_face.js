// ================== LUCÍA; LA CARA (y lo que le pasa a la del espejo) ==================
// Marta: camiseta larga clara, piernas al aire, pelo largo oscuro (en 2026, gris). Él y su hermano: ropa de casa oscura.
const MAR={s:.95,skin:[228,200,180],top:[200,198,192],pants:[228,200,180],shoe:null,hair:'#16110d',sleeve:'short',kind:'civ',hairF:.05,hairU:.05,hairR:1.0};
const MAR26=Object.assign({},MAR,{hair:'#a4a09a',skin:[222,196,178],top:[150,154,162]});
// Lucía, 14 años (1998): sudadera azul marino, pantalón de pijama gris, pelo largo oscuro; lunar en la mejilla DERECHA
const LUC={s:.9,skin:[232,206,188],top:[60,68,98],pants:[118,118,126],shoe:[200,196,190],hair:'#191310',sleeve:'long',kind:'civ',hairF:.05,hairU:.05,hairR:1.0};
const NAR={s:1,skin:[206,170,146],top:[70,72,80],pants:[52,54,62],shoe:[34,30,28],hair:'#2a221c',sleeve:'long',kind:'civ',hairF:.04,hairU:.06,hairR:.98};
const HER={s:1.03,skin:[200,164,140],top:[132,122,108],pants:[48,50,60],shoe:[30,28,26],hair:'#1c1814',sleeve:'long',kind:'civ',hairF:.035,hairU:.055,hairR:.99};
// la cabeza normal no se dibuja si se pide (la de Marta la pinta faceHead)
skHead=(orig=>function(g,K,J,cfg,lt,o){if(o&&o.noHead)return;return orig(g,K,J,cfg,lt,o)})(skHead);
// ---------- poses (las mismas herramientas que en el Nº 3) ----------
function pmix(A,B,k){if(k<=0)return A;if(k>=1)return B;const o={};new Set([...Object.keys(A),...Object.keys(B)]).forEach(q=>{const a=A[q],b=B[q];
  if(a==null||b==null){o[q]=k<.5?a:b;return}if(typeof a==='number'){o[q]=lerp(a,b,k);return}
  if(Array.isArray(a)&&typeof a[0]==='number'){o[q]=vM(a,b,k);return}if(Array.isArray(a)){o[q]=a.map((x,i)=>x&&b[i]?vM(x,b[i],k):(k<.5?x:b[i]));return}o[q]=k<.5?a:b});return o}
function kf(list,t){if(t<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(t<t1)return pmix(a,b,ease((t-t0)/(t1-t0)))}return list[list.length-1][1]}
function toP(P){const p=Object.assign({},P);p.frame=frRot(skFrame(P.yaw||0,P.pitch||0,0),P.side||0,0,0);return p}
const lookAtP=(p,P,cfg,k=1)=>{const J=skJoints(toP(Object.assign({},p,{hy:0,hp:0})),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.3,1.3),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.9,.9),k);return p};
function walkP16(G,cfg,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,cfg),up=J0.up,sw=G.swing||0;const a=o.slow?.4:1;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw*a+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw*a+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
function figItem16(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{skDraw(g,K,J,cfg,o);if(o.post)o.post(g,K,J)}}}
// sentado en un sofá (o en el borde de la cama): pies en el suelo, manos en los muslos
function sitP(x,z,yaw,cfg,o={}){const fr=skFrame(yaw),F=fr.F,R=fr.R,f0=[x,.075,z];
  const p={x,z,yaw,py:o.py??.5,pitch:o.pitch??-.14,hunch:o.hunch??.1,tw:o.tw||0,hy:o.hy||0,hp:o.hp??.05,hr:o.hr||0,
    feet:[vC(f0,F,.5,R,-.13),vC(f0,F,.48,R,.13)],knee:[vC([0,0,0],F,1,[0,1,0],.5),vC([0,0,0],F,1,[0,1,0],.5)]};
  const J0=skJoints(toP(p),cfg),kn=vC(J0.pel,F,.34,[0,1,0],.06);p.hands=[vC(kn,R,-.13),vC(kn,R,.13)];p.elb=[vC([0,0,0],R,-.6,[0,1,0],-.3),vC([0,0,0],R,.6,[0,1,0],-.3)];return p}
// ---------- polígonos sobre superficies ----------
function polySY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],typeof y==='function'?y(p[0],p[1]):y,p[1]));if(s.some(p=>!p))return;const n=s.length,m=i=>{const A=s[i%n],B=s[(i+1)%n];return[(A[0]+B[0])/2,(A[1]+B[1])/2]};g.fillStyle=col;g.beginPath();let q=m(n-1);g.moveTo(q[0],q[1]);for(let i=0;i<n;i++){q=m(i);g.quadraticCurveTo(s[i][0],s[i][1],q[0],q[1])}g.closePath();g.fill()}
function polyY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
// mancha de bordes suaves (armónicos) sobre una superficie de altura y(x,z)
function stainY(g,K,cx,cz,r,seed,col,y,sx=1,blur=0){if(r<.004)return;if(blur){const q=K.P(cx,typeof y==='function'?y(cx,cz):y,cz);if(q)g.filter=`blur(${Math.max(.5,blur*K.F/q[2]).toFixed(1)}px)`}const pts=[],f=[1,2,3,4].map(i=>hash(seed+i*.37)*6.28);for(let i=0;i<34;i++){const a=i/34*Math.PI*2,rr=r*(1+.16*Math.sin(2*a+f[0])+.1*Math.sin(3*a+f[1])+.06*Math.sin(5*a+f[2])+.04*Math.sin(9*a+f[3]));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}polySY(g,K,pts,col,y);if(blur)g.filter='none'}
// la sangre: negra en IR (y en blanco y negro), con brillo húmedo de los LED de la cámara
const BLD=(a,ir)=>ir?`rgba(16,15,15,${a})`:`rgba(64,8,8,${a})`;
const BLD2=(a,ir)=>ir?`rgba(34,32,32,${a})`:`rgba(90,14,14,${a})`;
// ---------- los poros (dónde salen las gotas en la cara) ----------
// coordenadas locales de la cabeza (f hacia delante, u hacia arriba, r a la derecha), sobre una esfera de radio ~ .1
const PORES=(()=>{const out=[];for(let i=0;i<320&&out.length<230;i++){const h1=hash(i*1.37+.11),h2=hash(i*2.71+.23),h3=hash(i*3.91+.37),h4=hash(i*5.13+.41),h5=hash(i*6.7+.53);
  const th=Math.acos(1-h1*(1-Math.cos(1.25))),ph=h2*Math.PI*2;const f=Math.cos(th),r=Math.sin(th)*Math.cos(ph)*.9,u=Math.sin(th)*Math.sin(ph)*1.05+.02;
  if(Math.abs(u*.1-.012)<.013&&Math.abs(Math.abs(r*.1)-.036)<.022)continue;if(Math.abs(u*.1+.062)<.012&&Math.abs(r*.1)<.019)continue;
  out.push({f,u,r,s:Math.pow(h3,1.1),sz:.0011+.0034*h4*h4,run:h5,seed:i})}return out})();
// el pelo: puntos de la esfera de la cabeza donde hay pelo (la frente despejada, la cara y el cuello no)
const HAIRP=(()=>{const o=[];for(let i=0;i<300;i++){const u=1-2*hash(i*.731+.3),a=hash(i*1.913+.7)*Math.PI*2,s=Math.sqrt(1-u*u),f=s*Math.cos(a),r=s*Math.sin(a);
  const face=f>.18&&u<.48-.25*r*r&&u>-.95;if(face||u<-.45)continue;o.push({f,u,r,k:hash(i*3.3)})}return o})();
// un reguero que baja por la superficie de la cabeza siguiendo la gravedad (n0: dirección desde el centro)
function runOnHead(c,n0,L,rad){const pts=[vC(c,n0,rad)];let n=n0.slice(),d=0;const ds=.006;
  const sd=n0[0]*7.3+n0[2]*3.1;while(d<L){const tx=n[1]*n[0],ty=-1+n[1]*n[1],tz=n[1]*n[2],tl=Math.hypot(tx,ty,tz);if(tl<.06)break;const t=[tx/tl,ty/tl,tz/tl],side=vN(vX(n,t)),w=.14*Math.sin(d*55+sd);
    n=vN(vC(n,t,ds/rad,side,w*ds/rad));d+=ds;pts.push(vC(c,n,rad))}return pts}
// dibuja un reguero proyectado: grosor w0 → w1 (metros); se corta donde deja de verse (por detrás de la cabeza)
function streak(g,K,c,pts,w0,w1,ir,a=.92,camP){if(pts.length<2)return;const S=[];for(let i=0;i<pts.length;i++){const p=pts[i];if(camP){const n=vN(vS(p,c)),v=vN(vS(camP,p));if(vD(n,v)<-.02)break}const q=K.P(...p);if(!q)break;S.push(q)}
  if(S.length<2)return;g.lineCap='round';g.lineJoin='round';const n=S.length;
  for(let i=1;i<n;i++){const k=i/(n-1),w=lerp(w0,w1,k)*K.F/S[i][2];g.strokeStyle=BLD(a,ir);g.lineWidth=Math.max(.7,w);g.beginPath();g.moveTo(S[i-1][0],S[i-1][1]);g.lineTo(S[i][0],S[i][1]);g.stroke()}
  // la gota que cuelga al final
  const e=S[n-1],we=w1*K.F/e[2]*1.25;g.fillStyle=BLD(a,ir);g.beginPath();g.arc(e[0],e[1],Math.max(.8,we*.62),0,7);g.fill();
  // el brillo húmedo
  if(w0*K.F/S[0][2]>2.5){g.strokeStyle=ir?'rgba(235,235,235,.2)':'rgba(255,220,220,.14)';g.lineWidth=Math.max(.5,w0*K.F/S[0][2]*.28);g.beginPath();S.forEach((q,i)=>i?g.lineTo(q[0]-.6,q[1]-.6):g.moveTo(q[0]-.6,q[1]-.6));g.stroke()}}
// ---------- la cara ----------
// c: centro de la cabeza; fr {R,U,F}; o: lid (0 cerrado..1 abierto), look [x,y,z], glow, ir, B (sangre por los poros), tears, nose, mouthB,
// eyeB (ojos llenos de sangre), mouth (abrir), hairBack (pelo largo cayendo, de pie), squint
function faceHead(g,K,c,fr,cfg,lt,o={}){const {R,U,F}=fr,q=K.P(...c);if(!q)return;const sc=K.F/q[2],r=.1*sc*(cfg.s||1);const ir=!!o.ir;
  const sk0=cfg.skin,sk=m=>rgbm(sk0,m*lt);const cam=K.c,camP=[cam.x,cam.y,cam.z],toC=vN(vS(camP,c)),fv=vD(F,toC),rv=vD(R,toC);
  const P3=(f,u,rr)=>K.P(...vC(c,F,f,U,u,R,rr));const up=P3(0,.1,0),ang=up?Math.atan2(up[0]-q[0],-(up[1]-q[1])):0;
  // el pelo largo por detrás (de pie)
  if(o.hairBack){g.fillStyle=cfg.hair;
    // de frente: dos cortinas de pelo liso a los lados de la cara (no por debajo de la barbilla); de espaldas: la melena entera
    if(fv>.15){[-1,1].forEach(sd=>{if(sd*rv<-.55)return;const a=P3(-.02,.05,sd*.08),b=P3(-.035,-.12,sd*.098),c2=P3(-.05,-.24,sd*.11);if(a&&b&&c2){capsule(g,a,b,r*.2,r*.19);capsule(g,b,c2,r*.19,r*.14)}})}
    else{const a=P3(-.03,.02,0),b=P3(-.06,-.24,0);if(a&&b){capsule(g,a,b,r*.92,r*.66)}const s1=P3(-.01,-.1,-.085),s2=P3(-.01,-.1,.085);[s1,s2].forEach(s=>{if(s){g.beginPath();g.ellipse(s[0],s[1],r*.3,r*.72,ang,0,7);g.fill()}})}}
  // la mandíbula y el cráneo
  const jw=P3(.03,-.045-.03*(o.long||0),0);if(jw){g.fillStyle=sk(.8);g.beginPath();g.ellipse(jw[0],jw[1],r*.5,r*.5,0,0,7);g.fill()}
  g.save();g.translate(q[0],q[1]);g.rotate(ang);const gr=g.createRadialGradient(-r*.2,-r*.3,r*.1,0,0,r*1.15);gr.addColorStop(0,sk(1.06));gr.addColorStop(.7,sk(.84));gr.addColorStop(1,sk(.55));g.fillStyle=gr;g.beginPath();g.ellipse(0,r*.06*(o.long||0),r*.84*(1-.06*(o.long||0)),r*1.03*(1+.1*(o.long||0)),0,0,7);g.fill();g.restore();
  if(!o.hairBack)[-1,1].forEach(sd=>{if(sd*rv<-.25)return;const e=P3(-.005,-.005,sd*.081);if(!e)return;g.fillStyle=sk(.6);g.beginPath();g.ellipse(e[0],e[1],r*.11*Math.max(.35,Math.abs(fv)+.2),r*.19,ang,0,7);g.fill()});
  // el pelo de la cabeza: manchas sobre la esfera que se ven desde la cámara
  if(cfg.hair){const hcol=cfg.hair;for(const h of HAIRP){const n=vN(vC([0,0,0],F,h.f,U,h.u,R,h.r)),hs=cfg.s||1,p=vC(c,F,h.f*.094*hs,U,(h.u*.1+.004)*hs,R,h.r*.088*hs);if(vD(n,vN(vS(camP,p)))<-.08)continue;if(o.hairBack&&fv>.15&&h.u<.3&&h.f>-.35)continue;if(cfg.hairMinU!=null&&h.u<cfg.hairMinU)continue;const s2=K.P(...p);if(!s2)continue;
    g.fillStyle=h.k>.93?(cfg.hair2||(hcol==='#a4a09a'||hcol==='#8a847c'?'#b4b0aa':'#2e2622')):hcol;g.beginPath();g.arc(s2[0],s2[1],Math.max(1,(cfg.hairDot||.024)*hs*K.F/s2[2]),0,7);g.fill()}}
  if(o.hairBack&&fv<=.15){g.fillStyle=cfg.hair;const a=P3(-.055,-.01,0),b=P3(-.07,-.24,0);if(a&&b)capsule(g,a,b,r*.8,r*.64)}
  if(fv<=.02)return;
  const al=clamp((fv-.02)/.3),fx=Math.max(.3,fv);g.save();g.globalAlpha=al;
  // pómulos y cuencas (en IR, la cara muy blanca y las cuencas negras)
  [-1,1].forEach(sd=>{const ck=P3(.07,-.03,sd*.05);if(ck){const s2=g.createRadialGradient(ck[0],ck[1],0,ck[0],ck[1],r*.35);s2.addColorStop(0,`rgba(255,255,255,${ir?.1:.05})`);s2.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s2;g.beginPath();g.arc(ck[0],ck[1],r*.35,0,7);g.fill()}});
  [-1,1].forEach(sd=>{const e=P3(.08,.012,sd*.036);if(!e)return;
    const so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.32);so.addColorStop(0,`rgba(30,22,20,${(ir?.55:.4)+.2*clamp(o.lid??0)})`);so.addColorStop(1,'rgba(30,22,20,0)');g.fillStyle=so;g.beginPath();g.arc(e[0],e[1],r*.32,0,7);g.fill();
    const lid=clamp(o.lid??0),ew=r*.17*(1+.08*(o.wide||0)),eh=r*.1*(1-.3*(o.squint||0))*(1+.35*(o.wide||0));g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1);
    if(lid>.04){g.save();g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.quadraticCurveTo(0,eh*1.1*Math.min(1,lid*1.4),-ew,0);g.closePath();g.clip();
      const eb=clamp(o.eyeB||0);g.fillStyle=ir?`rgb(${lerp(176,30,eb)|0},${lerp(176,28,eb)|0},${lerp(172,28,eb)|0})`:rgbm(vM([236,224,214],[90,10,10],eb),lt);g.fillRect(-ew,-eh*2,ew*2,eh*4);
      // sombra del párpado de arriba sobre el ojo
      const sg=g.createLinearGradient(0,-eh*1.2,0,eh*.4);sg.addColorStop(0,'rgba(0,0,0,.55)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.fillRect(-ew,-eh*2,ew*2,eh*3);
      let ox=0,oy=0;if(o.look){const ep=vC(c,F,.082,U,.012,R,sd*.036),d=vN(vS(o.look,ep));ox=clamp(vD(d,R)*1.3,-.8,.8)*ew*.45/fx;oy=-clamp(vD(d,U)*1.3,-.8,.8)*eh*.5}
      const ir2=r*.07,pu=r*(ir?.036:.028);g.fillStyle=ir?'rgb(146,146,144)':rgbm([80,58,42],lt);g.beginPath();g.arc(ox,oy,ir2,0,7);g.fill();g.strokeStyle='rgba(20,20,20,.6)';g.lineWidth=Math.max(.6,r*.01);g.stroke();
      g.fillStyle='rgb(6,6,6)';g.beginPath();g.arc(ox,oy,pu,0,7);g.fill();
      // el reflejo del LED de la cámara (y, si mira a la cámara, la pupila que devuelve la luz)
      g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(ox-ir2*.3,oy-ir2*.35,Math.max(.8,r*.017),0,7);g.fill();
      if(o.glow>0){g.fillStyle=`rgba(250,250,250,${.95*o.glow})`;g.beginPath();g.arc(ox,oy,pu*.82,0,7);g.fill()}
      g.restore();
      if(o.glow>0){g.restore();const gx=e[0]+ox*fx*Math.cos(ang)-oy*Math.sin(ang),gy=e[1]+ox*fx*Math.sin(ang)+oy*Math.cos(ang);glowAt(g,gx,gy,Math.max(4,r*.22),[255,255,255],.55*o.glow*lid);g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1)}
      g.strokeStyle=rgbm([34,22,18],lt);g.lineWidth=Math.max(.8,r*.035);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.stroke()}
    else{const lg=g.createLinearGradient(0,-eh*1.4,0,eh*.4);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(40,26,20,.28)');g.fillStyle=lg;g.beginPath();g.moveTo(-ew*1.05,0);g.quadraticCurveTo(0,-eh*1.5,ew*1.05,0);g.quadraticCurveTo(0,eh*.55,-ew*1.05,0);g.fill();
      g.strokeStyle=rgbma([36,24,20],lt,.85);g.lineWidth=Math.max(.8,r*.026);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,eh*.55,ew,0);g.stroke();g.strokeStyle=rgbma([30,20,16],lt,.5);g.lineWidth=Math.max(.5,r*.012);for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(k*ew*.3,eh*.42);g.lineTo(k*ew*.33,eh*.62);g.stroke()}}
    g.restore()});
  // los ojos borrados: piel lisa donde deberían estar (noEyes 0..1)
  if(o.noEyes>0)[-1,1].forEach(sd=>{const e=P3(.084,.012,sd*.036);if(!e)return;g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1);const ew=r*.2,eh=r*.16;
    const gs=g.createRadialGradient(0,0,0,0,0,ew*1.25);gs.addColorStop(0,rgbma(sk0,lt*.98,o.noEyes));gs.addColorStop(.75,rgbma(sk0,lt*.93,o.noEyes));gs.addColorStop(1,rgbma(sk0,lt*.9,0));g.fillStyle=gs;g.beginPath();g.ellipse(0,0,ew*1.25,eh*1.35,0,0,7);g.fill();
    const sh=g.createLinearGradient(0,-eh*1.2,0,eh*.6);sh.addColorStop(0,`rgba(40,26,20,${.22*o.noEyes})`);sh.addColorStop(1,'rgba(40,26,20,0)');g.fillStyle=sh;g.beginPath();g.ellipse(0,-eh*.3,ew*1.1,eh*.9,0,0,7);g.fill();g.restore()});
  // cejas, nariz, boca
  [-1,1].forEach(sd=>{const b0=P3(.088,.045,sd*.016),b1=P3(.08,.05,sd*.056);if(b0&&b1){g.strokeStyle=cfg.brow||(cfg.hair==='#a4a09a'?'rgba(120,116,110,.9)':'rgba(30,22,18,.85)');g.lineWidth=Math.max(1,r*.055);g.lineCap='round';g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}});
  // la nariz: sombra a un lado, la punta con brillo y las aletas
  {const sd=rv>0?-1:1,n0=P3(.096,.004,sd*.008),n1=P3(.11,-.03,sd*.014),tp=P3(.118,-.03,0);if(n0&&n1){g.strokeStyle='rgba(40,28,24,.28)';g.lineWidth=Math.max(1,r*.05);g.lineCap='round';g.beginPath();g.moveTo(n0[0],n0[1]);g.lineTo(n1[0],n1[1]);g.stroke()}
    if(tp){g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(tp[0],tp[1],r*.04,0,7);g.fill()}
    [-1,1].forEach(k=>{const ns=P3(.105,-.042,k*.013);if(ns){g.fillStyle='rgba(18,12,10,.75)';g.beginPath();g.ellipse(ns[0],ns[1],r*.026,r*.014,ang+k*.3,0,7);g.fill()}});
    const ph=P3(.1,-.05,0);if(ph){g.strokeStyle='rgba(40,28,24,.2)';g.lineWidth=Math.max(.6,r*.02);g.beginPath();g.moveTo(ph[0],ph[1]-r*.02);g.lineTo(ph[0],ph[1]+r*.05);g.stroke()}}
  const sm=clamp(o.smile||0);if(sm>0){const m2=P3(.09,-.064-.006*sm,0);if(m2){g.save();g.translate(m2[0],m2[1]);g.rotate(ang);g.scale(fx,1);const w=r*(.14+.17*sm),up=r*.12*sm,dn=r*(.02+.07*sm),op=r*.06*sm;
    // demasiado ancha, las comisuras muy arriba y los ojos sin sonreír
    g.fillStyle='rgb(26,10,10)';g.beginPath();g.moveTo(-w,-up);g.quadraticCurveTo(0,op*.2,w,-up);g.quadraticCurveTo(0,dn+op*1.4,-w,-up);g.closePath();g.fill();
    g.save();g.clip();g.fillStyle=rgbm([236,230,214],lt*.95);g.beginPath();g.moveTo(-w,-up);g.quadraticCurveTo(0,op*.2,w,-up);g.lineTo(w,-up+r*.03);g.quadraticCurveTo(0,op*.2+r*.05,-w,-up+r*.03);g.closePath();g.fill();
    g.strokeStyle='rgba(120,110,96,.5)';g.lineWidth=Math.max(.6,r*.008);for(let i=-5;i<=5;i++){const x=i*w*.17;g.beginPath();g.moveTo(x,-up*(x*x/(w*w))+op*.1);g.lineTo(x,-up*(x*x/(w*w))+op*.1+r*.045);g.stroke()}g.restore();
    g.strokeStyle=rgbm([150,96,90],lt*.9);g.lineWidth=Math.max(1,r*.03);g.beginPath();g.moveTo(-w,-up);g.quadraticCurveTo(0,op*.2-r*.012,w,-up);g.stroke();g.beginPath();g.moveTo(-w,-up);g.quadraticCurveTo(0,dn+op*1.4+r*.02,w,-up);g.stroke();
    [-1,1].forEach(k=>{g.strokeStyle=`rgba(60,34,28,${.35*sm})`;g.lineWidth=Math.max(.8,r*.016);g.beginPath();g.moveTo(k*w*1.02,-up);g.quadraticCurveTo(k*w*1.12,-up+r*.06,k*w*1.0,-up+r*.12);g.stroke()});g.restore()}}
  const m=sm>0?null:P3(.088,-.062,0);if(m){const mo=clamp(o.mouth||0);g.save();g.translate(m[0],m[1]);g.rotate(ang);g.scale(fx,1);
    g.fillStyle=rgbm([165,116,108],lt*.85);g.beginPath();g.ellipse(0,r*.035*mo,r*.135,r*(.04+.13*mo),0,0,7);g.fill();
    if(mo>.05){g.fillStyle='rgb(10,6,6)';g.beginPath();g.ellipse(0,r*.04*mo,r*.12,r*.11*mo,0,0,7);g.fill()}
    else{g.strokeStyle='rgba(40,16,16,.45)';g.lineWidth=Math.max(.8,r*.018);g.beginPath();g.moveTo(-r*.11,0);g.quadraticCurveTo(0,r*.022,r*.11,0);g.stroke()}g.restore()}
  // la luz: el lado de la cara que no le da la luz, en sombra (ldir: hacia la luz; con la luz detrás, toda la cara más oscura)
  if(o.ldir&&o.shade>0){const lp=K.P(...vC(c,o.ldir,.12));if(lp){let dx=lp[0]-q[0],dy=lp[1]-q[1];const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;const fl=vD(o.ldir,F),back=clamp(-fl),side=clamp(1-Math.abs(fl));
    g.save();g.translate(q[0],q[1]);g.rotate(ang);g.beginPath();g.ellipse(0,r*.06*(o.long||0),r*.86,r*1.06*(1+.1*(o.long||0)),0,0,7);g.rotate(-ang);g.translate(-q[0],-q[1]);g.clip();
    const gr2=g.createLinearGradient(q[0]+dx*r,q[1]+dy*r,q[0]-dx*r,q[1]-dy*r);gr2.addColorStop(0,`rgba(0,0,0,${.05*o.shade})`);gr2.addColorStop(1,`rgba(0,0,0,${(.25+.4*side)*o.shade})`);g.fillStyle=gr2;g.fillRect(q[0]-r*1.2,q[1]-r*1.3,r*2.4,r*2.6);
    if(back>0){g.fillStyle=`rgba(10,6,4,${.32*back*o.shade})`;g.fillRect(q[0]-r*1.2,q[1]-r*1.3,r*2.4,r*2.6)}g.restore()}}
  // el lunar (mole: +1 mejilla derecha, -1 izquierda)
  if(o.mole){const n=vN(vC([0,0,0],F,.74,U,-.36,R,o.mole*.57)),p=vC(c,n,.1*(cfg.s||1));if(vD(n,vN(vS(camP,p)))>.12){const s2=K.P(...p);if(s2){g.fillStyle='rgba(58,34,26,.92)';g.beginPath();g.arc(s2[0],s2[1],Math.max(1.2,r*.024),0,7);g.fill()}}}
  // mayor: arrugas, ojeras, las mejillas hundidas (old 0..1)
  if(o.old>0){const ok=clamp(o.old),ln=(pts,a,w)=>{const S=pts.map(p=>P3(...p));if(S.some(x=>!x))return;g.strokeStyle=`rgba(70,44,34,${a*ok})`;g.lineWidth=Math.max(.7,r*w);g.lineCap='round';g.beginPath();S.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};
    for(let i=0;i<3;i++)ln([[.088,.07+i*.012,-.04],[.094,.074+i*.012,0],[.088,.07+i*.012,.04]],.35,.014);
    [-1,1].forEach(sd=>{ln([[.1,-.036,sd*.022],[.097,-.056,sd*.036],[.09,-.074,sd*.04]],.45,.02);ln([[.084,-.002,sd*.022],[.08,-.014,sd*.036],[.076,-.01,sd*.05]],.4,.018);
      for(let j=0;j<3;j++)ln([[.07,.014,sd*.06],[.06,.02-j*.01,sd*.075]],.3,.012);
      const ck=P3(.066,-.044,sd*.056);if(ck){const s3=g.createRadialGradient(ck[0],ck[1],0,ck[0],ck[1],r*.28);s3.addColorStop(0,`rgba(40,24,20,${.28*ok})`);s3.addColorStop(1,'rgba(40,24,20,0)');g.fillStyle=s3;g.beginPath();g.arc(ck[0],ck[1],r*.28,0,7);g.fill()}});
    ln([[.09,-.084,-.03],[.095,-.09,0],[.09,-.084,.03]],.3,.012)}
  g.restore();
  // ---------- la sangre ----------
  const B=o.B||0;if(B>0||o.tears||o.nose||o.mouthB){g.save();g.globalAlpha=al;
    // película oscura (la cara empapada) cuando ya hay mucha
    if(B>.6){const fm=P3(.07,-.02,0);if(fm){const a=clamp((B-.6)*.4,0,.28);const s3=g.createRadialGradient(fm[0],fm[1],r*.2,fm[0],fm[1],r*1.0);s3.addColorStop(0,BLD(a*.5,ir));s3.addColorStop(1,BLD(0,ir));g.fillStyle=s3;g.beginPath();g.arc(fm[0],fm[1],r,0,7);g.fill()}}
    const rad=.098*(cfg.s||1);
    for(const p of PORES){const k=B-p.s;if(k<=0)continue;const n=vN(vC([0,0,0],F,p.f,U,p.u,R,p.r));const pos=vC(c,n,rad);const v=vD(n,vN(vS(camP,pos)));if(v<.05)continue;
      const sz=p.sz*clamp(k/.06)*(cfg.s||1),L=p.run>.7?clamp((k-.15)*(p.run-.55)*.5*(.45+hash(p.seed*1.9)),0,.075):0;
      if(L>.004){const pts=runOnHead(c,n,L,rad),wv=.65+.7*hash(p.seed*2.3);streak(g,K,c,pts,sz*1.25*wv,sz*.5*wv,ir,.88,camP)}
      const s=K.P(...pos);if(!s)continue;const rr=Math.max(.7,sz*K.F/s[2]);g.fillStyle=BLD(.95,ir);g.beginPath();g.arc(s[0],s[1],rr,0,7);g.fill();
      if(rr>2){g.fillStyle=ir?'rgba(240,240,240,.55)':'rgba(255,230,230,.35)';g.beginPath();g.arc(s[0]-rr*.3,s[1]-rr*.35,rr*.28,0,7);g.fill()}}
    // lágrimas de sangre, la nariz y la boca
    const tear=o.tears||0;if(tear>0)[-1,1].forEach(sd=>[[.084,-.004,sd*.024],[.08,-.006,sd*.05]].forEach(([f,u,rr],i)=>{const s0=vC(c,F,f,U,u,R,rr),n=vN(vS(s0,c));const L=clamp(.02+.15*tear*(i?.8:1),0,.2);
      streak(g,K,c,[s0,...runOnHead(c,n,L,rad).slice(1)],.009*(i?.8:1),.0055,ir,.95,camP)}));
    if(o.nose>0)[-1,1].forEach(sd=>{const s0=vC(c,F,.11,U,-.044,R,sd*.012),n=vN(vS(s0,c));streak(g,K,c,[s0,...runOnHead(c,n,clamp(.01+.09*o.nose,0,.12),rad).slice(1)],.008,.006,ir,.95,camP)});
    if(o.mouthB>0)[-1,1].forEach(sd=>{const s0=vC(c,F,.088,U,-.064,R,sd*.02),n=vN(vS(s0,c));streak(g,K,c,[s0,...runOnHead(c,n,clamp(.01+.1*o.mouthB,0,.12),rad).slice(1)],.007,.005,ir,.9,camP)});
    g.restore()}}
// el cuello y el pecho de la camiseta empapados (de pie o sentada)
function collarStain(g,K,J,k,ir){if(k<=0)return;const up=J.up,c=vC(J.nb,up.U,-.05,up.F,.1);const pts=[];for(let i=0;i<18;i++){const a=i/18*Math.PI*2,rr=(.07+.09*k)*(1+.18*Math.sin(3*a+1)+.1*Math.sin(5*a+2));const p=K.P(...vC(c,up.R,Math.cos(a)*rr*.9,up.U,Math.sin(a)*rr*1.3-.04*k));if(!p)return;pts.push(p)}
  g.fillStyle=BLD(.8,ir);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  for(let i=0;i<5;i++){const a=K.P(...vC(c,up.R,(i-2)*.035,up.U,-.06*k)),b=K.P(...vC(c,up.R,(i-2)*.035+.01,up.U,-.06*k-.06-.12*k*hash(i*3.3)));if(a&&b){g.strokeStyle=BLD(.8,ir);g.lineWidth=Math.max(1,K.F*.012/a[2]);g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}
// las palmas: la mano manchada (dorso con regueros) y lo que gotea
function handBlood(g,K,a,k,ir){if(k<=0)return;const m=vM(a.wr,a.ht,.6),q=K.P(...m);if(!q)return;const s=K.F/q[2];g.fillStyle=BLD(.75*clamp(k),ir);g.beginPath();g.ellipse(q[0],q[1],s*.035,s*.03,0,0,7);g.fill();
  for(let i=0;i<3;i++){const b=K.P(...vC(m,[0,-1,0],.02+.05*k*hash(i+2),[1,0,0],(i-1)*.012));if(b){g.strokeStyle=BLD(.8,ir);g.lineWidth=Math.max(.8,s*.007);g.beginPath();g.moveTo(q[0]+(i-1)*s*.012,q[1]);g.lineTo(b[0],b[1]);g.stroke()}}}
// ================== S19: LA GENTE DEL DEPÓSITO ==================
// el motorista (25 años, pálido, raspones de la caída); el celador en 2026 (el narrador, 64 años); el forense (2004 y 2026, gafas de pasta)
const MOTO={s:1,skin:[226,204,192],hair:'#2a1f18',hairDot:.016,hairMinU:-.05,kind:'civ',top:[214,186,168],pants:[200,214,214],shoe:null,sleeve:'short',hairF:.04,hairU:.06,hairR:.98};
const VIEJO={s:1,skin:[216,188,172],hair:'#b6b2ac',hairDot:.016,hairMinU:.0,hair2:'#cfcbc4',brow:'rgba(150,146,140,.9)',kind:'civ',top:[216,188,172],pants:[200,214,214],shoe:null,sleeve:'short',hairF:.03,hairU:.05,hairR:.98};
const CEL={s:1,skin:[206,172,148],top:[214,220,218],pants:[206,212,210],shoe:[226,226,222],hair:'#211a14',sleeve:'short',kind:'civ',hairF:.04,hairU:.06,hairR:.98};
const FOR={s:1.02,skin:[212,178,154],top:[78,126,112],pants:[74,120,106],shoe:[226,226,222],hair:'#4c8270',hair2:'#3e6e5e',brow:'rgba(70,60,52,.9)',sleeve:'long',kind:'civ',hairF:.05,hairU:.07,hairR:1.0,
  glove:[226,222,200],apron:[226,230,232]};
const FOR26=Object.assign({},FOR,{skin:[208,178,160],top:[66,94,136],pants:[62,90,130],hair:'#5577a6',hair2:'#4a6a96',brow:'rgba(196,192,186,.95)',glove:[120,150,210],apron:[222,228,234]});
// el delantal de plástico (por delante del pecho, hasta las rodillas)
function apronDraw(g,K,J,cfg,lit,o){const s=J.s,up=J.up,fr=J.fr,cam=K.c,toC=vN([cam.x-J.chest[0],cam.y-J.chest[1],cam.z-J.chest[2]]);if(vD(up.F,toC)<-.15)return;
  const P=v=>K.P(...v);let pts=[vC(J.shC,up.U,-.05*s,up.R,-.11*s,up.F,.13*s),vC(J.shC,up.U,-.05*s,up.R,.11*s,up.F,.13*s),vC(J.chest,up.R,.2*s,up.F,.17*s),vC(J.pel,fr.U,.1*s,fr.R,.22*s,fr.F,.15*s),
    vC(J.pel,fr.U,-.6*s,fr.R,.23*s,fr.F,.2*s),vC(J.pel,fr.U,-.62*s,fr.R,0,fr.F,.21*s),vC(J.pel,fr.U,-.6*s,fr.R,-.23*s,fr.F,.2*s),vC(J.pel,fr.U,.1*s,fr.R,-.22*s,fr.F,.15*s),vC(J.chest,up.R,-.2*s,up.F,.17*s)];
  if(o.apronCut!=null){const cut=o.apronCut;[[4,3],[5,-1],[6,7]].forEach(([i,w])=>{const W0=w<0?vM(pts[3],pts[7],.5):pts[w],p=pts[i];if(p[1]<cut&&W0[1]>cut){const k=(W0[1]-cut)/(W0[1]-p[1]);pts[i]=vM(W0,p,k)}else if(W0[1]<=cut)pts[i]=W0})}
  const pts2=pts.map(P);
  if(pts2.some(p=>!p))return;pts=pts2;const L=lit(J.chest);g.save();g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=rgbma(cfg.apron,L*.92,.93);g.fill();g.clip();
  // pliegues y brillo del plástico
  const a=pts[0],b=pts[5];const gr=g.createLinearGradient(pts[8][0],pts[8][1],pts[2][0],pts[2][1]);gr.addColorStop(0,'rgba(0,0,0,.14)');gr.addColorStop(.35,'rgba(255,255,255,.12)');gr.addColorStop(.5,'rgba(0,0,0,.05)');gr.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  // la sangre del delantal (o.apronB 0..1): salpicaduras y un chorreón
  const B=o.apronB||0;if(B>0){for(let i=0;i<40*B;i++){const u=hash(i*3.7),v=hash(i*5.9);const p=P(vC(J.pel,fr.U,(.35-.7*u*u)*s,fr.R,(v-.5)*.36*s,fr.F,.2*s));if(!p)continue;const r=K.F*(.004+.012*hash(i*1.3)**2)/p[2];g.fillStyle=`rgba(${120*L|0},${8*L|0},${10*L|0},.9)`;g.beginPath();g.ellipse(p[0],p[1],r,r*1.4,0,0,7);g.fill()}
    const c0=P(vC(J.pel,fr.U,.25*s,fr.R,-.05*s,fr.F,.19*s)),c1=P(vC(J.pel,fr.U,(.25-.7*B)*s,fr.R,-.04*s,fr.F,.2*s));if(c0&&c1){g.strokeStyle=`rgba(${110*L|0},${6*L|0},${8*L|0},.85)`;g.lineWidth=Math.max(1,K.F*.03/c0[2]);g.lineCap='round';g.beginPath();g.moveTo(c0[0],c0[1]);g.lineTo(c1[0],c1[1]);g.stroke()}}
  g.restore();
  // la tira del cuello
  const n0=P(vC(J.shC,up.U,-.05*s,up.R,-.1*s,up.F,.12*s)),n1=P(vC(J.nb,up.R,-.05*s,up.F,-.02*s)),n2=P(vC(J.nb,up.R,.05*s,up.F,-.02*s)),n3=P(vC(J.shC,up.U,-.05*s,up.R,.1*s,up.F,.12*s));
  if(n0&&n1&&n2&&n3){g.strokeStyle=rgbm(cfg.apron,L*.8);g.lineWidth=Math.max(1,K.F*.012/n0[2]);g.beginPath();g.moveTo(n0[0],n0[1]);g.lineTo(n1[0],n1[1]);g.moveTo(n3[0],n3[1]);g.lineTo(n2[0],n2[1]);g.stroke()}}
// lo que se añade a la cara: gorro, mascarilla, gafas, lágrimas (transparentes), raspones
faceHead=(orig=>function(g,K,c,fr,cfg,lt,o={}){orig(g,K,c,fr,cfg,lt,o);const {R,U,F}=fr,q=K.P(...c);if(!q)return;const sc=K.F/q[2],r=.1*sc*(cfg.s||1),hs=cfg.s||1;
  const cam=K.c,camP=[cam.x,cam.y,cam.z],toC=vN(vS(camP,c)),fv=vD(F,toC);const S=(f,u,rr)=>{const p=vC(c,F,f*hs,U,u*hs,R,rr*hs);return K.P(...p)};
  const onS=(u,rr,lift=0)=>{const f=Math.sqrt(Math.max(0,.0104-u*u*.9-rr*rr))+lift;return [f,u,rr]};
  const vis=(f,u,rr)=>{const n=vN(vC([0,0,0],F,f,U,u,R,rr));return vD(n,vN(vS(camP,vC(c,F,f*hs,U,u*hs,R,rr*hs))))>-.02};
  // el borde del gorro sobre la frente
  if(o.cap){const pts=[];for(let i=0;i<=16;i++){const a=-1.6+i/16*3.2,p=[Math.cos(a)*.096,.045+.012*Math.cos(a),Math.sin(a)*.096];if(!vis(...p))continue;const s2=S(...p);if(s2)pts.push(s2)}
    if(pts.length>1){g.strokeStyle=rgbm(o.cap,lt*.82);g.lineWidth=Math.max(1,r*.07);g.lineCap='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}}
  if(fv<=.02)return;g.save();g.globalAlpha=clamp((fv-.02)/.3);
  // los raspones de la caída (la mejilla y la frente del lado izquierdo; scrape 0..1)
  if(o.scrape>0){[[.055,.058],[.035,.064],[-.03,.06],[-.045,.052]].forEach(([u0,r0],i)=>{for(let j=0;j<16;j++){const u=u0+(hash(i*13+j*1.1)-.5)*.024,rr=r0+(hash(i*17+j*2.3)-.5)*.014,p=onS(u,rr,.001);if(!vis(...p))continue;const s2=S(...p);if(!s2)continue;const q=K.F*hs/s2[2];
    g.fillStyle=rgbma(j%3?[160,70,58]:[120,36,30],lt,(.25+.35*hash(i+j*3.3))*o.scrape);g.beginPath();g.ellipse(s2[0],s2[1],q*(.002+.004*hash(j*5.1+i)),q*(.0015+.002*hash(j*2.7)),hash(j)*3,0,7);g.fill()}})}
  if(o.stubble>0){for(let j=0;j<90;j++){const u=-.045-.06*hash(j*1.3),rr=(hash(j*2.9)-.5)*.13,p=onS(u,rr,.001);if(Math.abs(rr)<.02&&u>-.07&&u<-.05)continue;if(!vis(...p))continue;const s2=S(...p);if(!s2)continue;g.fillStyle=`rgba(40,30,26,${.18*o.stubble})`;g.beginPath();g.arc(s2[0],s2[1],Math.max(.6,K.F*.0025*hs/s2[2]),0,7);g.fill()}}
  // la mascarilla (de la nariz a la barbilla), con sus pliegues y las cintas a las orejas
  if(o.mask){const col=o.mask,top=.004,bot=-.105,w=.072,pt=(u,rr)=>{let f=Math.sqrt(Math.max(0,.0108-u*u*.85-rr*rr*.92))+.006;f+=.014*Math.exp(-(rr*rr/.0007+(u+.025)*(u+.025)/.0016));return S(f,u,rr)};
    const P=[];for(let i=0;i<=8;i++)P.push(pt(top-.006*Math.sin(i/8*Math.PI),-w+2*w*i/8));for(let i=1;i<=6;i++)P.push(pt(top-(top-bot)*i/6,w*(1-.12*i/6)));for(let i=1;i<=8;i++)P.push(pt(bot,w*.88-2*w*.88*i/8));for(let i=1;i<6;i++)P.push(pt(bot+(top-bot)*i/6,-w*(.88+.12*i/6)));
    if(!P.some(p=>!p)){g.fillStyle=rgbm(col,lt*.95);g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
      g.strokeStyle=rgbma(col,lt*.7,.8);g.lineWidth=Math.max(.6,r*.016);[-.03,-.055,-.08].forEach(u=>{g.beginPath();for(let i=0;i<=8;i++){const p=pt(u,-w*.9+1.8*w*.9*i/8);if(p)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()});
      [[top-.004,1],[bot+.01,1]].forEach(([u])=>[-1,1].forEach(sd=>{const a=pt(u,sd*w*.95),b=S(0,.0,sd*.096);if(a&&b&&vis(0,0,sd*.096)){g.strokeStyle=rgbm(col,lt*.75);g.lineWidth=Math.max(.6,r*.012);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}));
      if(o.maskB>0){g.fillStyle=`rgba(${120*lt|0},8,10,${.85*o.maskB})`;for(let i=0;i<14*o.maskB;i++){const p=pt(-.03-hash(i*3.1)*.07,(hash(i*5.3)-.5)*.12);if(p){const rr=Math.max(.6,r*(.01+.03*hash(i*1.7)**2));g.beginPath();g.arc(p[0],p[1],rr,0,7);g.fill()}}}}}
  // las gafas de pasta (las mismas en 2004 y en 2026)
  if(o.glasses){const col=o.glasses===true?[24,20,18]:o.glasses;[-1,1].forEach(sd=>{const P=[];for(let i=0;i<20;i++){const a=i/20*Math.PI*2,ex=Math.cos(a),ey=Math.sin(a),rx=.026*Math.sign(ex)*Math.pow(Math.abs(ex),.7),ry=.019*Math.sign(ey)*Math.pow(Math.abs(ey),.7);P.push(S(.118,.013+ry,sd*.036+rx))}
      if(P.some(p=>!p))return;g.fillStyle=`rgba(180,200,210,${.12})`;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
      g.strokeStyle=rgbm(col,lt);g.lineWidth=Math.max(1,r*.05);g.stroke();
      // el reflejo del fluorescente en el cristal
      const a=P[13],b=P[16];if(a&&b){g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=Math.max(.6,r*.02);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
      const t0=S(.112,.02,sd*.062),t1=S(.03,.02,sd*.1);if(t0&&t1&&sd*vD(R,toC)>-.3){g.strokeStyle=rgbm(col,lt*.9);g.lineWidth=Math.max(.8,r*.04);g.beginPath();g.moveTo(t0[0],t0[1]);g.lineTo(t1[0],t1[1]);g.stroke()}});
    const b0=S(.118,.018,-.011),b1=S(.122,.022,0),b2=S(.118,.018,.011);if(b0&&b1&&b2){g.strokeStyle=rgbm(col,lt);g.lineWidth=Math.max(1,r*.045);g.beginPath();g.moveTo(b0[0],b0[1]);g.quadraticCurveTo(b1[0],b1[1],b2[0],b2[1]);g.stroke()}}
  // lágrimas de verdad (transparentes): del rabillo del ojo hacia la oreja (tumbado) o hacia la barbilla (de pie)
  if(o.ctears>0){const rad=.098*hs;[-1,1].forEach(sd=>{const s0=vC(c,F,.078*hs,U,.006*hs,R,sd*.054*hs),n=vN(vS(s0,c));const pts=[s0,...runOnHead(c,n,clamp(.015+.11*o.ctears,0,.13),rad).slice(1)];
    const Sp=[];for(const p of pts){const nn=vN(vS(p,c));if(vD(nn,vN(vS(camP,p)))<0)break;const s2=K.P(...p);if(!s2)break;Sp.push(s2)}if(Sp.length<2)return;
    g.lineCap='round';g.lineJoin='round';g.strokeStyle=rgbma(vM(cfg.skin,[150,110,110],.3),lt*.92,.3);g.lineWidth=Math.max(1,K.F*.005/Sp[0][2]);g.beginPath();Sp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=Math.max(.6,K.F*.0012/Sp[0][2]);g.beginPath();Sp.forEach((p,i)=>i?g.lineTo(p[0]-.5,p[1]-.5):g.moveTo(p[0]-.5,p[1]-.5));g.stroke();
    const e=Sp[0];g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(e[0],e[1],Math.max(.8,K.F*.003/e[2]),0,7);g.fill();const z=Sp[Sp.length-1];g.fillStyle='rgba(235,235,240,.55)';g.beginPath();g.arc(z[0],z[1],Math.max(.8,K.F*.0035/z[2]),0,7);g.fill()})}
  g.restore()})(faceHead);
