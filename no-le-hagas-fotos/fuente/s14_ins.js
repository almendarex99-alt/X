// ================== INSERTOS: Key West (recreación), las cartas, el libro de la garita y la caja, las doce fotos ==================
const [INS,ins]=OFF(W,H);
// paso de vídeo casero: color apagado, ruido, líneas y viñeta (no es la cámara de seguridad)
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,(o.dx||0),(o.dy||0),W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// líneas de texto simuladas (ilegibles a esta distancia)
function fakeText(x,X,Y,w,n,lh,seed,first,col){for(let i=0;i<n;i++){let px=X;const y=Y+i*lh,end=i===n-1?X+w*(.35+hash(seed+i)*.4):X+w;
  if(i===0&&first){x.fillStyle='rgb(30,26,22)';x.font='700 19px Bask';x.textAlign='left';x.fillText(first,X,y+5);px=X+x.measureText(first).width+8}
  x.fillStyle=col||'rgba(40,34,28,.62)';while(px<end-8){const ww=Math.min(end-px,14+hash(seed*7+i*13+px)*58);x.fillRect(px,y-4,ww,9);px+=ww+7}}}
// la mesa: madera oscura
function tableBG(x){x.fillStyle='rgb(46,34,24)';x.fillRect(0,0,W,H);for(let i=0;i<140;i++){x.strokeStyle=`rgba(${hash(i)>.5?20:90},${hash(i)>.5?14:66},${hash(i)>.5?8:44},${.12+hash(i*3)*.2})`;x.lineWidth=1+hash(i*5)*4;x.beginPath();const y=hash(i*7)*H;x.moveTo(0,y);x.bezierCurveTo(W*.3,y+(hash(i*2)-.5)*60,W*.7,y+(hash(i*4)-.5)*60,W,y+(hash(i*6)-.5)*40);x.stroke()}}
// papel con el borde recortado a mano
function paperClip(x,w,h,col,seed){x.beginPath();const pts=[];for(let i=0;i<=40;i++)pts.push([i/40*w,6+hash(seed+i*1.7)*10]);for(let i=0;i<=56;i++)pts.push([w-6-hash(seed+i*2.3)*10,i/56*h]);
  for(let i=40;i>=0;i--)pts.push([i/40*w,h-6-hash(seed+i*3.1)*12]);for(let i=56;i>=0;i--)pts.push([6+hash(seed+i*4.7)*9,i/56*h]);pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();
  x.fillStyle=col;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=40+hash(seed+i*2.2)*160,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,110,60,${.04+hash(i)*.06})`);gr.addColorStop(1,'rgba(150,110,60,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}}
// dibuja un lienzo sobre la mesa con escala/giro alrededor de un punto del lienzo
function onTable(x,src,fx,fy,cx,cy,s,rot,sh=1){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.translate(-fx,-fy);x.shadowColor=`rgba(0,0,0,${.7*sh})`;x.shadowBlur=40;x.shadowOffsetY=14;x.drawImage(src,0,0);x.restore()}
function lamp(x){const lg=x.createRadialGradient(W*.46,H*.5,80,W*.5,H*.55,H*.75);lg.addColorStop(0,'rgba(255,230,190,.10)');lg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=lg;x.fillRect(0,0,W,H)}
function stampRec(x,cx,cy,a,rot=-.12){x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=a;x.strokeStyle='rgb(170,40,40)';x.lineWidth=5;x.strokeRect(-150,-38,300,76);x.font='700 40px Inter';x.fillStyle='rgb(170,40,40)';x.textAlign='center';x.fillText('RECREACIÓN',0,15);x.restore()}
// texto a mano que aparece letra a letra (k de 0 a 1); devuelve dónde acaba
function writeOn(x,txt,X,Y,k,font,col,jit=1,seed=1){x.font=font;x.fillStyle=col;x.textAlign='left';const n=Math.floor(txt.length*clamp(k)+1e-4);let px=X;
  for(let i=0;i<txt.length;i++){const w=x.measureText(txt[i]).width;if(i<n){x.save();x.translate(px,Y+(hash(seed+i*1.3)-.5)*2*jit);x.rotate((hash(seed+i*2.7)-.5)*.05*jit);x.fillText(txt[i],0,0);x.restore()}px+=w}return px}
// matriz de cámara de inserto: escala s alrededor del punto (fx,fy) del lienzo, puesto en (cx,cy)
function insXf(x,fx,fy,cx,cy,s,rot=0){x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.translate(-fx,-fy)}

// ---------- 1) Key West: el atlas y el cuaderno («Robert did it») ----------
const MPW=900,MPH=1250,[MAP,mapc]=OFF(MPW,MPH);let MAP_OK=0;
const MPK=88,mp=(lon,lat)=>[30+(lon+88.4)*MPK,220+(31.5-lat)*MPK*1.12];
const FL_SH=[[-87.6,31.0],[-85.0,31.0],[-85.0,30.75],[-84.85,30.7],[-82.2,30.57],[-82.05,30.75],[-81.45,30.72],[-81.3,30.2],[-81.15,29.6],[-80.7,28.75],[-80.55,28.4],[-80.6,28.0],[-80.35,27.4],[-80.05,26.75],[-80.1,26.0],[-80.3,25.45],[-80.45,25.2],[-80.85,25.15],[-81.15,25.2],[-81.3,25.7],[-81.75,25.95],[-81.95,26.5],[-82.25,26.85],[-82.65,27.45],[-82.75,27.95],[-82.65,28.45],[-82.75,28.95],[-83.1,29.2],[-83.6,29.85],[-84.1,30.05],[-84.4,29.92],[-85.0,29.65],[-85.35,29.7],[-85.5,30.0],[-86.3,30.38],[-87.2,30.35],[-87.5,30.28],[-87.6,30.5]];
const NB_SH=[[-88.6,31.7],[-80.9,31.7],[-81.2,31.2],[-81.45,30.72],[-82.05,30.75],[-82.2,30.57],[-84.85,30.7],[-85.0,31.0],[-87.6,31.0],[-87.6,30.5],[-87.5,30.28],[-88.0,30.4],[-88.6,30.3]];
const CU_SH=[[-85.2,21.6],[-84.95,21.86],[-84.3,22.6],[-83.4,22.95],[-82.4,23.15],[-81.6,23.15],[-80.6,23.05],[-79.6,22.7],[-78.0,22.3],[-78.0,21.0],[-85.2,21.0]];
const KEYS=[[-80.42,25.18],[-80.55,25.03],[-80.72,24.9],[-80.9,24.78],[-81.08,24.7],[-81.28,24.66],[-81.45,24.63],[-81.6,24.6],[-81.78,24.56]];
const KW=mp(-81.78,24.56);
function buildMap(){if(MAP_OK)return;MAP_OK=1;const x=mapc;x.save();paperClip(x,MPW,MPH,'rgb(238,232,214)',41);
  const sea='rgb(196,210,212)',land='rgb(236,226,196)',poly=(S,fill,stroke)=>{x.beginPath();S.forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.fillStyle=fill;x.fill();if(stroke){x.strokeStyle=stroke;x.lineWidth=2;x.stroke()}};
  x.fillStyle=sea;x.fillRect(30,180,MPW-60,MPH-300);
  // líneas de costa repetidas (estilo atlas antiguo)
  [FL_SH,NB_SH,CU_SH].forEach(S=>{for(let r=4;r>=1;r--){x.save();x.beginPath();S.forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.strokeStyle=`rgba(90,120,130,${.12/r})`;x.lineWidth=r*9;x.stroke();x.restore()}});
  poly(NB_SH,'rgb(226,216,186)','rgba(70,60,50,.8)');poly(CU_SH,'rgb(226,216,186)','rgba(70,60,50,.8)');poly(FL_SH,land,'rgba(60,50,40,.9)');
  // la frontera del estado (discontinua)
  x.save();x.setLineDash([10,6]);x.strokeStyle='rgba(120,40,40,.75)';x.lineWidth=2;x.beginPath();FL_SH.slice(0,7).forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();x.restore();
  // los cayos
  x.strokeStyle='rgba(60,50,40,.55)';x.lineWidth=1.5;x.beginPath();KEYS.forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();
  KEYS.forEach(([a,b],i)=>{const q=mp(a,b);x.fillStyle=land;x.strokeStyle='rgba(60,50,40,.9)';x.lineWidth=1.5;x.beginPath();x.ellipse(q[0],q[1],7+hash(i)*5,3.5,-.35,0,7);x.fill();x.stroke()});
  // meridianos y paralelos
  x.strokeStyle='rgba(80,90,100,.25)';x.lineWidth=1;x.font='16px Bask';x.fillStyle='rgba(60,60,70,.7)';
  for(let lon=-88;lon<=-80;lon+=2){const a=mp(lon,31.4),b=mp(lon,21.6);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.textAlign='center';x.fillText(`${-lon}° O`,a[0],196)}
  for(let lat=22;lat<=30;lat+=2){const a=mp(-88.3,lat),b=mp(-78.2,lat);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.textAlign='left';x.fillText(`${lat}° N`,a[0]+4,a[1]-4)}
  // rótulos
  x.fillStyle='rgba(40,34,28,.9)';x.textAlign='center';x.font='700 40px Bask';const fl=mp(-81.65,28.3);'FLORIDA'.split('').forEach((c,i)=>x.fillText(c,fl[0]-108+i*36,fl[1]));
  x.font='italic 26px Bask';x.fillStyle='rgba(40,70,90,.8)';const gm=mp(-85.6,27.1);x.fillText('GOLFO',gm[0],gm[1]);x.fillText('DE MÉXICO',gm[0],gm[1]+32);
  x.save();const at=mp(-78.95,28.6);x.translate(...at);x.rotate(-Math.PI/2);x.font='italic 22px Bask';x.fillText('OCÉANO ATLÁNTICO',0,0);x.restore();
  x.font='700 28px Bask';x.fillStyle='rgba(40,34,28,.8)';const cu=mp(-80.9,22.2);x.fillText('CUBA',cu[0],cu[1]);x.font='20px Bask';const ga=mp(-84.0,31.3);x.fillText('GEORGIA',ga[0],ga[1]);const al=mp(-87.4,31.3);x.fillText('ALABAMA',al[0],al[1]);
  [['Tallahassee',-84.28,30.44,1,-1],['Tampa',-82.46,27.95,1,1],['Miami',-80.19,25.77,-1,1],['Key West',-81.78,24.56,1,1]].forEach(([n,a,b,sd,vs])=>{const q=mp(a,b);x.fillStyle='rgb(30,26,22)';x.beginPath();x.arc(q[0],q[1],5,0,7);x.fill();
    x.font=(n==='Key West'?'700 ':'')+'21px Bask';x.textAlign=sd>0?'left':'right';x.fillText(n,q[0]+sd*10,q[1]+(vs>0?24:-10))});
  // cabecera de la página
  x.fillStyle='rgb(40,34,28)';x.font='700 24px Inter';x.textAlign='left';x.fillText('ATLAS ESCOLAR',40,84);x.textAlign='right';x.font='500 20px Inter';x.fillText('AMÉRICA DEL NORTE · FLORIDA',860,84);x.fillRect(40,98,820,3);
  x.textAlign='left';x.font='italic 22px Bask';x.fillText('Escala 1 : 4 000 000',40,138);x.fillRect(40,1120,180,6);x.fillStyle='rgb(238,232,214)';x.fillRect(130,1121,90,4);x.fillStyle='rgb(40,34,28)';x.font='18px Bask';x.fillText('0',36,1148);x.fillText('100 km',196,1148);
  x.textAlign='center';x.font='20px Bask';x.fillText('— 47 —',450,1200);x.restore()}
// el cuaderno: tres renglones de lápiz de un niño (recreación)
const NBW=900,NBH=1200,[NBK,nbk]=OFF(NBW,NBH);let NBK_OK=0;
const NB_LINES=['Robert did it.','Robert did it.','It was Robert!'],NB_Y0=360,NB_LH=96;
function buildNb(){if(NBK_OK)return;NBK_OK=1;const x=nbk;x.save();paperClip(x,NBW,NBH,'rgb(240,238,226)',57);
  x.strokeStyle='rgba(90,130,170,.45)';x.lineWidth=2;for(let y=NB_Y0-NB_LH+8;y<NBH-40;y+=NB_LH/2){x.beginPath();x.moveTo(0,y);x.lineTo(NBW,y);x.stroke()}
  x.strokeStyle='rgba(200,70,70,.55)';x.beginPath();x.moveTo(120,0);x.lineTo(120,NBH);x.stroke();
  [260,600,940].forEach(y=>{x.fillStyle='rgb(46,34,24)';x.beginPath();x.arc(50,y,16,0,7);x.fill()});
  x.font='500 22px Inter';x.fillStyle='rgba(60,60,80,.55)';x.textAlign='left';x.fillText('NAME ____________________',150,120);x.fillText('DATE ________',620,120);
  // las dos primeras líneas ya escritas (lápiz gris, apretando)
  for(let i=0;i<2;i++)writeOn(x,NB_LINES[i],160+i*6,NB_Y0+i*NB_LH,1,'88px Kid','rgba(54,54,60,.86)',2.2,i*17+3);
  x.restore()}
const MP_CIRC=[.3,1.05],MP_PUSH=[.55,3.1],MP_TAG=[2.85,3.75],MP_CUT=3.88,NB_WRITE=[4.55,6.4];
function mapShot(g,t){const u=t-LT(1);tableBG(ins);
  if(u<MP_CUT){buildMap();const k=ez(u,MP_PUSH[0],MP_PUSH[1]);const s=lerp(.98,2.0,k),fx=lerp(MPW/2,KW[0]-20,k),fy=lerp(MPH/2,KW[1]+30,k);
    ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(-.025,-.01,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(MAP,0,0);ins.shadowColor='transparent';
    // el círculo de rotulador rojo alrededor de Key West
    const kc=seg01(u,MP_CIRC[0],MP_CIRC[1]);if(kc>0){ins.strokeStyle='rgba(196,28,28,.88)';ins.lineWidth=5.5;ins.lineCap='round';ins.beginPath();
      for(let i=0;i<=64*kc;i++){const a=-2.2+i/64*6.9,r=1+.07*Math.sin(i*.37);ins.lineTo(KW[0]+Math.cos(a)*62*r,KW[1]+6+Math.sin(a)*38*r)}ins.stroke()}
    const kt=seg01(u,MP_TAG[0],MP_TAG[1]);if(kt>0){writeOn(ins,'Robert · 1904',KW[0]-170,KW[1]+100,kt,'700 46px Hand','rgba(196,28,28,.92)',1,9)}
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'ARCHIVO',sub:'KEY WEST (FLORIDA) · 1904'};return}
  buildNb();const v=u-MP_CUT,k=ez(v,0,3.4);const s=lerp(1.02,1.32,k),fy=lerp(NBH*.45,NB_Y0+NB_LH*1.2,k);
  ins.save();insXf(ins,NBW/2,fy,W/2,H*.47,s,-.04);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NBK,0,0);ins.shadowColor='transparent';
  writeOn(ins,NB_LINES[2],172,NB_Y0+2*NB_LH,seg01(u,NB_WRITE[0],NB_WRITE[1]),'88px Kid','rgba(48,48,56,.9)',2.2,41);
  stampRec(ins,640,NB_Y0+3*NB_LH+90,.85*ez(u,NB_WRITE[1]-.2,NB_WRITE[1]+.1),-.1);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'«LO HIZO ROBERT»'}}

// ---------- 2) el museo: el cartel del permiso y la pared de cartas (recreación) ----------
const CDW=760,CDH=520,[CRD,crd]=OFF(CDW,CDH);let CRD_OK=0;
function buildCard(){if(CRD_OK)return;CRD_OK=1;const x=crd;x.fillStyle='rgb(30,24,18)';x.fillRect(0,0,CDW,CDH);x.fillStyle='rgb(240,236,224)';x.fillRect(18,18,CDW-36,CDH-36);
  x.strokeStyle='rgba(40,34,28,.6)';x.lineWidth=2;x.strokeRect(40,40,CDW-80,CDH-80);x.fillStyle='rgb(36,30,26)';x.textAlign='center';
  x.font='700 50px Bask';x.fillText('PLEASE',CDW/2,140);x.font='700 58px Bask';x.fillText('ASK PERMISSION',CDW/2,222);x.font='700 44px Bask';x.fillText('BEFORE TAKING',CDW/2,300);x.fillText('A PHOTOGRAPH',CDW/2,358);
  x.font='italic 28px Bask';x.fillStyle='rgba(36,30,26,.8)';x.fillText('Thank you.',CDW/2,430)}
const LWW=1500,LWH=2300,[LWL,lwl]=OFF(LWW,LWH);let LWL_OK=0;
const LT_MAIN={x:750,y:1150,w:600,h:700,rot:.035};
const LET_TXT=['Dear Robert,','I am sorry I took your','picture without asking.','Please forgive me','and let us be.','                   — J.'];
function buildWall(){if(LWL_OK)return;LWL_OK=1;const x=lwl;x.fillStyle='rgb(54,62,56)';x.fillRect(0,0,LWW,LWH);
  for(let i=0;i<4000;i++){x.fillStyle=`rgba(${hash(i)>.5?255:0},${hash(i)>.5?255:0},${hash(i)>.5?255:0},.03)`;x.fillRect(hash(i*3.1)*LWW,hash(i*7.7)*LWH,3,3)}
  const paper=(cx,cy,w,h,rot,kind,seed)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=14;x.shadowOffsetY=6;
    const col=kind===0?'rgb(232,226,206)':kind===1?'rgb(244,242,232)':kind===2?'rgb(214,200,170)':'rgb(236,232,220)';x.fillStyle=col;x.fillRect(-w/2,-h/2,w,h);x.shadowColor='transparent';
    if(kind===1){x.strokeStyle='rgba(90,130,170,.35)';x.lineWidth=1.5;for(let y=-h/2+40;y<h/2-10;y+=26){x.beginPath();x.moveTo(-w/2,y);x.lineTo(w/2,y);x.stroke()}}
    if(kind===0){x.strokeStyle='rgba(120,100,70,.35)';x.beginPath();x.moveTo(-w/2,-h/2);x.lineTo(0,h*.08);x.lineTo(w/2,-h/2);x.stroke();x.fillStyle='rgba(150,60,50,.6)';x.fillRect(w/2-62,-h/2+14,46,52)}
    const ink=hash(seed*1.7)>.5?'rgba(30,40,110,.55)':'rgba(30,30,36,.55)';if(kind!==0)fakeText(x,-w/2+24,-h/2+44,w-48,Math.max(2,Math.floor((h-70)/26)),26,seed,null,ink);else fakeText(x,-w*.2,0,w*.55,3,24,seed,null,ink);
    x.fillStyle=['rgb(190,40,40)','rgb(40,90,170)','rgb(230,190,40)','rgb(60,150,80)'][(hash(seed*5.3)*4)|0];x.beginPath();x.arc(0,-h/2+14,9,0,7);x.fill();x.restore()};
  let n=0;for(let gy=0;gy<11;gy++)for(let gx=0;gx<7;gx++){const cx=gx*230+60+hash(n*3.3)*80,cy=gy*220+60+hash(n*5.9)*70,kind=(hash(n*2.1)*4)|0,w=kind===0?260:kind===3?220:200+hash(n)*60,h=kind===0?160:kind===3?150:240+hash(n*7)*80;
    if(Math.abs(cx-LT_MAIN.x)<330&&Math.abs(cy-LT_MAIN.y)<380&&hash(n*9.9)>.3){n++;continue}paper(cx,cy,w,h,(hash(n*4.4)-.5)*.5,kind,n+1);n++}
  // la carta legible (en inglés, recreación)
  x.save();x.translate(LT_MAIN.x,LT_MAIN.y);x.rotate(LT_MAIN.rot);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=20;x.shadowOffsetY=8;x.fillStyle='rgb(246,243,232)';x.fillRect(-LT_MAIN.w/2,-LT_MAIN.h/2,LT_MAIN.w,LT_MAIN.h);x.shadowColor='transparent';
  x.strokeStyle='rgba(90,130,170,.35)';x.lineWidth=1.5;for(let y=-LT_MAIN.h/2+80;y<LT_MAIN.h/2-20;y+=70){x.beginPath();x.moveTo(-LT_MAIN.w/2,y);x.lineTo(LT_MAIN.w/2,y);x.stroke()}
  LET_TXT.forEach((s,i)=>writeOn(x,s,-LT_MAIN.w/2+40,-LT_MAIN.h/2+138+i*70,1,'52px Hand','rgba(26,36,110,.94)',1.2,i*13+5));
  x.fillStyle='rgb(190,40,40)';x.beginPath();x.arc(0,-LT_MAIN.h/2+18,11,0,7);x.fill();x.restore()}
const LW_CUT=3.98,LW_PUSH=[4.6,7.4];
function lettersShot(g,t){const u=t-LT(2);
  if(u<LW_CUT){buildCard();const k=ez(u,0,LW_CUT);ins.fillStyle='rgb(54,62,56)';ins.fillRect(0,0,W,H);for(let i=0;i<900;i++){ins.fillStyle=`rgba(255,255,255,${.02+hash(i)*.02})`;ins.fillRect(hash(i*3.1)*W,hash(i*7.7)*H,3,3)}
    // el canto del cristal de la vitrina a la izquierda
    ins.fillStyle='rgba(200,214,220,.06)';ins.fillRect(0,0,150,H);ins.fillStyle='rgba(220,230,236,.25)';ins.fillRect(148,0,4,H);
    ins.save();insXf(ins,CDW/2,CDH/2,W*.55,H*.47,lerp(1.08,1.3,k),.01);ins.shadowColor='rgba(0,0,0,.6)';ins.shadowBlur=30;ins.shadowOffsetY=10;ins.drawImage(CRD,0,0);ins.restore();
    const sp=ins.createRadialGradient(W*.55,H*.3,50,W*.55,H*.45,H*.7);sp.addColorStop(0,'rgba(255,236,200,.12)');sp.addColorStop(1,'rgba(0,0,0,.55)');ins.fillStyle=sp;ins.fillRect(0,0,W,H);
    vhsPass(g,INS,t,{sat:.5,sep:.1,soft:.8});SHOT={kind:'ins',label:'RECREACIÓN',sub:'«PIDA PERMISO ANTES DE HACER FOTOS»'};return}
  buildWall();const k=ez(u,LW_PUSH[0],LW_PUSH[1]);const s=lerp(.74,1.55,k),fx=lerp(LWW/2,LT_MAIN.x,k),fy=lerp(LWH/2,LT_MAIN.y-60,k);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(0,-.03,k));ins.drawImage(LWL,0,0);ins.restore();
  const sp=ins.createRadialGradient(W*.5,H*.45,80,W*.5,H*.5,H*.75);sp.addColorStop(0,'rgba(255,236,200,.08)');sp.addColorStop(1,'rgba(0,0,0,.6)');ins.fillStyle=sp;ins.fillRect(0,0,W,H);
  vhsPass(g,INS,t,{sat:.5,sep:.1,soft:.8});SHOT={kind:'ins',label:'RECREACIÓN',sub:'«PERDÓNAME POR LA FOTO»'}}

// ---------- 3) el libro de la garita (1997) y la caja de la donación con la nota ----------
const LBW=900,LBH=1250,[LBK,lbk]=OFF(LBW,LBH);let LBK_OK=0;
const LB_ROWS=[['15-11','22:00','Relevo. Rondas sin novedad.'],['15-11','03:00','Ronda salas 1-2-3. Sin novedad.'],['16-11','22:00','Relevo. Sin novedad.'],['16-11','04:10','Gotera en almacén. Avisado.']],
  LB_NEW=['Caja de donación en garita:','muñeco antiguo, con una nota.','Por la mañana, a SALA 2.'],LB_Y0=330,LB_LH=74;
function buildLb(){if(LBK_OK)return;LBK_OK=1;const x=lbk;x.save();paperClip(x,LBW,LBH,'rgb(236,232,212)',73);
  x.fillStyle='rgb(36,40,56)';x.font='700 30px Inter';x.textAlign='left';x.fillText('LIBRO DE INCIDENCIAS',50,84);x.font='500 20px Inter';x.fillText('VIGILANCIA NOCTURNA · TURNO 22:00 – 08:00',50,118);
  x.textAlign='right';x.font='500 22px Inter';x.fillText('MES:',585,84);x.fillRect(50,134,800,3);x.textAlign='left';x.font='700 44px Hand';x.fillStyle='rgba(26,36,110,.95)';x.fillText('Noviembre 1997',598,88);
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,80)';[['FECHA',50],['HORA',160],['INCIDENCIA',260],['FIRMA',760]].forEach(([s,X])=>x.fillText(s,X,LB_Y0-80));
  x.strokeStyle='rgba(40,40,70,.3)';x.lineWidth=1.4;for(let i=0;i<12;i++){const y=LB_Y0-60+i*LB_LH;x.beginPath();x.moveTo(40,y+LB_LH*.0+52);x.lineTo(860,y+52);x.stroke()}
  [148,248,748].forEach(X=>{x.beginPath();x.moveTo(X,LB_Y0-110);x.lineTo(X,LBH-60);x.stroke()});
  LB_ROWS.forEach((r,i)=>{const y=LB_Y0+i*LB_LH;writeOn(x,r[0],56,y,1,'40px Hand','rgba(26,36,110,.92)',1,i*7+1);writeOn(x,r[1],164,y,1,'40px Hand','rgba(26,36,110,.92)',1,i*7+2);writeOn(x,r[2],262,y,1,'40px Hand','rgba(26,36,110,.92)',1,i*7+3);
    x.strokeStyle='rgba(26,36,110,.85)';x.lineWidth=2;x.beginPath();x.moveTo(770,y-6);for(let k=0;k<=12;k++)x.lineTo(770+k*6,y-6-Math.sin(k*1.9)*9);x.stroke()});
  x.restore()}
// el muñeco tumbado en la caja: se pinta de pie, de frente, y se gira 90º (la luz entra «desde arriba»)
const [DBX,dbx]=OFF(W,H);let DBX_OK=0,DBX_PEL=[W/2,H/2];
function buildDollBox(){if(DBX_OK)return;DBX_OK=1;dbx.clearRect(0,0,W,H);const cam=aimCam({x:0,y:.44,z:1.12},[0,.42,0],1500),K=cam3(cam);
  const p=dollStand(0,0,0);p.hands=[[-.03,.46,.075],[.035,.48,.08]];p.elb=[[-1,-.3,.2],[1,-.3,.2]];p.hp=-.02;const J=dollJ(p);
  dollDraw(dbx,K,J,{lit:()=>.92,lpos:[-.5,1.1,1.2]});DBX_PEL=K.P(...J.pel)}
const BXW=1000,BXH=1500,[BOX,bxc]=OFF(BXW,BXH);let BOX_OK=0;
const NOTE={x:700,y:1170,w:360,h:210,rot:.1};
function buildBox(){if(BOX_OK)return;BOX_OK=1;buildDollBox();const x=bxc;x.fillStyle='rgb(150,112,70)';x.fillRect(0,0,BXW,BXH);
  x.fillStyle='rgb(96,70,44)';x.fillRect(70,70,BXW-140,BXH-140);
  for(let i=0;i<60;i++){x.strokeStyle=`rgba(60,40,20,${.05+hash(i)*.08})`;x.lineWidth=1+hash(i*2)*2;x.beginPath();const y=hash(i*5)*BXH;x.moveTo(0,y);x.lineTo(BXW,y+(hash(i*3)-.5)*20);x.stroke()}
  // el papel de seda arrugado
  for(let i=0;i<220;i++){const cx=110+hash(i*3.7)*(BXW-220),cy=110+hash(i*6.1)*(BXH-220),r=50+hash(i*1.9)*110,n=6;x.beginPath();for(let k=0;k<n;k++){const a=k/n*6.283+hash(i+k)*.6,rr=r*(.6+hash(i*7+k)*.5);k?x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):x.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath();
    const l=200+hash(i*9.3)*45;x.fillStyle=`rgba(${l},${l-4},${l-14},.5)`;x.fill();x.strokeStyle='rgba(120,110,96,.25)';x.lineWidth=1.5;x.stroke()}
  // el muñeco
  x.save();x.translate(BXW*.48,BXH*.47);x.rotate(-Math.PI/2+.12);x.scale(.72,.72);x.translate(-DBX_PEL[0],-DBX_PEL[1]+20);x.shadowColor='rgba(40,28,16,.75)';x.shadowBlur=36;x.shadowOffsetY=10;x.drawImage(DBX,0,0);x.restore();
  // la nota, a sus pies
  x.save();x.translate(NOTE.x,NOTE.y);x.rotate(NOTE.rot);x.shadowColor='rgba(40,28,16,.6)';x.shadowBlur=16;x.shadowOffsetY=6;x.fillStyle='rgb(228,216,182)';x.fillRect(-NOTE.w/2,-NOTE.h/2,NOTE.w,NOTE.h);x.shadowColor='transparent';
  x.strokeStyle='rgba(120,90,50,.25)';x.lineWidth=2;x.strokeRect(-NOTE.w/2+8,-NOTE.h/2+8,NOTE.w-16,NOTE.h-16);
  writeOn(x,'No le hagáis fotos',-NOTE.w/2+26,-NOTE.h/2+82,1,'700 46px Hand','rgba(30,24,20,.92)',1.4,61);writeOn(x,'sin pedirle permiso.',-NOTE.w/2+26,-NOTE.h/2+148,1,'700 46px Hand','rgba(30,24,20,.92)',1.4,77);x.restore();
  // la solapa con el rotulador
  x.save();x.translate(BXW/2,40);x.font='700 54px Hand';x.fillStyle='rgba(20,20,24,.85)';x.textAlign='center';x.fillText('DONACIÓN · SALA 2',0,18);x.restore()}
const LB_WRITE=[2.3,4.95],NT_CUT=5.18,NT_PUSH=[7.3,8.6];
function noteShot(g,t){const u=t-LT(3);tableBG(ins);
  if(u<NT_CUT){buildLb();const k=ez(u,0,NT_CUT);const yN=LB_Y0+LB_ROWS.length*LB_LH,s=lerp(1.0,1.28,k),fy=lerp(LBH*.46,yN,k),fx=lerp(LBW/2,LBW*.5,k);
    ins.save();insXf(ins,fx,fy,W/2,H*.48,s,-.02);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(LBK,0,0);ins.shadowColor='transparent';
    const kw=seg01(u,LB_WRITE[0],LB_WRITE[1]),tot=LB_NEW.join('').length+10;let acc=0;const ch=kw*tot;
    writeOn(ins,'16-11',56,yN,clamp(ch/5),'40px Hand','rgba(26,36,110,.95)',1,91);writeOn(ins,'23:05',164,yN,clamp((ch-5)/5),'40px Hand','rgba(26,36,110,.95)',1,92);acc=10;
    LB_NEW.forEach((s,i)=>{writeOn(ins,s,262,yN+i*LB_LH*.62,clamp((ch-acc)/s.length),'40px Hand','rgba(26,36,110,.95)',1,93+i);acc+=s.length});
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.12,soft:.75});SHOT={kind:'ins',label:'GARITA',sub:'LIBRO DE INCIDENCIAS · 1997'};return}
  buildBox();const k1=ez(u,NT_CUT,NT_PUSH[0]),k2=ez(u,NT_PUSH[0],NT_PUSH[1]);const s=lerp(lerp(.98,1.12,k1),1.95,k2),fx=lerp(BXW/2,NOTE.x,k2),fy=lerp(BXH*.48,NOTE.y,k2);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(-.02,-.1,k2));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=50;ins.shadowOffsetY=18;ins.drawImage(BOX,0,0);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.55,sep:.12,soft:.75});SHOT={kind:'ins',label:'GARITA',sub:'LA DONACIÓN · 16-11-1997'}}

// ---------- 4) las doce fotos del carrete: en todas mira al objetivo ----------
const PRW=420,PRH=630;let PRM_OK=0;const [PRC0,prc0]=OFF(W,H);
function buildPrintsSrc(){if(PRM_OK)return;PRM_OK=1;const ls=sState('flash',FL_AT[0]+.01);ls.people=[];const E=FLASH.dir.slice();
  ls.dollP=dollLook(dollSit(),E);ls.mode='flashd';ls.flash=1;ls.lpos=E;ls.dollBias=.12;const cam=aimCam({x:E[0],y:E[1],z:E[2]},[.3,.74,3.22],1500);const {K}=salaFrame(prc0,ls,cam);
  // el reflejo del flash en el cristal de la vitrina
  const gp=K.P(E[0],E[1],VIT.z0);PRM_OK={K,glare:gp,ctr:K.P(.3,.74,3.22)}}
function printTile(x,i,X,Y,w,h){const S=PRM_OK,cw=760+hash(i*3.1)*120,ch=cw*1.5,cx=S.ctr[0]+(hash(i*5.7)-.5)*80,cy=S.ctr[1]+(hash(i*2.3)-.5)*90;x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();
  x.filter=`contrast(1.12) saturate(.9) sepia(.12) brightness(${(1.0+(hash(i*8.1)-.5)*.14).toFixed(3)})`;x.drawImage(PRC0,cx-cw/2,cy-ch/2,cw,ch,X,Y,w,h);x.filter='none';
  if(S.glare){const gx=X+(S.glare[0]-(cx-cw/2))/cw*w+(hash(i*4.4)-.5)*20,gy=Y+(S.glare[1]-(cy-ch/2))/ch*h,r=w*.14,gr=x.createRadialGradient(gx,gy,0,gx,gy,r);gr.addColorStop(0,'rgba(255,255,250,.95)');gr.addColorStop(.25,'rgba(255,255,240,.5)');gr.addColorStop(1,'rgba(255,255,240,0)');x.fillStyle=gr;x.fillRect(gx-r,gy-r,2*r,2*r)}
  const vg=x.createRadialGradient(X+w/2,Y+h*.5,w*.2,X+w/2,Y+h*.5,w*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=vg;x.fillRect(X,Y,w,h);
  x.fillStyle='rgba(255,140,40,.92)';x.font=`${Math.round(w*.075)}px VT`;x.textAlign='right';x.fillText("'97 11 17",X+w-w*.06,Y+h-h*.04);x.restore()}
const PR_TILES=[];
function prTile(i){if(PR_TILES[i])return PR_TILES[i];const w=PRW*2,h=PRH*2,[c,x]=OFF(w,h);x.fillStyle='#111';x.fillRect(0,0,w,h);printTile(x,i,0,0,w,h);
  x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(0,0);x.lineTo(w*.6,0);x.lineTo(0,h*.5);x.fill();return PR_TILES[i]=c}
const PR_DEAL=[.2,1.95],PR_PUSH=[3.25,4.4],PR_HERO=4;
function printsShot(g,t){const u=t-LT(7);buildPrintsSrc();tableBG(ins);
  const k=ez(u,PR_PUSH[0],PR_PUSH[1]);const pos=i=>{const c=i%3,r=(i/3)|0;return [W/2+(c-1)*330+(hash(i*3.3)-.5)*24,H*.5+(r-1.5)*445+(hash(i*6.6)-.5)*20,(hash(i*1.7)-.5)*.12]};
  const hp=pos(PR_HERO);ins.save();const s=lerp(.86,2.1,k);ins.translate(W/2,H*.5);ins.scale(s,s);ins.translate(-lerp(W/2,hp[0],k),-lerp(H*.5,hp[1]-60,k));
  for(let i=0;i<12;i++){const t0=PR_DEAL[0]+i*(PR_DEAL[1]-PR_DEAL[0])/12,kd=ez(u,t0,t0+.28);if(kd<=0)continue;const [px,py,rot]=pos(i);
    onTable(ins,prTile(i),PRW,PRH,lerp(W*.5,px,kd),lerp(-H*.3,py,kd),.49,lerp(-.4,rot,kd),.9)}
  ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.65,sep:.08,soft:.7});SHOT={kind:'ins',label:'EL CARRETE',sub:'17-11-1997 · 12 FOTOS'}}
