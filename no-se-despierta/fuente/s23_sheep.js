// ================== LAS OVEJAS: lana hecha de mechones (puntos sobre un elipsoide), cabeza, orejas, patas; la sangre en el cuello ==================
const FIB=(n=>{const o=[];const ga=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-(i+.5)/n*2,r=Math.sqrt(1-y*y),a=i*ga;o.push([Math.cos(a)*r,y,Math.sin(a)*r])}return o})(170);
const FIBH=FIB.filter((p,i)=>i%3===0);
function ewe(o){return Object.assign({x:0,z:4,yaw:0,pose:'lie',s:1,sleep:1,eyes:0,blood:0,flow:0,dry:0,t:0,seed:1,turn:0,earTw:0,graze:0,lift:0},o)}
// la geometría de una oveja (centro del cuerpo, ejes, cuello, cabeza)
function eweGeo(s){const sc=s.s||1,F=[Math.sin(s.yaw),0,Math.cos(s.yaw)],R=[Math.cos(s.yaw),0,-Math.sin(s.yaw)],U=[0,1,0];
  const br=1+.025*Math.sin((s.t||0)*1.7+s.seed*3);let Bc,a,b,c,Hc,Hd;
  if(s.pose==='stand'){a=.5*sc;b=.25*sc;c=.24*sc*br;Bc=[s.x,.63*sc,s.z];const gz=s.graze||0;Hc=vC(Bc,F,a+.2*sc+gz*.08,U,lerp(.24,-.06,gz)*sc,R,(s.turn||0)*.1);Hd=vN(vC(F,[0,0,0],0,U,lerp(-.55,-1.2,gz)))}
  else if(s.pose==='dead'){a=.52*sc;b=.31*sc;c=.19*sc;Bc=[s.x,.2*sc,s.z];Hc=vC(Bc,F,a+.3*sc,U,-.1*sc,R,.08);Hd=vN(vC(F,[0,0,0],0,U,-.15,R,.25))}
  else{a=.5*sc;b=.29*sc;c=.22*sc*br;Bc=[s.x,.24*sc,s.z];const sl=s.sleep??1,up=s.lift||0;Hc=vC(Bc,F,a+lerp(.14,.2,sl)*sc,U,lerp(.17,-.07,sl*(1-up))*sc,R,(s.turn||0)*.16*sl);Hd=vN(vC(F,[0,0,0],0,U,lerp(-.35,-.75,sl*(1-up)),R,(s.turn||0)*.5*sl))}
  const Hr=vN(vX([0,1,0],Hd).map(v=>-v)),Hu=vN(vX(Hd,Hr));
  const N0=vC(Bc,F,a*.78,U,c*.35),T=vC(vM(N0,Hc,.45),U,-.07*sc,Hd,.02);      // T: el cuello por delante (la garganta), donde muerde
  const Tt=vC(vM(N0,Hc,.5),U,.1*sc,F,.0);
  return {F,R,U,Bc,a,b,c,Hc,Hd,Hr,Hu,N0,T,Tt,sc}}
function eweItems(Q,list,env){(list||[]).forEach(s=>{const G=eweGeo(s);Q.push({p:[vC(G.Bc,G.F,-G.a),vC(G.Bc,G.F,G.a),G.Hc,vC(G.Bc,G.U,G.c)],c:[0,0,0],a:0,bias:s.bias??.3,nocull:1,f:(g,K,it,q)=>drawEwe(g,K,s,G,env)})})}
function drawEwe(g,K,s,G,env){const ir=env.mode==='ir',cam=[K.c.x,K.c.y,K.c.z];const sun=vN([.4,.8,.3]);const S=[];
  const wool=ir?[236,236,234]:[214,210,200],skin=ir?[214,214,212]:[196,186,176];
  const BP=s.biteTop?G.Tt:G.T;const bloodW=(p)=>{if(!(s.blood>0))return 0;const d=Math.min(vL(vS(p,G.T)),vL(vS(p,BP))*1.2);return clamp(s.blood*(1.25-d/(.2+.18*s.blood)))};
  const shadeF=(p,n,base,rk)=>{const L=clamp(lightAt(env,p[0],p[1],p[2]),.015,1.45),v=vN(vS(cam,p));let k;
    if(ir)k=.42+.58*Math.max(0,vD(n,v));else k=(.55+.45*Math.max(0,vD(n,sun)))*(.72+.28*(n[1]+1)/2);return [base[0]*L*k*rk,base[1]*L*k*rk,base[2]*L*k*rk]};
  const push=(p,n,r,col,kind)=>{const q=K.P(p[0],p[1],p[2]);if(!q)return;const v=vN(vS(cam,p));if(vD(n,v)<-.3)return;S.push({q,r:K.F*r/q[2],col,kind,d:q[2],p,n})};
  // el cuerpo
  FIB.forEach((u,i)=>{const lump=1+.12*(hash(s.seed*7+i*1.3)-.5);const p=vC(G.Bc,G.F,G.a*u[2]*lump,G.R,G.b*u[0]*lump,G.U,G.c*u[1]*lump);if(p[1]<.02)return;
    const n=vN(vC([0,0,0],G.F,u[2]/G.a,G.R,u[0]/G.b,G.U,u[1]/G.c));let col=shadeF(p,n,wool,1-.1*hash(s.seed+i*2.9));const bw=bloodW(p);if(bw>0)col=col.map((v,j)=>lerp(v,ir?[30,28,28][j]:[34,24,24][j],bw*.92));push(p,n,.085*G.sc,col,bw>.4?'wet':'w')});
  // el cuello (anillos de lana)
  for(let k=0;k<=5;k++){const c0=vM(G.N0,vC(G.Hc,G.Hd,-.1),k/5),rr=lerp(.15,.09,k/5)*G.sc;for(let j=0;j<9;j++){const an=j/9*TAU,n=vN(vC([0,0,0],G.Hr,Math.cos(an),G.Hu,Math.sin(an)));const p=vC(c0,n,rr);if(p[1]<.02)continue;
    let col=shadeF(p,n,wool,1);const bw=bloodW(p);if(bw>0)col=col.map((v,jj)=>lerp(v,ir?[28,26,26][jj]:[32,22,22][jj],bw*.95));push(p,n,.07*G.sc,col,bw>.4?'wet':'w')}}
  S.sort((a,b)=>b.d-a.d);
  for(const o of S){const c=o.col;g.fillStyle=`rgb(${clamp(c[0],0,255)|0},${clamp(c[1],0,255)|0},${clamp(c[2],0,255)|0})`;g.beginPath();g.arc(o.q[0],o.q[1],o.r,0,7);g.fill();
    if(o.kind==='wet'){g.fillStyle=`rgba(255,255,255,${ir?.22:.12})`;g.beginPath();g.ellipse(o.q[0]-o.r*.2,o.q[1]-o.r*.3,o.r*.35,o.r*.15,-.4,0,7);g.fill()}
    else{g.strokeStyle=`rgba(0,0,0,${ir?.1:.14})`;g.lineWidth=Math.max(1,o.r*.12);g.beginPath();g.arc(o.q[0],o.q[1],o.r*.82,.3,2.6);g.stroke();g.fillStyle=`rgba(255,255,255,${ir?.1:.12})`;g.beginPath();g.arc(o.q[0]-o.r*.25,o.q[1]-o.r*.3,o.r*.4,0,7);g.fill()}}
  // las patas (de pie) o estiradas (muerta)
  const legs=[];if(s.pose==='stand')[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([fb,lr])=>{const top=vC(G.Bc,G.F,fb*G.a*.62,G.R,lr*G.b*.55,G.U,-G.c*.5);legs.push([top,[top[0],.01,top[2]]])});
  if(s.pose==='dead')[[1,0],[.3,.06],[-.7,0],[-1,.06]].forEach(([fb,o2])=>{const top=vC(G.Bc,G.F,fb*G.a*.6,G.R,G.b*.6,G.U,.02);legs.push([top,vC(top,G.R,.42*G.sc,G.F,.1*fb,G.U,.05+o2)])});
  legs.forEach(([a,b])=>{const A=K.P(...a),B=K.P(...b);if(!A||!B)return;const L=clamp(lightAt(env,...vM(a,b,.5)),.02,1.4);g.fillStyle=rgbm(ir?[190,190,188]:[150,140,130],L*.8);capsule(g,[A[0],A[1]],[B[0],B[1]],K.F*.035/A[2],K.F*.028/B[2]);
    g.fillStyle=rgbm(ir?[90,90,90]:[60,56,52],L);capsule(g,[lerp(A[0],B[0],.9),lerp(A[1],B[1],.9)],[B[0],B[1]],K.F*.03/B[2],K.F*.03/B[2])});
  // la cabeza: elipsoide liso, el hocico más oscuro, las orejas de lado
  {const pts=[],HS=[.17*G.sc,.075*G.sc,.085*G.sc];FIBH.forEach(u=>{const p=vC(G.Hc,G.Hd,HS[0]*u[2],G.Hr,HS[1]*u[0],G.Hu,HS[2]*u[1]);const q=K.P(...p);if(q)pts.push(q)});if(pts.length>8){
    const h=hull2(pts),C=K.P(...G.Hc),L=clamp(lightAt(env,...G.Hc),.02,1.4),v=vN(vS(cam,G.Hc));const face=Math.max(0,vD(G.Hd,v));
    // las orejas detrás
    const ear=(sd)=>{const b0=vC(G.Hc,G.Hd,-.05*G.sc,G.Hu,.05*G.sc,G.Hr,sd*.06*G.sc),tw=(s.earTw||0)*sd;const tip=vC(b0,G.Hr,sd*.13*G.sc,G.Hu,(-.04+tw*.06)*G.sc,G.Hd,-.02);const e1=vC(vM(b0,tip,.5),G.Hd,.03*G.sc),e2=vC(vM(b0,tip,.5),G.Hd,-.03*G.sc);
      const P=[b0,e1,tip,e2].map(p=>K.P(...p));if(P.every(Boolean)){g.fillStyle=rgbm(skin,L*.78);g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
        if(s.tag&&sd>0){const tg=K.P(...vM(b0,tip,.55));if(tg){const r=K.F*.022/tg[2];g.fillStyle=rgbm(ir?[250,250,250]:[230,226,190],L);g.fillRect(tg[0]-r,tg[1],r*2,r*1.6)}}}};
    const sideL=vD(G.Hr,v);if(sideL>0){ear(-1)}else{ear(1)}
    const gr=g.createRadialGradient(C[0],C[1],0,C[0],C[1],K.F*.17*G.sc/C[2]);gr.addColorStop(0,rgbm(skin,L*(ir?.95+.1*face:.95)));gr.addColorStop(1,rgbm(skin,L*(ir?.55:.62)));g.fillStyle=gr;g.beginPath();h.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    if(sideL>0){ear(1)}else{ear(-1)}
    const M=K.P(...vC(G.Hc,G.Hd,.14*G.sc,G.Hu,-.02*G.sc));if(M){g.fillStyle=rgbma(ir?[70,70,70]:[90,80,74],L,.55);g.beginPath();g.ellipse(M[0],M[1],K.F*.045*G.sc/M[2],K.F*.035*G.sc/M[2],0,0,7);g.fill()}
    // los ojos: dormida, una raya; despierta (o muerta), abiertos: al infrarrojo brillan
    [-1,1].forEach(sd=>{const e=vC(G.Hc,G.Hd,.04*G.sc,G.Hu,.035*G.sc,G.Hr,sd*.068*G.sc);const vis=vD(vN(vS(e,G.Hc)),v);if(vis<-.1)return;const E=K.P(...e);if(!E)return;const r=K.F*.016*G.sc/E[2];
      if(s.eyes>0&&s.pose!=='dead'){if(ir){glowAt(g,E[0],E[1],r*4,[255,255,255],.75*s.eyes);g.fillStyle='rgb(255,255,255)';g.beginPath();g.arc(E[0],E[1],r*.9,0,7);g.fill()}else{g.fillStyle='rgb(20,18,16)';g.beginPath();g.ellipse(E[0],E[1],r*1.1,r*.8,0,0,7);g.fill()}}
      else if(s.pose==='dead'){g.fillStyle=ir?'rgba(30,30,30,.9)':'rgb(26,24,22)';g.beginPath();g.ellipse(E[0],E[1],r*1.2,r*.9,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(E[0]-r*.3,E[1]-r*.3,r*.3,0,7);g.fill()}
      else{g.strokeStyle='rgba(30,28,26,.75)';g.lineWidth=Math.max(1,r*.4);g.beginPath();g.moveTo(E[0]-r,E[1]);g.quadraticCurveTo(E[0],E[1]+r*.6,E[0]+r,E[1]);g.stroke()}})}}
  // los regueros de sangre que bajan de la garganta (y el mordisco)
  if(s.blood>.05||s.flow>0){const n=5,dk=ir?'rgba(18,16,16,.92)':'rgba(26,18,18,.9)';for(let k=0;k<n;k++){const off=(k-(n-1)/2)*.03*G.sc,len=(s.flow>0?clamp(s.flow*1.3-k*.12):1)*(.16+.12*hash(s.seed+k*3.3))*(s.pose==='stand'?2.6:1);if(len<=.01)continue;
    const a=vC(BP,G.Hr,off,G.Hd,.01),pts=[];for(let j=0;j<=6;j++){const kk=j/6;pts.push(K.P(...vC(a,G.U,-len*kk,G.F,-.02*kk*kk,G.Hr,.01*Math.sin(kk*3+k))))}
    if(pts.every(Boolean)){g.strokeStyle=dk;g.lineCap='round';g.lineWidth=Math.max(1.2,K.F*(.018-.002*k)*G.sc/pts[0][2]);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
      const e=pts[pts.length-1];g.fillStyle=dk;g.beginPath();g.arc(e[0],e[1],g.lineWidth*.7,0,7);g.fill();if(ir){g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth*=.3;g.beginPath();pts.slice(0,4).forEach((p,i)=>i?g.lineTo(p[0]-1,p[1]):g.moveTo(p[0]-1,p[1]));g.stroke()}}}
    const B1=K.P(...vC(BP,G.Hr,-.012,G.U,.01)),B2=K.P(...vC(BP,G.Hr,.016,G.U,.012));if(B1&&B2){g.fillStyle='rgb(8,8,8)';const r=K.F*.008/B1[2];g.beginPath();g.ellipse(B1[0],B1[1],r,r*.6,0,0,7);g.ellipse(B2[0],B2[1],r,r*.6,0,0,7);g.fill()}}}
