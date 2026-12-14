// ================== INSERTOS: el recorte de prensa de 1971 y la recreación de Bélmez ==================
const [INS,ins]=OFF(W,H);
// paso de vídeo casero: algo de color apagado, ruido, líneas y viñeta (no es la cámara de seguridad)
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,0,0,W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// ---------- el recorte (se dibuja una vez) ----------
const CPW=900,CPH=1250,[CLIP,clp]=OFF(CPW,CPH);let CLIP_OK=0;
const [PHO,pho]=OFF(380,260),[PFC,pfc]=OFF(240,300);
// foto de periódico: trama de puntos según lo oscuro
function halftone(x,src,X,Y,w,h,cell){const sw=src.width,sh=src.height,d=src.getContext('2d').getImageData(0,0,sw,sh).data;x.fillStyle='rgb(236,228,206)';x.fillRect(X,Y,w,h);x.fillStyle='rgb(24,20,18)';
  for(let j=0;j*cell<h;j++)for(let i=0;i*cell<w;i++){const ox=(j%2)*cell/2,sx=Math.min(sw-1,((i*cell+ox)/w*sw)|0),sy=Math.min(sh-1,(j*cell/h*sh)|0),k=(sy*sw+sx)*4,l=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;
    const r=cell*.62*Math.sqrt(clamp(1-l,0,1));if(r>.3){x.beginPath();x.arc(X+i*cell+ox,Y+j*cell,r,0,7);x.fill()}}}
// líneas de texto simuladas (ilegibles a esta distancia)
function fakeText(x,X,Y,w,n,lh,seed,first){for(let i=0;i<n;i++){let px=X+(i===0&&first?0:0);const y=Y+i*lh,end=i===n-1?X+w*(.35+hash(seed+i)*.4):X+w;
  if(i===0&&first){x.fillStyle='rgb(30,26,22)';x.font='700 19px Bask';x.textAlign='left';x.fillText(first,X,y+5);px=X+x.measureText(first).width+8}
  x.fillStyle='rgba(40,34,28,.62)';while(px<end-8){const ww=Math.min(end-px,14+hash(seed*7+i*13+px)*58);x.fillRect(px,y-4,ww,9);px+=ww+7}}}
function buildClip(){if(CLIP_OK)return;CLIP_OK=1;
  // la foto: cemento iluminado con flash y la cara en medio
  pho.fillStyle='rgb(150,146,138)';pho.fillRect(0,0,380,260);for(let i=0;i<900;i++){pho.fillStyle=`rgba(${hash(i)>.5?40:230},${hash(i)>.5?36:226},${hash(i)>.5?30:216},${.05+hash(i*3)*.1})`;pho.fillRect(hash(i*1.3)*380,hash(i*2.9)*260,2+hash(i*5)*5,2+hash(i*7)*4)}
  pho.strokeStyle='rgba(30,26,22,.5)';pho.lineWidth=2;pho.beginPath();pho.moveTo(0,212);pho.lineTo(380,226);pho.stroke();
  faceArt(pfc,{seed:5,open:.7},1);pho.save();pho.filter='blur(1.4px)';pho.drawImage(PFC,110,10,170,212);pho.restore();
  const fl=pho.createRadialGradient(190,120,30,190,130,260);fl.addColorStop(0,'rgba(255,255,255,.12)');fl.addColorStop(1,'rgba(0,0,0,.5)');pho.fillStyle=fl;pho.fillRect(0,0,380,260);
  // el papel, amarillento y con el borde recortado a mano
  const x=clp;x.clearRect(0,0,CPW,CPH);x.save();x.beginPath();const pts=[];for(let i=0;i<=40;i++)pts.push([i/40*CPW,6+hash(i*1.7)*10]);for(let i=0;i<=56;i++)pts.push([CPW-6-hash(i*2.3)*10,i/56*CPH]);
  for(let i=40;i>=0;i--)pts.push([i/40*CPW,CPH-6-hash(i*3.1)*12]);for(let i=56;i>=0;i--)pts.push([6+hash(i*4.7)*9,i/56*CPH]);pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();
  x.fillStyle='rgb(226,214,184)';x.fillRect(0,0,CPW,CPH);for(let i=0;i<70;i++){const px=hash(i*9.1)*CPW,py=hash(i*4.3)*CPH,r=40+hash(i*2.2)*160,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,110,60,${.05+hash(i)*.07})`);gr.addColorStop(1,'rgba(150,110,60,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  x.fillStyle='rgb(28,24,20)';x.textAlign='left';x.font='700 26px Inter';x.fillText('SUCESOS',50,62);x.fillRect(50,76,800,4);x.fillRect(50,84,800,1.5);
  x.font='700 76px Bask';x.textAlign='center';['APARECE UNA CARA','EN EL SUELO','DE UNA COCINA'].forEach((s,i)=>x.fillText(s,CPW/2,168+i*86,820));
  x.font='italic 400 27px Bask';['En Bélmez de la Moraleda (Jaén). Los vecinos','hacen cola en la puerta de la casa para verla.'].forEach((s,i)=>x.fillText(s,CPW/2,452+i*38));
  halftone(x,PHO,70,510,760,520,6.5);x.strokeStyle='rgb(28,24,20)';x.lineWidth=2;x.strokeRect(70,510,760,520);
  x.font='italic 400 22px Bask';x.textAlign='left';x.fillText('El rostro, en el suelo de la cocina de la casa.',72,1062);
  [70,330,590].forEach((cx,c)=>fakeText(x,cx,1100,240,6,26,c*31+5,c===0?'BÉLMEZ. —':null));
  // pliegue
  const fg=x.createLinearGradient(0,690,0,730);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.5,'rgba(60,40,20,.16)');fg.addColorStop(.55,'rgba(255,250,235,.16)');fg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=fg;x.fillRect(0,690,CPW,40);x.restore()}
// la mesa: madera oscura, la lámpara arriba
function tableBG(x){x.fillStyle='rgb(46,34,24)';x.fillRect(0,0,W,H);for(let i=0;i<140;i++){x.strokeStyle=`rgba(${hash(i)>.5?20:90},${hash(i)>.5?14:66},${hash(i)>.5?8:44},${.12+hash(i*3)*.2})`;x.lineWidth=1+hash(i*5)*4;x.beginPath();const y=hash(i*7)*H;x.moveTo(0,y);x.bezierCurveTo(W*.3,y+(hash(i*2)-.5)*60,W*.7,y+(hash(i*4)-.5)*60,W,y+(hash(i*6)-.5)*40);x.stroke()}}
function clippingShot(g,t){buildClip();const u=t-LT(1);
  tableBG(ins);const k0=ez(u,0,3.1),k1=ez(u,3.1,LE(1)-LT(1)+.1);const s=lerp(lerp(.9,.97,k0),1.5,k1),fx=CPW/2,fy=lerp(560,770,k1),cx=W/2+lerp(0,0,k1),cy=lerp(1185,1040,k1),rot=lerp(-.035,-.02,k1);
  ins.save();ins.translate(cx,cy);ins.rotate(rot);ins.scale(s,s);ins.translate(-fx,-fy);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(CLIP,0,0);ins.restore();
  const lg=ins.createRadialGradient(W*.46,H*.5,80,W*.5,H*.55,H*.75);lg.addColorStop(0,'rgba(255,230,190,.10)');lg.addColorStop(1,'rgba(0,0,0,.55)');ins.fillStyle=lg;ins.fillRect(0,0,W,H);
  vhsPass(g,INS,t,{sat:.5,sep:.25,soft:.8});SHOT={kind:'ins',label:'ARCHIVO',sub:'PRENSA · JAÉN, 1971 (RECREACIÓN)'}}
// ---------- la recreación: corte del suelo con la cara, el pico, el cemento, la cara otra vez y la fosa ----------
const DG={A:[150,925],B:[790,925],d:[170,-175],m:150};   // bloque: esquina delantera izq/der, fondo y píxeles por metro
const DGW={pic:.21,cem:1.25,vol:2.11,cav:3.32,hue:4.81};
function blockPt(fx,fz,y){return [DG.A[0]+(DG.B[0]-DG.A[0])*fx+DG.d[0]*fz,DG.A[1]+DG.d[1]*fz+y*DG.m]}
function diagramShot(g,t){const u=t-LT(2),x=ins;x.fillStyle='rgb(14,15,17)';x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=1;for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<H;j+=40){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
  const kPic=ez(u,DGW.pic,DGW.cem-.1),kCem=ez(u,DGW.cem,DGW.vol-.1),kVol=ez(u,DGW.vol,DGW.vol+.8),kCav=ez(u,DGW.cav,DGW.hue-.15),kHue=ez(u,DGW.hue,DGW.hue+.5);
  const A=DG.A,B=DG.B,d=DG.d,bot=3.0,FX=.5,FW=.3;// la cara en el borde delantero, en medio
  const P=(fx,fz,y)=>blockPt(fx,fz,y);const poly=(pts,fill,stroke,lw)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw||2;x.stroke()}};
  // cara delantera: losa y tierra por capas
  poly([P(0,0,0),P(1,0,0),P(1,0,bot+.15),P(0,0,bot+.15)],'rgb(72,58,44)');
  for(let i=0;i<5;i++){const y0=.12+i*.6;poly([P(0,0,y0),P(1,0,y0),P(1,0,y0+.6),P(0,0,y0+.6)],`rgb(${78-i*9},${62-i*7},${46-i*5})`)}
  x.save();x.beginPath();x.rect(A[0],A[1],B[0]-A[0],(bot+.15)*DG.m);x.clip();for(let i=0;i<220;i++){const px=A[0]+hash(i*3.3)*(B[0]-A[0]),py=A[1]+20+hash(i*5.9)*(bot*DG.m);x.fillStyle=`rgba(${hash(i)>.5?150:30},${hash(i)>.5?130:24},${hash(i)>.5?100:18},.5)`;x.beginPath();x.ellipse(px,py,2+hash(i*7)*7,2+hash(i*9)*4,hash(i)*3,0,7);x.fill()}
    x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let i=-30;i<40;i++){x.beginPath();x.moveTo(A[0]+i*24,A[1]+20);x.lineTo(A[0]+i*24+300,A[1]+320+bot*DG.m);x.stroke()}x.restore();
  poly([P(0,0,0),P(1,0,0),P(1,0,.12),P(0,0,.12)],'rgb(170,168,160)','rgba(255,255,255,.5)',1.5);
  // lado derecho
  poly([P(1,0,0),P(1,1,0),P(1,1,bot+.15),P(1,0,bot+.15)],'rgb(44,36,28)');poly([P(1,0,0),P(1,1,0),P(1,1,.12),P(1,0,.12)],'rgb(120,118,112)');
  // arriba: el suelo de la cocina
  poly([P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0)],'rgb(150,148,140)','rgba(255,255,255,.55)',2);
  // la cara, el picado, el cemento nuevo y la cara otra vez (en el suelo, en perspectiva)
  const face=(a)=>{if(a<=0)return;faceArt(pfc,{seed:5,open:.7},1);const bl=P(FX-FW/2,.9,0),br=P(FX+FW/2,.9,0),fl=P(FX-FW/2,.1,0);x.save();x.globalAlpha=a;x.filter='blur(.8px)';
    x.setTransform((br[0]-bl[0])/240,(br[1]-bl[1])/240,(fl[0]-bl[0])/300,(fl[1]-bl[1])/300,bl[0],bl[1]);x.drawImage(PFC,0,0);x.restore()};
  const patch=[P(FX-FW*.62,.05,0),P(FX+FW*.62,.05,0),P(FX+FW*.62,.95,0),P(FX-FW*.62,.95,0)];
  face(1-kPic);
  if(kPic>0)poly(patch,`rgba(70,64,58,${.85*kPic*(1-kCem)})`,`rgba(255,255,255,${.3*kPic*(1-kCem)})`,1.5);
  if(kCem>0){x.save();x.beginPath();patch.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();const y0=patch[2][1],y1=patch[0][1];x.fillStyle='rgb(186,184,176)';x.fillRect(0,y1-(y1-y0)*kCem,W,(y1-y0)*kCem+4);x.restore();
    poly(patch,null,`rgba(255,255,255,${.45*kCem})`,1.5)}
  face(kVol);
  // el pico: tres golpes
  if(u>DGW.pic-.15&&u<DGW.cem){const ph=((u-DGW.pic)/.32)%1,hit=u-DGW.pic,an=-1.2+Math.min(1,ph*1.6)*1.25;const hx=P(FX,.5,0);x.save();x.translate(hx[0]+150,hx[1]-170);x.rotate(an);x.strokeStyle='rgb(190,150,100)';x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(-150,170);x.stroke();
    x.strokeStyle='rgb(200,200,206)';x.lineWidth=14;x.beginPath();x.moveTo(-200,140);x.quadraticCurveTo(-150,165,-110,215);x.stroke();x.restore();
    if(hit>0)for(let i=0;i<14;i++){const ag=((hit/.32)%1),c=P(FX+(hash(i)-.5)*.2,.5,0);x.fillStyle=`rgba(200,196,186,${1-ag})`;x.fillRect(c[0]+(hash(i*3)-.5)*160*ag,c[1]-90*ag+120*ag*ag,6,6)}}
  // la fosa, en el corte delantero
  if(kCav>0){const dep=bot*kCav,w0=FW*1.25,w1=FW*.95,pts=[P(FX-w0/2,0,0),P(FX+w0/2,0,0),P(FX+w1/2,0,dep),P(FX-w1/2,0,dep)];poly(pts,'rgb(8,8,9)','rgba(255,255,255,.75)',2.5);
    poly([P(FX-w0/2,0,0),P(FX+w0/2,0,0),P(FX+w0/2,.9,0),P(FX-w0/2,.9,0)],`rgba(8,8,9,${kCav})`,`rgba(255,255,255,${.5*kCav})`,2)}
  // los huesos al fondo
  if(kHue>0){x.save();x.globalAlpha=kHue;const c=P(FX,0,bot-.18);x.strokeStyle='rgb(236,232,220)';x.fillStyle='rgb(236,232,220)';x.lineWidth=5;x.lineCap='round';
    [[-44,-4,.2],[34,4,-.3]].forEach(([dx,dy,a])=>{x.save();x.translate(c[0]+dx,c[1]+dy);x.rotate(a);x.fillStyle='rgb(236,232,220)';x.beginPath();x.ellipse(0,0,27,23,0,0,7);x.fill();x.fillRect(-12,15,24,11);x.fillStyle='rgb(8,8,9)';x.beginPath();x.ellipse(-10,-1,7,8,0,0,7);x.fill();x.beginPath();x.ellipse(10,-1,7,8,0,0,7);x.fill();x.beginPath();x.moveTo(0,6);x.lineTo(-3,12);x.lineTo(3,12);x.fill();x.restore()});x.lineWidth=7;
    [[-70,22,40,24],[ -10,26,60,18],[0,14,70,4]].forEach(([dx,dy,ex,ey])=>{x.beginPath();x.moveTo(c[0]+dx,c[1]+dy);x.lineTo(c[0]+dx+ex,c[1]+dy+ey-10);x.stroke()});x.restore()}
  // regla de profundidad
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;x.fillStyle='rgba(255,255,255,.85)';x.font='34px VT';x.textAlign='right';const r0=P(0,0,0);x.beginPath();x.moveTo(r0[0]-24,r0[1]);x.lineTo(r0[0]-24,r0[1]+bot*DG.m);x.stroke();
  for(let m=0;m<=3;m++){const y=r0[1]+m*DG.m;x.beginPath();x.moveTo(r0[0]-36,y);x.lineTo(r0[0]-24,y);x.stroke();x.fillText(m+' m',r0[0]-42,y+10)}
  // rótulos
  const lab=(s,p,q,a,red)=>{if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=red?'rgb(232,40,40)':'rgba(255,255,255,.85)';x.fillStyle=red?'rgb(240,60,56)':'rgb(240,240,236)';x.lineWidth=2.5;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();x.beginPath();x.arc(p[0],p[1],5,0,7);x.fill();x.font='500 38px Inter';x.textAlign=q[0]>p[0]?'left':'right';s.split('\n').forEach((l,i)=>{const tx=q[0]+(q[0]>p[0]?12:-12),ty=q[1]+12+i*44;x.lineWidth=7;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(l,tx,ty);x.fillText(l,tx,ty)});x.restore()};
  const fc=P(FX,.5,0);lab('la cara',fc,[fc[0]+190,fc[1]-150],(1-kPic)*ez(u,0,.25)*(1-kVol)+0,false);
  lab('picada',fc,[fc[0]+190,fc[1]-150],kPic*(1-kCem),false);lab('cemento nuevo',fc,[fc[0]+190,fc[1]-150],kCem*(1-kVol),false);lab('vuelve a salir',fc,[fc[0]+190,fc[1]-150],kVol*(1-ez(u,DGW.cav,DGW.cav+.3)),true);
  if(kVol>0&&u<DGW.cav){const pu=(u-DGW.vol)%.7/.7;x.save();x.strokeStyle=`rgba(240,50,46,${.8*(1-pu)})`;x.lineWidth=4;x.beginPath();x.ellipse(fc[0],fc[1],80+pu*60,40+pu*30,0,0,7);x.stroke();x.restore()}
  const bc=P(FX,0,bot-.15);lab('restos humanos\na casi 3 m',bc,[bc[0]+190,bc[1]-150],kHue,true);if(kHue>0){const pu=((u-DGW.hue)%.8)/.8;x.save();x.strokeStyle=`rgba(240,50,46,${.85*(1-pu)*kHue})`;x.lineWidth=4;x.beginPath();x.ellipse(bc[0],bc[1]+6,70+pu*50,34+pu*22,0,0,7);x.stroke();x.restore()}
  if(kCav>0&&kHue<=0){const dc=P(FX,0,bot*kCav);lab(`cavan: ${(bot*kCav).toFixed(1).replace('.',',')} m`,dc,[dc[0]+190,dc[1]-30],kCav,false)}
  vhsPass(g,INS,t,{sat:.75,soft:.6,noise:.1,vig:.45});SHOT={kind:'ins',label:'RECREACIÓN',sub:'BÉLMEZ DE LA MORALEDA · 1971-1972'}}
