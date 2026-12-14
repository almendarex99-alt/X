// ================== LA PIERNA, LA HERIDA, LAS LARVAS Y LA SANGRE (todo pintado a mano, a 1,5 px del mundo por px de pantalla) ==================
const WW=1620,WH=2880;
const SKIN=[228,176,146],SKD=[150,92,74],SKH=[248,214,192];
const BLD=[150,6,14],BLDK=[70,4,8],BLDD=[92,22,14];
// curva suave por puntos (Catmull-Rom)
function smoothPath(x,P,closed=true){const n=P.length,g=i=>P[closed?(i+n)%n:clamp(i,0,n-1)];x.beginPath();x.moveTo(P[0][0],P[0][1]);
  for(let i=0;i<(closed?n:n-1);i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);x.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1])}if(closed)x.closePath()}
// ---------- la sábana (o el empapador azul de urgencias), desenfocada ----------
function sheetBG(x,o={}){const c=o.col||[196,204,216];x.fillStyle=rgbk(c);x.fillRect(0,0,WW,WH);
  for(let i=0;i<26;i++){const a=hash(i*3.7+o.seed)*PI,cx=hash(i*1.9+o.seed)*WW,cy=hash(i*5.3+o.seed)*WH,L=900+hash(i*2.2)*1600,w=60+hash(i*4.4)*220,dk=hash(i*6.6)>.5;
    x.save();x.translate(cx,cy);x.rotate(a);const gr=x.createLinearGradient(0,-w,0,w);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,dk?'rgba(40,46,70,.22)':'rgba(255,255,255,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(-L/2,-w,L,2*w);x.restore()}
  if(o.weave){x.globalAlpha=.05;for(let y=0;y<WH;y+=6){x.fillStyle=y%12?'#000':'#fff';x.fillRect(0,y,WW,2)}x.globalAlpha=1}
  (o.stains||[]).forEach(s=>bloodStain(x,s[0],s[1],s[2],s[3]||0))}
// mancha de sangre absorbida por la tela: centro oscuro, borde más oscuro aún (se seca por fuera) y halo aguado
function bloodStain(x,cx,cy,r,seed,o={}){x.save();const P=[];for(let i=0;i<40;i++){const a=i/40*TAU,m=1+.35*(vn(i/40*6+seed,seed)-.5)*2;P.push([cx+Math.cos(a)*r*m,cy+Math.sin(a)*r*m*.8])}
  x.globalAlpha=o.a??1;smoothPath(x,P);const gr=x.createRadialGradient(cx,cy,r*.1,cx,cy,r*1.2);gr.addColorStop(0,'rgba(120,14,16,.85)');gr.addColorStop(.75,'rgba(105,12,14,.8)');gr.addColorStop(.95,'rgba(80,8,10,.9)');gr.addColorStop(1,'rgba(160,60,60,.25)');
  x.fillStyle=gr;x.fill();x.lineWidth=r*.06;x.strokeStyle='rgba(70,6,8,.5)';x.stroke();x.restore()}
// ---------- la pierna (vista de lado: pantorrilla arriba, el tobillo, el talón abajo a la izquierda y el pie hacia la derecha) ----------
const LEG=[[250,-80],[205,300],[215,700],[300,1100],[405,1500],[440,1800],[430,1990],[392,2160],[396,2330],[470,2462],[640,2532],[900,2562],[1250,2582],[1720,2600],[1720,2236],[1450,2140],[1232,2010],[1122,1868],[1108,1600],[1150,1200],[1200,800],[1232,300],[1250,-80]];
const LEGL=[[250,-80],[205,300],[215,700],[300,1100],[405,1500],[440,1800],[430,1990],[392,2160],[396,2330],[470,2462],[640,2532],[900,2562],[1250,2582],[1720,2600]],LEGR=[[1250,-80],[1232,300],[1200,800],[1150,1200],[1108,1600],[1122,1868],[1232,2010],[1450,2140],[1720,2236],[1720,2700]];
function legEdges(y){const L=LEGL,R=LEGR;const at=(A,y)=>{for(let i=0;i<A.length-1;i++){const a=A[i],b=A[i+1];if((y-a[1])*(y-b[1])<=0)return lerp(a[0],b[0],(y-a[1])/((b[1]-a[1])||1))}return A[y<A[0][1]?0:A.length-1][0]};return [at(L,y),at(R,y)]}
let SKTX=null;
function skinTex(){if(SKTX)return SKTX;const [c,x]=OFF(WW,WH);x.fillStyle='rgb(128,128,128)';x.fillRect(0,0,WW,WH);
  // manchas de la piel (rojeces, amarillos) y la textura en rombos
  for(let i=0;i<420;i++){const px=hash(i*1.3)*WW,py=hash(i*2.9)*WH,r=30+hash(i*4.1)*140,k=hash(i*5.7);const gr=x.createRadialGradient(px,py,0,px,py,r);
    gr.addColorStop(0,k<.4?'rgba(170,70,70,.16)':k<.7?'rgba(150,140,90,.12)':'rgba(255,255,255,.1)');gr.addColorStop(1,'rgba(128,128,128,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  x.lineWidth=1.2;for(let i=0;i<520;i++){const a=(i%2?.62:-.62)+(hash(i)-.5)*.2,px=hash(i*7.7)*WW,py=hash(i*3.1)*WH,L=60+hash(i*9.9)*160;x.strokeStyle=`rgba(60,40,30,${.05+.06*hash(i*2.2)})`;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*L,py+Math.sin(a)*L);x.stroke()}
  // poros
  for(let i=0;i<26000;i++){const px=hash(i*.731)*WW,py=hash(i*1.917)*WH,s=.8+hash(i*3.3)*1.4;x.fillStyle=`rgba(70,40,30,${.14+.22*hash(i*5.1)})`;x.fillRect(px,py,s,s)}
  SKTX=c;return c}
function legHair(x,o={}){const n=o.n??620;x.lineCap='round';for(let i=0;i<n;i++){const py=hash(i*2.31+7)*2150-60,[l,r]=legEdges(py),px=lerp(l+20,r-20,hash(i*3.77+1));
    const dens=py<1500?1:clamp(1-(py-1500)/500);if(hash(i*9.1)>dens||py>2050)continue;const L=(18+hash(i*4.9)*34)*(o.len??1)*(py>1400?.75:1),a=PI*.5+.45+(hash(i*6.3)-.5)*.6,cu=(hash(i*8.1)-.5)*.9;
    const x1=px+Math.cos(a)*L,y1=py+Math.sin(a)*L,mx=(px+x1)/2+Math.cos(a+PI/2)*L*cu*.3,my=(py+y1)/2+Math.sin(a+PI/2)*L*cu*.3;
    x.strokeStyle='rgba(40,20,14,.07)';x.lineWidth=2.6;x.beginPath();x.moveTo(px+2,py+3);x.quadraticCurveTo(mx+2,my+3,x1+2,y1+3);x.stroke();
    x.strokeStyle=`rgba(${42+hash(i)*20|0},${26+hash(i)*12|0},${18},${.7+.25*hash(i*1.1)})`;x.lineWidth=1.1+hash(i*2.7)*.8;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(mx,my,x1,y1);x.stroke();
    x.fillStyle='rgba(60,30,24,.35)';x.fillRect(px-1,py-1,2.2,2.2)}}
function drawLeg(x,o={}){
  // la sombra sobre la sábana
  x.save();x.filter='blur(34px)';x.translate(34,42);smoothPath(x,LEG);x.fillStyle='rgba(20,16,30,.55)';x.fill();x.restore();
  x.save();smoothPath(x,LEG);x.clip();
  // volumen: cada franja con su degradado de borde a borde (luz de la lámpara arriba a la izquierda)
  for(let y=-80;y<2620;y+=24){const [l,r]=legEdges(y+12),gr=x.createLinearGradient(l,0,r,0);const sk=o.col||SKIN;
    gr.addColorStop(0,rgbk(sk,.5));gr.addColorStop(.1,rgbk(sk,.78));gr.addColorStop(.36,rgbk(cmix(sk,SKH,.55),1.02));gr.addColorStop(.62,rgbk(sk,.95));gr.addColorStop(.88,rgbk(sk,.72));gr.addColorStop(1,rgbk(sk,.48));x.fillStyle=gr;x.fillRect(l-30,y,r-l+60,26)}
  // el tobillo (el hueso que sobresale), el tendón de Aquiles y el talón
  {let gr=x.createRadialGradient(730,1990,10,760,2010,190);gr.addColorStop(0,'rgba(255,235,220,.42)');gr.addColorStop(.55,'rgba(255,225,205,.12)');gr.addColorStop(1,'rgba(255,225,205,0)');x.fillStyle=gr;x.fillRect(500,1750,520,520);
    gr=x.createRadialGradient(800,2130,20,790,2110,170);gr.addColorStop(0,'rgba(90,40,30,.32)');gr.addColorStop(1,'rgba(90,40,30,0)');x.fillStyle=gr;x.fillRect(600,1980,420,320);
    x.filter='blur(14px)';x.strokeStyle='rgba(90,44,34,.35)';x.lineWidth=40;x.beginPath();x.moveTo(560,1450);x.quadraticCurveTo(590,1800,560,2060);x.stroke();
    x.strokeStyle='rgba(255,235,220,.25)';x.lineWidth=30;x.beginPath();x.moveTo(500,1450);x.quadraticCurveTo(520,1800,480,2080);x.stroke();x.filter='none';
    gr=x.createRadialGradient(480,2330,10,500,2330,220);gr.addColorStop(0,'rgba(255,225,210,.22)');gr.addColorStop(1,'rgba(255,225,210,0)');x.fillStyle=gr;x.fillRect(260,2100,480,480)}
  // la piel: textura, venas, pelo
  x.globalCompositeOperation='overlay';x.globalAlpha=.95;x.drawImage(skinTex(),0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  x.filter='blur(3px)';x.strokeStyle='rgba(70,90,120,.12)';x.lineWidth=7;[[[1180,2150],[1000,2090],[900,2160],[820,2260]],[[1300,2200],[1150,2300],[1000,2330]],[[1060,1500],[1000,1650],[1020,1850],[960,1960]]].forEach(v=>{x.beginPath();x.moveTo(...v[0]);for(let i=1;i<v.length;i++)x.lineTo(...v[i]);x.stroke()});x.filter='none';
  if(o.hair!==0)legHair(x,o);
  // borde oscuro (la piel se curva hacia fuera de la luz)
  x.filter='blur(22px)';smoothPath(x,LEG);x.lineWidth=70;x.strokeStyle='rgba(60,30,30,.45)';x.stroke();x.filter='none';
  x.restore()}
// ---------- la herida: W0={cx,cy,R,q (alto/ancho),seed}; st={halo,depth,fat,crust,slough,tunnels,gran,iod,pool} ----------
function wPts(W0,m=1,n=72){const P=[];for(let i=0;i<n;i++){const a=i/n*TAU,k=1+.17*(vn(i/n*5+W0.seed,W0.seed)-.5)*2+.07*(vn(i/n*14+W0.seed*2,W0.seed+1)-.5)*2;P.push([W0.cx+Math.cos(a)*W0.R*k*m,W0.cy+Math.sin(a)*W0.R*W0.q*k*m])}return P}
function rgrad(x,cx,cy,r,stops){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);stops.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)}
let WNZ=null;
function woundBase(x,W0,st){const {cx,cy,R,q,seed}=W0;x.save();
  // el yodo de urgencias (mancha marrón anaranjada)
  if(st.iod){x.save();x.globalCompositeOperation='multiply';const P=wPts({cx,cy,R:R*3.4,q:1.2,seed:seed+9});smoothPath(x,P);x.filter='blur(6px)';x.fillStyle=`rgba(196,120,50,${.6*st.iod})`;x.fill();x.lineWidth=18;x.strokeStyle=`rgba(150,70,30,${.35*st.iod})`;x.stroke();x.filter='none';x.restore()}
  // la inflamación alrededor (roja, hinchada y brillante) y algún moratón
  x.save();x.globalCompositeOperation='multiply';rgrad(x,cx,cy+R*.1,R*2.7,[[.3,`rgba(205,80,74,${.8*st.halo})`],[.55,`rgba(225,120,110,${.5*st.halo})`],[1,'rgba(255,255,255,0)']]);
  rgrad(x,cx+R*1.2,cy+R*1.1,R*1.1,[[0,`rgba(140,90,150,${.35*st.halo})`],[1,'rgba(255,255,255,0)']]);x.restore();
  x.save();x.globalCompositeOperation='screen';rgrad(x,cx-R*.9,cy-R*1.0,R*1.5,[[0,`rgba(255,230,220,${.22*st.halo})`],[1,'rgba(0,0,0,0)']]);x.restore();
  // la sangre seca que bajó por la piel
  for(let i=0;i<(st.trails??5);i++){const a0=.4+hash(seed+i*2.3)*2.2,sx=cx+Math.cos(a0)*R*.95,sy=cy+Math.sin(a0)*R*q*.95,L=R*(1.2+hash(seed+i*3.1)*3.2),w=4+hash(seed+i*4.4)*10;
    x.strokeStyle=`rgba(96,18,12,${.55+.3*hash(seed+i)})`;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(sx,sy);let px=sx,py=sy;for(let k=1;k<=12;k++){px+=(vn(k*.6+i,seed+i)-.5)*R*.18-R*.03;py+=L/12;x.lineTo(px,py)}x.stroke();
    x.fillStyle='rgba(80,12,8,.7)';x.beginPath();x.ellipse(px,py+w*.2,w*.6,w*.8,0,0,TAU);x.fill()}
  // el cráter
  const P=wPts(W0);x.save();smoothPath(x,P);x.clip();
  rgrad(x,cx+R*.12,cy+R*.18*q,R*1.25,[[0,`rgb(${lerp(150,34,st.depth)|0},${lerp(30,2,st.depth)|0},${lerp(34,6,st.depth)|0})`],[.45,'rgb(112,10,16)'],[.8,'rgb(168,28,32)'],[1,'rgb(196,56,54)']]);
  rgrad(x,cx+R*.42,cy+R*.5*q,R*.95,[[0,'rgba(235,80,76,.55)'],[1,'rgba(235,80,76,0)']]);
  rgrad(x,cx-R*.55,cy-R*.6*q,R*1.0,[[0,'rgba(18,0,4,.75)'],[1,'rgba(18,0,4,0)']]);
  // fibras del músculo
  x.lineCap='round';for(let i=0;i<220;i++){const px=cx+(hash(seed+i*1.13)-.5)*2*R,py=cy+(hash(seed+i*2.71)-.5)*2*R*q,L=R*(.15+.35*hash(seed+i*3.9)),a=PI/2+(vn(px*.01,seed)-.5)*.9;
    x.strokeStyle=hash(seed+i*5.5)>.5?`rgba(90,4,14,${.25+.2*hash(i)})`:`rgba(220,80,80,${.18+.2*hash(i)})`;x.lineWidth=2+hash(seed+i*6.6)*4;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a+.4)*L*.5,py+Math.sin(a+.4)*L*.5,px+Math.cos(a)*L,py+Math.sin(a)*L);x.stroke()}
  // tejido de granulación (cuando se está curando): bultitos rojos y brillantes
  if(st.gran){for(let i=0;i<260;i++){const a=hash(seed+i*.77)*TAU,d=Math.sqrt(hash(seed+i*1.91))*R*.95,px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*q,r=6+hash(seed+i*2.3)*9;
    rgrad(x,px-r*.25,py-r*.3,r,[[0,`rgba(250,120,110,${.9*st.gran})`],[.55,`rgba(200,40,46,${.9*st.gran})`],[1,'rgba(150,10,20,0)']]);x.fillStyle=`rgba(255,240,235,${.55*st.gran})`;x.beginPath();x.arc(px-r*.35,py-r*.4,r*.2,0,TAU);x.fill()}}
  // la grasa amarilla en las paredes: lóbulos pequeños, apagados, medio tapados por la sangre
  for(let i=0;i<(st.fat??1)*20;i++){const a=hash(seed+i*3.37)*TAU,d=R*(.8+.14*hash(seed+i*1.7)),px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*q;
    for(let j=0;j<3+(hash(i*4.1)*4|0);j++){const ox=px+(hash(i*7+j)-.5)*R*.12,oy=py+(hash(i*9+j)-.5)*R*.12,r=2.5+hash(i*11+j)*4.5;
      rgrad(x,ox-r*.3,oy-r*.3,r*1.25,[[0,'rgba(240,214,150,.85)'],[.55,'rgba(214,170,96,.75)'],[1,'rgba(160,90,50,0)']])}
    rgrad(x,px,py,R*.14,[[0,'rgba(150,20,24,.35)'],[1,'rgba(150,20,24,0)']])}
  // esfacelos (lo amarillento pegado al fondo)
  for(let i=0;i<(st.slough??0)*14;i++){const a=hash(seed+i*5.1)*TAU,d=Math.sqrt(hash(seed+i*6.2))*R*.65,px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*q,r=R*(.08+.12*hash(i*2.2));
    rgrad(x,px,py,r,[[0,'rgba(226,204,150,.55)'],[.7,'rgba(210,180,120,.3)'],[1,'rgba(210,180,120,0)']])}
  // los túneles por donde se meten
  for(let i=0;i<(st.tunnels??0);i++){const a=hash(seed+i*8.3)*TAU,d=Math.sqrt(hash(seed+i*9.4))*R*.62,px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*q,r=7+hash(i*3.3)*12;
    rgrad(x,px,py,r*1.6,[[0,'rgba(8,0,2,.95)'],[.45,'rgba(30,0,4,.8)'],[1,'rgba(60,0,8,0)']]);x.strokeStyle='rgba(240,110,100,.35)';x.lineWidth=2;x.beginPath();x.arc(px,py,r*.9,.2,1.7);x.stroke()}
  // la sangre que se acumula abajo
  if(st.pool){const px=cx+R*.08,py=cy+R*.5*q;x.save();x.translate(px,py);x.scale(1,.45);const r=R*.62*st.pool;rgrad(x,0,0,r,[[0,'rgba(150,4,14,.95)'],[.8,'rgba(120,2,10,.9)'],[1,'rgba(90,0,8,0)']]);x.restore();
    x.fillStyle='rgba(255,220,220,.5)';x.beginPath();x.ellipse(px-R*.18,py-R*.06,R*.16,R*.03,-.15,0,TAU);x.fill()}
  if(!WNZ){const [c,z]=OFF(256,256);const d=z.createImageData(256,256);for(let j=0;j<256*256;j++){const v=fbm((j%256)/22,((j/256)|0)/22,4)*255;d.data[j*4]=d.data[j*4+1]=d.data[j*4+2]=v;d.data[j*4+3]=255}z.putImageData(d,0,0);WNZ=c}
  x.globalCompositeOperation='overlay';x.globalAlpha=.55;x.drawImage(WNZ,cx-R*1.2,cy-R*1.2*q,R*2.4,R*2.4*q);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  for(let i=0;i<70;i++){const a=hash(seed+i*6.1)*TAU,d=Math.sqrt(hash(seed+i*7.3))*R*.9,px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d*q;x.fillStyle=`rgba(255,235,235,${.35+.5*hash(i*3.1)})`;x.beginPath();x.ellipse(px,py,1.5+hash(i)*4,1+hash(i*2)*2,hash(i*5)*3,0,TAU);x.fill()}
  // sombra del borde despegado sobre el fondo (arriba a la izquierda)
  x.filter='blur(10px)';x.translate(R*.05,R*.07);smoothPath(x,P);x.lineWidth=R*.22;x.strokeStyle='rgba(16,0,4,.7)';x.stroke();x.filter='none';x.restore();
  // el borde: piel macerada (blanquecina y arrugada), irregular, con costras secas pegadas
  {const n=96,Pm=wPts(W0,1,n);x.lineCap='round';x.save();x.filter='blur(1.5px)';for(let i=0;i<n;i++){const p0=Pm[i],p1=Pm[(i+1)%n],w=R*(.02+.07*vn(i*.21,seed+5)),al=.25+.45*vn(i*.33,seed+6);
    x.strokeStyle=`rgba(226,${178+(18*vn(i*.5,seed)|0)},${168+(16*vn(i*.4,seed+1)|0)},${al})`;x.lineWidth=w;x.beginPath();x.moveTo(...p0);x.lineTo(...p1);x.stroke()}x.restore();
    x.save();x.filter='blur(2px)';smoothPath(x,wPts(W0,.96));x.lineWidth=R*.035;x.strokeStyle='rgba(120,20,24,.55)';x.stroke();x.restore();
    for(let i=0;i<30;i++){const k=(i/30)*n|0,p=Pm[k],a=Math.atan2(p[1]-cy,p[0]-cx);x.strokeStyle='rgba(170,110,100,.35)';x.lineWidth=1.4;x.beginPath();x.moveTo(p[0]+Math.cos(a)*R*.02,p[1]+Math.sin(a)*R*.02);x.lineTo(p[0]+Math.cos(a+(hash(i)-.5)*.6)*R*.16,p[1]+Math.sin(a+(hash(i)-.5)*.6)*R*.16);x.stroke()}}
  for(let i=0;i<(st.crust??1)*14;i++){const a=hash(seed+i*4.71)*TAU,k=1+.17*(vn(a/TAU*5+seed,seed)-.5)*2+.07*(vn(a/TAU*14+seed*2,seed+1)-.5)*2,o=1.03+.06*hash(i*2.2),px=cx+Math.cos(a)*R*k*o,py=cy+Math.sin(a)*R*q*k*o,r=R*(.035+.06*hash(i*5.5));
    x.save();x.translate(px,py);x.rotate(a+PI/2);x.beginPath();for(let j=0;j<10;j++){const aa=j/10*TAU,m=.7+.5*hash(i*9+j);x.lineTo(Math.cos(aa)*r*1.8*m,Math.sin(aa)*r*m)}x.closePath();x.fillStyle=`rgba(${62+hash(i)*24|0},${16+hash(i*2)*8|0},10,.8)`;x.fill();
    x.fillStyle='rgba(170,90,70,.18)';x.beginPath();x.ellipse(-r*.3,-r*.2,r*.6,r*.25,0,0,TAU);x.fill();x.restore()}
  x.restore()}
// ---------- las larvas ----------
// colocadas cabeza abajo dentro de la herida: {x,y (entrada), a (hacia dónde asoman), tl (inclinación), r, ph, sp, ex, shy}
function larvaeIn(W0,n,r0,seed,o={}){const L=[];let tries=0;while(L.length<n&&tries<4000){tries++;const a=hash(seed+tries*1.31)*TAU,d=Math.pow(hash(seed+tries*2.17),o.pow??.7)*W0.R*(o.spread??.78),x=W0.cx+Math.cos(a)*d,y=W0.cy+Math.sin(a)*d*W0.q,r=r0*(.8+.4*hash(seed+tries*3.3));
    if(L.some(l=>Math.hypot(l.x-x,l.y-y)<(l.r+r)*(o.gap??.95)))continue;L.push({x,y,a:Math.atan2(y-W0.cy,x-W0.cx)+(hash(seed+tries*4.4)-.5)*1.6,tl:(o.tl0??.08)+(o.tl1??.5)*hash(seed+tries*5.5),r,ph:hash(seed+tries*6.6)*TAU,sp:1.6+hash(seed+tries*7.7)*2.2,ex:.35+.6*hash(seed+tries*8.8),shy:.5+.5*hash(seed+tries*9.9),i:L.length})}
  return L.sort((a,b)=>a.y-b.y)}
const CREAM=[240,230,212];
function spiracles(x,px,py,nx,ny,r,b,blood){const a=Math.atan2(ny,nx);x.save();x.translate(px,py);x.rotate(a);x.scale(b,b);
  rgrad(x,0,0,r*.34,[[0,'rgba(70,40,22,.9)'],[.6,'rgba(110,70,40,.6)'],[1,'rgba(140,100,70,0)']]);
  [-1,1].forEach(s=>{x.fillStyle='rgba(84,48,28,.95)';x.beginPath();x.ellipse(s*r*.075,r*.01*s,r*.065,r*.13,s*.25,0,TAU);x.fill();x.strokeStyle='rgba(200,160,110,.45)';x.lineWidth=Math.max(.6,r*.018);for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(s*r*.075+k*r*.022,-r*.08);x.lineTo(s*r*.075+k*r*.026,r*.08);x.stroke()}});x.restore()}
// una larva de la que solo asoma la parte de atrás (los espiráculos, por donde respira)
function larvaRear(x,L,t,o={}){const press=o.press||0,k=clamp(L.ex+.28*Math.sin(t*L.sp+L.ph)+.1*Math.sin(t*L.sp*2.3+L.ph*1.7)-press*L.shy*1.3,-.3,1.25);if(k<-.25)return;
  const r=L.r*(o.rs??1),a=L.a+.35*Math.sin(t*.9+L.ph)*(1+press),dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx,tl=L.tl,Lv=r*(.3+(o.lv??1.7)*Math.max(0,k)*(.3+tl)),px=L.x+dx*Lv,py=L.y+dy*Lv,we=r*.84,tint=L.tint??(.15+.5*hash(L.i*3.7));
  const lc=[[246,234,212],[236,220,186],[242,216,204]][L.i%3];
  rgrad(x,L.x,L.y,r*1.5,[[0,'rgba(30,0,4,.85)'],[.6,'rgba(70,0,8,.5)'],[1,'rgba(90,0,10,0)']]);
  x.save();x.filter=`blur(${Math.max(2,r*.35)|0}px)`;x.strokeStyle='rgba(20,0,4,.55)';x.lineWidth=r*2.1;x.lineCap='round';x.beginPath();x.moveTo(L.x+r*.25,L.y+r*.35);x.lineTo(px+r*.3,py+r*.4);x.stroke();x.restore();
  const sq=clamp(1-.9*tl*clamp(k),.4,1);
  // el cuerpo
  const body=()=>{x.beginPath();x.moveTo(L.x+nx*we,L.y+ny*we);x.lineTo(px+nx*r,py+ny*r);x.ellipse(px,py,r*sq,r,a,PI/2,-PI/2,true);x.lineTo(L.x-nx*we,L.y-ny*we);x.closePath()};
  {const gr=x.createLinearGradient(L.x+nx*we,L.y+ny*we,L.x-nx*we,L.y-ny*we);gr.addColorStop(0,rgbk(lc,.74));gr.addColorStop(.3,rgbk(lc,1.0));gr.addColorStop(.62,rgbk(lc,.93));gr.addColorStop(1,rgbk(lc,.7));x.fillStyle=gr;body();x.fill();
    x.save();body();x.clip();
    for(let s=r*.3;s<Lv+r*.6;s+=r*.48){const cx=L.x+dx*s,cy=L.y+dy*s,w=lerp(we,r,clamp(s/Lv));x.strokeStyle='rgba(140,100,76,.22)';x.lineWidth=Math.max(1,r*.06);x.beginPath();x.moveTo(cx+nx*w,cy+ny*w);x.quadraticCurveTo(cx+dx*r*.28,cy+dy*r*.28,cx-nx*w,cy-ny*w);x.stroke();
      x.fillStyle='rgba(70,40,28,.3)';for(let j=-3;j<=3;j++){const f=j/3.5,ex=cx+nx*w*f+dx*r*.28*(1-f*f),ey=cy+ny*w*f+dy*r*.28*(1-f*f);x.fillRect(ex-r*.02,ey-r*.02,r*.045,r*.045)}}
    x.strokeStyle='rgba(70,46,34,.22)';x.lineWidth=r*.09;[-1,1].forEach(s=>{x.beginPath();x.moveTo(px+nx*s*r*.14,py+ny*s*r*.14);x.lineTo(L.x+dx*r*.4+nx*s*r*.22,L.y+dy*r*.4+ny*s*r*.22);x.stroke()});
    const bg=x.createLinearGradient(L.x,L.y,px,py);bg.addColorStop(0,'rgba(140,0,12,.85)');bg.addColorStop(.45,`rgba(160,20,30,${.4*tint+.1})`);bg.addColorStop(1,`rgba(200,90,90,${.18*tint})`);x.fillStyle=bg;x.fillRect(Math.min(L.x,px)-2*r,Math.min(L.y,py)-2*r,Math.abs(px-L.x)+4*r,Math.abs(py-L.y)+4*r);
    x.strokeStyle=`rgba(150,6,16,${.3+.3*tint})`;x.lineWidth=Math.max(1,r*.12);x.beginPath();x.moveTo(L.x-nx*r*.2,L.y-ny*r*.2);x.lineTo(lerp(L.x,px,.8)-nx*r*.35,lerp(L.y,py,.8)-ny*r*.35);x.stroke();
    // la cara de atrás, un poco más oscura y hundida, con los espiráculos
    x.translate(px,py);x.rotate(a);rgrad(x,r*.05,0,r*.95,[[0,'rgba(180,140,110,.35)'],[.6,'rgba(150,110,90,.18)'],[1,'rgba(150,110,90,0)']]);x.restore();
    x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=r*.1;x.lineCap='round';x.beginPath();x.moveTo(L.x+nx*r*.4+dx*r*.5,L.y+ny*r*.4+dy*r*.5);x.lineTo(px+nx*r*.5-dx*r*.1,py+ny*r*.5-dy*r*.1);x.stroke()}
  spiracles(x,px+dx*r*sq*.25,py+dy*r*sq*.25,nx,ny,r*.78,(1+.08*Math.sin(t*3.1+L.ph))*(.7+.3*sq),0);
  x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(px+nx*r*.5,py+ny*r*.5,r*.12,r*.05,a,0,TAU);x.fill()}
// una larva entera (fuera de la carne): pts va de la cola a la cabeza; el volumen con discos superpuestos (borde oscuro, centro claro, brillo)
function larvaFull(x,pts,r,o={}){const n=pts.length;const len=[0];for(let i=1;i<n;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const T=len[n-1]||1;
  const prof=s=>s<.07?.74+.26*s/.07:s<.55?1:1-.7*(s-.55)/.45;const at=s=>{let i=1;while(i<n-1&&len[i]<s)i++;const f=clamp((s-len[i-1])/((len[i]-len[i-1])||1));return [lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f),i]};
  const step=Math.max(1.2,r*.22),S=[];for(let s=0;s<=T;s+=step)S.push(at(s).concat([prof(s/T)]));const col=o.col||[244,232,212];
  if(o.shadow!==0){x.save();x.filter=`blur(${Math.max(2,r*.4)|0}px)`;x.fillStyle='rgba(20,0,4,.4)';S.forEach(p=>{x.beginPath();x.arc(p[0]+r*.3,p[1]+r*.45,r*p[3],0,TAU);x.fill()});x.restore()}
  const pass=(k,c,dx,dy)=>{x.fillStyle=c;S.forEach(p=>{x.beginPath();x.arc(p[0]+dx*r,p[1]+dy*r,r*p[3]*k,0,TAU);x.fill()})};
  pass(1,rgbk(col,.62),0,0);pass(.86,rgbk(col,.84),-.05,-.05);pass(.62,rgbk(col,.98),-.12,-.12);pass(.3,rgbk(col,1.06),-.2,-.22);
  // anillos suaves con espinas, la sangre que ha comido y las tráqueas
  x.lineCap='round';for(let s=T*.07;s<T*.95;s+=T/11.5){const [cx,cy,i]=at(s),w=r*prof(s/T)*.9,ux=pts[i][0]-pts[i-1][0],uy=pts[i][1]-pts[i-1][1],ul=Math.hypot(ux,uy)||1,nx=-uy/ul,ny=ux/ul;
    x.strokeStyle='rgba(130,92,70,.22)';x.lineWidth=Math.max(1,r*.07);x.beginPath();x.moveTo(cx+nx*w,cy+ny*w);x.quadraticCurveTo(cx+ux/ul*r*.25,cy+uy/ul*r*.25,cx-nx*w,cy-ny*w);x.stroke();
    x.fillStyle='rgba(66,36,24,.3)';for(let j=-3;j<=3;j++){const f=j/3.8,ex=cx+nx*w*f+ux/ul*r*.25*(1-f*f),ey=cy+ny*w*f+uy/ul*r*.25*(1-f*f);x.fillRect(ex-r*.02,ey-r*.02,r*.045,r*.045)}}
  x.save();x.filter=`blur(${Math.max(1,r*.15)|0}px)`;x.strokeStyle=`rgba(130,20,30,${o.gut??.16})`;x.lineWidth=r*.3;x.beginPath();S.slice(2,S.length-2).forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore();
  if(o.blood){S.forEach((p,i)=>{const f=i/S.length;if(f<.45)return;x.fillStyle=`rgba(150,4,16,${.35*o.blood*(f-.45)/.55})`;x.beginPath();x.arc(p[0],p[1],r*p[3]*.95,0,TAU);x.fill()})}
  x.fillStyle='rgba(255,255,255,.7)';S.forEach((p,i)=>{if(i%3)return;x.beginPath();x.arc(p[0]-r*.32*p[3],p[1]-r*.34*p[3],r*.09*p[3],0,TAU);x.fill()});
  // la boca: dos ganchos negros
  const h=pts[n-1],hb=pts[n-2],ha=Math.atan2(h[1]-hb[1],h[0]-hb[0]);x.save();x.translate(h[0],h[1]);x.rotate(ha);x.strokeStyle='rgba(20,10,8,.95)';x.lineWidth=Math.max(1,r*.09);
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(-r*.25,s*r*.05);x.quadraticCurveTo(r*.05,s*r*.1,0,s*r*.22);x.stroke()});x.restore();
  // la cola: los espiráculos
  const tl0=pts[0],tl1=pts[1],ta=Math.atan2(tl0[1]-tl1[1],tl0[0]-tl1[0]);spiracles(x,tl0[0]-Math.cos(ta)*r*.05,tl0[1]-Math.sin(ta)*r*.05,-Math.sin(ta),Math.cos(ta),r*.85,.8,0)}
// el cuerpo de una larva que se retuerce: base en (x,y), dirección a, largo L; t mueve la onda
function wrigglePts(x0,y0,a,L,t,o={}){const n=o.n||16,pts=[],amp=(o.amp??.13)*L,sp=o.sp??5,ln=1+.1*Math.sin(t*(o.ps??3.1)+(o.ph||0));let px=x0,py=y0,ang=a;
  for(let i=0;i<n;i++){const s=i/(n-1);pts.push([px,py]);const bend=Math.sin(s*PI*(o.waves??1.3)-t*sp+(o.ph||0))*amp/L*2.2+(o.curl||0)*s;ang=a+bend;px+=Math.cos(ang)*L*ln/(n-1);py+=Math.sin(ang)*L*ln/(n-1)}return pts}
// ---------- sangre fresca ----------
function bloodRun(x,sx,sy,L,k,w,seed,o={}){if(k<=0)return;const n=16,tot=L*clamp(k),A=[],B=[];let px=sx,py=sy;
  for(let i=0;i<=n;i++){const f=i/n,ww=w*(.55+.25*f)*(.85+.3*vn(f*4,seed));A.push([px-ww,py]);B.push([px+ww,py]);px+=(vn(f*3+seed,seed)-.5)*w*.25+(o.dx||0)*tot/n;py+=tot/n}
  const e=[px,py];x.fillStyle='rgba(60,0,6,.45)';x.beginPath();A.concat(B.reverse()).forEach((p,i)=>i?x.lineTo(p[0]+1.5,p[1]+2):x.moveTo(p[0]+1.5,p[1]+2));x.closePath();x.fill();
  x.fillStyle=o.col||'rgb(150,4,16)';x.beginPath();B.reverse();A.concat(B.slice().reverse()).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill();
  x.beginPath();x.ellipse(e[0],e[1],w*1.05,w*1.3,0,0,TAU);x.fill();
  x.strokeStyle='rgba(255,200,200,.45)';x.lineWidth=Math.max(1,w*.18);x.lineCap='round';x.beginPath();A.forEach((p,i)=>i?x.lineTo(p[0]+w*.35,p[1]):x.moveTo(p[0]+w*.35,p[1]));x.stroke();
  x.fillStyle='rgba(255,235,235,.75)';x.beginPath();x.ellipse(e[0]-w*.35,e[1]-w*.35,w*.22,w*.32,0,0,TAU);x.fill()}
function bloodPool(x,cx,cy,rx,ry,a=1){x.save();x.globalAlpha=a;x.translate(cx,cy);x.scale(1,ry/rx);rgrad(x,0,0,rx,[[0,'rgba(165,6,18,.96)'],[.75,'rgba(132,2,12,.94)'],[.92,'rgba(90,0,8,.85)'],[1,'rgba(90,0,8,0)']]);x.restore();
  x.save();x.globalAlpha=a;x.fillStyle='rgba(255,226,226,.55)';x.beginPath();x.ellipse(cx-rx*.3,cy-ry*.35,rx*.28,ry*.12,-.2,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(cx-rx*.45,cy-ry*.42,Math.max(1.5,rx*.04),0,TAU);x.fill();x.restore()}
// ---------- los dedos (vistos desde arriba, con la uña) ----------
function finger(x,bx,by,tx,ty,w,o={}){const dx=tx-bx,dy=ty-by,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,sk=o.glove?[66,118,214]:(o.col||[230,170,146]);
  const path=()=>{x.beginPath();x.moveTo(bx+nx*w,by+ny*w);x.lineTo(tx-ux*w+nx*w*.92,ty-uy*w+ny*w*.92);x.arc(tx-ux*w,ty-uy*w,w*.92,Math.atan2(ny,nx),Math.atan2(-ny,-nx),true);x.lineTo(bx-nx*w,by-ny*w);x.closePath()};
  x.save();x.filter='blur(10px)';x.translate(o.sx??14,o.sy??20);path();x.fillStyle=`rgba(0,0,0,${o.sa??.38})`;x.fill();x.restore();
  path();const gr=x.createLinearGradient(bx+nx*w,by+ny*w,bx-nx*w,by-ny*w);gr.addColorStop(0,rgbk(sk,.55));gr.addColorStop(.25,rgbk(sk,.95));gr.addColorStop(.42,rgbk(cmix(sk,[255,240,230],.35),1.04));gr.addColorStop(.75,rgbk(sk,.85));gr.addColorStop(1,rgbk(sk,.5));x.fillStyle=gr;x.fill();
  x.save();path();x.clip();
  if(o.glove){x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=w*.16;x.beginPath();x.moveTo(bx+nx*w*.3,by+ny*w*.3);x.lineTo(tx-ux*w*.6+nx*w*.32,ty-uy*w*.6+ny*w*.32);x.stroke();
    for(let i=0;i<9;i++){const s=L*(.15+.7*hash(i*3.1+(o.seed||0))),cx=bx+ux*s,cy=by+uy*s;x.strokeStyle='rgba(20,40,90,.3)';x.lineWidth=1.5;x.beginPath();x.moveTo(cx+nx*w*.8,cy+ny*w*.8);x.quadraticCurveTo(cx+ux*6,cy+uy*6,cx-nx*w*(.2+.5*hash(i)),cy-ny*w*(.2+.5*hash(i)));x.stroke()}}
  else{const nl=w*1.25,nb=[tx-ux*(nl+w*.1),ty-uy*(nl+w*.1)];x.save();x.translate(nb[0],nb[1]);x.rotate(Math.atan2(uy,ux));
    const ng=x.createLinearGradient(0,-w*.7,0,w*.7);ng.addColorStop(0,'rgb(206,150,140)');ng.addColorStop(.4,'rgb(244,206,198)');ng.addColorStop(1,'rgb(196,140,130)');x.fillStyle=ng;rr(x,0,-w*.66,nl+w*.18,w*1.32,w*.5);x.fill();
    x.fillStyle='rgba(252,246,240,.95)';rr(x,nl-w*.05,-w*.6,w*.26,w*1.2,w*.12);x.fill();x.strokeStyle='rgba(120,70,60,.55)';x.lineWidth=2;rr(x,0,-w*.66,nl+w*.18,w*1.32,w*.5);x.stroke();
    x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=w*.1;x.beginPath();x.moveTo(w*.2,-w*.3);x.lineTo(nl*.85,-w*.36);x.stroke();x.restore();
    for(const s of [w*2.6,w*2.9,w*5.4]){const cx=tx-ux*s,cy=ty-uy*s;x.strokeStyle='rgba(110,60,50,.3)';x.lineWidth=2;x.beginPath();x.moveTo(cx+nx*w*.7,cy+ny*w*.7);x.quadraticCurveTo(cx-ux*w*.2,cy-uy*w*.2,cx-nx*w*.6,cy-ny*w*.6);x.stroke()}}
  if(o.blood){x.fillStyle=`rgba(140,0,12,${.75*o.blood})`;x.beginPath();x.arc(tx-ux*w*.6,ty-uy*w*.6,w*.85,0,TAU);x.fill();x.fillStyle=`rgba(140,0,12,${.4*o.blood})`;x.beginPath();x.arc(tx-ux*w*1.8+nx*w*.3,ty-uy*w*1.8+ny*w*.3,w*.5,0,TAU);x.fill()}
  x.restore()}
// la piel se hunde y se pone blanca donde aprieta el dedo
function dimple(x,cx,cy,r,k){if(k<=0)return;rgrad(x,cx,cy,r*1.6,[[0,`rgba(255,240,232,${.35*k})`],[.45,`rgba(255,240,232,${.12*k})`],[.62,`rgba(80,30,30,${.3*k})`],[1,'rgba(80,30,30,0)']])}

// desenfoque de macro: nítido alrededor de (fx,fy), borroso lejos
function dofWorld(c,fx,fy,r0,r1,b=6){const [t,tx]=OFF(WW,WH);tx.filter=`blur(${b}px)`;tx.drawImage(c,0,0);tx.filter='none';tx.globalCompositeOperation='destination-in';const gr=tx.createRadialGradient(fx,fy,r0,fx,fy,r1);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');tx.fillStyle=gr;tx.fillRect(0,0,WW,WH);
  c.getContext('2d').drawImage(t,0,0);return c}
// ================== OBJETOS ==================
// ---------- el arañazo (día 1): una línea roja con un bulto, y casi invisibles, unos huevos blancos en el borde ----------
function scratchMark(x,cx,cy,k=0,eggs=1){x.save();x.lineCap='round';const A=[cx-26,cy-120],B=[cx+30,cy+110];
  x.filter='blur(8px)';x.strokeStyle='rgba(220,90,90,.38)';x.lineWidth=34;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.stroke();x.filter='none';
  for(let i=0;i<14;i++){const f0=i/14+hash(i*3.1)*.02,f1=f0+.05+hash(i*1.7)*.03;if(hash(i*5.5)<.15)continue;x.strokeStyle=`rgba(${120+hash(i)*40|0},14,18,${.7+.25*hash(i*2)})`;x.lineWidth=3.5+hash(i*4)*3;x.beginPath();x.moveTo(lerp(A[0],B[0],f0)+(hash(i)-.5)*3,lerp(A[1],B[1],f0));x.lineTo(lerp(A[0],B[0],f1),lerp(A[1],B[1],f1));x.stroke()}
  rgrad(x,A[0]+4,A[1]+6,48,[[0,'rgba(200,50,50,.75)'],[.5,'rgba(220,90,90,.4)'],[1,'rgba(220,90,90,0)']]);rgrad(x,A[0]-8,A[1]-6,18,[[0,'rgba(255,230,220,.45)'],[1,'rgba(255,230,220,0)']]);
  x.fillStyle='rgba(90,10,12,.9)';x.beginPath();x.arc(A[0]+4,A[1]+6,4,0,TAU);x.fill();
  if(eggs){for(let i=0;i<7;i++){x.save();x.translate(A[0]+10+(hash(i*2.2)-.5)*26,A[1]+14+(hash(i*3.3)-.5)*20);x.rotate(.6+hash(i)*.5);x.fillStyle='rgba(250,246,232,.9)';x.beginPath();x.ellipse(0,0,5.5,1.8,0,0,TAU);x.fill();x.restore()}}
  // las marcas de rascarse
  if(k>0){for(let i=0;i<5;i++){x.strokeStyle=`rgba(255,235,228,${.35*k})`;x.lineWidth=3;x.beginPath();x.moveTo(A[0]-40+i*16,A[1]-40);x.lineTo(A[0]-30+i*16,A[1]+60);x.stroke();x.strokeStyle=`rgba(210,80,80,${.3*k})`;x.lineWidth=5;x.beginPath();x.moveTo(A[0]-37+i*16,A[1]-36);x.lineTo(A[0]-27+i*16,A[1]+64);x.stroke()}}
  x.restore()}
// ---------- la etiqueta de la maleta (San José → Madrid), sin marcas ----------
function bagTag(x,cx,cy,ang){x.save();x.translate(cx,cy);x.rotate(ang);const w=250,h=640;
  x.save();x.filter='blur(12px)';x.fillStyle='rgba(20,20,40,.4)';x.fillRect(-w/2+18,-h/2+24,w,h);x.restore();
  const gr=x.createLinearGradient(-w/2,0,w/2,0);gr.addColorStop(0,'rgb(236,236,230)');gr.addColorStop(.5,'rgb(252,252,248)');gr.addColorStop(1,'rgb(224,224,218)');x.fillStyle=gr;rr(x,-w/2,-h/2,w,h,18);x.fill();
  x.fillStyle='rgb(40,120,90)';x.fillRect(-w/2,-h/2+70,w,46);x.fillStyle='rgb(250,250,246)';x.font='700 30px Inter';x.textAlign='center';x.fillText('EQUIPAJE',0,-h/2+104);
  x.fillStyle='rgb(30,30,34)';x.font='700 118px Inter';x.fillText('MAD',0,-h/2+250);x.font='500 30px Inter';x.fillText('SJO → MAD',0,-h/2+300);x.fillText('14 NOV',0,-h/2+340);
  for(let i=0;i<46;i++){const bw=1.5+hash(i*3.3)*5;x.fillRect(-w/2+22+i*4.6,-h/2+380,bw,110)}x.font='500 22px Inter';x.fillText('0 125 77 4410',0,-h/2+520);
  x.fillStyle='rgba(120,120,120,.9)';x.beginPath();x.arc(0,-h/2+36,13,0,TAU);x.fill();x.strokeStyle='rgba(70,70,70,.8)';x.lineWidth=5;x.beginPath();x.moveTo(0,-h/2+36);x.bezierCurveTo(-60,-h/2-80,80,-h/2-160,20,-h/2-260);x.stroke();x.restore()}
// ---------- las pinzas ----------
function forceps(x,tx,ty,ang,open,L=900){x.save();x.translate(tx,ty);x.rotate(ang);
  x.save();x.filter='blur(9px)';x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.moveTo(20,26);x.lineTo(L+20,-10);x.lineTo(L+20,60);x.closePath();x.fill();x.restore();
  [-1,1].forEach(s=>{const sp=s*open*.05;x.save();x.rotate(sp);const gr=x.createLinearGradient(0,-26,0,26);gr.addColorStop(0,'rgb(90,94,100)');gr.addColorStop(.35,'rgb(236,240,244)');gr.addColorStop(.6,'rgb(150,156,164)');gr.addColorStop(1,'rgb(70,74,80)');
    x.fillStyle=gr;x.beginPath();x.moveTo(0,-6);x.lineTo(L,-26);x.lineTo(L,26);x.lineTo(0,6);x.closePath();x.fill();x.strokeStyle='rgba(40,40,44,.6)';x.lineWidth=2;x.stroke();
    x.strokeStyle='rgba(60,60,64,.7)';x.lineWidth=2;for(let i=0;i<9;i++){x.beginPath();x.moveTo(8+i*10,-6.5);x.lineTo(8+i*10,6.5);x.stroke()}
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=4;x.beginPath();x.moveTo(30,-3);x.lineTo(L,-12);x.stroke();x.restore()});x.restore()}
// ---------- la batea de riñón (acero) ----------
function beanPts(cx,cy,s,ang,m=1){const P=[];for(let i=0;i<80;i++){const a=i/80*TAU;let rx=s*m,ry=s*.56*m;let px=Math.cos(a)*rx,py=Math.sin(a)*ry;const d=Math.exp(-Math.pow((a-PI*1.5),2)/.28);py+=d*ry*.42;P.push([cx+px*Math.cos(ang)-py*Math.sin(ang),cy+px*Math.sin(ang)+py*Math.cos(ang)])}return P}
function kidneyDish(x,cx,cy,s,ang){x.save();x.save();x.filter='blur(20px)';smoothPath(x,beanPts(cx+24,cy+34,s,ang));x.fillStyle='rgba(0,0,0,.45)';x.fill();x.restore();
  smoothPath(x,beanPts(cx,cy,s,ang));let gr=x.createLinearGradient(cx-s,cy-s,cx+s,cy+s);gr.addColorStop(0,'rgb(230,234,238)');gr.addColorStop(.3,'rgb(150,156,162)');gr.addColorStop(.55,'rgb(220,224,228)');gr.addColorStop(.8,'rgb(120,126,132)');gr.addColorStop(1,'rgb(200,204,208)');x.fillStyle=gr;x.fill();
  smoothPath(x,beanPts(cx,cy,s,ang,.88));gr=x.createLinearGradient(cx-s,cy,cx+s,cy);gr.addColorStop(0,'rgb(108,112,118)');gr.addColorStop(.25,'rgb(176,180,186)');gr.addColorStop(.5,'rgb(126,130,136)');gr.addColorStop(.75,'rgb(186,190,196)');gr.addColorStop(1,'rgb(98,102,108)');x.fillStyle=gr;x.fill();
  x.save();smoothPath(x,beanPts(cx,cy,s,ang,.88));x.clip();for(let i=0;i<5;i++){x.strokeStyle=`rgba(255,255,255,${.08+.1*hash(i)})`;x.lineWidth=20+hash(i*2)*40;x.beginPath();x.ellipse(cx,cy,s*(.3+.12*i),s*.3*(.3+.12*i)*1.6,ang,PI*1.1,PI*1.7);x.stroke()}x.restore();
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=5;smoothPath(x,beanPts(cx,cy,s,ang,.96));x.stroke();x.restore()}
// ---------- los dedos con guante (se usa finger con glove:1) ----------
// ---------- la venda: gasa manchada y esparadrapo ----------
function gauze(x,cx,cy,w,h,ang,o={}){x.save();x.translate(cx,cy);x.rotate(ang);
  x.save();x.filter=`blur(${o.sb??10}px)`;x.fillStyle=`rgba(0,0,0,${o.sa??.3})`;x.fillRect(-w/2+(o.sx??12),-h/2+(o.sy??18),w,h);x.restore();
  x.fillStyle='rgb(246,244,238)';x.fillRect(-w/2,-h/2,w,h);x.strokeStyle='rgba(150,150,140,.25)';x.lineWidth=1.2;for(let i=-w/2;i<w/2;i+=7){x.beginPath();x.moveTo(i,-h/2);x.lineTo(i+(hash(i)-.5)*3,h/2);x.stroke()}for(let j=-h/2;j<h/2;j+=7){x.beginPath();x.moveTo(-w/2,j);x.lineTo(w/2,j+(hash(j)-.5)*3);x.stroke()}
  // las manchas: amarilla (suero) y sangre seca
  const st=o.stain??1;if(st>0){rgrad(x,o.mx||0,o.my||0,w*.42,[[0,`rgba(214,180,90,${.6*st})`],[.7,`rgba(214,180,90,${.35*st})`],[1,'rgba(214,180,90,0)']]);
    for(let i=0;i<6;i++){const px=(o.mx||0)+(hash(i*3.3)-.5)*w*.35,py=(o.my||0)+(hash(i*4.4)-.5)*h*.35,r=w*(.06+.12*hash(i*5.5));rgrad(x,px,py,r,[[0,`rgba(120,14,14,${.85*st})`],[.7,`rgba(140,30,24,${.6*st})`],[1,'rgba(150,40,30,0)']])}}
  if(o.back){x.fillStyle='rgba(0,0,0,.08)';x.fillRect(-w/2,-h/2,w,h)}
  x.strokeStyle='rgba(200,196,186,.9)';x.lineWidth=3;x.strokeRect(-w/2,-h/2,w,h);x.restore()}
function tape(x,cx,cy,w,h,ang){x.save();x.translate(cx,cy);x.rotate(ang);x.fillStyle='rgba(250,250,246,.82)';x.fillRect(-w/2,-h/2,w,h);x.strokeStyle='rgba(180,180,170,.5)';x.lineWidth=1;for(let i=-w/2;i<w/2;i+=5){x.beginPath();x.moveTo(i,-h/2);x.lineTo(i,h/2);x.stroke()}
  x.fillStyle='rgba(120,110,100,.12)';x.fillRect(-w/2,-h/2,w,4);x.fillRect(-w/2,h/2-4,w,4);x.restore()}
// ---------- huevos (en filas, como tejas) ----------
function eggCluster(x,cx,cy,ang,rows,cols,s,o={}){x.save();x.translate(cx,cy);x.rotate(ang);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const px=c*s*.36+(r%2)*s*.18+(hash(r*7+c)-.5)*s*.1,py=r*s*.5+(hash(r*3+c*5)-.5)*s*.08;
    const hatched=o.hatch&&hash(r*13+c*7+(o.seed||0))<o.hatch;x.save();x.translate(px,py);x.rotate(-.35+(hash(r+c*3)-.5)*.25);
    x.save();x.filter='blur(2px)';x.fillStyle='rgba(60,10,10,.45)';x.beginPath();x.ellipse(2,4,s*.5,s*.17,0,0,TAU);x.fill();x.restore();
    const gr=x.createLinearGradient(0,-s*.17,0,s*.17);gr.addColorStop(0,hatched?'rgba(250,246,236,.55)':'rgb(255,253,244)');gr.addColorStop(.5,hatched?'rgba(236,228,214,.5)':'rgb(244,236,216)');gr.addColorStop(1,hatched?'rgba(200,190,170,.5)':'rgb(204,190,160)');
    x.fillStyle=gr;x.beginPath();x.ellipse(0,0,s*.5,s*.17,0,0,TAU);x.fill();x.strokeStyle='rgba(150,130,100,.55)';x.lineWidth=1.2;x.stroke();
    if(hatched){x.strokeStyle='rgba(150,130,100,.7)';x.beginPath();x.moveTo(s*.18,-s*.16);x.lineTo(s*.46,s*.02);x.stroke();x.fillStyle='rgba(120,20,20,.25)';x.beginPath();x.ellipse(s*.3,0,s*.15,s*.08,0,0,TAU);x.fill()}
    else{x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(-s*.1,-s*.07,s*.26,s*.04,0,0,TAU);x.fill()}x.restore()}
  x.restore()}
// ---------- la mosca (vista desde arriba): azul verdosa metálica, tres rayas en el tórax y la cara naranja ----------
function flyLegs(x,s,ph,walk){x.strokeStyle='rgb(14,14,16)';x.lineCap='round';x.lineJoin='round';
  [[-.02,.16,1],[.06,.18,0],[.14,.17,1]].forEach(([ax,spread,grp],i)=>{[-1,1].forEach(sd=>{const g=(grp+(sd>0?1:0))%2,sw=walk?Math.sin(ph*TAU+(g?PI:0))*.18:0,bx=s*ax,by=sd*s*.1,
    a1=sd*(PI/2-(i-1)*.75+sw*(i===1?1:.6)),k1=[bx+Math.cos(a1+(i-1)*-.3*sd)*s*.22,by+Math.sin(a1)*s*.22],k2=[k1[0]+Math.cos(a1-(i-1)*.5*sd)*s*.24*(1+.1*i),k1[1]+Math.sin(a1+.25*sd)*s*.2];
    x.lineWidth=s*.032;x.beginPath();x.moveTo(bx,by);x.lineTo(...k1);x.stroke();x.lineWidth=s*.024;x.beginPath();x.moveTo(...k1);x.lineTo(...k2);x.stroke();x.lineWidth=s*.014;x.beginPath();x.moveTo(...k2);x.lineTo(k2[0]+Math.cos(a1)*s*.08,k2[1]+Math.sin(a1)*s*.08);x.stroke();
    x.lineWidth=s*.006;for(let j=0;j<5;j++){const f=.2+j*.15,p=[lerp(k1[0],k2[0],f),lerp(k1[1],k2[1],f)];x.beginPath();x.moveTo(...p);x.lineTo(p[0]+s*.02,p[1]+sd*s*.025);x.stroke()}})})}
function flyDorsal(x,cx,cy,ang,s,o={}){x.save();x.translate(cx,cy);x.rotate(ang);// s = largo del cuerpo; +x hacia la cabeza
  if(o.shadow){x.save();x.filter=`blur(${s*.06}px)`;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(-s*.05+s*.06,s*.08,s*.5,s*.22,0,0,TAU);x.fill();x.restore()}
  flyLegs(x,s,o.ph||0,o.walk);
  // alas
  const wo=o.wing??.3;[-1,1].forEach(sd=>{x.save();x.translate(s*.06,sd*s*.05);x.rotate(PI+sd*wo);x.beginPath();x.ellipse(s*.42,0,s*.46,s*.15,0,0,TAU);const gr=x.createLinearGradient(0,-s*.15,s*.8,s*.15);gr.addColorStop(0,'rgba(200,210,230,.2)');gr.addColorStop(.5,'rgba(190,150,220,.16)');gr.addColorStop(1,'rgba(150,230,200,.14)');x.fillStyle=gr;x.fill();x.strokeStyle='rgba(30,30,36,.55)';x.lineWidth=s*.006;x.stroke();
    x.strokeStyle='rgba(30,30,36,.45)';[[-.06,.02],[-.02,.05],[.03,.09],[.07,.06]].forEach(([a,b])=>{x.beginPath();x.moveTo(s*.02,a*s);x.quadraticCurveTo(s*.4,b*s,s*.84,(a+b)*s*.5);x.stroke()});x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(s*.35,-s*.05,s*.16,s*.025,0,0,TAU);x.fill();x.restore()});
  // abdomen: azul verdoso metálico, bandas oscuras en los bordes de los segmentos, pelos negros
  const pelos=(n,cx0,cy0,rx,ry,dir,seed)=>{x.strokeStyle='rgba(8,8,10,.85)';x.lineWidth=Math.max(1,s*.005);for(let i=0;i<n;i++){const a=hash(seed+i*1.7)*TAU,rr2=Math.sqrt(hash(seed+i*2.9)),px=cx0+Math.cos(a)*rx*rr2,py=cy0+Math.sin(a)*ry*rr2,l=s*(.025+.035*hash(seed+i*3.3));x.beginPath();x.moveTo(px,py);x.lineTo(px+dir*l,py+Math.sin(a)*l*.6);x.stroke()}};
  {x.save();x.beginPath();x.ellipse(-s*.2,0,s*.25,s*.19,0,0,TAU);x.clip();
    const gr=x.createRadialGradient(-s*.2,-s*.06,s*.02,-s*.2,0,s*.27);gr.addColorStop(0,'rgb(70,150,140)');gr.addColorStop(.35,'rgb(28,100,104)');gr.addColorStop(.75,'rgb(12,48,64)');gr.addColorStop(1,'rgb(4,14,22)');x.fillStyle=gr;x.fillRect(-s*.5,-s*.3,s*.6,s*.6);
    x.fillStyle='rgba(40,70,140,.25)';x.beginPath();x.ellipse(-s*.26,s*.08,s*.16,s*.1,0,0,TAU);x.fill();
    [-.07,-.18,-.3].forEach((px,j)=>{x.strokeStyle='rgba(3,10,16,.7)';x.lineWidth=s*(.022-.004*j);x.beginPath();x.moveTo(px*s,-s*.2);x.quadraticCurveTo((px-.06)*s,0,px*s,s*.2);x.stroke()});
    for(let i=0;i<260;i++){x.fillStyle=`rgba(${hash(i)>.5?160:0},${hash(i)>.5?220:20},${hash(i)>.5?210:30},${.08+.12*hash(i*7)})`;x.fillRect(-s*.45+hash(i*1.3)*s*.5,-s*.19+hash(i*2.1)*s*.38,s*.008,s*.008)}
    x.filter=`blur(${Math.max(1,s*.02)}px)`;x.strokeStyle='rgba(200,240,230,.35)';x.lineWidth=s*.02;x.beginPath();x.ellipse(-s*.2,-s*.02,s*.17,s*.1,0,PI*1.15,PI*1.75);x.stroke();x.filter='none';x.restore();
    pelos(46,-s*.22,0,s*.24,s*.18,-1,11)}
  // tórax con las tres rayas
  {x.save();x.beginPath();x.ellipse(s*.08,0,s*.15,s*.155,0,0,TAU);x.clip();const gr=x.createRadialGradient(s*.07,-s*.05,s*.02,s*.08,0,s*.18);gr.addColorStop(0,'rgb(80,160,146)');gr.addColorStop(.4,'rgb(30,104,104)');gr.addColorStop(.85,'rgb(12,46,62)');gr.addColorStop(1,'rgb(4,12,20)');x.fillStyle=gr;x.fillRect(-s*.1,-s*.2,s*.4,s*.4);
    x.filter=`blur(${Math.max(1,s*.008)}px)`;x.strokeStyle='rgba(4,10,18,.85)';x.lineWidth=s*.024;[-.055,0,.055].forEach((py,j)=>{x.beginPath();x.moveTo(s*(j===1?.0:-.04),py*s);x.lineTo(s*.21,py*s*.85);x.stroke()});x.filter='none';
    for(let i=0;i<160;i++){x.fillStyle=`rgba(150,220,210,${.06+.1*hash(i*3)})`;x.fillRect(-s*.06+hash(i*1.9)*s*.28,-s*.15+hash(i*2.7)*s*.3,s*.007,s*.007)}x.restore();
    pelos(34,s*.08,0,s*.14,s*.14,-1,21);x.strokeStyle='rgb(8,8,10)';x.lineWidth=Math.max(1,s*.008);for(let i=0;i<10;i++){const sd=i<5?-1:1,px=s*(-.02+(i%5)*.045);x.beginPath();x.moveTo(px,sd*s*.13);x.lineTo(px-s*.05,sd*s*.19);x.stroke()}}
  // cabeza: ojos rojizos grandes (facetas), la cara naranja
  {x.fillStyle='rgb(40,18,12)';x.beginPath();x.ellipse(s*.25,0,s*.07,s*.17,0,0,TAU);x.fill();
    [-1,1].forEach(sd=>{x.save();x.beginPath();x.ellipse(s*.27,sd*s*.095,s*.075,s*.085,0,0,TAU);x.clip();const gr=x.createRadialGradient(s*.255,sd*s*.08,s*.01,s*.27,sd*s*.1,s*.095);gr.addColorStop(0,'rgb(214,96,52)');gr.addColorStop(.55,'rgb(160,46,22)');gr.addColorStop(1,'rgb(60,14,8)');x.fillStyle=gr;x.fillRect(s*.18,sd*s*.095-s*.1,s*.2,s*.2);
      x.fillStyle='rgba(30,6,2,.28)';for(let i=0;i<9;i++)for(let j=0;j<9;j++){x.beginPath();x.arc(s*(.2+i*.018+(j%2)*.009),sd*s*.095+s*(-.08+j*.019),s*.004,0,TAU);x.fill()}
      x.filter=`blur(${Math.max(1,s*.01)}px)`;x.fillStyle='rgba(255,220,190,.35)';x.beginPath();x.ellipse(s*.25,sd*s*.075,s*.03,s*.015,0,0,TAU);x.fill();x.filter='none';x.restore()});
    const gf=x.createLinearGradient(s*.22,0,s*.34,0);gf.addColorStop(0,'rgb(170,90,30)');gf.addColorStop(1,'rgb(226,150,60)');x.fillStyle=gf;x.beginPath();x.ellipse(s*.3,0,s*.05,s*.055,0,0,TAU);x.fill();
    pelos(10,s*.3,0,s*.04,s*.05,1,31);x.strokeStyle='rgb(20,14,10)';x.lineWidth=s*.008;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(s*.33,sd*s*.02);x.lineTo(s*.37,sd*s*.04);x.stroke()})}
  x.restore()}
