// ================== INSERTOS ==================
// real1/real2 (RECREACIÓN): el parte de los tres médicos (sin nombre: tapado) y el diagrama del cuerpo con la Y pintada.
// tape (ficción): la cinta de la CAM 1 guardada 22 años.
const CRW=900,CRH=1300;let CERT=null;
function buildCert(){if(CERT)return;const [c,x]=OFF(CRW,CRH);paperClip(x,CRW,CRH,'rgb(234,232,224)',171);x.textAlign='left';
  x.fillStyle='rgba(30,30,30,.85)';x.font='700 32px Inter';x.fillText('PARTE DE DEFUNCIÓN',70,95);x.font='24px Inter';x.fillStyle='rgba(40,40,40,.7)';x.fillText('Centro penitenciario · Asturias',70,132);
  x.fillStyle='rgba(30,30,30,.5)';x.fillRect(70,152,CRW-140,3);
  x.font='26px Inter';x.fillStyle='rgba(30,30,30,.8)';x.fillText('Interno:',70,205);x.fillStyle='rgb(20,20,20)';x.fillRect(190,182,330,30);x.fillStyle='rgba(30,30,30,.8)';x.fillText('Edad:',560,205);x.fillText('Fecha:',70,250);
  ['Médico del centro (1)','Médico del centro (2)','Médico forense'].forEach((s,i)=>{const y=300+i*270;x.strokeStyle='rgba(40,40,40,.45)';x.lineWidth=2;x.strokeRect(70,y,CRW-140,230);x.fillStyle='rgba(30,30,30,.8)';x.font='700 24px Inter';x.fillText(s,90,y+40);
    x.font='22px Inter';x.fillStyle='rgba(40,40,40,.7)';x.fillText('Constantes vitales:',90,y+85);x.fillText('Diagnóstico:',90,y+130);x.fillText('Firma:',90,y+190);fakeText(x,330,y+80,380,1,40,181+i,null,'rgba(40,40,40,.25)')});
  fakeText(x,70,1150,CRW-140,2,40,191,null,'rgba(40,40,40,.35)');CERT=c}
const sig=(x,X,Y,k,seed,col)=>{const pts=[];for(let i=0;i<=40;i++){const f=i/40;pts.push([X+f*230,Y+Math.sin(f*17+seed)*16*(1-f*.4)+(hash(seed+i)-.5)*8-f*14])}penPath(x,pts,k,col,3.5)};
function certShot(g,t){const u=t-LT(1);tableBG(ins);buildCert();const k=ez(u,0,6.8);const s=lerp(1.05,1.3,k);
  ins.save();insXf(ins,CRW/2,lerp(CRH*.42,CRH*.58,k),W/2,H*.56,s,lerp(-.025,-.008,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(CERT,0,0);ins.shadowColor='transparent';
  const pen='rgba(20,20,70,.92)';writeOn(ins,'29',650,207,seg01(u,.9,1.3),'700 46px Hand',pen,1,301);writeOn(ins,'7 · 1 · 2018',170,252,seg01(u,1.1,2.2),'700 44px Hand',pen,1,303);
  [0,1,2].forEach(i=>{const y=300+i*270,a=3.0+i*.9;writeOn(ins,'sin pulso',330,y+90,seg01(u,a-.55,a-.15),'700 40px Hand',pen,1,311+i);writeOn(ins,'FALLECIDO',270,y+138,seg01(u,a-.3,a+.1),'700 50px Hand','rgba(150,20,20,.92)',1.2,321+i);sig(ins,200,y+190,seg01(u,a,a+.5),i*7+3,pen)});
  const kc=seg01(u,5.6,6.2);if(kc>0){ins.strokeStyle='rgba(170,30,30,.9)';ins.lineWidth=5;ins.beginPath();for(let i=0;i<=60*kc;i++){const a=-1.6+i/60*6.6;ins.lineTo(700+Math.cos(a)*120,710+Math.sin(a)*430)}ins.stroke()}
  stampTxt(ins,640,1215,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.6,sep:.06,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'ASTURIAS · 7 DE ENERO DE 2018'}}
// ---------- el diagrama del cuerpo: la Y ----------
const DGW=900,DGH=1360;let DIAG=null;
const BODYO=[[450,190,'c',62],[0]];
function buildDiag(){if(DIAG)return;const [c,x]=OFF(DGW,DGH);paperClip(x,DGW,DGH,'rgb(236,236,230)',201);x.textAlign='left';x.fillStyle='rgba(30,30,30,.8)';x.font='700 30px Inter';x.fillText('DIAGRAMA CORPORAL',70,90);x.fillStyle='rgba(30,30,30,.5)';x.fillRect(70,108,DGW-140,3);
  // la silueta de frente (impresa)
  x.strokeStyle='rgba(40,40,40,.75)';x.lineWidth=3;x.lineJoin='round';x.beginPath();x.arc(450,230,60,0,7);x.stroke();
  x.beginPath();x.moveTo(425,288);x.lineTo(425,318);x.lineTo(330,345);x.quadraticCurveTo(300,355,295,400);x.lineTo(270,640);x.lineTo(258,760);x.lineTo(290,765);x.lineTo(310,650);x.lineTo(335,470);x.lineTo(345,640);x.quadraticCurveTo(330,720,345,790);
  x.lineTo(360,1180);x.lineTo(430,1180);x.lineTo(440,820);x.lineTo(450,800);x.lineTo(460,820);x.lineTo(470,1180);x.lineTo(540,1180);x.lineTo(555,790);x.quadraticCurveTo(570,720,555,640);x.lineTo(565,470);x.lineTo(590,650);x.lineTo(610,765);x.lineTo(642,760);x.lineTo(630,640);x.lineTo(605,400);x.quadraticCurveTo(600,355,570,345);x.lineTo(475,318);x.lineTo(475,288);x.stroke();
  x.fillStyle='rgba(40,40,40,.6)';x.font='22px Inter';x.fillText('D',250,380);x.fillText('I',640,380);fakeText(x,70,1250,DGW-140,2,40,211,null,'rgba(40,40,40,.3)');DIAG=c}
function diagShot(g,t){const u=t-LT(2);tableBG(ins);buildDiag();const k=ez(u,0,6.5);const s=lerp(1.0,1.18,k);
  ins.save();insXf(ins,DGW/2,lerp(DGH*.5,DGH*.42,k),W/2,H*.56,s,lerp(.02,.004,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(DIAG,0,0);ins.shadowColor='transparent';
  const mk='rgba(110,50,170,.95)';penPath(ins,[[340,360],[380,420],[425,465],[450,478]],seg01(u,2.5,3.2),mk,9);penPath(ins,[[560,360],[520,420],[475,465],[450,478]],seg01(u,3.2,3.9),mk,9);penPath(ins,[[450,478],[450,600],[452,690],[462,705],[452,720],[450,790]],seg01(u,3.9,4.7),mk,9);
  const pen='rgba(20,20,70,.92)';writeOn(ins,'despertó',600,560,seg01(u,.5,1.2),'700 48px Hand',pen,1.2,401);writeOn(ins,'en la bolsa',600,615,seg01(u,1.1,2.1),'700 48px Hand',pen,1.2,403);
  writeOn(ins,'ya tenía',75,560,seg01(u,4.6,5.2),'700 52px Hand','rgba(160,20,20,.92)',1.2,405);writeOn(ins,'las marcas',75,620,seg01(u,5.0,5.7),'700 52px Hand','rgba(160,20,20,.92)',1.2,407);
  const ka=seg01(u,5.5,5.9);if(ka>0)penPath(ins,[[250,640],[330,560],[395,500]],ka,'rgba(160,20,20,.92)',5);
  stampTxt(ins,640,1290,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.65,sep:.06,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'OVIEDO · 7 DE ENERO DE 2018'}}
// ---------- la cinta ----------
let TAPEC=null;
function buildTape(){if(TAPEC)return;const [c,x]=OFF(760,430);x.fillStyle='rgb(22,22,24)';x.fillRect(0,0,760,430);x.fillStyle='rgb(34,34,38)';x.fillRect(14,14,732,402);
  // las ventanas de los carretes
  x.fillStyle='rgb(10,10,12)';x.fillRect(150,250,460,110);x.fillStyle='rgb(60,50,40)';[[260,305],[500,305]].forEach(([a,b],i)=>{x.beginPath();x.arc(a,b,i?36:50,0,7);x.fill()});x.fillStyle='rgba(255,255,255,.08)';x.fillRect(150,250,460,18);
  // la etiqueta escrita a mano
  x.fillStyle='rgb(232,228,210)';x.fillRect(110,40,540,170);x.strokeStyle='rgba(90,120,160,.5)';x.lineWidth=2;for(let y=90;y<200;y+=36){x.beginPath();x.moveTo(120,y);x.lineTo(640,y);x.stroke()}
  x.fillStyle='rgba(20,20,60,.92)';x.font='700 54px Hand';x.textAlign='left';x.fillText('CAM 1 · 13-11-04',140,110);x.fillStyle='rgba(170,20,20,.92)';x.font='700 62px Hand';x.fillText('NO BORRAR',200,185);
  for(let i=0;i<300;i++){x.fillStyle=`rgba(200,190,170,${.05+.08*hash(i*3.1)})`;x.fillRect(hash(i)*760,hash(i*1.7)*430,1+hash(i*2.2)*3,1+hash(i*4.4)*2)}TAPEC=c}
function tapeShot(g,t){const u=t-LT(11);tableBG(ins);buildTape();const k=ez(u,0,4.2);ins.save();insXf(ins,380,215,W/2,H*.56,lerp(1.1,1.4,k),lerp(-.08,-.03,k));ins.shadowColor='rgba(0,0,0,.8)';ins.shadowBlur=50;ins.shadowOffsetY=18;ins.drawImage(TAPEC,0,0);ins.restore();
  lamp(ins);vhsPass(g,INS,t,{sat:.6,sep:.1,soft:.9,con:1.12,vig:.7});SHOT={kind:'ins',label:'LA CINTA',sub:'GUARDADA 22 AÑOS'}}
