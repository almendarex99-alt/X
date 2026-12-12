// ================== SONIDO (anclado a lo que se ve) ==================
const PST=60/BPM_ST,LEND=LT(13)+LAST.end,HBPM=96+hash(.11)*40,PR=(n,f)=>typeof f==='function'?f(n):Object.assign({},f);
// tiempos u=k·per−ph dentro de [u0,u1)
const each=(t0,u0,u1,per,ph,fn)=>{for(let k=Math.ceil((u0+ph)/per-1e-9);k*per-ph<u1;k++)fn(t0+k*per-ph,k*per-ph)};
// los pies de todos a la vez: pisan cuando el tiempo del estado (u+off) es múltiplo de PST
const stompS=(t0,u0,u1,off,o)=>each(t0,u0,u1,PST,off,(t,u)=>snd(t,'b_stomp',PR(u,o)));
const camS=(t0,u0,u1,off,o)=>each(t0,u0,u1,PST,off,(t,u)=>snd(t+.012,'b_camstep',PR(u,o)));
// los tacones de ella (semilla .11): pisa en u=(k−.22)·60/bpm
const heelS=(t0,u0,u1,bpm,o)=>each(t0,u0,u1,60/bpm,.22*60/bpm,(t,u)=>snd(t,'b_heel',PR(u,o)));
const zoomS=(t0,list,pan=.25)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05,pan,gain:.3}));
// ---------- ambientes ----------
[[0,LT(1),'p24n'],[LT(1),LT(2),'p24v'],[LT(2),LT(4),'p24q'],[LT(4),LT(7),'ins16'],[LT(7),LT(7)+3.9,'p24q'],[LT(7)+3.9,LT(8),'ins16'],[LT(8),LT(9),'p24v'],
 [LT(9),LT(10),'p24t'],[LT(10),LT(12),'p24n'],[LT(12),LT(12)+3.7,'ins16'],[LT(12)+3.7,LEND,'p24m']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: las 4:02; nadie ha parado ----------
{const t0=LT(0),e=LT(1);snd(0,'b_play',{gain:.8});snd(.02,'z_static',{end:.22,gain:.6});stompS(t0,0,e-t0,40,{n:44,far:.2,gain:1.0,cut:e});
  snd(t0+.1,'b_pant',{end:e,n:14,gain:.9,cut:e});zoomS(t0,[[3.6,5.9]]);snd(t0+1.0,'e_drone',{end:e,k0:.08,k1:.45,cut:e})}
// ---------- la cinta: rebobina; 23:41, el pasodoble ----------
{const t0=LT(1),e=LT(2);snd(t0,'rewind',{end:t0+.45});snd(t0+.45,'b_band',{end:e,beat0:t0,bpm:BPM_PD,gain:.72,cut:e});
  snd(t0+2.4,'b_laugh',{n:2,dz:6,gain:.7,cut:e});snd(t0+4.6,'b_petardo',{pan:.6,gain:.8,cut:e})}
// ---------- la una: ¡tachán!, aplausos; ella sigue sola ----------
{const t0=LT(2),e=LT(3),c=t0+UN_CUT;snd(t0+.3,'b_final',{gain:1.0,cut:c});snd(t0+.45,'b_applause',{end:t0+2.35,n:45,gain:1.0,cut:c});
  snd(t0+.8,'b_whistle',{pan:.45,cut:c});snd(t0+1.45,'b_whistle',{pan:-.5,gain:.8,cut:c});snd(t0+1.2,'b_laugh',{n:2,dz:7,gain:.5,cut:c});
  heelS(t0,UN_CUT+.05,e-t0,HBPM,{dz:6,gain:.9});[[.5,3,.9],[2.0,2,.7],[3.4,2,.6]].forEach(([a,n,gn])=>snd(c+a,'b_laugh',{n,dz:7,gain:gn}));zoomS(t0,[[UN_CUT+.1,UN_CUT+2.4]])}
// ---------- no podía parar: risas que se apagan, llora; un hombre la sujeta, ella lo arrastra, él la suelta ----------
{const t0=LT(3),e=LT(4);heelS(t0,0,e-t0,HBPM,u=>({dz:5,gain:1.0,scuff:u>NP.hold[0]&&u<NP.hold[1]?1:0}));
  [[.2,3,.8],[.95,2,.5],[1.5,1,.35]].forEach(([a,n,gn])=>snd(t0+a,'b_laugh',{n,dz:7,gain:gn}));snd(t0+1.8,'b_sob',{end:e,dz:4,gain:1.0,cut:e});
  snd(t0+NP.walk[0],'b_shoe',{end:t0+NP.walk[1],per:.5,dz:5,gain:.7});snd(t0+NP.hold[0],'b_scuffle',{end:t0+NP.hold[1],dz:4,gain:1.0});
  snd(t0+NP.back[0]+.05,'b_gasp',{gain:1.0});snd(t0+NP.back[0]+.1,'b_shoe',{end:t0+NP.back[1],per:.55,dz:5,gain:.6});zoomS(t0,[[5.25,6.9]])}
// ---------- los grabados de 1518 ----------
const insS=(t0,stamp,pens)=>{snd(t0+.05,'paper');if(stamp)snd(t0+.3,'stampfx');pens.forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.8}))};
{const t0=LT(4);insS(t0,1,[[.6,1.7],[4.3,5.3]].concat([0,1,2,3,4,5].map(i=>[6.2+i*.22,6.4+i*.22]),[[7.6,8.1]]));snd(t0+4.35,'z_sting',{gain:.35});snd(t0+.2,'e_drone',{end:LT(8),k0:.05,k1:.22,cut:LT(8)})}
{const t0=LT(5);insS(t0,1,[[.2,.35],[1.5,1.7],[1.7,1.95],[1.95,2.4],[3.7,3.9],[3.9,4.15],[4.15,4.8],[5.0,5.4]]);snd(t0+2.0,'b_mass',{end:LT(6),gain:.45,cut:LT(6)})}
{const t0=LT(6);insS(t0,1,[[1.5,2.3],[4.2,5.1],[5.0,5.8]]);snd(t0+2.6,'b_medi',{end:LT(7)+.2,gain:1.0,cut:LT(7)})}
// ---------- 1:24: el corro mira; a uno se le va el pie; luego, el grabado de los muertos ----------
{const t0=LT(7),c=t0+3.9,p=RING[TAPPER],SP=60/110;heelS(t0,0,3.9,HBPM,{dz:6,gain:.8,cut:c});
  each(t0,.8,3.9,2*SP,(p.i/Math.PI-1)*SP,(t,u)=>snd(t,'b_tap',{dz:3,gain:.4+.8*ez(u,.6,1.8),cut:c}));zoomS(t0,[[1.05,2.2]]);
  snd(c+.05,'paper');snd(c+.02,'z_sting',{gain:.45});snd(c+.2,'b_toll',{gain:1.0});[[5.05,5.4],[5.4,6.0],[6.1,6.8]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.8}))}
// ---------- 1:41: vuelve la orquesta, más deprisa ----------
{const t0=LT(8),e=LT(9);snd(t0,'b_band',{end:e,beat0:t0,bpm:132,gain:.78,cut:e});heelS(t0,0,e-t0,132,{dz:7,gain:.7,cut:e});snd(t0+.3,'b_feet',{end:e,rate:30,dz:6,gain:.7,cut:e});zoomS(t0,[[2.7,6.2]])}
// ---------- 3:07: los músicos dejan de tocar uno a uno; luego, abajo, bailan ----------
{const t0=LT(9),e=LT(10),c=t0+TR_CUT,S=TR_STOP;snd(t0,'b_band',{end:c,beat0:t0,bpm:132,gain:.8,cut:c,stops:{sing:t0+S[0],sax:t0+S[1],tpt:t0+S[2],keys:t0+S[3],drum:t0+S[4]}});
  snd(t0+S[1]+.12,'b_drop',{kind:'sax',dz:8,pan:-.2,cut:c});snd(t0+S[2]+.1,'b_drop',{kind:'tpt',dz:8,pan:.3,cut:c});snd(t0+S[3],'b_keyhold',{end:c,cut:c});
  snd(t0+S[4]-.02,'b_crash',{gain:.9,cut:c});snd(t0+S[4]+.15,'b_drop',{kind:'stick',dz:8,cut:c});
  snd(c,'b_feet',{end:e,rate:90,dz:5,gain:1.0,cut:e});snd(c,'b_handle',{end:e,gain:.8,cut:e});snd(c+.1,'b_pant',{end:e,n:16,gain:.8,cut:e})}
// ---------- 4:00: solo sus pies; la cámara también se mueve ----------
{const t0=LT(10),e=LT(11);stompS(t0,0,e-t0,0,{n:50,gain:1.1,cut:e});camS(t0,3.6,e-t0,0,u=>({gain:.45*ez(u,3.6,4.6),cut:e}));snd(t0,'b_pant',{end:e,n:16,gain:.9,cut:e});snd(t0+5.2,'z_sting',{gain:.5})}
// ---------- el tío: no podía soltar la cámara ----------
{const t0=LT(11),e=LT(12);stompS(t0,0,e-t0,7,{n:50,gain:1.1,cut:e});camS(t0,0,e-t0,7,{gain:.55,cut:e});snd(t0+.2,'b_uncle',{end:e,per:2*PST,gain:.55,cut:e});
  snd(t0+1.1,'z_sting',{gain:.6});snd(t0,'e_drone',{end:e,k0:.15,k1:.5,cut:e})}
// ---------- la foto del bar; esa noche, todos ----------
{const t0=LT(12),c=t0+3.7,e=LT(13);snd(t0+.05,'paper',{gain:.8});snd(t0+.2,'e_drone',{end:c,k0:.05,k1:.2,cut:c});snd(c+.02,'z_sting',{gain:.6});
  stompS(t0,3.7,e-t0,0,{n:120,gain:1.25,cut:e})}
// ---------- la última: se giran hacia la cámara; avanzan; ella, de cerca; nieve; la cartela ----------
{const t0=LT(13),L=LAST;stompS(t0,0,L.end,5,u=>({n:120,gain:1.25+.35*ez(u,L.adv,L.face[0]),far:.25*(1-ez(u,L.adv,L.face[0])),cut:LEND}));
  snd(t0+L.turn[0],'b_turn',{end:t0+L.turn[1]});snd(t0+.55,'z_sting',{gain:.8});snd(t0+.55,'hit2');
  snd(t0+L.adv,'b_feet',{end:LEND,rate:60,dz:4,gain:.8,cut:LEND});snd(t0+L.adv,'e_drone',{end:LEND,k0:.1,k1:.9,cut:LEND});
  snd(t0+L.face[0],'b_pant',{end:LEND,n:1,close:1,per:.62,gain:2.6,cut:LEND});snd(t0+L.face[0]+.05,'hit2');
  snd(LEND,'z_tapecut');snd(LEND,'z_static',{end:t0+L.title+.05,gain:.6});snd(t0+L.title,'hit');snd(t0+L.title,'w_title');
  // y siguen: los mismos golpes, ahora en tu casa
  each(t0,L.end+.25,TL.dur-t0-.05,PST,5,(t,u)=>snd(t,'b_stomp',{n:120,room:1,gain:.3+.4*seg01(u,L.end,TL.dur-t0)}))}
// el boli y el papel: bajos, y aún más bajos mientras habla la voz
{const DRAW={pen:.22,paper:1};const talk=(a,b)=>TL.lines.some(l=>a<l.t+l.dur+.15&&b>l.t-.15);
  SNDS.forEach(([t,ty,o])=>{if(!(ty in DRAW))return;const b=o.end||t+.6;o.gain=(o.gain??DRAW[ty])*(talk(t,b)?.22:.55)})}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
