// ================== LA VIDEOCÁMARA DEL TÍO (1998): VHS en color, de noche, con las bombillas quemadas, el color que se corre y la fecha ==================
const [RC,rcx]=OFF(W,H),[TLC,tlx]=OFF(W,H),[CHR,chx24]=OFF(216,1920),[BLM24,blx24]=OFF(180,320),[LUM,lux24]=OFF(W,H);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// o: sat (color), warm (balance de blancos de bombilla), noise, bob (el salto de la imagen al ritmo), tear (la cinta se rompe en bandas)
function camcorder(g,src,t,o={}){const fi=Math.floor(t*25);g.save();g.imageSmoothingEnabled=true;
  // la luz: blanda (poca resolución), con contraste y los negros algo levantados
  lux24.setTransform(1,0,0,1,0,0);lux24.filter=`blur(${o.soft??1.1}px) contrast(${o.con??1.22}) brightness(${o.br??1.0})`;lux24.drawImage(src,0,0,W,H);lux24.filter='none';
  g.drawImage(LUM,0,0);
  // el color: con muy poca resolución horizontal, corrido a la derecha (el «chroma» del VHS)
  chx24.setTransform(1,0,0,1,0,0);chx24.filter=`saturate(${o.sat??1.5}) blur(1.4px)`;chx24.drawImage(src,0,0,216,1920);chx24.filter='none';
  g.globalCompositeOperation='color';g.globalAlpha=.85;g.drawImage(CHR,0,0,216,1920,9,0,W,H);g.globalAlpha=1;
  // el balance de blancos de la cámara con bombillas: todo tira a naranja
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(255,214,164)';g.fillRect(0,0,W,H);
  // las luces que queman: un halo grande alrededor de lo brillante
  blx24.setTransform(1,0,0,1,0,0);blx24.globalCompositeOperation='source-over';blx24.fillStyle='#000';blx24.fillRect(0,0,180,320);blx24.filter='brightness(.62) contrast(3.2) blur(2px)';blx24.drawImage(src,0,0,180,320);blx24.filter='none';
  g.globalCompositeOperation='screen';g.globalAlpha=o.bloom??.5;g.drawImage(BLM24,0,0,W,H);g.globalAlpha=1;
  g.globalCompositeOperation='lighter';g.globalAlpha=.06;g.drawImage(LUM,6,0);g.globalAlpha=1;
  g.globalCompositeOperation='overlay';g.globalAlpha=o.noise??.16;g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  // las líneas del entrelazado, alguna línea que salta y la banda que sube (el «tracking»)
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  for(let k=0;k<3;k++){const h1=hash(fi*1.7+k*3.1);if(h1>.8){const y=(hash(fi*2.3+k)*H)|0,hh=2+(hash(fi+k*7)*5|0);g.drawImage(g.canvas,0,y,W,hh,(hash(fi*5+k)-.5)*22,y,W,hh);g.fillStyle=`rgba(255,255,255,${.05+.06*hash(fi+k)})`;g.fillRect(0,y,W,1)}}
  const bar=((t*55)%(H+500))-250;g.fillStyle='rgba(255,255,255,.025)';g.fillRect(0,bar,W,90);
  if(o.tear>0){for(let k=0;k<7;k++){const y=(hash(fi*3.3+k)*H)|0,hh=10+(hash(fi*2+k)*60|0);g.drawImage(g.canvas,0,y,W,hh,(hash(fi*4+k)-.5)*140*o.tear,y,W,hh)}g.globalAlpha=.25*o.tear;g.drawImage(NZ11[(fi+1)%4],0,0,230,420,0,0,W,H);g.globalAlpha=1}
  // la franja de abajo (el cambio de cabezas)
  g.save();g.globalAlpha=.9;g.drawImage(g.canvas,0,H-30,W,30,14+hash(fi)*16,H-30,W,30);g.restore();g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,H-30,W,30);
  const vg=g.createRadialGradient(W/2,H*.5,H*.24,W/2,H*.5,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.55})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,250,240,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
// la imagen se pinta una vez por fotograma de vídeo (25 por segundo); la clave incluye el plano
let TLKEY='';
function heldShot(g,t,key,draw){const th=tl(t),k=key+'|'+th.toFixed(3);if(k!==TLKEY||window.COVERMODE){tlx.setTransform(1,0,0,1,0,0);draw(tlx,th);TLKEY=window.COVERMODE?'':k}g.drawImage(TLC,0,0)}
// ---------- nieve y cartela ----------
function snowV(g,t,a=1){const fi=Math.floor(t*25);g.fillStyle='#090909';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9*a;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5*a;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);SHOT={kind:'none'}}
function blueV(g,t){g.fillStyle='rgb(20,40,170)';g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);SHOT={kind:'vcr'}}
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'SIGUEN',830,200,k);big(g,'*BAILANDO*',1020,180,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 11/100',W/2,1270);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 11 DE 100',W/2,1350);g.restore()}
  SHOT={kind:'none'}}
// ================== RÓTULOS ==================
// el vídeo de casa (PLAY, SP) y la fecha que graba la videocámara encima de la imagen
let SHOT={kind:'none'};
const MES=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=6;const wc='rgba(244,244,240,.96)';g.fillStyle=wc;
  if(S.kind==='cam'||S.kind==='vcr'){g.textAlign='left';g.font='62px VT';g.fillText(S.mode||'▶ PLAY',56,262);g.textAlign='right';g.fillText('SP',W-56,262);
    if(S.kind==='cam'){g.textAlign='left';g.font='60px VT';g.fillStyle='rgba(255,250,236,.95)';g.fillText(S.date,56,330);g.fillText(hmsStr(S.sec),56,388)}}
  else if(S.kind==='ins'){g.font='46px VT';g.textAlign='left';g.fillText(S.label||'',70,262);g.font='38px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,306)}
  g.restore()}
