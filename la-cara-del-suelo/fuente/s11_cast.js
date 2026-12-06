// ================== EL QUE ALQUILÓ LA CASA ==================
// Jersey oscuro, vaqueros, zapatillas de casa y gafas. Todo lo que coge (la bolsa, el trapo, el pico, la llana, la pala, el cráneo)
// va pegado a sus manos, y sus pies y rodillas se apoyan en el suelo (o en el fondo del agujero).
const MANC={s:1,skin:[196,160,136],top:[64,64,68],pants:[66,74,92],shoe:[34,30,28],hair:'#2a221c',sleeve:'long',kind:'civ',glasses:1,hairF:.04,hairU:.06,hairR:.98};
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// girar en el sitio: pasitos alternos (empieza el pie del lado del giro)
function turnFeet(x,z,yA,yB,k,w=.11,fy=.075){const ns=Math.max(2,Math.ceil(Math.abs(yB-yA)/.7)),lead=yB>yA?1:0;
  const stance=(yw,j)=>{const R=[Math.cos(yw),0,-Math.sin(yw)],sd=j?1:-1;return [x+R[0]*sd*w,fy,z+R[2]*sd*w]};
  const ph=clamp(k)*ns,i=Math.min(ns-1,Math.floor(ph)),f=ph-i,yawAt=m=>lerp(yA,yB,m/ns),foot=s=>(s+lead)%2;
  return [0,1].map(j=>{let last=-1;for(let s=0;s<i;s++)if(foot(s)===j)last=s;if(k>=1){last=-1;for(let s=0;s<ns;s++)if(foot(s)===j)last=s;return stance(last<0?yA:yawAt(last+1),j)}
    const from=stance(last<0?yA:yawAt(last+1),j);if(foot(i)===j){const to=stance(yawAt(i+1),j),p=vM(from,to,ease(f));p[1]+=.07*Math.sin(Math.PI*f);return p}return from})}
const turnSteps=(yA,yB)=>Math.max(2,Math.ceil(Math.abs(yB-yA)/.7));
// andando: las manos se balancean al revés que las piernas
function walkP(G,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py+(o.dy||0),pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,MANC),up=J0.up,sw=G.swing||0;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
// de rodillas: las rodillas en el suelo, las espinillas planas hacia atrás; sit 0 = erguido, 1 = sentado sobre los talones
function kneelP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,sit=o.sit??0,w=.12,fy=o.fy||0;const py=lerp(.56,.38,sit)+fy,hy=py-.055-fy,f=Math.sqrt(Math.max(0,.45*.45-(hy-.06)**2));
  const kn=j=>{const sd=j?1:-1;return [x+R[0]*sd*w+F[0]*f,.06+fy,z+R[2]*sd*w+F[2]*f]};
  const feet=[0,1].map(j=>{const k=kn(j);return [k[0]-F[0]*.42,.075+fy,k[2]-F[2]*.42]});
  return Object.assign({x,z,yaw,py,pitch:o.pitch??.08,feet,knee:[0,1].map(()=>vC([0,0,0],F,1,[0,1,0],-.4)),toe:[0,1].map(()=>vC([0,0,0],F,-1,[0,1,0],-.2))},o.set||{})}
const restHand=(J,j)=>vC(J.arms[j].sh,J.up.U,-.5,J.up.F,.06,J.up.R,(j?1:-1)*.06);
// ---------- objetos ----------
function stick(Q,a,b,col,wid,bias=.05){lineItem(Q,[a,vM(a,b,.5),b],col,wid,{bias})}
// el pico: mango de madera (G = agarre de abajo, d = dirección del mango) y la cabeza de hierro
function pickItem(Q,G,d,side){const L=.86,Hd=vC(G,d,L),s=vN(vX(side,d)),sg=s[1]<0?1:-1;stick(Q,vC(G,d,-.04),Hd,[150,120,80],.032,.07);
  stick(Q,vC(Hd,s,-.2*sg),vC(Hd,s,.27*sg),[70,70,74],.045,.08);return {head:Hd,tip:vC(Hd,s,.27*sg)}}
// la pala: mango, y la hoja plana al final (con tierra si va cargada)
function shovelItem(Q,G,d,side,load,clip){const L=.82,B0=vC(G,d,L),B1=vC(B0,d,.28),r=vN(vX(d,side).every(v=>Math.abs(v)<1e-6)?[1,0,0]:side);let A=vC(G,d,-.06),E=B0;
  // en la pasada normal solo se pinta lo que asoma por encima del suelo (lo de dentro del agujero va en la pasada de antes)
  if(clip){if(A[1]<0&&E[1]<0)return {blade:B1};if(E[1]<0){E=vM(A,E,A[1]/(A[1]-E[1]))}else if(A[1]<0){A=vM(E,A,E[1]/(E[1]-A[1]))}}
  stick(Q,A,E,[150,120,80],.03,.07);const P=[vC(B0,r,-.11),vC(B0,r,.11),vC(B1,r,.1),vC(B1,r,-.1)];if(clip&&P.some(q=>q[1]<0))return {blade:B1};quadW(Q,P,[120,122,126],{bias:.075});
  if(load>0){const c=vC(vM(B0,B1,.5),[0,1,0],.03);Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:.09,f:(g,K,it)=>{const q=K.P(...c);if(!q)return;const r2=K.F*.1*load/q[2];g.fillStyle=rgbm([96,80,62],clamp(it.L,.05,1.2));g.beginPath();g.ellipse(q[0],q[1],r2*1.1,r2*.7,0,0,7);g.fill()}})}
  return {blade:B1}}
// la llana: mango corto y la hoja plana (paralela al suelo)
function trowelItem(Q,h,yaw,y){const f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],c=[h[0]+f[0]*.06,y,h[2]+f[2]*.06];stick(Q,h,[c[0],y+.04,c[2]],[120,90,60],.025,.08);
  quadW(Q,[vC(c,r,-.07,f,-.03),vC(c,r,.07,f,-.03),vC(c,f,.17),vC(c,f,.17)],[150,152,156],{bias:.06})}
// el trapo: un pañuelo arrugado
function clothItem(Q,h,lit){Q.push({p:[h,vA(h,[.01,0,0]),vA(h,[0,.01,0])],c:[0,0,0],a:0,bias:.09,f:(g,K)=>{const q=K.P(...h);if(!q)return;const r=K.F*.06/q[2],L=lit(h);g.fillStyle=rgbm([200,196,186],L);g.beginPath();for(let i=0;i<9;i++){const a=i/9*6.28,rr=r*(.7+.5*hash(i*3.3));i?g.lineTo(q[0]+Math.cos(a)*rr,q[1]+Math.sin(a)*rr*.7):g.moveTo(q[0]+Math.cos(a)*rr,q[1]+Math.sin(a)*rr*.7)}g.closePath();g.fill()}})}
// bolsa de plástico de la compra (cuelga de la mano o descansa en la mesa)
function bagItem(Q,top,lit,onTable){const c=onTable?vA(top,[0,.13,0]):vA(top,[0,-.17,0]);Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const q=K.P(...c),t=K.P(...(onTable?vA(top,[0,.27,0]):top));if(!q||!t)return;const s=K.F/q[2],L=lit(c);
  g.fillStyle=rgbm([214,212,204],L);g.beginPath();g.moveTo(t[0]-s*.05,t[1]);g.quadraticCurveTo(q[0]-s*.2,q[1]-s*.05,q[0]-s*.15,q[1]+s*.15);g.lineTo(q[0]+s*.15,q[1]+s*.15);g.quadraticCurveTo(q[0]+s*.2,q[1]-s*.05,t[0]+s*.05,t[1]);g.closePath();g.fill();
  g.fillStyle=rgbm([120,40,36],L);g.fillRect(q[0]-s*.08,q[1]+s*.02,s*.16,s*.035);g.strokeStyle=rgbm([160,156,150],L);g.lineWidth=Math.max(1,s*.006);g.beginPath();g.moveTo(q[0]-s*.1,q[1]-s*.08);g.lineTo(q[0]-s*.04,q[1]+s*.12);g.stroke()}})}
// cubo de cinc (con agua o con mortero) y su asa
function bucketItem(Q,x,z,lit,fill){cylItem(Q,x,z,0,.3,.13,.16,[150,152,150],{lit,topCol:fill||[70,80,90],post:(g,K,L)=>{const pts=[];for(let i=0;i<=10;i++){const a=Math.PI*i/10,p=K.P(x+Math.cos(a)*.16,.3+Math.sin(a)*.1,z);if(!p)return;pts.push(p)}g.strokeStyle=rgbm([90,90,90],L);g.lineWidth=Math.max(1,K.F*.006/pts[5][2]);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}
// el montón de tierra
function pileItem(Q,x,z,r,h,lit){if(h<.01)return;Q.push({p:[[x-r,0,z],[x+r,0,z],[x,h,z]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{const n=7;for(let i=0;i<n;i++){const y=h*i/n,rr=r*(1-Math.pow(i/n,1.5))+.01,pts=[];for(let k=0;k<22;k++){const a=k/22*6.28,j=1+.12*(hash(i*7+k*1.3)-.5);const p=K.P(x+Math.cos(a)*rr*j,y,z+Math.sin(a)*rr*j*.85);if(!p)return;pts.push(p)}
    g.fillStyle=rgbm([100,84,64],lit([x,y,z])*lerp(.6,1.05,i/n));g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
  for(let i=0;i<30;i++){const a=hash(i*3.1)*6.28,rr=r*Math.sqrt(hash(i*5.3))*.9,y=h*(1-Math.pow(rr/r,1.4))*.9,p=K.P(x+Math.cos(a)*rr,y,z+Math.sin(a)*rr*.85);if(!p)continue;const s=K.F*(.01+.015*hash(i))/p[2];g.fillStyle=hash(i*9)<.5?rgbm([60,50,40],lit([x,y,z])):rgbm([150,140,120],lit([x,y,z]));g.beginPath();g.ellipse(p[0],p[1],s*1.3,s,0,0,7);g.fill()}}})}
// un cráneo: se dibuja según desde dónde lo mira la cámara (de frente: cuencas, nariz y dientes; de lado: el perfil)
function skullItem(Q,c,yaw,lit,o={}){Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:o.bias??.1,f:(g,K)=>skullDraw(g,K,c,yaw,lit(c),o)})}
function skullDraw(g,K,c,yaw,L,o={}){const q=K.P(...c);if(!q)return;const s=K.F*(o.s||1)/q[2],cam=K.c,toC=vN([cam.x-c[0],cam.y-c[1],cam.z-c[2]]),F=[Math.sin(yaw),0,Math.cos(yaw)],fv=vD(F,toC),R=[Math.cos(yaw),0,-Math.sin(yaw)],rv=vD(R,toC);
  const bone=m=>rgbm([214,204,180],L*m),P=(f,u,r)=>K.P(c[0]+F[0]*f+R[0]*r,c[1]+u,c[2]+F[2]*f+R[2]*r);
  g.save();g.fillStyle=bone(.62);const j=P(.055,-.06,0);if(j){g.beginPath();g.ellipse(j[0],j[1],s*.05,s*.035,0,0,7);g.fill()}
  const gr=g.createRadialGradient(q[0]-s*.03,q[1]-s*.04,s*.01,q[0],q[1],s*.11);gr.addColorStop(0,bone(1.1));gr.addColorStop(.7,bone(.85));gr.addColorStop(1,bone(.55));g.fillStyle=gr;g.beginPath();g.ellipse(q[0],q[1]-s*.01,s*(.075+.02*Math.abs(rv)),s*.08,0,0,7);g.fill();
  if(fv>-.2){const a=clamp((fv+.2)/.5);g.globalAlpha=a;[-1,1].forEach(sd=>{const e=P(.07,-.005,sd*.028);if(e){g.fillStyle='rgba(10,8,6,.92)';g.beginPath();g.ellipse(e[0],e[1],s*.021*Math.max(.3,fv),s*.02,0,0,7);g.fill()}});
    const n=P(.085,-.035,0);if(n){g.fillStyle='rgba(14,10,8,.85)';g.beginPath();g.moveTo(n[0],n[1]-s*.014);g.lineTo(n[0]-s*.01,n[1]+s*.01);g.lineTo(n[0]+s*.01,n[1]+s*.01);g.closePath();g.fill()}
    const t=P(.075,-.065,0);if(t){g.fillStyle=bone(.95);g.fillRect(t[0]-s*.03,t[1]-s*.008,s*.06,s*.016);g.strokeStyle='rgba(30,24,18,.7)';g.lineWidth=Math.max(.6,s*.003);for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(t[0]+i*s*.008,t[1]-s*.008);g.lineTo(t[0]+i*s*.008,t[1]+s*.008);g.stroke()}}}
  if(o.dirt){g.globalAlpha=1;g.fillStyle='rgba(70,56,40,.55)';g.beginPath();g.ellipse(q[0]+s*.02,q[1]-s*.03,s*.05,s*.03,.4,0,7);g.fill()}g.restore()}
// huesos largos (fémur, tibia) tirados en el suelo o sobre papel
function boneItem(Q,a,b,lit){Q.push({p:[a,b,vA(a,[0,.01,0])],c:[0,0,0],a:0,bias:.09,f:(g,K)=>{const A=K.P(...a),B=K.P(...b);if(!A||!B)return;const s=K.F/A[2],L=lit(vM(a,b,.5));g.fillStyle=rgbm([206,196,170],L*.75);capsule(g,A,B,s*.014,s*.014);g.fillStyle=rgbm([206,196,170],L);
  [A,B].forEach(P=>{g.beginPath();g.ellipse(P[0],P[1],s*.026,s*.018,0,0,7);g.fill()})}})}
// papel de periódico extendido en el suelo
function paperItem(Q,x0,z0,x1,z1,lit,seed){const P=[[x0,.004,z1],[x1,.004,z1],[x0,.004,z0],[x1,.004,z0]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.01,f:(g,K)=>texQuad(g,K,P,300,200,x=>{x.fillStyle='#d8d4c6';x.fillRect(0,0,300,200);x.fillStyle='#222';x.font='bold 22px EBG';x.fillText('DIARIO',12,26);
  for(let c=0;c<4;c++)for(let i=0;i<20;i++){x.fillStyle='rgba(30,30,30,.45)';x.fillRect(12+c*72,40+i*8,60*(.7+.3*hash(seed+c*31+i)),3)}x.fillStyle='rgba(30,30,30,.6)';x.fillRect(160,40,120,70)},{L:lit([(x0+x1)/2,0,(z0+z1)/2]),fk:0,fc:[0,0,0]})})}
// saco de rafia (con los huesos dentro)
function sackItem(Q,x,z,lit){const c=[x,.22,z];Q.push({p:[[x-.2,0,z],[x+.2,0,z],[x,.45,z]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const q=K.P(...c),b=K.P(x,0,z);if(!q||!b)return;const s=K.F/q[2],L=lit(c);g.fillStyle=rgbm([200,196,180],L*.85);g.beginPath();
  g.moveTo(b[0]-s*.2,b[1]);g.quadraticCurveTo(b[0]-s*.26,q[1],b[0]-s*.12,q[1]-s*.24);g.lineTo(b[0]+s*.14,q[1]-s*.26);g.quadraticCurveTo(b[0]+s*.27,q[1],b[0]+s*.2,b[1]);g.closePath();g.fill();
  g.strokeStyle=rgbm([140,136,120],L);g.lineWidth=Math.max(1,s*.004);for(let i=0;i<8;i++){g.beginPath();g.moveTo(b[0]-s*.2+i*s*.05,b[1]);g.lineTo(b[0]-s*.13+i*s*.04,q[1]-s*.24);g.stroke()}
  g.fillStyle=rgbm([210,200,176],L);[[-.06,-.29],[.05,-.31]].forEach(([dx,dy])=>{g.beginPath();g.ellipse(b[0]+s*dx,q[1]+s*dy,s*.025,s*.018,0,0,7);g.fill()})}})}
// trozos de cemento que saltan con cada golpe de pico (caen y se quedan)
function chipsItem(Q,T,since,lit,seed){if(since<0)return;Q.push({p:[T,vA(T,[.01,0,0]),vA(T,[0,.01,0])],c:[0,0,0],a:0,bias:.12,nocull:1,f:(g,K)=>{for(let i=0;i<12;i++){const a=hash(seed+i*3.3)*6.28,v=.6+hash(seed+i*1.7)*1.4,vy=1.2+hash(seed+i*5.1)*1.6,tt=Math.min(since,vy/4.9);
    const p=[T[0]+Math.cos(a)*v*tt*.5,Math.max(.005,T[1]+vy*tt-4.9*tt*tt),T[2]+Math.sin(a)*v*tt*.5],q=K.P(...p);if(!q)continue;const s=K.F*(.008+.008*hash(i))/q[2];g.fillStyle=rgbm([200,196,186],lit(p));g.fillRect(q[0]-s,q[1]-s,2*s,2*s)}
  if(since<.6){const q=K.P(T[0],T[1]+.08,T[2]);if(q)glowAt(g,q[0],q[1],K.F*(.12+.25*since)/q[2],[220,216,206],.35*(1-since/.6))}}})}
