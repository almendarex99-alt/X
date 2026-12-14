// ================== SONIDO (anclado a lo que se ve: el zoom, la sangre, el mando, el vídeo, los pasos, la mano) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
const PH=pan1(HF),PTV=pan2([0,.76,3.97]),PNAR=pan2([NAR_X,1,SEAT_Z]),PHER=pan2([HER_X,1,SEAT_Z]);
const zoomS=(t0,list)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05}));
const dropsS=(a,b,step,s,v,pan,seed)=>{let t=a,i=0;while(t<b){snd(t,'m_drop',{s,v:v*(.6+.4*hash(seed+i)),pan});t+=step*(.6+.8*hash(seed*3+i));i++}};
// ---------- ambientes ----------
[[0,LT(1),'b17ir'],[LT(1),LT(3),'ins16'],[LT(3),LT(4),'b17day'],[LT(4),LT(6),'b17ir'],[LT(6),LT(10),'s17tv'],[LT(10),LT(10)+C_STATIC,'b17ir'],
 [LT(11),LT(11)+1.75,'b17day'],[LT(11)+1.75,LT(12),'s17day'],[LT(12),LT(13),'ph17'],[LT(13),LT(15)+L_STATIC,'b17ir26']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: dormida, sangrando, y el zoom que se acerca ----------
{const t0=LT(0),t1=LT(1);snd(t0,'z_breath',{end:t1,per:4.4,v:1.3,pan:PH});snd(t0+.3,'m_ooze',{end:t1-.05,k0:.55,k1:1.35,pan:PH,cut:t1});
  zoomS(t0,[[1.6,3.5],[4.7,7.6]]);dropsS(t0+.8,t1-.3,1.1,'cloth',.8,PH,3);snd(t0+5.6,'sub',{end:t1-.05,cut:t1})}
// ---------- los insertos: el caso clínico y las notas ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.55,'z_stamp');snd(t0+1.2,'pen',{end:t0+2.2,rate:3,gain:.3});snd(t0+2.2,'pen',{end:t0+2.7,rate:1.5,gain:.25});
  [[6.1,7.3],[7.6,8.7],[8.8,9.6]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.28}));snd(t0+8.9,'z_marker',{end:t0+9.8,gain:.7,pan:.1})}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.5,'z_stamp');[[.1,1.0],[1.0,1.9],[2.5,3.7],[3.6,3.9],[4.1,5.2],[4.6,5.8]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.26}))}
// ---------- 15-03, de día: sentada a los pies de la cama; mira a la cámara ----------
{const t0=LT(3);snd(t0+.3,'z_bed',{end:t0+.9,v:.6,thump:.2});zoomS(t0,[[2.2,3.2],[4.6,5.4]]);snd(t0+5.2,'sub',{end:t0+5.95,cut:t0+6.0});snd(t0+6.0,'hit2')}
// ---------- 16-03: la cámara de infrarrojos; a las 3:07 empieza a sudar sangre; abre los ojos y mira a la cámara ----------
{const t0=LT(4),tb=DAYS.cam.s0,on=(T307+.64)-tb;snd(t0,'z_breath',{end:LT(5)+2.4,per:4.2,v:1.2,pan:PH});zoomS(t0,[[2.3,3.6]]);
  snd(t0+on,'m_ooze',{end:LT(6),k0:.05,k1:.9,pan:PH,cut:LT(6)});dropsS(t0+on+1.6,LT(6)-.2,1.3,'cloth',.7,PH,7)}
{const t0=LT(5);zoomS(t0,[[.45,1.5],[1.5,2.3],[2.3,4.5]]);snd(t0+1.8,'sub',{end:t0+2.45,cut:t0+2.47});snd(t0+2.45,'k_lid',{v:1.2,pan:PH});snd(t0+2.47,'hit2');snd(t0+2.5,'z_sting',{gain:1});
  snd(t0+2.5,'m_pant',{end:LT(6)-.05,per:1.6,shake:.3,v:.6,pan:PH,cut:LT(6)});snd(t0+3.75,'tinnitus',{end:LT(6)-.05})}
// ---------- 17-03: el salón; el mando, PLAY, STOP, PLAY. Arriba, en el dormitorio, sangra a la vez ----------
{const tA=LT(6);snd(tA+.3,'k_cloth',{end:tA+.8,v:.4,pan:PNAR});snd(tA+2.2,'m_remote',{pan:PNAR});snd(tA+2.3,'vcrplay',{pan:PTV,gain:.4});snd(tA+2.36,'m_crt',{pan:PTV});
  const tS=LT(7)+3.83,tP=LT(7)+4.88;snd(tA+2.4,'m_tapeaud',{end:tS,pan:PTV,cut:tS});snd(tS-.08,'m_remote',{pan:PNAR});snd(tS,'vcrstop',{pan:PTV});snd(tS+.04,'m_crt',{pan:PTV,v:.8});
  snd(tP-.08,'m_remote',{pan:PNAR});snd(tP,'vcrplay',{pan:PTV,gain:.4});snd(tP+.06,'m_crt',{pan:PTV});snd(tP+.1,'m_tapeaud',{end:LT(10),pan:PTV,cut:LT(10)});
  // la parte de arriba de la pantalla partida: su respiración y la sangre, que se paran con el STOP y vuelven con el PLAY
  const t0=LT(7),on=t0+2.2;snd(t0,'z_breath',{end:on,per:4.2,v:.9});snd(on,'m_ooze',{end:tS,k0:.15,k1:.8,cut:tS+.02});snd(on+.2,'m_pant',{end:tS,per:1.3,shake:.4,v:.5,cut:tS+.02});
  snd(tS+.05,'z_breath',{end:tP,per:3.4,v:.9,cut:tP});snd(tP+.05,'m_ooze',{end:LT(8),k0:.8,k1:1.3,cut:LT(8)});snd(tP+.05,'m_pant',{end:LT(8),per:1.0,shake:.6,v:.6,cut:LT(8)});
  snd(tS-.3,'sub',{end:tS,cut:tS+.02});snd(tP+.12,'hit2')}
// ---------- se da cuenta: el zoom a la tele, ella mirando desde la pantalla ----------
{const t0=LT(8);snd(t0+1.8,'k_cloth',{end:t0+2.6,v:.5,pan:PNAR});zoomS(t0,[[.8,4.4]]);snd(t0,'heart',{end:LT(9),bpm0:64,bpm1:92});snd(t0+3.0,'sub',{end:LT(9)-.02,cut:LT(9)})}
// ---------- el hermano: se gira, y luego se inclina hacia la tele ----------
{const t0=LT(9);snd(t0+.8,'k_cloth',{end:t0+1.2,v:.5,pan:PHER});snd(t0+2.25,'k_cloth',{end:t0+3.0,v:.6,pan:PHER});snd(t0+2.3,'creak',{end:t0+2.9});snd(t0+2.6,'sub',{end:LT(10)-.02,cut:LT(10)})}
// ---------- 18-03, 03:08: se incorpora llorando sangre, salto, va hasta la cámara y la tapa con la mano ----------
{const t0=LT(10),pc=pan1([.36,1.25,2.6]);snd(t0,'z_bed',{end:t0+.9,v:1,thump:.4,pan:pc});snd(t0+.1,'m_pant',{end:t0+C_SKIP,per:.9,shake:.8,v:.9,pan:pc,cut:t0+C_SKIP});
  snd(t0+.1,'m_ooze',{end:t0+C_SKIP,k0:1.2,k1:1.6,pan:pc,cut:t0+C_SKIP});[.5,.85,1.25,1.6].forEach((u,i)=>snd(t0+u,'m_drop',{s:'cloth',v:.9,pan:pc}));
  snd(t0+C_SKIP,'hit2');snd(t0+C_SKIP+.02,'z_gasp',{gain:.6});
  for(let u=C_WALK[0]+.05,i=0;u<C_WALK[1];u+=.56,i++)snd(t0+u,'m_bare',{wet:1,v:.8+.15*i,pan:pan1([1.02,.1,lerp(2.3,1.08,clamp((u-C_WALK[0])/(C_WALK[1]-C_WALK[0]),0,1))])});
  dropsS(t0+C_SKIP+.15,t0+C_COVER,.33,'wood',1,pan1([1.0,0,1.6]),21);
  snd(t0+C_SKIP+.1,'m_pant',{end:t0+C_COVER,per:.8,shake:.9,v:1.2,pan:.3,cut:t0+C_COVER});snd(t0+C_UP[0],'sub',{end:t0+C_COVER,cut:t0+C_COVER+.02});
  snd(t0+C_ARM[0],'k_cloth',{end:t0+C_ARM[1],v:.7,pan:.3});
  snd(t0+C_COVER,'m_lenshit',{v:1});snd(t0+C_COVER,'hit');snd(t0+C_COVER+.02,'z_sting',{gain:1.1});
  snd(t0+C_COVER+.1,'m_pant',{end:t0+C_STATIC,per:.85,shake:1,v:.7,cut:t0+C_STATIC});
  snd(t0+C_COVER+.75,'m_smear',{end:t0+C_STATIC-.1,v:1,cut:t0+C_STATIC});
  snd(t0+C_STATIC,'z_tapecut');snd(t0+C_STATIC,'z_static',{end:LT(11)});snd(t0+C_STATIC,'hit2')}
// ---------- por la mañana: la cama sin sábanas; luego, el salón: la caja de las cintas ----------
{const t0=LT(11);zoomS(t0,[[.2,1.7]]);const tb=t0+1.75,pb=pan2([0,.6,2.95]);[.6,1.3,2.0].forEach(u=>snd(tb+u,'m_flap',{pan:pb}));snd(tb+2.5,'m_packtape',{end:tb+3.6,pan:pb,cut:LT(12)});
  snd(tb+.2,'step',{surf:'wood',gain:.5,soft:1})}
// ---------- 2026: el móvil; escribe el título, sube y le da al play ----------
{const t0=LT(12);for(let u=.15,i=0;u<1.4;u+=.075+.07*hash(i*3.3),i++)snd(t0+u,'m_tap',{v:.8+.3*hash(i)});snd(t0+1.42,'m_tap',{v:1.1});snd(t0+2.92,'notify');snd(t0+3.2,'m_tap',{v:1.3});snd(t0+3.22,'hit2')}
// ---------- esta noche: duerme tranquila; empieza a sangrar con tu play; abre los ojos; está debajo de la cámara ----------
{const t0=LT(13);snd(t0,'z_breath',{end:LT(14)+2.2,per:4.6,v:1.2,pan:PH});zoomS(t0,[[1.8,4.4]])}
{const t0=LT(14),on=(T307)-DAYS.end.s0;snd(t0+on,'m_ooze',{end:LT(15)+L_JUMP,k0:.1,k1:1.4,pan:PH,cut:LT(15)+L_JUMP});zoomS(t0,[[0,4.17]]);
  snd(t0+2.0,'m_pant',{end:LT(15)+L_JUMP,per:1.5,shake:.4,v:.6,pan:PH,cut:LT(15)+L_JUMP});dropsS(t0+on+1.2,LT(15)+L_JUMP,1.0,'cloth',.7,PH,33);snd(t0+2.6,'sub',{end:LT(15)+L_OPEN[0],cut:LT(15)+L_OPEN[0]+.02})}
{const t0=LT(15);zoomS(t0,[[0,2.19]]);snd(t0+L_OPEN[0],'k_lid',{v:1.3,pan:PH});snd(t0+L_OPEN[0]+.02,'hit2');snd(t0+L_OPEN[0]+.05,'z_sting',{gain:1});snd(t0+L_LOOK[0],'tinnitus',{end:t0+L_JUMP});
  snd(t0+L_JUMP,'hit');snd(t0+L_JUMP+.02,'z_sting',{gain:1.2});snd(t0+L_JUMP,'m_pant',{end:t0+L_STATIC,per:.75,shake:1,v:1.4,pan:.25,cut:t0+L_STATIC});
  dropsS(t0+L_JUMP+.1,t0+L_STATIC,.3,'wood',1,.2,41);snd(t0+L_JUMP+.4,'sub',{end:t0+L_STATIC,cut:t0+L_STATIC+.02});
  snd(t0+L_STATIC,'z_tapecut');snd(t0+L_STATIC,'z_static',{end:t0+L_TITLE+.15});snd(t0+L_STATIC,'hit2');snd(t0+L_TITLE,'w_title');snd(t0+L_TITLE,'hit')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
