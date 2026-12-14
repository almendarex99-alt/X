// ================== INSERTOS (RECREACIÓN, en blanco y negro): el caso de Florencia, 2017 ==================
// Una fotocopia de un caso clínico sobre la mesa (sin cabecera de ninguna revista real) y unas notas a mano.
const CSW=900,CSH=1300;let CASE=null;
function drop(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy-s*1.6);x.quadraticCurveTo(cx+s,cy-s*.2,cx+s*.9,cy+s*.35);x.arc(cx,cy+s*.35,s*.9,0,Math.PI);x.quadraticCurveTo(cx-s,cy-s*.2,cx,cy-s*1.6);x.fill()}
function buildCase(){if(CASE)return;const [c,x]=OFF(CSW,CSH);paperClip(x,CSW,CSH,'rgb(226,224,218)',91);
  x.fillStyle='rgba(30,30,30,.85)';x.font='700 30px Inter';x.textAlign='left';x.fillText('CASO CLÍNICO',70,95);x.font='26px Inter';x.fillStyle='rgba(40,40,40,.7)';x.fillText('Dermatología · Florencia (Italia) · 2017',70,135);
  x.fillStyle='rgba(30,30,30,.5)';x.fillRect(70,155,CSW-140,3);fakeText(x,70,600,CSW-140,4,40,113,null,'rgba(40,40,40,.4)');fakeText(x,70,1120,CSW-140,3,40,127,null,'rgba(40,40,40,.4)');
  // el dibujo a lápiz: la cara con gotas y las dos palmas
  x.strokeStyle='rgba(50,50,50,.8)';x.lineCap='round';x.lineWidth=3;const cx=300,cy=380;x.beginPath();x.ellipse(cx,cy,120,160,0,0,7);x.stroke();
  x.lineWidth=2;x.beginPath();x.moveTo(cx-120,cy-40);x.bezierCurveTo(cx-150,cy-200,cx+150,cy-230,cx+122,cy-40);x.stroke();for(let i=0;i<14;i++){x.beginPath();x.moveTo(cx-110+i*16,cy-150+Math.abs(i-7)*6);x.lineTo(cx-125+i*18,cy-80+Math.abs(i-7)*4);x.stroke()}
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(cx+s*70,cy-10);x.quadraticCurveTo(cx+s*45,cy+5,cx+s*20,cy-10);x.stroke();x.beginPath();x.moveTo(cx+s*75,cy-40);x.lineTo(cx+s*20,cy-45);x.stroke()});
  x.beginPath();x.moveTo(cx,cy);x.lineTo(cx-10,cy+55);x.lineTo(cx+8,cy+60);x.stroke();x.beginPath();x.moveTo(cx-35,cy+95);x.quadraticCurveTo(cx,cy+105,cx+35,cy+95);x.stroke();
  x.fillStyle='rgba(40,40,40,.85)';[[-60,-100,7],[-20,-120,6],[40,-95,8],[80,-60,6],[-85,30,7],[90,40,8],[-50,70,6],[60,90,7],[5,-70,5],[-95,-50,5]].forEach(([dx,dy,s])=>drop(x,cx+dx,cy+dy,s));
  x.strokeStyle='rgba(40,40,40,.7)';x.lineWidth=2.5;[[-60,-100,60],[90,40,70],[-85,30,55]].forEach(([dx,dy,l])=>{x.beginPath();x.moveTo(cx+dx,cy+dy+8);x.lineTo(cx+dx+2,cy+dy+l);x.stroke()});
  [[640,330,1],[640,470,-1]].forEach(([hx,hy,s])=>{x.strokeStyle='rgba(50,50,50,.8)';x.lineWidth=2.5;x.beginPath();x.ellipse(hx,hy,62,52,0,0,7);x.stroke();for(let f=0;f<4;f++){const a=-1.2+f*.35;x.beginPath();x.moveTo(hx+Math.cos(a)*55*s,hy+Math.sin(a)*45);x.lineTo(hx+Math.cos(a)*120*s,hy+Math.sin(a)*95);x.stroke()}
    x.beginPath();x.moveTo(hx-50*s,hy+30);x.lineTo(hx-95*s,hy+70);x.stroke();x.fillStyle='rgba(40,40,40,.85)';[[0,0,9],[-20,15,7],[18,-12,6],[25,18,7]].forEach(([dx,dy,sz])=>drop(x,hx+dx,hy+dy,sz))});
  x.fillStyle='rgba(40,40,40,.7)';x.font='italic 24px Bask';x.fillText('Fig. 1 — (dibujo)',70,580);CASE=c}
function caseShot(g,t){const u=t-LT(1);tableBG(ins);buildCase();const k=ez(u,0,10.6);const s=lerp(1.0,1.16,k),fx=lerp(CSW/2,CSW*.45,k),fy=lerp(CSH*.55,CSH*.62,k);
  ins.save();insXf(ins,fx,fy,W/2,H*.56,s,lerp(-.025,-.008,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(CASE,0,0);ins.shadowColor='transparent';
  const pen='rgba(20,20,20,.92)';
  writeOn(ins,'HEMATIDROSIS',70,700,seg01(u,1.2,2.2),'700 86px Hand',pen,1.3,51);
  const ku=seg01(u,2.2,2.7);if(ku>0)penPath(ins,[[64,720],[640,712]],ku,pen,5);
  writeOn(ins,'mujer, 21 años',70,860,seg01(u,6.1,7.3),'700 62px Hand',pen,1.2,57);
  writeOn(ins,'sangra por la CARA',70,960,seg01(u,7.6,8.7),'700 62px Hand',pen,1.2,61);
  writeOn(ins,'y las PALMAS',70,1050,seg01(u,8.8,9.6),'700 62px Hand',pen,1.2,67);
  const kc=seg01(u,8.9,9.8);if(kc>0){ins.strokeStyle=pen;ins.lineWidth=4;ins.beginPath();for(let i=0;i<=60*kc;i++){const a=-2+i/60*6.6;ins.lineTo(300+Math.cos(a)*175,380+Math.sin(a)*215)}ins.stroke()}
  stampTxt(ins,640,1210,.85*ez(u,.4,.7),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:0,sep:0,soft:.8,con:1.12});SHOT={kind:'ins',label:'RECREACIÓN',sub:'CASO CLÍNICO · FLORENCIA · 2017'}}
// ---------- las notas: cuándo le pasaba ----------
const NTW=900,NTH=1420;let NOTES=null;
function buildNotes(){if(NOTES)return;const [c,x]=OFF(NTW,NTH);paperClip(x,NTW,NTH,'rgb(232,230,224)',97);x.fillStyle='rgba(30,30,30,.8)';x.font='700 italic 34px Bask';x.textAlign='left';x.fillText('Notas — episodios',70,100);
  x.strokeStyle='rgba(90,90,90,.3)';x.lineWidth=1;for(let y=150;y<NTH-60;y+=46){x.beginPath();x.moveTo(60,y);x.lineTo(NTW-60,y);x.stroke()}fakeText(x,70,170,760,3,46,131,null,'rgba(50,50,50,.45)');NOTES=c}
function notesShot(g,t){const u=t-LT(2);tableBG(ins);buildNotes();const k=ez(u,0,6.6);const s=lerp(1.0,1.1,k);
  ins.save();insXf(ins,NTW/2,lerp(NTH*.52,NTH*.58,k),W/2,H*.56,s,lerp(.02,0,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NOTES,0,0);ins.shadowColor='transparent';
  const ink='rgba(20,20,40,.92)';
  writeOn(ins,'— con angustia o',70,640,seg01(u,.1,1.0),'700 56px Hand',ink,1,71);writeOn(ins,'   miedo extremo',70,720,seg01(u,1.0,1.9),'700 56px Hand',ink,1,73);
  writeOn(ins,'— a veces, DORMIDA',70,840,seg01(u,2.5,3.7),'700 56px Hand',ink,1,79);const ku=seg01(u,3.6,3.9);if(ku>0)penPath(ins,[[372,856],[640,852]],ku,ink,4);
  writeOn(ins,'— de 1 a 5 minutos',70,960,seg01(u,4.1,5.2),'700 56px Hand',ink,1,83);
  // la línea de tiempo con las gotas
  const kt=seg01(u,4.6,5.8);if(kt>0){penPath(ins,[[110,1120],[790,1120]],kt,ink,4);for(let i=0;i<=5;i++){if(i/5>kt)break;const X=110+i*136;penPath(ins,[[X,1100],[X,1140]],1,ink,3);ins.fillStyle=ink;ins.font='700 40px Hand';ins.textAlign='center';ins.fillText(i+'′',X,1190)}
    ins.fillStyle='rgba(20,20,20,.9)';for(let i=0;i<Math.floor(kt*9);i++)drop(ins,130+i*72,1070-(i%2)*14,9)}
  stampTxt(ins,620,1300,.85*ez(u,.3,.6),'RECREACIÓN',.08);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:0,sep:0,soft:.8,con:1.12});SHOT={kind:'ins',label:'RECREACIÓN',sub:'NOTAS DEL CASO · 2017'}}
