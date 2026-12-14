// ================== INSERTOS: la declaración de la policía (1977), la cinta de la voz y el anuncio del piso (2003) ==================
const [INS,ins]=OFF(W,H);
// paso de vídeo casero: color apagado, ruido, líneas y viñeta (no es la cámara de seguridad)
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,(o.dx||0),(o.dy||0),W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// foto de periódico: trama de puntos según lo oscuro
function halftone(x,src,X,Y,w,h,cell){const sw=src.width,sh=src.height,d=src.getContext('2d').getImageData(0,0,sw,sh).data;x.fillStyle='rgb(236,228,206)';x.fillRect(X,Y,w,h);x.fillStyle='rgb(24,20,18)';
  for(let j=0;j*cell<h;j++)for(let i=0;i*cell<w;i++){const ox=(j%2)*cell/2,sx=Math.min(sw-1,((i*cell+ox)/w*sw)|0),sy=Math.min(sh-1,(j*cell/h*sh)|0),k=(sy*sw+sx)*4,l=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;
    const r=cell*.62*Math.sqrt(clamp(1-l,0,1));if(r>.3){x.beginPath();x.arc(X+i*cell+ox,Y+j*cell,r,0,7);x.fill()}}}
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


// ---------- 1) la declaración de la agente (Enfield, 1977): traducida y recreada, sin nombres ni dirección ----------
const SPW=900,SPH=1250,[STM,stm]=OFF(SPW,SPH);let STM_OK=0;
const TYPE='25px "Courier 10 Pitch", "Liberation Mono", monospace';
const STM_BODY=['Al llegar al domicilio, hacia la 1:00, en el salón,','vi que una silla se movía ligeramente de un lado','a otro. Se levantó del suelo, quizá un centímetro,','y se deslizó hacia la derecha entre un metro y un','metro veinte, hasta pararse. Nadie la tocaba.','Puse una canica en el suelo: no rodó.','Miré debajo del cojín por si había cables.','No encontré ninguna explicación.'];
const STM_KEY=[3,4];          // las líneas que se subrayan (en la frase «se deslizó… entre un metro y un metro veinte»)
const STM_Y0=420,STM_LH=44;
function buildStm(){if(STM_OK)return;STM_OK=1;const x=stm;x.clearRect(0,0,SPW,SPH);x.save();paperClip(x,SPW,SPH,'rgb(236,232,218)',21);
  // impreso del formulario (genérico)
  x.fillStyle='rgb(40,40,48)';x.textAlign='left';x.font='700 30px Inter';x.fillText('DECLARACIÓN DE TESTIGO',60,92);x.font='500 18px Inter';x.textAlign='right';x.fillText('HOJA 1 DE 1',840,92);
  x.fillRect(60,108,780,3);x.textAlign='left';x.font='italic 400 21px Bask';x.fillStyle='rgb(90,60,50)';x.fillText('Traducida del inglés · RECREACIÓN para este vídeo (sin nombres ni dirección)',60,142);
  x.fillStyle='rgba(40,40,60,.35)';for(let i=0;i<4;i++)x.fillRect(60,214+i*46,780,1.2);
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,70)';[['FECHA',196],['LUGAR',242],['DECLARANTE',288],['TESTIGO',334]].forEach(([s,y])=>x.fillText(s,60,y));
  x.font=TYPE;x.fillStyle='rgb(30,30,36)';x.fillText('1 de septiembre de 1977 · 01:00 aprox.',230,198);x.fillText('Domicilio particular · Enfield (Londres)',230,244);x.fillText('Agente de policía de servicio',230,290);x.fillText('Un segundo agente',230,336);
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,70)';x.fillText('EXPONE:',60,STM_Y0-36);
  x.font=TYPE;x.fillStyle='rgb(26,26,32)';STM_BODY.forEach((s,i)=>{const y=STM_Y0+i*STM_LH;for(let k=0;k<s.length;k++){x.globalAlpha=.78+.22*hash(i*31+k*1.7);x.fillText(s[k],60+k*15.2,y+(hash(i*7+k)-.5)*1.2)}x.globalAlpha=1});
  // croquis a lápiz: la silla y la flecha
  const sx=150,sy=880;x.strokeStyle='rgba(60,60,70,.75)';x.lineWidth=2;x.lineJoin='round';
  const chair=(cx,a)=>{x.globalAlpha=a;x.beginPath();x.moveTo(cx-40,sy+60);x.lineTo(cx-40,sy+10);x.lineTo(cx+40,sy+10);x.lineTo(cx+40,sy+60);x.moveTo(cx-40,sy+30);x.lineTo(cx+40,sy+30);x.moveTo(cx+40,sy+10);x.lineTo(cx+46,sy-40);x.stroke();x.globalAlpha=1};
  chair(sx,.35);chair(sx+330,.9);x.setLineDash([8,7]);x.beginPath();x.moveTo(sx+55,sy+85);x.lineTo(sx+300,sy+85);x.stroke();x.setLineDash([]);x.beginPath();x.moveTo(sx+300,sy+85);x.lineTo(sx+284,sy+76);x.moveTo(sx+300,sy+85);x.lineTo(sx+284,sy+94);x.stroke();
  x.font='italic 400 26px Bask';x.fillStyle='rgba(50,50,60,.85)';x.fillText('≈ 1 m – 1,2 m',sx+110,sy+125);x.fillText('(no salta: se desliza)',sx+420,sy+40);
  // firma
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,70)';x.fillText('FIRMA DE LA DECLARANTE:',60,1132);x.fillStyle='rgba(40,40,60,.4)';x.fillRect(320,1136,320,1.4);
  x.strokeStyle='rgba(20,30,90,.85)';x.lineWidth=2.4;x.beginPath();x.moveTo(330,1128);for(let i=0;i<=40;i++){const k=i/40;x.lineTo(330+k*260,1124-Math.sin(k*19)*14*(1-k*.5)-Math.sin(k*5)*6)}x.stroke();
  x.restore()}
function stampRec(x,cx,cy,a,rot=-.12){x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=a;x.strokeStyle='rgb(170,40,40)';x.lineWidth=5;x.strokeRect(-150,-38,300,76);x.font='700 40px Inter';x.fillStyle='rgb(170,40,40)';x.textAlign='center';x.fillText('RECREACIÓN',0,15);x.restore()}
const ST_PUSH=[2.55,3.4],ST_LINE=[3.9,5.9],ST_SIGN=[6.45,7.2];
function stmShot(g,t){buildStm();const u=t-LT(1);tableBG(ins);
  const k1=ez(u,ST_PUSH[0],ST_PUSH[1]),k2=ez(u,ST_SIGN[0],ST_SIGN[1]);
  const s=lerp(lerp(lerp(.92,.98,ez(u,0,2.5)),1.18,k1),1.15,k2),fy=lerp(lerp(260,STM_Y0+120,k1),1060,k2),cy=lerp(lerp(900,980,k1),1000,k2),rot=lerp(-.03,-.012,k1);
  onTable(ins,STM,SPW/2,fy,W/2,cy,s,rot);
  // el subrayado con bolígrafo rojo (en coordenadas del papel)
  ins.save();ins.translate(W/2,cy);ins.rotate(rot);ins.scale(s,s);ins.translate(-SPW/2,-fy);
  const kl=seg01(u,ST_LINE[0],ST_LINE[1]);STM_KEY.forEach((li,i)=>{const kk=clamp(kl*2-i);if(kk<=0)return;const y=STM_Y0+li*STM_LH+9,len=(li===3?760:150)*kk;ins.strokeStyle='rgba(190,30,30,.85)';ins.lineWidth=3.4;ins.beginPath();
    for(let p=0;p<=len;p+=10)ins.lineTo(60+p,y+Math.sin(p*.05+i)*1.6);ins.stroke()});
  stampRec(ins,700,1030,.85*ez(u,ST_SIGN[1]-.1,ST_SIGN[1]+.05));ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.45,sep:.2,soft:.75});SHOT={kind:'ins',label:'ARCHIVO',sub:'ENFIELD (LONDRES) · 1977 · RECREACIÓN'}}

// ---------- 2) la cinta: la voz ronca (la aguja se mueve con la voz de verdad) ----------
const Q02_AT=WT(2,4.62);
const envAt=(k,tt)=>{const e=ENVQ[k];const i=Math.floor(tt*25);return i>=0&&i<e.length?e[i]:0};
function recorder(x,u,lev,play){const X0=140,Y0=620,RW2=800,RH2=600;x.save();
  // cuerpo de plástico y sombra
  x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=50;x.shadowOffsetY=20;x.fillStyle='rgb(54,52,50)';x.beginPath();x.roundRect(X0,Y0,RW2,RH2,34);x.fill();x.shadowColor='transparent';
  let gr=x.createLinearGradient(0,Y0,0,Y0+RH2);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=gr;x.beginPath();x.roundRect(X0,Y0,RW2,RH2,34);x.fill();
  // altavoz (rejilla)
  x.fillStyle='rgb(30,30,30)';x.beginPath();x.roundRect(X0+40,Y0+300,260,260,20);x.fill();x.fillStyle='rgb(70,68,66)';for(let j=0;j<16;j++)for(let i=0;i<16;i++){x.beginPath();x.arc(X0+58+i*15.3,Y0+318+j*15.3,3.6,0,7);x.fill()}
  // compartimento de la cinta (ventana) y la cinta
  const cx0=X0+340,cy0=Y0+300,cw=410,chh=250;x.fillStyle='rgb(24,24,26)';x.beginPath();x.roundRect(cx0,cy0,cw,chh,14);x.fill();
  x.fillStyle='rgb(210,204,186)';x.fillRect(cx0+30,cy0+28,cw-60,chh-70);x.fillStyle='rgb(150,40,36)';x.fillRect(cx0+30,cy0+28,cw-60,16);
  x.fillStyle='rgb(30,40,90)';x.font='italic 700 30px EBG';x.textAlign='center';x.fillText('Enfield · 1977 (copia)',cx0+cw/2,cy0+80);
  x.fillStyle='rgb(40,36,32)';x.fillRect(cx0+90,cy0+100,cw-180,60);
  [[cx0+135,.95,1],[cx0+cw-135,.55,-1]].forEach(([rx,r,sd])=>{const ry=cy0+130,R2=18+22*r;x.fillStyle='rgb(60,44,30)';x.beginPath();x.arc(rx,ry,R2,0,7);x.fill();x.fillStyle='rgb(230,226,214)';x.beginPath();x.arc(rx,ry,14,0,7);x.fill();
    x.save();x.translate(rx,ry);x.rotate(u*(play?5.5:0)*(1.4-r*.5));x.fillStyle='rgb(40,36,32)';for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.fillRect(-2,6,4,8)}x.restore()});
  x.fillStyle='rgba(255,255,255,.08)';x.fillRect(cx0+10,cy0+10,cw-20,40);
  // teclas: REC, PLAY (hundida), REW, FF, STOP, PAUSE
  ['REC','PLAY','REW','FF','STOP','PAUSA'].forEach((s,i)=>{const bx=X0+60+i*118,down=(s==='PLAY'&&play)?8:0;x.fillStyle=s==='REC'?'rgb(150,40,36)':'rgb(170,168,160)';x.beginPath();x.roundRect(bx,Y0+30+down,96,70,8);x.fill();
    x.fillStyle='rgba(0,0,0,.35)';x.fillRect(bx,Y0+96+down,96,6);x.fillStyle='rgb(30,30,30)';x.font='700 20px Inter';x.textAlign='center';x.fillText(s,bx+48,Y0+74+down)});
  // vúmetro
  const vx=X0+500,vy=Y0+130,vw=250,vh=130;x.fillStyle='rgb(232,220,180)';x.beginPath();x.roundRect(vx,vy,vw,vh,8);x.fill();x.strokeStyle='rgb(40,36,30)';x.lineWidth=2;
  x.beginPath();x.arc(vx+vw/2,vy+vh+40,140,-Math.PI*.78,-Math.PI*.22);x.stroke();x.strokeStyle='rgb(170,40,36)';x.lineWidth=5;x.beginPath();x.arc(vx+vw/2,vy+vh+40,140,-Math.PI*.36,-Math.PI*.22);x.stroke();
  x.fillStyle='rgb(40,36,30)';x.font='700 18px Inter';x.textAlign='center';x.fillText('VU',vx+vw/2,vy+vh-16);
  const an=-Math.PI*.76+lev*Math.PI*.52;x.strokeStyle='rgb(20,20,20)';x.lineWidth=3;x.beginPath();x.moveTo(vx+vw/2,vy+vh+40);x.lineTo(vx+vw/2+Math.cos(an)*150,vy+vh+40+Math.sin(an)*150);x.stroke();
  x.fillStyle='rgb(54,52,50)';x.fillRect(vx-4,vy+vh-4,vw+8,50);
  // piloto rojo
  const led=play?.35+.65*lev:.1;x.fillStyle=`rgba(255,60,40,${led})`;x.beginPath();x.arc(X0+440,Y0+200,10,0,7);x.fill();if(led>.4)glowAt(x,X0+440,Y0+200,40,[255,80,60],led*.6);
  x.fillStyle='rgb(200,196,186)';x.font='700 26px Inter';x.textAlign='left';x.fillText('CASSETTE · 1976',X0+60,Y0+170);
  x.restore()}
function tapeShot(g,t){const u=t-LT(2);tableBG(ins);const tq=t-Q02_AT;let lev=.08+.05*Math.abs(Math.sin(u*9))*hash(Math.floor(u*20));if(tq>-.1)lev=Math.max(lev,clamp(envAt('q02',tq+.04)*1.05,0,1));
  // el micrófono y su cable
  ins.save();ins.strokeStyle='rgb(20,20,20)';ins.lineWidth=10;ins.beginPath();ins.moveTo(980,560);ins.bezierCurveTo(800,420,900,300,620,330);ins.stroke();ins.fillStyle='rgb(40,40,42)';ins.beginPath();ins.roundRect(560,300,120,60,26);ins.fill();ins.restore();
  const k=ez(u,4.2,5.2),s=lerp(lerp(.96,1.02,ez(u,0,4)),1.55,k);ins.save();ins.translate(W/2,H/2);ins.scale(s,s);ins.translate(-lerp(W/2,640+125,k),-lerp(H/2,620+195,k));recorder(ins,u,lev,1);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.7});SHOT={kind:'ins',label:'ARCHIVO',sub:'GRABACIÓN · ENFIELD, 1977 · RECREACIÓN'}}

// ---------- 3) el anuncio del piso (Zaragoza, 2003) y la foto que hice al verlo ----------
const [ADP,adp]=OFF(SPW,SPH);let ADP_OK=0;
function buildAd(){if(ADP_OK)return;ADP_OK=1;const x=adp;x.clearRect(0,0,SPW,SPH);x.save();paperClip(x,SPW,SPH,'rgb(226,218,196)',33);
  x.fillStyle='rgb(28,24,20)';x.font='700 24px Inter';x.textAlign='left';x.fillText('ANUNCIOS POR PALABRAS',50,64);x.font='500 18px Inter';x.textAlign='right';x.fillText('DOMINGO, 2 DE NOVIEMBRE DE 2003',850,64);x.fillRect(50,78,800,3);
  x.textAlign='left';x.font='700 44px Bask';x.fillText('ALQUILER · PISOS',50,140);x.fillRect(50,156,800,1.5);
  [50,320,590].forEach((cx,c)=>{let y=200;for(let a=0;a<9;a++){const n=3+((hash(c*13+a)*4)|0);if(c===1&&a===3){y+=10;AD_CIRC.y=y-28;x.font='700 19px Bask';x.fillText('DELICIAS.',cx,y);x.font='400 19px Bask';
      ['Piso antiguo, 3 dorm.,','amueblado (sillón','incluido). Calefacción.','260 €. Particular.'].forEach((s,i)=>x.fillText(s,cx,y+26+i*26));y+=26*5+18;continue}
    fakeText(x,cx,y,240,n,24,c*57+a*11,['ACTUR.','CENTRO.','SAN JOSÉ.','TORRERO.','LAS FUENTES.','OLIVER.','ROMAREDA.','ARRABAL.','GRAN VÍA.'][(a+c*3)%9]);y+=n*24+22}});
  x.restore()}
const AD_CIRC={x:320,y:445,w:250,h:140};
const [PHT,pht]=OFF(640,500);let PHT_OK=0;
function buildPhoto(){if(PHT_OK)return;PHT_OK=1;const [C,c]=OFF(W,H);const cam=aimCam({x:-.45,y:1.5,z:1.25},[1.0,.6,3.45],600);const ls=lState('m1',0);ls.mode='day';ls.scr=[];ls.ch=Object.assign({},CH0);ls.clock=hms(17,10,0);
  const K=cam3(cam);const M=livWorld(ls,K);c.fillStyle='#000';c.fillRect(0,0,W,H);drawWorld(c,K,M.QB,M.env);drawWorld(c,K,M.Q,M.env);
  const p=pht;p.fillStyle='rgb(244,242,236)';p.fillRect(0,0,640,500);p.save();p.beginPath();p.rect(20,20,600,450);p.clip();p.filter='contrast(1.1) saturate(.85) sepia(.15) brightness(1.05)';
  const q=K.P(1.0,.6,3.45)||[W/2,H/2];p.drawImage(C,q[0]-560,q[1]-420,1120,840,20,20,600,450);p.filter='none';
  const vg=p.createRadialGradient(320,245,120,320,245,380);vg.addColorStop(0,'rgba(255,250,235,.04)');vg.addColorStop(1,'rgba(0,0,0,.4)');p.fillStyle=vg;p.fillRect(20,20,600,450);
  // la fecha impresa de la cámara (naranja)
  p.fillStyle='rgba(255,150,40,.92)';p.font='26px VT';p.textAlign='right';p.fillText("'03 11 08",600,455);p.restore();
  PHT_OK=2}
const AD_PUSH=[1.0,2.5],AD_PHOTO=[2.85,3.6],AD_ZOOM=[4.3,5.6],AD_NOTE=[5.0,6.4];
function adShot(g,t){buildAd();buildPhoto();const u=t-LT(3);tableBG(ins);
  const k1=ez(u,AD_PUSH[0],AD_PUSH[1]),kP=ez(u,AD_PHOTO[0],AD_PHOTO[1]),kZ=ez(u,AD_ZOOM[0],AD_ZOOM[1]);
  ins.save();const zs=lerp(1,2.05,kZ),zc=[lerp(W/2,W*.5,kZ),lerp(H/2,H*.6,kZ)];ins.translate(W/2,H/2);ins.scale(zs,zs);ins.translate(-zc[0],-zc[1]);
  const s=lerp(.95,1.35,k1),fy=lerp(560,AD_CIRC.y+70,k1),fx=lerp(SPW/2,AD_CIRC.x+120,k1),cy=lerp(H*.48,H*.36,kP);onTable(ins,ADP,fx,fy,W/2,cy,s,-.02);
  // el círculo de rotulador rojo alrededor del anuncio
  ins.save();ins.translate(W/2,cy);ins.rotate(-.02);ins.scale(s,s);ins.translate(-fx,-fy);const kc=ez(u,1.6,2.5);if(kc>0){ins.strokeStyle='rgba(200,30,30,.85)';ins.lineWidth=5;ins.beginPath();
    for(let i=0;i<=60*kc;i++){const a=-1.2+i/60*6.6,r=1+.06*Math.sin(i*.4);ins.lineTo(AD_CIRC.x+AD_CIRC.w/2-10+Math.cos(a)*AD_CIRC.w*.6*r,AD_CIRC.y+AD_CIRC.h/2+Math.sin(a)*AD_CIRC.h*.62*r)}ins.stroke()}ins.restore();
  // la foto (entra por abajo) y lo que escribí en el borde
  if(kP>0){const px=lerp(W*.5,W*.5,kP),py=lerp(H*1.3,H*.66,kP);onTable(ins,PHT,320,250,px,py,1.42,lerp(.25,.04,kP));
    const kn=seg01(u,AD_NOTE[0],AD_NOTE[1]);if(kn>0){ins.save();ins.translate(px,py);ins.rotate(lerp(.25,.04,kP));ins.scale(1.42,1.42);ins.translate(-320,-250);
      // dos renglones sobre la ventana (lo que se ve con el zoom: x 145-515, y 85-350 de la foto) y una flecha al asiento
      ins.font='italic 700 34px EBG';ins.fillStyle='rgba(20,30,110,.95)';ins.textAlign='left';const NL=['aquí murió','el de antes'],NX=NOTE_AT[0],NY=NOTE_AT[1];
      NL.forEach((txt,i)=>{const kk=clamp(kn*1.8-i*.55);if(kk<=0)return;ins.save();ins.beginPath();ins.rect(NX-6+i*14,NY+i*36-40,ins.measureText(txt).width*kk+10,52);ins.clip();ins.fillText(txt,NX+i*14,NY+i*36);ins.restore()});
      if(kn>.62){const k=clamp((kn-.62)/.38),A=[NX-8,NY+44],C=[NX-48,NY+112],E=PHOTO_SEAT;ins.strokeStyle='rgba(20,30,110,.95)';ins.lineWidth=4;ins.lineCap='round';
        const bz=s2=>[(1-s2)*(1-s2)*A[0]+2*(1-s2)*s2*C[0]+s2*s2*E[0],(1-s2)*(1-s2)*A[1]+2*(1-s2)*s2*C[1]+s2*s2*E[1]];ins.beginPath();for(let i=0;i<=24;i++){const q=bz(i/24*k);i?ins.lineTo(q[0],q[1]):ins.moveTo(q[0],q[1])}ins.stroke();
        if(k>.95){const e=bz(1),b0=bz(.9),d=vN([e[0]-b0[0],e[1]-b0[1],0]),pp=[-d[1],d[0]];ins.beginPath();[1,-1].forEach(sg=>{ins.moveTo(e[0],e[1]);ins.lineTo(e[0]-d[0]*17+pp[0]*9*sg,e[1]-d[1]*17+pp[1]*9*sg)});ins.stroke()}}ins.restore()}}
  ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.6,sep:.12,soft:.7});SHOT={kind:'ins',label:'ARCHIVO',sub:'ZARAGOZA · 2003'}}
const PHOTO_CH=[318,215],PHOTO_SEAT=[338,262],NOTE_AT=[318,124];   // el respaldo y el asiento del sillón en la foto; dónde escribí la nota
