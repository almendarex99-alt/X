// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),KHS=cam3(CAMH);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),panH=p=>panK(KHS,p);
// pisadas: salen de los mismos apoyos que dejan las huellas (d = distancia andada cuando el pie se planta)
function walkSnd(key,path,step,uOf,t0,o,panf,tmin=-1,tmax=1e9){printsOf('snd_'+key,path,step).forEach(f=>{if(f.d<.04)return;const t=t0+uOf(f.d);if(t<tmin||t>tmax)return;snd(t,'z_step',Object.assign({pan:panf([f.x,0,f.z])},o))})}
const invU=(fn,d,a,b)=>{for(let i=0;i<40;i++){const m=(a+b)/2;if(fn(m)<d)a=m;else b=m}return (a+b)/2};
const T_STAT=LT(14)+TE_STATIC,TQ13=LT(12)+TV_Q;
const PCH0=pan1([CH0.x,.4,CH0.z]),PCHN=pan1([CHAIN_A[0],.56,CHAIN_A[2]]),PBODY=pan1([BODY_P[0],.1,BODY_P[1]]),PLAMP=pan1([FLAMP.x,1.5,FLAMP.z]);
const PFD=panH([0,1.1,HZ1]);
// ---------- ambientes por plano ----------
[[0,LE(0),'l13night'],[LT(1),LE(3),'arch13'],[LT(4),T_SET2,'l13lit'],[T_SET2,LT(5),'h13lit'],[LT(5),T_M1,'l13night'],[T_M1,LE(5),'l13day'],
 [LT(6),LE(6),'l13night'],[LT(7),LE(7),'h13night'],[LT(8),T_RAIN,'h13day'],[T_RAIN,LE(8),'l13rain'],[LT(9),LE(9),'h13rain'],[LT(10),T_CH,'l13rain'],[T_CH,LE(10),'l13day'],
 [LT(11),LE(11),'l13lamp'],[LT(12),T_STAT,'l13night']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// sin señal al final: la cinta se corta y la nieve
snd(T_STAT,'z_tapecut');snd(T_STAT,'z_static',{end:DUR});snd(T_STAT,'hit2');
// ---------- la segunda noche (gancho y línea 6): sale de la esquina, se gira hacia la cámara, el cojín se hunde ----------
function n2Snd(t0,u0,u1){const S=(u,ty,o={})=>{if(u>=u0&&u<u1)snd(t0+u,ty,Object.assign({},o,o.end!=null?{end:t0+o.end}:{}))};
  const PM=pan1([(CH1.x+N2P.x)/2,.4,(CH1.z+N2P.z)/2]),PE=pan1([N2P.x,.4,N2P.z]);
  S(N2_SLIDE[0]-.08,'y_creak',{end:N2_SLIDE[0]+.3,f:170,v:.22,pan:PCH0});
  S(N2_SLIDE[0],'y_scrape',{end:N2_SLIDE[1],v:.6,pan:PM});
  S(N2_TURN[0],'y_scrape',{end:N2_TURN[1],v:.42,lo:260,hi:2200,pan:PE});S(N2_TURN[0]+.1,'y_creak',{end:N2_TURN[1]-.1,f:125,v:.25,pan:PE});
  S(N2_SINK[0],'y_sink',{end:N2_SINK[1],v:.6,pan:PE});S(N2_SINK[0]+.05,'y_creak',{end:N2_SINK[1]+.25,f:115,v:.3,pan:PE});
  S(N2_SINK[0]+.02,'z_sting',{gain:1});S(N2_SINK[0],'hit')}
n2Snd(LT(0),0,LE(0)-LT(0));n2Snd(LT(6)-N2_L6,N2_L6,LE(6)-LT(6)+N2_L6);
// ---------- archivo: la declaración, la cinta, el anuncio ----------
snd(LT(1)+.05,'paper',{cut:LE(1)});
snd(WT(1,ST_LINE[0]),'z_marker',{end:WT(1,(ST_LINE[0]+ST_LINE[1])/2),pan:.1});snd(WT(1,(ST_LINE[0]+ST_LINE[1])/2+.05),'z_marker',{end:WT(1,ST_LINE[1]),pan:-.1,gain:.8});
snd(WT(1,ST_SIGN[1])-.35,'sub',{end:WT(1,ST_SIGN[1])-.05,cut:WT(1,ST_SIGN[1])});snd(WT(1,ST_SIGN[1])-.05,'z_stamp');snd(WT(1,ST_SIGN[1])-.05,'hit2');
snd(LT(2)+.02,'y_tapekey');snd(LT(2)+.05,'y_tape',{end:LE(2)-.02,v:.06});
snd(Q02_AT-.7,'sub',{end:Q02_AT,cut:Q02_AT+.03});snd(Q02_AT,'wav',{file:'w/s13/q02.wav',gain:.7});snd(Q02_AT+.02,'hit2');
snd(LT(3)+.05,'paper',{cut:LE(3)});snd(WT(3,1.6),'z_marker',{end:WT(3,2.5),pan:.1});snd(WT(3,AD_PHOTO[1]-.15),'z_photo',{pan:.25});
snd(WT(3,AD_NOTE[0]),'z_marker',{end:WT(3,AD_NOTE[1]),pan:-.15,gain:.9});snd(WT(3,AD_NOTE[1]),'hit2');
// ---------- las cámaras: el salón (la mano en el respaldo, se gira y mira) y el pasillo ----------
{const t0=LT(4);snd(t0+.15,'y_creak',{end:t0+.6,f:190,v:.12,pan:PCH0});snd(t0+1.55,'z_step',{surf:'wood',v:.3,pan:pan1([.3,0,2.95])});snd(t0+1.95,'z_step',{surf:'wood',v:.3,pan:pan1([.3,0,2.95])})}
walkSnd('set2',PS2,.6,d=>.1+d/.95,T_SET2,{surf:'wood',v:.3},panH,T_SET2,LT(5)-.05);
// ---------- la primera noche: el tirón de diez centímetros ----------
{const t0=LT(5);snd(t0+N1_JERK[0]-.2,'y_creak',{end:t0+N1_JERK[0],f:180,v:.2,pan:PCH0});snd(t0+N1_JERK[0],'y_jerk',{end:t0+N1_JERK[1],v:.6,pan:PCH0});snd(t0+N1_JERK[0]+.03,'hit2')}
snd(T_M1+.65,'hit2');
// ---------- la tercera noche: sale del salón al pasillo y se para delante de mi puerta ----------
{const t0=LT(7),PM=panH([-.5,.4,1.7]),PE=panH([PN3[2][0],.4,PN3[2][1]]);
  snd(t0+N3_SLIDE[0]-.06,'y_creak',{end:t0+N3_SLIDE[0]+.3,f:165,v:.2,pan:PM});snd(t0+N3_SLIDE[0],'y_scrape',{end:t0+N3_SLIDE[1],v:.55,lo:140,hi:1600,pan:PM});
  snd(t0+N3_SINK[0],'y_sink',{end:t0+N3_SINK[1],v:.55,pan:PE});snd(t0+N3_SINK[0]+.05,'y_creak',{end:t0+N3_SINK[1]+.2,f:118,v:.28,pan:PE});snd(t0+N3_SINK[0],'hit2');snd(t0+N3_SINK[0]+.02,'z_sting',{gain:.7})}
// ---------- de día: lo saco a rastras por la puerta de casa ----------
{const t0=LT(8),zOf=u=>lerp(1.55,3.35,ez(u,0,2.4)*.2+seg01(u,0,2.4)*.8),dOf=u=>zOf(u)+.8-1.2;
  snd(t0+.08,'y_scrape',{end:t0+2.4,v:.42,lo:140,hi:1600,pan:panH([0,.4,2.6]),cut:T_RAIN+.05});
  printsOf('snd_drag',mkPath([[0,1.2],[0,5.2]]),.4).forEach(f=>{if(f.d<dOf(0)+.03)return;const u=invU(dOf,f.d,0,2.4);if(t0+u<T_RAIN-.03)snd(t0+u,'z_step',{surf:'wood',v:.3,pan:panH([f.x,0,f.z])})})}
// ---------- esa noche: vuelve. El cerrojo, el picaporte, la puerta, la lluvia de la escalera y el sillón empapado ----------
{const t0=LT(9),PIN=panH([0,.4,3.0]);
  snd(t0+BK_BOLT[0],'y_bolt',{end:t0+BK_BOLT[1],pan:PFD,v:.5});snd(t0+BK_BOLT[1]+.02,'hit2');
  snd(t0+BK_HANDLE[0],'z_handle',{pan:PFD,gain:1.1});snd(t0+BK_OPEN[0]+.4,'z_handle',{up:1,pan:PFD,gain:.6});
  snd(t0+BK_OPEN[0],'z_door',{end:t0+BK_OPEN[1],heavy:1,pan:PFD,gain:.9});snd(t0+BK_OPEN[1],'z_doorstop',{pan:PFD,gain:.5});snd(t0+BK_OPEN[0]+.05,'hit');
  snd(t0+BK_OPEN[0]+.05,'y_rainin',{end:LE(9),rise:1.0,v:.06,pan:PFD});
  snd(t0+BK_IN[0],'y_scrape',{end:t0+BK_IN[1],wet:1,v:.5,lo:140,hi:1600,pan:PIN});snd(t0+BK_IN[0]+.1,'y_squelch',{end:t0+BK_IN[1]-.2,v:.14,pan:PIN});
  snd(t0+BK_IN[0]+.2,'y_drips',{end:LE(9),rate:6,v:.12,pan:PIN});snd(t0+BK_IN[0]+.02,'z_sting',{gain:.9})}
// la vuelta a su esquina: gotea en el charco
snd(LT(10)+.05,'y_drips',{end:T_CH,rate:5,v:.14,pan:PCH0});
// atado al radiador: el candado y la cadena que aún se balancea
snd(T_CH+.02,'y_padlock',{pan:PCHN});snd(T_CH+.05,'y_chain',{end:T_CH+2.4,swing:1,dec:1.6,dens:44,v:.28,pan:PCHN});
// ---------- anoche: me siento, me duermo (cámara rápida) ----------
{const t0=LT(11);snd(t0,'y_hum',{end:LE(11),v:.03,pan:PLAMP});
  snd(t0+SIT_DOWN[0],'y_cloth',{end:t0+SIT_DOWN[1],v:.12,pan:PCH0});snd(t0+SIT_DOWN[0]+.45,'y_sink',{end:t0+SIT_DOWN[1]+.05,v:.5,pan:PCH0});
  snd(t0+SIT_DOWN[0]+.5,'y_creak',{end:t0+SIT_DOWN[1]+.15,f:135,v:.25,pan:PCH0});snd(t0+SIT_DOWN[0]+.55,'y_chain',{end:t0+SIT_DOWN[1]+.3,dens:14,v:.1,pan:PCHN});
  snd(t0+1.6,'y_breath',{end:t0+SIT_SLEEP+.1,per:3.6,v:.05,pan:PCH0});snd(t0+SIT_SLEEP,'z_lapse',{end:LE(11)})}
// ---------- 3:33: la bombilla, la sacudida, la cadena tensa, lo tira al suelo ----------
{const t0=LT(12),S=(u,ty,o={})=>snd(t0+u,ty,Object.assign({},o,o.end!=null?{end:t0+o.end}:{}));
  S(0,'y_hum',{end:TH_POP,flick:TH_POP-.35,v:.035,pan:PLAMP});S(0,'y_breath',{end:TH_LURCH[1],per:4.2,ph:1.2,v:.05,pan:PCH0});
  S(TH_POP,'y_bulb',{pan:PLAMP});S(TH_POP+.01,'hit2');
  S(TH_SHUD[0],'y_scrape',{end:TH_SHUD[1],v:.4,lo:90,hi:900,pan:PCH0});S(TH_SHUD[0],'y_chain',{end:TH_SHUD[1]+.1,dens:50,v:.24,pan:PCHN});S(TH_SHUD[0]+.05,'y_creak',{end:TH_SHUD[1],f:150,v:.22,pan:PCH0});
  S(TH_LURCH[0],'y_scrape',{end:TH_LURCH[1],v:1.15,pan:PCH0});S(TH_LURCH[1],'y_taut',{v:.75,pan:PCHN});S(TH_LURCH[1],'hit');S(TH_LURCH[1]+.06,'z_gasp',{pan:PCH0,gain:1.2});
  S(TH_TIP[0],'y_creak',{end:TH_TIP[1]+.1,f:108,v:.4,pan:PCH0});S(TH_TIP[0]+.05,'y_cloth',{end:TH_FLY[1]-.05,v:.2,pan:PCH0});
  S(TH_FLY[1]-.08,'y_body',{pan:PBODY});S(TH_FLY[1]-.08,'hit');S(TH_FLY[1]-.06,'z_sting',{gain:1.1});
  S(TH_BACK[1],'y_chairdrop',{pan:PCH0});S(TH_BACK[1]+.02,'y_chain',{end:TH_BACK[1]+.8,dens:30,dec:3,v:.2,pan:PCHN});
  S(TH_FLY[1]+.2,'y_groan',{pan:PBODY,v:.16});S(TH_FLY[1]+1.1,'y_breath',{end:T_STAT-t0,per:2.3,v:.07,pan:PBODY});
  // «El cojín se hundió» y la voz ronca en el micrófono
  S(TV_SINK[0]-.6,'sub',{end:TV_SINK[0],cut:t0+TV_SINK[0]+.05});S(TV_SINK[0],'y_sink',{end:TV_SINK[1],v:.6,pan:PCH0});S(TV_SINK[0]+.05,'y_creak',{end:TV_SINK[1]+.25,f:112,v:.3,pan:PCH0});S(TV_SINK[0],'hit2');
  S(TV_HEAD[0],'y_cloth',{end:TV_HEAD[1],v:.12,pan:PBODY})}
snd(TQ13-.8,'sub',{end:TQ13,cut:TQ13+.03});snd(TQ13,'wav',{file:'w/s13/q13.wav',gain:1.5,pan:PCH0*.5});snd(TQ13+2.25,'hit2');
// ---------- hoy: dos tirones de la cadena, el candado salta y el sillón se le acerca ----------
{const t0=LT(14);[TE_PULL,TE_PULL2].forEach(P=>{snd(t0+P[0],'y_scrape',{end:t0+P[1],v:.4,pan:PCH0});snd(t0+P[0]+.08,'y_taut',{v:.6,pan:PCHN})});snd(t0+TE_PULL[0]+.08,'hit2');
  snd(t0+TE_SNAP,'y_snap',{pan:PCHN});snd(t0+TE_SNAP,'hit');snd(t0+TE_SNAP+.02,'z_sting',{gain:1.15});
  snd(t0+TE_CREEP[0],'y_scrape',{end:t0+TE_CREEP[1],v:.6,pan:PCH0});snd(t0+TE_CREEP[0]+.08,'z_gasp',{pan:PBODY,gain:1.1})}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
