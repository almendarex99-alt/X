// ================== LO QUE BAJA DE NOCHE: sin pelo, orejas enormes, anda sobre las muñecas con las alas plegadas ==================
// Es un muñeco 2D dibujado de perfil (en metros, mirando a +x, el suelo en y=0) que se coloca en el corral con la proyección de la cámara.
function vamp(o){return Object.assign({x:0,z:3,yaw:0,y:0,mode:'walk',ph:0,t:0,s:1.2,eyes:1,T:null,up:0,front:0,open:.6,mouth:0},o)}
// paso a paso a lo largo de un camino de puntos [x,z]: devuelve posición, rumbo y fase de la marcha
function vampPath(pts,k){let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let d=clamp(k)*L,i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++}const a=pts[i],b=pts[i+1],u=seg[i]?d/seg[i]:0;const yaw=Math.atan2(b[0]-a[0],b[1]-a[1]);
  return {x:lerp(a[0],b[0],u),z:lerp(a[1],b[1],u),yaw,dist:clamp(k)*L,L}}
const r2=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
const a2=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k];
// la postura (puntos 2D en metros)
function vampPose(v){const t=v.t||0,ph=v.ph||0,wk=v.mode==='walk'?1:0,feed=v.mode==='feed',low=feed?.86:v.mode==='crouch'?.84:1;
  const bob=wk*.02*Math.sin(2*ph),br=.008*Math.sin(t*2.3),y=q=>q*low+bob;
  const P={};P.H=[-.25,y(.34)];P.M=[-.03,y(.5)+br];P.S=[.19,y(.45)+br];P.Nb=[.29,y(.43)];P.B1=[-.06,y(.24)];P.C1=[.19,y(.28)];P.Hc=[.43,y(.42)+.01*Math.sin(ph)];P.ha=-.22;
  if(feed){P.H=[-.32,.31];P.M=[-.1,.45+br];P.S=[.12,.4+br];P.Nb=[.22,.33];P.B1=[-.1,.2];P.C1=[.12,.22];const lk=.012*Math.sin(t*15)*(1-v.up);P.Hc=[.31+lk,.17+lk*.5];P.ha=-1.15;
    if(v.up>0){P.Hc=[lerp(.31,.33,v.up),lerp(.17,.34,v.up)];P.ha=lerp(-1.15,.25,v.up)}}
  const lim=(o,sgn)=>{const p=ph+o;if(feed)return {W:sgn>0?[.46,.13]:[.38,.05],E:sgn>0?[.0,.68]:[-.05,.64]};return {W:[.5+.13*Math.sin(p)*wk,.02+.06*Math.max(0,Math.cos(p))*wk],E:[.07+.04*Math.sin(p)*wk,y(.77)]}};
  P.an=lim(0,1);P.af=lim(Math.PI,-1);
  const leg=(o)=>{const p=ph+o;return {K:[-.16,y(.16)],F:[-.37+.1*Math.sin(p)*wk,.01+.05*Math.max(0,Math.cos(p))*wk]}};P.ln=leg(Math.PI/2);P.lf=leg(Math.PI*1.5);
  P.mouth=a2(P.Hc,r2([.1,-.055],P.ha));return P}
function glowL(g,x,y,r,a){if(!(a>0))return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.35,`rgba(255,255,255,${a*.35})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
function drawPuppet(g,P,o){const L=o.L,ir=o.ir,c=(k,a=1)=>{const q=clamp(k*L*255,0,255)|0;return a<1?`rgba(${q},${q},${q},${a})`:`rgb(${q},${q},${q})`};const part=o.part||'all';
  g.lineJoin='round';g.lineCap='round';const lp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
  const bone=(a,b,w0,w1,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;g.fillStyle=c(k);g.beginPath();g.moveTo(a[0]+nx*w0,a[1]+ny*w0);g.lineTo(b[0]+nx*w1,b[1]+ny*w1);g.arc(b[0],b[1],w1,Math.atan2(ny,nx),Math.atan2(ny,nx)+Math.PI,true);g.lineTo(a[0]-nx*w0,a[1]-ny*w0);g.arc(a[0],a[1],w0,Math.atan2(-ny,-nx),Math.atan2(-ny,-nx)+Math.PI,true);g.closePath();g.fill()};
  // un miembro curvo: tubo que adelgaza a lo largo de una curva; con la luz por arriba
  const limb=(a,b,w0,w1,k,bend)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,m=[(a[0]+b[0])/2-dy/l*bend,(a[1]+b[1])/2+dx/l*bend],Q=[];
    for(let i=0;i<=7;i++){const t=i/7,u=1-t;Q.push([u*u*a[0]+2*u*t*m[0]+t*t*b[0],u*u*a[1]+2*u*t*m[1]+t*t*b[1]])}
    for(let i=1;i<Q.length;i++)bone(Q[i-1],Q[i],lerp(w0,w1,(i-1)/7),lerp(w0,w1,i/7),k);
    g.strokeStyle=c(k*1.7,.45);g.lineWidth=Math.min(w0,w1)*.55;g.beginPath();Q.forEach((p,i)=>{const w=lerp(w0,w1,i/7)*.45;i?g.lineTo(p[0],p[1]+w):g.moveTo(p[0],p[1]+w)});g.stroke()};
  const knob=(p,r,k)=>{g.fillStyle=c(k);g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill();g.fillStyle=c(k*1.7,.5);g.beginPath();g.arc(p[0]-r*.15,p[1]+r*.35,r*.45,0,7);g.fill()};
  const claw=(p,dir,s=1)=>{g.strokeStyle=c(.95);g.lineWidth=.011*s;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[0]+.045*dir*s,p[1]+.028*s,p[0]+.072*dir*s,p[1]-.014*s);g.stroke()};
  // el ala plegada: una capa oscura de piel que cuelga del antebrazo, con los dedos marcados y el borde en festones
  const wing=(A,k)=>{const E=A.E,W=A.W,tip=[E[0]-.12,E[1]+.075],f0=lp(W,E,.38),bk=[P.M[0]-.04,P.B1[1]+.06],sh=[P.S[0]+.05,P.C1[1]+.03];
    const s1=lp(tip,bk,.37),s2=lp(tip,bk,.7),gr=g.createLinearGradient(E[0],E[1],bk[0],bk[1]);gr.addColorStop(0,c(.3*k));gr.addColorStop(1,c(.11*k));g.fillStyle=gr;
    const hem=()=>{g.quadraticCurveTo(lerp(tip[0],s1[0],.5)+.04,lerp(tip[1],s1[1],.5)+.005,s1[0],s1[1]);g.quadraticCurveTo(lerp(s1[0],s2[0],.5)+.04,lerp(s1[1],s2[1],.5)+.01,s2[0],s2[1]);g.quadraticCurveTo(lerp(s2[0],bk[0],.5)+.035,lerp(s2[1],bk[1],.5)+.01,bk[0],bk[1])};
    g.beginPath();g.moveTo(f0[0],f0[1]);g.quadraticCurveTo(lerp(f0[0],E[0],.5)+.025,lerp(f0[1],E[1],.5),E[0],E[1]);g.lineTo(tip[0],tip[1]);hem();
    g.quadraticCurveTo(lerp(bk[0],sh[0],.5),bk[1]-.035,sh[0],sh[1]);g.quadraticCurveTo(lerp(sh[0],f0[0],.5)+.02,lerp(sh[1],f0[1],.5)-.02,f0[0],f0[1]);g.closePath();g.fill();
    g.strokeStyle=c(.06,.55);g.lineWidth=.006;for(let i=0;i<4;i++){const a=lp(f0,E,.25+i*.18),b=lp(sh,bk,.12+i*.24);g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(lerp(a[0],b[0],.5)-.025,lerp(a[1],b[1],.5)+.01,b[0],b[1]);g.stroke()}
    g.strokeStyle=c(.62*k,.75);g.lineWidth=.009;[tip,s1,s2].forEach((p,i)=>{g.beginPath();g.moveTo(E[0]+.01,E[1]-.03-i*.025);g.quadraticCurveTo(lerp(E[0],p[0],.5)+.025,lerp(E[1],p[1],.5)+.02,p[0],p[1]);g.stroke()});
    g.strokeStyle=c(1.05*k,.5);g.lineWidth=.007;g.beginPath();g.moveTo(E[0],E[1]);g.lineTo(tip[0],tip[1]);hem();g.stroke()};
  const arm=(A,k)=>{limb(P.S,A.E,.05,.032,.5*k,-.03);limb(A.E,A.W,.028,.017,.55*k,.045);knob(A.E,.034,.55*k);knob(A.W,.022,.5*k);
    bone(A.W,[A.W[0]+.05,A.W[1]+.004],.013,.009,.5*k);claw([A.W[0]+.05,A.W[1]+.012],1,1.25)};
  const legD=(Lg,k)=>{limb(P.H,Lg.K,.065,.036,.5*k,.035);limb(Lg.K,Lg.F,.03,.019,.48*k,-.025);knob(Lg.K,.036,.5*k);
    g.fillStyle=c(.36*k);g.beginPath();g.ellipse(Lg.F[0]-.025,Lg.F[1]+.012,.05,.016,0,0,7);g.fill();[0,1,2].forEach(i=>claw([Lg.F[0]-.06,Lg.F[1]+.01+i*.007],-1,.6))};
  if(part!=='front'){legD(P.lf,.6);wing(P.af,.6);arm(P.af,.6)}
  if(part!=='front'){
    // el cuerpo: flaco, el lomo arqueado, el espinazo y las costillas
    const gr=g.createLinearGradient(0,P.M[1]+.06,0,P.B1[1]-.03);gr.addColorStop(0,c(.86));gr.addColorStop(.45,c(.52));gr.addColorStop(1,c(.22));g.fillStyle=gr;g.beginPath();
    g.moveTo(P.Nb[0]+.02,P.Nb[1]+.06);g.bezierCurveTo(P.S[0]-.02,P.S[1]+.09,P.M[0]+.12,P.M[1]+.06,P.M[0],P.M[1]+.04);g.bezierCurveTo(P.M[0]-.14,P.M[1]+.02,P.H[0]-.04,P.H[1]+.1,P.H[0]-.07,P.H[1]);
    g.bezierCurveTo(P.H[0]-.08,P.H[1]-.08,P.B1[0]-.12,P.B1[1]+.02,P.B1[0],P.B1[1]+.02);g.bezierCurveTo(P.B1[0]+.1,P.B1[1]+.01,P.C1[0]-.02,P.C1[1]-.04,P.C1[0],P.C1[1]);g.bezierCurveTo(P.C1[0]+.07,P.C1[1]+.02,P.Nb[0]+.06,P.Nb[1]-.06,P.Nb[0]+.04,P.Nb[1]-.02);g.closePath();g.fill();
    g.strokeStyle=c(.1,.6);g.lineWidth=.008;for(let i=0;i<7;i++){const x=lerp(P.S[0]-.01,P.H[0]+.06,i/6);g.beginPath();g.moveTo(x+.015,P.M[1]-.005);g.quadraticCurveTo(x-.04,lerp(P.M[1],P.B1[1],.45),x-.012,P.B1[1]+.07);g.stroke()}
    g.strokeStyle=c(1.15,.5);g.lineWidth=.011;g.beginPath();g.moveTo(P.Nb[0],P.Nb[1]+.055);g.bezierCurveTo(P.S[0]-.03,P.S[1]+.08,P.M[0]+.1,P.M[1]+.05,P.M[0],P.M[1]+.035);g.quadraticCurveTo(P.H[0]+.05,P.H[1]+.08,P.H[0]-.04,P.H[1]+.03);g.stroke();
    g.fillStyle=c(1.25,.6);for(let i=0;i<9;i++){const k=i/8,x=lerp(P.Nb[0]-.02,P.H[0]+.02,k),yy=lerp(P.Nb[1]+.065,P.H[1]+.065,k)+Math.sin(k*Math.PI)*.07;g.beginPath();g.ellipse(x,yy,.011,.009,0,0,7);g.fill()}
    legD(P.ln,1)}
  if(part!=='back'){wing(P.an,1);arm(P.an,1)}
  if(part!=='back'){
    limb(P.Nb,P.Hc,.075,.058,.55,.015);
    const fr=o.front??0;g.save();g.translate(P.Hc[0],P.Hc[1]);
    if(fr<.5){g.rotate(P.ha);
      // las orejas: anchas, en punta y echadas hacia atrás; por dentro oscuras, con pliegues
      const ear=(dx,k)=>{const pth=()=>{g.beginPath();g.moveTo(.032+dx,.05);g.bezierCurveTo(.03+dx,.115,-.005+dx,.165,-.075+dx,.195);g.bezierCurveTo(-.078+dx,.14,-.092+dx,.08,-.078+dx,.025);g.closePath()};
        g.fillStyle=c(.52*k);pth();g.fill();g.fillStyle=c(.1*k,.92);g.beginPath();g.moveTo(.014+dx,.06);g.bezierCurveTo(.01+dx,.115,-.02+dx,.15,-.064+dx,.172);g.bezierCurveTo(-.066+dx,.13,-.074+dx,.085,-.062+dx,.04);g.closePath();g.fill();
        g.strokeStyle=c(1.15*k,.6);g.lineWidth=.006;pth();g.stroke();g.strokeStyle=c(.42*k,.6);g.lineWidth=.004;for(let i=1;i<5;i++){const yy=.055+i*.026;g.beginPath();g.moveTo(-.064+dx+i*.002,yy);g.quadraticCurveTo(-.03+dx,yy+.01,.01+dx-i*.005,yy-.004);g.stroke()}
        g.fillStyle=c(.62*k);g.beginPath();g.moveTo(.004+dx,.055);g.lineTo(-.006+dx,.1);g.lineTo(-.018+dx,.055);g.closePath();g.fill()};
      ear(-.04,.6);
      const hg=g.createRadialGradient(.01,.035,.01,0,0,.12);hg.addColorStop(0,c(.88));hg.addColorStop(.6,c(.55));hg.addColorStop(1,c(.26));g.fillStyle=hg;g.beginPath();g.ellipse(-.01,.008,.096,.086,0,0,7);g.fill();
      g.fillStyle=c(.62);g.beginPath();g.ellipse(.07,-.024,.055,.046,-.25,0,7);g.fill();
      g.strokeStyle=c(.2,.6);g.lineWidth=.005;for(let i=0;i<3;i++){g.beginPath();g.moveTo(.035+i*.018,.02);g.quadraticCurveTo(.05+i*.018,-.01,.04+i*.018,-.04);g.stroke()}
      // la nariz: una almohadilla en herradura
      g.fillStyle=c(.78);g.beginPath();g.ellipse(.116,-.012,.021,.034,-.15,0,7);g.fill();g.strokeStyle=c(.12,.85);g.lineWidth=.006;g.beginPath();g.arc(.11,-.013,.026,-1.5,1.5);g.stroke();
      g.fillStyle='rgba(8,8,8,.9)';g.beginPath();g.ellipse(.125,-.004,.006,.009,0,0,7);g.ellipse(.123,-.025,.006,.009,0,0,7);g.fill();
      // la boca: los labios retraídos, el incisivo como una cuchilla, el labio de abajo partido
      g.fillStyle='rgba(6,6,6,.95)';g.beginPath();g.moveTo(.025,-.05);g.quadraticCurveTo(.08,-.062-.05*o.mouth,.12,-.05);g.quadraticCurveTo(.08,-.056,.025,-.05);g.fill();
      g.fillStyle=c(1.4);g.beginPath();g.moveTo(.094,-.05);g.lineTo(.113,-.05);g.lineTo(.1,-.084);g.closePath();g.fill();g.beginPath();g.moveTo(.06,-.052);g.lineTo(.07,-.052);g.lineTo(.064,-.07);g.closePath();g.fill();
      g.fillStyle=c(.5);g.beginPath();g.ellipse(.07,-.078,.034,.015,0,0,7);g.fill();g.strokeStyle='rgba(10,10,10,.75)';g.lineWidth=.005;g.beginPath();g.moveTo(.07,-.066);g.lineTo(.07,-.092);g.stroke();
      if(o.blood){g.fillStyle='rgba(8,8,8,.88)';g.beginPath();g.ellipse(.085,-.072,.044,.03,0,0,7);g.fill();g.strokeStyle='rgba(8,8,8,.82)';g.lineWidth=.008;[[.06,.06],[.092,.085],[.112,.045]].forEach(([x,l])=>{g.beginPath();g.moveTo(x,-.08);g.lineTo(x+.004,-.08-l);g.stroke()})}
      g.strokeStyle=c(.22,.55);g.lineWidth=.005;for(let i=0;i<3;i++){g.beginPath();g.arc(-.025,.0,.05+i*.016,1.8,2.8);g.stroke()}
      ear(.0,1);
      // la ceja (hueso) sobre el ojo y el ojo: al infrarrojo brilla
      g.strokeStyle=c(.12,.85);g.lineWidth=.012;g.beginPath();g.moveTo(.028,.052);g.quadraticCurveTo(.06,.05,.085,.03);g.stroke();
      if(o.eyes>0){if(ir){glowL(g,.058,.022,.11,.95*o.eyes);g.fillStyle='rgb(255,255,255)';g.beginPath();g.ellipse(.058,.022,.021,.017,-.2,0,7);g.fill()}else{g.fillStyle='rgb(10,10,10)';g.beginPath();g.ellipse(.058,.022,.021,.017,-.2,0,7);g.fill()}}}
    else{g.scale(1.05,1.05);faceFront(g,c,o)}
    g.restore()}}
// la cabeza de frente (cuando levanta la vista a la cámara)
function faceFront(g,c,o){const ear=(sd)=>{const pth=()=>{g.beginPath();g.moveTo(sd*.035,.065);g.bezierCurveTo(sd*.065,.13,sd*.125,.18,sd*.215,.195);g.bezierCurveTo(sd*.2,.12,sd*.165,.05,sd*.095,-.005);g.closePath()};
    g.fillStyle=c(.5);pth();g.fill();g.fillStyle=c(.1,.92);g.beginPath();g.moveTo(sd*.055,.062);g.bezierCurveTo(sd*.08,.12,sd*.125,.158,sd*.188,.175);g.bezierCurveTo(sd*.175,.12,sd*.15,.065,sd*.098,.018);g.closePath();g.fill();
    g.strokeStyle=c(1.15,.6);g.lineWidth=.006;pth();g.stroke();g.strokeStyle=c(.42,.6);g.lineWidth=.004;for(let i=1;i<5;i++){const k=i/5;g.beginPath();g.moveTo(sd*lerp(.07,.17,k),lerp(.05,.155,k)+.02);g.lineTo(sd*lerp(.1,.16,k),lerp(.03,.12,k));g.stroke()}};
  ear(-1);ear(1);const hg=g.createRadialGradient(0,.01,.01,0,0,.12);hg.addColorStop(0,c(.85));hg.addColorStop(.6,c(.55));hg.addColorStop(1,c(.26));g.fillStyle=hg;g.beginPath();g.ellipse(0,0,.1,.096,0,0,7);g.fill();
  g.strokeStyle=c(.2,.55);g.lineWidth=.005;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-.045,.065+i*.013);g.quadraticCurveTo(0,.05+i*.013,.045,.065+i*.013);g.stroke()}
  [-1,1].forEach(sd=>{g.strokeStyle=c(.2,.5);g.lineWidth=.005;g.beginPath();g.moveTo(sd*.03,-.005);g.quadraticCurveTo(sd*.055,-.04,sd*.05,-.07);g.stroke()});
  // la nariz en herradura
  g.fillStyle=c(.72);g.beginPath();g.ellipse(0,-.022,.04,.034,0,0,7);g.fill();g.strokeStyle=c(.12,.85);g.lineWidth=.006;g.beginPath();g.arc(0,-.018,.042,Math.PI*.15,Math.PI*.85);g.stroke();
  g.fillStyle='rgba(8,8,8,.9)';[-1,1].forEach(sd=>{g.beginPath();g.ellipse(sd*.014,-.028,.008,.007,0,0,7);g.fill()});
  g.fillStyle='rgba(5,5,5,.96)';g.beginPath();g.ellipse(0,-.07,.05,.013+.034*(o.mouth||0),0,0,7);g.fill();
  if(o.mouth>.2){g.fillStyle=c(1.4);[-1,1].forEach(sd=>{g.beginPath();g.moveTo(sd*.003,-.06);g.lineTo(sd*.021,-.06);g.lineTo(sd*.01,-.06-.036*o.mouth);g.closePath();g.fill();g.beginPath();g.moveTo(sd*.03,-.062);g.lineTo(sd*.042,-.064);g.lineTo(sd*.036,-.062-.022*o.mouth);g.closePath();g.fill()})}
  if(o.blood){g.fillStyle='rgba(8,8,8,.85)';g.beginPath();g.ellipse(0,-.095,.052,.026,0,0,7);g.fill();g.strokeStyle='rgba(8,8,8,.85)';g.lineWidth=.009;[[-.026,.065],[.004,.095],[.03,.055]].forEach(([x,l])=>{g.beginPath();g.moveTo(x,-.1);g.lineTo(x,-.1-l);g.stroke()})}
  [-1,1].forEach(sd=>{g.strokeStyle=c(.1,.9);g.lineWidth=.013;g.beginPath();g.moveTo(sd*.085,.06);g.quadraticCurveTo(sd*.05,.055,sd*.018,.038);g.stroke()});
  if(o.eyes>0)[-1,1].forEach(sd=>{const x=sd*.046,y=.024;if(o.ir){glowL(g,x,y,.11,.95*o.eyes);g.fillStyle='rgb(255,255,255)'}else g.fillStyle='rgb(10,10,10)';g.beginPath();g.ellipse(x,y,.021,.016,sd*.3,0,7);g.fill()})}
// el bicho cayendo con las alas medio abiertas: membranas oscuras en festón, los dedos claros
function drawDrop(g,o){const L=o.L,c=(k,a=1)=>{const q=clamp(k*L*255,0,255)|0;return `rgba(${q},${q},${q},${a})`};const op=o.open;g.lineCap='round';g.lineJoin='round';
  [-1,1].forEach(sd=>{const W=[sd*(.16+.3*op),.3],T=[[sd*(.22+.55*op),.46],[sd*(.3+.72*op),.16],[sd*(.24+.6*op),-.1],[sd*(.12+.3*op),-.26]];
    g.fillStyle=c(.13,.96);g.beginPath();g.moveTo(sd*.07,.2);g.lineTo(W[0],W[1]);g.lineTo(T[0][0],T[0][1]);for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i];g.quadraticCurveTo((a[0]+b[0])/2-sd*.1,(a[1]+b[1])/2,b[0],b[1])}
    g.quadraticCurveTo(sd*.1,-.3,sd*.05,-.14);g.closePath();g.fill();g.strokeStyle=c(.36,.8);g.lineWidth=.016;T.forEach(p=>{g.beginPath();g.moveTo(W[0],W[1]);g.quadraticCurveTo((W[0]+p[0])/2+sd*.03,(W[1]+p[1])/2+.05,p[0],p[1]);g.stroke()});g.beginPath();g.moveTo(sd*.08,.16);g.lineTo(W[0],W[1]);g.stroke()});
  const bg=g.createLinearGradient(0,.3,0,-.3);bg.addColorStop(0,c(.55));bg.addColorStop(1,c(.25));g.fillStyle=bg;g.beginPath();g.ellipse(0,0,.13,.3,0,0,7);g.fill();
  g.fillStyle=c(.4);[-1,1].forEach(sd=>{g.beginPath();g.moveTo(sd*.03,-.36);g.lineTo(sd*.13,-.5);g.lineTo(sd*.09,-.33);g.closePath();g.fill()});g.beginPath();g.ellipse(0,-.33,.095,.085,0,0,7);g.fill()}
// en el mundo: se coloca con la proyección (escala = metros a píxeles a esa distancia); de perfil hacia donde se mueve en pantalla
function vampItem(Q,v,env){if(!v)return;const ir=env.mode==='ir';
  if(v.mode==='feed'&&v.T){const P=vampPose(v),T=v.T;const mk=(part,bias)=>Q.push({p:[vA(T,[0,0,.3]),vA(T,[.1,0,.3]),vA(T,[0,.1,.3])],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>{const q=K.P(...T);if(!q)return;const sc=K.F*(v.s||1.2)/(q[2]+.25),dir=v.dir||-1;
      const L=clamp(lightAt(env,T[0],T[1]+.3,T[2]+.3),.03,1.25);g.save();g.translate(q[0]-dir*P.mouth[0]*sc,q[1]+P.mouth[1]*sc);g.scale(dir*sc,-sc);g.filter=`blur(${(1/sc*1.2*sc>0?1.1:1)}px)`;drawPuppet(g,P,{L,ir,eyes:v.eyes,front:v.up>.5?1:0,mouth:v.mouth,blood:1,part});g.restore()}});
    mk('back',.0);mk('front',1.6);return}
  const base=[v.x,v.y||0,v.z];Q.push({p:[base,vA(base,[.1,0,0]),vA(base,[0,.5,0])],c:[0,0,0],a:0,bias:v.bias??.35,nocull:1,f:(g,K)=>{const q=K.P(...base);if(!q)return;const sc=K.F*(v.s||1.2)/q[2];
    const L=clamp(lightAt(env,base[0],.4,base[2]),.03,1.25);const d=vL(vS(base,[K.c.x,K.c.y,K.c.z]));g.save();g.filter=`blur(${(1.1+clamp((1.6-d)*28,0,v.mode==='drop'?16:36)).toFixed(1)}px)`;
    if(v.mode==='drop'){g.translate(q[0],q[1]);g.rotate(v.rot||0);g.scale(sc,-sc);drawDrop(g,{L:L*1.1,open:v.open??.6})}
    else{const fw=[Math.sin(v.yaw),0,Math.cos(v.yaw)],q2=K.P(...vC(base,fw,.3));const dir=v.dir??(q2&&q2[0]<q[0]?-1:1);g.translate(q[0],q[1]);g.scale(dir*sc,-sc);const P=vampPose(v);drawPuppet(g,P,{L,ir,eyes:v.eyes,front:v.front||0,mouth:v.mouth||0,blood:v.blood??0})}
    g.filter='none';g.restore()}})}
// ================== LA MANCHA DE LA ESQUINA: está pegada a la cámara, desenfocada; de día oscura, de noche quema con el infrarrojo ==================
const BLOB_A=()=>camRel(-.205,.285,.34);         // dónde cuelga (a unos centímetros del objetivo, arriba a la izquierda)
let BLOBM=null;
function buildBlob(){if(BLOBM)return;const [c,x]=OFF(760,1300);const ox=380,oy=640;x.translate(ox,oy);x.fillStyle='#fff';
  x.beginPath();x.moveTo(-60,-760);x.bezierCurveTo(-120,-420,-230,-180,-205,40);x.bezierCurveTo(-190,190,-150,280,-95,330);x.quadraticCurveTo(-120,420,-70,470);x.quadraticCurveTo(-30,420,-10,360);
  x.quadraticCurveTo(20,410,70,480);x.quadraticCurveTo(110,410,95,330);x.bezierCurveTo(165,270,210,160,200,10);x.bezierCurveTo(190,-200,110,-420,70,-760);x.closePath();x.fill();
  const [c2,x2]=OFF(760,1300);x2.filter='blur(24px)';x2.drawImage(c,0,0);x2.filter='none';
  // pliegues del ala (en la versión de noche se ven un poco más oscuros dentro del brillo)
  x2.globalCompositeOperation='destination-out';x2.filter='blur(12px)';x2.strokeStyle='rgba(0,0,0,.28)';x2.lineWidth=22;[[-120,-300,-60,200],[60,-380,30,180],[-20,-500,-10,60]].forEach(([a,b,c3,d])=>{x2.beginPath();x2.moveTo(ox+a,oy+b);x2.quadraticCurveTo(ox+(a+c3)/2+40,oy+(b+d)/2,ox+c3,oy+d);x2.stroke()});x2.filter='none';x2.globalCompositeOperation='source-over';
  BLOBM=c2}
const BLOBC={};
function blobTint(key,col){if(BLOBC[key])return BLOBC[key];buildBlob();const [c,x]=OFF(760,1300);x.drawImage(BLOBM,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,760,1300);return BLOBC[key]=c}
// o: {a presencia, eye (0..1 el ojo que se abre), shift (se mueve), t}
function blobDraw(g,K,rs){const b=rs.blob;if(!b||!(b.a>0))return;const A=BLOB_A(),q=K.P(...A);if(!q)return;const sc=(K.F/CAMP.F)*(.34/q[2])*(b.k||1);const n=rs.mode==='n',t=rs.t||0;
  const br=1+.018*Math.sin(t*1.9),sh=b.shift||0;g.save();g.translate(q[0]+sh*14*sc,q[1]+sh*8*sc);g.rotate(-.06+.05*sh*Math.sin(t*9));g.scale(sc,sc*br);
  if(n){g.globalCompositeOperation='screen';g.globalAlpha=.92*b.a;g.drawImage(blobTint('n','rgb(246,246,244)'),-380,-640);g.globalAlpha=.35*b.a;g.filter='blur(30px)';g.drawImage(blobTint('n','rgb(246,246,244)'),-380,-640);g.filter='none'}
  else{g.save();g.globalAlpha=.4*b.a;g.filter='blur(16px)';g.scale(1.07,1.05);g.drawImage(blobTint('dh','rgb(160,158,154)'),-380,-640);g.restore();g.globalAlpha=.96*b.a;g.drawImage(blobTint('d','rgb(28,27,26)'),-380,-640)}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  // el ojo (de noche: el reflejo del infrarrojo; casi enfocado)
  if(b.eye>0){const ex=35,ey=258;if(n){g.save();g.globalCompositeOperation='multiply';const sg=g.createRadialGradient(ex,ey,8,ex,ey,100);sg.addColorStop(0,`rgba(16,16,16,${.96*b.eye})`);sg.addColorStop(.55,`rgba(70,70,70,${.75*b.eye})`);sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.beginPath();g.ellipse(ex,ey,100,84,0,0,7);g.fill();g.restore();glowAt(g,ex,ey,80,[255,255,255],.9*b.eye);g.fillStyle='rgba(255,255,255,1)';g.beginPath();g.ellipse(ex,ey,28,25*b.eye,-.15,0,7);g.fill();g.fillStyle='rgba(18,18,18,.92)';g.beginPath();g.ellipse(ex,ey,9,17*b.eye,0,0,7);g.fill()}
    else{g.fillStyle='rgba(8,8,8,.9)';g.beginPath();g.ellipse(ex,ey,12,10*b.eye,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(ex-3,ey-3,3,0,7);g.fill()}}
  if(b.claw>0&&!n){g.fillStyle=`rgba(150,146,140,${b.claw})`;g.filter='blur(6px)';g.beginPath();g.ellipse(-40,-420,40,22,.3,0,7);g.ellipse(30,-440,36,20,-.3,0,7);g.fill();g.filter='none'}
  g.restore()}
