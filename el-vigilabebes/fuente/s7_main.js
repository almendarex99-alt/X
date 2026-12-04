// ================== PLANOS ==================
const CAMW2={x:-.15,y:1.62,z:-1.0,yaw:.18,pitch:-.13,F:640};
const CAMT={x:.9,y:1.5,z:-1.0,yaw:.5,pitch:-.08,F:640};
const CAMH2={x:-1.2,y:1.5,z:-.5,yaw:-.74,pitch:-.1,F:700};
function hallCam(t){const st=evalChar(HAL,t);return {x:clamp(st.x-.6,-3.2,3.0),y:1.5,z:-.5,yaw:0,pitch:-.1,F:680}}
const blackMon=(g,t,ks,o)=>monitorShot(g,t,ks,Object.assign({s0:2.0,s1:2.2,dur:4,fz0:1,bgc:'#020303'},o||{}));
const SC={
  hook:(g,t,ks)=>monitorShot(g,t,ks,{s0:1.9,s1:2.1,dur:5.8,fz0:1,fz1:1.3,focus:()=>irPt(-.35,1.2,3.05),eyeshine:hookEye,glowBg:1}),
  setup:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[.12,1.0,2.55],1.2,1.6,4.7),
  night:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[.12,.98,2.55],1.2,1.75,4.5,null,{br:1.7}),
  hum:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[.12,.98,2.55],1.7,2.15,2.8,null,{br:1.6}),
  screen:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.0,s1:2.1,dur:5.2,fz0:1,fz1:1.2,focus:()=>irPt(-.15,1.0,3.05)}),
  shadow:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.15,s1:2.3,dur:2.2,fz0:1.3,fz1:1.55,focus:t=>entBody(t)}),
  turn:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.2,s1:2.45,dur:2.3,fz0:1.9,fz1:3.6,focus:t=>entHead(t),shake:0}),
  run:(g,t,ks)=>t<T_HALL?zshotG(g,t,ks,kitFrame,CAMK,[.1,1.0,2.55],1.2,1.45,1.15,null,{br:1.5}):zshotG(g,t,ks,hallFrame,hallCam(t),charP(HAL,t,1.05),1.25,1.25,1,null,{br:1.55}),
  room:(g,t,ks)=>zshotG(g,t,ks,nurFrame,CAMN,[1.35,1.1,2.4],1.15,1.4,3.9,null,{br:t<T_LON?1.7:t<T_LOFF?.95:1.6}),
  dark:(g,t,ks)=>zshotG(g,t,ks,nurFrame,CAMN,[2.0,1.25,2.3],1.45,1.9,3.3,null,{br:t<T_LOFF?.95:1.6}),
  see:(g,t,ks)=>ks<2.0?monitorShot(g,t,ks,{s0:2.05,s1:2.15,dur:2.0,fz0:1,fz1:1.25,focus:()=>irPt(.1,1.1,3.05),hands:1,glowBg:1,cy0:960}):zshotG(g,t,ks-2.0,nurFrame,CAMN,[-.4,1.2,3.05],1.1,1.35,1.8,null,{br:1.5}),
  warn:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.3,s1:2.5,dur:1.5,fz0:3.2,fz1:3.6,focus:t=>entHead(t),shake:1.6}),
  take:(g,t,ks)=>zshotG(g,t,ks,nurFrame,CAMN,[1.5,1.15,2.4],1.25,1.4,3.9,null,{br:1.6}),
  close:(g,t,ks)=>ks<1.9?zshotG(g,t,ks,hallFrame,CAMH2,[-3.85,1.15,2.15],1.2,1.5,1.9,null,{br:1.6}):monitorShot(g,t,ks-1.9,{s0:2.05,s1:2.15,dur:2.0,fz0:1.1,fz1:1.3,focus:()=>irPt(.45,.9,3.05),hands:1,glowBg:1,cy0:960}),
  tape:(g,t,ks)=>ks<1.4?zshotG(g,t,ks,(tt,c,o)=>nurFrame(tt,c,Object.assign({who:'tap',stool:1,mode:'dawn'},o)),CAMT,[2.3,1.9,.9],1.15,1.5,1.4,null,{br:1.15}):t<LT(14)+3.4?camClose(g,t,ks-1.4):monitorShot(g,t,t-LT(14)-3.4,{s0:2.1,s1:2.2,dur:2.0,fz0:1.1,hands:1,glowBg:1,cy0:960,focus:()=>irPt(.45,.9,3.05)}),
  black:(g,t,ks)=>blackMon(g,t,ks,{s0:2.0,s1:2.25,dur:3.0,glowBg:.5}),
  night2:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[.08,.98,2.55],1.35,1.95,5.8,null,{br:1.75}),
  smile:(g,t,ks)=>babyFaceShot(g,t,ks),
  lull:(g,t,ks)=>blackMon(g,t,ks,{s0:2.2,s1:2.45,dur:3.6,glowBg:.8,over:(g2,t2,k2,m)=>{const e=clamp((t2-(LT(18)+1.9))/1.1);if(e<=0)return;const sx=m.bx,sy=m.by-140*m.s;[-1,1].forEach(d=>{glowAt(g2,sx+d*36*m.s,sy-22*m.s,34*m.s,[230,255,235],.55*e);g2.fillStyle=`rgba(240,255,245,${.9*e})`;g2.beginPath();g2.arc(sx+d*36*m.s,sy-22*m.s,3.4*m.s,0,7);g2.fill()})}})};
// ================== MARCAS DE LA VISTA ==================
window.COVER_AT=LT(6)+1.55;
window.DATE=(L,t)=>clockStr(t);
window.GLITCH=(t,L,k)=>{let a=0;
  if(t>T_ENT-.05&&t<T_ENT+.55)a=Math.max(a,.55);if(t>T_TURN1-.05&&t<T_TURN1+.2)a=Math.max(a,.5);if(L.i===6&&k<.3)a=Math.max(a,.4);
  if(L.i===11&&k<.4)a=Math.max(a,.5);if(t>T_FING-.05&&t<T_FING+.2)a=Math.max(a,.3);
  if(t>T_TAPE-.05&&t<T_TAPE+.4)a=Math.max(a,.6);if(t>T_LON-.03&&t<T_LON+.15)a=Math.max(a,.25);if(t>T_LOFF-.03&&t<T_LOFF+.12)a=Math.max(a,.25);
  if(L.i===3&&k<.25)a=Math.max(a,.35);if(L.i===18&&k<.3)a=Math.max(a,.5);if(t>T_STAND+.5&&t<T_STAND+.65)a=Math.max(a,.4);
  return a};
function osd(g,t,date){if(!date)return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  g.fillStyle='rgba(240,240,232,.82)';g.beginPath();g.moveTo(74,238);g.lineTo(74,272);g.lineTo(102,255);g.closePath();g.fill();g.fillText('PLAY',114,270);
  g.textAlign='right';g.fillStyle='rgba(240,240,232,.9)';g.fillText(date,W-70,270);g.font='46px VT';g.fillStyle='rgba(240,240,232,.7)';
  const L=lineAt(t).i;g.fillText(L<=0?'CAM 1 · IR':L<=3?'COCINA':L<=6?'CAM 1 · IR':L===7&&t>=T_HALL?'PASILLO':L===7?'COCINA':L<=12&&!(L===10&&t<LT(10)+2)&&L!==11?'CUARTO':L<=12?'CAM 1 · IR':L===13?(t<LT(13)+1.9?'PASILLO':'CAM 1 · IR'):L===14?(t<LT(14)+3.9?'CUARTO':'CAM 1 · IR'):L===15?'CAM 1 · OFF':L<=16?'COCINA':L===17?'COCINA':'CAM 1 · OFF',W-70,322);g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'dark',end:LT(14)}],[LT(14),'zone',{kind:'nbdawn',end:LT(15)+.1}],[LT(15)+.1,'zone',{kind:'dark',end:TL.dur}]];
  // el monitor: siseo de la señal analógica, con chasquidos de interferencia; más presente cuando la cámara ya está muerta
  ex.push([0,'monhiss',{end:T_TAPE,gain:.034}],[T_TAPE,'monhiss',{end:TL.dur,gain:.052}]);
  ex.push([LT(1),'clocktick',{end:LT(3)}],[LT(16),'clocktick',{end:LT(17)}]);
  // cocina: dejar el monitor, la silla, levantarse de golpe
  ex.push([LT(2)+2.75,'monwhisper',{end:LT(3)}]);
  // apertura del VOX cuando el monitor "habla"
  [LT(3),LT(11),LT(18)].forEach(a=>ex.push([a-.05,'squelch']));
  // la criatura entra en la imagen: golpe grave y un chasquido de la señal
  ex.push([T_ENT-.05,'glitch'],[T_ENT,'sub',{end:T_ENT+1.6}]);
  ex.push([T_TURN1-.05,'hit'],[T_TURN0,'sub',{end:LT(7)+.2}]);
  ex.push([LT(5)+.2,'heart',{end:LT(13)+2.6,bpm0:66,bpm1:150}]);
  // pasillo y cuarto: pasos (salen de las teclas del personaje), puerta, interruptor
  ex.push([LT(8)-.3,'creak'],[T_LON-.05,'swclick'],[T_LOFF-.05,'swclick']);
  ex.push([T_LON+.02,'buzzon']);
  ex.push([LT(8)+.2,'babybreath',{end:T_LIFT}],[LT(10),'breath3',{end:LT(12)+.5}]);
  ex.push([T_FING,'sub',{end:LT(12)+.3}]);
  // levanta a Lía: tela, quejidito, y el retroceso
  ex.push([T_LIFT-.2,'cloth'],[T_LIFT+.1,'babybreath',{end:LT(13)}]);
  ex.push([LT(13)+1.62,'doorclose'],[LT(13)+1.72,'latch']);
  // amanecer: cinta aislante sobre los LED
  stripAt.forEach(a=>{ex.push([a-.12,'tapetear'],[a+.33,'tapepress'])});
  ex.push([T_TAPE,'nosignal',{end:T_TAPE+.35}],[T_TAPE+.05,'radiodie']);
  // sin imagen: se oye respirar por el micro, justo al ritmo de la barra de LED
  ex.push([T_BR0,'monbreath',{end:LT(18)-.15,gain:1}]);
  ex.push([LT(16)+.1,'babybreath',{end:LT(17)+.2}],[LT(16)+3.0,'heart',{end:LT(17)+2.0,bpm0:104,bpm1:142}]);
  ex.push([LT(17)+2.3,'babygiggle']);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
