// ================== PLANOS DE INSERTO: monitor, cámara con la cinta, cara de Lía ==================
// punto de la imagen infrarroja (coordenadas del recorte 4:3) donde está algo del cuarto
function irPt(x,y,z){const K=cam3(IRCAM),p=K.P(x,y,z);return p?[p[0],p[1]-(VPH-405)]:[540,405]}
const entHead=t=>{const st=evalChar(ENT,t),hw=headW(st,ENTC);return irPt(hw[0],hw[1],st.z)};
const entBody=t=>{const st=evalChar(ENT,t);return irPt(st.x,1.2,st.z)};
const hookEye=t=>t>T_STAND&&t<T_STAND+1.4?Math.max(0,Math.sin((t-T_STAND)/1.4*Math.PI))*(Math.sin(t*37)>-.5?1:.2):0;
function handsOnMon(g,cx,cy,s,lit){g.save();const sk=(k)=>rgbm(SKIN,k*lit);
  [-1,1].forEach(d=>{g.fillStyle=sk(.5);g.beginPath();g.ellipse(cx+d*272*s,cy+215*s,28*s,84*s,d*.05,0,7);g.fill();   // dedos que abrazan el lateral
    g.fillStyle=sk(.74);g.beginPath();g.ellipse(cx+d*236*s,cy+130*s,30*s,18*s,d*.45,0,7);g.fill();                  // el pulgar sobre el borde del cuerpo
    g.strokeStyle=sk(.36);g.lineWidth=2.5*s;for(let i=0;i<3;i++){g.beginPath();g.moveTo(cx+d*250*s,cy+(170+i*36)*s);g.lineTo(cx+d*292*s,cy+(176+i*36)*s);g.stroke()}});g.restore()}
function monitorShot(g,t,ks,o={}){const k=ease(clamp(ks/(o.dur||5)));
  g.fillStyle=o.bgc||'#040505';g.fillRect(0,0,W,H);
  const s=lerp(o.s0||2,o.s1??o.s0??2,k),scy=lerp(o.cy0??930,o.cy1??o.cy0??930,k),scx=lerp(o.cx0??540,o.cx1??o.cx0??540,k),rot=lerp(o.rot0||0,o.rot1??o.rot0??0,k);
  const sh=o.shake||0,jx=Math.sin(t*43)*sh,jy=Math.sin(t*37+1)*sh;
  const fz=lerp(o.fz0||1,o.fz1??o.fz0??1,k),foc=o.focus?o.focus(t,k):[540,405];
  const feed=irFeed(t,{zoom:fz,fx:foc[0],fy:foc[1],eyeshine:o.eyeshine?o.eyeshine(t):0});
  const lit=o.lit??1,bx=scx+jx,by=scy+140*s+jy;
  if(o.bg==='table'){const tb=g.createLinearGradient(0,by+260*s,0,H);tb.addColorStop(0,'#2a1c12');tb.addColorStop(1,'#0c0806');g.fillStyle=tb;g.fillRect(0,by+300*s,W,H);}
  if(o.glowBg){g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(bx,by-140*s,60,bx,by-140*s,900);gg.addColorStop(0,`rgba(90,255,140,${.18*o.glowBg})`);gg.addColorStop(1,'rgba(90,255,140,0)');g.fillStyle=gg;g.fillRect(0,0,W,H);g.restore()}
  drawMon(g,bx,by,s,{feed,lvl:monLevel(t),glow:o.glow??1,rot,lit});
  if(o.hands)handsOnMon(g,bx,by,s,lit);
  if(o.over)o.over(g,t,ks,{bx,by,s})}

// ----- la cámara de la pared vista de frente: anillo de LED infrarrojos y las tiras de cinta -----
function camClose(g,t,ks,o={}){const cx=540,cy=900;
  const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#cdb79c');wg.addColorStop(1,'#a8927a');g.fillStyle=wg;g.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){g.fillStyle=`rgba(0,0,0,${.02+.03*hash(i)})`;g.fillRect(hash(i*3.3)*W,0,1+hash(i*7)*3,H)}
  // sombra y carcasa
  g.save();g.fillStyle='rgba(30,20,12,.4)';g.filter='blur(18px)';g.beginPath();g.ellipse(cx+30,cy+40,360,300,0,0,7);g.fill();g.restore();
  const hg=g.createLinearGradient(cx-330,cy-280,cx+330,cy+280);hg.addColorStop(0,'#fbfbf7');hg.addColorStop(1,'#cfd0ca');g.fillStyle=hg;rr(g,cx-340,cy-290,680,580,150);g.fill();g.strokeStyle='rgba(60,60,55,.35)';g.lineWidth=5;g.stroke();
  g.fillStyle='#16171a';g.beginPath();g.ellipse(cx,cy,300,252,0,0,7);g.fill();
  // lente
  const lg=g.createRadialGradient(cx-30,cy-30,10,cx,cy,125);lg.addColorStop(0,'#2b3a54');lg.addColorStop(.5,'#0c1220');lg.addColorStop(1,'#04060a');g.fillStyle=lg;g.beginPath();g.arc(cx,cy,125,0,7);g.fill();g.strokeStyle='#3a3d44';g.lineWidth=12;g.stroke();
  g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(cx-42,cy-46,34,20,-.6,0,7);g.fill();
  // LED infrarrojos
  const LEDS=[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,R=215;return [cx+Math.cos(a)*R*1.12,cy+Math.sin(a)*R*.94,a]});
  const done=i=>{const sts=[[5,6,7],[3,4],[0,1,2]];return sts.some((S,j)=>S.includes(i)&&t>=stripAt[j]+.35)};
  LEDS.forEach(([x,y],i)=>{const cov=done(i);g.fillStyle='#2a0707';g.beginPath();g.arc(x,y,30,0,7);g.fill();g.fillStyle=cov?'#050505':'#5a0c0c';g.beginPath();g.arc(x,y,21,0,7);g.fill();
    if(!cov){const pw=.55+.25*Math.sin(t*5+i);glowAt(g,x,y,95,[255,40,30],.5*pw*IRPOW(t))}});
  // tiras de cinta negra (cada una cubre un grupo de LED); la mano las alisa de un extremo al otro
  const strips=[[5,6,7,-1],[3,4,0,1],[0,1,2,1]];
  [[5,6,7],[3,4],[0,1,2]].forEach((S,j)=>{const pts=S.map(i=>LEDS[i]),a=pts[0],b=pts[pts.length-1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],ang=Math.atan2(dy,dx),len=Math.hypot(dx,dy)+210;
    const p=clamp((t-stripAt[j])/.35);if(p<=0)return;const q=ease(p);g.save();g.translate(mx,my);g.rotate(ang);
    g.fillStyle='#0b0b0d';g.beginPath();g.moveTo(-len/2,-62);g.lineTo(-len/2+len*q,-62);g.lineTo(-len/2+len*q,62);g.lineTo(-len/2,62);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=3;g.beginPath();g.moveTo(-len/2,-58);g.lineTo(-len/2+len*q,-58);g.stroke();g.strokeStyle='rgba(255,255,255,.05)';g.beginPath();g.moveTo(-len/2,52);g.lineTo(-len/2+len*q,52);g.stroke();
    // borde ondulado al principio
    g.fillStyle='#0b0b0d';for(let u=-60;u<60;u+=20){g.beginPath();g.arc(-len/2,u+10,10,0,7);g.fill()}
    g.restore();
    // la mano que presiona la tira: avanza con su extremo, luego se retira
    const act=t>=stripAt[j]-.35&&t<stripAt[j]+.8;if(act){const hx=lerp(0,len,q)-len/2,ux=Math.cos(ang),uy=Math.sin(ang),px=mx+ux*hx+Math.sin(t*50)*1.5,py=my+uy*hx;const out=clamp((t-stripAt[j]-.4)/.4),inn=clamp((t-(stripAt[j]-.35))/.35);const off=(1-ease(inn))*420+ease(out)*420;
      g.save();g.translate(px+off*.7,py+off*.7);const th=Math.PI*.75;g.rotate(th);
      // dedos: pulgar e índice-corazón apoyados sobre la cinta
      capsule(g,0,-18,-140,-26,50,rgbm(SKIN,.7),rgbm(SKIN,.95));capsule(g,0,12,-150,18,48,rgbm(SKIN,.7),rgbm(SKIN,.95));capsule(g,10,40,-120,62,44,rgbm(SKIN,.6),rgbm(SKIN,.88));
      g.fillStyle=rgbm(SKIN,.68);g.beginPath();g.ellipse(-210,10,90,64,0,0,7);g.fill();g.restore()}});
  g.save();g.globalCompositeOperation='multiply';const vg=g.createRadialGradient(cx,cy,300,cx,cy,1100);vg.addColorStop(0,'rgba(255,255,255,1)');vg.addColorStop(1,'rgba(90,80,70,1)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}

// ----- Lía: cara en primer plano, ojos abiertos, sonríe a algo por encima del hombro de su padre -----
function babyFaceShot(g,t,ks,o={}){const kk=ks;const bg=g.createRadialGradient(780,380,60,540,960,1300);bg.addColorStop(0,'#1c2a30');bg.addColorStop(1,'#050607');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const bob=Math.sin(t*1.7)*6,cx=500,cy=900+bob,R=330;
  const eyeK=ease(clamp((t-(LT(17)+.05))/.28));            // abre los ojos de golpe con el golpe de sonido
  const smk=ease(clamp((t-(LT(17)+1.5))/1.8));            // la sonrisa se abre despacio
  const gz=[34,-40];                                       // mira hacia arriba y a la derecha (por encima del hombro)
  // manta de abajo
  const bl=g.createLinearGradient(0,1150,0,1920);bl.addColorStop(0,'#cfd0d8');bl.addColorStop(1,'#6a6c78');g.fillStyle=bl;g.beginPath();g.moveTo(-50,1250);g.quadraticCurveTo(300,1150,cx,1180);g.quadraticCurveTo(800,1160,1130,1280);g.lineTo(1130,1960);g.lineTo(-50,1960);g.fill();
  g.strokeStyle='rgba(90,100,130,.45)';g.lineWidth=5;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-30,1330+i*80);g.quadraticCurveTo(500,1290+i*80,1100,1350+i*80);g.stroke()}
  // cabeza
  const hg=g.createRadialGradient(cx-60,cy-90,40,cx,cy,R*1.15);hg.addColorStop(0,'#e2c4ac');hg.addColorStop(.7,'#c8a088');hg.addColorStop(1,'#7a5848');g.fillStyle=hg;g.beginPath();g.ellipse(cx,cy,R,R*1.04,0,0,7);g.fill();
  [-1,1].forEach(d=>{g.fillStyle='#d9a888';g.beginPath();g.ellipse(cx+d*(R+4),cy+20,34,58,d*.1,0,7);g.fill()});
  // gorrito de punto
  g.fillStyle='#b9c9dc';g.beginPath();g.moveTo(cx-R*1.01,cy-40);g.quadraticCurveTo(cx-R*.9,cy-R*1.25,cx,cy-R*1.28);g.quadraticCurveTo(cx+R*.9,cy-R*1.25,cx+R*1.01,cy-40);g.quadraticCurveTo(cx+R*.5,cy-150,cx,cy-165);g.quadraticCurveTo(cx-R*.5,cy-150,cx-R*1.01,cy-40);g.fill();
  g.strokeStyle='rgba(70,90,120,.35)';g.lineWidth=4;for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(cx+i*54,cy-R*1.26+Math.abs(i)*12);g.quadraticCurveTo(cx+i*56,cy-200,cx+i*50,cy-165+Math.abs(i)*3);g.stroke()}
  g.fillStyle='#dfe6ef';g.beginPath();g.arc(cx,cy-R*1.3,34,0,7);g.fill();
  // mejillas y ojos
  g.fillStyle='rgba(230,120,110,.28)';[-1,1].forEach(d=>{g.beginPath();g.ellipse(cx+d*200,cy+130,70,50,0,0,7);g.fill()});
  [-1,1].forEach(d=>{const ex=cx+d*128,ey=cy-20,op=eyeK;g.save();g.beginPath();g.ellipse(ex,ey,66,Math.max(3,50*op),0,0,7);g.clip();g.fillStyle='#f4f4f0';g.fillRect(ex-70,ey-60,140,120);
    const ix=ex+gz[0]*eyeK*.9,iy=ey+gz[1]*eyeK*.9;const ig=g.createRadialGradient(ix,iy,4,ix,iy,40);ig.addColorStop(0,'#1a0f0a');ig.addColorStop(.55,'#2c1b12');ig.addColorStop(1,'#5a3a24');g.fillStyle=ig;g.beginPath();g.arc(ix,iy,38,0,7);g.fill();g.fillStyle='#050302';g.beginPath();g.arc(ix,iy,22+8*smk,0,7);g.fill();
    // brillos y el reflejo de algo alto y pálido de pie detrás del padre (crece a medida que sonríe)
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(ix-12,iy-14,7,0,7);g.fill();
    const rf=.25+.75*smk;g.fillStyle=`rgba(225,240,230,${.55*rf})`;g.beginPath();g.roundRect(ix+4,iy-16,8,34*rf,3);g.fill();g.beginPath();g.arc(ix+8,iy-20*rf+2,6,0,7);g.fill();
    g.restore();g.strokeStyle='rgba(120,70,50,.55)';g.lineWidth=5;g.beginPath();g.ellipse(ex,ey,66,Math.max(3,50*op),0,Math.PI,Math.PI*2);g.stroke()});
  g.strokeStyle='rgba(120,70,50,.4)';g.lineWidth=6;[-1,1].forEach(d=>{g.beginPath();g.moveTo(cx+d*70,cy-120);g.quadraticCurveTo(cx+d*140,cy-150-eyeK*18,cx+d*205,cy-110);g.stroke()});
  // nariz y boca: sonrisa que se abre
  g.fillStyle='rgba(170,100,80,.5)';g.beginPath();g.ellipse(cx,cy+78,26,18,0,0,7);g.fill();
  const my=cy+205,mw=70+90*smk;g.fillStyle=`rgba(70,20,24,${.85*smk})`;g.beginPath();g.moveTo(cx-mw,my-10*smk);g.quadraticCurveTo(cx,my+30+70*smk,cx+mw,my-10*smk);g.quadraticCurveTo(cx,my+10+8*smk,cx-mw,my-10*smk);g.fill();
  g.strokeStyle='rgba(150,70,70,.85)';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(cx-mw,my-10*smk);g.quadraticCurveTo(cx,my+16+60*smk,cx+mw,my-10*smk);g.stroke();
  // hombro de su padre, borroso, en primer plano (lleva puesta la sudadera gris azulada)
  g.save();g.filter='blur(7px)';const sg=g.createLinearGradient(700,1200,1080,1900);sg.addColorStop(0,'#3a3e4c');sg.addColorStop(1,'#14161c');g.fillStyle=sg;g.beginPath();g.moveTo(1100,1050);g.quadraticCurveTo(840,1120,760,1330);g.quadraticCurveTo(700,1560,820,1960);g.lineTo(1140,1960);g.closePath();g.fill();g.restore();
  // algo alto y pálido, desenfocado, muy por encima del hombro de su padre: se hace visible solo al final
  const pk=ease(clamp((t-(LT(17)+1.9))/2.2));if(pk>0){g.save();g.filter='blur(14px)';g.globalAlpha=.55*pk;const pg=g.createLinearGradient(0,60,0,820);pg.addColorStop(0,'#dfe8e2');pg.addColorStop(1,'rgba(223,232,226,0)');g.fillStyle=pg;g.beginPath();g.ellipse(930,230,62,95,0,0,7);g.fill();g.fillRect(884,300,92,520);g.restore();
    g.save();g.globalAlpha=pk*.9;[-1,1].forEach(d=>{glowAt(g,930+d*26,214,34,[235,255,240],.8);g.fillStyle='#fff';g.beginPath();g.arc(930+d*26,214,3.5,0,7);g.fill()});g.restore()}
  // luz verde del monitor desde abajo-izquierda
  g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(40,1500,40,40,1500,900);gg.addColorStop(0,'rgba(90,255,140,.22)');gg.addColorStop(1,'rgba(90,255,140,0)');g.fillStyle=gg;g.fillRect(0,0,W,H);g.restore();
  g.save();g.globalCompositeOperation='multiply';const vg=g.createRadialGradient(540,900,300,540,900,1200);vg.addColorStop(0,'rgba(255,255,255,1)');vg.addColorStop(1,'rgba(40,46,50,1)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
