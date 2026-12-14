// ================== LAS CÁMARAS DE SEGURIDAD ==================
// cámara barata de 1998: se graba a 540×960, color lavado, ruido, rayas; el zoom del grabador amplía la imagen YA GRABADA
const [RC1,rc1]=OFF(W,H),[SM10,sm10]=OFF(540,960);
const NZ10=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
function cctv(g,src,t,o={}){sm10.setTransform(1,0,0,1,0,0);sm10.filter=`blur(${o.soft??.7}px)`;sm10.drawImage(src,0,0,540,960);sm10.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`saturate(${o.sat??.62}) contrast(1.14) brightness(${o.br??1.08})`;g.drawImage(SM10,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(226,232,222)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.13;g.globalCompositeOperation='overlay';g.drawImage(NZ10[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.94){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.18,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
const [REC10,rec10]=OFF(540,960),[DZ10,dz10]=OFF(W,H);
function digiZoom(src,K,P,z){rec10.filter='blur(.6px)';rec10.drawImage(src,0,0,540,960);rec10.filter='none';if(z<=1.001)return src;
  const q=K.P(...P)||[W/2,H/2],cw=540/z,ch=960/z;let cx=q[0]/2-cw/2,cy=q[1]/2-ch/2;cx=clamp(cx,0,540-cw);cy=clamp(cy,0,960-ch);
  dz10.imageSmoothingEnabled=true;dz10.imageSmoothingQuality='high';dz10.drawImage(REC10,cx,cy,cw,ch,0,0,W,H);return DZ10}
// ---------- la cinta en el vídeo: tracking, temblor de cabeza, ruido de conmutación abajo; en pausa, la imagen salta ----------
function vhsPlay(g,t,o={}){const fi=Math.floor(t*30),pause=o.pause;g.save();
  if(pause){const j=((fi%2)?3:-2)+(hash(fi)-.5)*2;g.drawImage(g.canvas,0,0,W,H,0,j,W,H)}
  // líneas desplazadas (la imagen "nada")
  for(let i=0;i<7;i++){const y=(hash(fi*.37+i*3.1)*H)|0,h=6+(hash(fi+i)*26|0),dx=(hash(fi*1.3+i)-.5)*(pause?22:12);g.drawImage(g.canvas,0,y,W,h,dx,y,W,h)}
  // banda de tracking que sube despacio
  const by=pause?H*.62+Math.sin(t*3)*20:(H*1.05-((t*70)%(H*1.25)));g.globalAlpha=.55;g.drawImage(NZ10[fi%4],0,0,270,30,0,by,W,pause?60:36);g.globalAlpha=1;
  if(pause){g.globalAlpha=.45;g.drawImage(NZ10[(fi+1)%4],0,40,270,20,0,H*.22+Math.sin(t*2.3)*14,W,40);g.globalAlpha=1}
  // ruido de conmutación de cabezas (abajo del todo)
  g.drawImage(g.canvas,0,H-42,W,42,(hash(fi)-.5)*60,H-42,W,42);g.globalAlpha=.5;g.drawImage(NZ10[(fi+2)%4],0,100,270,12,0,H-38,W,38);g.globalAlpha=1;
  // color corrido
  g.globalCompositeOperation='lighter';g.globalAlpha=.06;g.drawImage(g.canvas,6,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.restore()}
// ---------- pérdida de señal ----------
function lostSignal(g,t,cam){const fi=Math.floor(t*25);g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9;g.drawImage(NZ10[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5;g.drawImage(NZ10[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);const bar=(t*900)%H;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,bar,W,120);
  g.fillStyle='rgba(240,240,236,.95)';g.font='64px VT';g.textAlign='center';g.fillText(`CAM ${cam} · SIN SEÑAL`,W/2,H*.47);SHOT={kind:'none'}}
// ---------- planos ----------
// n: noche · u: segundos de esa noche · o.zoom, o.at: zoom del grabador
function cam1Shot(g,t,n,u,o={}){const z=o.zoom||1;const {K}=tallerFrame(rc1,n,u,CAM1,{noFig:o.noFig});const src=digiZoom(RC1,K,o.at||[.8,1.2,4.6],z);cctv(g,src,t,{soft:.7,tint:'rgb(232,230,220)'});
  SHOT={kind:o.tape?'tape':'cctv',cam:1,place:'TALLER',date:NIGHT[n].date,sec:NIGHT[n].s0+u,zoom:z,vcr:o.vcr};if(o.tape)vhsPlay(g,t,{pause:o.vcr==='PAUSA'})}
// ================== RÓTULOS ==================
let SHOT={kind:'cctv',cam:1,place:'TALLER',date:'05-03-1998',sec:0,zoom:1};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'||S.kind==='tape'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(S.kind==='cctv'){if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362)}
    g.textAlign='right';g.fillText(S.date,W-70,262);g.fillText(hmsStr(S.sec),W-70,312);let y=362;if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y);y+=50}
    if(S.kind==='tape'){g.textAlign='left';g.font='60px VT';g.fillStyle='rgba(200,225,255,.95)';const blink=S.vcr==='PAUSA'?(Math.floor(t*2)%2===0):true;if(blink)g.fillText(S.vcr==='PAUSA'?'❚❚ PAUSA':'▶ PLAY',70,372)}}
  else if(S.kind==='photo'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  else if(S.kind==='scope'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
