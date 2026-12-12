// ================== SONIDO (anclado a lo que se ve) ==================
const KWS=cam3(CAMW);const pW=p=>{const q=KWS.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const P_HEAD=pW(HEAD0),P_DETS=pW(DETP),P_NS=pW([-1.34,.6,3.24]),P_BOILS=pW(P_BOIL),P_SAT=pW(SAT_AT),P_HOOKH=pW([HER_HOOK[0],1.2,HER_HOOK[1]]);
const zoomS=(t0,list,pan=.35)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05,pan}));
const stepsS=(t0,a,b,per,ty,o={})=>{for(let u=a;u<b;u+=per)snd(t0+u,ty,Object.assign({},o,typeof o.pan==='function'?{pan:o.pan((u-a)/(b-a))}:{}))};
const HEART=(a,b,per=.95)=>{for(let t=a;t<b;t+=per)snd(t,'f_heart',{muf:1,gain:.55})};
const LEND=LT(14)+L14_END;
// ---------- ambientes ----------
[[0,LT(1),'s21n'],[LT(1),LT(4),'ins16'],[LT(4),LT(4)+3.5,'s21d'],[LT(4)+3.5,LT(5),'s21o'],[LT(5),LT(5)+2.9,'s21d'],[LT(5)+2.9,LT(6),'s21o'],
 [LT(6),LT(7),'s21e'],[LT(7),LT(9),'s21d'],[LT(9),LT(10),'s21o'],[LT(10),LT(13),'s21n'],[LT(13),LEND,'s21l']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: anoche, 03:05; él dormido, ella de pie; el detector marca 0; ella mira a la cámara ----------
{const t0=LT(0);snd(0,'z_static',{end:.2,gain:.7});snd(.05,'irclick');snd(t0+.1,'z_breath',{end:LT(1),gain:1.5,pan:P_HEAD});
  snd(t0+.4,'e_drone',{end:LT(1),k0:.12,k1:.6,cut:LT(1)});zoomS(t0,[[2.3,3.3],[5.9,6.8]]);
  snd(t0+7.98,'hit2');snd(t0+8.0,'z_sting',{gain:1.0,pan:P_HOOKH});snd(t0+8.2,'tinnitus',{end:LT(1)})}
// ---------- los insertos: la carta (1921), el dibujo de la casa, el anuncio en el móvil ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.35,'stampfx');snd(t0+1.6,'pen',{end:t0+2.4,rate:2.8});[5.4,7.1,8.5].forEach(a=>snd(t0+a,'pen',{end:t0+a+.7,rate:3.2}));snd(t0+8.9,'z_sting',{gain:.4})}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.35,'stampfx');snd(t0+.2,'pen',{end:t0+1.1,rate:2.6});snd(t0+1.0,'pen',{end:t0+3.9,rate:2.3});snd(t0+4.6,'pen',{end:t0+6.6,rate:2.8})}
{const t0=LT(3);snd(t0+.1,'pickup');[.5,.85,1.2].forEach(a=>snd(t0+a,'ptap'));snd(t0+3.4,'z_marker',{end:t0+4.3,gain:.5});snd(t0+4.35,'z_sting',{gain:.45})}
// ---------- la cámara: él se baja de la silla y se sienta en la cama; de noche, en la tarjeta, una sombra al fondo ----------
{const t0=LT(4);snd(t0+.1,'scrape');stepsS(t0,.35,2.5,.48,'step',{soft:1});snd(t0+2.75,'o_sit',{pan:pW([-.62,.5,1.9]),soft:1});
  snd(t0+3.5,'irclick');snd(t0+3.5,'o_ff',{end:LT(5)});snd(t0+3.7,'e_drone',{end:LT(5),k0:.1,k1:.35,cut:LT(5)});snd(t0+4.45,'sub',{end:LT(5)-.05,cut:LT(5)})}
// ---------- el dolor: la mañana con la cabeza entre las manos; la noche que abre los ojos y la ve ----------
{const t0=LT(5);snd(t0+.05,'tinnitus',{end:t0+2.9});snd(t0+.35,'o_ache',{pan:pW([-.7,1.1,2.2])});snd(t0+1.85,'o_ache',{pan:pW([-.7,1.1,2.2]),gain:.8});
  snd(t0+2.9,'irclick');snd(t0+2.95,'z_breath',{end:t0+3.5,gain:1.3,pan:P_HEAD});snd(t0+3.5,'z_gasp',{gain:.8,pan:P_HEAD});
  snd(t0+3.8,'hidebreath',{end:LT(6),rate:.7,gain:.16,pan:P_HEAD});snd(t0+3.9,'e_drone',{end:LT(6),k0:.25,k1:1.0,cut:LT(6)});
  zoomS(t0,[[4.6,5.6]]);snd(t0+4.55,'hit2');snd(t0+4.6,'z_sting',{gain:1.0,pan:P_HOOKH})}
// ---------- el detector: lo enchufa, sube a 187 ppm y pita; la salida de humos ----------
{const t0=LT(6);zoomS(t0,[[0,1.2],[3.9,4.9]]);snd(t0+1.8,'o_plug',{pan:P_DETS});snd(t0+1.95,'o_chirp',{pan:P_DETS});
  snd(t0+2.86,'o_co',{end:LT(7),cut:LT(7),pan:P_DETS,gain:.6});snd(t0+4.9,'z_sting',{gain:.5,pan:P_BOILS})}
// ---------- el arreglo: el técnico (cámara rápida), la caldera nueva que arranca, los días ----------
{const t0=LT(7);snd(t0,'o_ff',{end:t0+3.0});snd(t0+.05,'o_tools',{end:t0+2.95,pan:P_BOILS});snd(t0+1.5,'thud',{});
  snd(t0+3.0,'o_ff',{end:LT(8)});snd(t0+3.2,'o_ignite',{pan:P_BOILS,gain:.8})}
// ---------- hoy: otra vez el dolor; el detector, desenchufado ----------
{const t0=LT(8);snd(t0+.05,'tinnitus',{end:LT(9)});snd(t0+.5,'o_ache',{pan:pW([-.7,1.1,2.2])});snd(t0+2.3,'o_ache',{pan:pW([-.7,1.1,2.2]),gain:.7});
  zoomS(t0,[[3.5,4.5]]);snd(t0+5.55,'z_sting',{gain:.75,pan:P_NS});snd(t0+5.6,'e_drone',{end:LT(9),k0:.3,k1:.6,cut:LT(9)})}
// ---------- la tarjeta: ella da la vuelta a la cama despacio; la cámara no avisa ----------
{const t0=LT(9);snd(t0+.05,'click');snd(t0+.1,'z_breath',{end:LT(10),gain:1.4,pan:P_HEAD});
  stepsS(t0,.35,4.6,.78,'o_shuffle',{pan:k=>lerp(pW([.75,0,3.5]),pW([-.6,0,3.45]),k)});snd(t0+1.8,'e_drone',{end:LT(10),k0:.15,k1:.55,cut:LT(10)});snd(t0+3.55,'z_sting',{gain:.6})}
// ---------- todas las noches: cada vez más cerca ----------
{const t0=LT(10);snd(t0,'o_ff',{end:LT(11)});snd(t0+.1,'e_drone',{end:LT(11),k0:.3,k1:1.1,cut:LT(11)});snd(t0+5*.74+.05,'z_sting',{gain:.7,pan:P_HEAD})}
// ---------- el giro: inclinada sobre él, levanta la vista a la cámara ----------
{const t0=LT(11);snd(t0+.05,'z_breath',{end:LT(12),gain:1.3,pan:P_HEAD});snd(t0+.1,'sub',{end:t0+3.25,cut:t0+3.28});zoomS(t0,[[2.6,3.3]]);
  snd(t0+3.3,'hit');snd(t0+3.32,'z_sting',{gain:1.2,pan:P_HEAD});snd(t0+3.5,'tinnitus',{end:LT(12)})}
// ---------- anoche, 03:12: desenchufa el detector, suelta el tubo, se sienta en la cama ----------
{const t0=LT(12),c1=t0+A_CUT[0],c2=t0+A_CUT[1];snd(t0,'o_ff',{end:LT(13)});snd(t0+.1,'z_breath',{end:LT(13),gain:1.2,pan:P_HEAD});
  stepsS(t0,.1,.5,.2,'o_shuffle',{pan:P_DETS,gain:.7});snd(t0+1.45,'o_unplug',{pan:P_DETS});snd(t0+1.8,'o_place',{pan:P_NS});
  stepsS(c1,.05,.45,.2,'o_shuffle',{pan:P_BOILS,gain:.7});snd(c1+.6,'o_pipe',{end:c1+1.25,pan:P_BOILS});
  snd(c2+.08,'o_sit',{pan:P_SAT});snd(c2+.3,'e_drone',{end:LT(13),k0:.35,k1:1.2,cut:LT(13)});snd(t0+5.05,'z_sting',{gain:.9,pan:P_SAT})}
// ---------- ahora, en directo: él no se puede levantar; ella sentada en la cama ----------
{const t0=LT(13);snd(t0+.05,'hidebreath',{end:LEND,rate:.45,gain:.15,pan:P_HEAD});HEART(t0+.3,LEND-.1);snd(t0+.2,'tinnitus',{end:LT(14)});
  snd(t0+2.5,'sub',{end:LT(14)-.05,cut:LT(14)})}
// ---------- la última: el detector en la mesilla; ella se gira a la cámara; la cartela ----------
{const t0=LT(14);zoomS(t0,[[0,.9],[2.8,3.8],[5.0,5.8]]);snd(t0+.9,'z_sting',{gain:.45,pan:P_NS});snd(t0+3.9,'e_drone',{end:LEND,k0:.4,k1:1.4,cut:LEND});
  snd(t0+4.95,'hit2');snd(t0+5.0,'z_sting',{gain:1.3,pan:P_SAT});snd(t0+5.2,'tinnitus',{end:LEND});
  snd(LEND,'z_tapecut');snd(LEND,'z_static',{end:t0+L14_TITLE+.05});snd(t0+L14_TITLE,'hit');snd(t0+L14_TITLE,'w_title')}
// el boli, el rotulador y el papel: bajos, y aún más bajos mientras habla la voz
{const DRAW={pen:.22,z_marker:1,paper:1};const talk=(a,b)=>TL.lines.some(l=>a<l.t+l.dur+.15&&b>l.t-.15);
  SNDS.forEach(([t,ty,o])=>{if(!(ty in DRAW))return;const b=o.end||t+.6;o.gain=(o.gain??DRAW[ty])*(talk(t,b)?.22:.55)})}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
