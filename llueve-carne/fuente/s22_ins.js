// ================== INSERTOS ==================
// real1 / real2 / crias (RECREACIÓN): la libreta de 1876, la hoja de las muestras y la guía de aves.
// oreja (ficción): la foto que él hizo con el móvil. chica (ficción): la noticia en el móvil.
const PEN='rgba(150,24,20,.92)',INK='rgba(34,28,24,.9)';
function linedPaper(x,w,h,seed,col){paperClip(x,w,h,col,seed);x.strokeStyle='rgba(90,110,150,.22)';x.lineWidth=2;for(let y=150;y<h-40;y+=56){x.beginPath();x.moveTo(40,y);x.lineTo(w-40,y);x.stroke()}x.strokeStyle='rgba(170,60,60,.3)';x.beginPath();x.moveTo(110,0);x.lineTo(110,h);x.stroke()}
const wob=(x,pts,s,j=4)=>{x.beginPath();pts.forEach((p,i)=>{const q=[p[0]+(hash(s+i)-.5)*j,p[1]+(hash(s+i*1.7)-.5)*j];i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.stroke()};
// ---------- real1: la libreta (Kentucky, 1876) ----------
const DYW=900,DYH=1320;let DIARY=null;
function buildDiary(){if(DIARY)return;const [c,x]=OFF(DYW,DYH);linedPaper(x,DYW,DYH,511,'rgb(234,224,196)');x.textAlign='left';
  x.fillStyle=INK;x.font='700 46px Bask';x.fillText('LLUVIA DE CARNE',140,110);x.font='italic 400 27px Bask';x.fillStyle='rgba(50,40,30,.75)';x.fillText('Olympia Springs · condado de Bath',140,150);
  fakeText(x,140,262,DYW-200,2,56,521,null,'rgba(40,32,24,.3)');
  // el dibujo: la granja, la valla y el campo (a lápiz)
  x.strokeStyle='rgba(50,44,40,.75)';x.lineWidth=4;x.lineJoin='round';x.lineCap='round';
  wob(x,[[150,1060],[790,1060]],1,3);wob(x,[[230,1060],[230,900],[350,820],[470,900],[470,1060]],2);wob(x,[[230,900],[470,900]],3);wob(x,[[320,1060],[320,975],[380,975],[380,1060]],4);
  wob(x,[[260,930],[300,930],[300,960],[260,960],[260,930]],5);for(let i=0;i<7;i++)wob(x,[[520+i*40,1060],[520+i*40,1010]],6+i,2);wob(x,[[510,1025],[780,1025]],20);wob(x,[[510,1045],[780,1045]],21);
  x.lineWidth=2.5;for(let i=0;i<22;i++){const px=160+hash(i*3.1)*620;wob(x,[[px,1090+hash(i)*30],[px+8,1078+hash(i)*30]],30+i,2)}
  x.font='700 30px Hand';x.fillStyle='rgba(50,44,40,.8)';x.fillText('la granja',250,1110);
  fakeText(x,140,1180,DYW-200,2,50,531,null,'rgba(40,32,24,.28)');DIARY=c}
function diaryShot(g,t){const u=t-LT(1);tableBG(ins);buildDiary();const fy=lerp(DYH*.3,DYH*.62,ez(u,4.6,7.2)),s=lerp(1.05,1.3,ez(u,0,10));
  ins.save();insXf(ins,DYW/2,fy,W/2,H*.53,s,lerp(-.035,-.015,ez(u,0,10)));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(DIARY,0,0);ins.shadowColor='transparent';
  writeOn(ins,'3 de marzo de 1876',140,232,seg01(u,1.5,3.9),'700 60px Hand',PEN,1,541);
  writeOn(ins,'Kentucky (EE. UU.)',140,330,seg01(u,4.4,5.6),'700 52px Hand',PEN,1,551);
  {const pts=[];for(let i=0;i<=36;i++){const a=-1.3+i/36*6.7;pts.push([300+Math.cos(a)*(210+i*.6),316+Math.sin(a)*(46+i*.2)])}penPath(ins,pts,seg01(u,5.0,5.75),PEN,4)}
  // la carne cayendo sobre la granja (trazos rojos)
  const kc=seg01(u,6.05,7.85);for(let i=0;i<26;i++){const k=clamp(kc*26-i);if(k<=0)break;const px=170+hash(i*7.3)*600,py=480+hash(i*3.9)*470;ins.fillStyle=PEN;ins.beginPath();ins.ellipse(px,py,9+hash(i)*9,7+hash(i*2)*6,hash(i*3),0,7*k);ins.fill();
    ins.strokeStyle='rgba(150,24,20,.6)';ins.lineWidth=2.5;ins.beginPath();ins.moveTo(px-3,py-16);ins.lineTo(px-3,py-16-34*k);ins.moveTo(px+5,py-14);ins.lineTo(px+5,py-14-22*k);ins.stroke()}
  writeOn(ins,'¡llovió carne!',520,560,seg01(u,6.5,7.6),'700 46px Hand',PEN,1,561);
  // el sol: cielo despejado
  const ks=seg01(u,8.15,9.2);if(ks>0){const pts=[];for(let i=0;i<=30;i++){const a=i/30*6.3;pts.push([700+Math.cos(a)*40,430+Math.sin(a)*40])}penPath(ins,pts,ks*1.6,PEN,4);for(let i=0;i<8;i++){const a=i/8*6.28,k=clamp(ks*1.6-1-i*.06);if(k>0)penPath(ins,[[700+Math.cos(a)*55,430+Math.sin(a)*55],[700+Math.cos(a)*(55+26*k),430+Math.sin(a)*(55+26*k)]],1,PEN,4)}
    writeOn(ins,'cielo despejado',590,520,seg01(u,8.4,9.4),'700 34px Hand',PEN,1,571)}
  stampTxt(ins,650,1250,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.7,sep:.08,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'KENTUCKY (EE. UU.) · 1876'}}
// ---------- real2: las muestras y la hipótesis de los buitres ----------
const LBW=900,LBH=1420;let LAB=null;
function tissue(x,cx,cy,r,kind,seed){x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();
  if(kind==='pul'){x.fillStyle='rgb(232,176,180)';x.fillRect(cx-r,cy-r,2*r,2*r);for(let i=0;i<60;i++){const px=cx+(hash(seed+i*1.3)-.5)*2*r,py=cy+(hash(seed+i*2.9)-.5)*2*r,rr2=8+hash(seed+i)*16;x.strokeStyle='rgba(170,70,90,.8)';x.lineWidth=3;x.beginPath();x.arc(px,py,rr2,0,7);x.stroke()}}
  else if(kind==='mus'){x.fillStyle='rgb(200,80,84)';x.fillRect(cx-r,cy-r,2*r,2*r);for(let i=-12;i<12;i++){x.strokeStyle='rgba(120,20,30,.7)';x.lineWidth=5;x.beginPath();x.moveTo(cx-r,cy+i*12);x.bezierCurveTo(cx-r*.3,cy+i*12-8,cx+r*.3,cy+i*12+8,cx+r,cy+i*12);x.stroke()}
    for(let i=-30;i<30;i++){x.strokeStyle='rgba(250,200,200,.25)';x.lineWidth=1.5;x.beginPath();x.moveTo(cx+i*6,cy-r);x.lineTo(cx+i*6+10,cy+r);x.stroke()}}
  else{x.fillStyle='rgb(214,222,232)';x.fillRect(cx-r,cy-r,2*r,2*r);for(let i=0;i<34;i++){const px=cx+(hash(seed+i*3.3)-.5)*2*r,py=cy+(hash(seed+i*1.7)-.5)*2*r;x.fillStyle='rgba(120,130,170,.65)';x.beginPath();x.ellipse(px,py,10,7,hash(i)*3,0,7);x.fill();x.fillStyle='rgba(60,60,110,.8)';x.beginPath();x.arc(px,py,3,0,7);x.fill()}}
  x.restore();x.strokeStyle='rgba(30,30,30,.85)';x.lineWidth=6;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
const LAB_C=[[230,420,'pul','pulmón'],[450,420,'mus','músculo'],[670,420,'car','cartílago']];
function buildLab(){if(LAB)return;const [c,x]=OFF(LBW,LBH);paperClip(x,LBW,LBH,'rgb(238,236,228)',611);x.textAlign='left';x.fillStyle='rgba(30,30,40,.88)';x.font='700 40px Inter';x.fillText('MUESTRAS (1876)',80,120);
  x.font='26px Inter';x.fillStyle='rgba(30,30,40,.6)';x.fillText('Lo que cayó, visto al microscopio',80,160);x.fillStyle='rgba(30,30,40,.4)';x.fillRect(80,182,LBW-160,2);
  fakeText(x,80,640,LBW-160,3,46,621,null,'rgba(40,40,50,.3)');x.fillStyle='rgba(30,30,40,.4)';x.fillRect(80,800,LBW-160,2);LAB=c}
function labShot(g,t){const u=t-LT(2);tableBG(ins);buildLab();const fy=lerp(LBH*.34,LBH*.7,ez(u,3.1,5.0)),s=lerp(1.04,1.2,ez(u,0,10));
  ins.save();insXf(ins,LBW/2,fy,W/2,H*.53,s,lerp(-.02,-.008,ez(u,0,10)));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(LAB,0,0);ins.shadowColor='transparent';
  LAB_C.forEach(([cx,cy,k,lab],i)=>{const a=ez(u,1.25+i*.6,1.55+i*.6);if(a<=0)return;ins.save();ins.globalAlpha=a;tissue(ins,cx,cy,88,k,631+i*9);ins.restore();writeOn(ins,lab,cx-80,cy+140,seg01(u,1.3+i*.6,1.8+i*.6),'700 40px Hand',PEN,1,641+i)});
  writeOn(ins,'HIPÓTESIS:',80,880,seg01(u,3.3,4.9),'700 52px Hand',INK,1,651);
  writeOn(ins,'BUITRES',400,882,seg01(u,5.25,5.8),'700 66px Hand',PEN,1,661);
  {const pts=[];for(let i=0;i<=36;i++){const a=-1.2+i/36*6.8;pts.push([530+Math.cos(a)*(160+i*.5),860+Math.sin(a)*(52+i*.2)])}penPath(ins,pts,seg01(u,5.65,6.2),PEN,5)}
  // el dibujo: un buitre asustado que vomita y se escapa volando
  ins.strokeStyle=INK;ins.lineWidth=5;ins.lineJoin='round';ins.lineCap='round';const kb=seg01(u,6.1,7.2);
  const bird=[[330,1120],[400,1100],[480,1095],[560,1100],[600,1085],[628,1088],[650,1100],[628,1110],[600,1112],[560,1122],[480,1135],[400,1135],[330,1120],[300,1150],[290,1100],[330,1120]],wingL=[[430,1100],[400,1020],[340,960],[300,950],[310,935],[290,925],[305,912],[285,900],[330,905],[390,940],[460,1000],[500,1098]],wingR=[[470,1098],[520,1010],[590,950],[640,935],[632,918],[660,914],[650,898],[675,890],[640,880],[580,905],[520,960],[480,1060]];
  penPath(ins,bird,kb,INK,5);penPath(ins,wingL,clamp(kb*1.4-.2),INK,5);penPath(ins,wingR,clamp(kb*1.4-.4),INK,5);
  if(kb>.6){ins.font='700 46px Hand';ins.fillStyle=INK;ins.globalAlpha=ez(u,6.6,6.9);ins.fillText('!',660,1010);ins.fillText('!',700,1040);ins.globalAlpha=1}
  const kv=seg01(u,7.45,8.4);for(let i=0;i<9;i++){const k=clamp(kv*9-i);if(k<=0)break;const px=620+(hash(i*2.3)-.5)*60,py=1130+i*28+hash(i)*10;ins.fillStyle=PEN;ins.beginPath();ins.ellipse(px,py,7+hash(i*3)*5,9,0,0,7*k);ins.fill()}
  writeOn(ins,'vomita',680,1230,seg01(u,7.6,8.3),'700 44px Hand',PEN,1,671);
  penPath(ins,[[230,1180],[230,1000]],seg01(u,8.5,8.9),PEN,5);penPath(ins,[[205,1030],[230,995],[255,1030]],seg01(u,8.85,9.0),PEN,5);
  writeOn(ins,'pesa menos y escapa',90,1290,seg01(u,8.7,9.6),'700 42px Hand',PEN,1,681);
  stampTxt(ins,640,1360,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.75,sep:.05,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'LA EXPLICACIÓN · 1876'}}
// ---------- oreja: la foto del móvil (él la hizo el martes) ----------
let EARPH=null;
function sBlob(x,cx,cy,r,seed,n=16,vr=.35,sy=1){const O=[];for(let i=0;i<n;i++){const a=i/n*TAU,rr2=r*(1-vr/2+vr*hash(seed+i*1.37));O.push([cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2*sy])}
  x.beginPath();const m=i=>{const A=O[i%n],B=O[(i+1)%n];return [(A[0]+B[0])/2,(A[1]+B[1])/2]};let q=m(n-1);x.moveTo(q[0],q[1]);for(let i=0;i<n;i++){q=m(i);x.quadraticCurveTo(O[i][0],O[i][1],q[0],q[1])}x.closePath()}
function meat2D(x,cx,cy,r,s,ang=0,sy=.62){x.save();x.translate(cx,cy);x.rotate(ang);
  x.save();x.filter='blur(5px)';sBlob(x,r*.1,r*.2,r*1.18,s+.5,20,.55,sy*1.05);x.fillStyle='rgba(70,2,8,.75)';x.fill();sBlob(x,r*.12,r*.16,r*1.02,s,20,.5,sy);x.fillStyle='rgba(16,0,0,.6)';x.fill();x.restore();
  const fat=hash(s*3.7)<.55;
  if(fat){sBlob(x,0,0,r,s,20,.5,sy);const fg=x.createLinearGradient(0,-r*sy,0,r*sy);fg.addColorStop(0,'rgb(232,216,186)');fg.addColorStop(1,'rgb(176,146,118)');x.fillStyle=fg;x.fill()}
  const mr=fat?r*.84:r,mx=fat?r*.12:0,my=fat?r*.1:0;
  sBlob(x,mx,my,mr,s+1.1,20,.5,sy);const gr=x.createRadialGradient(mx-mr*.3,my-mr*sy*.3,2,mx,my,mr);gr.addColorStop(0,'rgb(176,42,50)');gr.addColorStop(.55,'rgb(122,14,24)');gr.addColorStop(1,'rgb(56,2,8)');x.fillStyle=gr;x.fill();
  x.save();x.clip();
  for(let i=0;i<34;i++){const y=-mr+i*mr*.06;x.strokeStyle=i%3?'rgba(70,4,12,.35)':'rgba(220,110,110,.16)';x.lineWidth=1.2+hash(s+i*.7)*2.6;x.beginPath();x.moveTo(mx-mr*1.1,my+y*sy*1.4);x.bezierCurveTo(mx-mr*.4,my+(y-mr*.1)*sy*1.4,mx+mr*.3,my+(y+mr*.12)*sy*1.4,mx+mr*1.1,my+(y-mr*.04)*sy*1.4);x.stroke()}
  x.save();x.filter='blur(3px)';sBlob(x,mx+(hash(s*5)-.5)*mr*.8,my+(hash(s*6)-.5)*mr*.4,mr*.35,s*4,12,.6,.45);x.fillStyle='rgba(230,214,224,.26)';x.fill();x.restore();
  for(let i=0;i<4;i++){sBlob(x,mx+(hash(s*5+i)-.5)*mr*1.2,my+(hash(s*6+i)-.3)*mr*.7,mr*(.05+hash(s*4+i)*.08),s*9+i,8,.5,.7);x.fillStyle='rgba(40,0,4,.65)';x.fill()}
  if(hash(s*8.8)<.6){x.strokeStyle='rgba(232,214,184,.7)';x.lineWidth=mr*.045;x.beginPath();x.moveTo(mx-mr*.6,my+(hash(s)-.5)*mr*.5);x.bezierCurveTo(mx-mr*.2,my-mr*.15,mx+mr*.2,my+mr*.2,mx+mr*.7,my+(hash(s*2)-.5)*mr*.4);x.stroke()}
  x.restore();x.strokeStyle='rgba(40,0,4,.55)';x.lineWidth=3;sBlob(x,mx,my,mr,s+1.1,20,.5,sy);x.stroke();
  x.fillStyle='rgba(255,236,232,.75)';for(let i=0;i<7;i++){x.beginPath();x.ellipse(mx+(hash(s*8+i)-.5)*mr*1.2,my-mr*sy*.35+(hash(s*9+i)-.5)*mr*sy*.5,mr*(.02+hash(s*7+i)*.04),mr*.012+1,-.3,0,7);x.fill()}
  x.restore()}
const EAR_T=[540,930,.22,.9];
const EAR_HOOP=[EAR_T[0]+EAR_T[3]*(48*Math.cos(EAR_T[2])-322*Math.sin(EAR_T[2])),EAR_T[1]+EAR_T[3]*(48*Math.sin(EAR_T[2])+322*Math.cos(EAR_T[2]))];
const bz3=(a,b,c,d,t)=>{const u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]};
function earPainting(x){const w=W,h=H;
  x.fillStyle='rgb(140,118,92)';x.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const px=hash(i*1.31+.2)*w,py=hash(i*7.17+.4)*h,r=2+hash(i*4.4)**3*16,c=100+hash(i*6.6)*110;x.fillStyle=`rgba(${c|0},${c*.88|0},${c*.72|0},.8)`;x.beginPath();x.ellipse(px,py,r,r*.75,hash(i)*3,0,7);x.fill();
    if(r>6){x.fillStyle='rgba(40,28,18,.35)';x.beginPath();x.ellipse(px+2,py+r*.5,r,r*.35,0,0,7);x.fill()}}
  // el charco: oscuro, empapando la tierra
  x.save();x.filter='blur(4px)';sBlob(x,515,985,250,13,22,.5,.74);x.fillStyle='rgba(78,4,10,.92)';x.fill();sBlob(x,500,1000,180,17,18,.45,.72);x.fillStyle='rgb(50,0,6)';x.fill();x.restore();
  for(let i=0;i<30;i++){const a=hash(i*2.2)*TAU,d=270+hash(i*3.3)**1.4*300,r=3+hash(i)*10;sBlob(x,515+Math.cos(a)*d*1.1,985+Math.sin(a)*d*.85,r,i*3.1,10,.5,.8);x.fillStyle='rgba(90,6,12,.9)';x.fill()}
  x.fillStyle='rgba(255,220,214,.12)';for(let i=0;i<6;i++){x.beginPath();x.ellipse(380+hash(i*5.1)*260,820+hash(i*3.7)*120,20+hash(i)*40,3+hash(i*2)*4,-.2,0,7);x.fill()}
  [[90,560,170,1,.4],[1000,700,200,2,-.3],[170,1590,230,3,.2],[990,1530,180,4,.7],[660,300,120,5,-.6],[250,1250,80,6,1.1],[870,1190,70,7,.3]].forEach(([cx,cy,r,s2,a])=>meat2D(x,cx,cy,r,s2,a));
  // LA OREJA (izquierda, de mujer), arrancada por delante
  x.save();x.translate(EAR_T[0],EAR_T[1]);x.rotate(EAR_T[2]);x.scale(EAR_T[3],EAR_T[3]);
  const outer=()=>{x.beginPath();x.moveTo(-70,-280);x.bezierCurveTo(-20,-330,110,-320,170,-230);x.bezierCurveTo(215,-150,210,-20,180,80);x.bezierCurveTo(160,150,130,200,105,235);x.bezierCurveTo(80,285,10,300,-25,262);
    x.bezierCurveTo(-55,230,-60,180,-70,150);x.bezierCurveTo(-95,80,-100,-40,-92,-120);x.bezierCurveTo(-88,-190,-90,-240,-70,-280);x.closePath()};
  const S=(c,lw,bl,f)=>{x.save();x.filter=`blur(${bl}px)`;x.strokeStyle=c;x.lineWidth=lw;x.lineCap='round';x.beginPath();f();x.stroke();x.restore()};
  const F=(c,bl,f)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=c;x.beginPath();f();x.fill();x.restore()};
  x.save();x.filter='blur(9px)';x.translate(12,18);outer();x.fillStyle='rgba(20,0,2,.6)';x.fill();x.restore();
  const sk=x.createLinearGradient(-90,-300,200,280);sk.addColorStop(0,'rgb(230,196,180)');sk.addColorStop(.5,'rgb(214,172,156)');sk.addColorStop(1,'rgb(188,142,128)');outer();x.fillStyle=sk;x.fill();
  x.save();outer();x.clip();
  S('rgba(120,70,64,.72)',30,7,()=>{x.moveTo(-25,-255);x.bezierCurveTo(40,-300,140,-275,165,-200);x.bezierCurveTo(192,-120,186,0,158,90);x.bezierCurveTo(140,150,118,190,96,220)});
  S('rgba(252,230,216,.75)',13,3,()=>{x.moveTo(-45,-282);x.bezierCurveTo(20,-325,150,-308,190,-212);x.bezierCurveTo(212,-130,206,-10,180,92);x.bezierCurveTo(165,150,140,195,115,226)});
  F('rgba(120,70,64,.55)',8,()=>x.ellipse(55,-178,46,26,.5,0,7));
  S('rgba(248,220,204,.9)',30,5,()=>{x.moveTo(36,150);x.bezierCurveTo(100,100,128,10,118,-60);x.bezierCurveTo(112,-130,90,-185,48,-228)});
  S('rgba(244,214,198,.85)',18,4,()=>{x.moveTo(112,-80);x.quadraticCurveTo(50,-120,-15,-150)});
  S('rgba(100,52,48,.62)',10,3,()=>{x.moveTo(20,140);x.bezierCurveTo(82,95,106,10,98,-60)});
  {const cg=x.createRadialGradient(-5,20,6,10,10,140);cg.addColorStop(0,'rgba(64,22,22,1)');cg.addColorStop(.4,'rgba(126,72,66,.95)');cg.addColorStop(1,'rgba(200,150,134,0)');F(cg,6,()=>x.ellipse(10,15,100,125,.15,0,7))}
  S('rgba(240,206,190,.8)',16,4,()=>{x.moveTo(-70,-95);x.quadraticCurveTo(-10,-90,40,-70)});
  F('rgb(34,10,10)',3,()=>x.ellipse(-36,28,18,26,.3,0,7));
  const bump=(cx,cy,rx,ry,a)=>{F('rgba(90,40,36,.4)',5,()=>x.ellipse(cx+rx*.4,cy+ry*.3,rx,ry,a,0,7));const gg=x.createRadialGradient(cx-rx*.3,cy-ry*.3,2,cx,cy,Math.max(rx,ry));gg.addColorStop(0,'rgb(244,212,196)');gg.addColorStop(1,'rgba(214,170,154,.2)');F(gg,2,()=>x.ellipse(cx,cy,rx,ry,a,0,7))};
  bump(-66,18,26,44,.1);bump(58,132,32,22,-.3);
  F('rgba(232,150,140,.28)',10,()=>x.ellipse(30,232,70,50,0,0,7));
  for(let i=0;i<1600;i++){const px=-100+hash(i*1.7)*320,py=-320+hash(i*2.9)*620;x.fillStyle=hash(i*3.3)<.5?'rgba(140,90,80,.12)':'rgba(255,236,226,.1)';x.fillRect(px,py,1+hash(i)*2,1+hash(i*2)*2)}
  for(let i=0;i<5;i++){const y0=-200+i*95+hash(i*3.1)*30;S(`rgba(116,8,14,${.2+hash(i)*.18})`,2+hash(i*2)*4,2,()=>{x.moveTo(-90,y0);x.bezierCurveTo(-60,y0+14,-30+hash(i*4)*30,y0+30,-10+hash(i*5)*40,y0+50+hash(i*6)*30)})}
  for(let i=0;i<16;i++)F('rgba(90,6,10,.7)',.8,()=>x.ellipse(-60+hash(i*7.7)*240,-260+hash(i*8.8)*520,2+hash(i)*5,2+hash(i*2)*3,hash(i*3)*3,0,7));
  for(let i=0;i<60;i++){x.fillStyle=`rgba(${70+hash(i)*60|0},${55+hash(i)*45|0},40,.8)`;x.beginPath();x.arc(-40+hash(i*9.1)*220,120+hash(i*4.3)*170,1+hash(i*2.2)*3,0,7);x.fill()}
  {const sh2=x.createLinearGradient(-100,0,220,0);sh2.addColorStop(0,'rgba(80,30,30,.2)');sh2.addColorStop(.5,'rgba(0,0,0,0)');sh2.addColorStop(1,'rgba(60,20,20,.28)');x.fillStyle=sh2;x.fillRect(-120,-340,360,660)}
  x.restore();
  // el borde arrancado
  const FR=[];[[[-25,262],[-55,230],[-60,180],[-70,150]],[[-70,150],[-95,80],[-100,-40],[-92,-120]],[[-92,-120],[-88,-190],[-90,-240],[-70,-280]]].forEach((sg,j)=>{for(let i=(j?1:0);i<=10;i++)FR.push(bz3(...sg,i/10))});
  const IN=FR.map((p,i)=>[p[0]+15+hash(i*3.7)*14+6*Math.sin(i*1.7),p[1]]);
  x.beginPath();FR.forEach((p,i)=>i?x.lineTo(p[0]-3,p[1]):x.moveTo(p[0]-3,p[1]));for(let i=IN.length-1;i>=0;i--)x.lineTo(IN[i][0],IN[i][1]);x.closePath();
  const tg=x.createLinearGradient(-100,0,-50,0);tg.addColorStop(0,'rgb(66,2,8)');tg.addColorStop(1,'rgb(150,24,32)');x.fillStyle=tg;x.fill();
  x.strokeStyle='rgba(206,120,112,.85)';x.lineWidth=3;x.beginPath();IN.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
  for(let i=6;i<FR.length-1;i+=2){const p=FR[i],q=IN[i];x.fillStyle='rgba(226,218,224,.8)';x.beginPath();x.ellipse(lerp(p[0],q[0],.5),p[1]+(hash(i)-.5)*8,3+hash(i*2)*4,5+hash(i*3)*6,.2,0,7);x.fill()}
  for(let i=0;i<FR.length;i++){const p=FR[i];if(hash(i*5.5)<.45)continue;x.strokeStyle='rgba(100,6,12,.85)';x.lineWidth=2+hash(i*2.2)*3;x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[0]-12,p[1]+8,p[0]-18-hash(i)*26,p[1]+16+hash(i*3)*20);x.stroke()}
  for(let i=0;i<FR.length;i+=3){const p=FR[i];sBlob(x,p[0]-6,p[1]+4,6+hash(i*7)*8,i*1.9,8,.5,.8);x.fillStyle='rgba(44,0,4,.75)';x.fill()}
  // el pendiente: un aro dorado que atraviesa el lóbulo
  const ring=(a0,a1)=>{x.beginPath();x.arc(48,322,74,a0,a1);};const gold=x.createLinearGradient(-30,250,130,400);gold.addColorStop(0,'rgb(255,232,150)');gold.addColorStop(.4,'rgb(206,152,52)');gold.addColorStop(.7,'rgb(255,226,140)');gold.addColorStop(1,'rgb(140,94,24)');
  x.save();x.filter='blur(3px)';x.strokeStyle='rgba(20,0,0,.5)';x.lineWidth=15;x.translate(6,10);ring(0,7);x.stroke();x.restore();x.strokeStyle=gold;x.lineWidth=12;ring(0,7);x.stroke();
  x.fillStyle='rgb(210,164,148)';x.beginPath();x.ellipse(40,250,26,18,.2,0,7);x.fill();x.strokeStyle=gold;x.lineWidth=12;ring(-1.75,-1.35);x.stroke();
  x.strokeStyle='rgba(255,250,220,.9)';x.lineWidth=3;ring(2.4,3.1);x.stroke();ring(.2,.7);x.stroke();x.fillStyle='rgba(120,10,16,.75)';x.beginPath();x.ellipse(36,262,10,6,0,0,7);x.fill();
  x.restore();
  [[760,860,.4],[430,1230,-.8]].forEach(([fx,fy,a])=>{x.save();x.translate(fx,fy);x.rotate(a);x.fillStyle='rgba(200,210,220,.35)';x.beginPath();x.ellipse(-10,-12,16,7,-.5,0,7);x.fill();x.beginPath();x.ellipse(10,-12,16,7,.5,0,7);x.fill();
    x.fillStyle='rgb(20,22,20)';x.beginPath();x.ellipse(0,0,8,14,0,0,7);x.fill();x.beginPath();x.arc(0,-14,7,0,7);x.fill();x.fillStyle='rgba(150,20,20,.8)';x.beginPath();x.arc(-4,-16,2.5,0,7);x.arc(4,-16,2.5,0,7);x.fill();x.restore()})}
function earPhoto(g,t){const u=t-LT(6),v=u-ORE_CUT;if(!EARPH){const [c0,x0]=OFF(W,H);earPainting(x0);const [c,x]=OFF(W,H);x.filter='blur(1.1px) saturate(1.05)';x.drawImage(c0,0,0);x.filter='none';x.globalAlpha=.12;x.globalCompositeOperation='overlay';x.drawImage(NZ11[1],0,0,270,480,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';EARPH=c}
  g.fillStyle='#000';g.fillRect(0,0,W,H);const z=lerp(1.0,1.12,ez(v,0,.6))*lerp(1,1.9,ez(u,2.3,3.15)),fx=lerp(545,EAR_HOOP[0],ez(u,2.3,3.15)),fy=lerp(960,EAR_HOOP[1]-40,ez(u,2.3,3.15));
  g.save();g.translate(W/2+Math.sin(v*1.3)*6,H/2+Math.cos(v*1.1)*5);g.scale(z,z);g.translate(-fx,-fy);g.filter='saturate(1.08) contrast(1.06)';g.drawImage(EARPH,0,0);g.filter='none';g.restore();
  // la galería del móvil (arriba y abajo)
  g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,170);g.fillStyle='#fff';g.font='600 34px Inter';g.textAlign='left';g.fillText('‹   8 dic 2026  ·  13:11',36,120);g.textAlign='right';g.fillText('⋮',W-40,120);
  g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,H-170,W,170);g.fillStyle='rgba(255,255,255,.9)';g.font='500 40px Inter';g.textAlign='center';['↗','♡','✎','🗑'].forEach((s,i)=>g.fillText(s,W*(.16+i*.226),H-70));
  const vg=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=vg;g.fillRect(0,0,W,H);SHOT={kind:'none'}}
// ---------- chica: la noticia en el móvil ----------
const NWW=720,NWH=1480;let NWS=null,NWX=null;
function buildNews(){if(NWS)return;[NWS,NWX]=OFF(NWW,NWH);const x=NWX;x.fillStyle='#f6f6f4';x.fillRect(0,0,NWW,NWH);
  x.fillStyle='#111';x.font='600 26px Inter';x.textAlign='left';x.fillText('09:41',36,48);x.textAlign='right';x.fillText('4G  61 %',684,48);
  x.fillStyle='#b81d24';x.fillRect(0,70,NWW,90);x.fillStyle='#fff';x.font='800 38px Inter';x.textAlign='left';x.fillText('NOTICIAS',36,130);x.font='600 24px Inter';x.textAlign='right';x.fillText('ARAGÓN',684,128);
  x.textAlign='left';x.fillStyle='#b81d24';x.font='700 24px Inter';x.fillText('SUCESOS  ·  ACTUALIZADO 10/12/2026',36,214);
  x.fillStyle='#111';x.font='800 46px Inter';['Buscan a una senderista','de 23 años desaparecida','en la sierra'].forEach((l,i)=>x.fillText(l,36,282+i*58));
  // la foto: la última que subió (de espaldas, con la chaqueta naranja, en un camino de monte)
  const py=470,ph=420;const sk=x.createLinearGradient(0,py,0,py+ph);sk.addColorStop(0,'rgb(150,186,220)');sk.addColorStop(1,'rgb(214,222,226)');x.fillStyle=sk;x.fillRect(0,py,NWW,ph);
  x.fillStyle='rgb(150,124,100)';x.beginPath();x.moveTo(0,py+200);for(let i=0;i<=12;i++)x.lineTo(i*60,py+150+Math.sin(i*1.3)*40+hash(i)*30);x.lineTo(NWW,py+ph);x.lineTo(0,py+ph);x.fill();
  x.fillStyle='rgb(120,110,80)';x.beginPath();x.moveTo(0,py+300);for(let i=0;i<=12;i++)x.lineTo(i*60,py+270+Math.sin(i*.9+1)*20);x.lineTo(NWW,py+ph);x.lineTo(0,py+ph);x.fill();
  for(let i=0;i<40;i++){x.fillStyle=`rgba(${60+hash(i)*30|0},${80+hash(i*2)*30|0},50,.9)`;x.beginPath();x.arc(hash(i*3.3)*NWW,py+290+hash(i*5.1)*120,8+hash(i)*14,0,7);x.fill()}
  x.fillStyle='rgb(196,176,140)';x.beginPath();x.moveTo(300,py+ph);x.quadraticCurveTo(380,py+330,420,py+270);x.lineTo(440,py+270);x.quadraticCurveTo(450,py+340,470,py+ph);x.fill();
  x.fillStyle='rgb(40,36,40)';x.fillRect(418,py+250,8,26);x.fillRect(432,py+250,8,26);x.fillStyle='rgb(232,110,30)';x.beginPath();x.roundRect(412,py+205,34,52,8);x.fill();x.fillStyle='rgb(60,44,36)';x.beginPath();x.arc(429,py+196,11,0,7);x.fill();
  x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,py+ph-44,NWW,44);x.fillStyle='#fff';x.font='500 22px Inter';x.fillText('La última foto que compartió, el domingo por la mañana',20,py+ph-14);
  x.fillStyle='#222';x.font='500 30px Inter';['La joven salió el domingo a hacer una ruta','por la sierra y no ha vuelto. Más de cien','personas participan en la búsqueda.','','Vestía una chaqueta naranja y llevaba','unos pendientes de aro dorados.'].forEach((l,i)=>x.fillText(l,36,960+i*46));
  x.fillStyle='#e6e6e2';x.fillRect(36,1250,648,2);x.fillStyle='#888';x.font='500 24px Inter';x.fillText('Si tienes información, llama al 112',36,1300)}
function newsShot(g,t){const u=t-LT(7);buildNews();tableBG(ins);ins.save();const s=lerp(.96,1.06,ez(u,0,5)),sh=Math.sin(u*1.6)*4;ins.translate(W/2+sh,H/2+lerp(26,0,ez(u,0,5)));ins.rotate(-.05+.01*Math.sin(u*.8));ins.scale(s,s);
  const fy=lerp(0,-170,ez(u,2.6,3.6));ins.translate(0,fy);ins.shadowColor='rgba(0,0,0,.75)';ins.shadowBlur=50;ins.shadowOffsetY=18;ins.fillStyle='#0c0c0e';rr(ins,-386,-766,772,1532,64);ins.fill();ins.shadowColor='transparent';ins.drawImage(NWS,-360,-740);
  // el subrayado de los pendientes
  const k=seg01(u,3.7,4.5);if(k>0){const pts=[];for(let i=0;i<=24;i++)pts.push([-360+36+lerp(0,470,i/24),-740+1194+Math.sin(i*.8)*2]);penPath(ins,pts,k,'rgba(224,22,43,.9)',6)}
  ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.9,sep:0,soft:.6,con:1.06,noise:.08});SHOT={kind:'none'}}
// ---------- crías: la guía de aves ----------
const GDW=900,GDH=1400;let GUIDE=null;
function buildGuide(){if(GUIDE)return;const [c,x]=OFF(GDW,GDH);paperClip(x,GDW,GDH,'rgb(240,236,222)',711);x.textAlign='left';x.fillStyle='rgba(30,30,30,.9)';x.font='700 50px Bask';x.fillText('BUITRE LEONADO',80,120);
  x.font='italic 400 30px Bask';x.fillStyle='rgba(40,40,40,.75)';x.fillText('Gyps fulvus',80,162);x.fillStyle='rgba(30,30,30,.4)';x.fillRect(80,186,GDW-160,2);
  x.font='400 29px Bask';x.fillStyle='rgba(30,30,30,.88)';['Vomita cuando se siente amenazado:','así pesa menos y puede despegar.','','Cría en repisas y cuevas de los cortados.','Los padres alimentan al pollo regurgitando','en el nido la carne que han comido.'].forEach((l,i)=>x.fillText(l,80,250+i*46));
  // la lámina: el nido en la repisa, el adulto inclinado y el pollo con el pico abierto
  const oy=640;x.fillStyle='rgb(196,170,130)';x.beginPath();x.moveTo(60,oy+520);x.lineTo(60,oy+420);x.quadraticCurveTo(300,oy+380,840,oy+430);x.lineTo(840,oy+520);x.fill();
  x.fillStyle='rgb(150,120,84)';x.beginPath();x.ellipse(470,oy+420,230,40,0,0,7);x.fill();x.strokeStyle='rgba(90,70,40,.8)';x.lineWidth=3;for(let i=0;i<30;i++){x.beginPath();const a=hash(i*2.1)*3.14;x.moveTo(470+Math.cos(a)*220,oy+420+Math.sin(a)*30);x.lineTo(470+Math.cos(a+.3)*160,oy+420-Math.sin(a)*20);x.stroke()}
  // adulto: de perfil, encorvado en el borde del nido; el cuello pelado baja hasta el pico abierto del pollo
  x.lineJoin='round';x.lineCap='round';
  x.fillStyle='rgb(54,40,30)';x.beginPath();x.moveTo(214,oy+352);x.lineTo(118,oy+436);x.lineTo(150,oy+444);x.lineTo(250,oy+384);x.closePath();x.fill();
  x.strokeStyle='rgb(124,120,114)';x.lineWidth=13;x.beginPath();x.moveTo(326,oy+380);x.lineTo(320,oy+428);x.moveTo(360,oy+380);x.lineTo(364,oy+428);x.stroke();
  x.lineWidth=6;[[320,oy+428],[364,oy+428]].forEach(([a,b2])=>{x.beginPath();x.moveTo(a,b2);x.lineTo(a+22,b2+6);x.moveTo(a,b2);x.lineTo(a-14,b2+6);x.stroke()});
  x.fillStyle='rgb(214,196,170)';x.beginPath();x.ellipse(344,oy+372,44,26,0,0,7);x.fill();
  {const bgr=x.createLinearGradient(320,oy+160,360,oy+400);bgr.addColorStop(0,'rgb(168,126,84)');bgr.addColorStop(1,'rgb(200,162,116)');x.fillStyle=bgr;
  x.beginPath();x.moveTo(432,oy+212);x.bezierCurveTo(448,oy+296,414,oy+384,342,oy+392);x.bezierCurveTo(282,oy+398,232,oy+384,196,oy+356);x.bezierCurveTo(222,oy+268,284,oy+184,352,oy+166);x.bezierCurveTo(392,oy+156,422,oy+178,432,oy+212);x.closePath();x.fill();
  x.strokeStyle='rgba(70,48,30,.55)';x.lineWidth=2.5;x.stroke()}
  x.strokeStyle='rgba(120,84,52,.55)';x.lineWidth=3;for(let i=0;i<16;i++){const yy=oy+240+i*9,xx=392+hash(i*1.9)*36;x.beginPath();x.moveTo(xx,yy);x.quadraticCurveTo(xx-4,yy+8,xx-10,yy+16);x.stroke()}
  x.fillStyle='rgb(86,62,42)';x.beginPath();x.moveTo(410,oy+196);x.bezierCurveTo(350,oy+160,262,oy+196,222,oy+262);x.bezierCurveTo(190,oy+316,150,oy+380,116,oy+420);x.bezierCurveTo(170,oy+414,262,oy+388,330,oy+344);x.bezierCurveTo(380,oy+312,404,oy+268,410,oy+196);x.closePath();x.fill();x.strokeStyle='rgba(40,28,18,.7)';x.lineWidth=2.5;x.stroke();
  for(let i=0;i<6;i++){const sx=250+i*16,sy=oy+300+i*8;x.fillStyle=i%2?'rgb(36,28,22)':'rgb(48,36,28)';x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx-60,sy+50,116+i*12,oy+420+i*2);x.quadraticCurveTo(sx-40,sy+70,sx+30,sy+30);x.closePath();x.fill()}
  x.strokeStyle='rgba(40,28,18,.6)';x.lineWidth=2;for(let i=0;i<9;i++){const sx=300+i*12;x.beginPath();x.moveTo(sx,oy+250+i*3);x.quadraticCurveTo(sx-20,oy+300,sx-40,oy+345-i*2);x.stroke()}
  x.fillStyle='rgb(184,148,104)';x.beginPath();x.moveTo(408,oy+198);x.bezierCurveTo(360,oy+166,290,oy+188,258,oy+236);x.bezierCurveTo(300,oy+262,360,oy+268,402,oy+250);x.closePath();x.fill();
  x.strokeStyle='rgba(110,78,48,.7)';x.lineWidth=2;for(let r=0;r<4;r++)for(let i=0;i<9;i++){const px=272+i*15+r*8,py=oy+200+r*16+(i-4)*(i-4)*.6;if(px>405)continue;x.beginPath();x.arc(px,py,8,.2,2.9);x.stroke()}
  for(let i=0;i<34;i++){const a=-2.6+hash(i*2.7)*3.4,d=12+hash(i*1.3)*22,px=420+Math.cos(a)*d,py=oy+196+Math.sin(a)*d*.8;x.fillStyle=i%3?'rgb(244,240,230)':'rgb(220,212,198)';x.beginPath();x.ellipse(px,py,11,5,a,0,7);x.fill()}
  {const nk=()=>{x.beginPath();x.moveTo(424,oy+188);x.bezierCurveTo(470,oy+140,528,oy+150,544,oy+214)};
  x.strokeStyle='rgb(160,140,130)';x.lineWidth=24;nk();x.stroke();x.strokeStyle='rgb(214,200,190)';x.lineWidth=18;x.save();x.translate(-2,-3);nk();x.stroke();x.restore();
  x.strokeStyle='rgba(250,246,240,.7)';x.lineWidth=2;for(let i=1;i<13;i++){const p=bz3([424,oy+188],[470,oy+140],[528,oy+150],[544,oy+214],i/13);x.beginPath();x.moveTo(p[0]-3,p[1]-6);x.lineTo(p[0]+2,p[1]-10);x.stroke()}}
  x.fillStyle='rgb(230,222,210)';x.beginPath();x.ellipse(550,oy+232,30,22,.95,0,7);x.fill();x.strokeStyle='rgba(80,60,50,.5)';x.lineWidth=2;x.stroke();
  x.fillStyle='rgb(70,64,60)';x.beginPath();x.moveTo(556,oy+246);x.quadraticCurveTo(586,oy+250,592,oy+280);x.quadraticCurveTo(578,oy+272,560,oy+262);x.closePath();x.fill();
  x.fillStyle='rgb(150,140,120)';x.beginPath();x.moveTo(556,oy+246);x.quadraticCurveTo(570,oy+246,576,oy+254);x.lineTo(562,oy+258);x.closePath();x.fill();
  x.fillStyle='rgb(60,30,20)';x.beginPath();x.arc(541,oy+224,5.5,0,7);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(539,oy+222,1.6,0,7);x.fill();
  // pollo
  x.fillStyle='rgb(236,232,226)';x.beginPath();x.ellipse(620,oy+360,90,70,0,0,7);x.fill();for(let i=0;i<40;i++){const a=hash(i*3.7)*6.28;x.strokeStyle='rgba(200,196,190,.9)';x.lineWidth=3;x.beginPath();x.moveTo(620+Math.cos(a)*85,oy+360+Math.sin(a)*65);x.lineTo(620+Math.cos(a)*100,oy+360+Math.sin(a)*78);x.stroke()}
  x.fillStyle='rgb(226,200,190)';x.beginPath();x.ellipse(620,oy+290,30,26,0,0,7);x.fill();x.fillStyle='rgb(60,56,54)';x.beginPath();x.moveTo(605,oy+276);x.lineTo(590,oy+252);x.lineTo(612,oy+270);x.fill();x.beginPath();x.moveTo(605,oy+284);x.lineTo(584,oy+300);x.lineTo(610,oy+292);x.fill();
  x.fillStyle='rgb(180,60,60)';x.beginPath();x.moveTo(603,oy+278);x.lineTo(588,oy+262);x.lineTo(586,oy+292);x.closePath();x.fill();x.fillStyle='#111';x.beginPath();x.arc(628,oy+284,5,0,7);x.fill();
  x.font='italic 400 24px Bask';x.fillStyle='rgba(40,40,40,.7)';x.fillText('Lám. 14 — Adulto cebando al pollo en el nido.',80,oy+590);GUIDE=c}
function guideShot(g,t){const u=t-LT(9);tableBG(ins);buildGuide();const fy=lerp(GDH*.3,GDH*.66,ez(u,2.3,3.4)),s=lerp(1.08,1.24,ez(u,0,6));
  ins.save();insXf(ins,GDW/2,fy,W/2,H*.53,s,lerp(-.025,-.01,ez(u,0,6)));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(GUIDE,0,0);ins.shadowColor='transparent';
  {const pts=[];for(let i=0;i<=24;i++)pts.push([lerp(330,520,i/24),262+Math.sin(i*.9)*2]);penPath(ins,pts,seg01(u,1.2,1.9),PEN,5)}
  const oy=640;{const pts=[];for(let i=0;i<=20;i++){const t2=i/20;pts.push([lerp(580,598,t2)+Math.sin(t2*3)*14,lerp(oy+275,oy+262,t2)+Math.sin(t2*Math.PI)*-30])}penPath(ins,pts,seg01(u,3.3,3.9),PEN,6);penPath(ins,[[586,oy+240],[600,oy+262],[578,oy+272]],seg01(u,3.85,4.05),PEN,6)}
  {const pts=[];for(let i=0;i<=36;i++){const a=-1.3+i/36*6.8;pts.push([630+Math.cos(a)*(120+i*.4),oy+330+Math.sin(a)*(110+i*.3)])}penPath(ins,pts,seg01(u,4.1,4.9),PEN,6)}
  writeOn(ins,'la cría',700,oy+500,seg01(u,4.4,5.0),'700 46px Hand',PEN,1,721);
  stampTxt(ins,640,1330,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.75,sep:.05,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'GUÍA DE AVES'}}
