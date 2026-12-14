// ================== INSERTOS (RECREACIÓN): láminas de entomología y un mapa, grabados con el móvil ==================
// real1: la mosca y los huevos · real2: la larva y el nombre · real3: el ciclo · real4: el mapa (1966 → 2026)
const PW25=900,PH25=1300,SR25=2,PEN25='rgba(22,30,96,.92)',RED25='rgba(176,22,26,.9)',INK25='rgb(40,32,26)';
const PL25={sat:.82,sep:.08,soft:.75,con:1.08,noise:.1,vig:.58};
const SH25={};
function sheet25(key,seed,fn){if(SH25[key])return SH25[key];const [c,x]=OFF(PW25*SR25,PH25*SR25);x.scale(SR25,SR25);x.save();paperClip(x,PW25,PH25,'rgb(234,226,204)',seed);fn(x);
  // grano y manchas del papel por encima de la tinta
  for(let i=0;i<2400;i++){x.fillStyle=`rgba(${hash(i)>.5?255:90},${hash(i)>.5?250:70},${hash(i)>.5?236:40},${.03+.05*hash(i*3.1)})`;x.fillRect(hash(seed+i*1.7)*PW25,hash(seed+i*2.9)*PH25,1.2,1.2)}
  x.restore();SH25[key]=c;return c}
function pTxt(x,t,X,Y,font,col,al='left'){x.font=font;x.fillStyle=col||INK25;x.textAlign=al;x.fillText(t,X,Y)}
function pHead(x,lam,tit,sub){x.strokeStyle=INK25;x.lineWidth=1.4;x.strokeRect(40,40,PW25-80,PH25-80);x.lineWidth=.7;x.strokeRect(48,48,PW25-96,PH25-96);
  pTxt(x,lam,PW25/2,96,'600 20px EBG',INK25,'center');pTxt(x,tit,PW25/2,140,'italic 600 38px EBG',INK25,'center');if(sub)pTxt(x,sub,PW25/2,174,'400 21px EBG','rgba(40,32,26,.8)','center');
  x.lineWidth=.8;x.beginPath();x.moveTo(300,192);x.lineTo(600,192);x.stroke()}
function scaleBar(x,X,Y,w,lab){x.strokeStyle=INK25;x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+w,Y);x.moveTo(X,Y-6);x.lineTo(X,Y+6);x.moveTo(X+w,Y-6);x.lineTo(X+w,Y+6);x.stroke();pTxt(x,lab,X+w/2,Y+26,'400 18px EBG',INK25,'center')}
function leader(x,a,b,lab,al){x.strokeStyle='rgba(40,32,26,.75)';x.lineWidth=1;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.fillStyle=INK25;x.beginPath();x.arc(a[0],a[1],2.2,0,TAU);x.fill();pTxt(x,lab,b[0]+(al==='right'?-6:6),b[1]+6,'italic 400 19px EBG',INK25,al||'left')}
// lámina coloreada: tinta + acuarela (se pinta lo de color con poca opacidad y se repasa con contorno)
function inkify(x,fn,w,h){const [c,y]=OFF(w,h);fn(y);x.save();x.filter='saturate(.78) contrast(.95) sepia(.12)';x.drawImage(c,0,0);x.restore()}
function arrowHead(x,X,Y,a,s,col,lw){x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(X-Math.cos(a-.5)*s,Y-Math.sin(a-.5)*s);x.lineTo(X,Y);x.lineTo(X-Math.cos(a+.5)*s,Y-Math.sin(a+.5)*s);x.stroke()}
function arrowPath(x,pts,k,col,lw,hs=22){penPath(x,pts,k,col,lw);if(k>=.98){const n=pts.length,a=Math.atan2(pts[n-1][1]-pts[n-2][1],pts[n-1][0]-pts[n-2][0]);arrowHead(x,pts[n-1][0],pts[n-1][1],a,hs,col,lw)}}
function loop25(cx,cy,rx,ry,turn=1.12,seed=1){const p=[];for(let i=0;i<=60;i++){const a=-2.2+i/60*TAU*turn,r=1+(i/60)*.08+(hash(seed+i)-.5)*.02;p.push([cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r])}return p}
function under25(X0,X1,Y,seed){const p=[];for(let i=0;i<=12;i++)p.push([lerp(X0,X1,i/12),Y+(hash(seed+i)-.5)*4+Math.sin(i*.7)*2]);return p}
function kf25(u,K){if(u<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=ez(u,a[0],b[0]);return a.slice(1).map((v,j)=>lerp(v,b[j+1],k))}return K[K.length-1].slice(1)}
function sheetShot25(g,t,S,u,K,pen,sub,stampAt=[668,1210]){tableBG(ins);const c=kf25(u,K),j=[Math.sin(u*1.3)*3+Math.sin(u*2.9)*1.5,Math.sin(u*1.1+1)*3];
  ins.save();insXf(ins,c[0]+j[0],c[1]+j[1],W/2,H*.53,c[2]*(1+u*.006),c[3]||0);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(S,0,0,PW25,PH25);ins.shadowColor='transparent';
  pen(ins,u);stampTxt(ins,stampAt[0],stampAt[1],.85*ez(u,.25,.55),'RECREACIÓN',-.1,290);ins.restore();lamp(ins);vhsPass(g,INS,t,PL25);SHOT={kind:'ins',label:'RECREACIÓN',sub}}
const HF25='700 50px Hand';
// ---------- LÁMINA 1: la mosca adulta y la puesta ----------
function sheetFly(){return sheet25('fly',3.3,x=>{pHead(x,'LÁM. I','Cochliomyia hominivorax','(Coquerel, 1858) · gusano barrenador del ganado');
  inkify(x,y=>{flyDorsal(y,450,450,-PI/2,380,{wing:.34,ph:0,walk:0})},PW25,PH25);
  leader(x,[488,346],[610,280],'ojos rojo-anaranjados');leader(x,[470,420],[640,440],'tórax: tres bandas oscuras');leader(x,[420,540],[300,610],'abdomen metálico','right');
  pTxt(x,'Fig. 1 — hembra adulta (vista dorsal)',PW25/2,812,'italic 400 20px EBG',INK25,'center');scaleBar(x,660,770,110,'10 mm');
  // fig. 2: la puesta en el borde de una herida
  x.save();x.translate(450,960);const gr=x.createRadialGradient(0,0,20,0,0,240);gr.addColorStop(0,'rgba(150,40,36,.55)');gr.addColorStop(.45,'rgba(190,90,80,.35)');gr.addColorStop(1,'rgba(220,170,150,0)');x.fillStyle=gr;x.beginPath();x.ellipse(0,0,260,120,0,0,TAU);x.fill();
  x.fillStyle='rgba(110,20,20,.55)';x.beginPath();x.ellipse(-40,10,110,46,.1,0,TAU);x.fill();x.strokeStyle=INK25;x.lineWidth=1.2;x.beginPath();x.ellipse(-40,10,112,48,.1,0,TAU);x.stroke();x.restore();
  inkify(x,y=>{eggCluster(y,520,930,-.35,5,9,30,{seed:5});eggCluster(y,380,1015,.2,3,7,28,{seed:9})},PW25,PH25);
  leader(x,[560,920],[690,860],'masa de huevos');leader(x,[330,980],[250,866],'borde de la herida','right');
  pTxt(x,'Fig. 2 — puesta en el borde de una herida',PW25/2,1110,'italic 400 20px EBG',INK25,'center');
  ['Los huevos se depositan en tejido vivo,','en heridas recientes o mucosas.'].forEach((l,i)=>pTxt(x,l,PW25/2,1160+i*30,'400 21px EBG','rgba(40,32,26,.85)','center'))})}
function plate1Shot(g,t){const u=t-LT(3),S=sheetFly();
  sheetShot25(g,t,S,u,[[0,450,420,1.55,-.02],[1.6,450,470,1.5,-.02],[2.6,460,960,1.7,-.015],[4.6,470,980,1.6,-.015],[5.6,470,1050,1.34,-.02],[6.8,460,980,1.3,-.02]],(x,u)=>{
    penPath(x,loop25(450,965,200,105,1.12,3),seg01(u,2.5,3.3),PEN25,5);
    writeOn(x,'hasta 300',600,1068,seg01(u,3.0,3.9),'700 56px Hand',PEN25,1,11);
    arrowPath(x,[[600,1050],[560,1020],[530,1000]],seg01(u,3.9,4.2),PEN25,5,18);
    writeOn(x,'nacen en 1 día',120,1250,seg01(u,5.0,6.0),'700 52px Hand',PEN25,1,13);penPath(x,under25(118,450,1266,5),seg01(u,6.0,6.4),PEN25,5)},'GUSANO BARRENADOR · LÁM. I',[700,1236])}
// ---------- LÁMINA 2: la larva y el nombre ----------
function sheetLarva(){return sheet25('lar',5.7,x=>{pHead(x,'LÁM. II','Cochliomyia hominivorax','larva de tercer estadio (L3)');
  inkify(x,y=>{const pts=[];for(let i=0;i<=20;i++){const k=i/20;pts.push([lerp(720,170,k),560+Math.sin(k*PI)*-30])}larvaFull(y,pts,78,{gut:1,shadow:1})},PW25,PH25);
  // anillos de espinas, dibujados encima como en una lámina
  x.strokeStyle='rgba(60,40,30,.55)';x.lineWidth=1;for(let r=0;r<11;r++){const X=lerp(650,240,r/10);for(let k=0;k<16;k++){const a=-1.2+k/15*2.4,py=560-30*Math.sin((720-X)/550*PI)+Math.sin(a)*70,px=X+Math.cos(a)*6;x.beginPath();x.moveTo(px,py);x.lineTo(px-5,py+1.5);x.stroke()}}
  leader(x,[205,548],[120,420],'ganchos bucales','left');leader(x,[470,500],[560,380],'anillos de espinas');leader(x,[710,560],[700,700],'espiráculos posteriores','right');
  pTxt(x,'Fig. 3 — larva L3 (vista lateral)',PW25/2,770,'italic 400 20px EBG',INK25,'center');scaleBar(x,620,730,120,'5 mm');
  // la etimología, impresa
  pTxt(x,'hominivorax',PW25/2,900,'italic 600 64px EBG',INK25,'center');
  pTxt(x,'del lat. homo, hominis «hombre» + vorax «devorador»',PW25/2,950,'400 22px EBG','rgba(40,32,26,.85)','center');
  ['Se alimenta de tejido vivo. Al ser molestada,','penetra más profundamente en la herida.'].forEach((l,i)=>pTxt(x,l,PW25/2,1030+i*30,'400 21px EBG','rgba(40,32,26,.85)','center'))})}
function plate2Shot(g,t){const u=t-LT(4),S=sheetLarva();
  sheetShot25(g,t,S,u,[[0,450,900,1.75,-.015],[2.6,450,930,1.6,-.015],[3.4,440,640,1.3,-.02],[4.2,450,1000,1.32,-.02],[5.2,450,1080,1.35,-.02],[7.1,450,1070,1.3,-.02]],(x,u)=>{
    penPath(x,under25(250,650,915,9),seg01(u,.5,1.0),PEN25,5);
    writeOn(x,'«devoradora de hombres»',190,1000,seg01(u,1.1,2.6),'700 50px Hand',RED25,1,17);
    penPath(x,loop25(450,560,330,120,1.1,7),seg01(u,3.0,3.8),PEN25,5);
    writeOn(x,'come carne VIVA',150,1150,seg01(u,3.9,4.8),'700 54px Hand',PEN25,1,19);penPath(x,under25(420,612,1166,3),seg01(u,4.8,5.1),PEN25,5);penPath(x,under25(420,612,1178,7),seg01(u,5.1,5.3),PEN25,5);
    writeOn(x,'si la tocas → más adentro',150,1230,seg01(u,5.5,6.9),'700 48px Hand',PEN25,1,23)},'GUSANO BARRENADOR · LÁM. II',[700,1105])}
// ---------- LÁMINA 3: el ciclo (impreso) + flechas a boli ----------
function sheetCycle(){return sheet25('cyc',7.9,x=>{pHead(x,'LÁM. III','Ciclo biológico','Cochliomyia hominivorax');
  const box=(cx,cy,lab,sub)=>{pTxt(x,lab,cx,cy+120,'600 26px EBG',INK25,'center');if(sub)pTxt(x,sub,cx,cy+150,'italic 400 20px EBG','rgba(40,32,26,.85)','center')};
  // 1 huevos (arriba izq.), 2 larva (arriba dcha.), 3 suelo/pupa (abajo dcha.), 4 mosca (abajo izq.)
  inkify(x,y=>{eggCluster(y,250,330,-.2,4,7,26,{seed:3});
    const pts=[];for(let i=0;i<=16;i++){const k=i/16;pts.push([lerp(740,540,k),340+Math.sin(k*PI*1.3)*-14])}larvaFull(y,pts,32,{gut:1});
    // corte del suelo
    y.fillStyle='rgb(120,86,58)';y.fillRect(470,760,330,180);for(let i=0;i<400;i++){y.fillStyle=`rgba(${60+hash(i)*60|0},${40+hash(i)*40|0},24,.6)`;y.fillRect(470+hash(i*3.3)*330,760+hash(i*5.1)*180,3,3)}
    y.fillStyle='rgb(70,120,60)';for(let i=0;i<40;i++)y.fillRect(470+i*8.2,748+hash(i)*6,2,14);
    pupa(y,640,860,.25,74,{});
    flyDorsal(y,250,840,-PI/2-.2,190,{wing:.3})},PW25,PH25);
  box(250,330,'1. HUEVOS','en la herida · ~1 día');box(640,330,'2. LARVA','come tejido vivo · 5–7 días');box(640,860,'3. PUPA','bajo tierra · 7–54 días');box(250,840,'4. ADULTO','');
  pTxt(x,'suelo',808,780,'italic 400 18px EBG',INK25,'right');
  ['La larva madura abandona la herida, cae al suelo','y se entierra para pupar.'].forEach((l,i)=>pTxt(x,l,PW25/2,1130+i*30,'400 21px EBG','rgba(40,32,26,.85)','center'))})}
function cycleShot(g,t){const u=t-LT(5),S=sheetCycle();
  sheetShot25(g,t,S,u,[[0,620,380,1.75,-.015],[1.4,630,420,1.7,-.015],[2.4,650,650,1.6,-.012],[3.6,650,830,1.7,-.012],[4.6,430,860,1.55,-.015],[6.2,450,640,1.05,-.02]],(x,u)=>{
    writeOn(x,'1 semana',560,250,seg01(u,.2,1.2),'700 46px Hand',PEN25,1,31);
    arrowPath(x,[[640,500],[660,580],[655,660],[645,740]],seg01(u,1.6,2.4),PEN25,6);writeOn(x,'cae',680,640,seg01(u,2.0,2.5),'700 46px Hand',PEN25,1,33);
    penPath(x,loop25(640,860,120,64,1.1,9),seg01(u,2.9,3.6),RED25,6);writeOn(x,'SE ENTIERRAN',510,1060,seg01(u,3.0,4.1),'700 48px Hand',RED25,1,35);
    arrowPath(x,[[520,900],[440,900],[360,880]],seg01(u,4.4,5.0),PEN25,6);
    arrowPath(x,[[200,720],[190,610],[200,510]],seg01(u,5.2,5.8),PEN25,6)},'GUSANO BARRENADOR · LÁM. III',[700,1236])}
// ---------- EL MAPA: 1966 fuera de EE. UU. · 2023 → 2026 vuelve al norte ----------
const MP={l0:-118,l1:-76,b0:6,b1:34,X:40,Y:220,Wd:820};MP.Hd=MP.Wd*(MP.b1-MP.b0)/((MP.l1-MP.l0)*Math.cos(20*PI/180));
const mp=(lo,la)=>[MP.X+(lo-MP.l0)/(MP.l1-MP.l0)*MP.Wd,MP.Y+(MP.b1-la)/(MP.b1-MP.b0)*MP.Hd];
const COAST=[[-122,37],[-121.9,36.6],[-120.6,34.5],[-118.4,34],[-117.1,32.5],[-116.6,31.85],[-115.9,30.3],[-115.1,27.85],[-112.2,25],[-109.9,22.9],[-110.3,24.2],[-111.3,26],[-112.8,28.5],[-114.7,31],[-114.8,31.8],[-113,31.3],[-110.9,27.9],[-109.4,25.6],[-106.4,23.2],[-105.3,21.5],[-105.2,20.6],[-104.3,19.1],[-102,17.9],[-99.9,16.85],[-97,15.8],[-95.2,16.2],[-94,16],[-92.3,14.6],[-91,13.9],[-89,13.4],[-87.6,13.2],[-86.4,12],[-85.7,11.1],[-85.8,10],[-84.8,9.6],[-83.6,8.6],[-82.9,8.2],[-81,7.6],[-80,7.3],[-79.5,8.9],[-78.4,8.3],[-77.4,7.9],[-77.9,7.2],[-77.4,5],[-70,5],[-70,9.4],[-76,9.4],[-76.8,8.6],[-77.4,8.7],[-78.6,9.5],[-79.9,9.36],[-82.2,9.3],[-83,10],[-83.7,10.9],[-83.8,11.4],[-83.7,12],[-83.5,13.5],[-83.2,15],[-85,15.9],[-86.8,15.8],[-87.9,15.85],[-88.6,15.7],[-88.2,16.5],[-88.3,17.5],[-87.8,18.5],[-87.5,19.5],[-86.8,21.1],[-88,21.6],[-89.7,21.3],[-90.5,19.8],[-91.5,18.6],[-92.6,18.5],[-94.4,18.2],[-96.1,19.2],[-97.2,20.6],[-97.8,22.2],[-97.7,24.5],[-97.2,25.9],[-97.4,27.8],[-96,28.6],[-94.8,29.3],[-93.3,29.8],[-91,29.2],[-89.4,29],[-89.4,30.2],[-88,30.4],[-85.5,29.7],[-84,30],[-82.8,28.5],[-82.6,27.7],[-81.8,26.2],[-81,25.1],[-80.2,25.8],[-80,27],[-80.6,28.5],[-81.3,30.3],[-81.1,31.8],[-79,33.5],[-76.5,34.8],[-75.5,35.4],[-75.6,38],[-122,38]];
const CUBA=[[-84.9,21.9],[-82,22.7],[-79.5,22.4],[-77,21.2],[-74.2,20.2],[-75.6,19.9],[-77.7,19.85],[-80,21.8],[-82.5,21.6],[-84.5,21.8]],JAM=[[-78.3,18.4],[-77,18.5],[-76.2,18],[-77.2,17.8],[-78.3,18.2]];
const BORD=[[[-117.1,32.5],[-114.7,32.7],[-111.1,31.3],[-108.2,31.3],[-108.2,31.8],[-106.5,31.8],[-104.5,29.6],[-103.2,29],[-102.4,29.8],[-101,29.4],[-100,28.2],[-99.5,27.5],[-98.2,26.1],[-97.2,25.9]],
  [[-92.2,14.5],[-92,15.1],[-91.4,16.1],[-90.4,16.1],[-90.4,17.25],[-89.15,17.8],[-89.15,15.9],[-88.6,15.7]],[[-89.4,14.4],[-89.35,13.9],[-89,13.4]],[[-89.2,14.6],[-88.4,15.6]],[[-89.4,14.4],[-88.2,13.9],[-87.6,13.2]],
  [[-87.3,13],[-85.7,14],[-84.3,14.9],[-83.2,15]],[[-85.7,11.1],[-84.7,11.08],[-83.7,10.9]],[[-82.9,8.2],[-82.6,9.6]],[[-77.4,7.9],[-77.4,8.7]]];
function mpPoly(x,pts){x.beginPath();pts.forEach((p,i)=>{const q=mp(...p);i?x.lineTo(...q):x.moveTo(...q)})}
function sheetMap(){return sheet25('map',9.1,x=>{pHead(x,'MAPA','El gusano barrenador en América','erradicación y reaparición');
  x.save();x.beginPath();x.rect(MP.X,MP.Y,MP.Wd,MP.Hd);x.clip();x.fillStyle='rgba(150,180,190,.28)';x.fillRect(MP.X,MP.Y,MP.Wd,MP.Hd);
  for(let i=0;i<30;i++){x.strokeStyle='rgba(60,90,110,.12)';x.lineWidth=1;x.beginPath();const yy=MP.Y+i*MP.Hd/30;x.moveTo(MP.X,yy);for(let k=0;k<=20;k++)x.lineTo(MP.X+k*MP.Wd/20,yy+Math.sin(k*.9+i)*2);x.stroke()}
  [COAST,CUBA,JAM].forEach(P=>{mpPoly(x,P);x.closePath();x.fillStyle='rgb(226,214,184)';x.fill();x.strokeStyle=INK25;x.lineWidth=1.6;x.stroke()});
  x.setLineDash([6,5]);x.lineWidth=1.2;x.strokeStyle='rgba(40,32,26,.7)';BORD.forEach(b=>{mpPoly(x,b);x.stroke()});x.setLineDash([]);
  // retícula
  x.strokeStyle='rgba(40,32,26,.18)';x.lineWidth=.8;for(let lo=-115;lo<=-80;lo+=5){x.beginPath();x.moveTo(...mp(lo,MP.b1));x.lineTo(...mp(lo,MP.b0));x.stroke()}for(let la=10;la<=30;la+=5){x.beginPath();x.moveTo(...mp(MP.l0,la));x.lineTo(...mp(MP.l1,la));x.stroke()}
  const lab=(t,lo,la,f,al='center')=>{const q=mp(lo,la);pTxt(x,t,q[0],q[1],f,INK25,al)};
  lab('ESTADOS UNIDOS',-101,32.6,'600 24px EBG');lab('MÉXICO',-103,24.5,'600 24px EBG');lab('Golfo de México',-91,25.6,'italic 400 20px EBG');lab('Océano Pacífico',-108,14,'italic 400 22px EBG');lab('CUBA',-79.8,23.4,'400 16px EBG');
  lab('GUATEMALA',-91.6,15.6,'400 13px EBG','right');lab('HONDURAS',-86.9,14.8,'400 13px EBG');lab('NICARAGUA',-85.0,12.8,'400 13px EBG');lab('COSTA RICA',-86.4,9.2,'400 13px EBG','right');lab('PANAMÁ',-80.6,8.3,'400 13px EBG');lab('COLOMBIA',-74.2,7.0,'400 13px EBG');
  x.restore();x.strokeStyle=INK25;x.lineWidth=1.6;x.strokeRect(MP.X,MP.Y,MP.Wd,MP.Hd);
  // leyenda impresa
  const Y0=MP.Y+MP.Hd+60;pTxt(x,'1957–1966  ·  liberación aérea de moscas estériles (EE. UU.)',80,Y0,'400 21px EBG',INK25);pTxt(x,'1966  ·  EE. UU. declarado libre',80,Y0+34,'400 21px EBG',INK25);
  pTxt(x,'2023  ·  reaparece en Panamá y avanza hacia el norte',80,Y0+68,'400 21px EBG',INK25);pTxt(x,'nov. 2024  ·  México   ·   jun. 2026  ·  Texas (primer caso animal desde 1966)',80,Y0+102,'400 21px EBG',INK25);
  pTxt(x,'Fuentes: USDA · CDC · OPS/OMS',80,Y0+150,'italic 400 18px EBG','rgba(40,32,26,.75)')})}
function plane25(x,X,Y,s,a,col,k){if(k<=0)return;x.save();x.globalAlpha=clamp(k*2);x.translate(X,Y);x.rotate(a);x.scale(s,s);x.strokeStyle=col;x.lineWidth=2.6/s*1.6;x.lineJoin='round';x.beginPath();
  x.moveTo(-26,0);x.lineTo(26,0);x.moveTo(22,0);x.lineTo(30,-3);x.moveTo(4,0);x.lineTo(-8,-22);x.lineTo(-2,-22);x.lineTo(14,0);x.moveTo(4,0);x.lineTo(-8,22);x.lineTo(-2,22);x.lineTo(14,0);x.moveTo(-20,0);x.lineTo(-27,-9);x.lineTo(-23,-9);x.lineTo(-16,0);x.stroke();x.restore()}
function mapShot(g,t){const u=t-LT(6),S=sheetMap();const P=mp(-79.5,9),MX=mp(-92.5,16.5),TX=mp(-99.8,28.9),CR=mp(-84.1,9.9),PL=mp(-99,31.2);
  sheetShot25(g,t,S,u,[[0,PL[0]-20,PL[1]+30,1.6,-.015],[3.2,PL[0]-10,PL[1]+40,1.55,-.015],[4.4,P[0]-60,P[1]-40,1.6,-.012],[6.8,MX[0]+40,(MX[1]+TX[1])/2,1.15,-.012],[8.0,CR[0],CR[1]-40,1.6,-.012],[8.9,450,1120,1.3,-.02],[11,450,1110,1.26,-.02]],(x,u)=>{
    // 1966: el avión y la línea de puntos de las moscas estériles
    const k1=seg01(u,.3,2.6);x.save();x.setLineDash([2,12]);penPath(x,[[PL[0]-230,PL[1]+30],[PL[0]-110,PL[1]-10],[PL[0],PL[1]],[PL[0]+150,PL[1]+20],[PL[0]+260,PL[1]-10]],k1,PEN25,6);x.restore();
    plane25(x,lerp(PL[0]-230,PL[0]+260,k1),lerp(PL[1]+30,PL[1]-10,k1)-30,1.1,-.05,PEN25,k1);
    for(let i=0;i<14;i++){const f=i/14;if(k1>f){const px=lerp(PL[0]-230,PL[0]+260,f)+(hash(i)-.5)*30,py=lerp(PL[1]+30,PL[1]-10,f)+20+hash(i*3)*50;x.fillStyle=PEN25;x.beginPath();x.arc(px,py,3,0,TAU);x.fill()}}
    writeOn(x,'1966',PL[0]-150,PL[1]-70,seg01(u,1.0,1.6),'700 56px Hand',PEN25,1,41);
    writeOn(x,'moscas estériles',PL[0]-200,PL[1]+130,seg01(u,1.9,3.2),'700 44px Hand',PEN25,1,43);
    // 2023 → 2026: la mancha roja vuelve hacia el norte
    const pts=[[P[0],P[1]],[CR[0]+10,CR[1]-10],[mp(-86.5,13.6)[0],mp(-86.5,13.6)[1]],[mp(-90.5,15.2)[0],mp(-90.5,15.2)[1]],[MX[0],MX[1]],[mp(-97.5,21)[0],mp(-97.5,21)[1]],[mp(-99,25.5)[0],mp(-99,25.5)[1]],[TX[0],TX[1]]];
    arrowPath(x,pts,seg01(u,4.3,7.4),RED25,9,26);
    writeOn(x,'2023',P[0]-20,P[1]+50,seg01(u,4.5,4.9),'700 44px Hand',RED25,1,45);
    writeOn(x,'2024',MX[0]+30,MX[1]+10,seg01(u,5.6,6.0),'700 44px Hand',RED25,1,47);
    writeOn(x,'JUN 2026',TX[0]+30,TX[1]-6,seg01(u,6.8,7.4),'700 44px Hand',RED25,1,49);
    penPath(x,loop25(CR[0],CR[1]+6,44,32,1.15,11),seg01(u,7.6,8.1),RED25,6);
    // 2026: los casos humanos
    writeOn(x,'+1.300 personas',140,1236,seg01(u,8.6,9.6),'700 62px Hand',RED25,1,51);penPath(x,under25(140,560,1252,13),seg01(u,9.6,9.9),RED25,6);
    writeOn(x,'(ene–sep 2026)',600,1236,seg01(u,9.9,10.6),'700 34px Hand',RED25,1,53)},'GUSANO BARRENADOR · 1966–2026',[230,740])}
