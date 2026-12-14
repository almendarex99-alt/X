// ================== SONIDO (anclado a lo que se ve) ==================
const KWS=cam3(CAMP);const pW=p=>{const q=KWS.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const P_DOOR=pW([0,1.4,BZ]),P_PILE=pW(PILE),P_DOGL=pW([DOG_LIE[0],.4,DOG_LIE[1]]),P_DOGB=pW([DOG_BARK[0],.5,DOG_BARK[1]]),P_YO=pW([YO_SH[0],1,YO_SH[1]]),P_CHAIN=pW(CHAIN_A),P_TRAIL=pW(TRAIL_A);
const zoomS=(t0,list,pan=.35)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05,pan}));
const meatS=(t0,M,o={})=>M.forEach(c=>{if(c.tl<-1)return;if(c.hit)snd(t0+chunkTh(c),'l_meat',Object.assign({v:c.s,surf:'sheet',dz:c.z,pan:pW([c.x,c.hit.y,c.z])},o));
  snd(t0+c.tl,'l_meat',Object.assign({v:c.s,surf:c.surf||'',dz:c.z,pan:pW([c.x,0,c.z])},o))});
// el perro abre la boca cada 0,33 s mientras ladra (dogGeo: sin(t·19)); algún hueco para que respire
const barkS=(t0,a,b,o={})=>{let k=0;for(let u=a+.05;u<b;u+=2*Math.PI/19,k++){if(k%6===5)continue;snd(t0+u,'l_bark',Object.assign({n:1,pan:P_DOGB},o))}};
const LEND=LT(13)+L13_END;
// ---------- ambientes ----------
[[0,LT(1),'s22d'],[LT(1),LT(3),'ins16'],[LT(3),LT(5),'s22d'],[LT(5),LT(6),'s22n'],[LT(6),LT(6)+ORE_CUT,'s22d'],[LT(6)+ORE_CUT,LT(8),'ins16'],
 [LT(8),LT(9),'s22n'],[LT(9),LT(10),'ins16'],[LT(10),LT(11),'s22n'],[LT(11),LT(12),'s22q'],[LT(12),LEND,'s22k']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: ayer, 12:47; empiezan a caer trozos; el perro se esconde; uno da en la cámara ----------
{const t0=LT(0);snd(0,'z_static',{end:.2,gain:.7});snd(.05,'irclick');snd(t0+1.2,'e_drone',{end:t0+HOOK_HIT,k0:.08,k1:.55,cut:t0+HOOK_HIT});
  snd(t0+2.15,'l_wings',{n:4,per:.45,dist:.6,pan:-.3});snd(t0+2.4,'l_vult',{n:2,dist:.5,pan:-.2});meatS(t0,HOOK_MEAT);
  snd(t0+3.0,'l_whimper',{d:.7,pan:P_DOGL});snd(t0+3.05,'l_paws',{end:t0+4.1,pan:P_DOGL});zoomS(t0,[[3.3,4.1],[5.0,5.7]]);
  snd(t0+HOOK_HIT-.18,'l_fall',{end:t0+HOOK_HIT,pan:.2});snd(t0+HOOK_HIT,'l_lens',{gain:1.1});snd(t0+HOOK_HIT,'hit');snd(t0+HOOK_HIT+.02,'z_sting',{gain:.9});snd(t0+HOOK_HIT+.2,'tinnitus',{end:LT(1)})}
// ---------- los insertos: el cuaderno (Kentucky, 1876) y las muestras con la hipótesis ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.35,'stampfx');[[1.5,3.9],[4.4,5.75],[6.05,7.85],[8.15,9.4]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.8}))}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.35,'stampfx');[1.25,1.85,2.45].forEach(a=>snd(t0+a,'ptap',{gain:.5}));[[3.3,4.9],[5.25,7.2],[7.45,8.4],[8.5,9.6]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.8}))}
// ---------- el cortado: él recoge la carne con la pala; zoom a los buitres ----------
{const t0=LT(3);[.46,2.31,4.16,6.0].forEach(a=>snd(t0+a,'k_shovel',{pan:P_YO,gain:.7}));[.25,2.1,3.95,5.8].forEach(a=>snd(t0+a,'l_barrow',{pan:P_YO}));
  zoomS(t0,[[.45,1.7],[3.35,3.95]]);snd(t0+1.5,'l_colony',{end:t0+3.6,pan:pW(CLIFF_A)})}
// ---------- el pajar: tres días; la carne siempre delante del portón ----------
{const t0=LT(4);snd(t0,'o_ff',{end:t0+PJ_CUT[1]});[0,1].forEach(d=>PJ_DAYS[d].meat.forEach(c=>snd(t0+c.tl,'l_meat',{v:c.s,dz:c.z,ff:1,pan:pW([c.x,0,c.z]),gain:.6})));
  meatS(t0,PJ_DAYS[2].meat);zoomS(t0,[[4.05,4.9]]);snd(t0+5.3,'l_breath',{end:LT(5),per:1.7,gain:.45,pan:P_DOOR})}
// ---------- de noche: la carne desaparece; el perro le ladra al pajar ----------
{const t0=LT(5);snd(t0,'o_ff',{end:t0+NC_CUT[2]});snd(t0+NC_CUT[2],'irclick');barkS(t0,NC_CUT[2],LT(6)-t0-.15,{gain:.65});zoomS(t0,[[3.35,4.15]]);
  snd(t0+NC_CUT[2]+.3,'l_chain',{end:LT(6)-.1,dens:6,pan:P_DOGB,gain:.6});snd(t0+5.2,'l_hiss',{d:.8,gain:.3,pan:P_DOOR})}
// ---------- la oreja: zoom digital; luego la foto en el móvil ----------
{const t0=LT(6);zoomS(t0,[[.25,1.3],[1.3,ORE_CUT]]);snd(t0+ORE_CUT,'ptap');snd(t0+ORE_CUT+.02,'click',{gain:.4});snd(t0+2.25,'z_sting',{gain:.55})}
// ---------- la noticia ----------
{const t0=LT(7);snd(t0+.1,'pickup');snd(t0+.5,'ptap');snd(t0+2.6,'ptap');snd(t0+3.7,'pen',{end:t0+4.5,rate:3});snd(t0+4.6,'z_sting',{gain:.45})}
// ---------- la puerta: 03:10; el perro ladra, se esconde; el portón se abre desde dentro; dos ojos ----------
{const t0=LT(8);snd(t0+.02,'irclick');barkS(t0,0,3.8,{gain:.7});snd(t0+.1,'e_drone',{end:LT(9),k0:.15,k1:.9,cut:LT(9)});zoomS(t0,[[1.0,2.5],[5.0,6.4]]);
  snd(t0+3.82,'l_whimper',{d:.8,pan:P_DOGB});snd(t0+3.85,'l_paws',{end:t0+4.9,pan:P_DOGB});snd(t0+PU_OPEN[0]-.05,'l_door',{end:t0+PU_OPEN[1],pan:P_DOOR,gain:1.1});
  snd(t0+5.4,'z_sting',{gain:.85,pan:P_DOOR});snd(t0+5.3,'l_breath',{end:LT(9),per:1.5,gain:.7,pan:P_DOOR})}
// ---------- la guía de aves ----------
{const t0=LT(9);snd(t0+.05,'paper');snd(t0+.35,'stampfx');[[1.2,1.9],[3.3,4.05],[4.1,5.0]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.8}));snd(t0+4.0,'sub',{end:LT(10)-.05,cut:LT(10)})}
// ---------- el giro: el cuello sale, coge un trozo y se lo traga ----------
{const t0=LT(10);snd(t0+.02,'irclick');zoomS(t0,[[0,1.0],[1.0,1.5],[1.5,2.05]]);snd(t0+.6,'l_slither',{end:t0+1.45,pan:P_DOOR});snd(t0+.7,'l_hiss',{d:1.0,gain:.7,pan:P_DOOR});
  snd(t0+1.25,'hit2');snd(t0+1.3,'z_sting',{gain:1.0,pan:P_PILE});snd(t0+1.52,'l_squelch',{pan:P_PILE});snd(t0+1.58,'l_snap',{pan:P_PILE});
  snd(t0+2.05,'l_gulp',{d:.8,pan:P_DOOR});snd(t0+2.48,'l_snap',{pan:P_DOOR,gain:.6});snd(t0+2.78,'l_snap',{pan:P_DOOR,gain:.45});
  snd(t0+2.9,'l_slither',{end:t0+3.8,pan:P_DOOR});snd(t0+3.0,'l_breath',{end:LT(11),per:1.4,gain:.6,pan:P_DOOR})}
// ---------- hoy: no ha caído nada; la cadena rota, el rastro ----------
{const t0=LT(11);snd(t0+.05,'l_flies',{end:LT(12),pan:P_TRAIL});zoomS(t0,[[1.15,1.95],[2.85,3.55]]);snd(t0+1.95,'z_sting',{gain:.6,pan:P_CHAIN});snd(t0+2.1,'tinnitus',{end:LT(12)})}
// ---------- ahora, en directo: el portón abierto, dos ojos, tiene hambre ----------
{const t0=LT(12);snd(t0+.05,'click');snd(t0+.3,'l_breath',{end:LT(13)+2.2,per:1.6,gain:.55,pan:P_DOOR});snd(t0+.5,'e_drone',{end:LEND,k0:.2,k1:1.2,cut:LEND});zoomS(t0,[[.4,2.3],[2.3,4.9]]);
  snd(t0+AH_GLINT-.05,'hit2');snd(t0+AH_GLINT,'z_sting',{gain:.9,pan:P_DOOR});snd(t0+3.95,'l_beg',{d:.8,gain:.6,pan:P_DOOR})}
// ---------- la última: sale, mira a los buitres, mira a la cámara y se lanza ----------
{const t0=LT(13);for(let u=.15;u<2.25;u+=.57)snd(t0+u,'l_step',{pan:P_DOOR});
  snd(t0+2.0,'l_wings',{n:6,per:.5,dist:.35,pan:-.2});snd(t0+2.2,'l_vult',{n:3,dist:.4,pan:-.25});snd(t0+2.93,'l_beg',{d:.5,p:1.1,gain:.4,pan:P_DOOR});
  snd(t0+3.05,'z_sting',{gain:.7});snd(t0+4.52,'l_hiss',{d:.45,gain:.9});
  for(let u=L13_RUN[0];u<L13_RUN[1];u+=.317)snd(t0+u,'l_step',{run:1,pan:0});for(let u=L13_RUN[0]+.1;u<L13_RUN[1];u+=.42)snd(t0+u,'l_flap',{pan:0});
  snd(t0+L13_LUNGE[0],'l_screech',{d:.55,gain:1.0});snd(t0+L13_LUNGE[1],'l_lens',{gain:1.2});snd(t0+L13_LUNGE[1],'hit');
  snd(LEND,'z_tapecut');snd(LEND,'z_static',{end:t0+L13_TITLE+.05});snd(t0+L13_TITLE,'hit');snd(t0+L13_TITLE,'w_title')}
// el boli y el papel: bajos, y aún más bajos mientras habla la voz
{const DRAW={pen:.22,paper:1};const talk=(a,b)=>TL.lines.some(l=>a<l.t+l.dur+.15&&b>l.t-.15);
  SNDS.forEach(([t,ty,o])=>{if(!(ty in DRAW))return;const b=o.end||t+.6;o.gain=(o.gain??DRAW[ty])*(talk(t,b)?.22:.55)})}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
