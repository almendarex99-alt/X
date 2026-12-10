// ================== SONIDO (anclado a lo que se ve) ==================
const K0S=cam3(CAM0);const pan0=p=>{const q=K0S.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const PT=pan0([-.3,.95,2.65]),PH=pan0(P_FACE),PDOOR=-.75,PTR=pan0([TRAY.x0+.2,TRAY.y,TRAY.z0+.15]),PGUR=pan0([0,GUR.y,GUR.zc]);
const zoomS=(t0,list)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05}));
// la noche de 2004 en «segundos del suceso» (ES): dónde se ve cada ES (el gancho salta dentro)
const ESEG=[[LT(0),LT(0)+5.5,-1.9],[LT(0)+5.5,LT(1),5.0],[LT(7),LT(11),-.3]];
const esT=ES=>{const r=[];ESEG.forEach(([a,b,e0])=>{const t=a+(ES-e0);if(t>=a&&t<b)r.push(t)});return r};
const esSpan=(A,B,fn)=>ESEG.forEach(([a,b,e0])=>{const ta=Math.max(a,a+(A-e0)),tb=Math.min(b,a+(B-e0));if(tb-ta>.05)fn(ta,tb,e0+(ta-a),e0+(tb-a))});
// ---------- ambientes ----------
[[0,LT(1),'m04'],[LT(1),LT(3),'ins16'],[LT(3),LT(11),'m04'],[LT(11),LT(12),'ins16'],[LT(12),LT(15)+L15_END,'m26'],[LT(15)+L15_END,DUR,'ph18']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- 2004: el latido del motorista (1,9 por segundo, sincronizado con la sangre a pulsos) hasta que se muere ----------
for(let k=-4;;k++){const ES=(.25+k)/1.9;if(ES>=DIE)break;const gk=ES<0?.55:ES<EYE_OPEN?.75:1.0;esT(ES-.05).forEach(t=>snd(t,'f_heart',{gain:gk,pan:PT}))}
// el bisturí (los cuatro tramos del corte) y la sangre
[[CUTP.a[0],CUTP.a[1]],[CUTP.b[0],CUTP.b[1]],[CUTP.c[0],CUTP.c[1]],[CUTP.c2[0],CUTP.c2[1]]].forEach(([A,B])=>esSpan(A,B,(ta,tb)=>snd(ta,'f_slice',{end:tb,pan:PT})));
const bk=ES=>clamp(ES/4)*(ES<DIE?1:Math.exp(-(ES-DIE)/2.5))*.9+.1;
esSpan(.4,DIE+5,(ta,tb,ea,eb)=>snd(ta,'f_blood',{end:tb,k0:bk(ea),k1:bk(eb),pan:PT}));
// los goterones al suelo y el hilo hacia el desagüe
for(let ES=11.6,i=0;ES<DIE+6;ES+=.35+.5*hash(i*1.7),i++)esT(ES).forEach(t=>snd(t,'k_drip',{gain:.8,pan:PT-.05}));
esSpan(15,DIE+6,(ta,tb,ea)=>snd(ta,'k_stream',{end:tb,tau0:ea-15+1.4,gain:.9,pan:PT}));
// abre los ojos; llora con la boca cerrada; los dedos que tiemblan contra el acero
esT(EYE_OPEN).forEach(t=>{snd(t,'k_lid',{gain:1.4,pan:PH});snd(t+.05,'z_sting',{gain:.9})});
esSpan(EYE_OPEN+.6,DIE-.2,(ta,tb)=>snd(ta,'f_sob',{end:tb,pan:PH,muf:1}));
for(let ES=ES_OF.look(3.7),i=0;ES<DIE+.8;ES+=.5+.6*hash(i*2.3),i++)esT(ES).forEach(t=>snd(t,'k_slap',{gain:.35,pan:PT}));
// la mirada a la cámara
esT(LOOK_AT[0]).forEach(t=>{snd(t,'hit2');snd(t+.02,'z_sting',{gain:1.1});snd(t+.3,'tinnitus',{end:esT(LOOK_BACK[1])[0]||t+2})});
// el zumbido que sube desde el primer corte hasta que se muere
esSpan(0,DIE+.3,(ta,tb,ea,eb)=>snd(ta,'e_drone',{end:tb,k0:.3+.9*ea/DIE,k1:.3+.9*eb/DIE,cut:tb}));
// ---------- el gancho ----------
{const t0=LT(0);snd(t0+.02,'hit2');snd(t0+1.9,'z_sting',{gain:.9});zoomS(t0,[[3.6,4.4],[5.5,8.1]]);snd(t0+5.5,'z_sting',{gain:.7})}
// ---------- los insertos ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.35,'z_stamp');snd(t0+.9,'pen',{end:t0+1.3,rate:3,gain:.3});snd(t0+1.1,'pen',{end:t0+2.2,rate:2.6,gain:.28});
  [3.0,3.9,4.8].forEach(a=>{snd(t0+a-.55,'pen',{end:t0+a-.15,rate:2.6,gain:.27});snd(t0+a-.3,'z_marker',{end:t0+a+.1,gain:.45});snd(t0+a,'pen',{end:t0+a+.5,rate:3.2,gain:.3})});
  snd(t0+5.6,'z_marker',{end:t0+6.2,gain:.7});snd(t0+5.65,'z_sting',{gain:.6})}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.35,'z_stamp');[[.5,1.2],[1.1,2.1],[4.6,5.2],[5.0,5.7],[5.5,5.9]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.27}));
  [[2.5,3.2],[3.2,3.9],[3.9,4.7]].forEach(([a,b])=>snd(t0+a,'z_marker',{end:t0+b,gain:.65}));snd(t0+5.0,'z_sting',{gain:.7})}
// ---------- la camilla entra por la puerta de vaivén ----------
{const t0=LT(3);snd(t0+1.85,'f_door',{pan:PDOOR,gain:1.5});snd(t0+2.15,'f_wheels',{end:t0+4.95,pan:-.35,gain:1.8});snd(t0+2.4,'f_bag',{end:t0+3.0,amp:.03,pan:-.3,gain:1.4});snd(t0+.3,'e_drone',{end:LT(4),k0:.15,k1:.4,cut:LT(4)});
  for(let u=2.2,i=0;u<4.9;u+=.42,i++)snd(t0+u,'step',{surf:'tile',gain:.55,pan:-.5+.3*(u-2.2)/2.7});
  for(let u=5.45,i=0;u<6.8;u+=.45,i++)snd(t0+u,'step',{surf:'tile',gain:.48,pan:-.3-.12*i});snd(t0+6.35,'f_door',{close:1,pan:PDOOR,gain:1.4})}
// ---------- la bolsa se mueve ----------
{const t0=LT(4),t1=LT(5);[[.65,1.35,.065],[1.55,2.05,.05],[2.35,2.95,.085]].forEach(([a,b,A])=>snd(t0+a,'f_bag',{end:t0+b,amp:A,pan:PGUR}));
  snd(t0+.7,'z_sting',{gain:.85});snd(t0+2.4,'hit2');snd(t0+.7,'e_drone',{end:t1,k0:.4,k1:1.1,cut:t1});zoomS(t0,[[0,1.2],[1.2,3.6]])}
// ---------- «son gases»: aprieta la bolsa; luego el cuerpo ya en la mesa y los guantes ----------
{const t0=LT(5);snd(t0+.35,'f_bag',{end:t0+1.1,amp:.04,pan:PGUR,gain:1.4});snd(t0+.45,'f_gas',{pan:PGUR,gain:1.8});snd(t0,'e_drone',{end:t0+1.84,k0:.4,k1:.6,cut:t0+1.84});snd(t0+1.15,'k_cloth',{end:t0+1.8,v:.5,pan:PGUR});
  const v0=t0+1.84;snd(v0,'hit');for(let v=.1,i=0;v<2.2;v+=.45,i++)snd(v0+v,'step',{surf:'tile',gain:.28,pan:-.3-.1*i});snd(v0+.6,'f_door',{pan:PDOOR,gain:.7});snd(v0+2.4,'f_door',{close:1,pan:PDOOR,gain:.6});
  snd(v0+.35,'f_glove',{pan:PTR,gain:1.6});snd(v0+1.35,'f_glove',{pan:PTR,gain:1.5})}
// ---------- las líneas con el rotulador ----------
{const t0=LT(6);snd(t0+.35,'f_cap',{pan:PT});[[.6,1.9],[2.05,3.3],[3.45,4.95]].forEach(([a,b])=>snd(t0+a,'z_marker',{end:t0+b,gain:.95}));zoomS(t0,[[0,1.5]]);snd(t0,'e_drone',{end:LT(7),k0:.2,k1:.55,cut:LT(7)});snd(t0+4.6,'z_sting',{gain:.55})}
// ---------- el corte, los ojos, la mirada, «no hice nada» ----------
{const t0=LT(7);snd(t0+.3,'z_sting',{gain:1});zoomS(t0,[[0,1.4],[2.3,3.0]])}
{const t0=LT(8);zoomS(t0,[[0,.5],[.5,3.2]])}
{const t0=LT(9);zoomS(t0,[[1.0,2.4],[3.4,4.2]])}
{const t0=LT(10);zoomS(t0,[[0,1.2]]);esT(DIE).forEach(t=>snd(t+.4,'sub',{end:LT(11)-.05,cut:LT(11)}))}
// ---------- la cinta guardada ----------
{const t0=LT(11);snd(t0+.1,'f_vhs');snd(t0+.4,'paper');snd(t0+1.5,'z_sting',{gain:.55});snd(t0+2.0,'sub',{end:LT(12)-.05,cut:LT(12)})}
// ---------- 2026: el latido del celador, ahogado, cada vez más rápido ----------
{let t=LT(12)+1.6;const tE=LT(15)+L15_END;while(t<tE){const k=clamp((t-LT(12))/(tE-LT(12)));snd(t,'f_heart',{muf:1,gain:.55+.5*k});t+=1/(1.05+1.0*k*k)}}
{const t0=LT(12),t1=LT(13);snd(t0+.05,'hit');zoomS(t0,[[1.3,3.0]]);snd(t0+3.0,'z_sting',{gain:.9});snd(t0+3.0,'e_drone',{end:t1,k0:.3,k1:.8})}
{const t0=LT(13),t1=LT(14);snd(t0,'e_drone',{end:t1,k0:.8,k1:1.0});snd(t0+1.05,'k_lid',{gain:1.2,pan:PH});snd(t0+1.3,'f_sob',{end:t0+3.2,muf:1,gain:.8,pan:PH});zoomS(t0,[[1.9,2.6]]);snd(t0+1.9,'tinnitus',{end:t1-.1})}
{const t0=LT(14),t1=LT(15);snd(t0+.3,'k_cloth',{end:t0+.9,v:.5,pan:PTR});snd(t0+.95,'f_clink',{scrape:1,pan:PTR});zoomS(t0,[[0,1.2],[2.0,3.2]]);snd(t0+1.95,'z_sting',{gain:.95});
  snd(t0+2.5,'glitch');snd(t0+2.5,'hit2');snd(t0+2.5,'z_static',{end:t0+2.8});snd(t0+2.8,'glitch');snd(t0,'e_drone',{end:t1,k0:1.0,k1:1.3})}
{const t0=LT(15),tE=t0+L15_END;snd(t0,'e_drone',{end:tE,k0:1.3,k1:1.9,cut:tE});[.15,.6].forEach((u,i)=>snd(t0+u,'step',{surf:'tile',gain:.36,pan:PT+.1}));zoomS(t0,[[1.0,1.6],[3.5,4.0],[5.5,5.8],[6.9,7.3]]);
  snd(t0+1.4,'z_sting',{gain:.9});snd(t0+L15_CUT,'f_slice',{end:t0+L15_CUT+2.3,pan:PT});snd(t0+L15_CUT+2.6,'f_slice',{end:tE,pan:PT,cut:tE});snd(t0+L15_CUT+.4,'f_blood',{end:tE,k0:.3,k1:1.0,pan:PT,cut:tE});
  snd(t0+L15_CUT+.45,'k_lid',{gain:1.4,pan:PH});snd(t0+L15_CUT+.5,'z_sting',{gain:1.1});snd(t0+L15_CUT+.6,'f_sob',{end:tE,muf:1,gain:1,pan:PH,cut:tE});
  snd(t0+L15_LOOK[0],'hit2');snd(t0+L15_LOOK[0]+.02,'z_sting',{gain:1.2});snd(t0+L15_LOOK[0]+.2,'tinnitus',{end:tE});
  snd(tE,'z_tapecut');snd(tE,'z_static',{end:t0+L15_TITLE+.05});snd(t0+L15_TITLE,'hit');snd(t0+L15_TITLE,'w_title')}
CUTS.forEach(t=>snd(t-.02,"glitch"));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
