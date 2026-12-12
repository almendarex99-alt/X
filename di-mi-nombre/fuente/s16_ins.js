// ---- inserto 1: el croquis a lápiz de la guillotina, Orléans, 28 de junio de 1905 (u de la línea 1) ----
const SKW=900,SKH=1250;let SKETCH=null;
function buildSketch(){if(SKETCH)return;const [c,x]=OFF(SKW,SKH);paperClip(x,SKW,SKH,'rgb(222,210,182)',71);
  x.strokeStyle='rgba(60,50,40,.8)';x.lineCap='round';const ln=(a,b,w=2.2)=>{x.lineWidth=w;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()};
  // los dos montantes, el travesaño, la cuchilla oblicua, la luneta y la báscula (dibujo de testigo, a lápiz)
  [[300,200],[600,200]].forEach(([X,Y])=>{for(let k=0;k<3;k++)ln([X+k*2-2,Y],[X+k*2-2+(hash(k+X)-.5)*4,880],2.6)});ln([270,195],[630,195],5);ln([280,215],[620,215],2);
  x.fillStyle='rgba(70,64,58,.5)';x.beginPath();x.moveTo(310,300);x.lineTo(590,250);x.lineTo(590,330);x.lineTo(310,380);x.closePath();x.fill();ln([310,380],[590,330],3.5);
  ln([300,640],[600,640],3);ln([300,700],[600,700],3);x.lineWidth=3;x.beginPath();x.arc(450,670,30,0,7);x.stroke();
  ln([600,680],[820,680],3);ln([600,700],[820,700],3);ln([820,680],[820,880],2.4);ln([640,700],[640,880],2.4);
  ln([150,880],[860,880],3.5);for(let i=0;i<40;i++){x.strokeStyle=`rgba(60,50,40,${.15+hash(i)*.2})`;ln([160+i*17,885],[150+i*17,900],1.2)}
  // el cesto
  x.strokeStyle='rgba(60,50,40,.7)';x.lineWidth=2.4;x.strokeRect(330,780,120,90);
  x.fillStyle='rgba(30,26,22,.85)';x.font='italic 40px Bask';x.textAlign='left';x.fillText('Orléans, le 28 juin 1905',70,90);x.font='34px Hand';x.fillText('5 h 30 du matin',600,140);
  fakeText(x,70,980,760,5,34,91,null,'rgba(40,34,28,.45)');SKETCH=c}
function sketchShot(g,t){const u=t-LT(1);tableBG(ins);buildSketch();const k=ez(u,0,7.4);const s=lerp(.98,1.22,k),fx=lerp(SKW/2,470,k),fy=lerp(SKH/2,560,k);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(-.03,-.01,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(SKETCH,0,0);ins.shadowColor='transparent';
  // el nombre del reo (lo escribe en rojo cuando lo dice la voz) y la cabeza en el cesto
  writeOn(ins,'Henri Languille',90,1180,seg01(u,3.55,4.6),'700 64px Hand','rgba(176,24,24,.92)',1.2,17);
  const kc=seg01(u,5.6,6.4);if(kc>0){ins.strokeStyle='rgba(176,24,24,.9)';ins.lineWidth=5;ins.beginPath();for(let i=0;i<=60*kc;i++){const a=-2+i/60*6.6;ins.lineTo(390+Math.cos(a)*95,800+Math.sin(a)*70)}ins.stroke()}
  writeOn(ins,'«¡Languille!»',520,800,seg01(u,6.1,6.9),'700 58px Hand','rgba(176,24,24,.95)',1.4,23);
  stampTxt(ins,690,1100,.85*ez(u,.4,.7),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.55,sep:.25,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'ORLÉANS (FRANCIA) · 1905'}}
// ---- inserto 2: las notas del doctor Beaurieux (traducidas) y el cronómetro (u de la línea 2) ----
const NTW=900,NTH=1420;let NOTES=null;
function buildNotes(){if(NOTES)return;const [c,x]=OFF(NTW,NTH);paperClip(x,NTW,NTH,'rgb(232,224,204)',83);x.fillStyle='rgba(30,26,22,.85)';x.font='700 italic 34px Bask';x.textAlign='left';x.fillText('Observations — Dr Beaurieux',70,100);
  x.strokeStyle='rgba(120,90,60,.3)';x.lineWidth=1;for(let y=150;y<NTH-60;y+=46){x.beginPath();x.moveTo(60,y);x.lineTo(NTW-60,y);x.stroke()}fakeText(x,70,170,760,3,46,101,null,'rgba(50,40,32,.5)');NOTES=c}
function notesShot(g,t){const u=t-LT(2);tableBG(ins);buildNotes();const k=ez(u,0,8.6);const s=lerp(1.0,1.12,k);
  ins.save();insXf(ins,NTW/2,lerp(NTH*.5,NTH*.56,k),W/2,H*.52,s,lerp(.02,.0,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NOTES,0,0);ins.shadowColor='transparent';
  const ink='rgba(30,28,70,.9)',red='rgba(176,24,24,.95)';
  writeOn(ins,'«Los párpados se levantaron…»',70,600,seg01(u,.75,2.0),'700 50px Hand',ink,1,31);
  writeOn(ins,'«…y los ojos se fijaron en los míos»',70,692,seg01(u,2.1,3.2),'700 50px Hand',ink,1,37);
  writeOn(ins,'2ª vez: me miró otra vez',70,800,seg01(u,3.3,4.6),'700 50px Hand',ink,1,41);
  writeOn(ins,'3ª vez: nada',70,892,seg01(u,5.1,5.8),'700 50px Hand',ink,1,43);
  const kx=seg01(u,5.7,6.0);if(kx>0)penPath(ins,[[64,910],[360,870]],kx,red,4);
  // el cronómetro
  const cx=660,cy=1160,R=140,sw=seg01(u,6.4,7.6)*30;ins.fillStyle='rgb(200,200,196)';ins.beginPath();ins.arc(cx,cy,R+14,0,7);ins.fill();ins.fillStyle='rgb(246,244,236)';ins.beginPath();ins.arc(cx,cy,R,0,7);ins.fill();
  ins.fillStyle='rgb(180,180,176)';ins.fillRect(cx-16,cy-R-44,32,30);ins.strokeStyle='rgb(20,20,20)';for(let i=0;i<60;i++){const a=i/60*Math.PI*2-Math.PI/2,l=i%5?10:22;ins.lineWidth=i%5?1.5:3;ins.beginPath();ins.moveTo(cx+Math.cos(a)*(R-6),cy+Math.sin(a)*(R-6));ins.lineTo(cx+Math.cos(a)*(R-6-l),cy+Math.sin(a)*(R-6-l));ins.stroke()}
  ins.fillStyle='rgb(20,20,20)';ins.font='700 30px Inter';ins.textAlign='center';[0,15,30,45].forEach(n=>{const a=n/60*Math.PI*2-Math.PI/2;ins.fillText(String(n),cx+Math.cos(a)*(R-50),cy+Math.sin(a)*(R-50)+10)});
  const a=sw/60*Math.PI*2-Math.PI/2;ins.strokeStyle='rgb(190,20,20)';ins.lineWidth=4;ins.beginPath();ins.moveTo(cx,cy);ins.lineTo(cx+Math.cos(a)*(R-14),cy+Math.sin(a)*(R-14));ins.stroke();ins.fillStyle='rgb(20,20,20)';ins.beginPath();ins.arc(cx,cy,8,0,7);ins.fill();
  if(sw>0){ins.fillStyle='rgba(190,20,20,.16)';ins.beginPath();ins.moveTo(cx,cy);ins.arc(cx,cy,R-12,-Math.PI/2,a);ins.closePath();ins.fill()}
  writeOn(ins,'25–30 s',90,1190,seg01(u,6.7,7.5),'700 86px Hand',red,1.4,47);
  stampTxt(ins,300,1330,.85*ez(u,.3,.6),'RECREACIÓN',.08);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.55,sep:.2,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'INFORME DEL DR. BEAURIEUX · 1905'}}
