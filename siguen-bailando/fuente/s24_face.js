// ================== DE CERCA: la cara de ella delante del objetivo (final) y las piernas del tío vistas desde la cámara ==================
// la cara: agotada, sudada, los ojos muy abiertos clavados en la lente, la boca abierta jadeando; bota al ritmo de los pies
// (se pinta aparte y se pega desenfocada: está demasiado cerca del objetivo)
const [FCV,fcx]=OFF(W,H);
function herFace(g,v,o={}){const k=ez(v,0,.9),ph=beatPh(v+20,BPM_ST)/2,st=Math.abs(Math.sin(ph));if(k<=0)return;
  const S=lerp(.62,1.3,k)*(1+.035*st),cx=W*.5+lerp(200,-30,k)+22*Math.sin(ph),cy=H*.55+lerp(300,0,k)+lerp(30,14,k)*(1-st)*2,roll=.12*Math.sin(ph+.4)-.08;
  const x=fcx;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.save();x.translate(cx,cy);x.rotate(roll);x.scale(S,S);const U=330;
  const soft=(px,py,rx,ry,col,a,rot=0)=>{x.save();x.translate(px,py);x.rotate(rot);x.scale(1,ry/rx);const s=x.createRadialGradient(0,0,0,0,0,rx);s.addColorStop(0,`rgba(${col},${a})`);s.addColorStop(1,`rgba(${col},0)`);x.fillStyle=s;x.beginPath();x.arc(0,0,rx,0,7);x.fill();x.restore()};
  // hombros, cuello y vestido (en sombra)
  x.fillStyle='rgb(14,64,66)';x.beginPath();x.moveTo(-U*2.4,U*3.3);x.quadraticCurveTo(-U*2.1,U*1.8,-U*.95,U*1.6);x.lineTo(U*.95,U*1.6);x.quadraticCurveTo(U*2.1,U*1.8,U*2.4,U*3.3);x.fill();
  const nk=x.createLinearGradient(0,U*.8,0,U*1.9);nk.addColorStop(0,'rgb(70,44,36)');nk.addColorStop(1,'rgb(120,84,68)');x.fillStyle=nk;x.beginPath();x.moveTo(-U*.44,U*.7);x.lineTo(-U*.52,U*1.66);x.quadraticCurveTo(0,U*1.98,U*.52,U*1.66);x.lineTo(U*.44,U*.7);x.fill();
  // el pelo por detrás
  x.fillStyle='rgb(14,10,8)';x.beginPath();x.ellipse(0,-U*.12,U*1.12,U*1.36,0,0,7);x.fill();x.strokeStyle='rgb(14,10,8)';x.lineCap='round';
  for(let i=0;i<90;i++){const a=-PI*.95+hash(i*1.7)*PI*1.9,r0=U*(1.0+hash(i*2.3)*.2),r1=r0+U*(.03+hash(i*3.9)*.1);x.lineWidth=U*(.01+hash(i)*.03);x.beginPath();x.moveTo(Math.cos(a)*r0*1.0,-U*.12+Math.sin(a)*r0*1.2);x.quadraticCurveTo(Math.cos(a+.08)*r1,-U*.12+Math.sin(a+.08)*r1*1.2,Math.cos(a+.16)*r1*1.02,-U*.12+Math.sin(a+.2)*r1*1.25+U*.2);x.stroke()}x.beginPath();x.moveTo(-U*1.15,-U*.2);x.quadraticCurveTo(-U*1.38,U*.9,-U*1.1,U*1.7);x.lineTo(-U*.55,U*1.2);x.lineTo(U*.55,U*1.2);x.lineTo(U*1.1,U*1.7);x.quadraticCurveTo(U*1.38,U*.9,U*1.15,-U*.2);x.fill();
  // la cara: la luz viene de arriba (las bombillas): la frente clara, la barbilla en sombra
  const face=()=>{x.beginPath();x.moveTo(0,-U*1.2);x.bezierCurveTo(U*.7,-U*1.18,U*.96,-U*.55,U*.93,-U*.05);x.bezierCurveTo(U*.88,U*.5,U*.58,U*1.0,0,U*1.08);x.bezierCurveTo(-U*.58,U*1.0,-U*.88,U*.5,-U*.93,-U*.05);x.bezierCurveTo(-U*.96,-U*.55,-U*.7,-U*1.18,0,-U*1.2);x.closePath()};
  const fg=x.createLinearGradient(0,-U*1.2,0,U*1.1);fg.addColorStop(0,'rgb(206,160,132)');fg.addColorStop(.45,'rgb(170,122,100)');fg.addColorStop(1,'rgb(84,54,44)');x.fillStyle=fg;face();x.fill();
  x.save();face();x.clip();
  soft(-U*.25,-U*.75,U*.7,U*.45,'255,226,196',.35);soft(U*.7,U*.1,U*.5,U*.9,'40,20,16',.45);soft(-U*.75,U*.2,U*.35,U*.8,'40,20,16',.3);
  [-1,1].forEach(sd=>{soft(sd*U*.36,-U*.16,U*.34,U*.26,'50,26,22',.62);soft(sd*U*.36,U*.06,U*.26,U*.1,'70,40,56',.45);soft(sd*U*.56,U*.42,U*.3,U*.42,'40,22,18',.35,sd*.3);soft(sd*U*.5,U*.18,U*.16,U*.08,'255,236,210',.28,sd*.4)});
  soft(0,U*.98,U*.6,U*.2,'20,10,8',.5);soft(U*.08,U*.05,U*.1,U*.3,'60,32,26',.35);soft(-U*.03,U*.22,U*.06,U*.14,'255,240,220',.4);
  // los ojos: muy abiertos, el blanco alrededor del iris, húmedos; sin rayas de dibujo
  [-1,1].forEach(sd=>{const ex=sd*U*.36,ey=-U*.17,ew=U*.255,eh=U*.185;x.save();x.translate(ex,ey);
    x.beginPath();x.moveTo(-ew,eh*.05);x.bezierCurveTo(-ew*.55,-eh*1.4,ew*.5,-eh*1.42,ew,-eh*.08);x.bezierCurveTo(ew*.55,eh*1.05,-ew*.5,eh*1.08,-ew,eh*.05);x.closePath();x.save();x.clip();
    const sg=x.createRadialGradient(0,0,ew*.1,0,0,ew*1.05);sg.addColorStop(0,'rgb(214,204,192)');sg.addColorStop(1,'rgb(120,96,88)');x.fillStyle=sg;x.fillRect(-ew,-eh*2,ew*2,eh*4);
    const ix=-sd*ew*.05,iy=-eh*.12,ir=eh*.47;const ig=x.createRadialGradient(ix,iy,ir*.2,ix,iy,ir);ig.addColorStop(0,'rgb(62,40,24)');ig.addColorStop(1,'rgb(26,16,10)');x.fillStyle=ig;x.beginPath();x.arc(ix,iy,ir,0,7);x.fill();
    x.fillStyle='rgb(4,3,3)';x.beginPath();x.arc(ix,iy,ir*.36,0,7);x.fill();
    x.fillStyle='rgba(255,236,200,.95)';x.beginPath();x.arc(ix+ir*.38,iy-ir*.38,ir*.17,0,7);x.fill();x.fillStyle='rgba(255,120,80,.7)';x.beginPath();x.arc(ix-ir*.2,iy-ir*.45,ir*.07,0,7);x.fill();x.fillStyle='rgba(120,180,255,.6)';x.beginPath();x.arc(ix+ir*.05,iy-ir*.5,ir*.06,0,7);x.fill();
    const ls=x.createLinearGradient(0,-eh*1.4,0,eh*.2);ls.addColorStop(0,'rgba(30,14,12,.75)');ls.addColorStop(1,'rgba(30,14,12,0)');x.fillStyle=ls;x.fillRect(-ew,-eh*2,ew*2,eh*2);x.restore();
    x.strokeStyle='rgba(255,240,226,.55)';x.lineWidth=U*.01;x.beginPath();x.moveTo(-ew*.8,eh*.45);x.bezierCurveTo(-ew*.3,eh*.98,ew*.4,eh*.95,ew*.85,eh*.3);x.stroke();
    soft(0,-eh*1.5,ew*1.1,eh*.45,'40,22,18',.5);
    x.strokeStyle='rgba(30,18,12,.75)';x.lineWidth=U*.045;x.lineCap='round';x.beginPath();x.moveTo(-sd*ew*.2,-eh*2.3);x.quadraticCurveTo(sd*ew*.45,-eh*2.45,sd*ew*1.15,-eh*1.85);x.stroke();
    x.strokeStyle='rgba(255,246,232,.42)';x.lineWidth=U*.016;x.beginPath();x.moveTo(sd*ew*.3,eh*1.0);x.bezierCurveTo(sd*ew*.42,eh*2.4,sd*ew*.18,eh*3.6,sd*ew*.4,eh*5.4);x.stroke();x.restore()});
  // la nariz (sombra y orificios) y la boca abierta, jadeando
  x.fillStyle='rgba(40,18,16,.7)';[-1,1].forEach(sd=>{x.beginPath();x.ellipse(sd*U*.09,U*.38,U*.055,U*.03,sd*.35,0,7);x.fill()});
  {const mo=.7+.5*st,my=U*.64,mw=U*.25,mh=U*.13*mo;const mg=x.createRadialGradient(0,my+mh*.4,0,0,my+mh*.4,mw);mg.addColorStop(0,'rgb(10,4,4)');mg.addColorStop(1,'rgb(52,22,20)');x.fillStyle=mg;
    x.beginPath();x.moveTo(-mw,my);x.quadraticCurveTo(0,my-mh*1.1,mw,my);x.quadraticCurveTo(0,my+mh*2.3,-mw,my);x.fill();
    x.fillStyle='rgba(200,186,170,.55)';x.beginPath();x.moveTo(-mw*.62,my-mh*.35);x.quadraticCurveTo(0,my-mh*.8,mw*.62,my-mh*.35);x.lineTo(mw*.55,my-mh*.1);x.quadraticCurveTo(0,my-mh*.42,-mw*.55,my-mh*.1);x.fill();
    soft(0,my-mh*1.2,mw*1.1,mh*.6,'110,58,50',.45);soft(0,my+mh*2.2,mw*.9,mh*.7,'110,58,50',.4);soft(-mw*.3,my+mh*2.1,mw*.25,mh*.25,'255,230,210',.25)}
  // el sudor: puntitos de brillo en la frente y la nariz
  for(let i=0;i<60;i++){const a=hash(i*3.3)*TAU,r=U*(.15+hash(i*5.1)*.7);const px=Math.cos(a)*r*.85,py=-U*.62+Math.sin(a)*r*.45;x.fillStyle=`rgba(255,246,230,${.18+hash(i)*.35})`;x.beginPath();x.arc(px,py,U*(.006+hash(i*2)*.01),0,7);x.fill()}
  x.restore();
  // los mechones mojados pegados a la frente y a la mejilla (uno le cruza el ojo)
  x.lineCap='round';for(let i=0;i<34;i++){const sx=lerp(-U*.9,U*.9,hash(i*2.7)),w=U*(.006+hash(i)*.014);x.strokeStyle=`rgba(12,8,6,${.55+hash(i*3)*.4})`;x.lineWidth=w;x.beginPath();x.moveTo(sx*.55,-U*1.22);
    x.bezierCurveTo(sx*.85,-U*.98,sx*1.02+(hash(i*4)-.5)*U*.25,-U*.7,sx*1.08+(hash(i*6)-.5)*U*.35,-U*(.3-hash(i*8)*.55));x.stroke()}
  for(let i=0;i<14;i++){const a=-2.6+i*.12;x.strokeStyle=`rgba(150,110,80,${.12+hash(i*7)*.18})`;x.lineWidth=U*.012;x.beginPath();x.arc(0,-U*.12,U*(1.1+hash(i)*.08),a,a+.25);x.stroke()}
  x.strokeStyle='rgba(10,6,4,.85)';x.lineWidth=U*.02;x.beginPath();x.moveTo(U*.1,-U*1.1);x.bezierCurveTo(U*.3,-U*.6,U*.22,-U*.2,U*.42,U*.35);x.stroke();
  x.restore();
  // pegarla: desenfocada (demasiado cerca), con el grano
  g.save();g.filter=`blur(${lerp(5,2.2,k)+2.5*ez(v,1.25,1.6)}px)`;g.drawImage(FCV,0,0);g.filter='none';g.restore();
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${.55*k})`);g.fillStyle=vg;g.fillRect(0,0,W,H)}
// las piernas del tío vistas desde la cámara (mira hacia abajo): pantalón gris oscuro y zapatos negros; pisa al ritmo
// la sombra del tío en el suelo (las bombillas quedan detrás): un hombre con la cámara en la cara que pisa al ritmo
function uncleShadow(x,K,v){const k=ez(v,.35,1.0)*(1-ez(v,3.4,4.1));if(k<=0)return;const ph=beatPh(v+7,BPM_ST)/2,sw=Math.sin(ph),st=Math.abs(sw);
  const ox=CAM0[0]+.05,oz=CAM0[2]+.55,len=1+.08*(1-st);const G=(a,b)=>K.P(ox+a,.005,oz+b*len);
  const seg=(a,b,r)=>{const A=G(...a),B=G(...b);if(!A||!B)return;x.lineWidth=Math.max(3,K.F*r/((A[2]+B[2])/2));x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke()};
  x.save();x.globalAlpha=.62*k;x.filter='blur(7px)';x.strokeStyle='rgb(6,5,4)';x.fillStyle='rgb(6,5,4)';x.lineCap='round';
  const hip=[.0+.04*sw,1.05],sh=[.02*sw,2.05],hd=[.03*sw,2.45];
  seg([-.14,.05+.22*Math.max(0,sw)],hip,.15);seg([.14,.05+.22*Math.max(0,-sw)],hip,.15);seg(hip,sh,.26);seg(sh,hd,.14);
  seg([-.22,1.95],[-.2,2.3],.07);seg([.24,1.95],[.4+.18*sw,1.3+.25*st],.07);
  const C=G(hd[0],hd[1]+.12);if(C){x.beginPath();x.ellipse(C[0],C[1],K.F*.15/C[2],K.F*.08/C[2],0,0,7);x.fill()}
  const cam=G(-.12,2.35);if(cam){x.fillRect(cam[0]-K.F*.12/cam[2],cam[1]-K.F*.05/cam[2],K.F*.24/cam[2],K.F*.1/cam[2])}
  x.restore()}
