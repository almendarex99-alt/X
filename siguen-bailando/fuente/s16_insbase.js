// ================== INSERTOS (RECREACIÓN): Orléans, 1905 ==================
// Papeles sobre una mesa grabados con una cámara de vídeo casera (las mismas herramientas que en el Nº 2).
const [INS,ins]=OFF(W,H);
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,(o.dx||0),(o.dy||0),W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
function fakeText(x,X,Y,w,n,lh,seed,first,col){for(let i=0;i<n;i++){let px=X;const y=Y+i*lh,end=i===n-1?X+w*(.35+hash(seed+i)*.4):X+w;
  if(i===0&&first){x.fillStyle='rgb(30,26,22)';x.font='700 19px Bask';x.textAlign='left';x.fillText(first,X,y+5);px=X+x.measureText(first).width+8}
  x.fillStyle=col||'rgba(40,34,28,.62)';while(px<end-8){const ww=Math.min(end-px,14+hash(seed*7+i*13+px)*58);x.fillRect(px,y-4,ww,9);px+=ww+7}}}
function tableBG(x){x.fillStyle='rgb(46,34,24)';x.fillRect(0,0,W,H);for(let i=0;i<140;i++){x.strokeStyle=`rgba(${hash(i)>.5?20:90},${hash(i)>.5?14:66},${hash(i)>.5?8:44},${.12+hash(i*3)*.2})`;x.lineWidth=1+hash(i*5)*4;x.beginPath();const y=hash(i*7)*H;x.moveTo(0,y);x.bezierCurveTo(W*.3,y+(hash(i*2)-.5)*60,W*.7,y+(hash(i*4)-.5)*60,W,y+(hash(i*6)-.5)*40);x.stroke()}}
function paperClip(x,w,h,col,seed){x.beginPath();const pts=[];for(let i=0;i<=40;i++)pts.push([i/40*w,6+hash(seed+i*1.7)*10]);for(let i=0;i<=56;i++)pts.push([w-6-hash(seed+i*2.3)*10,i/56*h]);
  for(let i=40;i>=0;i--)pts.push([i/40*w,h-6-hash(seed+i*3.1)*12]);for(let i=56;i>=0;i--)pts.push([6+hash(seed+i*4.7)*9,i/56*h]);pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();
  x.fillStyle=col;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=40+hash(seed+i*2.2)*160,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,110,60,${.04+hash(i)*.06})`);gr.addColorStop(1,'rgba(150,110,60,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}}
function lamp(x){const lg=x.createRadialGradient(W*.46,H*.5,80,W*.5,H*.55,H*.75);lg.addColorStop(0,'rgba(255,230,190,.10)');lg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=lg;x.fillRect(0,0,W,H)}
function stampTxt(x,cx,cy,a,txt,rot=-.12,w=300){if(a<=0)return;x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=a;x.strokeStyle='rgb(170,40,40)';x.lineWidth=5;x.strokeRect(-w/2,-38,w,76);x.lineWidth=2;x.strokeRect(-w/2+8,-30,w-16,60);
  x.font='700 40px Inter';x.fillStyle='rgb(170,40,40)';x.textAlign='center';x.fillText(txt,0,15);
  x.globalCompositeOperation='destination-out';for(let i=0;i<60;i++){x.fillStyle=`rgba(0,0,0,${.3+hash(i)*.5})`;x.fillRect(-w/2+hash(i*3.1)*w,-38+hash(i*7.3)*76,3+hash(i)*6,2+hash(i*2)*3)}x.restore()}
function writeOn(x,txt,X,Y,k,font,col,jit=1,seed=1){x.font=font;x.fillStyle=col;x.textAlign='left';const n=Math.floor(txt.length*clamp(k)+1e-4);let px=X;
  for(let i=0;i<txt.length;i++){const w=x.measureText(txt[i]).width;if(i<n){x.save();x.translate(px,Y+(hash(seed+i*1.3)-.5)*2*jit);x.rotate((hash(seed+i*2.7)-.5)*.05*jit);x.fillText(txt[i],0,0);x.restore()}px+=w}return px}
function insXf(x,fx,fy,cx,cy,s,rot=0){x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.translate(-fx,-fy)}
function drawSheet(x,src,fx,fy,cx,cy,s,rot){x.save();insXf(x,fx,fy,cx,cy,s,rot);x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=40;x.shadowOffsetY=14;x.drawImage(src,0,0);x.restore()}
function penPath(x,pts,k,col,lw){if(k<=0)return;let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let rem=L*clamp(k);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length&&rem>0;i++){const d=seg[i-1],f=Math.min(1,rem/d);x.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));rem-=d}x.stroke()}
