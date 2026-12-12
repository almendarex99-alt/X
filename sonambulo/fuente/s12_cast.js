// ================== ÉL (y el otro) ==================
// Pijama claro de rayas finas, descalzo. El que vuelve de fuera (y el que entra la tercera noche) trae los pies y los bajos del pijama
// llenos de barro; por la mañana, él también.
const MANC={s:1,skin:[196,160,136],top:[178,182,190],pants:[170,174,184],shoe:null,hair:'#2a221c',sleeve:'long',kind:'pyj',trim:[64,66,78],hairF:.04,hairU:.06,hairR:.98};
const MANM=Object.assign({},MANC,{mud:1,mudCol:[62,52,42]});
// sonámbulo andando: brazos casi quietos, cabeza al frente
function sleepWalkP(G,o={}){G.swing=(G.swing||0)*(o.sw??.25);const p=walkP(G,{pitch:o.pitch??.0});p.hp=o.hp??.02;return p}
// ---------- en la cama (dormitorio: cabecero contra la pared izquierda, x hacia los pies) ----------
const BED={x0:-1.55,x1:.45,z0:.95,z1:2.35,top:.5};
const LIE={x:-.62,z:1.85};                       // pelvis del que duerme (en la mitad del fondo de la cama)
// tumbado boca arriba: cabeza hacia -x sobre la almohada, piernas estiradas bajo la colcha
function lieP(o={}){const x=LIE.x,z=LIE.z,yaw=Math.PI/2;
  const p={x,z,yaw,py:.57,pitch:-Math.PI/2+.05,roll:o.roll||0,tw:0,hunch:o.hunch??.22,hy:o.hy||0,hp:o.hp??.42,hr:o.hr||0,
    feet:[[x+.84,.58,z+.11],[x+.84,.58,z-.11]],knee:[[.2,1,0],[.2,1,0]],toe:[[.35,1,0],[.35,1,0]]};
  p.hands=[[x-.2,.64,z+.09],[x-.14,.64,z-.08]];p.elb=[[0,-.6,1],[0,-.6,-1]];
  if(o.armOut){p.hands[1]=[x-.25,.6,z-.42];p.elb[1]=[0,-.5,-1]}return p}
// incorporarse en la cama (k 0 tumbado → 1 sentado, las piernas siguen bajo la colcha)
function sitUpP(k,o={}){const A=lieP(o),x=LIE.x,z=LIE.z;const p=Object.assign({},A);p.pitch=lerp(A.pitch,-.08,k);p.hunch=lerp(A.hunch,.06,k);p.hp=lerp(A.hp,o.hpUp??.05,k);p.hy=o.hy||0;
  p.feet=[[x+.8,lerp(.6,.58,k),z+.11],[x+.8,lerp(.6,.58,k),z-.11]];p.knee=[[.2,1,0],[.2,1,0]];
  const J0=skJoints(p,MANC);const hk=[[x+.28,.6,z+.2],[x+.28,.6,z-.2]];p.hands=[vM(A.hands[0],hk[0],k),vM(A.hands[1],hk[1],k)];p.elb=[[-.2,-.4,1],[-.2,-.4,-1]];return p}
// sentado en el borde de la cama, los pies en el suelo (yaw = hacia dónde mira)
function sitEdgeP(x,z,yaw,o={}){const fr=skFrame(yaw),F=fr.F,R=fr.R,f0=[x,.075,z];
  const p={x,z,yaw,py:.6+.003*Math.sin((o.u||0)*1.7),pitch:o.pitch??.16,hunch:o.hunch??.14,tw:o.tw||0,hy:o.hy||0,hp:o.hp??.12,hr:o.hr||0,
    feet:[vC(f0,F,.5,R,-.13),vC(f0,F,.48,R,.13)],knee:[vC([0,0,0],F,1,[0,1,0],.5),vC([0,0,0],F,1,[0,1,0],.5)]};
  const J0=skJoints(p,MANC),kn=vC(J0.pel,F,.33,[0,1,0],-.02);p.hands=[vC(kn,R,-.1),vC(kn,R,.1)];p.elb=[vC([0,0,0],R,-.6,[0,1,0],-.3),vC([0,0,0],R,.6,[0,1,0],-.3)];return p}
// cabeza que mira a un punto (giro y cabeceo relativos al pecho)
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
// ---------- huellas de barro ----------
// las pisadas de un camino: dónde apoya cada pie y a qué distancia del camino (d) se apoya
const PRC={};
function printsOf(key,path,step=.55){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.015){const G=gait(path,d,MANC,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;
    last[j]=q;out.push({x:q[0],z:q[1],yaw:path.yaw(d),j,d})})}
  PRC[key]=out;return out}
// una huella: talón, planta y dedos (el pie izquierdo es el espejo del derecho)
function footprint(g,K,f,col,a){const F=[Math.sin(f.yaw),0,Math.cos(f.yaw)],R=[Math.cos(f.yaw),0,-Math.sin(f.yaw)],sd=f.j?1:-1,P=(fw,rt)=>K.P(f.x+F[0]*fw+R[0]*rt*sd,.004,f.z+F[2]*fw+R[2]*rt*sd);
  const pts=[[-.1,0],[-.11,.025],[-.095,.04],[-.04,.042],[.03,.05],[.07,.052],[.085,.035],[.08,-.01],[.05,-.03],[-.02,-.02],[-.07,-.028],[-.1,-.02]].map(([a1,b])=>P(a1,b-.005));if(pts.some(p=>!p))return;
  const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length;g.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${a*.35})`;g.beginPath();pts.forEach((p,i)=>{const q=[cx+(p[0]-cx)*1.3,cy+(p[1]-cy)*1.3];i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fill();
  g.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${a})`;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  [[.105,.04,.014],[.112,.018,.011],[.11,-.0,.01],[.104,-.017,.009],[.095,-.031,.008]].forEach(([fw,rt,r])=>{const c=P(fw,rt);if(!c)return;const s=K.F*r/c[2];g.beginPath();g.ellipse(c[0],c[1],s*1.1,s*.8,0,0,7);g.fill()})}
// todas las huellas de un camino hasta la distancia d (las primeras con más barro)
function printsItem(Q,key,path,d,lit,o={}){const P=printsOf(key,path,o.step||.55);const n=P.length;Q.push({p:[[0,.004,0],[1,.004,0],[0,.004,1]],c:[0,0,0],a:0,bias:o.bias??-4,nocull:1,f:(g,K)=>{
  P.forEach((f,i)=>{if(f.d>d)return;if(o.zmin!=null&&f.z<o.zmin)return;const k=i/Math.max(1,n-1),a=lerp(o.a0??.95,o.a1??.6,k);const L=Math.min(1,lit([f.x,0,f.z]));footprint(g,K,f,[30*L|0,24*L|0,18*L|0],a)})}})}
// ---------- objetos pequeños ----------
// la llave (con su anilla y una etiqueta blanca de cartón)
function keyItem(Q,c,dir,lit,o={}){Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:o.bias??.12,f:(g,K)=>{const a=K.P(...c),b=K.P(...vC(c,dir,.055));if(!a||!b)return;const s=K.F/a[2],L=lit(c);
  g.strokeStyle=rgbm([200,196,170],L*1.1);g.lineWidth=Math.max(1,s*.006);g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
  g.beginPath();g.arc(a[0],a[1],Math.max(1.2,s*.011),0,7);g.stroke();if(o.tag!==false){const t=K.P(...vC(c,dir,-.035,[0,1,0],-.02));if(t){g.fillStyle=rgbm([230,226,214],L);g.save();g.translate(t[0],t[1]);g.rotate(.5);g.fillRect(-s*.012,-s*.018,s*.024,s*.036);g.restore()}}}})}
// la campanilla de latón con su cordel (cuelga de un punto y se balancea: ang en radianes)
function bellItem(Q,top,ang,lit,o={}){const L0=o.len??.1,d=[Math.sin(ang)*(o.ax??1),-Math.cos(ang),Math.sin(ang)*(o.az??0)],b=vC(top,d,L0);Q.push({p:[top,b,vA(b,[.01,0,0])],c:[0,0,0],a:0,bias:o.bias??.15,f:(g,K)=>{const A=K.P(...top),B=K.P(...b);if(!A||!B)return;const s=K.F/B[2],L=lit(b);
  g.strokeStyle=rgbm([150,60,50],L);g.lineWidth=Math.max(.8,s*.004);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();
  const r=s*.022,an=Math.atan2(B[0]-A[0],B[1]-A[1]);g.save();g.translate(B[0],B[1]);g.rotate(-an);const gr=g.createLinearGradient(-r,0,r,0);gr.addColorStop(0,rgbm([120,96,40],L));gr.addColorStop(.45,rgbm([230,200,110],L*1.15));gr.addColorStop(1,rgbm([110,86,36],L));
  g.fillStyle=gr;g.beginPath();g.moveTo(-r*.45,-r*.1);g.quadraticCurveTo(-r*.6,r*.9,-r*1.1,r*1.5);g.lineTo(r*1.1,r*1.5);g.quadraticCurveTo(r*.6,r*.9,r*.45,-r*.1);g.closePath();g.fill();
  g.fillStyle=rgbm([60,50,30],L);g.beginPath();g.arc(0,r*1.6,r*.25,0,7);g.fill();g.restore()}})}
// balanceo de la campanilla: suma de golpes (cada golpe arranca un vaivén que se apaga)
function bellSwing(u,hits){let a=0;for(const [t0,amp] of hits){const d=u-t0;if(d<0)continue;a+=amp*Math.sin(d*13)*Math.exp(-d*2.6)}return a}
