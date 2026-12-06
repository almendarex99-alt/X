// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
function stepsAlong(t0,t1,dfn,L,fn){let n0=Math.floor(Math.max(0,dfn(t0))/L+1e-6),last=-9,d1=Math.max(0,dfn(t1));
  for(let t=t0+.005;t<=t1;t+=.005){const n=Math.floor(Math.max(0,dfn(t))/L+1e-6);if(n!==n0){fn(t);last=t}n0=n}
  if(d1>.05){let te=t1;for(let t=t0;t<=t1;t+=.005)if(Math.max(0,dfn(t))>=d1-.01){te=t;break}if(te-last>.25)fn(te)}}
const turnAt=(t0,dur,yA,yB,o={})=>{const ns=turnSteps(yA,yB);for(let s=0;s<ns;s++)snd(t0+dur*(s+1)/ns-.03,'step',Object.assign({surf:'tile',gain:.4},o))};
const ticks=(t0,a,b)=>{const k0=Math.ceil(a-t0-1e-6);if(t0+k0<b)snd(t0+k0,'clocktick',{end:b,per:1,cut:b})};
const E2=END_CUT+.95;
LINES[6].fx='';                                           // el golpe va cuando él retrocede, no al empezar la frase
// ---------- ambientes por plano ----------
const R_ON=LT(3)+R_LIGHT,N1A=WT(8,N1_CUT);
[[0,LE(0),'kitnight'],[LT(1),LE(1),'archive'],[LT(2),LE(2),'diagram'],[LT(3),R_ON,'kitnight'],[R_ON,LE(3),'kitlit'],[LT(4),LE(4),'bedroom'],
 [LT(5),LE(6),'kitlit'],[LT(7),LE(7),'kitday'],[LT(8),N1A,'bedroom'],[N1A,LE(8),'kitnight'],[LT(9),LE(11),'kitday'],[LT(12),MSEG[1],'kitlit'],[MSEG[1],LE(12),'kitnight'],
 [LT(13),LE(13),'bednight'],[LT(14),END_CUT,'kitnight'],[END_CUT,E3,'bednight'],[E3,DUR,'kitnight']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// el reloj de pared de la cocina, en los planos de noche y de tarde (cuadra con los segundos del rótulo)
ticks(LT(0)-HOOK_U0,0,LE(0));ticks(LT(5),LT(5),LE(5));ticks(LT(6),LT(6),LE(6));ticks(N1A,N1A,LE(8));ticks(LT(13),LT(14),LT(13)+U6_SINK-.15);
// ---------- gancho: la cara se forma en el cemento; el zoom sube y para en «no estaba» ----------
const F6P=pan1(FP('F6')),F1P=pan1(FP('F1'));
snd(.05,'k_face',{end:LT(0)+U6_F1-HOOK_U0,gain:1.1,pan:F6P});
snd(LT(0)+.5,'sub',{end:WT(0,3.78),cut:LE(0)});snd(WT(0,3.78),'hit');
// ---------- archivo: el recorte ----------
snd(LT(1)+.05,'paper',{cut:LE(1)});snd(WT(1,3.1),'sub',{end:WT(1,3.7),cut:LE(1)});snd(WT(1,3.7),'hit2');
// ---------- recreación: el pico, el cemento, la cara otra vez, la fosa, los huesos ----------
for(let k=0;k<3;k++){const h=LT(2)+DGW.pic+.32*(k+.625);snd(h-.17,'k_swing',{pan:.2});snd(h,'k_pick',{gain:.75,pan:0})}
snd(LT(2)+DGW.cem,'k_pour',{end:LT(2)+DGW.cem+.7});
snd(LT(2)+DGW.vol,'k_face',{end:LT(2)+DGW.vol+.8,gain:.9,speed:1.6});snd(LT(2)+DGW.vol,'hit2');
for(let k=0;k<5;k++){const tt=LT(2)+DGW.cav+.04+k*.29;snd(tt,k%2?'k_dirt':'k_shovel',{gain:.7})}
snd(LT(2)+DGW.hue,'hit');snd(LT(2)+DGW.hue+.04,'k_skull',{gain:.8});snd(LT(2)+DGW.hue+.12,'k_skull',{gain:.5});
// ---------- 07-04: abre la puerta, entra, da la luz, deja la bolsa ----------
{const t0=LT(3),dp=pan1([(DR.x0+DR.x1)/2,1,KZ1]);
  snd(t0+R_PUSH-.05,'unlock',{});snd(t0+R_PUSH,'k_doorcreak',{end:t0+R_PUSH+.85,pan:dp});snd(t0+R_PUSH+.86,'thud',{soft:1});
  snd(t0+R_IN0-.1,'k_bag',{end:t0+R_W1,gain:.35,pan:dp});
  stepsAlong(t0+R_IN0,t0+R_IN1,t=>(t-t0-R_IN0)*.9,.6,t=>snd(t,'step',{surf:'tile',gain:.7}));
  turnAt(t0+R_IN1,R_TURN1-R_IN1,Math.PI,R_YAW1);
  snd(t0+R_REACH,'cloth');snd(t0+R_LIGHT-.015,'swclick',{});
  turnAt(t0+R_TURN2,.3,R_YAW1,R_YAW2+2*Math.PI);
  stepsAlong(t0+R_W0,t0+R_W1,t=>(t-t0-R_W0)*.95,.6,t=>snd(t,'step',{surf:'tile',gain:.7}));
  turnAt(t0+R_W1,R_TURN3-R_W1,RP2.yaw(RP2.L),Math.PI/2);
  const tp=pan1([1.0,TB.h,2.03]);snd(t0+R_TURN3,'k_bag',{end:t0+R_PLACE+.3,gain:.9,pan:tp});snd(t0+R_PLACE,'thud',{soft:1});
  snd(t0+R_LOOK,'cloth')}
// ---------- dormitorio: las cámaras; se gira y mira a la cámara ----------
snd(LT(4),'k_tvhiss',{end:LE(4)});snd(LT(4)+C_LOOK,'springs',{});snd(LT(4)+C_LOOK+.08,'cloth');
snd(LT(4)+C_LOOK-.4,'sub',{end:LT(4)+C_LOOK+.75,cut:LE(4)});snd(LT(4)+C_LOOK+.75,'hit2');
// ---------- 14-04: frota la mancha ----------
snd(LT(5)+.3,'k_scrub',{end:LT(5)+S_STOP+.6,u0:.3,rate:1.7,stop:LT(5)+S_STOP,gain:1,pan:F1P});
snd(LT(5)+S_STOP+.15,'cloth');snd(LT(5)+S_STOP+.35,'exhale',{end:LT(5)+S_STOP+1.5,gain:.1,pan:F1P});
// ---------- 15-04: los ojos; retrocede y se tapa la boca ----------
snd(LT(6),'sub',{end:LT(6)+E_BACK,cut:LE(6)});snd(LT(6)+E_BACK,'hit');
stepsAlong(LT(6)+E_BACK,LT(6)+E_BACK+.7,t=>EP.L*ez(t-LT(6),E_BACK,E_BACK+.7),.21,t=>snd(t,'step',{surf:'tile',gain:.6}));
snd(LT(6)+E_BACK+.78,'cloth');snd(LT(6)+E_BACK+1.15,'hidebreath',{end:LE(6),gain:.13,rate:.9,cut:LE(6)});
// ---------- 16-04: el pico (tres golpes) y la llana ----------
P_HITS.forEach((h,i)=>{snd(LT(7)+h-.2,'k_swing',{pan:F1P});snd(LT(7)+h,'k_pick',{gain:1,pan:F1P});if(i===0)snd(LT(7)+(i?P_HITS[i-1]+.12:.32),'cloth')});
snd(WT(7,P_CUT),'k_trowel',{end:LE(7),u0:0,w:2.3,gain:1,pan:F1P});
// ---------- 16-04 noche: deja la cámara grabando; a las 03:10 la cara sale en el cemento fresco ----------
snd(LT(8)+.78,'recclick',{});snd(LT(8)+.9,'reelmotor',{end:N1A,cut:N1A});snd(LT(8),'k_tvhiss',{end:N1A});
snd(WT(8,N1_F0),'k_face',{end:WT(8,N1_F1),gain:1.1,pan:F1P});snd(WT(8,N1_F0),'sub',{end:WT(8,3.75),cut:LE(8)});snd(WT(8,3.75),'hit2');
// ---------- 17-04: cava (cámara rápida) y la pala da con algo ----------
{const t0=LT(9),HP=pan1([HX,0,HZ]),PP=pan1([PILE.x,0,PILE.z]);snd(t0,'ffwd',{end:t0+DG_LAPSE,cut:t0+DG_LAPSE});
  for(let i=0;i<DG_STEPS;i++){const kind=['in','lift','throw','in','throw','lift','in','throw'][i%8],tt=t0+i*DG_LAPSE/DG_STEPS;snd(tt,'ptap');
    if(kind==='in')snd(tt+.01,'k_shovel',{gain:.8,pan:HP});else if(kind==='throw')snd(tt+.03,'k_dirt',{gain:.8,pan:PP});else snd(tt+.01,'k_soil',{end:tt+.2,pan:HP})}
  snd(t0+DG_LAPSE+.02,'cloth');snd(t0+DG_HIT-.05,'k_shovel',{gain:.6,pan:HP});snd(t0+DG_HIT,'k_bonehit',{pan:HP});snd(t0+DG_HIT+.02,'hit2');
  snd(t0+DG_HIT+.55,'cloth');snd(t0+DG_HIT+.7,'k_soil',{end:t0+DG_HIT+1.3,gain:.6,pan:HP})}
// ---------- 17-04, 11:24: saca el cráneo y lo deja en el borde; la campana de la iglesia ----------
{const t0=LT(10),HP=pan1([HX,0,HZ]),SP=pan1(BN_SK2);snd(t0+.05,'hit2');snd(t0+.2,'cloth');snd(t0+.4,'k_soil',{end:t0+1.3,gain:.9,pan:HP});
  snd(t0+.95,'sub',{end:WT(10,3.14),cut:LE(10)});snd(t0+2.45,'cloth');snd(t0+3.15,'k_skull',{pan:SP});snd(t0+3.3,'cloth');snd(t0+3.55,'k_soil',{end:t0+4.3,gain:.6,pan:HP});
  snd(WT(10,3.14),'k_bell',{gain:1,pan:-.55});snd(WT(10,3.14)+2.6,'k_bell',{gain:.8,pan:-.55})}
// ---------- 17-04, 13:46: llega la Guardia Civil (en la calle, fuera de plano) ----------
snd(WT(11,.55),'k_fardoor',{pan:.6});snd(WT(11,.85),'k_fardoor',{pan:.62,gain:.8});snd(WT(11,1.25),'k_farradio',{end:WT(11,2.3),pan:.6});
snd(WT(11,2.2),'sub',{end:WT(11,3.1),cut:LE(11)});snd(WT(11,3.1),'hit2');
// ---------- el montaje: tapa el agujero; una cara cada noche (la cinta va acelerada) ----------
snd(LT(12),'k_trowel',{end:MSEG[1],u0:.4,w:2.3,gain:.9,pan:pan1([(PATCH.x0+PATCH.x1)/2,0,(PATCH.z0+PATCH.z1)/2])});
for(let i=1;i<MSEG.length;i++){const a=MSEG[i],b=i<5?MSEG[i+1]:LE(12),lap=i<5,fp=pan1(FP(MFACE[i]));snd(a-.02,'glitch');snd(a,'ptap');
  if(lap)snd(a,'ffwd',{end:b,cut:b});snd(a+.02,'k_face',{end:a+(b-a)*(lap?.8:.9),gain:lap?.8:1,speed:lap?2.2:1.2,pan:fp,cut:b})}
// ---------- 27-04, dormitorio: la tele enseña la cocina; «Tiene gafas»: se toca las gafas ----------
snd(LT(13),'k_tvhiss',{end:LE(13)});snd(LT(13)+U6_GLASS-.38,'cloth');snd(LT(13)+U6_GLASS+.04,'k_glasses',{pan:pan2([SITB.x,1.3,SITB.z])});snd(LT(13)+U6_GLASS+1.7,'cloth');
snd(LT(13)+.8,'heart',{end:LT(13)+U6_SINK-.15,bpm0:70,bpm1:128});
snd(LT(14),'sub',{end:LT(15),cut:LT(15)});
// ---------- la grieta dibuja una tumba alrededor de su cara; la losa se hunde ----------
{const gp=pan1([(GRAVE.x0+GRAVE.x1)/2,0,(GRAVE.z0+GRAVE.z1)/2]),n=7;
  for(let i=0;i<n;i++){const t0=LT(13)+U6_C0+(U6_C1-U6_C0)*(i/n+.03*hash(i)),d=(U6_C1-U6_C0)/n*.45;snd(t0,'k_crack',{end:t0+d,gain:.8+.04*i,pan:gp})}
  const TS=LT(13)+U6_SINK;snd(TS-1.7,'riser',{end:TS-.12});
  snd(TS-.12,'silence',{end:TS});                       // (después de todo lo anterior: lo deja mudo)
  snd(TS,'stinger');snd(TS,'k_slab',{pan:gp});snd(TS,'hit');snd(TS+.35,'k_pebbles',{end:END_CUT,pan:gp})}
// ---------- el final: él en la cama; se va la señal; la cama vacía; él en la cocina, al borde, mira a la cámara ----------
snd(END_CUT,'k_tvhiss',{end:E3});snd(END_CUT+.05,'springs',{});snd(END_CUT,'hidebreath',{end:E2-.02,gain:.2,rate:1.25,cut:E2});
snd(E2-.02,'glitch');snd(E2,'hit2');snd(E2,'nosignal',{end:E2+.3});
snd(E3-.02,'glitch');snd(E3,'hit2');
snd(E3+.95,'cloth');snd(E3+.9,'sub',{end:E3+1.78,cut:E3+1.8});snd(E3+1.78,'hit');
// ---------- cambios de plano: un tirón de estática ----------
[...CAMCUTS,WT(7,P_CUT),N1A,END_CUT].forEach(t=>snd(t-.02,'glitch'));[LT(3),LT(8),LT(12),LT(13)].forEach(t=>snd(t,'hit2'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
