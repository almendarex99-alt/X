// ================== LAS CÁMARAS (horizontal): blanco y negro de día, infrarrojos de noche, grabador de 24 horas ==================
const [SMH,smh]=OFF(960,540),[RC,rcx]=OFF(W,H),[TLC,tlx]=OFF(W,H);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// o: ir (infrarrojos), br, con, noise, flash, digital (2026: limpia, con bloques de compresión)
function cctvH(g,src,t,o={}){const fi=Math.floor(t*25);
  smh.setTransform(1,0,0,1,0,0);smh.filter=`blur(${o.soft??(o.digital?.3:.8)}px)`;smh.drawImage(src,0,0,960,540);smh.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`grayscale(1) contrast(${o.con??(o.ir?1.3:1.16)}) brightness(${o.br??(o.ir?1.12:1.04)})`;g.drawImage(SMH,0,0,W,H);g.filter='none';
  // el resplandor de las zonas claras (el foco IR satura lo cercano)
  if(o.ir){g.globalCompositeOperation='screen';g.globalAlpha=.22;g.filter='blur(14px) grayscale(1)';g.drawImage(SMH,0,0,W,H);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||(o.digital?'rgb(236,238,240)':'rgb(232,232,226)');g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  if(o.digital){g.imageSmoothingEnabled=false;g.globalAlpha=.12;g.drawImage(SMH,0,0,240,135,0,0,W,H);g.globalAlpha=1;g.imageSmoothingEnabled=true}
  g.globalAlpha=o.noise??(o.ir?.2:.13);g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,240,135,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(!o.digital){g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=3)g.fillRect(0,y,W,1.2);
    const bar=((t*40)%(H+240))-120;g.fillStyle='rgba(255,255,255,.028)';g.fillRect(0,bar,W,60);
    if(hash(fi*1.7)>.94){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,10,(hash(fi)-.5)*26,y,W,10)}}
  const vg=g.createRadialGradient(W/2,H*.5,H*.3,W/2,H*.5,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??(o.ir?.72:.45)})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
// la imagen a saltos: se pinta una vez cada 1/12,5 s y se repite (la clave incluye el plano)
let TLKEY='';
function heldShot(g,t,key,draw){const th=tl(t),k=key+'|'+th.toFixed(3);if(k!==TLKEY||window.COVERMODE){tlx.setTransform(1,0,0,1,0,0);draw(tlx,th);TLKEY=window.COVERMODE?'':k}g.drawImage(TLC,0,0)}
// ---------- la cinta: nieve y corte ----------
function snowH(g,t,a=1){const fi=Math.floor(t*25);g.fillStyle='#090909';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9*a;g.drawImage(NZ11[fi%4],0,0,240,135,0,0,W,H);g.globalAlpha=.5*a;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*30)|0,0,240,135,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3)}
// ================== RÓTULOS ==================
let SHOT={kind:'none'};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;const wc='rgba(240,240,236,.92)';g.fillStyle=wc;
  if(S.kind==='cctv'){g.font='46px VT';g.textAlign='left';g.fillText(`CAM ${S.cam}`,60,78);g.fillText(S.place,60,122);
    if(S.pause){g.fillText('▌▌ PAUSA',60,166)}else{if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(73,152,10,0,7);g.fill()}g.fillStyle=wc;g.fillText('REC',92,166)}
    if(S.ir)g.fillText('IR',60,210);
    g.textAlign='right';g.fillText(S.date,W-60,78);g.fillText(hmsStr(S.sec),W-60,122);let y=166;g.fillText(S.rew?'◀◀ REW':S.ff?`▶▶ x${S.ff}`:'TL 24H',W-60,y);y+=44;
    if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-60,y);y+=44}if(S.frame!=null){g.fillText(`FOTOG. ${S.frame}`,W-60,y)}}
  else if(S.kind==='cam26'){g.font='600 34px Inter';g.textAlign='left';g.fillText(`CAM ${S.cam||'02'} · ${S.place||'PASILLO'}`,56,70);g.font='500 30px Inter';g.fillStyle='rgba(240,240,236,.75)';g.fillText('IR ●',56,112);
    g.fillStyle=wc;g.textAlign='right';g.font='600 34px Inter';g.fillText(`${S.date} ${hmsStr(S.sec)}`,W-56,70);if(S.zoom>1.05){g.font='500 30px Inter';g.fillText(`${S.zoom.toFixed(1)}x`,W-56,112)}}
  else if(S.kind==='grid'){g.font='600 26px Inter';g.textAlign='left';[['CAM 01 · COCINA',0,0],['CAM 02 · PASILLO',1,0],['CAM 03 · ENTRADA',0,1],['CAM 04 · SALÓN',1,1]].forEach(([l,i,j])=>g.fillText(l,i*W/2+30,j*H/2+48));
    g.textAlign='right';g.font='600 26px Inter';g.fillText(`${S.date} ${hmsStr(S.sec)}`,W-30,H/2+48);g.fillStyle='rgba(0,0,0,.9)';g.shadowBlur=0;g.fillRect(W/2-2,0,4,H);g.fillRect(0,H/2-2,W,4)}
  else if(S.kind==='ins'){g.font='46px VT';g.textAlign='left';g.fillText(S.label||'',60,78);g.font='36px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',60,118)}
  g.restore()}
// ---------- cartelas ----------
function chapterCard(g,t,ch){const [i,n,title]=ch.c,k=ch.k,fi=Math.floor(t*25);g.fillStyle='#060606';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.13;g.drawImage(NZ11[fi%4],0,0,240,135,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);const a=clamp(k/.25)*clamp((ch.len-k)/.25),jit=k<.2&&hash(fi)>.4?(hash(fi*1.3)-.5)*24:0;
  g.save();g.globalAlpha=a;g.translate(jit,0);g.textAlign='center';g.font='54px VT';g.fillStyle='rgba(240,240,236,.7)';g.fillText(`CAPÍTULO ${n}`,W/2,H*.42);
  g.font='120px Anton';g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.9)';g.lineWidth=16;g.strokeText(title,W/2,H*.42+140);g.fillStyle='#f2ece0';g.fillText(title,W/2,H*.42+140);
  g.fillStyle='rgba(224,22,43,.95)';g.fillRect(W/2-90,H*.42+178,180,6);g.restore();SHOT={kind:'none'}}
function titleCard(g,t,k,o={}){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,240,135,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NO VIVES',H*.36,220,k,{maxW:1500});big(g,'*SOLO*',H*.36+200,220,k-.12,{maxW:1500});g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3)*(o.a??1);g.font='110px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 7/100',W/2,H*.36+330);
    g.font='48px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 7 DE 100',W/2,H*.36+392);g.restore()}
  SHOT={kind:'none'}}
