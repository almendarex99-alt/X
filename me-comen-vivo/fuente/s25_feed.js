// ================== EL MÓVIL (vertical, a color): la lámpara de la mesilla, el flash del móvil, los fluorescentes de urgencias ==================
const [RC,rcx]=OFF(W,H),[LO,lox]=OFF(216,384),[TLC,tlx]=OFF(W,H),[SHP,shx]=OFF(W,H);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// grano fino de sensor (más pequeño que el del VHS)
const NZF=[0,1,2].map(i=>{const [c,x]=OFF(540,960),d=x.createImageData(540,960);let sd=777+i*3571;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255,u=(sd>>16)&255;d.data[j]=v;d.data[j+1]=(v*.7+u*.3)|0;d.data[j+2]=(v*.6+((sd>>4)&255)*.4)|0;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// o: wb (balance: 'lamp' cálido, 'flash' neutro, 'fluo' verdoso, 'day'), exp (exposición), focus (desenfoque px), noise, blocks, vig
const WB={lamp:'rgb(255,226,196)',flash:'rgb(250,248,246)',fluo:'rgb(232,252,240)',day:'rgb(246,250,255)',night:'rgb(222,228,255)'};
function phoneCam(g,src,t,o={}){const fi=Math.floor(t*25);g.save();g.imageSmoothingEnabled=true;
  g.filter=`blur(${(o.focus??0)+.35}px) saturate(${o.sat??1.12}) contrast(${o.con??1.1}) brightness(${o.exp??1})`;g.drawImage(src,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=WB[o.wb||'lamp'];g.fillRect(0,0,W,H);
  // nitidez de móvil: un poco de realce de bordes (la imagen menos la imagen borrosa)
  if(o.sharp!==0){shx.setTransform(1,0,0,1,0,0);shx.globalCompositeOperation='source-over';shx.globalAlpha=1;shx.filter='none';shx.drawImage(g.canvas,0,0);shx.globalAlpha=.5;shx.filter='invert(1) blur(2.5px)';shx.drawImage(g.canvas,0,0);shx.filter='none';shx.globalAlpha=1;
    g.globalCompositeOperation='soft-light';g.globalAlpha=o.sharp??.7;g.drawImage(SHP,0,0);g.globalAlpha=1}
  // bloques de compresión (sobre todo en lo oscuro) y el grano del sensor
  g.globalCompositeOperation='source-over';lox.drawImage(g.canvas,0,0,216,384);g.imageSmoothingEnabled=false;g.globalAlpha=o.blocks??.07;g.drawImage(LO,0,0,W,H);g.imageSmoothingEnabled=true;g.globalAlpha=1;
  g.globalCompositeOperation='overlay';g.globalAlpha=o.noise??.1;g.drawImage(NZF[fi%3],(hash(fi)*60)|0,(hash(fi+.3)*90)|0,480,860,0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  const vg=g.createRadialGradient(W/2,H*.5,H*.3,W/2,H*.5,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.32})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
// la imagen se pinta una vez por fotograma de vídeo (25 por segundo); la clave incluye el plano
let TLKEY='';
function heldShot(g,t,key,draw){const th=tl(t),k=key+'|'+th.toFixed(3);if(k!==TLKEY||window.COVERMODE){tlx.setTransform(1,0,0,1,0,0);tlx.globalAlpha=1;tlx.globalCompositeOperation='source-over';tlx.filter='none';draw(tlx,th);TLKEY=window.COVERMODE?'':k}g.drawImage(TLC,0,0)}
// la cámara en la mano: c = {x,y (centro, en px del mundo), z (zoom), r (giro), sh (cuánto tiembla)}; el mundo está a 1,5 px por px de pantalla
const WSC=1.5;
function handCam(x,c,t){const s=c.sh??1,a=t*1.0;const dx=s*(26*(vn(a*1.3,1)-.5)+10*(vn(a*3.1,2)-.5)+3*Math.sin(t*11.7)),dy=s*(30*(vn(a*1.1,3)-.5)+10*(vn(a*2.7,4)-.5)+3*Math.sin(t*9.3+1)),dr=s*(.022*(vn(a*.9,5)-.5)+.006*Math.sin(t*7.1));
  x.translate(W/2+dx,H/2+dy);x.rotate((c.r||0)+dr);x.scale(c.z/WSC,c.z/WSC);x.translate(-c.x,-c.y)}
// ---------- la imagen rota (el móvil se cae) y la cartela ----------
function brokenV(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#000';g.fillRect(0,0,W,H);if(k>1)return;g.save();
  for(let i=0;i<60;i++){const h1=hash(fi*1.31+i*7.7);if(h1<.35+.5*k)continue;const bw=40+(hash(i*3.3+fi)*8|0)*40,bh=16+(hash(i*5.1+fi)*6|0)*16,x=(hash(i*1.9+fi*.7)*W/16|0)*16,y=(hash(i*2.7+fi*.3)*H/16|0)*16;
    const c=[[120,20,24],[30,90,60],[150,150,150],[80,40,120],[200,60,40]][(hash(i+fi)*5)|0];g.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${(.35+.5*hash(i*9+fi))*(1-k)})`;g.fillRect(x,y,bw,bh)}
  g.restore();SHOT={kind:'none'}}
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.12;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'ME COMEN',830,200,k);big(g,'*VIVO*',1020,220,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 12/100',W/2,1270);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 12 DE 100',W/2,1350);g.restore()}
  SHOT={kind:'none'}}
// ================== RÓTULOS ==================
// el móvil grabando: el piloto rojo con el tiempo, y la fecha y la hora del vídeo (como en la galería)
let SHOT={kind:'none'};
const DIAS=['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'],MESES=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=8;
  if(S.kind==='rec'){const s=Math.max(0,S.sec),tx=`${pad2(Math.floor(s/3600))}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s)%60)}`;g.font='500 46px Inter';const tw=g.measureText(tx).width;
    g.shadowBlur=0;g.fillStyle='rgba(222,36,36,.94)';rr(g,W/2-tw/2-26,212,tw+52,68,14);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(tx,W/2,262);
    g.shadowBlur=8;g.font='500 34px Inter';g.fillStyle='rgba(255,255,255,.93)';g.fillText(S.date,W/2,338);
    // la batería
    g.shadowBlur=4;const bx0=W-150,by0=228;g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;rr(g,bx0,by0,62,30,7);g.stroke();g.fillStyle='rgba(255,255,255,.9)';g.fillRect(bx0+64,by0+9,5,12);
    const bl=S.bat??.6;g.fillStyle=bl<.2?'rgba(240,60,50,.95)':'rgba(255,255,255,.92)';g.fillRect(bx0+5,by0+5,52*bl,20);
    g.font='500 30px Inter';g.textAlign='right';g.fillStyle='rgba(255,255,255,.9)';g.fillText(Math.round(bl*100)+'%',bx0-12,by0+26);g.textAlign='left';g.fillText('HD · 30',56,by0+26)}
  else if(S.kind==='ins'){g.font='46px VT';g.textAlign='left';g.fillStyle='rgba(244,244,240,.96)';g.fillText(S.label||'',70,262);g.font='38px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,306)}
  g.restore()}
// fecha: d = [día de la semana, día, mes(0-11), año, hh, mm]
const dstr=(dw,d,m,y,hh,mm)=>`${DIAS[dw]} ${d} ${MESES[m]} ${y} · ${pad2(hh)}:${pad2(mm)}`;
