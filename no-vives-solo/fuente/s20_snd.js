// ================== SONIDO (anclado a lo que se ve) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2),K26S=cam3(CAM26);const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pk=p=>panK(K1S,p),ph=p=>panK(K2S,p),p26=p=>panK(K26S,p);
const P_FR=pk([-1.2,1.2,2.27]),P_KD=pk([-1.7,1.2,1.1]),P_UND=pk([.85,1.4,1.0]),P_ALT=ph([-.65,2.3,2.6]),P_BED=ph([.65,1.2,3.9]),P_FIGHT=ph([-.05,.5,2.9]),P_ALT26=p26([-.65,2.3,2.6]);
const zoomS=(t0,list,pan=.35)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05,pan}));
const stepsS=(t0,a,b,per,ty,o={})=>{for(let u=a;u<b;u+=per)snd(t0+u,ty,Object.assign({},o,typeof o.pan==='function'?{pan:o.pan((u-a)/(b-a))}:{}))};
const L2END=LT(2)+LD(2)+.25;
// ---------- ambientes ----------
[[0,L2END,'k20n'],[L2END,LT(3),'v20'],[LT(3),LT(23),'ins16'],[LT(23),LT(29),'k20d'],[LT(29),LT(37),'k20n'],[LT(37),LT(37)+7.3,'k20d'],[LT(37)+7.3,LT(39),'h20d'],
 [LT(39),LT(46),'h20n'],[LT(46),LT(49),'h20d'],[LT(49),LT(53),'ins16'],[LT(53),LT(57)+5.0,'h20d'],[LT(57)+5.0,LT(59)+29.2,'h20n'],[LT(59)+29.2,LT(67),'v20'],
 [LT(67),LT(74),'h20n'],[LT(74),LT(84),'ins16'],[LT(84),LT(87),'h20n'],[LT(87),LT(87)+19,'d26'],[LT(87)+19,LT(87)+23.3,'ins16'],[LT(87)+23.3,L95END,'n26'],[L95END,DUR,'v20']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- las cartelas de capítulo y el título ----------
CHAP.forEach(([i])=>{const a=LT(i-1)+LD(i-1)+.5;snd(a,'clunk');snd(a+.02,'z_static',{end:a+.22,gain:.6});snd(a+.1,'sub',{end:LT(i)-.15,cut:LT(i)-.12})});
snd(L2END,'z_tapecut');snd(L2END,'z_static',{end:TITLE_IN[0]});snd(TITLE_IN[0],'hit');snd(TITLE_IN[0],'w_title');
// ---------- el gancho: la nevera de noche, ella bebiendo, la cara bajo la cámara ----------
{const t0=LT(0);snd(t0+.02,'hit2');snd(t0+.2,'e_drone',{end:L2END,k0:.2,k1:1.0,cut:L2END});snd(t0+.6,'creak',{long:1});zoomS(t0,[[3,7.7]]);
  snd(t0+7.74,'n_fhum',{end:t0+13.6,pan:P_FR});snd(t0+8.1,'n_gulp',{end:t0+13.4,per:.5,pan:P_FR});zoomS(t0,[[7.74,8.6]]);
  snd(t0+13.62,'z_sting',{gain:1.1});snd(t0+13.7,'tinnitus',{end:L2END});snd(t0+14.6,'exhale',{end:t0+16.6,gain:.2,pan:P_UND});zoomS(t0,[[13.62,14.5]])}
// ---------- los insertos: Japón ----------
{const t0=LT(3);snd(t0+.05,'paper');snd(t0+.35,'stampfx');snd(t0+.9,'typing',{end:t0+5.4});snd(t0+6.7,'typing',{end:t0+12.2});snd(t0+5.6,'pen',{end:t0+6.6,rate:3,gain:.3});
  snd(t0+12.4,'z_marker',{end:t0+13.2,gain:.6});[[14.5,15.3],[16.0,16.8],[17.4,18.2]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.27}))}
{const t0=LT(6);snd(t0+.1,'pickup');[.6,.9,1.2,1.5].forEach(a=>snd(t0+a,'ptap'));snd(t0+2.6,'ding');snd(t0+2.7,'z_sting',{gain:.6});[7.2,7.4,7.6].forEach(a=>snd(t0+a,'ptap'));snd(t0+7.9,'ringback',{end:LT(8)-.3})}
{const t0=LT(8);snd(t0+.05,'paper');snd(t0+.3,'stampfx');for(let u=.5;u<11.4;u+=1.15)snd(t0+u,'pen',{end:t0+u+.75,rate:2.6,gain:.26});snd(t0+6.5,'z_marker',{end:t0+7.6,gain:.55});snd(t0+9.5,'z_marker',{end:t0+10.8,gain:.55});
  const t1=LT(10);snd(t1+.1,'f_vhs');snd(t1+.3,'z_sting',{gain:.6});snd(LT(11)+LD(11)-.4,'glitch')}
// ---------- el piso y lo que falta ----------
{const t0=LT(12);snd(t0+.05,'paper');for(let u=.3;u<9.5;u+=1.1)snd(t0+u,'pen',{end:t0+u+.8,rate:2.2,gain:.26});snd(t0+10.6,'pen',{end:t0+12.2,rate:2.6,gain:.28});snd(t0+12.2,'z_marker',{end:t0+13.6,gain:.6});
  snd(t0+17.3,'z_photo');snd(t0+25.4,'z_photo');snd(t0+27.2,'pen',{end:t0+29,rate:2.8,gain:.28});snd(t0+32.9,'z_photo');snd(t0+33.3,'z_sting',{gain:.5})}
{const t0=LT(17);snd(t0+.05,'paper');[[.2,.9],[2.0,3.0],[4.2,5.4],[6.4,7.6],[9.0,10.2],[14.2,15.6],[17.6,18.8]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.27}));snd(t0+9.3,'z_sting',{gain:.45});
  snd(t0+12.9,'z_photo');snd(t0+14.6,'z_sting',{gain:.55});const t1=LT(21);snd(t1+.1,'n_carton');[[1.2,1.7],[2.4,2.9],[3.6,4.1],[4.8,5.3]].forEach(([a,b])=>snd(t1+a,'z_marker',{end:t1+b,gain:.5}));snd(t1+6.0,'pen',{end:t1+7.4,rate:2.8,gain:.28})}
// ---------- la cámara: él la instala, saluda, sale; los días en cámara rápida ----------
{const t0=LT(23);for(let u=.4;u<5;u+=.7)snd(t0+u,'ptap');snd(t0+2.5,'click');snd(t0+5.3,'thud',{soft:1});stepsS(t0,6.5,9.5,.55,'z_step',{gain:.6,pan:pk([.6,0,1.6])});
  zoomS(t0,[[9.7,10.5],[12.8,13.5]]);stepsS(t0,13.1,15.0,.55,'z_step',{gain:.6,pan:P_KD});snd(t0+15.55,'irclick');snd(t0+15.6,'buzzon');stepsS(t0,15.9,18.2,.6,'z_step',{gain:.45,pan:P_KD})}
{const t0=LT(25);snd(t0,'ffwd',{end:t0+22.6});[3.0,15.3,19.0].forEach(a=>snd(t0+a,'irclick'));snd(t0+19.2,'z_sting',{gain:.5});snd(t0+22.7,'rewind',{end:t0+24.4});snd(t0+24.4,'clunk')}
// ---------- la primera cinta (14-02-1998, 03:12) ----------
{const t0=LT(29),TK=pk(KW);
  snd(t0+7.4,'creak',{long:1});snd(t0+10.0,'creak',{long:1});snd(t0+13.0,'z_door',{end:t0+14.3,pan:P_KD});zoomS(t0,[[7.4,9],[12.5,14]]);snd(t0+7.6,'e_drone',{end:t0+27.5,k0:.15,k1:.45});
  stepsS(t0,13.8,17.3,.62,'barefoot',{gain:.32,pan:P_KD});stepsS(t0,20.8,27.0,.62,'barefoot',{gain:.32,pan:k=>lerp(P_KD,P_FR,k)});
  zoomS(t0,[[27.3,29]]);snd(t0+27.5,'n_fridge',{pan:P_FR});snd(t0+27.6,'n_fhum',{end:t0+39.4,pan:P_FR});snd(t0+28.5,'n_carton',{pan:P_FR});snd(t0+30.6,'n_gulp',{end:t0+35.4,pan:P_FR});
  snd(t0+37.7,'n_carton',{pan:P_FR,gain:.8});snd(t0+39.3,'n_fridge',{close:1,pan:P_FR});zoomS(t0,[[38.6,40]]);
  snd(t0+40.9,'z_sting',{gain:.7});snd(t0+41,'e_drone',{end:t0+46.8,k0:.4,k1:.8});stepsS(t0,43.4,46.6,.62,'barefoot',{gain:.36,pan:k=>lerp(P_FR,P_UND,k)});
  snd(t0+46.8,'e_drone',{end:LT(37)-.1,k0:.8,k1:1.6,cut:LT(37)-.1});zoomS(t0,[[46.8,49.8]]);snd(t0+47.6,'exhale',{end:t0+49.6,gain:.16,pan:P_UND});
  snd(t0+48.25,'hit2');snd(t0+48.3,'z_sting',{gain:1.2});snd(t0+48.6,'tinnitus',{end:LT(37)-.2});snd(t0+50,'exhale',{end:t0+52.5,gain:.22,pan:P_UND});snd(t0+51.4,'sub',{end:LT(37)-.1,cut:LT(37)-.05})}
// ---------- cam3: él temblando en la cocina; pone la segunda cámara en el pasillo ----------
{const t0=LT(37);snd(t0+1.2,'m_pant',{end:t0+6,per:1.3,gain:.7});const t1=t0+7.3;for(let v=.3;v<2.6;v+=.7)snd(t1+v,'ptap');snd(t1+3.0,'thud',{soft:1});stepsS(t1,3.6,5.7,.55,'z_step',{gain:.55})}
// ---------- t2: baja del altillo, va a la cocina, entra en el dormitorio, vuelve y se encierra ----------
{const t0=LT(39);snd(t0+5.2,'creak',{long:1});snd(t0+5.6,'z_sting',{gain:.8});zoomS(t0,[[5,7.5],[12.6,14],[18,19]]);snd(t0+5,'e_drone',{end:t0+18.4,k0:.3,k1:.9});
  [9.8,11.4,14.0,15.6].forEach(a=>snd(t0+a-.4,'k_cloth',{end:t0+a,v:.6,pan:P_ALT}));snd(t0+16.8,'barefoot',{gain:.5,pan:P_ALT});snd(t0+18.3,'barefoot',{gain:.45,pan:P_ALT});
  stepsS(t0,18.6,21.6,.6,'barefoot',{gain:.32,pan:-.3});stepsS(t0,22.4,24.8,.6,'barefoot',{gain:.3,pan:k=>lerp(-.2,P_BED,k)});snd(t0+23.2,'z_door',{end:t0+23.9,pan:P_BED});
  snd(t0+25,'ffwd',{end:t0+29});snd(t0+29.6,'e_drone',{end:t0+42.5,k0:.4,k1:1.1});stepsS(t0,29.7,31,.6,'barefoot',{gain:.3,pan:P_BED});zoomS(t0,[[29.6,31.5],[36.3,37.5],[40.5,42]]);
  snd(t0+31.2,'z_breath',{end:t0+36.5,per:4.2,gain:.8,pan:P_BED});snd(t0+33.5,'exhale',{end:t0+35.5,gain:.14,pan:P_BED});
  stepsS(t0,36.7,38.2,.55,'barefoot',{gain:.32,pan:P_ALT});[39.0,39.7,40.4,41.0].forEach(a=>snd(t0+a-.4,'k_cloth',{end:t0+a,v:.55,pan:P_ALT}));snd(t0+41.2,'creak',{});snd(t0+42.4,'thud',{soft:1})}
// ---------- alt: abre el altillo de día; la foto con flash ----------
{const t0=LT(46);snd(t0+.6,'scrape');snd(t0+1.25,'thud',{soft:1});snd(t0+2.6,'creak',{long:1});snd(t0+3.6,'gasp',{gain:.4,pan:P_ALT});snd(t0+3.7,'z_sting',{gain:.7});
  snd(t0+6.0,'flashpop');snd(t0+6.3,'z_photo');zoomS(t0,[[6,9.5],[15.3,16.2]]);snd(t0+8,'e_drone',{end:t0+19,k0:.2,k1:.6});snd(t0+15.8,'k_cloth',{end:t0+16.6,v:.5,pan:P_ALT});snd(t0+17.2,'gasp',{gain:.45,pan:P_ALT});
  snd(t0+17.3,'z_sting',{gain:.9});snd(t0+18.5,'thud',{soft:1})}
// ---------- la libreta ----------
{const t0=LT(49);snd(t0+.05,'paper');[9.6,12.8,15.2].forEach(a=>snd(t0+a,'paper'));snd(t0+18.4,'paper');snd(t0+21.5,'z_sting',{gain:.8});snd(t0+21.6,'whisper',{end:t0+24});snd(t0+22,'tinnitus',{end:LT(53)-.6})}
// ---------- la policía ----------
{const t0=LT(53);snd(t0+.8,'irclick',{gain:.4});snd(t0+3,'k_cloth',{end:t0+4,v:.4});snd(t0+14.6,'k_cloth',{end:t0+15.2,v:.4});snd(t0+22.8,'steps',{end:t0+26.4,rate:1.8,heavy:1});[4.2,9.6,17.5].forEach(a=>{snd(t0+a,'k_squelch',{pan:.3,gain:.5})});snd(t0+6.9,'k_cloth',{end:t0+7.6,v:.5});snd(t0+14.8,'pickup');snd(t0+26.6,'z_doorstop',{pan:.1})}
// ---------- los clavos ----------
{const t0=LT(57);for(let k=0;k<8;k++)snd(t0+.3+.45*(k+.5),'n_hammer',{pan:P_ALT});snd(t0+4.4,'thud',{soft:1});snd(t0+4.95,'irclick');stepsS(t0,5.2,7.2,.55,'z_step',{gain:.5,pan:k=>lerp(P_ALT,P_BED,k)});
  snd(t0+7.4,'z_door',{end:t0+8.4,pan:P_BED});snd(t0+8.4,'z_doorstop',{pan:P_BED})}
// ---------- n3: los empujones, los clavos que saltan, el cuchillo, la habitación ----------
{const t0=LT(59);snd(t0+4,'e_drone',{end:t0+15,k0:.3,k1:1.2});
  [[7.2,7.7],[9.0,9.5],[11.4,11.85],[12.4,12.85],[13.3,13.75]].forEach(([a,b],i)=>{snd(t0+a,'n_strain',{end:t0+b,gain:.7+.12*i,pan:P_ALT});snd(t0+a+.1,'z_sting',{gain:.35+.1*i})});
  for(let t=t0+7.0,k=0;t<t0+14.9;k++){snd(t,'f_heart',{gain:.5+.05*k});t+=1/(1.2+.08*k)}zoomS(t0,[[4.5,9],[14.9,15.8],[18.4,19.5]]);
  [0,.09,.17,.26].forEach((d,i)=>snd(t0+14.9+d,'n_nailpop',{pan:P_ALT,fall:1}));snd(t0+14.95,'wardslam');snd(t0+14.95,'hit');snd(t0+15.6,'n_knife',{pan:P_ALT});
  snd(t0+16.2,'k_cloth',{end:t0+17,v:.6,pan:P_ALT});snd(t0+18.25,'barefoot',{gain:.55,pan:P_ALT});stepsS(t0,18.6,23,.45,'barefoot',{gain:.36,pan:k=>lerp(P_ALT,P_BED,k)});
  snd(t0+20.6,'z_door',{end:t0+21.2,pan:P_BED});snd(t0+18.5,'e_drone',{end:t0+29.2,k0:.6,k1:1.4});snd(t0+24.0,'z_door',{end:t0+26,pan:P_BED});snd(t0+26,'z_doorstop',{pan:P_BED});
  snd(t0+27.2,'thud',{soft:1});snd(t0+28.1,'thud',{soft:1});snd(t0+29.2,'z_tapecut');snd(t0+29.2,'z_static',{end:t0+29.6});
  const v0=t0+29.6;snd(v0,'e_drone',{end:LT(67)-.1,k0:.3,k1:1.0,cut:LT(67)-.1});snd(v0+1.3,'z_sting',{gain:.7});snd(v0+1.8,'hidebreath',{end:v0+11,rate:.5,gain:.18});snd(v0+6.2,'k_lid',{gain:1.0});
  snd(v0+11.4,'k_cloth',{end:v0+12.4,v:.4});snd(v0+12.7,'n_knife',{gain:1.2});snd(v0+12.75,'z_sting',{gain:.9});snd(v0+15.1,'n_knife',{gain:.9});snd(v0+13,'tinnitus',{end:LT(67)-.3})}
// ---------- la pelea en el pasillo ----------
{const t0=LT(67),PF=P_FIGHT;snd(t0,'e_drone',{end:t0+34,k0:.8,k1:1.8});for(let u=2.1;u<5.4;u+=.33)snd(t0+u,'z_rattle',{gain:.7,pan:P_BED});snd(t0+5.55,'bang',{gain:1.0});snd(t0+5.6,'hit2');
  snd(t0+5.8,'m_pant',{end:t0+13.3,per:.75,gain:1.0,pan:P_BED});stepsS(t0,5.9,9.8,.5,'z_step',{gain:.55,pan:k=>lerp(P_BED,PF,k)});stepsS(t0,6.7,10.2,.5,'barefoot',{gain:.42,pan:k=>lerp(P_BED,PF,k)});
  [0,1,2,3,4,5,6].forEach(i=>snd(t0+6.4+i*.45,'k_drip',{gain:.6,pan:lerp(P_BED,PF,i/6)}));zoomS(t0,[[5,6],[6,13]]);
  snd(t0+10.2,'n_struggle',{end:t0+13.4,gain:1.1,pan:PF});snd(t0+13.6,'bodydrop');snd(t0+14.1,'bodydrop');snd(t0+14.15,'hit');snd(t0+14.3,'n_struggle',{end:t0+17.2,gain:.8,pan:PF});
  snd(t0+17.2,'n_knife',{pan:PF,gain:1.2});snd(t0+17.3,'z_sting',{gain:1});
  for(let k=0;k<11;k++){const a=t0+STAB0+(k+.5)*STABP;snd(a,'n_stab',{pan:PF,gain:1.05+.03*k,deep:.7+.05*k});if(k<4)snd(a+.08,'gasp',{gain:.3,pan:PF})}
  snd(t0+STAB0+.3,'f_blood',{end:t0+34,k0:.3,k1:1.0,pan:PF});snd(t0+STAB0,'m_pant',{end:t0+34,per:.85,gain:1.2,pan:PF});snd(t0+STAB0+.5,'hidebreath',{end:t0+26,rate:1.6,gain:.2,pan:PF});snd(t0+26,'n_choke',{end:t0+30,pan:PF});
  for(let u=STAB0+2,i=0;u<36;u+=.6+.7*hash(i*1.7),i++)snd(t0+u,'k_drip',{gain:.55,pan:PF});
  snd(t0+30.1,'z_sting',{gain:1.1});snd(t0+30.2,'tinnitus',{end:t0+38});snd(t0+30.3,'k_cloth',{end:t0+32.4,v:.6,pan:PF});snd(t0+32.3,'thud',{soft:1});
  zoomS(t0,[[34.9,38.5],[41,43.4]]);snd(t0+34,'sub',{end:t0+38.5});snd(t0+38.5,'e_drone',{end:LT(74)-.1,k0:.4,k1:1.0,cut:LT(74)-.1})}
// ---------- el atestado y el forense ----------
{const t0=LT(74);snd(t0+.05,'paper');snd(t0+.6,'typing',{end:t0+6});snd(t0+8.0,'z_photo');[[9.0,10.2],[10.4,11.8],[12.6,14.4],[16,17.4]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.28}));
  snd(t0+21.2,'z_stamp');snd(t0+21.25,'hit2');snd(t0+26.1,'sub',{end:LT(79)-.2})}
{const t0=LT(79);[.3,1.3,2.3,3.3,4.3].forEach(a=>snd(t0+a,'buzz'));snd(t0+5.2,'pickup');snd(t0+6.2,'paper');const t1=LT(82);snd(t1+.1,'paper');[[2,3.2],[4,5.4],[6,7.2]].forEach(([a,b])=>snd(t1+a,'pen',{end:t1+b,rate:2.6,gain:.27}));
  snd(t1+8.4,'z_marker',{end:t1+9,gain:.55});snd(t1+9.0,'pen',{end:t1+10.4,rate:3,gain:.3});snd(t1+10.2,'z_sting',{gain:1});snd(t1+10.4,'tinnitus',{end:LT(84)-.2})}
// ---------- la cinta otra vez, fotograma a fotograma ----------
{const t0=LT(84);snd(t0,'vcrpause',{end:LT(87)-.05,gain:.12});for(let u=0;u<4.6;u+=.55)snd(t0+u,'remclick');for(let u=4.6;u<17.8;u+=2.2)snd(t0+u,'remclick');zoomS(t0,[[4.6,9],[9,12],[12,17.8]]);
  snd(t0+4.6,'e_drone',{end:LT(87)-.1,k0:.3,k1:1.5,cut:LT(87)-.1});snd(t0+10.9,'z_sting',{gain:1.1});snd(t0+11,'hit2');snd(t0+11.3,'tinnitus',{end:LT(87)-.3});snd(t0+12,'sub',{end:LT(87)-.1})}
// ---------- ahora (2026) ----------
{const t0=LT(87);[0,.06].forEach(a=>snd(t0+a,'click'));
  const k0=t0+5.1;snd(k0+.2,'n_fridge',{pan:P_FR});snd(k0+.3,'n_fhum',{end:k0+7.7,pan:P_FR});snd(k0+1.1,'n_carton',{pan:P_FR});snd(k0+6.5,'n_carton',{pan:P_FR,gain:.7});snd(k0+7.6,'n_fridge',{close:1,pan:P_FR});
  const h0=t0+13.1;zoomS(t0,[[17.0,18.8]]);snd(h0+5.2,'z_sting',{gain:.5});const c0=t0+19;snd(c0+.05,'n_carton');[[.4,1.2],[1.5,2.2]].forEach(([a,b])=>snd(c0+a,'z_marker',{end:c0+b,gain:.5}));
  const v0=t0+23.3;snd(v0,'n_lock',{end:v0+6,per:1.05,decay:.8,pan:P_ALT26});snd(v0+.5,'e_drone',{end:L95END,k0:.3,k1:1.4});zoomS(t0,[[23.3,27.5],[27.5,30.5],[30.5,33.5]]);
  snd(v0+4.2,'creak',{long:1});snd(v0+6.8,'creak',{});snd(v0+7.2,'k_cloth',{end:v0+8.7,v:.55,pan:P_ALT26});snd(v0+8.0,'hit2');snd(v0+8.05,'z_sting',{gain:1.2});snd(v0+8.4,'tinnitus',{end:v0+16});
  snd(v0+8.8,'hidebreath',{end:v0+11.3,rate:.6,gain:.2,pan:P_ALT26});snd(v0+12.5,'n_shh',{end:v0+14.2,pan:P_ALT26,gain:1.2});snd(v0+15.9,'k_cloth',{end:v0+17.1,v:.5,pan:P_ALT26});
  snd(v0+17.1,'creak',{});snd(v0+18.3,'thud',{soft:1})}
// ---------- la última: el candado que se mueve solo ----------
{const t0=LT(94);snd(t0+.4,'n_lock',{end:L95END,per:1.43,pan:P_ALT26});zoomS(t0,[[0,7.5]]);snd(LT(95),'z_sting',{gain:.9});snd(LT(95)+.2,'sub',{end:L95END})}
snd(L95END,'z_tapecut');snd(L95END,'z_static',{end:TAPE_END+.05});snd(TAPE_END,'hit');snd(TAPE_END,'w_title');
// el boli, el rotulador, el teletipo y el papel: bajos, y aún más bajos mientras habla la voz
{const DRAW={pen:.22,z_marker:1,typing:1,paper:1};const talk=(a,b)=>TL.lines.some(l=>a<l.t+l.dur+.15&&b>l.t-.15);
  SNDS.forEach(([t,ty,o])=>{if(!(ty in DRAW))return;const b=o.end||t+.6;o.gain=(o.gain??DRAW[ty])*(talk(t,b)?.22:.55)})}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
