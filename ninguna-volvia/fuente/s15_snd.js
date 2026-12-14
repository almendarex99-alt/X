// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
const invU=(fn,d,a,b)=>{for(let i=0;i<40;i++){const m=(a+b)/2;if(fn(m)<d)a=m;else b=m}return (a+b)/2};
// el micro va en la cámara: más cerca, más fuerte
const near1=p=>clamp(6.5/Math.hypot(p[0]-CAM1B.x,p[1]-CAM1B.y,p[2]-CAM1B.z),.35,1.6),near2=p=>clamp(2.6/Math.hypot(p[0]-CAM2B.x,p[1]-CAM2B.y,p[2]-CAM2B.z),.45,1.5);
const inLapse=(mo,u)=>(LAPSE[mo]||[]).some(([a,b])=>u>a-.05&&u<b+.05);
// ---------- ambientes por plano ----------
const T_SET2=LT(4)+5.85;
[[0,LT(1),'e15ir'],[LT(1),LT(4),'ins15'],[LT(4),T_SET2,'e15bare'],[T_SET2,LT(5),'h15lit'],[LT(5),LT(6),'e15day'],[LT(6),LT(7),'e15ir'],[LT(7),LT(9),'h15ir'],
 [LT(9),LT(11),'h15day'],[LT(11),LT(12),'e15dusk'],[LT(12),LT(12)+C_STATIC,'h15ir'],[LT(13),LT(14)+E_CUT,'e15day'],[LT(14)+E_CUT,LT(14)+E_STATIC,'e15ir']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- CAM 1: cada huella que aparece en la nieve suena cuando aparece ----------
function extSteps(mo,t0,u0,u1){const S=printSets(),A=u=>absOf(mo,u),a=A(u0),b=A(u1),yr=DAYS[mo].day>=900?1:0;
  S.forEach(p=>{if(yr!==(p.set==='e26'||p.set==='tc'?1:0))return;if(p.T<=a||p.T>b)return;const u=invU(A,p.T,u0,u1);if(inLapse(mo,u))return;const P=[p.x,0,p.z];
    const ghost=p.set==='str'||p.set==='e26'||p.set==='tc';snd(t0+u,'s_snow',{ghost:ghost?1:0,v:(ghost?1.15:.9)*near1(P)*(p.set==='tc'?1.4:1),pan:pan1(P)})})}
extSteps('hook',LT(0),0,LT(1)-LT(0));extSteps('own',LT(5),0,LT(6)-LT(5));extSteps('night',LT(6),0,LT(7)-LT(6));extSteps('leave',LT(11),0,LT(12)-LT(11));
extSteps('endNight',LT(14),E_CUT,E_STATIC);
// el gancho y la primera noche: la última huella llega a la puerta
[[LT(0),'hook'],[LT(6),'night']].forEach(([t0,mo])=>{const last=ABS(4,hms(3,20,0))+(STR_N-1)*STR_DT,u=mo==='hook'?5.1:invU(v=>absOf(mo,v),last,0,8);
  snd(t0+u-1.6,'sub',{end:t0+u,cut:t0+u+.05});snd(t0+u+.02,'hit2');snd(t0+u+.05,'z_sting',{gain:mo==='hook'?1:.8})});
const PDOOR=[0,1,9.0],PPILE=[4.2,1,8.3];
// ---------- el día 2: vuelve con la leña y entra ----------
{const t0=LT(4);snd(t0+2.55,'z_handle',{pan:pan1(PDOOR),gain:.5});snd(t0+2.6,'z_door',{end:t0+3.0,pan:pan1(PDOOR),gain:.6});snd(t0+4.25,'z_doorstop',{pan:pan1(PDOOR),gain:.5});
  // sin nieve: pisadas en la tierra helada
  [.25,.85,1.45,2.05,2.6,3.15].forEach(u=>snd(t0+u,'step',{surf:'boot',gain:.3,pan:pan1([1.5,0,8])}))}
// la entrada: deja los troncos en el cesto
snd(T_SET2+1.25,'s_logdrop',{v:.9,pan:pan2([BASK[0],.4,BASK[1]])});
// ---------- el día 3: sale a por leña (la grabación va a x3) ----------
{const t0=LT(5),D=DAYS.own,tauU=tau=>invU(u=>clockOf('own',u)-(D.s0+1.5),tau,0,8);
  snd(t0+1.5,'z_lapse',{end:t0+4.6});snd(t0+tauU(TRIP.open[0])-.05,'z_handle',{pan:pan1(PDOOR),gain:.4});snd(t0+tauU(TRIP.close[1]),'z_doorstop',{pan:pan1(PDOOR),gain:.5})}
// ---------- el día 5 por la tarde: se va a Jaca, echa la llave, y empieza a nevar (x120) ----------
{const t0=LT(11),PD=pan1(PDOOR);snd(t0+LV_OPEN[0],'z_handle',{pan:PD,gain:.5});snd(t0+LV_OPEN[0]+.05,'z_door',{end:t0+LV_OPEN[1],pan:PD,gain:.5});snd(t0+LV_LOCK[0]+.15,'z_doorstop',{pan:PD,gain:.55});
  snd(t0+LV_LOCK[0]+.3,'z_keyin',{pan:PD,gain:.6});snd(t0+LV_LOCK[0]+.6,'z_keyturn',{pan:PD,gain:.7});snd(t0+LV_LOCK[1]-.25,'z_keyout',{pan:PD,gain:.5});
  snd(t0+3.2,'z_lapse',{end:t0+5.25})}
// ---------- la mañana del día 6: el humo y las huellas ----------
snd(WT(13,5.75),'sub',{end:WT(13,6.33),cut:WT(13,6.38)});snd(WT(13,6.33),'hit2');
// ---------- 2026: la puerta se abre sola, va a la leñera, vuelve con dos troncos, cierra, humo, y viene hacia la cámara ----------
{const t0=LT(14),PD=pan1(PDOOR);snd(t0+E_CUT-.02,'glitch');snd(t0+E_OPEN[0]-.6,'sub',{end:t0+E_OPEN[0],cut:t0+E_OPEN[0]+.05});
  snd(t0+E_OPEN[0]-.05,'z_handle',{pan:PD,gain:.45});snd(t0+E_OPEN[0],'s_door',{end:t0+E_OPEN[1]+.2,v:.8,pan:PD});snd(t0+E_OPEN[0]+.05,'z_sting',{gain:.9});
  snd(t0+E_LIFT[0]+.1,'s_logs',{k:2,v:.7,pan:pan1(PPILE)});snd(t0+E_CLOSE[1]-.05,'z_doorstop',{pan:PD,gain:.6});
  snd(t0+E_TOCAM[1]-.3,'hit2');snd(t0+E_STATIC,'z_tapecut');snd(t0+E_STATIC,'z_static',{end:t0+E_TITLE+.15});snd(t0+E_STATIC,'hit2');
  snd(t0+E_TITLE,'w_title');snd(t0+E_TITLE,'hit')}
// ---------- CAM 2: la primera noche: huellas mojadas por la losa y la escalera, la trampilla, los pasos de arriba ----------
{const t0=LT(7),L=hallPrintList();L.forEach((p,i)=>{const t=t0+IN_FLOOR0+i*IN_DT,P=[p.x,p.y||0,p.z],v=near2(P),pn=pan2(P);
    if(p.tread){snd(t,'s_tread',{ghost:1,v:.9*v,pan:pn,f:150+i*6});snd(t+.01,'s_wet',{v:.45*v,pan:pn})}else snd(t,'s_wet',{v:1.1*v,pan:pn})});
  const PH=pan2([-1.42,HC,3.1]);snd(t0+HT_JIG[0]-1.2,'sub',{end:t0+HT_JIG[0],cut:t0+HT_JIG[0]+.05});snd(t0+HT_JIG[0],'s_lidjig',{d:HT_JIG[1]-HT_JIG[0],v:1.1,pan:PH});snd(t0+HT_JIG[1],'hit2');
  snd(t0+HT_JIG[1],'s_trickle',{end:t0+HT_JIG[1]+1.3,v:1.2,pan:PH});
  [[-.95,3.05],[-.45,2.85],[.05,3.1],[.55,2.9],[1.0,3.15]].forEach(([x,z],k)=>{const a=t0+HT_DUST[0]+k*.48,P=[x,HC,z];snd(a,'s_attic',{v:1.0,pan:pan2(P)});snd(a+.05,'s_trickle',{end:a+1.1,v:.7,pan:pan2(P)})})}
// ---------- el día 5: las llaves no están; los bolsillos; la despensa ----------
{const t0=LT(9),PK=pan2([-.6,1.5,4.2]);snd(t0+K_REACH[1]-.1,'s_keyring',{v:.5,pan:PK});snd(t0+K_POCK[0],'s_pats',{v:1,pan:PK});
  [1.85,2.25,2.6,2.95].forEach(u=>snd(t0+u,'s_shoe',{v:.9,pan:pan2([-.2,0,3.4])}));snd(t0+K_OPEN[0],'s_pantry',{end:t0+K_OPEN[1]+.1,v:1,pan:pan2([-1.05,.9,3.2])});
  snd(WT(9,2.8),'sub',{end:WT(9,3.34),cut:WT(9,3.38)});snd(WT(9,3.36),'hit2')}
// ---------- la Guardia Civil: suben, revuelven arriba, caen la manta, la lata y mis llaves ----------
{const t0=LT(10),cOf=u=>u<G_CLIMB[1]?lerp(4.6,7.7,ez(u,G_CLIMB[0],G_CLIMB[1])):u<G_DOWN[0]?7.7:lerp(7.7,5.4,ez(u,G_DOWN[0],G_DOWN[1]));
  snd(t0+.05,'s_torch',{pan:pan2([-.78,1.3,1.45])});
  for(let k=5;k<=7;k++){const u=invU(cOf,k,G_CLIMB[0],G_CLIMB[1]),P=[-1.42,stY(k),stZm(k)];snd(t0+u,'s_tread',{v:1.1*near2(P),pan:pan2(P),f:140+k*8});snd(t0+u,'s_boot',{v:.8*near2(P),pan:pan2(P)})}
  for(let k=7;k>=6;k--){const u=invU(v=>-cOf(v),-k,G_DOWN[0],G_DOWN[1]),P=[-1.42,stY(k),stZm(k)];snd(t0+u,'s_tread',{v:1.1*near2(P),pan:pan2(P),f:140+k*8});snd(t0+u,'s_boot',{v:.8*near2(P),pan:pan2(P)})}
  const PH=pan2([-1.42,HC,3.1]);snd(t0+G_LOOK[0],'s_rummage',{end:t0+G_LOOK[1],v:1,pan:PH});[1.9,2.6,3.2].forEach(u=>snd(t0+u,'s_attic',{v:.7,pan:PH}));
  snd(t0+G_BLANK,'s_trickle',{end:t0+G_BLANK+.6,v:.6,pan:PH});snd(t0+G_BLANK+.45,'s_blanket',{v:1,pan:pan2([-.72,0,2.25])});
  snd(t0+G_CAN+.35,'s_can',{v:.9,pan:pan2([-1.25,stY(4),2.62])});snd(t0+G_CAN+.6,'s_can',{v:1,pan:pan2([-.82,0,2.05])});snd(t0+G_CAN+.85,'s_can',{v:.45,pan:pan2([-.5,0,1.7])});
  snd(t0+G_CAN+.65,'s_can',{roll:1,end:t0+G_CAN+1.35,v:1,pan:pan2([-.3,0,1.4])});
  snd(t0+G_KEYS+.38,'s_keyfloor',{v:1.1,pan:pan2([-.98,0,1.62])});snd(t0+G_KEYS+.4,'hit2')}
// ---------- la noche del final: el polvo, la trampilla cae, bajan pasos de polvo, el cerrojo y la llave, y la puerta se abre a la nieve ----------
{const t0=LT(12),PH=pan2([-1.42,HC,3.1]),PD=pan2([.25,1.2,4.25]);snd(t0+C_DUST,'s_trickle',{end:t0+C_LID[0]+.3,v:1.1,pan:PH});
  snd(t0+C_DUST-.9,'sub',{end:t0+C_LID[1],cut:t0+C_LID[1]+.05});snd(t0+C_LID[0],'s_lidbang',{d:C_LID[1]-C_LID[0],v:1.1,pan:PH});snd(t0+C_LID[1],'hit');snd(t0+C_LID[1]+.03,'z_sting',{gain:1.1});
  snd(t0+C_LID[1]+.05,'s_trickle',{end:t0+C_LID[1]+1.6,v:1.3,pan:PH});
  const L=hallPrintList(),N=L.length;for(let i=N-1;i>=0;i--){const ord=N-1-i,tt=ord<ST.n?lerp(C_STAIR[0],C_STAIR[1],ord/(ST.n-1)):lerp(C_FLOOR[0],C_FLOOR[1],(ord-ST.n)/(N-ST.n-1)),p=L[i],P=[p.x,p.y||0,p.z];
    if(p.tread)snd(t0+tt,'s_tread',{ghost:1,v:1.0*near2(P),pan:pan2(P),f:150+i*6});else snd(t0+tt,'s_dust',{v:1.2*near2(P),pan:pan2(P)})}
  snd(t0+C_LOCK-.25,'y_bolt',{end:t0+C_LOCK,v:.6,pan:PD});snd(t0+C_LOCK+.05,'z_keyturn',{pan:PD,gain:.8});snd(t0+C_LOCK+.05,'hit2');
  snd(t0+C_DOOR[0],'s_door',{end:t0+C_DOOR[1]+.15,v:1,pan:PD});snd(t0+C_DOOR[0]+.02,'z_sting',{gain:1});snd(t0+C_DOOR[0]+.12,'s_gust',{end:t0+C_STATIC+.05,v:1.2,pan:PD});
  snd(t0+C_STATIC,'z_tapecut');snd(t0+C_STATIC,'z_static',{end:LT(13)});snd(t0+C_STATIC,'hit2')}
// ---------- los insertos: el mapa, el croquis, la sección, el recorte y el cuaderno ----------
{const t0=LT(1);snd(t0+.05,'paper',{cut:t0+R1_CIRC[0]});snd(t0+R1_CIRC[0],'z_marker',{end:t0+R1_CIRC[1],pan:.05});snd(t0+R1_CIRC[0]+.3,'pen',{end:t0+R1_CUT-.05,rate:2.4,gain:.25});
  snd(t0+R1_CUT,'paper');FM_PR.forEach((p,i)=>{const a=lerp(R1_PR[0],R1_PR[1],i/(FM_PR.length-1));snd(t0+a,'s_pencil',{end:t0+a+.09,v:1.1,pan:(p.x/900-.5)*.6})});
  snd(t0+R1_RED[0]-.5,'sub',{end:t0+R1_RED[0],cut:t0+R1_RED[0]+.05});snd(t0+R1_RED[0],'hit2');snd(t0+R1_RED[0],'z_marker',{end:t0+R1_RED[1],pan:-.25});snd(t0+R1_ST,'z_stamp')}
{const t0=LT(2);snd(t0+.03,'paper',{cut:t0+R2_STEPS[0]});SC_STEPS.forEach(([x],i)=>{const a=lerp(R2_STEPS[0],R2_STEPS[1],i/(SC_STEPS.length-1));snd(t0+a,'s_pencil',{end:t0+a+.1,v:1.1,pan:(x/900-.5)*.6})});
  snd(t0+R2_STEPS[1],'z_marker',{end:t0+R2_STEPS[1]+.5,pan:.2,gain:.8});snd(t0+R2_KEY[0],'s_pencil',{end:t0+R2_KEY[1],rate:6,v:1});snd(t0+R2_KEY[0]+.8,'z_marker',{end:t0+R2_KEY[1]+.2,gain:.8});
  snd(t0+R2_CUT,'paper');snd(t0+R2_STAMP-.5,'sub',{end:t0+R2_STAMP,cut:t0+R2_STAMP+.05});snd(t0+R2_STAMP+.02,'z_stamp');snd(t0+R2_STAMP+.02,'hit2')}
{const t0=LT(3);snd(t0+.05,'paper',{cut:t0+R3_W1[0]});snd(t0+R3_W1[0],'pen',{end:t0+R3_W1[1],rate:2.6,gain:.28});snd(t0+R3_W2[0],'pen',{end:t0+R3_W2[1],rate:2.6,gain:.28});
  snd(t0+R3_SMOKE[0],'s_pencil',{end:t0+R3_SMOKE[1],rate:3,v:1.2,pan:.1});snd(t0+R3_SMOKE[0]+.7,'z_marker',{end:t0+R3_SMOKE[1]+.4,pan:.2,gain:.8});
  snd(WT(3,5.0),'sub',{end:WT(3,5.69),cut:WT(3,5.74)});snd(WT(3,5.72),'hit2')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));snd(T_SET2-.02,'glitch');
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
