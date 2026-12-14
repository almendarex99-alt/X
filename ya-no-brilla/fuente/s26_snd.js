// ================== SONIDO (anclado a lo que se ve) ==================
const VOX=TL.lines.map(l=>[+(l.t-.05).toFixed(3),+(l.t+l.dur+.05).toFixed(3)]),DUCK=new Set(['r_stroke','r_gurgle']);
const SS=(e)=>(t,ty,o={})=>snd(t,ty,Object.assign({cut:e},DUCK.has(ty)?{duck:VOX}:{},o));
const L14=LT(14),LSU=L14+LS.under,LCUT=L14+LS.cut,LTIT=L14+LS.title;
// ---------- ambientes: la tienda de noche (los relojes), de día, la videocámara, la calle ----------
[[0,LT(1),'m26n'],[LT(1),LT(1)+RS_CUT,'m26d'],[LT(1)+RS_CUT,LT(2),'m26b'],[LT(2),LT(7),'ins16'],[LT(7),LT(10)+N4.cut,'m26n'],[LT(10)+N4.cut,LT(10)+N4.macro,'m26d'],
 [LT(10)+N4.macro,LT(11),'m26b'],[LT(11),LT(11)+TI.cctv,'m26c'],[LT(11)+TI.cctv,LT(11)+TI.off,'m26d'],[LT(11)+TI.off,LCUT,'m26n']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: pinta; moja; se lo mete en la boca; levanta la cara y sonríe ----------
{const t0=LT(0),e=LT(1),s=SS(e);s(t0,'r_stroke',{end:t0+.45,rate:5,gain:.8});s(t0+.72,'r_dip',{gain:.8});s(t0+1.25,'r_lip',{gain:.8});s(t0+2.25,'r_stroke',{end:t0+3.5,rate:5,gain:.8});s(t0+3.75,'r_dip',{gain:.7});
  s(t0+4.4,'m_zoom',{end:t0+5.3,gain:.6});s(t0+5.78,'r_lip',{gain:1.1});s(t0+5.72,'z_sting',{gain:.55});s(0,'e_drone',{end:e,k0:.1,k1:.45})}
// ---------- el rastro: la caja; la videocámara; se apaga la luz y no brilla nada ----------
{const t0=LT(1),c=t0+RS_CUT,e=LT(2),s=SS(e);s(c,'recclick',{gain:.8});s(c+.25,'r_newsp',{d:.7,gain:.9});s(c+.75,'r_clink',{n:4,gain:.8});s(c+1.6,'e_switch',{gain:1.1})}
// ---------- las láminas (RECREACIÓN) ----------
const insS=(t0,pens,rate=2.8)=>{snd(t0+.05,'paper');snd(t0+.3,'stampfx');pens.forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate}))};
snd(LT(2)+.1,'e_drone',{end:LT(7),k0:.05,k1:.22,cut:LT(7)});
insS(LT(2),[[1.1,1.9],[1.4,2.3],[2.3,2.9],[3.3,3.8],[3.7,4.3],[3.9,4.6]]);
insS(LT(3),[[.8,1.7],[2.8,3.4],[3.3,3.9],[3.85,4.4],[4.6,5.8],[5.7,6.5]]);
insS(LT(4),[[.9,1.5],[2.0,2.6],[2.6,3.3],[2.9,3.7]]);
insS(LT(5),[[.4,1.6],[2.0,2.4],[3.1,4.1],[4.15,5.0],[5.5,6.8],[7.5,8.1]]);snd(LT(5)+5.85,'z_sting',{gain:.4,cut:LT(6)});
insS(LT(6),[[.8,1.8],[2.3,3.2],[3.4,4.5],[4.6,5.4],[5.35,6.5]]);snd(LT(6)+2.3,'r_geiger',{end:LT(7),kf:[[0,1.2],[3,2.5]],gain:.55,cut:LT(7)});
// ---------- primera noche: una esfera muerta se enciende, número a número (alguien pinta y no hay nadie) ----------
{const t0=LT(7),e=LT(8),s=SS(e);s(t0+.55,'r_lip',{gain:.55});s(t0+.9,'m_zoom',{end:t0+2.5,gain:.55});s(t0+1.05,'r_stroke',{end:t0+3.75,rate:4.4,gain:1.0});s(t0+3.95,'z_sting',{gain:.4});s(t0,'e_drone',{end:e,k0:.12,k1:.4})}
// ---------- segunda noche: ella. Pinta, moja, se lo mete en la boca, pinta ----------
{const t0=LT(8),e=LT(9),s=SS(e);s(t0,'r_stroke',{end:t0+1.75,rate:5,gain:.9});s(t0+2.05,'r_dip',{gain:.9});s(t0+2.55,'m_zoom',{end:t0+3.0,gain:.5});s(t0+2.85,'r_lip',{gain:1.0});s(t0+3.35,'r_lip',{gain:.8});
  s(t0+3.95,'r_stroke',{end:e,rate:4.5,gain:.9});s(t0,'e_drone',{end:e,k0:.15,k1:.45})}
// ---------- tercera noche: abre la boca; se le cae un diente ----------
{const t0=LT(9),e=LT(10),s=SS(e);s(t0,'r_stroke',{end:t0+1.4,rate:5,gain:.8});s(t0+1.6,'m_zoom',{end:t0+2.3,gain:.5});s(t0+2.1,'r_lip',{gain:1.1});s(t0+2.2,'z_sting',{gain:.45});
  s(t0+N3.drop[1],'r_tooth',{gain:1.3});s(t0,'e_drone',{end:e,k0:.2,k1:.5});s(t0+2.3,'heart',{end:e,bpm0:84,bpm1:96})}
// ---------- cuarta noche: tose, escupe; por la mañana sigue ahí; de cerca ----------
{const t0=LT(10),c=t0+N4.cut,m=t0+N4.macro,e=LT(11),s=SS(c),z=SS(e);s(t0+.7,'r_cough',{gain:1.0});s(t0+N4.spit-.14,'r_spit',{gain:1.2});s(t0+N4.spit,'z_sting',{gain:.5});s(t0,'e_drone',{end:c,k0:.25,k1:.55});
  z(t0+2.5,'m_zoom',{end:t0+3.7,gain:.5});z(m,'recclick',{gain:.8});z(m+.05,'z_sting',{gain:.45});z(m+1.85,'r_tweez',{gain:1.1})}
// ---------- al contenedor; el Geiger; se apaga la luz; avanzo la cinta ----------
{const t0=LT(11),e=LT(12),cc=t0+TI.cctv,s=SS(e);snd(t0,'r_bin',{end:cc-.05,imp:.55,lid:1.82,gain:1.0,cut:cc});
  s(cc,'r_geiger',{end:t0+TI.off,kf:[[0,1.0]],gain:.6});s(t0+TI.off,'e_switch',{gain:1.0});s(t0+TI.off+.05,'r_geiger',{end:t0+TI.ff[0],kf:[[0,1.2]],gain:.6});
  s(t0+TI.ff[0],'ffwd',{end:t0+TI.ff[1]});s(t0+TI.ff[1],'r_geiger',{end:e,kf:[[0,1.5]],gain:.6})}
// ---------- la cinta negra: el contador no para ----------
{const t0=LT(12),e=LT(13),s=SS(e);s(t0,'r_geiger',{end:e,kf:[[0,2],[3.4,26],[5.1,30]],gain:.65});s(t0+.4,'e_drone',{end:e,k0:.2,k1:.6});
  s(t0+3.55,'z_static',{end:t0+3.68,gain:.5});s(t0+3.55,'z_sting',{gain:.45});s(t0+4.28,'z_static',{end:t0+4.4,gain:.5});s(t0+3.2,'r_gurgle',{end:e,gain:.35})}
// ---------- el brillo al máximo: está sentada en mi silla ----------
{const t0=LT(13),e=L14,s=SS(e);s(t0,'r_geiger',{end:e,kf:[[0,28]],gain:.65});s(t0+BR.menu[0],'r_menu',{f:1200,gain:1.0});
  for(let i=0;i<12;i++)s(t0+BR.up[0]+.08+i*(BR.up[1]-BR.up[0]-.2)/11,'r_menu',{f:1600,gain:.8});
  s(t0+1.0,'z_static',{end:e,gain:.18});s(t0+2.55,'z_sting',{gain:.7});s(t0+2.3,'heart',{end:e,bpm0:92,bpm1:120});s(t0,'e_drone',{end:e,k0:.3,k1:.85});s(t0+2.0,'r_gurgle',{end:e,gain:.55})}
// ---------- se levanta; delante; debajo de la cámara; se corta la cinta ----------
{const t0=L14,s=SS(LCUT);s(t0,'r_geiger',{end:LCUT,kf:[[0,30]],gain:.7});s(t0,'r_gurgle',{end:LSU,gain:.75,kf:[[0,.8],[2.0,1.1],[3.6,1.3]]});s(t0+1.7,'creak',{gain:.9});
  s(t0,'heart',{end:LSU,bpm0:120,bpm1:140});s(t0,'e_drone',{end:LCUT,k0:.6,k1:1});s(t0+LS.front,'z_sting',{gain:.6});s(t0+LS.front,'hit2');
  s(LSU,'hit');s(LSU,'z_sting',{gain:1.0});s(LSU+.05,'r_scream',{d:1.2,gain:1.0});s(LSU,'r_gurgle',{end:LCUT,gain:1.3});s(t0+LS.glitch,'z_static',{end:LCUT,gain:.5});
  snd(LCUT,'z_tapecut');snd(LCUT,'z_static',{end:LTIT+.05,gain:.6});snd(LTIT,'hit');snd(LTIT,'w_title')}
// el boli y el papel: bajos, y aún más bajos mientras habla la voz
{const DRAW={pen:.22,paper:1};const talk=(a,b)=>TL.lines.some(l=>a<l.t+l.dur+.15&&b>l.t-.15);
  SNDS.forEach(([t,ty,o])=>{if(!(ty in DRAW))return;const b=o.end||t+.6;o.gain=(o.gain??DRAW[ty])*(talk(t,b)?.22:.55)})}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
