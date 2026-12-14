// ================== LA CÁMARA WIFI (vertical): color de día, infrarrojos de noche, la tarjeta SD ==================
const [RC,rcx]=OFF(W,H),[LO,lox]=OFF(216,384),[TLC,tlx]=OFF(W,H);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// o: ir (infrarrojos), br, con, sat, noise, flash (el salto de exposición al cambiar de modo), blocks
function wifiCam(g,src,t,o={}){const fi=Math.floor(t*25);g.save();g.imageSmoothingEnabled=true;
  if(o.ir){g.filter=`blur(.5px) grayscale(1) contrast(${o.con??1.24}) brightness(${o.br??1.1})`;g.drawImage(src,0,0,W,H);g.filter='none';
    // el foco infrarrojo satura lo cercano: un halo suave en las zonas claras
    g.globalCompositeOperation='screen';g.globalAlpha=.2;g.filter='blur(16px) grayscale(1)';g.drawImage(src,0,0,W,H);g.filter='none';g.globalAlpha=1;
    g.globalCompositeOperation='multiply';g.fillStyle='rgb(234,236,238)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  else{g.filter=`blur(.4px) saturate(${o.sat??.88}) contrast(${o.con??1.06}) brightness(${o.br??1.03})`;g.drawImage(src,0,0,W,H);g.filter='none';
    g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(242,246,255)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  // los bloques de la compresión (la imagen a baja resolución, sin suavizar, por encima)
  lox.filter=o.ir?'grayscale(1)':'none';lox.drawImage(src,0,0,216,384);lox.filter='none';g.imageSmoothingEnabled=false;g.globalAlpha=o.blocks??(o.ir?.2:.14);g.drawImage(LO,0,0,W,H);g.imageSmoothingEnabled=true;g.globalAlpha=1;
  g.globalAlpha=o.noise??(o.ir?.17:.07);g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  const vg=g.createRadialGradient(W/2,H*.5,H*.24,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??(o.ir?.62:.36)})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
// la imagen a saltos: se pinta una vez cada 1/12,5 s y se repite (la clave incluye el plano)
let TLKEY='';
function heldShot(g,t,key,draw){const th=tl(t),k=key+'|'+th.toFixed(3);if(k!==TLKEY||window.COVERMODE){tlx.setTransform(1,0,0,1,0,0);draw(tlx,th);TLKEY=window.COVERMODE?'':k}g.drawImage(TLC,0,0)}
// ---------- nieve y cartela ----------
function snowV(g,t,a=1){const fi=Math.floor(t*25);g.fillStyle='#090909';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9*a;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5*a;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);SHOT={kind:'none'}}
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NO ERA',830,190,k);big(g,'*EL GAS*',1020,190,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 8/100',W/2,1270);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 8 DE 100',W/2,1350);g.restore()}
  SHOT={kind:'none'}}
// ================== RÓTULOS ==================
// wifi: la fecha y la hora de la cámara (arriba a la izquierda) y lo que pone la aplicación (directo, tarjeta SD, velocidad)
let SHOT={kind:'none'};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=7;const wc='rgba(244,244,240,.95)';g.fillStyle=wc;
  if(S.kind==='wifi'){g.textAlign='left';g.font='600 40px Inter';g.fillText(`${S.date}  ${hmsStr(S.sec)}`,56,262);
    g.font='600 32px Inter';let y=314;
    if(S.live){if(Math.floor(t*1.4)%2===0||1){g.fillStyle='rgba(235,45,35,.95)';g.beginPath();g.arc(70,y-11,10,0,7);g.fill()}g.fillStyle=wc;g.fillText('EN DIRECTO',90,y)}
    else{g.fillText(`▶ TARJETA SD${S.ff?'   ▶▶ x'+S.ff:''}`,56,y)}
    y+=46;g.font='500 30px Inter';g.fillStyle='rgba(244,244,240,.78)';g.fillText(`ESTUDIO${S.ir?'   ·   IR':''}`,56,y);
    if(S.alerts!=null){y+=44;g.fillStyle='rgba(244,244,240,.78)';g.fillText(`AVISOS DE MOVIMIENTO: ${S.alerts}`,56,y)}
    g.textAlign='right';g.font='600 34px Inter';g.fillStyle=wc;if(S.zoom>1.05)g.fillText(`${S.zoom.toFixed(1)}x`,W-56,262)}
  else if(S.kind==='ins'){g.font='46px VT';g.textAlign='left';g.fillText(S.label||'',70,262);g.font='38px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,306)}
  g.restore()}
