// ================== LA CÁMARA DEL CORRAL (vertical): una cámara de vigilancia vieja, analógica, en blanco y negro; de noche, infrarrojos ==================
const [RC,rcx]=OFF(W,H),[PXC,pxx]=OFF(W,H),[LO,lox]=OFF(270,480),[TLC,tlx]=OFF(W,H),[GH,ghx]=OFF(W,H);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// o: mode ('d' de día en blanco y negro, 'n' infrarrojos), pix (zoom digital: la imagen se pixela), roll (la imagen sube y se rompe al cambiar de toma)
function cctvCam(g,src,t,o={}){const fi=Math.floor(t*25),n=o.mode==='n';g.save();g.imageSmoothingEnabled=true;
  const P=n?{con:1.26,br:1.1,noise:.17,vig:.62,soft:.55}:{con:1.14,br:1.02,noise:.1,vig:.44,soft:.5};
  let S=src;if(o.pix>1.05){const w=Math.round(W/o.pix),h=Math.round(H/o.pix);pxx.setTransform(1,0,0,1,0,0);pxx.imageSmoothingEnabled=true;pxx.clearRect(0,0,W,H);pxx.drawImage(src,0,0,w,h);ghx.clearRect(0,0,W,H);ghx.imageSmoothingEnabled=true;ghx.drawImage(PXC,0,0,w,h,0,0,W,H);S=GH}
  g.filter=`blur(.7px) grayscale(1) contrast(${o.con??P.con}) brightness(${o.br??P.br})`;g.drawImage(S,0,0,W,H);g.filter='none';
  // lo analógico: la imagen blanda (baja resolución encima) y un fantasma a la derecha
  lox.filter='grayscale(1)';lox.drawImage(S,0,0,270,480);lox.filter='none';g.globalAlpha=P.soft;g.drawImage(LO,0,0,W,H);g.globalAlpha=1;
  g.globalCompositeOperation='screen';g.globalAlpha=.09;g.drawImage(LO,7,0,W,H);g.globalAlpha=1;
  if(n){g.globalAlpha=.24;g.filter='blur(18px) grayscale(1)';g.drawImage(S,0,0,W,H);g.filter='none';g.globalAlpha=1}
  g.globalCompositeOperation='multiply';g.fillStyle=n?'rgb(232,234,236)':'rgb(238,238,236)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  g.globalAlpha=o.noise??P.noise;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  // líneas de entrelazado y alguna línea que salta
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,2);
  for(let k=0;k<3;k++){const h1=hash(fi*1.7+k*3.1);if(h1>.72){const y=(hash(fi*2.3+k)*H)|0,hh=2+(hash(fi+k*7)*6|0);g.drawImage(g.canvas,0,y,W,hh,(hash(fi*5+k)-.5)*26,y,W,hh);g.fillStyle=`rgba(255,255,255,${.04+.06*hash(fi+k)})`;g.fillRect(0,y,W,1)}}
  // la franja de abajo (el «head switching» de la cinta)
  g.save();g.globalAlpha=.85;g.drawImage(g.canvas,0,H-26,W,26,10+hash(fi)*12,H-26,W,26);g.restore();g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,H-26,W,26);
  const vg=g.createRadialGradient(W/2,H*.5,H*.22,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??P.vig})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
// la imagen a saltos: se pinta una vez cada 1/12,5 s y se repite (la clave incluye el plano)
let TLKEY='';
function heldShot(g,t,key,draw){const th=tl(t),k=key+'|'+th.toFixed(3);if(k!==TLKEY||window.COVERMODE){tlx.setTransform(1,0,0,1,0,0);draw(tlx,th);TLKEY=window.COVERMODE?'':k}g.drawImage(TLC,0,0)}
// ---------- nieve y cartela ----------
function snowV(g,t,a=1){const fi=Math.floor(t*25);g.fillStyle='#090909';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9*a;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5*a;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);SHOT={kind:'none'}}
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NO SE',830,190,k);big(g,'*DESPIERTA*',1020,170,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 10/100',W/2,1270);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 10 DE 100',W/2,1350);g.restore()}
  SHOT={kind:'none'}}
// ================== RÓTULOS ==================
// el grabador: fecha y hora, la cámara, grabación o en directo (con la velocidad) y el zoom digital
let SHOT={kind:'none'};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=6;const wc='rgba(244,244,240,.96)';g.fillStyle=wc;
  if(S.kind==='cam'){g.textAlign='left';g.font='62px VT';g.fillText(`${S.date}  ${hmsStr(S.sec)}`,56,262);
    g.font='50px VT';let y=318;g.fillText('CAM 1   CORRAL',56,y);y+=52;
    if(S.live){if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,45,35,.95)';g.beginPath();g.arc(72,y-15,11,0,7);g.fill()}g.fillStyle=wc;g.fillText('EN DIRECTO',94,y)}
    else{g.fillText(`▶ REPRODUCIR${S.ff?'  ▶▶ x'+S.ff:''}`,56,y)}
    g.textAlign='right';g.font='54px VT';if(S.zoom>1.05)g.fillText(`ZOOM ${S.zoom.toFixed(1)}x`,W-56,262)}
  else if(S.kind==='ins'){g.font='46px VT';g.textAlign='left';g.fillText(S.label||'',70,262);g.font='38px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,306)}
  g.restore()}
