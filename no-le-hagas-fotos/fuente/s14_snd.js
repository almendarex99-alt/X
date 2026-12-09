// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2),KFS=cam3r(FCAM);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p),panF=p=>panK(KFS,p);
const invU=(fn,d,a,b)=>{for(let i=0;i<40;i++){const m=(a+b)/2;if(fn(m)<d)a=m;else b=m}return (a+b)/2};
// pisadas de una persona: los apoyos del mismo paso que se dibuja
function manPrints(key,path,cfg,step){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.015){const G=gait(path,d,cfg,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;last[j]=q;out.push({x:q[0],z:q[1],j,d})})}
  PRC[key]=out;return out}
const PV=pan1([.3,.8,3.2]),PMON=pan2([MON2.cx,MON2.y0+.2,MON2.z0]),PGU=pan2([GCH.x,1.0,GCH.z]);
const T13F=LT(13)+N3_FALL[1]-OFF13,T13S=LT(13)+N3_STATIC-OFF13,T15S=LT(15)+END_STATIC,T15T=LT(15)+TITLE_AT;
// el micro va en la cámara: más cerca, más fuerte
const near1=p=>clamp(1.7/Math.hypot(p[0]-CAM1B.x,p[1]-CAM1B.y,p[2]-CAM1B.z),.4,1.5);
// ---------- ambientes por plano ----------
[[0,LE(0),'m14ir'],[LT(1),LE(1),'ins14'],[LT(2),LE(2),'mus14'],[LT(3),LE(3),'ins14'],[LT(4),T_SET2,'m14lit'],[T_SET2,LT(5),'g14lamp'],
 [LT(5),LE(5),'m14day'],[LT(6),LE(6),'m14ir'],[LT(7),LE(7),'ins14'],[LT(8),LE(8),'g14day'],[LT(9),LE(9),'m14lit'],[LT(10),LE(10),'m14ir'],
 [LT(11),LE(11),'g14lamp'],[LT(12),LE(12),'m14ir'],[LT(13),T13F,'m14ir'],[T13F,T13S,'f14'],[LT(14),LE(14),'m14day'],[LT(15),T15S,'m14ir']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- la noche del final: se levanta, abre la vitrina desde dentro, baja, cruza la sala, tira del cable, la cámara cae y se acerca ----------
function n3Snd(t0,u0,u1,o={}){const S=(u,ty,q={})=>{if(u>=u0&&u<u1)snd(t0+u,ty,Object.assign({},q,q.end!=null?{end:t0+Math.min(q.end,u1)}:{}))};
  const VP=[.3,.8,3.15],nv=near1(VP);
  S(N3_STAND[0],'w_joint',{end:N3_STAND[0]+.55,f:340,v:.55*nv,pan:PV});S(N3_STAND[0]+.05,'w_fabric',{end:N3_STAND[1],v:.14*nv,pan:PV});
  S(N3_STAND[0]+.1,'y_creak',{end:N3_STAND[0]+.7,f:210,v:.1,pan:PV});S(N3_STAND[0]+.55,'w_paperglass',{v:.12*nv,pan:PV});
  S(N3_STAND[0]+.65,'w_joint',{end:N3_STAND[1]-.1,f:420,v:.5*nv,pan:PV});S(N3_STAND[1]-.08,'w_tstep',{deck:1,v:.55*nv,pan:PV});
  S(N3_HAND[1]-.04,'w_glasstap',{v:.6*nv,pan:PV});
  S(N3_LOCK,'w_lock',{v:1.0*nv,pan:PV});
  S(N3_DOOR[0],'w_glassdoor',{end:N3_DOOR[1],v:.5*nv,pan:PV});
  S(N3_STEP[0]+.05,'w_tstep',{deck:1,v:.55*nv,pan:PV});S(N3_STEP[0]+.4,'w_hop',{v:.9*nv,pan:PV});S(N3_STEP[0]+.4,'w_fabric',{end:N3_STEP[0]+.7,v:.12,pan:PV});
  dollPrints('snd_n3',P_WALK,.55).forEach(f=>{if(f.d<.03)return;const u=N3_WALK[0]+f.d/P_WALK.L*(N3_WALK[1]-N3_WALK[0]),p=[f.x,0,f.z];S(u,'w_tstep',{v:.8*near1(p),pan:pan1(p)})});
  const PC=pan1([-1.6,.6,.5]);
  [N3_TUG[0],N3_TUG[1]].forEach((a,i)=>{S(a+.02,'w_tug',{v:.7+.2*i,pan:PC});S(a+.02,'hit2')});
  S(N3_FALL[0],'w_camfall',{end:N3_FALL[1],v:1.1});S(N3_FALL[1],'hit');S(N3_FALL[0]+.03,'z_sting',{gain:1.1});
  // ya en el suelo: el micro está al lado de él
  const PA=panF([D_APP[0],.2,D_APP[1]]);S(N3_FALL[1]+.15,'w_buzz',{end:N3_STATIC,v:.05});
  S(N3_APP[0]+.1,'w_tstep',{v:.8,pan:PA});S(N3_APP[0]+.32,'w_tstep',{v:.75,pan:PA});S(N3_APP[0]+.62,'w_joint',{end:N3_APP[0]+.9,f:360,v:.28,pan:PA});
  S(N3_APP[0]+.75,'w_tstep',{v:.95,pan:PA});S(N3_APP[1]-.02,'w_tstep',{v:1.05,pan:PA});
  S(N3_BEND[0],'w_joint',{end:N3_BEND[0]+.5,f:300,v:.4,pan:PA});S(N3_BEND[0]+.1,'w_fabric',{end:N3_BEND[1],v:.22,pan:PA});S(N3_BEND[0]+.45,'w_scuff',{end:N3_BEND[0]+.8,v:.5,pan:PA});
  S(N3_BEND[0]+.8,'w_crawl',{end:N3_BEND[1]+.1,v:.5,pan:PA});S(N3_BEND[1]+.05,'w_scuff',{end:N3_BEND[1]+.3,v:.4,pan:PA});
  S(N3_BEND[1]+.2,'sub',{end:15.0,cut:t0+15.05});S(15.0,'w_porc',{end:16.2,rate:16,v:.75});S(15.02,'hit2');S(15.1,'z_sting',{gain:.9});
  if(o.hook){S(N3_LOCK+.02,'hit2');S(N3_DOOR[0]+.1,'z_sting',{gain:1})}}
n3Snd(LT(0)-OFF0,-.3,LE(0)-LT(0)+OFF0,{hook:1});
n3Snd(LT(12)-OFF12,OFF12,LE(12)-LT(12)+OFF12);
n3Snd(LT(13)-OFF13,OFF13,N3_STATIC);
// sin señal: se corta la cinta y queda la nieve
snd(T13S,'z_tapecut');snd(T13S,'z_static',{end:LE(13)});snd(T13S,'hit2');
// ---------- archivo: el atlas y el cuaderno, el cartel y las cartas, el libro de la garita y la caja ----------
snd(LT(1)+.05,'paper',{cut:LT(1)+MP_CUT});snd(WT(1,MP_CIRC[0]),'z_marker',{end:WT(1,MP_CIRC[1]),pan:.05});snd(WT(1,MP_TAG[0]),'z_marker',{end:WT(1,MP_TAG[1]),pan:-.1,gain:.9});
snd(WT(1,MP_CUT),'paper');snd(WT(1,NB_WRITE[0]),'pen',{end:WT(1,NB_WRITE[1]),rate:1.8,gain:.3});snd(WT(1,NB_WRITE[1])-.05,'z_stamp');snd(WT(1,NB_WRITE[1])-.03,'hit2');
snd(WT(2,LW_CUT),'paper');snd(WT(2,LW_CUT)+.3,'paper');snd(WT(2,6.0),'sub',{end:WT(2,6.54),cut:WT(2,6.6)});snd(WT(2,6.54),'hit2');
snd(LT(3)+.05,'paper',{cut:WT(3,LB_WRITE[0])});snd(WT(3,LB_WRITE[0]),'pen',{end:WT(3,LB_WRITE[1]),rate:2.6,gain:.3});
snd(WT(3,NT_CUT),'w_box',{end:WT(3,NT_CUT+.9),v:.4});snd(WT(3,7.6),'sub',{end:WT(3,8.26),cut:WT(3,8.3)});snd(WT(3,8.26),'hit2');snd(WT(3,8.3),'z_sting',{gain:.7});
// ---------- las cámaras: la sala con los focos y la garita (escribe en el libro y mira el monitor) ----------
snd(T_SET2+.05,'pen',{end:T_SET2+.8,rate:3,gain:.22});snd(T_SET2+.85,'chairsqueak');
// ---------- el flash: disparo, destello, arrastre de la película y el condensador que vuelve a cargar ----------
FL_AT.forEach((a,i)=>{const t=WT(5,a);snd(t-.02,'shutter');snd(t,'flashpop',{big:i===0});snd(t+.3,'ratchet');snd(t+.18,'whine',{end:t+Math.min(1.3,(FL_AT[i+1]||a+1.4)-a-.1)})});
snd(WT(5,FL_AT[0])+.02,'hit2');
// ---------- la primera noche: gira la cabeza hacia la cámara ----------
snd(WT(6,TURN[0])-.6,'sub',{end:WT(6,TURN[0]),cut:WT(6,TURN[0])+.05});snd(WT(6,TURN[0]),'w_porc',{end:WT(6,TURN[1]),rate:20,v:.6,pan:PV});
snd(WT(6,TURN[0])+.15,'z_sting',{gain:.9});snd(WT(6,TURN[1]),'hit2');
// ---------- el carrete: el sobre y las doce fotos que caen en la mesa ----------
snd(LT(7)+.03,'paper');for(let i=0;i<12;i++){const t0=PR_DEAL[0]+i*(PR_DEAL[1]-PR_DEAL[0])/12;snd(WT(7,t0+.24),'z_photo',{pan:((i%3)-1)*.3,gain:.8})}
snd(WT(7,3.0),'sub',{end:WT(7,3.6),cut:WT(7,3.65)});snd(WT(7,3.6),'hit2');
// ---------- las muñecas rotas: el director entra en la garita ----------
{const t0=LT(8),dOf=u=>DW_IN.L*ez(u,0,1.3);manPrints('snd_dir',DW_IN,DIRC,.6).forEach(f=>{if(f.d<.05)return;const u=invU(dOf,f.d,0,1.3);snd(t0+u,'step',{surf:'stone',gain:.4,pan:pan2([f.x,0,f.z])})});
  snd(t0+.5,'chairsqueak');snd(t0+2.3,'hit2')}
// ---------- la carta encima de la vitrina ----------
{const t0=LT(9),dIn=u=>GW_IN.L*ez(u,0,1.35),dOut=u=>GW_OUT.L*ez(u,LET_BACK[0]+.2,LET_BACK[1]);
  manPrints('snd_gin',GW_IN,GUARDC,.62).forEach(f=>{if(f.d<.05)return;const u=invU(dIn,f.d,0,1.35),p=[f.x,0,f.z];snd(t0+u,'step',{surf:'wood',gain:.45*near1(p),pan:pan1(p)})});
  manPrints('snd_gout',GW_OUT,GUARDC,.62).forEach(f=>{if(f.d<.05)return;const u=invU(dOut,f.d,LET_BACK[0]+.2,LET_BACK[1]),p=[f.x,0,f.z];if(t0+u<LE(9))snd(t0+u,'step',{surf:'wood',gain:.45*near1(p),pan:pan1(p)})});
  snd(t0+1.5,'paper');snd(t0+LET_PLACE[1]-.2,'w_paperglass',{v:.4,pan:PV})}
// ---------- la carta, dentro: salto de la grabación; la cerradura sigue echada ----------
snd(WT(10,IN_JUMP)-.02,'glitch');snd(WT(10,IN_JUMP),'hit2');snd(WT(10,IN_JUMP)+.05,'z_sting',{gain:.8});
snd(WT(10,2.5),'sub',{end:WT(10,3.08),cut:WT(10,3.12)});snd(WT(10,3.1),'hit2');
// ---------- la garita: lo ve levantarse en el monitor ----------
{const t0=LT(11)-OFF11;snd(t0+N3_STAND[0]+.2,'chairsqueak');snd(t0+N3_STAND[0]+.25,'hit2');snd(t0+N3_STAND[1]+.1,'z_gasp',{pan:PGU,gain:1.2})}
// ---------- el último: levanta la cabeza hacia la cámara nueva y se corta ----------
{const t0=LT(15);snd(t0+END_LIFT[0]-.7,'sub',{end:t0+END_LIFT[0],cut:t0+END_LIFT[0]+.05});snd(t0+END_LIFT[0],'w_porc',{end:t0+END_LIFT[1],rate:14,v:.7,pan:PV});
  snd(t0+END_LIFT[1]-.15,'z_sting',{gain:1.1});snd(t0+END_LIFT[1],'hit2');
  snd(T15S,'z_tapecut');snd(T15S,'z_static',{end:T15T+.15});snd(T15S,'hit2');snd(T15T,'w_title');snd(T15T,'hit')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
