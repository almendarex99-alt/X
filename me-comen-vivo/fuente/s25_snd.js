// ================== SONIDO (anclado a lo que se ve) ==================
const LBLK=LT(13)+LASTT.black;
const VOX=TL.lines.map(l=>[+(l.t-.05).toFixed(3),+(l.t+l.dur+.05).toFixed(3)]),DUCK=new Set(['g_mass','g_ooze','g_scratch','g_dig','g_fly','g_flies','g_breath']);
const SS=(e)=>(t,ty,o={})=>snd(t,ty,Object.assign({cut:e},DUCK.has(ty)?{duck:VOX}:{},o));
// ---------- ambientes ----------
[[0,LT(3),'m25h'],[LT(3),LT(7),'ins16'],[LT(7),LT(8),'m25e'],[LT(8),LT(10),'m25r'],[LT(10),LT(11),'m25g'],[LT(11),LT(12),'m25s'],[LT(12),LBLK,'m25d']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: la herida; el dedo aprieta y rezuma ----------
{const e=LT(1),s=SS(e);snd(.02,'z_sting',{gain:.5});
  s(0,'g_mass',{end:e,dens:150,close:1.1,bub:.5,gain:.9,kf:[[0,.8],[2.2,1],[4.4,1.15],[5.9,1.0]]});s(.1,'g_breath',{end:e,per:2.0,shaky:.7,gain:.7});
  s(1.7,'g_sheet',{d:.5,gain:.6});s(2.25,'g_press',{d:.9,gain:1.2});s(2.35,'g_hiss',{d:1.0,gain:.9});s(2.6,'g_ooze',{end:4.6,gain:.8});
  s(3.95,'g_press',{d:.5,gain:.6});s(4.15,'g_plop',{f0:260,gain:.7});s(0,'e_drone',{end:e,k0:.1,k1:.4})}
// ---------- Costa Rica: el arañazo; se rasca; un mosquito ----------
{const t0=LT(1),e=LT(2),s=SS(e);s(t0+.2,'g_sheet',{d:.8,gain:.6});s(t0+.1,'g_breath',{end:e,per:3.2,shaky:.15,gain:.35});
  s(t0+2.5,'g_scratch',{end:t0+4.3,rate:6.5,gain:.75});s(t0+2.05,'g_sheet',{d:.45,gain:.4});s(t0+3.3,'g_mosq',{end:t0+5.9,gain:.7})}
// ---------- el agujero: comen cabeza abajo y respiran por ahí ----------
{const t0=LT(2),e=LT(3),s=SS(e);s(t0,'g_mass',{end:e,dens:120,close:1.0,bub:1.1,gain:1.1,kf:[[0,.6],[3,1],[6.5,1.3]]});
  s(t0+1.5,'g_ooze',{end:t0+6.5,gain:.55});s(t0+.1,'g_breath',{end:e,per:1.9,shaky:.8,gain:.8});s(t0,'heart',{end:e,bpm0:88,bpm1:104});
  s(t0+2.55,'z_sting',{gain:.45});s(t0,'e_drone',{end:e,k0:.15,k1:.55})}
// ---------- las láminas (RECREACIÓN) ----------
const insS=(t0,pens,rate=2.8)=>{snd(t0+.05,'paper');snd(t0+.3,'stampfx');pens.forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate}))};
snd(LT(3)+.1,'e_drone',{end:LT(7),k0:.05,k1:.22,cut:LT(7)});
{const t0=LT(3),e=LT(4);insS(t0,[[2.5,3.3],[3.0,3.9],[3.9,4.2],[5.0,6.0],[6.0,6.4]]);snd(t0+.4,'g_fly',{duck:VOX,end:t0+4.6,kf:[[0,.12,-.4],[2,.35,.2],[4.2,.15,.5]],gain:.7,cut:e})}
{const t0=LT(4),e=LT(5);insS(t0,[[.5,1.0],[1.1,2.6],[3.0,3.8],[3.9,4.8],[4.8,5.1],[5.1,5.3],[5.5,6.9]]);snd(t0+3.6,'g_mass',{duck:VOX,end:e,dens:70,close:.5,gain:.45,cut:e})}
{const t0=LT(5),e=LT(6);insS(t0,[[.2,1.2],[1.6,2.4],[2.0,2.5],[2.9,3.6],[3.0,4.1],[4.4,5.0],[5.2,5.8]]);snd(t0+2.9,'g_dig',{duck:VOX,end:t0+4.0,gain:.35,cut:e})}
{const t0=LT(6),e=LT(7);insS(t0,[[1.0,1.6],[1.9,3.2],[4.3,7.4],[4.5,4.9],[5.6,6.0],[6.8,7.4],[7.6,8.1],[8.6,9.6],[9.6,9.9],[9.9,10.6]]);snd(t0+.3,'pen',{end:t0+2.6,rate:5.5,gain:.15});
  snd(t0+.1,'g_plane',{end:t0+3.6,gain:1.0,cut:e});snd(t0+4.3,'z_sting',{gain:.5,cut:e})}
// ---------- urgencias: la pinza tira, sale; la batea ----------
{const t0=LT(7),e=LT(8),c=t0+ER_CUT,s=SS(c),z=SS(e);
  s(t0,'g_breath',{end:c,per:1.6,shaky:.85,gain:.55});s(t0+.9,'g_click',{soft:true,gain:.7});s(t0+1.22,'g_click',{gain:1.0});
  s(t0+1.3,'g_stretch',{end:t0+2.9,gain:.7});s(t0+1.45,'g_hiss',{d:1.2,gain:.75});s(t0+2.35,'g_whine',{d:.6,gain:.7});
  s(t0+2.9,'g_pop',{gain:1.3});s(t0+2.9,'z_sting',{gain:.35});s(t0+3.0,'g_ooze',{end:c,gain:.35});s(t0+3.0,'g_mass',{end:c,dens:45,close:.8,gain:.4});
  z(c+.35,'g_tink',{gain:.8});z(c+.47,'g_click',{soft:true,gain:.6});[.6,.8,1.0,1.2].forEach((a,i)=>z(c+a,'g_plop',{gain:.8-.1*i}));
  z(c,'g_mass',{end:e,dens:140,close:.85,gain:.6,kf:[[0,.7],[1.2,1],[3,1.05]]});z(c+1.6,'g_trolley',{end:c+4.6,gain:.5});z(t0,'e_drone',{end:e,k0:.1,k1:.35})}
// ---------- la cama: las gotas hasta la maceta ----------
{const t0=LT(8),e=LT(9),s=SS(e);s(t0+.6,'g_handle',{end:t0+5.4,gain:.6});[[1.0,0],[2.0,1],[3.0,0],[3.9,1],[4.8,0]].forEach(([a,cr])=>s(t0+a,'g_step',{creak:cr,gain:1.0}));
  s(t0+.2,'g_breath',{end:e,per:2.6,shaky:.4,gain:.45});s(t0+4.9,'z_sting',{gain:.5});s(t0,'e_drone',{end:e,k0:.05,k1:.3})}
// ---------- la maceta: la tierra; diecinueve cápsulas vacías ----------
{const t0=LT(9),e=LT(10),s=SS(e);s(t0+.3,'g_dig',{end:t0+4.0,gain:1.4});s(t0+4.65,'g_crack',{gain:1.3});s(t0+5.3,'g_crack',{gain:.5});s(t0+4.9,'g_handle',{end:t0+6.4,gain:.5});
  s(t0+3,'heart',{end:e,bpm0:90,bpm1:110});s(t0+6.0,'z_sting',{gain:.7});s(t0,'e_drone',{end:e,k0:.1,k1:.5})}
// ---------- las moscas en el cristal ----------
{const t0=LT(10),e=LT(11),s=SS(e);s(t0,'g_flies',{end:e,n:6,muff:.4,gain:.7});
  s(t0+1.0,'g_fly',{end:t0+2.1,kf:[[0,.3,.6],[.5,1,.1],[1.1,.35,-.5]],gain:.6});s(t0,'e_drone',{end:e,k0:.2,k1:.45})}
// ---------- la ventana abierta: se van a la calle ----------
{const t0=LT(11),e=LT(12),s=SS(e);s(t0,'g_fly',{end:t0+2.2,kf:[[0,1,0],[.6,.8,-.2],[2.2,.05,-.4]],gain:.55,seed:2});s(t0+.9,'g_fly',{end:t0+3.0,kf:[[0,.9,.3],[2.1,.05,.1]],gain:.5,seed:3,f0:200});
  s(t0+1.0,'g_flies',{end:e,n:8,muff:1,gain:.35});s(t0+1.5,'g_scooter',{end:t0+6.0,gain:.8});s(t0+4.3,'z_sting',{gain:.8});s(t0+4.35,'hit2');s(t0,'e_drone',{end:e,k0:.1,k1:.6})}
// ---------- la venda: el esparadrapo, la gasa; debajo, nuevas ----------
{const t0=LT(12),e=LT(13),s=SS(e);s(t0+.45,'g_tape',{end:t0+1.1,gain:.8});s(t0+1.0,'g_gauze',{end:t0+2.5,gain:1.0});
  s(t0+1.6,'g_mass',{end:e,dens:160,close:1.15,gain:.8});s(t0+2.3,'g_gasp',{gain:1.0});s(t0+2.2,'z_sting',{gain:.6});
  s(t0+2.5,'g_breath',{end:e,per:1.5,shaky:.9,gain:.6});s(t0,'heart',{end:e,bpm0:100,bpm1:128})}
// ---------- la última: su casa soy yo; una mosca se posa en el objetivo; se le cae el móvil ----------
{const t0=LT(13),L=LASTT,d=t0+L.drop,s=SS(d);
  s(t0,'g_mass',{end:d,dens:170,close:1.2,gain:.9,kf:[[0,.9],[4,1.2],[6,1.3]]});s(t0+1,'g_ooze',{end:t0+4,gain:.4});s(t0,'g_breath',{end:d,per:1.4,shaky:1,gain:.6});
  s(t0+2.2,'g_fly',{end:t0+L.land+.05,kf:[[0,.08,-.8],[1.2,.45,-.3],[1.95,1.1,.1],[2.25,1.7,0]],gain:1.0,seed:5});
  s(t0+L.land,'g_lens',{end:d,flicks:[.45,1.05],gain:1.3});s(t0+L.land+.25,'g_gasp',{gain:1.1});s(t0+L.land,'z_sting',{gain:.6});s(t0,'e_drone',{end:d,k0:.2,k1:.85});
  snd(d,'g_drop',{hit:.5,gain:1.3,cut:t0+L.title});snd(t0+L.black,'z_tapecut');snd(t0+L.black,'z_static',{end:t0+L.title+.05,gain:.6});
  snd(t0+L.title,'hit');snd(t0+L.title,'w_title');snd(t0+L.title+.3,'g_fly',{end:TL.dur,kf:[[0,.05,.3],[1.5,.22,-.2],[TL.dur-t0-L.title-.3,.3,.1]],gain:.8,seed:7})}
// el boli y el papel: bajos, y aún más bajos mientras habla la voz
{const DRAW={pen:.22,paper:1};const talk=(a,b)=>TL.lines.some(l=>a<l.t+l.dur+.15&&b>l.t-.15);
  SNDS.forEach(([t,ty,o])=>{if(!(ty in DRAW))return;const b=o.end||t+.6;o.gain=(o.gain??DRAW[ty])*(talk(t,b)?.22:.55)})}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
