// ================== SONIDO (cada golpe, cada chorro y cada voz anclados a lo que se ve) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
// el micro va en la cámara: más cerca, más fuerte
const near1=p=>clamp(7.8/Math.hypot(p[0]-CAM1B.x,p[1]-CAM1B.y,p[2]-CAM1B.z),.4,1.6);
const P_SH=[.35,1.0,.9],P_TAB=[.3,.5,.5],P_FL=[.35,.2,-.3];
// ---------- ambientes por plano ----------
[[0,LT(1),'n16lit'],[LT(1),LT(3),'ins16'],[LT(3),LT(8),'n16lit'],[LT(8),LT(9),'n16day'],[LT(9),LT(10),'n16lit'],[LT(10),LT(12),'o16'],
 [LT(12),LT(12)+X_STATIC,'n16lit'],[LT(13),LT(14),'n16day'],[LT(14),LT(15)+E_STATIC-9.89,'n16ir']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- la noche del 14: el gancho y el tramo seguido de la cizalla (jam → drop → call → call2) son la misma grabación ----------
const T0H=DAYS.hook.s0-C_CUT,T0J=DAYS.jam.s0-C_CUT;
const WIN14=[[LT(0),LT(1),T0H],[LT(4),LT(8),T0J]];
function at14(tau,ty,o={}){WIN14.forEach(([a,b,t0])=>{const t=a+tau-t0;if(t<a-.001||t>=b-.03)return;const q=Object.assign({},o,{cut:b});
  if(o.endTau!==undefined){q.end=Math.min(b,t+o.endTau-tau);delete q.endTau}snd(t,ty,q)})}
function span14(tA,tB,ty,o={}){WIN14.forEach(([a,b,t0])=>{const s=Math.max(tA,t0),e=Math.min(tB,t0+b-a);if(e-s<.05)return;snd(a+s-t0,ty,Object.assign({},o,{tau0:s,end:a+e-t0,cut:b}))})}
// el plano del final (Aitor): lo mismo, desde el corte de las 02:16
const XB=LT(12)+X_STATIC;
function atX(tau,ty,o={}){const t=LT(12)+X_CUT+tau;if(t>=XB-.02)return;const q=Object.assign({},o,{cut:XB});if(o.endTau!==undefined){q.end=Math.min(XB,t+o.endTau-tau);delete q.endTau}snd(t,ty,q)}
function spanX(tA,tB,ty,o={}){const e=Math.min(tB,X_STATIC-X_CUT);if(e-tA<.05)return;snd(LT(12)+X_CUT+tA,ty,Object.assign({},o,{tau0:tA,end:LT(12)+X_CUT+e,cut:XB}))}
// lo que hace un cuerpo después del corte (los mismos tiempos que dibuja bodyP, headAt, sprayList y bladeDrips)
function bodySnd(E,S,ev){const pn=pan1(P_SH),ph=pan1(HEAD1),pp=pan1(PED),pf=pan1(P_FL);
  E(0,'k_cut',{mode:'flesh',v:1.15,pan:pn});E(0,'hit');E(.03,'z_sting',{gain:1});
  E(.18,'k_rise',{endTau:1.1,v:.9,pan:pn});E(.75,'k_pedal',{up:1,v:.7,pan:pp});
  [[.2,1],[.45,.45],[.7,.25]].forEach(([t,g])=>E(t,'k_splat',{v:g,pan:ph}));E(.72,'k_slide',{endTau:.95,v:.4,wet:1,pan:ph});
  S(.1,8,'k_spray',{v:1,pan:pn});S(.9,40,'k_stream',{v:1,pan:pan1(P_TAB)});
  // las convulsiones: el pie que hace bailar el pedal y las manos que golpean la mesa
  for(let k=0;;k++){const t=(Math.PI/2+k*Math.PI)/11;if(t>1.6)break;E(t,'k_pedal',{rattle:1,v:Math.exp(-t*1.4),pan:pp})}
  [8.5,10.2].forEach(w=>{for(let k=1;;k++){const t=k*Math.PI/w;if(t>1.6)break;E(t,'k_slap',{v:Math.exp(-t*1.4),pan:pn})}});
  // resbala, rodillas, cae de bruces en su charco
  E(B_SLIDE[0],'k_slide',{endTau:B_SLIDE[1],v:1,wet:1,pan:pn});E(B_KNEEL[1]-.05,'k_thud',{w:1,pan:pf});E(B_KNEEL[1]-.03,'k_splat',{big:1,v:.4,pan:pf});
  E(B_DOWN[1]-.02,'k_thud',{w:1.7,pan:pf});E(B_DOWN[1],'k_splat',{big:1,v:1,pan:pf});
  // los espasmos de las piernas
  const tw=tau=>Math.max(0,Math.sin(tau*13))*Math.max(0,Math.sin(tau*2.3+1))*Math.exp(-(tau-B_DOWN[1])/3.5);
  for(let tau=B_DOWN[1]+.02,pv=0,pp2=0;tau<30;tau+=.01){const v=tw(tau);if(pv>v&&pv>pp2&&pv>.15)E(tau-.01,'k_twitch',{v:pv*1.2,pan:pf});pp2=pv;pv=v}
  // los goterones de la cuchilla en el charco de la mesa
  for(let i=0;i<26;i++){const t0=.35+i*.33+hash(i*3.1+ev.seed)*.25,Ev=ev.E(t0),fall=Math.sqrt(2*Math.max(.01,Ev-SH.ty)/9.8);E(t0+fall,'k_drip',{v:.9,pan:pn})}}
bodySnd(at14,span14,EV1);bodySnd(atX,spanX,EV2);
// ---------- antes del corte (jam): Aitor se va a la oficina, la chapa se atasca, el protector, Íñigo se asoma, el pedal ----------
{const pn=pan1(P_SH),pp=pan1(PED);
  for(let t=J_AITOR_OUT[0]+.1,k=0;t<J_AITOR_OUT[1];t+=.52,k++)at14(t,'step',{surf:'boot',gain:.9-.1*k});
  at14(J_STUCK[0]-.2,'k_pedal',{v:1,pan:pp});at14(J_STUCK[0],'k_stall',{endTau:J_STUCK[1]+.3,v:1,pan:pn});at14(J_STUCK[0]+.25,'k_bend',{v:1,pan:pn});
  at14(J_STUCK[0]+.3,'k_pedal',{up:1,v:.7,pan:pp});
  at14(J_GUARD[0],'k_guard',{endTau:J_GUARD[1],v:1,pan:pn});at14(J_LEAN[0],'k_cloth',{endTau:J_LEAN[1],v:1,pan:pn});at14(J_LEAN[0]+.05,'step',{surf:'boot',gain:.5});
  at14(J_FOOT[0],'k_twitch',{v:.9,pan:pp});at14(-.22,'k_pedal',{v:1.1,pan:pp});at14(-1.4,'sub',{endTau:0,cut:0})}
// ---------- Aitor vuelve corriendo, se tira al suelo y grita su nombre; la cabeza abre los ojos, mueve los labios y se apaga ----------
{const steps=[];for(let t=A_RUN[0]+.05;t<A_RUN[1];t+=.3)steps.push(t);steps.forEach((t,i)=>at14(t,'step',{surf:i>=steps.length-2?'wet':'boot',gain:1.1}));
  at14(A_CROUCH[1]-.05,'k_kneel',{v:1,pan:pan1([CROUCH[0],.2,CROUCH[1]])});
  [[SHOUT[0],'00',1],[SHOUT[1],'01',1.05],[SHOUT[2],'02',.75]].forEach(([t,f,v])=>at14(t,'k_vx',{file:`w/s16/vx/${f}.wav`,fx:'hall',pitch:1.04,v,lvl:.85,pan:pan1([CROUCH[0],1,CROUCH[1]])}));
  at14(EYES_OPEN-.7,'sub',{endTau:EYES_OPEN});at14(EYES_OPEN,'k_lid',{v:1,pan:pan1(HEAD1)});at14(EYES_OPEN+.02,'z_sting',{gain:1});at14(EYES_OPEN,'hit2');
  [.15,.5,.85].forEach(d=>at14(LIPS[0]+d,'k_lips',{v:.9,pan:pan1(HEAD1)}));at14(LIPS[0]-.4,'sub',{endTau:LIPS[0]+.05});
  at14(GLAZE[0],'tinnitus',{endTau:GLAZE[0]+2.4})}
// ---------- la chapa de la primera noche (setup): la empujan, el pedal, la cuchilla corta, el trozo cae ----------
{const t0=LT(3),pn=pan1(P_SH),tc=6.7;snd(t0+.5,'k_scrape',{end:t0+4.0,v:1,pan:pn});snd(t0+tc-.28,'k_pedal',{v:1,pan:pan1(PED)});
  snd(t0+tc,'k_cut',{mode:'sheet',v:1,pan:pn});snd(t0+tc+.25,'k_clang',{v:1,pan:pan1([.3,.85,1.3])});snd(t0+tc+.18,'k_rise',{end:t0+tc+1.1,v:.9,pan:pn});
  snd(t0+tc+.75,'k_pedal',{up:1,v:.7,pan:pan1(PED)})}
// ---------- el día 18: friegan ----------
{const t0=LT(8),pm=pan1([.35,0,-.1]);snd(t0+.05,'k_bucket',{v:.6,pan:pan1([1.25,.2,-.55])});
  const ex=[0];for(let k=0;;k++){const u=(Math.PI/2+k*Math.PI)/2.4;if(u>LT(9)-t0)break;ex.push(u)}ex.forEach((u,i)=>{const b=i+1<ex.length?ex[i+1]:LT(9)-t0;snd(t0+u,'k_mop',{end:t0+b,v:1,pan:pm})})}
// ---------- un mes después: el pedal baja solo, la cuchilla en vacío, sale manchada ----------
{const t0=LT(9),pn=pan1(P_SH),pp=pan1(PED);snd(t0+3.2,'sub',{end:t0+4.03,cut:t0+4.05});snd(t0+4.05,'k_pedal',{v:1.2,pan:pp});snd(t0+4.06,'hit2');snd(t0+4.1,'k_cloth',{end:t0+4.5,v:.8,pan:pan1([-2.55,1,3])});
  snd(t0+5.42,'k_cut',{mode:'empty',v:1.15,pan:pn});snd(t0+5.42,'hit');snd(t0+5.45,'z_sting',{gain:1.1});snd(t0+5.6,'k_rise',{end:t0+6.52,v:.9,pan:pn});snd(t0+6.35,'k_pedal',{up:1,v:.7,pan:pp});
  [5.55,5.85].forEach(u=>snd(t0+u,'step',{surf:'boot',gain:.7}));
  const ev={seed:91,E:tau=>ramE(tau+5.42,5.42)};for(let i=0;i<26;i++){const a=.35+i*.33+hash(i*3.1+ev.seed)*.25,Ev=ev.E(a),fall=Math.sqrt(2*Math.max(.01,Ev-SH.ty)/9.8),t=t0+5.42+a+fall;if(t<LT(10)-.05)snd(t,'k_drip',{v:.9,pan:pn,cut:LT(10)})}}
// ---------- la oficina: la puerta, los pasos, y el walkie que dice su nombre ----------
function rxSnd(t0,a,b,file,pitch){const pw=pan2(WALKIE);snd(t0+a,'k_squelch',{v:1,pan:pw});snd(t0+a,'k_rx',{end:t0+b,v:1,pan:pw});if(file)snd(t0+a+.06,'k_vx',{file,fx:'radio',pitch,v:1,lvl:.85,pan:pw});snd(t0+b,'k_squelch',{off:1,v:1,pan:pw})}
{const t0=LT(10),pd=pan2([OX0,1,1.6]);rxSnd(t0,.45,.9);snd(t0+.85,'z_handle',{pan:pd,gain:.5});snd(t0+.9,'z_door',{end:t0+1.25,pan:pd,gain:.55});
  [1.35,1.85,2.35].forEach(u=>snd(t0+u,'step',{surf:'tile',gain:.75}));snd(t0+3.0,'z_door',{end:t0+3.6,pan:pd,gain:.3});snd(t0+4.3,'k_cloth',{end:t0+4.9,v:.6,pan:pan2([-.1,1,2.2])});
  rxSnd(t0,4.25,5.03,'w/s16/vx/03.wav',.97);rxSnd(t0,5.75,6.49,'w/s16/vx/04.wav',.95)}
{const t0=LT(11),pd=pan2([OX0,1,1.6]);rxSnd(t0,.45,.9);[2.45,2.95,3.45].forEach(u=>snd(t0+u,'step',{surf:'tile',gain:.7}));snd(t0+2.4,'z_door',{end:t0+2.9,pan:pd,gain:.4});
  rxSnd(t0,2.7,3.52,'w/s16/vx/05.wav',.93)}
// ---------- 15-04, 02:16: Aitor va solo a la cizalla ----------
{const t0=LT(12),pn=pan1(P_SH),pp=pan1(PED);for(let u=X_WALK[0]+.25;u<X_WALK[1];u+=.62)snd(t0+u,'step',{surf:'boot',gain:.75});
  snd(t0+X_TAPE[0]+.25,'k_tape',{v:1,pan:pan1([.2,1,.3])});snd(t0+X_GUARD[0],'k_guard',{end:t0+X_GUARD[1],v:1,pan:pn});snd(t0+X_LEAN[0],'k_cloth',{end:t0+X_LEAN[1],v:1,pan:pn});
  snd(t0+X_FOOT[0],'k_twitch',{v:.9,pan:pp});snd(t0+X_CUT-.28,'k_pedal',{v:1.1,pan:pp});snd(t0+X_CUT-1.2,'sub',{end:t0+X_CUT,cut:t0+X_CUT+.02});
  snd(XB,'z_tapecut');snd(XB,'z_static',{end:LT(13)});snd(XB,'hit2')}
// ---------- por la mañana: Maite lo encuentra ----------
{const t0=LT(13),pm=pan1([-1.75,1.5,-.55]);for(let u=M_WALK[0]+.15;u<M_WALK[1];u+=.45)snd(t0+u,'step',{surf:'heel',gain:.6});
  snd(t0+M_CALL,'k_vx',{file:'w/s16/vxf/m/00.wav',fx:'hall',v:1,lvl:.5,pan:pm});snd(t0+M_EYES-.65,'sub',{end:t0+M_EYES,cut:t0+M_EYES+.03});snd(t0+M_EYES,'k_lid',{v:1,pan:pan1(HEAD2)});
  snd(t0+M_EYES,'hit2');snd(t0+M_EYES+.02,'z_sting',{gain:1});snd(t0+M_EYES+.38,'z_gasp',{gain:.7,pan:pm})}
// ---------- 2026: el nombre en pantalla, los ojos, la señal que se corta y la cartela ----------
{const t0=LT(14),t1=LT(15)-9.89;for(let i=0;i<5;i++)snd(t0+E_NAME+i*.16,'k_osd',{v:1});
  snd(t1+E_EYES-.7,'sub',{end:t1+E_EYES,cut:t1+E_EYES+.03});snd(t1+E_EYES,'k_lid',{v:1.2,pan:pan1(HEAD2)});snd(t1+E_EYES,'hit2');snd(t1+E_EYES+.02,'z_sting',{gain:1.1});
  snd(t1+E_STATIC,'z_tapecut');snd(t1+E_STATIC,'z_static',{end:t1+E_TITLE+.15});snd(t1+E_STATIC,'hit2');snd(t1+E_TITLE,'w_title');snd(t1+E_TITLE,'hit')}
// ---------- los insertos: el croquis de 1905 y las notas de Beaurieux ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.5,'z_stamp');snd(t0+3.55,'z_marker',{end:t0+4.6,pan:-.1});snd(t0+5.1,'sub',{end:t0+5.6,cut:t0+5.62});snd(t0+5.6,'hit2');
  snd(t0+5.6,'z_marker',{end:t0+6.9,pan:.15})}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.4,'z_stamp');[[.75,2.0],[2.1,3.2],[3.3,4.6],[5.1,5.8]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.28}));
  snd(t0+5.7,'z_marker',{end:t0+6.0,gain:.8});snd(t0+6.4,'k_watch',{end:t0+7.6,v:1});snd(t0+6.7,'z_marker',{end:t0+7.5,pan:-.2});snd(t0+7.6,'hit2')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
