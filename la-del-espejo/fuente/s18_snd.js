// ================== SONIDO (anclado a lo que se ve) ==================
const K0S=cam3(CAM0);const pan0=p=>{const q=K0S.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const PL=pan0(HEAD0),PM=pan0(RHEAD),PDOOR=-.7,PTIM=pan0([.32,.95,2.54]);
const zoomS=(t0,list)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05}));
const penS=(t0,list,g=.27)=>list.forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:g}));
// ---------- ambientes ----------
[[0,LT(1),'b18lamp'],[LT(1),LT(3),'ins16'],[LT(3),LT(3)+SET_OFF,'b18on'],[LT(3)+SET_OFF,LT(8)+D_OFF,'b18lamp'],[LT(8)+D_OFF,LT(10)+L_ON,'b18ir'],[LT(10)+L_ON,LT(11),'b18lamp'],
 [LT(11),LT(12),'ins16'],[LT(12),LT(14)+E_END,'b18lamp'],[LT(15),DUR,'ph18']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// el temporizador de cocina: tic-tac todo el experimento (también a oscuras) hasta que suena a los 10 minutos
[[LT(0),LT(1)],[LT(3)+3.6,LT(11)],[LT(12),LT(12)+4.5]].forEach(([a,b])=>snd(a,'e_timer',{end:b,pan:PTIM,gain:.9}));
snd(LT(12)+4.5,'e_ring',{pan:PTIM,gain:1});
// ---------- el gancho ----------
{const t0=LT(0),t1=LT(1);snd(t0,'z_breath',{end:t1,per:4.2,v:.8,pan:PL});snd(t0+2.9,'e_drone',{end:t1,k0:.2,k1:1.1,cut:t1});zoomS(t0,[[2.9,4.0],[5.9,6.9]]);
  snd(t0+4.6,'z_sting',{gain:.75});snd(t0+6.0,'sub',{end:t1-.05,cut:t1})}
// ---------- los insertos ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.35,'z_stamp');snd(t0+1.6,'pen',{end:t0+2.2,rate:3,gain:.3});snd(t0+2.0,'z_marker',{end:t0+2.5,gain:.5});penS(t0,[[3.4,4.4],[4.6,5.8],[6.2,7.0],[7.3,8.2]]);snd(t0+8.1,'pen',{end:t0+8.5,rate:1.5,gain:.25})}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.35,'z_stamp');penS(t0,[[.2,1.0],[.7,1.9],[2.7,3.5],[3.2,3.9],[4.6,5.4],[5.1,5.8]]);snd(t0+5.9,'z_marker',{end:t0+6.5,gain:.7})}
// ---------- 1998: se sienta, pone el temporizador, apagan la luz ----------
{const t0=LT(3);snd(t0+.4,'k_cloth',{end:t0+1.0,v:.5,pan:PL});snd(t0+.9,'e_stool',{pan:PL});snd(t0+2.4,'k_cloth',{end:t0+2.9,v:.5,pan:PL});snd(t0+2.95,'click',{pan:PTIM});
  snd(t0+3.0,'e_timer',{end:t0+3.6,pan:PTIM,gain:1.6});zoomS(t0,[[3.0,4.2]]);snd(t0+SET_OFF-.03,'e_switch',{pan:-.55,gain:1});snd(t0+SET_OFF,'sub',{end:LT(4),cut:LT(4)})}
// ---------- minuto 3: los ojos ----------
{const t0=LT(4),t1=LT(5);snd(t0,'z_breath',{end:t1,per:4.4,v:.7,pan:PL});snd(t0+1.4,'e_drone',{end:t1,k0:.2,k1:1.0,cut:t1});zoomS(t0,[[1.9,2.9]]);snd(t0+2.15,'z_sting',{gain:.85})}
// ---------- minuto 6: la mujer mayor ----------
{const t0=LT(5),t1=LT(6);snd(t0,'z_breath',{end:t1,per:4.4,v:.7,pan:PL});snd(t0+1.2,'e_drone',{end:t1,k0:.3,k1:1.2,cut:t1});snd(t0+1.25,'glitch');snd(t0+1.8,'z_sting',{gain:.85});snd(t0+2.7,'sub',{end:t1-.05,cut:t1})}
// ---------- minuto 9: cierra los ojos; el reflejo, no ----------
{const t0=LT(6),t1=LT(7);snd(t0,'z_breath',{end:t1,per:4.0,v:.7,pan:PL});snd(t0+2.4,'k_cloth',{end:t0+2.9,v:.4,pan:PL});zoomS(t0,[[3.4,4.4]]);snd(t0+3.42,'z_sting',{gain:.95});snd(t0+3.5,'e_drone',{end:t1+1.5,k0:.4,k1:1.0})}
// ---------- se gira; el reflejo se queda mirando ----------
{const t0=LT(7),t1=LT(8);snd(t0+1.2,'e_stool',{pan:PL,gain:1.3});snd(t0+1.2,'k_cloth',{end:t0+2.3,v:.6,pan:PL});zoomS(t0,[[3.2,4.6]]);snd(t0+2.75,'z_sting',{gain:.9});snd(t0+3.3,'tinnitus',{end:t1-.05})}
// ---------- se va la luz; el modo noche ----------
{const t0=LT(8),t1=LT(9);snd(t0+D_OFF-.58,'e_lampoff',{pan:-.6,gain:1});snd(t0+D_NIGHT-.12,'e_nightbeep',{pan:.2});snd(t0+D_NIGHT,'sub',{end:t1+1.2})}
// ---------- tres golpes desde dentro ----------
{const t0=LT(9),t1=LT(10);snd(t0+1.0,'e_drone',{end:t1,k0:.3,k1:1.2,cut:t1});snd(t0+1.6,'k_cloth',{end:t0+2.6,v:.35,pan:PM});
  KN.forEach((k,i)=>{snd(t0+k,'e_knock',{pan:PM,gain:1+.15*i});snd(t0+k-.02,'glitch')});snd(t0+KN[2]+.05,'z_sting',{gain:1})}
// ---------- vuelve la luz; la sonrisa ----------
{const t0=LT(10),t1=LT(11);snd(t0+L_ON,'e_lampon',{pan:-.5});snd(t0+L_ON,'hit2');zoomS(t0,[[1.4,2.5]]);snd(t0+1.45,'e_smile',{pan:PL});snd(t0+1.5,'z_sting',{gain:.8});snd(t0+2.4,'tinnitus',{end:t1-.05})}
// ---------- el archivo familiar ----------
{const t0=LT(11);snd(t0+.05,'paper');snd(t0+3.3,'paper');snd(t0+3.3+.8,'z_marker',{end:t0+3.3+1.4,gain:.7});snd(t0+3.3+1.0,'pen',{end:t0+3.3+1.7,rate:2.6,gain:.3});
  snd(t0+3.3+2.6,'z_marker',{end:t0+3.3+3.2,gain:.7});snd(t0+3.3+2.9,'pen',{end:t0+3.3+3.6,rate:2.6,gain:.3});snd(t0+3.3+3.0,'z_sting',{gain:.7})}
// ---------- se levanta y se va ----------
{const t0=LT(12);snd(t0+T_UP[0],'e_stool',{pan:PL,gain:1.2});snd(t0+T_UP[0],'k_cloth',{end:t0+T_UP[1],v:.6,pan:PL});
  for(let u=T_WALK[0]+.2,i=0;u<T_WALK[1];u+=.5,i++){const p=TWALK.at(TWALK.L*ez(u,T_WALK[0],T_WALK[1]));snd(t0+u,'step',{surf:'tile',gain:.38*(1-.4*i/7),pan:clamp(-.2-.12*i,-.8,0)})}
  snd(t0+T_DOOR[0]-.1,'e_door',{pan:PDOOR});snd(t0+1.8,'z_sting',{gain:.7})}
// ---------- la de verdad, dentro ----------
{const t0=LT(13),t1=LT(14);snd(t0+.6,'glitch');snd(t0+.62,'e_knock',{pan:PM,gain:.6});snd(t0+.64,'z_sting',{gain:1.1});snd(t0+.7,'e_drone',{end:t1,k0:.5,k1:1.3,cut:t1});zoomS(t0,[[.6,1.6]]);snd(t0+1.0,'tinnitus',{end:t1})}
// ---------- se acaba la cinta ----------
{const t0=LT(14),t1=LT(15);snd(t0,'e_drone',{end:t0+E_END,k0:1.2,k1:1.8,cut:t0+E_END});zoomS(t0,[[.4,2.9]]);snd(t0+E_END-.15,'e_tapeend');snd(t0+E_END,'z_tapecut');snd(t0+E_END,'z_static',{end:t0+E_END+.5})}
// ---------- la pantalla negra: tres golpes en el cristal; la cartela ----------
{const t0=LT(15);[2.55,2.95,3.35].forEach((k,i)=>snd(t0+k,'e_knockph',{gain:1+.1*i}));snd(t0+.6,'sub',{end:t0+3.4,cut:t0+3.5});snd(t0+LS_TITLE,'hit');snd(t0+LS_TITLE,'w_title')}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
