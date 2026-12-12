// ================== LA CARNE, LOS BUITRES, EL PERRO Y LO QUE VIVE EN EL PAJAR ==================
const VT=15,GRV=9.8,TAU=Math.PI*2;
const bcol=(c,L,a)=>`rgba(${clamp(c[0]*L,0,255)|0},${clamp(c[1]*L,0,255)|0},${clamp(c[2]*L,0,255)|0},${a})`;
const inK=z=>z<=BZ+.02?1:Math.max(.05,Math.exp(-(z-BZ)*1.7));        // lo que está dentro del pajar, casi a oscuras
function doorClip(g,K,x0=DX0,x1=DX1){if(x1-x0<.02)return false;const s=projPts(K,[[x0,0,BZ],[x1,0,BZ],[x1,DH,BZ],[x0,DH,BZ]]);if(!s)return false;pathPts(g,s);g.clip();return true}
// ---------- dibujo sobre planos del mundo ----------
function ellY(g,K,cx,cz,rx,rz,rot,y,n=12){const ca=Math.cos(rot),sa=Math.sin(rot);g.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU,dx=Math.cos(a)*rx,dz=Math.sin(a)*rz;const q=K.P(cx+dx*ca-dz*sa,y,cz+dx*sa+dz*ca);if(!q)return false;i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.closePath();return true}
function blobY(g,K,cx,cz,r,seed,y,sx=1,n=22){g.beginPath();const f=[1,2,3,4].map(i=>hash(seed+i*.37)*TAU);for(let i=0;i<n;i++){const a=i/n*TAU,rr=r*(1+.22*Math.sin(2*a+f[0])+.14*Math.sin(3*a+f[1])+.09*Math.sin(5*a+f[2])+.06*Math.sin(9*a+f[3]));
  const q=K.P(cx+Math.cos(a)*rr*sx,y,cz+Math.sin(a)*rr);if(!q)return false;i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.closePath();return true}
// ================== LOS TROZOS DE CARNE ==================
// c: {x,z,y0,tl (cuando llega), s (tamaño), seed, k ('m' músculo, 'l' pulmón, 'g' tripa, 'b' cartílago), hit:{y,i,a,b} (choca con una sábana), gone (se lo llevan)}
function mkChunks(seed,n,o={}){const out=[];const cx=o.cx??PILE[0],cz=o.cz??PILE[2],R=o.R??1.25,t0=o.t0??-9,t1=o.t1??-9;
  for(let i=0;i<n;i++){const a=hash(seed+i*1.37)*TAU,r=R*Math.sqrt(hash(seed+i*2.71)),k='mmmmllgbb'[Math.floor(hash(seed+i*3.3)*9)];
    out.push({x:cx+Math.cos(a)*r*1.35,z:cz+Math.sin(a)*r*.7,y0:0,tl:lerp(t0,t1,hash(seed+i*4.9)),s:(o.s0??.09)+hash(seed+i*5.7)**2*(o.s1??.15),seed:seed+i*7.1,k})}return out}
function chunkTh(c){return c.hit?c.tl-Math.sqrt(2*c.hit.y/GRV):c.tl}
function chunkPos(c,u){if(u>=c.tl)return [c.x,c.y0,c.z];if(c.hit){const th=chunkTh(c);if(u<th)return [c.x,c.hit.y+VT*(th-u),c.hit.z??c.z];const d=u-th;return [c.x,Math.max(c.y0,c.hit.y-.5*GRV*d*d),lerp(c.hit.z??c.z,c.z,clamp(d/.4))]}return [c.x,c.y0+VT*(c.tl-u),c.z]}
function chunkVel(c,u){if(u>=c.tl)return 0;if(c.hit){const th=chunkTh(c);return u<th?VT:GRV*(u-th)}return VT}
const CHK={m:{a:[132,12,20],b:[200,48,52],c:[232,212,176]},l:{a:[190,96,108],b:[228,150,158],c:[120,30,44]},g:{a:[170,118,114],b:[218,172,162],c:[110,30,34]},b:{a:[150,26,30],b:[230,220,196],c:[236,226,200]}};
// un trozo: contorno irregular, brillo de mojado, grasa, fibras; en el aire, estela y gotas
function drawChunk(g,K,c,p,L,vel){const s=c.s,cc=CHK[c.k]||CHK.m,sd=c.seed;const C=K.P(p[0],p[1]+s*.32,p[2]);if(!C)return;const sc=K.F/C[2],r=s*sc;
  if(r<1.3){g.fillStyle=bcol(cc.a,L,1);g.fillRect(C[0]-1,C[1]-1,2.2,2.2);return}
  g.save();
  if(vel>1){const st=Math.min(vel/25,.8)*sc;g.fillStyle=bcol(cc.a,L*.9,.45);g.beginPath();g.ellipse(C[0],C[1]-st*.5,r*.75,r*.75+st*.5,0,0,TAU);g.fill();
    for(let j=0;j<6;j++){g.fillStyle=bcol([150,12,16],L,.85);const w=Math.max(1.4,r*.13);g.fillRect(C[0]+(hash(sd+j)-.5)*r*2.4,C[1]-r-st*(.3+hash(sd+j*2)*1.6),w,w+st*.12)}}
  else{g.fillStyle='rgba(40,0,2,.55)';g.beginPath();g.ellipse(C[0],C[1]+r*.42,r*1.08,r*.42,0,0,TAU);g.fill()}
  const ry=vel>1?.95:(.6+.16*hash(sd*2.1)),rot=hash(sd*3.3)*TAU,n=17,O=[];for(let i=0;i<n;i++){const a=i/n*TAU+rot,rr=r*(.62+.62*hash(sd+i*1.9)*(i%3?1:.7));O.push([C[0]+Math.cos(a)*rr,C[1]+Math.sin(a)*rr*ry])}
  const path=()=>{g.beginPath();const m=i=>{const A=O[i%n],B=O[(i+1)%n];return [(A[0]+B[0])/2,(A[1]+B[1])/2]};let q=m(n-1);g.moveTo(q[0],q[1]);for(let i=0;i<n;i++){q=m(i);g.quadraticCurveTo(O[i][0],O[i][1],q[0],q[1])}g.closePath()};
  if(c.k==='e'){const ew=r*1.0,eh=r*1.5;g.translate(C[0],C[1]);g.rotate(-.5);g.fillStyle=bcol([110,10,14],L,.85);g.beginPath();g.ellipse(-ew*.5,eh*.1,ew*.5,eh*.55,0,0,TAU);g.fill();
    g.fillStyle=bcol([226,182,160],L,1);g.beginPath();g.ellipse(0,0,ew*.62,eh*.62,0,0,TAU);g.fill();g.fillStyle=bcol([170,110,100],L,1);g.beginPath();g.ellipse(-ew*.05,-eh*.08,ew*.32,eh*.36,0,0,TAU);g.fill();
    g.fillStyle=bcol([90,40,36],L,1);g.beginPath();g.ellipse(-ew*.08,eh*.02,ew*.13,eh*.16,0,0,TAU);g.fill();g.fillStyle=bcol([150,12,16],L,.95);g.beginPath();g.ellipse(-ew*.62,0,ew*.12,eh*.55,0,0,TAU);g.fill();
    g.strokeStyle=bcol([236,190,90],L*1.15,1);g.lineWidth=Math.max(1,r*.12);g.beginPath();g.arc(ew*.05,eh*.78,ew*.32,0,TAU);g.stroke();g.fillStyle=`rgba(255,250,210,${.8*Math.min(1,L)})`;g.beginPath();g.arc(ew*.25,eh*.62,Math.max(1,r*.09),0,TAU);g.fill();
    g.restore();return}
  if(c.k==='g'){ // tripa: lazos de tubo
    for(let j=0;j<4;j++){const a0=hash(sd+j*3.1)*TAU,cx=C[0]+(hash(sd+j*1.7)-.5)*r*.9,cy=C[1]+(hash(sd+j*2.3)-.5)*r*.5,rr=r*(.35+hash(sd+j)*.3);g.lineCap='round';
      g.strokeStyle=bcol(cc.a,L*.7,1);g.lineWidth=r*.44;g.beginPath();g.ellipse(cx,cy,rr,rr*ry,0,a0,a0+4.2);g.stroke();g.strokeStyle=bcol(cc.b,L,1);g.lineWidth=r*.3;g.stroke();
      g.strokeStyle=`rgba(255,240,236,${.5*Math.min(1,L)})`;g.lineWidth=Math.max(1,r*.06);g.beginPath();g.ellipse(cx,cy-r*.05,rr,rr*ry,0,a0+.5,a0+2.2);g.stroke()}
    g.restore();return}
  if(c.k==='b'){ // cartílago o costilla con carne pegada
    path();g.fillStyle=bcol(cc.a,L,1);g.fill();const a=rot;g.lineCap='round';g.strokeStyle=bcol([120,100,84],L,1);g.lineWidth=r*.36;g.beginPath();g.arc(C[0]+Math.cos(a)*r*.6,C[1]+Math.sin(a)*r*.3,r*.9,a+2.2,a+3.9);g.stroke();
    g.strokeStyle=bcol(cc.b,L,1);g.lineWidth=r*.26;g.stroke();g.strokeStyle=`rgba(255,255,250,${.5*Math.min(1,L)})`;g.lineWidth=Math.max(1,r*.06);g.stroke();g.restore();return}
  // músculo / pulmón
  const gr=g.createLinearGradient(C[0],C[1]-r*ry,C[0],C[1]+r*ry);gr.addColorStop(0,bcol(cc.b,L,1));gr.addColorStop(.5,bcol(cc.a,L,1));gr.addColorStop(1,bcol(cc.a,L*.45,1));path();g.fillStyle=gr;g.fill();g.strokeStyle=bcol([70,2,6],L,.8);g.lineWidth=Math.max(1,r*.07);g.stroke();
  g.save();path();g.clip();
  if(c.k==='m'){const fa=rot+.6;g.strokeStyle=bcol([96,6,12],L,.4);g.lineWidth=Math.max(1,r*.045);for(let j=0;j<9;j++){const o=(j/8-.5)*r*2;g.beginPath();g.moveTo(C[0]+Math.cos(fa)*-r+Math.sin(fa)*o,C[1]+Math.sin(fa)*-r*ry-Math.cos(fa)*o*ry);g.quadraticCurveTo(C[0]+Math.sin(fa)*o*1.1,C[1]-Math.cos(fa)*o*ry+r*.1,C[0]+Math.cos(fa)*r+Math.sin(fa)*o,C[1]+Math.sin(fa)*r*ry-Math.cos(fa)*o*ry);g.stroke()}
    const nf=1+Math.floor(hash(sd*4.7)*3);for(let j=0;j<nf;j++){const fx=C[0]+(hash(sd+j*6.1)-.5)*r*1.2,fy=C[1]+(hash(sd+j*7.9)-.5)*r*ry*1.1,fr=r*(.14+hash(sd+j*2.4)*.22);g.fillStyle=bcol(cc.c,L,.88);g.beginPath();for(let k=0;k<9;k++){const a=k/9*TAU,rr=fr*(.6+.6*hash(sd+j*9+k));g.lineTo(fx+Math.cos(a)*rr*1.5,fy+Math.sin(a)*rr*.7)}g.closePath();g.fill()}
    g.strokeStyle=bcol([226,190,186],L,.55);g.lineWidth=Math.max(1,r*.04);g.beginPath();g.moveTo(C[0]-r*.6,C[1]+r*.15);g.bezierCurveTo(C[0]-r*.2,C[1]-r*.25,C[0]+r*.2,C[1]+r*.3,C[0]+r*.7,C[1]-r*.05);g.stroke();
    for(let j=0;j<3;j++){g.fillStyle=bcol([54,0,4],L,.75);g.beginPath();g.ellipse(C[0]+(hash(sd+j*3.9)-.5)*r*1.3,C[1]+(hash(sd+j*5.7)-.2)*r*ry*.9,r*(.1+hash(sd+j)*.12),r*(.06+hash(sd+j*2)*.07),0,0,TAU);g.fill()}}
  else{for(let j=0;j<12;j++){g.fillStyle=bcol(cc.c,L,.45);g.beginPath();g.arc(C[0]+(hash(sd+j*4.1)-.5)*r*1.8,C[1]+(hash(sd+j*2.9)-.5)*r*1.2,r*(.08+hash(j)*.14),0,TAU);g.fill()}
    for(let j=0;j<16;j++){g.fillStyle=bcol([250,200,206],L,.35);g.fillRect(C[0]+(hash(sd+j*7.3)-.5)*r*1.7,C[1]+(hash(sd+j*5.9)-.5)*r*1.1,Math.max(1,r*.06),Math.max(1,r*.06))}}
  g.restore();
  // brillo de mojado
  g.fillStyle=`rgba(255,236,230,${.55*Math.min(1,L)})`;for(let j=0;j<3;j++){g.beginPath();g.ellipse(C[0]+(hash(sd+j*8.1)-.5)*r*.9,C[1]-r*ry*(.25+hash(sd+j*3.7)*.35),Math.max(1,r*.16),Math.max(.8,r*.07),-.3,0,TAU);g.fill()}
  g.restore()}
// la mancha que deja al caer: estrella de salpicaduras alargadas y el charco
function splatY(g,K,c,age,y,env,dry=0){const k=clamp(age/.09);if(k<=0)return;const L=clamp(lightAt(env,c.x,y+.05,c.z)*inK(c.z),.03,1.3),s=c.s,sd=c.seed;
  const cA=dry?[74,22,18]:[124,10,14],cB=dry?[58,18,14]:[100,8,12],cC=dry?[44,12,10]:[66,4,8];
  const nd=10+Math.floor(hash(sd*1.3)*9);for(let j=0;j<nd;j++){const a=hash(sd+j*2.3)*TAU,d=s*(1.2+hash(sd+j*3.7)**1.5*4.6)*k,r=s*(.05+hash(sd+j*5.1)*.15);
    if(ellY(g,K,c.x+Math.cos(a)*d,c.z+Math.sin(a)*d*.9,r*(1.6+d/s*.25),r,a,y,10)){g.fillStyle=bcol(cA,L,.88);g.fill()}}
  if(blobY(g,K,c.x,c.z,s*1.4*k,sd,y)){g.fillStyle=bcol(cB,L,.9);g.fill()}
  if(blobY(g,K,c.x+s*.1,c.z-s*.05,s*.85*k,sd+5,y)){g.fillStyle=bcol(cC,L,.88);g.fill()}
  if(!dry&&L>.3&&blobY(g,K,c.x-s*.3,c.z+s*.2,s*.25*k,sd+9,y+.001)){g.fillStyle=`rgba(255,220,214,${.18*Math.min(1,L)})`;g.fill()}}
// lo que cae encima del coche o de la caseta: la mancha en el techo y los chorretones por el cristal de atrás
function roofSplat(g,K,c,age,L){const k=clamp(age/.09),s=c.s;if(blobY(g,K,c.x,c.z,s*1.5*k,c.seed+2,c.y0+.002)){g.fillStyle=bcol([120,10,14],L,.9);g.fill()}
  for(let j=0;j<8;j++){const a=hash(c.seed+j*2.9)*TAU,d=s*(1.4+hash(c.seed+j)*2.6)*k;if(ellY(g,K,c.x+Math.cos(a)*d,c.z+Math.sin(a)*d,s*.12,s*.07,a,c.y0+.002,8)){g.fillStyle=bcol([130,10,14],L,.85);g.fill()}}
  if(c.surf==='car'){const ze=CAR.z0+.75+.15,zs=CAR.z0+.75;for(let j=0;j<4;j++){const x=c.x+(hash(c.seed+j*5.3)-.5)*s*1.6,len=clamp((age-.1)*.35*(.5+hash(c.seed+j*6.1)));if(len<=0)continue;
    const pts=[[x,1.42,ze+.1],[x,1.42-.47*clamp(len*2.2),ze+.1-.25*clamp(len*2.2)]];if(len>.45)pts.push([x,.95,zs-.75*clamp((len-.45)*2)]);const S=projPts(K,pts);if(!S)continue;
    g.strokeStyle=bcol([130,8,14],L,.9);g.lineWidth=Math.max(1,K.F*.014/K.P(...pts[0])[2]);g.lineCap='round';g.beginPath();S.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}}}
// las manchas de la sábana (se llama desde sheetItem)
function sheetStains(g,K,sh,i,rs,P){const Hh=rs.sheetHits||[];if(!Hh.length)return;const env=rs._env;const W1=sh.x1-sh.x0,Hs=LINE.y-.02-.78;
  for(const h of Hh){if(h.i!==i)continue;const k=clamp(h.age/.08);if(k<=0)continue;const L=env?clamp(lightAt(env,lerp(sh.x0,sh.x1,h.a),1.4,LINE.z),.03,1.3):1;
    const pa=(da,db)=>P(clamp(h.a+da/W1,0,1),clamp(h.b+db/Hs,0,1));
    const poly=(r,sd)=>{g.beginPath();for(let j=0;j<18;j++){const an=j/18*TAU,rr=r*(.7+.6*hash(sd+j*1.3));const q=K.P(...pa(Math.cos(an)*rr,Math.sin(an)*rr));if(!q)return false;j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.closePath();return true};
    if(poly(h.r*1.6*k,h.seed+3)){g.fillStyle=bcol([200,96,96],L,.42);g.fill()}
    if(poly(h.r*k,h.seed)){g.fillStyle=bcol([150,12,18],L,.93);g.fill()}
    for(let j=0;j<10;j++){const an=hash(h.seed+j*2.1)*TAU,d=h.r*(1.3+hash(h.seed+j*3.3)*2.6)*k;const q=K.P(...pa(Math.cos(an)*d,Math.sin(an)*d));if(q){g.fillStyle=bcol([150,12,18],L,.85);g.beginPath();g.arc(q[0],q[1],Math.max(1,K.F*.008/q[2]*(.6+hash(j)*.9)),0,TAU);g.fill()}}
    const nd=3+Math.floor(hash(h.seed*1.7)*3);for(let j=0;j<nd;j++){const off=(hash(h.seed+j*4.4)-.5)*h.r*1.6,L0=clamp(h.age*.16*(.5+hash(h.seed+j*5.5)))*(1-h.b)*Hs;if(L0<.01)continue;
      const A=K.P(...pa(off,h.r*.4)),B=K.P(...pa(off,h.r*.4+L0));if(!A||!B)continue;const w=Math.max(1,K.F*.011/A[2]);g.strokeStyle=bcol([140,10,16],L,.92);g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();
      g.fillStyle=bcol([140,10,16],L,.92);g.beginPath();g.arc(B[0],B[1],w*.85,0,TAU);g.fill()}}}
function meatItems(Q,rs,env){const u=rs.t;rs.sheetHits=[];for(const c of rs.meat||[]){if(c.gone!=null&&u>=c.gone)continue;if(u<c.tl-5)continue;const p=chunkPos(c,u);
  if(c.hit){const th=chunkTh(c);if(u>=th)rs.sheetHits.push({i:c.hit.i,a:c.hit.a,b:c.hit.b,r:c.s*.85,seed:c.seed,age:u-th})}
  const vel=chunkVel(c,u),s=Math.max(c.s,.15);Q.push({p:[[p[0]-s,p[1],p[2]],[p[0]+s,p[1],p[2]],[p[0]+s,p[1]+s,p[2]],[p[0]-s,p[1]+s,p[2]]],c:[0,0,0],a:0,bias:c.y0>0?.8:.12,nocull:1,
    f:(g,K)=>{const L=clamp(lightAt(env,p[0],p[1]+.1,p[2])*inK(p[2]),.03,1.3);if(c.y0>0&&u>=c.tl)roofSplat(g,K,c,u-c.tl,L);drawChunk(g,K,c,p,L,vel)}})}}
// ================== LO QUE SE PINTA EN EL SUELO ==================
function groundDecals(g,K,rs,env){const u=rs.t,m=rs.mode||'d';
  // manchas viejas, secas (de las otras veces)
  if(rs.old)for(let i=0;i<rs.old;i++){const c={x:PILE[0]+(hash(i*3.7+.1)-.5)*3.4,z:PILE[2]+(hash(i*5.3+.2)-.5)*1.9,s:.08+hash(i*2.2)*.12,seed:300+i*3.3};splatY(g,K,c,1,.003,env,1)}
  // las sombras de los buitres que pasan por encima (de día)
  if(m==='d'&&rs.vshadow!==0){g.save();g.filter='blur(6px)';for(let i=0;i<3;i++){const a=u*(.17+i*.05)+i*2.1+(rs.vsh0||0),cx=Math.cos(a)*(5+i*1.4),cz=6+Math.sin(a)*(4+i);vultShadow(g,K,cx,cz,a+Math.PI/2,.16)}g.restore()}
  // los charcos frescos de cada trozo
  for(const c of rs.meat||[]){if(c.y0>0||u<c.tl)continue;splatY(g,K,c,u-c.tl,.004,env,c.dry?1:0)}
  // lo que arrastra la carne hacia el portón (de noche, a saltos)
  for(const c of rs.meat||[]){if(c.gone==null||u<c.gone)continue;const k=clamp((u-c.gone)/.12);const L=clamp(lightAt(env,c.x,.1,c.z),.03,1.2);const A=[c.x,c.z],B=[lerp(c.x,DOOR_C[0]+(c.x-DOOR_C[0])*.25,k),lerp(c.z,BZ+.05,k)];
    const n=8,pts=[];for(let i=0;i<=n;i++){const t=i/n;pts.push(K.P(lerp(A[0],B[0],t)+Math.sin(t*5+c.seed)*.04,.004,lerp(A[1],B[1],t)))}if(pts.some(q=>!q))continue;
    g.strokeStyle=bcol([70,6,10],L,.75);g.lineCap='round';g.lineJoin='round';g.lineWidth=Math.max(1,K.F*c.s*.9/pts[0][2]);g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}
  if(rs.trail)bloodTrail(g,K,rs,env)}
// el rastro de sangre de la caseta al portón (hoy) y el collar del perro en el umbral
const TRAIL=[[2.6,9.12],[2.2,9.45],[1.7,9.85],[1.15,10.25],[.7,10.6],[.3,10.92],[.05,11.2]];
function bloodTrail(g,K,rs,env){const n=TRAIL.length;for(let i=0;i<n-1;i++){const [x0,z0]=TRAIL[i],[x1,z1]=TRAIL[i+1];const L=clamp(lightAt(env,x0,.1,z0)*inK(z0),.03,1.3);
    for(let j=0;j<6;j++){const t=j/6,x=lerp(x0,x1,t),z=lerp(z0,z1,t),w=.16+.08*Math.sin(i*2.1+j);if(blobY(g,K,x,z,w,i*7+j,.004,1.25,14)){g.fillStyle=bcol([88,14,14],L,.62);g.fill()}}
    if(blobY(g,K,x0,z0,.22,i*3+1,.004,1,14)){g.fillStyle=bcol([66,10,10],L,.7);g.fill()}
    for(let j=0;j<5;j++){const a=hash(i*9+j)*TAU,d=.25+hash(i*5+j)*.35;if(ellY(g,K,x0+Math.cos(a)*d,z0+Math.sin(a)*d,.03,.018,a,.004,8)){g.fillStyle=bcol([80,12,12],L,.8);g.fill()}}}
  // el collar rojo, roto, en el umbral; mechones de pelo negro
  {const L=clamp(lightAt(env,.6,.1,10.75),.03,1.3);if(ellY(g,K,.62,10.72,.12,.07,.4,.012,16)){g.strokeStyle=bcol([170,24,30],L,1);g.lineWidth=Math.max(1.5,K.F*.03/(K.P(.62,0,10.72)||[0,0,10])[2]);g.stroke()}
    for(let j=0;j<14;j++){const x=1.2+(hash(j*3.1)-.5)*1.6,z=10.3+(hash(j*4.7)-.5)*.6;const A=K.P(x,.006,z),B=K.P(x+.06,.006,z+.02);if(A&&B){g.strokeStyle=bcol([26,22,20],L,.9);g.lineWidth=Math.max(1,K.F*.008/A[2]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}}}}
// ================== LOS BUITRES ==================
const VULTS=[...Array(13)].map((_,i)=>({cx:(hash(i*3.1)-.5)*(i<5?18:50),cz:i<5?78+hash(i*5.3)*14:40+hash(i*5.3)*50,R:i<5?5+hash(i*7.7)*6:7+hash(i*7.7)*12,y:i<5?14+hash(i*2.9)*22:14+hash(i*2.9)*30,w:(.13+hash(i*4.1)*.1)*(hash(i*6.6)<.5?1:-1),ph:hash(i*8.8)*TAU}));
function vultPos(v,t){const a=v.ph+v.w*t;return [v.cx+v.R*Math.cos(a),v.y+Math.sin(t*.3+v.ph)*1.5,v.cz+v.R*Math.sin(a)]}
function vultDir(v,t){const a=v.ph+v.w*t,s=Math.sign(v.w);return [-Math.sin(a)*s,0,Math.cos(a)*s]}
function vultShadow(g,K,cx,cz,yaw,a){const f=[Math.sin(yaw),Math.cos(yaw)],r=[Math.cos(yaw),-Math.sin(yaw)];const P=(fx,rx)=>K.P(cx+f[0]*fx+r[0]*rx,.006,cz+f[1]*fx+r[1]*rx);
  const pts=[[.6,0],[.2,.15],[.1,1.3],[-.2,1.35],[-.3,.2],[-.75,.18],[-.75,-.18],[-.3,-.2],[-.2,-1.35],[.1,-1.3],[.2,-.15]].map(([x,y])=>P(x*1.3,y*1.3));if(pts.some(q=>!q))return;
  g.fillStyle=`rgba(20,14,10,${a})`;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}
// en vuelo, visto desde abajo: alas anchas con los «dedos» de las primarias, la banda clara de las coberteras, cola corta, cabeza clara
function drawVulture(g,K,p,d,ph,L){const C=K.P(...p);if(!C)return;const sc=K.F/C[2];if(sc*2.6<2.5){g.fillStyle=bcol([50,36,28],L,1);g.fillRect(C[0]-1,C[1]-.5,2.5,1.2);return}
  const up=[0,1,0],r=vN(vX(up,d)),fl=.1*Math.sin(ph*1.3);const W=(fx,rx,uy)=>K.P(p[0]+d[0]*fx+r[0]*rx,p[1]+uy,p[2]+d[2]*fx+r[2]*rx);
  const wing=sg=>{const dh=x=>(.14+fl)*Math.abs(x)/1.3;const pts=[[.22,.12],[.16,.6],[.08,1.05]];for(let j=0;j<6;j++){const t=j/5,fx=lerp(.06,-.28,t),rx=lerp(1.12,1.1,t);pts.push([fx,rx+.22+.05*Math.sin(j*1.7)],[fx-.03,rx+.02])}pts.push([-.34,1.0],[-.36,.55],[-.3,.12]);
    return pts.map(([fx,rx])=>W(fx,rx*sg,dh(rx)))};
  const fillP=(pts,col)=>{if(pts.some(q=>!q))return;g.fillStyle=col;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
  [-1,1].forEach(sg=>{fillP(wing(sg),bcol([48,34,26],L,1));const dh=x=>(.14+fl)*Math.abs(x)/1.3;fillP([[.2,.14],[.14,.62],[.07,1.0],[-.06,1.0],[-.08,.6],[-.06,.14]].map(([fx,rx])=>W(fx,rx*sg,dh(rx))),bcol([150,122,92],L,.85))});
  fillP([[-.28,.13],[-.66,.16],[-.7,0],[-.66,-.16],[-.28,-.13]].map(([fx,rx])=>W(fx,rx,0)),bcol([58,42,32],L,1));
  fillP([[.42,0],[.3,.11],[-.05,.15],[-.32,.1],[-.32,-.1],[-.05,-.15],[.3,-.11]].map(([fx,rx])=>W(fx,rx,-.02)),bcol([124,96,70],L,1));
  const Hd=W(.55,0,0),Nk=W(.4,0,0);if(Hd&&Nk){g.strokeStyle=bcol([196,184,164],L,1);g.lineWidth=Math.max(1,sc*.09);g.lineCap='round';g.beginPath();g.moveTo(Nk[0],Nk[1]);g.lineTo(Hd[0],Hd[1]);g.stroke();g.fillStyle=bcol([214,204,186],L,1);g.beginPath();g.arc(Hd[0],Hd[1],Math.max(1,sc*.07),0,TAU);g.fill()}}
function vultureItems(Q,rs,env){if(rs.nv===0)return;const t=(rs.vt??rs.t)+(rs.vt0||0),n=Math.min(rs.nv??VULTS.length,VULTS.length);for(let i=0;i<n;i++){const v=VULTS[i];const p=vultPos(v,t),d=vultDir(v,t);
  Q.push({p:[[p[0]-1,p[1],p[2]],[p[0]+1,p[1],p[2]],[p[0],p[1]+.6,p[2]]],c:[0,0,0],a:0,bias:-20,nocull:1,f:(g,K)=>drawVulture(g,K,p,d,t+i*1.7,clamp(lightAt(env,p[0],p[1],p[2]),.05,1))})}
  // los que vuelan más cerca, por encima del patio (solo se ven un momento arriba)
  (rs.near||[]).forEach((o,i)=>{const p=o.p,d=o.d;Q.push({p:[[p[0]-1,p[1],p[2]],[p[0]+1,p[1],p[2]],[p[0],p[1]+.6,p[2]]],c:[0,0,0],a:0,bias:-1,nocull:1,f:(g,K)=>drawVulture(g,K,p,d,t+i,clamp(lightAt(env,p[0],p[1],p[2]),.05,1))})})}
// los posados en el cortado
const PERCH=HOLES.slice(0,18).filter((o,i)=>hash(i*2.71)<.8).map(o=>[o.x+(hash(o.x)-.5)*o.w*.3,o.y-o.h*.02]).concat([-9,4.5,12.5,-17].map(x=>[x,cliffTop(x)-.1]),HOLES.slice(0,12).filter((o,i)=>hash(i*5.3)<.4).map(o=>[o.x+o.w*.6,o.y-o.h*.02]));
function drawPerched(g,K,p,i,L){const A=K.P(...p);if(!A)return;const h=K.F/A[2]*1.15;if(h<2.5){g.fillStyle=bcol([90,66,48],L,1);g.fillRect(A[0]-1,A[1]-2,2.2,2.4);return}
  
  g.fillStyle=bcol([128,96,66],L,1);g.beginPath();g.ellipse(A[0],A[1]-h*.42,h*.27,h*.42,(hash(i)-.5)*.3,0,TAU);g.fill();
  g.fillStyle=bcol([66,48,34],L,1);g.beginPath();g.ellipse(A[0]+h*.06,A[1]-h*.34,h*.21,h*.36,.15,0,TAU);g.fill();
  g.fillStyle=bcol([232,224,206],L,1);g.beginPath();g.ellipse(A[0],A[1]-h*.8,h*.18,h*.09,0,0,TAU);g.fill();
  const hx=A[0]+(hash(i*3)-.5)*h*.3;g.fillStyle=bcol([206,194,174],L,1);g.beginPath();g.arc(hx,A[1]-h*.93,h*.095,0,TAU);g.fill();
  g.fillStyle=bcol([60,52,46],L,1);const sd=hash(i*5)<.5?-1:1;g.beginPath();g.moveTo(hx+sd*h*.07,A[1]-h*.96);g.lineTo(hx+sd*h*.18,A[1]-h*.91);g.lineTo(hx+sd*h*.07,A[1]-h*.88);g.fill()}
function perchItems(Q,env,rs){if(rs.perch===0)return;PERCH.forEach(([x,y],i)=>{const p=[x,y,CLZ-.4];Q.push({p:[[x-.8,y,CLZ-.4],[x+.8,y,CLZ-.4],[x,y+1,CLZ-.4]],c:[0,0,0],a:0,bias:-59,nocull:1,f:(g,K)=>drawPerched(g,K,p,i,clamp(lightAt(env,x,y,CLZ),.05,1))})})}
// ================== EL PERRO (negro, mediano) Y SU CADENA ==================
const DOGC=[40,34,31];
function dogGeo(D){const yaw=D.yaw,f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],U=[0,1,0],b=[D.x,0,D.z],low=D.low||0,bark=D.bark||0,t=D.t||0;
  const C=vC(b,f,.22,U,.44-low*.16),Hp=vC(b,f,-.26,U,.46-low*.22),N=vC(C,f,.07,U,.13-low*.05);const hu=D.head??0,bob=bark*.045*Math.max(0,Math.sin(t*19));
  const Hd=vC(N,f,.12-low*.03,U,.09+hu*.08+bob),Sn=vC(Hd,f,.15,U,-.035+hu*.05+bob*.3);return {f,r,U,b,C,Hp,N,Hd,Sn,low,bark,t}}
function drawDog(g,K,D,env){const G=dogGeo(D),{f,r,U,b,C,Hp,N,Hd,Sn}=G;const L=clamp(lightAt(env,D.x,.5,D.z),.03,1.2);const P=v=>K.P(...v);const sc=pt=>{const q=P(pt);return q?K.F/q[2]:0};
  const cam=[K.c.x,K.c.y,K.c.z],camR=vD(r,vS(cam,b))>0?1:-1;CAPK=.2;
  const legs=[[C,vC(b,f,.24-G.low*.1,r,-.09)],[C,vC(b,f,.24-G.low*.1,r,.09)],[Hp,vC(b,f,-.3+G.low*.05,r,-.1)],[Hp,vC(b,f,-.3+G.low*.05,r,.1)]];
  const leg=j=>{const [a0,ft]=legs[j];const sd=j%2?1:-1;const top=vC(a0,r,sd*.08,U,-.06);const kn=vC(vM(top,ft,.5),f,j<2?.02:-.05);const A=P(top),B=P(ft),Kn=P(kn);if(!A||!B||!Kn)return;const s=sc(top);capS(g,A,Kn,.055*s,.04*s,DOGC,L);capS(g,Kn,B,.04*s,.034*s,DOGC,L)};
  [0,1,2,3].filter(j=>(j%2?1:-1)!==camR).forEach(leg);
  {const A=P(Hp),B=P(C);if(A&&B){const s=sc(C);capS(g,A,B,.135*s,.155*s,DOGC,L)}}
  {const w=Math.sin(G.t*(D.wag||0)*11)*.06,T0=P(vC(Hp,f,-.1,U,.05)),T1=P(vC(Hp,f,-.32,U,.1+(D.tailDown?-.25:0),r,w));const s=sc(Hp);if(T0&&T1){g.strokeStyle=rgbm(DOGC,.8*L);g.lineWidth=Math.max(1,.045*s);g.lineCap='round';g.beginPath();g.moveTo(T0[0],T0[1]);g.lineTo(T1[0],T1[1]);g.stroke()}}
  [0,1,2,3].filter(j=>(j%2?1:-1)===camR).forEach(leg);
  {const A=P(N),B=P(Hd);if(A&&B){const s=sc(N);capS(g,A,B,.095*s,.09*s,DOGC,L)}}
  const A=P(Hd),B=P(Sn);if(!A||!B)return;const s=sc(Hd);capS(g,A,B,.09*s,.05*s,DOGC,L);
  [-1,1].forEach(sd=>{const e0=P(vC(Hd,r,sd*.05,U,.06)),e1=P(vC(Hd,r,sd*.085,U,.13,f,-.03)),e2=P(vC(Hd,r,sd*.02,U,.075,f,-.04));if(e0&&e1&&e2){g.fillStyle=rgbm(DOGC,.75*L);g.beginPath();g.moveTo(e0[0],e0[1]);g.lineTo(e1[0],e1[1]);g.lineTo(e2[0],e2[1]);g.fill()}});
  if(G.bark>0){const op=Math.max(0,Math.sin(G.t*19))*G.bark;const m0=P(vC(Hd,f,.05,U,-.05)),m1=P(vC(Sn,U,-.025-op*.05,f,-.01));if(m0&&m1){g.strokeStyle=`rgba(${150*L+30|0},40,50,.95)`;g.lineWidth=Math.max(1,.024*s*(1+op*2.2));g.lineCap='round';g.beginPath();g.moveTo(m0[0],m0[1]);g.lineTo(m1[0],m1[1]);g.stroke()}}
  [-1,1].forEach(sd=>{const ep=vC(Hd,f,.06,U,.03,r,sd*.045);const q=P(ep);if(!q)return;if(vD(vN(vC([0,0,0],r,sd,f,.7)),vN(vS(cam,ep)))<-.15)return;const er=Math.max(1,.012*s);
    if(D.glint){glowAt(g,q[0],q[1],er*7,[190,235,190],.45*D.glint);g.fillStyle=`rgba(225,255,215,${.95*D.glint})`}else g.fillStyle='rgba(12,9,8,.95)';g.beginPath();g.arc(q[0],q[1],er,0,TAU);g.fill()})}
function dogItem(Q,D,env){if(!D)return;if(D.inside){// dentro de la caseta: solo los ojos en la boca oscura
    if(!D.glint)return;Q.push({p:[[KEN.x0-.01,.2,KEN.z0+.3],[KEN.x0-.01,.2,KEN.z1-.3],[KEN.x0-.01,.5,KEN.z1-.3]],c:[0,0,0],a:0,bias:.3,nocull:1,f:(g,K)=>{
      [-1,1].forEach(sd=>{const q=K.P(KEN.x0-.02,.34+(D.peek||0)*.02,(KEN.z0+KEN.z1)/2+sd*.045);if(!q)return;const er=Math.max(1,K.F*.012/q[2]);glowAt(g,q[0],q[1],er*7,[190,235,190],.45*D.glint);g.fillStyle=`rgba(225,255,215,${.95*D.glint})`;g.beginPath();g.arc(q[0],q[1],er,0,TAU);g.fill()})}});return}
  const b=[D.x,0,D.z];Q.push({p:[[D.x-.3,0,D.z],[D.x+.3,0,D.z],[D.x+.3,.7,D.z],[D.x-.3,.7,D.z]],c:[0,0,0],a:0,bias:D.bias??.2,nocull:1,f:(g,K)=>drawDog(g,K,D,env)})}
// la cadena: de la argolla de la pared al cuello del perro (o rota, tirada en el suelo)
function chainItem(Q,rs,env){const ch=rs.chain;if(!ch)return;let pts;
  if(ch.broken){pts=[KEN_RING,[2.42,.05,10.9],[2.36,.012,10.5],[2.3,.012,10.0],[2.36,.012,9.55],[2.56,.012,9.2]]}
  else{const D=rs.dog;if(!D)return;const end=D.inside?[KEN.x0+.2,.3,(KEN.z0+KEN.z1)/2]:dogGeo(D).N;const a=KEN_RING,b=end;const d=Math.hypot(b[0]-a[0],b[2]-a[2]);pts=[];
    for(let i=0;i<=10;i++){const t=i/10;pts.push([lerp(a[0],b[0],t),Math.max(.012,lerp(a[1],b[1],t)-Math.sin(Math.PI*t)*Math.max(0,1.6-d)*.4-(d<1.4?.25*Math.sin(Math.PI*t):0)),lerp(a[2],b[2],t)])}}
  Q.push({p:[pts[0],pts[pts.length-1],vA(pts[pts.length-1],[0,.2,0])],c:[0,0,0],a:0,bias:.25,nocull:1,f:(g,K)=>{const L=clamp(lightAt(env,3,.4,10.3),.03,1.2);let tot=0;const S=projPts(K,pts);if(!S)return;
    // eslabones a lo largo del recorrido
    const seg=[];for(let i=1;i<pts.length;i++){const l=vL(vS(pts[i],pts[i-1]));seg.push(l);tot+=l}const n=Math.floor(tot/.045);let si=0,acc=0;
    for(let k=0;k<n;k++){const dd=k*.045;while(si<seg.length-1&&dd>acc+seg[si]){acc+=seg[si];si++}const t=clamp((dd-acc)/seg[si]),p=vM(pts[si],pts[si+1],t),q=K.P(...p),q2=K.P(...vM(pts[si],pts[si+1],clamp(t+.04/seg[si])));if(!q||!q2)continue;
      const an=Math.atan2(q2[1]-q[1],q2[0]-q[0]),sz=K.F*.026/q[2];g.strokeStyle=bcol(k%2?[120,116,110]:[160,156,150],L,1);g.lineWidth=Math.max(.8,sz*.3);g.beginPath();g.ellipse(q[0],q[1],Math.max(1,sz),Math.max(.6,k%2?sz*.25:sz*.55),an,0,TAU);g.stroke()}
    if(ch.broken){const q=K.P(...pts[pts.length-1]);if(q){const sz=K.F*.03/q[2];g.strokeStyle=bcol([170,166,160],L,1);g.lineWidth=Math.max(1,sz*.3);g.beginPath();g.arc(q[0]-sz*1.2,q[1],sz,.6,TAU-.9);g.stroke();
      g.fillStyle=bcol([110,12,14],L,.8);g.beginPath();g.ellipse(q[0]-sz*2,q[1]+sz*.3,sz*2.2,sz*.8,0,0,TAU);g.fill()}}}})}
// ================== LA CRÍA: una bola de plumón sucio con un cuello pelado, la cabeza arrugada y el pico ganchudo ==================
const SKIN=[178,140,132],DOWN=[204,198,186],HORN=[36,33,32];
function chickGeo(C){const yaw=C.yaw,f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],U=[0,1,0],rise=C.rise??1,S=C.s||1;
  const bob=(C.walk||0)*.05*Math.abs(Math.sin((C.wt||0)*5.5));const Bc=vC([C.x,0,C.z],U,(.78+.14*rise+bob)*S,f,-.05*S),Nb=vC(Bc,f,.5*S,U,.5*S);
  const ny=yaw+(C.ny||0),np=C.np??.9;let len=(C.nlen??1.2)*S,dN=[Math.cos(np)*Math.sin(ny),Math.sin(np),Math.cos(np)*Math.cos(ny)];if(C.reach){const v=vS(C.reach,Nb);len=Math.max(.3,vL(v)-.08*S);dN=vN(v)}const arch=(C.arch??.2)*S;
  const neck=[];for(let i=0;i<=12;i++){const s=i/12;neck.push(vC(Nb,dN,len*s,U,arch*Math.sin(Math.PI*s)*Math.max(0,1-Math.abs(np)*.5)))}
  let hd;if(C.look){hd=vN(vS(C.look,neck[12]))}else{const hy=yaw+(C.hy??C.ny??0),hp=C.hp??-.25;hd=[Math.cos(hp)*Math.sin(hy),Math.sin(hp),Math.cos(hp)*Math.cos(hy)]}
  const hr=vN(Math.abs(hd[1])>.97?vX([0,0,1],hd):vX(U,hd)),hu=vN(vX(hd,hr));const Hc=vC(neck[12],hd,.08*S);return {f,r,U,Bc,Nb,neck,Hc,hd,hr,hu,S}}
function rib22(g,K,pts,wf,o={}){const S=[],Wd=[];for(let i=0;i<pts.length;i++){const q=K.P(...pts[i]);if(!q)return null;S.push(q);Wd.push(K.F*wf(i/(pts.length-1))/q[2])}
  const l=[],rr=[];for(let i=0;i<S.length;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;l.push([S[i][0]-dy*Wd[i],S[i][1]+dx*Wd[i]]);rr.push([S[i][0]+dy*Wd[i],S[i][1]-dx*Wd[i]])}
  return {S,Wd,l,r:rr,path:()=>{g.beginPath();l.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));for(let i=rr.length-1;i>=0;i--)g.lineTo(rr[i][0],rr[i][1]);g.closePath()}}}
function chickBody(g,K,G,C,L){const S=G.S,A=K.P(...G.Bc);if(!A)return;const sc=K.F/A[2],R=.86*S*sc,ry=R*.92,sd=7;CAPK=.3;
  const wt=C.wt||0,wk=C.walk||0;
  [-1,1].forEach((s2,j)=>{const st=wk*.22*Math.sin(wt*5.5+j*Math.PI);const top=vC(G.Bc,G.r,s2*.32*S,G.U,-.45*S),ft=vC([C.x,0,C.z],G.r,s2*.38*S,G.f,(.1+st)*S,G.U,wk*.08*Math.max(0,Math.sin(wt*5.5+j*Math.PI)));const a=K.P(...top),b=K.P(...ft);if(!a||!b)return;const s=K.F/b[2];
    capS(g,a,b,.13*s*S,.085*s*S,[178,146,136],L);for(let k=-1;k<=1;k++){const tp=K.P(...vC(ft,G.f,.24*S,G.r,k*.11*S,G.U,-.04));if(!tp)continue;g.strokeStyle=rgbm([170,138,128],L*.9);g.lineWidth=Math.max(1,.055*s*S);g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(tp[0],tp[1]);g.stroke();
      g.fillStyle=rgbm([24,20,18],L);g.beginPath();g.arc(tp[0],tp[1],Math.max(1,.032*s*S),0,TAU);g.fill()}});
  const gr=g.createRadialGradient(A[0]-R*.25,A[1]-ry*.4,R*.1,A[0],A[1],R*1.1);gr.addColorStop(0,rgbm(DOWN,L*1.05));gr.addColorStop(.6,rgbm([186,178,164],L));gr.addColorStop(1,rgbm([116,108,98],L));
  g.fillStyle=gr;g.beginPath();g.ellipse(A[0],A[1],R,ry,0,0,TAU);g.fill();
  g.lineCap='round';for(let i=0;i<160;i++){const a=hash(sd+i*1.3)*TAU,rr=lerp(.82,1.02,hash(sd+i*2.7)),x=A[0]+Math.cos(a)*R*rr,y=A[1]+Math.sin(a)*ry*rr,l=R*(.06+hash(sd+i*3.9)*.13),c=hash(sd+i*5.1);
    g.strokeStyle=rgbma(c<.5?DOWN:[166,156,142],L*(.8+c*.3),.9);g.lineWidth=Math.max(1,R*.02);const aa=a+(hash(i)-.5)*.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(aa)*l,y+Math.sin(aa)*l+l*.35);g.stroke()}
  g.save();g.beginPath();g.ellipse(A[0],A[1],R,ry,0,0,TAU);g.clip();
  for(let i=0;i<26;i++){const x=A[0]+(hash(sd+i*7.7)-.5)*R*1.1,y0=A[1]-ry*(.15-hash(sd+i*4.4)*.4),l=ry*(.3+hash(sd+i*2.2)*.9),w=R*(.03+hash(sd+i*3.3)*.07);g.strokeStyle=rgbma(i%3?[96,10,14]:[130,18,20],L,.75);g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y0);g.quadraticCurveTo(x+(hash(i)-.5)*w*4,y0+l*.5,x+(hash(i*2)-.5)*w*3,y0+l);g.stroke()}
  for(let i=0;i<6;i++){const x=A[0]+(hash(sd+i*9.9)-.5)*R*1.3,y=A[1]+(hash(sd+i*6.6)-.5)*ry*1.2,r=R*(.05+hash(sd+i*3.1)*.08);g.fillStyle=rgbma(SKIN,L*.95,.85);g.beginPath();g.ellipse(x,y,r,r*.7,hash(i)*3,0,TAU);g.fill()}
  for(let i=0;i<80;i++){const x=A[0]+(hash(sd+i*3.3)-.5)*R*1.7,y=A[1]+(hash(sd+i*8.1)-.5)*ry*1.7,l=R*(.04+hash(i*2.9)*.07);g.strokeStyle=rgbma(hash(i*1.7)<.5?[232,226,214]:[136,128,116],L,.7);g.lineWidth=Math.max(1,R*.015);g.beginPath();g.moveTo(x,y);g.lineTo(x+(hash(i*4.1)-.5)*l,y+l);g.stroke()}
  g.restore();
  [-1,1].forEach(s2=>{const w0=K.P(...vC(G.Bc,G.r,s2*.78*S,G.U,.18*S)),w1=K.P(...vC(G.Bc,G.r,s2*1.0*S,G.U,-.3*S,G.f,.12*S));if(!w0||!w1)return;const s=K.F/w0[2];capS(g,w0,w1,.17*s*S,.08*s*S,[190,170,158],L);
    for(let i=0;i<14;i++){const t=hash(i*3.3+s2),x=lerp(w0[0],w1[0],t),y=lerp(w0[1],w1[1],t),l=.07*s*S;g.strokeStyle=rgbma(DOWN,L,.8);g.lineWidth=Math.max(1,.012*s*S);g.beginPath();g.moveTo(x,y);g.lineTo(x+s2*l*.4,y+l);g.stroke()}})}
function chickNeck(g,K,G,C,L,i0,i1,collar=i0===0){const S=G.S,pts=G.neck.slice(i0,i1+1),n0=i0/12,n1=i1/12,gp=C.gulp??-1;
  const wf=t=>{const s=lerp(n0,n1,t);let w=lerp(.2,.105,s)*S;if(gp>=0){const d=Math.abs(s-(1-gp));if(d<.12)w*=1+.55*(1-d/.12)}return w};
  const R=rib22(g,K,pts,wf);if(!R)return;R.path();g.fillStyle=rgbm(SKIN,L);g.fill();
  [0,R.S.length-1].forEach(i=>{g.beginPath();g.arc(R.S[i][0],R.S[i][1],R.Wd[i],0,TAU);g.fill()});
  // el lado en sombra y la garganta
  g.save();R.path();g.clip();g.strokeStyle=rgbma([96,62,60],L,.55);g.lineWidth=Math.max(1,R.Wd[0]*.7);g.beginPath();R.r.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  g.strokeStyle=rgbma([226,196,186],L,.32);g.lineWidth=Math.max(1,R.Wd[0]*.45);g.beginPath();R.S.forEach((p,i)=>{const q=[p[0]+(R.l[i][0]-p[0])*.38,p[1]+(R.l[i][1]-p[1])*.38];i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.stroke();
  g.strokeStyle=rgbma([70,44,42],L,.5);g.lineWidth=Math.max(1,R.Wd[0]*.12);g.beginPath();R.l.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  // arrugas en anillo
  for(let i=0;i<R.S.length-1;i++)for(let k=0;k<3;k++){const hh=hash(i*3.1+k*1.7+i0*.37);if(hh<.3)continue;const t=(k+hh*.7)/3,p0=hash(i*5.3+k)*.35,p1=1-hash(i*7.1+k)*.35,A2=[lerp(R.l[i][0],R.l[i+1][0],t),lerp(R.l[i][1],R.l[i+1][1],t)],B2=[lerp(R.r[i][0],R.r[i+1][0],t),lerp(R.r[i][1],R.r[i+1][1],t)],m=[lerp(R.S[i][0],R.S[i+1][0],t),lerp(R.S[i][1],R.S[i+1][1],t)];
    const a=[lerp(A2[0],B2[0],p0),lerp(A2[1],B2[1],p0)],b=[lerp(A2[0],B2[0],p1),lerp(A2[1],B2[1],p1)];g.strokeStyle=rgbma([92,58,56],L,.2+hh*.32);g.lineWidth=Math.max(.8,R.Wd[i]*(.03+hh*.05));g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(m[0],m[1]+R.Wd[i]*.3,b[0],b[1]);g.stroke()}
  // la sangre que le chorrea por la garganta
  if(C.blood!==0){const n=R.S.length,i2=Math.floor(n*(i0>3?0:.45));for(let k=0;k<2;k++){g.strokeStyle=rgbma([92,8,12],L,.55-k*.15);g.lineWidth=Math.max(1,R.Wd[n-1]*(.12-k*.04));g.beginPath();for(let i=n-1;i>=i2;i--){const p=R.S[i],o=(.12+k*.3)+.08*Math.sin(i*1.9+k);const q=[p[0]+(R.r[i][0]-p[0])*o,p[1]+(R.r[i][1]-p[1])*o];i<n-1?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()}}
  g.restore();
  // pelillos y el collar de plumón en la base
  for(let i=0;i<R.S.length;i++)[R.l[i],R.r[i]].forEach((p,j)=>{if(hash(i*2.9+j+i0)<.45)return;const q=R.S[i],dx=p[0]-q[0],dy=p[1]-q[1],l=Math.hypot(dx,dy)||1,w=R.Wd[i];g.strokeStyle=rgbma(DOWN,L*.9,.55);g.lineWidth=Math.max(.8,w*.05);g.beginPath();g.moveTo(p[0]-dx/l*w*.1,p[1]-dy/l*w*.1);g.lineTo(p[0]+dx/l*w*(.25+hash(i*4.4+j)*.3),p[1]+dy/l*w*(.25+hash(i*4.4+j)*.3)+w*.12);g.stroke()});
  if(collar){const q=R.S[0],w=R.Wd[0];for(let i=0;i<40;i++){const a=hash(i*2.3)*TAU;g.strokeStyle=rgbma(DOWN,L,.85);g.lineWidth=Math.max(1,w*.06);g.beginPath();g.moveTo(q[0]+Math.cos(a)*w*.9,q[1]+Math.sin(a)*w*.6);g.lineTo(q[0]+Math.cos(a)*w*1.5,q[1]+Math.sin(a)*w*1.0+w*.2);g.stroke()}}}
const BEAK_T=[[.1,.07],[.2,.085],[.3,.078],[.38,.05],[.44,0],[.465,-.06],[.44,-.125]],BEAK_E=[[.44,-.125],[.415,-.085],[.38,-.06],[.28,-.045],[.1,-.04]],BEAK_L=[[.1,-.045],[.26,-.052],[.35,-.068],[.33,-.088],[.22,-.1],[.1,-.098]];
const BW=f=>lerp(.078,.01,clamp((f-.1)/.36));
function beakP(G,f,u,side,wk,jaw){const BK=1.3;f*=BK;u*=BK;let ff=f,uu=u;if(jaw){const pf=.1*BK,pu=-.045*BK,a=-jaw,df=f-pf,du=u-pu;ff=pf+df*Math.cos(a)-du*Math.sin(a);uu=pu+df*Math.sin(a)+du*Math.cos(a)}return vC(G.Hc,G.hd,ff*G.S,G.hu,uu*G.S,G.hr,BW(f/BK)*1.15*wk*side*G.S)}
function chickHead(g,K,G,C,L){const S=G.S,Hc=G.Hc,cam=[K.c.x,K.c.y,K.c.z];const A=K.P(...Hc);if(!A)return;const s=K.F/A[2];const jaw=C.jaw||0;
  const toward=vD(G.hd,vN(vS(cam,Hc)));   // >0: el pico apunta hacia la cámara
  const fillPts=(P3,col)=>{const S2=projPts(K,P3);if(!S2)return null;g.fillStyle=col;pathPts(g,S2);g.fill();return S2};
  const beak=()=>{const hornC=rgbm(HORN,L),side=sd=>BEAK_T.map(([f,u])=>beakP(G,f,u,sd,.4,0)).concat(BEAK_E.map(([f,u])=>beakP(G,f,u,sd,1,0)));
    // la mandíbula de abajo (gira con jaw) y la boca por dentro
    const lo=sd=>BEAK_L.map(([f,u])=>beakP(G,f,u,sd,1,jaw));
    if(jaw>.04){const M=BEAK_E.map(([f,u])=>beakP(G,f,u,0,0,0)).concat(BEAK_L.slice(0,3).reverse().map(([f,u])=>beakP(G,f,u,0,0,jaw)));fillPts(M,rgbm([110,10,16],Math.max(.5,L)));
      const T=[beakP(G,.12,-.06,0,0,jaw*.6),beakP(G,.26,-.065,0,0,jaw*.7),beakP(G,.2,-.075,0,0,jaw*.8)];fillPts(T,rgbm([190,96,104],L))}
    [-1,1].forEach(sd=>{fillPts(lo(sd),rgbm([70,62,58],L))});
    [-1,1].forEach(sd=>fillPts(side(sd),hornC));
    for(let i=0;i<BEAK_T.length-1;i++){const [f0,u0]=BEAK_T[i],[f1,u1]=BEAK_T[i+1];fillPts([beakP(G,f0,u0,-1,.4,0),beakP(G,f1,u1,-1,.4,0),beakP(G,f1,u1,1,.4,0),beakP(G,f0,u0,1,.4,0)],hornC)}
    for(let i=0;i<BEAK_E.length-1;i++){const [f0,u0]=BEAK_E[i],[f1,u1]=BEAK_E[i+1];fillPts([beakP(G,f0,u0,-1,1,0),beakP(G,f1,u1,-1,1,0),beakP(G,f1,u1,1,1,0),beakP(G,f0,u0,1,1,0)],rgbm(HORN,L*.8))}
    // el brillo del caballete y la sangre en la punta
    const cul=projPts(K,BEAK_T.map(([f,u])=>beakP(G,f,u,0,0,0)));if(cul){g.strokeStyle=rgbma([150,140,128],L,.7);g.lineWidth=Math.max(1,s*.012*S);g.beginPath();cul.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}
    if(C.blood!==0){[[.44,-.1],[.4,-.07],[.3,-.06],[.25,-.08]].forEach(([f,u],i)=>{const q=K.P(...beakP(G,f,u,i%2?1:-1,.8,i>1?jaw:0));if(q){g.fillStyle=rgbma([140,8,14],L,.9);g.beginPath();g.ellipse(q[0],q[1],s*.028*S,s*.018*S,0,0,TAU);g.fill()}})}
    // la cera (la piel gris azulada de la base del pico)
    const ce=[beakP(G,.1,.07,-1,.45,0),beakP(G,.16,.08,-1,.5,0),beakP(G,.16,.08,1,.5,0),beakP(G,.1,.07,1,.45,0),beakP(G,.1,-.04,1,1,0),beakP(G,.1,-.04,-1,1,0)];fillPts(ce,rgbm([150,146,152],L));
    if(C.scrap){const tip=beakP(G,.44,-.12,0,0,0),q=K.P(...tip);if(q){const sw=Math.sin((C.wt||0)*3)*s*.03;g.fillStyle=rgbm([226,96,30],L);g.beginPath();g.moveTo(q[0]-s*.02,q[1]);g.lineTo(q[0]+s*.03,q[1]);g.lineTo(q[0]+s*.05+sw,q[1]+s*.2);g.lineTo(q[0]+sw*.5,q[1]+s*.26);g.lineTo(q[0]-s*.03+sw,q[1]+s*.17);g.closePath();g.fill();
      g.strokeStyle=rgbma([120,10,14],L,.8);g.lineWidth=Math.max(1,s*.008);g.stroke()}}};
  const head=()=>{const pts=[];for(let i=0;i<12;i++)for(let j=0;j<5;j++){const a=i/12*TAU,b=(j/4-.5)*Math.PI*.9;const x=Math.cos(b)*Math.cos(a)*.15*S,y=Math.sin(b)*.145*S+.01*S,z=Math.cos(b)*Math.sin(a)*.19*S-.01*S;const q=K.P(...vC(Hc,G.hr,x,G.hu,y,G.hd,z));if(q)pts.push(q)}
    if(pts.length<8)return;const h=hull2(pts);const gr=g.createRadialGradient(A[0]-s*.04,A[1]-s*.05,s*.01,A[0],A[1],s*.2*S);gr.addColorStop(0,rgbm([204,166,156],L));gr.addColorStop(1,rgbm([124,88,84],L));
    g.fillStyle=gr;g.beginPath();h.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    g.save();g.clip();g.strokeStyle=rgbma([120,80,76],L,.5);g.lineWidth=Math.max(.8,s*.006*S);for(let i=0;i<9;i++){const y=A[1]+(i/8-.5)*s*.22*S;g.beginPath();g.moveTo(A[0]-s*.2*S,y);g.quadraticCurveTo(A[0],y+s*.03*S*(i%2?1:-1),A[0]+s*.2*S,y);g.stroke()}
    for(let i=0;i<30;i++){const x=A[0]+(hash(i*3.7)-.5)*s*.3*S,y=A[1]+(hash(i*5.1)-.5)*s*.25*S;g.strokeStyle=rgbma([60,48,44],L,.6);g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(hash(i)-.5)*s*.02,y-s*.025);g.stroke()}
    if(C.blood!==0){g.strokeStyle=rgbma([86,6,10],L,.6);g.lineCap='round';[[.02,.04,.07],[-.03,.05,.05],[.06,.03,.04]].forEach(([dx,dy,l])=>{g.lineWidth=Math.max(1,s*.012*S);g.beginPath();g.moveTo(A[0]+s*dx*S,A[1]+s*dy*S);g.lineTo(A[0]+s*(dx+.005)*S,A[1]+s*(dy+l)*S);g.stroke()})}g.restore();
    // los ojos: grandes, negros, mojados; de noche brillan con la bombilla
    [-1,1].forEach(sd=>{const ep=vC(Hc,G.hr,sd*.12*S,G.hu,.05*S,G.hd,.065*S);const nrm=vN(vC([0,0,0],G.hr,sd,G.hd,.4,G.hu,.15));if(vD(nrm,vN(vS(cam,ep)))<.02)return;const q=K.P(...ep);if(!q)return;const er=.042*S*K.F/q[2];
      g.fillStyle=rgbm([140,98,94],L*.85);g.beginPath();g.ellipse(q[0],q[1],er*1.4,er*1.22,0,0,TAU);g.fill();g.fillStyle='rgb(12,8,8)';g.beginPath();g.arc(q[0],q[1],er,0,TAU);g.fill();
      g.fillStyle=`rgba(255,250,240,${clamp(.2+L*.65)})`;g.beginPath();g.arc(q[0]-er*.3,q[1]-er*.35,er*.27,0,TAU);g.fill();
      if(C.glint){glowAt(g,q[0],q[1],Math.max(6,er*3.5),[255,190,120],.4*C.glint);g.fillStyle=`rgba(255,236,200,${C.glint})`;g.beginPath();g.arc(q[0]-er*.2,q[1]-er*.25,Math.max(1.3,er*.32),0,TAU);g.fill()}})};
  if(toward>0){head();beak()}else{beak();head()}}
function drawChick(g,K,C,env){const G=chickGeo(C),cam=[K.c.x,K.c.y,K.c.z];const dep=p=>K.tr(p[0],p[1],p[2])[2];
  const Lp=p=>clamp(lightAt(env,p[0],p[1],p[2])*inK(p[2])*(C.lk??1),.012,1.3);const inside=p=>p[2]>BZ+.02&&!C.noclip;
  const cx=C.clipX||[DX0,DX1],clip=(p,fn)=>{if(inside(p)){g.save();if(doorClip(g,K,cx[0],cx[1]))fn();g.restore()}else fn()};
  // el cuello: el tramo de dentro del pajar se recorta por el hueco del portón
  let k=12;for(let i=0;i<=12;i++){if(!inside(G.neck[i])){k=i;break}}
  const neckIn=()=>{if(k>0)clip(G.neck[0],()=>chickNeck(g,K,G,C,Lp(G.neck[0]),0,Math.min(12,k)))},neckOut=()=>{if(k<12)chickNeck(g,K,G,C,Lp(G.neck[Math.min(12,k+2)]),Math.max(0,k-1),12,k===0)};
  const body=()=>clip(G.Bc,()=>chickBody(g,K,G,C,Lp(G.Bc))),head=()=>clip(G.Hc,()=>chickHead(g,K,G,C,Lp(G.Hc)));
  if(dep(G.neck[6])<dep(G.Bc)){body();neckIn();neckOut();head()}else{neckIn();neckOut();head();body()}}
function chickItem(Q,C,env){if(!C||C.hide)return;Q.push({p:[[C.x-.9,.2,C.z-.6],[C.x+.9,.2,C.z-.6],[C.x+.9,1.8,C.z-.6],[C.x-.9,1.8,C.z-.6]],c:[0,0,0],a:0,bias:C.bias??.3,nocull:1,f:(g,K)=>drawChick(g,K,C,env)})}
// ================== LA PALA (él la usa en el patio) ==================
function shovelItem(Q,J,blade,env,meat){const h0=vM(J.arms[0].wr,J.arms[0].ht,.5),h1=vM(J.arms[1].wr,J.arms[1].ht,.5);const top=vC(h0,vN(vS(h0,blade)),.12);
  Q.push({p:[top,blade,vA(blade,[0,.1,0])],c:[0,0,0],a:0,bias:.42,nocull:1,f:(g,K)=>{const L=clamp(lightAt(env,blade[0],.5,blade[2]),.05,1.2);const A=K.P(...top),B=K.P(...blade);if(!A||!B)return;const s=K.F/B[2];
    g.strokeStyle=rgbm([128,96,62],L);g.lineWidth=Math.max(1.2,s*.035);g.lineCap='round';g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();
    const d=vN(vS(blade,top)),side=vN(vX(d,[0,1,0])),P4=[vC(blade,side,-.13),vC(blade,side,.13),vC(blade,side,.12,d,.3),vC(blade,side,-.12,d,.3)];const S=projPts(K,P4);if(S){g.fillStyle=rgbm([128,130,132],L);pathPts(g,S);g.fill();g.strokeStyle=rgbm([70,72,74],L);g.lineWidth=1;g.stroke()}
    if(meat){const c={x:0,z:0,s:.11,seed:77,k:'m'};drawChunk(g,K,c,vC(blade,d,.15,[0,1,0],.02),L,0)}}})}
// ================== EL FINAL: el pico abierto contra la lente (2D, encima de la imagen) ==================
let BKC=null;
function buildBeakC(){const w=1500,h=1800,[c,g]=OFF(w,h);g.translate(w/2,h/2);
  const gr=g.createRadialGradient(0,-180,60,0,0,950);gr.addColorStop(0,'rgb(196,158,148)');gr.addColorStop(.7,'rgb(140,100,92)');gr.addColorStop(1,'rgb(70,46,42)');g.fillStyle=gr;g.fillRect(-w/2,-h/2,w,h);
  for(let i=0;i<5000;i++){const x=(hash(i*1.13)-.5)*w,y=(hash(i*2.71)-.5)*h;g.fillStyle=hash(i*3.3)<.55?'rgba(90,56,50,.22)':'rgba(240,210,200,.12)';g.fillRect(x,y,2+hash(i)*4,2+hash(i*2)*3)}
  for(let i=0;i<46;i++){const y=-860+i*38+hash(i)*20;g.strokeStyle=`rgba(96,60,56,${.18+hash(i*2)*.3})`;g.lineWidth=2+hash(i*3)*4;g.beginPath();g.moveTo(-760,y+Math.sin(i)*30);g.bezierCurveTo(-300,y+(hash(i*4)-.5)*90,300,y+(hash(i*5)-.5)*90,760,y+Math.cos(i)*30);g.stroke()}
  g.strokeStyle='rgba(40,30,28,.7)';g.lineWidth=2.5;for(let i=0;i<260;i++){const x=(hash(i*3.1)-.5)*1450,y=(hash(i*7.3)-.5)*1700-60;if(Math.abs(x)<400&&y>-380&&y<600)continue;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(hash(i)-.5)*10,y-12,x+(hash(i)-.5)*18,y-26);g.stroke()}
  [-1,1].forEach(sd=>{const ex=sd*450,ey=-340;for(let r=0;r<6;r++){g.strokeStyle=`rgba(90,56,52,${.5-r*.07})`;g.lineWidth=5;g.beginPath();g.ellipse(ex,ey,150+r*22,122+r*18,0,0,TAU);g.stroke()}
    const eg=g.createRadialGradient(ex-30,ey-30,10,ex,ey,112);eg.addColorStop(0,'rgb(40,26,24)');eg.addColorStop(1,'rgb(4,2,2)');g.fillStyle=eg;g.beginPath();g.arc(ex,ey,110,0,TAU);g.fill();
    g.fillStyle='rgba(255,236,206,.9)';g.beginPath();g.ellipse(ex-34,ey-42,26,20,-.5,0,TAU);g.fill();g.fillStyle='rgba(255,236,206,.3)';g.beginPath();g.arc(ex+40,ey+34,10,0,TAU);g.fill()});
  // la boca abierta
  const mg=g.createRadialGradient(0,170,20,0,120,380);mg.addColorStop(0,'rgb(10,0,2)');mg.addColorStop(.45,'rgb(70,4,10)');mg.addColorStop(1,'rgb(140,20,28)');g.fillStyle=mg;g.beginPath();g.moveTo(-345,-50);g.quadraticCurveTo(0,-150,345,-50);g.lineTo(315,250);g.quadraticCurveTo(0,550,-315,250);g.closePath();g.fill();
  g.strokeStyle='rgba(255,210,210,.35)';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();g.arc((hash(i*2.1)-.5)*420,100+(hash(i*3.3)-.5)*260,40+hash(i)*80,3.6,4.6);g.stroke()}
  // la lengua con sus púas
  const tgr=g.createLinearGradient(0,150,0,400);tgr.addColorStop(0,'rgb(120,40,52)');tgr.addColorStop(1,'rgb(190,96,108)');g.fillStyle=tgr;g.beginPath();g.moveTo(-140,360);g.quadraticCurveTo(-60,150,0,120);g.quadraticCurveTo(60,150,140,360);g.quadraticCurveTo(0,430,-140,360);g.fill();
  g.fillStyle='rgba(236,200,196,.9)';for(let i=0;i<16;i++){const t=i/15,sd=i%2?1:-1,y=lerp(160,350,t),x=sd*lerp(40,135,t);g.beginPath();g.moveTo(x,y);g.lineTo(x+sd*22,y-30);g.lineTo(x-sd*6,y-12);g.closePath();g.fill()}
  g.strokeStyle='rgba(214,170,170,.5)';[[-220,-40,-200,300,5],[130,-60,160,330,4],[-50,-70,-30,340,6],[250,-20,230,270,3],[30,-80,60,200,3]].forEach(([a,b,c2,d,lw])=>{g.lineWidth=lw;g.beginPath();g.moveTo(a,b);g.bezierCurveTo(a+20,b+120,c2-30,d-100,c2,d);g.stroke()});
  // mandíbula superior: córnea negra con vetas, el gancho brillante
  const ug=g.createLinearGradient(0,-350,0,200);ug.addColorStop(0,'rgb(70,66,62)');ug.addColorStop(.6,'rgb(30,28,27)');ug.addColorStop(1,'rgb(16,14,14)');g.fillStyle=ug;g.beginPath();g.moveTo(-400,-95);g.quadraticCurveTo(-215,-330,0,-355);g.quadraticCurveTo(215,-330,400,-95);g.quadraticCurveTo(215,-72,98,40);g.quadraticCurveTo(34,178,0,206);g.quadraticCurveTo(-34,178,-98,40);g.quadraticCurveTo(-215,-72,-400,-95);g.closePath();g.fill();
  g.save();g.clip();g.strokeStyle='rgba(120,112,104,.25)';g.lineWidth=2;for(let i=-30;i<30;i++){g.beginPath();g.moveTo(i*14,-360);g.quadraticCurveTo(i*9,-80,i*3,210);g.stroke()}g.restore();
  g.strokeStyle='rgba(170,160,150,.55)';g.lineWidth=12;g.beginPath();g.moveTo(0,-338);g.quadraticCurveTo(14,-100,0,186);g.stroke();g.fillStyle='rgba(255,250,240,.5)';g.beginPath();g.ellipse(6,150,10,30,0,0,TAU);g.fill();
  // mandíbula inferior
  const lg=g.createLinearGradient(0,180,0,600);lg.addColorStop(0,'rgb(70,64,60)');lg.addColorStop(1,'rgb(26,24,22)');g.fillStyle=lg;g.beginPath();g.moveTo(-380,195);g.quadraticCurveTo(-310,510,0,592);g.quadraticCurveTo(310,510,380,195);g.quadraticCurveTo(290,318,0,448);g.quadraticCurveTo(-290,318,-380,195);g.closePath();g.fill();
  g.strokeStyle='rgba(160,150,140,.4)';g.lineWidth=6;g.beginPath();g.moveTo(-360,210);g.quadraticCurveTo(-280,330,0,456);g.quadraticCurveTo(280,330,360,210);g.stroke();
  // sangre: espesa, brillante, chorreando
  const blood=(x,y,rx,ry)=>{g.fillStyle='rgb(104,4,10)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill();g.fillStyle='rgba(255,200,200,.35)';g.beginPath();g.ellipse(x-rx*.3,y-ry*.35,rx*.25,ry*.15,-.4,0,TAU);g.fill()};
  [[0,176,42,30],[-62,62,26,50],[72,22,20,40],[-300,214,42,24],[284,232,36,22],[0,548,74,26],[-180,470,30,18]].forEach(a=>blood(...a));
  g.lineCap='round';[[0,206,300,18],[-24,566,230,22],[44,566,300,14],[-300,230,170,12],[290,246,140,10]].forEach(([a,b,l,w2])=>{g.strokeStyle='rgb(104,4,10)';g.lineWidth=w2;g.beginPath();g.moveTo(a,b);g.lineTo(a+4,b+l);g.stroke();g.fillStyle='rgb(104,4,10)';g.beginPath();g.arc(a+4,b+l,w2*.8,0,TAU);g.fill()});
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='overlay';g.globalAlpha=.25;g.drawImage(NZ11[2],0,0,270,480,0,0,w,h);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.globalCompositeOperation='multiply';g.fillStyle='rgb(255,224,200)';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';const tl2=g.createLinearGradient(0,0,0,h);tl2.addColorStop(0,'rgba(255,240,220,.08)');tl2.addColorStop(.5,'rgba(0,0,0,0)');tl2.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=tl2;g.fillRect(0,0,w,h);
  const vg=g.createRadialGradient(w/2,h/2,h*.25,w/2,h/2,h*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,w,h);BKC=c}
function beakCloseup(g,k){if(k<=0)return;if(!BKC)buildBeakC();const kk=ease(clamp(k)),s=lerp(.42,1.08,kk),j=(1-kk)*18;g.save();g.translate(W/2+(hash(k*91)-.5)*j,H*.5+(hash(k*37)-.5)*j);g.rotate(-.09+.06*(1-kk));g.scale(s*.96,s);
  if(k<.6)g.filter=`blur(${((1-k/.6)*7).toFixed(1)}px)`;g.globalAlpha=clamp(k*4);g.drawImage(BKC,-750+40,-900);g.restore();
  g.save();g.globalAlpha=.22*clamp(k*4);g.globalCompositeOperation='overlay';g.drawImage(NZ11[(k*37|0)%3],0,0,270,480,0,0,W,H);g.restore()}
