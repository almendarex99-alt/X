// S15 · "NINGUNA VOLVÍA" · Nº 2/100 — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche)
// en una casa aislada del Pirineo de Huesca, febrero de 2001: CAM 1 en la borda, mirando a la puerta de la casa (la nieve, la leñera,
// la chimenea) y CAM 2 en la entrada (la puerta, el llavero, la escalera empinada del desván y su trampilla).
// Hecho real de partida: Hinterkaifeck (Baviera, 1922). Días antes del crimen, el granjero contó que había huellas en la nieve que
// venían del bosque y ninguna volvía, que oía pasos en el desván y que le faltaba una llave; después alguien dio de comer a los
// animales y salía humo por la chimenea. El resto (Huesca, 2001, las cámaras) es ficción.
// Consecuencias que se quedan: las huellas se quedan en la nieve hasta que nieva otra vez; las huellas mojadas se secan en manchas;
// el llavero se queda sin las llaves; la manta y la lata se quedan en el suelo; la leñera tiene cada vez menos leña.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['NINGUNA','*VOLVÍA*'];window.COVER_TAG='Nº 2/100';window.COVER_Y=[1090,1300];window.COVER_TAG_Y=170;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
const WT=(i,s)=>LT(i)+s;
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600)%24)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
const ABS=(day,s)=>day*86400+s;
// ================== LOS MOMENTOS ==================
// Cada plano enseña un momento con su cámara, su fecha, su hora de grabador (s0 = hora en u = 0) y su luz.
// day: el día del mes (2001); 2026 va aparte (day 900 = 08-12-2026, 901 = 09-12-2026)
const DAYS={
  hook:{date:'04-02-2001',day:4,s0:hms(3,20,0)-3.7,mode:'ir',cam:1},    night:{date:'04-02-2001',day:4,s0:hms(3,20,0)-1.8,mode:'ir',cam:1},
  set1:{date:'02-02-2001',day:2,s0:hms(16,32,10),mode:'bare',cam:1},     set2:{date:'02-02-2001',day:2,s0:hms(16,32,10)+5.85,mode:'lit',cam:2},
  own:{date:'03-02-2001',day:3,s0:hms(9,40,52),mode:'day',cam:1},
  inside:{date:'04-02-2001',day:4,s0:hms(3,20,18),mode:'ir',cam:2},
  keys:{date:'05-02-2001',day:5,s0:hms(9,12,40),mode:'day',cam:2},       guards:{date:'05-02-2001',day:5,s0:hms(12,41,5),mode:'day',cam:2},
  leave:{date:'05-02-2001',day:5,s0:hms(17,56,30),mode:'dusk',cam:1},
  climax:{date:'06-02-2001',day:6,s0:hms(3,19,57),mode:'ir',cam:2},
  morning:{date:'06-02-2001',day:6,s0:hms(8,43,12),mode:'day',cam:1},
  endDay:{date:'08-12-2026',day:900,s0:hms(13,12,40),mode:'day',cam:1}, endNight:{date:'09-12-2026',day:901,s0:hms(3,20,0)-4.7,mode:'ir',cam:1}};
// la hora del grabador (con avance rápido en algunos tramos: [u0,u1,velocidad])
const LAPSE={own:[[1.5,4.6,3]],leave:[[3.2,5.25,120]]};
function clockOf(mo,u){const D=DAYS[mo];let s=D.s0+u;(LAPSE[mo]||[]).forEach(([a,b,k])=>{if(u>a)s+=(Math.min(u,b)-a)*(k-1)});return s}
const lapseOf=(mo,u)=>{let r=null;(LAPSE[mo]||[]).forEach(([a,b,k])=>{if(u>a&&u<b)r='x'+k});return r};
const absOf=(mo,u)=>ABS(DAYS[mo].day,clockOf(mo,u));
// ---- CAM 1: las huellas del forastero (r = 0 a las 03:20:00 del 04-02) ----
const STR_N=9,STR_DT=.42;
// ---- CAM 1: la salida a por leña del día 3 (tau = 0 cuando abre la puerta; la grabación va a x3) ----
const OWN_T0=ABS(3,hms(9,40,52)+1.5);
const TRIP={open:[0,.5],out:[.5,4.0],pick:[4.0,5.6],back:[5.6,9.0],close:[9.0,9.5]};
// ---- CAM 1: la noche del 05 al 06: sale «a por leña» sin nadie (la misma ruta) — sólo se ven sus huellas por la mañana ----
const CLX_T0=ABS(6,hms(3,20,9));
// ---- CAM 1: 2026 (u de la línea 14) ----
const E_CUT=4.22,E_OPEN=[4.7,5.3],E_OUT=[5.5,7.8],E_LIFT=[7.85,8.5],E_BACK=[8.6,10.9],E_CLOSE=[11.05,11.55],E_SMOKE=11.8,E_TOCAM=[12.15,13.15],E_STATIC=13.4,E_TITLE=13.8;
// ---- CAM 2: la primera noche (u de la línea 7; la línea 8 sigue la misma grabación) ----
const IN_FLOOR0=2.3,IN_DT=.29;                                   // la primera huella mojada y el paso
const U8=t=>t-LT(8)+(LT(8)-LT(7));                               // la línea 8 sigue la grabación de la 7
const HT_JIG=[7.0,7.45],HT_DUST=[8.0,10.4];                      // la trampilla se entreabre y se cierra; el polvo de los pasos de arriba (u de la 7)
// ---- CAM 2: las llaves (u de la línea 9) y la Guardia Civil (u de la línea 10) ----
const K_REACH=[0,.9],K_POCK=[1.0,1.7],K_WALK=[1.75,3.0],K_OPEN=[3.0,3.5];
const G_CLIMB=[0,1.5],G_LOOK=[1.5,3.6],G_BLANK=3.9,G_CAN=4.5,G_KEYS=5.75,G_DOWN=[6.35,8.0];
// ---- CAM 2: la noche del final (u de la línea 12) ----
const C_DUST=3.9,C_LID=[4.4,5.35],C_STAIR=[6.1,8.4],C_FLOOR=[8.55,9.55],C_LOCK=9.8,C_DOOR=[10.05,10.75],C_STATIC=11.05;
// ---- CAM 1: por la mañana (u de la línea 13) ----
const HOOK_END=LE(0);
function lineItem(Q,pts,col,wid,o={}){const n=pts.length,m=pts[n>>1];Q.push({p:[pts[0],m,pts[n-1]],c:[0,0,0],a:0,bias:o.bias||.1,f:(g,K,it)=>{const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))return;
  g.strokeStyle=o.raw?col:rgba(col.map(v=>v*Math.min(1.2,it.L+.15)),1);g.lineWidth=Math.max(1,K.F*wid/it.d);g.lineCap='round';g.beginPath();sp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}
function cube(Q,S,u0,u1,y0,y1,s0,s1,c,o={}){const b=o.bias||0;Q.push({p:hq(S,u0,u1,y1,s0,s1),c:c.map(v=>v*1.1),bias:b});Q.push({p:vq(S,u0,u1,y0,y1,s0),c:c.map(v=>v*.92),bias:b,f:o.front,S,s0,u0,u1,y0,y1});
  Q.push({p:vq(S,u0,u1,y0,y1,s1),c:c.map(v=>v*.6),bias:b});Q.push({p:wq(S,u0,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideL,S,u:u0,s0,s1,y0,y1});Q.push({p:wq(S,u1,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideR,S,u:u1,s0,s1,y0,y1})}
function wallThing(Q,S,side,w,s0,s1,y0,y1,c,dw,dh,fn,o={}){const u=side*(w-.012-(o.off||0));Q.push({p:wq(S,u,y0,y1,s0,s1),c,e:o.e,bias:.2+(o.bias||0),f:(g,K,it,q,env)=>{const f=faceW(S,u,s0,s1,y0,y1);texQuad(g,K,f,dw,dh,gg=>fn(gg,it,K,env))}})}
function limb(g,P,Wd,c0,c1,c2){const n=P.length,Lp=[],Rp=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;Lp.push([P[i][0]+nx*Wd[i]/2,P[i][1]+ny*Wd[i]/2]);Rp.push([P[i][0]-nx*Wd[i]/2,P[i][1]-ny*Wd[i]/2])}
  const k=n>>1,gr=g.createLinearGradient(Lp[k][0],Lp[k][1],Rp[k][0],Rp[k][1]);gr.addColorStop(0,c0);gr.addColorStop(.42,c1);gr.addColorStop(1,c2||c0);g.fillStyle=gr;
  const sm=(Q,first)=>{if(first)g.moveTo(Q[0][0],Q[0][1]);else g.lineTo(Q[0][0],Q[0][1]);for(let i=1;i<Q.length-1;i++)g.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);g.lineTo(Q[Q.length-1][0],Q[Q.length-1][1])};
  g.beginPath();sm(Lp,true);const e=P[n-1];g.arc(e[0],e[1],Wd[n-1]/2,Math.atan2(Lp[n-1][1]-e[1],Lp[n-1][0]-e[0]),Math.atan2(Rp[n-1][1]-e[1],Rp[n-1][0]-e[0]),false);sm(Rp.slice().reverse(),false);
  const s0=P[0];g.arc(s0[0],s0[1],Wd[0]/2,Math.atan2(Rp[0][1]-s0[1],Rp[0][0]-s0[0]),Math.atan2(Lp[0][1]-s0[1],Lp[0][0]-s0[0]),false);g.closePath();g.fill()}
function headsetObj(c,x,y,sc,rot){c.save();c.translate(x,y);c.rotate(rot);c.strokeStyle='#0b0b0e';c.lineWidth=sc*.03;c.beginPath();c.arc(0,0,sc*.1,Math.PI*1.05,Math.PI*1.95);c.stroke();[-1,1].forEach(sd=>{c.fillStyle='#0d0d10';c.beginPath();c.ellipse(sd*sc*.1,sc*.02,sc*.035,sc*.05,0,0,7);c.fill();c.strokeStyle='rgba(180,80,255,.9)';c.lineWidth=sc*.01;c.beginPath();c.ellipse(sd*sc*.1,sc*.02,sc*.025,sc*.038,0,0,7);c.stroke()});c.restore()}


// ================== MOTOR DE PERSONAJES ==================
// estado: x,z (cadera sobre el suelo), hy (altura de cadera), f (orientación ±1, continua al girar), lean, head (±1 mira atrás), tilt (cabeza abajo),
// feet:[[x,y],[x,y]] (mundo), hands:[H,H] con H={w:[x,y]} | {l:[lx,y]}, item:'phone'|null, light 0..1, phoneOn
const LNA={th:.46,sh:.46,ua:.3,fa:.28,torso:.5,head:.1,hip:.93};
function ikJ(a,b,l1,l2,pick){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);d=Math.min(Math.max(d,Math.abs(l1-l2)+1e-3),l1+l2-1e-4);const th=Math.atan2(dy,dx),al=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));
  return pick([a[0]+l1*Math.cos(th+al),a[1]+l1*Math.sin(th+al)],[a[0]+l1*Math.cos(th-al),a[1]+l1*Math.sin(th-al)])}
const cp=o=>JSON.parse(JSON.stringify(o));
function handW(st,h){return h.w?h.w.slice():[st.x+st.f*h.l[0],h.l[1]]}
function mkChar(cfg,init,kfs){const C={cfg,segs:[]};let S=cp(init);kfs.sort((a,b)=>a.t-b.t);
  kfs.forEach(kf=>{const S0=cp(S);let S1=cp(S0),t1=kf.t+(kf.dur||0);
    if(kf.walk){const w=kf.walk,dx=w.to-S0.x,v=(w.v||1.25)*cfg.s,T=Math.abs(dx)/v;t1=kf.t+T;S1.x=w.to;S1.z=w.z??S0.z;S1.f=Math.sign(dx)||S0.f;
      S1.feet=[[w.to+S1.f*.03*cfg.s,.08*cfg.s],[w.to-S1.f*.04*cfg.s,.08*cfg.s]];S1.hands=[{l:[.06*cfg.s,.86*cfg.s+(cfg.s<1?.0:0)]},{l:[-.02*cfg.s,.88*cfg.s]}].map(h=>({l:[h.l[0],h.l[1]]}));S1.hy=LNA.hip*cfg.s;S1.lean=.04;
      // pasos: un sonido cada vez que un pie se apoya
      const L=.62*cfg.s;for(let d=L/2;d<Math.abs(dx)-.05;d+=L)snd(kf.t+d/v,'step',{surf:w.surf||cfg.surf||'wood',kid:cfg.s<1,creak:w.creak});snd(t1-.05,'step',{surf:w.surf||cfg.surf||'wood',soft:1})}
    else{const st=kf.set||{};Object.keys(st).forEach(k=>{if(k==='hands'){S1.hands=st.hands.map((h,i)=>h===null?S0.hands[i]:h)}else if(k==='feet'){S1.feet=st.feet.map((p,i)=>p===null?S0.feet[i]:p)}else S1[k]=cp(st[k])})}
    (kf.snd||[]).forEach(([dt,type,o])=>snd(kf.t+dt,type,o||{}));C.segs.push({t0:kf.t,t1,S0,S1,kf});S=S1});C.init=init;return C}
function evalChar(C,t){let seg=null;for(const sg of C.segs){if(sg.t0<=t)seg=sg;else break}if(!seg)return cp(C.init);const {S0,S1,kf}=seg;if(t>=seg.t1){const S=cp(S1);return S}
  const k=(t-seg.t0)/Math.max(1e-3,seg.t1-seg.t0),s=C.cfg.s;
  if(kf.walk){const v=(kf.walk.v||1.25)*s,d=(t-seg.t0)*v,dir=Math.sign(kf.walk.to-S0.x)||1,L=.62*s,tot=Math.abs(kf.walk.to-S0.x);const S=cp(S0);S.f=dir;S.x=S0.x+dir*d;S.z=lerp(S0.z,S1.z,ease(clamp(d/tot)));S.lean=.07;S.head=S0.head<0&&k<.3?S0.head:1;
    S.hy=LNA.hip*s-.025*s*Math.abs(Math.sin(d/L*Math.PI));const ramp=clamp(d/(.35*s))*clamp((tot-d)/(.35*s));
    S.feet=[0,1].map(j=>{const ph=((d+j*L)%(2*L))/(2*L);let fd,fy=.08*s;if(ph<.5){fd=d-ph*2*L+L/2}else{const d0=d-(ph-.5)*2*L-L,kk=(ph-.5)*2;fd=lerp(d0+L/2,d0+2.5*L,ease(kk));fy=.08*s+.11*s*Math.sin(Math.PI*kk)}
      const ri=clamp(d/(.35*s)),ro=clamp((tot-d)/(.35*s));let px=S0.x+dir*fd,py=fy;if(ri<1){px=lerp(S0.feet[j][0],px,ri);py=lerp(.08*s,py,ri)}if(ro<1){px=lerp(S1.feet[j][0],px,ro);py=lerp(.08*s,py,ro)}return [px,py]});
    const sw=Math.sin(d/L*Math.PI)*ramp;S.hands=S0.hands.map((h,i)=>h.keep?h:{l:[.06*s+(i?1:-1)*.18*s*sw,.86*s+.03*s*Math.abs(sw)]});if(S0.item==='phone')S.hands[1]={l:[.3*s,1.12*s]};return S}
  const e=kf.ease==='lin'?k:ease(k),S=cp(S0);['x','z','hy','f','lean','head','tilt','light','reach','crouch'].forEach(q=>{if(typeof S0[q]==='number'&&typeof S1[q]==='number')S[q]=lerp(S0[q],S1[q],e)});
  S.feet=S0.feet.map((p,i)=>{const q=S1.feet[i],lift=kf.step?Math.sin(Math.PI*e)*.06*s:0;return [lerp(p[0],q[0],e),lerp(p[1],q[1],e)+lift]});
  S.hands=S0.hands.map((h,i)=>{const a=handW(S0,h),b=handW(S1,S1.hands[i]);return {w:[lerp(a[0],b[0],e),lerp(a[1],b[1],e)+(kf.arc?Math.sin(Math.PI*e)*kf.arc:0)]}});
  if(kf.flip)S.f=Math.cos(Math.PI*e)*S0.f;['item','hs','phoneOn'].forEach(q=>{S[q]=e<.5?S0[q]:S1[q]});return S}
// ---------- dibujo de un personaje de perfil ----------
const [CH,chx]=OFF(W,H);
function drawPerson(g,K,st,cfg,light,t){const c=chx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.globalCompositeOperation='source-over';
  const s=cfg.s,f=st.f,fs=f>=0?1:-1,fa=Math.max(Math.abs(f),.18)*fs,zc=st.z,hipW=[st.x,st.hy],X=(wx,wy)=>{const p=K.P(wx,wy,zc);return p?[p[0],p[1]]:[0,0]},Lp=(lx,y)=>X(st.x+fa*lx,y);
  const pr=K.P(st.x,.9*s,zc);if(!pr)return;const sc=K.F/pr[2];const toL=w=>[(w[0]-st.x)/fa,w[1]];
  const lean=st.lean||0,sh=[Math.sin(lean)*LNA.torso*s,st.hy+Math.cos(lean)*LNA.torso*s],neck=[sh[0]+Math.sin(lean)*.07*s,sh[1]+.08*s],head=[neck[0]+.02*s,neck[1]+.11*s-(st.tilt||0)*.03*s];
  const legs=[0,1].map(j=>{const hp=[(j?-.03:.02)*s,st.hy],an=toL(st.feet[j]),kn=ikJ(hp,an,LNA.th*s,LNA.sh*s,(a,b)=>((an[0]-hp[0])*(a[1]-hp[1])-(an[1]-hp[1])*(a[0]-hp[0]))>0?a:b);return {hp,kn,an}});
  const arms=[0,1].map(j=>{const sp=[sh[0]+(j?-.04:.02)*s,sh[1]-.03*s],wr=toL(handW(st,st.hands[j])),el=ikJ(sp,wr,LNA.ua*s,LNA.fa*s,(light.elb&&light.elb[j])?((a,b)=>a[0]<b[0]?a:b):((a,b)=>(a[1]-a[0]*.6)<(b[1]-b[0]*.6)?a:b));return {sp,el,wr}});
  const Lm=(pts,w,c0,c1,c2)=>limb(c,pts.map(p=>Lp(p[0],p[1])),w.map(v=>v*sc*s),c0,c1,c2);
  const shoe=(an,dk)=>{const a=Lp(an[0]-.06*s,an[1]-.06*s),b=Lp(an[0]+.17*s,an[1]-.06*s),tp=Lp(an[0]+.12*s,an[1]+.01*s),bk=Lp(an[0]-.06*s,an[1]+.03*s);c.fillStyle=rgbm(cfg.shoe,dk);c.beginPath();c.moveTo(bk[0],bk[1]);c.lineTo(tp[0],tp[1]);c.quadraticCurveTo(b[0],tp[1],b[0],b[1]);c.lineTo(a[0],a[1]);c.closePath();c.fill();c.fillStyle='#202020';c.fillRect(Math.min(a[0],b[0]),a[1]-sc*.02*s,Math.abs(b[0]-a[0]),sc*.022*s)};
  const leg=(l,dk)=>{Lm([l.hp,l.kn,l.an],[.15,.11,.085],rgbm(cfg.pants,dk*.5),rgbm(cfg.pants,dk*1.05),rgbm(cfg.pants,dk*.45));shoe(l.an,dk)};
  const arm=(a,dk,j)=>{Lm([a.sp,a.el,a.wr],[.105,.085,.07],rgbm(cfg.top,dk*.55),rgbm(cfg.top,dk*1.1),rgbm(cfg.top,dk*.5));const h=Lp(a.wr[0],a.wr[1]),e=Lp(a.el[0],a.el[1]),an=Math.atan2(h[1]-e[1],h[0]-e[0]);if(!cfg.dress){c.save();c.translate(h[0],h[1]);c.rotate(an);c.fillStyle=rgbm(cfg.top,dk*.5);c.fillRect(-sc*.05*s,-sc*.04*s,sc*.035*s,sc*.08*s);c.restore()}c.save();c.translate(h[0],h[1]);c.rotate(an);c.fillStyle=rgbm(cfg.skin,dk*.95);c.beginPath();c.ellipse(sc*.045*s,0,sc*.055*s,sc*.038*s,0,0,7);c.fill();
    if(j===(cfg.itemHand??1)&&st.item==='phone'){c.fillStyle='#111';c.fillRect(sc*.03*s,-sc*.06*s,sc*.05*s,sc*.1*s);if(st.phoneOn){c.fillStyle='rgba(150,210,255,.9)';c.fillRect(sc*.035*s,-sc*.055*s,sc*.04*s,sc*.085*s)}}c.restore()};
  arm(arms[1],.65,1);leg(legs[1],.7);
  // pelvis: une el torso con el arranque de los muslos (sin ella, al sentarse se ve la silla entre la cadera y la pierna)
  if(!cfg.dress){const pc=[],N=18;for(let i=0;i<N;i++){const a=i/N*Math.PI*2;pc.push(Lp(-.006*s+Math.cos(a)*.123*s,st.hy-.012*s+Math.sin(a)*.082*s))}
    const pg=c.createLinearGradient(Lp(-.13*s,st.hy)[0],0,Lp(.12*s,st.hy)[0],0);pg.addColorStop(0,rgbm(cfg.pants,.5));pg.addColorStop(.55,rgbm(cfg.pants,.95));pg.addColorStop(1,rgbm(cfg.pants,.62));c.fillStyle=pg;
    c.beginPath();pc.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
  const tp=[Lp(-.11*s,st.hy),Lp(.12*s,st.hy),Lp(sh[0]+.13*s,sh[1]-.06*s),Lp(sh[0]+.04*s,sh[1]+.05*s),Lp(sh[0]-.13*s,sh[1]+.02*s),Lp(sh[0]-.15*s,sh[1]-.1*s)];const tg=c.createLinearGradient(tp[5][0],0,tp[2][0],0);tg.addColorStop(0,rgbm(cfg.top,.6));tg.addColorStop(.5,rgbm(cfg.top,1.15));tg.addColorStop(1,rgbm(cfg.top,.75));c.fillStyle=tg;
  c.beginPath();c.moveTo(tp[0][0],tp[0][1]);tp.slice(1).forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill();
  if(cfg.hood&&!cfg.hoodUp){const P=(x,y)=>Lp(x,y),n0=P(neck[0]-.03*s,neck[1]),a1=P(sh[0]-.16*s,sh[1]+.1*s),a2=P(sh[0]-.22*s,sh[1]-.02*s),a3=P(sh[0]-.18*s,sh[1]-.15*s),a4=P(sh[0]-.08*s,sh[1]-.12*s),a5=P(sh[0]-.02*s,sh[1]-.02*s);
    c.fillStyle=rgbm(cfg.top,.72);c.beginPath();c.moveTo(n0[0],n0[1]);c.quadraticCurveTo(a1[0],a1[1],a2[0],a2[1]);c.quadraticCurveTo(a3[0],a3[1],a4[0],a4[1]);c.quadraticCurveTo(a5[0],a5[1],n0[0],n0[1]);c.fill();
    const f1=P(sh[0]-.06*s,sh[1]+.02*s),f2=P(sh[0]-.17*s,sh[1]-.06*s);c.strokeStyle=rgbm(cfg.top,.45);c.lineWidth=Math.max(1,sc*.012*s);c.beginPath();c.moveTo(f1[0],f1[1]);c.quadraticCurveTo(a2[0],a2[1],f2[0],f2[1]);c.stroke()}
  // costuras de la ropa: cremallera, bolsillo y bajo de la sudadera (siguen al torso)
  if(!cfg.dress){const z1=Lp(sh[0]+.1*s,sh[1]-.03*s),z2=Lp(.11*s,st.hy+.03*s);c.strokeStyle=rgbm(cfg.top,.42);c.lineWidth=Math.max(1,sc*.008*s);c.beginPath();c.moveTo(z1[0],z1[1]);c.lineTo(z2[0],z2[1]);c.stroke();
    const b1=Lp(-.11*s,st.hy+.05*s),b2=Lp(.12*s,st.hy+.05*s);c.lineWidth=Math.max(1.5,sc*.02*s);c.strokeStyle=rgbm(cfg.top,.55);c.beginPath();c.moveTo(b1[0],b1[1]);c.lineTo(b2[0],b2[1]);c.stroke();
    if(cfg.hood){const k1=Lp(.11*s,st.hy+.2*s),k2=Lp(.02*s,st.hy+.13*s),k3=Lp(.03*s,st.hy+.06*s);c.lineWidth=Math.max(1,sc*.008*s);c.strokeStyle=rgbm(cfg.top,.5);c.beginPath();c.moveTo(k1[0],k1[1]);c.quadraticCurveTo(k2[0],k2[1],k3[0],k3[1]);c.stroke()}}
  if(cfg.print){const pc=Lp(sh[0]*.5+.03*s,st.hy+.3*s);c.fillStyle=cfg.print;c.beginPath();c.arc(pc[0],pc[1],sc*.035*s,0,7);c.fill()}
  leg(legs[0],1);
  if(cfg.dress){const kF=legs[0].kn[0]>legs[1].kn[0]?legs[0].kn:legs[1].kn,kB=kF===legs[0].kn?legs[1].kn:legs[0].kn;const hb=Lp(-.17*s,st.hy+.08*s),hf=Lp(.16*s,st.hy+.08*s),eF=Lp(kF[0]+.08*s,kF[1]+.05*s),eB=Lp(kB[0]-.09*s,kB[1]+.05*s),mid=Lp((kF[0]+kB[0])/2,Math.min(kF[1],kB[1])+.0*s);
    const dg=c.createLinearGradient(hb[0],0,hf[0],0);dg.addColorStop(0,rgbm(cfg.top,.6));dg.addColorStop(.5,rgbm(cfg.top,1.25));dg.addColorStop(1,rgbm(cfg.top,.7));c.fillStyle=dg;c.beginPath();c.moveTo(hb[0],hb[1]);c.lineTo(hf[0],hf[1]);c.quadraticCurveTo((hf[0]+eF[0])/2+sc*.01,(hf[1]+eF[1])/2,eF[0],eF[1]);c.quadraticCurveTo(mid[0],mid[1]+sc*.03*s,eB[0],eB[1]);c.quadraticCurveTo((hb[0]+eB[0])/2-sc*.01,(hb[1]+eB[1])/2,hb[0],hb[1]);c.closePath();c.fill();
    c.strokeStyle=rgbm(cfg.top,.35);c.lineWidth=Math.max(1,sc*.008*s);const f1=Lp(0,st.hy+.02*s);c.beginPath();c.moveTo(f1[0],f1[1]);c.quadraticCurveTo(mid[0],(f1[1]+mid[1])/2,mid[0],mid[1]);c.stroke()}
  const ht=st.head??1,hc=Lp(head[0],head[1]),r=sc*.1*s*(cfg.headK||1),hfs=fa*ht>=0?1:-1;c.save();c.translate(hc[0],hc[1]);const nk=Lp(neck[0],neck[1]);c.restore();{const nb=Lp(sh[0]+.01*s,sh[1]-.02*s),nt=Lp(head[0]-.01*s,head[1]-.06*s*(cfg.headK||1));limb(c,[nb,[(nb[0]+nt[0])/2,(nb[1]+nt[1])/2],nt],[sc*.085*s,sc*.07*s,sc*.065*s],rgbm(cfg.skin,.62),rgbm(cfg.skin,.9),rgbm(cfg.skin,.6));c.strokeStyle=rgbm(cfg.dress?cfg.top:cfg.top,.5);c.lineWidth=Math.max(1.5,sc*.02*s);c.beginPath();c.ellipse(nb[0],nb[1],sc*.055*s,sc*.02*s,0,0,7);c.stroke()}c.save();c.translate(hc[0],hc[1]);
  c.rotate((st.tilt||0)*.35*hfs);c.scale(hfs*Math.max(.25,Math.abs(ht)),1);const hg=c.createRadialGradient(r*.3,-r*.3,r*.1,0,0,r*1.1);hg.addColorStop(0,rgbm(cfg.skin,1.15));hg.addColorStop(1,rgbm(cfg.skin,.7));c.fillStyle=hg;
  c.beginPath();c.arc(0,0,r,0,7);c.fill();c.beginPath();c.moveTo(r*.55,-r*.2);c.lineTo(r*1.1,r*.02);c.lineTo(r*.9,r*.2);c.quadraticCurveTo(r*.9,r*.75,r*.35,r*.95);c.lineTo(-r*.2,r*.9);c.closePath();c.fill();
  if(!cfg.noFace){c.fillStyle='#1a120e';c.beginPath();c.ellipse(r*.62,-r*.1,r*.09,r*(st.blink?.01:.06),0,0,7);c.fill();c.strokeStyle='#2a1a12';c.lineWidth=r*.07;c.beginPath();c.moveTo(r*.45,-r*.28);c.lineTo(r*.78,-r*(st.scared?.34:.26));c.stroke();
  c.strokeStyle='rgba(90,40,30,.6)';c.lineWidth=r*.05;c.beginPath();if(st.scared){c.ellipse(r*.78,r*.48,r*.06,r*.08,0,0,7)}else{c.moveTo(r*.68,r*.48);c.lineTo(r*.85,r*.46)}c.stroke();
  }
  c.fillStyle=cfg.hair;if(cfg.longHair){c.beginPath();c.moveTo(r*.3,-r*1.0);c.quadraticCurveTo(-r*1.3,-r*1.0,-r*1.05,r*1.6);c.lineTo(-r*.2,r*1.5);c.quadraticCurveTo(-r*.35,r*.3,-r*.25,-r*.1);c.quadraticCurveTo(r*.2,-r*.5,r*.85,-r*.45);c.quadraticCurveTo(r*.8,-r*.95,r*.3,-r*1.0);c.fill();c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=r*.04;for(let q=0;q<5;q++){c.beginPath();c.moveTo(r*(.2-q*.12),-r*.95);c.quadraticCurveTo(-r*(.9+q*.05),-r*.4,-r*(.7+q*.08),r*1.45);c.stroke()}}
  else{c.beginPath();c.moveTo(-r*1.02,r*.3);c.quadraticCurveTo(-r*1.15,-r*.9,r*.15,-r*1.12);c.quadraticCurveTo(r*.85,-r*1.0,r*.9,-r*.42);c.quadraticCurveTo(r*.5,-r*.62,r*.2,-r*.5);c.quadraticCurveTo(-r*.2,-r*.45,-r*.35,-r*.1);c.quadraticCurveTo(-r*.6,r*.2,-r*1.02,r*.3);c.fill();
    c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=r*.05;for(let q=0;q<4;q++){c.beginPath();c.moveTo(-r*(.8-q*.25),-r*(.6+q*.1));c.quadraticCurveTo(-r*(.3-q*.2),-r*1.0,r*(.3+q*.12),-r*(.95-q*.08));c.stroke()}
    if(!cfg.hoodUp){c.fillStyle=rgbm(cfg.skin,.82);c.beginPath();c.ellipse(-r*.12,r*.08,r*.15,r*.21,-.1,0,7);c.fill();c.strokeStyle=rgbm(cfg.skin,.55);c.lineWidth=r*.04;c.beginPath();c.ellipse(-r*.1,r*.08,r*.08,r*.13,-.1,-1.2,2.2);c.stroke();c.fillStyle=cfg.hair;c.fillRect(-r*.05,-r*.25,r*.1,r*.32)}}
  if(cfg.hairFace){c.fillStyle=cfg.hair;c.beginPath();c.moveTo(-r*.2,-r*1.08);c.quadraticCurveTo(r*.9,-r*1.15,r*1.12,-r*.1);c.quadraticCurveTo(r*1.25,r*.9,r*.95,r*2.1);c.lineTo(r*.2,r*2.2);c.quadraticCurveTo(r*.45,r*.6,r*.1,-r*.2);c.closePath();c.fill();
    c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=r*.04;for(let q=0;q<5;q++){c.beginPath();c.moveTo(r*(.1+q*.18),-r*.9);c.quadraticCurveTo(r*(.6+q*.12),r*.4,r*(.4+q*.14),r*2.0);c.stroke()}}
  if(cfg.hoodUp){const hc2=rgbm(cfg.top,.78);c.fillStyle=hc2;c.beginPath();c.moveTo(r*.78,-r*.5);c.quadraticCurveTo(r*.55,-r*1.38,-r*.45,-r*1.32);c.quadraticCurveTo(-r*1.5,-r*1.0,-r*1.28,r*.45);c.quadraticCurveTo(-r*1.12,r*1.2,-r*.3,r*1.25);c.lineTo(-r*.15,r*.62);c.quadraticCurveTo(-r*.8,-r*.05,-r*.35,-r*.78);c.quadraticCurveTo(r*.25,-r*1.08,r*.78,-r*.5);c.fill();c.strokeStyle=rgbm(cfg.top,.45);c.lineWidth=r*.08;c.beginPath();c.moveTo(r*.78,-r*.5);c.quadraticCurveTo(r*.25,-r*1.08,-r*.35,-r*.78);c.stroke();
    if(cfg.noFace){c.fillStyle='rgba(0,0,0,.78)';c.beginPath();c.ellipse(r*.35,r*.05,r*.62,r*.72,0,0,7);c.fill()}}
  if(st.hs==='head'){c.strokeStyle='#0b0b0e';c.lineWidth=r*.22;c.beginPath();c.arc(-r*.05,-r*.05,r*1.08,Math.PI*1.12,Math.PI*1.95);c.stroke();c.fillStyle='#0d0d10';c.beginPath();c.ellipse(-r*.1,r*.05,r*.34,r*.42,0,0,7);c.fill();c.strokeStyle='rgba(180,80,255,.95)';c.lineWidth=r*.07;c.beginPath();c.ellipse(-r*.1,r*.05,r*.26,r*.34,0,0,7);c.stroke()}
  c.restore();if(light.mid)light.mid(c,{Lp,sc,s,sh,st,fa,K,arms,legs,zc});arm(arms[0],1,0);
  if(st.hs==='hands'){const hh=handW(st,st.hands[0]);const p=K.P(hh[0],hh[1]+.05,zc);if(p)headsetObj(c,p[0],p[1],sc,0)}
  c.globalCompositeOperation='source-atop';c.fillStyle=`rgba(4,4,10,${light.dark??.25})`;c.fillRect(0,0,W,H);(light.src||[]).forEach(([lx,ly,col,a])=>{const gr=c.createRadialGradient(lx,ly,10,lx,ly,sc*2.4);gr.addColorStop(0,rgba(col,a));gr.addColorStop(1,rgba(col,0));c.fillStyle=gr;c.fillRect(0,0,W,H)});c.globalCompositeOperation='source-over';
  g.save();g.filter='blur(5px)';g.fillStyle='rgba(0,0,0,.55)';legs.forEach((l,j)=>{const fw=st.feet[j];const p=K.P(fw[0],0,zc);if(p&&fw[1]<.12*s){g.beginPath();g.ellipse(p[0]+fa*sc*.05*s,p[1],sc*.14*s,sc*.03*s,0,0,7);g.fill()}});if(st.hy<.4*s){const p=K.P(st.x,0,zc);if(p){g.beginPath();g.ellipse(p[0],p[1],sc*.3*s,sc*.05*s,0,0,7);g.fill()}}g.restore();
  g.drawImage(CH,0,0);
  // linterna del móvil
  if(st.item==='phone'&&st.light>0){const hh=handW(st,st.hands[cfg.itemHand??1]),a=K.P(hh[0],hh[1],zc),b=K.P(hh[0]+fs*3.2,hh[1]-.5,zc);if(a&&b){g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,`rgba(255,250,230,${.35*st.light})`);gr.addColorStop(1,'rgba(255,250,230,0)');g.fillStyle=gr;
    g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]-sc*.9);g.lineTo(b[0],b[1]+sc*.9);g.closePath();g.fill();glowAt(g,a[0],a[1],sc*.15,[255,250,230],.6*st.light);g.restore()}}}
const NARR={s:1,top:[58,62,76],pants:[48,62,96],shoe:[222,222,222],skin:[200,152,122],hair:'#1e1612',hood:1,surf:'wood'};
const LUCI={s:.72,top:[200,140,170],pants:[170,120,150],shoe:[240,200,220],skin:[214,170,140],hair:'#3a2416',longHair:1,headK:1.18,print:'rgba(255,230,120,.9)',surf:'wood'};


const S0=sec(0,0,0,0);function quadW(Q,p,c,o={}){Q.push(Object.assign({p,c},o))}
function floorWalls(Q,x0,x1,z0,z1,h,o={}){const fc=o.floor||[86,62,44],wc=o.wall||[42,46,54];
  for(let x=x0;x<x1-1e-6;x+=1){const x2=Math.min(x1,x+1);if(o.hole&&x>=o.hole[0]&&x2<=o.hole[1])continue;for(let z=z0;z<z1-1e-6;z+=.6){const z2=Math.min(z1,z+.6);quadW(Q,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],fc,{f:o.floorF})}
    if(!o.noBack)quadW(Q,[[x,0,z1],[x,h,z1],[x2,h,z1],[x2,0,z1]],wc,{f:o.wallF,x0:x,x1:x2});quadW(Q,[[x,h,z0],[x2,h,z0],[x2,h,z1],[x,h,z1]],o.ceil||[32,34,40])}
  for(let z=z0;z<z1-1e-6;z+=.6){const z2=Math.min(z1,z+.6);if(!o.noLeft)quadW(Q,[[x0,0,z],[x0,h,z],[x0,h,z2],[x0,0,z2]],wc);if(!o.noRight)quadW(Q,[[x1,0,z2],[x1,h,z2],[x1,h,z],[x1,0,z]],wc)}}
const plankF=(g,K,it,q)=>{if(it.d>8)return;g.strokeStyle='rgba(25,15,8,.45)';g.lineWidth=1.2;g.beginPath();const xa=Math.min(q.p[0][0],q.p[1][0]),xb=Math.max(q.p[0][0],q.p[1][0]);for(let xx=Math.ceil(xa/.18)*.18;xx<xb;xx+=.18){const a=K.P(xx,0,q.p[2][2]),b=K.P(xx,0,q.p[0][2]);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()};
function doorTex(x,col='#5a4130',glass){x.fillStyle=col;x.fillRect(0,0,300,690);x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=6;x.strokeRect(30,40,240,260);x.strokeRect(30,360,240,280);if(glass){const gg=x.createLinearGradient(0,50,0,290);gg.addColorStop(0,'#3a2a18');gg.addColorStop(1,'#8a6a40');x.fillStyle=gg;x.fillRect(40,50,220,240);x.strokeStyle='#1a120a';x.lineWidth=5;for(let q=95;q<260;q+=55){x.beginPath();x.moveTo(q,50);x.lineTo(q,290);x.stroke()}}}
// puerta con bisagra: hinge (x,z), ancho, eje del plano ('x' pared lateral / 'z' pared del fondo), ángulo y sentido. Se recorta al hueco.
function hingedDoor(Q,o){const {hx,hz,w,plane,out}=o,a=o.a+(o.shake||0),h=2.05;let free,frame;
  if(plane==='x'){free=[hx-out*Math.sin(a)*w,hz-Math.cos(a)*w];frame=[[hx,h,hz],[hx,h,hz-w],[hx,0,hz],[hx,0,hz-w]]}
  else{free=[hx-Math.cos(a)*w*(o.dir||1),hz+Math.sin(a)*w*out];frame=[[hx-w*(o.dir||1),h,hz],[hx,h,hz],[hx-w*(o.dir||1),0,hz],[hx,0,hz]]}
  const leaf=plane==='x'?[[hx,h,hz],[free[0],h,free[1]],[hx,0,hz],[free[0],0,free[1]]]:[[free[0],h,free[1]],[hx,h,hz],[free[0],0,free[1]],[hx,0,hz]];
  const mid=frame[0];Q.push({p:[frame[0],frame[1],frame[3],frame[2]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{const fp=frame.map(p=>K.P(...p));if(fp.some(p=>!p))return;
    g.save();g.beginPath();g.moveTo(fp[0][0],fp[0][1]);g.lineTo(fp[1][0],fp[1][1]);g.lineTo(fp[3][0],fp[3][1]);g.lineTo(fp[2][0],fp[2][1]);g.closePath();g.clip();
    if(a>.02&&!o.noBehind){const gr=g.createLinearGradient(0,fp[0][1],0,fp[2][1]);gr.addColorStop(0,rgba(o.behind||[10,8,6],1));gr.addColorStop(1,rgba((o.behind2||o.behind||[10,8,6]),1));g.fillStyle=gr;g.fillRect(0,0,W,H);if(o.behindF)o.behindF(g,K,fp)}
    texQuad(g,K,leaf,300,690,x=>{doorTex(x,o.col,o.glass);if(o.knobSide!==false){x.fillStyle='#c9a659';x.beginPath();x.arc(o.knobAtLeft?40:260,345,14,0,7);x.fill()}},{L:clamp((it.L||.3)*1.2+.1,0,1),fk:0,fc:[0,0,0]});g.restore();
    if(o.under&&a<.05){const a1=K.P(...(plane==='x'?[hx+.01,.0,hz]:[hx-w*(o.dir||1),.0,hz-.01])),b1=K.P(...(plane==='x'?[hx+.01,.0,hz-w]:[hx,.0,hz-.01])),c1=K.P(...(plane==='x'?[hx+.01,.035,hz-w]:[hx,.035,hz-.01])),d1=K.P(...(plane==='x'?[hx+.01,.035,hz]:[hx-w*(o.dir||1),.035,hz-.01]));
      if(a1&&b1&&c1&&d1){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,200,120,${Math.min(1,2.6*o.under)})`;g.beginPath();g.moveTo(a1[0],a1[1]);g.lineTo(b1[0],b1[1]);g.lineTo(c1[0],c1[1]);g.lineTo(d1[0],d1[1]);g.fill();g.restore();
        if(o.feet){g.fillStyle='rgba(0,0,0,.9)';o.feet.forEach(u=>{const pa=K.P(...(plane==='x'?[hx+.01,0,hz-u]:[hx-w*(o.dir||1)+u,0,hz-.01])),pb=K.P(...(plane==='x'?[hx+.01,.025,hz-u-.12]:[hx-w*(o.dir||1)+u+.12,.025,hz-.01]));if(pa&&pb)g.fillRect(Math.min(pa[0],pb[0]),pb[1],Math.abs(pb[0]-pa[0])+2,pa[1]-pb[1]+1)})}}}}})}

const W0=(x,y)=>({w:[x,y]}),L0=(x,y)=>({l:[x,y]});
function touch(cam,P3,z){const K=cam3(cam),T=K.P(...P3);let x=P3[0],y=P3[1];for(let i=0;i<12;i++){const a=K.P(x,y,z),bx=K.P(x+.01,y,z),by=K.P(x,y+.01,z);const jx=(bx[0]-a[0])/.01,jy=(by[1]-a[1])/.01;x+=(T[0]-a[0])/jx;y+=(T[1]-a[1])/jy}return W0(x,y)}
function charState(C,t,o={}){const st=evalChar(C,t);st.hands=st.hands.map(h=>({w:handW(st,h)}));if(o.type){st.hands[0].w[1]+=.012*Math.max(0,Math.sin(t*31));st.hands[1].w[1]+=.012*Math.max(0,Math.sin(t*27+1))}
  if(o.shake){st.hands.forEach((h,i)=>{h.w[0]+=o.shake*Math.sin(t*41+i*2);h.w[1]+=o.shake*Math.sin(t*37+i)})}if(o.breath){st.lean=(st.lean||0)+.012*Math.sin(t*2.2)}st.blink=(t*1000%3700)<120;return st}
function headW(st,cfg){const s=cfg.s,l=st.lean||0,shx=Math.sin(l)*LNA.torso*s,shy=st.hy+Math.cos(l)*LNA.torso*s,hx=shx+Math.sin(l)*.07*s+.02*s,hy=shy+.19*s;return [st.x+st.f*hx,hy]}
const hh=(t,c,a=1)=>Object.assign({},c,{x:c.x+Math.sin(t*.31)*.035*a,y:c.y+Math.sin(t*.83)*.012*a,yaw:(c.yaw||0)+Math.sin(t*.23)*.008*a,pitch:(c.pitch||0)+Math.sin(t*.41)*.005*a});
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);// ================== UTILIDADES (copiadas del motor de «El cajón 14») ==================
const TXC={};
function txc(key,w,h,fn){if(!TXC[key]){const [c,x]=OFF(w,h);fn(x,w,h);TXC[key]=c}return TXC[key]}
function steel(x,w,h,k=1){const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,rgbm([196,200,202],k));g.addColorStop(.5,rgbm([168,172,176],k));g.addColorStop(1,rgbm([150,154,158],k));x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<220;i++){const y=hash(i*7.3)*h,l=20+hash(i*3.1)*w*.6,x0=hash(i*1.7)*w;x.fillStyle=hash(i*9.1)<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';x.fillRect(x0,y,l,1)}}
function tileF(nu,nv,col){return (g,K,it,q)=>{if(it.d>9)return;const [A,B,C,D]=q.p;g.strokeStyle=col;g.lineWidth=Math.max(.7,K.F*.004/it.d);g.beginPath();
  for(let i=1;i<nu;i++){const a=K.P(...vM(A,D,i/nu)),b=K.P(...vM(B,C,i/nu));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
  for(let i=1;i<nv;i++){const a=K.P(...vM(A,B,i/nv)),b=K.P(...vM(D,C,i/nv));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}}
function obox(Q,cx,cz,yaw,len,wid,y0,y1,c,o={}){const f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],P=(l,y,w)=>[cx+f[0]*l+r[0]*w,y,cz+f[2]*l+r[2]*w],L=len/2,Wd=wid/2,b=o.bias||0;
  quadW(Q,[P(-L,y1,-Wd),P(L,y1,-Wd),P(L,y1,Wd),P(-L,y1,Wd)],c.map(v=>v*1.08),{bias:b});
  [[-L,-Wd,L,-Wd,.75],[L,-Wd,L,Wd,.9],[L,Wd,-L,Wd,.75],[-L,Wd,-L,-Wd,.9]].forEach(([l0,w0,l1,w1,k])=>quadW(Q,[P(l0,y0,w0),P(l0,y1,w0),P(l1,y1,w1),P(l1,y0,w1)],c.map(v=>v*k),{bias:b}))}
function rbox(Q,cx,cz,th,w,d,y0,y1,c,o={}){const ca=Math.cos(th),sa=Math.sin(th);const P=(u,y,v)=>[cx+u*ca-v*sa,y,cz+u*sa+v*ca];
  const hw=w/2,hd=d/2,b=o.bias||0;const C=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  quadW(Q,C.map(([u,v])=>P(u,y1,v)),c.map(x=>x*1.08),{bias:b});
  for(let i=0;i<4;i++){const [u0,v0]=C[i],[u1,v1]=C[(i+1)%4];quadW(Q,[P(u0,y0,v0),P(u0,y1,v0),P(u1,y1,v1),P(u1,y0,v1)],c.map(x=>x*[.92,.75,.6,.75][i]),{bias:b})}}
function aimCam(base,P,F){const dx=P[0]-base.x,dy=P[1]-base.y,dz=P[2]-base.z;return Object.assign({},base,{yaw:Math.atan2(dx,dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),F})}
function zoomCam(base,P,z){if(z<=1.001)return base;const a=aimCam(base,P,base.F*z),k=clamp((z-1)/.6);return Object.assign({},base,{yaw:lerpAng(base.yaw,a.yaw,k),pitch:lerp(base.pitch,a.pitch,k),F:base.F*z})}
function floorPoly(g,K,pts,col,y=.003){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function ribbon(g,K,pts,wf,col){if(pts.length<2)return;const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,w=wf(i);L.push([p[0]-dz/l*w,p[1]+dx/l*w]);R.push([p[0]+dz/l*w,p[1]-dx/l*w])});floorPoly(g,K,[...L,...R.reverse()],col)}
function blob(g,K,cx,cz,r,seed,col,n=18,sx=1){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(.75+.5*hash(seed+i*1.7));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}floorPoly(g,K,pts,col)}
function figItem(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>skDraw(g,K,J,cfg,o)}}
const lerpAng=(a,b,k)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*k};
function standP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,s=o.s||1,w=(o.stance||.11)*s,fo=o.fo||0;
  return Object.assign({x,z,yaw,py:.95*s,feet:[[x-R[0]*w+F[0]*(.02+fo),.075*s,z-R[2]*w+F[2]*(.02+fo)],[x+R[0]*w-F[0]*.02,.075*s,z+R[2]*w-F[2]*.02]]},o)}
function pMix(A,B,k,cfg){if(k<=0)return A;if(k>=1)return B;const o={};['x','z','py','pitch','roll','tw','hunch','hy','hp','hr'].forEach(q=>{o[q]=lerp(A[q]||0,B[q]||0,k)});o.yaw=lerpAng(A.yaw||0,B.yaw||0,k);
  const JA=skJoints(A,cfg),JB=skJoints(B,cfg);o.hands=[0,1].map(j=>vM((A.hands&&A.hands[j])||JA.arms[j].wr,(B.hands&&B.hands[j])||JB.arms[j].wr,k));
  o.feet=[0,1].map(j=>vM((A.feet&&A.feet[j])||JA.legs[j].an,(B.feet&&B.feet[j])||JB.legs[j].an,k));
  ['toe','hdir','elb','knee'].forEach(q=>{if(A[q]||B[q])o[q]=[0,1].map(j=>{const a=A[q]&&A[q][j],b=B[q]&&B[q][j];return a&&b?vM(a,b,k):(k<.5?a:b)||null})});return o}
function kfEval(list,wt,cfg){const R=x=>typeof x==='function'?x(wt):x;if(wt<=list[0][0])return R(list[0][1]);for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(wt<t1)return pMix(R(a),R(b),ease((wt-t0)/(t1-t0)),cfg)}return R(list[list.length-1][1])}
// ================== LUZ Y PAREDES HORNEADAS (del motor de s11) ==================
lightAt=function(env,x,y,z){let L=env.amb||0;const f0=env.fall||.08;for(const l of env.lights){const on=l.on??1;if(on<=0)continue;const dx=x-l.x,dy=y-l.y,dz=z-l.z,d=dx*dx+dy*dy*1.4+dz*dz;
  let k=l.i*on/(1+d*(l.fall??f0));if(l.dir){const dl=Math.sqrt(dx*dx+dy*dy+dz*dz)||1,c=(dx*l.dir[0]+dy*l.dir[1]+dz*l.dir[2])/dl;k*=Math.pow(Math.max(0,c),l.pw||2)}L+=k}return Math.min(L,env.max||1.5)};
function irLight(cam,i=2.3){const d=dirYP(cam.yaw,cam.pitch);return {x:cam.x,y:cam.y-.05,z:cam.z,i,fall:.1,dir:d,pw:2.2}}
// ---------- horneado de luz sobre una textura (albedo × luz, píxel a píxel) ----------
const LMC={};
function lightMap(key,w,h,P,env,extra){if(LMC[key])return LMC[key];const m=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=P(i+.5,j+.5);m[j*w+i]=lightAt(env,p[0],p[1],p[2])+(extra?extra(p):0)}LMC[key]=m;return m}
function bake(dst,src,lm,w,h){const x=dst.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(src,0,0);x.globalCompositeOperation='source-over';const d=x.getImageData(0,0,w,h),a=d.data;
  for(let i=0,n=w*h;i<n;i++){const L=lm[i],o=i*4;a[o]=Math.min(255,a[o]*L);a[o+1]=Math.min(255,a[o+1]*L);a[o+2]=Math.min(255,a[o+2]*L)}x.putImageData(d,0,0)}
// ---------- paredes horneadas ----------
const WPX=110;
function wallAlbedo(key,w,h,fn){return txc('wa_'+key,Math.round(w*WPX),Math.round(h*WPX),(x,pw,ph)=>fn(x,pw,ph))}
function whitewash(x,w,h,seed,zocH=.5){x.fillStyle='rgb(206,202,190)';x.fillRect(0,0,w,h);
  for(let i=0;i<160;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h,r=10+hash(seed+i*2.3)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,hash(seed+i)<.6?'rgba(120,110,95,.08)':'rgba(255,255,250,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<2500;i++){x.fillStyle=`rgba(60,55,50,${.04+.06*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*w,hash(seed+i*6.7)*h,1.5,1.5)}
  // zócalo pintado (gris verdoso) y humedad que sube del suelo
  const zh=zocH*WPX;x.fillStyle='rgb(108,116,108)';x.fillRect(0,h-zh,w,zh);x.fillStyle='rgba(40,44,40,.5)';x.fillRect(0,h-zh-2,w,3);
  for(let i=0;i<14;i++){const px=hash(seed+i*9.1)*w,r=30+hash(seed+i*4.3)*70,gr=x.createRadialGradient(px,h-zh,0,px,h-zh,r);gr.addColorStop(0,'rgba(90,84,70,.16)');gr.addColorStop(1,'rgba(90,84,70,0)');x.fillStyle=gr;x.fillRect(px-r,h-zh-r,2*r,2*r)}}
function bakedWall(key,albedo,P,env){const w=albedo.width,h=albedo.height,ck='bw_'+key+'_'+env.mode;if(TXC[ck])return TXC[ck];const [c]=OFF(w,h);bake(c,albedo,lightMap('lm_'+key+'_'+env.mode,w,h,P,env),w,h);TXC[ck]=c;return c}
const wallTex2=(P4,w,h,fn,Lf)=>(g,K,it)=>texQuad(g,K,P4,w,h,fn,{L:Lf(it),fk:0,fc:[0,0,0]});
const onWall=(x0,x1,y0,y1,z)=>[[x0,y1,z],[x1,y1,z],[x0,y0,z],[x1,y0,z]];
const onWallL=(z0,z1,y0,y1,x)=>[[x,y1,z0],[x,y1,z1],[x,y0,z0],[x,y0,z1]];
function polyFill(g,K,pts,col){const s=pts.map(p=>K.P(...p));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
// cilindro (cubo, bombona): elipses de la tapa y del fondo unidas
function cylItem(Q,x,z,y0,y1,r0,r1,col,o={}){const c=[x,(y0+y1)/2,z];Q.push({p:[[x-r0,y0,z],[x+r0,y0,z],[x,y1,z]],c:[0,0,0],a:0,bias:o.bias||0,f:(g,K,it)=>{const L=(o.lit?o.lit(c):it.L);
  const ring=(y,r)=>{const o2=[];for(let i=0;i<20;i++){const a=i/20*Math.PI*2,p=K.P(x+Math.cos(a)*r,y,z+Math.sin(a)*r);if(!p)return null;o2.push(p)}return o2};const A=ring(y0,r0),B=ring(y1,r1);if(!A||!B)return;
  const all=A.concat(B),xs=all.map(p=>p[0]);const mn=Math.min(...xs),mx=Math.max(...xs);
  // cuerpo: casco convexo aproximado (los dos anillos y el contorno)
  const hull=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of pts.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))};
  const H=hull(all),gr=g.createLinearGradient(mn,0,mx,0);gr.addColorStop(0,rgbm(col,.55*L));gr.addColorStop(.4,rgbm(col,1.05*L));gr.addColorStop(1,rgbm(col,.5*L));g.fillStyle=gr;g.beginPath();H.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  if(o.top!==false){g.fillStyle=o.topCol?rgbm(o.topCol,L):rgbm(col,.35*L);g.beginPath();B.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle=rgbm(col,1.2*L);g.lineWidth=Math.max(1,K.F*.008/it.d);g.stroke()}
  if(o.post)o.post(g,K,L)}})}
// ================== CUERPOS EN 3D ==================
// Esqueleto con articulaciones en el mundo (pelvis, columna, cuello, cabeza, brazos y piernas con IK de dos huesos).
// Vale para cualquier postura (de pie, andando, sentado, tumbado, arrastrándose) y desde cualquier cámara: las manos
// y los pies van a puntos reales del mundo (asas, bandejas, el suelo), así que no flotan ni atraviesan nada.
function skFrame(yaw,pitch=0,roll=0){const F0=[Math.sin(yaw),0,Math.cos(yaw)],U0=[0,1,0],R0=vX(U0,F0);return frRot({R:R0,U:U0,F:F0},0,pitch,roll)}
function frRot(fr,yaw=0,pitch=0,roll=0){let {R,U,F}=fr;const O=[0,0,0];
  if(yaw){const c=Math.cos(yaw),s=Math.sin(yaw),F2=vC(O,F,c,R,s),R2=vC(O,R,c,F,-s);F=F2;R=R2}
  if(pitch){const c=Math.cos(pitch),s=Math.sin(pitch),U2=vC(O,U,c,F,s),F2=vC(O,F,c,U,-s);U=U2;F=F2}
  if(roll){const c=Math.cos(roll),s=Math.sin(roll),R2=vC(O,R,c,U,s),U2=vC(O,U,c,R,-s);R=R2;U=U2}
  return {R,U,F}}
function frUF(U,F){const R=vN(vX(U,F));return {R,U:vN(U),F:vN(vX(R,U))}}
// IK de dos huesos en 3D: a (raíz), b (objetivo), largos, y un vector "polo" hacia el que se dobla la articulación
function ik3(a,b,l1,l2,pole){const d=vS(b,a),L=vL(d),dir=L>1e-6?vK(d,1/L):[0,-1,0],Lc=clamp(L,Math.abs(l1-l2)+1e-3,l1+l2-1e-4);
  const x=(l1*l1-l2*l2+Lc*Lc)/(2*Lc),h=Math.sqrt(Math.max(0,l1*l1-x*x));let pp=vS(pole,vK(dir,vD(pole,dir)));if(vL(pp)<1e-6)pp=Math.abs(dir[1])<.9?[0,1,0]:[1,0,0];pp=vN(pp);
  return {j:vC(a,dir,x,pp,h),e:vC(a,dir,Lc)}}
// p: {x,z,py,yaw,pitch,roll | frame, tw (giro de hombros), hunch (joroba), hy,hp,hr (cabeza), hands:[obj|null], feet:[obj|null], toe:[dir|null], hdir:[dir|null], elb:[polo|null], knee:[polo|null]}
function skJoints(p,cfg){const s=cfg.s||1,fr=p.frame||skFrame(p.yaw||0,p.pitch||0,p.roll||0),{R,U,F}=fr,pel=[p.x,p.py,p.z];
  const up=frRot(fr,p.tw||0,p.hunch||0,0);
  const chest=vC(pel,U,.25*s),shC=vC(chest,up.U,.23*s),nb=vC(shC,up.U,.035*s);
  const shL=vC(shC,up.R,-.185*s,up.U,-.03*s),shR=vC(shC,up.R,.185*s,up.U,-.03*s);
  const hf=frRot(up,p.hy||0,p.hp||0,p.hr||0),nt=vC(nb,up.U,.035*s,hf.U,.03*s),head=vC(nt,hf.U,.088*s,hf.F,.012*s);
  const hipL=vC(pel,R,-.095*s,U,-.055*s),hipR=vC(pel,R,.095*s,U,-.055*s);
  const am=cfg.arm||1;const arms=[0,1].map(j=>{const sd=j?1:-1,sh=j?shR:shL,tg=(p.hands&&p.hands[j])||vC(sh,up.U,-.53*s*am,up.F,.05*s,up.R,sd*.05*s);
    const pole=(p.elb&&p.elb[j])||vC([0,0,0],up.F,-.8,up.R,sd*.45,up.U,-.15);const r=ik3(sh,tg,.29*s*am,.27*s*am,pole);
    const hd=(p.hdir&&p.hdir[j])?vN(p.hdir[j]):vN(vS(r.e,r.j));return {sh,el:r.j,wr:r.e,ht:vC(r.e,hd,.16*s)}});
  const legs=[0,1].map(j=>{const sd=j?1:-1,hp=j?hipR:hipL;const tg=(p.feet&&p.feet[j])||[hp[0]+R[0]*sd*.02,.075*s,hp[2]+R[2]*sd*.02];
    const pole=(p.knee&&p.knee[j])||vC([0,0,0],F,1,R,sd*.12);const r=ik3(hp,tg,.45*s,.44*s,pole);
    const fwd=vN([F[0],0,F[2]].every(v=>Math.abs(v)<1e-4)?[0,0,1]:[F[0],0,F[2]]);const td=(p.toe&&p.toe[j])?vN(p.toe[j]):fwd;
    return {hp,kn:r.j,an:r.e,toe:vC(r.e,td,.16*s,[0,1,0],(p.toe&&p.toe[j])?0:-.05*s)}});
  return {pel,chest,shC,nb,nt,head,hipL,hipR,arms,legs,fr,up,hf,s}}
// mezcla de dos juegos de articulaciones (para empalmar el arrastre con el levantarse)
function skMix(A,B,k){if(k<=0)return A;if(k>=1)return B;const m=(a,b)=>Array.isArray(a)?(typeof a[0]==='number'?vM(a,b,k):a.map((x,i)=>m(x,b[i]))):typeof a==='object'&&a?Object.fromEntries(Object.keys(a).map(q=>[q,m(a[q],b[q])])):typeof a==='number'?lerp(a,b,k):a;
  const J=m(A,B);['fr','up','hf'].forEach(q=>{J[q]=frUF(J[q].U,J[q].F)});return J}
// ---------- dibujo ----------
// cápsula con volumen (borde en sombra, centro con luz), en píxeles
let CAPK=0;
function capS(g,a,b,ra,rb,col,lt,hl=[0,-.25]){g.fillStyle=rgbm(col,lerp(.52,.74,CAPK)*lt);capsule(g,a,b,ra,rb);g.fillStyle=rgbm(col,lerp(.8,.9,CAPK)*lt);capsule(g,[a[0]+hl[0]*ra*.4,a[1]+hl[1]*ra*.4],[b[0]+hl[0]*rb*.4,b[1]+hl[1]*rb*.4],ra*.7,rb*.7);
  g.fillStyle=rgbm(col,1.02*lt);capsule(g,[a[0]+hl[0]*ra*.9,a[1]+hl[1]*ra*.9],[b[0]+hl[0]*rb*.9,b[1]+hl[1]*rb*.9],ra*.3,rb*.3)}
function capsule(g,a,b,ra,rb){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<Math.abs(ra-rb)+.5){g.beginPath();g.arc(a[0],a[1],Math.max(ra,rb),0,7);g.fill();return}
  const nx=-dy/L,ny=dx/L,an=Math.atan2(ny,nx);g.beginPath();g.moveTo(a[0]+nx*ra,a[1]+ny*ra);g.lineTo(b[0]+nx*rb,b[1]+ny*rb);g.arc(b[0],b[1],rb,an,an+Math.PI,true);g.lineTo(a[0]-nx*ra,a[1]-ny*ra);g.arc(a[0],a[1],ra,an+Math.PI,an,true);g.closePath();g.fill()}
// cfg: {s, skin, top, pants, shoe(null = descalzo), hair, sleeve:'short'|'long', coat, bun, kind:'corpse'|...}
// o: {lit(p3)->factor, zcut:{z,keep:'in'|'out'}, ir, eyes (brillo de ojos en IR), mouth (0..1 abierta), ribs (0..1), fingers}
function skDraw(g,K,J,cfg,o={}){const s=J.s,lit=o.lit||(()=>1),parts=[];const zc=o.zcut;CAPK=cfg.kind==='corpse'?1:.35;
  const add=(a,b,ra,rb,col,nm,post)=>{if(zc){const ax=zc.ax??2,ia=a[ax]>zc.z,ib=b[ax]>zc.z,wantIn=zc.keep==='in';
      if(ia!==ib){const k=(zc.z-a[ax])/(b[ax]-a[ax]),m=vM(a,b,k),rm=lerp(ra,rb,k);if(ia===wantIn){b=m;rb=rm}else{a=m;ra=rm}}else if(ia!==wantIn)return}
    const th=(cfg.thin&&nm!=='pel'&&nm!=='rib'&&nm!=='abd')?cfg.thin:(cfg.thin?Math.sqrt(cfg.thin):1);parts.push({a,b,ra:ra*s*th,rb:rb*s*th,col,nm,post})};
  const {arms,legs,up,fr}=J,skin=cfg.skin;
  if(!o.noLegs)legs.forEach((l,j)=>{add(l.hp,l.kn,.088,.064,cfg.pants,'th');add(l.kn,l.an,.06,.042,cfg.pants,'sh',cfg.mud?(g2,pa,pb,sc)=>{const m=K.P(...vM(l.kn,l.an,.72));if(m){g2.fillStyle=rgbma(cfg.mudCol,lit(l.an)*.85,.9*cfg.mud);capsule(g2,m,pb,sc*.052*s,sc*.044*s)}}:null);
    if(cfg.shoe)add(l.an,l.toe,.048,.04,cfg.shoe,'ft');else add(vC(l.an,[0,1,0],.0),l.toe,.04,.03,cfg.mud?skin.map((v,i)=>lerp(v,cfg.mudCol[i],cfg.mud)):skin,'ft',(g2,a,b,sc)=>{if(j===1&&cfg.tag)toeTag(g2,K,l,sc,lit(l.an))})});
  add(J.hipL,J.hipR,.108,.108,cfg.pants,'pel');
  add(vC(J.pel,fr.U,.04*s),J.chest,.132,.14,cfg.top,'abd',cfg.coat?null:null);
  add(J.chest,vC(J.shC,up.U,-.04*s),.15,.132,cfg.top,'rib',(g2,a,b,sc)=>torsoDetail(g2,K,J,cfg,o,lit(J.chest)));
  add(arms[0].sh,arms[1].sh,.068,.068,cfg.top,'yoke');
  add(J.nb,J.nt,.05,.046,skin,'neck');
  if(cfg.coat){[0,1].forEach(j=>{const hp=j?J.hipR:J.hipL,kn=legs[j].kn,sd=j?1:-1;add(vC(hp,fr.R,sd*.03*s,fr.U,.02*s),vC(vM(hp,kn,.8),fr.R,sd*.05*s,fr.F,.02*s),.11,.1,cfg.top,'coat')})}
  arms.forEach((a,j)=>{const sl=cfg.sleeve==='long';const m=vM(a.sh,a.el,.45);
    if(sl){add(a.sh,a.el,.055,.045,cfg.top,'ua');add(a.el,a.wr,.045,.036,cfg.top,'fa')}
    else{add(a.sh,m,.058,.05,cfg.top,'ua');add(m,a.el,.044,.04,skin,'ua2');add(a.el,a.wr,.04,.03,skin,'fa')}
    add(a.wr,a.ht,.034,.028,skin,'hand',(g2,pa,pb,sc)=>{if(o.fingers)fingers(g2,K,a,cfg,lit(a.wr),s,o);if(o.handF)o.handF(g2,K,a,j,sc)})});
  parts.push({head:1,a:J.head,b:J.head,ra:0,rb:0,cut:zc&&((J.head[zc.ax??2]>zc.z)!==(zc.keep==='in'))});
  // de atrás hacia delante
  parts.forEach(q=>{q.d=K.tr(...vM(q.a,q.b,.5))[2]+(q.head?-.02:0)});parts.sort((x,y)=>y.d-x.d);
  for(const q of parts){if(q.head){if(!q.cut)skHead(g,K,J,cfg,lit(J.head),o);continue}
    const a=K.P(...q.a),b=K.P(...q.b);if(!a||!b)continue;const sa=K.F/a[2],sb=K.F/b[2];capS(g,a,b,Math.max(.6,q.ra*sa),Math.max(.6,q.rb*sb),q.col,lit(vM(q.a,q.b,.5)),o.hl);if(q.post)q.post(g,a,b,(sa+sb)/2)}}
// la cabeza: cráneo (elipse girada según el eje de la cabeza), mandíbula, orejas, pelo y, si mira hacia la cámara, la cara
function skHead(g,K,J,cfg,lt,o){if(cfg.kind==='grey')return greyHead(g,K,J,cfg,lt,o);const s=J.s,hf=J.hf,c=K.P(...J.head);if(!c)return;const sc=K.F/c[2],r=.1*s*sc;
  const cam=K.c,toC=vN([cam.x-J.head[0],cam.y-J.head[1],cam.z-J.head[2]]),fv=vD(hf.F,toC),rv=vD(hf.R,toC);
  const up=K.P(...vC(J.head,hf.U,.1*s)),ang=up?Math.atan2(up[0]-c[0],-(up[1]-c[1])):0;
  const jw=K.P(...vC(J.head,hf.F,.035*s,hf.U,-.06*s));
  const sk=m=>rgbm(cfg.skin,m*lt);
  if(jw){g.fillStyle=sk(.62);g.beginPath();g.ellipse(jw[0],jw[1],r*.62,r*.62,0,0,7);g.fill()}
  g.save();g.translate(c[0],c[1]);g.rotate(ang);const gr=g.createRadialGradient(-r*.25,-r*.35,r*.1,0,0,r*1.15);gr.addColorStop(0,sk(1.05));gr.addColorStop(.7,sk(.82));gr.addColorStop(1,sk(.55));g.fillStyle=gr;
  g.beginPath();g.ellipse(0,0,r*.86,r*1.04,0,0,7);g.fill();g.restore();
  // orejas (la que mira a la cámara)
  [-1,1].forEach(sd=>{if(sd*rv<-.25)return;const e=K.P(...vC(J.head,hf.R,sd*.083*s,hf.U,-.005*s,hf.F,-.005*s));if(!e)return;g.fillStyle=sk(.7);g.beginPath();g.ellipse(e[0],e[1],r*.16*Math.max(.35,Math.abs(fv)+.2),r*.27,ang,0,7);g.fill()});
  // pelo: cubre la nuca y la coronilla (recortado al cráneo)
  if(cfg.hair){const bk=clamp(.15-fv*1.3),hc=K.P(...vC(J.head,hf.F,-(cfg.hairF??.045)*s*bk,hf.U,lerp(.098,(cfg.hairU??.055),bk)*s));if(hc){g.save();g.save();g.beginPath();g.translate(c[0],c[1]);g.rotate(ang);g.ellipse(0,0,r*.9,r*1.08,0,0,7);g.restore();g.clip();
      g.fillStyle=cfg.hair;g.beginPath();g.arc(hc[0],hc[1],r*lerp(.8,(cfg.hairR??1.02),bk),0,7);g.fill();g.restore()}
    if(cfg.bun){const b=K.P(...vC(J.head,hf.F,-.1*s,hf.U,.035*s));if(b){g.fillStyle=cfg.hair;g.beginPath();g.arc(b[0],b[1],r*.42,0,7);g.fill()}}}
  // la cara
  if(fv>.05){const al=clamp((fv-.05)/.35);const P3=(f,u,rr)=>K.P(...vC(J.head,hf.F,f*s,hf.U,u*s,hf.R,rr*s));g.save();g.globalAlpha=al;
    const dk=o.dead?.85:.95;
    // cuencas y ojos
    [-1,1].forEach(sd=>{const e=P3(.082,.012,sd*.036);if(!e)return;const so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.3);so.addColorStop(0,`rgba(0,0,0,${o.dead?.55:o.eyes>0?.85:.35})`);so.addColorStop(.6,`rgba(0,0,0,${o.eyes>0?.55:.12})`);so.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=so;g.beginPath();g.arc(e[0],e[1],r*.3,0,7);g.fill();
      if(o.eyes>0){const cz=window.COVERMODE?1.5:1;glowAt(g,e[0],e[1],Math.max(5,r*.42*cz),[255,255,255],.8*o.eyes);glowAt(g,e[0],e[1],Math.max(3,r*.2),[255,255,255],1*o.eyes);g.fillStyle=`rgba(255,255,255,${o.eyes})`;g.beginPath();g.arc(e[0],e[1],Math.max(1.6,r*.09),0,7);g.fill()}
      else{g.fillStyle=o.dead?'rgba(200,205,205,.75)':'rgba(30,22,20,.9)';g.beginPath();g.ellipse(e[0],e[1],Math.max(.8,r*.1*fv),Math.max(.6,r*(o.blink?.02:.06)),ang,0,7);g.fill();if(o.dead){g.fillStyle='rgba(90,95,100,.7)';g.beginPath();g.arc(e[0],e[1],Math.max(.5,r*.04),0,7);g.fill()}}});
    // nariz
    const n0=P3(.096,.0,0),n1=P3(.118,-.035,0);if(n0&&n1){g.strokeStyle=sk(.55*dk);g.lineWidth=Math.max(1,r*.12);g.lineCap='round';g.beginPath();g.moveTo(n0[0],n0[1]);g.lineTo(n1[0],n1[1]);g.stroke();g.strokeStyle=sk(1.0);g.lineWidth=Math.max(.7,r*.05);g.beginPath();g.moveTo(n0[0],n0[1]);g.lineTo(n1[0],n1[1]);g.stroke()}
    // boca
    const m=P3(.088,-.058,0);if(m){if((o.mouth||0)>.05){g.fillStyle='rgba(12,6,6,.92)';g.beginPath();g.ellipse(m[0],m[1]+r*.06*o.mouth,r*.16,r*(.05+.22*o.mouth),ang,0,7);g.fill()}
      else{g.strokeStyle='rgba(60,30,28,.75)';g.lineWidth=Math.max(1,r*.06);g.beginPath();g.moveTo(m[0]-r*.15,m[1]);g.quadraticCurveTo(m[0],m[1]+r*.03,m[0]+r*.15,m[1]);g.stroke()}}
    // cejas
    if(!o.dead)[-1,1].forEach(sd=>{const b0=P3(.088,.045,sd*.018),b1=P3(.082,.05,sd*.056);if(b0&&b1){g.strokeStyle=cfg.hair||'rgba(40,30,25,.8)';g.lineWidth=Math.max(1,r*.07);g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}});
    if(cfg.glasses){g.globalAlpha=1;g.strokeStyle=o.ir?'rgba(20,20,20,.95)':'rgba(16,14,12,.92)';g.lineWidth=Math.max(1,r*.075);
      [-1,1].forEach(sd=>{const e=P3(.1,.012,sd*.037);if(!e)return;g.beginPath();g.ellipse(e[0],e[1],Math.max(1,r*.21*Math.max(.3,fv)+r*.04),r*.16,ang,0,7);g.stroke();
        if(o.glint){glowAt(g,e[0]+r*.06,e[1]-r*.05,r*.16,[255,255,255],o.glint)}});
      const b0=P3(.106,.018,-.016),b1=P3(.106,.018,.016);if(b0&&b1){g.beginPath();g.moveTo(b0[0],b0[1]);g.quadraticCurveTo((b0[0]+b1[0])/2,(b0[1]+b1[1])/2-r*.04,b1[0],b1[1]);g.stroke()}}
    g.restore()}
  // las patillas de las gafas (se ven de lado y por detrás, sobre las orejas)
  if(cfg.glasses&&fv<.6)[-1,1].forEach(sd=>{if(sd*rv<-.2)return;const a=K.P(...vC(J.head,hf.F,.09*s,hf.U,.016*s,hf.R,sd*.066*s)),b=K.P(...vC(J.head,hf.F,-.03*s,hf.U,.01*s,hf.R,sd*.09*s));if(!a||!b)return;
    g.strokeStyle='rgba(16,14,12,.9)';g.lineWidth=Math.max(1,r*.06);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()})}
// el tronco: escote del pijama, la bata, o (en el cadáver) los electrodos, el pecho hundido y las costillas
function torsoDetail(g,K,J,cfg,o,lt){if(cfg.kind==='pyj')return pyjDetail(g,K,J,cfg,o,lt);if(cfg.kind==='guard')return guardDetail(g,K,J,cfg,o,lt);const s=J.s,up=J.up,P=(...a)=>K.P(...vC(J.shC,...a));
  const cam=K.c,toC=vN([cam.x-J.chest[0],cam.y-J.chest[1],cam.z-J.chest[2]]),front=vD(up.F,toC);
  if(cfg.kind==='scrubs'&&front>0){const a=P(up.R,-.07*s,up.F,.12*s),b=P(up.F,.15*s,up.U,-.14*s),c=P(up.R,.07*s,up.F,.12*s);if(a&&b&&c){g.strokeStyle=rgbm(cfg.top,.45*lt);g.lineWidth=Math.max(1,K.F/a[2]*.012);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.stroke()}
    const pk=P(up.R,-.09*s,up.F,.145*s,up.U,-.12*s);if(pk){const sc=K.F/pk[2];g.strokeStyle=rgbm(cfg.top,.5*lt);g.lineWidth=Math.max(1,sc*.008);g.strokeRect(pk[0]-sc*.04,pk[1]-sc*.01,sc*.075,sc*.06)}}
  if(cfg.coat&&front>-.2){const a=P(up.R,-.05*s,up.F,.13*s),b=P(up.F,.14*s,up.U,-.42*s,up.R,-.01*s),c=P(up.R,.05*s,up.F,.13*s);if(a&&b&&c){g.strokeStyle=rgbm(cfg.top,.55*lt);g.lineWidth=Math.max(1,K.F/a[2]*.01);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.moveTo(c[0],c[1]);g.lineTo(b[0],b[1]);g.stroke();
      const lb=P(up.R,.0,up.F,.135*s,up.U,-.05*s),le=P(up.R,.09*s,up.F,.14*s,up.U,-.24*s);if(lb&&le){g.strokeStyle='rgba(40,60,120,.8)';g.lineWidth=Math.max(1,K.F/a[2]*.008);g.beginPath();g.moveTo(lb[0],lb[1]);g.lineTo(le[0],le[1]);g.stroke();const sc=K.F/le[2];g.fillStyle=rgbm([235,235,230],.9*lt);g.fillRect(le[0]-sc*.025,le[1],sc*.05,sc*.07)}}}
  if(cfg.kind==='corpse'){
    // espalda: columna y omóplatos (lo que ve la cámara cuando se levanta de espaldas)
    if(front<.1){const sp0=P(up.U,-.02*s,up.F,-.13*s),sp1=K.P(...vC(J.pel,J.fr.U,.05*s,J.fr.F,-.11*s));if(sp0&&sp1){g.strokeStyle=rgbm(cfg.skin,.45*lt);g.lineWidth=Math.max(1,K.F/sp0[2]*.012);g.beginPath();g.moveTo(sp0[0],sp0[1]);g.lineTo(sp1[0],sp1[1]);g.stroke()}
      [-1,1].forEach(sd=>{const a=P(up.R,sd*.1*s,up.U,-.08*s,up.F,-.12*s);if(a){const sc=K.F/a[2];g.fillStyle=rgbm(cfg.skin,.62*lt);g.beginPath();g.ellipse(a[0],a[1],sc*.055,sc*.075,0,0,7);g.fill()}})}
    // costillas: arcos en el costado que ve la cámara; las rotas (o.ribs) se hunden y salen con cada respiración
    if(o.ribs>0){const side=vD(up.R,toC)>0?1:-1,th0=front<-.25?.8:-.2;for(let i=0;i<7;i++){const yy=-.07-i*.04,pts=[];for(let q=0;q<=8;q++){const th=lerp(th0,1.25,q/8),bulge=(i>=2&&i<=4&&q>=3&&q<=6)?o.ribs*.018*Math.sin(o.rbt*2.4+i):0;
        const rad=.142+bulge;pts.push(P(up.R,side*Math.sin(th)*rad*s,up.F,Math.cos(th)*rad*s*(front>0?1:-1)*.92,up.U,yy*s))}
      if(pts.some(p=>!p))continue;const sc=K.F/pts[4][2];g.strokeStyle=rgbm(cfg.skin,.48*lt);g.lineWidth=Math.max(1,sc*.009);g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
      g.strokeStyle=rgbm(cfg.skin,1.15*lt);g.lineWidth=Math.max(.6,sc*.004);g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]-sc*.006):g.moveTo(p[0],p[1]-sc*.006));g.stroke()}}
    if(front>.15){// pecho: el esternón hundido (sombra), el hematoma de las compresiones y los electrodos que se dejan puestos
      const st=P(up.F,.15*s,up.U,-.15*s);if(st){const sc=K.F/st[2];const hg=g.createRadialGradient(st[0],st[1],0,st[0],st[1],sc*.11);hg.addColorStop(0,`rgba(60,20,40,${.55*lt})`);hg.addColorStop(1,'rgba(60,20,40,0)');g.fillStyle=hg;g.beginPath();g.arc(st[0],st[1],sc*.11,0,7);g.fill()}
      [[-.1,-.05],[.1,-.05],[.09,-.27]].forEach(([rr,uu])=>{const e=P(up.R,rr*s,up.F,.15*s,up.U,uu*s);if(e){const sc=K.F/e[2];g.fillStyle=rgbm([230,230,225],lt);g.beginPath();g.arc(e[0],e[1],Math.max(.8,sc*.018),0,7);g.fill()}})}}}
function toeTag(g,K,l,sc,lt){const p=K.P(...l.toe);if(!p)return;g.strokeStyle=rgbm([210,200,170],lt);g.lineWidth=Math.max(.6,sc*.003);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+sc*.03,p[1]+sc*.04);g.stroke();g.fillStyle=rgbm([235,225,190],lt);g.save();g.translate(p[0]+sc*.03,p[1]+sc*.04);g.rotate(.4);g.fillRect(-sc*.015,0,sc*.03,sc*.05);g.restore()}
// dedos (solo en planos cerrados): cuatro dedos y el pulgar; en el cadáver, las yemas en carne viva
function fingers(g,K,a,cfg,lt,s,o){const d=vN(vS(a.ht,a.wr)),side=vN(vX(d,[0,1,0]).every(v=>Math.abs(v)<1e-4)?[1,0,0]:vX(d,[0,1,0]));
  for(let f=0;f<4;f++){const b0=vC(a.ht,side,(f-1.5)*.018*s,d,-.03*s),b1=vC(b0,d,(.07-Math.abs(f-1.5)*.008)*s);const A=K.P(...b0),B=K.P(...b1);if(!A||!B)continue;const sc=K.F/A[2];
    g.fillStyle=rgbm(cfg.skin,.8*lt);capsule(g,A,B,sc*.009*s,sc*.008*s);if(cfg.raw){g.fillStyle=`rgba(${110*lt|0},10,12,.95)`;g.beginPath();g.arc(B[0],B[1],sc*.008*s,0,7);g.fill()}}}
// ---------- marcha: pies que se apoyan en el suelo a lo largo de un camino ----------
function mkPath(pts){const segs=[];let L=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,l,L0:L});L+=l}
  const at=d=>{d=clamp(d,0,L);let q=segs[segs.length-1];for(const x of segs){if(d<=x.L0+x.l){q=x;break}}const k=(d-q.L0)/(q.l||1);return [lerp(q.a[0],q.b[0],k),lerp(q.a[1],q.b[1],k)]};
  const yaw=d=>{const a=at(Math.max(0,d-.2)),b=at(Math.min(L,d+.2));return Math.atan2(b[0]-a[0],b[1]-a[1])};return {L,at,yaw}}
function arcPts(cx,cz,r,a0,a1,n=10){const o=[];for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);o.push([cx+Math.sin(a)*r,cz+Math.cos(a)*r])}return o}
// d: distancia recorrida; o.back: anda hacia atrás (mira al revés del camino)
function gait(path,d,cfg,o={}){const s=cfg.s||1,L=(o.step||.6)*s,tot=path.L,dd=clamp(d,0,tot),p=path.at(dd),yaw=(o.yaw!=null)?o.yaw:path.yaw(dd)+(o.back?Math.PI:0);
  const fr=skFrame(yaw),ramp=clamp(dd/(.3*s))*clamp((tot-dd)/(.3*s));
  const foot=(fd,j)=>{const q=path.at(clamp(fd,0,tot)),yw=o.yaw!=null?o.yaw:path.yaw(clamp(fd,0,tot))+(o.back?Math.PI:0),R=[Math.cos(yw),0,-Math.sin(yw)],sd=j?1:-1;return [q[0]+R[0]*sd*.1*s,.075*s,q[1]+R[2]*sd*.1*s]};
  const feet=[0,1].map(j=>{const ph=((dd+j*L)%(2*L))/(2*L);let fp,lift=0;if(ph<.5){fp=foot(dd-ph*2*L+L/2,j)}else{const d0=dd-(ph-.5)*2*L-L,k=(ph-.5)*2;const a=foot(d0+L/2,j),b=foot(d0+2.5*L,j);fp=vM(a,b,ease(k));lift=.1*s*Math.sin(Math.PI*k)}
    const st0=foot(0,j),st1=foot(tot,j),ri=clamp(dd/(.3*s)),ro=clamp((tot-dd)/(.3*s));if(ri<1)fp=vM(st0,fp,ri);if(ro<1)fp=vM(st1,fp,ro);fp[1]+=lift*ramp;return fp});
  const sw=Math.sin(dd/L*Math.PI)*ramp;return {x:p[0],z:p[1],yaw,py:(o.py||.95)*s-.025*s*Math.abs(Math.sin(dd/L*Math.PI))*ramp,feet,swing:sw,fr}}

// la figura gris: cabeza lisa y alargada, sin pelo ni orejas; en la cara solo dos cuencas hundidas (ni ojos, ni nariz, ni boca)
function greyHead(g,K,J,cfg,lt,o){const s=J.s,hf=J.hf,c=K.P(...J.head);if(!c)return;const sc=K.F/c[2],r=.1*s*sc;
  const cam=K.c,toC=vN([cam.x-J.head[0],cam.y-J.head[1],cam.z-J.head[2]]),fv=vD(hf.F,toC);
  const up=K.P(...vC(J.head,hf.U,.1*s)),ang=up?Math.atan2(up[0]-c[0],-(up[1]-c[1])):0;const sk=m=>rgbm(cfg.skin,m*lt);
  const jw=K.P(...vC(J.head,hf.F,.03*s,hf.U,-.075*s));if(jw){g.fillStyle=sk(.6);g.beginPath();g.ellipse(jw[0],jw[1],r*.55,r*.7,ang,0,7);g.fill()}
  g.save();g.translate(c[0],c[1]);g.rotate(ang);const gr=g.createRadialGradient(-r*.2,-r*.4,r*.1,0,0,r*1.25);gr.addColorStop(0,sk(1.08));gr.addColorStop(.7,sk(.8));gr.addColorStop(1,sk(.52));g.fillStyle=gr;
  g.beginPath();g.ellipse(0,-r*.08,r*.8,r*1.16,0,0,7);g.fill();g.restore();
  if(fv>-.15){const al=clamp((fv+.15)/.4);const P3=(f,u,rr)=>K.P(...vC(J.head,hf.F,f*s,hf.U,u*s,hf.R,rr*s));g.save();g.globalAlpha=al;
    [-1,1].forEach(sd=>{const e=P3(.07,.0,sd*.034);if(!e)return;const rr=r*.24,so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],rr*1.5);so.addColorStop(0,'rgba(0,0,0,.97)');so.addColorStop(.55,'rgba(0,0,0,.85)');so.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=so;g.beginPath();g.ellipse(e[0],e[1],rr*1.5*Math.max(.35,fv),rr*1.75,ang,0,7);g.fill()});
    const m=P3(.08,-.075,0);if(m){g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=Math.max(1,r*.04);g.beginPath();g.moveTo(m[0]-r*.12,m[1]);g.lineTo(m[0]+r*.12,m[1]);g.stroke()}
    g.restore()}}

// el vigilante: cinturón con la emisora y el llavero, hombreras y el parche del brazo
function guardDetail(g,K,J,cfg,o,lt){const s=J.s,fr=J.fr,up=J.up,cam=K.c,toC=vN([cam.x-J.pel[0],cam.y-J.pel[1],cam.z-J.pel[2]]),front=vD(fr.F,toC)>0?1:-1;
  const B=a=>vC(J.pel,fr.U,.075*s,fr.R,Math.sin(a)*.14*s,fr.F,front*Math.cos(a)*.105*s);const pts=[];for(let i=0;i<=12;i++){const p=K.P(...B(lerp(-Math.PI/2,Math.PI/2,i/12)));if(!p)return;pts.push(p)}
  const sc=K.F/pts[6][2];g.strokeStyle=rgbm([18,18,20],lt);g.lineWidth=Math.max(1,sc*.035);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  const rad=K.P(...vC(J.pel,fr.U,.04*s,fr.R,.15*s,fr.F,-.02*s));if(rad){g.fillStyle=rgbm([20,20,22],lt);g.fillRect(rad[0]-sc*.025,rad[1]-sc*.05,sc*.05,sc*.1);g.fillStyle=rgbm([10,10,10],lt);g.fillRect(rad[0]-sc*.004,rad[1]-sc*.12,sc*.008,sc*.07)}
  const ky=K.P(...vC(J.pel,fr.U,.03*s,fr.R,-.15*s,fr.F,-.01*s));if(ky){g.fillStyle=rgbm([180,176,150],lt);g.beginPath();g.arc(ky[0],ky[1],Math.max(1,sc*.018),0,7);g.fill()}
  [-1,1].forEach(sd=>{const a=K.P(...vC(J.shC,up.R,sd*.16*s,up.U,.0)),b=K.P(...vC(J.shC,up.R,sd*.07*s,up.U,.02*s));if(a&&b){g.strokeStyle=rgbm([30,36,56],lt);g.lineWidth=Math.max(1,sc*.03);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}});
  const pa=K.P(...vC(J.arms[0].sh,up.U,-.09*s,up.R,-.045*s));if(pa){g.fillStyle=rgbma([200,170,60],lt,.9);g.beginPath();g.arc(pa[0],pa[1],Math.max(1,sc*.024),0,7);g.fill()}}

// pijama: cuello de solapa, la tira de botones y el bolsillo (solo si mira hacia la cámara)
function pyjDetail(g,K,J,cfg,o,lt){const s=J.s,up=J.up,cam=K.c,toC=vN([cam.x-J.chest[0],cam.y-J.chest[1],cam.z-J.chest[2]]),front=vD(up.F,toC);if(front<-.1)return;
  const P=(...a)=>K.P(...vC(J.shC,...a)),al=clamp((front+.1)/.4);const a=P(up.R,-.075*s,up.F,.11*s,up.U,.01*s),v=P(up.F,.15*s,up.U,-.13*s),c=P(up.R,.075*s,up.F,.11*s,up.U,.01*s),bt=K.P(...vC(J.pel,J.fr.U,.06*s,J.fr.F,.13*s));
  if(!a||!v||!c||!bt)return;const sc=K.F/v[2];g.save();g.globalAlpha=al;g.strokeStyle=rgbm(cfg.trim||[60,62,70],lt);g.lineWidth=Math.max(1,sc*.014);g.lineJoin='round';
  g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(v[0],v[1]);g.lineTo(c[0],c[1]);g.stroke();g.lineWidth=Math.max(.8,sc*.006);g.beginPath();g.moveTo(v[0],v[1]);g.lineTo(bt[0],bt[1]);g.stroke();
  g.fillStyle=rgbm(cfg.trim||[60,62,70],lt);for(let i=1;i<4;i++){const q=[lerp(v[0],bt[0],i/4.2)+sc*.012,lerp(v[1],bt[1],i/4.2)];g.beginPath();g.arc(q[0],q[1],Math.max(.8,sc*.008),0,7);g.fill()}
  const pk=P(up.R,-.085*s,up.F,.135*s,up.U,-.13*s);if(pk){g.lineWidth=Math.max(.8,sc*.006);g.strokeRect(pk[0]-sc*.035,pk[1]-sc*.01,sc*.06,sc*.05)}g.restore()}
// girar en el sitio: pasitos alternos (empieza el pie del lado del giro)
function turnFeet(x,z,yA,yB,k,w=.11,fy=.075){const ns=Math.max(2,Math.ceil(Math.abs(yB-yA)/.7)),lead=yB>yA?1:0;
  const stance=(yw,j)=>{const R=[Math.cos(yw),0,-Math.sin(yw)],sd=j?1:-1;return [x+R[0]*sd*w,fy,z+R[2]*sd*w]};
  const ph=clamp(k)*ns,i=Math.min(ns-1,Math.floor(ph)),f=ph-i,yawAt=m=>lerp(yA,yB,m/ns),foot=s=>(s+lead)%2;
  return [0,1].map(j=>{let last=-1;for(let s=0;s<i;s++)if(foot(s)===j)last=s;if(k>=1){last=-1;for(let s=0;s<ns;s++)if(foot(s)===j)last=s;return stance(last<0?yA:yawAt(last+1),j)}
    const from=stance(last<0?yA:yawAt(last+1),j);if(foot(i)===j){const to=stance(yawAt(i+1),j),p=vM(from,to,ease(f));p[1]+=.07*Math.sin(Math.PI*f);return p}return from})}
const turnSteps=(yA,yB)=>Math.max(2,Math.ceil(Math.abs(yB-yA)/.7));
// andando: las manos se balancean al revés que las piernas
function walkP(G,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py+(o.dy||0),pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,MANC),up=J0.up,sw=G.swing||0;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
// de rodillas: las rodillas en el suelo, las espinillas planas hacia atrás; sit 0 = erguido, 1 = sentado sobre los talones
function kneelP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,sit=o.sit??0,w=.12,fy=o.fy||0;const py=lerp(.56,.38,sit)+fy,hy=py-.055-fy,f=Math.sqrt(Math.max(0,.45*.45-(hy-.06)**2));
  const kn=j=>{const sd=j?1:-1;return [x+R[0]*sd*w+F[0]*f,.06+fy,z+R[2]*sd*w+F[2]*f]};
  const feet=[0,1].map(j=>{const k=kn(j);return [k[0]-F[0]*.42,.075+fy,k[2]-F[2]*.42]});
  return Object.assign({x,z,yaw,py,pitch:o.pitch??.08,feet,knee:[0,1].map(()=>vC([0,0,0],F,1,[0,1,0],-.4)),toe:[0,1].map(()=>vC([0,0,0],F,-1,[0,1,0],-.2))},o.set||{})}
const restHand=(J,j)=>vC(J.arms[j].sh,J.up.U,-.5,J.up.F,.06,J.up.R,(j?1:-1)*.06);
// ---------- objetos ----------
function stick(Q,a,b,col,wid,bias=.05){lineItem(Q,[a,vM(a,b,.5),b],col,wid,{bias})}
// ================== LAS CÁMARAS (blanco y negro, infrarrojos de noche) ==================
// cámara barata de 1997: se graba a 810×1440, sin color; el zoom del grabador amplía la imagen YA GRABADA
const RW=810,RH=1440;
const [SM11,sm11]=OFF(540,960);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
function cctv(g,src,t,o={}){sm11.setTransform(1,0,0,1,0,0);sm11.filter=`blur(${o.soft??.6}px)`;sm11.drawImage(src,0,0,540,960);sm11.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`grayscale(1) contrast(${o.con??1.18}) brightness(${o.br??1.06})`;g.drawImage(SM11,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(232,234,230)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.14;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.95){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.5})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  // al encender la luz, la cámara se queda deslumbrada un momento (exposición automática)
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
const [REC11,rec11]=OFF(RW,RH),[DZ11,dz11]=OFF(W,H);
function digiZoom(src,K,P,z){rec11.filter='blur(.5px)';rec11.drawImage(src,0,0,RW,RH);rec11.filter='none';if(z<=1.001)return REC11;
  const q=K.P(...P)||[W/2,H/2],sx=RW/W,cw=RW/z,ch=RH/z;let cx=q[0]*sx-cw/2,cy=q[1]*sx-ch/2;cx=clamp(cx,0,RW-cw);cy=clamp(cy,0,RH-ch);
  dz11.imageSmoothingEnabled=true;dz11.imageSmoothingQuality='high';dz11.drawImage(REC11,cx,cy,cw,ch,0,0,W,H);return DZ11}
// ---------- pérdida de señal ----------
function lostSignal(g,t,cam){const fi=Math.floor(t*25);g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);g.fillStyle='rgba(240,240,236,.95)';g.font='64px VT';g.textAlign='center';g.fillText(`CAM ${cam} · SIN SEÑAL`,W/2,H*.47);SHOT={kind:'none'}}
// ================== RÓTULOS ==================
let SHOT={kind:'cctv',cam:1,place:'SALÓN',date:'10-11-2003',sec:0,zoom:1};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362);
    if(S.ir){g.fillText('IR',70,412)}
    if(S.audio!=null){const y=S.ir?462:412,n=8,lv=clamp(S.audio);g.fillStyle='rgba(240,240,236,.92)';g.fillText('MIC',70,y);for(let i=0;i<n;i++){const on=i<Math.round(lv*n);g.fillStyle=on?(i>=n-2?'rgba(235,60,40,.95)':'rgba(240,240,236,.92)'):'rgba(240,240,236,.25)';g.fillRect(158+i*17,y-30,12,30)}g.fillStyle='rgba(240,240,236,.92)'}
    g.textAlign='right';g.fillText(S.date,W-70,262);g.fillText(hmsStr(S.sec),W-70,312);let y=362;if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y);y+=50}
    if(S.lapse){g.fillStyle='rgba(255,230,120,.95)';g.fillText(`▶▶ ${S.lapse}`,W-70,y)}}
  else if(S.kind==='ins'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
// ================== CAM 1: LA PUERTA DE LA CASA (desde la borda, a 9 m) ==================
// Casa de piedra del Pirineo: fachada en z = 9 (x de -2,4 a 3,4), puerta de tablones en el centro, ventana con contraventanas a la
// derecha y un ventanuco de la falsa a la izquierda; tejado de losa a dos aguas (cumbrera paralela a la fachada) y chimenea de piedra
// con losa encima. A la derecha, la leñera: un tejadillo sobre dos postes y la pila de troncos. A la izquierda y detrás, el bosque de abetos.
// La cámara está en la pared de la borda, a 3 m de altura. Las huellas son marcas en la nieve que se quedan hasta que vuelve a nevar.
const HX0=-2.4,HX1=3.4,HZ=9.0,EAVE=3.3,RIDGE=5.55,RZ=12.2,EZ=8.55,FH=3.6;
const roofY=z=>EAVE+.12+(z-EZ)*(RIDGE-EAVE)/(RZ-EZ);
const DOOR1={x0:-.45,x1:.45,y1:2.0};
const WIN1={x0:1.5,x1:2.3,y0:1.0,y1:1.85},FALSA={x0:-1.55,x1:-1.05,y0:2.55,y1:2.95};
const CHIM={x0:1.95,x1:2.65,z0:10.7,z1:11.3,y1:6.3};
const SMOKE_P=[2.3,6.45,11.0];
const SHED={x0:3.5,x1:5.05,z0:7.9,z1:9.0,yf:1.95,yb:2.45};
const PILE={x0:3.68,x1:4.88,z:8.32,y1:1.44,r:.088};
const CAM1B={x:.7,y:3.4,z:.8};
const CAM1=aimCam(CAM1B,[.75,2.2,9.0],930);
const S0E=sec(0,0,0,0);
// ---------- luz ----------
function env1(mode){const env={lights:[],amb:.95,fall:.06,tint:[1,1,1],max:1.5,mode};
  if(mode==='dusk')env.amb=.36;
  else if(mode==='ir'){env.lights.push(Object.assign(irLight(CAM1,3.4),{fall:.045,pw:1.6}));env.amb=.012;env.ir=1}
  return env}
// ---------- ruido suave del mundo (para que las texturas encajen entre trozos) ----------
function vnoise(x,z,s){const xi=Math.floor(x),zi=Math.floor(z),fx=x-xi,fz=z-zi,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);const h=(a,b)=>hash(a*12.9898+b*78.233+s*37.719);
  return lerp(lerp(h(xi,zi),h(xi+1,zi),u),lerp(h(xi,zi+1),h(xi+1,zi+1),u),v)}
const fbm=(x,z,s)=>vnoise(x,z,s)*.55+vnoise(x*2.3,z*2.3,s+1)*.3+vnoise(x*5.1,z*5.1,s+2)*.15;
// ---------- el suelo: nieve (o tierra helada antes de nevar) en bandas de profundidad, horneado con la luz ----------
const GBANDS=[[1.2,4,-2.6,4.2,44],[4,7,-3.6,6.2,36],[7,10,-4.6,8.2,28],[10,15,-7.2,11.4,18],[15,24,-11.5,16.5,10],[24,42,-19,27,5]];
function groundAlb(b,snow,yr){const [z0,z1,x0,x1,ppm]=b,w=Math.round((x1-x0)*ppm),h=Math.round((z1-z0)*ppm);
  return txc(`gnd_${z0}_${snow}_${yr}`,w,h,(x)=>{const d=x.createImageData(w,h),a=d.data;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x0+(i+.5)/ppm,Z=z1-(j+.5)/ppm,o=(j*w+i)*4;let v;
      if(snow){v=236+(fbm(X*.35,Z*.35,3)-.5)*18+(fbm(X*1.7,Z*1.7,7)-.5)*7;
        // ondas del viento y el borde de la nieve bajo el alero (menos nieve, más oscuro)
        v+=Math.sin(X*2.1+Z*.7+fbm(X*.5,Z*.5,9)*6)*2.2;if(Z>8.5&&Z<9.05&&X>HX0-.1&&X<HX1+.1)v-=26*clamp((Z-8.5)/.4);
        if(X>SHED.x0-.1&&X<SHED.x1+.1&&Z>SHED.z0+.1&&Z<SHED.z1)v-=60;if(hash(i*7.31+j*3.17+z0)>.996)v+=14}
      else{const gr=fbm(X*.8,Z*.8,4);v=84+(gr-.5)*40+(hash(i*1.7+j*9.3+z0)-.5)*22;
        // el camino pisado de la puerta a la leñera y a la carretera, y restos de nieve vieja a la sombra
        const dP=Math.min(Math.hypot(X-1.8,(Z-8.0)*1.6)-1.9<0?Math.abs(Math.hypot(X-1.8,(Z-8.0)*1.6)-1.9):9,Math.abs((X-.25)-(8.6-Z)*.35)*(Z<8.7?1:9));
        if(dP<.35)v+=18*(1-dP/.35);const old=fbm(X*.6,Z*.6,11);if(old>.62||(Z>8.4&&Z<9.0&&old>.42))v=lerp(v,205,clamp((old-.5)*4))}
      if(yr)v-=4;v=clamp(v,0,255);a[o]=v;a[o+1]=v;a[o+2]=v*(snow?1.01:.96);a[o+3]=255}
    x.putImageData(d,0,0)})}
function groundItems(QG,env,snow,yr){GBANDS.forEach(b=>{const [z0,z1,x0,x1,ppm]=b,alb=groundAlb(b,snow,yr);
  const bk=bakedWall(`g${z0}_${snow}_${yr}`,alb,(i,j)=>[x0+i/ppm,0,z1-j/ppm],env);
  QG.push({p:[[x0,0,z1],[x1,0,z1],[x1,0,z0],[x0,0,z0]],c:[0,0,0],a:0,nocull:1,bias:0,f:(g,K)=>texQuad(g,K,[[x0,0,z1],[x1,0,z1],[x0,0,z0],[x1,0,z0]],bk.width,bk.height,x=>x.drawImage(bk,0,0),false)})})}
// ---------- la fachada: mampostería con cal, esquinas de sillar, dintel de piedra ----------
const FPX=90;
function facadeAlb(yr){const w=Math.round((HX1-HX0)*FPX),h=Math.round(FH*FPX);return txc('fac'+yr,w,h,(x)=>{
  x.fillStyle=yr?'rgb(150,146,136)':'rgb(166,160,148)';x.fillRect(0,0,w,h);
  // piedras irregulares
  let sd=11;for(let row=0;row<26;row++){let px=-hash(row*3.3)*40;const y=row*h/26;while(px<w){const sw=30+hash(sd++)*60,sh=h/26*(.8+hash(sd++)*.5),c=118+hash(sd++)*50;
    x.fillStyle=`rgb(${c|0},${(c*.97)|0},${(c*.9)|0})`;x.beginPath();x.ellipse(px+sw/2,y+sh/2,sw/2-2,sh/2-1.5,(hash(sd++)-.5)*.2,0,7);x.fill();
    x.fillStyle=`rgba(0,0,0,${.1+hash(sd++)*.12})`;x.beginPath();x.ellipse(px+sw/2+2,y+sh/2+2,sw/2-3,sh/2-2,0,0,Math.PI);x.fill();px+=sw+2+hash(sd++)*5}}
  // cal antigua (manchas claras) y churretones bajo el alero
  for(let i=0;i<40;i++){const px=hash(i*5.1)*w,py=hash(i*2.9)*h,r=30+hash(i*7.7)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(225,220,205,${yr?.12:.3})`);gr.addColorStop(1,'rgba(225,220,205,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<30;i++){const px=hash(i*9.3)*w,l=20+hash(i*4.4)*(yr?140:70);x.fillStyle=`rgba(40,36,30,${.06+hash(i)*.08})`;x.fillRect(px,0,3+hash(i*2)*5,l)}
  // esquinas de sillar
  [[0,1],[w-34,-1]].forEach(([qx])=>{for(let k=0;k<9;k++){const y=k*h/9,big=k%2;x.fillStyle=`rgb(${150+hash(k*3+qx)*30|0},${146+hash(k*3+qx)*28|0},${136+hash(k*3+qx)*24|0})`;x.fillRect(qx-(big&&qx?22:0),y+2,34+(big?22:0),h/9-4)}});
  // puerta: jambas y dintel de piedra
  const dx0=(DOOR1.x0-HX0)*FPX,dx1=(DOOR1.x1-HX0)*FPX,dyT=(FH-DOOR1.y1)*FPX;
  x.fillStyle='rgb(176,170,156)';x.fillRect(dx0-16,dyT-26,dx1-dx0+32,26);x.fillRect(dx0-14,dyT,14,h-dyT);x.fillRect(dx1,dyT,14,h-dyT);
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;x.strokeRect(dx0-16,dyT-26,dx1-dx0+32,26);
  // ventana: marco de piedra
  const wx0=(WIN1.x0-HX0)*FPX,wx1=(WIN1.x1-HX0)*FPX,wy0=(FH-WIN1.y1)*FPX,wy1=(FH-WIN1.y0)*FPX;x.fillStyle='rgb(176,170,156)';x.fillRect(wx0-12,wy0-14,wx1-wx0+24,wy1-wy0+28);
  x.fillStyle='rgb(150,146,136)';x.fillRect(wx0-18,wy1+4,wx1-wx0+36,12);
  // ventanuco de la falsa
  const fx0=(FALSA.x0-HX0)*FPX,fx1=(FALSA.x1-HX0)*FPX,fy0=(FH-FALSA.y1)*FPX,fy1=(FH-FALSA.y0)*FPX;x.fillStyle='rgb(14,12,10)';x.fillRect(fx0,fy0,fx1-fx0,fy1-fy0);
  x.fillStyle='rgb(70,56,40)';for(let k=1;k<4;k++)x.fillRect(fx0+k*(fx1-fx0)/4-2,fy0,4,fy1-fy0);x.strokeStyle='rgb(160,154,142)';x.lineWidth=6;x.strokeRect(fx0-3,fy0-3,fx1-fx0+6,fy1-fy0+6);
  // el zócalo húmedo
  const gr=x.createLinearGradient(0,h-60,0,h);gr.addColorStop(0,'rgba(30,28,24,0)');gr.addColorStop(1,'rgba(30,28,24,.35)');x.fillStyle=gr;x.fillRect(0,h-60,w,60)})}
// la puerta: tablones con herrajes
function doorAlbE(x,w,h,yr){x.fillStyle=yr?'rgb(84,70,54)':'rgb(96,74,52)';x.fillRect(0,0,w,h);for(let i=0;i<5;i++){const px=i*w/5;x.fillStyle=`rgba(0,0,0,${.18+hash(i*3.1)*.12})`;x.fillRect(px,0,3,h);
  for(let k=0;k<30;k++){x.fillStyle=`rgba(${hash(i*9+k)>.5?20:140},${hash(i*9+k)>.5?14:110},10,.08)`;x.fillRect(px+4+hash(i*7+k*1.3)*(w/5-8),hash(k*3.3+i)*h,2,20+hash(k)*60)}}
  x.fillStyle='rgb(30,28,26)';[.14,.82].forEach(k=>{x.fillRect(0,h*k,w*.72,h*.035);x.beginPath();x.arc(w*.72,h*(k+.0175),h*.022,0,7);x.fill()});
  x.beginPath();x.arc(w*.85,h*.5,w*.045,0,7);x.fill();x.fillStyle='rgb(20,18,16)';x.fillRect(w*.83,h*.56,w*.04,h*.05);
  if(yr){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,h*.9,w,h*.1)}}
// la pila de leña vista de frente: las testas de los troncos (fila de arriba incompleta según los que quedan)
function pileFace(x,w,h,top,lifted){x.fillStyle='rgb(26,20,14)';x.fillRect(0,0,w,h);const rows=8,rr=h/rows/2;
  for(let r=0;r<rows;r++){const n=7,y=h-(r+.5)*h/rows;for(let i=0;i<n;i++){if(r===rows-1&&(i>=top||(lifted&&lifted.includes(i))))continue;const cx=(i+.5+(r%2?.3:-.1))*w/n,rad=rr*(.82+hash(r*7+i)*.2);
    if(cx+rad>w)continue;x.fillStyle=`rgb(${150+hash(r*3+i)*40|0},${120+hash(r*3+i)*30|0},${86+hash(r*5+i)*20|0})`;x.beginPath();x.arc(cx,y,rad,0,7);x.fill();
    x.strokeStyle='rgba(60,40,20,.6)';x.lineWidth=2;x.beginPath();x.arc(cx,y,rad*.55,0,7);x.stroke();x.strokeStyle='rgba(40,26,14,.9)';x.lineWidth=3;x.beginPath();x.arc(cx,y,rad,0,7);x.stroke()}}}
const PILE_N=7,pileX=i=>PILE.x0+(i+.5+.3)*(PILE.x1-PILE.x0)/PILE_N;
// ---------- los abetos (y la nieve en las ramas) ----------
const FIRS=(()=>{const o=[];let s=5;const add=(n,x0,x1,z0,z1,h0,h1)=>{for(let i=0;i<n;i++){const x=lerp(x0,x1,hash(s++)),z=lerp(z0,z1,hash(s++));
  if(x>HX0-1.2&&x<HX1+1.5&&z<17)continue;if(x>SHED.x0-1&&x<SHED.x1+1.5&&z<11)continue;o.push({x,z,h:lerp(h0,h1,hash(s++)),sd:s++})}};
  add(46,-13,-3.7,12.6,34,7,12);add(14,-8,-4.45,10.6,13.5,6.5,10);add(42,-5,10,21,40,8,13);add(30,7,20,16,40,8,13);add(8,-9,-5,6,12.6,6,10);
  return o.sort((a,b)=>b.z-a.z)})();
function treeItem(Q,tr,snow,lit,ir){const {x,z,h,sd}=tr,base=[x,0,z],top=[x,h,z],R=h*(.17+hash(sd*1.7)*.05);Q.push({p:[base,top,[x+R,h*.3,z]],c:[0,0,0],a:0,bias:-.2,f:(g,K)=>{
  const b=K.P(...base),t=K.P(...top);if(!b||!t)return;const sc=K.F/b[2],L=clamp(lit([x,h*.45,z]),.0,1.3),al=ir?140:52,col=[al*.9,al,al*.92],sn=[236,236,240];
  g.fillStyle=rgbm([40,34,28],L*.8);g.fillRect(b[0]-sc*.1,b[1]-sc*h*.1,sc*.2,sc*h*.1);
  const T=8;for(let k=0;k<T;k++){const f0=k/T,yb=h*(.06+.82*f0),yt=Math.min(h,h*(.06+.82*(k+1)/T)+h*.16),wb=R*(1-f0*.86)*(.88+hash(sd+k)*.26);
    const pb=K.P(x,yb,z),pt=K.P(x,yt,z);if(!pb||!pt)continue;const ww=wb*sc,n=9,th=pb[1]-pt[1];
    const edge=[];for(let i=0;i<=n;i++){const a=i/n,e=Math.abs(a*2-1);edge.push([pb[0]+(a*2-1)*ww,pb[1]+e*ww*.16-(1-e)*th*.05+(hash(sd*3+k*11+i)-.5)*th*.12])}
    g.fillStyle=rgbm(col,L*(.7+.3*k/T));g.beginPath();g.moveTo(pt[0],pt[1]);edge.forEach(q=>g.lineTo(q[0],q[1]));g.closePath();g.fill();
    if(snow){// la nieve encima de las ramas: manchas sueltas sobre la parte de arriba de cada piso
      g.fillStyle=rgbm(sn,L*.97);for(let i=0;i<n;i++){const a0=i/n,a1=(i+1)/n,e0=edge[i],e1=edge[i+1],h0=.55+hash(sd*5+k*7+i)*.3;
        g.beginPath();g.moveTo(lerp(pt[0],e0[0],h0),lerp(pt[1],e0[1],h0));g.lineTo(lerp(pt[0],e1[0],h0),lerp(pt[1],e1[1],h0));g.lineTo(lerp(pt[0],e1[0],h0+.14),lerp(pt[1],e1[1],h0+.14));g.lineTo(lerp(pt[0],e0[0],h0+.1),lerp(pt[1],e0[1],h0+.1));g.closePath();g.fill()}
      g.beginPath();g.moveTo(pt[0],pt[1]);g.lineTo(lerp(pt[0],edge[0][0],.3),lerp(pt[1],edge[0][1],.3));g.lineTo(lerp(pt[0],edge[n][0],.3),lerp(pt[1],edge[n][1],.3));g.closePath();g.fill()}}}})}
// ---------- huellas en la nieve (y mojadas / de polvo en el suelo de la entrada) ----------
// pr: {x,z,yaw,j,s (fuerza 0..1), age (0..1 al aparecer), kind}
function printShape(pr,sc=1){const f=[Math.sin(pr.yaw),Math.cos(pr.yaw)],r=[Math.cos(pr.yaw),-Math.sin(pr.yaw)],P=(a,b)=>[pr.x+f[0]*a+r[0]*b,pr.z+f[1]*a+r[1]*b];
  const ell=(c,l,w,n=12)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.push(P(c+Math.cos(a)*l*sc,Math.sin(a)*w*sc*(pr.j?1:-1)*(Math.cos(a)>0?1:.92)))}return o};
  return pr.kind==='wet'||pr.kind==='dust'||pr.kind==='stain'?[ell(.06,.1,.048),ell(-.1,.045,.042,10)]:[ell(.07,.15,.075),ell(-.12,.07,.066,10)]}
function drawPrint(g,K,pr,L,o={}){const k=clamp(pr.age??1),s=pr.s??1;if(k<=0||s<=0)return;const sh=printShape(pr,lerp(.6,1,ease(k)));const y=o.y||.004;
  const poly=(pts,col)=>{const sp=pts.map(p=>K.P(p[0],y,p[1]));if(sp.some(q=>!q))return null;g.fillStyle=col;g.beginPath();sp.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();return sp};
  const base=o.base||236;
  if(pr.kind==='wet'){sh.forEach(pts=>poly(pts,rgbma([base*.45,base*.45,base*.47],L,.75*s*k)));if(o.spec&&s>.6){const c=K.P(pr.x+Math.sin(pr.yaw)*.05,y,pr.z+Math.cos(pr.yaw)*.05);if(c)glowAt(g,c[0],c[1],K.F*.05/c[2],[255,255,255],.12*s*L)}return}
  if(pr.kind==='dust'){sh.forEach(pts=>poly(pts,rgbma([226,222,212],L,.72*s*k)));printShape(pr,.7).forEach(pts=>poly(pts,rgbma([246,244,236],L,.35*s*k)));return}
  if(pr.kind==='stain'){sh.forEach(pts=>poly(pts,rgbma([base*.82,base*.82,base*.8],L,.5*s)));return}
  // nieve: el hueco (más oscuro), el fondo (aún más) y el labio de la pared del fondo; de noche la pared del fondo brilla con el foco
  const sc=lerp(.6,1,ease(k)),toC=vN(vS([K.c.x,0,K.c.z],[pr.x,0,pr.z])),shift=(pts,d)=>pts.map(p=>[p[0]+toC[0]*d,p[1]+toC[2]*d]);
  const c1=lerp(1,o.ir?.55:.62,s),c2=lerp(1,o.ir?.36:.46,s),c3=lerp(1,o.ir?1.12:.9,s);
  sh.forEach(pts=>poly(pts,rgbm([base*c1,base*c1,base*c1*1.02],L)));
  const inner=printShape(pr,sc*.72);if(s>.25){inner.forEach(pts=>poly(shift(pts,.03),rgbm([base*c2,base*c2,base*c2*1.03],L)));
    const far=printShape(pr,sc*.9);far.forEach(pts=>{const sp=shift(pts,-.035);poly(sp,rgbm([base*c3,base*c3,base*c3],L))});inner.forEach(pts=>poly(shift(pts,.045),rgbm([base*c2,base*c2,base*c2*1.03],L)))}
  // de cerca: los tacos de la suela
  const cc=K.P(pr.x,y,pr.z);if(cc&&s>.5&&K.F*.3/cc[2]>60){const f=[Math.sin(pr.yaw),Math.cos(pr.yaw)],r=[Math.cos(pr.yaw),-Math.sin(pr.yaw)];g.strokeStyle=rgbm([base*c2*.8,base*c2*.8,base*c2*.82],L);g.lineWidth=Math.max(1,K.F*.012/cc[2]);
    [-.17,-.13,-.06,.0,.06,.12,.17].forEach((a,i)=>{const w=i<2?.05:.065,A=K.P(pr.x+f[0]*a*sc+r[0]*w*sc,y,pr.z+f[1]*a*sc+r[1]*w*sc),B=K.P(pr.x+f[0]*a*sc-r[0]*w*sc,y,pr.z+f[1]*a*sc-r[1]*w*sc);if(A&&B){g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}})}
  // al aparecer: un poco de nieve que salta
  if(k<1&&o.pop){const c=K.P(pr.x,.03,pr.z);if(c){const r=K.F*.12/c[2]*(1-k);g.fillStyle=rgbma([250,250,250],L,.45*(1-k));for(let i=0;i<6;i++){const a=hash(pr.x*31+i)*6.28;g.beginPath();g.arc(c[0]+Math.cos(a)*r,c[1]-Math.abs(Math.sin(a))*r*.8,Math.max(1,K.F*.012/c[2]),0,7);g.fill()}}}}
// pisadas de un camino: los apoyos del mismo paso que se dibuja (persona visible) o un apoyo cada «step» (alternando pie)
const PRC={};
function gaitPrints(key,path,cfg,step,o={}){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.012){const G=gait(path,d,cfg,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752*(cfg.s||1))return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;last[j]=q;out.push({x:q[0],z:q[1],j,d,yaw:path.yaw(d)})})}
  PRC[key]=out;return out}
function stridePrints(key,path,n,o={}){if(PRC[key])return PRC[key];const out=[];const st=o.stride||path.L/n,d0=o.d0??st*.5;
  for(let i=0;i<n;i++){const d=Math.min(path.L,d0+i*st),q=path.at(d),yw=path.yaw(d),j=i%2,R=[Math.cos(yw),-Math.sin(yw)],sd=j?1:-1;out.push({x:q[0]+R[0]*sd*.1,z:q[1]+R[1]*sd*.1,j,d,yaw:yw+(hash(i*3.7+n)-.5)*.12,i})}
  PRC[key]=out;return out}
// ================== LOS CAMINOS ==================
const NARC={s:1,skin:[176,142,120],top:[52,56,62],pants:[44,44,48],shoe:[30,28,26],hair:'#1c1814',sleeve:'long',kind:'casual',hairF:.04,hairU:.06,hairR:.98,beanie:[36,36,40]};
const MANC=NARC;
const P_OUT=mkPath([[.02,9.35],[.05,8.75],[.9,8.2],[2.6,7.72],[4.18,7.82]]);
const P_BACK=mkPath([[4.18,7.72],[2.6,7.48],[.9,7.94],[.12,8.62],[.02,9.35]]);
const P_STR=mkPath([[-4.1,10.95],[-3.25,9.35],[-2.3,8.5],[-1.2,8.22],[-.12,8.5]]);
const P_GIN=mkPath([[4.6,1.3],[2.1,5.4],[.35,8.45]]),P_GOUT=mkPath([[.45,8.45],[2.3,5.5],[4.9,1.5]]);
const P_LEAVE=mkPath([[.02,9.35],[.08,8.6],[1.2,6.6],[2.6,3.7],[3.7,1.5]]);
const P_TOCAM=mkPath([[.05,8.55],[.35,5.6],[.55,2.8]]);
const CLX_OFF=[.06,.1];
// pisadas que se quedan en la nieve: [conjunto, hora absoluta en que aparece cada una]
function printSets(){if(PRC.sets)return PRC.sets;const S=[];
  const own=(T0,key,kind,off=[0,0],tm=TRIP)=>{gaitPrints('po',P_OUT,NARC,.66).forEach(p=>{if(p.z>8.82)return;S.push(Object.assign({},p,{x:p.x+off[0],z:p.z+off[1],T:T0+tm.out[0]+p.d/P_OUT.L*(tm.out[1]-tm.out[0]),set:key,kind}))});
    gaitPrints('pb',P_BACK,NARC,.66).forEach(p=>{if(p.z>8.82)return;S.push(Object.assign({},p,{x:p.x+off[0],z:p.z+off[1],T:T0+tm.back[0]+p.d/P_BACK.L*(tm.back[1]-tm.back[0]),set:key,kind}))})};
  own(OWN_T0,'own','snow');
  stridePrints('str',P_STR,STR_N,{stride:P_STR.L/(STR_N-.4),d0:.2}).forEach((p,i)=>S.push(Object.assign({},p,{T:ABS(4,hms(3,20,0))+i*STR_DT,set:'str',kind:'snow'})));
  // la Guardia Civil (dos, uno al lado del otro): entran a las 12:38 y salen a las 13:06
  [-.32,.32].forEach((o,g)=>{const off=q=>{const yw=q.yaw;return [Math.cos(yw)*o,-Math.sin(yw)*o]};
    gaitPrints('gi'+g,P_GIN,NARC,.7).forEach(p=>{const d=off(p);S.push(Object.assign({},p,{x:p.x+d[0],z:p.z+d[1],T:ABS(5,hms(12,38,0))+p.d/1.2,set:'gc',kind:'snow'}))});
    gaitPrints('go'+g,P_GOUT,NARC,.7).forEach(p=>{const d=off(p);S.push(Object.assign({},p,{x:p.x+d[0],z:p.z+d[1],T:ABS(5,hms(13,6,0))+p.d/1.2,set:'gc',kind:'snow'}))})});
  gaitPrints('lv',P_LEAVE,NARC,.68).forEach(p=>{if(p.z>8.82)return;S.push(Object.assign({},p,{T:ABS(5,hms(17,56,30))+LV_WALK[0]+p.d/P_LEAVE.L*(LV_WALK[1]-LV_WALK[0]),set:'lv',kind:'snow'}))});
  own(CLX_T0,'clx','snow',CLX_OFF);
  // 2026
  const E_REF=ABS(901,DAYS.endNight.s0);own(E_REF,'e26','snow',[0,0],{out:E_OUT,back:E_BACK});
  stridePrints('tc',P_TOCAM,6,{stride:.86,d0:.5}).forEach((p,i)=>S.push(Object.assign({},p,{T:E_REF+E_TOCAM[0]+i*.19,set:'tc',kind:'snow'})));
  PRC.sets=S;return S}
// cuánto ha nevado encima entre T0 y T1 (1 = tapadas del todo)
const SNOWFALL=[[ABS(5,hms(18,5,0)),ABS(6,hms(1,30,0))]];
function snowOver(T0,T1){let a=0;SNOWFALL.forEach(([s0,s1])=>{const x0=Math.max(T0,s0),x1=Math.min(T1,s1);if(x1>x0)a+=(x1-x0)/(s1-s0)});return clamp(a)}
// ---- la salida del día 5 (u de la línea 11) ----
const LV_OPEN=[.1,.6],LV_STEP=[.6,1.05],LV_LOCK=[1.1,1.85],LV_WALK=[1.9,4.1];
// ================== EL ESTADO DE CADA MOMENTO ==================
function extState(mo,u){const D=DAYS[mo],T=absOf(mo,u),yr=D.day>=900?1:0;
  const ls={mo,u,T,yr,mode:D.mode,clock:clockOf(mo,u),snow:D.mode==='bare'?0:1,door:0,people:[],logsTop:7,lifted:[],floatLogs:[],smoke:0,snowing:0,win:0,shut:yr,prints:[],pops:0};
  // la leña que queda en la fila de arriba
  if(T>OWN_T0+TRIP.pick[0]+.4)ls.logsTop=4;if(T>CLX_T0+TRIP.pick[0])ls.logsTop=2;if(yr){ls.logsTop=3}
  // humo: si él está en casa (día) o si alguien ha encendido el fuego
  ls.smoke={set1:.8,own:.7,leave:.25,morning:1.0}[mo]||0;
  if(mo==='leave')ls.snowing=lerp(.25,1,ez(u,3.2,5.2));if(mo==='endNight'||mo==='endDay')ls.snowing=mo==='endNight'?.35:.15;if(mo==='hook'||mo==='night')ls.snowing=.12;
  // huellas visibles
  if(ls.snow){const S=printSets();S.forEach(p=>{if(yr!==(p.set==='e26'||p.set==='tc'?1:0))return;if(p.T>T)return;const age=clamp((T-p.T)/.16);const cov=snowOver(p.T,T);
    ls.prints.push(Object.assign({},p,{age,s:lerp(1,.2,cov)}))})}
  // personas y puerta
  if(mo==='set1'){// vuelve de la leñera con leña y entra
    const k=ez(u,.0,2.75),G=gait(P_BACK,P_BACK.L*lerp(.05,.86,k),NARC,{step:.66});const p=walkP(G);carryLogs(p,ls,3);ls.door=ez(u,2.55,3.0)*1.05*(1-ez(u,3.8,4.3));
    if(u>2.75){const k2=ez(u,2.85,3.7);const G2=gait(P_BACK,P_BACK.L*lerp(.86,1,k2),NARC,{step:.66});const p2=walkP(G2);carryLogs(p2,ls,3);if(u<3.75)ls.people.push({p:p2,cfg:NARC})}else ls.people.push({p,cfg:NARC})}
  if(mo==='own'){const tau=ls.clock-(D.s0+1.5);if(tau>-.2)ownTrip(ls,tau,1)}
  if(mo==='leave')leaveState(ls,u);
  if(mo==='endNight')endState(ls,u);
  if(mo==='endDay'){ls.shut=1}
  return ls}
// los troncos en brazos (delante del pecho)
function carryLogs(p,ls,n){const J=skJoints(p,NARC),c=vC(J.pel,J.fr.U,.3,J.fr.F,.26);p.hands=[vC(c,J.fr.R,-.17,J.fr.U,-.06),vC(c,J.fr.R,.17,J.fr.U,-.06)];p.elb=[vC([0,0,0],J.fr.R,-.6,J.fr.U,-.5),vC([0,0,0],J.fr.R,.6,J.fr.U,-.5)];
  for(let i=0;i<n;i++)ls.floatLogs.push({c:vC(c,J.fr.U,.02+(i%2)*.09,J.fr.F,(i-1)*.03,J.fr.R,(i%2?.03:-.02)),ax:J.fr.R,len:.4})}
// la salida a por leña: abre, va a la leñera, coge tres troncos y vuelve (tau en segundos de grabación real)
function ownTrip(ls,tau,vis){ls.door=ez(tau,TRIP.open[0],TRIP.open[1])*1.0*(1-ez(tau,TRIP.close[0],TRIP.close[1]));if(!vis)return;let p;
  if(tau<TRIP.out[0]){const G=gait(P_OUT,.02,NARC,{step:.66});p=walkP(G)}
  else if(tau<TRIP.out[1]){const G=gait(P_OUT,P_OUT.L*ez(tau,TRIP.out[0],TRIP.out[1])*1,NARC,{step:.66});p=walkP(G)}
  else if(tau<TRIP.pick[1]){const yaw=lerpAng(P_OUT.yaw(P_OUT.L),0,ez(tau,TRIP.pick[0],TRIP.pick[0]+.4));p=standP(4.18,7.8,yaw,{stance:.13});const kb=Math.sin(seg01(tau,TRIP.pick[0]+.3,TRIP.pick[1]-.2)*Math.PI);p.hunch=.35*kb;p.py-=.05*kb;
    const J=skJoints(p,NARC);const tgt=[pileX(5),PILE.y1-.05,PILE.z-.02];p.hands=[vM(restHand(J,0),vC(tgt,[1,0,0],-.15),kb),vM(restHand(J,1),tgt,kb)];
    const n=Math.floor(seg01(tau,TRIP.pick[0]+.4,TRIP.pick[1]-.3)*3.99);ls.lifted=[6,5,4].slice(0,n);if(tau>TRIP.pick[1]-.35)carryLogs(p,ls,3);else for(let i=0;i<n;i++)ls.floatLogs.push({c:vC(J.chest,J.fr.F,.25,J.fr.U,-.1+i*.08),ax:J.fr.R,len:.4})}
  else if(tau<TRIP.close[1]+.4){const G=gait(P_BACK,P_BACK.L*ez(tau,TRIP.back[0],TRIP.back[1]),NARC,{step:.66});p=walkP(G);carryLogs(p,ls,3)}
  if(p&&tau<TRIP.back[1]+.05)ls.people.push({p,cfg:NARC})}
function leaveState(ls,u){ls.door=ez(u,LV_OPEN[0],LV_OPEN[1])*.95*(1-ez(u,LV_STEP[1],LV_LOCK[0]+.2));let p;
  if(u<LV_STEP[1]){const G=gait(P_LEAVE,P_LEAVE.L*.1*ez(u,LV_OPEN[0],LV_STEP[1]),NARC,{step:.68});p=walkP(G)}
  else if(u<LV_WALK[0]){p=standP(.08,8.62,0,{stance:.12});const J=skJoints(p,NARC);const lk=[.32,1.05,8.98];const k=ez(u,LV_LOCK[0],LV_LOCK[0]+.3)*(1-ez(u,LV_LOCK[1]-.25,LV_LOCK[1]));p.hands=[restHand(J,0),vM(restHand(J,1),lk,k)];
}
  else{const G=gait(P_LEAVE,P_LEAVE.L*lerp(.1,1,ez(u,LV_WALK[0],LV_WALK[1])),NARC,{step:.68});p=walkP(G)}
  if(u<LV_WALK[1]-.02)ls.people.push({p,cfg:NARC,bag:1})}
// 2026: la puerta se abre sola, huellas a la leñera, dos troncos que vuelven flotando, se cierra, humo, y huellas hacia la cámara
function endState(ls,u){if(u<E_CUT)return;ls.door=ez(u,E_OPEN[0],E_OPEN[1])*1.1*(1-ez(u,E_CLOSE[0],E_CLOSE[1]));
  if(u>E_LIFT[0]){const lift=[ls.logsTop-1,ls.logsTop-2];ls.lifted=lift;const kL=ez(u,E_LIFT[0],E_LIFT[1]);
    lift.forEach((i,n)=>{const from=[pileX(i),PILE.y1-.09,PILE.z+.15];let c;
      if(u<E_BACK[0])c=vM(from,[4.05-n*.04,1.02+n*.1,7.85],kL);
      else{const d=P_BACK.L*ez(u,E_BACK[0],E_BACK[1]);const q=P_BACK.at(Math.min(d,P_BACK.L)),yw=P_BACK.yaw(Math.min(d,P_BACK.L-.05)),F=[Math.sin(yw),0,Math.cos(yw)];c=[q[0]+F[0]*.3,1.02+n*.1+Math.sin(d*5)*.02,q[1]+F[2]*.3]}
      const yw=u<E_BACK[0]?lerp(0,P_BACK.yaw(.1),kL):P_BACK.yaw(Math.min(P_BACK.L-.05,P_BACK.L*ez(u,E_BACK[0],E_BACK[1])));
      if(u<E_CLOSE[0]+.1)ls.floatLogs.push({c,ax:[Math.cos(yw),0,-Math.sin(yw)],len:.4,inDoor:c[2]>8.9})})}
  ls.smoke=.9*ez(u,E_SMOKE,E_SMOKE+1.4)}
// ================== EL MUNDO DE LA CAM 1 ==================
function extWorld(ls,K){const env=env1(ls.mode),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.04,.01,1.45);
  const QG=[],QD=[],Q=[];
  groundItems(QG,env,ls.snow,ls.yr);
  // las huellas (y su sombra)
  const base=ls.snow?236:90;ls.prints.forEach(pr=>{const L=lit([pr.x,0,pr.z]);QD.push({p:[[pr.x,0,pr.z],[pr.x+.05,0,pr.z],[pr.x,0,pr.z+.05]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>drawPrint(g,K,pr,L,{ir,base,pop:1})})});
  // la luz de la puerta abierta sobre la nieve (sólo si hay luz dentro)
  // la fachada
  const fA=facadeAlb(ls.yr),fB=bakedWall('fac'+ls.yr,fA,(i,j)=>[HX0+i/FPX,FH-j/FPX,HZ],env);
  Q.push({p:[[HX0,0,HZ],[HX1,0,HZ],[HX1,FH,HZ],[HX0,FH,HZ]],c:[0,0,0],a:0,bias:-3,nocull:1,f:(g,K)=>texQuad(g,K,[[HX0,FH,HZ],[HX1,FH,HZ],[HX0,0,HZ],[HX1,0,HZ]],fB.width,fB.height,x=>x.drawImage(fB,0,0),false)});
  // el tejado (con nieve), el alero y su sombra
  const rx0=HX0-.32,rx1=HX1+.32,rT=RIDGE+.12;
  const roofC=ls.snow?[232,232,236]:[70,70,74];
  Q.push({p:[[rx0,roofY(EZ),EZ],[rx1,roofY(EZ),EZ],[rx1,rT,RZ],[rx0,rT,RZ]],c:roofC,bias:-1.5,f:(g,K,it)=>{if(!ls.snow){// losas de pizarra
      for(let r=0;r<14;r++){const z=lerp(EZ,RZ,r/14);const a=K.P(rx0,roofY(z),z),b=K.P(rx1,roofY(z),z);if(!a||!b)continue;g.strokeStyle=rgbma([30,30,34],it.L,.7);g.lineWidth=Math.max(1,K.F*.012/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
    else{for(let i=0;i<26;i++){const x=lerp(rx0,rx1,hash(i*3.3)),z=lerp(EZ,RZ,hash(i*7.1)),a=K.P(x,roofY(z),z);if(a){g.fillStyle=rgbma([200,200,206],it.L,.25);g.beginPath();g.ellipse(a[0],a[1],K.F*.4/a[2],K.F*.06/a[2],0,0,7);g.fill()}}}}});
  // el canto del alero y el labio de nieve
  Q.push({p:[[rx0,EAVE,EZ],[rx1,EAVE,EZ],[rx1,EAVE+.12,EZ],[rx0,EAVE+.12,EZ]],c:[60,50,40],bias:-1.4});
  if(ls.snow)Q.push({p:[[rx0,EAVE+.12,EZ-.05],[rx1,EAVE+.12,EZ-.05],[rx1,EAVE+.24,EZ+.05],[rx0,EAVE+.24,EZ+.05]],c:[228,228,232],bias:-1.3,f:(g,K,it)=>{// carámbanos
    for(let i=0;i<40;i++){const x=lerp(rx0+.1,rx1-.1,hash(i*5.7)),l=.05+hash(i*3.9)*.28;if(hash(i*1.3)>.55)continue;const a=K.P(x,EAVE+.02,EZ),b=K.P(x,EAVE+.02-l,EZ);if(!a||!b)continue;
      g.fillStyle=rgbma([220,222,230],it.L,.85);g.beginPath();g.moveTo(a[0]-K.F*.012/a[2],a[1]);g.lineTo(a[0]+K.F*.012/a[2],a[1]);g.lineTo(b[0],b[1]);g.closePath();g.fill()}}});
  // el sofito (bajo el alero, en sombra)
  Q.push({p:[[rx0,EAVE,EZ],[rx1,EAVE,EZ],[rx1,FH,HZ],[rx0,FH,HZ]],c:[44,38,32],bias:-1.45,f:(g,K,it)=>{for(let i=0;i<22;i++){const x=lerp(rx0+.1,rx1-.1,i/21),a=K.P(x,EAVE,EZ),b=K.P(x,FH,HZ);if(!a||!b)continue;g.strokeStyle=rgbm([70,58,44],it.L);g.lineWidth=Math.max(1,K.F*.05/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}});
  // la chimenea (piedra, losa encima sobre cuatro piedras, nieve en la losa)
  const cy0=roofY(CHIM.z0)-.1;cube(Q,S0E,CHIM.x0,CHIM.x1,cy0,CHIM.y1-.2,CHIM.z0,CHIM.z1,[128,122,112],{bias:-1});
  [[CHIM.x0+.06,CHIM.z0+.06],[CHIM.x1-.06,CHIM.z0+.06]].forEach(([x,z])=>cube(Q,S0E,x-.05,x+.05,CHIM.y1-.2,CHIM.y1-.05,z-.05,z+.05,[110,106,98],{bias:-.95}));
  cube(Q,S0E,CHIM.x0-.08,CHIM.x1+.08,CHIM.y1-.05,CHIM.y1+.03,CHIM.z0-.08,CHIM.z1+.08,[96,94,90],{bias:-.9});
  if(ls.snow)cube(Q,S0E,CHIM.x0-.06,CHIM.x1+.06,CHIM.y1+.03,CHIM.y1+.12,CHIM.z0-.06,CHIM.z1+.06,[230,230,234],{bias:-.88});
  // la boca de la chimenea (oscura) entre las piedras
  Q.push({p:[[CHIM.x0+.1,CHIM.y1-.2,CHIM.z0-.001],[CHIM.x1-.1,CHIM.y1-.2,CHIM.z0-.001],[CHIM.x1-.1,CHIM.y1-.05,CHIM.z0-.001],[CHIM.x0+.1,CHIM.y1-.05,CHIM.z0-.001]],c:[14,12,10],bias:-.92});
  // la ventana: contraventanas, cristal y alféizar con nieve
  {const z=HZ-.004,{x0,x1,y0,y1}=WIN1;Q.push({p:[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c:[0,0,0],a:0,bias:.05,f:(g,K,it)=>{texQuad(g,K,[[x0,y1,z],[x1,y1,z],[x0,y0,z],[x1,y0,z]],160,170,x=>{
      if(ls.shut){x.fillStyle='rgb(90,74,56)';x.fillRect(0,0,160,170);for(let i=0;i<8;i++){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,i*21+18,160,3)}x.fillStyle='rgba(0,0,0,.4)';x.fillRect(78,0,4,170);if(ls.yr){x.save();x.translate(120,30);x.rotate(.2);x.fillStyle='rgb(20,18,16)';x.fillRect(-20,0,40,10);x.restore()}return}
      x.fillStyle=ls.win?'rgb(230,200,140)':'rgb(26,28,32)';x.fillRect(0,0,160,170);const gr=x.createLinearGradient(0,0,160,170);gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,160,170);
      x.fillStyle='rgb(220,214,200)';x.fillRect(0,0,160,8);x.fillRect(0,162,160,8);x.fillRect(0,0,8,170);x.fillRect(152,0,8,170);x.fillRect(76,0,8,170);x.fillRect(0,82,160,7)},{L:lit([(x0+x1)/2,(y0+y1)/2,z]),fk:0,fc:[0,0,0]})}});
    if(!ls.shut)[[x0-.42,x0-.02],[x1+.02,x1+.42]].forEach(([a,b],i)=>Q.push({p:[[a,y0,z],[b,y0,z],[b,y1,z],[a,y1,z]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>texQuad(g,K,[[a,y1,z],[b,y1,z],[a,y0,z],[b,y0,z]],80,170,x=>{x.fillStyle='rgb(92,76,58)';x.fillRect(0,0,80,170);for(let k=0;k<8;k++){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,k*21+18,80,3)}},{L:lit([(a+b)/2,(y0+y1)/2,z])*.9,fk:0,fc:[0,0,0]})}));
    cube(Q,S0E,x0-.1,x1+.1,y0-.06,y0,HZ-.12,HZ,[150,146,136],{bias:.07});if(ls.snow)cube(Q,S0E,x0-.08,x1+.08,y0,y0+.07,HZ-.12,HZ-.004,[230,230,234],{bias:.08})}
  // el escalón de piedra de la puerta (con nieve)
  cube(Q,S0E,DOOR1.x0-.15,DOOR1.x1+.15,0,.14,HZ-.32,HZ,ls.snow?[226,226,230]:[150,146,138],{bias:.02});
  // la puerta (se abre hacia dentro: sólo se ve por el hueco)
  doorItem1(Q,ls,lit,ir);
  // la leñera: tejadillo, postes, pila de leña y el tajo con el hacha
  {const {x0,x1,z0,z1,yf,yb}=SHED;[[x0+.08,z0+.06],[x1-.08,z0+.06]].forEach(([x,z])=>cube(Q,S0E,x-.06,x+.06,0,yf,z-.06,z+.06,[90,70,50],{bias:.1}));
    Q.push({p:[[x0-.1,yf,z0-.08],[x1+.1,yf,z0-.08],[x1+.1,yb,z1],[x0-.1,yb,z1]],c:ls.snow?[230,230,234]:[74,64,54],bias:.12});
    Q.push({p:[[x0-.1,yf-.08,z0-.08],[x1+.1,yf-.08,z0-.08],[x1+.1,yf,z0-.08],[x0-.1,yf,z0-.08]],c:[70,56,42],bias:.13});
    const top=ls.logsTop,lifted=ls.lifted;Q.push({p:[[PILE.x0,0,PILE.z],[PILE.x1,0,PILE.z],[PILE.x1,PILE.y1,PILE.z],[PILE.x0,PILE.y1,PILE.z]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>texQuad(g,K,[[PILE.x0,PILE.y1,PILE.z],[PILE.x1,PILE.y1,PILE.z],[PILE.x0,0,PILE.z],[PILE.x1,0,PILE.z]],420,500,x=>pileFace(x,420,500,top,lifted),{L:lit([4.2,.8,8.3]),fk:0,fc:[0,0,0]})});
    Q.push({p:[[PILE.x0,0,PILE.z],[PILE.x0,0,SHED.z1],[PILE.x0,PILE.y1,SHED.z1],[PILE.x0,PILE.y1,PILE.z]],c:[96,74,50],bias:.07});
    cylItem(Q,3.25,7.05,0,.45,.22,.21,[120,96,70],{lit,bias:.1,topCol:[176,150,110],post:(g,K,L)=>{const a=K.P(3.25,.45,7.05),b=K.P(3.42,.95,7.0),c2=K.P(3.2,.52,7.06);if(!a||!b||!c2)return;g.strokeStyle=rgbm([100,80,56],L);g.lineWidth=Math.max(1,K.F*.03/a[2]);g.beginPath();g.moveTo(c2[0],c2[1]);g.lineTo(b[0],b[1]);g.stroke();
      g.fillStyle=rgbm([60,62,66],L);g.beginPath();g.moveTo(c2[0]-K.F*.08/a[2],c2[1]);g.lineTo(c2[0]+K.F*.06/a[2],c2[1]+K.F*.02/a[2]);g.lineTo(c2[0]+K.F*.05/a[2],c2[1]+K.F*.09/a[2]);g.lineTo(c2[0]-K.F*.07/a[2],c2[1]+K.F*.06/a[2]);g.closePath();g.fill()}});
    if(ls.snow)cylItem(Q,3.25,7.05,.45,.5,.21,.2,[232,232,236],{lit,bias:.11,topCol:[236,236,240]})}
  // los árboles
  FIRS.forEach(tr=>treeItem(Q,tr,ls.snow,lit,ir));
  // las personas
  ls.people.forEach(pp=>{const J=skJoints(pp.p,pp.cfg);Q.push(figItem15(J,pp.cfg,{lit,hl:[0,-.3],eyes:0,ir,bias:.3,clipDoor:J.pel[2]>8.86}));if(pp.bag){const h=J.arms[1].ht;bagItem(Q,h,lit)}});
  // los troncos en brazos o flotando
  ls.floatLogs.forEach(lg=>Q.push(logItem(lg,lit)));
  return {QG,QD,Q,env,lit}}
// la puerta de la CAM 1
function doorItem1(Q,ls,lit,ir){const {x0,x1,y1}=DOOR1,z=HZ-.002,a=ls.door;
  Q.push({p:[[x0,0,z],[x1,0,z],[x1,y1,z],[x0,y1,z]],c:[0,0,0],a:0,bias:.04,f:(g,K)=>{const L=lit([0,1,HZ]);
    const hole=[[x0,0,z],[x1,0,z],[x1,y1,z],[x0,y1,z]].map(p=>K.P(...p));if(hole.some(q=>!q))return;
    if(a>.01){g.fillStyle=ir?'rgb(6,6,6)':'rgb(14,12,11)';g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
      g.save();g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip()}
    const w=x1-x0,ex=x0+w*Math.cos(a),ez2=HZ+w*Math.sin(a);
    texQuad(g,K,[[x0,y1,z],[ex,y1,ez2],[x0,0,z],[ex,0,ez2]],180,400,x=>doorAlbE(x,180,400,ls.yr),{L:L*(1-.35*clamp(a)),fk:0,fc:[0,0,0]});
    if(a>.01)g.restore()}})}
// un tronco horizontal (en brazos o flotando)
function logItem(lg,lit){const a=vC(lg.c,lg.ax,-lg.len/2),b=vC(lg.c,lg.ax,lg.len/2);return {p:[a,b,vA(lg.c,[0,.1,0])],c:[0,0,0],a:0,bias:.32,f:(g,K)=>{const pa=K.P(...a),pb=K.P(...b);if(!pa||!pb)return;
  const L=lit(lg.c),r=K.F*.085/pa[2];if(lg.inDoor){const hole=[[DOOR1.x0,0,HZ],[DOOR1.x1,0,HZ],[DOOR1.x1,DOOR1.y1,HZ],[DOOR1.x0,DOOR1.y1,HZ]].map(p=>K.P(...p));if(hole.some(q=>!q))return;g.save();g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip()}
  g.strokeStyle=rgbm([92,70,48],L);g.lineWidth=Math.max(2,r*2);g.lineCap='butt';g.beginPath();g.moveTo(pa[0],pa[1]);g.lineTo(pb[0],pb[1]);g.stroke();
  g.strokeStyle=rgbma([40,30,20],L,.5);g.lineWidth=Math.max(1,r*.4);g.beginPath();g.moveTo(pa[0],pa[1]+r*.5);g.lineTo(pb[0],pb[1]+r*.5);g.stroke();
  const e=pa[2]<pb[2]?pa:pb;g.fillStyle=rgbm([176,146,104],L);g.beginPath();g.ellipse(e[0],e[1],r*.45,r,0,0,7);g.fill();if(lg.inDoor)g.restore()}}}
// la bolsa de viaje en la mano
function bagItem(Q,h,lit){const c=vA(h,[0,-.2,0]);Q.push({p:[c,vA(c,[.1,0,0]),vA(c,[0,.1,0])],c:[0,0,0],a:0,bias:.35,f:(g,K)=>{const q=K.P(...c);if(!q)return;const s=K.F/q[2];g.fillStyle=rgbm([40,42,46],lit(c));g.beginPath();g.roundRect(q[0]-s*.24,q[1]-s*.13,s*.48,s*.26,s*.08);g.fill()}})}
// figura con gorro (o gorra) y recorte por la puerta
function figItem15(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{
  let clip=null;if(o.clipDoor){clip=[[DOOR1.x0,0,HZ],[DOOR1.x1,0,HZ],[DOOR1.x1,DOOR1.y1,HZ],[DOOR1.x0,DOOR1.y1,HZ]].map(q=>K.P(...q));if(clip.some(q=>!q))clip=null}
  if(o.clip)clip=o.clip(K);
  if(clip){g.save();g.beginPath();if(clip.evenodd){clip.forEach(poly=>{poly.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()});g.clip('evenodd')}else{clip.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip()}}
  skDraw(g,K,J,cfg,o);hatDraw(g,K,J,cfg,o);if(o.post)o.post(g,K,J);if(clip)g.restore()}}}
function hatDraw(g,K,J,cfg,o){if(!cfg.beanie&&!cfg.cap)return;const hf=J.hf||J.up,c=J.head,q=K.P(...vC(c,hf.U,.035)),qt=K.P(...vC(c,hf.U,.14));if(!q||!qt)return;const s=K.F/q[2],L=clamp(o.lit?o.lit(c):1,.02,1.3);
  const ang=Math.atan2(qt[0]-q[0],-(qt[1]-q[1]));g.save();g.translate(q[0],q[1]);g.rotate(ang);
  const col=cfg.beanie||cfg.cap;g.fillStyle=rgbm(col,L);g.beginPath();g.ellipse(0,0,s*.105,s*.11,0,Math.PI,2*Math.PI);g.fill();g.fillRect(-s*.105,-s*.005,s*.21,s*.035);
  if(cfg.cap){const f=K.P(...vC(c,hf.U,.05,hf.F,.15));g.restore();if(f){g.fillStyle=rgbm(col.map(v=>v*.7),L);g.beginPath();g.ellipse(f[0],f[1],s*.08,s*.03,0,0,7);g.fill()}return}
  g.fillStyle=rgbm(col.map(v=>v*.8),L);g.fillRect(-s*.108,-s*.03,s*.216,s*.05);g.restore()}
// ---------- la nieve que cae y el humo ----------
function snowfall(g,K,t,k,ir,lit){if(k<=0)return;const n=Math.round(420*k);for(let i=0;i<n;i++){const z=1.2+hash(i*2.71)*16,fall=.7+hash(i*3.3)*.4,y=6-((t*fall+hash(i*5.9)*6)%6);
  const x=-4+((hash(i*1.31)*12+t*.3)%12)+Math.sin(t*.8+i)*.15;const q=K.P(x,y,z);if(!q||q[0]<-5||q[0]>W+5||q[1]<-5||q[1]>H+5)continue;const r=Math.max(.8,K.F*.013/q[2]);const L=ir?clamp(lit([x,y,z])*1.3,0,1.5):.95;
  g.fillStyle=`rgba(${240*L|0},${240*L|0},${244*L|0},${clamp(.65*(ir?1:.8),0,1)})`;g.beginPath();g.arc(q[0],q[1],r,0,7);g.fill()}}
function smokeItem(Q,ls,lit,t){if(ls.smoke<=0)return;const [sx,sy,sz]=SMOKE_P;Q.push({p:[[sx,sy,sz],[sx+.1,sy,sz],[sx,sy+.1,sz]],c:[0,0,0],a:0,bias:-.85,f:(g,K)=>{
  const per=.22,life=6.5,n=Math.ceil(life/per);for(let i=n;i>=0;i--){const t0=Math.floor(t/per)*per-i*per,age=t-t0;if(age<0||age>life)continue;const sd=Math.round(t0/per);
    const P=[sx+age*.55+Math.sin(age*.9+sd)*.12*age,sy+age*.55-age*age*.012,sz+Math.sin(sd*1.7)*.1*age];const q=K.P(...P);if(!q)continue;
    const r=K.F*(.18+age*.2)/q[2],a=ls.smoke*.75*(1-age/life)*clamp(age/.25),L=lit(P),sc0=lerp(92,160,clamp(age/3.5));const gr=g.createRadialGradient(q[0],q[1],0,q[0],q[1],r);gr.addColorStop(0,rgbma([sc0,sc0,sc0+4],L,a));gr.addColorStop(.6,rgbma([sc0,sc0,sc0+4],L,a*.45));gr.addColorStop(1,rgbma([sc0,sc0,sc0+4],L,0));
    g.fillStyle=gr;g.fillRect(q[0]-r,q[1]-r,2*r,2*r)}}})}
// ---------- el cuadro de la CAM 1 ----------
const [RC1,rc1]=OFF(W,H);
function extFrame(g,ls,t){const K=cam3(CAM1);const M=extWorld(ls,K);const ir=!!M.env.ir;
  // el cielo
  const sk=g.createLinearGradient(0,0,0,H*.6);if(ir){sk.addColorStop(0,'rgb(4,4,5)');sk.addColorStop(1,'rgb(10,10,11)')}else if(ls.mode==='dusk'){sk.addColorStop(0,'rgb(70,72,78)');sk.addColorStop(1,'rgb(118,118,120)')}else{sk.addColorStop(0,'rgb(206,208,212)');sk.addColorStop(1,'rgb(236,236,238)')}
  g.fillStyle=sk;g.fillRect(0,0,W,H);
  // la sierra al fondo (de día)
  if(!ir){g.fillStyle=ls.mode==='dusk'?'rgb(88,90,96)':'rgb(186,188,194)';g.beginPath();g.moveTo(0,H);for(let i=0;i<=40;i++){const a=i/40,x=a*W,yy=360+Math.sin(a*7.1)*40+Math.sin(a*17.3)*18+(fbm(a*6,0,2)-.5)*70;g.lineTo(x,yy)}g.lineTo(W,H);g.closePath();g.fill()}
  drawWorld(g,K,M.QG,M.env);drawWorld(g,K,M.QD,M.env);smokeItem(M.Q,ls,M.lit,t);drawWorld(g,K,M.Q,M.env);
  snowfall(g,K,t,ls.snowing,ir,M.lit);return {K,M}}
function cam1Shot(g,t,mo,u,o={}){const ls=extState(mo,u);const z=o.zoom||1;const {K}=extFrame(rc1,ls,t);let at=o.at||[1.0,1.4,8.6];
  if(at==='door')at=[0,1.0,8.8];else if(at==='pile')at=[4.1,.9,8.2];else if(at==='chim')at=[2.3,6.0,11.0];else if(at==='yard')at=[1.9,.3,7.6];
  const src=digiZoom(RC1,K,at,z);const ir=ls.mode==='ir';
  cctv(g,src,t,{soft:.6,con:ir?1.28:1.12,br:ir?1.08:1.02,noise:ir?.17:.12,vig:.45});
  SHOT={kind:'cctv',cam:1,place:'PUERTA',date:DAYS[mo].date,sec:o.clock??ls.clock,zoom:z,ir,lapse:lapseOf(mo,u)};return ls}
// ================== CAM 2: LA ENTRADA ==================
// Entrada de techo de vigas (2,9 m) y suelo de losas. Al fondo (z = 4,3) la puerta de la calle (se abre hacia dentro), con caja de
// cerradura y cerrojo; a su izquierda el llavero (cuatro ganchos) y el cesto de la leña. A la izquierda, contra la pared, la escalera
// empinada de madera que sube hacia el fondo hasta la trampilla del desván (la tapa, con bisagras en la pared, se abre hacia abajo y
// se queda colgando contra la pared). Debajo de la escalera, la despensa (puertecita en el lateral). Cámara en la esquina de delante.
const HXL=-1.8,HXR=1.8,HZB=4.3,HC=3.3;
const ST={x0:-1.75,x1:-1.05,z0:1.8,run:.165,n:11,rise:HC/12};
const stY=i=>i<=0?0:i*ST.rise,stZ0=i=>ST.z0+(i-1)*ST.run,stZ1=i=>ST.z0+i*ST.run,stZm=i=>i<=0?ST.z0-.25:(stZ0(i)+stZ1(i))/2;
const HATCH={x0:-1.8,x1:-1.05,z0:2.55,z1:3.75};
const DOOR2={x0:-.2,x1:.7,y1:2.0};
const KB={x0:-.98,x1:-.5,y0:1.36,y1:1.6};
const KHOOK=[-.9,-.78,-.66,-.56];
const DSP={z0:2.88,z1:3.43,y1:1.42,x:-1.05};
const LAMP=[.15,2.45,2.05];
const BASK=[-.68,4.03];
const CAM2B={x:1.6,y:2.15,z:.15};
const CAM2=aimCam(CAM2B,[-.75,2.0,2.9],730);
function env2(mode,ex){const env={lights:[],amb:.05,fall:.25,tint:[1,1,1],max:1.45,mode};
  if(mode==='lit'){env.lights.push({x:LAMP[0],y:LAMP[1]-.15,z:LAMP[2],i:1.15,fall:.22});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:2.6,y:1.7,z:2.4,i:.8,fall:.2});env.lights.push({x:LAMP[0],y:LAMP[1]-.15,z:LAMP[2],i:.6,fall:.25});env.amb=.2}
  else if(mode==='ir'){env.lights.push(Object.assign(irLight(CAM2,2.4),{fall:.16,pw:1.3}));env.amb=.012;env.ir=1}
  (ex||[]).forEach(l=>env.lights.push(l));return env}
// ---------- texturas ----------
const HPX=80;
function slabAlb(){return txc('slab15',Math.round((HXR-HXL)*HPX),Math.round(HZB*HPX),(x,w,h)=>{x.fillStyle='rgb(128,124,116)';x.fillRect(0,0,w,h);
  // losas irregulares en hileras
  let sd=3;for(let r=0;r<8;r++){const y0=r*h/8;let px=-hash(r*5.3)*60;while(px<w){const sw=50+hash(sd++)*60,c=104+hash(sd++)*40;x.fillStyle=`rgb(${c|0},${(c*.97)|0},${(c*.92)|0})`;x.fillRect(px+2,y0+2,sw-4,h/8-4);
    for(let k=0;k<6;k++){x.fillStyle=`rgba(${hash(sd)>.5?255:0},${hash(sd)>.5?255:0},${hash(sd)>.5?255:0},.05)`;x.fillRect(px+hash(sd++)*sw,y0+hash(sd++)*h/8,6+hash(sd++)*14,3)}px+=sw}}
  x.fillStyle='rgba(20,18,16,.12)';for(let i=0;i<500;i++)x.fillRect(hash(i*3.1)*w,hash(i*7.7)*h,2,2);
  // el desgaste del paso de la puerta a la escalera
  const gr=x.createRadialGradient(w*.45,h*.4,10,w*.45,h*.4,w*.55);gr.addColorStop(0,'rgba(255,250,240,.08)');gr.addColorStop(1,'rgba(255,250,240,0)');x.fillStyle=gr;x.fillRect(0,0,w,h)})}
function backWallAlb(){return wallAlbedo('hback15',HXR-HXL,HC,(x,w,h)=>{whitewash(x,w,h,71,.35);
  // el marco de la puerta (madera)
  const dx0=(DOOR2.x0-HXL)*WPX,dx1=(DOOR2.x1-HXL)*WPX,dy=(HC-DOOR2.y1)*WPX;x.fillStyle='rgb(92,72,52)';x.fillRect(dx0-12,dy-12,dx1-dx0+24,12);x.fillRect(dx0-12,dy,12,h-dy);x.fillRect(dx1,dy,12,h-dy);
  // el llavero: tabla de madera con cuatro ganchos
  const kx0=(KB.x0-HXL)*WPX,kx1=(KB.x1-HXL)*WPX,ky0=(HC-KB.y1)*WPX,ky1=(HC-KB.y0)*WPX;x.fillStyle='rgb(118,90,62)';x.fillRect(kx0,ky0,kx1-kx0,ky1-ky0);x.strokeStyle='rgba(40,28,18,.7)';x.lineWidth=2;x.strokeRect(kx0,ky0,kx1-kx0,ky1-ky0);
  KHOOK.forEach(hx=>{const px=(hx-HXL)*WPX;x.fillStyle='rgb(40,38,36)';x.fillRect(px-2,ky0+(ky1-ky0)*.45,4,12);x.beginPath();x.arc(px,ky0+(ky1-ky0)*.45+12,4,0,Math.PI);x.fill()});
  // el interruptor y un calendario viejo
  x.fillStyle='rgb(220,214,200)';x.fillRect((1.0-HXL)*WPX,(HC-1.4)*WPX,16,24);x.fillStyle='rgb(210,200,180)';x.fillRect((-1.55-HXL)*WPX,(HC-1.95)*WPX,48,64);x.fillStyle='rgba(60,40,30,.6)';x.fillRect((-1.55-HXL)*WPX+4,(HC-1.95)*WPX+6,40,10);
  for(let k=0;k<5;k++){x.fillStyle='rgba(60,50,40,.35)';x.fillRect((-1.55-HXL)*WPX+6,(HC-1.95)*WPX+22+k*8,36,3)}})}
function leftWallAlb(){return wallAlbedo('hleft15',HZB,HC,(x,w,h)=>{whitewash(x,w,h,83,.35)})}
function ceilAlb(){return txc('hceil15',Math.round((HXR-HXL)*HPX),Math.round(HZB*HPX),(x,w,h)=>{x.fillStyle='rgb(112,86,60)';x.fillRect(0,0,w,h);
  for(let i=0;i<w;i+=16){x.fillStyle=`rgba(0,0,0,${.18+hash(i)*.12})`;x.fillRect(i,0,2,h);for(let k=0;k<8;k++){x.fillStyle=`rgba(255,220,180,${.03+hash(i+k)*.04})`;x.fillRect(i+3+hash(i*3+k)*10,hash(i*7+k)*h,2,30+hash(k+i)*60)}}})}
// la puerta de la calle (cara de dentro): tablones, caja de cerradura con pomo, cerrojo
function door2Alb(x,w,h,lock,bolt){x.fillStyle='rgb(104,80,56)';x.fillRect(0,0,w,h);for(let i=0;i<5;i++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*w/5,0,3,h)}
  x.fillStyle='rgb(86,64,44)';[.12,.5,.86].forEach(k=>x.fillRect(0,h*k,w,h*.05));x.fillStyle='rgba(0,0,0,.3)';x.fillRect(w*.08,h*.12,w*.06,h*.78);
  // caja de cerradura (a la derecha, junto al canto libre) y el pomo que gira
  const lx=w*.78,ly=h*.47;x.fillStyle='rgb(34,32,30)';x.fillRect(lx,ly,w*.16,h*.11);x.fillStyle='rgb(150,146,136)';x.save();x.translate(lx+w*.08,ly+h*.035);x.rotate(lock*Math.PI/2);x.fillRect(-w*.05,-h*.008,w*.1,h*.016);x.restore();
  x.fillStyle='rgb(10,10,10)';x.fillRect(lx+w*.07,ly+h*.07,w*.02,h*.025);
  // el cerrojo (pasado = metido en la armella del marco)
  const by=h*.3;x.fillStyle='rgb(40,38,36)';x.fillRect(w*.62,by-h*.02,w*.26,h*.04);x.fillStyle='rgb(150,146,138)';x.fillRect(w*.6+bolt*w*.3,by-h*.008,w*.12,h*.016);x.fillRect(w*.68+bolt*w*.3,by-h*.03,w*.025,h*.03)}
// las llaves de un gancho
function keysDraw(g,K,hx,y,z,L,set){const p=K.P(hx,y,z);if(!p)return;const s=K.F/p[2];g.save();g.translate(p[0],p[1]);g.strokeStyle=rgbm([170,160,120],L);g.lineWidth=Math.max(1,s*.004);
  g.beginPath();g.arc(0,s*.025,s*.018,0,7);g.stroke();
  if(set==='house'){[-.012,.012].forEach((dx,i)=>{g.fillStyle=rgbm([150,140,110],L);g.fillRect(s*dx-s*.004,s*.04,s*.008,s*.09+i*s*.01);g.fillRect(s*dx-s*.004,s*.12+i*s*.01,s*.018,s*.01);g.beginPath();g.arc(s*dx,s*.04,s*.011,0,7);g.stroke()})}
  else{g.fillStyle=rgbm([30,30,32],L);g.fillRect(-s*.012,s*.04,s*.024,s*.03);g.fillStyle=rgbm([200,190,150],L);g.fillRect(-s*.003,s*.07,s*.006,s*.04);g.fillStyle=rgbm([200,60,50],L);g.fillRect(s*.015,s*.03,s*.02,s*.03)}
  g.restore()}
// ================== EL ESTADO DE LA ENTRADA ==================
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
const NARI={s:1,skin:[150,118,98],top:[100,96,88],pants:[52,58,72],shoe:[40,36,32],hair:'#1c1814',sleeve:'long',kind:'casual',hairF:.04,hairU:.06,hairR:.98};
const GCC={s:1,skin:[156,124,104],top:[80,92,70],pants:[70,80,62],shoe:[22,22,22],hair:'#2a2420',sleeve:'long',kind:'guard',hairF:.03,hairU:.05,hairR:.97,cap:[66,76,58]};
const GCC2=Object.assign({},GCC,{skin:[148,116,96],s:.97});
// las huellas mojadas de la primera noche (y las de polvo de la noche del final, al revés)
function hallPrintList(){if(PRC.hall)return PRC.hall;const out=[];const P=mkPath([[.32,3.62],[-.38,2.6],[-1.12,1.55]]);
  stridePrints('hfl',P,4,{stride:P.L/4,d0:.15}).forEach(p=>out.push({x:p.x,z:p.z,yaw:p.yaw,j:p.j,y:0}));
  out.push({x:-1.5,z:1.55,yaw:-.25,j:0,y:0},{x:-1.3,z:1.62,yaw:.05,j:1,y:0});
  for(let i=1;i<=ST.n;i++){const j=i%2;out.push({x:-1.4+(j?.11:-.11),z:stZm(i)+.01,yaw:0,j,y:stY(i),tread:i})}
  PRC.hall=out;return out}
const KEYS_GONE=ABS(4,hms(14,0,0)),BLANK_T=ABS(5,hms(12,41,5)+G_BLANK),CAN_T=ABS(5,hms(12,41,5)+G_CAN);
function hallState(mo,u){const D=DAYS[mo],T=ABS(D.day,D.s0+u);const ls={mo,u,T,mode:D.mode,clock:D.s0+u,people:[],lid:0,door:0,lock:0,bolt:0,dsp:0,prints:[],keys:{house:T<KEYS_GONE,car:1},
    blanket:null,can:null,keysFloor:null,dust:[],ex:[],glowHole:0,snowIn:0,beams:[]};
  // las huellas mojadas (aparecen la primera noche y luego se quedan secas, como manchas)
  const L=hallPrintList(),t0=ABS(4,DAYS.inside.s0+IN_FLOOR0);L.forEach((p,i)=>{const Ti=t0+i*IN_DT;if(T<Ti)return;const age=clamp((T-Ti)/.2);const dry=T>Ti+3600;
    ls.prints.push(Object.assign({},p,{age,s:dry?.55:1,kind:dry?'stain':'wet'}))});
  // la manta y la lata (desde la visita de la Guardia Civil)
  if(T>BLANK_T+.45)ls.blanket={x:-.72,z:2.25,rot:.4};if(T>CAN_T+1.3)ls.can={x:-.12,z:1.22,rot:1.1};
  if(mo==='set2'){const p=basketP(u);ls.people.push({p,cfg:NARI});const J=skJoints(p,NARI),hc=vM(p.hands[0],p.hands[1],.5);ls.logs=[];
    for(let i=0;i<3;i++){const held=vC(hc,J.fr.U,.03+(i%2)*.08,J.fr.F,(i-1)*.03),inB=[BASK[0]-.06+i*.06,.36+(i%2)*.05,BASK[1]-.04+i*.03],k=ez(u,1.0+i*.06,1.3+i*.06);
      ls.logs.push({c:u<1.0?held:vM(held,inB,k),ax:u<1.0?J.fr.R:vN(vM(J.fr.R,[.3,0,1],k)),len:.38})}}
  if(mo==='inside'){const uu=u;if(uu>HT_JIG[0]&&uu<HT_JIG[1])ls.lid=.42*Math.sin(Math.PI*seg01(uu,HT_JIG[0],HT_JIG[1]));
    // los pasos de arriba: polvo que cae de las juntas del techo, uno detrás de otro
    [[-.95,3.05],[-.45,2.85],[.05,3.1],[.55,2.9],[1.0,3.15]].forEach(([x,z],k)=>{const a=HT_DUST[0]+k*.48;if(uu>a&&uu<a+1.6)ls.dust.push({x,z,y:HC,age:uu-a,n:14})});
    if(uu>HT_JIG[1]-.05&&uu<HT_JIG[1]+1.4)ls.dust.push({x:-1.42,z:HATCH.z0,y:HC,age:uu-HT_JIG[1]+.05,n:22,w:.7})}
  if(ls.mode==='ir')ls.bolt=1;
  if(mo==='keys')keysState(ls,u);
  if(mo==='guards')guardsState(ls,u);
  if(mo==='climax')climaxState(ls,u);
  return ls}
// el día 2: deja la leña en el cesto
function basketP(u){const p=standP(-.6,3.55,0,{stance:.13});const k=Math.sin(seg01(u,0,1.6)*Math.PI);p.hunch=.5*k;p.py-=.1*k;p.pitch=.1+.3*k;const J=skJoints(p,NARI);const c=vC(J.pel,J.fr.U,.3-.25*k,J.fr.F,.3);
  p.hands=[vC(c,J.fr.R,-.17),vC(c,J.fr.R,.17)];if(u>1.4){p.hands=[restHand(J,0),restHand(J,1)]}return p}
// el día 5 por la mañana: busca las llaves, se toca los bolsillos, va a la despensa y la abre
function keysState(ls,u){let p;const kbP=[.05,3.95];
  if(u<K_WALK[0]){p=standP(kbP[0],kbP[1],-1.1,{stance:.12});const J=skJoints(p,NARI);const reach=Math.sin(seg01(u,K_REACH[0],K_REACH[1]+.1)*Math.PI);
    p.hands=[restHand(J,0),vM(restHand(J,1),[KHOOK[3],1.5,4.2],reach)];const pk=Math.sin(seg01(u,K_POCK[0],K_POCK[1])*Math.PI*2)*.5+.5,pa=ez(u,K_POCK[0],K_POCK[0]+.15)*(1-ez(u,K_POCK[1]-.1,K_POCK[1]));
    if(pa>0){const hip=j=>vC(J.pel,J.fr.R,(j?1:-1)*.19,J.fr.F,.04,J.fr.U,-.02-.05*pk);p.hands=[vM(p.hands[0],hip(0),pa),vM(p.hands[1],hip(1),pa)]}
    lookAt(p,u<K_POCK[0]?[KHOOK[3],1.45,4.3]:[-.3,.9,3.6],1,NARI)}
  else{const P=mkPath([kbP,[-.2,3.5],[-.4,3.0]]);const k=ez(u,K_WALK[0],K_WALK[1]);const G=gait(P,P.L*k,NARI,{step:.55});p=walkP(G);p.yaw=lerpAng(G.yaw,-Math.PI/2,ez(u,K_WALK[1]-.4,K_WALK[1]));
    if(u>K_WALK[1]){p=standP(-.4,3.0,-Math.PI/2,{stance:.12});const J=skJoints(p,NARI);const o=ez(u,K_OPEN[0],K_OPEN[1]);ls.dsp=o*1.3;
      const edge=[DSP.x+.5*Math.sin(ls.dsp),.95,DSP.z1-.5*Math.cos(ls.dsp)];p.hands=[u<K_OPEN[1]+.2?vM(restHand(J,0),edge,ez(u,K_OPEN[0]-.2,K_OPEN[0])*(1-ez(u,K_OPEN[1]+.05,K_OPEN[1]+.4))):restHand(J,0),restHand(J,1)];
      const lean=ez(u,K_OPEN[1],K_OPEN[1]+.8);p.hunch=.35*lean;p.pitch=.05+.2*lean;lookAt(p,[-1.4,.9,3.15],1,NARI)}}
  ls.people.push({p,cfg:NARI})}
// la Guardia Civil sube al desván (u de la línea 10)
function climbP(x,c,cfg){c=clamp(c,0,ST.n-.01);const i=Math.floor(c),f=c-i;const fz=k=>stZm(k)-.03,fy=k=>stY(k)+.075;
  const lo=[x-.1,fy(i),fz(i)],hiA=[x+.1,fy(i),fz(i)],hiB=[x+.1,fy(i+1),fz(i+1)];const mv=vM(hiA,hiB,ease(f));mv[1]+=Math.sin(Math.PI*f)*.1;
  const feet=i%2?[mv,lo]:[lo,mv].map(q=>q);if(i%2){feet[0]=[x-.1,mv[1],mv[2]];feet[1]=[x+.1,lo[1],lo[2]]}else{feet[0]=lo;feet[1]=mv}
  const py=lerp(stY(i),stY(i+1),ease(f))+.88,z=lerp(stZm(i),stZm(i+1),f)-.16;
  const hz=k=>stZm(Math.min(ST.n,k));return {x,z,yaw:0,py,pitch:.32,hunch:.12,feet,hands:[[x-.2,stY(Math.min(ST.n,i+4))+.06,hz(i+4)],[x+.2,stY(Math.min(ST.n,i+5))+.06,hz(i+5)]]}}
function guardsState(ls,u){ls.lid=Math.PI/2;
  // G1: sube y mete medio cuerpo en el desván; tira la manta, una lata y las llaves; empieza a bajar
  let c=u<G_CLIMB[1]?lerp(4.6,7.7,ez(u,G_CLIMB[0],G_CLIMB[1])):u<G_DOWN[0]?7.7:lerp(7.7,5.4,ez(u,G_DOWN[0],G_DOWN[1]));
  const p1=climbP(-1.42,c,GCC);ls.people.push({p:p1,cfg:GCC,ceil:1});
  // G2: abajo con la linterna apuntando a la trampilla
  const p2=standP(-.78,1.45,-.35,{stance:.14});lookAt(p2,[-1.42,HC,3.1],1,GCC2);const J2=skJoints(p2,GCC2);const torch=vC(J2.chest,J2.fr.F,.32,J2.fr.R,.12,J2.fr.U,.02);p2.hands=[restHand(J2,0),torch];
  p2.hdir=[null,vN(vS([-1.42,HC,3.15],torch))];ls.people.push({p:p2,cfg:GCC2,torch:{p:torch,to:[-1.42,HC+.05,3.15]}});
  ls.ex.push({x:torch[0],y:torch[1],z:torch[2],i:.9,fall:.3,dir:vN(vS([-1.42,HC,3.15],torch)),pw:10});
  // la luz de la linterna de G1 dentro del desván
  if(u>G_LOOK[0]-.2&&u<G_DOWN[0]+.3)ls.glowHole=.55+.35*Math.sin(u*3.1)*Math.sin(u*1.7);
  // yo, junto a la puerta
  const p3=standP(.38,3.15,lerpAng(-2.6,-2.85,ez(u,5.6,6.3)),{stance:.12});lookAt(p3,u<G_KEYS?[-1.42,HC-.1,3.1]:[-1.0,.1,1.9],ez(u,0,.4),NARI);const J3=skJoints(p3,NARI);
  p3.hands=[restHand(J3,0),restHand(J3,1)];ls.people.push({p:p3,cfg:NARI});
  // la manta cae (vuela un poco hacia la sala) y se queda arrugada en el suelo
  if(u>G_BLANK&&u<G_BLANK+.45){const k=seg01(u,G_BLANK,G_BLANK+.45);ls.blanketFall={c:[lerp(-1.4,-.72,k),lerp(HC-.05,.05,k*k),lerp(3.05,2.25,k)],rot:k*2.2,k}}
  // la lata: sale del hueco, bota en la escalera y en el suelo, y rueda
  if(u>G_CAN){const k=u-G_CAN;let c2;if(k<.35)c2=[lerp(-1.35,-1.25,k/.35),HC-.05-4.9*k*k+.6*k,lerp(3.0,2.62,k/.35)];
    else if(k<.6){const q=(k-.35)/.25;c2=[lerp(-1.25,-.82,q),stY(4)+.04+Math.sin(Math.PI*q)*.25-q*stY(4),lerp(2.62,2.05,q)]}
    else if(k<1.3){const q=(k-.6)/.7;c2=[lerp(-.82,-.12,ease(q)),.04+Math.abs(Math.sin(q*Math.PI*2))*.06*(1-q),lerp(2.05,1.22,ease(q))]}
    if(c2)ls.can={x:c2[0],y:c2[1],z:c2[2],rot:k*9}}
  // las llaves caen al suelo, al pie de la escalera
  if(u>G_KEYS){const k=clamp((u-G_KEYS)/.38);ls.keysFloor={x:lerp(-1.3,-.98,k),y:lerp(HC-.05,.01,k*k),z:lerp(2.72,1.62,k),fall:k<1}}}
// la noche del final: polvo, la tapa baja de golpe, bajan pasos de polvo, el cerrojo y el pomo, la puerta se abre (u de la línea 12)
function climaxState(ls,u){ls.keys.house=0;ls.blanket={x:-.72,z:2.25,rot:.4};ls.can={x:-.12,z:1.22,rot:1.1};
  if(u>C_DUST)ls.dust.push({x:-1.42,z:3.0,y:HC,age:u-C_DUST,n:24,w:.7});
  const k=seg01(u,C_LID[0],C_LID[1]);ls.lid=k<=0?0:k<1?Math.PI/2*Math.pow(k,2.2):Math.PI/2-.12*Math.exp(-(u-C_LID[1])*7)*Math.abs(Math.cos((u-C_LID[1])*22));
  if(u>C_LID[1])ls.dust.push({x:-1.6,z:3.15,y:2.5,age:u-C_LID[1],n:26,w:1.0});
  // pasos de polvo: bajan la escalera y van a la puerta
  const L=hallPrintList(),N=L.length;ls.prints=ls.prints.filter(p=>p.kind==='stain');
  for(let i=N-1;i>=0;i--){const ord=N-1-i,tt=ord<ST.n?lerp(C_STAIR[0],C_STAIR[1],ord/(ST.n-1)):lerp(C_FLOOR[0],C_FLOOR[1],(ord-ST.n)/(N-ST.n-1));
    if(u<tt)continue;const p=L[i];ls.prints.push(Object.assign({},p,{yaw:p.yaw+Math.PI,x:p.x+(p.tread?.0:.05),age:clamp((u-tt)/.2),s:1,kind:'dust'}))}
  ls.bolt=1-ez(u,C_LOCK-.25,C_LOCK);ls.lock=ez(u,C_LOCK,C_LOCK+.2);ls.door=ez(u,C_DOOR[0],C_DOOR[1])*1.15;if(u>C_DOOR[0]+.1)ls.snowIn=ez(u,C_DOOR[0]+.1,C_DOOR[1]);
  ls.creak=u>C_STAIR[0]&&u<C_STAIR[1]}
// ================== EL MUNDO DE LA CAM 2 ==================
function hallWorld(ls,K){const env=env2(ls.mode,ls.ex),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.06,.015,1.4);const QA=[],QB=[],QD=[],Q=[];
  const LB=(key,alb,P)=>bakedWall(key+(ls.ex.length?'_t'+ls.mo:''),alb,P,env);
  // el desván por el hueco (oscuro; con la linterna dentro, una mancha de luz que se mueve)
  QA.push({p:[[HATCH.x0-.3,HC+.9,HATCH.z0-.3],[HATCH.x1+.3,HC+.9,HATCH.z0-.3],[HATCH.x1+.3,HC+.9,HATCH.z1+.3],[HATCH.x0-.3,HC+.9,HATCH.z1+.3]],c:[8,7,6],e:1,f:(g,K)=>{if(ls.glowHole>0){const q=K.P(-1.3+Math.sin(ls.u*2.3)*.3,HC+.7,3.2+Math.cos(ls.u*1.9)*.3);if(q)glowAt(g,q[0],q[1],K.F*.9/q[2],[255,240,200],ls.glowHole)}}});
  [[HATCH.x0,HATCH.z0,HATCH.x1,HATCH.z0],[HATCH.x1,HATCH.z0,HATCH.x1,HATCH.z1],[HATCH.x0,HATCH.z1,HATCH.x1,HATCH.z1]].forEach(([a,b,c,d])=>QA.push({p:[[a,HC,b],[c,HC,d],[c,HC+.18,d],[a,HC+.18,b]],c:[56,44,32]}));
  // suelo, paredes y techo (con el hueco de la trampilla)
  const fA=slabAlb(),fl=LB('hfl',fA,(i,j)=>[HXL+i/HPX,0,HZB-j/HPX]);
  QB.push({p:[[HXL,0,HZB],[HXR,0,HZB],[HXR,0,0],[HXL,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[HXL,0,HZB],[HXR,0,HZB],[HXL,0,0],[HXR,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=LB(key,alb,P);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('hback',backWallAlb(),(i,j)=>[HXL+i/WPX,HC-j/WPX,HZB],[[HXL,HC,HZB],[HXR,HC,HZB],[HXL,0,HZB],[HXR,0,HZB]]);
  wall('hleft',leftWallAlb(),(i,j)=>[HXL,HC-j/WPX,i/WPX],[[HXL,HC,0],[HXL,HC,HZB],[HXL,0,0],[HXL,0,HZB]]);
  const cA=ceilAlb(),cl=LB('hceil',cA,(i,j)=>[HXL+i/HPX,HC,HZB-j/HPX]);
  [[HXL,HXR,0,HATCH.z0],[HXL,HXR,HATCH.z1,HZB],[HATCH.x1,HXR,HATCH.z0,HATCH.z1]].forEach(([x0,x1,z0,z1])=>{const sx=(x0-HXL)*HPX,sw=(x1-x0)*HPX,sy=(HZB-z1)*HPX,sh=(z1-z0)*HPX;
    QB.push({p:[[x0,HC,z1],[x1,HC,z1],[x1,HC,z0],[x0,HC,z0]],c:[0,0,0],a:0,bias:-.3,nocull:1,f:(g,K)=>texQuad(g,K,[[x0,HC,z1],[x1,HC,z1],[x0,HC,z0],[x1,HC,z0]],Math.max(8,sw|0),Math.max(8,sh|0),x=>x.drawImage(cl,sx,sy,sw,sh,0,0,Math.max(8,sw|0),Math.max(8,sh|0)),false)})});
  // el marco de la trampilla (tablas oscuras alrededor del hueco)
  {const t=.08,y=HC-.006,{x0,x1,z0,z1}=HATCH;[[[x0,y,z0-t],[x1+t,y,z0-t],[x1+t,y,z0],[x0,y,z0]],[[x1,y,z0],[x1+t,y,z0],[x1+t,y,z1],[x1,y,z1]],[[x0,y,z1],[x1+t,y,z1],[x1+t,y,z1+t],[x0,y,z1+t]]].forEach(P=>quadW(Q,P,[58,44,30],{bias:-.28}))}
  // vigas
  [.65,1.5,4.05].forEach(z=>cube(Q,S0E,HXL,HXR,HC-.2,HC-.001,z-.09,z+.09,[86,64,44],{bias:-.1}));
  // la tapa de la trampilla (bisagras en la pared izquierda; baja y se queda colgando)
  lidItem(Q,ls,lit);
  // la escalera: peldaños, tabicas y el lateral de tablas con la puerta de la despensa
  for(let i=1;i<=ST.n;i++){const y=stY(i),z0=stZ0(i),z1=stZ1(i);cube(Q,S0E,ST.x0,ST.x1,y-.04,y,z0-.025,z1,[128,98,68],{bias:.02});
    quadW(Q,[[ST.x0,stY(i-1),z0],[ST.x1,stY(i-1),z0],[ST.x1,y-.04,z0],[ST.x0,y-.04,z0]],[92,70,50],{bias:.01});
    quadW(Q,[[ST.x1,0,z0-.025],[ST.x1,0,z1],[ST.x1,y-.04,z1],[ST.x1,y-.04,z0-.025]],[104,82,58],{bias:-.02})}
  quadW(Q,[[ST.x1,0,stZ1(ST.n)],[ST.x1,0,HZB],[ST.x1,HC,HZB],[ST.x1,HC,stZ1(ST.n)]],[104,82,58],{bias:-.02});
  // la cuerda de pasamanos en la pared
  lineItem(Q,[[HXL+.04,.95,ST.z0+.05],[HXL+.04,2.72,HATCH.z0+.05]],[150,130,100],.022,{bias:.05});
  dspItem(Q,ls,lit);
  // la lámpara del techo
  lineItem(Q,[[LAMP[0],HC,LAMP[2]],[LAMP[0],LAMP[1]+.08,LAMP[2]]],[30,30,30],.008,{bias:.1});
  cylItem(Q,LAMP[0],LAMP[2],LAMP[1],LAMP[1]+.1,.17,.05,[200,200,196],{lit,bias:.12,top:false,post:(g,K,L)=>{const q=K.P(LAMP[0],LAMP[1]-.02,LAMP[2]);if(q&&(ls.mode==='lit'||ls.mode==='day')){glowAt(g,q[0],q[1],K.F*.18/q[2],[255,240,210],.7);glowAt(g,q[0],q[1],K.F*.6/q[2],[255,240,210],.18)}}});
  // la puerta de la calle, el felpudo, el cesto de la leña y las llaves
  QD.push({p:[[-.1,0,3.7],[.6,0,3.7],[.6,0,4.25],[-.1,0,4.25]],c:[0,0,0],a:0,f:(g,K)=>{floorPoly(g,K,[[-.1,3.72],[.62,3.72],[.62,4.26],[-.1,4.26]],rgbm([62,56,48],lit([.25,0,4])),.003);}});
  door2Item(Q,ls,lit,ir);
  cylItem(Q,BASK[0],BASK[1],0,.42,.2,.24,[140,112,72],{lit,bias:.05,topCol:[60,46,30],post:(g,K,L)=>{for(let i=0;i<4;i++){const a=K.P(BASK[0]-.15+i*.1,.44,BASK[1]-.05),b=K.P(BASK[0]-.13+i*.08,.46,BASK[1]+.12);if(a&&b){g.strokeStyle=rgbm([120,92,60],L);g.lineWidth=Math.max(2,K.F*.06/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  Q.push({p:[[KB.x0,KB.y0,HZB-.01],[KB.x1,KB.y0,HZB-.01],[KB.x1,KB.y1,HZB-.01]],c:[0,0,0],a:0,bias:.04,f:(g,K)=>{const L=lit([-.7,1.5,4.2]);if(ls.keys.house)keysDraw(g,K,KHOOK[3],KB.y0+.12,HZB-.015,L,'house');if(ls.keys.car)keysDraw(g,K,KHOOK[0],KB.y0+.12,HZB-.015,L,'car')}});
  (ls.logs||[]).forEach(lg=>Q.push(logItem(lg,lit)));
  // las huellas
  ls.prints.forEach(pr=>{const L=lit([pr.x,pr.y||0,pr.z]);const it={p:[[pr.x,pr.y||0,pr.z],[pr.x+.05,pr.y||0,pr.z],[pr.x,pr.y||0,pr.z+.05]],c:[0,0,0],a:0,nocull:1,bias:pr.tread?.03:0,f:(g,K)=>drawPrint(g,K,pr,L,{y:(pr.y||0)+.004,base:pr.tread?128:120,spec:!ir||1})};(pr.tread?Q:QD).push(it)});
  // la manta, la lata y las llaves en el suelo
  if(ls.blanket)QD.push(blanketItem(ls.blanket,lit));if(ls.blanketFall)Q.push(blanketFallItem(ls.blanketFall,lit));
  if(ls.can)Q.push(canItem(ls.can,lit));if(ls.keysFloor)Q.push({p:[[ls.keysFloor.x,ls.keysFloor.y,ls.keysFloor.z],[ls.keysFloor.x+.05,ls.keysFloor.y,ls.keysFloor.z],[ls.keysFloor.x,ls.keysFloor.y+.05,ls.keysFloor.z]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>keysDraw(g,K,ls.keysFloor.x,ls.keysFloor.y+.05,ls.keysFloor.z,lit([ls.keysFloor.x,.2,ls.keysFloor.z]),'house')});
  // las personas (el guardia que mete medio cuerpo en el desván se recorta por el techo)
  ls.people.forEach(pp=>{const J=skJoints(pp.p,pp.cfg);Q.push(figItem15(J,pp.cfg,{lit:ir?lit:(q=>Math.min(.82,lit(q))),hl:[0,-.3],eyes:0,ir,bias:.1,clip:pp.ceil?ceilClip:null,post:pp.torch?(g,K)=>torchDraw(g,K,pp.torch,ls.mode):null}))});
  return {QA,QB,QD,Q,env,lit}}
// el techo como recorte: todo lo que quede por encima se ve sólo por el hueco
function ceilClip(K){const C=clipProj(K,[[HXL,HC,0],[HXR,HC,0],[HXR,HC,HZB],[HXL,HC,HZB]]);const Hh=[[HATCH.x0,HC,HATCH.z0],[HATCH.x1,HC,HATCH.z0],[HATCH.x1,HC,HATCH.z1],[HATCH.x0,HC,HATCH.z1]].map(p=>K.P(...p));
  const r=[[[-10,-10],[W+10,-10],[W+10,H+10],[-10,H+10]]];if(C)r.push(C.s);if(Hh.every(Boolean))r.push(Hh);r.evenodd=1;return r}
function lidItem(Q,ls,lit){const a=ls.lid,w=HATCH.x1-HATCH.x0,ex=HATCH.x0+w*Math.cos(a),ey=HC-.004-w*Math.sin(a),z0=HATCH.z0+.01,z1=HATCH.z1-.01;
  const P4=[[HATCH.x0,HC-.004,z1],[ex,ey,z1],[HATCH.x0,HC-.004,z0],[ex,ey,z0]];
  Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:a>.3?-.05:-.25,f:(g,K)=>{const L=lit([HATCH.x0+.3,HC-.3,3.15]);texQuad(g,K,P4,120,180,x=>{x.fillStyle='rgb(100,76,52)';x.fillRect(0,0,120,180);
    for(let i=0;i<6;i++){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(i*20,0,2,180)}x.fillStyle='rgb(80,60,40)';x.fillRect(0,20,120,14);x.fillRect(0,146,120,14);
    x.strokeStyle='rgb(40,38,36)';x.lineWidth=5;x.beginPath();x.arc(96,90,10,0,7);x.stroke();x.fillStyle='rgb(30,28,26)';x.fillRect(0,40,10,22);x.fillRect(0,118,10,22)},{L:L*(a>.3?.85:1),fk:0,fc:[0,0,0]})}})}
// la puerta de la despensa (en el lateral de la escalera)
function dspItem(Q,ls,lit){const b=ls.dsp,w=DSP.z1-DSP.z0,x=DSP.x+.004;const hole=[[x,0,DSP.z0],[x,0,DSP.z1],[x,DSP.y1,DSP.z1],[x,DSP.y1,DSP.z0]];
  Q.push({p:hole,c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const L=lit([DSP.x,.8,3.1]);const hp=hole.map(p=>K.P(...p));if(hp.some(q=>!q))return;
    if(b>.01){// por dentro: oscuro, tres baldas con botes y un hueco donde faltaba la comida
      texQuad(g,K,[[x,DSP.y1,DSP.z0],[x,DSP.y1,DSP.z1],[x,0,DSP.z0],[x,0,DSP.z1]],110,280,xx=>{xx.fillStyle='rgb(18,15,12)';xx.fillRect(0,0,110,280);[70,140,210].forEach((y,k)=>{xx.fillStyle='rgb(70,54,38)';xx.fillRect(0,y,110,6);
        for(let i=0;i<5;i++){if(k===1&&i>1)continue;xx.fillStyle=`rgb(${120+hash(k*9+i)*60|0},${110+hash(k*7+i)*50|0},${90+hash(k*5+i)*40|0})`;xx.fillRect(8+i*20,y-26-hash(i+k)*8,14,26+hash(i+k)*8)}})},{L:L*.8,fk:0,fc:[0,0,0]})}
    const ez2=DSP.z1-w*Math.cos(b),ex=x+w*Math.sin(b);texQuad(g,K,[[x,DSP.y1,DSP.z1],[ex,DSP.y1,ez2],[x,0,DSP.z1],[ex,0,ez2]],110,280,xx=>{xx.fillStyle='rgb(116,90,62)';xx.fillRect(0,0,110,280);
      for(let i=0;i<4;i++){xx.fillStyle='rgba(0,0,0,.25)';xx.fillRect(i*27,0,2,280)}xx.strokeStyle='rgba(30,22,14,.8)';xx.lineWidth=4;xx.strokeRect(2,2,106,276);xx.fillStyle='rgb(40,38,36)';xx.beginPath();xx.arc(92,140,6,0,7);xx.fill()},{L:L*(1-.25*b),fk:0,fc:[0,0,0]})}})}
// la puerta de la calle: se abre hacia dentro; por el hueco se ve la nieve de fuera
function door2Item(Q,ls,lit,ir){const {x0,x1,y1}=DOOR2,z=HZB-.004,a=ls.door,w=x1-x0;
  Q.push({p:[[x0,0,z],[x1,0,z],[x1,y1,z],[x0,y1,z]],c:[0,0,0],a:0,bias:.03,f:(g,K)=>{const L=lit([.25,1,4.1]);
    if(a>.01){const hole=[[x0,0,HZB],[x1,0,HZB],[x1,y1,HZB],[x0,y1,HZB]].map(p=>K.P(...p));if(!hole.some(q=>!q)){g.save();g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip();
      g.fillStyle='rgb(6,6,7)';g.fillRect(0,0,W,H);// la nieve de fuera, iluminada por el foco de la cámara
      const s0=K.P(x0-1,0,HZB+.1),s1=K.P(x1+1,0,HZB+.1),s2=K.P(x1+2,0,HZB+3),s3=K.P(x0-2,0,HZB+3);if(s0&&s1&&s2&&s3){const gr=g.createLinearGradient(0,s0[1],0,s3[1]);gr.addColorStop(0,`rgba(200,200,204,${ir?.8:.5})`);gr.addColorStop(1,'rgba(40,40,42,.4)');g.fillStyle=gr;g.beginPath();[s0,s1,s2,s3].forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}
      g.restore()}}
    const fx=x0+w*Math.cos(a),fz=HZB-.004-w*Math.sin(a);texQuad(g,K,[[x0,y1,z],[fx,y1,fz],[x0,0,z],[fx,0,fz]],180,400,x=>door2Alb(x,180,400,ls.lock,ls.bolt),{L:L*(1-.3*clamp(a)),fk:0,fc:[0,0,0]})}})}
// la manta en el suelo (arrugada) y cayendo
function blanketItem(b,lit){const pts=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=(.42+hash(i*3.7)*.2)*(i%2?.8:1);pts.push([b.x+Math.cos(a+b.rot)*r*1.2,b.z+Math.sin(a+b.rot)*r*.75])}
  return {p:[[b.x,0,b.z],[b.x+.1,0,b.z],[b.x,0,b.z+.1]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>{const L=lit([b.x,0,b.z]);floorPoly(g,K,pts,rgbm([70,58,50],L),.02);
    floorPoly(g,K,pts.map(p=>[lerp(b.x,p[0],.7),lerp(b.z,p[1],.7)]),rgbm([84,70,60],L),.05);for(let k=0;k<3;k++){const a=K.P(b.x-.4+k*.12,.06,b.z-.3),c=K.P(b.x-.2+k*.12,.06,b.z+.32);if(a&&c){g.strokeStyle=rgbm([140,60,50],L);g.lineWidth=Math.max(1,K.F*.03/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.stroke()}}}}}
function blanketFallItem(bf,lit){const c=bf.c;return {p:[c,vA(c,[.1,0,0]),vA(c,[0,.1,0])],c:[0,0,0],a:0,bias:.3,f:(g,K)=>{const L=lit(c);const R=[Math.cos(bf.rot)*.6,Math.sin(bf.rot)*.25,0],F=[0,.15,.45];
  const pts=[vC(c,R,-1,F,-1),vC(c,R,1,F,-1),vC(c,R,1,F,1),vC(c,R,-1,F,1)].map(p=>K.P(...p));if(pts.some(q=>!q))return;g.fillStyle=rgbm([76,62,54],L);g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}}}
function canItem(cn,lit){const y=cn.y??.04,c=[cn.x,y,cn.z];return {p:[c,vA(c,[.05,0,0]),vA(c,[0,.05,0])],c:[0,0,0],a:0,bias:.25,f:(g,K)=>{const q=K.P(...c);if(!q)return;const s=K.F/q[2],L=lit(c);
  g.save();g.translate(q[0],q[1]);g.rotate(cn.rot||0);g.fillStyle=rgbm([170,170,176],L);g.fillRect(-s*.06,-s*.04,s*.12,s*.08);g.fillStyle=rgbm([120,40,36],L);g.fillRect(-s*.03,-s*.04,s*.06,s*.08);g.fillStyle=rgbm([200,200,206],L);g.beginPath();g.ellipse(s*.06,0,s*.012,s*.04,0,0,7);g.fill();g.restore()}}}
// la linterna: el haz en el aire
function torchDraw(g,K,tc,mode){const a=K.P(...tc.p),b=K.P(...tc.to);if(!a||!b)return;const s=K.F/a[2];g.save();g.globalCompositeOperation='lighter';const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,wb=s*.3;
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,`rgba(255,245,220,${mode==='day'?.16:.3})`);gr.addColorStop(1,'rgba(255,245,220,0)');g.fillStyle=gr;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0]+nx*wb,b[1]+ny*wb);g.lineTo(b[0]-nx*wb,b[1]-ny*wb);g.closePath();g.fill();
  glowAt(g,a[0],a[1],s*.08,[255,250,230],.9);g.restore()}
// polvo que cae (partículas) y nieve que entra por la puerta
function dustDraw(g,K,ls,ir,lit){ls.dust.forEach(d=>{for(let i=0;i<d.n;i++){const sd=d.x*31+d.z*17+i*7.3,t=d.age-hash(sd)*.5;if(t<0)continue;const w=d.w||.25;
  const x=d.x+(hash(sd*1.3)-.5)*w,z=d.z+(hash(sd*2.1)-.5)*w*.5,y=d.y-t*t*2.6-t*.3;if(y<0)continue;const q=K.P(x,y,z);if(!q)continue;const L=ir?clamp(lit([x,y,z])*1.4,0,1.5):clamp(lit([x,y,z]),.1,1.2);
  g.fillStyle=`rgba(${225*L|0},${220*L|0},${205*L|0},${clamp(.7-t*.3,0,.7)})`;g.beginPath();g.arc(q[0],q[1],Math.max(.8,K.F*.006/q[2]),0,7);g.fill()}});
  if(ls.snowIn>0){for(let i=0;i<120*ls.snowIn;i++){const sd=i*3.1,ph=(ls.u*(.8+hash(sd)*.6)+hash(sd*2))%1;const x=lerp(.25,-1.2+hash(sd*5)*2.4,ph),y=lerp(.4+hash(sd*7)*1.6,.2+hash(sd*9)*1.5,ph),z=lerp(4.25,1.0+hash(sd*11)*2,ph);
    const q=K.P(x,y,z);if(!q)continue;g.fillStyle=`rgba(240,240,244,${.75*(1-ph)})`;g.beginPath();g.arc(q[0],q[1],Math.max(.8,K.F*.008/q[2]),0,7);g.fill()}}}
// ---------- el cuadro de la CAM 2 ----------
const [RC2,rc2]=OFF(W,H);
function hallFrame(g,ls){const K=cam3(CAM2);const M=hallWorld(ls,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QA,M.env);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.QD,M.env);drawWorld(g,K,M.Q,M.env);dustDraw(g,K,ls,!!M.env.ir,M.lit);return {K,M}}
function cam2Shot(g,t,mo,u,o={}){const ls=hallState(mo,u);const z=o.zoom||1;const {K}=hallFrame(rc2,ls);let at=o.at||[-.4,1.3,3.0];
  if(at==='keys')at=[-.74,1.48,4.25];else if(at==='lock')at=[.55,1.3,4.25];else if(at==='hatch')at=[-1.42,2.6,3.15];else if(at==='stairs')at=[-1.3,1.2,2.6];else if(at==='dsp')at=[-1.0,.8,3.1];else if(at==='door')at=[.25,1.0,4.2];
  let zz=z;if(window.DBGZ){const d=typeof DBGZ==="function"?DBGZ(t):DBGZ;at=d.at;zz=d.z}const src=digiZoom(RC2,K,at,zz);const ir=ls.mode==='ir';
  cctv(g,src,t,{soft:.6,con:ir?1.3:1.14,br:ir?1.1:1.04,noise:ir?.18:.12});
  SHOT={kind:'cctv',cam:2,place:'ENTRADA',date:DAYS[mo].date,sec:o.clock??ls.clock,zoom:z,ir,lapse:o.lapse||null};return ls}
// ================== INSERTOS (RECREACIÓN): Hinterkaifeck, Baviera, 1922 ==================
// Papeles sobre una mesa, grabados con una cámara de vídeo casera: el mapa, el croquis de la granja con las huellas que salen del bosque,
// la sección de la casa con el desván y la llave que falta, un recorte de prensa y el cuaderno de los vecinos con el humo de la chimenea.
const [INS,ins]=OFF(W,H);
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,(o.dx||0),(o.dy||0),W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
function fakeText(x,X,Y,w,n,lh,seed,first,col){for(let i=0;i<n;i++){let px=X;const y=Y+i*lh,end=i===n-1?X+w*(.35+hash(seed+i)*.4):X+w;
  if(i===0&&first){x.fillStyle='rgb(30,26,22)';x.font='700 19px Bask';x.textAlign='left';x.fillText(first,X,y+5);px=X+x.measureText(first).width+8}
  x.fillStyle=col||'rgba(40,34,28,.62)';while(px<end-8){const ww=Math.min(end-px,14+hash(seed*7+i*13+px)*58);x.fillRect(px,y-4,ww,9);px+=ww+7}}}
function tableBG(x){x.fillStyle='rgb(46,34,24)';x.fillRect(0,0,W,H);for(let i=0;i<140;i++){x.strokeStyle=`rgba(${hash(i)>.5?20:90},${hash(i)>.5?14:66},${hash(i)>.5?8:44},${.12+hash(i*3)*.2})`;x.lineWidth=1+hash(i*5)*4;x.beginPath();const y=hash(i*7)*H;x.moveTo(0,y);x.bezierCurveTo(W*.3,y+(hash(i*2)-.5)*60,W*.7,y+(hash(i*4)-.5)*60,W,y+(hash(i*6)-.5)*40);x.stroke()}}
function paperClip(x,w,h,col,seed){x.beginPath();const pts=[];for(let i=0;i<=40;i++)pts.push([i/40*w,6+hash(seed+i*1.7)*10]);for(let i=0;i<=56;i++)pts.push([w-6-hash(seed+i*2.3)*10,i/56*h]);
  for(let i=40;i>=0;i--)pts.push([i/40*w,h-6-hash(seed+i*3.1)*12]);for(let i=56;i>=0;i--)pts.push([6+hash(seed+i*4.7)*9,i/56*h]);pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();
  x.fillStyle=col;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=40+hash(seed+i*2.2)*160,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,110,60,${.04+hash(i)*.06})`);gr.addColorStop(1,'rgba(150,110,60,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}}
function lamp(x){const lg=x.createRadialGradient(W*.46,H*.5,80,W*.5,H*.55,H*.75);lg.addColorStop(0,'rgba(255,230,190,.10)');lg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=lg;x.fillRect(0,0,W,H)}
function stampTxt(x,cx,cy,a,txt,rot=-.12,w=300){if(a<=0)return;x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=a;x.strokeStyle='rgb(170,40,40)';x.lineWidth=5;x.strokeRect(-w/2,-38,w,76);x.lineWidth=2;x.strokeRect(-w/2+8,-30,w-16,60);
  x.font='700 40px Inter';x.fillStyle='rgb(170,40,40)';x.textAlign='center';x.fillText(txt,0,15);
  x.globalCompositeOperation='destination-out';for(let i=0;i<60;i++){x.fillStyle=`rgba(0,0,0,${.3+hash(i)*.5})`;x.fillRect(-w/2+hash(i*3.1)*w,-38+hash(i*7.3)*76,3+hash(i)*6,2+hash(i*2)*3)}x.restore()}
function writeOn(x,txt,X,Y,k,font,col,jit=1,seed=1){x.font=font;x.fillStyle=col;x.textAlign='left';const n=Math.floor(txt.length*clamp(k)+1e-4);let px=X;
  for(let i=0;i<txt.length;i++){const w=x.measureText(txt[i]).width;if(i<n){x.save();x.translate(px,Y+(hash(seed+i*1.3)-.5)*2*jit);x.rotate((hash(seed+i*2.7)-.5)*.05*jit);x.fillText(txt[i],0,0);x.restore()}px+=w}return px}
function insXf(x,fx,fy,cx,cy,s,rot=0){x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.translate(-fx,-fy)}
function drawSheet(x,src,fx,fy,cx,cy,s,rot){x.save();insXf(x,fx,fy,cx,cy,s,rot);x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=40;x.shadowOffsetY=14;x.drawImage(src,0,0);x.restore()}
// trazo de lápiz que avanza (k de 0 a 1) por una polilínea
function penPath(x,pts,k,col,lw){if(k<=0)return;let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let rem=L*clamp(k);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length&&rem>0;i++){const d=seg[i-1],f=Math.min(1,rem/d);x.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));rem-=d}x.stroke()}

// ---------- 1) el mapa de Baviera y el croquis de la granja ----------
const MPW15=900,MPH15=1150,[MAP15,map15c]=OFF(MPW15,MPH15);let MAP15_OK=0;
const mp15=(lon,lat)=>[80+(lon-8.8)*150,250+(50.75-lat)*228];
const BAV=[[9.0,50.1],[9.7,50.35],[10.1,50.55],[10.6,50.35],[11.2,50.45],[11.9,50.5],[12.25,50.3],[12.1,50.0],[12.5,49.7],[12.9,49.35],[13.4,49.0],[13.8,48.75],[13.7,48.5],[13.45,48.55],[13.0,48.25],[12.75,47.9],[13.0,47.65],[13.05,47.5],[12.75,47.67],[12.25,47.7],[11.6,47.55],[11.1,47.4],[10.45,47.55],[10.2,47.3],[9.95,47.55],[9.55,47.55],[9.85,47.9],[10.1,48.4],[10.25,48.9],[10.25,49.3],[9.9,49.6],[9.5,49.65],[9.1,49.8]];
const DONAU=[[10.2,48.47],[10.8,48.7],[11.43,48.76],[11.9,48.9],[12.1,49.02],[12.7,48.85],[13.46,48.57]];
const HKF=[11.30,48.59];
function buildMap15(){if(MAP15_OK)return;MAP15_OK=1;const x=map15c;x.save();paperClip(x,MPW15,MPH15,'rgb(234,226,204)',57);
  // relieve: los Alpes al sur con rayado
  x.strokeStyle='rgba(90,80,70,.35)';x.lineWidth=1.5;for(let i=0;i<70;i++){const lon=9.9+hash(i*1.7)*3.1,lat=47.55+hash(i*2.9)*.35,q=mp15(lon,lat);x.beginPath();x.moveTo(q[0]-10,q[1]+6);x.lineTo(q[0],q[1]-8);x.lineTo(q[0]+10,q[1]+6);x.stroke()}
  // el territorio
  x.beginPath();BAV.forEach((p,i)=>{const q=mp15(...p);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.fillStyle='rgba(214,200,160,.55)';x.fill();
  for(let r=3;r>=1;r--){x.strokeStyle=`rgba(110,50,40,${.12/r})`;x.lineWidth=r*8;x.stroke()}x.setLineDash([12,6]);x.strokeStyle='rgba(110,40,40,.85)';x.lineWidth=2.5;x.stroke();x.setLineDash([]);
  // el Danubio
  x.strokeStyle='rgba(60,90,120,.8)';x.lineWidth=4;x.beginPath();DONAU.forEach((p,i)=>{const q=mp15(...p);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();
  x.font='italic 24px Bask';x.fillStyle='rgba(50,80,110,.85)';const dn=mp15(12.45,48.98);x.save();x.translate(...dn);x.rotate(-.25);x.fillText('Danubio',0,0);x.restore();
  // bosques (punteado)
  x.fillStyle='rgba(70,90,60,.35)';for(let i=0;i<260;i++){const lon=10.6+hash(i*3.3)*1.4,lat=48.35+hash(i*5.1)*.55,q=mp15(lon,lat);if(Math.hypot(lon-HKF[0],lat-HKF[1])<.08)continue;x.beginPath();x.arc(q[0],q[1],2.2,0,7);x.fill()}
  // ciudades
  [['Múnich',11.58,48.14,1,1,1],['Núremberg',11.08,49.45,1,-1,0],['Augsburgo',10.9,48.37,-1,1,0],['Ingolstadt',11.43,48.76,1,-1,0],['Ratisbona',12.1,49.01,1,1,0],['Wurzburgo',9.93,49.79,1,1,0],['Passau',13.46,48.57,-1,-1,0]].forEach(([n,a,b,sd,vs,big])=>{const q=mp15(a,b);
    x.fillStyle='rgb(30,26,22)';x.beginPath();x.arc(q[0],q[1],big?8:5,0,7);x.fill();x.font=(big?'700 ':'')+'23px Bask';x.textAlign=sd>0?'left':'right';x.fillText(n,q[0]+sd*12,q[1]+(vs>0?26:-12))});
  const hq=mp15(...HKF);x.fillStyle='rgb(30,26,22)';x.beginPath();x.arc(hq[0],hq[1],3.5,0,7);x.fill();
  // rótulos y cabecera
  x.fillStyle='rgba(40,34,28,.85)';x.textAlign='center';x.font='700 44px Bask';const bv=mp15(11.0,49.2);'BAVIERA'.split('').forEach((c,i)=>x.fillText(c,bv[0]-130+i*43,bv[1]));
  x.font='italic 22px Bask';const al=mp15(11.4,47.38);x.fillText('A L P E S',al[0],al[1]+40);x.font='20px Bask';const at=mp15(13.4,47.9);x.fillText('AUSTRIA',at[0]+30,at[1]+60);const cz=mp15(12.9,49.9);x.fillText('CHECOSLOVAQUIA',cz[0]+40,cz[1]-40);
  x.fillStyle='rgb(40,34,28)';x.font='700 24px Inter';x.textAlign='left';x.fillText('ALEMANIA MERIDIONAL',40,84);x.textAlign='right';x.font='500 20px Inter';x.fillText('ESTADO LIBRE DE BAVIERA',860,84);x.fillRect(40,98,820,3);
  x.textAlign='left';x.font='italic 22px Bask';x.fillText('Escala 1 : 2 500 000',40,138);x.fillRect(40,1080,150,6);x.fillStyle='rgb(234,226,204)';x.fillRect(115,1081,75,4);x.fillStyle='rgb(40,34,28)';x.font='18px Bask';x.fillText('0',36,1106);x.fillText('100 km',165,1106);x.restore()}
// el croquis de la granja: el bosque arriba, el campo nevado y la casa con el establo; las huellas se dibujan una a una
const FMW=900,FMH=1150,[FARM15,farm15c]=OFF(FMW,FMH);let FARM15_OK=0;
const FM_PR=(()=>{const out=[];const P=[[300,300],[330,420],[372,540],[420,650],[470,760],[512,850]];const n=12;for(let i=0;i<n;i++){const f=i/(n-1),seg=Math.min(P.length-2,Math.floor(f*(P.length-1))),k=f*(P.length-1)-seg;
  const a=P[seg],b=P[seg+1],x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k),ang=Math.atan2(b[1]-a[1],b[0]-a[0]),s=i%2?1:-1;out.push({x:x+Math.cos(ang+Math.PI/2)*14*s,y:y+Math.sin(ang+Math.PI/2)*14*s,ang})}return out})();
function buildFarm15(){if(FARM15_OK)return;FARM15_OK=1;const x=farm15c;x.save();paperClip(x,FMW,FMH,'rgb(238,234,222)',83);
  // cuadrícula muy tenue de papel de cuaderno
  x.strokeStyle='rgba(90,120,160,.13)';x.lineWidth=1;for(let y=150;y<FMH;y+=36){x.beginPath();x.moveTo(20,y);x.lineTo(FMW-20,y);x.stroke()}
  // el bosque (garabatos de copas)
  for(let i=0;i<46;i++){const cx=40+hash(i*2.1)*820,cy=150+hash(i*3.7)*120+(Math.abs(cx-300)<60?-30:0),r=22+hash(i*5.3)*16;x.strokeStyle='rgba(50,46,42,.75)';x.lineWidth=2;x.beginPath();
    for(let k=0;k<=18;k++){const a=k/18*Math.PI*2,rr=r*(1+.18*Math.sin(k*2.3+i));x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.8)}x.stroke()}
  x.strokeStyle='rgba(50,46,42,.5)';x.lineWidth=1.5;x.setLineDash([8,8]);x.beginPath();x.moveTo(30,290);x.bezierCurveTo(300,270,600,310,870,285);x.stroke();x.setLineDash([]);
  x.font='italic 30px Hand';x.fillStyle='rgba(50,46,42,.85)';x.fillText('bosque',640,250);
  // la granja: la casa y el establo en L
  x.fillStyle='rgba(60,56,52,.16)';x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=3;x.beginPath();x.rect(430,880,300,150);x.fill();x.stroke();x.beginPath();x.rect(640,700,90,180);x.fill();x.stroke();
  x.lineWidth=1.5;for(let i=0;i<14;i++){x.beginPath();x.moveTo(434+i*21,1026);x.lineTo(454+i*21,884);x.stroke()}
  x.font='30px Hand';x.fillStyle='rgba(40,36,32,.9)';x.fillText('casa',455,965);x.fillText('establo',620,690);
  // la puerta
  x.fillStyle='rgb(238,234,222)';x.fillRect(500,875,34,10);x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=2;x.beginPath();x.moveTo(500,880);x.lineTo(500,862);x.stroke();
  x.font='700 44px Bask';x.fillStyle='rgba(40,34,28,.92)';x.textAlign='left';x.fillText('Hinterkaifeck',40,92);x.font='italic 26px Bask';x.fillText('marzo de 1922 · la nieve del patio',40,130);x.restore()}
function farmPrint(x,p,a){x.save();x.translate(p.x,p.y);x.rotate(p.ang+Math.PI/2);x.globalAlpha=a;x.fillStyle='rgba(36,32,30,.85)';x.beginPath();x.ellipse(0,-6,8,12,0,0,7);x.fill();x.beginPath();x.ellipse(0,12,6.5,7,0,0,7);x.fill();x.restore()}
const R1_CUT=3.0,R1_CIRC=[2.3,2.95],R1_PR=[3.65,6.3],R1_RED=[6.53,7.5],R1_ST=7.9;
function farmShot(g,t){const u=t-LT(1);tableBG(ins);
  if(u<R1_CUT){buildMap15();const k=ez(u,.1,R1_CUT);const hq=mp15(...HKF),s=lerp(1.0,1.95,k),fx=lerp(MPW15/2,hq[0],k),fy=lerp(MPH15/2,hq[1],k);
    ins.save();insXf(ins,fx,fy,W/2,H*.52,s,lerp(-.02,-.008,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(MAP15,0,0);ins.shadowColor='transparent';
    const kc=seg01(u,R1_CIRC[0],R1_CIRC[1]);if(kc>0){ins.strokeStyle='rgba(196,28,28,.9)';ins.lineWidth=4.5;ins.lineCap='round';ins.beginPath();for(let i=0;i<=64*kc;i++){const a=-2.2+i/64*6.9,r=1+.07*Math.sin(i*.37);ins.lineTo(hq[0]+Math.cos(a)*44*r,hq[1]+Math.sin(a)*30*r)}ins.stroke()}
    const kt=seg01(u,R1_CIRC[0]+.25,R1_CUT);if(kt>0)writeOn(ins,'Hinterkaifeck · 1922',hq[0]+30,hq[1]+70,kt,'700 34px Hand','rgba(196,28,28,.92)',1,13);
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'BAVIERA (ALEMANIA) · 1922'};return}
  buildFarm15();const v=u-R1_CUT,k=ez(v,0,4.6);const s=lerp(1.0,1.22,k),fy=lerp(FMH*.5,FMH*.55,k);
  ins.save();insXf(ins,FMW/2,fy,W/2,H*.5,s,lerp(.02,.0,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(FARM15,0,0);ins.shadowColor='transparent';
  FM_PR.forEach((p,i)=>{const a=lerp(R1_PR[0],R1_PR[1],i/(FM_PR.length-1));if(u>a)farmPrint(ins,p,clamp((u-a)/.12))});
  // en rojo: ninguna vuelve
  const kr=seg01(u,R1_RED[0],R1_RED[1]);if(kr>0){penPath(ins,[[250,560],[180,640],[150,760]],kr*1.4,'rgba(196,28,28,.85)',4);writeOn(ins,'ninguna de vuelta',60,820,kr,'700 40px Hand','rgba(196,28,28,.92)',1.2,29);
    const kx=seg01(u,R1_RED[0]+.4,R1_RED[1]+.2);penPath(ins,[[120,700],[200,780]],kx,'rgba(196,28,28,.9)',5);penPath(ins,[[200,700],[120,780]],kx*1.6-.6,'rgba(196,28,28,.9)',5)}
  stampTxt(ins,690,1080,.85*ez(u,R1_ST,R1_ST+.25),'RECREACIÓN',-.1);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'HUELLAS EN LA NIEVE · 1922'}}

// ---------- 2) la sección de la casa (pasos en el desván, la llave que falta) y el recorte de prensa ----------
const SCW=900,SCH=1150,[SEC15,sec15c]=OFF(SCW,SCH);let SEC15_OK=0;
const SC_STEPS=[[250,470],[320,452],[392,470],[462,452],[534,470],[604,452]];
function buildSec15(){if(SEC15_OK)return;SEC15_OK=1;const x=sec15c;x.save();paperClip(x,SCW,SCH,'rgb(236,232,220)',111);
  x.strokeStyle='rgba(90,120,160,.13)';x.lineWidth=1;for(let y=150;y<SCH;y+=36){x.beginPath();x.moveTo(20,y);x.lineTo(SCW-20,y);x.stroke()}
  // la casa en sección: muros, forjado del desván y tejado a dos aguas
  x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=4;x.beginPath();x.moveTo(170,820);x.lineTo(170,500);x.lineTo(450,300);x.lineTo(730,500);x.lineTo(730,820);x.closePath();x.stroke();
  x.lineWidth=3;x.beginPath();x.moveTo(170,500);x.lineTo(730,500);x.stroke();x.lineWidth=1.5;for(let i=0;i<20;i++){x.beginPath();x.moveTo(172+i*28,500);x.lineTo(186+i*28,512);x.stroke()}
  x.beginPath();x.moveTo(170,820);x.lineTo(730,820);x.lineWidth=4;x.stroke();
  // la trampilla y la escalera
  x.lineWidth=2.5;x.strokeStyle='rgba(40,36,32,.85)';for(let i=0;i<8;i++){x.beginPath();x.moveTo(230+i*18,812-i*38);x.lineTo(262+i*18,812-i*38);x.stroke()}x.beginPath();x.moveTo(226,820);x.lineTo(372,505);x.stroke();
  x.fillStyle='rgb(236,232,220)';x.fillRect(360,494,70,12);x.font='26px Hand';x.fillStyle='rgba(40,36,32,.9)';x.fillText('trampilla',380,540);
  x.font='30px Hand';x.fillText('desván',555,400);x.fillText('cocina',520,620);x.fillText('entrada',250,860);
  // la puerta con su cerradura
  x.strokeStyle='rgba(40,36,32,.9)';x.lineWidth=3;x.strokeRect(640,680,60,140);x.beginPath();x.arc(690,752,5,0,7);x.stroke();
  x.font='700 40px Bask';x.fillStyle='rgba(40,34,28,.92)';x.fillText('La casa · sección',40,92);x.font='italic 24px Bask';x.fillText('lo que contó el granjero a los vecinos',40,128);x.restore()}
// la llave que falta: silueta discontinua
function keyGhost(x,cx,cy,k){if(k<=0)return;x.save();x.translate(cx,cy);x.rotate(-.3);x.strokeStyle='rgba(40,36,32,.85)';x.lineWidth=3.5;x.setLineDash([10,8]);x.lineDashOffset=0;
  const L=k;x.beginPath();x.arc(0,0,34,0,Math.PI*2*Math.min(1,L*2));x.stroke();if(L>.4){const m=(L-.4)/.6;x.beginPath();x.moveTo(34,0);x.lineTo(34+150*Math.min(1,m*1.4),0);x.stroke();if(m>.6){x.beginPath();x.moveTo(150,0);x.lineTo(150,26);x.lineTo(170,26);x.lineTo(170,0);x.moveTo(118,0);x.lineTo(118,20);x.stroke()}}
  x.setLineDash([]);x.restore()}
// el recorte de prensa (recreación, sin cabecera real)
const NPW=820,NPH=1120,[NP15,np15c]=OFF(NPW,NPH);let NP15_OK=0;
function buildNp15(){if(NP15_OK)return;NP15_OK=1;const x=np15c;x.save();paperClip(x,NPW,NPH,'rgb(222,210,180)',137);
  x.fillStyle='rgb(36,30,24)';x.font='500 20px Inter';x.textAlign='center';x.fillText('CRÓNICA DEL EXTRANJERO',NPW/2,70);x.fillRect(50,84,NPW-100,2);x.fillRect(50,90,NPW-100,1);
  x.font='italic 20px Bask';x.fillText('Abril de 1922',NPW/2,118);
  x.font='700 74px Bask';['UN CRIMEN','MISTERIOSO','EN BAVIERA'].forEach((l,i)=>x.fillText(l,NPW/2,210+i*78));
  x.font='italic 28px Bask';x.fillText('Seis personas asesinadas en una granja aislada.',NPW/2,470);x.fillText('Se ignora quién es el autor.',NPW/2,506);x.fillRect(260,530,NPW-520,2);
  x.textAlign='left';x.font='22px Bask';x.fillStyle='rgba(36,30,24,.9)';
  const cols=[[50,560,345],[425,560,345]];cols.forEach(([X,Y,w],c)=>fakeText(x,X,Y,w,c?20:19,26,170+c*31,c?null:'MÚNICH.—','rgba(40,34,28,.58)'));
  x.restore()}
const R2_CUT=3.2,R2_STEPS=[.15,1.25],R2_KEY=[1.6,2.95],R2_STAMP=6.11;
function atticShot(g,t){const u=t-LT(2);tableBG(ins);
  if(u<R2_CUT){buildSec15();const k=ez(u,0,R2_CUT);ins.save();insXf(ins,SCW*.5,lerp(SCH*.5,SCH*.48,k),W/2,H*.5,lerp(1.02,1.18,k),-.015);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(SEC15,0,0);ins.shadowColor='transparent';
    // los pasos en el desván: marcas que aparecen una a una
    SC_STEPS.forEach(([sx,sy],i)=>{const a=lerp(R2_STEPS[0],R2_STEPS[1],i/(SC_STEPS.length-1));if(u<a)return;ins.save();ins.globalAlpha=clamp((u-a)/.1);ins.fillStyle='rgba(36,32,30,.85)';ins.translate(sx,sy);ins.rotate(.1);ins.beginPath();ins.ellipse(0,0,13,7,0,0,7);ins.fill();ins.beginPath();ins.ellipse(-20,0,7,6,0,0,7);ins.fill();ins.restore()});
    const kp=seg01(u,R2_STEPS[1]-.1,R2_STEPS[1]+.5);if(kp>0)writeOn(ins,'¡pasos!',640,455,kp,'700 36px Hand','rgba(196,28,28,.92)',1,51);
    // la llave que falta
    const kk=seg01(u,R2_KEY[0],R2_KEY[1]);keyGhost(ins,430,740,kk);if(kk>.55)writeOn(ins,'falta una llave',330,920,seg01(u,R2_KEY[0]+.8,R2_KEY[1]+.2),'700 38px Hand','rgba(196,28,28,.92)',1.1,61);
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'PASOS EN EL DESVÁN'};return}
  buildNp15();const v=u-R2_CUT,k=ez(v,0,4.8);const s=lerp(1.0,1.25,k),fy=lerp(NPH*.42,NPH*.3,k);
  ins.save();insXf(ins,NPW/2,fy,W/2,H*.5,s,lerp(.03,.015,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NP15,0,0);ins.shadowColor='transparent';
  stampTxt(ins,NPW/2,395,.9*ez(u,R2_STAMP,R2_STAMP+.18),'SIN RESOLVER',-.16,380);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.45,sep:.2,soft:.8});SHOT={kind:'ins',label:'RECREACIÓN',sub:'SEIS MUERTOS · NUNCA SE SUPO QUIÉN'}}

// ---------- 3) el cuaderno: lo que vieron los vecinos y la casa con humo ----------
const NBW15=860,NBH15=1180,[NB15,nb15c]=OFF(NBW15,NBH15);let NB15_OK=0;
const NB15_Y0=230,NB15_LH=58;
function buildNb15(){if(NB15_OK)return;NB15_OK=1;const x=nb15c;x.save();paperClip(x,NBW15,NBH15,'rgb(240,238,228)',171);
  x.strokeStyle='rgba(90,120,170,.3)';x.lineWidth=1.5;for(let y=NB15_Y0-NB15_LH;y<NBH15-30;y+=NB15_LH){x.beginPath();x.moveTo(20,y+12);x.lineTo(NBW15-20,y+12);x.stroke()}
  x.strokeStyle='rgba(200,80,80,.4)';x.beginPath();x.moveTo(100,20);x.lineTo(100,NBH15-20);x.stroke();
  x.font='700 40px Hand';x.fillStyle='rgba(40,40,60,.88)';x.fillText('Los vecinos — abril 1922',120,NB15_Y0-NB15_LH+2);
  // la casa a lápiz (abajo)
  x.strokeStyle='rgba(50,50,56,.85)';x.lineWidth=3;x.lineJoin='round';x.beginPath();x.moveTo(230,1060);x.lineTo(230,860);x.lineTo(420,730);x.lineTo(610,860);x.lineTo(610,1060);x.closePath();x.stroke();
  x.beginPath();x.moveTo(610,1060);x.lineTo(790,1060);x.lineTo(790,900);x.lineTo(610,900);x.stroke();
  x.strokeRect(300,930,70,60);x.strokeRect(470,930,70,60);x.strokeRect(390,980,60,80);
  // la chimenea
  x.beginPath();x.moveTo(500,805);x.lineTo(500,740);x.lineTo(540,740);x.lineTo(540,833);x.stroke();
  // la nieve
  x.lineWidth=1.5;for(let i=0;i<30;i++){x.beginPath();x.moveTo(150+i*24,1072+hash(i)*6);x.lineTo(166+i*24,1072+hash(i+1)*6);x.stroke()}
  x.restore()}
const NB15_L1='— alguien dio de comer a los animales',NB15_L2='— y salía humo por la chimenea';
const R3_W1=[2.1,4.45],R3_W2=[4.6,6.0],R3_SMOKE=[5.0,6.4],R3_PAN=[4.3,5.2];
function neighShot(g,t){const u=t-LT(3);tableBG(ins);buildNb15();
  const kp=ez(u,R3_PAN[0],R3_PAN[1]);const s=lerp(1.3,1.12,kp),fy=lerp(NB15_Y0+NB15_LH*.8,790,kp),fx=lerp(480,NBW15*.52,kp);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,-.02);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NB15,0,0);ins.shadowColor='transparent';
  writeOn(ins,NB15_L1,120,NB15_Y0+2,seg01(u,R3_W1[0],R3_W1[1]),'40px Hand','rgba(40,40,60,.9)',1.4,71);
  writeOn(ins,NB15_L2,120,NB15_Y0+NB15_LH+2,seg01(u,R3_W2[0],R3_W2[1]),'40px Hand','rgba(40,40,60,.9)',1.4,77);
  // el humo, a lápiz, que sale de la chimenea en volutas
  const ks=seg01(u,R3_SMOKE[0],R3_SMOKE[1]);if(ks>0){const pts=[];for(let i=0;i<=60;i++){const f=i/60;pts.push([520+Math.sin(f*11)*18*(1+f*2)+f*150,735-f*330])}penPath(ins,pts,ks,'rgba(60,60,66,.8)',3);
    const pts2=[];for(let i=0;i<=40;i++){const f=i/40;pts2.push([528+Math.sin(f*9+1)*14*(1+f*2)+f*110,735-f*240])}penPath(ins,pts2,ks*1.2-.2,'rgba(60,60,66,.6)',2.5);
    const ka=seg01(u,R3_SMOKE[0]+.4,R3_SMOKE[1]+.3);penPath(ins,[[700,690],[680,640],[650,610]],ka,'rgba(196,28,28,.85)',4);if(ka>.5)writeOn(ins,'¿quién?',640,740,seg01(u,R3_SMOKE[0]+.7,R3_SMOKE[1]+.6),'700 44px Hand','rgba(196,28,28,.92)',1,83)}
  ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.12,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'LO QUE VIERON LOS VECINOS'}}
// ================== PLANOS ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const SC={
  hook:(g,t)=>{const u=t-LT(0);cam1Shot(g,t,'hook',u,{zoom:mixAt([[0,1.0],[2.3,1.05],[3.5,1.55],[5.4,1.75],[7.0,2.0]],u),at:mixAt([[0,[.6,1.6,9.5]],[2.3,[-1.6,1.0,10.0]],[3.5,[-3.0,.5,10.2]],[5.4,[-1.6,.4,8.8]],[7.0,[-.6,.5,8.7]]],u)})},
  setup:(g,t)=>{const u=t-LT(4);cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.0],[3.4,1.1]],u),at:[1.5,1.6,8.6]})},
  own:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'own',u,{zoom:mixAt([[0,1.0],[4.6,1.0],[5.4,1.45]],u),at:'yard'})},
  night:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'night',u,{zoom:mixAt([[0,1.0],[1.5,1.0],[2.6,1.35],[4.6,1.45],[5.4,2.1],[6.5,2.2]],u),at:mixAt([[0,[.6,1.6,9.5]],[1.5,[-1.6,1.0,10.0]],[2.6,[-2.8,.5,9.8]],[4.6,[-1.4,.4,8.7]],[5.4,[-.5,.5,8.8]]],u)})},
  leave:(g,t)=>{const u=t-LT(11);cam1Shot(g,t,'leave',u,{zoom:1.0})},
  morning:(g,t)=>{const u=t-LT(13);cam1Shot(g,t,'morning',u,{zoom:mixAt([[0,1.0],[.8,1.0],[1.6,2.2],[2.9,2.3],[3.5,1.4],[5.6,1.5],[6.2,3.0]],u),at:mixAt([[0,[2.7,7.4,11]],[2.9,[2.8,7.5,11]],[3.4,[2.0,.3,7.8]],[5.6,[2.0,.3,7.8]],[6.2,[2.6,0,7.6]]],u)})},
  end:(g,t)=>{const u=t-LT(14);if(u>=E_TITLE){titleCard(g,t,u-E_TITLE);return}if(u>=E_STATIC){lostSignal(g,t,1);return}
    if(u<E_CUT){cam1Shot(g,t,'endDay',u,{zoom:mixAt([[0,1.0],[4.2,1.25]],u),at:'door'});return}
    cam1Shot(g,t,'endNight',u,{zoom:mixAt([[E_CUT,1.0],[E_OUT[0],1.0],[E_BACK[1],1.0],[E_TOCAM[0],1.0],[E_STATIC,1.3]],u),at:[1.2,1.0,7.0]})}};
SC.setup=(g,t)=>{const u=t-LT(4);if(u<5.85){cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.0],[3.4,1.1]],u),at:[1.5,1.6,8.6]});return}cam2Shot(g,t,'set2',u-5.85,{zoom:1.0})};
SC.inside=(g,t)=>{const u=t-LT(7);cam2Shot(g,t,'inside',u,{zoom:mixAt([[0,1.0],[.7,1.0],[1.4,2.1],[1.95,2.15],[2.45,1.0],[4.4,1.0],[5.4,1.3],[6.6,1.75],[8.1,1.75],[8.6,1.2]],u),at:mixAt([[0,'lock'],[2.0,[.55,1.3,4.25]],[2.45,[-.4,1.3,3.0]],[4.4,[-.4,1.3,3.0]],[5.4,[-1.3,1.6,2.6]],[6.6,[-1.42,3.3,3.15]],[8.1,[-1.42,3.3,3.15]],[8.6,[-.3,2.2,3.0]]].map(([a,b])=>[a,b==='lock'?[.55,1.3,4.25]:b]),u)})};
SC.hatch=SC.inside;
SC.keys=(g,t)=>{const u=t-LT(9);cam2Shot(g,t,'keys',u,{zoom:mixAt([[0,2.5],[1.1,2.5],[1.9,1.0],[3.2,1.0],[3.9,1.9]],u),at:mixAt([[0,[-.62,1.42,4.25]],[1.1,[-.62,1.42,4.25]],[1.9,[-.4,1.3,3.0]],[3.2,[-.4,1.3,3.0]],[3.9,[-1.0,.8,3.15]]],u)})};
SC.guards=(g,t)=>{const u=t-LT(10);cam2Shot(g,t,'guards',u,{zoom:mixAt([[0,1.0],[1.3,1.0],[2.1,1.55],[3.6,1.55],[4.1,1.0],[5.7,1.0],[6.3,1.7],[7.6,1.7]],u),at:mixAt([[0,[-.4,1.3,3.0]],[1.3,[-.4,1.3,3.0]],[2.1,[-1.42,3.1,3.0]],[3.6,[-1.42,3.1,3.0]],[4.1,[-.4,1.3,3.0]],[5.7,[-.4,1.3,3.0]],[6.3,[-1.0,.3,1.7]]],u)})};
SC.climax=(g,t)=>{const u=t-LT(12);if(u>=C_STATIC){lostSignal(g,t,1);return}cam2Shot(g,t,'climax',u,{zoom:mixAt([[0,1.0],[3.5,1.0],[4.2,1.6],[5.8,1.6],[6.5,1.2],[8.4,1.2],[8.9,1.0],[9.35,1.0],[9.75,2.0],[10.05,2.0],[10.6,1.35]],u),at:mixAt([[0,[-.4,1.3,3.0]],[3.5,[-.4,1.3,3.0]],[4.2,[-1.42,3.2,3.1]],[5.8,[-1.42,3.2,3.1]],[6.5,[-1.3,1.6,2.6]],[8.4,[-1.1,.6,2.0]],[8.9,[-.4,1.3,3.0]],[9.35,[-.4,1.3,3.0]],[9.75,[.55,1.3,4.25]],[10.05,[.55,1.3,4.25]],[10.6,[.25,1.0,4.2]]],u)})};
SC.real1=(g,t)=>farmShot(g,t);SC.real2=(g,t)=>atticShot(g,t);SC.real3=(g,t)=>neighShot(g,t);
// la cartela del final: el título y el número del capítulo
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NINGUNA',830,180,k);big(g,'*VOLVÍA*',1010,200,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 2/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 2 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
window.COVER_AT=LT(6)+5.0;
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT)];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(14)+E_STATIC;
// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
const invU=(fn,d,a,b)=>{for(let i=0;i<40;i++){const m=(a+b)/2;if(fn(m)<d)a=m;else b=m}return (a+b)/2};
// el micro va en la cámara: más cerca, más fuerte
const near1=p=>clamp(6.5/Math.hypot(p[0]-CAM1B.x,p[1]-CAM1B.y,p[2]-CAM1B.z),.35,1.6),near2=p=>clamp(2.6/Math.hypot(p[0]-CAM2B.x,p[1]-CAM2B.y,p[2]-CAM2B.z),.45,1.5);
const inLapse=(mo,u)=>(LAPSE[mo]||[]).some(([a,b])=>u>a-.05&&u<b+.05);
// ---------- ambientes por plano ----------
const T_SET2=LT(4)+5.85;
[[0,LT(1),'e15ir'],[LT(1),LT(4),'ins15'],[LT(4),T_SET2,'e15bare'],[T_SET2,LT(5),'h15lit'],[LT(5),LT(6),'e15day'],[LT(6),LT(7),'e15ir'],[LT(7),LT(9),'h15ir'],
 [LT(9),LT(11),'h15day'],[LT(11),LT(12),'e15dusk'],[LT(12),LT(12)+C_STATIC,'h15ir'],[LT(13),LT(14)+E_CUT,'e15day'],[LT(14)+E_CUT,LT(14)+E_STATIC,'e15ir']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- CAM 1: cada huella que aparece en la nieve suena cuando aparece ----------
function extSteps(mo,t0,u0,u1){const S=printSets(),A=u=>absOf(mo,u),a=A(u0),b=A(u1),yr=DAYS[mo].day>=900?1:0;
  S.forEach(p=>{if(yr!==(p.set==='e26'||p.set==='tc'?1:0))return;if(p.T<=a||p.T>b)return;const u=invU(A,p.T,u0,u1);if(inLapse(mo,u))return;const P=[p.x,0,p.z];
    const ghost=p.set==='str'||p.set==='e26'||p.set==='tc';snd(t0+u,'s_snow',{ghost:ghost?1:0,v:(ghost?1.15:.9)*near1(P)*(p.set==='tc'?1.4:1),pan:pan1(P)})})}
extSteps('hook',LT(0),0,LT(1)-LT(0));extSteps('own',LT(5),0,LT(6)-LT(5));extSteps('night',LT(6),0,LT(7)-LT(6));extSteps('leave',LT(11),0,LT(12)-LT(11));
extSteps('endNight',LT(14),E_CUT,E_STATIC);
// el gancho y la primera noche: la última huella llega a la puerta
[[LT(0),'hook'],[LT(6),'night']].forEach(([t0,mo])=>{const last=ABS(4,hms(3,20,0))+(STR_N-1)*STR_DT,u=mo==='hook'?5.1:invU(v=>absOf(mo,v),last,0,8);
  snd(t0+u-1.6,'sub',{end:t0+u,cut:t0+u+.05});snd(t0+u+.02,'hit2');snd(t0+u+.05,'z_sting',{gain:mo==='hook'?1:.8})});
const PDOOR=[0,1,9.0],PPILE=[4.2,1,8.3];
// ---------- el día 2: vuelve con la leña y entra ----------
{const t0=LT(4);snd(t0+2.55,'z_handle',{pan:pan1(PDOOR),gain:.5});snd(t0+2.6,'z_door',{end:t0+3.0,pan:pan1(PDOOR),gain:.6});snd(t0+4.25,'z_doorstop',{pan:pan1(PDOOR),gain:.5});
  // sin nieve: pisadas en la tierra helada
  [.25,.85,1.45,2.05,2.6,3.15].forEach(u=>snd(t0+u,'step',{surf:'boot',gain:.3,pan:pan1([1.5,0,8])}))}
// la entrada: deja los troncos en el cesto
snd(T_SET2+1.25,'s_logdrop',{v:.9,pan:pan2([BASK[0],.4,BASK[1]])});
// ---------- el día 3: sale a por leña (la grabación va a x3) ----------
{const t0=LT(5),D=DAYS.own,tauU=tau=>invU(u=>clockOf('own',u)-(D.s0+1.5),tau,0,8);
  snd(t0+1.5,'z_lapse',{end:t0+4.6});snd(t0+tauU(TRIP.open[0])-.05,'z_handle',{pan:pan1(PDOOR),gain:.4});snd(t0+tauU(TRIP.close[1]),'z_doorstop',{pan:pan1(PDOOR),gain:.5})}
// ---------- el día 5 por la tarde: se va a Jaca, echa la llave, y empieza a nevar (x120) ----------
{const t0=LT(11),PD=pan1(PDOOR);snd(t0+LV_OPEN[0],'z_handle',{pan:PD,gain:.5});snd(t0+LV_OPEN[0]+.05,'z_door',{end:t0+LV_OPEN[1],pan:PD,gain:.5});snd(t0+LV_LOCK[0]+.15,'z_doorstop',{pan:PD,gain:.55});
  snd(t0+LV_LOCK[0]+.3,'z_keyin',{pan:PD,gain:.6});snd(t0+LV_LOCK[0]+.6,'z_keyturn',{pan:PD,gain:.7});snd(t0+LV_LOCK[1]-.25,'z_keyout',{pan:PD,gain:.5});
  snd(t0+3.2,'z_lapse',{end:t0+5.25})}
// ---------- la mañana del día 6: el humo y las huellas ----------
snd(WT(13,5.75),'sub',{end:WT(13,6.33),cut:WT(13,6.38)});snd(WT(13,6.33),'hit2');
// ---------- 2026: la puerta se abre sola, va a la leñera, vuelve con dos troncos, cierra, humo, y viene hacia la cámara ----------
{const t0=LT(14),PD=pan1(PDOOR);snd(t0+E_CUT-.02,'glitch');snd(t0+E_OPEN[0]-.6,'sub',{end:t0+E_OPEN[0],cut:t0+E_OPEN[0]+.05});
  snd(t0+E_OPEN[0]-.05,'z_handle',{pan:PD,gain:.45});snd(t0+E_OPEN[0],'s_door',{end:t0+E_OPEN[1]+.2,v:.8,pan:PD});snd(t0+E_OPEN[0]+.05,'z_sting',{gain:.9});
  snd(t0+E_LIFT[0]+.1,'s_logs',{k:2,v:.7,pan:pan1(PPILE)});snd(t0+E_CLOSE[1]-.05,'z_doorstop',{pan:PD,gain:.6});
  snd(t0+E_TOCAM[1]-.3,'hit2');snd(t0+E_STATIC,'z_tapecut');snd(t0+E_STATIC,'z_static',{end:t0+E_TITLE+.15});snd(t0+E_STATIC,'hit2');
  snd(t0+E_TITLE,'w_title');snd(t0+E_TITLE,'hit')}
// ---------- CAM 2: la primera noche: huellas mojadas por la losa y la escalera, la trampilla, los pasos de arriba ----------
{const t0=LT(7),L=hallPrintList();L.forEach((p,i)=>{const t=t0+IN_FLOOR0+i*IN_DT,P=[p.x,p.y||0,p.z],v=near2(P),pn=pan2(P);
    if(p.tread){snd(t,'s_tread',{ghost:1,v:.9*v,pan:pn,f:150+i*6});snd(t+.01,'s_wet',{v:.45*v,pan:pn})}else snd(t,'s_wet',{v:1.1*v,pan:pn})});
  const PH=pan2([-1.42,HC,3.1]);snd(t0+HT_JIG[0]-1.2,'sub',{end:t0+HT_JIG[0],cut:t0+HT_JIG[0]+.05});snd(t0+HT_JIG[0],'s_lidjig',{d:HT_JIG[1]-HT_JIG[0],v:1.1,pan:PH});snd(t0+HT_JIG[1],'hit2');
  snd(t0+HT_JIG[1],'s_trickle',{end:t0+HT_JIG[1]+1.3,v:1.2,pan:PH});
  [[-.95,3.05],[-.45,2.85],[.05,3.1],[.55,2.9],[1.0,3.15]].forEach(([x,z],k)=>{const a=t0+HT_DUST[0]+k*.48,P=[x,HC,z];snd(a,'s_attic',{v:1.0,pan:pan2(P)});snd(a+.05,'s_trickle',{end:a+1.1,v:.7,pan:pan2(P)})})}
// ---------- el día 5: las llaves no están; los bolsillos; la despensa ----------
{const t0=LT(9),PK=pan2([-.6,1.5,4.2]);snd(t0+K_REACH[1]-.1,'s_keyring',{v:.5,pan:PK});snd(t0+K_POCK[0],'s_pats',{v:1,pan:PK});
  [1.85,2.25,2.6,2.95].forEach(u=>snd(t0+u,'s_shoe',{v:.9,pan:pan2([-.2,0,3.4])}));snd(t0+K_OPEN[0],'s_pantry',{end:t0+K_OPEN[1]+.1,v:1,pan:pan2([-1.05,.9,3.2])});
  snd(WT(9,2.8),'sub',{end:WT(9,3.34),cut:WT(9,3.38)});snd(WT(9,3.36),'hit2')}
// ---------- la Guardia Civil: suben, revuelven arriba, caen la manta, la lata y mis llaves ----------
{const t0=LT(10),cOf=u=>u<G_CLIMB[1]?lerp(4.6,7.7,ez(u,G_CLIMB[0],G_CLIMB[1])):u<G_DOWN[0]?7.7:lerp(7.7,5.4,ez(u,G_DOWN[0],G_DOWN[1]));
  snd(t0+.05,'s_torch',{pan:pan2([-.78,1.3,1.45])});
  for(let k=5;k<=7;k++){const u=invU(cOf,k,G_CLIMB[0],G_CLIMB[1]),P=[-1.42,stY(k),stZm(k)];snd(t0+u,'s_tread',{v:1.1*near2(P),pan:pan2(P),f:140+k*8});snd(t0+u,'s_boot',{v:.8*near2(P),pan:pan2(P)})}
  for(let k=7;k>=6;k--){const u=invU(v=>-cOf(v),-k,G_DOWN[0],G_DOWN[1]),P=[-1.42,stY(k),stZm(k)];snd(t0+u,'s_tread',{v:1.1*near2(P),pan:pan2(P),f:140+k*8});snd(t0+u,'s_boot',{v:.8*near2(P),pan:pan2(P)})}
  const PH=pan2([-1.42,HC,3.1]);snd(t0+G_LOOK[0],'s_rummage',{end:t0+G_LOOK[1],v:1,pan:PH});[1.9,2.6,3.2].forEach(u=>snd(t0+u,'s_attic',{v:.7,pan:PH}));
  snd(t0+G_BLANK,'s_trickle',{end:t0+G_BLANK+.6,v:.6,pan:PH});snd(t0+G_BLANK+.45,'s_blanket',{v:1,pan:pan2([-.72,0,2.25])});
  snd(t0+G_CAN+.35,'s_can',{v:.9,pan:pan2([-1.25,stY(4),2.62])});snd(t0+G_CAN+.6,'s_can',{v:1,pan:pan2([-.82,0,2.05])});snd(t0+G_CAN+.85,'s_can',{v:.45,pan:pan2([-.5,0,1.7])});
  snd(t0+G_CAN+.65,'s_can',{roll:1,end:t0+G_CAN+1.35,v:1,pan:pan2([-.3,0,1.4])});
  snd(t0+G_KEYS+.38,'s_keyfloor',{v:1.1,pan:pan2([-.98,0,1.62])});snd(t0+G_KEYS+.4,'hit2')}
// ---------- la noche del final: el polvo, la trampilla cae, bajan pasos de polvo, el cerrojo y la llave, y la puerta se abre a la nieve ----------
{const t0=LT(12),PH=pan2([-1.42,HC,3.1]),PD=pan2([.25,1.2,4.25]);snd(t0+C_DUST,'s_trickle',{end:t0+C_LID[0]+.3,v:1.1,pan:PH});
  snd(t0+C_DUST-.9,'sub',{end:t0+C_LID[1],cut:t0+C_LID[1]+.05});snd(t0+C_LID[0],'s_lidbang',{d:C_LID[1]-C_LID[0],v:1.1,pan:PH});snd(t0+C_LID[1],'hit');snd(t0+C_LID[1]+.03,'z_sting',{gain:1.1});
  snd(t0+C_LID[1]+.05,'s_trickle',{end:t0+C_LID[1]+1.6,v:1.3,pan:PH});
  const L=hallPrintList(),N=L.length;for(let i=N-1;i>=0;i--){const ord=N-1-i,tt=ord<ST.n?lerp(C_STAIR[0],C_STAIR[1],ord/(ST.n-1)):lerp(C_FLOOR[0],C_FLOOR[1],(ord-ST.n)/(N-ST.n-1)),p=L[i],P=[p.x,p.y||0,p.z];
    if(p.tread)snd(t0+tt,'s_tread',{ghost:1,v:1.0*near2(P),pan:pan2(P),f:150+i*6});else snd(t0+tt,'s_dust',{v:1.2*near2(P),pan:pan2(P)})}
  snd(t0+C_LOCK-.25,'y_bolt',{end:t0+C_LOCK,v:.6,pan:PD});snd(t0+C_LOCK+.05,'z_keyturn',{pan:PD,gain:.8});snd(t0+C_LOCK+.05,'hit2');
  snd(t0+C_DOOR[0],'s_door',{end:t0+C_DOOR[1]+.15,v:1,pan:PD});snd(t0+C_DOOR[0]+.02,'z_sting',{gain:1});snd(t0+C_DOOR[0]+.12,'s_gust',{end:t0+C_STATIC+.05,v:1.2,pan:PD});
  snd(t0+C_STATIC,'z_tapecut');snd(t0+C_STATIC,'z_static',{end:LT(13)});snd(t0+C_STATIC,'hit2')}
// ---------- los insertos: el mapa, el croquis, la sección, el recorte y el cuaderno ----------
{const t0=LT(1);snd(t0+.05,'paper',{cut:t0+R1_CIRC[0]});snd(t0+R1_CIRC[0],'z_marker',{end:t0+R1_CIRC[1],pan:.05});snd(t0+R1_CIRC[0]+.3,'pen',{end:t0+R1_CUT-.05,rate:2.4,gain:.25});
  snd(t0+R1_CUT,'paper');FM_PR.forEach((p,i)=>{const a=lerp(R1_PR[0],R1_PR[1],i/(FM_PR.length-1));snd(t0+a,'s_pencil',{end:t0+a+.09,v:1.1,pan:(p.x/900-.5)*.6})});
  snd(t0+R1_RED[0]-.5,'sub',{end:t0+R1_RED[0],cut:t0+R1_RED[0]+.05});snd(t0+R1_RED[0],'hit2');snd(t0+R1_RED[0],'z_marker',{end:t0+R1_RED[1],pan:-.25});snd(t0+R1_ST,'z_stamp')}
{const t0=LT(2);snd(t0+.03,'paper',{cut:t0+R2_STEPS[0]});SC_STEPS.forEach(([x],i)=>{const a=lerp(R2_STEPS[0],R2_STEPS[1],i/(SC_STEPS.length-1));snd(t0+a,'s_pencil',{end:t0+a+.1,v:1.1,pan:(x/900-.5)*.6})});
  snd(t0+R2_STEPS[1],'z_marker',{end:t0+R2_STEPS[1]+.5,pan:.2,gain:.8});snd(t0+R2_KEY[0],'s_pencil',{end:t0+R2_KEY[1],rate:6,v:1});snd(t0+R2_KEY[0]+.8,'z_marker',{end:t0+R2_KEY[1]+.2,gain:.8});
  snd(t0+R2_CUT,'paper');snd(t0+R2_STAMP-.5,'sub',{end:t0+R2_STAMP,cut:t0+R2_STAMP+.05});snd(t0+R2_STAMP+.02,'z_stamp');snd(t0+R2_STAMP+.02,'hit2')}
{const t0=LT(3);snd(t0+.05,'paper',{cut:t0+R3_W1[0]});snd(t0+R3_W1[0],'pen',{end:t0+R3_W1[1],rate:2.6,gain:.28});snd(t0+R3_W2[0],'pen',{end:t0+R3_W2[1],rate:2.6,gain:.28});
  snd(t0+R3_SMOKE[0],'s_pencil',{end:t0+R3_SMOKE[1],rate:3,v:1.2,pan:.1});snd(t0+R3_SMOKE[0]+.7,'z_marker',{end:t0+R3_SMOKE[1]+.4,pan:.2,gain:.8});
  snd(WT(3,5.0),'sub',{end:WT(3,5.69),cut:WT(3,5.74)});snd(WT(3,5.72),'hit2')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));snd(T_SET2-.02,'glitch');
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
