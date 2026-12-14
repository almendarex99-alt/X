// ================== INSERTOS (blanco y negro) ==================
// vet (ficción, sin rótulo): el informe del veterinario. real1 / real2 / brasil / mapa / calor (RECREACIÓN).
const INK23='rgba(26,26,30,.92)',PEN23='rgba(20,20,60,.9)';
const BW={sat:0,sep:0,soft:.8,con:1.12,noise:.1};
function bat2D(x,cx,cy,s,o){x.save();x.translate(cx,cy);x.scale(s*(o.flip?-1:1),-s);const P=vampPose(vamp(Object.assign({mode:'walk',t:0,ph:0},o.v||{})));drawPuppet(x,P,{L:o.L||1.15,ir:false,eyes:1,front:o.front||0,mouth:o.mouth||0,blood:o.blood||0});x.restore()}
// ---------- vet: el informe ----------
const VTW=900,VTH=1300;let VETS=null;
function buildVet(){if(VETS)return;const [c,x]=OFF(VTW,VTH);paperClip(x,VTW,VTH,'rgb(240,238,232)',811);x.textAlign='left';
  x.fillStyle='rgba(30,30,34,.9)';x.font='700 44px Bask';x.fillText('INFORME VETERINARIO',70,120);x.font='400 26px Bask';x.fillStyle='rgba(40,40,44,.7)';x.fillText('Visita a explotación ovina · Soria',70,162);x.fillRect(70,184,VTW-140,2);
  x.font='400 30px Bask';x.fillStyle='rgba(30,30,34,.9)';[['Especie:','ovino (oveja, 4 años)'],['Fecha:','21 / 11'],['Lesión:','dos cortes pequeños en el cuello,'],['','  de bordes limpios, poco profundos'],['Hallazgo:','hemorragia persistente;'],['','  la sangre no coagula'],['Diagnóstico:','—']].forEach(([a,b],i)=>{x.font='700 30px Bask';x.fillText(a,70,260+i*52);x.font='400 30px Bask';x.fillText(b,290,260+i*52)});
  // el boceto: el cuello de la oveja con los dos cortes
  x.strokeStyle='rgba(40,40,44,.85)';x.lineWidth=4;x.beginPath();x.moveTo(170,1120);x.bezierCurveTo(200,900,330,760,520,720);x.bezierCurveTo(620,700,700,730,740,800);x.bezierCurveTo(760,850,700,880,640,870);x.bezierCurveTo(560,860,520,900,500,980);x.lineTo(480,1120);x.stroke();
  x.lineWidth=2;for(let i=0;i<40;i++){const a=hash(i*3.1),px=lerp(220,560,a),py=lerp(1080,800,a)+(hash(i*2.2)-.5)*120;x.beginPath();x.arc(px,py,8+hash(i)*8,0,5);x.stroke()}
  x.fillStyle='rgba(20,20,22,.95)';[[452,868],[478,876]].forEach(([px,py])=>{x.beginPath();x.ellipse(px,py,10,4,.5,0,7);x.fill()});
  x.font='400 24px Bask';x.fillStyle='rgba(40,40,44,.75)';x.fillText('fig. 1 — cuello, lado izquierdo',170,1180);
  fakeText(x,70,640,VTW-140,2,40,821,false,'rgba(40,40,44,.35)');VETS=c}
function vetShot(g,t){const u=t-LT(2);tableBG(ins);buildVet();const fy=lerp(VTH*.36,VTH*.6,ez(u,3.4,4.6)),s=lerp(1.12,1.32,ez(u,0,6));
  ins.save();insXf(ins,VTW/2,fy,W/2,H*.52,s,lerp(.03,.015,ez(u,0,6)));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(VETS,0,0);ins.shadowColor='transparent';
  {const pts=[];for(let i=0;i<=20;i++)pts.push([290+i*24,374+Math.sin(i*.9)*2]);penPath(ins,pts,seg01(u,1.15,2.1),PEN23,5)}
  {const pts=[];for(let i=0;i<=40;i++){const a=-1.2+i/40*6.9;pts.push([475+Math.cos(a)*(215+i*.7),510+Math.sin(a)*(40+i*.2)])}penPath(ins,pts,seg01(u,2.68,3.6),PEN23,5)}
  {const pts=[];for(let i=0;i<=28;i++){const a=i/28*6.5;pts.push([465+Math.cos(a)*(52+i*.5),872+Math.sin(a)*(34+i*.3)])}penPath(ins,pts,seg01(u,1.5,2.3),PEN23,4)}
  writeOn(ins,'¿?',600,920,seg01(u,3.7,4.3),'700 60px Hand',PEN23,1,831);
  ins.restore();lamp(ins);vhsPass(g,INS,t,BW);SHOT={kind:'none'}}
// ---------- real1: la lámina del vampiro ----------
const P1W=900,P1H=1500;let PL1=null;
function buildPlate1(){if(PL1)return;const [c,x]=OFF(P1W,P1H);paperClip(x,P1W,P1H,'rgb(236,232,222)',911);x.textAlign='left';
  x.fillStyle='rgba(30,30,30,.92)';x.font='700 46px Bask';x.fillText('MURCIÉLAGO VAMPIRO',70,118);x.font='italic 400 30px Bask';x.fillStyle='rgba(40,40,40,.75)';x.fillText('Desmodus rotundus',70,160);x.fillRect(70,184,P1W-140,2);
  x.font='400 27px Bask';x.fillStyle='rgba(30,30,30,.88)';['Se alimenta solo de sangre. Caza de noche,','con el animal dormido. Se acerca por el suelo:','camina sobre las muñecas y las patas.'].forEach((l,i)=>x.fillText(l,70,238+i*42));
  x.strokeStyle='rgba(40,40,40,.5)';x.lineWidth=2;x.strokeRect(70,400,P1W-140,480);x.strokeRect(70,910,(P1W-160)/2,420);x.strokeRect(90+(P1W-160)/2,910,(P1W-160)/2,420);
  x.font='italic 400 24px Bask';x.fillStyle='rgba(40,40,40,.75)';x.fillText('fig. 1 — se acerca andando',90,866);x.fillText('fig. 2 — un corte pequeño',90,1312);x.fillText('fig. 3 — lame la sangre',110+(P1W-160)/2,1312);PL1=c}
function plate1Shot(g,t){const u=t-LT(3);tableBG(ins);buildPlate1();const fy=lerp(P1H*.3,P1H*.68,ez(u,4.6,5.6)),s=lerp(1.08,1.2,ez(u,0,8));
  ins.save();insXf(ins,P1W/2,fy,W/2,H*.52,s,lerp(-.025,-.01,ez(u,0,8)));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(PL1,0,0);ins.shadowColor='transparent';
  // fig. 1: el vampiro andando (aparece con «se acerca andando») y sus huellas
  const k1=ez(u,3.3,3.8);if(k1>0){ins.save();ins.globalAlpha=k1;ins.beginPath();ins.rect(72,402,P1W-144,476);ins.clip();const wx=lerp(260,560,seg01(u,3.3,8));bat2D(ins,wx,790,300,{v:{ph:u*7,t:u},L:1.2});
    ins.fillStyle='rgba(40,40,40,.45)';for(let i=0;i<8;i++){const px=wx-120-i*46;if(px<90)break;ins.beginPath();ins.ellipse(px,800+(i%2)*12,8,4,0,0,7);ins.fill()}ins.restore()}
  // fig. 2: la piel con el corte y la gota que sale
  const k2=ez(u,5.3,5.8);if(k2>0){ins.save();ins.globalAlpha=k2;const ox=90,oy=930,w=(P1W-160)/2-40;ins.fillStyle='rgba(170,165,158,1)';ins.fillRect(ox,oy+180,w,190);ins.strokeStyle='rgba(40,40,40,.8)';ins.lineWidth=3;ins.beginPath();ins.moveTo(ox,oy+180);ins.lineTo(ox+w/2-26,oy+180);ins.lineTo(ox+w/2,oy+222);ins.lineTo(ox+w/2+26,oy+180);ins.lineTo(ox+w,oy+180);ins.stroke();
    const d=seg01(u,5.6,7.4);ins.fillStyle='rgba(25,22,22,.95)';ins.beginPath();ins.moveTo(ox+w/2-14,oy+190);ins.quadraticCurveTo(ox+w/2,oy+200-90*d,ox+w/2+14,oy+190);ins.closePath();ins.fill();ins.beginPath();ins.arc(ox+w/2,oy+180-60*d,10+16*d,0,7);ins.fill();
    ins.strokeStyle='rgba(40,40,40,.8)';ins.lineWidth=3;ins.beginPath();ins.moveTo(ox+w/2+70,oy+60);ins.lineTo(ox+w/2+14,oy+168);ins.stroke();ins.font='400 24px Bask';ins.fillStyle='rgba(30,30,30,.9)';ins.fillText('incisivos',ox+w/2+20,oy+52);ins.restore()}
  // fig. 3: la lengua lamiendo
  const k3=ez(u,6.1,6.6);if(k3>0){ins.save();ins.globalAlpha=k3;const ox=110+(P1W-160)/2,oy=930,w=(P1W-160)/2-40;ins.fillStyle='rgba(170,165,158,1)';ins.fillRect(ox,oy+250,w,120);ins.fillStyle='rgba(25,22,22,.9)';ins.beginPath();ins.ellipse(ox+w/2,oy+250,60,14,0,0,7);ins.fill();
    const lk=Math.sin(u*9)*.5+.5;ins.fillStyle='rgba(120,116,112,1)';ins.strokeStyle='rgba(40,40,40,.85)';ins.lineWidth=3;ins.beginPath();ins.moveTo(ox+w/2-40,oy+70);ins.quadraticCurveTo(ox+w/2-30,oy+190+20*lk,ox+w/2,oy+236+10*lk);ins.quadraticCurveTo(ox+w/2+30,oy+190+20*lk,ox+w/2+40,oy+70);ins.closePath();ins.fill();ins.stroke();
    ins.beginPath();ins.moveTo(ox+w/2,oy+90);ins.lineTo(ox+w/2,oy+220+10*lk);ins.stroke();ins.restore()}
  stampTxt(ins,640,1420,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,BW);SHOT={kind:'ins',label:'RECREACIÓN',sub:'DESMODUS ROTUNDUS'}}
// ---------- real2: la saliva y las noches ----------
const P2W=900,P2H=1400;let PL2=null;
function buildPlate2(){if(PL2)return;const [c,x]=OFF(P2W,P2H);paperClip(x,P2W,P2H,'rgb(236,232,222)',921);x.textAlign='left';
  x.fillStyle='rgba(30,30,30,.92)';x.font='700 46px Bask';x.fillText('LA SALIVA',70,118);x.fillStyle='rgba(40,40,40,.4)';x.fillRect(70,142,P2W-140,2);
  x.font='400 28px Bask';x.fillStyle='rgba(30,30,30,.9)';['Lleva un anticoagulante (la draculina):','la sangre de la herida no coagula','y sigue saliendo durante horas.'].forEach((l,i)=>x.fillText(l,70,208+i*44));
  x.strokeStyle='rgba(40,40,40,.5)';x.lineWidth=2;x.strokeRect(70,360,P2W-140,470);x.font='700 34px Bask';x.fillStyle='rgba(30,30,30,.9)';x.fillText('VUELVE A LA MISMA VÍCTIMA',70,906);
  x.font='italic 400 24px Bask';x.fillStyle='rgba(40,40,40,.75)';x.fillText('fig. 4 — la herida, horas después',90,812);
  ['NOCHE 1','NOCHE 2','NOCHE 3'].forEach((n,i)=>{const cx=180+i*270;x.strokeStyle='rgba(40,40,40,.6)';x.strokeRect(cx-115,950,230,330);x.font='700 26px Bask';x.fillStyle='rgba(30,30,30,.85)';x.textAlign='center';x.fillText(n,cx,1320);x.textAlign='left';
    x.fillStyle='rgba(60,60,60,.8)';x.beginPath();x.arc(cx+60,1000,22,0,7);x.fill();x.fillStyle='rgb(236,232,222)';x.beginPath();x.arc(cx+70,994,20,0,7);x.fill();
    x.fillStyle='rgba(200,196,188,1)';x.strokeStyle='rgba(40,40,40,.8)';x.lineWidth=3;x.beginPath();x.ellipse(cx,1170,80,46,0,0,7);x.fill();x.stroke();x.beginPath();x.ellipse(cx-86,1150,26,20,-.3,0,7);x.fill();x.stroke();
    x.fillStyle='rgba(25,22,22,.9)';x.beginPath();x.arc(cx-66,1162,7,0,7);x.fill()});PL2=c}
function plate2Shot(g,t){const u=t-LT(4);tableBG(ins);buildPlate2();const fy=lerp(P2H*.32,P2H*.72,ez(u,4.9,5.7)),s=lerp(1.1,1.2,ez(u,0,8));
  ins.save();insXf(ins,P2W/2,fy,W/2,H*.52,s,lerp(.02,.008,ez(u,0,8)));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(PL2,0,0);ins.shadowColor='transparent';
  // la herida que no deja de sangrar, y un reloj que corre
  {const ox=120,oy=420;ins.fillStyle='rgba(176,170,162,1)';ins.fillRect(ox,oy+120,440,260);ins.fillStyle='rgba(22,20,20,.95)';ins.beginPath();ins.ellipse(ox+220,oy+120,46,12,0,0,7);ins.fill();
    const fl=clamp(u/3.2);ins.beginPath();ins.moveTo(ox+200,oy+124);ins.quadraticCurveTo(ox+190,oy+124+200*fl,ox+214,oy+130+250*fl);ins.lineTo(ox+232,oy+130+250*fl);ins.quadraticCurveTo(ox+246,oy+124+180*fl,ox+240,oy+124);ins.fill();
    for(let i=0;i<5;i++){const ph=(u*.9+i*.2)%1;ins.beginPath();ins.ellipse(ox+222,oy+140+ph*260*fl,9,13,0,0,7);ins.fill()}
    ins.fillStyle='rgba(22,20,20,.85)';ins.beginPath();ins.ellipse(ox+222,oy+386,40+90*fl,10+8*fl,0,0,7);ins.fill();
    const cx=ox+600,cy=oy+190;ins.strokeStyle='rgba(30,30,30,.9)';ins.lineWidth=5;ins.beginPath();ins.arc(cx,cy,92,0,7);ins.stroke();for(let i=0;i<12;i++){const a=i/12*TAU;ins.beginPath();ins.moveTo(cx+Math.cos(a)*78,cy+Math.sin(a)*78);ins.lineTo(cx+Math.cos(a)*90,cy+Math.sin(a)*90);ins.stroke()}
    const ah=-Math.PI/2+u*2.1;ins.lineWidth=6;ins.beginPath();ins.moveTo(cx,cy);ins.lineTo(cx+Math.cos(ah)*72,cy+Math.sin(ah)*72);ins.stroke();ins.beginPath();ins.moveTo(cx,cy);ins.lineTo(cx+Math.cos(ah/12-1)*48,cy+Math.sin(ah/12-1)*48);ins.stroke();
    ins.font='700 30px Bask';ins.fillStyle='rgba(30,30,30,.9)';ins.textAlign='center';ins.fillText('+'+Math.min(6,Math.floor(u*1.4))+' h',cx,cy+140);ins.textAlign='left'}
  // las noches: una marca por noche, la misma oveja
  [5.67,6.15,6.6].forEach((tt,i)=>{const k=seg01(u,tt,tt+.35);if(k<=0)return;const cx=180+i*270;penPath(ins,[[cx-96,1084],[cx-60,1120],[cx+20,1020]],k,PEN23,8);if(k>.6){ins.fillStyle='rgba(22,20,20,.9)';ins.beginPath();ins.ellipse(cx-92,1176,10,6,0,0,7);ins.fill();ins.fillRect(cx-96,1176,7,20+i*12)}});
  stampTxt(ins,640,1350,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,BW);SHOT={kind:'ins',label:'RECREACIÓN',sub:'LA SALIVA'}}
// ---------- brasil: el recorte de prensa ----------
const NW23=760,NH23=1300;let NWS23=null;
function buildNews23(){if(NWS23)return;const [c,x]=OFF(NW23,NH23);paperClip(x,NW23,NH23,'rgb(232,230,224)',931);x.textAlign='center';
  x.fillStyle='rgba(30,30,30,.55)';x.font='400 22px Bask';x.fillText('INTERNACIONAL  ·  2005',NW23/2,70);x.fillRect(50,88,NW23-100,2);
  x.fillStyle='rgba(20,20,20,.95)';x.font='700 70px Bask';['MURCIÉLAGOS','VAMPIRO MUERDEN','A 57 VECINOS'].forEach((l,i)=>{x.font=`700 ${i==1?60:70}px Bask`;x.fillText(l,NW23/2,180+i*84)});
  x.font='italic 400 30px Bask';x.fillStyle='rgba(30,30,30,.85)';['Un pueblo del norte de Brasil, sin luz','eléctrica: 57 mordidos en mes y medio.','16 murieron de rabia.'].forEach((l,i)=>x.fillText(l,NW23/2,470+i*42));
  // la foto: casas bajas de noche, sin una luz
  const py=620;x.fillStyle='rgb(40,40,40)';x.fillRect(50,py,NW23-100,330);x.fillStyle='rgb(22,22,22)';for(let i=0;i<5;i++){const hx=70+i*130,hh=90+hash(i*3)*50;x.fillRect(hx,py+330-hh,110,hh);x.beginPath();x.moveTo(hx-10,py+330-hh);x.lineTo(hx+55,py+290-hh);x.lineTo(hx+120,py+330-hh);x.fill()}
  for(let i=0;i<900;i++){x.fillStyle=`rgba(255,255,255,${hash(i*1.3)*.12})`;x.fillRect(50+hash(i*2.1)*(NW23-100),py+hash(i*3.7)*330,2,2)}
  x.font='italic 400 20px Bask';x.fillStyle='rgba(30,30,30,.7)';x.fillText('El pueblo llevaba semanas sin electricidad.',NW23/2,py+366);
  x.textAlign='left';fakeText(x,50,py+410,(NW23-130)/2,9,34,941,true,'rgba(40,40,40,.55)');fakeText(x,50+(NW23-70)/2,py+410,(NW23-130)/2,9,34,951,false,'rgba(40,40,40,.55)');NWS23=c}
function newsShot(g,t){const u=t-LT(5);tableBG(ins);buildNews23();const fy=NH23*.3+lerp(0,60,ez(u,5.6,7)),s=lerp(1.12,1.24,ez(u,0,7));
  ins.save();insXf(ins,NW23/2,fy,W/2,H*.5,s,lerp(-.04,-.025,ez(u,0,7)));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NWS23,0,0);ins.shadowColor='transparent';
  {const pts=[];for(let i=0;i<=40;i++){const a=-1.2+i/40*6.9;pts.push([270+Math.cos(a)*(64+i*.4),326+Math.sin(a)*(46+i*.2)])}penPath(ins,pts,seg01(u,4.61,5.35),PEN23,6)}
  {const pts=[];for(let i=0;i<=24;i++)pts.push([180+i*17,560+Math.sin(i*.8)*2]);penPath(ins,pts,seg01(u,5.6,6.4),PEN23,5)}
  stampTxt(ins,540,1180,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,BW);SHOT={kind:'ins',label:'RECREACIÓN',sub:'BRASIL · 2005'}}
// ---------- mapa: dónde viven ----------
const MPW=900,MPH=1400;let MAP23=null;
const AMER=[[-165,63],[-157,71],[-141,70],[-125,70],[-110,72],[-95,72],[-80,70],[-65,62],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25.5],[-81.5,30],[-84,30],[-89,30],[-94,29.5],[-97,26],[-97.5,22],[-96,19],[-94,18.5],[-91,19],[-90,21],[-87,21.5],[-88,16],[-84,15.5],[-83,11],[-79,9],[-77,8],[-72,12],[-64,11],[-60,8],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-35],[-57,-38],[-62,-39],[-65,-42],[-66,-47],[-68,-51],[-69,-55],[-72,-54],[-75,-50],[-74,-42],[-73,-37],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,-2],[-80,1],[-78,2],[-77,4],[-78,7],[-80,8],[-83,8],[-86,11],[-88,13],[-92,14.5],[-95,16],[-100,17],[-105,20],[-106,23],[-110,24],[-112,29],[-114,31],[-117,32],[-121,35],[-124,40],[-124,46],[-125,49],[-130,54],[-135,58],[-140,60],[-150,61],[-155,58],[-162,58],[-165,60]];
const IBER=[[-9,43],[-8,43.7],[-2,43.4],[3,42.4],[3,41.8],[.5,40.5],[0,39],[-.5,38.5],[-2,36.8],[-5.5,36],[-6.5,37],[-7.5,37.2],[-8.9,37],[-8.8,38.7],[-9.5,39],[-8.7,41],[-9,43]];
const mpA=(lo,la)=>[60+(lo+170)*5.4,330+(75-la)*7.2],mpE=(lo,la)=>[640+(lo+10)*14,250+(44.5-la)*17];
function buildMap23(){if(MAP23)return;const [c,x]=OFF(MPW,MPH);paperClip(x,MPW,MPH,'rgb(236,234,228)',961);x.textAlign='left';
  x.fillStyle='rgba(30,30,30,.92)';x.font='700 40px Bask';x.fillText('DÓNDE VIVEN',70,110);x.font='400 25px Bask';x.fillStyle='rgba(40,40,40,.8)';x.fillText('Las tres especies de vampiro: solo en América,',70,152);x.fillText('del norte de México a Argentina, Chile y Uruguay.',70,186);
  const poly=(P,f)=>{x.beginPath();P.forEach((p,i)=>{const q=f(...p);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath()};
  x.fillStyle='rgb(214,212,206)';x.strokeStyle='rgba(40,40,40,.85)';x.lineWidth=3;poly(AMER,mpA);x.fill();x.stroke();
  x.save();poly(AMER,mpA);x.clip();const y0=mpA(0,28)[1],y1=mpA(0,-33)[1];x.fillStyle='rgba(40,40,40,.62)';x.fillRect(0,y0,MPW,y1-y0);x.strokeStyle='rgba(20,20,20,.5)';x.lineWidth=3;for(let i=-40;i<60;i++){x.beginPath();x.moveTo(i*22,y0);x.lineTo(i*22+(y1-y0)*.6,y1);x.stroke()}x.restore();
  // el recuadro de España
  x.fillStyle='rgb(236,234,228)';x.strokeStyle='rgba(40,40,40,.7)';x.lineWidth=2;x.fillRect(560,200,300,260);x.strokeRect(560,200,300,260);x.fillStyle='rgb(214,212,206)';x.lineWidth=3;poly(IBER,mpE);x.fill();x.stroke();
  x.font='700 22px Bask';x.fillStyle='rgba(30,30,30,.85)';x.fillText('ESPAÑA',580,440);
  x.fillStyle='rgba(40,40,40,.62)';x.fillRect(80,1240,40,30);x.font='400 24px Bask';x.fillStyle='rgba(30,30,30,.85)';x.fillText('zona donde viven los vampiros',136,1264);MAP23=c}
function mapShot(g,t){const u=t-LT(6);tableBG(ins);buildMap23();const fz=ez(u,2.0,2.7),fx=lerp(MPW/2,700,fz),fy=lerp(MPH*.48,330,fz),s=lerp(1.08,2.3,fz);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(.02,0,fz));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(MAP23,0,0);ins.shadowColor='transparent';
  const so=mpE(-2.47,41.76),k=seg01(u,2.35,2.9);if(k>0){ins.fillStyle=PEN23;ins.beginPath();ins.arc(so[0],so[1],6,0,7);ins.fill();const pts=[];for(let i=0;i<=30;i++){const a=i/30*6.6;pts.push([so[0]+Math.cos(a)*(22+i*.2),so[1]+Math.sin(a)*(18+i*.1)])}penPath(ins,pts,k,PEN23,3);
    writeOn(ins,'Soria',so[0]+30,so[1]-14,seg01(u,2.6,3.15),'700 30px Hand',PEN23,1,971)}
  stampTxt(ins,640,1330,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,BW);SHOT={kind:'ins',label:'RECREACIÓN',sub:'DISTRIBUCIÓN'}}
// ---------- calor: la nariz que ve el calor ----------
const P3W=900,P3H=1300;let PL3=null;
function buildPlate3(){if(PL3)return;const [c,x]=OFF(P3W,P3H);paperClip(x,P3W,P3H,'rgb(236,232,222)',981);x.textAlign='left';
  x.fillStyle='rgba(30,30,30,.92)';x.font='700 44px Bask';x.fillText('LA NARIZ',70,116);x.fillStyle='rgba(40,40,40,.4)';x.fillRect(70,140,P3W-140,2);
  x.font='400 27px Bask';x.fillStyle='rgba(30,30,30,.9)';['Alrededor de la nariz tiene unos sensores','que notan el calor (se activan hacia los 30 °C).','Así encuentra la sangre caliente a oscuras.'].forEach((l,i)=>x.fillText(l,70,200+i*42));PL3=c}
function plate3Shot(g,t){const u=t-LT(11);tableBG(ins);buildPlate3();const s=lerp(1.05,1.16,ez(u,0,3));
  ins.save();insXf(ins,P3W/2,P3H*.5,W/2,H*.52,s,-.015);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(PL3,0,0);ins.shadowColor='transparent';
  ins.save();ins.translate(450,760);ins.scale(1900,-1900);const L=1.25,c=(k,a=1)=>{const q=clamp(k*L*255,0,255)|0;return a<1?`rgba(${q},${q},${q},${a})`:`rgb(${q},${q},${q})`};faceFront(ins,c,{ir:false,eyes:1,mouth:0,blood:0});ins.restore();
  const k=seg01(u,.6,1.4);if(k>0){[[-1,1],[1,1]].forEach(([sd],i)=>{const pts=[];for(let j=0;j<=24;j++){const a=j/24*6.5;pts.push([450+sd*30+Math.cos(a)*(54+j*.4),795+Math.sin(a)*(44+j*.3)])}penPath(ins,pts,k,PEN23,4)});
    ins.strokeStyle='rgba(30,30,30,.8)';ins.lineWidth=3;for(let i=0;i<3;i++){const r=k*(60+i*40);ins.beginPath();ins.arc(450,1150,r,Math.PI*1.2,Math.PI*1.8);ins.stroke()}
    writeOn(ins,'≈ 30 °C',560,1080,seg01(u,1.0,1.8),'700 44px Hand',PEN23,1,991)}
  stampTxt(ins,640,1240,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,BW);SHOT={kind:'ins',label:'RECREACIÓN',sub:'EL CALOR'}}
