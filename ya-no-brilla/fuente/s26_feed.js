// ================== LA CÁMARA DE LA RELOJERÍA (vertical): vigilancia vieja, analógica, en blanco y negro, SIN infrarrojos ==================
// De noche, con la persiana bajada, no se ve nada: solo lo que brilla, y el ruido de la ganancia (la cámara lo sube todo en lo negro).
const [RC,rcx]=OFF(W,H),[PXC,pxx]=OFF(W,H),[LO,lox]=OFF(270,480),[TLC,tlx]=OFF(W,H),[GH,ghx]=OFF(W,H);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// ruido de ganancia: más grueso, sale en lo oscuro (se suma: 'screen')
const NZG=[0,1,2,3,4,5].map(i=>{const [c,x]=OFF(360,640),d=x.createImageData(360,640);let sd=99+i*104729;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const r=((sd>>8)&255)/255,v=Math.pow(r,3.2)*255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// o: mode ('d' de día, 'n' de noche), pix (zoom digital: la imagen se pixela), gain (ruido en lo negro), lift (subir el brillo), flash
function cctvCam(g,src,t,o={}){const fi=Math.floor(t*25),n=o.mode==='n';g.save();g.imageSmoothingEnabled=true;
  const P=n?{con:1.3,br:1,noise:.12,vig:.5,soft:.24}:{con:1.12,br:1.02,noise:.09,vig:.44,soft:.5};
  let S=src;const brL=o.br??P.br;if(brL>1.01){ghx.setTransform(1,0,0,1,0,0);ghx.filter=`brightness(${brL})`;ghx.clearRect(0,0,W,H);ghx.drawImage(src,0,0);ghx.filter='none';S=GH;pxx.setTransform(1,0,0,1,0,0);pxx.clearRect(0,0,W,H);pxx.drawImage(GH,0,0);S=PXC}
  if(o.pix>1.05){const S0=S;const w=Math.round(W/o.pix),h=Math.round(H/o.pix);ghx.setTransform(1,0,0,1,0,0);ghx.clearRect(0,0,W,H);ghx.drawImage(S0,0,0,w,h);pxx.setTransform(1,0,0,1,0,0);pxx.clearRect(0,0,W,H);pxx.imageSmoothingEnabled=true;pxx.drawImage(GH,0,0,w,h,0,0,W,H);S=PXC}
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  g.filter=`blur(.8px) grayscale(1) contrast(${o.con??P.con})`;g.drawImage(S,0,0,W,H);g.filter='none';
  if(n){g.globalCompositeOperation='screen';g.globalAlpha=1;g.filter='blur(.6px) grayscale(1)';g.drawImage(S,0,0,W,H);g.globalAlpha=o.mid??.5;g.drawImage(S,0,0,W,H);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  lox.filter='grayscale(1)';lox.drawImage(S,0,0,270,480);lox.filter='none';g.globalAlpha=P.soft;g.drawImage(LO,0,0,W,H);g.globalAlpha=1;
  g.globalCompositeOperation='screen';g.globalAlpha=.1;g.drawImage(LO,7,0,W,H);g.globalAlpha=1;
  // el brillo «quemado» de lo que brilla: se corre un poco hacia la derecha (cola del tubo) y hace halo
  if(n){g.globalCompositeOperation='screen';g.globalAlpha=.26;g.filter='blur(14px) grayscale(1)';g.drawImage(S,0,0,W,H);g.globalAlpha=.22;g.filter='blur(40px) grayscale(1)';g.drawImage(S,0,0,W,H);g.filter='none';g.globalAlpha=.16;g.drawImage(LO,16,0,W,H);g.globalAlpha=1}
  g.globalCompositeOperation='source-over';
  // ganancia: grano grueso que se ve en lo negro (y que crece cuando se sube el brillo)
  const gn=o.gain??(n?.55:0);if(gn>0){g.globalCompositeOperation='screen';g.globalAlpha=clamp(gn);g.drawImage(NZG[fi%6],(hash(fi)*50)|0,(hash(fi+.3)*80)|0,320,570,0,0,W,H);if(gn>1){g.globalAlpha=clamp(gn-1);g.drawImage(NZG[(fi+3)%6],(hash(fi*1.7)*50)|0,0,320,570,0,0,W,H)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(o.lift>0){g.save();g.globalCompositeOperation='screen';g.fillStyle=gy(36*o.lift);g.fillRect(0,0,W,H);g.restore()}
  g.globalCompositeOperation='multiply';g.fillStyle='rgb(236,236,234)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  g.globalAlpha=o.noise??P.noise;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,2);
  for(let k=0;k<3;k++){const h1=hash(fi*1.7+k*3.1);if(h1>.74){const y=(hash(fi*2.3+k)*H)|0,hh=2+(hash(fi+k*7)*6|0);g.drawImage(g.canvas,0,y,W,hh,(hash(fi*5+k)-.5)*26,y,W,hh);g.fillStyle=`rgba(255,255,255,${.04+.06*hash(fi+k)})`;g.fillRect(0,y,W,1)}}
  g.save();g.globalAlpha=.85;g.drawImage(g.canvas,0,H-26,W,26,10+hash(fi)*12,H-26,W,26);g.restore();g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,H-26,W,26);
  const vg=g.createRadialGradient(W/2,H*.5,H*.22,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??P.vig})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
// la videocámara (VHS) en la mano, en blanco y negro: más nítida que la de vigilancia, con su temblor
function camcorder(g,src,t,o={}){const fi=Math.floor(t*25);g.save();g.fillStyle='#000';g.fillRect(0,0,W,H);
  g.filter=`blur(${(o.focus??0)+.9}px) grayscale(1) contrast(${o.con??1.16}) brightness(${o.br??1})`;g.drawImage(src,(hash(fi)*3)|0,0,W,H);g.filter='none';
  lox.filter='grayscale(1)';lox.drawImage(src,0,0,270,480);lox.filter='none';g.globalAlpha=.35;g.drawImage(LO,0,0,W,H);g.globalAlpha=.12;g.globalCompositeOperation='screen';g.drawImage(LO,9,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.globalAlpha=o.noise??.13;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(o.gain>0){g.globalCompositeOperation='screen';g.globalAlpha=o.gain;g.drawImage(NZG[fi%6],0,0,320,570,0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.9){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  g.save();g.globalAlpha=.8;g.drawImage(g.canvas,0,H-22,W,22,8+hash(fi)*10,H-22,W,22);g.restore();
  const vg=g.createRadialGradient(W/2,H*.5,H*.25,W/2,H*.5,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.5})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// la cámara en la mano: c = {x,y (centro, en px del mundo), z (zoom), r (giro), sh (cuánto tiembla)}
function handCam(x,c,t){const s=c.sh??1,a=t*1.0;const dx=s*(22*(vn(a*1.3,1)-.5)+8*(vn(a*3.1,2)-.5)+2.5*Math.sin(t*11.7)),dy=s*(26*(vn(a*1.1,3)-.5)+8*(vn(a*2.7,4)-.5)+2.5*Math.sin(t*9.3+1)),dr=s*(.02*(vn(a*.9,5)-.5)+.005*Math.sin(t*7.1));
  x.translate(W/2+dx,H/2+dy);x.rotate((c.r||0)+dr);x.scale(c.z,c.z);x.translate(-c.x,-c.y)}
// la imagen a saltos: se pinta una vez cada 1/12,5 s y se repite (la clave incluye el plano); la videocámara va a 25
let TLKEY='';
function heldShot(g,t,key,draw,fps=TLF){const th=Math.floor(t*fps+1e-6)/fps,k=key+'|'+th.toFixed(3);if(k!==TLKEY||window.COVERMODE){tlx.setTransform(1,0,0,1,0,0);tlx.globalAlpha=1;tlx.globalCompositeOperation='source-over';tlx.filter='none';draw(tlx,th);TLKEY=window.COVERMODE?'':k}g.drawImage(TLC,0,0)}
// ---------- nieve, cinta cortada y cartela ----------
function snowV(g,t,a=1){const fi=Math.floor(t*25);g.fillStyle='#090909';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9*a;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5*a;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);SHOT={kind:'none'}}
function blueV(g,t){g.fillStyle='rgb(18,18,20)';g.fillRect(0,0,W,H);SHOT={kind:'none'}}
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'YA NO',830,200,k);big(g,'*BRILLA*',1020,210,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 13/100',W/2,1270);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 13 DE 100',W/2,1350);g.restore()}
  SHOT={kind:'none'}}
// ================== RÓTULOS ==================
// el grabador: fecha y hora, la cámara, reproducir (con la velocidad), el zoom digital y el menú de la imagen (BRILLO)
let SHOT={kind:'none'};
const MESC=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=6;const wc='rgba(244,244,240,.96)';g.fillStyle=wc;
  if(S.kind==='cam'){g.textAlign='left';g.font='62px VT';g.fillText(`${S.date}  ${hmsStr(S.sec)}`,56,262);
    g.font='50px VT';let y=318;g.fillText('CAM 1   MOSTRADOR',56,y);y+=52;
    g.fillText(`▶ REPRODUCIR${S.ff?'  ▶▶ x'+S.ff:''}`,56,y);
    g.textAlign='right';g.font='54px VT';if(S.zoom>1.05)g.fillText(`ZOOM ${S.zoom.toFixed(1)}x`,W-56,262);
    if(S.menu>0){const m=S.menu,a=clamp(m*4);g.globalAlpha=a;g.textAlign='left';g.font='58px VT';const X=110,Y=1180;g.shadowBlur=0;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(X-30,Y-80,W-2*X+60,250);
      g.fillStyle=wc;g.fillText('IMAGEN',X,Y-18);g.font='54px VT';g.fillText('BRILLO',X,Y+62);const bx0=X+230,bw=W-2*X-330,lv=S.lift;g.strokeStyle=wc;g.lineWidth=4;g.strokeRect(bx0,Y+20,bw,48);
      const n=24,on=Math.round(n*lv);for(let i=0;i<n;i++){if(i<on){g.fillStyle=wc;g.fillRect(bx0+8+i*(bw-16)/n,Y+28,(bw-16)/n-5,32)}}
      g.textAlign='right';g.fillText(lv>=.995?'MÁX':String(Math.round(lv*100)),W-X+10,Y+62);g.globalAlpha=1}}
  else if(S.kind==='rec'){g.textAlign='left';g.font='60px VT';if(Math.floor(t*1.4)%2===0){g.fillStyle='rgba(240,240,236,.96)';g.beginPath();g.arc(84,244,15,0,7);g.fill()}g.fillStyle=wc;g.fillText('REC',112,262);
    g.textAlign='right';g.fillText(S.counter||'',W-60,262);g.textAlign='left';g.font='50px VT';g.fillText('SP',60,322);
    g.textAlign='right';g.fillText(S.date||'',W-60,322)}
  else if(S.kind==='ins'){g.font='46px VT';g.textAlign='left';g.fillText(S.label||'',70,262);g.font='38px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,306)}
  g.restore()}
