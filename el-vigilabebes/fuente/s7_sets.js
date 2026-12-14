// ================== S7 · TIEMPOS CLAVE ==================
const DZ=2.55,XS=-.2,HS=.53;                         // plano del narrador, cadera sentado
const RX0=-3.2,RX1=2.3,RZ1=3.8,RH=2.5;               // cocina
const MONX=.34,MONY=.76,MONZ=2.5;                    // monitor de pie sobre la mesa
const T_PUT=LT(1)+1.5,T_DOZE=LT(1)+3.0,T_WAKE=LT(3)+.15;
const T_ENT=LT(4)+2.7;                               // la criatura aparece en la imagen infrarroja
const T_TURN0=LT(6)+.2,T_TURN1=LT(6)+1.0;            // gira la cabeza hacia la cámara
const T_RISE=LT(7)+.0,T_HALL=LT(7)+1.15;             // se levanta de la mesa con el monitor / corte al pasillo
const T_LON=LT(8)+.75,T_LOFF=LT(9)+.5;               // luz del techo del cuarto encendida / apagada
const T_FING=LT(11)+.35;                             // dedo sobre los labios
const T_LIFT=LT(12)+1.5;                             // levanta a Lía de la cuna
const T_TAPE=LT(14)+4.2;                            // el último LED queda tapado y la imagen muere
const T_BR0=T_TAPE+.35;                              // empieza a oírse respirar por el micro
const T_STAND=LT(0)+4.1;                             // (hook) destello de ojos en la esquina

// ================== TEXTOS DE TIEMPO ==================
function clockStr(t){if(t<LT(2))return '10:00 PM';if(t<LT(2)+3.3)return '2:59 AM';if(t<LT(14))return '3:00 AM';if(t<LT(16))return '7:12 AM';return '3:00 AM'}

// ================== UTILIDADES 2D ==================
const SKIN=[206,160,130];
function capsule(g,x1,y1,x2,y2,w,c0,c1){g.save();g.lineCap='round';g.strokeStyle=c0;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=c1;g.lineWidth=w*.72;g.beginPath();g.moveTo(x1-1,y1-3);g.lineTo(x2-1,y2-3);g.stroke();g.restore()}
const wallXs=(Q,x,z0,z1,y0,y1,c,st=.5)=>{for(let z=z0;z<z1-1e-6;z+=st){const z2=Math.min(z1,z+st);for(let y=y0;y<y1-1e-6;y+=1.25){const y2=Math.min(y1,y+1.25);quadW(Q,[[x,y,z2],[x,y2,z2],[x,y2,z],[x,y,z]],c)}}};
const tileF=(g,K,it,q)=>{if(it.d>7)return;g.strokeStyle='rgba(20,20,24,.35)';g.lineWidth=1.2;g.beginPath();const xs=q.p.map(p=>p[0]),zs=q.p.map(p=>p[2]),xa=Math.min(...xs),xb=Math.max(...xs),za=Math.min(...zs),zb=Math.max(...zs);
  for(let xx=Math.ceil(xa/.4)*.4;xx<xb;xx+=.4){const a=K.P(xx,0,za),b=K.P(xx,0,zb);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
  for(let zz=Math.ceil(za/.4)*.4;zz<zb;zz+=.4){const a=K.P(xa,0,zz),b=K.P(xb,0,zz);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()};

// ================== EL MONITOR (unidad de los padres, analógico de 2,4 GHz) ==================
// nivel de la barra de LED: sigue la voz (envolvente real del audio), el siseo del altavoz y la respiración
const envAt=(i,t)=>{const a=(window.ENVD||{})[i];if(!a)return 0;const k=(t-LT(i))*50;if(k<0||k>=a.length-1)return 0;const j=Math.floor(k);return lerp(a[j],a[j+1],k-j)};
const breathLvl=t=>{const ph=(t-T_BR0)/2.4;return t<T_BR0?0:Math.pow(Math.max(0,Math.sin(ph*Math.PI*2)),1.5)};
function monLevel(t){let l=0;[3,11,18].forEach(i=>{l=Math.max(l,envAt(i,t)*1.3)});
  if(t>LT(2)+2.5&&t<LT(3))l=Math.max(l,.3+.35*Math.abs(Math.sin(t*23))*Math.abs(Math.sin(t*7.3)));
  if(t>=T_BR0&&t<LT(17))l=Math.max(l,breathLvl(t)*(t>=LT(16)?.78:.55));
  if(t>=LT(17)&&t<LT(18))l=Math.max(l,.25*Math.abs(Math.sin(t*9)));
  return clamp(l)}
const LEDC=[[70,255,110],[70,255,110],[255,230,70],[255,150,40],[255,60,50]];
function drawMon(g,cx,cy,s,o={}){g.save();g.translate(cx,cy);g.rotate(o.rot||0);g.scale(s,s);const lit=o.lit??1,lvl=o.lvl||0;
  if(o.glow>0){g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(0,-140,40,0,-140,620);gg.addColorStop(0,`rgba(90,255,140,${.32*o.glow})`);gg.addColorStop(1,'rgba(90,255,140,0)');g.fillStyle=gg;g.fillRect(-700,-760,1400,1500);g.restore()}
  // antena
  g.strokeStyle=rgbm([30,31,34],lit);g.lineWidth=15;g.lineCap='round';g.beginPath();g.moveTo(-205,-338);g.lineTo(-222,-488);g.stroke();g.fillStyle=rgbm([46,48,52],lit);g.beginPath();g.arc(-223,-496,14,0,7);g.fill();
  // cuerpo
  const bg=g.createLinearGradient(-260,-350,260,350);bg.addColorStop(0,rgbm([78,80,86],lit));bg.addColorStop(.5,rgbm([44,46,50],lit));bg.addColorStop(1,rgbm([26,27,30],lit));g.fillStyle=bg;rr(g,-262,-352,524,704,58);g.fill();
  g.strokeStyle=`rgba(190,200,210,${.18*lit})`;g.lineWidth=3;rr(g,-258,-348,516,696,56);g.stroke();
  // marco de la pantalla y pantalla (4:3)
  g.fillStyle='#050607';rr(g,-232,-318,464,368,26);g.fill();
  const SX=-216,SY=-302,SW=432,SH=324;g.save();rr(g,SX,SY,SW,SH,10);g.clip();g.fillStyle='#020403';g.fillRect(SX,SY,SW,SH);
  if(o.feed)g.drawImage(o.feed,0,0,o.feed.width,o.feed.height,SX,SY,SW,SH);
  // rejilla de píxeles y reflejo
  g.fillStyle='rgba(0,0,0,.16)';for(let y=SY;y<SY+SH;y+=3)g.fillRect(SX,y,SW,1);
  if(s>1.3){g.fillStyle='rgba(0,0,0,.12)';for(let x=SX;x<SX+SW;x+=3)g.fillRect(x,SY,1,SH)}
  const rf=g.createLinearGradient(SX,SY,SX+SW,SY+SH);rf.addColorStop(0,'rgba(255,255,255,.1)');rf.addColorStop(.35,'rgba(255,255,255,0)');rf.addColorStop(1,'rgba(255,255,255,.03)');g.fillStyle=rf;g.fillRect(SX,SY,SW,SH);
  // OSD del monitor: canal, icono de visión nocturna y pila
  g.font='26px VT';g.fillStyle='rgba(170,255,190,.8)';g.fillText('CH1',SX+14,SY+30);g.fillText('IR',SX+14,SY+SH-12);g.strokeStyle='rgba(170,255,190,.8)';g.lineWidth=2;g.strokeRect(SX+SW-52,SY+10,32,16);g.fillRect(SX+SW-20,SY+14,4,8);g.fillRect(SX+SW-48,SY+14,20,8);
  g.restore();
  // fila de LED de nivel de sonido
  g.fillStyle='#0a0b0c';rr(g,-150,72,300,56,28);g.fill();
  for(let i=0;i<5;i++){const x=-100+i*50,on=lvl>(i+.3)/5.2,c=LEDC[i];g.fillStyle=on?`rgb(${c[0]},${c[1]},${c[2]})`:`rgb(${c[0]*.12|0},${c[1]*.12|0},${c[2]*.12|0})`;g.beginPath();g.arc(x,100,15,0,7);g.fill();
    if(on){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(x,100,2,x,100,50);gl.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},.7)`);gl.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`);g.fillStyle=gl;g.fillRect(x-50,50,100,100);g.restore()}}
  g.font='22px VT';g.fillStyle=`rgba(200,210,220,${.5*lit})`;g.textAlign='center';g.fillText('SOUND LEVEL',0,158);g.textAlign='left';
  // altavoz (rejilla) y botones
  g.fillStyle=rgbm([14,15,17],lit);for(let r=0;r<5;r++){rr(g,-120,190+r*28,240,12,6);g.fill()}
  [[-170,300],[-110,300],[110,300],[170,300]].forEach(([x,y],i)=>{g.fillStyle=rgbm([20,21,23],lit);g.beginPath();g.arc(x,y,20,0,7);g.fill();g.strokeStyle=`rgba(160,170,180,${.3*lit})`;g.lineWidth=2;g.stroke()});
  g.fillStyle=o.on===false?'#1a2a1a':'#46ff6a';g.beginPath();g.arc(0,310,8,0,7);g.fill();if(o.on!==false){g.save();g.globalCompositeOperation='lighter';const pg=g.createRadialGradient(0,310,1,0,310,30);pg.addColorStop(0,'rgba(70,255,110,.5)');pg.addColorStop(1,'rgba(70,255,110,0)');g.fillStyle=pg;g.fillRect(-30,280,60,60);g.restore()}
  g.restore()}

// ================== LA COCINA ==================
const timeOfK=t=>t<LT(2)?'eve':'night';
function clockFace(x,t){x.fillStyle='#e8e2d2';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#1c1c1c';x.lineWidth=7;x.stroke();x.fillStyle='#222';for(let i=0;i<12;i++){const a=i*Math.PI/6;x.fillRect(100+Math.sin(a)*82-3,100-Math.cos(a)*82-3,6,i%3?6:10)}
  let h=10,m=0,s=0;if(t>=LT(2)){h=2;m=59;s=((t-LT(2))*8)%60}if(t>=LT(2)+3.3){h=3;m=0;s=(t*1.2)%60}if(t>=LT(14)&&t<LT(16)){h=7;m=12}if(t>=LT(16)){h=3;m=0;s=(t*1.2)%60}
  const hand=(a,l,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(a)*l,100-Math.cos(a)*l);x.stroke()};
  hand(((h%12)+m/60)*Math.PI/6,48,9,'#111');hand((m+s/60)*Math.PI/30,72,6,'#111');hand(s*Math.PI/30,78,2.5,'#b02020')}
function chairQ(Q,cx,pz,col){const P=(lx,ly,lz)=>[cx+lx,ly,pz+lz];
  [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(([a,b])=>lineItem(Q,[P(a,0,b),P(a,.22,b),P(a,.42,b)],col,.022,{bias:.2}));
  cube(Q,S0,cx-.23,cx+.23,.41,.46,pz-.23,pz+.23,col.map(v=>v*1.1),{bias:.1});
  cube(Q,S0,cx-.25,cx-.21,.46,1.02,pz-.23,pz+.23,col.map(v=>v*.95),{bias:.1});
  [-.2,.2].forEach(b=>lineItem(Q,[P(-.23,.46,b),P(-.23,.75,b),P(-.23,1.0,b)],col,.025,{bias:.2}))}
const XS2=XS-.13;
const chairX=t=>t<T_RISE?XS:t<T_RISE+.6?lerp(XS,-.62,ease((t-T_RISE)/.6)):t<LT(16)?-.62:XS2;
function kitchenSet(g,t,cam,o={}){const Q=[],QF=[],night=t>=LT(2),mon=monPos(t),lvl=monLevel(t);
  const lampOn=t<LT(2)?1:0;
  const env={lights:[],amb:night?.05:.1,fall:.45,tint:night?[.82,.95,1.12]:[1.05,.98,.9],max:1.3};
  if(lampOn)env.lights.push({x:.55,y:1.9,z:2.9,i:2.0,on:1});env.lights.push({x:-.7,y:1.7,z:3.7,i:night?.26:.1,on:1});
  if(t>=LT(14)&&t<LT(16))env.lights.push({x:-.7,y:1.7,z:3.6,i:.9,on:1});
  if(mon.mode==='table')env.lights.push({x:MONX,y:1.0,z:MONZ-.2,i:.34*(.35+.65*(t<T_TAPE||t>=LT(16)?1:.5)),on:1});
  const wf=(g2,K,it,q)=>{if(it.d>9)return;g2.strokeStyle='rgba(0,0,0,.08)';g2.lineWidth=Math.max(1,K.F*.012/it.d);g2.beginPath();const xa=Math.min(q.x0,q.x1);for(let xx=Math.ceil(xa/.2)*.2;xx<Math.max(q.x0,q.x1);xx+=.2){const a=K.P(xx,0,RZ1),b=K.P(xx,RH,RZ1);if(a&&b){g2.moveTo(a[0],a[1]);g2.lineTo(b[0],b[1])}}g2.stroke()};
  floorWalls(Q,RX0,RX1,0,RZ1,RH,{floorF:tileF,wallF:wf,wall:[108,118,112],floor:[132,128,118],ceil:[40,40,44],noLeft:1,noRight:1});
  quadW(Q,[[RX0,.01,RZ1-.005],[RX0,.11,RZ1-.005],[RX1,.11,RZ1-.005],[RX1,.01,RZ1-.005]],[70,72,70],{bias:.05});
  // ventana con persiana (ciudad de noche)
  const WP=[[-.15,2.15,RZ1-.012],[-1.15,2.15,RZ1-.012],[-.15,1.2,RZ1-.012],[-1.15,1.2,RZ1-.012]];
  Q.push({p:[WP[1],WP[0],WP[2],WP[3]],c:[0,0,0],a:0,bias:.05,f:(g2,K)=>texQuad(g2,K,WP,300,300,x=>{const sk=x.createLinearGradient(0,0,0,300);sk.addColorStop(0,night?'#0b1630':'#0a1228');sk.addColorStop(1,night?'#1d3055':'#233a68');x.fillStyle=sk;x.fillRect(0,0,300,300);
    if(night){x.fillStyle='rgba(235,240,250,.95)';x.beginPath();x.arc(215,66,20,0,7);x.fill()}x.fillStyle='#04060c';x.fillRect(0,236,70,64);x.fillRect(120,208,90,92);x.fillRect(232,226,68,74);
    x.fillStyle='rgba(255,205,125,.85)';[[140,222],[170,236],[250,246],[20,254],[46,262]].forEach(([a,b])=>x.fillRect(a,b,6,8));x.strokeStyle='#cfd3da';x.lineWidth=12;x.strokeRect(0,0,300,300);x.beginPath();x.moveTo(150,0);x.lineTo(150,300);x.stroke()},false)});
  // reloj de pared (marca las 10, las 3, las 7)
  const CK=[[.75,2.1,RZ1-.012],[1.15,2.1,RZ1-.012],[.75,1.7,RZ1-.012],[1.15,1.7,RZ1-.012]];
  Q.push({p:[CK[0],CK[1],CK[3],CK[2]],c:[0,0,0],a:0,bias:.05,f:(g2,K,it)=>texQuad(g2,K,CK,200,200,x=>clockFace(x,t),{L:clamp((it.L||.3)*1.15+.05,0,1.1),fk:0,fc:[0,0,0]})});
  // encimera y armario a la izquierda; nevera al fondo
  cube(Q,S0,-3.05,-1.3,0,.92,3.2,3.78,[86,92,88]);cube(Q,S0,-3.07,-1.28,.92,.96,3.18,3.78,[150,150,146],{bias:.1});
  for(let i=0;i<4;i++)quadW(Q,[[-3.0+i*.43,.1,3.195],[-2.62+i*.43,.1,3.195],[-2.62+i*.43,.85,3.195],[-3.0+i*.43,.85,3.195]],[70,76,72],{bias:.1});
  cube(Q,S0,-3.05,-1.3,1.55,2.3,3.5,3.78,[96,102,98]);
  cube(Q,S0,-1.28,-.62,0,1.78,3.12,3.78,[190,194,196]);quadW(Q,[[-1.275,.9,3.118],[-.625,.9,3.118],[-.625,1.78,3.118],[-1.275,1.78,3.118]],[200,204,206],{bias:.1});lineItem(Q,[[-.7,1.0,3.11],[-.7,1.5,3.11]],[90,94,98],.02,{bias:.2});
  // ---- mesa de la cocina (el frente y la pata delantera van en QF para tapar bien las piernas)
  cube(Q,S0,0,1.15,.72,.76,2.25,3.7,[150,112,72],{bias:-.05});
  const TP=[[.0,.762,2.25],[1.15,.762,2.25],[.0,.762,3.7],[1.15,.762,3.7]];
  Q.push({p:[TP[0],TP[1],TP[3],TP[2]],c:[0,0,0],a:0,bias:-.04,f:(g2,K,it)=>texQuad(g2,K,TP,230,290,x=>{x.fillStyle='#d6cfc0';x.fillRect(0,0,230,290);x.fillStyle='rgba(176,52,52,.55)';for(let i=0;i<12;i++)for(let j=0;j<15;j++)if((i+j)%2===0)x.fillRect(i*20,j*20,20,20)},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})});
  cube(Q,S0,.75,1.15,0,.72,2.3,3.66,[120,88,56],{bias:-.05});
  [[.03,3.65],[.03,2.29]].forEach(([a,b])=>lineItem(Q,[[a,0,b],[a,.36,b],[a,.72,b]],[110,80,50],.05,{bias:.0}));
  lineItem(QF,[[.04,0,2.29],[.04,.36,2.29],[.04,.72,2.29]],[116,84,52],.055,{bias:.4});cube(QF,S0,0,.75,.64,.72,2.25,2.29,[126,92,58],{bias:.4});
  chairQ(Q,chairX(t),DZ,[150,98,60]);
  // taza (con su vapor de noche no: lleva horas fría)
  cube(Q,S0,.78,.88,.762,.85,2.82,2.92,[200,200,196],{bias:-.02});
  // el monitor: de pie sobre la mesa mientras nadie lo sujeta
  if(mon.mode==='table'){Q.push({p:[[MONX-.08,MONY,MONZ],[MONX+.08,MONY,MONZ],[MONX+.08,MONY+.24,MONZ]],c:[0,0,0],a:0,bias:.2,f:(g2,K)=>{const p=K.P(MONX,MONY+.1,MONZ),b=K.P(MONX,MONY,MONZ+.02);if(!p||!b)return;const sc=K.F/p[2],ws=sc*.17/520;
      g2.save();g2.fillStyle='rgba(0,0,0,.45)';g2.filter='blur(3px)';g2.beginPath();g2.ellipse(b[0],b[1],sc*.11,sc*.02,0,0,7);g2.fill();g2.restore();
      drawMon(g2,p[0],p[1]+ws*10,ws,{feed:monFeedFrame(t,.0),lvl,glow:.7,lit:night?.62:1,on:true});
      glowAt(g2,p[0],b[1]-sc*.01,sc*.5,[90,255,140],.16)}})}
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env,QF,mon,night}}
function monPos(t){if(t<T_PUT-.35)return {mode:'hand'};if(t<T_RISE+.3)return {mode:'table'};if(t<LT(16))return {mode:'hand'};return {mode:'table'}}
function monFeedFrame(t,z){return window.__feedCur||null}   // se rellena antes de dibujar el plano (ver irFeed)

// ================== EL NARRADOR EN LA COCINA ==================
const NAR=Object.assign({},NARR,{surf:'tile'});
const SEATF=[[.4,.08],[.33,.08]],SEATF2=[[.27,.08],[.2,.08]];
const KIT=mkChar(NAR,{x:XS,z:DZ,hy:HS,f:1,lean:.12,head:1,tilt:.05,feet:SEATF,hands:[W0(.12,.79),W0(.34,.97)],item:null,hs:'none',light:0},[
 // línea 1: con el monitor en la mano (la lejana), lo baja y lo deja sobre la mesa; lo comprueba un segundo
 {t:LT(1)+.4,dur:.7,set:{hands:[null,W0(.36,.9)],lean:.2}},{t:T_PUT-.35,dur:.35,set:{hands:[null,W0(MONX,.8)],lean:.3},snd:[[.3,'monput']]},{t:T_PUT+.05,dur:.3,set:{hands:[null,W0(MONX-.1,.77)]}},
 {t:T_PUT+.5,dur:.7,set:{hands:[null,W0(.2,.82)],lean:.1,tilt:.02}},
 // se queda dormido sobre la mesa (noche): el torso cae hacia delante y la cabeza baja
 {t:T_DOZE,dur:1.3,set:{lean:.62,tilt:.55,hands:[W0(.22,.79),W0(.34,.79)]}},{t:LT(2)+.3,dur:.02,set:{lean:.64,tilt:.58}},
 // el altavoz suelta un susurro: levanta la cabeza de golpe
 {t:T_WAKE,dur:.35,set:{lean:.12,tilt:-.1,hands:[W0(.2,.8),W0(.36,.8)]},snd:[[.1,'cloth']]},
 // línea 7: se levanta (silla hacia atrás), coge el monitor de la mesa y sale corriendo
 {t:T_RISE-.35,dur:.35,set:{lean:.32,hands:[null,W0(MONX,.86)]}},
 {t:T_RISE,dur:.6,set:{x:XS+.05,hy:.93,lean:.2,tilt:0,feet:[[XS+.1,.08],[XS,.08]],hands:[L0(.1,.84),W0(MONX-.05,1.0)]},snd:[[.05,'scrape'],[.15,'creak'],[.3,'monpick']]},
 // noche siguiente: sentado con Lía en brazos (se oculta el corte con el fundido de escena)
 {t:LT(16)-.05,dur:.02,set:{x:XS2,z:DZ,hy:HS,f:1,lean:.1,tilt:.04,feet:SEATF2,hands:[L0(.27,HS+.1),L0(.12,HS+.36)]}},
 {t:LT(16)+3.0,dur:.5,set:{lean:.06,tilt:-.1}},{t:LT(17)-.4,dur:.4,set:{lean:.02,tilt:-.04}}]);
const kitScared=t=>(t>=LT(3)&&t<LT(7)+1)||t>=LT(16)+3;
function bundleDraw(g,cx,cy,sc,ang,o={}){g.save();g.translate(cx,cy);g.rotate(ang);const L=sc*.5,Wd=sc*.085;
  const gr=g.createLinearGradient(0,-Wd,0,Wd);gr.addColorStop(0,rgbm([240,238,230],o.lit??1));gr.addColorStop(1,rgbm([168,166,170],o.lit??1));g.fillStyle=gr;g.beginPath();g.moveTo(-L*.5,-Wd*.5);g.quadraticCurveTo(-L*.52,-Wd*1.0,-L*.1,-Wd*.95);g.quadraticCurveTo(L*.28,-Wd*.9,L*.34,-Wd*.62);g.lineTo(L*.34,Wd*.62);g.quadraticCurveTo(L*.26,Wd*.95,-L*.1,Wd*.98);g.quadraticCurveTo(-L*.52,Wd*1.0,-L*.5,Wd*.5);g.closePath();g.fill();
  g.strokeStyle=`rgba(90,100,130,${.45*(o.lit??1)})`;g.lineWidth=Math.max(1,sc*.006);for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(-L*.4,i*Wd*.4);g.quadraticCurveTo(0,i*Wd*.4+Wd*.12,L*.3,i*Wd*.4);g.stroke()}
  const fx=L*.5+(o.fx||0),fr=Wd*.9;g.fillStyle=rgbm([226,184,156],o.lit??1);g.beginPath();g.arc(fx-fr*.2,0,fr,0,7);g.fill();g.fillStyle=rgbm([214,188,200],o.lit??1);g.beginPath();g.arc(fx-fr*.2,-fr*.35,fr*1.02,Math.PI*1.02,Math.PI*1.98);g.closePath();g.fill();
  if(o.eyes){g.fillStyle='#1a0f0c';g.beginPath();g.ellipse(fx+fr*.15,-fr*.05,fr*.12,fr*(o.eyes>1?.16:.04),0,0,7);g.fill();g.beginPath();g.ellipse(fx-fr*.4,-fr*.05,fr*.1,fr*(o.eyes>1?.14:.04),0,0,7);g.fill()}
  g.strokeStyle='rgba(120,50,40,.6)';g.lineWidth=Math.max(1,fr*.08);g.beginPath();g.arc(fx-fr*.1,fr*.35,fr*.16,.2,Math.PI-.2);g.stroke();g.restore()}

// ================== LÍA (dibujo en metros) ==================
// Origen en el culito (donde apoya el antebrazo del padre); x hacia la espalda de Lía, y hacia abajo.
// Mira al pecho del padre (cara hacia -x) con la cabeza girada hacia la cámara, igual que en el primer plano (gorrito azul, manta gris).
const BLANK=[214,212,224],CAPC=[185,201,220];const [LIAC,liac]=OFF(W,H);
// cuando el padre se inclina con el monitor sobre la cuna, la luz verde le llega a Lía: fundido de la luz de la habitación a la del monitor
const LIA_X0=LT(12)+.2,LIA_X1=LT(12)+.8,liaMix=t=>clamp((t-LIA_X0)/(LIA_X1-LIA_X0));
function liaLayer(g,M,o,al){if(al<=0)return;if(al>=1){g.save();g.transform(M.a[0],M.a[1],M.b[0],M.b[1],M.e[0],M.e[1]);liaDraw(g,o);g.restore();return}
  liac.setTransform(1,0,0,1,0,0);liac.clearRect(0,0,W,H);liac.transform(M.a[0],M.a[1],M.b[0],M.b[1],M.e[0],M.e[1]);liaDraw(liac,o);liac.setTransform(1,0,0,1,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=al;g.drawImage(LIAC,0,0);g.restore()}
function liaDraw(c,o={}){const lt=o.lit??1,eyes=o.eyes||0,sm=o.smile||0,br=1+.012*Math.sin((o.t||0)*2.6);
  c.save();c.scale(1,br);
  // manta: cuerpo envuelto, con las piernas recogidas abajo
  const bg=c.createLinearGradient(-.08,0,.09,0);bg.addColorStop(0,rgbm(BLANK,.6*lt));bg.addColorStop(.55,rgbm(BLANK,1.05*lt));bg.addColorStop(1,rgbm(BLANK,.7*lt));c.fillStyle=bg;
  c.beginPath();c.moveTo(-.072,-.03);c.quadraticCurveTo(-.062,.022,.0,.02);c.quadraticCurveTo(.082,.018,.088,-.05);c.quadraticCurveTo(.096,-.2,.072,-.3);c.quadraticCurveTo(.056,-.35,.02,-.362);c.lineTo(-.046,-.356);c.quadraticCurveTo(-.082,-.3,-.079,-.2);c.quadraticCurveTo(-.081,-.1,-.072,-.03);c.closePath();c.fill();
  c.strokeStyle=rgbm(BLANK,.48*lt);c.lineWidth=.006;c.lineCap='round';
  [[-.06,-.07,.075,-.11],[-.066,-.16,.083,-.2],[-.05,-.255,.066,-.285]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2,(b+e)/2+.022,d,e);c.stroke()});
  c.fillStyle=rgbm([236,234,240],.95*lt);c.beginPath();c.ellipse(-.01,-.352,.064,.019,-.08,0,7);c.fill();
  // cabeza apoyada junto al hombro del padre
  const hx=-.014,hy=-.41,r=.058;const hg=c.createRadialGradient(hx-.018,hy-.012,.004,hx,hy,r*1.1);hg.addColorStop(0,rgbm([240,206,182],lt));hg.addColorStop(1,rgbm([204,156,132],lt));c.fillStyle=hg;c.beginPath();c.arc(hx,hy,r,0,7);c.fill();
  c.fillStyle=rgbm([218,164,140],lt);c.beginPath();c.ellipse(hx+r*.46,hy+r*.1,r*.15,r*.21,0,0,7);c.fill();
  // gorrito de punto (el mismo del primer plano)
  c.fillStyle=rgbm(CAPC,lt);c.beginPath();c.moveTo(hx-r*1.04,hy-r*.12);c.quadraticCurveTo(hx-r*.95,hy-r*1.25,hx+r*.1,hy-r*1.2);c.quadraticCurveTo(hx+r*1.15,hy-r*1.05,hx+r*1.06,hy-r*.05);c.quadraticCurveTo(hx+r*.5,hy-r*.42,hx-r*.1,hy-r*.46);c.quadraticCurveTo(hx-r*.65,hy-r*.45,hx-r*1.04,hy-r*.12);c.fill();
  c.strokeStyle=rgbm(CAPC,.68*lt);c.lineWidth=.004;c.beginPath();c.moveTo(hx-r*.95,hy-r*.28);c.quadraticCurveTo(hx,hy-r*.62,hx+r*.98,hy-r*.2);c.stroke();
  // cara en tres cuartos, hacia el pecho del padre
  const fx=hx-r*.42,fy=hy+r*.12;c.fillStyle=`rgba(226,118,112,${.26*lt})`;c.beginPath();c.arc(fx+r*.02,fy+r*.3,r*.17,0,7);c.fill();
  [[fx-r*.3,fy-r*.08],[fx+r*.14,fy-r*.09]].forEach(([ex,ey])=>{if(eyes>=2){c.fillStyle=`rgba(22,14,10,${lt})`;c.beginPath();c.ellipse(ex,ey,r*.09,r*.11,0,0,7);c.fill();c.fillStyle=`rgba(255,255,255,${.85*lt})`;c.beginPath();c.arc(ex-r*.035,ey-r*.045,r*.032,0,7);c.fill()}
    else{c.strokeStyle=`rgba(46,28,20,${.85*lt})`;c.lineWidth=.0035;c.beginPath();c.arc(ex,ey-r*.04,r*.09,.25,Math.PI-.25);c.stroke()}});
  c.fillStyle=rgbm([200,140,118],lt);c.beginPath();c.arc(fx-r*.1,fy+r*.16,r*.055,0,7);c.fill();
  c.strokeStyle=`rgba(140,56,52,${.75*lt})`;c.lineWidth=.0035;c.beginPath();if(sm>0)c.arc(fx-r*.08,fy+r*.3,r*.13*(.6+.4*sm),.3,Math.PI-.3);else{c.moveTo(fx-r*.16,fy+r*.4);c.lineTo(fx,fy+r*.4)}c.stroke();
  c.restore();
  // mano del padre sobre la espalda de Lía (la otra mano)
  if(o.backHand){c.fillStyle=rgbm(o.skin||SKIN,(o.handLit??.85)*lt);c.beginPath();c.ellipse(.082,-.2,.026,.048,.2,0,7);c.fill();
    for(let i=0;i<4;i++){c.beginPath();c.ellipse(.07-i*.011,-.248-i*.004,.0075,.03,-.35,0,7);c.fill()}
    c.strokeStyle=rgbm(o.skin||SKIN,.45*lt);c.lineWidth=.003;for(let i=0;i<3;i++){c.beginPath();c.moveTo(.064-i*.011,-.235);c.lineTo(.07-i*.011,-.225);c.stroke()}}}
// matriz de Lía tumbada boca arriba en la cuna (cabeza hacia -x, hacia el balancín), en el plano de la cuna
function liaLyingM(K){const e=K.P(1.24,.66,3.0),pd=K.P(1.24,.65,3.0),px=K.P(1.25,.66,3.0);if(!e||!pd||!px)return null;
  return {e:[e[0],e[1]],a:[(pd[0]-e[0])*100,(pd[1]-e[1])*100],b:[(px[0]-e[0])*100,(px[1]-e[1])*100]}}
// Lía en brazos, dibujada DENTRO del personaje: después del torso y antes del brazo cercano, que pasa por debajo de ella
function liaHook(o={}){return (c,d)=>{const {Lp,arms,K}=d;const wr=arms[0].wr,bx=wr[0]-.1,by=wr[1]+.03;
  const O=Lp(bx,by),X1=Lp(bx+.1,by),Y1=Lp(bx,by+.1);let a=[(X1[0]-O[0])*10,(X1[1]-O[1])*10],b=[(O[0]-Y1[0])*10,(O[1]-Y1[1])*10],e=O;
  const k=o.k??1;
  if(k<1){const F=liaLyingM(K);if(F){const ang=v=>Math.atan2(v[1],v[0]),len=v=>Math.hypot(v[0],v[1]);const a0=ang(F.a),a1=ang(a);let da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
    const aa=a0+da*k,la=lerp(len(F.a),len(a),k),lb=lerp(len(F.b),len(b),k),sg=Math.sign(a[0]*b[1]-a[1]*b[0])||1;
    a=[Math.cos(aa)*la,Math.sin(aa)*la];b=[Math.cos(aa+sg*Math.PI/2)*lb,Math.sin(aa+sg*Math.PI/2)*lb];e=[lerp(F.e[0],O[0],k),lerp(F.e[1],O[1],k)-Math.sin(Math.PI*k)*la*.12]}}
  liaLayer(c,{a,b,e},o,o.alpha??1)}}
