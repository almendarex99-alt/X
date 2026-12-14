// ================== INSERTOS (RECREACIÓN): Hinterkaifeck, Baviera, 1922 ==================
// Papeles sobre una mesa, grabados con una cámara de vídeo casera: el mapa, el croquis de la granja con las huellas que salen del bosque,
// la sección de la casa con el desván y la llave que falta, un recorte de prensa y el cuaderno de los vecinos con el humo de la chimenea.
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
// trazo de lápiz que avanza (k de 0 a 1) por una polilínea
function penPath(x,pts,k,col,lw){if(k<=0)return;let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let rem=L*clamp(k);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length&&rem>0;i++){const d=seg[i-1],f=Math.min(1,rem/d);x.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));rem-=d}x.stroke()}

// ---------- 1) el mapa de Baviera y el croquis de la granja ----------
const MPW15=900,MPH15=1150,[MAP15,map15c]=OFF(MPW15,MPH15);let MAP15_OK=0;
const mp15=(lon,lat)=>[80+(lon-8.8)*150,250+(50.75-lat)*228];
const BAV=[[9.0,50.1],[9.7,50.35],[10.1,50.55],[10.6,50.35],[11.2,50.45],[11.9,50.5],[12.25,50.3],[12.1,50.0],[12.5,49.7],[12.9,49.35],[13.4,49.0],[13.8,48.75],[13.7,48.5],[13.45,48.55],[13.0,48.25],[12.75,47.9],[13.0,47.65],[13.05,47.5],[12.75,47.67],[12.25,47.7],[11.6,47.55],[11.1,47.4],[10.45,47.55],[10.2,47.3],[9.95,47.55],[9.55,47.55],[9.85,47.9],[10.1,48.4],[10.25,48.9],[10.25,49.3],[9.9,49.6],[9.5,49.65],[9.1,49.8]];
const DONAU=[[10.2,48.47],[10.8,48.7],[11.43,48.76],[11.9,48.9],[12.1,49.02],[12.7,48.85],[13.46,48.57]];
const HKF=[11.30,48.59];
function buildMap15(){if(MAP15_OK)return;MAP15_OK=1;const x=map15c;x.save();paperClip(x,MPW15,MPH15,'rgb(234,226,204)',57);
  // relieve: los Alpes al sur con rayado
  x.strokeStyle='rgba(90,80,70,.35)';x.lineWidth=1.5;for(let i=0;i<70;i++){const lon=9.9+hash(i*1.7)*3.1,lat=47.55+hash(i*2.9)*.35,q=mp15(lon,lat);x.beginPath();x.moveTo(q[0]-10,q[1]+6);x.lineTo(q[0],q[1]-8);x.lineTo(q[0]+10,q[1]+6);x.stroke()}
  // el territorio
  x.beginPath();BAV.forEach((p,i)=>{const q=mp15(...p);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.fillStyle='rgba(214,200,160,.55)';x.fill();
  for(let r=3;r>=1;r--){x.strokeStyle=`rgba(110,50,40,${.12/r})`;x.lineWidth=r*8;x.stroke()}x.setLineDash([12,6]);x.strokeStyle='rgba(110,40,40,.85)';x.lineWidth=2.5;x.stroke();x.setLineDash([]);
  // el Danubio
  x.strokeStyle='rgba(60,90,120,.8)';x.lineWidth=4;x.beginPath();DONAU.forEach((p,i)=>{const q=mp15(...p);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();
  x.font='italic 24px Bask';x.fillStyle='rgba(50,80,110,.85)';const dn=mp15(12.45,48.98);x.save();x.translate(...dn);x.rotate(-.25);x.fillText('Danubio',0,0);x.restore();
  // bosques (punteado)
  x.fillStyle='rgba(70,90,60,.35)';for(let i=0;i<260;i++){const lon=10.6+hash(i*3.3)*1.4,lat=48.35+hash(i*5.1)*.55,q=mp15(lon,lat);if(Math.hypot(lon-HKF[0],lat-HKF[1])<.08)continue;x.beginPath();x.arc(q[0],q[1],2.2,0,7);x.fill()}
  // ciudades
  [['Múnich',11.58,48.14,1,1,1],['Núremberg',11.08,49.45,1,-1,0],['Augsburgo',10.9,48.37,-1,1,0],['Ingolstadt',11.43,48.76,1,-1,0],['Ratisbona',12.1,49.01,1,1,0],['Wurzburgo',9.93,49.79,1,1,0],['Passau',13.46,48.57,-1,-1,0]].forEach(([n,a,b,sd,vs,big])=>{const q=mp15(a,b);
    x.fillStyle='rgb(30,26,22)';x.beginPath();x.arc(q[0],q[1],big?8:5,0,7);x.fill();x.font=(big?'700 ':'')+'23px Bask';x.textAlign=sd>0?'left':'right';x.fillText(n,q[0]+sd*12,q[1]+(vs>0?26:-12))});
  const hq=mp15(...HKF);x.fillStyle='rgb(30,26,22)';x.beginPath();x.arc(hq[0],hq[1],3.5,0,7);x.fill();
  // rótulos y cabecera
  x.fillStyle='rgba(40,34,28,.85)';x.textAlign='center';x.font='700 44px Bask';const bv=mp15(11.0,49.2);'BAVIERA'.split('').forEach((c,i)=>x.fillText(c,bv[0]-130+i*43,bv[1]));
  x.font='italic 22px Bask';const al=mp15(11.4,47.38);x.fillText('A L P E S',al[0],al[1]+40);x.font='20px Bask';const at=mp15(13.4,47.9);x.fillText('AUSTRIA',at[0]+30,at[1]+60);const cz=mp15(12.9,49.9);x.fillText('CHECOSLOVAQUIA',cz[0]+40,cz[1]-40);
  x.fillStyle='rgb(40,34,28)';x.font='700 24px Inter';x.textAlign='left';x.fillText('ALEMANIA MERIDIONAL',40,84);x.textAlign='right';x.font='500 20px Inter';x.fillText('ESTADO LIBRE DE BAVIERA',860,84);x.fillRect(40,98,820,3);
  x.textAlign='left';x.font='italic 22px Bask';x.fillText('Escala 1 : 2 500 000',40,138);x.fillRect(40,1080,150,6);x.fillStyle='rgb(234,226,204)';x.fillRect(115,1081,75,4);x.fillStyle='rgb(40,34,28)';x.font='18px Bask';x.fillText('0',36,1106);x.fillText('100 km',165,1106);x.restore()}
// el croquis de la granja: el bosque arriba, el campo nevado y la casa con el establo; las huellas se dibujan una a una
const FMW=900,FMH=1150,[FARM15,farm15c]=OFF(FMW,FMH);let FARM15_OK=0;
const FM_PR=(()=>{const out=[];const P=[[300,300],[330,420],[372,540],[420,650],[470,760],[512,850]];const n=12;for(let i=0;i<n;i++){const f=i/(n-1),seg=Math.min(P.length-2,Math.floor(f*(P.length-1))),k=f*(P.length-1)-seg;
  const a=P[seg],b=P[seg+1],x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k),ang=Math.atan2(b[1]-a[1],b[0]-a[0]),s=i%2?1:-1;out.push({x:x+Math.cos(ang+Math.PI/2)*14*s,y:y+Math.sin(ang+Math.PI/2)*14*s,ang})}return out})();
function buildFarm15(){if(FARM15_OK)return;FARM15_OK=1;const x=farm15c;x.save();paperClip(x,FMW,FMH,'rgb(238,234,222)',83);
  // cuadrícula muy tenue de papel de cuaderno
  x.strokeStyle='rgba(90,120,160,.13)';x.lineWidth=1;for(let y=150;y<FMH;y+=36){x.beginPath();x.moveTo(20,y);x.lineTo(FMW-20,y);x.stroke()}
  // el bosque (garabatos de copas)
  for(let i=0;i<46;i++){const cx=40+hash(i*2.1)*820,cy=150+hash(i*3.7)*120+(Math.abs(cx-300)<60?-30:0),r=22+hash(i*5.3)*16;x.strokeStyle='rgba(50,46,42,.75)';x.lineWidth=2;x.beginPath();
    for(let k=0;k<=18;k++){const a=k/18*Math.PI*2,rr=r*(1+.18*Math.sin(k*2.3+i));x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.8)}x.stroke()}
  x.strokeStyle='rgba(50,46,42,.5)';x.lineWidth=1.5;x.setLineDash([8,8]);x.beginPath();x.moveTo(30,290);x.bezierCurveTo(300,270,600,310,870,285);x.stroke();x.setLineDash([]);
  x.font='italic 30px Hand';x.fillStyle='rgba(50,46,42,.85)';x.fillText('bosque',640,250);
  // la granja: la casa y el establo en L
  x.fillStyle='rgba(60,56,52,.16)';x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=3;x.beginPath();x.rect(430,880,300,150);x.fill();x.stroke();x.beginPath();x.rect(640,700,90,180);x.fill();x.stroke();
  x.lineWidth=1.5;for(let i=0;i<14;i++){x.beginPath();x.moveTo(434+i*21,1026);x.lineTo(454+i*21,884);x.stroke()}
  x.font='30px Hand';x.fillStyle='rgba(40,36,32,.9)';x.fillText('casa',455,965);x.fillText('establo',620,690);
  // la puerta
  x.fillStyle='rgb(238,234,222)';x.fillRect(500,875,34,10);x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=2;x.beginPath();x.moveTo(500,880);x.lineTo(500,862);x.stroke();
  x.font='700 44px Bask';x.fillStyle='rgba(40,34,28,.92)';x.textAlign='left';x.fillText('Hinterkaifeck',40,92);x.font='italic 26px Bask';x.fillText('marzo de 1922 · la nieve del patio',40,130);x.restore()}
function farmPrint(x,p,a){x.save();x.translate(p.x,p.y);x.rotate(p.ang+Math.PI/2);x.globalAlpha=a;x.fillStyle='rgba(36,32,30,.85)';x.beginPath();x.ellipse(0,-6,8,12,0,0,7);x.fill();x.beginPath();x.ellipse(0,12,6.5,7,0,0,7);x.fill();x.restore()}
const R1_CUT=3.0,R1_CIRC=[2.3,2.95],R1_PR=[3.65,6.3],R1_RED=[6.53,7.5],R1_ST=7.9;
function farmShot(g,t){const u=t-LT(1);tableBG(ins);
  if(u<R1_CUT){buildMap15();const k=ez(u,.1,R1_CUT);const hq=mp15(...HKF),s=lerp(1.0,1.95,k),fx=lerp(MPW15/2,hq[0],k),fy=lerp(MPH15/2,hq[1],k);
    ins.save();insXf(ins,fx,fy,W/2,H*.52,s,lerp(-.02,-.008,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(MAP15,0,0);ins.shadowColor='transparent';
    const kc=seg01(u,R1_CIRC[0],R1_CIRC[1]);if(kc>0){ins.strokeStyle='rgba(196,28,28,.9)';ins.lineWidth=4.5;ins.lineCap='round';ins.beginPath();for(let i=0;i<=64*kc;i++){const a=-2.2+i/64*6.9,r=1+.07*Math.sin(i*.37);ins.lineTo(hq[0]+Math.cos(a)*44*r,hq[1]+Math.sin(a)*30*r)}ins.stroke()}
    const kt=seg01(u,R1_CIRC[0]+.25,R1_CUT);if(kt>0)writeOn(ins,'Hinterkaifeck · 1922',hq[0]+30,hq[1]+70,kt,'700 34px Hand','rgba(196,28,28,.92)',1,13);
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'BAVIERA (ALEMANIA) · 1922'};return}
  buildFarm15();const v=u-R1_CUT,k=ez(v,0,4.6);const s=lerp(1.0,1.22,k),fy=lerp(FMH*.5,FMH*.55,k);
  ins.save();insXf(ins,FMW/2,fy,W/2,H*.5,s,lerp(.02,.0,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(FARM15,0,0);ins.shadowColor='transparent';
  FM_PR.forEach((p,i)=>{const a=lerp(R1_PR[0],R1_PR[1],i/(FM_PR.length-1));if(u>a)farmPrint(ins,p,clamp((u-a)/.12))});
  // en rojo: ninguna vuelve
  const kr=seg01(u,R1_RED[0],R1_RED[1]);if(kr>0){penPath(ins,[[250,560],[180,640],[150,760]],kr*1.4,'rgba(196,28,28,.85)',4);writeOn(ins,'ninguna de vuelta',60,820,kr,'700 40px Hand','rgba(196,28,28,.92)',1.2,29);
    const kx=seg01(u,R1_RED[0]+.4,R1_RED[1]+.2);penPath(ins,[[120,700],[200,780]],kx,'rgba(196,28,28,.9)',5);penPath(ins,[[200,700],[120,780]],kx*1.6-.6,'rgba(196,28,28,.9)',5)}
  stampTxt(ins,690,1080,.85*ez(u,R1_ST,R1_ST+.25),'RECREACIÓN',-.1);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'HUELLAS EN LA NIEVE · 1922'}}

// ---------- 2) la sección de la casa (pasos en el desván, la llave que falta) y el recorte de prensa ----------
const SCW=900,SCH=1150,[SEC15,sec15c]=OFF(SCW,SCH);let SEC15_OK=0;
const SC_STEPS=[[250,470],[320,452],[392,470],[462,452],[534,470],[604,452]];
function buildSec15(){if(SEC15_OK)return;SEC15_OK=1;const x=sec15c;x.save();paperClip(x,SCW,SCH,'rgb(236,232,220)',111);
  x.strokeStyle='rgba(90,120,160,.13)';x.lineWidth=1;for(let y=150;y<SCH;y+=36){x.beginPath();x.moveTo(20,y);x.lineTo(SCW-20,y);x.stroke()}
  // la casa en sección: muros, forjado del desván y tejado a dos aguas
  x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=4;x.beginPath();x.moveTo(170,820);x.lineTo(170,500);x.lineTo(450,300);x.lineTo(730,500);x.lineTo(730,820);x.closePath();x.stroke();
  x.lineWidth=3;x.beginPath();x.moveTo(170,500);x.lineTo(730,500);x.stroke();x.lineWidth=1.5;for(let i=0;i<20;i++){x.beginPath();x.moveTo(172+i*28,500);x.lineTo(186+i*28,512);x.stroke()}
  x.beginPath();x.moveTo(170,820);x.lineTo(730,820);x.lineWidth=4;x.stroke();
  // la trampilla y la escalera
  x.lineWidth=2.5;x.strokeStyle='rgba(40,36,32,.85)';for(let i=0;i<8;i++){x.beginPath();x.moveTo(230+i*18,812-i*38);x.lineTo(262+i*18,812-i*38);x.stroke()}x.beginPath();x.moveTo(226,820);x.lineTo(372,505);x.stroke();
  x.fillStyle='rgb(236,232,220)';x.fillRect(360,494,70,12);x.font='26px Hand';x.fillStyle='rgba(40,36,32,.9)';x.fillText('trampilla',380,540);
  x.font='30px Hand';x.fillText('desván',555,400);x.fillText('cocina',520,620);x.fillText('entrada',250,860);
  // la puerta con su cerradura
  x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=3;x.strokeRect(640,680,60,140);x.beginPath();x.arc(690,752,5,0,7);x.stroke();
  x.font='700 40px Bask';x.fillStyle='rgba(40,34,28,.92)';x.fillText('La casa · sección',40,92);x.font='italic 24px Bask';x.fillText('lo que contó el granjero a los vecinos',40,128);x.restore()}
// la llave que falta: silueta discontinua
function keyGhost(x,cx,cy,k){if(k<=0)return;x.save();x.translate(cx,cy);x.rotate(-.3);x.strokeStyle='rgba(40,36,32,.85)';x.lineWidth=3.5;x.setLineDash([10,8]);x.lineDashOffset=0;
  const L=k;x.beginPath();x.arc(0,0,34,0,Math.PI*2*Math.min(1,L*2));x.stroke();if(L>.4){const m=(L-.4)/.6;x.beginPath();x.moveTo(34,0);x.lineTo(34+150*Math.min(1,m*1.4),0);x.stroke();if(m>.6){x.beginPath();x.moveTo(150,0);x.lineTo(150,26);x.lineTo(170,26);x.lineTo(170,0);x.moveTo(118,0);x.lineTo(118,20);x.stroke()}}
  x.setLineDash([]);x.restore()}
// el recorte de prensa (recreación, sin cabecera real)
const NPW=820,NPH=1120,[NP15,np15c]=OFF(NPW,NPH);let NP15_OK=0;
function buildNp15(){if(NP15_OK)return;NP15_OK=1;const x=np15c;x.save();paperClip(x,NPW,NPH,'rgb(222,210,180)',137);
  x.fillStyle='rgb(36,30,24)';x.font='500 20px Inter';x.textAlign='center';x.fillText('CRÓNICA DEL EXTRANJERO',NPW/2,70);x.fillRect(50,84,NPW-100,2);x.fillRect(50,90,NPW-100,1);
  x.font='italic 20px Bask';x.fillText('Abril de 1922',NPW/2,118);
  x.font='700 74px Bask';['UN CRIMEN','MISTERIOSO','EN BAVIERA'].forEach((l,i)=>x.fillText(l,NPW/2,210+i*78));
  x.font='italic 28px Bask';x.fillText('Seis personas asesinadas en una granja aislada.',NPW/2,470);x.fillText('Se ignora quién es el autor.',NPW/2,506);x.fillRect(260,530,NPW-520,2);
  x.textAlign='left';x.font='22px Bask';x.fillStyle='rgba(36,30,24,.9)';
  const cols=[[50,560,345],[425,560,345]];cols.forEach(([X,Y,w],c)=>fakeText(x,X,Y,w,c?20:19,26,170+c*31,c?null:'MÚNICH.—','rgba(40,34,28,.58)'));
  x.restore()}
const R2_CUT=3.2,R2_STEPS=[.15,1.25],R2_KEY=[1.6,2.95],R2_STAMP=6.11;
function atticShot(g,t){const u=t-LT(2);tableBG(ins);
  if(u<R2_CUT){buildSec15();const k=ez(u,0,R2_CUT);ins.save();insXf(ins,SCW*.5,lerp(SCH*.5,SCH*.48,k),W/2,H*.5,lerp(1.02,1.18,k),-.015);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(SEC15,0,0);ins.shadowColor='transparent';
    // los pasos en el desván: marcas que aparecen una a una
    SC_STEPS.forEach(([sx,sy],i)=>{const a=lerp(R2_STEPS[0],R2_STEPS[1],i/(SC_STEPS.length-1));if(u<a)return;ins.save();ins.globalAlpha=clamp((u-a)/.1);ins.fillStyle='rgba(36,32,30,.85)';ins.translate(sx,sy);ins.rotate(.1);ins.beginPath();ins.ellipse(0,0,13,7,0,0,7);ins.fill();ins.beginPath();ins.ellipse(-20,0,7,6,0,0,7);ins.fill();ins.restore()});
    const kp=seg01(u,R2_STEPS[1]-.1,R2_STEPS[1]+.5);if(kp>0)writeOn(ins,'¡pasos!',640,455,kp,'700 36px Hand','rgba(196,28,28,.92)',1,51);
    // la llave que falta
    const kk=seg01(u,R2_KEY[0],R2_KEY[1]);keyGhost(ins,430,740,kk);if(kk>.55)writeOn(ins,'falta una llave',330,920,seg01(u,R2_KEY[0]+.8,R2_KEY[1]+.2),'700 38px Hand','rgba(196,28,28,.92)',1.1,61);
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'PASOS EN EL DESVÁN'};return}
  buildNp15();const v=u-R2_CUT,k=ez(v,0,4.8);const s=lerp(1.0,1.25,k),fy=lerp(NPH*.42,NPH*.3,k);
  ins.save();insXf(ins,NPW/2,fy,W/2,H*.5,s,lerp(.03,.015,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NP15,0,0);ins.shadowColor='transparent';
  stampTxt(ins,NPW/2,395,.9*ez(u,R2_STAMP,R2_STAMP+.18),'SIN RESOLVER',-.16,380);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.45,sep:.2,soft:.8});SHOT={kind:'ins',label:'RECREACIÓN',sub:'SEIS MUERTOS · NUNCA SE SUPO QUIÉN'}}

// ---------- 3) el cuaderno: lo que vieron los vecinos y la casa con humo ----------
const NBW15=860,NBH15=1180,[NB15,nb15c]=OFF(NBW15,NBH15);let NB15_OK=0;
const NB15_Y0=230,NB15_LH=58;
function buildNb15(){if(NB15_OK)return;NB15_OK=1;const x=nb15c;x.save();paperClip(x,NBW15,NBH15,'rgb(240,238,228)',171);
  x.strokeStyle='rgba(90,120,170,.3)';x.lineWidth=1.5;for(let y=NB15_Y0-NB15_LH;y<NBH15-30;y+=NB15_LH){x.beginPath();x.moveTo(20,y+12);x.lineTo(NBW15-20,y+12);x.stroke()}
  x.strokeStyle='rgba(200,80,80,.4)';x.beginPath();x.moveTo(100,20);x.lineTo(100,NBH15-20);x.stroke();
  x.font='700 40px Hand';x.fillStyle='rgba(40,40,60,.88)';x.fillText('Los vecinos — abril 1922',120,NB15_Y0-NB15_LH+2);
  // la casa a lápiz (abajo)
  x.strokeStyle='rgba(50,50,56,.85)';x.lineWidth=3;x.lineJoin='round';x.beginPath();x.moveTo(230,1060);x.lineTo(230,860);x.lineTo(420,730);x.lineTo(610,860);x.lineTo(610,1060);x.closePath();x.stroke();
  x.beginPath();x.moveTo(610,1060);x.lineTo(790,1060);x.lineTo(790,900);x.lineTo(610,900);x.stroke();
  x.strokeRect(300,930,70,60);x.strokeRect(470,930,70,60);x.strokeRect(390,980,60,80);
  // la chimenea
  x.beginPath();x.moveTo(500,805);x.lineTo(500,740);x.lineTo(540,740);x.lineTo(540,833);x.stroke();
  // la nieve
  x.lineWidth=1.5;for(let i=0;i<30;i++){x.beginPath();x.moveTo(150+i*24,1072+hash(i)*6);x.lineTo(166+i*24,1072+hash(i+1)*6);x.stroke()}
  x.restore()}
const NB15_L1='— alguien dio de comer a los animales',NB15_L2='— y salía humo por la chimenea';
const R3_W1=[2.1,4.45],R3_W2=[4.6,6.0],R3_SMOKE=[5.0,6.4],R3_PAN=[4.3,5.2];
function neighShot(g,t){const u=t-LT(3);tableBG(ins);buildNb15();
  const kp=ez(u,R3_PAN[0],R3_PAN[1]);const s=lerp(1.3,1.12,kp),fy=lerp(NB15_Y0+NB15_LH*.8,790,kp),fx=lerp(480,NBW15*.52,kp);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,-.02);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NB15,0,0);ins.shadowColor='transparent';
  writeOn(ins,NB15_L1,120,NB15_Y0+2,seg01(u,R3_W1[0],R3_W1[1]),'40px Hand','rgba(40,40,60,.9)',1.4,71);
  writeOn(ins,NB15_L2,120,NB15_Y0+NB15_LH+2,seg01(u,R3_W2[0],R3_W2[1]),'40px Hand','rgba(40,40,60,.9)',1.4,77);
  // el humo, a lápiz, que sale de la chimenea en volutas
  const ks=seg01(u,R3_SMOKE[0],R3_SMOKE[1]);if(ks>0){const pts=[];for(let i=0;i<=60;i++){const f=i/60;pts.push([520+Math.sin(f*11)*18*(1+f*2)+f*150,735-f*330])}penPath(ins,pts,ks,'rgba(60,60,66,.8)',3);
    const pts2=[];for(let i=0;i<=40;i++){const f=i/40;pts2.push([528+Math.sin(f*9+1)*14*(1+f*2)+f*110,735-f*240])}penPath(ins,pts2,ks*1.2-.2,'rgba(60,60,66,.6)',2.5);
    const ka=seg01(u,R3_SMOKE[0]+.4,R3_SMOKE[1]+.3);penPath(ins,[[700,690],[680,640],[650,610]],ka,'rgba(196,28,28,.85)',4);if(ka>.5)writeOn(ins,'¿quién?',640,740,seg01(u,R3_SMOKE[0]+.7,R3_SMOKE[1]+.6),'700 44px Hand','rgba(196,28,28,.92)',1,83)}
  ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.12,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'LO QUE VIERON LOS VECINOS'}}
