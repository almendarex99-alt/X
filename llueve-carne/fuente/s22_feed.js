// ================== LA CÁMARA DEL PATIO (vertical, en color): de día, al atardecer y de noche con la bombilla del pajar ==================
const [RC,rcx]=OFF(W,H),[PXC,pxx]=OFF(W,H),[LO,lox]=OFF(216,384),[TLC,tlx]=OFF(W,H);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// o: mode ('d' día, 'k' atardecer, 'n' noche), br, con, sat, noise, flash, blocks
function patioCam(g,src,t,o={}){const fi=Math.floor(t*25),m=o.mode||'d';g.save();g.imageSmoothingEnabled=true;
  const P={d:{sat:1.06,con:1.07,br:1.02,tint:'rgb(255,251,244)',blocks:.12,noise:.06,vig:.34},k:{sat:.95,con:1.1,br:1.08,tint:'rgb(255,226,204)',blocks:.16,noise:.1,vig:.46},
    n:{sat:.78,con:1.16,br:1.22,tint:'rgb(255,238,214)',blocks:.2,noise:.16,vig:.6}}[m];
  g.filter=`blur(.45px) saturate(${o.sat??P.sat}) contrast(${o.con??P.con}) brightness(${o.br??P.br})`;if(o.pix>1.05){const w=Math.round(W/o.pix),h=Math.round(H/o.pix);pxx.setTransform(1,0,0,1,0,0);pxx.imageSmoothingEnabled=true;pxx.drawImage(src,0,0,w,h);g.drawImage(PXC,0,0,w,h,0,0,W,H)}else g.drawImage(src,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||P.tint;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  if(m==='n'){g.globalCompositeOperation='screen';g.globalAlpha=.16;g.filter='blur(14px)';g.drawImage(src,0,0,W,H);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // los bloques de la compresión
  lox.drawImage(src,0,0,216,384);g.imageSmoothingEnabled=false;g.globalAlpha=o.blocks??P.blocks;g.drawImage(LO,0,0,W,H);g.imageSmoothingEnabled=true;g.globalAlpha=1;
  g.globalAlpha=o.noise??P.noise;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(m==='n'){g.globalAlpha=.05;g.globalCompositeOperation='screen';g.drawImage(NZ11[(fi+1)%4],0,0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  const vg=g.createRadialGradient(W/2,H*.5,H*.24,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??P.vig})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
// la imagen a saltos: se pinta una vez cada 1/12,5 s y se repite (la clave incluye el plano)
let TLKEY='';
function heldShot(g,t,key,draw){const th=tl(t),k=key+'|'+th.toFixed(3);if(k!==TLKEY||window.COVERMODE){tlx.setTransform(1,0,0,1,0,0);draw(tlx,th);TLKEY=window.COVERMODE?'':k}g.drawImage(TLC,0,0)}
// ---------- la sangre en el cristal de la cámara: un trozo que golpea la carcasa y deja un manchón que escurre ----------
function lensBlood(g,k,seed=7){if(k<=0)return;g.save();const a=clamp(k*6);const cx=W*.62,cy=H*.4;
  const blob=(x,y,r,al,col)=>{const gr=g.createRadialGradient(x,y,r*.1,x,y,r);gr.addColorStop(0,`rgba(${col},${al})`);gr.addColorStop(.7,`rgba(${col},${al*.8})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  for(let i=0;i<26;i++){const an=hash(seed+i*3.1)*7,d=hash(seed+i*1.7)**1.6*460,r=40+hash(seed+i*5.3)*170;blob(cx+Math.cos(an)*d,cy+Math.sin(an)*d*.8,r*a,.55+.35*hash(seed+i),i%3?'120,6,10':'150,14,16')}
  blob(cx,cy,330*a,.85,'96,4,8');
  // los regueros que escurren
  for(let i=0;i<9;i++){const x=cx+(hash(seed+i*7.7)-.5)*620,y0=cy+(hash(seed+i*2.9)-.3)*240,L=clamp((k-.05)*1.6)*(260+hash(seed+i*4.4)*620),w=12+hash(seed+i*8.8)*26;
    if(L<=0)continue;const gr=g.createLinearGradient(x,y0,x,y0+L);gr.addColorStop(0,'rgba(110,6,10,.85)');gr.addColorStop(1,'rgba(110,6,10,.55)');g.fillStyle=gr;g.beginPath();g.moveTo(x-w/2,y0);g.lineTo(x+w/2,y0);g.lineTo(x+w*.3,y0+L);g.arc(x,y0+L,w*.36,0,Math.PI);g.closePath();g.fill()}
  // brillos del cristal mojado
  g.globalCompositeOperation='screen';for(let i=0;i<14;i++){const x=cx+(hash(seed+i*9.3)-.5)*520,y=cy+(hash(seed+i*6.1)-.5)*420;g.fillStyle=`rgba(255,200,190,${.12*a})`;g.beginPath();g.ellipse(x,y,14+hash(i)*20,6,hash(i+1)*3,0,7);g.fill()}
  g.restore()}
// ---------- nieve y cartela ----------
function snowV(g,t,a=1){const fi=Math.floor(t*25);g.fillStyle='#090909';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9*a;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5*a;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.3)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);SHOT={kind:'none'}}
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'LLUEVE',830,190,k);big(g,'*CARNE*',1020,190,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 9/100',W/2,1270);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 9 DE 100',W/2,1350);g.restore()}
  SHOT={kind:'none'}}
// ================== RÓTULOS ==================
// cam: la fecha y la hora (arriba a la izquierda), en directo o grabación (con la velocidad), el nombre de la cámara y el zoom
let SHOT={kind:'none'};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=7;const wc='rgba(244,244,240,.95)';g.fillStyle=wc;
  if(S.kind==='cam'){g.textAlign='left';g.font='600 40px Inter';g.fillText(`${S.date}  ${hmsStr(S.sec)}`,56,262);
    g.font='600 32px Inter';let y=314;
    if(S.live){g.fillStyle='rgba(235,45,35,.95)';g.beginPath();g.arc(70,y-11,10,0,7);g.fill();g.fillStyle=wc;g.fillText('EN DIRECTO',90,y)}
    else{g.fillText(`▶ GRABACIÓN${S.ff?'   ▶▶ x'+S.ff:''}`,56,y)}
    y+=46;g.font='500 30px Inter';g.fillStyle='rgba(244,244,240,.78)';g.fillText('CÁMARA 1  ·  PATIO',56,y);
    g.textAlign='right';g.font='600 34px Inter';g.fillStyle=wc;if(S.zoom>1.05)g.fillText(`${S.zoom.toFixed(1)}x`,W-56,262)}
  else if(S.kind==='ins'){g.font='46px VT';g.textAlign='left';g.fillText(S.label||'',70,262);g.font='38px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,306)}
  g.restore()}
