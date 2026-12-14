// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
// pisadas: salen de los mismos apoyos que dejan las huellas (d = distancia andada cuando el pie se planta)
function walkSnd(key,path,step,uOf,t0,o,panf,tmin=-1,tmax=1e9){printsOf('snd_'+key,path,step).forEach(f=>{if(f.d<.04)return;const t=t0+uOf(f.d);if(t<tmin||t>tmax)return;snd(t,'z_step',Object.assign({pan:panf([f.x,0,f.z])},o))})}
// un paso de stepMove: un pie a mitad del tramo y el otro al final
const stepPair=(t0,a,b,o,pn)=>{snd(t0+(a+b)/2,'z_step',Object.assign({pan:pn},o));snd(t0+b,'z_step',Object.assign({pan:pn},o))};
const HK_STAT=LT(0)+HK_J-HK_TO+B3_CUT,T_B3CUT=LT(12)+B3_CUT,T_FS=T_MF+F_STATIC;
// ---------- ambientes por plano ----------
[[0,HK_STAT,'b12night'],[LT(1),LE(3),'arch12'],[LT(4),T_SET1,'b12lit'],[T_SET1,T_N1,'h12lit'],[T_N1,T_N1H,'b12night'],[T_N1H,LE(6),'h12night'],
 [LT(7),LE(7),'h12lit'],[LT(8),LE(8),'h12night'],[LT(9),LE(9),'b12night'],[LT(10),T_MD,'h12night'],[T_MD,LT(12),'h12day'],[LT(12),T_B3CUT,'b12night'],
 [LT(14),LE(14),'b12day'],[LT(15),T_MF,'h12day'],[T_MF,T_FS,'b12day']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// sin señal: el corte de la cinta y la nieve
[[HK_STAT,LE(0)],[T_B3CUT,LE(13)],[T_FS,DUR]].forEach(([a,b])=>{snd(a,'z_tapecut');snd(a,'z_static',{end:b});snd(a,'hit2')});
// ---------- el dormitorio, 04:40 (sale en el gancho y entero en las líneas 12-13) ----------
const DOOR2=pan2([.85,1,3.4]),BED2=pan2([-.6,.5,1.8]);
function n3bSnd(t0,u0,u1){const S=(u,ty,o)=>{if(u>=u0&&u<u1)snd(t0+u,ty,o)};
  S(.04,'z_handle',{pan:DOOR2,gain:.7});S(B3_OPEN[0],'z_door',{end:t0+B3_OPEN[1]+.15,pan:DOOR2,gain:.8});
  const st={surf:'wood',mud:1,v:.42};
  walkSnd('b3a',P3B,.5,d=>B3_WALK[0]+d/P3B.L*(B3_WALK[1]-B3_WALK[0]),t0,st,pan2,t0+u0,t0+u1);
  S(2.32,'z_step',Object.assign({},st,{v:.25,pan:pan2([.62,0,2.62])}));S(2.55,'z_step',Object.assign({},st,{v:.25,pan:pan2([.62,0,2.62])}));
  walkSnd('b3l',P3L,.5,d=>B3_GO+d/P3L.L*(B3_LEAN[0]-B3_GO),t0,st,pan2,t0+u0,t0+u1);
  S(B3_LEAN[0]+.12,'z_step',Object.assign({},st,{v:.22,pan:pan2([-.72,0,2.62])}));
  S(6.3,'z_bed',{end:t0+6.75,thump:.35,gain:.8,pan:BED2});S(6.35,'z_sheet',{end:t0+6.8,pan:BED2});
  S(B3_LOOK[0]+.02,'z_sting',{gain:1});S(B3_LOOK[0]+.05,'hit')}
snd(LT(0),'z_breath',{end:LT(0)+HK_J,pan:BED2,gain:.9});n3bSnd(LT(0),0,HK_J);
snd(LT(0)+HK_J-.02,'glitch');n3bSnd(LT(0)+HK_J-HK_TO,HK_TO,B3_CUT);
snd(LT(12),'z_breath',{end:T_B3CUT,pan:BED2,gain:.9});n3bSnd(LT(12),0,B3_CUT);
// ---------- archivo: el recorte, el informe, las polaroids ----------
snd(LT(1)+.05,'paper',{cut:LE(1)});snd(WT(1,C87_PUSH[0]),'sub',{end:WT(1,C87_PUSH[1]),cut:LE(1)});snd(WT(1,6.75),'hit2');
snd(LT(2)+.05,'paper',{cut:LE(2)});snd(WT(2,CR_CIRC[0]),'z_marker',{end:WT(2,CR_CIRC[1]),pan:.15});snd(WT(2,CR_NOTE[0]),'z_marker',{end:WT(2,CR_NOTE[1]),pan:-.1,gain:.8});
snd(WT(2,CR_STAMP)-.25,'sub',{end:WT(2,CR_STAMP),cut:WT(2,CR_STAMP)+.02});snd(WT(2,CR_STAMP),'z_stamp');snd(WT(2,CR_STAMP),'hit');
snd(WT(3,PL_B+.32),'z_photo',{pan:.35});snd(WT(3,PL_C+.32),'z_photo',{pan:-.3});snd(WT(3,PL_C+.34),'hit2');
// ---------- las cámaras: la tarde que las pone, la primera noche ----------
snd(LT(4)+1.7,'z_step',{surf:'wood',v:.3,pan:pan2([.72,0,1.2])});snd(LT(4)+1.98,'z_step',{surf:'wood',v:.3,pan:pan2([.72,0,1.2])});
snd(T_SET1+.92,'z_step',{surf:'terr',v:.3,pan:pan1([.05,0,1.6])});snd(T_SET1+1.2,'z_step',{surf:'terr',v:.3,pan:pan1([.05,0,1.6])});
snd(T_N1,'z_breath',{end:T_N1+N1_UP,pan:BED2,gain:1.1});
snd(T_N1+N1_UP,'z_bed',{end:T_N1+N1_UP+.55,thump:.9,pan:BED2});snd(T_N1+N1_UP,'z_sheet',{end:T_N1+N1_UP+.7,pan:BED2,gain:1.3});snd(T_N1+N1_UP+.02,'hit');
snd(LT(5)-.1,'sub',{end:LT(5)+.45,cut:LT(5)+.5});snd(LT(5)+.45,'hit2');
// sale: picaporte, la puerta de casa, dos pasos atrás, y se va escaleras abajo
{const t0=T_N1H,FD=pan1([0,1,3.6]);snd(t0+.3,'z_handle',{pan:FD});snd(t0+H1_OPEN,'z_door',{end:t0+1.4,heavy:1,pan:FD});snd(t0+1.37,'z_handle',{up:1,pan:FD,gain:.6});
  stepPair(t0,.65,1.25,{surf:'terr',v:.32},pan1([.4,0,3.0]));
  const P=mkPath([[.45,2.95],[.3,3.4],[.12,4.1],[0,4.7]]);walkSnd('n1out',P,.55,d=>1.5+d/.85,t0,{surf:'terr',v:.26},pan1,t0,LT(6)-.05)}
// vuelve: descalzo y con barro, hasta el dormitorio
walkSnd('in1',PIN1,.55,d=>B1_IN+d/.86,LT(6),{surf:'terr',mud:1,v:.45},pan1,LT(6),LE(6)-.05);snd(WT(6,1.52),'hit2');
// ---------- la noche de la llave: cierra, guarda la llave, ata la campanilla ----------
{const t0=LT(7),FD=pan1([0,1.2,3.6]),TB=pan1([.5,.7,2.5]);
  snd(t0+.3,'z_keyin',{pan:FD,gain:.6});LK_TURN.forEach(u=>snd(t0+u,'z_keyturn',{pan:FD}));snd(t0+1.12,'z_keyout',{pan:FD});
  const st={surf:'terr',v:.3};stepPair(t0,1.3,1.55,st,pan1([.13,0,2.9]));stepPair(t0,1.55,1.8,st,pan1([.08,0,2.55]));
  snd(t0+LK_DRAW[0],'z_drawer',{end:t0+LK_DRAW[1],pan:TB});snd(t0+LK_DRAW[2]-.02,'z_keys',{pan:TB});snd(t0+LK_DRAW[3],'z_drawer',{end:t0+LK_DRAW[4],close:1,pan:TB});
  snd(t0+2.72,'z_bell',{amp:.16,pan:TB});
  stepPair(t0,2.85,3.07,st,pan1([.12,0,2.9]));stepPair(t0,3.07,3.3,st,pan1([.17,0,3.3]));[2.96,3.07,3.19,3.3].forEach(u=>snd(t0+u+.01,'z_bell',{amp:.07,n:1,pan:FD}));
  snd(t0+LK_BELL[0],'z_string',{end:t0+LK_BELL[1],pan:FD});snd(t0+LK_BELL[1]+.05,'z_bell',{amp:.32,pan:FD});
  stepPair(t0,4.65,5.1,st,pan1([.15,0,3.2]))}
// ---------- la segunda noche: va hasta la puerta, la sacude; cámara rápida ----------
{const t0=LT(8),FD=pan1([0,1.2,3.6]),L=PN2.L;
  walkSnd('pn2',PN2,.55,d=>N2_AT-(L-d)/.9,t0,{surf:'terr',v:.28},pan1,t0,t0+N2_AT+.05);
  snd(t0+N2_AT+.1,'z_handle',{pan:FD});N2_RATTLE.forEach(u=>{snd(t0+u,'z_rattle',{pan:FD});snd(t0+u+.01,'z_bell',{amp:.38,pan:FD});snd(t0+u+.22,'z_bell',{amp:.15,n:1,pan:FD})});
  snd(WT(8,1.9),'hit2');snd(t0+N2_LAPSE,'z_lapse',{end:LE(8)});
  for(let k=0;k<5;k++){const u=N2_LAPSE+.35+k*(LE(8)-LT(8)-N2_LAPSE-.6)/5;snd(t0+u,'z_bell',{amp:.12,n:2,dur:.05,fsh:1.25,pan:FD,gain:.6})}}
// ---------- la tercera noche: duerme (cámara rápida hasta las 04:39) ----------
snd(LT(9),'z_breath',{end:LT(9)+S3_LAPSE,pan:BED2,gain:1.1});snd(LT(9)+S3_LAPSE,'z_lapse',{end:LE(9)});
for(let u=S3_LAPSE+.1;u<LE(9)-LT(9)-.1;u+=.5)snd(LT(9)+u,'z_sheet',{end:LT(9)+u+.12,pan:BED2,gain:.8});
// ---------- 04:40: la campanilla, la llave desde fuera, la puerta, entra ----------
{const t0=LT(10),FD=pan1([0,1.2,3.6]);
  snd(t0+H3_RING,'z_handle',{pan:FD,gain:.55});snd(t0+H3_RING+.01,'z_bell',{amp:.5,pan:FD});snd(t0+H3_RING+.03,'hit2');
  snd(t0+1.9,'z_handle',{up:1,pan:FD,gain:.5});snd(t0+1.92,'z_bell',{amp:.22,pan:FD});
  snd(t0+2.5,'z_keyin',{pan:FD,gain:.55});H3_KEY.forEach(u=>snd(t0+u,'z_keyturn',{pan:FD,gain:1.1}));
  snd(t0+3.6,'sub',{end:t0+H3_OPEN[0],cut:t0+H3_OPEN[0]+.05});
  snd(t0+H3_HANDLE,'z_handle',{pan:FD});snd(t0+H3_HANDLE+.01,'z_bell',{amp:.35,pan:FD});
  snd(t0+H3_OPEN[0],'z_door',{end:t0+H3_OPEN[1],heavy:1,pan:FD});snd(t0+H3_OPEN[0]+.05,'z_bell',{amp:.55,pan:FD});snd(t0+4.95,'z_bell',{amp:.25,pan:FD});snd(t0+H3_OPEN[0]+.3,'hit');
  walkSnd('in3',PIN3,.55,d=>5.85+d/.8,t0,{surf:'terr',mud:1,v:.48},pan1,t0,T_MD-.03)}
// la mañana: el cajón, y la llave sigue ahí
{const t0=T_MD,TB=pan1([.5,.7,2.5]);snd(t0+.1,'z_drawer',{end:t0+.4,pan:TB});snd(t0+.62,'z_keys',{pick:1,pan:TB});snd(t0+.64,'hit2')}
// ---------- la mañana en el dormitorio: se despierta, salto, los pies ----------
{const t0=LT(14);snd(t0,'z_breath',{end:t0+W_UP[0],pan:BED2});snd(t0+W_UP[0],'z_gasp',{pan:BED2});snd(t0+W_UP[0]+.05,'z_bed',{end:t0+W_UP[1],thump:.5,pan:BED2});snd(t0+W_UP[0],'z_sheet',{end:t0+W_UP[1],pan:BED2,gain:1.4});
  snd(WT(14,1.87),'hit2');snd(t0+2.6,'z_sheet',{end:t0+2.9,pan:BED2,gain:.6})}
// ---------- el final: la campanilla en el recibidor, el picaporte, la puerta, alguien ----------
{const t0=T_MF;snd(t0+F_BELL,'z_bell',{amp:.75,far:1,pan:DOOR2,gain:1.2});snd(t0+F_BELL+.25,'z_door',{end:t0+F_BELL+1.0,heavy:1,pan:DOOR2,gain:.35});
  snd(t0+F_LOOK[0],'z_sheet',{end:t0+F_LOOK[1],pan:BED2,gain:.9});snd(t0+F_HANDLE[0]+.05,'z_handle',{pan:DOOR2,gain:1.1});
  snd(t0+F_CRACK[0],'z_door',{end:t0+F_CRACK[1]+.1,pan:DOOR2,gain:1.1});snd(t0+2.3,'z_sting',{gain:1.1});snd(t0+2.3,'hit');snd(t0+2.32,'z_gasp',{pan:BED2,gain:1.2});snd(t0+2.3,'z_bed',{end:t0+2.55,thump:.3,pan:BED2,gain:.7})}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
