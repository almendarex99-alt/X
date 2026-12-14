// ================== PLANOS ==================
const dp=(t,y)=>danP(t,y);
const CAMDW=[.3,1.0,2.55];
const SC={
  hook:(g,t,ks)=>radioClose(g,t,ks,{cx:304,cy:98,s0:3.0,s1:3.45,dur:5.2,L:.95}),
  find:(g,t,ks)=>zshot6(g,t,ks,CAMD,[.25,1.05,2.55],1.0,1.5,6.5),
  radio:(g,t,ks)=>zshot6(g,t,ks,CAMD,CAMDW,1.55,2.0,5.2),
  rec:(g,t,ks)=>ks<1.7?radioClose(g,t,ks,{cx:304,cy:292,s0:3.0,s1:3.3,dur:1.7,L:.95}):notebookInsert(g,t,ks-1.7,{span:LD(3)}),
  key:(g,t,ks,L)=>keyInsert(g,t,ks,L),
  decode:(g,t,ks)=>notebookInsert(g,t,ks,{span:5.6}),
  msg1:(g,t,ks)=>notebookInsert(g,t,ks,{span:3.2,zoom:1.08}),
  knock:(g,t,ks)=>{const k=ease(clamp((ks-3.2)/1.5));zshot6(g,t,0,CAMW,[lerp(.95,2.05,k),lerp(1.1,.8,k),lerp(2.4,2.05,k)],lerp(1.4,2.1,k),0,1)},
  neigh:(g,t,ks)=>doorInsert(g,t,ks,{span:5,voice:envAt(8,t)}),
  decode2:(g,t,ks)=>notebookInsert(g,t,ks,{span:4.3,shake:3,zoom:1.05,dx:-300,dy:-20}),
  msg2:(g,t,ks)=>t<LT(10)+.5?notebookInsert(g,t,ks,{span:2.3,shake:2,zoom:1.1}):zshot6(g,t,ks-.5,CAMW,dp(t,1.1),2.1,1.9,2.0),
  peep:(g,t,ks)=>{const a=LT(11)+2.2;if(t<a)return zshot6(g,t,ks,CAMW,dp(t,1.2),1.7,1.8,2.2);const k=ease(clamp((t-(LT(11)+3.0))/1.4));
    peepInsert(g,t,ks,{mode:'fake',zoom:lerp(1.25,2.3,k),px:500,py:lerp(290,925,k)})},
  lips:(g,t,ks)=>peepInsert(g,t,ks,{mode:'fake',zoom:lerp(1.7,2.9,ease(clamp(ks/1.6))),px:500,py:lerp(250,300,ease(clamp(ks/1.6)))}),
  digits:(g,t,ks)=>peepInsert(g,t,ks,{mode:'fake',zoom:lerp(2.9,1.8,ease(clamp(ks/2.9))),px:500,py:300}),
  ask:(g,t,ks)=>zshot6(g,t,ks,CAMW,dp(t,1.3),t<LT(14)+3.5?2.5:1.7,t<LT(14)+3.5?2.9:1.55,3.5),
  msg3:(g,t,ks)=>notebookInsert(g,t,ks,{span:2,nohand:1,zoom:1.08}),
  off:(g,t,ks)=>t<LT(16)+1.0?zshot6(g,t,ks,CAMD,[.3,1.1,2.5],1.55,1.9,1.4):zshot6(g,t,ks-1.0,CAMW,dp(t,.95),1.9,2.1,3.0),
  dawn:(g,t,ks)=>{const k=clamp((t-(LT(17)+.5))/4.3);peepInsert(g,t,ks,{mode:'real',x:lerp(-640,640,k),dir:1,zoom:1.05,px:500,py:480,ph:t*7})},
  end:(g,t,ks)=>zshot6(g,t,ks,CAMD,[.3,1.05,2.5],1.5,2.0,4.7),
  final:(g,t,ks)=>doorInsert(g,t,ks,{span:4.4,voice:envAt(19,t)})};
// ================== MARCAS DE LA VISTA ==================
window.COVER_AT=LT(11)+2.7;
window.DATE=(L,t)=>clockStr(t);
window.GLITCH=(t,L,k)=>{let a=0;T_KNOCK.forEach(tk=>{if(t>tk&&t<tk+.12)a=Math.max(a,.3)});
  if(L.i===6&&k<.35)a=Math.max(a,.5);if(L.i===10&&k<.3)a=Math.max(a,.5);if(L.i===11&&k>3.0&&k<3.3)a=Math.max(a,.35);if(L.i===12&&k<.2)a=Math.max(a,.3);
  if(t>T_OFF-.05&&t<T_OFF+.25)a=Math.max(a,.4);if(t>T_ON2&&t<T_ON2+.3)a=Math.max(a,.4);if(L.i===19&&k<.5)a=Math.max(a,.6);if(L.i===9&&k<.2)a=Math.max(a,.3);return a};
function osd(g,t,date){if(!date)return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  if(recOn(t)){g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,15,0,7);g.fill();g.fillStyle='rgba(240,240,232,.9)';g.fillText('REC',114,270)}
  else{g.fillStyle='rgba(240,240,232,.82)';g.beginPath();g.moveTo(74,238);g.lineTo(74,272);g.lineTo(102,255);g.closePath();g.fill();g.fillText('PLAY',114,270)}
  g.textAlign='right';g.fillStyle='rgba(240,240,232,.9)';g.fillText(date,W-70,270);g.font='46px VT';g.fillStyle='rgba(240,240,232,.7)';g.fillText(t<LT(17)?'3ºB · SALA':t<LT(18)?'3ºB · 7:00':'3ºB · NOCHE',W-70,322);g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'dark',end:LT(17)}],[LT(17),'zone',{kind:'nbdawn',end:LT(18)}],[LT(18),'zone',{kind:'dark',end:TL.dur}]];
  // la radio: barrido de sintonía (sigue la aguja), zumbido de válvulas y la señal de enganche
  const pts=[];for(let tt=.25;tt<LT(1)+4.3;tt+=.05)pts.push(+needle(tt).toFixed(3));
  ex.push([.25,'tune',{end:LT(1)+4.3,pts,stn:STN}]);
  ex.push([.25,'hum50',{end:T_OFF}],[LT(1)+4.3,'tubelock']);
  ex.push([LT(1)+4.5,'musicbox',{end:LT(2)-.1}]);
  ex.push([LT(2),'shortwave',{end:T_OFF}]);
  // grabación: tecla REC (pulsada por Daniel), motor del casete, lápiz sobre el papel
  ex.push([T_REC+.05,'reelmotor',{end:T_OFF}]);
  NBR.forEach(r=>{const s=r.raw||r.words;for(let i=0;i<s.length;i++){if(s[i]===' ')continue;ex.push([r.t0+i*r.dt,'pscr',{dur:Math.min(.3,r.dt*.9+.04)}])}});
  // fondo de números leídos por la radio mientras Daniel decodifica y mientras suena la puerta; se corta cuando ve a "Carmen"
  ex.push([LT(4),'wav',{file:'w/s6/bg/bg_a.wav',gain:.11}],[LT(11)+2.3,'silence',{end:LT(12)+.2}]);
  ex.push([LT(12)+.2,'wav',{file:'w/s6/voz/13.wav',gain:.2,pan:.2}],[LT(12)+2.5,'wav',{file:'w/s6/voz/13.wav',gain:.28,pan:.2}]);
  ex.push([LT(13)+3.05,'wav',{file:'w/s6/bg/bg_b.wav',gain:.1}]);
  // golpes en la puerta, con la lámpara que parpadea con cada uno
  T_KNOCK.forEach(tk=>{ex.push([tk,'knock'],[tk+.04,'thud',{soft:1}],[tk+.02,'buzz'])});
  ex.push([T_KNOCK[0]-.55,'step',{surf:'tile',far:1,soft:1}],[T_KNOCK[0]-.3,'step',{surf:'tile',far:1,soft:1}]);
  ex.push([LT(7)+.1,'sub',{end:T_KNOCK[0]+.3}]);
  ex.push([LT(8)+.4,'cloth'],[LT(8)+3.6,'chain'],[LT(8)+3.8,'chain']);
  
  // se acerca, mira por la mirilla, el corazón se desboca y el silencio cuando la ve
  ex.push([T_KNOCK[0]+.8,'heart',{end:LT(16),bpm0:64,bpm1:140}]);
  ex.push([LT(11)+2.2,'click'],[LT(11)+2.3,'cloth']);
  ex.push([LT(11)+3.2,'riser',{end:LT(11)+4.6}]);
  ex.push([LT(12)+.15,'sub',{end:LT(13)-.2}]);
  ex.push([LT(14)+.5,'breath3',{end:LT(14)+3.4}]);
  ex.push([LT(14)+3.4,'chain']);
  // apaga la radio: clic del interruptor, muere la válvula, silencio
  ex.push([T_OFF-.1,'swclick'],[T_OFF,'radiodie']);
  ex.push([LT(16)+.1,'heart',{end:LE(16)+.2,bpm0:140,bpm1:84}]);
  ex.push([T_SIT+.2,'cloth'],[T_SIT+.5,'thud'],[T_SIT+.65,'breath3',{end:LE(16)}]);
  // amanece: la maleta rueda por el rellano, pasos de zapato, llaves
  ex.push([LT(17)+.5,'wheels',{end:LT(17)+4.9}]);
  for(let i=0;i<8;i++)ex.push([LT(17)+.7+i*.56,'step',{surf:'tile',soft:i%2}]);
  ex.push([LT(17)+4.9,'keys'],[LT(17)+5.4,'unlock']);
  // la radio se enciende sola
  ex.push([T_ON2-.15,'tubeup'],[T_ON2,'radioon'],[T_ON2+.1,'shortwave',{end:LT(19)-.4}],[T_ON2+.1,'hum50',{end:LT(19)-.4}]);
  ex.push([T_ON2+.8,'recclick'],[T_ON2+.9,'reelmotor',{end:LT(19)-.4}]);
  ex.push([LT(19)+1.0,'chain'],[LT(19)+3.4,'knock',{soft:1}]);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
