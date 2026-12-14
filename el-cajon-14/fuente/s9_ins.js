// ================== INSERTOS: monitor de ECG, fotos forenses y zooms del grabador ==================
const [PH,ph]=OFF(W,H),[PX9,px9]=OFF(270,480);
const pr9=(i,s=0)=>hash(i*12.9898+s*78.233);
// mancha suave: elipse con degradado radial (rot en radianes)
function soft(x,cx,cy,rx,ry,rot,c0,c1){x.save();x.translate(cx,cy);x.rotate(rot||0);x.scale(1,ry/rx);const gr=x.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,c0);gr.addColorStop(1,c1||'rgba(0,0,0,0)');x.fillStyle=gr;x.beginPath();x.arc(0,0,rx,0,7);x.fill();x.restore()}
// mancha irregular (contorno con ruido)
function splot(x,cx,cy,r,seed,col,n=28,j=.35,sx=1){x.fillStyle=col;x.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,rr=r*(1-j/2+j*(.6*pr9(i%n,seed)+.4*pr9((i*3)%n,seed+1)));const px=cx+Math.cos(a)*rr*sx,py=cy+Math.sin(a)*rr;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.fill()}
// textura de piel: moteado (se usa con 'multiply' / 'overlay')
const SKN=txc('skn',512,512,(x,w,h)=>{const id=x.createImageData(w,h);for(let i=0;i<w*h;i++){const xx=i%w,yy=i/w|0;const v=128+60*(hash(xx*.71+yy*13.3)-.5)+40*(Math.sin(xx*.05+Math.sin(yy*.031)*3)*Math.cos(yy*.043+xx*.011));id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=v;id.data[i*4+3]=255}x.putImageData(id,0,0)});
function skinTex(x,X0,Y0,w,h,a,mode='overlay'){x.save();x.globalAlpha=a;x.globalCompositeOperation=mode;for(let yy=Y0;yy<Y0+h;yy+=512)for(let xx=X0;xx<X0+w;xx+=512)x.drawImage(SKN,xx,yy);x.restore()}
// acero cepillado (mesa, bandeja, puerta)
function brushed(x,X0,Y0,w,h,k=1,seed=1){const g=x.createLinearGradient(X0,Y0,X0+w,Y0+h);g.addColorStop(0,rgbm([170,174,176],k));g.addColorStop(.5,rgbm([206,208,208],k));g.addColorStop(1,rgbm([150,154,156],k));x.fillStyle=g;x.fillRect(X0,Y0,w,h);
  x.globalAlpha=.16;for(let i=0;i<260;i++){const yy=Y0+pr9(i,seed)*h;x.fillStyle=pr9(i,seed+2)>.5?'#fff':'#333';x.fillRect(X0,yy,w,.8+pr9(i,seed+3)*1.6)}x.globalAlpha=1}
// regla forense en L (tipo ABFO)
function ruler(x,X,Y,L,ang){x.save();x.translate(X,Y);x.rotate(ang);x.fillStyle='#f3f1ea';x.fillRect(0,0,L,64);x.fillRect(0,0,64,L*.6);x.fillStyle='#111';
  for(let i=0;i<=L/9;i++){const t=i%10===0?26:i%5===0?18:10;x.fillRect(64+i*9,0,1.6,t)}for(let i=0;i<=L*.6/9;i++){const t=i%10===0?26:i%5===0?18:10;x.fillRect(0,64+i*9,t,1.6)}
  x.font='bold 16px Inter';for(let i=1;i*90<L-64;i++)x.fillText(String(i),64+i*90-4,44);[[L*.45,34],[L*.75,34]].forEach(([a,b])=>{x.lineWidth=3;x.strokeStyle='#111';x.beginPath();x.arc(a,b,12,0,7);x.stroke()});x.font='bold 13px Inter';x.fillText('ABFO No.2',L-118,58);x.restore()}
function caseCard(x,X,Y,ang,lines){x.save();x.translate(X,Y);x.rotate(ang);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(8,10,300,170);x.fillStyle='#f6f4ec';x.fillRect(0,0,300,170);x.strokeStyle='#335';x.lineWidth=2;for(let i=1;i<5;i++){x.beginPath();x.moveTo(12,34*i);x.lineTo(288,34*i);x.stroke()}
  x.fillStyle='#1b2a6a';x.font='italic 600 24px Inter';lines.forEach((l,i)=>x.fillText(l,16,28+i*34));x.restore()}
// la cara del muerto (de frente). o: ir, eyes 'cloudy'|'shine', mouth 0..1, look (desplazamiento de iris)
function paintFace(x,cx,cy,S,o={}){const ir=o.ir,sk=ir?[214,214,214]:[170,166,154],sh=ir?[52,52,52]:[64,58,66],C=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
  const head=()=>{x.beginPath();x.moveTo(cx,cy-.56*S);x.bezierCurveTo(cx+.3*S,cy-.56*S,cx+.4*S,cy-.32*S,cx+.39*S,cy-.08*S);x.bezierCurveTo(cx+.38*S,cy+.16*S,cx+.33*S,cy+.36*S,cx+.18*S,cy+.48*S);x.quadraticCurveTo(cx,cy+.58*S,cx-.18*S,cy+.48*S);
    x.bezierCurveTo(cx-.33*S,cy+.36*S,cx-.38*S,cy+.16*S,cx-.39*S,cy-.08*S);x.bezierCurveTo(cx-.4*S,cy-.32*S,cx-.3*S,cy-.56*S,cx,cy-.56*S);x.closePath()};
  // orejas
  [-1,1].forEach(sd=>{soft(x,cx+sd*.4*S,cy+.02*S,.07*S,.13*S,0,C(sk.map(v=>v*.8)),C(sk.map(v=>v*.6),.9));x.fillStyle=C(sk.map(v=>v*.78));x.beginPath();x.ellipse(cx+sd*.4*S,cy+.02*S,.055*S,.12*S,0,0,7);x.fill()});
  x.save();head();x.clip();
  const g0=x.createRadialGradient(cx-.08*S,cy-.12*S,.05*S,cx,cy,.62*S);g0.addColorStop(0,C(sk.map(v=>v*1.08)));g0.addColorStop(.6,C(sk));g0.addColorStop(1,C(sh));x.fillStyle=g0;x.fillRect(cx-S,cy-S,2*S,2*S);
  skinTex(x,cx-S,cy-S,2*S,2*S,ir?.18:.28);
  if(!ir){soft(x,cx,cy+.3*S,.3*S,.22*S,0,'rgba(110,120,150,.22)');soft(x,cx-.25*S,cy+.15*S,.15*S,.12*S,0,'rgba(140,110,140,.15)');soft(x,cx+.25*S,cy+.15*S,.15*S,.12*S,0,'rgba(140,110,140,.15)')}
  // cuencas hundidas, mejillas chupadas, sombra lateral
  [-1,1].forEach(sd=>{soft(x,cx+sd*.15*S,cy-.06*S,.2*S,.13*S,0,C(sh,.95));soft(x,cx+sd*.14*S,cy-.1*S,.13*S,.06*S,0,C(sh.map(v=>v*.7),.7));soft(x,cx+sd*.26*S,cy+.2*S,.13*S,.19*S,sd*.3,C(sh,.6));soft(x,cx+sd*.17*S,cy+.08*S,.1*S,.05*S,sd*.2,C(sh,.6));
    soft(x,cx+sd*.3*S,cy+.05*S,.07*S,.05*S,sd*.4,C(sk.map(v=>v*1.15),.45));soft(x,cx+sd*.33*S,cy-.2*S,.07*S,.12*S,0,C(sh,.45));
    x.strokeStyle=C(sh,.5);x.lineWidth=.01*S;x.beginPath();x.moveTo(cx+sd*.08*S,cy+.17*S);x.quadraticCurveTo(cx+sd*.16*S,cy+.26*S,cx+sd*.14*S,cy+.36*S);x.stroke()});
  soft(x,cx,cy+.5*S,.3*S,.12*S,0,C(sh,.7));
  soft(x,cx+.36*S,cy,.2*S,.5*S,0,C(sh,.6));
  // pelo corto con entradas
  x.fillStyle=ir?'#5a5a5a':'#231c18';x.beginPath();x.moveTo(cx-.5*S,cy-.2*S);for(let i=0;i<=30;i++){const k=i/30,xx=cx-.42*S+k*.84*S,yy=cy-.36*S-.06*S*Math.sin(k*Math.PI)+((k>.2&&k<.38)||(k>.62&&k<.8)?-.05*S*Math.sin((k%.2)*Math.PI*5):0)+.012*S*(pr9(i,3)-.5);x.lineTo(xx,yy)}x.lineTo(cx+.5*S,cy-.2*S);x.lineTo(cx+.5*S,cy-.8*S);x.lineTo(cx-.5*S,cy-.8*S);x.closePath();x.fill();
  // cejas
  [-1,1].forEach(sd=>{x.strokeStyle=ir?'rgba(70,70,70,.8)':'rgba(40,30,26,.75)';x.lineWidth=.022*S;x.lineCap='round';x.beginPath();x.moveTo(cx+sd*.06*S,cy-.15*S);x.quadraticCurveTo(cx+sd*.16*S,cy-.19*S,cx+sd*.26*S,cy-.14*S);x.stroke()});
  // ojos abiertos: esclerótica apagada, iris turbio (o el brillo del infrarrojo)
  [-1,1].forEach(sd=>{const ex=cx+sd*.15*S,ey=cy-.05*S,ew=.09*S,eh=.038*S;x.save();x.beginPath();x.moveTo(ex-ew,ey);x.quadraticCurveTo(ex,ey-eh*1.6,ex+ew,ey);x.quadraticCurveTo(ex,ey+eh*1.3,ex-ew,ey);x.closePath();x.clip();
    x.fillStyle=ir?'#cfcfcf':'#b3a88e';x.fillRect(ex-ew,ey-eh*2,2*ew,4*eh);if(!ir){soft(x,ex-sd*.06*S,ey+.004*S,.03*S,.016*S,0,'rgba(90,50,40,.7)');soft(x,ex+sd*.06*S,ey+.004*S,.026*S,.014*S,0,'rgba(90,50,40,.5)')}soft(x,ex,ey,ew,eh*1.5,0,'rgba(0,0,0,0)','rgba(40,30,30,.5)');
    const ix=ex+(o.look||0)*.02*S,iy=ey-.004*S;
    if(o.eyes==='shine'){soft(x,ix,iy,.06*S,.06*S,0,'rgba(255,255,255,1)','rgba(255,255,255,0)');x.fillStyle='#fff';x.beginPath();x.arc(ix,iy,.03*S,0,7);x.fill()}
    else{x.fillStyle=ir?'#8a8a8a':'#55606a';x.beginPath();x.arc(ix,iy,.036*S,0,7);x.fill();x.strokeStyle='rgba(20,22,26,.8)';x.lineWidth=.006*S;x.stroke();x.fillStyle='rgba(16,16,18,.75)';x.beginPath();x.arc(ix,iy,.021*S,0,7);x.fill();soft(x,ix,iy,.042*S,.042*S,0,'rgba(200,208,212,.55)','rgba(200,208,212,.15)');x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(ix-.012*S,iy-.012*S,.006*S,0,7);x.fill()}
    x.fillStyle=C(sh.map(v=>v*1.3),.92);x.beginPath();x.moveTo(ex-ew,ey-eh*2);x.lineTo(ex+ew,ey-eh*2);x.lineTo(ex+ew,ey-eh*.1);x.quadraticCurveTo(ex,ey-eh*.95,ex-ew,ey-eh*.1);x.fill();x.restore();
    x.strokeStyle=C(sh.map(v=>v*.6),.9);x.lineWidth=.008*S;x.beginPath();x.moveTo(ex-ew,ey);x.quadraticCurveTo(ex,ey-eh*1.6,ex+ew,ey);x.stroke();
    if(o.eyes==='shine')soft(x,ix,iy,.16*S,.16*S,0,'rgba(255,255,255,.45)','rgba(255,255,255,0)')});
  // nariz
  x.strokeStyle=C(sh,.55);x.lineWidth=.012*S;x.beginPath();x.moveTo(cx-.03*S,cy-.08*S);x.quadraticCurveTo(cx-.05*S,cy+.07*S,cx-.065*S,cy+.15*S);x.stroke();soft(x,cx+.045*S,cy+.06*S,.035*S,.1*S,0,C(sh,.4));
  soft(x,cx,cy+.14*S,.06*S,.04*S,0,C(sk.map(v=>v*1.12),.7));[-1,1].forEach(sd=>{x.fillStyle=C(sh.map(v=>v*.5),.85);x.beginPath();x.ellipse(cx+sd*.035*S,cy+.175*S,.022*S,.012*S,sd*.3,0,7);x.fill()});
  // boca entreabierta, labios grises
  const mo=o.mouth??.4,my=cy+.31*S;x.fillStyle=ir?'#9a9a9a':'rgb(122,108,128)';x.beginPath();x.moveTo(cx-.11*S,my);x.quadraticCurveTo(cx,my-.045*S,cx+.11*S,my);x.quadraticCurveTo(cx,my+(.05+.06*mo)*S,cx-.11*S,my);x.fill();
  x.fillStyle='#0d0a0b';x.beginPath();x.moveTo(cx-.085*S,my+.004*S);x.quadraticCurveTo(cx,my-.012*S,cx+.085*S,my+.004*S);x.quadraticCurveTo(cx,my+(.02+.05*mo)*S,cx-.085*S,my+.004*S);x.fill();
  x.fillStyle=ir?'rgba(200,200,200,.8)':'rgba(205,196,170,.85)';for(let i=-2;i<=2;i++)x.fillRect(cx+i*.022*S-.009*S,my-.002*S,.018*S,.014*S);
  // barba de dos días
  x.fillStyle=ir?'rgba(60,60,60,.25)':'rgba(30,24,22,.22)';for(let i=0;i<900;i++){const a=pr9(i,7)*Math.PI,r=.3*S+pr9(i,8)*.2*S,px=cx+Math.cos(a)*r*.75,py=cy+.12*S+Math.sin(a)*r*.75;if(py>cy+.18*S)x.fillRect(px,py,1.6,1.6)}
  x.restore()}
// ---------- (1) el monitor de ECG: asistolia y, de repente, un latido ----------
const T_BEAT=WT(1,3.05);
function ecgInsert(g,t){const k=t-LT(1);g.fillStyle='#050806';g.fillRect(0,0,W,H);
  // carcasa del monitor y la pantalla de fósforo verde (curva, con reflejo)
  const zx=1+.05*k/6;g.save();g.translate(W/2,H*.5);g.scale(zx,zx);g.translate(-W/2,-H*.5);
  g.fillStyle='#2a2b27';rr(g,40,520,W-80,900,40);g.fill();g.fillStyle='#0a120c';rr(g,90,580,W-180,700,30);g.fill();
  const sx=110,sy=600,sw=W-220,sh2=660;g.save();rr(g,sx,sy,sw,sh2,24);g.clip();g.fillStyle='#04100a';g.fillRect(sx,sy,sw,sh2);
  g.strokeStyle='rgba(60,160,90,.12)';g.lineWidth=1;for(let i=1;i<12;i++){g.beginPath();g.moveTo(sx+i*sw/12,sy);g.lineTo(sx+i*sw/12,sy+sh2);g.stroke()}for(let i=1;i<8;i++){g.beginPath();g.moveTo(sx,sy+i*sh2/8);g.lineTo(sx+sw,sy+i*sh2/8);g.stroke()}
  // la traza: barrido de izquierda a derecha; plana hasta T_BEAT, luego complejos sueltos e irregulares
  const beats=[T_BEAT,T_BEAT+1.35,T_BEAT+2.25,T_BEAT+2.95];const qrs=s=>{if(s<0||s>.42)return 0;if(s<.05)return .08*Math.sin(s/.05*Math.PI);if(s<.1)return 0;if(s<.12)return -.12*(s-.1)/.02;if(s<.15)return -.12+1.2*(s-.12)/.03;if(s<.19)return 1.08-1.45*(s-.15)/.04;if(s<.22)return -.37+.37*(s-.19)/.03;if(s<.3)return 0;return .18*Math.sin((s-.3)/.12*Math.PI)};
  const v=tt=>{let a=0;beats.forEach(b=>{a+=qrs(tt-b)});return a+.008*Math.sin(tt*31)};
  const sweep=3.2,base=sy+sh2*.52,amp=sh2*.34,head=(k%sweep)/sweep*sw;g.lineWidth=5;g.lineJoin='round';
  for(let pass=0;pass<2;pass++){g.strokeStyle=pass?'rgba(150,255,170,.95)':'rgba(60,255,120,.35)';g.lineWidth=pass?4:14;g.beginPath();let first=true;
    for(let px=0;px<sw;px+=3){const dx=head-px;const tt=t-(dx>=0?dx:dx+sw)/sw*sweep;if(dx<0&&dx>-40)continue;if(dx>=0&&dx<6){}const y=base-v(tt)*amp;if(first){g.moveTo(sx+px,y);first=false}else g.lineTo(sx+px,y)}g.stroke()}
  glowAt(g,sx+head,base-v(t)*amp,40,[120,255,150],.8);
  // números: FC, alarma de asistolia, tiempo de parada
  const hr=t<T_BEAT?'---':t<T_BEAT+1.35?'14':t<T_BEAT+2.3?'31':'38';g.fillStyle='#7dff9a';g.font='bold 150px VT';g.textAlign='right';g.fillText(hr,sx+sw-30,sy+150);g.font='48px VT';g.fillText('FC',sx+sw-30,sy+200);
  g.textAlign='left';g.font='52px VT';g.fillStyle='#7dff9a';g.fillText('II  x1',sx+24,sy+60);
  if(t<T_BEAT){if(Math.floor(k*2.5)%2===0){g.fillStyle='#ff5a4a';g.font='bold 70px VT';g.fillText('ASISTOLIA',sx+24,sy+sh2-40)}}
  else{g.fillStyle='#ffd04a';g.font='bold 60px VT';g.fillText('ACTIVIDAD ELÉCTRICA',sx+24,sy+sh2-40)}
  g.fillStyle='#7dff9a';g.font='44px VT';const pm=7*60+12+Math.floor(k);g.fillText(`PCR ${pad2(Math.floor(pm/60))}:${pad2(pm%60)}`,sx+24,sy+120);
  g.fillStyle='rgba(0,0,0,.18)';for(let y=sy;y<sy+sh2;y+=4)g.fillRect(sx,y,sw,1.5);
  const rf=g.createLinearGradient(sx,sy,sx+sw,sy+sh2);rf.addColorStop(0,'rgba(255,255,255,.07)');rf.addColorStop(.4,'rgba(255,255,255,0)');g.fillStyle=rf;g.fillRect(sx,sy,sw,sh2);g.restore();
  g.fillStyle='#bdbdb2';g.font='bold 30px Inter';g.textAlign='left';g.fillText('MONITOR 3 · BOX REANIMACIÓN',110,1340);g.fillStyle='#3d6';g.beginPath();g.arc(W-140,1330,9,0,7);g.fill();g.restore();
  // grano y viñeta de vídeo doméstico
  cctvPost(g,t,.08);SHOT={kind:'photo',label:'URGENCIAS · 03:01',sub:'REGISTRO DEL MONITOR',wt:t}}
function cctvPost(g,t,na){const fi=Math.floor(t*25);g.save();g.globalAlpha=na;g.globalCompositeOperation='overlay';g.drawImage(NZ9[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.restore();
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
// ---------- (3) foto forense del tórax: esternón hundido, costillas rotas, quemaduras de las palas y electrodos ----------
function chestTex(){return txc('chest',W,H,(x)=>{brushed(x,0,0,W,H,.92,3);
  // drenaje de la mesa
  for(let i=0;i<9;i++){x.fillStyle='rgba(30,30,32,.75)';x.beginPath();x.arc(60,180+i*190,12,0,7);x.fill();x.beginPath();x.arc(W-60,180+i*190,12,0,7);x.fill()}
  const sk=[184,168,154];x.save();x.translate(540,980);x.scale(.8,.8);x.translate(-540,-900);
  // cuello y barbilla (la cara queda fuera del encuadre, por respeto a la identificación)
  {const ng=x.createLinearGradient(400,0,680,0);ng.addColorStop(0,rgbm(sk,.6));ng.addColorStop(.5,rgbm(sk,1.02));ng.addColorStop(1,rgbm(sk,.6));x.fillStyle=ng;x.beginPath();x.moveTo(430,200);x.bezierCurveTo(420,60,410,-60,380,-160);x.bezierCurveTo(430,-250,650,-250,700,-160);x.bezierCurveTo(670,-60,660,60,650,200);x.closePath();x.fill();
    soft(x,540,-150,150,60,0,'rgba(60,40,45,.45)');x.fillStyle='rgba(30,22,20,.25)';for(let i=0;i<500;i++){const px=400+pr9(i,21)*280,py=-260+pr9(i,22)*120;x.fillRect(px,py,2,2)}
    x.strokeStyle='rgba(255,235,230,.25)';x.lineWidth=10;x.beginPath();x.moveTo(470,190);x.quadraticCurveTo(500,40,460,-120);x.moveTo(610,190);x.quadraticCurveTo(580,40,620,-120);x.stroke();soft(x,540,20,30,40,0,'rgba(255,240,235,.25)')}
  const torso=()=>{x.beginPath();x.moveTo(430,-20);x.lineTo(440,170);x.bezierCurveTo(330,230,170,250,120,330);x.bezierCurveTo(60,420,60,560,80,700);x.lineTo(70,1560);x.lineTo(230,1560);x.bezierCurveTo(225,1300,230,1150,250,1040);
    x.bezierCurveTo(270,1250,250,1400,245,1560);x.lineTo(835,1560);x.bezierCurveTo(830,1400,810,1250,830,1040);x.bezierCurveTo(850,1150,855,1300,850,1560);x.lineTo(1010,1560);x.lineTo(1000,700);x.bezierCurveTo(1020,560,1020,420,960,330);x.bezierCurveTo(910,250,750,230,640,170);x.lineTo(650,-20);x.closePath()};
  x.save();x.fillStyle='rgba(0,0,0,.35)';x.translate(14,18);torso();x.fill();x.restore();
  x.save();torso();x.clip();const g0=x.createRadialGradient(540,700,80,540,800,760);g0.addColorStop(0,rgbm(sk,1.1));g0.addColorStop(.7,rgbm(sk,.95));g0.addColorStop(1,rgbm([150,120,128],.85));x.fillStyle=g0;x.fillRect(0,0,W,H);
  skinTex(x,0,0,W,H,.3);
  // brazos a los lados (separación con el tronco) y vía en el antebrazo derecho (cinta y cánula)
  [[250,1040,245,1560],[830,1040,835,1560]].forEach(([a,b,c,d])=>{x.strokeStyle='rgba(70,50,55,.45)';x.lineWidth=10;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
  soft(x,160,1330,70,40,.1,'rgba(90,40,70,.55)');x.fillStyle='rgba(235,232,220,.95)';x.save();x.translate(160,1320);x.rotate(.05);x.fillRect(-55,-22,110,44);x.fillStyle='rgba(200,60,60,.6)';x.fillRect(-12,-8,24,16);x.restore();
  // clavículas, cuello y sombra lateral de las costillas
  [-1,1].forEach(sd=>{x.strokeStyle='rgba(255,240,235,.35)';x.lineWidth=18;x.beginPath();x.moveTo(540+sd*70,250);x.quadraticCurveTo(540+sd*220,215,540+sd*360,300);x.stroke();x.strokeStyle='rgba(80,55,60,.25)';x.lineWidth=12;x.beginPath();x.moveTo(540+sd*70,275);x.quadraticCurveTo(540+sd*220,245,540+sd*360,325);x.stroke();
    for(let i=0;i<7;i++){const y=420+i*95;x.strokeStyle='rgba(90,60,66,.16)';x.lineWidth=14;x.beginPath();x.moveTo(540+sd*120,y);x.quadraticCurveTo(540+sd*330,y+40,540+sd*440,y+150);x.stroke()}});
  // pezones
  [-1,1].forEach(sd=>{soft(x,540+sd*235,640,30,26,0,'rgba(120,80,78,.8)','rgba(120,80,78,0)');x.fillStyle='rgba(110,70,68,.9)';x.beginPath();x.arc(540+sd*235,640,9,0,7);x.fill()});
  // vello
  x.strokeStyle='rgba(40,28,24,.35)';x.lineWidth=2;for(let i=0;i<500;i++){const a=pr9(i,2)*Math.PI*2,r=Math.sqrt(pr9(i,3))*300;const px=540+Math.cos(a)*r*.9,py=760+Math.sin(a)*r*1.1;const an=Math.atan2(py-760,px-540)+.6;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(an)*12,py+Math.sin(an)*12);x.stroke()}
  // el hematoma de las compresiones, encima del esternón (morado en el centro, verdoso en el borde)
  splot(x,540,820,250,11,'rgba(130,120,60,.14)',40,.4);splot(x,540,820,205,12,'rgba(110,50,80,.3)',40,.4);splot(x,548,830,150,13,'rgba(80,25,55,.4)',36,.45);soft(x,540,840,120,170,0,'rgba(60,15,40,.5)');
  skinTex(x,300,560,480,560,.25,'multiply');
  // el esternón hundido: sombra alargada con los bordes iluminados (las costillas rotas se quedan de pie a los lados)
  soft(x,540,830,95,260,0,'rgba(40,10,25,.75)');[-1,1].forEach(sd=>{x.strokeStyle='rgba(255,225,225,.28)';x.lineWidth=14;x.beginPath();x.moveTo(540+sd*95,600);x.bezierCurveTo(540+sd*130,760,540+sd*130,920,540+sd*90,1080);x.stroke();
    for(let i=0;i<4;i++){const y=690+i*85;x.strokeStyle='rgba(255,230,230,.25)';x.lineWidth=8;x.beginPath();x.moveTo(540+sd*105,y);x.lineTo(540+sd*170,y+18+(pr9(i,sd)-.5)*16);x.stroke();x.fillStyle='rgba(60,10,30,.5)';x.beginPath();x.arc(540+sd*112,y+4,7,0,7);x.fill()}});
  x.strokeStyle='rgba(50,10,25,.6)';x.lineWidth=5;x.beginPath();x.moveTo(470,905);x.quadraticCurveTo(540,930,612,900);x.stroke();
  // rozaduras de la reanimación (piel levantada)
  for(let i=0;i<6;i++)splot(x,500+pr9(i,9)*90,760+pr9(i,10)*170,10+pr9(i,11)*10,30+i,'rgba(150,45,45,.42)',14,.6);
  // quemaduras de las palas del desfibrilador: rectángulos con el borde más oscuro y ampollas
  [[300,450,-.15],[800,1010,.35]].forEach(([px,py,a],j)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='rgba(160,80,64,.34)';rr(x,-130,-95,260,190,30);x.fill();x.strokeStyle='rgba(100,36,28,.5)';x.lineWidth=12;rr(x,-125,-90,250,180,28);x.stroke();
    for(let i=0;i<5;i++){x.fillStyle=`rgba(${200+pr9(i,j)*30|0},${150+pr9(i,j+1)*40|0},120,.3)`;x.beginPath();x.ellipse(-110+pr9(i,j+3)*220,-70+pr9(i,j+4)*140,8+pr9(i,j+5)*12,6+pr9(i,j+6)*8,0,0,7);x.fill()}x.restore()});
  // electrodos que se quedan puestos (no se retiran en un caso judicial)
  [[230,330],[850,330],[820,1240]].forEach(([px,py],j)=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(px+5,py+6,42,0,7);x.fill();x.fillStyle='#f1efe6';x.beginPath();x.arc(px,py,40,0,7);x.fill();x.strokeStyle='#d8d4c6';x.lineWidth=3;x.beginPath();x.arc(px,py,30,0,7);x.stroke();
    x.fillStyle='#8a8f95';x.beginPath();x.arc(px,py,12,0,7);x.fill();x.fillStyle='#c8ccd0';x.beginPath();x.arc(px-3,py-3,5,0,7);x.fill()});
  // la sábana a la altura de la cintura
  x.restore();x.fillStyle='#e9e7e0';x.beginPath();x.moveTo(-200,1500);for(let i=0;i<=20;i++)x.lineTo(-200+i*74,1500+18*Math.sin(i*1.7)+10*pr9(i,4));x.lineTo(1300,2400);x.lineTo(-200,2400);x.fill();for(let i=0;i<10;i++){x.strokeStyle='rgba(120,120,110,.25)';x.lineWidth=6;x.beginPath();x.moveTo(80+i*100,1520);x.quadraticCurveTo(120+i*100,1700,60+i*105,2300);x.stroke()}
  x.restore();ruler(x,600,1600,420,-.04);caseCard(x,70,1640,.03,['EXP. 97/1114','14-11-97  03:52','V. — CAJÓN 14','FOTO 3 · TÓRAX'])})}
function photoShot(g,t,src,o){const k=(t-o.t0)/(o.t1-o.t0),z=(o.base||1)*(1.04+(o.zoom||.08)*k),cx=o.cx??W/2,cy=o.cy??H/2;g.fillStyle='#000';g.fillRect(0,0,W,H);
  g.save();g.filter=o.filter||`blur(${o.blur??1.4}px) contrast(1.18) saturate(.82) sepia(.12) brightness(.98)`;g.translate(W/2,H/2);g.scale(z,z);g.rotate((o.rot||0)+.006*Math.sin(t*.7));g.translate(-cx,-cy);g.drawImage(src,0,0);g.restore();g.filter='none';
  // flash: centro quemado, caída a los bordes
  const fl=g.createRadialGradient(W*.5,H*.42,60,W*.5,H*.5,H*.75);fl.addColorStop(0,'rgba(255,250,240,.1)');fl.addColorStop(.6,'rgba(0,0,0,0)');fl.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=fl;g.fillRect(0,0,W,H);
  if(o.flashAt!=null&&t-o.flashAt<.18&&t>=o.flashAt){g.fillStyle=`rgba(255,255,255,${.9*(1-(t-o.flashAt)/.18)})`;g.fillRect(0,0,W,H)}
  g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgb(255,236,214)';g.fillRect(0,0,W,H);g.restore();cctvPost(g,t,.2);SHOT={kind:'photo',label:o.label,sub:o.sub,wt:t}}
// ---------- (7) las yemas: sin uñas, en carne viva ----------
function finger(x,b,t,w0,w1,sk){const dx=t[0]-b[0],dy=t[1]-b[1],L=Math.hypot(dx,dy),a=Math.atan2(dy,dx);x.save();x.translate(b[0],b[1]);x.rotate(a);
  const g=x.createLinearGradient(0,-w0/2,0,w0/2);g.addColorStop(0,rgbm(sk,.62));g.addColorStop(.3,rgbm(sk,1.0));g.addColorStop(.55,rgbm(sk,1.08));g.addColorStop(1,rgbm(sk,.55));x.fillStyle=g;
  x.beginPath();x.moveTo(0,-w0/2);x.bezierCurveTo(L*.5,-w0/2,L*.8,-w1/2,L-w1/2,-w1/2);x.arc(L-w1/2,0,w1/2,-Math.PI/2,Math.PI/2);x.bezierCurveTo(L*.8,w1/2,L*.5,w0/2,0,w0/2);x.closePath();x.fill();
  // pliegues de los nudillos
  [.38,.68].forEach((f,i)=>{const ww=lerp(w0,w1,f)*.42;x.strokeStyle='rgba(70,55,60,.45)';x.lineWidth=2.4;for(let j=0;j<3;j++){x.beginPath();x.moveTo(L*f+j*5-6,-ww);x.quadraticCurveTo(L*f+j*5+3,0,L*f+j*5-6,ww);x.stroke()}soft(x,L*f,0,ww*1.3,ww*.9,0,'rgba(255,245,240,.18)')});
  x.restore();return {L,a}}
function handTex(){return txc('hand',W,H,(x)=>{brushed(x,0,0,W,H,.84,5);for(let i=0;i<46;i++)splot(x,pr9(i,1)*W,pr9(i,2)*H,5+pr9(i,3)*16,i,'rgba(80,16,14,.38)',10,.5);
  const sk=[178,166,160],cx=560,cy=1230;
  // sombra de contacto
  x.save();x.filter='blur(18px)';x.fillStyle='rgba(0,0,0,.42)';x.beginPath();x.ellipse(cx+30,cy+120,260,520,-.05,0,7);x.fill();x.restore();
  // antebrazo y dorso
  const dg=x.createLinearGradient(cx-260,0,cx+260,0);dg.addColorStop(0,rgbm(sk,.6));dg.addColorStop(.35,rgbm(sk,1.02));dg.addColorStop(.65,rgbm(sk,1.06));dg.addColorStop(1,rgbm(sk,.58));x.fillStyle=dg;
  x.beginPath();x.moveTo(cx-150,H+20);x.bezierCurveTo(cx-170,cy+500,cx-190,cy+250,cx-215,cy+60);x.bezierCurveTo(cx-240,cy-120,cx-200,cy-260,cx-150,cy-300);x.lineTo(cx+175,cy-265);x.bezierCurveTo(cx+215,cy-150,cx+225,cy+60,cx+200,cy+260);x.bezierCurveTo(cx+190,cy+450,cx+175,cy+560,cx+170,H+20);x.closePath();x.fill();
  // tendones y venas del dorso
  [[-118,-280],[-28,-300],[62,-285],[148,-245]].forEach(([dx,dy])=>{x.strokeStyle='rgba(255,245,240,.16)';x.lineWidth=12;x.beginPath();x.moveTo(cx+dx,cy+dy);x.quadraticCurveTo(cx+dx*.6,cy+60,cx+dx*.35,cy+330);x.stroke()});
  x.strokeStyle='rgba(80,96,130,.32)';x.lineWidth=9;x.beginPath();x.moveTo(cx-40,cy+700);x.bezierCurveTo(cx-60,cy+400,cx+10,cy+150,cx-20,cy-120);x.moveTo(cx-40,cy+100);x.bezierCurveTo(cx+40,cy-20,cx+90,cy-100,cx+70,cy-200);x.stroke();
  // nudillos
  [[-118,-280],[-28,-300],[62,-285],[148,-245]].forEach(([dx,dy])=>soft(x,cx+dx,cy+dy,42,30,0,'rgba(255,240,236,.28)'));
  // dedos (índice, corazón, anular, meñique) y pulgar; en cada punta, el lecho de la uña en carne viva
  const F=[[[-118,-280],[-160,-700],66,54],[[-28,-300],[-34,-770],68,56],[[62,-285],[92,-725],64,52],[[148,-245],[205,-590],56,46],[[-205,-40],[-340,-330],74,60]];
  F.forEach(([b0,t0,w0,w1],i)=>{const b=[cx+b0[0],cy+b0[1]],t=[cx+t0[0],cy+t0[1]],r=finger(x,b,t,w0,w1,sk);x.save();x.translate(b[0],b[1]);x.rotate(r.a);const L=r.L,nx=L-w1*.95;
    // el lecho: carne viva, brillante, con el borde de la cutícula arrancado y costra oscura alrededor
    x.fillStyle='rgba(40,6,8,.9)';rr(x,nx-w1*.62,-w1*.44,w1*1.22,w1*.88,w1*.36);x.fill();
    const ng=x.createRadialGradient(nx,0,2,nx,0,w1*.55);ng.addColorStop(0,'rgba(222,70,72,.98)');ng.addColorStop(.6,'rgba(160,22,28,.98)');ng.addColorStop(1,'rgba(90,10,14,.98)');x.fillStyle=ng;rr(x,nx-w1*.52,-w1*.36,w1*1.02,w1*.72,w1*.3);x.fill();
    for(let j=0;j<9;j++){x.fillStyle=`rgba(60,6,8,${.5+pr9(j,i)*.4})`;x.beginPath();x.arc(nx-w1*.55+pr9(j,i+1)*w1*1.05,(pr9(j,i+2)>.5?-1:1)*w1*(.36+pr9(j,i+3)*.08),3+pr9(j,i+4)*5,0,7);x.fill()}
    x.fillStyle='rgba(255,230,230,.75)';for(let j=0;j<4;j++){x.beginPath();x.ellipse(nx-w1*.3+pr9(j,i+5)*w1*.6,-w1*.12+pr9(j,i+6)*w1*.24,3,1.6,0,0,7);x.fill()}
    // un trozo de uña que se quedó en un lado (en dos dedos)
    if(i===1||i===3){x.fillStyle='rgba(232,220,205,.92)';x.beginPath();x.moveTo(nx-w1*.4,-w1*.36);x.lineTo(nx+w1*.25,-w1*.38);x.lineTo(nx+w1*.1,-w1*.24);x.lineTo(nx-w1*.35,-w1*.22);x.closePath();x.fill()}
    // sangre seca que ha corrido hacia los nudillos
    x.strokeStyle='rgba(84,12,12,.7)';x.lineCap='round';for(let j=0;j<3;j++){const yy=(pr9(j,i+7)-.5)*w1*.6;x.lineWidth=3+pr9(j,i+8)*5;x.beginPath();x.moveTo(nx-w1*.5,yy);x.quadraticCurveTo(nx-w1*1.4,yy+(pr9(j,i+9)-.5)*10,nx-w1*(1.6+pr9(j,i+10)*2.2),yy*1.2);x.stroke()}
    x.restore()});
  skinTex(x,cx-420,cy-820,840,1500,.2);
  ruler(x,90,1690,520,-.02);caseCard(x,700,1730,-.04,['EXP. 97/1114','MANO DCHA.','FOTO 7'])})}
// ---------- (7b) la puerta del 14 por dentro: arañazos con sangre y una uña clavada en la goma ----------
function scratchTex(){return txc('scr',W,H,(x)=>{brushed(x,0,0,W,H,.8,9);
  // goma de la junta a la izquierda
  const gg=x.createLinearGradient(0,0,150,0);gg.addColorStop(0,'#0c0c0d');gg.addColorStop(.6,'#2a2a2c');gg.addColorStop(1,'#111');x.fillStyle=gg;x.fillRect(0,0,150,H);x.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<4;i++)x.fillRect(30+i*28,0,6,H);
  // arañazos: grupos de 4 surcos curvos (las uñas abren el acero y dejan la sangre dentro); de los de arriba, casi limpios, a los de abajo, cargados
  for(let gI=0;gI<14;gI++){const bx=220+pr9(gI,4)*700,by=100+pr9(gI,5)*1250,len=190+pr9(gI,6)*330,ang=-.55+pr9(gI,7)*1.1,dry=.35+pr9(gI,8)*.6,cu=(pr9(gI,9)-.5)*.5;
    for(let f=0;f<4;f++){const sp=26+pr9(gI,10)*10,ox=bx+f*sp*Math.cos(ang),oy=by+f*sp*Math.sin(ang)*.4+(f===0||f===3?18:0);const ex=ox+Math.sin(ang+cu)*len*.35,ey=oy+len,mx=ox+Math.sin(ang)*len*.25+cu*60,my=oy+len*.5;
      x.lineCap='round';x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.moveTo(ox+2,oy);x.quadraticCurveTo(mx+2,my,ex+2,ey);x.stroke();
      x.strokeStyle='rgba(40,40,44,.5)';x.lineWidth=1.6;x.beginPath();x.moveTo(ox-2,oy);x.quadraticCurveTo(mx-2,my,ex-2,ey);x.stroke();
      const bl=dry*(1-f*.12)*(gI%3===0?.35:1);x.strokeStyle=`rgba(${105+40*pr9(f,gI)|0},${10+12*pr9(f+3,gI)|0},12,${bl})`;x.lineWidth=5+pr9(gI*5+f,1)*7;x.beginPath();x.moveTo(ox,oy);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();
      splot(x,ex,ey,8+pr9(f,gI+2)*6,gI*7+f,`rgba(100,10,10,${bl})`,10,.5);
      if(pr9(f,gI+4)>.55){x.strokeStyle=`rgba(96,10,10,${bl*.8})`;x.lineWidth=3.5;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+3,ey+50+pr9(f,gI+5)*120);x.stroke()}}}
  // la uña arrancada, clavada en la goma, con la raíz ensangrentada
  x.save();x.translate(118,880);x.rotate(.5);x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(6,8,34,46,0,0,7);x.fill();const ng=x.createLinearGradient(-30,0,30,0);ng.addColorStop(0,'rgba(220,205,190,.95)');ng.addColorStop(.5,'rgba(245,235,222,.98)');ng.addColorStop(1,'rgba(200,185,170,.95)');
  x.fillStyle=ng;x.beginPath();x.moveTo(-30,-40);x.quadraticCurveTo(0,-56,30,-40);x.lineTo(28,34);x.quadraticCurveTo(0,44,-28,34);x.closePath();x.fill();x.fillStyle='rgba(140,20,20,.9)';x.beginPath();x.moveTo(-28,22);x.quadraticCurveTo(0,30,28,22);x.lineTo(28,36);x.quadraticCurveTo(0,52,-28,36);x.fill();
  splot(x,0,44,14,3,'rgba(110,10,10,.9)',12,.6);x.strokeStyle='rgba(150,130,120,.5)';x.lineWidth=2;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*10,-44);x.lineTo(i*9,30);x.stroke()}x.restore();
  // testigo amarillo y regla
  x.save();x.translate(820,1530);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(10,14,150,150);x.fillStyle='#f2c400';x.beginPath();x.moveTo(0,160);x.lineTo(75,0);x.lineTo(150,160);x.closePath();x.fill();x.fillStyle='#111';x.font='bold 90px Inter';x.textAlign='center';x.fillText('7',75,140);x.restore();
  ruler(x,240,1640,520,.01)})}
// ---------- (13) zoom IR al costado: el volet costal que se hunde al respirar (respiración paradójica) ----------
function ribsIR(g,t){const x=ph,k=t;x.fillStyle='#161616';x.fillRect(0,0,W,H);const br=Math.sin(t*2.6),cx=600,cy=980;
  x.save();x.translate(cx,cy);x.rotate(.06);x.translate(-cx,-cy);
  // costado y espalda del tronco (pálido en IR), el brazo colgando delante
  const g0=x.createLinearGradient(150,0,1000,0);g0.addColorStop(0,'#5c5c5c');g0.addColorStop(.35,'#d8d8d8');g0.addColorStop(.75,'#bdbdbd');g0.addColorStop(1,'#444');
  x.fillStyle=g0;x.beginPath();x.moveTo(220,-50);x.bezierCurveTo(160,500,170,1200,240,2000);x.lineTo(1040,2000);x.bezierCurveTo(1010,1300,990,600,960,-50);x.closePath();x.fill();skinTex(x,0,0,W,H,.35);
  // costillas: crestas blandas bajo la piel que bajan en diagonal hacia delante; tres rotas (el volet) se hunden al inspirar
  x.save();x.filter='blur(9px)';for(let i=0;i<9;i++){const y=300+i*165+i*i*3,fl=i>=3&&i<=5,d=fl?-br*30:br*5;
    x.strokeStyle='rgba(255,255,255,.42)';x.lineWidth=34-i;x.beginPath();x.moveTo(230,y-60);x.bezierCurveTo(420,y-10+d*.5,640,y+70+d,980,y+150);x.stroke();
    x.strokeStyle='rgba(0,0,0,.42)';x.lineWidth=30-i;x.beginPath();x.moveTo(230,y+20);x.bezierCurveTo(420,y+75+d*.5,640,y+150+d,980,y+235);x.stroke()}x.restore();
  // la zona rota: piel que se hunde y la punta de una costilla que levanta la piel
  soft(x,600,1080,210+br*30,250,.3,`rgba(0,0,0,${.4+.25*Math.max(0,br)})`);soft(x,520,980-br*18,60,30,.5,`rgba(255,255,255,${.35+.2*Math.max(0,-br)})`);
  soft(x,700,900,190,150,0,'rgba(10,10,10,.35)');soft(x,430,1350,140,110,0,'rgba(10,10,10,.3)');
  x.save();x.filter='blur(4px)';x.strokeStyle='rgba(40,40,40,.4)';x.lineWidth=7;x.beginPath();x.moveTo(820,300);x.bezierCurveTo(780,700,860,1000,800,1500);x.stroke();x.restore();
  // brazo delante (borde izquierdo), algo desenfocado
  x.save();x.filter='blur(6px)';const ga=x.createLinearGradient(0,0,260,0);ga.addColorStop(0,'#2a2a2a');ga.addColorStop(.6,'#e8e8e8');ga.addColorStop(1,'#555');x.fillStyle=ga;x.beginPath();x.moveTo(-40,-50);x.bezierCurveTo(140,600,120,1300,60,2000);x.lineTo(-200,2000);x.lineTo(-200,-50);x.fill();x.restore();x.restore();
  pixZoom(g,t,2.4,'ir');SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:true,zoom:3.6,wt:t}}
// el zoom digital del grabador: baja resolución, bloques y luego el procesado de cámara
const [PX9b,px9b]=OFF(135,240);
function pixZoom(g,t,res,mode){px9b.imageSmoothingEnabled=true;px9b.filter='blur(1px)';px9b.drawImage(PH,0,0,135,240);px9b.filter='none';const x2=rc9;x2.save();x2.imageSmoothingEnabled=true;x2.drawImage(PX9b,0,0,W,H);x2.restore();
  x2.save();x2.imageSmoothingEnabled=false;x2.globalAlpha=.35;x2.drawImage(PX9b,0,0,W,H);x2.restore();x2.save();x2.filter=`blur(${res+3}px)`;x2.globalAlpha=.3;x2.drawImage(PH,0,0);x2.restore();cctv(g,RC9,t,mode,{soft:1.4})}
// ---------- (6) zoom a la cara en la bandeja: gris, frío, con los ojos abiertos ----------
function faceZoom(g,t,k){const x=ph;brushed(x,0,0,W,H,.7,2);
  // la sábana bajada hasta el pecho
  x.fillStyle='#d9d6cc';x.beginPath();x.moveTo(0,1500);x.quadraticCurveTo(540,1420,W,1490);x.lineTo(W,H);x.lineTo(0,H);x.fill();
  // cuello y hombros
  const sk=[170,162,160];x.fillStyle=rgbm(sk,.85);x.beginPath();x.moveTo(380,1200);x.lineTo(700,1200);x.bezierCurveTo(760,1350,960,1400,1080,1450);x.lineTo(1080,1560);x.lineTo(0,1560);x.lineTo(0,1450);x.bezierCurveTo(120,1400,320,1350,380,1200);x.fill();skinTex(x,0,1150,W,450,.25);
  [[300,1480],[790,1480]].forEach(([px,py])=>{x.fillStyle='#efede4';x.beginPath();x.arc(px,py,36,0,7);x.fill();x.fillStyle='#8a8f95';x.beginPath();x.arc(px,py,11,0,7);x.fill()});
  x.save();x.translate(560,880);x.rotate(.22);x.scale(1,.9);paintFace(x,0,0,640,{eyes:'cloudy',mouth:.6,look:-.25});x.restore();soft(x,540,900,560,640,0,'rgba(0,0,0,0)','rgba(0,0,0,.4)');
  pixZoom(g,t,1.6,'lit');SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:false,zoom:4.0,wt:t}}
// ---------- (14) la cabeza vuelta del revés: espalda hacia nosotros, la cara mirando a cámara ----------
function neckIR(g,t){const x=ph;x.fillStyle='#101010';x.fillRect(0,0,W,H);const cr=t-T_CRACK,sn=cr>0?Math.exp(-cr*7)*Math.sin(cr*60)*10:0,tw=(t<T_CRACK?.9:1)+(cr>0?0:0);
  // hombros y espalda (omóplatos y la columna), en IR
  const g0=x.createRadialGradient(540,1500,100,540,1500,700);g0.addColorStop(0,'#d6d6d6');g0.addColorStop(1,'#4a4a4a');x.fillStyle=g0;x.beginPath();x.moveTo(-40,1950);x.bezierCurveTo(-20,1400,180,1180,420,1130);x.lineTo(660,1130);x.bezierCurveTo(900,1180,1100,1400,1120,1950);x.closePath();x.fill();
  skinTex(x,0,1100,W,850,.3);[-1,1].forEach(sd=>{soft(x,540+sd*250,1500,170,240,sd*.3,'rgba(255,255,255,.35)');soft(x,540+sd*330,1560,90,250,sd*.2,'rgba(0,0,0,.3)')});
  for(let i=0;i<8;i++){soft(x,540,1250+i*85,22,18,0,'rgba(255,255,255,.4)');soft(x,540,1290+i*85,16,12,0,'rgba(0,0,0,.35)')}
  // el cuello retorcido: pliegues en espiral, la nuez y los tendones girados
  x.save();x.translate(540+sn,0);const ng=x.createLinearGradient(-190,0,190,0);ng.addColorStop(0,'#3e3e3e');ng.addColorStop(.5,'#cfcfcf');ng.addColorStop(1,'#353535');x.fillStyle=ng;x.beginPath();x.moveTo(-160,1180);x.bezierCurveTo(-190,1050,-175,950,-150,860);x.lineTo(150,860);x.bezierCurveTo(175,950,190,1050,160,1180);x.closePath();x.fill();
  x.save();x.filter='blur(5px)';for(let i=0;i<5;i++){const y=900+i*58;x.strokeStyle=`rgba(0,0,0,${.45+.2*tw})`;x.lineWidth=16-i;x.beginPath();x.moveTo(-170,y+70*tw);x.bezierCurveTo(-70,y-25,70,y+85*tw,175,y-5);x.stroke();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=10;x.beginPath();x.moveTo(-165,y+86*tw);x.bezierCurveTo(-65,y-9,75,y+101*tw,170,y+11);x.stroke()}x.restore();
  x.save();x.filter='blur(3px)';x.strokeStyle='rgba(20,20,20,.55)';x.lineWidth=18;x.beginPath();x.moveTo(-120,870);x.bezierCurveTo(-40,960,60,1040,110,1170);x.stroke();x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=10;x.beginPath();x.moveTo(-96,870);x.bezierCurveTo(-16,960,84,1040,134,1170);x.stroke();x.restore();
  soft(x,-30,1010,40,26,.6,'rgba(255,255,255,.4)');x.restore();
  // la cara (girada ~172°), con el brillo de los ojos del infrarrojo
  x.save();x.translate(540+sn*1.4,600);x.rotate(.08+(cr>0?Math.exp(-cr*6)*.05:0));paintFace(x,0,0,620,{ir:true,eyes:'shine',mouth:.75});x.restore();soft(x,540,600,520,560,0,'rgba(0,0,0,0)','rgba(0,0,0,.35)');
  pixZoom(g,t,1.4,'ir');SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:true,zoom:5.0,wt:t}}
