// ================== INSERTOS ==================
// real1/real2 (RECREACIÓN): una hoja sobre el experimento de 2010 y unas notas con los resultados (sin cabecera de ninguna revista real).
// left (ficción): el archivo familiar — el cuaderno escrito al revés y las dos fotos del colegio con el lunar.
const EXW=900,EXH=1300;let EXP=null;
function buildExp(){if(EXP)return;const [c,x]=OFF(EXW,EXH);paperClip(x,EXW,EXH,'rgb(232,228,218)',131);
  x.fillStyle='rgba(30,30,30,.85)';x.font='700 30px Inter';x.textAlign='left';x.fillText('LA CARA EXTRAÑA EN EL ESPEJO',70,95);x.font='26px Inter';x.fillStyle='rgba(40,40,40,.7)';x.fillText('Psicología · Urbino (Italia) · 2010',70,135);
  x.fillStyle='rgba(30,30,30,.5)';x.fillRect(70,155,EXW-140,3);fakeText(x,70,200,EXW-140,3,40,141,null,'rgba(40,40,40,.4)');fakeText(x,70,1150,EXW-140,2,40,149,null,'rgba(40,40,40,.4)');
  // el dibujo: una persona sentada de perfil frente a un espejo, la lamparita detrás
  x.strokeStyle='rgba(50,50,50,.8)';x.lineCap='round';x.lineJoin='round';x.lineWidth=3;
  x.strokeRect(640,330,26,300);x.fillStyle='rgba(120,130,140,.25)';x.fillRect(640,330,26,300);
  x.beginPath();x.arc(470,420,48,0,7);x.stroke();x.beginPath();x.moveTo(470,468);x.lineTo(450,600);x.lineTo(540,610);x.lineTo(560,720);x.stroke();x.beginPath();x.moveTo(462,510);x.lineTo(540,560);x.stroke();
  x.beginPath();x.moveTo(400,610);x.lineTo(560,610);x.moveTo(420,610);x.lineTo(420,720);x.moveTo(540,610);x.lineTo(540,720);x.stroke();
  x.beginPath();x.moveTo(250,720);x.lineTo(250,560);x.stroke();x.beginPath();x.moveTo(215,560);x.lineTo(285,560);x.lineTo(270,520);x.lineTo(230,520);x.closePath();x.stroke();
  x.setLineDash([8,10]);x.beginPath();x.moveTo(520,425);x.lineTo(636,425);x.stroke();x.setLineDash([]);x.beginPath();x.moveTo(120,720);x.lineTo(780,720);x.stroke();
  x.fillStyle='rgba(40,40,40,.7)';x.font='italic 24px Bask';x.fillText('Fig. 1 — (dibujo)',70,770);EXP=c}
function expShot(g,t){const u=t-LT(1);tableBG(ins);buildExp();const k=ez(u,0,9.4);const s=lerp(1.0,1.14,k);
  ins.save();insXf(ins,EXW/2,lerp(EXH*.56,EXH*.69,k),W/2,H*.56,s,lerp(-.02,-.006,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(EXP,0,0);ins.shadowColor='transparent';
  const pen='rgba(20,20,60,.92)';
  writeOn(ins,'2010',700,140,seg01(u,1.6,2.2),'700 62px Hand',pen,1.2,201);const kc=seg01(u,2.0,2.5);if(kc>0){ins.strokeStyle=pen;ins.lineWidth=4;ins.beginPath();for(let i=0;i<=50*kc;i++){const a=-2+i/50*6.6;ins.lineTo(762+Math.cos(a)*90,120+Math.sin(a)*50)}ins.stroke()}
  writeOn(ins,'50 personas',70,860,seg01(u,3.4,4.4),'700 66px Hand',pen,1.2,211);
  writeOn(ins,'frente a un ESPEJO',70,960,seg01(u,4.6,5.8),'700 62px Hand',pen,1.2,213);const ka=seg01(u,5.4,5.9);if(ka>0)penPath(ins,[[560,930],[640,700],[655,640]],ka,pen,4);
  writeOn(ins,'muy poca luz',70,1060,seg01(u,6.2,7.0),'700 62px Hand',pen,1.2,217);const kl=seg01(u,6.6,7.0);if(kl>0)penPath(ins,[[420,1030],[270,760],[255,730]],kl,pen,4);
  writeOn(ins,'10 MINUTOS',70,1170,seg01(u,7.3,8.2),'700 76px Hand',pen,1.3,219);const ku=seg01(u,8.1,8.5);if(ku>0)penPath(ins,[[66,1190],[470,1184]],ku,pen,5);
  stampTxt(ins,690,1225,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.6,sep:.08,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'EXPERIMENTO DEL ESPEJO · 2010'}}
// ---------- las notas: lo que vieron ----------
const STW=900,STH=1420;let STN=null;
function buildStat(){if(STN)return;const [c,x]=OFF(STW,STH);paperClip(x,STW,STH,'rgb(236,234,226)',151);x.fillStyle='rgba(30,30,30,.8)';x.font='700 italic 34px Bask';x.textAlign='left';x.fillText('Lo que vieron (de 50)',70,100);
  x.strokeStyle='rgba(90,90,90,.3)';x.lineWidth=1;for(let y=150;y<STH-60;y+=46){x.beginPath();x.moveTo(60,y);x.lineTo(STW-60,y);x.stroke()}STN=c}
function statShot(g,t){const u=t-LT(2);tableBG(ins);buildStat();const k=ez(u,0,7.6);const s=lerp(1.0,1.08,k);
  ins.save();insXf(ins,STW/2,lerp(STH*.5,STH*.56,k),W/2,H*.56,s,lerp(.02,0,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(STN,0,0);ins.shadowColor='transparent';
  const ink='rgba(20,20,60,.92)',red='rgba(170,30,30,.92)';
  const bar=(y,lab,pc,a,b,seed,col)=>{writeOn(ins,lab,70,y,seg01(u,a,a+.8),'700 54px Hand',ink,1,seed);const kb=seg01(u,a+.5,b);if(kb>0){const w=620*pc/100*kb;ins.fillStyle=col;ins.globalAlpha=.75;for(let i=0;i<6;i++)ins.fillRect(70+i*1.5,y+30+i*7,w-i*3,6);ins.globalAlpha=1;
    ins.font='700 58px Hand';ins.fillStyle=col;ins.textAlign='left';ins.fillText(Math.round(pc*kb)+' %',90+w,y+78)}};
  bar(560,'su cara, DEFORMADA',66,.2,1.9,301,ink);bar(800,'MONSTRUOS',48,2.7,3.9,303,ink);bar(1040,'un familiar MUERTO',10,4.6,5.8,307,red);
  const kc=seg01(u,5.9,6.5);if(kc>0){ins.strokeStyle=red;ins.lineWidth=5;ins.beginPath();for(let i=0;i<=50*kc;i++){const a=-2+i/50*6.6;ins.lineTo(330+Math.cos(a)*290,1020+Math.sin(a)*70)}ins.stroke()}
  stampTxt(ins,620,1300,.85*ez(u,.3,.6),'RECREACIÓN',.08);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.6,sep:.08,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'RESULTADOS · 2010'}}
// ---------- el archivo familiar ----------
const NBW=900,NBH=1300,PHW=420,PHH=540;let NB=null,PH97=null,PH98=null;
function buildNB(){if(NB)return;const [c,x]=OFF(NBW,NBH);paperClip(x,NBW,NBH,'rgb(238,236,228)',171);
  x.strokeStyle='rgba(80,110,160,.35)';x.lineWidth=1.5;for(let y=170;y<NBH-40;y+=62){x.beginPath();x.moveTo(40,y);x.lineTo(NBW-40,y);x.stroke()}x.strokeStyle='rgba(200,60,60,.45)';x.beginPath();x.moveTo(120,0);x.lineTo(120,NBH);x.stroke();
  for(let i=0;i<14;i++){x.fillStyle='rgba(40,30,20,.65)';x.beginPath();x.arc(28,60+i*90,9,0,7);x.fill()}
  // escrito al revés, como en un espejo
  const lines=['16 de marzo de 1998','Hoy he vuelto al instituto.','Nadie se ha dado cuenta.','Mamá dice que estoy rara.','Ya casi sé ser ella.'];
  x.save();x.translate(NBW,0);x.scale(-1,1);x.fillStyle='rgba(30,30,80,.9)';x.font='700 54px Hand';x.textAlign='left';lines.forEach((l,i)=>{x.save();x.translate(140,226+i*124);x.rotate((hash(i*3.1)-.5)*.02);x.fillText(l,0,0);x.restore()});x.restore();NB=c}
function portrait(mole,smile){const [c,x]=OFF(PHW,PHH);const gr=x.createLinearGradient(0,0,0,PHH);gr.addColorStop(0,'rgb(110,140,180)');gr.addColorStop(1,'rgb(60,80,120)');x.fillStyle=gr;x.fillRect(0,0,PHW,PHH);
  const lg=x.createRadialGradient(PHW*.5,PHH*.35,20,PHW*.5,PHH*.4,PHW*.8);lg.addColorStop(0,'rgba(255,255,255,.18)');lg.addColorStop(1,'rgba(0,0,0,.2)');x.fillStyle=lg;x.fillRect(0,0,PHW,PHH);
  const P=standP(0,.9,Math.PI,{s:LUC.s});P.py=.95*LUC.s;const J=skJoints(toP(P),LUC);const cam={x:0,y:J.head[1]-.07,z:0,yaw:0,pitch:0,F:1500};const K=cam3s(cam,PHW,PHH);
  skDraw(x,K,J,LUC,{lit:()=>1.05,hl:[0,-.3],noHead:1});faceHead(x,K,J.head,J.hf,LUC,1.08,{hairBack:1,lid:1,look:[0,J.head[1],0],mole,smile,ldir:vN([.3,.4,-1]),shade:.5});return c}
function buildPhotos(){if(PH97)return;const mk2=(img,yr,seed)=>{const [c,x]=OFF(PHW+50,PHH+120);x.fillStyle='rgb(240,238,230)';x.fillRect(0,0,PHW+50,PHH+120);x.drawImage(img,25,25);x.fillStyle='rgba(40,40,40,.8)';x.font='700 44px Hand';x.textAlign='center';x.fillText(yr,(PHW+50)/2,PHH+90);return c};
  PH97=mk2(portrait(1,0),'1997',1);PH98=mk2(portrait(-1,.45),'1998',2)}
function leftShot(g,t){const u=t-LT(11);tableBG(ins);const red='rgba(200,30,30,.95)';
  if(u<3.3){buildNB();const k=ez(u,0,3.3);ins.save();insXf(ins,NBW/2,lerp(NBH*.42,NBH*.38,k),W/2,H*.52,lerp(1.02,1.12,k),lerp(-.03,-.01,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NB,0,0);ins.shadowColor='transparent';ins.restore();
    SHOT={kind:'ins',label:'ARCHIVO FAMILIAR',sub:'CUADERNO DE LUCÍA · 1998'}}
  else{buildPhotos();const v=u-3.3,k=ez(v,0,4.6);ins.save();ins.translate(W/2,H*.5);ins.scale(lerp(1.0,1.06,k),lerp(1.0,1.06,k));ins.translate(-W/2,-H*.5);
    const S=.95,put=(img,cx,cy,r)=>{ins.save();ins.translate(cx,cy);ins.rotate(r);ins.scale(S,S);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=30;ins.shadowOffsetY=10;ins.drawImage(img,-img.width/2,-img.height/2);ins.restore()};
    const A=[W*.27,H*.6],B=[W*.73,H*.6];put(PH97,A[0],A[1],-.03);put(PH98,B[0],B[1],.03);
    // los círculos de rotulador en el lunar: en la foto, la mejilla derecha sale a la izquierda
    const circ=(cx,cy,r,kk)=>{if(kk<=0)return;ins.strokeStyle=red;ins.lineWidth=7;ins.lineCap='round';ins.beginPath();for(let i=0;i<=40*kk;i++){const a=-1.2+i/40*6.9;ins.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.85)}ins.stroke()};
    const at=(C,m)=>[C[0]+(m[0]+25-(PHW+50)/2)*S,C[1]+(m[1]+25-(PHH+120)/2)*S];const m97=at(A,moleAt(1)),m98=at(B,moleAt(-1));
    circ(m97[0],m97[1],44,seg01(v,.8,1.4));circ(m98[0],m98[1],44,seg01(v,2.6,3.2));
    if(seg01(v,1.2,1.6)>0)penPath(ins,[[A[0]-60,H*.6-322],[m97[0]-10,m97[1]-50]],seg01(v,1.2,1.6),red,5);if(seg01(v,3.0,3.4)>0)penPath(ins,[[B[0]+40,H*.6-322],[m98[0]+10,m98[1]-50]],seg01(v,3.0,3.4),red,5);
    writeOn(ins,'DERECHA',A[0]-200,H*.6-335,seg01(v,1.0,1.7),'700 58px Hand',red,1.2,401);writeOn(ins,'IZQUIERDA',B[0]-150,H*.6-335,seg01(v,2.9,3.6),'700 58px Hand',red,1.2,403);
    ins.restore();SHOT={kind:'ins',label:'ARCHIVO FAMILIAR',sub:'FOTOS DEL COLEGIO · 1997 / 1998'}}
  lamp(ins);vhsPass(g,INS,t,{sat:.65,sep:.06,soft:.8,con:1.08})}
// dónde cae el lunar en la foto (proyectando el mismo punto que dibuja faceHead)
function moleAt(m){const P=standP(0,.9,Math.PI,{s:LUC.s});P.py=.95*LUC.s;const J=skJoints(toP(P),LUC);const cam={x:0,y:J.head[1]-.07,z:0,yaw:0,pitch:0,F:1500};const K=cam3s(cam,PHW,PHH);const {R,U,F}=J.hf;
  const n=vN(vC([0,0,0],F,.74,U,-.36,R,m*.57)),p=vC(J.head,n,.1*LUC.s);return K.P(...p)}
