// ================== LA SALA Y EL MUÑECO: medidas ==================
// x a la derecha, z hacia el fondo, y arriba. CAM 1 arriba, en la esquina de delante a la izquierda; mira a la vitrina del fondo.
const SX0=-1.9,SX1=1.9,SZ0=0,SZ1=3.6,SHH=2.9;
const CAM1B={x:-1.5,y:2.5,z:.15};
const CAM1=aimCam(CAM1B,[.3,.86,3.0],1050);
// la vitrina de pie, contra la pared del fondo: zócalo de madera, caja de cristal, remate; la puerta (frente) gira sobre el lado derecho
const VIT={x0:-.1,x1:.7,z0:2.95,z1:3.5,base:.3,top:1.62,cap:1.72};
const VDOOR_OPEN=1.62;                                   // ángulo de la puerta abierta (rad)
const VLOCK=[VIT.x0+.05,.98,VIT.z0-.012];                // la cerradura (lado izquierdo de la puerta)
// la sillita del muñeco dentro de la vitrina (mira hacia la sala)
const DCH={x:.3,z:3.27,yaw:Math.PI,seat:.2,w:.26,d:.24};
// el cordón de terciopelo: dos postes delante de la vitrina
const POSTS=[[-.78,2.0],[1.15,2.0]],ROPE_H=.86;
// el banco del centro de la sala
const BENCH={x0:.05,x1:1.25,z0:1.0,z1:1.34,h:.45};
// ================== EL MUÑECO ==================
// Inventado: 80 cm, cabeza de porcelana grande con el pelo pintado y ojos de cristal oscuros, una grieta en la mejilla izquierda;
// chaqueta de terciopelo oscuro con un cuello redondo blanco de encaje, pantalón corto, calcetines blancos y botines negros.
const DOLL={coat:[58,54,64],collar:[238,234,224],pants:[50,46,54],sock:[226,222,210],shoe:[26,24,24],skin:[238,228,218],hair:[74,56,42],cuff:[230,226,214]};
const DOLLC={s:.4};    // escala para gait() (pasos cortos)
const DHR=.083;        // radio de la cabeza
function dollJ(p){const fr=p.frame||skFrame(p.yaw||0,p.pitch||0,p.roll||0),{R,U,F}=fr,pel=[p.x,p.py,p.z];const up=frRot(fr,p.tw||0,p.hunch||0,0);
  const chest=vC(pel,U,.11),shC=vC(chest,up.U,.105),nb=vC(shC,up.U,.018);
  const shL=vC(shC,up.R,-.083,up.U,-.012),shR=vC(shC,up.R,.083,up.U,-.012);
  const hf=frRot(up,p.hy||0,p.hp||0,p.hr||0),nt=vC(nb,up.U,.03),head=vC(nt,hf.U,.068,hf.F,.01);
  const hipL=vC(pel,R,-.05,U,-.03),hipR=vC(pel,R,.05,U,-.03);
  const arms=[0,1].map(j=>{const sd=j?1:-1,sh=j?shR:shL,tg=(p.hands&&p.hands[j])||vC(sh,up.U,-.2,up.F,.03,up.R,sd*.025);
    const pole=(p.elb&&p.elb[j])||vC([0,0,0],up.F,-.8,up.R,sd*.45,up.U,-.15);const r=ik3(sh,tg,.11,.1,pole);
    const hd=(p.hdir&&p.hdir[j])?vN(p.hdir[j]):vN(vS(r.e,r.j));return {sh,el:r.j,wr:r.e,ht:vC(r.e,hd,.048)}});
  const legs=[0,1].map(j=>{const sd=j?1:-1,hp=j?hipR:hipL;const tg=(p.feet&&p.feet[j])||[hp[0]+R[0]*sd*.01,.03,hp[2]+R[2]*sd*.01];
    const pole=(p.knee&&p.knee[j])||vC([0,0,0],F,1,R,sd*.1);const r=ik3(hp,tg,.17,.165,pole);
    const fwd=vN([F[0],0,F[2]].every(v=>Math.abs(v)<1e-4)?[0,0,1]:[F[0],0,F[2]]);const td=(p.toe&&p.toe[j])?vN(p.toe[j]):fwd;
    return {hp,kn:r.j,an:r.e,toe:vC(r.e,td,.07,[0,1,0],(p.toe&&p.toe[j])?0:-.012)}});
  return {pel,chest,shC,nb,nt,head,hipL,hipR,arms,legs,fr,up,hf,s:1,letter:p.letter||null}}
// la cabeza mira a un punto (giro y cabeceo relativos al pecho)
function dollLook(p,P,k=1){const J=dollJ(Object.assign({},p,{hy:0,hp:0})),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.5,1.5),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.9,1.0),k);return p}
// ---------- posturas ----------
const DCHT=(a,y,f)=>{const s=Math.sin(DCH.yaw),c=Math.cos(DCH.yaw);return [DCH.x+c*a+s*f,VIT.base+y,DCH.z-s*a+c*f]};   // a = a su derecha... (lateral), f = hacia delante
// sentado en la sillita: piernas colgando, manos en el regazo, la cabeza un poco agachada (o.hy/o.hp para girarla)
function dollSit(o={}){const fr=skFrame(DCH.yaw,-.12,0);const pel=DCHT(0,DCH.seat+.045,-.02);
  const p={x:pel[0],z:pel[2],py:pel[1],yaw:DCH.yaw,pitch:-.12,hunch:.06,hy:o.hy??0,hp:o.hp??.42,hr:o.hr??0,
    feet:[DCHT(-.045,.035,.24),DCHT(.045,.035,.235)],knee:[vC([0,0,0],fr.F,1,[0,1,0],.4),vC([0,0,0],fr.F,1,[0,1,0],.4)],toe:[vC([0,0,0],fr.F,1,[0,1,0],-.6),vC([0,0,0],fr.F,1,[0,1,0],-.6)]};
  p.hands=[DCHT(-.035,DCH.seat+.07,.13),DCHT(.035,DCH.seat+.07,.125)];p.elb=[vC([0,0,0],fr.R,-.8,fr.F,-.2),vC([0,0,0],fr.R,.8,fr.F,-.2)];
  p.hdir=[vN(vC([0,0,0],fr.F,.5,fr.R,1)),vN(vC([0,0,0],fr.F,.5,fr.R,-1))];
  if(o.letter){p.hands=[DCHT(-.06,DCH.seat+.1,.15),DCHT(.06,DCH.seat+.1,.15)];p.hdir=[vN(vC([0,0,0],fr.F,.3,fr.R,1,[0,1,0],.4)),vN(vC([0,0,0],fr.F,.3,fr.R,-1,[0,1,0],.4))];p.letter=1}
  return p}
// de pie (sobre el suelo de la vitrina o de la sala)
function dollStand(x,z,yaw,fy=0,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F;return Object.assign({x,z,yaw,py:.385+fy,pitch:.02,feet:[[x-R[0]*.045,.03+fy,z-R[2]*.045],[x+R[0]*.045,.03+fy,z+R[2]*.045]]},o)}
const dollRest=(J,j)=>vC(J.arms[j].sh,J.up.U,-.2,J.up.F,.03,J.up.R,(j?1:-1)*.03);
// los pasos (para el sonido): dónde apoya cada pie
function dollPrints(key,path,step){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.006){const G=gait(path,d,DOLLC,{step});G.feet.forEach((f,j)=>{if(f[1]>.0302)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.06)return;last[j]=q;out.push({x:q[0],z:q[1],j,d})})}
  PRC[key]=out;return out}
const PRC={};
// ---------- dibujo ----------
// el cuerpo: cápsulas sombreadas, de atrás hacia delante; el cuello de encaje es un disco; la cabeza, una esfera con la cara pintada
function dollDraw(g,K,J,o={}){const lit=o.lit||(()=>1),parts=[],C=DOLL;CAPK=.35;
  const add=(a,b,ra,rb,col,nm,post)=>parts.push({a,b,ra,rb,col,nm,post});
  J.legs.forEach((l,j)=>{const m=vM(l.hp,l.kn,.86);add(l.hp,m,.045,.04,C.pants,'th');add(m,l.kn,.03,.028,C.sock,'kn');add(l.kn,l.an,.028,.022,C.sock,'sh');add(l.an,l.toe,.028,.024,C.shoe,'ft')});
  add(J.hipL,J.hipR,.058,.058,C.pants,'pel');
  add(vC(J.pel,J.fr.U,.015),J.chest,.066,.072,C.coat,'abd');
  add(J.chest,vC(J.shC,J.up.U,-.02),.075,.07,C.coat,'rib');
  add(J.arms[0].sh,J.arms[1].sh,.036,.036,C.coat,'yoke');
  // los faldones de la chaqueta
  [0,1].forEach(j=>{const hp=j?J.hipR:J.hipL,sd=j?1:-1;add(vC(hp,J.fr.R,sd*.012,J.fr.U,.03),vC(hp,J.fr.R,sd*.02,J.fr.U,-.035,J.fr.F,.012),.05,.046,C.coat,'skirt')});
  J.arms.forEach((a,j)=>{add(a.sh,a.el,.03,.026,C.coat,'ua');const cf=vM(a.el,a.wr,.82);add(a.el,cf,.026,.024,C.coat,'fa');add(cf,a.wr,.025,.024,C.cuff,'cuff');add(a.wr,a.ht,.019,.015,C.skin,'hand')});
  add(J.nb,J.nt,.024,.022,C.skin,'neck');
  parts.push({collar:1,a:J.nb,b:J.nb});
  parts.push({head:1,a:J.head,b:J.head});
  if(J.letter)parts.push({letter:1,a:vM(J.arms[0].ht,J.arms[1].ht,.5),b:vM(J.arms[0].ht,J.arms[1].ht,.5)});
  parts.forEach(q=>{q.d=K.tr(...vM(q.a,q.b,.5))[2]+(q.head?-.03:q.collar?-.07:q.letter?-.05:0)});parts.sort((x,y)=>y.d-x.d);
  for(const q of parts){if(q.head){dollHead(g,K,J,lit(J.head),o);continue}if(q.collar){dollCollar(g,K,J,lit(J.nb));continue}if(q.letter){letterInHands(g,K,J,lit(q.a));continue}
    const a=K.P(...q.a),b=K.P(...q.b);if(!a||!b)continue;const sa=K.F/a[2],sb=K.F/b[2];capS(g,a,b,Math.max(.6,q.ra*sa),Math.max(.6,q.rb*sb),q.col,lit(vM(q.a,q.b,.5)),o.hl||[0,-.25])}}
// el cuello redondo de encaje: disco festoneado alrededor del cuello, inclinado con el pecho
function dollCollar(g,K,J,L){const up=J.up,c=vC(J.nb,up.U,-.004,up.F,.012),pts=[];for(let i=0;i<=48;i++){const a=i/48*Math.PI*2,r=.078*(1+.07*Math.abs(Math.sin(a*8)));
    const p=K.P(...vC(c,up.R,Math.sin(a)*r,up.F,Math.cos(a)*r*.9,up.U,-.006*(1-Math.cos(a))-.05*Math.max(0,Math.cos(a))));if(!p)return;pts.push(p)}
  g.fillStyle=rgbm(DOLL.collar,L*.82);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const q=K.P(...c);if(q){const s=K.F/q[2];g.strokeStyle=rgbma([120,116,108],L,.5);g.lineWidth=Math.max(.5,s*.002);g.stroke()}}
// la carta entre las manos (un sobre blanco)
function letterInHands(g,K,J,L){const fr=J.fr,c=vC(vM(J.arms[0].ht,J.arms[1].ht,.5),fr.U,.03,fr.F,.012),R=fr.R,U=vN(vC([0,0,0],fr.U,1,fr.F,.35));
  const P4=[vC(c,R,-.07,U,.045),vC(c,R,.07,U,.045),vC(c,R,.07,U,-.045),vC(c,R,-.07,U,-.045)].map(p=>K.P(...p));if(P4.some(p=>!p))return;
  g.fillStyle=rgbm([240,236,226],L*.95);g.beginPath();P4.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  g.strokeStyle=rgbma([90,86,80],L,.6);g.lineWidth=Math.max(.5,K.F*.0015/K.tr(...c)[2]);g.beginPath();g.moveTo(P4[0][0],P4[0][1]);g.lineTo((P4[2][0]+P4[3][0])/2*0+((P4[0][0]+P4[1][0])/2+(P4[3][0]+P4[2][0])/2)/2,((P4[0][1]+P4[1][1])/2+(P4[3][1]+P4[2][1])/2)/2);g.lineTo(P4[1][0],P4[1][1]);g.stroke()}
// ---------- la cabeza de porcelana ----------
// punto de la superficie: th = giro (0 = de frente, + hacia su izquierda... ver signo), ph = altura (rad); ey alarga un poco en vertical
function headPt(J,th,ph,r=DHR,lift=0){const hf=J.hf,c=J.head,k=r+lift;return vC(c,hf.R,Math.sin(th)*Math.cos(ph)*k*.93,hf.U,Math.sin(ph)*k*1.07,hf.F,Math.cos(th)*Math.cos(ph)*k)}
function headN(J,th,ph){const hf=J.hf;return vN(vC([0,0,0],hf.R,Math.sin(th)*Math.cos(ph)/.93,hf.U,Math.sin(ph)/1.07,hf.F,Math.cos(th)*Math.cos(ph)))}
// la línea del pelo: de frente empieza alto (frente), por los lados baja hasta la oreja, por detrás hasta la nuca
const hairLine=th=>{const c=Math.cos(th);return c>0?lerp(.08,.62,Math.pow(c,1.4)):lerp(.08,-.55,Math.pow(-c,.8))};
function dollHead(g,K,J,L,o){const c=K.P(...J.head);if(!c)return;const pr=K.F*DHR/c[2];if(pr<1.2)return;
  const cam=[K.c.x,K.c.y,K.c.z],lp=o.lpos||cam,toL=vN(vS(lp,J.head));const nT=pr>260?64:pr>90?40:pr>30?28:16,nP=Math.round(nT*.62);
  const vis=(p,n)=>vD(n,vS(cam,p))>0;
  const shade=(n,p,base)=>{const df=Math.max(0,vD(n,toL)),v=vN(vS(cam,p)),h=vN(vA(toL,v)),sp=Math.pow(Math.max(0,vD(n,h)),40)*.55;return [base,clamp(.42+.75*df,0,1.25)*L,sp*L]};
  const cells=[];
  for(let i=0;i<nP;i++){const p0=-1.45+i/nP*2.95,p1=-1.45+(i+1)/nP*2.95;for(let j=0;j<nT;j++){const t0=-Math.PI+j/nT*2*Math.PI,t1=-Math.PI+(j+1)/nT*2*Math.PI,tm=(t0+t1)/2,pm=(p0+p1)/2;
    const n=headN(J,tm,pm),pc=headPt(J,tm,pm);if(vD(n,vN(vS(cam,pc)))<-.3)continue;const d=K.tr(...pc)[2];
    const h0=hairLine(t0),h1=hairLine(t1),add=(a0,a1,b0,b1,hair)=>{const Q=[[t0,a0],[t1,a1],[t1,b1],[t0,b0]].map(([a,b])=>K.P(...headPt(J,a,b)));if(Q.some(q=>!q))return;
      const [base,k,sp]=shade(n,pc,hair?DOLL.hair:DOLL.skin);cells.push({Q,col:hair?base.map(v=>v*k+sp*80):base.map(v=>v*k+sp*255),d:d-(hair?1e-4:0)})};
    if(Math.max(h0,h1)<=p0)add(p0,p0,p1,p1,1);else if(Math.min(h0,h1)>=p1)add(p0,p0,p1,p1,0);
    else{const c0=clamp(h0,p0,p1),c1=clamp(h1,p0,p1);add(p0,p0,c0,c1,0);add(c0,c1,p1,p1,1)}}}
  cells.sort((a,b)=>b.d-a.d);
  for(const q of cells){const cs=`rgb(${clamp(q.col[0],0,255)|0},${clamp(q.col[1],0,255)|0},${clamp(q.col[2],0,255)|0})`;g.fillStyle=cs;g.strokeStyle=cs;g.lineWidth=.8;g.beginPath();q.Q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke()}
  const sc=K.F/c[2];   // píxeles por metro a la distancia de la cabeza
  // los rasgos pintados (solo si esa parte de la cara mira a la cámara)
  const fv=(th,ph)=>vD(headN(J,th,ph),vN(vS(cam,headPt(J,th,ph))))>.08;
  const poly=(fn,n,close=true)=>{const o2=[];for(let i=0;i<=n;i++){const q=K.P(...fn(i/n));if(!q)return null;o2.push(q)}return o2};
  const path=(P,close)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(close)g.closePath()};
  const lw=w=>Math.max(.6,sc*w);
  // el pelo pintado: surcos de peine
  if(pr>14){g.strokeStyle=rgbma([30,22,16],L,.35);g.lineWidth=lw(.0012);for(let s=0;s<14;s++){const th=-1.9+s/13*3.8;if(!fv(th,.7))continue;const P=poly(k=>headPt(J,th+.15*Math.sin(k*3),lerp(Math.max(hairLine(th),.1)+.05,1.25,k),DHR,.0008),8);if(P){path(P);g.stroke()}}}
  // mejillas sonrosadas
  [-1,1].forEach(sd=>{const th=sd*.52,ph=-.16;if(!fv(th,ph))return;const q=K.P(...headPt(J,th,ph));if(!q)return;const r=sc*.026,gr=g.createRadialGradient(q[0],q[1],0,q[0],q[1],r);gr.addColorStop(0,rgbma([210,120,112],L,.32));gr.addColorStop(1,rgbma([210,120,112],L,0));g.fillStyle=gr;g.fillRect(q[0]-r,q[1]-r,2*r,2*r)});
  // las cejas
  [-1,1].forEach(sd=>{if(!fv(sd*.36,.26))return;const P=poly(k=>headPt(J,sd*lerp(.17,.56,k),.23+.05*Math.sin(k*Math.PI)-.03*k,DHR,.0005),10);if(!P)return;g.strokeStyle=rgbma([66,46,34],L,.85);g.lineWidth=lw(.0022);g.lineCap='round';path(P);g.stroke()});
  // los ojos de cristal: blanco, iris oscuro casi entero, pupila, brillo; párpado y pestañas pintadas
  [-1,1].forEach(sd=>{const th0=sd*.36,ph0=.03;if(!fv(th0,ph0))return;const ew=.36,eh=.19;
    const E=poly(k=>{const a=k*Math.PI*2;return headPt(J,th0+Math.cos(a)*ew*.5,ph0+Math.sin(a)*eh*.5*(Math.sin(a)>0?1:.8),DHR,.001)},26);if(!E)return;
    g.fillStyle=rgbm([236,232,224],L*.92);path(E,1);g.fill();g.save();path(E,1);g.clip();
    const ic=K.P(...headPt(J,th0+(o.gaze||0),ph0+.005,DHR,.0012));if(ic){const ir=sc*.0155;g.fillStyle=rgbm([46,36,30],L);g.beginPath();g.arc(ic[0],ic[1],ir,0,7);g.fill();
      g.fillStyle=rgbm([8,6,6],1);g.beginPath();g.arc(ic[0],ic[1],ir*.5,0,7);g.fill();g.fillStyle=`rgba(255,255,255,${.85*clamp(L,.3,1)})`;g.beginPath();g.arc(ic[0]-ir*.35,ic[1]-ir*.38,Math.max(.6,ir*.2),0,7);g.fill()}
    // sombra del párpado de arriba
    const lid=poly(k=>{const a=Math.PI*(1-k);return headPt(J,th0+Math.cos(a)*ew*.52,ph0+Math.sin(a)*eh*.52,DHR,.0015)},16);g.restore();
    if(lid){g.strokeStyle=rgbm([20,14,10],L);g.lineWidth=lw(.0026);path(lid);g.stroke();g.lineWidth=lw(.0011);for(let i=1;i<7;i++){const a=Math.PI*(1-i/7),p0=K.P(...headPt(J,th0+Math.cos(a)*ew*.53,ph0+Math.sin(a)*eh*.53,DHR,.0016)),p1=K.P(...headPt(J,th0+Math.cos(a)*ew*.62,ph0+Math.sin(a)*eh*.62+.035,DHR,.0016));if(p0&&p1){g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}}}});
  // la nariz (sombra debajo) y la boca pintada, cerrada
  if(fv(0,-.06)){const n0=K.P(...headPt(J,0,-.05,DHR,.004));if(n0){const r=sc*.012,gr=g.createRadialGradient(n0[0],n0[1]+r*.6,0,n0[0],n0[1]+r*.6,r*1.4);gr.addColorStop(0,rgbma([120,96,86],L,.35));gr.addColorStop(1,rgbma([120,96,86],L,0));g.fillStyle=gr;g.fillRect(n0[0]-r*2,n0[1]-r,r*4,r*3);
    g.fillStyle=`rgba(255,255,255,${.25*L})`;g.beginPath();g.arc(n0[0],n0[1]-r*.3,r*.35,0,7);g.fill()}}
  if(fv(0,-.3)){const M=poly(k=>{const a=k*Math.PI*2,x=Math.cos(a)*.11,y=Math.sin(a)*(Math.sin(a)>0?.03*(1+.6*Math.abs(Math.cos(a*2))):.04);return headPt(J,x,-.3+y,DHR,.001)},24);
    if(M){g.fillStyle=rgbm([168,70,66],L*.9);path(M,1);g.fill();const ml=poly(k=>headPt(J,lerp(-.1,.1,k),-.3+.008*Math.sin(k*Math.PI*2),DHR,.0013),10);if(ml){g.strokeStyle=rgbm([60,20,18],L);g.lineWidth=lw(.0014);path(ml);g.stroke()}}}
  // la grieta de la mejilla izquierda (y una mella)
  {const sd=-1;if(fv(sd*.58,-.2)){const C2=[[.55,-.08],[.58,-.13],[.55,-.18],[.62,-.23],[.6,-.3],[.66,-.36],[.65,-.44]];const P=C2.map(([a,b])=>K.P(...headPt(J,sd*a,b,DHR,.0012)));
    if(P.every(Boolean)){g.strokeStyle=rgbma([40,30,26],L,.85);g.lineWidth=lw(.0013);path(P);g.stroke();const b0=K.P(...headPt(J,sd*.56,-.18,DHR,.0012)),b1=K.P(...headPt(J,sd*.68,-.16,DHR,.0012));if(b0&&b1){g.lineWidth=lw(.0009);g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}
      const ch=[[.63,-.38],[.69,-.41],[.68,-.48],[.62,-.46]].map(([a,b])=>K.P(...headPt(J,sd*a,b,DHR,.0012)));if(ch.every(Boolean)){g.fillStyle=rgbma([150,140,130],L,.9);path(ch,1);g.fill();g.stroke()}}}}
  // orejas
  [-1,1].forEach(sd=>{const th=sd*1.52,ph=-.02;if(!fv(th,ph))return;const q=K.P(...headPt(J,th,ph,DHR,.006));if(!q)return;g.fillStyle=rgbm(DOLL.skin,L*.78);g.beginPath();g.ellipse(q[0],q[1],sc*.011,sc*.019,0,0,7);g.fill()})}
// el muñeco como objeto de la escena (se ordena con su pelvis)
function dollItem(J,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>dollDraw(g,K,J,o)}}
// la sillita: madera oscura, respaldo de barrotes
function dollChair(Q,lit){const T=DCHT,wd=[92,64,44],sy=DCH.seat;const leg=(a,f,h)=>{const p0=T(a,0,f),p1=T(a,h,f);lineItem(Q,[p0,vM(p0,p1,.5),p1],wd,.018,{bias:-.02})};
  leg(-.11,.1,sy);leg(.11,.1,sy);leg(-.11,-.1,sy+.3);leg(.11,-.1,sy+.3);
  const P4=[T(-.13,sy,.12),T(.13,sy,.12),T(.13,sy,-.11),T(-.13,sy,-.11)];quadW(Q,P4,wd.map(v=>v*1.15),{bias:-.01});quadW(Q,[T(-.13,sy,.12),T(.13,sy,.12),T(.13,sy-.03,.12),T(-.13,sy-.03,.12)],wd.map(v=>v*.8),{bias:-.01});
  [-.06,0,.06].forEach(a=>{const p0=T(a,sy,-.1),p1=T(a,sy+.28,-.1);lineItem(Q,[p0,vM(p0,p1,.5),p1],wd.map(v=>v*.9),.012,{bias:-.03})});
  lineItem(Q,[T(-.12,sy+.3,-.1),T(0,sy+.31,-.1),T(.12,sy+.3,-.1)],wd,.022,{bias:-.03})}
