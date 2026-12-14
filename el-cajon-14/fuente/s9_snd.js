// ================== SONIDO (cada efecto anclado a la acción que se ve) ==================
// WEV: sucesos del mundo en tiempo de grabación (wt). El gancho enseña otra vez el tramo del cajón 14 (líneas 11-12):
// los mismos sucesos se copian desplazados al gancho y se cortan en seco al cambiar de plano.
const WEV=[];const ev=(t,ty,o={})=>WEV.push([t,ty,o]);
// pasos: un golpe cada vez que el recorrido de la marcha (gait) cruza un múltiplo del paso, y uno al terminar
function stepsAlong(t0,t1,dfn,L,fn){let n0=Math.floor(Math.max(0,dfn(t0))/L+1e-6),last=-9,d1=Math.max(0,dfn(t1));
  for(let t=t0+.005;t<=t1;t+=.005){const n=Math.floor(Math.max(0,dfn(t))/L+1e-6);if(n!==n0){fn(t);last=t}n0=n}
  if(d1>.05){let te=t1;for(let t=t0;t<=t1;t+=.005)if(Math.max(0,dfn(t))>=d1-.01){te=t;break}if(te-last>.25)fn(te)}}
const PAN_D14=-.3,PAN_D15=-.08,PAN_DOOR=.6;
for(const i of [11,14,17])LINES[i].fx='';           // el impacto va en el golpe de verdad, no al empezar la frase
// ---- 1 · urgencias: el monitor en asistolia, luego latidos sueltos ----
snd(LT(1),'flatline',{end:T_BEAT-.02,gain:.07});
[T_BEAT,T_BEAT+1.35,T_BEAT+2.25,T_BEAT+2.95].forEach(t=>snd(t+.12,'ecgbeep'));
// ---- 2 · la camilla entra por la puerta batiente ----
ev(T_G0,'gurney',{end:T_G1,p0:.6,p1:-.25});ev(T_GUR-.15,'swingdoor',{hold:2.6,pan:PAN_DOOR,gain:.5});
stepsAlong(LT(2)-.2,LT(3)-.05,wt=>gurPath(wt).d-G_BACK,.56*ATTC.s,t=>ev(t,'step',{surf:'tile',gain:.8}));
ev(T_G1-.05,'thud',{soft:1});
// ---- 3 / 7 · fotos del expediente ----
snd(LT(3)+.02,'flashpop');snd(LT(7)+.02,'flashpop');snd(WT(7,2.45)+.02,'flashpop');snd(WT(7,2.45),'glitch');
// ---- 4 · mete la bandeja, cierra la puerta y baja la palanca ----
ev(T_PUSH,'trayroll',{end:T_PUSHE,stop:.5,pan:PAN_D14,gain:.42});
stepsAlong(T_PUSH,T_PUSHE,wt=>1.85-tray14(wt),.5,t=>ev(t,'step',{surf:'tile',gain:.75}));
ev(T_SHUT,'hinge',{dur:.5,gain:.16,pan:PAN_D14});
stepsAlong(T_SHUT,T_SHUT+.45,wt=>.46*ez(wt,T_SHUT,T_SHUT+.45),.45,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_SHUT+.59,'colddoor',{gain:.78,pan:PAN_D14});
stepsAlong(T_SHUT+.6,T_LATCH-.15,wt=>.38*ez(wt,T_SHUT+.6,T_LATCH-.15),.42,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_LATCH-.03,'lever',{gain:.5,pan:PAN_D14});
// ---- 5 · los golpes desde dentro ----
KNOCKS.forEach((t,i)=>ev(t,'steelknock',{gain:[.62,.7,.66,.8,.74,.78,.9][i],pan:PAN_D14}));
// ---- 6 · abre el 14, saca la bandeja, baja la sábana ----
ev(T_UNL,'lever',{gain:.45,pan:PAN_D14});ev(T_DOPEN,'colddoor',{open:1,gain:.55,pan:PAN_D14});ev(T_DOPEN+.03,'hinge',{dur:.85,gain:.2,pan:PAN_D14});
stepsAlong(T_DOPEN,T_DOPEN+.5,wt=>.41*ez(wt,T_DOPEN,T_DOPEN+.5),.42,t=>ev(t,'step',{surf:'tile',gain:.7}));
stepsAlong(T_DOPEN+.85,T_PULL,wt=>.53*ez(wt,T_DOPEN+.85,T_PULL),.45,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_PULL,'trayroll',{end:T_PULL+1.0,stop:.3,pan:PAN_D14,gain:.4});
stepsAlong(T_PULL,T_PULL+1.05,wt=>tray14(wt),.42,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_SHEET-.12,'cloth');ev(T_SHEET+.25,'cloth');
{const cx=D14.cx,SP=mkPath([[cx,4.01],[cx+.28,3.82],[cx+.52,3.74]]);stepsAlong(T_SHEET+.7,T_SHEET+1.6,wt=>SP.L*ez(wt,T_SHEET+.7,T_SHEET+1.6),.36,t=>ev(t,'step',{surf:'tile',gain:.6}))}
ev(WT(6,3.1),'sub',{end:WT(6,4.4)});                   // los ojos abiertos
// ---- 8 · el teléfono (la doctora, diminuta, al otro lado), cuelga y va a la silla ----
snd(LT(8),'fluo',{end:T_LOFF,gain:.035});
snd(LT(8)+.25,'phonevoice',{end:LT(8)+1.7,gain:.07,cut:LE(8)});snd(LT(8)+2.5,'phonevoice',{end:T_HANG-.35,gain:.07,cut:LE(8)});
snd(T_HANG+.4,'hangup',{gain:.45});
{const P=mkPath([[-1.18,1.22],[-.75,1.95],[-.42,2.16],[-.2,2.14]]);stepsAlong(T_WALK3,T_SIT,wt=>P.L*ez(wt,T_WALK3,T_SIT),.5,t=>snd(t,'step',{surf:'tile',gain:.6}))}
snd(T_SIT+.35,'chairroll');snd(T_SIT+.5,'chairsqueak');
// ---- 10 · se va la luz; las cámaras pasan a infrarrojos ----
snd(T_LOFF,'lightsoff',{gain:.75});snd(T_IRSW,'irclick',{gain:.35});snd(T_LOFF+.15,'cloth');
snd(T_IRSW+.6,'sub',{end:LE(10)+.05});
// ---- 11 · el 14 revienta desde dentro ----
ev(T_BANG,'steelknock',{big:1,gain:1.0,pan:PAN_D14});ev(T_BANG+.02,'hit');
ev(T_BANG+.42,'steelknock',{gain:.62,pan:PAN_D14});
ev(T_LATCH14,'latchbreak',{gain:.72,pan:PAN_D14});ev(T_LATCH14+.06,'handslap',{gain:.22,pan:PAN_D14});
ev(T_OPEN14,'hinge',{dur:1.3,gain:.32,bump:.42,pan:PAN_D14});
// ---- 12 · sale la bandeja, resbala, cae y se arrastra ----
ev(T_ROLL,'trayroll',{end:T_SLIDE,stop:.62,pan:PAN_D14,gain:.45});
ev(T_SLIDE,'skinslide',{end:T_DROP,gain:.45,pan:PAN_D14});
ev(T_DROP-.16,'handslap',{gain:.4,pan:-.35});ev(T_DROP-.1,'handslap',{gain:.36,pan:-.2});
ev(T_DROP,'bodydrop',{gain:1.0,pan:-.25});ev(T_DROP+.24,'thud',{soft:1});
{const n=6,dt=(T_CRAWLE-T_CRAWL)/n;for(let i=0;i<n;i++){const a=T_CRAWL+i*dt;ev(a+.02,'drag',{end:a+dt*.8,gain:.36,pan:lerp(-.25,.35,i/(n-1))})}
  PLANTS.forEach(pl=>{const u=pl.u-.43;for(let t=T_DROP;t<T_CRAWLE+.3;t+=.005)if(crawlU(t)>=u){if(t>T_DROP+.25)ev(t,'handslap',{gain:.42,pan:clamp(CPATH.at(pl.u)[0]*.35,-.5,.5)});break}})}
// ---- 13 · se levanta: rodillas, columna y las costillas rotas ----
ev(T_RISE+.1,'crepitus',{n:5,spread:.35,gain:.35,pan:.2});ev(WT(13,.6),'crepitus',{n:7,spread:.4,gain:.4,pan:.25});
ev(WT(13,1.0),'barefoot',{gain:.3,pan:.25});ev(WT(13,1.35),'barefoot',{gain:.3,pan:.3});
ev(T_UP-.35,'neckgrind',{end:T_UP+.1,dens:28,gain:.42,pan:.3});ev(T_UP,'crepitus',{n:10,spread:.25,gain:.5,pan:.3});
ev(T_UP+.3,'rattle',{end:T_UP+2.0,gain:.26,pan:.3});
[T_UP+.85,T_UP+1.45,T_UP+2.05].forEach(t=>ev(t,'crepitus',{n:4,spread:.2,gain:.32,pan:.3}));
ev(LT(14)+.62,'barefoot',{gain:.42,pan:.3});
// ---- 14 · gira la cabeza del todo; le cruje el cuello ----
ev(T_NK0,'neckgrind',{end:T_NK1+.03,dens:50,gain:.5,pan:.3});
ev(T_NK1+.1,'sub',{end:T_CRACK-.02});
ev(T_CRACK-.01,'bonesnap',{gain:1.0,pan:.3});ev(T_CRACK,'neckgrind',{end:T_CRACK+.2,dens:140,gain:.5,pan:.3});ev(T_CRACK,'hit');
ev(T_CRACK+.55,'rattle',{end:LE(14)-.1,gain:.2,pan:.3});
// ---- 15 · apaga el monitor y se esconde ----
snd(T_MOFF,'crtoff');snd(T_HIDE0+.02,'chairroll');snd(T_HIDE0+.15,'cloth');snd(T_HIDE0+.95,'thud',{soft:1,cut:LE(15)});snd(T_HIDE0+1.2,'cloth');
snd(T_HIDE0+1.6,'thud',{soft:1,cut:LE(15)});
snd(T_HIDE0+1.1,'hidebreath',{end:LE(15),gain:.26,cut:LE(15)});snd(T_HIDE0+.5,'heart',{end:LE(15),bpm0:112,bpm1:132,cut:LE(15)});
// ---- 16 · el ascensor; la doctora baja con la linterna ----
ev(T_DING,'liftding',{gain:.32,pan:.65});
ev(T_DOC-.35,'swingdoor',{hold:.9,pan:PAN_DOOR,gain:.42});
stepsAlong(T_DOC-.6,Math.min(T_THUD,T_DOC-.6+DPATH.L/1.12),wt=>(wt-(T_DOC-.6))*1.12,.52*DOCC.s,t=>ev(t,'step',{surf:'heel',gain:.85}));
ev(WT(16,2.9),'rattle',{end:LE(16)+.2,gain:.15,pan:.15});
// ---- 17 · el golpe seco, la señal se va; un cajón cerrándose ----
ev(T_GRAB+.1,'barefoot',{gain:.55,pan:.1});ev(T_GRAB+.24,'barefoot',{gain:.6,pan:.05});ev(T_GRAB+.12,'gasp',{gain:.42,pan:0});
ev(T_THUD,'bodydrop',{gain:.95,pan:.05});ev(T_THUD,'hit');ev(T_THUD+.06,'flashdrop',{gain:.5,pan:0});
snd(T_THUD+.06,'glitch');snd(T_THUD+.06,'nosignal',{end:T_JUMP});snd(T_JUMP,'glitch');
ev(T_THUD+.3,'trayroll',{end:T_JUMP-.12,stop:.4,pan:PAN_D15,gain:.22});   // detrás de la estática: la bandeja del 15 entrando
ev(T_JUMP+.02,'hinge',{dur:T_CLOSE15-T_JUMP,gain:.2,pan:PAN_D15});
ev(T_CLOSE15,'colddoor',{gain:.85,pan:PAN_D15});ev(T_CLOSE15+.12,'lever',{gain:.18,pan:PAN_D15});
stepsAlong(T_WALK,LT(18)-.05,wt=>(wt-T_WALK)*1.35,.6*CORPSE.s,t=>ev(t,'barefoot',{gain:.45,pan:.3,cut:LT(18)}));
ev(T_EXIT,'swingdoor',{hold:.7,pan:PAN_DOOR,gain:.42,cut:LT(18)});
// ---- 18 · las siete: la luz, el turno de mañana al fondo ----
snd(LT(18)+.8,'chatter',{end:LE(18)-.3});
// ---- 19 · desde dentro del 15 ----
snd(LT(19)+.4,'nailscratch',{end:DUR-.1,gain:.46,pan:PAN_D15});
K15.forEach((t,i)=>snd(t,'steelknock',{gain:.38+.1*i,pan:PAN_D15}));
// ---- cambios de cámara: un tirón de estática; los más duros, con golpe grave ----
CAMCUTS.forEach(t=>snd(t-.02,'glitch'));[LT(2),LT(11),LT(15),LT(18)].forEach(t=>snd(t,'hit2'));
// ---- ambientes por plano ----
const ZN=[[0,LE(0),'morgdark'],[LT(1),LE(1),'er'],[LT(2),LE(2),'morgue'],[LT(3),LE(3),'tape'],[LT(4),LE(6),'morgue'],[LT(7),LE(7),'tape'],
  [LT(8),T_LOFF,'office'],[T_LOFF,LE(10),'odark'],[LT(11),LE(14),'morgdark'],[LT(15),LE(15),'odark'],[LT(16),LE(17),'morgdark'],[LT(18),DUR,'morgue']];
ZN.forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---- el mundo a su hora y, además, en el gancho ----
{const off=hookWT(LT(0))-LT(0),h0=hookWT(LT(0)),h1=hookWT(LE(0));
  WEV.forEach(([t,ty,o])=>{SNDS.push([t,ty,o]);if(t>=h0&&t<h1){const q=Object.assign({},o,{cut:LE(0)});if(q.end!=null)q.end=Math.min(q.end-off,LE(0));SNDS.push([t-off,ty,q])}})}
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
