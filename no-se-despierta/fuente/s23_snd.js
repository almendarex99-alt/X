// ================== SONIDO (anclado a lo que se ve) ==================
const KWS=cam3(CAMP);const pW=p=>{const q=KWS.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const dzW=p=>vL(vS([p[0],0,p[2]],[CAMP.x,0,CAMP.z]));
const P_BLOB=-.7,P_B=pW(B_T()),P_A=pW(A_T()),D_B=dzW(B_T()),D_A=dzW(A_T());
const zoomS=(t0,list,pan=.3)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05,pan}));
// las pisadas del bicho: una cada 0,35 m de camino (manos y patas), con el reparto de la curva de velocidad
const walkS=(t0,pts,a,b,o={})=>{const L=vampPath(pts,1).L;let last=-1;for(let u=a;u<b;u+=.01){const k=ez(u,a,b),i=Math.floor(k*L/.35);if(i!==last){last=i;const P=vampPath(pts,k);snd(t0+u,'v_step',Object.assign({pan:pW([P.x,.2,P.z]),dz:dzW([P.x,0,P.z])},o))}}};
const LEND=LT(13)+L13.end;
// ---------- ambientes ----------
[[0,LT(1),'s23n'],[LT(1),LT(2),'s23d'],[LT(2),LT(6)+CA_CUT,'ins16'],[LT(6)+CA_CUT,LT(7),'s23d'],[LT(7),LT(8),'s23n'],[LT(8),LT(8)+MU_CUT,'s23d'],[LT(8)+MU_CUT,LT(9),'s23n'],
 [LT(9),LT(11),'s23d'],[LT(11),LT(11)+CL_CUT,'ins16'],[LT(11)+CL_CUT,LT(12),'s23n'],[LT(12),LEND,'s23k']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: 03:12; la mancha se mueve, cae, anda hasta la oveja y bebe; levanta la cabeza ----------
{const t0=LT(0);snd(0,'z_static',{end:.2,gain:.7});snd(.05,'irclick');snd(t0+.9,'v_shift',{pan:P_BLOB,gain:.8});
  snd(t0+HK_DROP[0],'v_drop',{end:t0+HK_DROP[1],pan:-.5});snd(t0+HK_DROP[1],'v_land',{pan:pW([-2.4,0,1.6]),dz:dzW([-2.4,0,1.6])});snd(t0+HK_DROP[1]+.02,'z_sting',{gain:.7,pan:-.3});
  snd(t0+1.72,'v_chit',{d:.35,pan:pW([-2.4,0,1.6]),dz:3,low:.5,gain:.7});walkS(t0,HK_PATH,HK_WALK[0],HK_WALK[1]);
  snd(t0+1.3,'e_drone',{end:LT(1),k0:.08,k1:.6,cut:LT(1)});zoomS(t0,[[4.4,5.5]]);
  snd(t0+HK_FEED+.05,'v_lap',{end:LT(1)-.05,pan:P_B,dz:D_B,gain:1.1});snd(t0+HK_FEED+.4,'v_drip',{end:LT(1),pan:P_B,dz:D_B,dens:3});
  snd(t0+6.35,'v_chit',{d:.5,pan:P_B,dz:D_B,gain:1.0});snd(t0+6.4,'z_sting',{gain:.85,pan:P_B})}
// ---------- empezó: de día, él le limpia el cuello con la esponja ----------
{const t0=LT(1),pY=pW([.25,1,2.45]);snd(t0+.1,'v_sponge',{end:LT(2)-.1,per:.571,pan:pY,dz:2.5});snd(t0+.6,'v_bucket',{pan:pW([.5,0,2.3]),dz:2.4,gain:.7});
  snd(t0+1.3,'v_bleat',{d:.9,pan:pY,dz:2.5,gain:.8});snd(t0+4.2,'v_bleat',{d:.7,p:1.08,pan:pY,dz:2.5,gain:.6});zoomS(t0,[[2.5,3.7]])}
// ---------- los insertos ----------
const insS=(t0,stamp,pens)=>{snd(t0+.05,'paper');if(stamp)snd(t0+.35,'stampfx');pens.forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.8}))};
insS(LT(2),0,[[1.15,2.1],[1.5,2.3],[2.68,3.6],[3.7,4.3]]);
{insS(LT(3),1,[]);[3.3,5.3,6.1].forEach(a=>snd(LT(3)+a,'ptap',{gain:.45}))}
{insS(LT(4),1,[[5.67,6.02],[6.15,6.5],[6.6,6.95]]);snd(LT(4)+.6,'v_drip',{end:LT(4)+3.4,dens:2,dz:1.5,gain:.7})}
{const t0=LT(5);snd(t0+.1,'pickup');snd(t0+.35,'stampfx');snd(t0+4.61,'pen',{end:t0+5.35,rate:3});snd(t0+5.6,'pen',{end:t0+6.4,rate:3});snd(t0+4.7,'z_sting',{gain:.45})}
// ---------- el mapa y la cámara nueva: 24-11, 12:05 ----------
{const t0=LT(6);insS(t0,1,[[2.35,2.9],[2.6,3.15]]);snd(t0+2.4,'z_sting',{gain:.4});
  snd(t0+CA_CUT,'v_mount',{end:t0+CA_CUT+.95,pan:P_BLOB});snd(t0+CA_CUT+.8,'v_boots',{end:t0+CA_CUT+2.4,per:.52,pan:-.3,dz:2.5})}
// ---------- lo vio: 27-11, 02:51; cruza, mira a la cámara, bebe de la primera ----------
{const t0=LT(7);snd(t0+.02,'irclick');walkS(t0,LV_PATH,0,4.85);snd(t0+1.95,'v_chit',{d:.45,pan:pW([-2.2,.3,4.4]),dz:3.5});snd(t0+2.0,'z_sting',{gain:.75,pan:-.4});
  zoomS(t0,[[1.5,2.4],[2.4,3.6],[3.6,5.2]]);snd(t0+4.9,'v_lap',{end:LT(8)-.05,pan:P_A,dz:D_A});snd(t0+5.2,'v_drip',{end:LT(8),pan:P_A,dz:D_A});snd(t0+.5,'e_drone',{end:LT(8),k0:.1,k1:.5,cut:LT(8)})}
// ---------- murió: la oveja en el charco, las otras apelotonadas; esa noche, otra ----------
{const t0=LT(8);snd(t0+.05,'l_flies',{end:t0+MU_CUT,pan:pW([.25,0,4.35]),gain:.5});snd(t0+.35,'v_bleat',{d:.8,p:1.15,pan:pW([-2,0,8.3]),dz:8,gain:.9});
  snd(t0+MU_CUT+.02,'irclick');snd(t0+MU_CUT+.1,'v_lap',{end:LT(9)-.05,pan:P_B,dz:D_B});snd(t0+MU_CUT+.3,'v_drip',{end:LT(9),pan:P_B,dz:D_B,dens:3})}
// ---------- la mancha: zoom a la esquina y tres fogonazos de las otras noches ----------
{const t0=LT(9);zoomS(t0,[[.35,1.35]],-.5);MA_FL.slice(0,3).forEach((a,i)=>{snd(t0+a,'hit2',{gain:.35});snd(t0+a+.02,'v_shift',{pan:P_BLOB,gain:.35})});snd(t0+2.6,'tinnitus',{end:t0+4.4})}
// ---------- limpiar: la escoba contra la cámara; algo se mueve; tira la escoba y se va ----------
{const t0=LT(10),pY=pW([LI_POS[0],1.2,LI_POS[1]]);snd(t0+LI.sweep[0],'v_broom',{end:t0+LI.sweep[1]+.1,pan:P_BLOB,gain:.85});
  snd(t0+LI.shift,'v_shift',{pan:P_BLOB,gain:1.1});snd(t0+LI.shift+.05,'v_claw',{end:t0+LI.shift+.45,pan:P_BLOB});snd(t0+LI.shift+.02,'hit');snd(t0+LI.shift+.04,'z_sting',{gain:1.0,pan:P_BLOB});
  snd(t0+LI.shift+.15,'v_chit',{d:.4,pan:P_BLOB,dz:1,gain:.9});snd(t0+LI.drop+.22,'v_bdrop',{pan:pY,dz:2.2});
  snd(t0+LI.back[0]+.2,'v_boots',{end:t0+LI.back[1],per:.62,pan:pY,dz:2.5});snd(t0+LI.run[0],'v_boots',{end:LT(11)-.05,per:.3,run:1,pan:.2,dz:3})}
// ---------- calor: la lámina; de noche, la mancha respira y abre un ojo ----------
{const t0=LT(11);insS(t0,1,[[.6,1.4],[1.0,1.8]]);snd(t0+CL_CUT+.02,'irclick');zoomS(t0,[[CL_CUT+.05,CL_CUT+1.6]],-.5);
  snd(t0+CL_CUT+.3,'v_breath',{end:LT(12)-.05,per:1.15,pan:P_BLOB,gain:.55});snd(t0+CL_CUT+2.1,'z_sting',{gain:.85,pan:P_BLOB});snd(t0+CL_CUT+2.12,'hit2',{gain:.6})}
// ---------- ahora, en directo: la esquina vacía ----------
{const t0=LT(12);snd(t0+.05,'click');snd(t0+.5,'e_drone',{end:LEND,k0:.15,k1:1.1,cut:LEND});zoomS(t0,[[4.1,6.9]],-.5);snd(t0+4.3,'z_sting',{gain:.6,pan:P_BLOB});snd(t0+4.5,'tinnitus',{end:LT(13)+2.8})}
// ---------- la última: vuelve; la cara baja del revés, abre los ojos y la boca, lame la lente y la tapa ----------
{const t0=LT(13);snd(t0+L13.back,'v_shift',{pan:P_BLOB,gain:1.0});snd(t0+L13.back+.15,'v_claw',{end:t0+L13.back+.55,pan:P_BLOB,gain:.8});
  snd(t0+L13.back+.6,'v_breath',{end:t0+L13.wing[0],per:1.0,pan:-.4,gain:1.0});snd(t0+L13.face[0],'v_shift',{pan:-.2,gain:.8});
  snd(t0+L13.eyes,'hit2',{gain:.8});snd(t0+L13.eyes+.02,'z_sting',{gain:1.0});snd(t0+L13.mouth,'v_chit',{d:.55,dz:.5,gain:1.1});
  snd(t0+L13.lick[0],'v_lens',{end:t0+L13.lick[1],gain:1.1});snd(t0+L13.wing[0],'v_wing',{gain:1.1});snd(t0+L13.wing[0]+.3,'hit');
  snd(LEND,'z_tapecut');snd(LEND,'z_static',{end:t0+L13.title+.05});snd(t0+L13.title,'hit');snd(t0+L13.title,'w_title')}
// el boli y el papel: bajos, y aún más bajos mientras habla la voz
{const DRAW={pen:.22,paper:1};const talk=(a,b)=>TL.lines.some(l=>a<l.t+l.dur+.15&&b>l.t-.15);
  SNDS.forEach(([t,ty,o])=>{if(!(ty in DRAW))return;const b=o.end||t+.6;o.gain=(o.gain??DRAW[ty])*(talk(t,b)?.22:.55)})}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
