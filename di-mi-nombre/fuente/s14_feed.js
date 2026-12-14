// ================== LAS CÁMARAS (blanco y negro, infrarrojos de noche) ==================
// cámara barata de 1997: se graba a 810×1440, sin color; el zoom del grabador amplía la imagen YA GRABADA
const RW=810,RH=1440;
const [SM11,sm11]=OFF(540,960);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
function cctv(g,src,t,o={}){sm11.setTransform(1,0,0,1,0,0);sm11.filter=`blur(${o.soft??.6}px)`;sm11.drawImage(src,0,0,540,960);sm11.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`grayscale(1) contrast(${o.con??1.18}) brightness(${o.br??1.06})`;g.drawImage(SM11,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(232,234,230)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.14;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.95){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.5})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  // al encender la luz, la cámara se queda deslumbrada un momento (exposición automática)
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
const [REC11,rec11]=OFF(RW,RH),[DZ11,dz11]=OFF(W,H);
function digiZoom(src,K,P,z){rec11.filter='blur(.5px)';rec11.drawImage(src,0,0,RW,RH);rec11.filter='none';if(z<=1.001)return REC11;
  const q=K.P(...P)||[W/2,H/2],sx=RW/W,cw=RW/z,ch=RH/z;let cx=q[0]*sx-cw/2,cy=q[1]*sx-ch/2;cx=clamp(cx,0,RW-cw);cy=clamp(cy,0,RH-ch);
  dz11.imageSmoothingEnabled=true;dz11.imageSmoothingQuality='high';dz11.drawImage(REC11,cx,cy,cw,ch,0,0,W,H);return DZ11}
// ---------- pérdida de señal ----------
function lostSignal(g,t,cam){const fi=Math.floor(t*25);g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);g.fillStyle='rgba(240,240,236,.95)';g.font='64px VT';g.textAlign='center';g.fillText(`CAM ${cam} · SIN SEÑAL`,W/2,H*.47);SHOT={kind:'none'}}
// ================== RÓTULOS ==================
let SHOT={kind:'cctv',cam:1,place:'SALÓN',date:'10-11-2003',sec:0,zoom:1};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362);
    if(S.ir){g.fillText('IR',70,412)}
    if(S.audio!=null){const y=S.ir?462:412,n=8,lv=clamp(S.audio);g.fillStyle='rgba(240,240,236,.92)';g.fillText('MIC',70,y);for(let i=0;i<n;i++){const on=i<Math.round(lv*n);g.fillStyle=on?(i>=n-2?'rgba(235,60,40,.95)':'rgba(240,240,236,.92)'):'rgba(240,240,236,.25)';g.fillRect(158+i*17,y-30,12,30)}g.fillStyle='rgba(240,240,236,.92)'}
    g.textAlign='right';g.fillText(S.date,W-70,262);g.fillText(hmsStr(S.sec),W-70,312);let y=362;if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y);y+=50}
    if(S.lapse){g.fillStyle='rgba(255,230,120,.95)';g.fillText(`▶▶ ${S.lapse}`,W-70,y)}}
  else if(S.kind==='ins'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
