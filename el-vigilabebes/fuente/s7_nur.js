// ================== EL CUARTO DE LÍA ==================
const NX0=-2.4,NX1=2.6,NZ1=3.5,NH=2.5,DOORN=[1.85,2.75];
const CRX0=.35,CRX1=1.55,CRZ0=2.7,CRZ1=3.4;            // cuna contra la pared del fondo, cerca de la puerta
const ENX=-.4,ENZ=3.05;                                  // dónde está la criatura (entre la cuna y el balancín)
const RKX=-1.4,RKZ=3.0;                                  // balancín, mirando a la cuna
const IRCAM={x:2.44,y:2.2,z:.4,yaw:-.8,pitch:-.45,F:540}; // la cámara del vigilabebés, montada alta en la pared derecha
const babyIn=t=>t<LT(12)+.8;
const rockAng=t=>{const k=clamp((t-(T_ENT-.5))/1.2);return t>T_TAPE+4?0:(.03*k)*Math.sin(t*1.7)+.004*Math.sin(t*.6)};
const gridZ=(Q,x0,x1,y0,y1,z,c,o={})=>{const sx=o.sx||.6,sy=o.sy||.6;for(let x=x0;x<x1-1e-6;x+=sx){const x2=Math.min(x1,x+sx);for(let y=y0;y<y1-1e-6;y+=sy){const y2=Math.min(y1,y+sy);quadW(Q,[[x,y,z],[x,y2,z],[x2,y2,z],[x2,y,z]],c,o.f?{f:o.f,x0:x,x1:x2}:{})}}};
const gridX=(Q,x,z0,z1,y0,y1,c,o={})=>{const sz=o.sz||.6,sy=o.sy||.6,dir=o.dir||1;for(let z=z0;z<z1-1e-6;z+=sz){const z2=Math.min(z1,z+sz);for(let y=y0;y<y1-1e-6;y+=sy){const y2=Math.min(y1,y+sy);quadW(Q,dir>0?[[x,y,z2],[x,y2,z2],[x,y2,z],[x,y,z]]:[[x,y,z],[x,y2,z],[x,y2,z2],[x,y,z2]],c)}}};
function rocker(Q,t,col){const th=rockAng(t),r=1.0,C0=[RKX,r],Cx=RKX+r*th,cs=Math.cos(th),sn=Math.sin(th);
  const R=(x,y,z)=>{const dx=x-C0[0],dy=y-C0[1];return [Cx+dx*cs-dy*sn,C0[1]+dx*sn+dy*cs,z]};
  [RKZ-.26,RKZ+.26].forEach(z=>{const pts=[];for(let a=-.48;a<=.48;a+=.08)pts.push(R(RKX+r*Math.sin(a),r-r*Math.cos(a)+.012,z));lineItem(Q,pts,col.map(v=>v*.9),.028,{bias:.1});
    [[-.26],[.26]].forEach(([dx])=>{const rx=RKX+dx,ry=r-Math.sqrt(r*r-dx*dx)+.012;lineItem(Q,[R(rx,ry,z),R(rx,.46,z)],col,.026,{bias:.12})});
    // brazo
    lineItem(Q,[R(RKX-.26,.46,z),R(RKX-.3,.9,z)],col,.03,{bias:.12});lineItem(Q,[R(RKX-.3,.7,z),R(RKX+.2,.68,z)],col,.024,{bias:.12});lineItem(Q,[R(RKX+.2,.68,z),R(RKX+.26,.46,z)],col,.024,{bias:.12})});
  // asiento y respaldo (con cojín)
  const S=[R(RKX-.3,.46,RKZ-.27),R(RKX+.28,.46,RKZ-.27),R(RKX+.28,.46,RKZ+.27),R(RKX-.3,.46,RKZ+.27)];Q.push({p:S,c:[170,140,112],bias:.15});
  lineItem(Q,[R(RKX-.3,.5,RKZ-.26),R(RKX-.33,1.0,RKZ-.26)],col.map(v=>v*1.05),.032,{bias:.14});lineItem(Q,[R(RKX-.3,.5,RKZ+.26),R(RKX-.33,1.0,RKZ+.26)],col.map(v=>v*1.05),.032,{bias:.14});
  for(let i=0;i<4;i++){const y=.62+i*.1;lineItem(Q,[R(RKX-.31-i*.004,y,RKZ-.26),R(RKX-.31-i*.004,y,RKZ+.26)],col,.018,{bias:.14})}}
function nurseryWorld(g,t,cam,o={}){const Q=[],QF=[],QB=[],QD=[],mode=o.mode||'dark',ir=mode==='ir',lit=mode==='lit';
  const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.35};
  if(ir){env.amb=.03;env.fall=.2;env.lights.push({x:IRCAM.x-.1,y:IRCAM.y-.1,z:IRCAM.z+.1,i:(o.irPow??1)*2.7,on:1});env.max=1.05}
  else if(lit){env.amb=.17;env.fall=.34;env.max=1.1;env.tint=[1.06,1.0,.9];env.lights.push({x:.5,y:1.9,z:1.9,i:1.15,on:1});env.lights.push({x:-1.0,y:2.0,z:2.0,i:.4,on:1})}
  else if(mode==='dawn'){env.amb=.2;env.fall=.22;env.tint=[1.06,1.0,.92];env.lights.push({x:-.4,y:1.8,z:3.3,i:1.5,on:1});env.lights.push({x:1.4,y:1.2,z:.6,i:.8,on:1})}
  else{env.amb=.06;env.fall=.5;env.tint=[.78,.9,1.18];env.lights.push({x:-.4,y:1.75,z:3.35,i:.4,on:1});env.lights.push({x:2.1,y:.5,z:3.38,i:.55*(o.nl??1),on:1})}
  const wallC=ir?[150,150,150]:[222,200,150],floorC=ir?[125,125,125]:[158,120,86],ceilC=ir?[140,140,140]:[226,226,222];
  // suelo y techo en cuadrículas finas (la luz de la cámara infrarroja se degrada con la distancia) y se extienden hacia delante (no hay pared frontal)
  const NZ0=-3;for(let x=NX0;x<NX1-1e-6;x+=.5)for(let z=NZ0;z<NZ1-1e-6;z+=.5){const x2=Math.min(NX1,x+.5),z2=Math.min(NZ1,z+.5);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],floorC,{f:plankF});quadW(QB,[[x,NH,z],[x2,NH,z],[x2,NH,z2],[x,NH,z2]],ceilC)}
  gridZ(QB,NX0,NX1,0,NH,NZ1,wallC);gridX(QB,NX0,NZ0,NZ1,0,NH,wallC.map(v=>v*.92),{sz:.75});
  // pared derecha con el hueco de la puerta
  gridX(QB,NX1,NZ0,DOORN[0],0,NH,wallC.map(v=>v*.88),{dir:-1,sz:.75});gridX(QB,NX1,DOORN[1],NZ1,0,NH,wallC.map(v=>v*.88),{dir:-1});gridX(QB,NX1,DOORN[0],DOORN[1],2.05,NH,wallC.map(v=>v*.88),{dir:-1,sz:.9,sy:.45});
  [[DOORN[0]-.07,DOORN[0]],[DOORN[1],DOORN[1]+.07]].forEach(([a,b])=>quadW(QD,[[NX1-.01,0,b],[NX1-.01,2.12,b],[NX1-.01,2.12,a],[NX1-.01,0,a]],ir?[230,230,230]:[236,232,222],{bias:.03}));
  quadW(QD,[[NX1-.01,2.05,DOORN[1]],[NX1-.01,2.12,DOORN[1]],[NX1-.01,2.12,DOORN[0]],[NX1-.01,2.05,DOORN[0]]],ir?[230,230,230]:[236,232,222],{bias:.03});
  quadW(QD,[[NX0,.01,NZ1-.005],[NX0,.11,NZ1-.005],[NX1,.11,NZ1-.005],[NX1,.01,NZ1-.005]],ir?[235,235,235]:[240,236,226],{bias:.05});
  // el hueco de la puerta deja ver el pasillo (luz tenue)
  QB.push({p:[[NX1+1.0,0,DOORN[0]],[NX1+1.0,2.05,DOORN[0]],[NX1+1.0,2.05,DOORN[1]],[NX1+1.0,0,DOORN[1]]],c:ir?[90,90,90]:(lit?[190,160,110]:[40,36,40]),e:ir?.4:(lit?.5:.35),bias:-.5});
  // ventana con cortinas (ciudad de noche / luz de amanecer)
  const WP=[[-.85,2.15,NZ1-.012],[.05,2.15,NZ1-.012],[-.85,1.2,NZ1-.012],[.05,1.2,NZ1-.012]],dawn=mode==='dawn';
  QD.push({p:[WP[0],WP[1],WP[3],WP[2]],c:[0,0,0],a:0,bias:.05,f:(g2,K)=>texQuad(g2,K,WP,300,320,x=>{if(ir){x.fillStyle='#050505';x.fillRect(0,0,300,320);x.strokeStyle='#bbb';x.lineWidth=12;x.strokeRect(0,0,300,320);x.beginPath();x.moveTo(150,0);x.lineTo(150,320);x.stroke();return}
    const sk=x.createLinearGradient(0,0,0,320);sk.addColorStop(0,dawn?'#f2b98a':'#0b1630');sk.addColorStop(1,dawn?'#ffe2b8':'#233a68');x.fillStyle=sk;x.fillRect(0,0,300,320);if(!dawn){x.fillStyle='rgba(235,240,250,.95)';x.beginPath();x.arc(80,70,20,0,7);x.fill();x.fillStyle='rgba(255,205,125,.85)';[[200,250],[230,262],[60,270]].forEach(([a,b])=>x.fillRect(a,b,6,8))}
    x.fillStyle=dawn?'#6a5a52':'#04060c';x.fillRect(0,250,90,70);x.fillRect(150,225,110,95);x.strokeStyle=ir?'#bbb':'#e8e8ea';x.lineWidth=12;x.strokeRect(0,0,300,320);x.beginPath();x.moveTo(150,0);x.lineTo(150,320);x.stroke()},false)});
  [[-.98,-.85],[.05,.18]].forEach(([a,b],i)=>quadW(QD,[[a,2.3,NZ1-.02],[b,2.3,NZ1-.02],[b,.9,NZ1-.02],[a,.9,NZ1-.02]].map(p=>p),ir?[200,200,200]:[150,190,205],{bias:.08}));
  // luna y estrellas pintadas sobre la cuna
  const MP=[[.55,2.0,NZ1-.012],[1.35,2.0,NZ1-.012],[.55,1.3,NZ1-.012],[1.35,1.3,NZ1-.012]];
  QD.push({p:[MP[0],MP[1],MP[3],MP[2]],c:[0,0,0],a:0,bias:.05,f:(g2,K,it)=>texQuad(g2,K,MP,320,280,x=>{x.fillStyle=ir?'#ddd':'#f4e6a8';x.beginPath();x.arc(150,130,66,0,7);x.fill();x.fillStyle=ir?'#bbb':'#e2d08a';x.beginPath();x.arc(172,112,56,0,7);x.fill();x.fillStyle=ir?'#ddd':'#f4e6a8';x.beginPath();x.arc(122,138,50,0,7);x.fill();
    [[40,40],[270,50],[60,230],[262,210],[210,24],[30,150]].forEach(([a,b])=>{x.save();x.translate(a,b);x.beginPath();for(let i=0;i<10;i++){const r=i%2?7:16,an=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(an)*r,Math.sin(an)*r)}x.closePath();x.fill();x.restore()})},{L:clamp((it.L||.3)*1.15+.04,0,1.1),fk:0,fc:[0,0,0]})});
  // alfombra redonda
  if(!ir){const RG=[[-.8,.006,1.4],[1.0,.006,1.4],[-.8,.006,2.4],[1.0,.006,2.4]];
  QD.push({p:[RG[0],RG[1],RG[3],RG[2]],c:[0,0,0],a:0,bias:-.2,f:(g2,K,it)=>texQuad(g2,K,RG,360,200,x=>{x.fillStyle=ir?'#8a8a8a':'#7aa088';x.beginPath();x.ellipse(180,100,176,96,0,0,7);x.fill();x.strokeStyle=ir?'#ddd':'#e8e0c8';x.lineWidth=9;x.beginPath();x.ellipse(180,100,150,80,0,0,7);x.stroke()},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})})}
  // cómoda contra la pared izquierda
  const dc=ir?[215,215,215]:[232,226,212];cube(Q,S0,NX0+.02,NX0+.55,0,.86,2.5,3.45,dc);for(let i=0;i<3;i++)quadW(Q,[[NX0+.56,.1+i*.25,2.55],[NX0+.56,.3+i*.25,2.55],[NX0+.56,.3+i*.25,3.4],[NX0+.56,.1+i*.25,3.4]],dc.map(v=>v*.86),{bias:.2});
  // ---- cuna: patas, colchón, barrotes delanteros/traseros/laterales, barandilla
  const cw=ir?[190,190,190]:[236,230,216];[[CRX0,CRZ0],[CRX1,CRZ0],[CRX0,CRZ1],[CRX1,CRZ1]].forEach(([x,z])=>cube(Q,S0,x-.025,x+.025,0,1.06,z-.025,z+.025,cw,{bias:.1}));
  cube(Q,S0,CRX0+.03,CRX1-.03,.46,.56,CRZ0+.03,CRZ1-.03,ir?[200,200,200]:[190,208,230],{bias:-.02});
  cube(Q,S0,CRX0,CRX1,1.0,1.06,CRZ1-.04,CRZ1,cw,{bias:.1});
  for(let x=CRX0+.07;x<CRX1-.03;x+=.082)lineItem(Q,[[x,.56,CRZ1-.02],[x,1.02,CRZ1-.02]],cw,.014,{bias:.05});
  for(let z=CRZ0+.08;z<CRZ1-.04;z+=.082){lineItem(Q,[[CRX0,.56,z],[CRX0,1.02,z]],cw,.014,{bias:.08});lineItem(Q,[[CRX1,.56,z],[CRX1,1.02,z]],cw,.014,{bias:.08})}
  cube(Q,S0,CRX0-.01,CRX0+.01,1.0,1.06,CRZ0,CRZ1,cw,{bias:.1});cube(Q,S0,CRX1-.01,CRX1+.01,1.0,1.06,CRZ0,CRZ1,cw,{bias:.1});
  // Lía dentro de la cuna (entre el colchón y los barrotes delanteros)
  if(babyIn(t)){const bx=1.0,bz=3.0;Q.push({p:[[bx-.28,.56,bz],[bx+.28,.56,bz],[bx+.28,.74,bz]],c:[0,0,0],a:0,bias:.02,f:(g2,K,it)=>{const M=liaLyingM(K);if(!M)return;liaLayer(g2,M,{t,lit:ir?1.25:clamp((it.L||.2)*1.5+.15,.25,1.25),eyes:0},o.who==='tap'?1:1-liaMix(t))}})}
  // barrotes delanteros (por delante de Lía)
  for(let x=CRX0+.07;x<CRX1-.03;x+=.082)lineItem(QF,[[x,.56,CRZ0+.02],[x,1.02,CRZ0+.02]],cw,.014,{bias:.05});cube(QF,S0,CRX0,CRX1,1.0,1.06,CRZ0,CRZ0+.04,cw,{bias:.1});
  // móvil colgado sobre la cuna: sus figuras giran muy despacio
  Q.push({p:[[.95,2.5,3.0],[.95,2.2,3.0],[1.0,2.2,3.0]],c:[0,0,0],a:0,bias:.3,f:(g2,K,it)=>{const top=K.P(.95,2.5,3.05),ar=K.P(.95,1.95,3.05);if(!top||!ar)return;const sc=K.F/ar[2];g2.strokeStyle=ir?'#ddd':'#c8c0b0';g2.lineWidth=Math.max(1,sc*.008);g2.beginPath();g2.moveTo(top[0],top[1]);g2.lineTo(ar[0],ar[1]);g2.stroke();
    for(let i=0;i<4;i++){const a=t*.5+i*Math.PI/2,hx=.95+.24*Math.cos(a),hz=3.05+.1*Math.sin(a),p0=K.P(.95,1.95,3.05),p1=K.P(hx,1.95,hz),p2=K.P(hx,1.74,hz);if(!p0||!p1||!p2)continue;g2.beginPath();g2.moveTo(p0[0],p0[1]);g2.lineTo(p1[0],p1[1]);g2.lineTo(p2[0],p2[1]);g2.stroke();
      g2.fillStyle=ir?['#ddd','#bbb','#eee','#ccc'][i]:['#e8a0a0','#a0c8e8','#e8d890','#a8d8a8'][i];g2.beginPath();g2.arc(p2[0],p2[1]+sc*.04,sc*.05,0,7);g2.fill()}}});
  // balancín
  rocker(Q,t,ir?[200,200,200]:[130,92,60]);
  // lámpara del techo y luz de noche
  if(!ir){Q.push({p:[[.5,2.45,1.9],[.55,2.45,1.9],[.55,2.4,1.9]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(.5,2.42,1.9);if(!p)return;const sc=K.F/p[2];g2.fillStyle=lit?'#fff6dd':'#3a3a3c';g2.beginPath();g2.ellipse(p[0],p[1],sc*.16,sc*.045,0,0,7);g2.fill();if(lit)glowAt(g2,p[0],p[1]+sc*.1,sc*.8,[255,226,160],.2)}});
    Q.push({p:[[2.1,.4,3.48],[2.15,.4,3.48],[2.15,.3,3.48]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(2.12,.35,3.48);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#ffcc88';g2.beginPath();g2.arc(p[0],p[1],sc*.04,0,7);g2.fill();glowAt(g2,p[0],p[1],sc*(lit?.5:1.1),[255,170,90],lit?.25:.55*(o.nl??1))}})}
  if(o.stool)cube(Q,S0,TSTX-.22,TSTX+.22,0,STH,TSTZ-.22,TSTZ+.22,[168,128,84],{bias:.05});
  // interruptor junto a la puerta (pared derecha)
  quadW(QD,[[NX1-.012,1.38,1.64],[NX1-.012,1.38,1.54],[NX1-.012,1.24,1.54],[NX1-.012,1.24,1.64]].map(p=>p),ir?[240,240,240]:[240,238,230],{bias:.1});
  // la cámara del vigilabebés, montada alta en la pared derecha: con su anillo de LED infrarrojos (se ven rojos muy tenues)
  if(!ir){const cx=NX1-.1,cy=2.2,cz=IRCAM.z,tp=o.tape||0;cube(Q,S0,cx-.04,cx+.1,cy-.05,cy+.05,cz-.06,cz+.06,[236,236,232],{bias:.08});
    Q.push({p:[[cx-.045,cy+.05,cz-.06],[cx-.045,cy+.05,cz+.06],[cx-.045,cy-.05,cz+.06],[cx-.045,cy-.05,cz-.06]],c:[0,0,0],a:0,bias:.15,f:(g2,K,it)=>{const p=K.P(cx-.045,cy,cz);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#0a0a0c';g2.beginPath();g2.arc(p[0],p[1],sc*.032,0,7);g2.fill();g2.fillStyle='#223';g2.beginPath();g2.arc(p[0],p[1],sc*.018,0,7);g2.fill();
      for(let i=0;i<8;i++){const a=i*Math.PI/4,lx=p[0]+Math.cos(a)*sc*.046,ly=p[1]+Math.sin(a)*sc*.046,cov=tp>=3||(tp>=2&&i>=2&&i<6)||(tp>=1&&i<3);g2.fillStyle=cov?'#050505':'#3a0808';g2.beginPath();g2.arc(lx,ly,Math.max(1.2,sc*.008),0,7);g2.fill();if(!cov&&mode!=='lit'&&mode!=='dawn')glowAt(g2,lx,ly,Math.max(3,sc*.03),[255,40,30],.5)}}})}
  const K=cam3(cam);drawWorld(g,K,QB,env);drawWorld(g,K,QD,env);drawWorld(g,K,Q,env);return {K,env,QF,mode}}

// ================== LA CRIATURA (solo existe en la imagen infrarroja) ==================
const ENTC={s:1.22,top:[232,235,232],pants:[232,235,232],shoe:[232,235,232],skin:[238,240,236],hair:'#101010',longHair:1,dress:1,headK:.9,surf:'wood',noFace:1};
const ENT=mkChar(ENTC,{x:ENX,z:ENZ,hy:.93*1.22,f:1,lean:.02,head:1,tilt:.15,feet:[[ENX+.06,.08*1.22],[ENX-.05,.08*1.22]],hands:[L0(.03,.86),L0(-.04,.84)],item:null,hs:'none',light:0},[
 // línea 11: levanta la mano derecha y se la pone sobre los labios
 {t:T_FING-.1,dur:.7,set:{hands:[W0(ENX+.25,1.95),null],lean:.0}},{t:LT(12)+.4,dur:.5,set:{hands:[L0(.03,.86),null]}},
 // línea 13: se acerca a la cuna (dos pasos) y se queda mirándola con la cabeza inclinada
 {t:LT(13)+.3,dur:.5,step:1,set:{x:ENX+.25,feet:[[ENX+.32,.08*1.22],[ENX+.2,.08*1.22]],tilt:.6,lean:.1},snd:STP},{t:LT(13)+.95,dur:.5,step:1,set:{x:ENX+.52,feet:[[ENX+.6,.08*1.22],[ENX+.46,.08*1.22]],tilt:.75,lean:.16},snd:STP}]);
const entVis=t=>t>=T_ENT&&t<T_TAPE+.15;
const entTurn=t=>clamp((t-T_TURN0)/(T_TURN1-T_TURN0));
// 0 = de perfil mirando a la cuna · 1 = de frente a la cámara (entre la vuelta de la cabeza y el cierre de la puerta)
const entFace=t=>t<T_TURN0?0:t<LT(7)?entTurn(t):t<LT(8)?1:t<LT(11)?1-ease(clamp((t-LT(8)-.0)/1.0)):t<T_FING+.2?ease(clamp((t-LT(11)+.0)/.35)):t<LT(13)?1:0;
function entityFlicker(t){if(t<T_ENT+.5){const k=t-T_ENT;return Math.sin(k*70)>-.2||k>.4?1:0}return 1}
function frontalHead(g,hc,r,o={}){const a=o.a??1,th=o.turn??1;g.save();g.translate(hc[0],hc[1]);g.rotate(o.tilt||0);g.scale(Math.max(.4,th),1);g.globalAlpha=a;
  // pelo largo y negro a ambos lados, cara larga y muy pálida
  g.fillStyle='#0b0b0b';g.beginPath();g.moveTo(-r*1.05,-r*.6);g.quadraticCurveTo(-r*1.25,r*1.6,-r*.8,r*3.0);g.lineTo(-r*.2,r*2.4);g.lineTo(-r*.55,r*.3);g.closePath();g.fill();g.beginPath();g.moveTo(r*1.05,-r*.6);g.quadraticCurveTo(r*1.25,r*1.6,r*.8,r*3.0);g.lineTo(r*.2,r*2.4);g.lineTo(r*.55,r*.3);g.closePath();g.fill();
  const fg=g.createLinearGradient(0,-r*1.1,0,r*1.4);fg.addColorStop(0,'#f2f4f0');fg.addColorStop(1,'#cdd2cc');g.fillStyle=fg;g.beginPath();g.ellipse(0,0,r*.86,r*1.18,0,0,7);g.fill();
  g.fillStyle='#0b0b0b';g.beginPath();g.moveTo(-r*.98,-r*.2);g.quadraticCurveTo(0,-r*1.7,r*.98,-r*.2);g.quadraticCurveTo(r*.3,-r*.75,0,-r*.62);g.quadraticCurveTo(-r*.3,-r*.75,-r*.98,-r*.2);g.fill();
  // cuencas hundidas y ojos que reflejan la luz infrarroja (brillan blancos)
  const eyeY=-r*.12,ex=r*.34;g.fillStyle='#161616';[-1,1].forEach(s=>{g.beginPath();g.ellipse(s*ex,eyeY,r*.24,r*.2,0,0,7);g.fill()});
  const eg=o.eye??1;[-1,1].forEach(s=>{g.fillStyle=`rgba(255,255,255,${.95*eg})`;g.beginPath();g.arc(s*ex,eyeY,r*.09,0,7);g.fill();const gl=g.createRadialGradient(s*ex,eyeY,1,s*ex,eyeY,r*.7);gl.addColorStop(0,`rgba(255,255,255,${.55*eg})`);gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(s*ex-r,eyeY-r,r*2,r*2)});
  g.strokeStyle='rgba(60,60,60,.55)';g.lineWidth=r*.04;g.beginPath();g.moveTo(0,eyeY+r*.15);g.lineTo(-r*.05,r*.42);g.lineTo(r*.06,r*.45);g.stroke();
  // boca: una línea fina que se abre un poco más de lo debido
  const mo=o.mouth||0;g.fillStyle='#0c0c0c';g.beginPath();g.ellipse(0,r*.72,r*(.2+.08*mo),r*(.015+.1*mo),0,0,7);g.fill();
  if(o.finger){g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=r*.12;g.fillStyle='#f4f6f2';g.strokeStyle='rgba(20,20,20,.8)';g.lineWidth=r*.04;g.beginPath();g.roundRect(-r*.1,r*.12,r*.2,r*1.0,r*.1);g.fill();g.stroke();
    g.beginPath();g.moveTo(-r*.1,r*.32);g.lineTo(r*.1,r*.32);g.moveTo(-r*.1,r*.6);g.lineTo(r*.1,r*.6);g.stroke();g.beginPath();g.ellipse(r*.02,r*1.08,r*.34,r*.28,0,0,7);g.fill();g.stroke();g.restore()}
  g.restore()}

// ================== EL NARRADOR EN EL CUARTO ==================
const NURC=Object.assign({},NARR,{surf:'wood'});
const NSW=[[NX1+.2,2.3]];
const NUR=mkChar(NURC,{x:3.3,z:2.3,hy:.93,f:-1,lean:.04,head:1,tilt:0,feet:[[3.28,.08],[3.36,.08]],hands:[L0(.06,.86),{l:[.2,1.0],keep:1}],item:null,hs:'none',light:0},[
 // entra por la puerta con el monitor en la mano lejana y, ya dentro, estira el brazo hacia atrás para accionar el interruptor
 {t:LT(8)-.05,walk:{to:2.2,z:2.3,v:2.3,surf:'wood'}},
 {t:T_LON-.3,dur:.28,set:{lean:.08,hands:[W0(NX1-.02,1.32),W0(1.8,1.02)]}},{t:T_LON-.02,dur:.05,set:{hands:[W0(NX1-.02,1.32),null]}},
 {t:T_LON+.35,dur:.4,set:{lean:.03,hands:[L0(.06,.86),W0(1.8,1.0)]}},
 // mira la cuna y el rincón
 {t:LT(8)+2.2,dur:.5,set:{head:.3,tilt:.05}},{t:LT(8)+3.0,dur:.5,set:{head:1}},
 // apaga la luz y sube el monitor hasta la altura de los ojos
 {t:T_LOFF-.3,dur:.28,set:{lean:.08,hands:[W0(NX1-.02,1.32),null]}},{t:T_LOFF-.02,dur:.05,set:{hands:[W0(NX1-.02,1.3),null]}},
 {t:T_LOFF+.3,dur:.55,set:{lean:.1,tilt:.12,hands:[L0(.05,.86),W0(1.78,1.36)]}},
 // línea 12: da un paso, se inclina sobre la cuna, recoge a Lía con el brazo libre y se retira de espaldas sin soltar el monitor
 {t:LT(12)+.1,dur:.4,step:1,set:{x:1.85,lean:.3,feet:[[1.92,.08],[1.8,.08]],hands:[W0(1.5,1.12),W0(1.2,1.36)]},snd:STP},
 {t:LT(12)+.5,dur:.55,set:{x:1.85,hy:.78,lean:.6,tilt:.2,feet:[[1.95,.08],[1.75,.08]],hands:[W0(1.16,.86),W0(1.2,1.36)]}},
 {t:T_LIFT,dur:.65,set:{x:1.85,hy:.93,lean:.1,tilt:.08,feet:[[1.92,.08],[1.8,.08]],hands:[L0(.27,1.0),L0(.47,1.38)]}},
 {t:T_LIFT+.7,dur:.3,step:1,set:{x:2.05,lean:.04,feet:[[2.12,.08],[2.0,.08]]},snd:STP},{t:T_LIFT+1.05,dur:.3,step:1,set:{x:2.3,feet:[[2.37,.08],[2.25,.08]]},snd:STP},{t:T_LIFT+1.4,dur:.3,step:1,set:{x:2.55,feet:[[2.62,.08],[2.5,.08]]},snd:STP},
 {t:T_LIFT+1.75,dur:.3,step:1,set:{x:2.8,feet:[[2.87,.08],[2.75,.08]]},snd:STP},{t:T_LIFT+2.1,dur:.3,step:1,set:{x:3.05,feet:[[3.12,.08],[3.0,.08]]},snd:STP}]);
const nurScared=t=>t>=LT(8)+2.0;

// ================== IMAGEN INFRARROJA: lo que ve la cámara ==================
const [IRW,irw]=OFF(W,H);                              // render 3D completo de la cámara
const [IRC,irc]=OFF(720,540);                          // imagen procesada 4:3 (lo que sale en la pantalla del monitor)
const IRPOW=t=>{if(t<stripAt[0])return 1;if(t<LT(14)+3.1)return 1-.7*(t-stripAt[0])/(LT(14)+3.1-stripAt[0]);if(t<T_TAPE)return .3*(1-(t-LT(14)-3.1)/(T_TAPE-LT(14)-3.1));return 0};
function irFeed(t,o={}){
  const on=t<T_TAPE+.1,pw=on?IRPOW(t):0;const z=o.zoom||1,fx=o.fx??540,fy=o.fy??405;
  irw.setTransform(1,0,0,1,0,0);irw.fillStyle='#000';irw.fillRect(0,0,W,H);
  // zoom óptico: la cámara re-apunta a lo que se mira y estrecha el campo (más detalle que ampliar el recorte)
  const zr=Math.min(z,3.4),zc=z/zr;
  if(on){const cam=Object.assign({},IRCAM);if(zr>1.05){cam.yaw+=Math.atan((fx-540)/IRCAM.F)*.97;cam.pitch-=Math.atan((fy-405)/IRCAM.F)*.97;cam.F=IRCAM.F*zr}
    const r=nurseryWorld(irw,t,cam,{mode:'ir',irPow:Math.max(.12,pw)}),K=r.K;
    // quién está en la habitación en este instante (la cámara los ve a todos, y ellos no ven a la criatura)
    if(t>=LT(12)-.5&&t<T_LIFT+1.2){const st=charState(NUR,t,{breath:1});st.scared=true;const cfgN=Object.assign({},NURC,{top:[170,172,180],pants:[160,164,176],shoe:[230,230,230]});drawPerson(irw,K,st,cfgN,{dark:.1,src:[],elb:t>=T_LIFT+.3?[1,0]:null,mid:t>=LIA_X0?liaHook({t,k:babyCarry(t),lit:1.2,alpha:liaMix(t)}):null},t);r.nst=st}
    if(entVis(t)&&entityFlicker(t)){const st=charState(ENT,t,{breath:1});const fc=entFace(t);const head=lerp(1,.3,Math.min(1,fc*1.6));st.head=head;const cfgE=Object.assign({},ENTC);drawPerson(irw,K,st,cfgE,{dark:.0,src:[]},t);
      if(fc>.25){const hw=headW(st,ENTC);const pr=K.P(hw[0],hw[1]+.01,st.z);if(pr){const sc=K.F/pr[2],rr0=sc*.1*ENTC.s*.95;
        // tapa la cabeza de perfil con la de frente (el giro: la cara pasa de ser un perfil estrecho a mostrarse entera)
        const tk=clamp((fc-.25)/.75);frontalHead(irw,[pr[0],pr[1]],rr0,{turn:.45+.55*tk,tilt:ease(clamp((t-LT(13))/.8))*0+(t>=LT(13)?.35:0)*0,eye:1,mouth:t>=LT(11)&&t<LT(12)?0:Math.max(0,Math.sin(t*3)*.0),finger:t>=T_FING&&t<LT(12)+.5})}}
      // ojos que reflejan el infrarrojo (también de lejos y de perfil): dos puntos blancos
      if(fc<=.25){const hw=headW(st,ENTC),pr=K.P(hw[0]+.07*ENTC.s,hw[1]+.0,st.z);if(pr&&t>=T_ENT+.4){const sc=K.F/pr[2];glowAt(irw,pr[0],pr[1],sc*.06,[255,255,255],.9)}}
      r.ent=st}
    if(o.eyeshine&&o.eyeshine>0){const hw=[ENX,1.95],a=K.P(hw[0]-.05,hw[1],ENZ),b=K.P(hw[0]+.05,hw[1],ENZ);[a,b].forEach(p=>{if(p){const sc=K.F/p[2];glowAt(irw,p[0],p[1],sc*.07,[255,255,255],o.eyeshine);irw.fillStyle=`rgba(255,255,255,${o.eyeshine})`;irw.beginPath();irw.arc(p[0],p[1],sc*.012,0,7);irw.fill()}})}
  }
  // recorte 4:3 desde el centro del render y procesado a "visión nocturna" (blanco y negro verdoso, contraste duro, ruido)
  const sw=1080/zc,sh=810/zc,fxx=zr>1.05?540:fx,fyy=zr>1.05?405:fy,sx=clamp(fxx-sw/2,0,1080-sw)+0,sy=clamp(fyy-sh/2,0,810-sh);const oy=VPH-405;
  irc.setTransform(1,0,0,1,0,0);irc.fillStyle='#000';irc.fillRect(0,0,720,540);
  irc.filter=`grayscale(1) contrast(${1.45+.3*(1-pw)}) brightness(${on?1.18:0})`;irc.drawImage(IRW,sx,oy+sy,sw,sh,0,0,720,540);irc.filter='none';
  irc.globalCompositeOperation='multiply';irc.fillStyle='rgb(170,255,190)';irc.fillRect(0,0,720,540);irc.globalCompositeOperation='source-over';
  // viñeteado y suciedad típicos de una cámara barata
  const vg=irc.createRadialGradient(360,270,120,360,270,470);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.62)');irc.fillStyle=vg;irc.fillRect(0,0,720,540);
  // ruido y líneas
  irc.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<540;y+=3)irc.fillRect(0,y,720,1);
  const ns=on?.12+.5*(1-pw):.5;for(let i=0;i<260*(1+3*(1-pw));i++){const v=hash(i*7.1+Math.floor(t*30)*3.3);irc.fillStyle=`rgba(200,255,215,${(.1+.3*hash(i*1.7+t))*ns})`;irc.fillRect(hash(i*3.3+t*31)*720,hash(i*9.1+t*17)*540,1+hash(i)*3,1)}
  const bar=((t*70)%900)-120;irc.fillStyle='rgba(0,0,0,.14)';irc.fillRect(0,bar,720,38);
  if(Math.sin(t*3.7)>.985){irc.drawImage(IRC,0,200,720,14,hash(t)*30-15,200,720,14)}
  window.__feedCur=IRC;return IRC}
