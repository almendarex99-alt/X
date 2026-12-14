// ================== SONIDO (cada efecto anclado a lo que se ve) ==================
// NEV: sucesos de cada noche en su tiempo (u). Cada noche se oye en los planos que la enseñan en directo
// (las cintas de CCTV no graban sonido: en las cintas solo suena el vídeo).
const NEV={1:[],2:[],3:[],5:[],6:[]};const nev=(n,u,ty,o={})=>NEV[n].push([u,ty,o]);
function stepsAlong(t0,t1,dfn,L,fn){let n0=Math.floor(Math.max(0,dfn(t0))/L+1e-6),last=-9,d1=Math.max(0,dfn(t1));
  for(let t=t0+.005;t<=t1;t+=.005){const n=Math.floor(Math.max(0,dfn(t))/L+1e-6);if(n!==n0){fn(t);last=t}n0=n}
  if(d1>.05){let te=t1;for(let t=t0;t<=t1;t+=.005)if(Math.max(0,dfn(t))>=d1-.01){te=t;break}if(te-last>.25)fn(te)}}
const turnAt=(n,u0,dur,yA,yB,o={})=>{const ns=turnSteps(yA,yB);for(let s=0;s<ns;s++)nev(n,u0+dur*(s+1)/ns-.03,'step',Object.assign({surf:'boot',gain:.45},o))};
const T_LOOK=LT(13)+N6_LOOK,T_LOST=LT(13)+N6_LOST,T_OFF3=LT(6)+N3_OFF;
LINES[15].fx='';                                           // el golpe va cuando gira la cabeza, no al empezar la frase
const PAN_DOOR=.55,PAN_FAN=.2,PAN_VISE=-.1,PAN_ISO=-.35;
// ---- noche 1 · 02-03: entra por la puerta metálica; la puerta se cierra sola con el muelle ----
nev(1,N1_DOOR,'pushbar',{gain:.6,pan:PAN_DOOR});nev(1,N1_DOOR+.04,'hinge',{dur:.5,gain:.14,pan:PAN_DOOR});
stepsAlong(V1_T0,V1_T1,u=>(u-V1_T0)*V1_SPD,.62*VIGC.s,u=>nev(1,u,'step',{surf:'boot',gain:.75}));
nev(1,V1_T0+.35,'keys');nev(1,V1_T0+1.3,'keys');
turnAt(1,V1_T1,.75,P1.yaw(P1.L),Math.atan2(FAN.x-2.3,FAN.z-3.72));
nev(1,T_DLATCH,'doorclose',{dur:1.5,gain:.62,pan:PAN_DOOR});
nev(1,N1_FAN-.45,'cloth',{});
// ---- noche 2 · 03-03: la ronda, el frío en la nuca, se gira con la linterna ----
stepsAlong(0,V2_T1,u=>V2_D0+u*V2_SPD,.62*VIGC.s,u=>nev(2,u,'step',{surf:'boot',gain:.72}));
nev(2,.3,'keys');nev(2,1.45,'keys');
turnAt(2,V2_T1,.55,P2.yaw(P2.L),0);
nev(2,N2_NAPE-.05,'cloth');nev(2,N2_LOOK,'cloth');
turnAt(2,N2_TURN,1.55,0,3.38,{gain:.5});nev(2,N2_TURN+.1,'cloth');nev(2,N2_TURN+.3,'keys');
turnAt(2,N2_BACK,1.15,3.38,.15,{gain:.45});
snd(LT(4)+6.82,'flutter19',{end:LT(4)+8.37,rise:.45,fall:.7,gain:.32,cut:LE(5)});   // el haz pasa por encima de la figura
// ---- noche 3 · 05-03: la hoja tiembla; va al seccionador y lo apaga ----
stepsAlong(N3_WALK,V3_T1,u=>P3.L*ez(u,N3_WALK,V3_T1),.55*VIGC.s,u=>nev(3,u,'step',{surf:'boot',gain:.72}));
nev(3,N3_WALK+.1,'keys');nev(3,N3_REACH-.2,'cloth');
nev(3,N3_OFF+.08,'isolator',{gain:.75,pan:PAN_ISO});
nev(3,N3_OFF+.6,'cloth');nev(3,N3_OFF+3.2,'louver',{gain:.3,pan:PAN_FAN});
nev(3,N3_RELAX+.1,'cloth');
// ---- control · 05-03: coge la cinta del 02-03, la mete y le da a PLAY ----
nev(5,C5_TAPE-.35,'chairsqueak');nev(5,C5_TAPE-.03,'vhscase',{gain:.36,pan:-.35});
nev(5,C5_IN-.14,'vcrin',{gain:.5,pan:-.3});nev(5,C5_PLAY-.08,'vcrplay',{gain:.5,pan:-.3});
nev(5,C5_PLAY+.85,'reelmotor',{end:LE(8)-LT(8)});nev(5,C5_PLAY+.3,'crackle',{dur:.2});
// ---- control · esta noche: la figura entra sin hacer ruido; él se toca la nuca y cambia el monitor a la cámara 3 ----
{const Lg=.56*GREYC.s;stepsAlong(N6_WALK0,N6_WALK1,u=>GPATH6.L*ez(u,N6_WALK0,N6_WALK1),Lg,u=>nev(6,u,'barefoot',{gain:.07,pan:lerp(-.6,-.25,ez(u,N6_WALK0,N6_WALK1))}))}
nev(6,N6_NAPE-.1,'cloth');nev(6,N6_BTN-.5,'chairsqueak');nev(6,N6_BTN,'muxclick',{gain:.55,pan:-.2});
nev(6,N6_BEND0+.1,'crepitus',{n:3,spread:.5,gain:.16,pan:-.25});
nev(6,N6_BEND1-.5,'exhale',{end:N6_BEND1+1.1,gain:.17,pan:-.4});
// ---- el mundo de cada noche, en los planos que la enseñan (y la noche 3 también en el gancho) ----
const WIN=[[1,LT(3),LT(3),LE(3)],[2,LT(4),LT(4),LE(5)],[3,LT(6),LT(6),LE(7)],[3,LT(0)-HOOK_U0,LT(0),LE(0)],[5,LT(8),LT(8),LE(8)],[6,LT(13),LT(13),T_LOOK-.12]];
WIN.forEach(([n,t0,a,b])=>NEV[n].forEach(([u,ty,o])=>{const t=t0+u;if(t<a-.01||t>=b)return;const q=Object.assign({},o,{cut:b});if(q.end!=null)q.end=Math.min(t0+q.end,b);SNDS.push([t,ty,q])}));
// ---- el extractor y la hoja: suenan mientras se ven (y se paran con la física del plano) ----
snd(LT(0),'fan',{end:LE(0),gain:.3,pan:PAN_FAN,cut:LE(0)});snd(LT(0),'bladebuzz',{end:LE(0),amp:1,gain:.2,pan:PAN_VISE,cut:LE(0)});
snd(LT(3),'fan',{end:LE(3),gain:.3,pan:PAN_FAN,cut:LE(3)});snd(LT(3),'bladebuzz',{end:LE(3),amp:.55,gain:.18,pan:PAN_VISE,cut:LE(3)});
snd(LT(4),'fan',{end:LE(5),gain:.3,pan:PAN_FAN,cut:LE(5)});snd(LT(4),'bladebuzz',{end:LE(5),amp:.55,gain:.18,pan:PAN_VISE,cut:LE(5)});
snd(LT(6),'fan',{end:LE(7),off:T_OFF3,tau:FAN_TAU,gain:.3,pan:PAN_FAN,cut:LE(7)});snd(LT(6),'bladebuzz',{end:LE(7),off:T_OFF3,tau:FAN_TAU,amp:1,gain:.36,pan:PAN_VISE,cut:LE(7)});
// ---- relojes de pared: con el extractor parado se oye el segundero ----
const ticks=(t0,a,b)=>{const k0=Math.ceil(a-t0-1e-6);snd(t0+k0,'clocktick',{end:b,per:1,cut:b})};
ticks(LT(6),T_OFF3+2.6,LE(7));ticks(LT(13),LT(12),LE(12));ticks(LT(8),LT(8),LE(8));ticks(LT(13),LT(13),T_LOOK-.15);
// ---- inserto: el artículo de 1998 (papel y boli rojo) ----
snd(LT(1)+.03,'paper',{cut:LE(1)});
snd(LT(1)+.25,'pen',{end:LT(1)+1.05,rate:1.3,cut:LE(1)});snd(LT(1)+1.85,'pen',{end:LT(1)+2.55,rate:.7,cut:LE(1)});snd(LT(1)+3.6,'pen',{end:LT(1)+4.5,rate:4,cut:LE(1)});
// ---- inserto: el osciloscopio cuenta hasta 18,98 Hz; el ojo resuena; la figura en el rabillo ----
snd(LT(2)+.1,'ticks',{end:LT(2)+2.1,rate:12,gain:.05});snd(LT(2)+2.1,'beep',{f:2400,dur:.09,gain:.13});
snd(LT(2)+2.1,'flutter19',{end:LE(2),rise:1.2,fall:.3,gain:.22,cut:LE(2)});
[LT(2)+3.75,LT(2)+5.25].forEach(t=>{snd(t-.02,'glitch');snd(t,'click')});
snd(LT(2)+5.05,'sub',{end:LT(2)+6.05,cut:LE(2)});
// ---- gancho: la tensión sube con el zoom y para en seco en «no» ----
snd(LT(0)+3.55,'sub',{end:WT(0,5.28),cut:LE(0)});snd(WT(0,5.28),'hit2');
// ---- las cintas: vídeo en marcha, avance rápido entre noches, pausa ----
snd(LT(9),'reelmotor',{end:LE(10),cut:LE(10)});
snd(MT1-.28,'rewind',{end:MT1,cut:MT1});snd(MT1-.02,'glitch');
snd(WT(10,1.7),'flutter19',{end:LE(11),rise:3,fall:.4,gain:.24,cut:LE(11)});
snd(LT(11)-.03,'remclick');snd(LT(11),'vcrpause',{end:LE(11),gain:.12,cut:LE(11)});
// ---- esta noche: vuelve el frío; el pulso y la respiración mientras la cosa se inclina ----
snd(LT(13)+N6_NAPE-.6,'flutter19',{end:T_LOOK-.12,rise:4,fall:.1,gain:.16,cut:T_LOOK-.12});
snd(LT(13)+N6_BTN+.8,'heart',{end:T_LOOK-.15,bpm0:76,bpm1:126,cut:T_LOOK-.12});
snd(LT(13)+N6_BTN+1.2,'hidebreath',{end:T_LOOK-.1,gain:.15,rate:.95,cut:T_LOOK-.12});
// ---- cambios de cámara: un tirón de estática; los más duros, con golpe grave ----
CAMCUTS.forEach(t=>snd(t-.02,'glitch'));[LT(3),LT(8),LT(12),LT(13)].forEach(t=>snd(t,'hit2'));
// ---- ambientes por plano ----
const ZN=[[0,LE(0),'taller'],[LT(1),LE(1),'desk'],[LT(2),LE(2),'scope'],[LT(3),LE(7),'taller'],[LT(8),LE(8),'ctrl'],[LT(9),LE(11),'tape'],[LT(12),LE(12),'taller'],[LT(13),T_LOST,'ctrl']];
ZN.forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---- gira la cabeza hacia la cámara: subida, un instante de nada, el golpe; la imagen tiembla a 19 Hz; se va la señal ----
snd(T_LOOK-1.75,'riser',{end:T_LOOK-.12});
snd(T_LOOK-.12,'silence',{end:T_LOOK});                    // (después de todo lo anterior: lo deja mudo)
snd(T_LOOK,'stinger');snd(T_LOOK,'hit');
snd(T_LOOK-.02,'neckgrind',{end:T_LOOK+.17,dens:70,gain:.45,pan:-.1});snd(T_LOOK+.02,'crepitus',{n:5,spread:.15,gain:.42,pan:-.1});
snd(T_LOOK,'flutter19',{end:T_LOST,rise:.08,fall:.05,gain:.62,cut:T_LOST});
snd(T_LOST-.02,'glitch');snd(T_LOST,'hit2');snd(T_LOST,'nosignal',{end:DUR});
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
