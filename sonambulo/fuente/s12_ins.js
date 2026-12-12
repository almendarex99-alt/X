// ================== INSERTOS: el recorte de 1987, el informe del juicio (1988) y las polaroids del piso (1999) ==================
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

// ---------- 1) el recorte de prensa (1987) ----------
const CPW=900,CPH=1250,[CLIP,clp]=OFF(CPW,CPH);let CLIP_OK=0;
const [PHO,pho]=OFF(380,260);
function buildClip(){if(CLIP_OK)return;CLIP_OK=1;
  // la foto: una casa de una planta de noche, el coche en la entrada, la luz del porche
  const p=pho;let gr=p.createLinearGradient(0,0,0,260);gr.addColorStop(0,'rgb(30,30,34)');gr.addColorStop(1,'rgb(70,70,72)');p.fillStyle=gr;p.fillRect(0,0,380,260);
  p.fillStyle='rgb(54,54,52)';p.fillRect(0,196,380,64);p.fillStyle='rgb(120,118,112)';p.beginPath();p.moveTo(222,196);p.lineTo(300,196);p.lineTo(380,260);p.lineTo(250,260);p.fill();   // la entrada de coches
  p.fillStyle='rgb(150,146,138)';p.fillRect(40,110,250,88);p.fillStyle='rgb(40,38,36)';p.beginPath();p.moveTo(26,114);p.lineTo(165,58);p.lineTo(304,114);p.closePath();p.fill();   // casa y tejado
  p.fillStyle='rgb(80,76,70)';p.fillRect(212,120,78,78);p.strokeStyle='rgb(110,106,100)';p.lineWidth=2;for(let i=0;i<6;i++){p.beginPath();p.moveTo(212,128+i*12);p.lineTo(290,128+i*12);p.stroke()}   // garaje
  [[62,130,46,36,.95],[128,130,46,36,.35]].forEach(([x0,y0,w0,h0,l])=>{p.fillStyle=`rgb(${60+l*190|0},${58+l*180|0},${50+l*150|0})`;p.fillRect(x0,y0,w0,h0);p.strokeStyle='rgb(40,38,34)';p.strokeRect(x0,y0,w0,h0);p.beginPath();p.moveTo(x0+w0/2,y0);p.lineTo(x0+w0/2,y0+h0);p.stroke()});
  p.fillStyle='rgb(50,46,42)';p.fillRect(184,140,22,58);gr=p.createRadialGradient(195,132,2,195,132,40);gr.addColorStop(0,'rgba(255,250,230,.9)');gr.addColorStop(1,'rgba(255,250,230,0)');p.fillStyle=gr;p.fillRect(150,92,90,90);
  p.fillStyle='rgb(26,26,28)';p.beginPath();p.moveTo(248,214);p.lineTo(262,192);p.lineTo(318,190);p.lineTo(338,212);p.lineTo(352,214);p.lineTo(352,236);p.lineTo(244,238);p.closePath();p.fill();   // el coche
  p.fillStyle='rgb(150,150,150)';p.beginPath();p.moveTo(268,194);p.lineTo(314,193);p.lineTo(328,210);p.lineTo(258,212);p.fill();p.fillStyle='rgb(10,10,10)';[[262,238],[332,238]].forEach(([cx,cy])=>{p.beginPath();p.arc(cx,cy,10,0,7);p.fill()});
  p.strokeStyle='rgb(20,20,22)';p.lineWidth=4;p.beginPath();p.moveTo(14,198);p.lineTo(18,60);p.stroke();p.lineWidth=2;[[18,90,-30,60],[18,110,30,74],[17,130,-24,100]].forEach(([a,b,c,d])=>{p.beginPath();p.moveTo(a,b);p.lineTo(a+c,d);p.stroke()});
  // el papel
  const x=clp;x.clearRect(0,0,CPW,CPH);x.save();paperClip(x,CPW,CPH,'rgb(226,214,184)',3);
  x.fillStyle='rgb(28,24,20)';x.textAlign='left';x.font='700 26px Inter';x.fillText('SUCESOS',50,62);x.font='500 19px Inter';x.textAlign='right';x.fillText('MARTES, 26 DE MAYO DE 1987',850,62);x.fillRect(50,76,800,4);x.fillRect(50,84,800,1.5);
  x.font='700 76px Bask';x.textAlign='center';['CONDUJO DORMIDO','Y ATACÓ A SUS','SUEGROS'].forEach((s,i)=>x.fillText(s,CPW/2,168+i*86,820));
  x.font='italic 400 27px Bask';['Un hombre de 23 años condujo de madrugada más','de 20 km hasta su casa. Dice que no recuerda nada.'].forEach((s,i)=>x.fillText(s,CPW/2,452+i*38,820));
  halftone(x,PHO,70,510,760,520,6.5);x.strokeStyle='rgb(28,24,20)';x.lineWidth=2;x.strokeRect(70,510,760,520);
  x.font='italic 400 22px Bask';x.textAlign='left';x.fillText('La casa de sus suegros, en Scarborough (Toronto).',72,1062);
  [70,330,590].forEach((cx,c)=>fakeText(x,cx,1100,240,6,26,c*31+7,c===0?'TORONTO. —':null));
  const fg=x.createLinearGradient(0,690,0,730);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.5,'rgba(60,40,20,.16)');fg.addColorStop(.55,'rgba(255,250,235,.16)');fg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=fg;x.fillRect(0,690,CPW,40);x.restore()}
const C87_PUSH=[2.85,3.9],C87_DOWN=[4.4,6.2];   // (u de la frase 1) «un hombre se levantó dormido» → titular; «condujo… y atacó» → la foto
function clip87Shot(g,t){buildClip();const u=t-LT(1);tableBG(ins);
  const k0=ez(u,0,2.8),k1=ez(u,C87_PUSH[0],C87_PUSH[1]),k2=ez(u,C87_DOWN[0],C87_DOWN[1]);
  const s=lerp(lerp(lerp(.9,.96,k0),1.42,k1),1.3,k2),fy=lerp(lerp(560,240,k1),800,k2),fx=CPW/2,cy=lerp(lerp(1110,920,k1),1000,k2),rot=lerp(-.035,-.015,k1);
  onTable(ins,CLIP,fx,fy,W/2,cy,s,rot);lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.25,soft:.8});SHOT={kind:'ins',label:'ARCHIVO',sub:'PRENSA · TORONTO, 1987 (RECREACIÓN)'}}

// ---------- 2) el informe del juicio: el registro del sueño y el veredicto (1988) ----------
const [CRT,crt]=OFF(CPW,CPH);let CRT_OK=0;
const EEG={x:60,y:470,w:780,h:400,ch:['Fp1-C3','C3-O1','Fp2-C4','C4-O2','EOG','EMG'],burst:[.56,.74]};   // el tramo marcado (fracción del ancho)
function eegY(c,f){// una señal por canal: ondas lentas y grandes (sueño profundo) y, en el tramo marcado, un despertar brusco a medias
  const b=EEG.burst,inB=f>b[0]&&f<b[1],k=inB?Math.sin((f-b[0])/(b[1]-b[0])*Math.PI):0;let v=0;
  if(c<4){v=Math.sin(f*70+c)*.35+Math.sin(f*31+c*2)*.3+(hash(c*97+Math.floor(f*900))-.5)*.25;v=v*(1-k*.3)+k*(Math.sin(f*420+c)*.45+(hash(c*31+Math.floor(f*1700))-.5)*.9)}
  else if(c===4){v=Math.sin(f*9+1)*.2+(inB?Math.sin(f*60)*.8*k:0)+(hash(Math.floor(f*600))-.5)*.08}
  else{v=(hash(Math.floor(f*2400)+7)-.5)*(.12+k*1.3)}
  return v}
function buildCourt(){if(CRT_OK)return;CRT_OK=1;const x=crt;x.clearRect(0,0,CPW,CPH);x.save();paperClip(x,CPW,CPH,'rgb(232,228,214)',11);
  x.fillStyle='rgb(30,28,26)';x.textAlign='left';x.font='700 22px Inter';x.fillText('TORONTO, 1988',60,70);x.font='500 18px Inter';x.textAlign='right';x.fillText('EXPEDIENTE N.º 87-1124 · PÁG. 3',840,70);x.fillRect(60,84,780,2);
  x.textAlign='left';x.font='700 40px Bask';x.fillText('INFORME MÉDICO',60,148);x.font='italic 400 28px Bask';x.fillText('Estudio del sueño del acusado (polisomnografía)',60,190);
  fakeText(x,60,240,780,7,28,41);
  // el registro
  x.fillStyle='rgb(244,242,232)';x.fillRect(EEG.x,EEG.y,EEG.w,EEG.h);x.strokeStyle='rgba(200,80,70,.25)';x.lineWidth=1;for(let i=0;i<=EEG.w;i+=26){x.beginPath();x.moveTo(EEG.x+i,EEG.y);x.lineTo(EEG.x+i,EEG.y+EEG.h);x.stroke()}
  for(let j=0;j<=EEG.h;j+=26){x.beginPath();x.moveTo(EEG.x,EEG.y+j);x.lineTo(EEG.x+EEG.w,EEG.y+j);x.stroke()}x.strokeStyle='rgb(30,28,26)';x.lineWidth=2;x.strokeRect(EEG.x,EEG.y,EEG.w,EEG.h);
  const n=EEG.ch.length,rh=EEG.h/n,x0=EEG.x+92;x.font='500 16px Inter';EEG.ch.forEach((c,i)=>{const cy=EEG.y+rh*(i+.5);x.fillStyle='rgb(30,28,26)';x.fillText(c,EEG.x+10,cy+6);
    x.strokeStyle='rgb(26,26,40)';x.lineWidth=1.3;x.beginPath();for(let px=0;px<=EEG.w-102;px++){const f=px/(EEG.w-102),y=cy+eegY(i,f)*rh*.42;px?x.lineTo(x0+px,y):x.moveTo(x0+px,y)}x.stroke()});
  x.font='500 15px Inter';x.fillStyle='rgb(30,28,26)';x.textAlign='center';['03:00','03:10','03:20','03:30','03:40'].forEach((s,i)=>x.fillText(s,x0+i*(EEG.w-102)/4,EEG.y+EEG.h+22));
  x.textAlign='left';x.font='italic 400 22px Bask';x.fillText('Fig. 2 — Despertar parcial desde el sueño profundo (fase N3).',60,EEG.y+EEG.h+60);
  fakeText(x,60,EEG.y+EEG.h+110,780,6,28,77);
  x.font='700 24px Inter';x.fillText('VEREDICTO DEL JURADO:',60,1170);x.fillRect(380,1174,300,2);x.restore()}
const CR_CIRC=[1.55,2.25],CR_NOTE=[2.2,2.9],CR_STAMP=4.05;
function courtShot(g,t){buildCourt();const u=t-LT(2);tableBG(ins);
  const bx=EEG.x+92+(EEG.w-102)*(EEG.burst[0]+EEG.burst[1])/2,by=EEG.y+EEG.h/2;
  const k1=ez(u,1.0,2.0),k2=ez(u,3.25,3.95);const s=lerp(lerp(lerp(.86,.9,ez(u,0,1)),1.4,k1),1.12,k2),fx=lerp(lerp(CPW/2,bx-40,k1),CPW/2+20,k2),fy=lerp(lerp(620,by,k1),1060,k2);
  const sh=u>CR_STAMP&&u<CR_STAMP+.25?(1-(u-CR_STAMP)/.25)*14:0,jx=(hash(Math.floor(t*50))-.5)*sh,jy=(hash(Math.floor(t*50)+.5)-.5)*sh;
  const cx=W/2+jx,cy=lerp(1120,1090,k1)+jy,rot=-.02;
  // sobre el papel: el círculo rojo, la nota a mano y el sello (se dibujan en el lienzo del papel cada vez)
  const [TMP,tmp]=CRT_TMP;tmp.clearRect(0,0,CPW,CPH);tmp.drawImage(CRT,0,0);
  const kc=seg01(u,CR_CIRC[0],CR_CIRC[1]);if(kc>0){tmp.save();tmp.strokeStyle='rgba(206,30,30,.9)';tmp.lineWidth=5;tmp.lineCap='round';tmp.beginPath();const rw=(EEG.w-102)*(EEG.burst[1]-EEG.burst[0])*.62,rh=EEG.h*.56;
    for(let i=0;i<=60*kc;i++){const a=-2.2+i/60*Math.PI*2.15,r=1+.04*Math.sin(i*.7);const px=bx+Math.cos(a)*rw*r,py=by+Math.sin(a)*rh*r;i?tmp.lineTo(px,py):tmp.moveTo(px,py)}tmp.stroke();tmp.restore()}
  const kn=seg01(u,CR_NOTE[0],CR_NOTE[1]);if(kn>0){tmp.save();tmp.fillStyle='rgba(206,30,30,.92)';tmp.font='italic 700 46px EBG';tmp.textAlign='left';const s0='sonambulismo';tmp.beginPath();tmp.rect(bx-150,EEG.y-82,tmp.measureText(s0).width*kn,70);tmp.clip();tmp.translate(bx-150,EEG.y-30);tmp.rotate(-.05);tmp.fillText(s0,0,0);tmp.restore()}
  if(u>CR_STAMP){const ks=clamp((u-CR_STAMP)/.12),sc=lerp(1.7,1,ks);tmp.save();tmp.globalAlpha=ks*.88;tmp.translate(560,1150);tmp.rotate(-.14);tmp.scale(sc,sc);tmp.strokeStyle='rgb(196,28,28)';tmp.fillStyle='rgb(196,28,28)';tmp.lineWidth=7;
    tmp.strokeRect(-210,-58,420,116);tmp.lineWidth=2.5;tmp.strokeRect(-198,-46,396,92);tmp.font='700 78px Anton';tmp.textAlign='center';tmp.fillText('ABSUELTO',0,30);
    tmp.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){tmp.fillStyle=`rgba(0,0,0,${.3+hash(i*3.3)*.6})`;tmp.fillRect(-215+hash(i*1.7)*430,-62+hash(i*2.9)*124,2+hash(i*5)*6,1+hash(i*7)*3)}tmp.restore()}
  onTable(ins,TMP,fx,fy,cx,cy,s,rot);lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.2,soft:.8});SHOT={kind:'ins',label:'ARCHIVO',sub:'JUICIO · TORONTO, 1988 (RECREACIÓN)'}}
const CRT_TMP=OFF(CPW,CPH);

// ---------- 3) las polaroids (Madrid, 1999): el piso con flash, mis pies, las huellas ----------
const PLW=620,PLH=740,PLI=560;   // polaroid: ancho, alto, lado de la foto
const POLA={};
function polaPhoto(key){if(POLA[key])return POLA[key];const [C,c]=OFF(W,H);const [P,p]=OFF(PLW,PLH);
  let cam;
  if(key==='A'){cam=aimCam({x:-.15,y:1.55,z:.35},[.05,1.05,3.6],620);FLASH.flashA=[cam.x+.1,cam.y+.25,cam.z];const ks=hState('mp',0);ks.mode='flashA';ks.prints=[];ks.man=null;ks.key='drawer';ks.fd=0;hallFrame(c,ks,cam)}
  else if(key==='B'){const bs=bState('mw',2.2);bs.mode='flashB';const J=skJoints(bs.sleeper,bs.sCfg);const F=[Math.sin(bs.sleeper.yaw),0,Math.cos(bs.sleeper.yaw)];
    const feet=vM(J.legs[0].an,J.legs[1].an,.5),R=[Math.cos(bs.sleeper.yaw),0,-Math.sin(bs.sleeper.yaw)],eye=vC(feet,F,.5,R,.18,[0,1,0],.55);cam=aimCam({x:eye[0],y:eye[1],z:eye[2]},[feet[0]-F[0]*.05,.08,feet[2]-F[2]*.05],620);FLASH.flashB=[eye[0],eye[1]+.1,eye[2]];
    bedFrame(c,bs,cam)}
  else{cam=aimCam({x:.2,y:1.55,z:1.35},[.12,0,2.75],600);FLASH.flashC=[cam.x,cam.y+.2,cam.z];const ks=hState('mp',0);ks.mode='flashC';ks.man=null;ks.key='drawer';hallFrame(c,ks,cam)}
  // el marco blanco, la foto (algo quemada por el flash) y lo escrito a mano
  p.fillStyle='rgb(240,238,230)';p.fillRect(0,0,PLW,PLH);const ox=(PLW-PLI)/2,oy=ox;p.save();p.beginPath();p.rect(ox,oy,PLI,PLI);p.clip();
  p.filter='contrast(1.12) saturate(.8) sepia(.18) brightness(1.06)';p.drawImage(C,W/2-430,H*.5-430,860,860,ox,oy,PLI,PLI);p.filter='none';
  const vg=p.createRadialGradient(PLW/2,oy+PLI/2,PLI*.2,PLW/2,oy+PLI/2,PLI*.75);vg.addColorStop(0,'rgba(255,250,235,.06)');vg.addColorStop(1,'rgba(0,0,0,.45)');p.fillStyle=vg;p.fillRect(ox,oy,PLI,PLI);p.restore();
  p.strokeStyle='rgba(0,0,0,.25)';p.lineWidth=1;p.strokeRect(ox,oy,PLI,PLI);
  p.fillStyle='rgb(30,40,90)';p.font='italic 700 40px EBG';p.textAlign='center';p.save();p.translate(PLW/2,oy+PLI+80);p.rotate(-.025);p.fillText({A:'Madrid, marzo 1999',B:'otra vez. 11-03',C:'¿de dónde?'}[key],0,0);p.restore();
  POLA[key]=P;return P}
const PL_B=3.78,PL_C=5.0;   // (u de la frase 3) «Empecé a despertarme…» y «…los pies llenos de barro»
function polaShot(g,t){const u=t-LT(3);tableBG(ins);
  const A=polaPhoto('A'),B=polaPhoto('B'),C=polaPhoto('C');const sA=lerp(1.1,1.16,ez(u,0,3.6));
  const kB=ez(u,PL_B-.05,PL_B+.45),kC=ez(u,PL_C-.05,PL_C+.45),push=ez(u,PL_C+.5,7.4);
  ins.save();ins.translate(W/2,H/2);ins.scale(lerp(1,1.08,push),lerp(1,1.08,push));ins.translate(-W/2,-H/2);
  onTable(ins,A,PLW/2,PLH/2,lerp(W/2,W*.42,kB),lerp(H*.47,H*.36,kB),sA*lerp(1,.86,kB),lerp(-.04,-.12,kB));
  if(kB>0)onTable(ins,B,PLW/2,PLH/2,lerp(W*1.5,W*.56,kB),lerp(H*.62,H*.56,kB),1.02*lerp(1,.94,kC),lerp(.35,.07,kB));
  if(kC>0)onTable(ins,C,PLW/2,PLH/2,lerp(-W*.5,W*.45,kC),lerp(H*.9,H*.7,kC),1.0,lerp(-.4,-.05,kC));
  ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.6,sep:.12,soft:.7});SHOT={kind:'ins',label:'FOTOS',sub:'MADRID · 1999'}}
