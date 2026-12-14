// ================== PLANOS ==================
const CAMW={x:-.2,y:1.5,z:-.9,yaw:0,pitch:-.1,F:640};
const CAMM={x:-1.0,y:1.32,z:.45,yaw:-.12,pitch:-.12,F:700};
const fMan=()=>feedPt(-1.36,1.05,2.42),fHead=()=>feedPt(-1.34,1.2,2.45),fFig=()=>feedPt(-2.05,1.55,2.45),fLean=()=>feedPt(-1.55,1.3,2.45),fRef=()=>{const p=feedPt(-1.4,1.2,2.55);return [TVW-p[0],p[1]]};
const SC={
  hook:(g,t,ks)=>tvShot(g,t,ks,{s0:1.0,s1:1.62,dur:6.4}),
  rule:(g,t,ks)=>zshot(g,t,ks,CAMW,[-.15,1.0,2.6],1.22,1.42,LD(1)),
  sleep:(g,t,ks)=>zshot(g,t,ks,CAMM,[-1.3,1.02,2.45],1.25,1.55,LD(2)),
  n1:(g,t,ks)=>tvShot(g,t,ks,{s0:1.2,s1:2.4,dur:LD(3)}),
  n2:(g,t,ks)=>tvShot(g,t,ks,{s0:1.75,s1:2.05,dur:LD(4)}),
  breath:(g,t,ks)=>zshot(g,t,ks,CAMW,[-1.1,1.0,2.5],1.5,1.7,LD(5),[-.5,1.0,2.6]),
  n3:(g,t,ks)=>tvShot(g,t,ks,{s0:1.12,s1:1.32,dur:LD(6)}),
  mine:(g,t,ks)=>tvShot(g,t,ks,{s0:1.3,s1:1.7,dur:LD(7),f0:fMan}),
  hand:(g,t,ks)=>ks<1.6?zshot(g,t,ks,CAMM,[-1.15,1.12,2.45],1.4,1.55,1.6):tvShot(g,t,ks-1.6,{s0:1.6,s1:1.8,dur:LD(8)-1.6,f0:fMan}),
  behind:(g,t,ks)=>tvShot(g,t,ks,{s0:1.45,s1:1.95,dur:LD(9),f0:fMan,f1:fFig}),
  turn:(g,t,ks)=>zshot(g,t,ks,CAMW,[-1.6,1.25,2.5],1.65,1.85,LD(10),null,{hhA:.35}),
  lean:(g,t,ks)=>window.COVERMODE?tvShot(g,t,ks,{s0:1.32,cx:540,cy:640}):tvShot(g,t,ks,{s0:1.8,s1:2.15,dur:LD(11),f0:fLean,shake:1.2}),
  off:(g,t,ks)=>t<T_OFF?zshot(g,t,ks,CAMW,[-.85,.88,2.45],1.85,1.95,.95,null,{hhA:.4}):tvShot(g,t,t-T_OFF,{s0:1.15,s1:1.2,dur:1.3}),
  glass:(g,t,ks)=>tvShot(g,t,ks,{s0:1.15,s1:1.6,dur:LD(13),f0:fRef}),
  face:(g,t,ks)=>reflShot(g,t,ks,{F0:1850,F1:2350,dur:LD(14)}),
  dawn:(g,t,ks)=>zshot(g,t,ks,CAMW,[-.2,1.15,2.8],1.18,1.3,LD(15)),
  day:(g,t,ks)=>reflShot(g,t,ks,{F0:2250,F1:2350,dur:LD(16)}),
  on:(g,t,ks)=>t>=T_ON-.15&&t<T_ON+1.1?tvShot(g,t,t-T_ON+.15,{s0:1.05,s1:1.12,dur:1.25}):zshot(g,t,ks,CAMW,[-.3,1.0,2.6],1.25,1.4,LD(17),null,{hhA:t>T_ON?.5:.2}),
  empty:(g,t,ks)=>tvShot(g,t,ks,{s0:1.3,s1:2.3,dur:LD(18)}),
  end:(g,t,ks)=>zshot(g,t,ks,CAMW,[-1.6,1.45,2.55],1.55,1.75,LD(19))};
// ================== MARCAS DE LA VISTA ==================
window.COVER_AT=LT(11)+2.0;
window.DATE=(L,t)=>clockStr(t);
window.GLITCH=(t,L,k)=>{let a=0;const sp=(c,d,v)=>{if(t>c-.04&&t<c+d)a=Math.max(a,v)};
  sp(T_DISS-.45,.6,.5);sp(T_FIG,.35,.6);sp(LT(11),.3,.55);sp(T_OFF,.12,.35);sp(LT(14),.35,.6);sp(T_ON,.3,.5);
  if(L.i===3&&k<.2)a=Math.max(a,.3);if(L.i===18&&k<.25)a=Math.max(a,.35);return a};
const LABEL=i=>i<=2?'CANAL 1':i===3?'NOCHE 1':i<=5?'NOCHE 2':i<=14?'NOCHE 3':i<=16?'AMANECER':'NOCHE 4';
function osd(g,t,date){if(!date)return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  g.fillStyle='rgba(240,240,232,.82)';g.beginPath();g.moveTo(74,238);g.lineTo(74,272);g.lineTo(102,255);g.closePath();g.fill();g.fillText('PLAY',114,270);
  g.textAlign='right';g.fillStyle='rgba(240,240,232,.9)';g.fillText(date,W-70,270);g.font='46px VT';g.fillStyle='rgba(240,240,232,.7)';g.fillText(LABEL(lineAt(t).i),W-70,322);g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'dark',end:LT(15)+.5}],[LT(15)+.5,'zone',{kind:'nbdawn',end:LT(17)}],[LT(17),'zone',{kind:'dark',end:TL.dur}]];
  // el pitido de la carta (1 kHz por el altavoz de la tele); en la segunda noche se vuelve una respiración
  ex.push([0,'tone1k',{end:LT(5)+.3,gain:.02}],[LT(5)+.3,'tonebreath',{end:LT(6)+.05,gain:.02}]);
  ex.push([0,'hum50',{end:T_OFF,gain:.05}],[T_ON+.1,'hum50',{end:TL.dur,gain:.05}]);
  // tercera noche: sin carta, nieve; la imagen rueda y sale el salón
  ex.push([LT(6)+.05,'nosignal',{end:T_DISS+.2}],[T_DISS-.45,'roll'],[T_DISS+.1,'roomtone',{end:T_OFF}]);
  // la figura aparece detrás del sofá; el corazón sube hasta que entra la luz
  ex.push([T_FIG,'sub',{end:T_FIG+1.4}],[T_FIG+.4,'heart',{end:LT(15)+.6,bpm0:84,bpm1:146}]);
  ex.push([LT(10)+.3,'breath3',{end:LT(12)+.2}]);
  ex.push([LT(11),'sub',{end:LT(11)+1.2}]);
  // el mando: lo coge de la mesa (pickup del personaje), clic del botón y el tubo que se apaga
  ex.push([T_OFF-.03,'remclick'],[T_OFF,'crtoff'],[T_OFF+.25,'crackle',{dur:.9}]);
  // en el reflejo: algo respira pegado a su oreja
  ex.push([LT(14)+.1,'sub',{end:LT(14)+1.6}],[LT(14)+.25,'monbreath',{end:LT(15)+.2,gain:.8}]);
  // la tele se enciende sola: golpe, desmagnetizado, crepitar de estática y el pitido otra vez
  ex.push([T_ON,'crton'],[T_ON+.35,'tone1k',{end:TL.dur,gain:.02}]);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
