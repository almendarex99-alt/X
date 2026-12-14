// S16 · "DI MI NOMBRE" · Nº 3/100 — short vertical de terror GRÁFICO (tipo A de la rotación): cámaras de seguridad A COLOR de un taller
// de chapa de Barakaldo, 1996. CAM 1 en lo alto de la nave, mirando a la cizalla grande («la guillotina») desde atrás y de lado;
// CAM 2 en la oficina (la mesa, el walkie de Íñigo en su cargador, la ventana a la nave y la puerta).
// Hecho real de partida: Orléans, 28 de junio de 1905: el doctor Beaurieux llamó por su nombre a la cabeza de Henri Languille, recién
// guillotinado; contó que los párpados se levantaron y los ojos le miraron dos veces, y a la tercera ya no (unos 25-30 segundos; relato
// discutido). El resto (Barakaldo, 1996, el taller, las cámaras) es ficción.
// Consecuencias que se quedan: la mancha del suelo no se va nunca; el precinto; el walkie en su cargador; la mancha del plato de atrás.
window.CINE=1;window.GRADE='rgba(150,150,150,.03)';window.COVER_TEXT=['DI MI','*NOMBRE*'];window.COVER_TAG='Nº 3/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600)%24)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
const ABS=(day,s)=>day*86400+s;
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
const S0E=sec(0,0,0,0);
// ================== LOS MOMENTOS ==================
// day: 14 = 14-03-1996, 18 = 18-03-1996, 46 = 15-04-1996, 9000 = 08-12-2026. s0 = hora del grabador en u = 0.
// La noche del 14: la cuchilla baja a las 02:14:12 (C). Las líneas 4 a 7 son la misma grabación, seguida.
const C_CUT=hms(2,14,12),CT=ABS(14,C_CUT);
const DAYS={
  setup:{date:'14-03-1996',day:14,s0:hms(2,5,12),mode:'lit',cam:1},
  jam:{date:'14-03-1996',day:14,s0:C_CUT-6.59,mode:'lit',cam:1},
  drop:{date:'14-03-1996',day:14,s0:C_CUT-.55,mode:'lit',cam:1},
  call:{date:'14-03-1996',day:14,s0:C_CUT+8.31,mode:'lit',cam:1},
  call2:{date:'14-03-1996',day:14,s0:C_CUT+13.75,mode:'lit',cam:1},
  hook:{date:'14-03-1996',day:14,s0:C_CUT+4.56,mode:'lit',cam:1},
  after:{date:'18-03-1996',day:18,s0:hms(10,20,5),mode:'day',cam:1},
  back:{date:'15-04-1996',day:46,s0:C_CUT-4.2,mode:'lit',cam:1},
  walkie:{date:'15-04-1996',day:46,s0:C_CUT-4.2+7.4,mode:'office',cam:2},
  go:{date:'15-04-1996',day:46,s0:C_CUT-4.2+7.4+6.72,mode:'office',cam:2},
  climax:{date:'15-04-1996',day:46,s0:hms(2,16,2),mode:'lit',cam:1},
  twist:{date:'15-04-1996',day:46,s0:hms(7,2,30),mode:'day',cam:1},
  end:{date:'08-12-2026',day:9000,s0:hms(2,14,5),mode:'ir',cam:1},
  last:{date:'08-12-2026',day:9000,s0:hms(2,14,5)+9.89,mode:'ir',cam:1}};
const clockOf=(mo,u)=>DAYS[mo].s0+u;
const absOf=(mo,u)=>ABS(DAYS[mo].day,clockOf(mo,u));
// la noche del 14 (relativo a la cuchilla, en segundos): Aitor se va a la oficina, Íñigo se queda solo
const J_AITOR_OUT=[-6.5,-4.6],J_STUCK=[-5.35,-4.55],J_GUARD=[-3.95,-3.25],J_LEAN=[-2.85,-1.6],J_FOOT=[-.42,-.22],J_FALL=[0,.2];
const B_JERK=[0,1.6],B_SLIDE=[1.6,2.7],B_KNEEL=[2.7,3.35],B_DOWN=[3.35,3.9];
const A_RUN=[7.6,9.35],A_CROUCH=[9.35,9.8];
const SHOUT=[9.9,14.35,16.65],EYES_OPEN=10.6,LIPS=[14.95,15.95],GLAZE=[17.15,17.9];
// 15-04, 02:16: Aitor (u de la línea 12)
const X_WALK=[.2,3.9],X_TAPE=[3.95,4.5],X_GUARD=[4.7,5.4],X_LEAN=[5.6,6.9],X_FOOT=[7.9,8.3],X_CUT=8.55,X_STATIC=11.3;
const XT=ABS(46,hms(2,16,2)+X_CUT);
// 15-04, 07:02: Maite (u de la línea 13)
const M_WALK=[0,1.7],M_CALL=1.85,M_EYES=2.85;
// 2026 (u de la línea 14; la 15 sigue la misma grabación)
const E_NAME=5.4,E_EYES=9.89+.95,E_STATIC=9.89+2.25,E_TITLE=9.89+2.7;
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
// ================== CAM 1: LA NAVE ==================
// Nave de chapa (12 × 11 m) con suelo de hormigón. En el centro, la cizalla hidráulica grande («la guillotina»), a lo largo del eje x:
// dos bastidores laterales, la mesa de delante (el operario mira hacia +z), la cuchilla de abajo en el canto de atrás de la mesa,
// el carro con la cuchilla de arriba (sube y baja), el pisador, el protector de dedos (se levanta hacia el operario), el plato de
// atrás (donde caen los recortes) con su tope, y el pedal en el suelo. La cámara está en lo alto, detrás y a la izquierda.
const NX0=-6,NX1=6,NZ0=-5,NZ1=6,NC=7.5;
const SH={x0:-1.45,x1:1.45,hz0:.45,hz1:1.45,hy:2.1,tz0:.55,tz1:.975,ty:.85,bz0:.955,bz1:.985,rz0:.78,E0:1.30,E1:.83,pz0:1.0,pz1:2.02,py:.80,gz:.70,gy:1.48,gl:.58};
const PEDAL={x:.62,z:.2,w:.26,d:.30};
const CAM1B={x:-3.8,y:7.0,z:-1.8};
const CAM1=aimCam(CAM1B,[.3,.6,.4],1100);
function env1(mode){const env={lights:[],amb:.14,fall:.05,tint:[.95,1.0,.96],max:1.5,mode};
  if(mode==='lit'){[[.3,4.3,.9,1.05],[3.6,4.3,.6,.75],[-2.6,4.3,-2.4,.6],[3.6,4.3,4.2,.55],[-2.4,4.3,3.6,.5]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.06}))}
  else if(mode==='day'){env.amb=.5;env.tint=[1,.99,.95];[[1,6.5,1,.75],[4,6.5,-2,.5],[-3,6.5,3,.45]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.025}))}
  else if(mode==='ir'){env.lights.push(Object.assign(irLight(CAM1,3.4),{fall:.07,pw:1.6}));env.amb=.02;env.ir=1;env.tint=[1,1,1]}
  return env}
// ---------- texturas ----------
const FPX=36,PPX=110;   // suelo entero (36 px/m) y el parche de alrededor de la cizalla (110 px/m)
const PATCH={x0:-2.6,x1:2.6,z0:-2.2,z1:3.0};
function concrete(x,w,h,ppm,seed){x.fillStyle='rgb(132,132,126)';x.fillRect(0,0,w,h);
  for(let i=0;i<w*h/90;i++){const c=hash(seed+i*1.3)>.5?255:0;x.fillStyle=`rgba(${c},${c},${c},${.03+hash(seed+i*2.1)*.05})`;x.fillRect(hash(seed+i*3.7)*w,hash(seed+i*5.3)*h,1+hash(i)*2,1+hash(i*1.1)*2)}
  for(let i=0;i<30;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=ppm*(.2+hash(seed+i*2.2)*.8),gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(40,36,30,${.1+hash(i)*.14})`);gr.addColorStop(1,'rgba(40,36,30,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  // juntas de dilatación cada 3 m
  x.strokeStyle='rgba(50,50,46,.5)';x.lineWidth=Math.max(1,ppm*.012);for(let k=-6;k<=6;k+=3){x.beginPath();x.moveTo((k-NX0)*ppm,0);x.lineTo((k-NX0)*ppm,h);x.stroke()}}
function floorAlb(){return txc('fl16',Math.round((NX1-NX0)*FPX),Math.round((NZ1-NZ0)*FPX),(x,w,h)=>{concrete(x,w,h,FPX,11);
  // pasillo pintado (líneas amarillas)
  x.fillStyle='rgba(214,180,40,.75)';[[-5.6,-4.5,5.6,-4.4],[-5.6,4.9,5.6,5.0]].forEach(([a,b,c,d])=>x.fillRect((a-NX0)*FPX,(NZ1-d)*FPX,(c-a)*FPX,(d-b)*FPX))})}
function patchAlb(){return txc('pa16',Math.round((PATCH.x1-PATCH.x0)*PPX),Math.round((PATCH.z1-PATCH.z0)*PPX),(x,w,h)=>{concrete(x,w,h,PPX,23);
  const X=v=>(v-PATCH.x0)*PPX,Z=v=>(PATCH.z1-v)*PPX;
  // la zona de la máquina: franja amarilla y negra alrededor
  const zx0=-2.25,zx1=2.25,zz0=-.75,zz1=2.55,bw=.1*PPX;x.save();x.beginPath();x.rect(X(zx0),Z(zz1),X(zx1)-X(zx0),Z(zz0)-Z(zz1));x.rect(X(zx0)+bw,Z(zz1)+bw,X(zx1)-X(zx0)-2*bw,Z(zz0)-Z(zz1)-2*bw);x.clip('evenodd');
  x.fillStyle='rgb(206,172,36)';x.fillRect(0,0,w,h);x.fillStyle='rgb(30,28,24)';for(let i=-h;i<w;i+=.2*PPX){x.beginPath();x.moveTo(i,0);x.lineTo(i+.1*PPX,0);x.lineTo(i+.1*PPX+h,h);x.lineTo(i+h,h);x.closePath();x.fill()}x.restore();
  // aceite y desgaste delante de la mesa (donde se pone el operario)
  const gr=x.createRadialGradient(X(.3),Z(.1),10,X(.3),Z(.1),PPX*1.2);gr.addColorStop(0,'rgba(30,28,24,.22)');gr.addColorStop(1,'rgba(30,28,24,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  for(let i=0;i<8;i++){const px=X(-1.5+hash(i*3.3)*3.4),py=Z(-.5+hash(i*5.1)*.9),r=PPX*(.05+hash(i*7.7)*.12);x.fillStyle='rgba(24,22,20,.25)';x.beginPath();x.ellipse(px,py,r*1.4,r,hash(i)*3,0,7);x.fill()}})}
function wallAlb16(key,w,h,o={}){return wallAlbedo(key,w,h,(x,pw,ph)=>{x.fillStyle='rgb(186,190,184)';x.fillRect(0,0,pw,ph);
  // chapa ondulada arriba, bloque pintado abajo (2 m)
  for(let i=0;i<pw;i+=14){const g=x.createLinearGradient(i,0,i+14,0);g.addColorStop(0,'rgba(0,0,0,.10)');g.addColorStop(.5,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,0,.10)');x.fillStyle=g;x.fillRect(i,0,14,ph-2*WPX)}
  const by=ph-2*WPX;x.fillStyle='rgb(120,140,128)';x.fillRect(0,by,pw,2*WPX);x.strokeStyle='rgba(40,50,44,.35)';x.lineWidth=2;for(let y=by;y<ph;y+=.2*WPX){x.beginPath();x.moveTo(0,y);x.lineTo(pw,y);x.stroke()}
  for(let r=0;r<10;r++)for(let i=(r%2)*.2*WPX;i<pw;i+=.4*WPX){x.beginPath();x.moveTo(i,by+r*.2*WPX);x.lineTo(i,by+(r+1)*.2*WPX);x.stroke()}
  for(let i=0;i<40;i++){const px=hash(i*3.3+w)*pw,py=by-hash(i*5.7)*ph*.5,l=20+hash(i*2.1)*120;x.fillStyle='rgba(110,80,50,.12)';x.fillRect(px,py,3,l)}
  if(o.fn)o.fn(x,pw,ph)})}
// ---------- piezas de la cizalla ----------
const STEEL=[150,156,160],BLUEG=[64,92,108],YEL=[214,170,30],DARK=[40,42,44];
function boxQ(Q,x0,x1,y0,y1,z0,z1,c,o={}){cube(Q,S0E,x0,x1,y0,y1,z0,z1,c,o)}
// el carro (la cuchilla de arriba): E = altura del filo
function ramItems(Q,ls,lit){const E=ls.E,b=SH;
  // la hoja: chapa de acero, el filo con brillo, y la sangre del filo
  boxQ(Q,b.x0+.02,b.x1-.02,E,E+.34,b.bz0,b.bz1,[176,180,184],{bias:.05,sideR:null,front:(g,K)=>{const L=lit([.3,E+.15,b.bz0]);
      const P=[[b.x0+.02,E+.34,b.bz0],[b.x1-.02,E+.34,b.bz0],[b.x0+.02,E,b.bz0],[b.x1-.02,E,b.bz0]];
      texQuad(g,K,P,600,70,x=>{const gr=x.createLinearGradient(0,0,0,70);gr.addColorStop(0,rgbm([150,154,158],L));gr.addColorStop(.8,rgbm([190,194,198],L));gr.addColorStop(1,rgbm([236,240,242],L));x.fillStyle=gr;x.fillRect(0,0,600,70);
        x.fillStyle='rgba(30,30,32,.5)';for(let i=0;i<9;i++){x.beginPath();x.arc(30+i*67,18,4,0,7);x.fill()}
        bladeBlood(x,600,70,ls,L)},{L:1,fk:0,fc:[0,0,0]})}});
  // el cuerpo del carro con las franjas de peligro
  boxQ(Q,b.x0,b.x1,E+.30,E+.58,b.rz0,b.bz1,BLUEG,{bias:.04,front:(g,K)=>{const L=lit([.3,E+.45,b.rz0]);const P=[[b.x0,E+.58,b.rz0],[b.x1,E+.58,b.rz0],[b.x0,E+.30,b.rz0],[b.x1,E+.30,b.rz0]];
    texQuad(g,K,P,580,56,x=>{x.fillStyle=rgbm(BLUEG,L*1.05);x.fillRect(0,0,580,56);x.save();x.beginPath();x.rect(0,34,580,22);x.clip();x.fillStyle=rgbm(YEL,L);x.fillRect(0,34,580,22);x.fillStyle=rgbm([24,22,20],L);for(let i=-30;i<600;i+=36){x.beginPath();x.moveTo(i,56);x.lineTo(i+18,56);x.lineTo(i+40,34);x.lineTo(i+22,34);x.closePath();x.fill()}x.restore();
      x.fillStyle=rgbm([230,230,224],L);x.fillRect(250,6,80,22);x.fillStyle=rgbm([40,40,40],L);x.font='700 14px Inter';x.textAlign='center';x.fillText('3000 × 6',290,22)},{L:1,fk:0,fc:[0,0,0]})}})}
// sangre en el filo de la hoja (en la textura de 600×70: x = 0..600 ↔ SH.x0..SH.x1)
function bladeBlood(x,w,h,ls,L){if(!ls.bladeBlood)return;const bb=ls.bladeBlood;bb.forEach(s=>{const px=(s.x-SH.x0)/(SH.x1-SH.x0)*w;x.fillStyle=rgbma(s.col,L,s.a);x.beginPath();x.ellipse(px,h-6,s.w*w/3,s.h*h,0,0,7);x.fill();
  for(let k=0;k<s.n;k++){const dx=px+(hash(s.x*31+k)-.5)*s.w*w/3,dl=h*(.15+hash(s.x*17+k*3)*.6);x.fillRect(dx-1.5,h-dl,3,dl)}})}
// el protector de dedos: bisagra arriba (y = gy, z = gz), cuelga hacia abajo; a = 0 cerrado, ~1.35 levantado hacia el operario
function guardItem(Q,ls,lit){const a=ls.guard,b=SH,ey=b.gy-b.gl*Math.cos(a),ez=b.gz-b.gl*Math.sin(a);
  const P=[[b.x0+.04,b.gy,b.gz],[b.x1-.04,b.gy,b.gz],[b.x0+.04,ey,ez],[b.x1-.04,ey,ez]];
  Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:a>.6?.02:-.02,nocull:1,f:(g,K)=>{const L=lit([.3,(b.gy+ey)/2,(b.gz+ez)/2]);
    texQuad(g,K,P,580,116,x=>{x.clearRect(0,0,580,116);x.strokeStyle=rgbm(YEL,L);x.lineWidth=9;x.strokeRect(5,5,570,106);x.lineWidth=2.5;x.strokeStyle=rgbm([186,150,30],L*.9);
      for(let i=16;i<580;i+=14){x.beginPath();x.moveTo(i,6);x.lineTo(i,110);x.stroke()}for(let j=16;j<110;j+=14){x.beginPath();x.moveTo(6,j);x.lineTo(574,j);x.stroke()}
      x.fillStyle=rgbm([200,40,30],L);x.fillRect(250,40,80,36);x.fillStyle=rgbm([240,236,230],L);x.font='700 15px Inter';x.textAlign='center';x.fillText('PELIGRO',290,64);
      if(ls.guardBlood){x.fillStyle=rgbma([120,8,8],L,.85);[[300,100,22],[330,96,12],[280,104,9]].forEach(([px,py,r])=>{x.beginPath();x.arc(px,py,r,0,7);x.fill()})}},{L:1,fk:0,fc:[0,0,0]})}})}
// el pedal: caja amarilla con la tapa que baja (press 0..1)
function pedalItem(Q,ls,lit){const p=PEDAL,x0=p.x-p.w/2,x1=p.x+p.w/2,z0=p.z-p.d/2,z1=p.z+p.d/2;boxQ(Q,x0,x1,0,.09,z0,z1,YEL,{bias:.02});
  const hy=.16-.06*ls.press;quadW(Q,[[x0+.03,.11,z1-.02],[x1-.03,.11,z1-.02],[x1-.03,hy,z0+.04],[x0+.03,hy,z0+.04]],[70,72,70],{bias:.04});
  quadW(Q,[[x0+.03,.09,z0+.04],[x1-.03,.09,z0+.04],[x1-.03,hy,z0+.04],[x0+.03,hy,z0+.04]],[200,160,30],{bias:.035});
  // el cable hasta el bastidor
  lineItem(Q,[[p.x+.1,.03,z1],[.95,.02,.45],[1.4,.02,.5],[1.5,.25,.5]],[24,24,26],.016,{bias:.01})}
// el precinto (después del 14): tiras rojas y blancas de bastidor a bastidor, por delante del protector
function tapeItems(Q,ls,lit){if(!ls.tape)return;const t=ls.tape;const strip=(a,b,sag,brk)=>{const n=12,pts=[];for(let i=0;i<=n;i++){const k=i/n;const p=vM(a,b,k);p[1]-=sag*Math.sin(Math.PI*k);pts.push(p)}
    Q.push({p:[a,pts[6],b],c:[0,0,0],a:0,bias:.15,f:(g,K)=>{const L=lit(pts[6]);let seg=pts;if(brk!=null){const m=Math.round(brk*n);const A=pts.slice(0,m+1).map((p,i)=>i===m?p:p),B=pts.slice(m);
        const hang=(arr,from)=>arr.map((p,i)=>{const d=Math.abs(i-(from?0:arr.length-1))*.07;return [p[0],Math.max(.05,pts[from?m:m][1]-d*.9-t.fall*.0),p[2]]});seg=null;drawTape(g,K,hang(A,false).reverse().map(x=>x),L);drawTape(g,K,hang(B,true),L);return}
      drawTape(g,K,seg,L)}})};
  strip([SH.x0-.25,1.18,SH.gz-.08],[SH.x1+.25,1.18,SH.gz-.08],.06,t.broken?.45:null);strip([SH.x0-.25,.98,SH.gz-.1],[SH.x1+.25,1.02,SH.gz-.1],.05,t.broken?.52:null)}
function drawTape(g,K,pts,L){const s=pts.map(p=>K.P(...p));if(s.some(q=>!q))return;const w=Math.max(2,K.F*.035/s[0][2]);for(let i=0;i<s.length-1;i++){g.strokeStyle=i%2?rgbm([235,232,226],L):rgbm([200,30,30],L);g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(s[i][0],s[i][1]);g.lineTo(s[i+1][0],s[i+1][1]);g.stroke()}}
function shearItems(Q,ls,lit){const b=SH;
  // bastidores laterales (con tornillería) y el cuadro de mandos del derecho
  [[b.x0-.33,b.x0],[b.x1,b.x1+.33]].forEach(([x0,x1],k)=>{boxQ(Q,x0,x1,0,b.hy,b.hz0,b.hz1,BLUEG,{bias:.0,sideR:k?null:(g,K)=>{},front:(g,K)=>{const L=lit([(x0+x1)/2,1.2,b.hz0]);
    const P=[[x0,b.hy,b.hz0],[x1,b.hy,b.hz0],[x0,0,b.hz0],[x1,0,b.hz0]];texQuad(g,K,P,60,400,x=>{x.fillStyle=rgbm(BLUEG,L*.95);x.fillRect(0,0,60,400);x.fillStyle=rgbm([24,30,34],L);for(let i=0;i<6;i++){x.beginPath();x.arc(14,30+i*64,4,0,7);x.fill();x.beginPath();x.arc(46,30+i*64,4,0,7);x.fill()}
      x.fillStyle=rgbm(YEL,L);x.fillRect(0,388,60,12)},{L:1,fk:0,fc:[0,0,0]})}})});
  // cuadro de mandos (en la cara de fuera del bastidor derecho)
  boxQ(Q,b.x1+.33,b.x1+.45,1.05,1.5,.6,.95,[200,200,192],{bias:.03,sideR:(g,K)=>{const L=lit([b.x1+.45,1.3,.8]);const P=[[b.x1+.451,1.5,.95],[b.x1+.451,1.5,.6],[b.x1+.451,1.05,.95],[b.x1+.451,1.05,.6]];
    texQuad(g,K,P,70,90,x=>{x.fillStyle=rgbm([196,196,188],L);x.fillRect(0,0,70,90);x.fillStyle=rgbm([40,160,60],L*1.1);x.beginPath();x.arc(20,25,7,0,7);x.fill();x.fillStyle=rgbm([30,30,30],L);x.beginPath();x.arc(50,25,7,0,7);x.fill();
      x.fillStyle=rgbm([210,180,30],L);x.fillRect(28,48,30,30);x.fillStyle=rgbm([200,20,20],L*1.1);x.beginPath();x.arc(43,63,11,0,7);x.fill();
      if(ls.mode!=='ir'||1){x.fillStyle=ls.power?'rgba(120,255,140,.95)':'rgba(60,90,60,.8)';x.beginPath();x.arc(20,25,3,0,7);x.fill()}},{L:1,fk:0,fc:[0,0,0]})}});
  // la bancada (debajo de la mesa) y la mesa de delante
  boxQ(Q,b.x0,b.x1,0,b.ty-.05,b.tz0,b.tz1,[58,84,98],{bias:-.01,front:(g,K)=>{const L=lit([.3,.4,b.tz0]);const P=[[b.x0,b.ty-.05,b.tz0],[b.x1,b.ty-.05,b.tz0],[b.x0,0,b.tz0],[b.x1,0,b.tz0]];
    texQuad(g,K,P,580,160,x=>{x.fillStyle=rgbm([58,84,98],L*.92);x.fillRect(0,0,580,160);x.fillStyle=rgbm([200,200,190],L);x.fillRect(40,20,120,40);x.fillStyle=rgbm([60,60,60],L);x.font='700 13px Inter';x.textAlign='left';x.fillText('CIZALLA HIDRÁULICA',46,36);x.fillText('3000 × 6 mm · 1987',46,52);
      x.fillStyle=rgbm(YEL,L);x.fillRect(0,0,580,6);if(ls.frontBlood)frontBlood(x,580,160,ls,L)},{L:1,fk:0,fc:[0,0,0]})}});
  boxQ(Q,b.x0,b.x1,b.ty-.05,b.ty,b.tz0,b.bz0-.02,STEEL,{bias:.0,front:null});
  // la cuchilla de abajo (el canto de atrás de la mesa)
  boxQ(Q,b.x0,b.x1,b.ty-.06,b.ty+.005,b.bz0-.02,b.tz1,[200,204,206],{bias:.01});
  // el pisador (barra con cilindros) delante del carro
  boxQ(Q,b.x0,b.x1,1.52,1.66,.70,.78,BLUEG,{bias:.03});
  for(let i=0;i<7;i++){const x=lerp(b.x0+.18,b.x1-.18,i/6);cylItem(Q,x,.74,1.36,1.52,.035,.035,[60,60,62],{lit,bias:.035})}
  // el plato de atrás (patas) y el tope
  boxQ(Q,b.x0+.05,b.x1-.05,b.py-.05,b.py,b.pz0,b.pz1,[112,116,118],{bias:-.02});
  // las manchas del plato y de la mesa se pintan dentro de su cara (así quedan siempre debajo de lo que haya encima)
  quadW(Q,[[b.x0+.05,b.py+.001,b.pz0],[b.x1-.05,b.py+.001,b.pz0],[b.x1-.05,b.py+.001,b.pz1],[b.x0+.05,b.py+.001,b.pz1]],[123,128,130],{bias:-.018,f:(g,K)=>(ls.decals.plate||[]).forEach(fn=>fn(g,K))});
  quadW(Q,[[b.x0,b.ty+.006,b.tz0],[b.x1,b.ty+.006,b.tz0],[b.x1,b.ty+.006,b.tz1],[b.x0,b.ty+.006,b.tz1]],[0,0,0],{a:0,bias:.012,f:(g,K)=>(ls.decals.table||[]).forEach(fn=>fn(g,K))});
  [[b.x0+.15,b.pz1-.1],[b.x1-.15,b.pz1-.1]].forEach(([x,z])=>boxQ(Q,x-.04,x+.04,0,b.py-.05,z-.04,z+.04,DARK,{bias:-.03}));
  boxQ(Q,b.x0+.12,b.x1-.12,b.py,b.py+.1,1.93,1.98,[180,150,40],{bias:.01});
  // el carro y el protector
  ramItems(Q,ls,lit);guardItem(Q,ls,lit);pedalItem(Q,ls,lit);tapeItems(Q,ls,lit)}
// la sangre de la cara de delante de la bancada (textura 580×160: x ↔ SH.x0..x1, y ↔ .80..0)
function frontBlood(x,w,h,ls,L){ls.frontBlood.forEach(s=>{const px=(s.x-SH.x0)/(SH.x1-SH.x0)*w,py=(1-s.y/(SH.ty-.05))*h;x.fillStyle=rgbma(s.col,L,s.a);x.beginPath();x.ellipse(px,py,s.r*w/2.9,s.r*h/.8*1.2,0,0,7);x.fill();
  if(s.run>0){x.fillRect(px-2,py,4,s.run*h)}})}
// ---------- el resto de la nave ----------
function naveProps(Q,ls,lit){
  // chapas apiladas en un palé (atrás, a la izquierda)
  boxQ(Q,-3.2,-2.0,0,.14,3.4,4.4,[150,120,80],{bias:0});for(let i=0;i<9;i++)boxQ(Q,-3.18+hash(i)*.02,-2.02,.14+i*.035,.14+(i+1)*.035-.004,3.42,4.38,[150+hash(i*3)*30,156+hash(i*3)*30,160+hash(i*3)*30],{bias:.001*i});
  // plegadora al fondo
  boxQ(Q,2.9,5.1,0,2.0,2.5,3.2,[70,96,80],{bias:0});boxQ(Q,3.0,5.0,.9,1.0,2.2,2.5,STEEL,{bias:.01});boxQ(Q,2.9,3.2,0,2.4,2.4,3.3,[64,88,74],{bias:.01});boxQ(Q,4.8,5.1,0,2.4,2.4,3.3,[64,88,74],{bias:.01});
  // banco de trabajo con tornillo (delante a la derecha) y estanterías
  boxQ(Q,3.0,5.0,.86,.92,-3.0,-2.2,[110,84,58],{bias:.01});[[3.05,-2.95],[4.95,-2.95],[3.05,-2.25],[4.95,-2.25]].forEach(([x,z])=>boxQ(Q,x-.03,x+.03,0,.86,z-.03,z+.03,DARK,{bias:0}));
  boxQ(Q,3.3,3.5,.92,1.08,-2.5,-2.3,[60,70,80],{bias:.02});boxQ(Q,5.6,5.95,0,2.2,-4.2,-1.6,[130,70,40],{bias:0});
  for(let k=0;k<4;k++)boxQ(Q,5.55,5.95,.3+k*.5,.34+k*.5,-4.2,-1.6,[150,90,50],{bias:.01});
  // bidón azul y la carretilla de botellas
  cylItem(Q,4.3,1.1,0,.9,.29,.29,[40,70,150],{lit,bias:.02,topCol:[30,52,110]});cylItem(Q,4.8,.5,0,1.5,.11,.11,[60,110,70],{lit,bias:.02});cylItem(Q,5.05,.6,0,1.5,.11,.11,[160,40,40],{lit,bias:.02});
  // extintor en la pared del fondo
  cylItem(Q,NX1-.18,-.6,.9,1.45,.09,.09,[200,30,30],{lit,bias:.03})}
function naveShell(Q,QB,ls,env,lit){const mo=ls.mode;
  const fA=floorAlb(),fl=bakedWall('fl16',fA,(i,j)=>[NX0+i/FPX,0,NZ1-j/FPX],env);
  QB.push({p:[[NX0,0,NZ1],[NX1,0,NZ1],[NX1,0,NZ0],[NX0,0,NZ0]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>texQuad(g,K,[[NX0,0,NZ1],[NX1,0,NZ1],[NX0,0,NZ0],[NX1,0,NZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const pA=patchAlb(),pl=bakedWall('pa16',pA,(i,j)=>[PATCH.x0+i/PPX,0,PATCH.z1-j/PPX],env);const PP=[[PATCH.x0,0,PATCH.z1],[PATCH.x1,0,PATCH.z1],[PATCH.x0,0,PATCH.z0],[PATCH.x1,0,PATCH.z0]];
  QB.push({p:[PP[0],PP[1],PP[3],PP[2]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,PP,pA.width,pA.height,x=>x.drawImage(pl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('w16x',wallAlb16('w16x',NZ1-NZ0,NC,{fn:(x,pw,ph)=>{// el portón corredero y un reloj
      const X=z=>(NZ1-z)*WPX,Y=y=>(NC-y)*WPX;x.fillStyle='rgb(150,156,150)';x.fillRect(X(2.6),Y(4.0),X(-1.4)-X(2.6),Y(0)-Y(4.0));x.strokeStyle='rgba(40,44,40,.5)';x.lineWidth=3;for(let z=-1.4;z<2.6;z+=.25){x.beginPath();x.moveTo(X(z),Y(4.0));x.lineTo(X(z),Y(0));x.stroke()}
      x.fillStyle='rgb(206,172,36)';x.fillRect(X(2.6),Y(4.08),X(-1.4)-X(2.6),12);
      x.fillStyle='rgb(240,240,236)';x.beginPath();x.arc(X(-2.6),Y(3.3),.22*WPX,0,7);x.fill();x.strokeStyle='rgb(30,30,30)';x.lineWidth=4;x.stroke()}}),(i,j)=>[NX1,NC-j/WPX,NZ1-i/WPX],[[NX1,NC,NZ1],[NX1,NC,NZ0],[NX1,0,NZ1],[NX1,0,NZ0]]);
  wall('w16z1',wallAlb16('w16z1',NX1-NX0,NC),(i,j)=>[NX0+i/WPX,NC-j/WPX,NZ1],[[NX0,NC,NZ1],[NX1,NC,NZ1],[NX0,0,NZ1],[NX1,0,NZ1]]);
  wall('w16z0',wallAlb16('w16z0',NX1-NX0,NC,{fn:(x,pw,ph)=>{// la puerta de la oficina y su ventana
      const X=xx=>(NX1-xx)*WPX,Y=y=>(NC-y)*WPX;x.fillStyle='rgb(176,180,170)';x.fillRect(X(-2.0),Y(3.0),X(-5.0)-X(-2.0),Y(0)-Y(3.0));x.fillStyle='rgb(90,110,140)';x.fillRect(X(-2.4),Y(2.6),X(-3.6)-X(-2.4),Y(1.4)-Y(2.6));
      x.fillStyle='rgb(120,100,80)';x.fillRect(X(-4.0),Y(2.1),X(-4.9)-X(-4.0),Y(0)-Y(2.1));x.fillStyle='rgb(40,40,40)';x.fillRect(X(-4.1)-10,Y(1.0),8,20)}}),(i,j)=>[NX1-i/WPX,NC-j/WPX,NZ0],[[NX1,NC,NZ0],[NX0,NC,NZ0],[NX1,0,NZ0],[NX0,0,NZ0]])}
// ================== LA GENTE, EL ACCIDENTE Y LA SANGRE ==================
const INI={s:1,skin:[214,170,140],top:[42,68,132],pants:[42,68,132],shoe:[34,30,28],hair:'#1a1410',sleeve:'long',kind:'civ',hairF:.04,hairU:.06,hairR:.98};
const AIT={s:.98,skin:[206,162,132],top:[72,90,62],pants:[46,56,80],shoe:[38,34,30],hair:'#3a2a1e',sleeve:'long',kind:'civ',hairF:.035,hairU:.055,hairR:.99};
const MAI={s:.93,skin:[220,180,152],top:[156,42,46],pants:[40,40,50],shoe:[30,28,28],hair:'#2a1c14',sleeve:'long',kind:'civ',bun:1,hairF:.05,hairU:.05,hairR:1.0};
// la cabeza no se dibuja si el cuerpo no la tiene
skHead=(orig=>function(g,K,J,cfg,lt,o){if(o&&o.noHead)return;return orig(g,K,J,cfg,lt,o)})(skHead);
// ---------- poses: mezcla de parámetros (números, vectores y listas de vectores) ----------
function pmix(A,B,k){if(k<=0)return A;if(k>=1)return B;const o={};new Set([...Object.keys(A),...Object.keys(B)]).forEach(q=>{const a=A[q],b=B[q];
  if(a==null||b==null){o[q]=k<.5?a:b;return}if(typeof a==='number'){o[q]=lerp(a,b,k);return}
  if(Array.isArray(a)&&typeof a[0]==='number'){o[q]=vM(a,b,k);return}if(Array.isArray(a)){o[q]=a.map((x,i)=>x&&b[i]?vM(x,b[i],k):(k<.5?x:b[i]));return}o[q]=k<.5?a:b});return o}
function kf(list,t){if(t<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(t<t1)return pmix(a,b,ease((t-t0)/(t1-t0)))}return list[list.length-1][1]}
function toP(P){const p=Object.assign({},P);p.frame=frRot(skFrame(P.yaw||0,P.pitch||0,0),P.side||0,0,0);return p}
const off=(P,dx)=>{const o=Object.assign({},P);o.x=(P.x||0)+dx;['hands','feet'].forEach(q=>{if(P[q])o[q]=P[q].map(v=>v?[v[0]+dx,v[1],v[2]]:v)});return o};
// ---------- Íñigo en la cizalla (x = .35); Aitor repite lo mismo (x = .20) ----------
const PEDAL_TOP=p=>.15-.05*p;
const P_STAND={x:.35,z:.28,py:.95,yaw:0,pitch:.28,hp:.35,hy:0,hands:[[.08,.875,.62],[.62,.875,.62]],feet:[[.22,.075,.12],[.47,.075,.14]]};
const P_LOOK=Object.assign({},P_STAND,{pitch:.35,hp:.55,hy:.15});
const P_LEAN={x:.35,z:.44,py:.95,yaw:0,pitch:1.42,hp:.4,hy:0,hands:[[.03,.875,.78],[.67,.875,.78]],feet:[[.20,.075,.10],[.47,.075,.12]]};
const P_LEANF=Object.assign({},P_LEAN,{feet:[[.20,.075,.10],[PEDAL.x,PEDAL_TOP(0)+.075,PEDAL.z-.05]]});
const P_LEANP=Object.assign({},P_LEAN,{feet:[[.20,.075,.10],[PEDAL.x,PEDAL_TOP(1)+.075,PEDAL.z-.05]]});
const P_SLID={x:.35,z:.17,py:.80,yaw:0,pitch:1.22,hp:.3,hy:0,hands:[[.05,.875,.58],[.66,.875,.57]],feet:[[.21,.075,-.22],[.49,.075,-.18]]};
const P_KNEEL=Object.assign(kneelP(.35,-.22,0,{pitch:.95}),{hp:.25,hy:0,hands:[[.12,.5,.3],[.6,.42,.28]],side:0});
const P_DOWN={x:.35,z:-.40,py:.13,yaw:0,pitch:1.57,side:.35,hp:.05,hy:0,feet:[[.22,.07,-1.27],[.52,.07,-1.2]],toe:[[0,-1,-.3],[0,-1,-.3]],knee:[[0,-1,.2],[0,-1,.2]],hands:[[-.06,.06,.0],[.8,.05,-.22]],elb:[[-1,0,0],[1,0,0]]};
// el protector: dónde están las manos que lo levantan (ángulo a)
const guardEdge=(a,x)=>[x,SH.gy-SH.gl*Math.cos(a)-.02,SH.gz-SH.gl*Math.sin(a)-.02];
// la cuchilla: E (altura del filo) para un corte en tc (segundos)
function ramE(t,tc){if(t<tc-.12)return SH.E0;if(t<tc)return lerp(SH.E0,SH.E1,Math.pow((t-tc+.12)/.12,2));if(t<tc+.18)return SH.E1;return lerp(SH.E1,SH.E0,ez(t,tc+.18,tc+1.1))}
function pressAt(t,tc){return t<tc-.3?0:t<tc-.2?ez(t,tc-.3,tc-.2):t<tc+.6?1:1-ez(t,tc+.6,tc+.9)}
// el cuerpo después del corte (tau = segundos desde el corte), desplazado dx en x
function bodyP(tau,dx=0){let P;
  if(tau<B_JERK[1]){P=Object.assign({},P_LEANP);const d=Math.exp(-tau*1.4);P.hunch=.22*Math.sin(tau*23)*d;P.py=P_LEAN.py+.025*Math.sin(tau*17)*d;
    P.hands=P_LEAN.hands.map((h,j)=>[h[0]+(j?.06:-.06)*Math.sin(tau*7+j)*d,h[1]+.14*Math.abs(Math.sin(tau*(8.5+j*1.7)))*d,h[2]-.05*Math.abs(Math.sin(tau*5+j))*d]);
    P.feet=[P_LEAN.feet[0],[PEDAL.x,PEDAL_TOP(pressAt(CT+tau,CT))+.075+.04*Math.abs(Math.sin(tau*11))*d,PEDAL.z-.05]];
    if(tau>B_JERK[1]-.5)P=pmix(P,P_SLID,0)}
  else if(tau<B_SLIDE[1])P=pmix(Object.assign({},P_LEANP,{feet:[P_LEAN.feet[0],[PEDAL.x,PEDAL_TOP(0)+.075,PEDAL.z-.05]]}),P_SLID,ez(tau,B_SLIDE[0],B_SLIDE[1]));
  else if(tau<B_KNEEL[1])P=pmix(P_SLID,P_KNEEL,ez(tau,B_KNEEL[0],B_KNEEL[1]));
  else{P=pmix(P_KNEEL,P_DOWN,clamp((tau-B_DOWN[0])/(B_DOWN[1]-B_DOWN[0]))**1.6);
    // espasmos de las piernas y de una mano
    if(tau>B_DOWN[1]){const d=Math.exp(-(tau-B_DOWN[1])/3.5),q=Math.max(0,Math.sin(tau*13))*Math.max(0,Math.sin(tau*2.3+1));P=Object.assign({},P);
      P.feet=P_DOWN.feet.map((f,j)=>[f[0]+(j?.03:-.02)*q*d,f[1]+(j?.06:.03)*q*d,f[2]+.03*q*d]);P.hands=[P_DOWN.hands[0],[P_DOWN.hands[1][0],P_DOWN.hands[1][1]+.05*Math.max(0,Math.sin(tau*9))*d,P_DOWN.hands[1][2]+.04*Math.sin(tau*3)*d]]}}
  return dx?off(P,dx):P}
// las articulaciones del cuerpo y el muñón (cacheadas cada 1/120 s)
const BJC={};
function bodyJ(tau,dx=0){const key=dx+':'+Math.round(tau*120);if(BJC[key])return BJC[key];const P=toP(bodyP(tau,dx)),J=skJoints(P,INI);const cut=vM(J.nb,J.nt,.41);const r={J,cut,dir:J.up.U,P};BJC[key]=r;return r}
// ---------- la cabeza cortada ----------
const HEAD_F1=vN([-.5,.75,-.35]),HEAD_U1=(()=>{const u=[.75,.25,.6],F=HEAD_F1;return vN(vS(u,vK(F,vD(u,F))))})();
function headAt(tau,dx=0,dz=0){const J0=bodyJ(0,dx).J;const c0=J0.head,F0=J0.hf.F,U0=J0.hf.U;const Fm=vN([-.8,-.2,.55]),Um=vN([.1,.5,.86]);
  const c1=[.30+dx,SH.py+.095,1.70+dz];
  if(tau<=0)return {c:c0,F:F0,U:U0};
  if(tau<.2){const k=tau/.2;return {c:[c0[0],c0[1]-(c0[1]-(SH.py+.1))*k*k,c0[2]+.04*k],F:vN(vM(F0,Fm,k*.4)),U:vN(vM(U0,Um,k*.4))}}
  const k=ez(tau,.2,.95),b=Math.abs(Math.sin(seg01(tau,.2,.7)*Math.PI*2))*.04*(1-seg01(tau,.2,.7));
  const cA=[c0[0],SH.py+.1,c0[2]+.04];const c=vM(cA,c1,k);c[1]+=b;
  let F,U;if(k<.5){F=vN(vM(vN(vM(F0,Fm,.4)),Fm,k*2));U=vN(vM(vN(vM(U0,Um,.4)),Um,k*2))}else{F=vN(vM(Fm,HEAD_F1,k*2-1));U=vN(vM(Um,HEAD_U1,k*2-1))}
  return {c,F,U}}
// dibuja la cabeza: o = {lid 0..1, look:[x,y,z], mouth 0..1, pale 0..1, blood 0..1, dead 0..1, ir, glow}
function cutHead(g,K,Hd,cfg,lt,o={}){const fr=frUF(Hd.U,Hd.F),{R,U,F}=fr,c=Hd.c,q=K.P(...c);if(!q)return;const sc=K.F/q[2],r=.1*sc;
  const pale=o.pale??.5,sk0=cfg.skin.map((v,i)=>lerp(v,[196,186,180][i],pale)),sk=m=>rgbm(sk0,m*lt);
  const cam=K.c,toC=vN([cam.x-c[0],cam.y-c[1],cam.z-c[2]]),fv=vD(F,toC),rv=vD(R,toC),uv=vD(U,toC);
  const P3=(f,u,rr)=>K.P(...vC(c,F,f,U,u,R,rr));const up=P3(0,.1,0),ang=up?Math.atan2(up[0]-q[0],-(up[1]-q[1])):0;
  // el trozo de cuello y el corte
  const n0=vC(c,U,-.06,F,-.012),n1=vC(c,U,-.126,F,-.012),a=K.P(...n0),b=K.P(...n1);
  const cutFace=()=>{if(-uv<=0)return;const pts=[];for(let i=0;i<16;i++){const t=i/16*Math.PI*2;const p=K.P(...vC(n1,R,Math.cos(t)*.047,F,Math.sin(t)*.043));if(!p)return;pts.push(p)}
    g.fillStyle=rgbm([118,14,14],lt);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const in1=K.P(...vC(n1,F,.022)),sp=K.P(...vC(n1,F,-.022));if(in1){g.fillStyle=rgbm([20,4,4],lt);g.beginPath();g.ellipse(in1[0],in1[1],r*.09,r*.06,ang,0,7);g.fill()}
    if(sp){g.fillStyle=rgbm([226,214,196],lt);g.beginPath();g.ellipse(sp[0],sp[1],r*.11,r*.09,ang,0,7);g.fill();g.fillStyle=rgbm([140,40,40],lt);g.beginPath();g.arc(sp[0],sp[1],r*.04,0,7);g.fill()}
    g.strokeStyle=rgbm([190,40,36],lt);g.lineWidth=Math.max(1,r*.05);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()};
  if(a&&b){if(-uv>0&&vD(vS(n1,n0),toC)>0){}capS(g,a,b,Math.max(1,.046*sc),Math.max(1,.048*sc),sk0,lt*.9,[0,-.25])}
  cutFace();
  // la mandíbula y el cráneo
  const jw=P3(.035,-.06,0);if(jw){g.fillStyle=sk(.62);g.beginPath();g.ellipse(jw[0],jw[1],r*.62,r*.62,0,0,7);g.fill()}
  g.save();g.translate(q[0],q[1]);g.rotate(ang);const gr=g.createRadialGradient(-r*.25,-r*.35,r*.1,0,0,r*1.15);gr.addColorStop(0,sk(1.05));gr.addColorStop(.7,sk(.82));gr.addColorStop(1,sk(.55));g.fillStyle=gr;g.beginPath();g.ellipse(0,0,r*.86,r*1.04,0,0,7);g.fill();g.restore();
  [-1,1].forEach(sd=>{if(sd*rv<-.25)return;const e=P3(-.005,-.005,sd*.083);if(!e)return;g.fillStyle=sk(.7);g.beginPath();g.ellipse(e[0],e[1],r*.16*Math.max(.35,Math.abs(fv)+.2),r*.27,ang,0,7);g.fill()});
  if(cfg.hair){const bk=clamp(.15-fv*1.3),hc=K.P(...vC(c,F,-(cfg.hairF??.045)*bk,U,lerp(.098,(cfg.hairU??.055),bk)));if(hc){g.save();g.save();g.beginPath();g.translate(q[0],q[1]);g.rotate(ang);g.ellipse(0,0,r*.9,r*1.08,0,0,7);g.restore();g.clip();
    g.fillStyle=cfg.hair;g.beginPath();g.arc(hc[0],hc[1],r*lerp(.8,(cfg.hairR??1.02),bk),0,7);g.fill();g.restore()}}
  // la cara
  if(fv>.02){const al=clamp((fv-.02)/.3);g.save();g.globalAlpha=al;const fx=Math.max(.3,fv);
    [-1,1].forEach(sd=>{const e=P3(.082,.012,sd*.036);if(!e)return;
      const so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.3);so.addColorStop(0,`rgba(40,10,10,${.45+.2*pale})`);so.addColorStop(1,'rgba(40,10,10,0)');g.fillStyle=so;g.beginPath();g.arc(e[0],e[1],r*.3,0,7);g.fill();
      const lid=clamp(o.lid??0),ew=r*.17,eh=r*.105;g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1);
      if(lid>.04){g.save();g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.quadraticCurveTo(0,eh*1.1*Math.min(1,lid*1.4),-ew,0);g.closePath();g.clip();
        g.fillStyle=o.ir?'rgb(210,210,210)':rgbm([236,222,210],lt);g.fillRect(-ew,-eh*2,ew*2,eh*4);
        if(!o.ir){g.strokeStyle=rgbma([200,40,40],lt,.55);g.lineWidth=Math.max(.6,r*.012);for(let k=0;k<4;k++){g.beginPath();g.moveTo(-ew*(k%2?1:-1),(k-1.5)*eh*.3);g.lineTo(-ew*(k%2?1:-1)*.4,(k-1.5)*eh*.12);g.stroke()}}
        // iris y pupila (miran hacia o.look)
        let ox=0,oy=0;if(o.look){const ep=vC(c,F,.082,U,.012,R,sd*.036),d=vN(vS(o.look,ep));ox=clamp(vD(d,R)*1.3,-.8,.8)*ew*.45/fx;oy=-clamp(vD(d,U)*1.3,-.8,.8)*eh*.5}
        const ir2=r*.065,pu=r*lerp(.024,.042,o.dead||0);g.fillStyle=o.ir?'rgb(120,120,120)':rgbm([92,62,40],lt);g.beginPath();g.arc(ox,oy,ir2,0,7);g.fill();g.fillStyle='rgb(8,6,6)';g.beginPath();g.arc(ox,oy,pu,0,7);g.fill();
        if(o.glow){g.restore();glowAt(g,e[0]+ox*fx,e[1]+oy,Math.max(6,r*.5),[255,255,255],.85*o.glow);glowAt(g,e[0]+ox*fx,e[1]+oy,Math.max(3,r*.22),[255,255,255],o.glow);g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1)}
        else{g.fillStyle=`rgba(255,255,255,${.85*(1-(o.dead||0)*.7)})`;g.beginPath();g.arc(ox-ir2*.35,oy-ir2*.4,Math.max(.6,r*.016),0,7);g.fill()}
        g.restore();
        g.strokeStyle=rgbm([40,22,18],lt);g.lineWidth=Math.max(.8,r*.03);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.stroke()}
      else{g.strokeStyle=rgbm([60,34,28],lt);g.lineWidth=Math.max(.8,r*.03);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,eh*.5,ew,0);g.stroke();g.strokeStyle=rgbm([40,22,18],lt);g.lineWidth=Math.max(.6,r*.018);for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*ew*.25,eh*.3);g.lineTo(k*ew*.28,eh*.6);g.stroke()}}
      g.restore()});
    // cejas
    [-1,1].forEach(sd=>{const b0=P3(.088,.045,sd*.018),b1=P3(.082,.05,sd*.056);if(b0&&b1){g.strokeStyle=cfg.hair||'rgba(40,30,25,.8)';g.lineWidth=Math.max(1,r*.07);g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}});
    // nariz
    const na=P3(.096,0,0),nb=P3(.118,-.035,0);if(na&&nb){g.strokeStyle=sk(.55);g.lineWidth=Math.max(1,r*.12);g.lineCap='round';g.beginPath();g.moveTo(na[0],na[1]);g.lineTo(nb[0],nb[1]);g.stroke();g.strokeStyle=sk(1.0);g.lineWidth=Math.max(.7,r*.05);g.beginPath();g.moveTo(na[0],na[1]);g.lineTo(nb[0],nb[1]);g.stroke()}
    // boca y labios
    const m=P3(.09,-.06,0);if(m){const mo=clamp(o.mouth||0);g.save();g.translate(m[0],m[1]);g.rotate(ang);g.scale(fx,1);
      g.fillStyle=rgbm([150,70,70],lt*(1-pale*.4));g.beginPath();g.ellipse(0,r*.035*mo,r*.18,r*(.045+.13*mo),0,0,7);g.fill();
      if(mo>.05){g.fillStyle='rgb(14,4,4)';g.beginPath();g.ellipse(0,r*.04*mo,r*.13,r*.11*mo,0,0,7);g.fill();g.fillStyle=rgbm([220,210,190],lt);g.fillRect(-r*.08,-r*.035*mo+r*.0,r*.16,r*.03*mo)}
      else{g.strokeStyle='rgba(50,16,16,.85)';g.lineWidth=Math.max(1,r*.035);g.beginPath();g.moveTo(-r*.17,0);g.quadraticCurveTo(0,r*.03,r*.17,0);g.stroke()}g.restore()}
    // sangre en la cara: salpicaduras y un hilo por la boca y la nariz
    if((o.blood||0)>0){const bl=o.blood;g.fillStyle=o.ir?`rgba(30,30,30,${.8*bl})`:rgbma([120,8,8],lt,.9*bl);
      [[.07,-.03,.06,.006],[.06,.06,-.05,.005],[.04,-.08,.04,.007],[.085,.0,.07,.004],[.05,.08,.03,.005],[.08,-.04,-.06,.006],[.075,.03,.045,.003],[.09,-.02,-.03,.003]].forEach(([f,u,rr,s])=>{const p=P3(f,u,rr);if(p){g.beginPath();g.arc(p[0],p[1],Math.max(.8,s*sc),0,7);g.fill()}});
      // regueros finos que bajan por la cara hacia el corte
      g.strokeStyle=g.fillStyle;g.lineCap='round';[[[.08,.05,.05],[.06,-.02,.07],[.03,-.07,.075]],[[.09,.03,-.04],[.08,-.03,-.06],[.05,-.08,-.065]],[[.06,.08,.0],[.07,.0,.02]]].forEach((L3,i)=>{const pts=L3.map(([f,u,rr])=>P3(f,u,rr));if(pts.some(v=>!v))return;g.lineWidth=Math.max(.8,r*(.035-.008*i));g.beginPath();pts.forEach((v,j)=>j?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.stroke()});
      const m0=P3(.095,-.07,.02),m1=P3(.07,-.13,.03);if(m0&&m1){g.strokeStyle=g.fillStyle;g.lineWidth=Math.max(1,r*.06);g.beginPath();g.moveTo(m0[0],m0[1]);g.lineTo(m1[0],m1[1]);g.stroke()}
      const s0=P3(.11,-.04,.01),s1=P3(.1,-.07,.012);if(s0&&s1){g.lineWidth=Math.max(1,r*.04);g.beginPath();g.moveTo(s0[0],s0[1]);g.lineTo(s1[0],s1[1]);g.stroke()}}
    g.restore()}
  // sangre en el pelo y el cuello
  if((o.blood||0)>0&&a&&b){g.fillStyle=o.ir?`rgba(30,30,30,${.85*o.blood})`:rgbma([110,6,6],lt,.9*o.blood);g.beginPath();g.ellipse(b[0],b[1],r*.55,r*.3,ang,0,7);g.fill()}}
// el muñón del cuerpo (disco rojo con la tráquea y el hueso)
function stumpDraw(g,K,J,cut,lt,o={}){const ax=J.up.U,toC=vN([K.c.x-cut[0],K.c.y-cut[1],K.c.z-cut[2]]);if(vD(ax,toC)<=0)return;const R=J.up.R,F=J.up.F;const q=K.P(...cut);if(!q)return;const sc=K.F/q[2];
  const pts=[];for(let i=0;i<16;i++){const t=i/16*Math.PI*2,p=K.P(...vC(cut,R,Math.cos(t)*.05,F,Math.sin(t)*.046));if(!p)return;pts.push(p)}
  g.fillStyle=o.ir?'rgb(40,40,40)':rgbm([125,12,12],lt);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const tr=K.P(...vC(cut,F,.024)),sp=K.P(...vC(cut,F,-.024));if(tr){g.fillStyle='rgb(18,3,3)';g.beginPath();g.arc(tr[0],tr[1],sc*.011,0,7);g.fill()}
  if(sp){g.fillStyle=o.ir?'rgb(170,170,170)':rgbm([228,216,200],lt);g.beginPath();g.arc(sp[0],sp[1],sc*.012,0,7);g.fill();g.fillStyle=rgbm([140,30,30],lt);g.beginPath();g.arc(sp[0],sp[1],sc*.005,0,7);g.fill()}
  if(o.wet){const gl=K.P(...vC(cut,R,-.015,F,.015));if(gl)glowAt(g,gl[0],gl[1],sc*.02,[255,200,200],.25)}}
// una figura (con o sin cabeza) como elemento del mundo
function figItem16(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{skDraw(g,K,J,cfg,o);if(o.post)o.post(g,K,J)}}}
// ---------- la sangre ----------
const G9=[0,-9.8,0];
function surfY(x,z){if(x>SH.x0+.05&&x<SH.x1-.05&&z>SH.pz0&&z<SH.pz1)return SH.py;if(x>SH.x0&&x<SH.x1&&z>SH.tz0&&z<SH.tz1)return SH.ty+.005;if(x>SH.x0+.03&&x<SH.x1-.03&&z>SH.tz1&&z<SH.pz0)return SH.ty-.06;return 0}
function surfOf(x,z,y){if(y>SH.py-.01&&y<SH.py+.01&&z>=SH.pz0)return 'plate';if(y>SH.ty-.1)return 'table';return 'floor'}
// las partículas del chorro (deterministas, cacheadas por suceso)
const SPC={};
function sprayList(ev){if(SPC[ev.key])return SPC[ev.key];const out=[];let acc=0,n=0;const dt=1/240;
  for(let tau=.1;tau<8;tau+=dt){const pul=Math.pow(.5+.5*Math.sin(2*Math.PI*1.55*tau-Math.PI/2),3),dec=Math.exp(-tau/2.4),Ip=pul*dec+.12*Math.exp(-tau/1.5);acc+=(230*Ip+10*Math.exp(-tau/4))*dt;
    while(acc>=1){acc-=1;n++;const h1=hash(n*1.37+ev.seed),h2=hash(n*2.71+ev.seed),h3=hash(n*3.17+ev.seed),h4=hash(n*5.3+ev.seed);
      const B=bodyJ(tau,ev.dx),d0=vN(vA(B.dir,[0,.12+Ip*.2,0])),R=B.J.up.R,F=B.J.up.F;const sp=(.55+3.4*Ip)*(.75+.5*h1),cone=.12+.25*(1-Ip);
      const dir=vN(vC(d0,R,(h2-.5)*cone*2,F,(h3-.5)*cone*2));const p0=vC(B.cut,R,(h4-.5)*.03,F,(hash(n*7.7)-.5)*.03);let v=vK(dir,sp);
      // trayectoria hasta chocar con algo (las superficies de la máquina, la cara de delante de la bancada o el suelo)
      let p=p0.slice(),hit=null,th=0;for(let t=.006;t<1.6;t+=.006){const q=[p0[0]+v[0]*t,p0[1]+v[1]*t+.5*G9[1]*t*t,p0[2]+v[2]*t];
        if(v[2]>0&&p[2]<SH.tz0&&q[2]>=SH.tz0&&q[1]<SH.ty-.05&&q[0]>SH.x0&&q[0]<SH.x1){hit={p:[q[0],q[1],SH.tz0-.003],kind:'front'};th=t;break}
        if(v[2]>0&&p[2]<SH.bz0&&q[2]>=SH.bz0&&q[1]>ev.E(tau+t)&&q[1]<ev.E(tau+t)+.34&&q[0]>SH.x0&&q[0]<SH.x1){hit={p:[q[0],q[1],SH.bz0],kind:'blade'};th=t;break}
        const sy=surfY(q[0],q[2]);if(q[1]<=sy&&p[1]>sy-.02){hit={p:[q[0],sy,q[2]],kind:surfOf(q[0],q[2],sy)};th=t;break}p=q}
      if(!hit)continue;const vh=[v[0],v[1]+G9[1]*th,v[2]],spd=vL(vh);out.push({tb:tau,p0,v,th,hit,ang:Math.atan2(vh[2],vh[0]),str:1+clamp(spd*.35,0,2.2),sz:.0028+.0065*h2*h2+.0016*spd})}}
  SPC[ev.key]=out;return out}
// las gotas que caen del filo de la cuchilla cuando sube
function bladeDrips(ev,tau){const out=[];for(let i=0;i<26;i++){const t0=.35+i*.33+hash(i*3.1+ev.seed)*.25;if(tau<t0)break;const x=ev.cx-.12+hash(i*7.7+ev.seed)*.26,E=ev.E(t0),fall=Math.sqrt(2*Math.max(.01,E-SH.ty)/9.8),age=tau-t0;
  out.push({x,y:age<fall?E-4.9*age*age:SH.ty,z:SH.bz0-.005,landed:age>=fall,age})}return out}
// los charcos (centro, radio, forma) para un suceso en tau
function poolsAt(ev,tau){const P=[],dx=ev.dx,hz=ev.hz||0;if(tau<=0)return P;
  // en la mesa (lo que cae del muñón antes de resbalar) y el reguero que deja al resbalar
  P.push({s:'table',c:[.35+dx,SH.ty+.006,.86],r:.2*Math.sqrt(seg01(tau,.15,2.6)),seed:ev.seed+1,sx:1.4});
  if(tau>B_SLIDE[0])P.push({s:'table',smear:1,x:.35+dx,z0:SH.tz1-.02,z1:lerp(SH.tz1-.02,SH.tz0+.01,ez(tau,B_SLIDE[0],B_SLIDE[1])),w:.13,seed:ev.seed+2});
  // el hilo que cae por el canto de la mesa y su charco
  if(tau>2.4)P.push({s:'floor',c:[.36+dx,.004,SH.tz0-.12],r:.3*Math.sqrt(seg01(tau,2.4,9)),seed:ev.seed+3,sx:1.6});
  // el charco grande del cuello (en el suelo, cuando ya está caído)
  if(tau>B_DOWN[0]+.2){const B=bodyJ(Math.min(tau,12),dx);P.push({s:'floor',c:[B.cut[0],.004,B.cut[2]+.1],r:.72*Math.sqrt(seg01(tau,B_DOWN[0]+.2,16)),seed:ev.seed+4,sx:1.35})}
  // debajo de la cabeza, en el plato, y el rastro de cuando rodó
  if(tau>.25){P.push({s:'plate',smear:1,x:.34+dx,z0:SH.pz0+.08,z1:lerp(SH.pz0+.08,1.68+hz,ez(tau,.25,.95)),w:.06,seed:ev.seed+5});P.push({s:'plate',c:[.30+dx,SH.py+.004,1.65+hz],r:.2*Math.sqrt(seg01(tau,.6,10)),seed:ev.seed+6,sx:1.2})}
  return P}
const bloodCol=(age,ir)=>ir?[34,34,34]:age<20?vM([128,10,12],[92,6,8],age/20):age<3600?vM([92,6,8],[66,8,8],clamp((age-20)/600)):[62,20,16];
function poolDraw(g,K,pl,lit,age,ir,dry){const L=lit(pl.c||[pl.x,0,pl.z0]),col=bloodCol(age,ir),y=pl.s==='plate'?SH.py+.004:pl.s==='table'?SH.ty+.007:.004;
  if(pl.smear){const pts=[];const n=10;for(let i=0;i<=n;i++){const z=lerp(pl.z0,pl.z1,i/n);pts.push([pl.x+(hash(pl.seed+i)-.5)*.03,z])}
    if(Math.abs(pl.z1-pl.z0)<.01)return;ribbonY(g,K,pts,i=>pl.w*(.6+.5*hash(pl.seed+i*2.3)),rgbma(col,L,dry?.75:.92),y);
    for(let k=0;k<5;k++){const xx=pl.x+(k-2)*pl.w*.35;ribbonY(g,K,pts.map(p=>[xx+(p[0]-pl.x)*.2,p[1]]),()=>.006,rgbma(col.map(v=>v*.7),L,.7),y+.001)}return}
  if(pl.r<.005)return;const blobY=(cx,cz,r,seed,c2,n=20,sx=1)=>{const pts=[],f1=hash(seed)*6.28,f2=hash(seed+.5)*6.28,f3=hash(seed+.9)*6.28,f4=hash(seed+1.3)*6.28;n=Math.max(28,n*2);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(1+.13*Math.sin(2*a+f1)+.09*Math.sin(3*a+f2)+.05*Math.sin(5*a+f3)+.03*Math.sin(8*a+f4));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}polySY(g,K,pts,c2,y)};
  const c=pl.c,r=pl.r;blobY(c[0],c[2],r,pl.seed,rgbma(col.map(v=>v*.62),L,.96),24,pl.sx);blobY(c[0]+r*.25,c[2]-r*.2,r*.7,pl.seed+5,rgbma(col.map(v=>v*.62),L,.96),18,pl.sx);
  blobY(c[0],c[2],r*.86,pl.seed+9,rgbma(col,L,.96),22,pl.sx);blobY(c[0]+r*.1,c[2]+r*.05,r*.55,pl.seed+13,rgbma(col.map(v=>v*.82),L,.9),16,pl.sx);
  // brillo húmedo (reflejo del fluorescente) y gotitas alrededor
  if(!dry){blobY(c[0]-r*.22,c[2]+r*.18,r*.3,pl.seed+3,rgbma(ir?[200,200,200]:[255,190,190],L,ir?.12:.2),14,pl.sx*1.6);blobY(c[0]-r*.28,c[2]+r*.22,r*.12,pl.seed+4,rgbma([255,235,235],L,.28),10,pl.sx*1.8)}
  for(let i=0;i<10;i++){const a=hash(pl.seed+i*2.9)*6.28,d=r*(1.05+hash(pl.seed+i*4.1)*.35),rr=r*(.03+hash(pl.seed+i*1.3)*.05);blobY(c[0]+Math.cos(a)*d*pl.sx,c[2]+Math.sin(a)*d,rr,pl.seed+i*7,rgbma(col.map(v=>v*.8),L,.92),8,1)}}
function polySY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;const n=s.length,m=i=>{const A=s[i%n],B=s[(i+1)%n];return[(A[0]+B[0])/2,(A[1]+B[1])/2]};g.fillStyle=col;g.beginPath();let q=m(n-1);g.moveTo(q[0],q[1]);for(let i=0;i<n;i++){q=m(i);g.quadraticCurveTo(s[i][0],s[i][1],q[0],q[1])}g.closePath();g.fill()}
function polyY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function ribbonY(g,K,pts,wf,col,y){if(pts.length<2)return;const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,w=wf(i);L.push([p[0]-dz/l*w,p[1]+dx/l*w]);R.push([p[0]+dz/l*w,p[1]-dx/l*w])});polyY(g,K,[...L,...R.reverse()],col,y)}
// las salpicaduras (manchas alargadas) de las partículas que ya han caído
function splatDraw(g,K,s,lit,age,ir){const p=s.hit.p,L=lit(p),col=bloodCol(age,ir);
  if(s.hit.kind==='front'||s.hit.kind==='blade'){const q=K.P(...p);if(!q)return;const sc=K.F/q[2];g.fillStyle=rgbma(col,L,.9);g.beginPath();g.ellipse(q[0],q[1],Math.max(.8,s.sz*sc),Math.max(.8,s.sz*sc*1.3),0,0,7);g.fill();
    if(s.sz>.012&&age>.3){const d=Math.min(.12,(age-.3)*.08)*s.sz/.015;const q2=K.P(p[0],p[1]-d,p[2]);if(q2){g.strokeStyle=g.fillStyle;g.lineWidth=Math.max(.8,s.sz*sc*.5);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q2[0],q2[1]);g.stroke()}}return}
  const ca=Math.cos(s.ang),sa=Math.sin(s.ang),a=s.sz*s.str,b=s.sz,pts=[];for(let i=0;i<10;i++){const t=i/10*Math.PI*2,u=Math.cos(t)*a*(t<Math.PI/2||t>Math.PI*1.5?1.2:.8),v=Math.sin(t)*b;pts.push([p[0]+u*ca-v*sa,p[2]+u*sa+v*ca])}
  polyY(g,K,pts,rgbma(col.map(v=>v*(.8+.3*hash(s.tb*97))),L,.93),p[1]+.002);if(s.str>1.8){const e=[p[0]+ca*a*1.9,p[2]+sa*a*1.9];const q=K.P(e[0],p[1]+.002,e[1]);if(q){g.fillStyle=rgbma(col,L,.9);g.beginPath();g.arc(q[0],q[1],Math.max(.7,K.F*b*.45/q[2]),0,7);g.fill()}}}
// ================== EL ESTADO DE LA NAVE EN CADA MOMENTO ==================
const GUP=2.9;   // el protector levantado: casi vertical, apoyado contra el carro
// los dos sucesos: Íñigo (14-03, 02:14:12) y Aitor (15-04, 02:16:10)
const EV1={key:'ini',seed:11,dx:0,hz:0,cx:.35,who:INI,E:tau=>ramE(tau,0)};
const EV2={key:'ait',seed:57,dx:-.15,hz:-.08,cx:.20,who:AIT,E:tau=>ramE(tau,0)};
const EXIT=[-3.6,-3.0],AIT_POS0=[-.45,.22],CROUCH=[-1.0,2.25];
const runPath=mkPath([EXIT,[-2.6,-1.0],[-2.4,1.9],[-1.6,2.4],CROUCH]);
const outPath=mkPath([AIT_POS0,[-1.6,-.4],[-2.7,-1.6],EXIT]);
const lookAtP=(p,P,cfg,k=1)=>{const J=skJoints(toP(Object.assign({},p,{hy:0,hp:0})),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.3,1.3),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p};
// la chapa en la mesa
const sheetAt=(z0,z1,o={})=>Object.assign({x0:-.9,x1:1.05,z0,z1,y:SH.ty+.006},o);
function naveState(mo,u){const D=DAYS[mo],T=ABS(D.day,D.s0+u);const ls={mo,u,T,mode:D.mode,clock:D.s0+u,people:[],heads:[],E:SH.E0,guard:0,press:0,tape:null,power:1,
    bladeBlood:null,frontBlood:null,sheets:[],evs:[],old:null,drips:[],mop:null,bucket:null,debris:0,ex:[]};
  const day=D.day;
  // ---- el 14: el turno de noche ----
  if(day===14){const tau=T-CT;
    if(mo==='setup'){const k=ez(u,.5,4.0);ls.sheets.push(sheetAt(lerp(.15,.40,k),lerp(.9,1.15,k)));
      const tc=6.7;ls.E=ramE(u,tc);ls.press=pressAt(u,tc);if(u>tc){ls.sheets[0].z1=SH.tz1;const kf2=seg01(u,tc,tc+.25);ls.sheets.push(sheetAt(SH.tz1+.01+.06*kf2,1.15+.06*kf2,{y:lerp(SH.ty+.006,SH.py+.006,kf2*kf2)}))}
      const pi=Object.assign({},P_STAND,{x:.45,z:.27,hands:[[.22,.875,ls.sheets[0].z0+.12],[.66,.875,ls.sheets[0].z0+.12]],feet:[[.32,.075,.12],[PEDAL.x,u>tc-.5&&u<tc+.9?PEDAL_TOP(ls.press)+.075:.075,u>tc-.5&&u<tc+.9?PEDAL.z-.05:.14]]});
      if(u>tc+.3)lookAtP(pi,[.4,SH.py,1.3],INI,ez(u,tc+.3,tc+.8));ls.people.push({P:pi,cfg:INI});
      const pa=Object.assign({},P_STAND,{x:-.45,z:.25,pitch:.22,hands:[[-.7,.875,ls.sheets[0].z0+.1],[-.25,.875,ls.sheets[0].z0+.1]],feet:[[-.58,.075,.1],[-.32,.075,.12]]});
      lookAtP(pa,u<4.3?[-.4,SH.ty,.7]:[.45,1.55,.3],AIT,u<4.3?1:ez(u,4.3,4.9));if(u>5.8)lookAtP(pa,[-.2,SH.ty,.95],AIT,ez(u,5.8,6.3));ls.people.push({P:pa,cfg:AIT});return ls}
    // la chapa atascada: baja la cuchilla, se queda a medias y vuelve; el trozo de atrás se dobla hacia arriba
    ls.sheets.push(sheetAt(.42,SH.tz1));if(tau>J_STUCK[0]+.25)ls.sheets.push(Object.assign(sheetAt(SH.tz1+.005,1.2),{bend:clamp((tau-J_STUCK[0]-.25)/.2)*.55}));else ls.sheets[0].z1=1.2;
    if(tau<J_STUCK[1]+.5){const s0=J_STUCK[0];ls.E=tau<s0?SH.E0:tau<s0+.25?lerp(SH.E0,1.0,ez(tau,s0,s0+.25)):tau<s0+.75?1.0:lerp(1.0,SH.E0,ez(tau,s0+.75,J_STUCK[1]+.3));ls.press=tau>s0-.2&&tau<s0+.3?1:0}
    else ls.E=ramE(tau,0);if(tau>-1)ls.press=pressAt(tau,0);
    ls.guard=tau<J_GUARD[0]?0:GUP*ez(tau,J_GUARD[0],J_GUARD[1]);
    // Íñigo
    if(tau<0){let P;const hS=(z)=>[[.08,.875,z],[.62,.875,z]];
      if(tau<J_STUCK[0]){P=Object.assign({},P_STAND,{hands:hS(.55)})}
      else if(tau<J_GUARD[0]){P=Object.assign({},P_STAND,{hands:hS(.55)});const k=ez(tau,J_STUCK[0]+.2,J_STUCK[0]+.5)*(1-ez(tau,J_GUARD[0]-.3,J_GUARD[0]));P.hands=P.hands.map(h=>[h[0],h[1]+.12*k,h[2]-.15*k]);
        lookAtP(P,[.4,SH.ty+.15,1.1],INI,ez(tau,J_STUCK[1],J_STUCK[1]+.4))}
      else if(tau<J_LEAN[0]){P=Object.assign({},P_LOOK);const a=ls.guard,k=ez(tau,J_GUARD[0]-.2,J_GUARD[0])*(1-ez(tau,J_GUARD[1],J_GUARD[1]+.35));const ge=[guardEdge(Math.max(a,.02),.12),guardEdge(Math.max(a,.02),.58)];
        P.hands=hS(.62).map((h,j)=>vM(h,ge[j],k))}
      else{P=pmix(P_STAND,P_LEAN,ez(tau,J_LEAN[0],J_LEAN[1]));if(tau>J_FOOT[0])P=pmix(P_LEAN,P_LEANF,ez(tau,J_FOOT[0],J_FOOT[1]));if(tau>J_FOOT[1])P=pmix(P_LEANF,P_LEANP,ls.press)}
      ls.people.push({P,cfg:INI})}
    else{ls.evs.push({ev:EV1,tau})}
    // Aitor: se va a la oficina y vuelve corriendo
    if(tau<J_AITOR_OUT[1]){let P;if(tau<J_AITOR_OUT[0])P=Object.assign({},P_STAND,{x:AIT_POS0[0],z:AIT_POS0[1],hands:null});else{const G=gait(outPath,outPath.L*ez(tau,J_AITOR_OUT[0],J_AITOR_OUT[1]),AIT,{step:.6});P=walkP16(G,AIT)}
      ls.people.push({P,cfg:AIT})}
    else if(tau>A_RUN[0]){let P;if(tau<A_RUN[1]){const G=gait(runPath,runPath.L*clamp((tau-A_RUN[0])/(A_RUN[1]-A_RUN[0])),AIT,{step:.85});P=walkP16(G,AIT,{pitch:.22})}
      else{const yw=Math.atan2(.3-CROUCH[0],1.70-CROUCH[1]);P=pmix(standP(CROUCH[0],CROUCH[1],yw,{stance:.13}),kneelP(CROUCH[0],CROUCH[1],yw,{pitch:.3,sit:.2}),ez(tau,A_CROUCH[0],A_CROUCH[1]));
        P.hands=[[CROUCH[0]+.25,SH.py+.02,CROUCH[1]-.38],[CROUCH[0]+.05,.55,CROUCH[1]-.1]];if(tau>GLAZE[1])P.hands=[[CROUCH[0]-.02,1.05,CROUCH[1]+.05],[CROUCH[0]+.12,1.07,CROUCH[1]-.08]].map((h,j)=>vM(P.hands[j],h,ez(tau,GLAZE[1],GLAZE[1]+.6)));
        lookAtP(P,headAt(tau).c,AIT,1);P.mouth=SHOUT.reduce((m,s)=>Math.max(m,Math.sin(Math.PI*seg01(tau,s,s+.7))),0)}
      ls.people.push({P,cfg:AIT,mouth:P.mouth})}
    return ls}
  // ---- a partir del 18: lo que se queda ----
  ls.old={ini:1};
  if(mo==='after'){ls.tape={};ls.guard=0;ls.mop=mopAt(u);ls.bucket=[1.25,-.55];ls.wash=ez(u,0,1)*1;ls.people.push({P:ls.mop.P,cfg:AIT});return ls}
  if(mo==='back'){ls.tape={};ls.guard=0;ls.press=u>4.0&&u<4.2?ez(u,4.0,4.12):u>=4.2&&u<6.2?1:u>=6.2?1-ez(u,6.2,6.5):0;ls.E=ramE(u,5.42);
    if(u>5.42)ls.bladeBlood=[{x:.34,w:.12,h:.25,a:.9,n:8,col:[150,8,10]}];if(u>5.6)ls.drips=bladeDrips({cx:.35,seed:91,E:tau=>ramE(tau+5.42,5.42)},u-5.42);
    let P=Object.assign(standP(-2.55,3.0,Math.PI/2+.3,{stance:.12}),{pitch:.25,hp:.4});P.hands=[[-2.3,.95,3.35],[-2.2,.95,3.15]];
    if(u>4.1){lookAtP(P,[PEDAL.x,.1,PEDAL.z],AIT,ez(u,4.1,4.5));P.hands=null;P.pitch=.08}if(u>5.45){P=Object.assign(standP(-2.7,2.85,lerpAng(Math.PI/2+.3,2.15,ez(u,5.45,5.9)),{stance:.14}),{pitch:-.05});lookAtP(P,[.35,1.2,.95],AIT,1)}
    ls.people.push({P,cfg:AIT});return ls}
  if(mo==='climax'){const tx=T-XT;ls.tape={broken:u>X_TAPE[0]+.25};ls.guard=GUP*ez(u,X_GUARD[0],X_GUARD[1]);ls.E=ramE(u,X_CUT);ls.press=pressAt(u,X_CUT);
    if(tx<0){let P;const dx=EV2.dx;
      if(u<X_WALK[1]){const path=mkPath([EXIT,[-2.4,-1.6],[-1.2,-.4],[.2,.2]]);const G=gait(path,path.L*ez(u,X_WALK[0],X_WALK[1]),AIT,{step:.5});P=walkP16(G,AIT,{pitch:.12,slow:1});P.hp=.45}
      else if(u<X_GUARD[0]){P=off(P_STAND,dx);const k=Math.sin(Math.PI*seg01(u,X_TAPE[0],X_TAPE[1]));P.hands=[[.0,1.05+.1*k,.45-.15*k],[.45,1.0+.1*k,.45-.2*k]]}
      else if(u<X_LEAN[0]){P=off(P_LOOK,dx);const a=ls.guard,k=ez(u,X_GUARD[0]-.2,X_GUARD[0])*(1-ez(u,X_GUARD[1],X_GUARD[1]+.3));P.hands=[[-.07,.875,.6],[.47,.875,.6]].map((h,j)=>vM(h,guardEdge(Math.max(a,.02),j?.43:-.03),k))}
      else{P=pmix(off(P_STAND,dx),off(P_LEAN,dx),ez(u,X_LEAN[0],X_LEAN[1]));if(u>X_FOOT[0])P=pmix(off(P_LEAN,dx),off(P_LEANF,dx),ez(u,X_FOOT[0],X_FOOT[1]));if(u>X_FOOT[1])P=pmix(off(P_LEANF,dx),off(P_LEANP,dx),ls.press);
        P.feet=P.feet.map((f,j)=>j?[PEDAL.x-.02,f[1],f[2]]:f)}
      ls.people.push({P,cfg:AIT})}
    else ls.evs.push({ev:EV2,tau:tx});return ls}
  if(mo==='twist'){ls.tape={broken:1};ls.guard=GUP;ls.evs.push({ev:EV2,tau:T-XT,still:1});
    let P;if(u<M_WALK[1]){const path=mkPath([EXIT,[-2.6,-1.6],[-1.75,-.55]]);const G=gait(path,path.L*ez(u,M_WALK[0],M_WALK[1]),MAI,{step:.55});P=walkP16(G,MAI)}
    else{P=Object.assign(standP(-1.75,-.55,.75,{stance:.12}),{pitch:-.03});lookAtP(P,[.2,.9,1.4],MAI,1);P.mouth=Math.sin(Math.PI*seg01(u,M_CALL,M_CALL+.75));
      if(u>M_EYES+.35){const k=ez(u,M_EYES+.35,M_EYES+.8);const J=skJoints(toP(P),MAI);P.hands=[vM(restHand(J,0),vC(J.head,J.hf.F,.1,J.hf.R,-.04,J.hf.U,-.07),k),vM(restHand(J,1),vC(J.head,J.hf.F,.1,J.hf.R,.04,J.hf.U,-.08),k)];P.z-=.25*k;P.pitch=-.1*k}}
    ls.people.push({P,cfg:MAI,mouth:P.mouth});return ls}
  // 2026: abandonada
  ls.tape={broken:1,old:1};ls.guard=GUP;ls.power=0;ls.debris=1;ls.evs.push({ev:EV2,tau:1e7,still:1,ghost:1});return ls}
function walkP16(G,cfg,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,cfg),up=J0.up,sw=G.swing||0;const a=o.slow?.4:1;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw*a+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw*a+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
// la fregona (el 18): Aitor friega delante de la cizalla
function mopAt(u){const sw=Math.sin(u*2.4),x=.15+.12*Math.sin(u*.6),z=-.55;const P=Object.assign(standP(x,z,.15,{stance:.15}),{pitch:.3,hp:.5});const head=[x+.25+.3*sw,.02,z+.6+.08*Math.cos(u*2.4)];
  const top=[x+.05,1.2,z+.15];P.hands=[vM(top,head,.12),vM(top,head,.42)];return {P,head,top}}
// ================== EL MUNDO DE LA CAM 1 ==================
function naveWorld(ls,K){const env=env1(ls.mode),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.45);const QA=[],QB=[],QD=[],Q=[];ls.decals={plate:[],table:[]};
  naveShell(Q,QB,ls,env,lit);naveProps(Q,ls,lit);shearItems(Q,ls,lit);
  // la chapa
  ls.sheets.forEach(s=>{const y=s.y;if(s.bend){const z0=s.z0,l=s.z1-s.z0,a=s.bend,z1=z0+l*Math.cos(a),y1=y+l*Math.sin(a);quadW(Q,[[s.x0,y,z0],[s.x1,y,z0],[s.x1,y1,z1],[s.x0,y1,z1]],[176,180,184],{bias:.03})}
    else quadW(Q,[[s.x0,y,s.z0],[s.x1,y,s.z0],[s.x1,y,s.z1],[s.x0,y,s.z1]],[170,174,178],{bias:.02,f:(g,K)=>{const a=K.P(s.x0,y,s.z0),b=K.P(s.x1,y,s.z0);if(a&&b){g.strokeStyle='rgba(240,244,246,.5)';g.lineWidth=1.5;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}})});
  // la mancha que se queda (Íñigo, desde el 14) y la de Aitor (desde el 15-04)
  const decal=(s,fn)=>{if(s!=='floor'){ls.decals[s].push(fn);return}QD.push({p:[[-1,0,-1],[1,0,-1],[0,0,1]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>fn(g,K)})};
  if(ls.old){const age=ls.T-CT,wash=ls.wash||0;['floor','table','plate'].forEach(s=>decal(s,(g,K)=>{poolsAt(EV1,30).filter(p=>p.s===s).forEach(p=>{const q=Object.assign({},p);if(q.r)q.r*=s==='floor'?.62:.7;
      if(s==='floor'&&wash>0&&q.r){g.save();g.globalAlpha=.22;poolDraw(g,K,Object.assign({},q,{r:q.r*1.35,seed:q.seed+40}),lit,age,ir,1);g.restore()}g.save();g.globalAlpha=.82;poolDraw(g,K,q,lit,age,ir,1);g.restore()})}))}
  // los sucesos (el chorro, los charcos, las gotas, el cuerpo y la cabeza)
  ls.evs.forEach(E=>eventItems(Q,decal,E,ls,lit,ir));
  // gotas del filo
  if(ls.drips.length)Q.push({p:[[.2,1,.95],[.5,1,.95],[.35,.8,.95]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{ls.drips.forEach(d=>{const q=K.P(d.x,d.y,d.z);if(!q)return;const s=K.F/q[2];g.fillStyle=ir?'rgba(40,40,40,.9)':rgbma([150,8,10],lit([d.x,d.y,d.z]),.95);g.beginPath();if(d.landed)g.ellipse(q[0],q[1],s*.012,s*.006,0,0,7);else g.ellipse(q[0],q[1],s*.005,s*.009,0,0,7);g.fill()})}});
  if(ls.bladeBlood==null&&ls.old)ls.bladeBlood=[{x:.33,w:.1,h:.15,a:.5,n:4,col:[90,20,16]}];
  // la gente
  ls.people.forEach(pp=>{const P=toP(pp.P),J=skJoints(P,pp.cfg);Q.push(figItem16(J,pp.cfg,{lit:q=>Math.min(1.15,lit(q)),hl:[0,-.3],eyes:0,ir,bias:.1,mouth:pp.mouth||0,fingers:1}))});
  // la fregona y el cubo
  if(ls.mop){const m=ls.mop;lineItem(Q,[m.top,vM(m.top,m.head,.5),m.head],[150,120,80],.025,{bias:.12});Q.push({p:[m.head,vA(m.head,[.1,0,0]),vA(m.head,[0,.1,0])],c:[0,0,0],a:0,bias:.11,f:(g,K)=>{for(let i=0;i<14;i++){const a=K.P(m.head[0],.06,m.head[2]),b=K.P(m.head[0]+(hash(i)-.5)*.3,.005,m.head[2]+(hash(i*3)-.5)*.2);if(a&&b){g.strokeStyle=rgbm([200,196,180],lit(m.head));g.lineWidth=Math.max(1,K.F*.012/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}})}
  if(ls.bucket)cylItem(Q,ls.bucket[0],ls.bucket[1],0,.32,.15,.17,[214,180,40],{lit,bias:.05,topCol:[120,60,60]});
  // 2026: escombros, polvo y papeles
  if(ls.debris){[[-1.2,-.8,.5],[1.9,-.3,1.2],[-.6,2.4,2.1],[2.4,1.8,.3],[-2.0,.9,2.6]].forEach(([x,z,r],i)=>QD.push({p:[[x,0,z],[x+.1,0,z],[x,0,z+.1]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>{polyY(g,K,[[x-.18,z-.12],[x+.2,z-.1],[x+.17,z+.14],[x-.15,z+.12]].map(([a,b])=>[x+(a-x)*Math.cos(r)-(b-z)*Math.sin(r),z+(a-x)*Math.sin(r)+(b-z)*Math.cos(r)]),rgbm([200,196,186],lit([x,0,z])),.004)}}));
    boxQ(Q,-1.9,-1.4,0,.45,-1.6,-1.2,[90,70,50],{bias:.01})}
  return {QA,QB,QD,Q,env,lit}}
// un suceso: charcos, salpicaduras, chorro en el aire, gotas del filo, el cuerpo sin cabeza y la cabeza
function eventItems(Q,decal,E,ls,lit,ir){const ev=E.ev,tau=Math.min(E.tau,40),age=E.tau,dx=ev.dx;
  // charcos y rastros (en el suelo, la mesa y el plato)
  const P=poolsAt(ev,tau);['floor','table','plate'].forEach(s=>decal(s,(g,K)=>{P.filter(p=>p.s===s).forEach(p=>poolDraw(g,K,p,lit,age,ir,E.ghost));
    if(!E.ghost)sprayList(ev).forEach(sp=>{if(sp.tb+sp.th<=tau&&sp.hit.kind===s)splatDraw(g,K,sp,lit,age-(sp.tb+sp.th),ir)})}));
  if(!E.ghost){// salpicaduras de la cara de delante de la bancada y de la hoja, y el chorro en el aire
    Q.push({p:[[SH.x0,.4,SH.tz0-.01],[SH.x1,.4,SH.tz0-.01],[0,.8,SH.tz0-.01]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>sprayList(ev).forEach(sp=>{if(sp.tb+sp.th<=tau&&sp.hit.kind==='front')splatDraw(g,K,sp,lit,age-(sp.tb+sp.th),ir)})});
    Q.push({p:[[SH.x0,ls.E,SH.bz0-.01],[SH.x1,ls.E,SH.bz0-.01],[0,ls.E+.3,SH.bz0-.01]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>sprayList(ev).forEach(sp=>{if(sp.tb+sp.th<=tau&&sp.hit.kind==='blade'){const h=Object.assign({},sp,{hit:Object.assign({},sp.hit,{p:[sp.hit.p[0],sp.hit.p[1]-SH.E1+ls.E,sp.hit.p[2]-.002]})});splatDraw(g,K,h,lit,age-(sp.tb+sp.th),ir)}})});
    if(tau<9)Q.push({p:[[ev.cx-.3,.5,.3],[ev.cx+.3,.5,.3],[ev.cx,1.1,1.2]],c:[0,0,0],a:0,bias:.35,nocull:1,f:(g,K)=>{sprayList(ev).forEach(sp=>{const a=tau-sp.tb;if(a<0||a>=sp.th)return;const at=t=>[sp.p0[0]+sp.v[0]*t,sp.p0[1]+sp.v[1]*t-4.9*t*t,sp.p0[2]+sp.v[2]*t];
      const q1=K.P(...at(a)),q0=K.P(...at(Math.max(0,a-.022)));if(!q1||!q0)return;const s=K.F/q1[2];g.strokeStyle=ir?'rgba(40,40,40,.9)':rgbma([150,10,14],lit(at(a)),.95);g.lineWidth=Math.max(1.1,s*sp.sz*.9);g.lineCap='round';g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke()})}});
    // el hilo que cae por el canto de la mesa
    if(tau>2.4&&tau<14){const x=.36+dx,w=lerp(.022,.006,seg01(tau,3,14));Q.push({p:[[x,.85,SH.tz0-.01],[x+.01,.85,SH.tz0-.01],[x,0,SH.tz0-.05]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const pts=[];for(let i=0;i<=8;i++){const y=SH.ty*(1-i/8),z=SH.tz0-.01-.06*Math.pow(i/8,2);pts.push(K.P(x+Math.sin(i*.9+tau*6)*.004,y,z))}
      if(pts.some(q=>!q))return;g.strokeStyle=ir?'rgba(40,40,40,.9)':rgbma([140,8,10],lit([x,.5,.5]),.95);g.lineWidth=Math.max(1,K.F*w/pts[4][2]);g.lineCap='round';g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}})}
    // gotas del filo de la cuchilla
    const dr=bladeDrips(ev,tau);if(dr.length&&tau<12)Q.push({p:[[ev.cx-.2,1,.95],[ev.cx+.2,1,.95],[ev.cx,.8,.95]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{dr.forEach(d=>{if(d.landed)return;const q=K.P(d.x,d.y,d.z);if(!q)return;const s=K.F/q[2];g.fillStyle=ir?'rgba(40,40,40,.9)':rgbma([150,8,10],lit([d.x,d.y,d.z]),.95);g.beginPath();g.ellipse(q[0],q[1],s*.005,s*.009,0,0,7);g.fill()})}});
    ls.bladeBlood=[{x:ev.cx,w:.14,h:.35,a:.95,n:10,col:bloodCol(age,ir)}];ls.guardBlood=1;
    // el cuerpo sin cabeza (en 2026 ya no está)
    const B=bodyJ(E.still?40:tau,dx),J=Object.assign({},B.J,{nt:B.cut});const pump=tau<9?Math.exp(-tau/3):0;
    Q.push(figItem16(J,ev.who,{lit:q=>Math.min(1.15,lit(q)),hl:[0,-.3],ir,bias:.1,noHead:1,fingers:1,post:(g,K)=>{stumpDraw(g,K,J,B.cut,lit(B.cut),{ir,wet:1});
      // sangre en el buzo: hombros, espalda y el pecho
      const sh=[vC(J.nb,J.up.U,-.06,J.up.F,-.07),vC(J.chest,J.up.F,-.13,J.up.R,.05),vC(J.nb,J.up.U,-.12,J.up.R,-.12,J.up.F,-.05)];sh.forEach((p,i)=>{const q=K.P(...p);if(!q)return;const s=K.F/q[2];g.fillStyle=ir?'rgba(30,30,30,.6)':rgbma([70,6,10],lit(p),.75);g.beginPath();g.ellipse(q[0],q[1],s*(.07-.015*i)*Math.min(1,.4+tau*.3),s*(.05-.01*i)*Math.min(1,.4+tau*.3),i,0,7);g.fill()})}}))}
  // la cabeza
  const Hd=headAt(E.still?40:tau,dx,ev.hz||0);let lid=0,look=null,mouth=0,dead=0,glow=0;
  if(ev===EV1){const T=ls.T-CT;lid=ez(T,EYES_OPEN,EYES_OPEN+.35)*(1-.55*ez(T,GLAZE[0],GLAZE[1]));if(T<.15)lid=.85;else if(T<1.2)lid=lerp(.85,0,ez(T,.15,1.2));
    const ap=ls.people.find(p=>p.cfg===AIT);if(ap){const J=skJoints(toP(ap.P),AIT);look=vM(J.head,[-4.3,5.0,1.7],ez(T,GLAZE[0],GLAZE[1]))}
    mouth=Math.max(0,Math.sin((T-LIPS[0])*Math.PI*2.6))*.45*seg01(T,LIPS[0],LIPS[0]+.1)*(1-seg01(T,LIPS[1]-.1,LIPS[1]));dead=ez(T,GLAZE[0],GLAZE[1])}
  else{const tx=ls.T-XT;if(ls.mo==='climax'){lid=tx<.15?.8:lerp(.8,.15,ez(tx,.15,1.0))}
    else if(ls.mo==='twist'){lid=ez(ls.u,M_EYES,M_EYES+.3);const mp=ls.people.find(p=>p.cfg===MAI);look=mp?skJoints(toP(mp.P),MAI).head:null;dead=.2}
    else{const v=ls.mo==='last'?ls.u+9.89:ls.u;lid=ez(v,E_EYES,E_EYES+.3);look=[-4.3,5.0,1.7];glow=lid;dead=0}}
  Q.push({p:[Hd.c,vA(Hd.c,[.05,0,0]),vA(Hd.c,[0,.05,0])],c:[0,0,0],a:0,bias:.16,f:(g,K)=>{if(E.ghost){g.save();g.globalAlpha=.9}cutHead(g,K,Hd,ev.who,clamp(lit(Hd.c),.05,1.2),{lid,look,mouth,dead,ir,glow,pale:ev===EV1?.35+.4*seg01(ls.T-CT,0,20):.75,blood:1});if(E.ghost)g.restore()}})}
// ---------- el cuadro de la CAM 1 ----------
const [RC1,rc1]=OFF(W,H);
function naveFrame(g,ls,K){const M=naveWorld(ls,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QA,M.env);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.QD,M.env);drawWorld(g,K,M.Q,M.env);return M}
// cámara de 1996 a color (la de infrarrojos, en blanco y negro): óptica con zoom real (se lee más detalle), ruido, croma corrido
function cctvC(g,src,t,o={}){if(o.ir)return cctv(g,src,t,o);sm11.setTransform(1,0,0,1,0,0);sm11.filter=`blur(${o.soft??.55}px)`;sm11.drawImage(src,0,0,540,960);sm11.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`saturate(${o.sat??.82}) contrast(${o.con??1.12}) brightness(${o.br??1.04})`;g.drawImage(SM11,0,0,W,H);g.filter='none';
  // el color corrido de la cinta (el croma se emborrona más que la luz)
  g.globalAlpha=.32;g.globalCompositeOperation='color';g.filter='blur(5px) saturate(1.3)';g.drawImage(SM11,6,0,W,H);g.filter='none';g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(236,246,236)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.95){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.5})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
function cam1Shot(g,t,mo,u,o={}){const ls=naveState(mo,u);let z=o.zoom||1,at=o.at||[.3,.9,.9];if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  const K=cam3(zoomCam(CAM1,at,z));naveFrame(rc1,ls,K);const ir=ls.mode==='ir';
  // sacudida de la cámara con el golpe de la cuchilla
  let sh=0;[CT,XT].forEach(c=>{const d=ls.T-c;if(d>-.02&&d<.35)sh=Math.max(sh,(1-d/.35)*14)});if(mo==='back'&&u>5.42&&u<5.8)sh=(1-(u-5.42)/.38)*10;
  if(sh>0){g.save();g.translate((hash(Math.floor(t*30))-.5)*sh,(hash(Math.floor(t*30)+.5)-.5)*sh)}
  cctvC(g,RC1,t,{ir,soft:.55,con:ir?1.3:1.12,br:ir?1.1:1.04,noise:ir?.18:.12});if(sh>0)g.restore();
  SHOT={kind:'cctv',cam:1,place:'NAVE',date:DAYS[mo].date,sec:ls.clock,zoom:z,ir};return ls}
// ================== CAM 2: LA OFICINA ==================
// Oficina de obra (3,4 × 3,4 m, techo a 2,6). Al fondo (z = 3,4) la ventana a la nave y la mesa con la lámpara, el teléfono y el
// cargador con el walkie de Íñigo (lleva su nombre en un trozo de cinta). A la izquierda (x = -1,7) la puerta a la nave, el reloj
// y el calendario. A la derecha, el archivador. Cámara en la esquina de delante, arriba.
const OX0=-1.7,OX1=1.7,OZ1=3.4,OC=2.6;
const ODOOR={z0:1.2,z1:2.1,y1:2.05};
const OWIN={x0:-1.3,x1:.5,y0:1.0,y1:2.1};
const DESK={x0:-1.45,x1:.75,z0:2.72,z1:3.36,y:.75};
const WALKIE=[.48,DESK.y,3.12];
const CAM2B={x:1.5,y:2.35,z:.2};
const CAM2=aimCam(CAM2B,[-.45,1.0,2.6],700);
function env2(mode){const env={lights:[{x:0,y:2.5,z:1.6,i:.85,fall:.18},{x:-.9,y:1.15,z:3.05,i:.55,fall:.9}],amb:.12,fall:.2,tint:[1.0,.97,.9],max:1.45,mode};return env}
const OPX=70;
function linoAlb(){return txc('lino16',Math.round((OX1-OX0)*OPX),Math.round(OZ1*OPX),(x,w,h)=>{x.fillStyle='rgb(150,146,134)';x.fillRect(0,0,w,h);const t=.3*OPX;
  for(let i=0;i<w/t;i++)for(let j=0;j<h/t;j++){const c=136+hash(i*7.1+j*3.3)*24;x.fillStyle=`rgb(${c|0},${(c*.97)|0},${(c*.9)|0})`;x.fillRect(i*t+1,j*t+1,t-2,t-2)}
  for(let i=0;i<300;i++){x.fillStyle=`rgba(60,50,40,${.05+hash(i)*.08})`;x.fillRect(hash(i*3.1)*w,hash(i*7.7)*h,2,2)}
  const gr=x.createRadialGradient(w*.35,h*.25,10,w*.35,h*.25,w*.5);gr.addColorStop(0,'rgba(40,30,20,.16)');gr.addColorStop(1,'rgba(40,30,20,0)');x.fillStyle=gr;x.fillRect(0,0,w,h)})}
function oWallAlb(key,w,h,fn){return wallAlbedo(key,w,h,(x,pw,ph)=>{x.fillStyle='rgb(206,200,180)';x.fillRect(0,0,pw,ph);for(let i=0;i<1600;i++){x.fillStyle=`rgba(80,70,50,${.03+hash(i*1.7+w)*.05})`;x.fillRect(hash(i*4.1+w)*pw,hash(i*6.7)*ph,2,2)}
  x.fillStyle='rgb(120,110,96)';x.fillRect(0,ph-.1*WPX,pw,.1*WPX);if(fn)fn(x,pw,ph)})}
// la vista de la nave por la ventana (oscura, con la cizalla bajo un tubo)
function winView(x,w,h,ls){x.fillStyle='rgb(14,16,16)';x.fillRect(0,0,w,h);const gr=x.createRadialGradient(w*.62,h*.18,4,w*.62,h*.3,w*.6);gr.addColorStop(0,'rgba(200,220,210,.5)');gr.addColorStop(1,'rgba(30,36,34,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  x.fillStyle='rgb(230,240,236)';x.fillRect(w*.5,h*.06,w*.24,4);x.fillStyle='rgb(40,56,64)';x.fillRect(w*.42,h*.42,w*.4,h*.3);x.fillStyle='rgb(30,42,48)';x.fillRect(w*.38,h*.3,w*.06,h*.46);x.fillRect(w*.8,h*.3,w*.06,h*.46);
  x.fillStyle='rgb(150,120,30)';x.fillRect(w*.42,h*.42,w*.4,5);x.fillStyle='rgb(36,38,36)';x.fillRect(0,h*.72,w,h*.28);
  if(ls.silh>0){const sx=w*lerp(.15,.42,ls.silh);x.fillStyle='rgb(8,8,8)';x.beginPath();x.ellipse(sx,h*.5,7,9,0,0,7);x.fill();x.fillRect(sx-8,h*.54,16,h*.2)}
  // reflejo del cristal
  x.fillStyle='rgba(255,250,230,.06)';x.beginPath();x.moveTo(w*.1,0);x.lineTo(w*.3,0);x.lineTo(w*.05,h);x.lineTo(0,h);x.closePath();x.fill()}
function walkieLevel(mo,u){const W1=[[.45,.9,.7]];if(mo==='walkie'){W1.push([4.25,5.03,1],[5.75,6.49,1])}if(mo==='go')W1.push([2.7,3.4,1]);let lv=0,on=0;
  W1.forEach(([a,b,k])=>{if(u>a&&u<b){on=1;lv=Math.max(lv,k*(.45+.55*Math.abs(Math.sin(u*31))*Math.abs(Math.sin(u*7.3))))}});return {lv,on}}
function ofiState(mo,u){const D=DAYS[mo];const ls={mo,u,clock:D.s0+u,mode:'office',people:[],door:0,silh:0};const w=walkieLevel(mo,u);ls.rx=w.on;ls.lv=w.lv;
  let P;const yaw=Math.atan2(WALKIE[0]-(-.1),WALKIE[2]-2.15);
  if(mo==='walkie'){if(u<1.2){ls.door=ez(u,.9,1.2)*1.2;P=null}else if(u<2.6){ls.door=1.2;const path=mkPath([[-2.1,1.65],[-1.3,1.7],[-.1,2.15]]);P=walkP16(gait(path,path.L*ez(u,1.2,2.6),AIT,{step:.55}),AIT)}
    else{ls.door=1.2-ez(u,3.0,3.6)*.3;P=Object.assign(standP(-.1,2.15,yaw,{stance:.12}),{pitch:.1});const lean=ez(u,4.3,4.9);P.pitch=.1+.25*lean;P.z+=.08*lean;lookAtP(P,WALKIE,AIT,1)}}
  else{ls.door=.9;if(u<2.25){P=Object.assign(standP(-.1,2.15,yaw,{stance:.12}),{pitch:.3,z:2.23});lookAtP(P,WALKIE,AIT,1)}
    else{const path=mkPath([[-.1,2.2],[-1.3,1.7],[-2.2,1.65]]);P=walkP16(gait(path,path.L*ez(u,2.3,3.55),AIT,{step:.55}),AIT);ls.door=.9+ez(u,2.4,2.9)*.3}
    ls.silh=0}
  if(P)ls.people.push({P,cfg:AIT});return ls}
function ofiWorld(ls,K){const env=env2(ls.mode),lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.03,1.4);const QB=[],Q=[];
  const fA=linoAlb(),fl=bakedWall('lino16',fA,(i,j)=>[OX0+i/OPX,0,OZ1-j/OPX],env);
  QB.push({p:[[OX0,0,OZ1],[OX1,0,OZ1],[OX1,0,0],[OX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[OX0,0,OZ1],[OX1,0,OZ1],[OX0,0,0],[OX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('ob16',oWallAlb('ob16',OX1-OX0,OC,(x,pw,ph)=>{const X=v=>(v-OX0)*WPX,Y=y=>(OC-y)*WPX;x.fillStyle='rgb(150,140,120)';x.fillRect(X(OWIN.x0)-8,Y(OWIN.y1)-8,X(OWIN.x1)-X(OWIN.x0)+16,Y(OWIN.y0)-Y(OWIN.y1)+16);
      // un cartel de seguridad y una lista de turnos
      x.fillStyle='rgb(230,200,40)';x.fillRect(X(.8),Y(2.0),.38*WPX,.5*WPX);x.fillStyle='rgb(30,30,30)';x.font='700 14px Inter';x.textAlign='center';x.fillText('USO OBLIGATORIO',X(.99),Y(1.86));x.fillText('DE PROTECCIONES',X(.99),Y(1.8));
      x.fillStyle='rgb(236,232,220)';x.fillRect(X(-1.6)+0,Y(2.15),.24*WPX,.34*WPX);for(let i=0;i<6;i++){x.fillStyle='rgba(40,40,60,.6)';x.fillRect(X(-1.58),Y(2.1)+i*6,.2*WPX,2)}}),(i,j)=>[OX0+i/WPX,OC-j/WPX,OZ1],[[OX0,OC,OZ1],[OX1,OC,OZ1],[OX0,0,OZ1],[OX1,0,OZ1]]);
  wall('ol16',oWallAlb('ol16',OZ1,OC,(x,pw,ph)=>{const Z=z=>z*WPX,Y=y=>(OC-y)*WPX;x.fillStyle='rgb(10,10,10)';x.fillRect(Z(ODOOR.z0),Y(ODOOR.y1),Z(ODOOR.z1)-Z(ODOOR.z0),Y(0)-Y(ODOOR.y1));
      // el calendario de abril de 1996 y el reloj (lo pinta el elemento)
      x.fillStyle='rgb(240,236,226)';x.fillRect(Z(2.5),Y(2.0),.4*WPX,.55*WPX);x.fillStyle='rgb(180,40,40)';x.fillRect(Z(2.5),Y(2.0),.4*WPX,.1*WPX);x.fillStyle='rgb(240,236,226)';x.font='700 13px Inter';x.textAlign='center';x.fillText('ABRIL 1996',Z(2.7),Y(1.93));
      for(let r=0;r<5;r++)for(let c=0;c<7;c++){x.fillStyle=(r===2&&c===0)?'rgba(190,30,30,.9)':'rgba(40,40,40,.6)';x.fillRect(Z(2.52)+c*6,Y(1.85)+r*8,4,5)}}),(i,j)=>[OX0,OC-j/WPX,i/WPX],[[OX0,OC,0],[OX0,OC,OZ1],[OX0,0,0],[OX0,0,OZ1]]);
  // la ventana a la nave
  Q.push({p:[[OWIN.x0,OWIN.y0,OZ1-.005],[OWIN.x1,OWIN.y0,OZ1-.005],[OWIN.x1,OWIN.y1,OZ1-.005]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{texQuad(g,K,[[OWIN.x0,OWIN.y1,OZ1-.005],[OWIN.x1,OWIN.y1,OZ1-.005],[OWIN.x0,OWIN.y0,OZ1-.005],[OWIN.x1,OWIN.y0,OZ1-.005]],360,220,x=>{winView(x,360,220,ls);x.fillStyle='rgb(90,84,74)';x.fillRect(176,0,8,220);x.fillRect(0,106,360,8)},{L:1,fk:0,fc:[0,0,0]})}});
  // la puerta (abierta hacia dentro; por el hueco, la nave a oscuras)
  const a=ls.door,dw=ODOOR.z1-ODOOR.z0;Q.push({p:[[OX0+.005,0,ODOOR.z0],[OX0+.005,0,ODOOR.z1],[OX0+.005,ODOOR.y1,ODOOR.z1]],c:[0,0,0],a:0,bias:.03,f:(g,K)=>{const L=lit([-1.4,1,1.6]);
    const fx=OX0+.005+dw*Math.sin(a),fz=ODOOR.z0+dw*Math.cos(a);const P=[[OX0+.005,ODOOR.y1,ODOOR.z0],[fx,ODOOR.y1,fz],[OX0+.005,0,ODOOR.z0],[fx,0,fz]];
    texQuad(g,K,P,120,280,x=>{x.fillStyle='rgb(150,120,86)';x.fillRect(0,0,120,280);x.strokeStyle='rgba(60,40,24,.6)';x.lineWidth=3;x.strokeRect(10,12,100,120);x.strokeRect(10,148,100,120);x.fillStyle='rgb(190,186,176)';x.fillRect(100,136,12,8)},{L:L*.95,fk:0,fc:[0,0,0]})}});
  // la mesa, la silla, el archivador
  boxQ(Q,DESK.x0,DESK.x1,DESK.y-.04,DESK.y,DESK.z0,DESK.z1,[150,118,80],{bias:.0});[[DESK.x0+.05,DESK.z0+.05],[DESK.x1-.05,DESK.z0+.05]].forEach(([x,z])=>boxQ(Q,x-.025,x+.025,0,DESK.y-.04,z-.025,z+.025,[60,60,64],{bias:-.01}));
  boxQ(Q,DESK.x0,-.6,0,DESK.y-.04,DESK.z0+.05,DESK.z1,[140,108,74],{bias:-.01});
  boxQ(Q,-.62,-.18,.44,.5,2.15,2.55,[40,40,44],{bias:.01});boxQ(Q,-.62,-.18,.5,.98,2.5,2.56,[40,40,44],{bias:.01});lineItem(Q,[[-.4,0,2.35],[-.4,.44,2.35]],[30,30,30],.03,{bias:.0});
  boxQ(Q,1.15,1.68,0,1.3,2.5,3.38,[132,138,140],{bias:0,front:(g,K)=>{const L=lit([1.4,.7,2.5]);for(let i=0;i<4;i++){const a2=K.P(1.33,1.2-i*.31,2.495),b2=K.P(1.5,1.2-i*.31,2.495);if(a2&&b2){g.strokeStyle=rgbm([60,60,60],L);g.lineWidth=Math.max(2,K.F*.015/a2[2]);g.beginPath();g.moveTo(a2[0],a2[1]);g.lineTo(b2[0],b2[1]);g.stroke()}}}});
  // en la mesa: papeles, el teléfono, la taza, la lámpara (encendida) y el walkie en su cargador
  Q.push({p:[[DESK.x0,DESK.y,DESK.z0],[DESK.x1,DESK.y,DESK.z0],[DESK.x1,DESK.y,DESK.z1]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{const L=lit([-.3,.8,3]);
    [[-1.2,2.85,.0],[-.75,2.95,.2],[-.3,2.85,-.15]].forEach(([x,z,r])=>{const pts=[[-.15,-.11],[.15,-.11],[.15,.11],[-.15,.11]].map(([a2,b2])=>[x+a2*Math.cos(r)-b2*Math.sin(r),z+a2*Math.sin(r)+b2*Math.cos(r)]);polyY(g,K,pts,rgbm([236,232,222],L),DESK.y+.003)})}});
  boxQ(Q,-.05,.18,DESK.y,DESK.y+.07,2.95,3.15,[180,30,30],{bias:.03});cylItem(Q,-.5,2.9,DESK.y,DESK.y+.1,.04,.04,[230,230,220],{lit,bias:.03});
  lineItem(Q,[[-.95,DESK.y,3.2],[-.95,DESK.y+.35,3.18],[-.85,DESK.y+.45,3.05]],[40,40,40],.015,{bias:.04});cylItem(Q,-.85,3.0,DESK.y+.36,DESK.y+.46,.03,.08,[50,70,60],{lit,bias:.05,top:false,post:(g,K)=>{const q=K.P(-.85,DESK.y+.35,3.0);if(q)glowAt(g,q[0],q[1],K.F*.25/q[2],[255,220,160],.35)}});
  boxQ(Q,WALKIE[0]-.07,WALKIE[0]+.07,DESK.y,DESK.y+.05,WALKIE[2]-.06,WALKIE[2]+.06,[30,30,32],{bias:.04});
  Q.push({p:[[WALKIE[0],DESK.y+.05,WALKIE[2]],[WALKIE[0]+.02,DESK.y+.05,WALKIE[2]],[WALKIE[0],DESK.y+.3,WALKIE[2]]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const L=lit([WALKIE[0],.9,WALKIE[2]]);const b0=K.P(WALKIE[0],DESK.y+.05,WALKIE[2]-.02),b1=K.P(WALKIE[0],DESK.y+.25,WALKIE[2]-.02),an=K.P(WALKIE[0]+.025,DESK.y+.42,WALKIE[2]-.02);if(!b0||!b1||!an)return;const s=K.F/b0[2];
    g.strokeStyle=rgbm([24,24,26],L);g.lineWidth=s*.065;g.lineCap='round';g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke();g.lineWidth=s*.012;g.beginPath();g.moveTo(b1[0]+s*.02,b1[1]);g.lineTo(an[0],an[1]);g.stroke();
    // la etiqueta con su nombre y el piloto (verde en espera, rojo cuando recibe)
    const lb=K.P(WALKIE[0],DESK.y+.12,WALKIE[2]-.035);if(lb){g.fillStyle=rgbm([236,230,210],L);g.fillRect(lb[0]-s*.028,lb[1]-s*.012,s*.056,s*.024);g.fillStyle='rgba(30,30,60,.9)';g.font=`700 ${Math.max(6,s*.018)|0}px Inter`;g.textAlign='center';g.fillText('ÍÑIGO',lb[0],lb[1]+s*.006)}
    const ld=K.P(WALKIE[0]-.01,DESK.y+.23,WALKIE[2]-.035);if(ld){const c=ls.rx?[255,40,30]:[60,255,90];g.fillStyle=rgba(c,1);g.beginPath();g.arc(ld[0],ld[1],Math.max(1.5,s*.006),0,7);g.fill();glowAt(g,ld[0],ld[1],s*(ls.rx?.06:.025),c,ls.rx?.9:.5)}}});
  // el reloj de pared (las 2:15)
  Q.push({p:[[OX0+.01,2.0,1.0],[OX0+.01,2.0,1.05],[OX0+.01,2.05,1.0]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const c=[OX0+.01,1.95,.8],q=K.P(...c);if(!q)return;const s=K.F/q[2];const L=lit(c);const P=(dy,dz)=>K.P(OX0+.01,c[1]+dy,c[2]+dz);
    const pts=[];for(let i=0;i<20;i++){const t=i/20*Math.PI*2;pts.push(P(Math.cos(t)*.14,Math.sin(t)*.14))}if(pts.some(v=>!v))return;g.fillStyle=rgbm([236,236,230],L);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle=rgbm([30,30,30],L);g.lineWidth=Math.max(1,s*.012);g.stroke();
    const sec=ls.clock,hA=((sec/3600)%12)/12*Math.PI*2,mA=((sec/60)%60)/60*Math.PI*2,sA=(sec%60)/60*Math.PI*2;[[hA,.07,.014],[mA,.11,.009],[sA,.12,.004]].forEach(([an,l,w],i)=>{const e=P(Math.cos(an)*l,-Math.sin(an)*l);if(!e)return;g.strokeStyle=i===2?'rgba(200,30,30,.9)':rgbm([20,20,20],L);g.lineWidth=Math.max(1,s*w);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(e[0],e[1]);g.stroke()})}});
  // la persona
  ls.people.forEach(pp=>{const J=skJoints(toP(pp.P),pp.cfg);Q.push(figItem16(J,pp.cfg,{lit:q=>Math.min(1.1,lit(q)),hl:[0,-.3],eyes:0,bias:.1,fingers:1,clip:null}))});
  return {QB,Q,env,lit}}
const [RC2,rc2]=OFF(W,H);
function cam2Shot(g,t,mo,u,o={}){const ls=ofiState(mo,u);let z=o.zoom||1,at=o.at||[-.3,1.1,2.8];if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  const K=cam3(zoomCam(CAM2,at,z));const M=ofiWorld(ls,K);rc2.fillStyle='#000';rc2.fillRect(0,0,W,H);drawWorld(rc2,K,M.QB,M.env);drawWorld(rc2,K,M.Q,M.env);
  cctvC(g,RC2,t,{soft:.55,con:1.1,br:1.05,noise:.12,tint:'rgb(246,240,226)'});
  SHOT={kind:'cctv',cam:2,place:'OFICINA',date:DAYS[mo].date,sec:ls.clock,zoom:z,ir:0,audio:ls.lv};return ls}
// ================== INSERTOS (RECREACIÓN): Orléans, 1905 ==================
// Papeles sobre una mesa grabados con una cámara de vídeo casera (las mismas herramientas que en el Nº 2).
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
function penPath(x,pts,k,col,lw){if(k<=0)return;let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let rem=L*clamp(k);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length&&rem>0;i++){const d=seg[i-1],f=Math.min(1,rem/d);x.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));rem-=d}x.stroke()}
// ---- inserto 1: el croquis a lápiz de la guillotina, Orléans, 28 de junio de 1905 (u de la línea 1) ----
const SKW=900,SKH=1250;let SKETCH=null;
function buildSketch(){if(SKETCH)return;const [c,x]=OFF(SKW,SKH);paperClip(x,SKW,SKH,'rgb(222,210,182)',71);
  x.strokeStyle='rgba(60,50,40,.8)';x.lineCap='round';const ln=(a,b,w=2.2)=>{x.lineWidth=w;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()};
  // los dos montantes, el travesaño, la cuchilla oblicua, la luneta y la báscula (dibujo de testigo, a lápiz)
  [[300,200],[600,200]].forEach(([X,Y])=>{for(let k=0;k<3;k++)ln([X+k*2-2,Y],[X+k*2-2+(hash(k+X)-.5)*4,880],2.6)});ln([270,195],[630,195],5);ln([280,215],[620,215],2);
  x.fillStyle='rgba(70,64,58,.5)';x.beginPath();x.moveTo(310,300);x.lineTo(590,250);x.lineTo(590,330);x.lineTo(310,380);x.closePath();x.fill();ln([310,380],[590,330],3.5);
  ln([300,640],[600,640],3);ln([300,700],[600,700],3);x.lineWidth=3;x.beginPath();x.arc(450,670,30,0,7);x.stroke();
  ln([600,680],[820,680],3);ln([600,700],[820,700],3);ln([820,680],[820,880],2.4);ln([640,700],[640,880],2.4);
  ln([150,880],[860,880],3.5);for(let i=0;i<40;i++){x.strokeStyle=`rgba(60,50,40,${.15+hash(i)*.2})`;ln([160+i*17,885],[150+i*17,900],1.2)}
  // el cesto
  x.strokeStyle='rgba(60,50,40,.7)';x.lineWidth=2.4;x.strokeRect(330,780,120,90);
  x.fillStyle='rgba(30,26,22,.85)';x.font='italic 40px Bask';x.textAlign='left';x.fillText('Orléans, le 28 juin 1905',70,90);x.font='34px Hand';x.fillText('5 h 30 du matin',600,140);
  fakeText(x,70,980,760,5,34,91,null,'rgba(40,34,28,.45)');SKETCH=c}
function sketchShot(g,t){const u=t-LT(1);tableBG(ins);buildSketch();const k=ez(u,0,7.4);const s=lerp(.98,1.22,k),fx=lerp(SKW/2,470,k),fy=lerp(SKH/2,560,k);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(-.03,-.01,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(SKETCH,0,0);ins.shadowColor='transparent';
  // el nombre del reo (lo escribe en rojo cuando lo dice la voz) y la cabeza en el cesto
  writeOn(ins,'Henri Languille',90,1180,seg01(u,3.55,4.6),'700 64px Hand','rgba(176,24,24,.92)',1.2,17);
  const kc=seg01(u,5.6,6.4);if(kc>0){ins.strokeStyle='rgba(176,24,24,.9)';ins.lineWidth=5;ins.beginPath();for(let i=0;i<=60*kc;i++){const a=-2+i/60*6.6;ins.lineTo(390+Math.cos(a)*95,800+Math.sin(a)*70)}ins.stroke()}
  writeOn(ins,'«¡Languille!»',520,800,seg01(u,6.1,6.9),'700 58px Hand','rgba(176,24,24,.95)',1.4,23);
  stampTxt(ins,690,1100,.85*ez(u,.4,.7),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.55,sep:.25,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'ORLÉANS (FRANCIA) · 1905'}}
// ---- inserto 2: las notas del doctor Beaurieux (traducidas) y el cronómetro (u de la línea 2) ----
const NTW=900,NTH=1420;let NOTES=null;
function buildNotes(){if(NOTES)return;const [c,x]=OFF(NTW,NTH);paperClip(x,NTW,NTH,'rgb(232,224,204)',83);x.fillStyle='rgba(30,26,22,.85)';x.font='700 italic 34px Bask';x.textAlign='left';x.fillText('Observations — Dr Beaurieux',70,100);
  x.strokeStyle='rgba(120,90,60,.3)';x.lineWidth=1;for(let y=150;y<NTH-60;y+=46){x.beginPath();x.moveTo(60,y);x.lineTo(NTW-60,y);x.stroke()}fakeText(x,70,170,760,3,46,101,null,'rgba(50,40,32,.5)');NOTES=c}
function notesShot(g,t){const u=t-LT(2);tableBG(ins);buildNotes();const k=ez(u,0,8.6);const s=lerp(1.0,1.12,k);
  ins.save();insXf(ins,NTW/2,lerp(NTH*.5,NTH*.56,k),W/2,H*.52,s,lerp(.02,.0,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NOTES,0,0);ins.shadowColor='transparent';
  const ink='rgba(30,28,70,.9)',red='rgba(176,24,24,.95)';
  writeOn(ins,'«Los párpados se levantaron…»',70,600,seg01(u,.75,2.0),'700 50px Hand',ink,1,31);
  writeOn(ins,'«…y los ojos se fijaron en los míos»',70,692,seg01(u,2.1,3.2),'700 50px Hand',ink,1,37);
  writeOn(ins,'2ª vez: me miró otra vez',70,800,seg01(u,3.3,4.6),'700 50px Hand',ink,1,41);
  writeOn(ins,'3ª vez: nada',70,892,seg01(u,5.1,5.8),'700 50px Hand',ink,1,43);
  const kx=seg01(u,5.7,6.0);if(kx>0)penPath(ins,[[64,910],[360,870]],kx,red,4);
  // el cronómetro
  const cx=660,cy=1160,R=140,sw=seg01(u,6.4,7.6)*30;ins.fillStyle='rgb(200,200,196)';ins.beginPath();ins.arc(cx,cy,R+14,0,7);ins.fill();ins.fillStyle='rgb(246,244,236)';ins.beginPath();ins.arc(cx,cy,R,0,7);ins.fill();
  ins.fillStyle='rgb(180,180,176)';ins.fillRect(cx-16,cy-R-44,32,30);ins.strokeStyle='rgb(20,20,20)';for(let i=0;i<60;i++){const a=i/60*Math.PI*2-Math.PI/2,l=i%5?10:22;ins.lineWidth=i%5?1.5:3;ins.beginPath();ins.moveTo(cx+Math.cos(a)*(R-6),cy+Math.sin(a)*(R-6));ins.lineTo(cx+Math.cos(a)*(R-6-l),cy+Math.sin(a)*(R-6-l));ins.stroke()}
  ins.fillStyle='rgb(20,20,20)';ins.font='700 30px Inter';ins.textAlign='center';[0,15,30,45].forEach(n=>{const a=n/60*Math.PI*2-Math.PI/2;ins.fillText(String(n),cx+Math.cos(a)*(R-50),cy+Math.sin(a)*(R-50)+10)});
  const a=sw/60*Math.PI*2-Math.PI/2;ins.strokeStyle='rgb(190,20,20)';ins.lineWidth=4;ins.beginPath();ins.moveTo(cx,cy);ins.lineTo(cx+Math.cos(a)*(R-14),cy+Math.sin(a)*(R-14));ins.stroke();ins.fillStyle='rgb(20,20,20)';ins.beginPath();ins.arc(cx,cy,8,0,7);ins.fill();
  if(sw>0){ins.fillStyle='rgba(190,20,20,.16)';ins.beginPath();ins.moveTo(cx,cy);ins.arc(cx,cy,R-12,-Math.PI/2,a);ins.closePath();ins.fill()}
  writeOn(ins,'25–30 s',90,1190,seg01(u,6.7,7.5),'700 86px Hand',red,1.4,47);
  stampTxt(ins,300,1330,.85*ez(u,.3,.6),'RECREACIÓN',.08);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.55,sep:.2,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'INFORME DEL DR. BEAURIEUX · 1905'}}
// ================== PLANOS ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const WIDE=[.2,.75,.75],BTAB=[.35,.95,.93],HEAD1=[.3,.93,1.70],HEAD2=[.15,.93,1.62],BLADE=[.35,1.05,.95],PED=[PEDAL.x,.1,PEDAL.z],FLOORB=[.3,.25,-.1];
const SC={
  hook:(g,t)=>{const u=t-LT(0);cam1Shot(g,t,'hook',u,zat([[0,1.7,WIDE],[2.0,1.8,WIDE],[3.0,5.0,HEAD1],[4.5,5.2,HEAD1],[5.1,3.0,[-.4,.9,1.9]],[5.9,3.1,[-.35,.9,1.85]],[6.6,8.5,HEAD1],[8.0,9.0,HEAD1]],u))},
  real1:(g,t)=>sketchShot(g,t),real2:(g,t)=>notesShot(g,t),
  setup:(g,t)=>{const u=t-LT(3);cam1Shot(g,t,'setup',u,zat([[0,1.6,WIDE],[4.0,1.8,[.2,.9,.6]],[4.6,3.4,[.45,1.2,.35]],[5.8,3.4,[.45,1.2,.35]],[6.4,2.4,[.3,.9,.8]],[8.2,2.5,[.3,.9,.8]]],u))},
  jam:(g,t)=>{const u=t-LT(4);cam1Shot(g,t,'jam',u,zat([[0,1.7,WIDE],[1.0,1.8,WIDE],[1.5,3.0,[.35,1.0,.9]],[2.6,3.0,[.35,1.1,.7]],[3.8,3.8,[.35,1.0,.95]],[6.0,4.2,[.35,1.0,1.0]]],u))},
  drop:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'drop',u,zat([[0,4.2,[.35,1.0,1.0]],[.4,3.2,[.45,.6,.6]],[.62,3.6,BLADE],[1.4,5.5,[.32,.93,1.45]],[2.6,3.4,[.35,.9,.9]],[3.6,2.3,[.3,.55,.5]],[5.6,2.4,[.3,.5,.5]],[6.6,3.6,FLOORB],[8.8,3.8,FLOORB]],u))},
  call:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'call',u,zat([[0,2.0,[-.9,.8,1.2]],[1.3,3.0,[-.4,.9,1.9]],[2.1,3.1,[-.35,.9,1.85]],[2.6,8.5,HEAD1],[5.4,9.0,HEAD1]],u))},
  call2:(g,t)=>{const u=t-LT(7);cam1Shot(g,t,'call2',u,zat([[0,9.0,HEAD1],[.5,3.2,[-.35,.9,1.85]],[1.0,9.5,HEAD1],[2.6,9.5,HEAD1],[2.9,3.2,[-.35,.9,1.85]],[3.4,10,HEAD1],[4.9,10,HEAD1]],u))},
  after:(g,t)=>{const u=t-LT(8);cam1Shot(g,t,'after',u,zat([[0,1.6,WIDE],[1.4,1.7,WIDE],[3.3,4.0,[.35,.1,-.05]],[5.5,4.2,[.35,.1,-.05]]],u))},
  back:(g,t)=>{const u=t-LT(9);cam1Shot(g,t,'back',u,zat([[0,1.3,[-.6,.9,1.2]],[2.8,1.4,[-.6,.9,1.2]],[3.6,6.0,PED],[4.6,6.2,PED],[5.0,2.0,[-.4,1.0,1.1]],[5.6,2.0,[-.4,1.0,1.1]],[6.0,5.0,BTAB],[7.4,5.4,BTAB]],u))},
  walkie:(g,t)=>{const u=t-LT(10);cam2Shot(g,t,'walkie',u,zat([[0,1.0,[-.3,1.1,2.8]],[.4,1.0,[-.3,1.1,2.8]],[.9,2.4,[WALKIE[0],WALKIE[1]+.18,WALKIE[2]]],[1.4,1.0,[-.3,1.1,2.8]],[3.7,1.0,[-.3,1.1,2.8]],[4.3,2.0,[.25,1.05,2.85]],[6.8,2.1,[.25,1.05,2.85]]],u))},
  go:(g,t)=>{const u=t-LT(11);cam2Shot(g,t,'go',u,zat([[0,2.1,[.25,1.05,2.85]],[1.2,1.0,[-.3,1.1,2.8]],[3.6,1.0,[-.3,1.1,2.8]]],u))},
  climax:(g,t)=>{const u=t-LT(12);if(u>=X_STATIC){lostSignal(g,t,1);return}cam1Shot(g,t,'climax',u,zat([[0,1.5,WIDE],[3.6,1.7,WIDE],[4.4,2.8,[.2,1.0,.55]],[6.6,3.2,[.2,1.0,.75]],[7.8,3.8,[.2,1.0,.9]],[8.2,4.2,[.45,.5,.5]],[8.6,3.8,[.2,1.0,.95]],[9.2,2.2,WIDE],[9.9,2.3,WIDE],[10.6,8.0,HEAD2],[11.3,8.5,HEAD2]],u))},
  twist:(g,t)=>{const u=t-LT(13);cam1Shot(g,t,'twist',u,zat([[0,1.6,[-.6,.7,.4]],[1.5,1.7,[-.6,.7,.4]],[2.4,9.0,HEAD2],[4.9,9.5,HEAD2]],u))},
  end:(g,t)=>{const u=t-LT(14);cam1Shot(g,t,'end',u,zat([[0,1.5,WIDE],[3.0,1.6,WIDE],[9.89,6.0,HEAD2]],u));if(u>E_NAME)nameTitle(g,t,u-E_NAME)},
  last:(g,t)=>{const u=t-LT(15),v=u+9.89;if(v>=E_TITLE){titleCard(g,t,v-E_TITLE);return}if(v>=E_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'last',u,zat([[0,6.0,HEAD2],[.6,6.2,HEAD2],[1.2,10,HEAD2],[2.3,10.5,HEAD2]],u));nameTitle(g,t,v-E_NAME)}};
// el nombre, como un título del grabador (aparece letra a letra)
function nameTitle(g,t,k){const s='AITOR',n=Math.min(s.length,Math.floor(k/.16)+1);const fi=Math.floor(t*25),jit=hash(fi)>.85?(hash(fi*1.3)-.5)*16:0;g.save();g.font='230px VT';g.textAlign='center';g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=12;
  g.fillStyle='rgba(245,244,238,.95)';g.fillText(s.slice(0,n)+(n<s.length&&fi%2?'_':''),W/2+jit,1290);g.restore()}
// rótulos de las voces de la escena (las que no dice el narrador)
const VOX=[[LT(0)+5.34,'—¡Íñigo!'],[LT(6)+1.6,'—¡Íñigo!'],[LT(7)+.6,'—¡ÍÑIGO!'],[LT(7)+2.9,'—Íñigo…'],[LT(10)+4.25,'WALKIE: —Aitor.'],[LT(10)+5.75,'WALKIE: —Aitor.'],[LT(11)+2.7,'WALKIE: —Aitor…'],[LT(13)+1.85,'—¿Aitor?']];
function voxDraw(g,t){VOX.forEach(([a,s])=>{const k=t-a;if(k<0||k>1.15)return;g.save();g.globalAlpha=clamp(k/.08)*clamp((1.15-k)/.15);g.font='64px VT';g.textAlign='center';g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.9)';g.lineWidth=8;g.strokeText(s,W/2,1380);g.fillStyle='rgba(255,238,120,.97)';g.fillText(s,W/2,1380);g.restore()})}
// la cartela del final: el título y el número del capítulo
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'DI MI',830,200,k);big(g,'*NOMBRE*',1010,210,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 3/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 3 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
// los rótulos de las voces van por encima de todo lo del plano
Object.keys(SC).forEach(k=>{const f=SC[k];SC[k]=(g,t)=>{f(g,t);if(SHOT&&SHOT.kind!=='none')voxDraw(g,t)}});
window.COVER_AT=LT(0)+7.0;
window.DATE=()=>'';
const CUTS=[1,2,3,4,8,9,10,12,13,14].map(LT);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(15)+E_STATIC-9.89;
// ================== SONIDO (cada golpe, cada chorro y cada voz anclados a lo que se ve) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
// el micro va en la cámara: más cerca, más fuerte
const near1=p=>clamp(7.8/Math.hypot(p[0]-CAM1B.x,p[1]-CAM1B.y,p[2]-CAM1B.z),.4,1.6);
const P_SH=[.35,1.0,.9],P_TAB=[.3,.5,.5],P_FL=[.35,.2,-.3];
// ---------- ambientes por plano ----------
[[0,LT(1),'n16lit'],[LT(1),LT(3),'ins16'],[LT(3),LT(8),'n16lit'],[LT(8),LT(9),'n16day'],[LT(9),LT(10),'n16lit'],[LT(10),LT(12),'o16'],
 [LT(12),LT(12)+X_STATIC,'n16lit'],[LT(13),LT(14),'n16day'],[LT(14),LT(15)+E_STATIC-9.89,'n16ir']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- la noche del 14: el gancho y el tramo seguido de la cizalla (jam → drop → call → call2) son la misma grabación ----------
const T0H=DAYS.hook.s0-C_CUT,T0J=DAYS.jam.s0-C_CUT;
const WIN14=[[LT(0),LT(1),T0H],[LT(4),LT(8),T0J]];
function at14(tau,ty,o={}){WIN14.forEach(([a,b,t0])=>{const t=a+tau-t0;if(t<a-.001||t>=b-.03)return;const q=Object.assign({},o,{cut:b});
  if(o.endTau!==undefined){q.end=Math.min(b,t+o.endTau-tau);delete q.endTau}snd(t,ty,q)})}
function span14(tA,tB,ty,o={}){WIN14.forEach(([a,b,t0])=>{const s=Math.max(tA,t0),e=Math.min(tB,t0+b-a);if(e-s<.05)return;snd(a+s-t0,ty,Object.assign({},o,{tau0:s,end:a+e-t0,cut:b}))})}
// el plano del final (Aitor): lo mismo, desde el corte de las 02:16
const XB=LT(12)+X_STATIC;
function atX(tau,ty,o={}){const t=LT(12)+X_CUT+tau;if(t>=XB-.02)return;const q=Object.assign({},o,{cut:XB});if(o.endTau!==undefined){q.end=Math.min(XB,t+o.endTau-tau);delete q.endTau}snd(t,ty,q)}
function spanX(tA,tB,ty,o={}){const e=Math.min(tB,X_STATIC-X_CUT);if(e-tA<.05)return;snd(LT(12)+X_CUT+tA,ty,Object.assign({},o,{tau0:tA,end:LT(12)+X_CUT+e,cut:XB}))}
// lo que hace un cuerpo después del corte (los mismos tiempos que dibuja bodyP, headAt, sprayList y bladeDrips)
function bodySnd(E,S,ev){const pn=pan1(P_SH),ph=pan1(HEAD1),pp=pan1(PED),pf=pan1(P_FL);
  E(0,'k_cut',{mode:'flesh',v:1.15,pan:pn});E(0,'hit');E(.03,'z_sting',{gain:1});
  E(.18,'k_rise',{endTau:1.1,v:.9,pan:pn});E(.75,'k_pedal',{up:1,v:.7,pan:pp});
  [[.2,1],[.45,.45],[.7,.25]].forEach(([t,g])=>E(t,'k_splat',{v:g,pan:ph}));E(.72,'k_slide',{endTau:.95,v:.4,wet:1,pan:ph});
  S(.1,8,'k_spray',{v:1,pan:pn});S(.9,40,'k_stream',{v:1,pan:pan1(P_TAB)});
  // las convulsiones: el pie que hace bailar el pedal y las manos que golpean la mesa
  for(let k=0;;k++){const t=(Math.PI/2+k*Math.PI)/11;if(t>1.6)break;E(t,'k_pedal',{rattle:1,v:Math.exp(-t*1.4),pan:pp})}
  [8.5,10.2].forEach(w=>{for(let k=1;;k++){const t=k*Math.PI/w;if(t>1.6)break;E(t,'k_slap',{v:Math.exp(-t*1.4),pan:pn})}});
  // resbala, rodillas, cae de bruces en su charco
  E(B_SLIDE[0],'k_slide',{endTau:B_SLIDE[1],v:1,wet:1,pan:pn});E(B_KNEEL[1]-.05,'k_thud',{w:1,pan:pf});E(B_KNEEL[1]-.03,'k_splat',{big:1,v:.4,pan:pf});
  E(B_DOWN[1]-.02,'k_thud',{w:1.7,pan:pf});E(B_DOWN[1],'k_splat',{big:1,v:1,pan:pf});
  // los espasmos de las piernas
  const tw=tau=>Math.max(0,Math.sin(tau*13))*Math.max(0,Math.sin(tau*2.3+1))*Math.exp(-(tau-B_DOWN[1])/3.5);
  for(let tau=B_DOWN[1]+.02,pv=0,pp2=0;tau<30;tau+=.01){const v=tw(tau);if(pv>v&&pv>pp2&&pv>.15)E(tau-.01,'k_twitch',{v:pv*1.2,pan:pf});pp2=pv;pv=v}
  // los goterones de la cuchilla en el charco de la mesa
  for(let i=0;i<26;i++){const t0=.35+i*.33+hash(i*3.1+ev.seed)*.25,Ev=ev.E(t0),fall=Math.sqrt(2*Math.max(.01,Ev-SH.ty)/9.8);E(t0+fall,'k_drip',{v:.9,pan:pn})}}
bodySnd(at14,span14,EV1);bodySnd(atX,spanX,EV2);
// ---------- antes del corte (jam): Aitor se va a la oficina, la chapa se atasca, el protector, Íñigo se asoma, el pedal ----------
{const pn=pan1(P_SH),pp=pan1(PED);
  for(let t=J_AITOR_OUT[0]+.1,k=0;t<J_AITOR_OUT[1];t+=.52,k++)at14(t,'step',{surf:'boot',gain:.9-.1*k});
  at14(J_STUCK[0]-.2,'k_pedal',{v:1,pan:pp});at14(J_STUCK[0],'k_stall',{endTau:J_STUCK[1]+.3,v:1,pan:pn});at14(J_STUCK[0]+.25,'k_bend',{v:1,pan:pn});
  at14(J_STUCK[0]+.3,'k_pedal',{up:1,v:.7,pan:pp});
  at14(J_GUARD[0],'k_guard',{endTau:J_GUARD[1],v:1,pan:pn});at14(J_LEAN[0],'k_cloth',{endTau:J_LEAN[1],v:1,pan:pn});at14(J_LEAN[0]+.05,'step',{surf:'boot',gain:.5});
  at14(J_FOOT[0],'k_twitch',{v:.9,pan:pp});at14(-.22,'k_pedal',{v:1.1,pan:pp});at14(-1.4,'sub',{endTau:0,cut:0})}
// ---------- Aitor vuelve corriendo, se tira al suelo y grita su nombre; la cabeza abre los ojos, mueve los labios y se apaga ----------
{const steps=[];for(let t=A_RUN[0]+.05;t<A_RUN[1];t+=.3)steps.push(t);steps.forEach((t,i)=>at14(t,'step',{surf:i>=steps.length-2?'wet':'boot',gain:1.1}));
  at14(A_CROUCH[1]-.05,'k_kneel',{v:1,pan:pan1([CROUCH[0],.2,CROUCH[1]])});
  [[SHOUT[0],'00',1],[SHOUT[1],'01',1.05],[SHOUT[2],'02',.75]].forEach(([t,f,v])=>at14(t,'k_vx',{file:`w/s16/vx/${f}.wav`,fx:'hall',pitch:1.04,v,lvl:.85,pan:pan1([CROUCH[0],1,CROUCH[1]])}));
  at14(EYES_OPEN-.7,'sub',{endTau:EYES_OPEN});at14(EYES_OPEN,'k_lid',{v:1,pan:pan1(HEAD1)});at14(EYES_OPEN+.02,'z_sting',{gain:1});at14(EYES_OPEN,'hit2');
  [.15,.5,.85].forEach(d=>at14(LIPS[0]+d,'k_lips',{v:.9,pan:pan1(HEAD1)}));at14(LIPS[0]-.4,'sub',{endTau:LIPS[0]+.05});
  at14(GLAZE[0],'tinnitus',{endTau:GLAZE[0]+2.4})}
// ---------- la chapa de la primera noche (setup): la empujan, el pedal, la cuchilla corta, el trozo cae ----------
{const t0=LT(3),pn=pan1(P_SH),tc=6.7;snd(t0+.5,'k_scrape',{end:t0+4.0,v:1,pan:pn});snd(t0+tc-.28,'k_pedal',{v:1,pan:pan1(PED)});
  snd(t0+tc,'k_cut',{mode:'sheet',v:1,pan:pn});snd(t0+tc+.25,'k_clang',{v:1,pan:pan1([.3,.85,1.3])});snd(t0+tc+.18,'k_rise',{end:t0+tc+1.1,v:.9,pan:pn});
  snd(t0+tc+.75,'k_pedal',{up:1,v:.7,pan:pan1(PED)})}
// ---------- el día 18: friegan ----------
{const t0=LT(8),pm=pan1([.35,0,-.1]);snd(t0+.05,'k_bucket',{v:.6,pan:pan1([1.25,.2,-.55])});
  const ex=[0];for(let k=0;;k++){const u=(Math.PI/2+k*Math.PI)/2.4;if(u>LT(9)-t0)break;ex.push(u)}ex.forEach((u,i)=>{const b=i+1<ex.length?ex[i+1]:LT(9)-t0;snd(t0+u,'k_mop',{end:t0+b,v:1,pan:pm})})}
// ---------- un mes después: el pedal baja solo, la cuchilla en vacío, sale manchada ----------
{const t0=LT(9),pn=pan1(P_SH),pp=pan1(PED);snd(t0+3.2,'sub',{end:t0+4.03,cut:t0+4.05});snd(t0+4.05,'k_pedal',{v:1.2,pan:pp});snd(t0+4.06,'hit2');snd(t0+4.1,'k_cloth',{end:t0+4.5,v:.8,pan:pan1([-2.55,1,3])});
  snd(t0+5.42,'k_cut',{mode:'empty',v:1.15,pan:pn});snd(t0+5.42,'hit');snd(t0+5.45,'z_sting',{gain:1.1});snd(t0+5.6,'k_rise',{end:t0+6.52,v:.9,pan:pn});snd(t0+6.35,'k_pedal',{up:1,v:.7,pan:pp});
  [5.55,5.85].forEach(u=>snd(t0+u,'step',{surf:'boot',gain:.7}));
  const ev={seed:91,E:tau=>ramE(tau+5.42,5.42)};for(let i=0;i<26;i++){const a=.35+i*.33+hash(i*3.1+ev.seed)*.25,Ev=ev.E(a),fall=Math.sqrt(2*Math.max(.01,Ev-SH.ty)/9.8),t=t0+5.42+a+fall;if(t<LT(10)-.05)snd(t,'k_drip',{v:.9,pan:pn,cut:LT(10)})}}
// ---------- la oficina: la puerta, los pasos, y el walkie que dice su nombre ----------
function rxSnd(t0,a,b,file,pitch){const pw=pan2(WALKIE);snd(t0+a,'k_squelch',{v:1,pan:pw});snd(t0+a,'k_rx',{end:t0+b,v:1,pan:pw});if(file)snd(t0+a+.06,'k_vx',{file,fx:'radio',pitch,v:1,lvl:.85,pan:pw});snd(t0+b,'k_squelch',{off:1,v:1,pan:pw})}
{const t0=LT(10),pd=pan2([OX0,1,1.6]);rxSnd(t0,.45,.9);snd(t0+.85,'z_handle',{pan:pd,gain:.5});snd(t0+.9,'z_door',{end:t0+1.25,pan:pd,gain:.55});
  [1.35,1.85,2.35].forEach(u=>snd(t0+u,'step',{surf:'tile',gain:.75}));snd(t0+3.0,'z_door',{end:t0+3.6,pan:pd,gain:.3});snd(t0+4.3,'k_cloth',{end:t0+4.9,v:.6,pan:pan2([-.1,1,2.2])});
  rxSnd(t0,4.25,5.03,'w/s16/vx/03.wav',.97);rxSnd(t0,5.75,6.49,'w/s16/vx/04.wav',.95)}
{const t0=LT(11),pd=pan2([OX0,1,1.6]);rxSnd(t0,.45,.9);[2.45,2.95,3.45].forEach(u=>snd(t0+u,'step',{surf:'tile',gain:.7}));snd(t0+2.4,'z_door',{end:t0+2.9,pan:pd,gain:.4});
  rxSnd(t0,2.7,3.52,'w/s16/vx/05.wav',.93)}
// ---------- 15-04, 02:16: Aitor va solo a la cizalla ----------
{const t0=LT(12),pn=pan1(P_SH),pp=pan1(PED);for(let u=X_WALK[0]+.25;u<X_WALK[1];u+=.62)snd(t0+u,'step',{surf:'boot',gain:.75});
  snd(t0+X_TAPE[0]+.25,'k_tape',{v:1,pan:pan1([.2,1,.3])});snd(t0+X_GUARD[0],'k_guard',{end:t0+X_GUARD[1],v:1,pan:pn});snd(t0+X_LEAN[0],'k_cloth',{end:t0+X_LEAN[1],v:1,pan:pn});
  snd(t0+X_FOOT[0],'k_twitch',{v:.9,pan:pp});snd(t0+X_CUT-.28,'k_pedal',{v:1.1,pan:pp});snd(t0+X_CUT-1.2,'sub',{end:t0+X_CUT,cut:t0+X_CUT+.02});
  snd(XB,'z_tapecut');snd(XB,'z_static',{end:LT(13)});snd(XB,'hit2')}
// ---------- por la mañana: Maite lo encuentra ----------
{const t0=LT(13),pm=pan1([-1.75,1.5,-.55]);for(let u=M_WALK[0]+.15;u<M_WALK[1];u+=.45)snd(t0+u,'step',{surf:'heel',gain:.6});
  snd(t0+M_CALL,'k_vx',{file:'w/s16/vxf/m/00.wav',fx:'hall',v:1,lvl:.5,pan:pm});snd(t0+M_EYES-.65,'sub',{end:t0+M_EYES,cut:t0+M_EYES+.03});snd(t0+M_EYES,'k_lid',{v:1,pan:pan1(HEAD2)});
  snd(t0+M_EYES,'hit2');snd(t0+M_EYES+.02,'z_sting',{gain:1});snd(t0+M_EYES+.38,'z_gasp',{gain:.7,pan:pm})}
// ---------- 2026: el nombre en pantalla, los ojos, la señal que se corta y la cartela ----------
{const t0=LT(14),t1=LT(15)-9.89;for(let i=0;i<5;i++)snd(t0+E_NAME+i*.16,'k_osd',{v:1});
  snd(t1+E_EYES-.7,'sub',{end:t1+E_EYES,cut:t1+E_EYES+.03});snd(t1+E_EYES,'k_lid',{v:1.2,pan:pan1(HEAD2)});snd(t1+E_EYES,'hit2');snd(t1+E_EYES+.02,'z_sting',{gain:1.1});
  snd(t1+E_STATIC,'z_tapecut');snd(t1+E_STATIC,'z_static',{end:t1+E_TITLE+.15});snd(t1+E_STATIC,'hit2');snd(t1+E_TITLE,'w_title');snd(t1+E_TITLE,'hit')}
// ---------- los insertos: el croquis de 1905 y las notas de Beaurieux ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.5,'z_stamp');snd(t0+3.55,'z_marker',{end:t0+4.6,pan:-.1});snd(t0+5.1,'sub',{end:t0+5.6,cut:t0+5.62});snd(t0+5.6,'hit2');
  snd(t0+5.6,'z_marker',{end:t0+6.9,pan:.15})}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.4,'z_stamp');[[.75,2.0],[2.1,3.2],[3.3,4.6],[5.1,5.8]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.28}));
  snd(t0+5.7,'z_marker',{end:t0+6.0,gain:.8});snd(t0+6.4,'k_watch',{end:t0+7.6,v:1});snd(t0+6.7,'z_marker',{end:t0+7.5,pan:-.2});snd(t0+7.6,'hit2')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
