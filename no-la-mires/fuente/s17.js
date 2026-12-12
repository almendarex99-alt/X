// S17 · "NO LA MIRES" · Nº 4/100 — short vertical de terror ANALÓGICO SANGRIENTO (tipo B de la rotación): cámaras de vigilancia en
// blanco y negro e infrarrojos de un piso, 1999. CAM 1 encima del armario del dormitorio, mirando a la cama; CAM 2 en el salón, detrás
// del sofá, mirando a la tele y al vídeo VHS.
// Hecho real de partida: hematidrosis. En 2017 dos dermatólogos de Florencia publicaron el caso de una mujer de 21 años que llevaba
// 3 años sangrando por la cara y las palmas sin heridas, a veces dormida o haciendo ejercicio; los episodios más intensos llegaban con
// estrés emocional intenso y duraban de 1 a 5 minutos; mejoró con propranolol. El resto (Marta, la cinta, el salón) es ficción.
// En IR la sangre se ve negra y brilla mojada con los LED de la cámara.
window.CINE=1;window.GRADE='rgba(150,150,150,.03)';window.COVER_TEXT=['NO LA','*MIRES*'];window.COVER_TAG='Nº 4/100';window.COVER_Y=[500,710];window.COVER_TAG_Y=105;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
// day: 15 = 15-03-1999 … 9009 = 09-12-2026. s0 = hora del grabador en u = 0 (u = segundos desde el inicio de la línea).
const T307=hms(3,7,0);
const DAYS={
  setup:{date:'15-03-1999',day:15,s0:hms(10,42,10),mode:'day',cam:1},
  cam:{date:'16-03-1999',day:16,s0:T307-3.0,mode:'ir',cam:1},
  eyes:{date:'16-03-1999',day:16,s0:0,mode:'ir',cam:1},
  hook:{date:'16-03-1999',day:16,s0:hms(3,9,12),mode:'ir',cam:1},
  test:{date:'17-03-1999',day:17,s0:hms(3,6,38),mode:'tv',cam:2},
  proof:{date:'17-03-1999',day:17,s0:0,mode:'tv',cam:2},
  realize:{date:'17-03-1999',day:17,s0:0,mode:'tv',cam:2},
  brother:{date:'18-03-1999',day:18,s0:hms(3,6,51),mode:'tv',cam:2},
  climax:{date:'18-03-1999',day:18,s0:hms(3,8,40),mode:'ir',cam:1},
  after:{date:'19-03-1999',day:19,s0:hms(8,12,30),mode:'day',cam:1},
  after2:{date:'26-03-1999',day:26,s0:hms(17,40,12),mode:'sday',cam:2},
  twist:{date:'09-12-2026',day:9009,s0:0,mode:'ir',cam:1},
  end:{date:'09-12-2026',day:9009,s0:0,mode:'ir',cam:1},
  last:{date:'09-12-2026',day:9009,s0:0,mode:'ir',cam:1}};
// grabaciones seguidas: la hora continúa de una línea a la siguiente
DAYS.eyes.s0=DAYS.cam.s0+(LT(5)-LT(4));
DAYS.proof.s0=DAYS.test.s0+(LT(7)-LT(6));DAYS.realize.s0=DAYS.test.s0+(LT(8)-LT(6));
DAYS.end.s0=T307-.5;DAYS.twist.s0=DAYS.end.s0-(LT(14)-LT(13));DAYS.last.s0=DAYS.end.s0+(LT(15)-LT(14));
DAYS.after2.s0=hms(17,40,12);
const clockOf=(mo,u)=>DAYS[mo].s0+u;
// la noche del 17: el vídeo (PLAY en test u=2.3; STOP y PLAY en proof u=3.83 / 4.88), en segundos de reloj
const V_PLAY0=DAYS.test.s0+2.3,V_STOP=DAYS.proof.s0+3.83,V_PLAY1=DAYS.proof.s0+4.88;
// la cinta empieza a las 03:06:57 de la noche del 16 (tapeT = hora de la cinta)
const TAPE0=T307-3.0;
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
// ================== MARTA, ÉL Y SU HERMANO; LA CARA Y LA SANGRE ==================
// Marta: camiseta larga clara, piernas al aire, pelo largo oscuro (en 2026, gris). Él y su hermano: ropa de casa oscura.
const MAR={s:.95,skin:[228,200,180],top:[200,198,192],pants:[228,200,180],shoe:null,hair:'#16110d',sleeve:'short',kind:'civ',hairF:.05,hairU:.05,hairR:1.0};
const MAR26=Object.assign({},MAR,{hair:'#a4a09a',skin:[222,196,178],top:[150,154,162]});
const NAR={s:1,skin:[206,170,146],top:[70,72,80],pants:[52,54,62],shoe:[34,30,28],hair:'#2a221c',sleeve:'long',kind:'civ',hairF:.04,hairU:.06,hairR:.98};
const HER={s:1.03,skin:[200,164,140],top:[132,122,108],pants:[48,50,60],shoe:[30,28,26],hair:'#1c1814',sleeve:'long',kind:'civ',hairF:.035,hairU:.055,hairR:.99};
// la cabeza normal no se dibuja si se pide (la de Marta la pinta faceHead)
skHead=(orig=>function(g,K,J,cfg,lt,o){if(o&&o.noHead)return;return orig(g,K,J,cfg,lt,o)})(skHead);
// ---------- poses (las mismas herramientas que en el Nº 3) ----------
function pmix(A,B,k){if(k<=0)return A;if(k>=1)return B;const o={};new Set([...Object.keys(A),...Object.keys(B)]).forEach(q=>{const a=A[q],b=B[q];
  if(a==null||b==null){o[q]=k<.5?a:b;return}if(typeof a==='number'){o[q]=lerp(a,b,k);return}
  if(Array.isArray(a)&&typeof a[0]==='number'){o[q]=vM(a,b,k);return}if(Array.isArray(a)){o[q]=a.map((x,i)=>x&&b[i]?vM(x,b[i],k):(k<.5?x:b[i]));return}o[q]=k<.5?a:b});return o}
function kf(list,t){if(t<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(t<t1)return pmix(a,b,ease((t-t0)/(t1-t0)))}return list[list.length-1][1]}
function toP(P){const p=Object.assign({},P);p.frame=frRot(skFrame(P.yaw||0,P.pitch||0,0),P.side||0,0,0);return p}
const lookAtP=(p,P,cfg,k=1)=>{const J=skJoints(toP(Object.assign({},p,{hy:0,hp:0})),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.3,1.3),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.9,.9),k);return p};
function walkP16(G,cfg,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,cfg),up=J0.up,sw=G.swing||0;const a=o.slow?.4:1;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw*a+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw*a+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
function figItem16(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{skDraw(g,K,J,cfg,o);if(o.post)o.post(g,K,J)}}}
// sentado en un sofá (o en el borde de la cama): pies en el suelo, manos en los muslos
function sitP(x,z,yaw,cfg,o={}){const fr=skFrame(yaw),F=fr.F,R=fr.R,f0=[x,.075,z];
  const p={x,z,yaw,py:o.py??.5,pitch:o.pitch??-.14,hunch:o.hunch??.1,tw:o.tw||0,hy:o.hy||0,hp:o.hp??.05,hr:o.hr||0,
    feet:[vC(f0,F,.5,R,-.13),vC(f0,F,.48,R,.13)],knee:[vC([0,0,0],F,1,[0,1,0],.5),vC([0,0,0],F,1,[0,1,0],.5)]};
  const J0=skJoints(toP(p),cfg),kn=vC(J0.pel,F,.34,[0,1,0],.06);p.hands=[vC(kn,R,-.13),vC(kn,R,.13)];p.elb=[vC([0,0,0],R,-.6,[0,1,0],-.3),vC([0,0,0],R,.6,[0,1,0],-.3)];return p}
// ---------- polígonos sobre superficies ----------
function polySY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],typeof y==='function'?y(p[0],p[1]):y,p[1]));if(s.some(p=>!p))return;const n=s.length,m=i=>{const A=s[i%n],B=s[(i+1)%n];return[(A[0]+B[0])/2,(A[1]+B[1])/2]};g.fillStyle=col;g.beginPath();let q=m(n-1);g.moveTo(q[0],q[1]);for(let i=0;i<n;i++){q=m(i);g.quadraticCurveTo(s[i][0],s[i][1],q[0],q[1])}g.closePath();g.fill()}
function polyY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
// mancha de bordes suaves (armónicos) sobre una superficie de altura y(x,z)
function stainY(g,K,cx,cz,r,seed,col,y,sx=1,blur=0){if(r<.004)return;if(blur){const q=K.P(cx,typeof y==='function'?y(cx,cz):y,cz);if(q)g.filter=`blur(${Math.max(.5,blur*K.F/q[2]).toFixed(1)}px)`}const pts=[],f=[1,2,3,4].map(i=>hash(seed+i*.37)*6.28);for(let i=0;i<34;i++){const a=i/34*Math.PI*2,rr=r*(1+.16*Math.sin(2*a+f[0])+.1*Math.sin(3*a+f[1])+.06*Math.sin(5*a+f[2])+.04*Math.sin(9*a+f[3]));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}polySY(g,K,pts,col,y);if(blur)g.filter='none'}
// la sangre: negra en IR (y en blanco y negro), con brillo húmedo de los LED de la cámara
const BLD=(a,ir)=>ir?`rgba(16,15,15,${a})`:`rgba(64,8,8,${a})`;
const BLD2=(a,ir)=>ir?`rgba(34,32,32,${a})`:`rgba(90,14,14,${a})`;
// ---------- los poros (dónde salen las gotas en la cara) ----------
// coordenadas locales de la cabeza (f hacia delante, u hacia arriba, r a la derecha), sobre una esfera de radio ~ .1
const PORES=(()=>{const out=[];for(let i=0;i<320&&out.length<230;i++){const h1=hash(i*1.37+.11),h2=hash(i*2.71+.23),h3=hash(i*3.91+.37),h4=hash(i*5.13+.41),h5=hash(i*6.7+.53);
  const th=Math.acos(1-h1*(1-Math.cos(1.25))),ph=h2*Math.PI*2;const f=Math.cos(th),r=Math.sin(th)*Math.cos(ph)*.9,u=Math.sin(th)*Math.sin(ph)*1.05+.02;
  if(Math.abs(u*.1-.012)<.013&&Math.abs(Math.abs(r*.1)-.036)<.022)continue;if(Math.abs(u*.1+.062)<.012&&Math.abs(r*.1)<.019)continue;
  out.push({f,u,r,s:Math.pow(h3,1.1),sz:.0011+.0034*h4*h4,run:h5,seed:i})}return out})();
// el pelo: puntos de la esfera de la cabeza donde hay pelo (la frente despejada, la cara y el cuello no)
const HAIRP=(()=>{const o=[];for(let i=0;i<300;i++){const u=1-2*hash(i*.731+.3),a=hash(i*1.913+.7)*Math.PI*2,s=Math.sqrt(1-u*u),f=s*Math.cos(a),r=s*Math.sin(a);
  const face=f>.18&&u<.48-.25*r*r&&u>-.95;if(face||u<-.45)continue;o.push({f,u,r,k:hash(i*3.3)})}return o})();
// un reguero que baja por la superficie de la cabeza siguiendo la gravedad (n0: dirección desde el centro)
function runOnHead(c,n0,L,rad){const pts=[vC(c,n0,rad)];let n=n0.slice(),d=0;const ds=.006;
  const sd=n0[0]*7.3+n0[2]*3.1;while(d<L){const tx=n[1]*n[0],ty=-1+n[1]*n[1],tz=n[1]*n[2],tl=Math.hypot(tx,ty,tz);if(tl<.06)break;const t=[tx/tl,ty/tl,tz/tl],side=vN(vX(n,t)),w=.14*Math.sin(d*55+sd);
    n=vN(vC(n,t,ds/rad,side,w*ds/rad));d+=ds;pts.push(vC(c,n,rad))}return pts}
// dibuja un reguero proyectado: grosor w0 → w1 (metros); se corta donde deja de verse (por detrás de la cabeza)
function streak(g,K,c,pts,w0,w1,ir,a=.92,camP){if(pts.length<2)return;const S=[];for(let i=0;i<pts.length;i++){const p=pts[i];if(camP){const n=vN(vS(p,c)),v=vN(vS(camP,p));if(vD(n,v)<-.02)break}const q=K.P(...p);if(!q)break;S.push(q)}
  if(S.length<2)return;g.lineCap='round';g.lineJoin='round';const n=S.length;
  for(let i=1;i<n;i++){const k=i/(n-1),w=lerp(w0,w1,k)*K.F/S[i][2];g.strokeStyle=BLD(a,ir);g.lineWidth=Math.max(.7,w);g.beginPath();g.moveTo(S[i-1][0],S[i-1][1]);g.lineTo(S[i][0],S[i][1]);g.stroke()}
  // la gota que cuelga al final
  const e=S[n-1],we=w1*K.F/e[2]*1.25;g.fillStyle=BLD(a,ir);g.beginPath();g.arc(e[0],e[1],Math.max(.8,we*.62),0,7);g.fill();
  // el brillo húmedo
  if(w0*K.F/S[0][2]>2.5){g.strokeStyle=ir?'rgba(235,235,235,.2)':'rgba(255,220,220,.14)';g.lineWidth=Math.max(.5,w0*K.F/S[0][2]*.28);g.beginPath();S.forEach((q,i)=>i?g.lineTo(q[0]-.6,q[1]-.6):g.moveTo(q[0]-.6,q[1]-.6));g.stroke()}}
// ---------- la cara ----------
// c: centro de la cabeza; fr {R,U,F}; o: lid (0 cerrado..1 abierto), look [x,y,z], glow, ir, B (sangre por los poros), tears, nose, mouthB,
// eyeB (ojos llenos de sangre), mouth (abrir), hairBack (pelo largo cayendo, de pie), squint
function faceHead(g,K,c,fr,cfg,lt,o={}){const {R,U,F}=fr,q=K.P(...c);if(!q)return;const sc=K.F/q[2],r=.1*sc*(cfg.s||1);const ir=!!o.ir;
  const sk0=cfg.skin,sk=m=>rgbm(sk0,m*lt);const cam=K.c,camP=[cam.x,cam.y,cam.z],toC=vN(vS(camP,c)),fv=vD(F,toC),rv=vD(R,toC);
  const P3=(f,u,rr)=>K.P(...vC(c,F,f,U,u,R,rr));const up=P3(0,.1,0),ang=up?Math.atan2(up[0]-q[0],-(up[1]-q[1])):0;
  // el pelo largo por detrás (de pie)
  if(o.hairBack){const a=P3(-.03,.02,0),b=P3(-.06,-.2,0);if(a&&b){g.fillStyle=cfg.hair;capsule(g,a,b,r*.9,r*.7);const s1=P3(-.01,-.1,-.08),s2=P3(-.01,-.1,.08);[s1,s2].forEach(s=>{if(s){g.beginPath();g.ellipse(s[0],s[1],r*.32,r*.75,ang,0,7);g.fill()}})}}
  // la mandíbula y el cráneo
  const jw=P3(.03,-.045,0);if(jw){g.fillStyle=sk(.8);g.beginPath();g.ellipse(jw[0],jw[1],r*.5,r*.5,0,0,7);g.fill()}
  g.save();g.translate(q[0],q[1]);g.rotate(ang);const gr=g.createRadialGradient(-r*.2,-r*.3,r*.1,0,0,r*1.15);gr.addColorStop(0,sk(1.06));gr.addColorStop(.7,sk(.84));gr.addColorStop(1,sk(.55));g.fillStyle=gr;g.beginPath();g.ellipse(0,0,r*.84,r*1.03,0,0,7);g.fill();g.restore();
  [-1,1].forEach(sd=>{if(sd*rv<-.25)return;const e=P3(-.005,-.005,sd*.081);if(!e)return;g.fillStyle=sk(.6);g.beginPath();g.ellipse(e[0],e[1],r*.11*Math.max(.35,Math.abs(fv)+.2),r*.19,ang,0,7);g.fill()});
  // el pelo de la cabeza: manchas sobre la esfera que se ven desde la cámara
  if(cfg.hair){const hcol=cfg.hair;for(const h of HAIRP){const n=vN(vC([0,0,0],F,h.f,U,h.u,R,h.r)),p=vC(c,F,h.f*.098,U,h.u*.104+.004,R,h.r*.09);if(vD(n,vN(vS(camP,p)))<-.08)continue;const s2=K.P(...p);if(!s2)continue;
    g.fillStyle=h.k>.85?(hcol==='#a4a09a'?'#c4c0ba':'#3a302a'):hcol;g.beginPath();g.arc(s2[0],s2[1],Math.max(1,.023*K.F/s2[2]),0,7);g.fill()}}
  if(fv<=.02)return;
  const al=clamp((fv-.02)/.3),fx=Math.max(.3,fv);g.save();g.globalAlpha=al;
  // pómulos y cuencas (en IR, la cara muy blanca y las cuencas negras)
  [-1,1].forEach(sd=>{const ck=P3(.07,-.03,sd*.05);if(ck){const s2=g.createRadialGradient(ck[0],ck[1],0,ck[0],ck[1],r*.35);s2.addColorStop(0,`rgba(255,255,255,${ir?.1:.05})`);s2.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s2;g.beginPath();g.arc(ck[0],ck[1],r*.35,0,7);g.fill()}});
  [-1,1].forEach(sd=>{const e=P3(.08,.012,sd*.036);if(!e)return;
    const so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.32);so.addColorStop(0,`rgba(30,22,20,${(ir?.55:.4)+.2*clamp(o.lid??0)})`);so.addColorStop(1,'rgba(30,22,20,0)');g.fillStyle=so;g.beginPath();g.arc(e[0],e[1],r*.32,0,7);g.fill();
    const lid=clamp(o.lid??0),ew=r*.17,eh=r*.1*(1-.3*(o.squint||0));g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1);
    if(lid>.04){g.save();g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.quadraticCurveTo(0,eh*1.1*Math.min(1,lid*1.4),-ew,0);g.closePath();g.clip();
      const eb=clamp(o.eyeB||0);g.fillStyle=ir?`rgb(${lerp(176,30,eb)|0},${lerp(176,28,eb)|0},${lerp(172,28,eb)|0})`:rgbm(vM([236,224,214],[90,10,10],eb),lt);g.fillRect(-ew,-eh*2,ew*2,eh*4);
      // sombra del párpado de arriba sobre el ojo
      const sg=g.createLinearGradient(0,-eh*1.2,0,eh*.4);sg.addColorStop(0,'rgba(0,0,0,.55)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.fillRect(-ew,-eh*2,ew*2,eh*3);
      let ox=0,oy=0;if(o.look){const ep=vC(c,F,.082,U,.012,R,sd*.036),d=vN(vS(o.look,ep));ox=clamp(vD(d,R)*1.3,-.8,.8)*ew*.45/fx;oy=-clamp(vD(d,U)*1.3,-.8,.8)*eh*.5}
      const ir2=r*.07,pu=r*(ir?.036:.028);g.fillStyle=ir?'rgb(146,146,144)':rgbm([80,58,42],lt);g.beginPath();g.arc(ox,oy,ir2,0,7);g.fill();g.strokeStyle='rgba(20,20,20,.6)';g.lineWidth=Math.max(.6,r*.01);g.stroke();
      g.fillStyle='rgb(6,6,6)';g.beginPath();g.arc(ox,oy,pu,0,7);g.fill();
      // el reflejo del LED de la cámara (y, si mira a la cámara, la pupila que devuelve la luz)
      g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(ox-ir2*.3,oy-ir2*.35,Math.max(.8,r*.017),0,7);g.fill();
      if(o.glow>0){g.fillStyle=`rgba(250,250,250,${.95*o.glow})`;g.beginPath();g.arc(ox,oy,pu*.82,0,7);g.fill()}
      g.restore();
      if(o.glow>0){g.restore();const gx=e[0]+ox*fx*Math.cos(ang)-oy*Math.sin(ang),gy=e[1]+ox*fx*Math.sin(ang)+oy*Math.cos(ang);glowAt(g,gx,gy,Math.max(4,r*.22),[255,255,255],.55*o.glow*lid);g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1)}
      g.strokeStyle=rgbm([34,22,18],lt);g.lineWidth=Math.max(.8,r*.035);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.stroke()}
    else{const lg=g.createLinearGradient(0,-eh*1.4,0,eh*.4);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(40,26,20,.28)');g.fillStyle=lg;g.beginPath();g.moveTo(-ew*1.05,0);g.quadraticCurveTo(0,-eh*1.5,ew*1.05,0);g.quadraticCurveTo(0,eh*.55,-ew*1.05,0);g.fill();
      g.strokeStyle=rgbma([36,24,20],lt,.85);g.lineWidth=Math.max(.8,r*.026);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,eh*.55,ew,0);g.stroke();g.strokeStyle=rgbma([30,20,16],lt,.5);g.lineWidth=Math.max(.5,r*.012);for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(k*ew*.3,eh*.42);g.lineTo(k*ew*.33,eh*.62);g.stroke()}}
    g.restore()});
  // cejas, nariz, boca
  [-1,1].forEach(sd=>{const b0=P3(.088,.045,sd*.016),b1=P3(.08,.05,sd*.056);if(b0&&b1){g.strokeStyle=cfg.hair==='#a4a09a'?'rgba(120,116,110,.9)':'rgba(30,22,18,.85)';g.lineWidth=Math.max(1,r*.055);g.lineCap='round';g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}});
  // la nariz: sombra a un lado, la punta con brillo y las aletas
  {const sd=rv>0?-1:1,n0=P3(.096,.004,sd*.008),n1=P3(.11,-.03,sd*.014),tp=P3(.118,-.03,0);if(n0&&n1){g.strokeStyle='rgba(40,28,24,.28)';g.lineWidth=Math.max(1,r*.05);g.lineCap='round';g.beginPath();g.moveTo(n0[0],n0[1]);g.lineTo(n1[0],n1[1]);g.stroke()}
    if(tp){g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(tp[0],tp[1],r*.04,0,7);g.fill()}
    [-1,1].forEach(k=>{const ns=P3(.105,-.042,k*.013);if(ns){g.fillStyle='rgba(18,12,10,.75)';g.beginPath();g.ellipse(ns[0],ns[1],r*.026,r*.014,ang+k*.3,0,7);g.fill()}});
    const ph=P3(.1,-.05,0);if(ph){g.strokeStyle='rgba(40,28,24,.2)';g.lineWidth=Math.max(.6,r*.02);g.beginPath();g.moveTo(ph[0],ph[1]-r*.02);g.lineTo(ph[0],ph[1]+r*.05);g.stroke()}}
  const m=P3(.088,-.062,0);if(m){const mo=clamp(o.mouth||0);g.save();g.translate(m[0],m[1]);g.rotate(ang);g.scale(fx,1);
    g.fillStyle=rgbm([165,116,108],lt*.85);g.beginPath();g.ellipse(0,r*.035*mo,r*.135,r*(.04+.13*mo),0,0,7);g.fill();
    if(mo>.05){g.fillStyle='rgb(10,6,6)';g.beginPath();g.ellipse(0,r*.04*mo,r*.12,r*.11*mo,0,0,7);g.fill()}
    else{g.strokeStyle='rgba(40,16,16,.45)';g.lineWidth=Math.max(.8,r*.018);g.beginPath();g.moveTo(-r*.11,0);g.quadraticCurveTo(0,r*.022,r*.11,0);g.stroke()}g.restore()}
  g.restore();
  // ---------- la sangre ----------
  const B=o.B||0;if(B>0||o.tears||o.nose||o.mouthB){g.save();g.globalAlpha=al;
    // película oscura (la cara empapada) cuando ya hay mucha
    if(B>.6){const fm=P3(.07,-.02,0);if(fm){const a=clamp((B-.6)*.4,0,.28);const s3=g.createRadialGradient(fm[0],fm[1],r*.2,fm[0],fm[1],r*1.0);s3.addColorStop(0,BLD(a*.5,ir));s3.addColorStop(1,BLD(0,ir));g.fillStyle=s3;g.beginPath();g.arc(fm[0],fm[1],r,0,7);g.fill()}}
    const rad=.098*(cfg.s||1);
    for(const p of PORES){const k=B-p.s;if(k<=0)continue;const n=vN(vC([0,0,0],F,p.f,U,p.u,R,p.r));const pos=vC(c,n,rad);const v=vD(n,vN(vS(camP,pos)));if(v<.05)continue;
      const sz=p.sz*clamp(k/.06)*(cfg.s||1),L=p.run>.7?clamp((k-.15)*(p.run-.55)*.5*(.45+hash(p.seed*1.9)),0,.075):0;
      if(L>.004){const pts=runOnHead(c,n,L,rad),wv=.65+.7*hash(p.seed*2.3);streak(g,K,c,pts,sz*1.25*wv,sz*.5*wv,ir,.88,camP)}
      const s=K.P(...pos);if(!s)continue;const rr=Math.max(.7,sz*K.F/s[2]);g.fillStyle=BLD(.95,ir);g.beginPath();g.arc(s[0],s[1],rr,0,7);g.fill();
      if(rr>2){g.fillStyle=ir?'rgba(240,240,240,.55)':'rgba(255,230,230,.35)';g.beginPath();g.arc(s[0]-rr*.3,s[1]-rr*.35,rr*.28,0,7);g.fill()}}
    // lágrimas de sangre, la nariz y la boca
    const tear=o.tears||0;if(tear>0)[-1,1].forEach(sd=>[[.084,-.004,sd*.024],[.08,-.006,sd*.05]].forEach(([f,u,rr],i)=>{const s0=vC(c,F,f,U,u,R,rr),n=vN(vS(s0,c));const L=clamp(.02+.15*tear*(i?.8:1),0,.2);
      streak(g,K,c,[s0,...runOnHead(c,n,L,rad).slice(1)],.009*(i?.8:1),.0055,ir,.95,camP)}));
    if(o.nose>0)[-1,1].forEach(sd=>{const s0=vC(c,F,.11,U,-.044,R,sd*.012),n=vN(vS(s0,c));streak(g,K,c,[s0,...runOnHead(c,n,clamp(.01+.09*o.nose,0,.12),rad).slice(1)],.008,.006,ir,.95,camP)});
    if(o.mouthB>0)[-1,1].forEach(sd=>{const s0=vC(c,F,.088,U,-.064,R,sd*.02),n=vN(vS(s0,c));streak(g,K,c,[s0,...runOnHead(c,n,clamp(.01+.1*o.mouthB,0,.12),rad).slice(1)],.007,.005,ir,.9,camP)});
    g.restore()}}
// el cuello y el pecho de la camiseta empapados (de pie o sentada)
function collarStain(g,K,J,k,ir){if(k<=0)return;const up=J.up,c=vC(J.nb,up.U,-.05,up.F,.1);const pts=[];for(let i=0;i<18;i++){const a=i/18*Math.PI*2,rr=(.07+.09*k)*(1+.18*Math.sin(3*a+1)+.1*Math.sin(5*a+2));const p=K.P(...vC(c,up.R,Math.cos(a)*rr*.9,up.U,Math.sin(a)*rr*1.3-.04*k));if(!p)return;pts.push(p)}
  g.fillStyle=BLD(.8,ir);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  for(let i=0;i<5;i++){const a=K.P(...vC(c,up.R,(i-2)*.035,up.U,-.06*k)),b=K.P(...vC(c,up.R,(i-2)*.035+.01,up.U,-.06*k-.06-.12*k*hash(i*3.3)));if(a&&b){g.strokeStyle=BLD(.8,ir);g.lineWidth=Math.max(1,K.F*.012/a[2]);g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}
// las palmas: la mano manchada (dorso con regueros) y lo que gotea
function handBlood(g,K,a,k,ir){if(k<=0)return;const m=vM(a.wr,a.ht,.6),q=K.P(...m);if(!q)return;const s=K.F/q[2];g.fillStyle=BLD(.75*clamp(k),ir);g.beginPath();g.ellipse(q[0],q[1],s*.035,s*.03,0,0,7);g.fill();
  for(let i=0;i<3;i++){const b=K.P(...vC(m,[0,-1,0],.02+.05*k*hash(i+2),[1,0,0],(i-1)*.012));if(b){g.strokeStyle=BLD(.8,ir);g.lineWidth=Math.max(.8,s*.007);g.beginPath();g.moveTo(q[0]+(i-1)*s*.012,q[1]);g.lineTo(b[0],b[1]);g.stroke()}}}
// ================== CAM 1: EL DORMITORIO ==================
// Dormitorio de un piso (3,6 × 3,8 m, techo a 2,5). La cama de matrimonio con el cabecero contra la pared del fondo (z = 3,8); Marta
// duerme en la mitad derecha (x ≈ .36) incorporada sobre dos almohadas. La cámara está encima del armario, en la esquina de delante a
// la derecha, mirando a la cabecera. A la izquierda la puerta y la cómoda; a la derecha, la ventana con la persiana bajada.
const DX0=-1.8,DX1=1.8,DZ1=3.8,DHH=2.5;
const BED={x0:-.78,x1:.78,z0:1.72,z1:3.72,top:.55};
const NSL={x0:-1.34,x1:-.88,z0:3.3,z1:3.78,h:.56},NSR={x0:.88,x1:1.34,z0:3.3,z1:3.78,h:.56};
const DRS={x0:DX0,x1:-1.36,z0:2.0,z1:3.0,h:.86};
const DDOOR={z0:.86,z1:1.68,h:2.03};
const DWIN={z0:2.05,z1:3.05,y0:.95,y1:2.1};
const CAM1B={x:1.2,y:2.06,z:.66};
const CAM1=aimCam(CAM1B,[0,.62,3.0],820);
const LENS=[CAM1B.x,CAM1B.y,CAM1B.z];
const LIE={x:.36,z:2.7,py:.62};
const ZE=3.11;   // el borde de arriba del edredón (tapada hasta los hombros; los brazos, debajo)
const PILL=[{cx:-.36,cz:3.46,hx:.29,hz:.2,top:.73},{cx:.36,cz:3.42,hx:.3,hz:.22,top:.86}];
function roomEnv(mode){const env={lights:[],amb:.05,fall:.3,tint:[1,1,1],max:1.45,mode};
  if(mode==='day'){env.lights.push({x:DX1-.1,y:1.6,z:2.55,i:1.35,fall:.22});env.lights.push({x:0,y:2.3,z:1.8,i:.35,fall:.3});env.amb=.26}
  else{env.lights.push(Object.assign(irLight(CAM1,1.95),{fall:.12,pw:1.6}));env.amb=.012;env.ir=1}return env}
// ---------- texturas ----------
function gotele(x,w,h,seed,col=[214,208,196]){x.fillStyle=rgbm(col,1);x.fillRect(0,0,w,h);
  for(let i=0;i<w*h/24;i++){const px=hash(seed+i*1.37)*w,py=hash(seed+i*2.71)*h,r=.7+hash(seed+i*3.3)*1.5;x.fillStyle=hash(seed+i*5.9)<.55?'rgba(255,255,250,.2)':'rgba(70,64,56,.15)';x.fillRect(px-r,py-r,r*2,r*2)}
  for(let i=0;i<40;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=30+hash(seed+i*2.2)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(110,100,84,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const bh=.08*WPX;x.fillStyle='rgb(118,90,62)';x.fillRect(0,h-bh,w,bh);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,h-bh,w,2);x.fillStyle='rgba(255,240,220,.12)';x.fillRect(0,h-bh+2,w,2)}
function frameHole(x,X0,X1,Y0,Y1){x.fillStyle='rgb(104,78,52)';x.fillRect(X0-9,Y0-9,X1-X0+18,Y1-Y0+9);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X0-2,Y0-2,X1-X0+4,Y1-Y0+2);x.clearRect(X0,Y0,X1-X0,Y1-Y0)}
function dBackAlb(){return wallAlbedo('d17back',DX1-DX0,DHH,(x,w,h)=>{gotele(x,w,h,51,[214,210,200]);const X=v=>(v-DX0)*WPX,Y=v=>(DHH-v)*WPX;
  // la lámina de encima del cabecero (un paisaje) y un crucifijo pequeño
  x.fillStyle='rgb(58,42,28)';x.fillRect(X(-.46),Y(1.98),X(.46)-X(-.46),Y(1.42)-Y(1.98));x.fillStyle='rgb(176,170,150)';x.fillRect(X(-.42),Y(1.94),X(.42)-X(-.42),Y(1.46)-Y(1.94));
  const gr=x.createLinearGradient(0,Y(1.94),0,Y(1.46));gr.addColorStop(0,'rgba(150,170,190,.6)');gr.addColorStop(.55,'rgba(200,190,160,.3)');gr.addColorStop(1,'rgba(90,100,70,.6)');x.fillStyle=gr;x.fillRect(X(-.42),Y(1.94),X(.42)-X(-.42),Y(1.46)-Y(1.94));
  x.fillStyle='rgb(60,44,30)';x.fillRect(X(.98),Y(1.72),5,34);x.fillRect(X(.98)-11,Y(1.66),27,5)})}
function dLeftAlb(){return wallAlbedo('d17left',DZ1,DHH,(x,w,h)=>{gotele(x,w,h,57,[214,210,200]);const X=z=>z*WPX,Y=v=>(DHH-v)*WPX;frameHole(x,X(DDOOR.z0),X(DDOOR.z1),Y(DDOOR.h),Y(0));
  // un espejo encima de la cómoda (refleja la pared de enfrente, borroso)
  x.fillStyle='rgb(70,54,38)';x.fillRect(X(2.15),Y(1.75),X(2.85)-X(2.15),Y(1.05)-Y(1.75));const gr=x.createLinearGradient(X(2.2),0,X(2.8),0);gr.addColorStop(0,'rgb(120,124,126)');gr.addColorStop(.5,'rgb(160,162,160)');gr.addColorStop(1,'rgb(110,114,116)');x.fillStyle=gr;x.fillRect(X(2.2),Y(1.7),X(2.8)-X(2.2),Y(1.1)-Y(1.7))})}
function dRightAlb(){return wallAlbedo('d17right',DZ1,DHH,(x,w,h)=>{gotele(x,w,h,61,[214,210,200]);const X=z=>(DZ1-z)*WPX,Y=v=>(DHH-v)*WPX;
  x.fillStyle='rgb(220,216,206)';x.fillRect(X(DWIN.z1)-8,Y(DWIN.y1)-8,X(DWIN.z0)-X(DWIN.z1)+16,Y(DWIN.y0)-Y(DWIN.y1)+16);x.clearRect(X(DWIN.z1),Y(DWIN.y1),X(DWIN.z0)-X(DWIN.z1),Y(DWIN.y0)-Y(DWIN.y1))})}
function dCeilAlb(){return wallAlbedo('d17ceil',DX1-DX0,DZ1,(x,w,h)=>gotele(x,w,h,67,[226,222,214]))}
const DFPX=110;
function dFloorAlb(){return txc('d17floor',Math.round((DX1-DX0)*DFPX),Math.round(DZ1*DFPX),(x,w,h)=>{x.fillStyle='rgb(150,112,74)';x.fillRect(0,0,w,h);
  const L=.36*DFPX,Wd=.07*DFPX;for(let j=0;j*Wd<h;j++){const off=(j%2)*L/2;for(let i=-1;i*L<w;i++){const v=hash(j*13.1+i*7.7);x.fillStyle=`rgb(${130+v*40|0},${96+v*30|0},${62+v*20|0})`;x.fillRect(i*L+off,j*Wd,L-1,Wd-1)}}
  for(let i=0;i<500;i++){x.fillStyle=`rgba(60,40,20,${.05+.08*hash(i)})`;x.fillRect(hash(i*2.3)*w,hash(i*4.1)*h,8+hash(i*5)*20,1)}
  const X=v=>(v-DX0)*DFPX,Z=v=>(DZ1-v)*DFPX;const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*DFPX,(z1-z0)*DFPX);x.restore()};
  sh(BED.x0-.03,BED.z0-.03,BED.x1+.03,BED.z1,.6,10);sh(NSL.x0,NSL.z0,NSL.x1,NSL.z1,.45,6);sh(NSR.x0,NSR.z0,NSR.x1,NSR.z1,.45,6);sh(DRS.x0,DRS.z0,DRS.x1,DRS.z1,.45,7);
  // una alfombrilla a los pies de la cama
  x.fillStyle='rgb(120,110,96)';x.fillRect(X(-.6),Z(1.6),X(.6)-X(-.6),Z(1.05)-Z(1.6));x.strokeStyle='rgba(60,50,40,.5)';x.lineWidth=4;x.strokeRect(X(-.56),Z(1.56),X(.56)-X(-.56),Z(1.09)-Z(1.56))})}
function boxQ(Q,x0,x1,y0,y1,z0,z1,c,o={}){cube(Q,S0E,x0,x1,y0,y1,z0,z1,c,o)}
// ---------- la cama: almohadas y edredón ----------
function pillowH(p,x,z){const dx=(x-p.cx)/p.hx,dz=(z-p.cz)/p.hz,e=1-Math.pow(Math.min(1,Math.abs(dx)),4),f=1-Math.pow(Math.min(1,Math.abs(dz)),4);return BED.top+.02+(p.top-BED.top-.02)*Math.sqrt(Math.max(0,e*f))}
function pillowDraw(g,K,p,lit,dent,bare){const pts=[],pts2=[];for(let i=0;i<32;i++){const a=i/32*Math.PI*2,cx=Math.cos(a),cz=Math.sin(a),sx=Math.sign(cx)*Math.pow(Math.abs(cx),.45),sz=Math.sign(cz)*Math.pow(Math.abs(cz),.45);
    const x=p.cx+sx*p.hx,z=p.cz+sz*p.hz;const q=K.P(x,BED.top+.03,z),q2=K.P(p.cx+sx*p.hx*.9,pillowH(p,p.cx+sx*p.hx*.9,p.cz+sz*p.hz*.88)-.004,p.cz+sz*p.hz*.88);if(!q||!q2)return;pts.push(q);pts2.push(q2)}
  const L=lit([p.cx,p.top,p.cz]),col=bare?[206,198,184]:[226,224,218];g.fillStyle=rgbm(col,L*.62);g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
  g.fillStyle=rgbm(col,L*.86);g.beginPath();pts2.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
  const c=K.P(p.cx,p.top,p.cz);if(c){const gr=g.createRadialGradient(c[0],c[1],0,c[0],c[1],K.F*.3/c[2]);gr.addColorStop(0,rgbma([250,250,246],L,.45));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();pts2.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}
  if(dent){const d=K.P(dent[0],pillowH(p,dent[0],dent[2])-.01,dent[2]);if(d){const gr=g.createRadialGradient(d[0],d[1],0,d[0],d[1],K.F*.17/d[2]);gr.addColorStop(0,'rgba(0,0,0,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(d[0]-K.F*.2/d[2],d[1]-K.F*.2/d[2],K.F*.4/d[2],K.F*.4/d[2])}}
  // la costura del borde
  g.strokeStyle=rgbma([150,146,140],L,.5);g.lineWidth=Math.max(1,K.F*.004/pts2[0][2]);g.beginPath();pts2.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.stroke()}
// el edredón: malla de alturas (el bulto del cuerpo de Marta en su mitad); st {edge, body, thrown}
function duvetH(x,z,st){const b=st.body??1;let y=BED.top+.045;const gx=(c,w)=>Math.exp(-(((x-c)/w)**2)),sm=(a,w)=>clamp((z-a)/w+.5);
  y+=b*(.13+.06*clamp((z-2.4)/.6))*gx(LIE.x,.18)*sm(2.36,.22);
  y+=b*.075*(gx(LIE.x-.1,.075)+gx(LIE.x+.1,.075))*sm(1.86,.1)*(1-sm(2.5,.25));
  y+=b*.055*(gx(LIE.x-.27,.05)+gx(LIE.x+.27,.05))*sm(2.5,.12)*(1-sm(3.12,.12));
  y+=b*.075*(gx(LIE.x-.1,.05)+gx(LIE.x+.1,.05))*Math.exp(-(((z-1.9)/.06)**2));
  if(st.thrown){const e=st.edge;y+=st.thrown*.11*Math.exp(-(((z-e+.08)/.1)**2))*(1+.25*Math.sin(x*11))}
  return y}
function duvetGrid(st){const NX=30,NZ=24,x0=BED.x0-.03,x1=BED.x1+.03,z0=BED.z0-.03,z1=st.edge;const G=[];
  for(let i=0;i<=NX;i++){G.push([]);for(let j=0;j<=NZ;j++){let x=lerp(x0,x1,i/NX),z=lerp(z0,z1,j/NZ),y=duvetH(x,z,st);
    if(i===0||i===NX){y=.3;x+=i?.015:-.015}if(j===0){y=.3;z-=.015}G[i].push([x,y,z])}}return {G,NX,NZ}}
function duvetDraw(g,K,st,lit,env,pat){const {G,NX,NZ}=duvetGrid(st);const P=G.map(r=>r.map(p=>K.P(...p)));const L0=env.lights[0];const cells=[];
  for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const a=G[i][j],c=G[i+1][j+1];const m=[(a[0]+c[0])/2,(a[1]+G[i+1][j][1]+c[1]+G[i][j+1][1])/4,(a[2]+c[2])/2];cells.push({i,j,m,dd:K.tr(...m)[2]})}
  cells.sort((x,y)=>y.dd-x.dd);const c0=pat==='26'?[150,152,160]:[188,182,172];
  for(const q of cells){const {i,j,m}=q;const a=P[i][j],b=P[i+1][j],c=P[i+1][j+1],d=P[i][j+1];if(!a||!b||!c||!d)continue;
    const A=G[i][j],B=G[i+1][j],D=G[i][j+1];let n=vN(vX(vS(D,A),vS(B,A)));if(n[1]<0)n=vK(n,-1);const ld=vN([L0.x-m[0],L0.y-m[1],L0.z-m[2]]);const dif=Math.max(0,vD(n,ld));
    const stripe=pat==='26'?(((i>>1)+(j>>1))%2?.95:1):((i%6===2||i%6===3)?.92:1),fold=j>=NZ-1?1.25:1;const col=j>=NZ-1?[230,228,222]:c0;const Lv=lit(m)*(.4+.75*dif)*stripe*fold;
    const f=rgbm(col,Lv);g.fillStyle=f;g.strokeStyle=f;g.lineWidth=1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke()}}
// ---------- Marta tumbada (boca arriba, incorporada sobre las almohadas, la cara hacia los pies de la cama) ----------
function lieP(o={}){const x=LIE.x,z=LIE.z;const p={x,z,yaw:Math.PI,py:LIE.py,pitch:-Math.PI/2+.26,hunch:.1,hy:o.hy||0,hp:o.hp??.5,hr:o.hr||0,
    feet:[[x+.1,.63,z-.86],[x-.1,.63,z-.86]],knee:[[0,1,0],[0,1,0]],toe:[[0,1,-.4],[0,1,-.4]],elb:[[1,-.2,0],[-1,-.2,0]]};
  p.hands=[[x+.27,.64,2.55],[x-.27,.64,2.57]];return p}
function sitBedP(o={}){const x=LIE.x,z=LIE.z;const p={x,z,yaw:Math.PI,py:.66,pitch:-.06,hunch:o.hunch??.16,hy:o.hy||0,hp:o.hp??.1,hr:o.hr||0,
    feet:[[x+.1,.63,z-.88],[x-.1,.63,z-.88]],knee:[[0,1,0],[0,1,0]],toe:[[0,1,-.3],[0,1,-.3]],elb:[[1,-.3,.2],[-1,-.3,.2]]};
  p.hands=[[x+.26,.7,z-.12],[x-.26,.7,z-.12]];return p}
// los brazos encima del edredón (camiseta de manga corta)
function armsDraw(g,K,J,cfg,lit,o={}){J.arms.forEach((a,j)=>{const m=vM(a.sh,a.el,.42);const P=v=>K.P(...v);const s0=P(a.sh),s1=P(m),s2=P(a.el),s3=P(a.wr),s4=P(a.ht);if(!s0||!s1||!s2||!s3||!s4)return;const S=K.F/s2[2]*(cfg.s||1);
  capS(g,s0,s1,S*.058,S*.052,cfg.top,lit(a.sh),[0,-.3]);capS(g,s1,s2,S*.043,S*.039,cfg.skin,lit(m),[0,-.3]);capS(g,s2,s3,S*.039,S*.03,cfg.skin,lit(a.el),[0,-.3]);capS(g,s3,s4,S*.033,S*.028,cfg.skin,lit(a.wr),[0,-.3]);
  if(o.palms>0)handBlood(g,K,a,o.palms,o.ir)})}
// tumbada: el cuello y los hombros (la camiseta), que el edredón tapa hasta el escote
function shouldersLie(g,K,J,cfg,lit,collar,ir){const up=J.up;const pts=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;const p=K.P(...vC(J.shC,up.R,Math.cos(a)*.23,up.F,Math.sin(a)*.09+.02,up.U,-.03));if(!p)return;pts.push(p)}
  g.fillStyle=rgbm(cfg.top,lit(J.shC)*.9);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const a=K.P(...J.nb),b=K.P(...J.nt);if(a&&b){const s=K.F/a[2];capS(g,a,b,s*.05,s*.047,cfg.skin,lit(J.nb)*.95,[0,-.3]);
    const cl=K.P(...vC(J.nb,up.F,.03,up.U,-.02));if(cl){g.fillStyle=rgbm(cfg.top,lit(J.nb)*.7);g.beginPath();g.ellipse(cl[0],cl[1],s*.075,s*.025,0,0,7);g.fill()}}
  if(collar>0){const c=K.P(...vC(J.shC,up.F,.06,up.U,.02));if(c){const s=K.F/c[2];g.fillStyle=BLD(.7*clamp(collar),ir);g.beginPath();g.ellipse(c[0],c[1],s*(.06+.06*collar),s*(.03+.02*collar),0,0,7);g.fill()}}}
// ---------- el estado de la habitación en cada momento ----------
// rs: {mo,u,mode,clock,ir,lie,pose,B,tears,nose,mouthB,eyeB,lid,look,glow,duvet,palms,drips,stripped,era,cover,smear,hy}
const WALK=mkPath([[1.02,2.3],[1.05,1.7],[1.0,1.08]]);
const DRIPS=(()=>{const out=[];for(let i=0;i<34;i++){const d=i/33*WALK.L,p=WALK.at(d);out.push({x:p.x+(hash(i*3.3)-.5)*.16,z:p.z+(hash(i*5.1)-.5)*.1,r:.006+.012*hash(i*7.7)**2,d})}
  for(let i=0;i<14;i++)out.push({x:1.0+(hash(i*9.1)-.5)*.2,z:1.05+(hash(i*2.9)-.5)*.16,r:.008+.016*hash(i*4.4),d:WALK.L+.01});
  for(let i=0;i<10;i++)out.push({x:.92+(hash(i*6.6)-.5)*.14,z:2.3+(hash(i*8.2)-.5)*.2,r:.008+.014*hash(i*1.9),d:-.01});return out})();
// ---------- el mundo ----------
function roomWorld(rs,K){const env=roomEnv(rs.mode),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.4);const QB=[],Q=[];
  const fA=dFloorAlb(),fl=bakedWall('d17floor',fA,(i,j)=>[DX0+i/DFPX,0,DZ1-j/DFPX],env);
  QB.push({p:[[DX0,0,DZ1],[DX1,0,DZ1],[DX1,0,0],[DX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[DX0,0,DZ1],[DX1,0,DZ1],[DX0,0,0],[DX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('d17back',dBackAlb(),(i,j)=>[DX0+i/WPX,DHH-j/WPX,DZ1],[[DX0,DHH,DZ1],[DX1,DHH,DZ1],[DX0,0,DZ1],[DX1,0,DZ1]]);
  wall('d17left',dLeftAlb(),(i,j)=>[DX0,DHH-j/WPX,i/WPX],[[DX0,DHH,0],[DX0,DHH,DZ1],[DX0,0,0],[DX0,0,DZ1]]);
  wall('d17right',dRightAlb(),(i,j)=>[DX1,DHH-j/WPX,DZ1-i/WPX],[[DX1,DHH,DZ1],[DX1,DHH,0],[DX1,0,DZ1],[DX1,0,0]]);
  wall('d17ceil',dCeilAlb(),(i,j)=>[DX0+i/WPX,DHH,DZ1-j/WPX],[[DX0,DHH,DZ1],[DX1,DHH,DZ1],[DX0,DHH,0],[DX1,DHH,0]],-4);
  // la persiana de la ventana (de día entra luz entre las lamas)
  Q.push({p:[[DX1-.005,DWIN.y0,DWIN.z0],[DX1-.005,DWIN.y0,DWIN.z1],[DX1-.005,DWIN.y1,DWIN.z1]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>texQuad(g,K,[[DX1-.005,DWIN.y1,DWIN.z1],[DX1-.005,DWIN.y1,DWIN.z0],[DX1-.005,DWIN.y0,DWIN.z1],[DX1-.005,DWIN.y0,DWIN.z0]],200,230,x=>{
    const day=rs.mode==='day';x.fillStyle=day?'rgb(150,140,120)':'rgb(30,28,26)';x.fillRect(0,0,200,230);for(let y=0;y<230;y+=9){x.fillStyle=day?'rgba(255,250,230,.9)':'rgba(70,66,60,.9)';x.fillRect(0,y,200,6);x.fillStyle=day?'rgba(255,255,240,.95)':'rgba(10,10,10,.6)';x.fillRect(0,y+6,200,2)}},{L:rs.mode==='day'?1.15:lit([DX1,1.5,2.5])*.8,fk:0,fc:[0,0,0]})});
  // la puerta (cerrada)
  Q.push({p:[[DX0+.005,0,DDOOR.z0],[DX0+.005,0,DDOOR.z1],[DX0+.005,DDOOR.h,DDOOR.z1]],c:[0,0,0],a:0,bias:.03,f:(g,K)=>texQuad(g,K,[[DX0+.005,DDOOR.h,DDOOR.z0],[DX0+.005,DDOOR.h,DDOOR.z1],[DX0+.005,0,DDOOR.z0],[DX0+.005,0,DDOOR.z1]],160,400,x=>{x.fillStyle='rgb(200,194,180)';x.fillRect(0,0,160,400);x.strokeStyle='rgba(90,80,70,.5)';x.lineWidth=3;x.strokeRect(16,16,128,170);x.strokeRect(16,214,128,170);x.fillStyle='rgb(150,140,110)';x.fillRect(132,196,18,8)},{L:lit([DX0,1,1.3])*.95,fk:0,fc:[0,0,0]})});
  // la lámpara del techo (apagada)
  Q.push({p:[[0,DHH-.01,1.9],[.1,DHH-.01,1.9],[0,DHH-.01,2.0]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const c=K.P(0,DHH-.06,1.9);if(!c)return;const r=K.F*.18/c[2];g.fillStyle=rgbm([210,206,196],lit([0,2.3,1.9])*.9);g.beginPath();g.ellipse(c[0],c[1],r,r*.42,0,0,7);g.fill()}});
  // la cómoda y lo de encima; las mesillas, las lámparas y el radio-despertador
  boxQ(Q,DRS.x0,DRS.x1,0,DRS.h,DRS.z0,DRS.z1,[112,82,56],{bias:0});boxQ(Q,-1.7,-1.5,DRS.h,DRS.h+.2,2.25,2.4,[60,50,40],{bias:.02});boxQ(Q,-1.72,-1.48,DRS.h,DRS.h+.08,2.7,2.86,[90,40,40],{bias:.02});
  [NSL,NSR].forEach(n=>boxQ(Q,n.x0,n.x1,0,n.h,n.z0,n.z1,[104,76,52],{bias:.0}));
  [[-1.13,3.6],[1.16,3.62]].forEach(([x,z],i)=>{cylItem(Q,x,z,NSL.h,NSL.h+.22,.06,.03,[150,140,120],{lit,bias:.03});cylItem(Q,x,z,NSL.h+.2,NSL.h+.36,.13,.08,[226,216,190],{lit,top:false,bias:.04})});
  {const cx=1.02,cz=3.4,y=NSR.h;boxQ(Q,cx-.09,cx+.09,y,y+.09,cz,cz+.1,[36,36,38],{bias:.06});
    Q.push({p:[[cx-.08,y+.08,cz-.002],[cx+.08,y+.08,cz-.002],[cx+.08,y+.01,cz-.002]],c:[0,0,0],a:0,bias:.09,f:(g,K)=>texQuad(g,K,[[cx-.08,y+.08,cz-.003],[cx+.08,y+.08,cz-.003],[cx-.08,y+.01,cz-.003],[cx+.08,y+.01,cz-.003]],150,70,x=>{x.fillStyle='#0c0c0c';x.fillRect(0,0,150,70);x.fillStyle=rs.era==='26'?'rgba(120,200,255,.95)':'rgba(255,70,50,.98)';x.font='48px VT';x.textAlign='center';const s=hmsStr(rs.clock);x.fillText((s[0]==='0'?' '+s.slice(1,5):s.slice(0,5)),75,52)},false)});
    Q.push({p:[[cx,y+.05,cz-.01],[cx+.01,y+.05,cz-.01],[cx,y+.06,cz-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{const c=K.P(cx,y+.045,cz-.01);if(c)glowAt(g,c[0],c[1],K.F*.1/c[2],[255,255,255],ir?.3:.12)}})}
  if(rs.era==='26'){// en 2026: el móvil cargando en la mesilla de él y las gafas de ella
    Q.push({p:[[-1.1,NSL.h+.005,3.4],[-1.0,NSL.h+.005,3.4],[-1.0,NSL.h+.005,3.55]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{polyY(g,K,[[-1.15,3.38],[-1.07,3.38],[-1.07,3.54],[-1.15,3.54]],'rgb(20,20,22)',NSL.h+.008);const c=K.P(-1.08,NSL.h+.01,3.4);if(c)glowAt(g,c[0],c[1],K.F*.03/c[2],[255,255,255],.6)}})}
  // la cama: el somier, el colchón y el cabecero
  boxQ(Q,BED.x0,BED.x1,.1,.32,BED.z0,BED.z1,[110,80,54],{bias:-.02});[[BED.x0+.05,BED.z0+.05],[BED.x1-.05,BED.z0+.05]].forEach(([x,z])=>boxQ(Q,x-.03,x+.03,0,.1,z-.03,z+.03,[80,58,40],{bias:-.03}));
  boxQ(Q,BED.x0+.02,BED.x1-.02,.32,BED.top,BED.z0+.02,BED.z1-.02,rs.stripped?[196,190,178]:[214,212,206],{bias:-.01});
  boxQ(Q,BED.x0-.06,BED.x1+.06,0,1.12,BED.z1,BED.z1+.06,[96,70,46],{bias:0});boxQ(Q,BED.x0-.06,BED.x1+.06,1.12,1.16,BED.z1-.01,BED.z1+.07,[120,90,60],{bias:.01});
  // las gotas del suelo (cuando se levanta)
  if(rs.drips!=null){Q.push({p:[[0,.002,1],[1,.002,1],[1,.002,2]],c:[0,0,0],a:0,bias:-.5,nocull:1,f:(g,K)=>{DRIPS.forEach((d,i)=>{if(d.d>rs.drips)return;stainY(g,K,d.x,d.z,d.r,i*7.3,BLD(.9,ir),.003,1.2)})}})}
  // Marta en la cama (todo en un elemento, en orden: almohadas, pelo, manchas, edredón, cuerpo, brazos, cara)
  let JM=null;
  {const pose=rs.lie?lieP({hy:rs.hy??-.2,hp:rs.hp}):rs.sit?sitBedP({hy:rs.hy,hp:rs.hp,hunch:rs.hunch}):null;const JB=pose?skJoints(toP(pose),rs.cfg):null;JM=JB;
    Q.push({p:[[0,.6,2.6],[.5,.6,2.6],[0,.6,3.2]],c:[0,0,0],a:0,bias:.35,nocull:1,f:(g,K)=>{
      const hd=JB?JB.head:[LIE.x,.86,3.36];
      PILL.forEach((p,i)=>pillowDraw(g,K,p,lit,i===1&&JB&&rs.lie?hd:null,rs.stripped));
      // la sangre en la almohada (y, de la mañana, la del colchón)
      const st=rs.stain||0;if(st>0){const p=PILL[1],y=(x,z)=>pillowH(p,x,z)+.004,R0=.05+.12*Math.sqrt(Math.min(st,2.4)),sc=rs.lie?[hd[0]+.02,hd[2]+.05]:[.4,3.36];
        stainY(g,K,sc[0],sc[1],R0,13,BLD2(.62,ir),y,1.35,.006);stainY(g,K,sc[0],sc[1],R0*.72,13,BLD(.8,ir),y,1.35,.012);if(!rs.lie)[[.25,3.3,.035],[.55,3.45,.028],[.47,3.22,.02]].forEach(([x,z,r],i)=>stainY(g,K,x,z,r,90+i,BLD(.75,ir),y,1.1,.004))}
      if(rs.stripped){const yy=BED.top+.003;stainY(g,K,.34,3.15,.34,41,BLD2(.8,ir),yy,1.25);stainY(g,K,.36,3.2,.22,43,BLD(.9,ir),yy,1.3);stainY(g,K,.5,2.55,.12,47,BLD2(.75,ir),yy,1);stainY(g,K,.62,2.1,.07,49,BLD2(.7,ir),yy,1.3);return}
      // el pelo extendido sobre la almohada
      if(JB&&rs.lie){const hf=JB.hf,p=PILL[1],hc=vC(hd,hf.U,.06,hf.F,-.05);stainY(g,K,hc[0],hc[2],.12,5,rs.cfg.hair,(x,z)=>pillowH(p,x,z)+.006,1.3)}
      if(JB&&rs.lie)shouldersLie(g,K,JB,rs.cfg,lit,rs.collar||0,ir);
      duvetDraw(g,K,rs.duvet||{edge:ZE},lit,env,rs.era);
      // las palmas sangran sobre el edredón
      if(JB&&rs.palms>0&&rs.lie)[[LIE.x+.27,2.56],[LIE.x-.27,2.58]].forEach(([mx,mz],j)=>{const st2=rs.duvet||{edge:ZE},r=.02+.06*Math.sqrt(Math.min(rs.palms,2));stainY(g,K,mx,mz,r,61+j*5,BLD2(.6,ir),(x,z)=>duvetH(x,z,st2)+.004,1.2,.004);stainY(g,K,mx,mz,r*.65,61+j*5,BLD(.75,ir),(x,z)=>duvetH(x,z,st2)+.005,1.2,.008)});
      if(JB){const o={lit,hl:[0,-.3],noHead:1,noLegs:1,ir};if(!rs.lie)skDraw(g,K,JB,rs.cfg,Object.assign({},o,{zcut:{ax:1,z:.74,keep:'in'}}));
        if(!rs.lie){armsDraw(g,K,JB,rs.cfg,lit,{palms:rs.palms,ir});if(rs.collar>0)collarStain(g,K,JB,rs.collar,ir)}
        faceHead(g,K,JB.head,JB.hf,rs.cfg,lit(JB.head),faceOpts(rs,ir))}}})}
  // Marta de pie (se ha levantado)
  if(rs.pose){const J=skJoints(toP(rs.pose),rs.cfg);JM=J;Q.push(figItem16(J,rs.cfg,{lit:q=>Math.min(1.25,lit(q)),hl:[0,-.3],noHead:1,bias:.4,fingers:1,post:(g,K,J)=>{if(rs.collar>0)collarStain(g,K,J,rs.collar,ir);J.arms.forEach(a=>handBlood(g,K,a,rs.palms||0,ir));
    faceHead(g,K,J.head,J.hf,rs.cfg,Math.min(1.3,lit(J.head)),Object.assign(faceOpts(rs,ir),{hairBack:1}))}}))}
  rs.JM=JM;return {QB,Q,env,lit}}
function faceOpts(rs,ir){return {ir,lid:rs.lid||0,look:rs.look||null,glow:ir?(rs.glow||0):0,B:rs.B||0,tears:rs.tears||0,nose:rs.nose||0,mouthB:rs.mouthB||0,eyeB:rs.eyeB||0,mouth:rs.mouth||0,squint:rs.squint||0}}
const [RC1,rc1]=OFF(W,H);
function roomFrame(g,rs,K){const M=roomWorld(rs,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return M}
// ================== LA SANGRE EN EL TIEMPO Y LA CÁMARA 1 ==================
// noche del 16 (la cinta): según la hora del grabador; empieza a las 03:07:00
function bleed1(clock){const t=clock-(T307+.64);if(t<=0)return 0;return .55*(1-Math.exp(-t/5))+.04*t}
// noche del 17: solo sangra mientras la cinta está en PLAY en el salón (con unos segundos de retraso)
function playedBy(clock){let p=0;if(clock>V_PLAY0)p+=Math.min(clock,V_STOP)-V_PLAY0;if(clock>V_PLAY1)p+=clock-V_PLAY1;return Math.max(0,p)}
function bleed2(clock){const p=playedBy(clock)-3.9;return p<=0?0:.17*p+.15*(1-Math.exp(-p/1.2))}
// la cinta que se ve en la tele: hora de la grabación del 16 que va por la cinta
function tapeClock(clock){return TAPE0+playedBy(clock)+8}
// 2026: desde las 03:07:00, cuando le dan al play
function bleed26(clock){const t=clock-T307;if(t<=0)return 0;return .5*(1-Math.exp(-t/2.5))+.07*t}
// la tercera noche (u de la línea 10): se levanta; un salto del grabador a u = C_SKIP
const C_SKIP=1.85,C_JUMP=7,C_WALK=[2.15,3.45],C_UP=[3.45,3.9],C_ARM=[3.85,4.35],C_COVER=4.3,C_STATIC=5.8;
// 2026, la última línea: abre los ojos, salto a la cámara, sin señal y la cartela
const L_OPEN=[.25,.6],L_LOOK=[.5,1.2],L_JUMP=2.2,L_STATIC=3.6,L_TITLE=4.0;
function roomState(mo,u){const D=DAYS[mo];const rs={mo,u,mode:D.mode,clock:D.s0+u,cfg:MAR,era:'99',lie:false,sit:false,pose:null,B:0,stain:0,duvet:{edge:ZE},lid:0,look:null,glow:0,hy:-.2,hp:.5};
  const camLook=(k)=>{rs.look=LENS;rs.glow=k};
  if(mo==='setup'){rs.duvet={edge:2.42,body:0,thrown:1};rs.stain=1.3;const P=sitP(.5,1.84,Math.PI,MAR,{py:.66,hp:.55,pitch:.12,hunch:.2});const k=ez(u,5.9,6.6);lookAtP(P,LENS,MAR,k);P.hp=lerp(.55,P.hp,k);
    P.hands=[[.6,.68,1.68],[.42,.66,1.66]];rs.pose=P;rs.lid=1;rs.look=k>.5?LENS:null}
  else if(mo==='cam'||mo==='eyes'||mo==='hook'){rs.lie=true;rs.mode='ir';const B=mo==='hook'?.82+.62*ez(u,4.6,7.2):bleed1(rs.clock);rs.B=B;rs.stain=mo==='hook'?1.6+.4*ez(u,4.6,7.2):B*1.1;rs.palms=B*.7;
    if(mo==='hook')rs.collar=.25;
    if(mo==='eyes'){rs.lid=ez(u,2.45,2.8);const k=ez(u,3.75,4.35);rs.hy=-.2-.22*k;camLook(k);if(k<.3)rs.look=null}}
  else if(mo==='proof'||mo==='realize'){rs.lie=true;rs.mode='ir';const B=bleed2(rs.clock);rs.B=B;rs.stain=B*1.1;rs.palms=B*.7}
  else if(mo==='climax'){rs.mode='ir';rs.B=1.25+.1*u;rs.palms=1.6;rs.eyeB=.85;rs.nose=.6+.2*u;rs.mouthB=.3+.2*u;rs.stain=2.2;rs.collar=.6;
    if(u<C_SKIP){rs.sit=true;rs.duvet={edge:2.5,body:.55,thrown:1};rs.tears=.45+.4*ez(u,.2,1.7);rs.lid=1;const k=ez(u,.75,1.3);rs.hp=lerp(.75,-.05,k);rs.hy=lerp(0,-.35,k);rs.hunch=lerp(.3,.1,k);camLook(k)}
    else{rs.clock+=C_JUMP;rs.duvet={edge:2.45,body:0,thrown:1};rs.tears=1.1+.3*(u-C_SKIP);rs.collar=1.1;rs.lid=1;rs.mouth=.15;
      let P;if(u<C_WALK[0]){P=standP(1.02,2.3,Math.PI+.25)}else if(u<C_WALK[1]){const G=gait(WALK,WALK.L*ez(u,C_WALK[0],C_WALK[1]),MAR,{step:.45});P=walkP16(G,MAR,{slow:1,pitch:.02});rs.drips=WALK.L*ez(u,C_WALK[0],C_WALK[1])}
      else{P=standP(1.0,1.08,Math.PI+.12)}if(rs.drips==null)rs.drips=u<C_WALK[0]?0:WALK.L+.02;
      P.hp=.05;lookAtP(P,LENS,MAR,1);if(u>C_UP[0]){P.pitch=-.04*ez(u,C_UP[0],C_UP[1])}
      if(u>C_ARM[0]){const k=ez(u,C_ARM[0],C_ARM[1]);const J0=skJoints(toP(P),MAR);P.hands=[vM(vC(J0.arms[0].sh,J0.up.U,-.5),vM(J0.arms[0].sh,LENS,.92),k),null];P.elb=[[.3,-.6,.6],null];P.hdir=[vN(vS(LENS,J0.arms[0].sh)),null]}
      rs.pose=P;camLook(1)}}
  else if(mo==='after'){rs.stripped=true;rs.drips=99;rs.smear=1}
  else if(mo==='twist'||mo==='end'||mo==='last'){rs.lie=true;rs.mode='ir';rs.era='26';rs.cfg=MAR26;const B=bleed26(rs.clock);rs.B=B;rs.stain=B*1.2;rs.palms=B*.6;
    if(mo==='last'){rs.lid=ez(u,L_OPEN[0],L_OPEN[1]);const k=ez(u,L_LOOK[0],L_LOOK[1]);rs.hy=-.2-.22*k;camLook(k);rs.tears=.4*ez(u,.6,2.2);
      if(u>=L_JUMP){rs.lie=false;rs.clock+=11;rs.duvet={edge:2.45,body:0,thrown:1};rs.drips=WALK.L+.02;const lean=ez(u,L_JUMP,L_STATIC);const P=standP(lerp(1.0,1.08,lean),lerp(1.08,.95,lean),Math.PI+.12);P.hp=.05;lookAtP(P,LENS,MAR26,1);
        rs.pose=P;rs.lid=1;rs.tears=.9+.4*lean;rs.nose=.5;rs.mouth=.25+.3*lean;rs.collar=.5;camLook(1)}}}
  return rs}
// ---------- encima de la lente: la mano que la tapa y lo que deja ----------
// la mano en la lente: la palma quemada por el infrarrojo, con la sangre de la palma; luego la arrastra hacia abajo y deja los dedos marcados
const FING=[[.27,.2,.075],[.41,.15,.085],[.56,.16,.082],[.7,.22,.07]];
function dragStreak(g,x0,y0,y1,w0,seed,col){if(y1<=y0+4)return;const n=Math.max(3,Math.ceil((y1-y0)/24)),L=[],R=[];
  for(let i=0;i<=n;i++){const y=lerp(y0,y1,i/n),k=i/n;const wob=(hash(seed+i*1.7)-.5)*18+Math.sin(k*5+seed)*10;const w=w0*(.55+.45*hash(seed*3+i*.9))*(1-.55*k*k)*(i===0?.8:1);L.push([x0+wob-w/2,y]);R.push([x0+wob+w/2+(hash(seed+i*2.3)-.5)*12,y])}
  g.fillStyle=col;g.beginPath();L.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));for(let i=R.length-1;i>=0;i--)g.lineTo(R[i][0],R[i][1]);g.closePath();g.fill();
  // el goterón que se escurre del final
  const dl=(y1-y0)*.35*hash(seed*5.1);if(dl>20){g.lineWidth=6+8*hash(seed);g.strokeStyle=col;g.lineCap='round';g.beginPath();g.moveTo(x0+(hash(seed*7)-.5)*w0*.4,y1-10);g.lineTo(x0+(hash(seed*8)-.5)*w0*.5,y1+dl);g.stroke();g.beginPath();g.arc(x0+(hash(seed*8)-.5)*w0*.5,y1+dl,g.lineWidth*.8,0,7);g.fill()}}
// d: cuánto se ha arrastrado (0..1); a: opacidad; dry: seca (por la mañana)
function lensDrag(g,d,a,ir,dry){if(a<=0||d<=0)return;g.save();g.globalAlpha=a;g.filter=`blur(${dry?16:11}px)`;const col=BLD(dry?.62:.85,ir);
  FING.forEach(([fx,fy,fw],i)=>dragStreak(g,W*fx,H*(fy+.06),H*(fy+.06)+H*(.25+.5*d)*(.8+.4*hash(i*3.3)),W*fw*1.2,11+i*7,col));
  // la palma: un borrón ancho que baja
  dragStreak(g,W*.5,H*.42,H*(.42+.55*d),W*.38,77,BLD(dry?.5:.7,ir));
  g.filter='none';g.restore()}
function lensHand(g,k,u,ir){if(k<=0)return;const sl=ez(u,C_COVER+.75,C_STATIC-.1);const dy=sl*H*1.05;const fi=u*8;
  g.save();g.globalAlpha=clamp(k);
  // la palma, pegada a la lente: quemada de luz y desenfocada. Al arrastrarla se va hacia abajo y deja ver la habitación detrás de la sangre
  g.save();g.translate(0,dy);const cx=W*.5+Math.sin(fi*.7)*14,cy=H*.52+Math.cos(fi*.5)*18;
  const gr=g.createRadialGradient(cx,cy,80,cx,cy,H*.72);gr.addColorStop(0,ir?'rgb(252,252,250)':'rgb(236,214,200)');gr.addColorStop(.5,ir?'rgb(226,226,224)':'rgb(206,176,156)');gr.addColorStop(.85,'rgb(120,120,118)');gr.addColorStop(1,'rgb(40,40,40)');
  g.fillStyle=gr;if(dy>2)g.filter="blur(36px)";g.fillRect(-60,0,W+120,H*1.3);g.filter="none";
  // los huecos entre los dedos (arriba), por donde entra algo de oscuridad
  g.filter='blur(26px)';g.fillStyle='rgba(30,30,30,.75)';[.34,.49,.63].forEach((x,i)=>{g.beginPath();g.moveTo(W*x-40,-40);g.lineTo(W*x+40,-40);g.lineTo(W*x+8,H*(.12+.03*i));g.lineTo(W*x-8,H*(.12+.03*i));g.closePath();g.fill()});
  // las líneas de la mano
  g.filter='blur(10px)';g.strokeStyle='rgba(150,150,148,.55)';g.lineWidth=16;[[.18,.6,.84,.48],[.22,.7,.86,.62],[.44,.92,.56,.36]].forEach(([a,b,c2,d])=>{g.beginPath();g.moveTo(W*a,H*b);g.quadraticCurveTo(W*.5,H*.56,W*c2,H*d);g.stroke()});
  // la sangre de la palma y de las yemas: manchas irregulares, no trazos
  g.filter='blur(7px)';const B=BLD(.88,ir);g.fillStyle=B;
  FING.forEach(([fx,fy,fw],i)=>{for(let j=0;j<3;j++){g.beginPath();g.ellipse(W*fx+(hash(i*9+j)-.5)*fw*W*.9,H*(fy+.04)+(hash(i*5+j*3)-.5)*90,fw*W*(.25+.3*hash(j+i*2)),40+50*hash(j*7+i),hash(j)*3,0,7);g.fill()}});
  g.beginPath();for(let j=0;j<=40;j++){const a=j/40*6.283,r=W*(.17+.05*Math.sin(a*3+1)+.035*Math.sin(a*7+2)+.03*(hash(j%40)-.5));const X=W*.5+Math.cos(a)*r,Y=H*.52+Math.sin(a)*r*1.15;j?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();g.fill();for(let j=0;j<12;j++){const a=hash(j*2.7)*6.28,r=W*(.2+.1*hash(j*4.1));g.beginPath();g.ellipse(W*.5+Math.cos(a)*r,H*.52+Math.sin(a)*r*1.2,10+34*hash(j*1.3),8+26*hash(j*5.9),hash(j*3)*3,0,7);g.fill()}
  // chorretones finos que bajan de la palma
  g.filter='blur(4px)';g.strokeStyle=B;g.lineCap='round';for(let j=0;j<7;j++){const x0=W*(.3+.4*hash(j*6.1)),y0=H*(.45+.15*hash(j*2.9)),L=H*(.08+.22*hash(j*8.3))*ez(u,C_COVER,C_COVER+.7);g.lineWidth=7+9*hash(j);g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(x0+12,y0+L*.3,x0-10,y0+L*.6,x0+(hash(j*4)-.5)*30,y0+L);g.stroke()}
  g.filter='none';g.restore();
  // lo que deja en la lente al arrastrarla
  if(sl>0)lensDrag(g,sl,1,ir,false);g.restore()}
function cam1Shot(g,t,mo,u,o={}){const rs=roomState(mo,u);let z=o.zoom||1,at=o.at||[.1,.7,2.9];if(at==='face')at=null;if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  if(!at){const J=skJoints(toP(rs.lie?lieP({hy:rs.hy??-.2,hp:rs.hp}):rs.sit?sitBedP({hy:rs.hy,hp:rs.hp}):rs.pose||lieP()),rs.cfg);at=vC(J.head,[0,1,0],o.dy||0)}
  const K=cam3(zoomCam(CAM1,at,z));roomFrame(rc1,rs,K);const ir=rs.mode==='ir';
  if(rs.smear)lensDrag(rc1,1,rs.smear,ir,true);if(mo==='climax'&&u>C_COVER-.05)lensHand(rc1,ez(u,C_COVER-.05,C_COVER+.12),u,ir);
  let sh=0;if(o.shake)sh=o.shake;if(sh>0){g.save();g.translate((hash(Math.floor(t*30))-.5)*sh,(hash(Math.floor(t*30)+.5)-.5)*sh)}
  cctv(g,RC1,t,{soft:ir?.6:.5,con:ir?1.32:1.16,br:ir?1.08:1.04,noise:ir?.2:.13,tint:ir?'rgb(236,238,236)':'rgb(238,236,230)'});if(sh>0)g.restore();
  SHOT={kind:'cctv',cam:1,place:'DORMITORIO',date:DAYS[mo].date,sec:rs.clock,zoom:z,ir};return rs}
// ================== CAM 2: EL SALÓN ==================
// Salón (4 × 4,4 m). Al fondo (z = 4,4) el mueble con la tele de tubo y el vídeo VHS; delante, la mesa baja y el sofá de tres plazas
// de espaldas a la cámara, que está arriba en la esquina de atrás a la izquierda. De noche solo alumbra la tele.
const LX0=-2.0,LX1=2.0,LZ1=4.4,LHH=2.5;
const TVB={x0:-.34,x1:.34,y0:.5,y1:1.0,z0:3.98,z1:4.4};
const TVS={x0:-.27,x1:.27,y0:.56,y1:.965,z:3.972};
const CAB={x0:-.62,x1:.62,z0:3.92,z1:4.4,h:.5};
const SOFA={x0:-1.08,x1:1.08,zb:1.55,zs:1.8,ze:2.42,hs:.44,hb:.92};
const CTAB={x0:-.45,x1:.45,z0:2.7,z1:3.2,h:.4};
const CAM2B={x:-1.75,y:2.25,z:.25};
const CAM2=aimCam(CAM2B,[0,.75,3.8],820);
const NAR_X=.42,HER_X=-.45,SEAT_Z=2.06;
function salonEnv(mode,tvL=1){const env={lights:[],amb:.03,fall:.3,tint:[1,1,1],max:1.4,mode};
  if(mode==='sday'){env.lights.push({x:LX0+.1,y:1.6,z:2.6,i:1.3,fall:.2});env.amb=.3}
  else{env.lights.push({x:0,y:.78,z:3.85,i:1.7*tvL,fall:.3,dir:[0,0,-1],pw:.6});env.lights.push({x:0,y:.78,z:3.5,i:.35*tvL,fall:.6});env.amb=.07}return env}
function sBackAlb(){return wallAlbedo('s17back',LX1-LX0,LHH,(x,w,h)=>{gotele(x,w,h,71,[206,200,186]);const X=v=>(v-LX0)*WPX,Y=v=>(LHH-v)*WPX;
  // un cuadro grande y una estantería con libros
  x.fillStyle='rgb(70,52,36)';x.fillRect(X(-.7),Y(2.0),X(.7)-X(-.7),Y(1.35)-Y(2.0));x.fillStyle='rgb(150,140,120)';x.fillRect(X(-.65),Y(1.95),X(.65)-X(-.65),Y(1.4)-Y(1.95));
  const gr=x.createLinearGradient(0,Y(1.95),0,Y(1.4));gr.addColorStop(0,'rgba(80,100,120,.5)');gr.addColorStop(1,'rgba(120,100,60,.5)');x.fillStyle=gr;x.fillRect(X(-.65),Y(1.95),X(.65)-X(-.65),Y(1.4)-Y(1.95));
  x.fillStyle='rgb(90,66,44)';x.fillRect(X(1.0),Y(1.9),X(1.85)-X(1.0),8);x.fillRect(X(1.0),Y(1.5),X(1.85)-X(1.0),8);for(let i=0;i<26;i++){x.fillStyle=`rgb(${60+hash(i)*120|0},${50+hash(i*2)*90|0},${40+hash(i*3)*70|0})`;const bw=8+hash(i*5)*8;x.fillRect(X(1.02)+i*(X(1.83)-X(1.02))/26,Y(1.9)-(30+hash(i*7)*14),bw,30+hash(i*7)*14)}})}
function sLeftAlb(){return wallAlbedo('s17left',LZ1,LHH,(x,w,h)=>{gotele(x,w,h,73,[206,200,186]);const X=z=>z*WPX,Y=v=>(LHH-v)*WPX;
  // la ventana con la cortina
  x.fillStyle='rgb(30,34,40)';x.fillRect(X(1.9),Y(2.1),X(3.2)-X(1.9),Y(.9)-Y(2.1));x.fillStyle='rgb(170,160,140)';for(let i=0;i<10;i++){x.fillRect(X(1.85)+i*12,Y(2.2),10,Y(.8)-Y(2.2))}for(let i=0;i<10;i++){x.fillRect(X(3.1)+i*12-60,Y(2.2),10,Y(.8)-Y(2.2))}})}
function sRightAlb(){return wallAlbedo('s17right',LZ1,LHH,(x,w,h)=>{gotele(x,w,h,79,[206,200,186]);const X=z=>(LZ1-z)*WPX,Y=v=>(LHH-v)*WPX;frameHole(x,X(1.6),X(.8),Y(2.03),Y(0))})}
function sFloorAlb(){return txc('s17floor',Math.round((LX1-LX0)*DFPX),Math.round(LZ1*DFPX),(x,w,h)=>{x.fillStyle='rgb(160,150,130)';x.fillRect(0,0,w,h);const t=.33*DFPX;
  for(let i=0;i<w/t;i++)for(let j=0;j<h/t;j++){const c=140+hash(i*7.1+j*3.3)*30;x.fillStyle=`rgb(${c|0},${(c*.95)|0},${(c*.85)|0})`;x.fillRect(i*t+1,j*t+1,t-2,t-2)}
  const X=v=>(v-LX0)*DFPX,Z=v=>(LZ1-v)*DFPX;x.fillStyle='rgb(110,80,70)';x.fillRect(X(-1.2),Z(3.5),X(1.2)-X(-1.2),Z(2.3)-Z(3.5));x.strokeStyle='rgba(220,200,160,.4)';x.lineWidth=5;x.strokeRect(X(-1.12),Z(3.42),X(1.12)-X(-1.12),Z(2.38)-Z(3.42))})}
// ---------- la imagen de la tele: la cinta del 16 (con su zoom), o la pantalla azul del vídeo ----------
function cam3s(c,w,h){const cy=Math.cos(c.yaw||0),sy=Math.sin(c.yaw||0),cp=Math.cos(c.pitch||0),sp=Math.sin(c.pitch||0),F=c.F||980;
  const tr=(x,y,z)=>{const dx=x-c.x,dy=y-c.y,dz=z-c.z;const xr=dx*cy-dz*sy,z1=dx*sy+dz*cy;return [xr,dy*cp-z1*sp,dy*sp+z1*cp]};
  const pr=v=>[w/2+F*v[0]/v[2],h/2-F*v[1]/v[2]];return {c,F,tr,pr,P:(x,y,z)=>{const v=tr(x,y,z);return v[2]>.08?[...pr(v),v[2]]:null}}}
const TVW=480,TVH=360;const [TVC,tvc]=OFF(TVW,TVH),[TVR,tvr]=OFF(TVW,TVH);
// la cinta: qué hora del 16 va por la cinta (o null si el vídeo está parado) y qué se veía (zoom)
function tapeAt(mo,clock){if(mo==='brother')return {tc:TAPE0+14+(clock-DAYS.brother.s0),play:clock-DAYS.brother.s0+30};
  if(clock<V_PLAY0)return null;if(clock>=V_STOP&&clock<V_PLAY1)return {stop:1};return {tc:tapeClock(clock),play:clock<V_STOP?clock-V_PLAY0:clock-V_PLAY1}}
function tapeView(tc){const u=tc-(T307-3);return u<2.2?{z:1.6,at:[.1,.7,2.9]}:{z:lerp(1.6,6.5,ez(u,2.2,4.2)),at:'face'}}
function tvImage(mo,clock,t){const tp=tapeAt(mo,clock);tvc.setTransform(1,0,0,1,0,0);
  if(!tp||tp.stop){tvc.fillStyle='rgb(20,40,190)';tvc.fillRect(0,0,TVW,TVH);tvc.fillStyle='rgba(240,240,255,.95)';tvc.font='34px VT';tvc.textAlign='left';tvc.fillText(tp?'STOP ■':'AV1',30,48);if(tp)tvc.fillText(hmsStr(tapeClock(clock)).slice(0,8),30,330);return}
  const v=tapeView(tp.tc),rs=roomState('eyes',tp.tc-DAYS.eyes.s0);let at=v.at;if(at==='face'){const J=skJoints(toP(lieP({hy:rs.hy??-.2,hp:rs.hp})),MAR);at=J.head}
  const base=Object.assign({},CAM1,{F:CAM1.F*TVW/W*1.25});const K=cam3s(zoomCam(base,at,v.z),TVW,TVH);roomFrame(tvr,rs,K);
  tvc.filter='grayscale(1) contrast(1.3) brightness(1.08) blur(.6px)';tvc.drawImage(TVR,0,0);tvc.filter='none';
  // el OSD grabado en la cinta
  tvc.font='22px VT';tvc.fillStyle='rgba(240,240,236,.9)';tvc.textAlign='left';tvc.fillText('CAM 1  DORMITORIO',16,30);tvc.fillText('IR',16,52);tvc.textAlign='right';tvc.fillText('16-03-1999',TVW-16,30);tvc.fillText(hmsStr(tp.tc),TVW-16,52);
  if(v.z>1.05)tvc.fillText(`ZOOM x${v.z.toFixed(1)}`,TVW-16,74);
  if(tp.play<1.6){tvc.textAlign='left';tvc.font='30px VT';tvc.fillText('PLAY ▶',20,TVH-24)}
  // la banda de tracking al arrancar y el ruido de la cinta
  const fi=Math.floor(t*25);if(tp.play<.5){const y=(1-tp.play/.5)*TVH;tvc.drawImage(TVC,0,y,TVW,40,(hash(fi)-.5)*40,y,TVW,40);tvc.fillStyle='rgba(255,255,255,.35)';tvc.fillRect(0,y,TVW,10)}
  tvc.globalAlpha=.18;tvc.drawImage(NZ11[fi%4],0,0,120,90,0,0,TVW,TVH);tvc.globalAlpha=1}
// ---------- el estado del salón ----------
// ss: {mo,u,mode,clock,people:[{P,cfg}],arm (mando hacia la tele 0..1), box (solapas 0..1), tape}
function remoteP(P,cfg,k){if(k<=0)return P;const J=skJoints(toP(P),cfg);const tg=vC(J.arms[1].sh,J.up.F,.42,J.up.U,-.08,J.up.R,.02);P.hands=[P.hands[0],vM(P.hands[1],tg,k)];P.elb=[P.elb[0],[.3,-.8,-.2]];return P}
function salonState(mo,u){const D=DAYS[mo];const ss={mo,u,mode:D.mode,clock:D.s0+u,people:[],box:0,tvL:1};
  if(mo==='after2'){ss.mode='sday';const k=ez(u,.4,2.4);ss.box=k;const P=Object.assign(standP(.05,3.52,Math.PI,{stance:.13}),{pitch:.55,hp:.35});const J0=skJoints(toP(P),NAR);
    const fl=a=>[.0+.17*Math.cos(a)*(1),CTAB.h+.25+.1*Math.sin(a),2.95];const a=lerp(1.4,.1,k);P.hands=[[ .19*Math.cos(a)+.0,CTAB.h+.27+.12*Math.sin(a),2.86],[-.19*Math.cos(a),CTAB.h+.27+.12*Math.sin(a),2.9]];
    if(u>2.5){const k2=ez(u,2.5,3.6);P.hands=[[lerp(.2,-.18,k2),CTAB.h+.27,2.95],[-.22,CTAB.h+.27,2.95]]}ss.people.push({P,cfg:NAR});ss.tape=u>2.5?ez(u,2.5,3.6):0;return ss}
  let arm=0;const pr=(a,b)=>ez(u,a,a+.25)*(1-ez(u,b,b+.35));
  if(mo==='test')arm=pr(1.85,2.55);else if(mo==='proof')arm=Math.max(pr(3.45,4.05),pr(4.55,5.15));
  const P=sitP(NAR_X,SEAT_Z,0,NAR,{py:.5,pitch:-.16,hp:mo==='realize'?-.05:.05});remoteP(P,NAR,Math.max(arm,.25));if(arm>0)P.pitch=-.16+.2*arm;
  if(mo==='realize'){P.pitch=-.16+.25*ez(u,1.8,3.2)}ss.people.push({P,cfg:NAR});ss.arm=arm;
  if(mo==='brother'){const B=sitP(HER_X,SEAT_Z,0,HER,{py:.5,pitch:-.18});const lk=ez(u,.8,1.2)*(1-ez(u,1.8,2.2));B.hy=.6*lk;const lean=ez(u,2.25,3.4);B.pitch=-.18+.55*lean;B.hp=.05-.15*lean;ss.people.push({P:B,cfg:HER})}
  const tp=tapeAt(mo,ss.clock);ss.tvL=!tp||tp.stop?1.25:.85+.15*Math.sin(u*9)*Math.sin(u*2.3);return ss}
// ---------- el mundo ----------
function salonWorld(ss,K,t){const env=salonEnv(ss.mode,ss.tvL),lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.4);const QB=[],Q=[];
  const fA=sFloorAlb(),fl=bakedWall('s17floor',fA,(i,j)=>[LX0+i/DFPX,0,LZ1-j/DFPX],env);
  QB.push({p:[[LX0,0,LZ1],[LX1,0,LZ1],[LX1,0,0],[LX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[LX0,0,LZ1],[LX1,0,LZ1],[LX0,0,0],[LX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('s17back',sBackAlb(),(i,j)=>[LX0+i/WPX,LHH-j/WPX,LZ1],[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX0,0,LZ1],[LX1,0,LZ1]]);
  wall('s17left',sLeftAlb(),(i,j)=>[LX0,LHH-j/WPX,i/WPX],[[LX0,LHH,0],[LX0,LHH,LZ1],[LX0,0,0],[LX0,0,LZ1]]);
  wall('s17right',sRightAlb(),(i,j)=>[LX1,LHH-j/WPX,LZ1-i/WPX],[[LX1,LHH,LZ1],[LX1,LHH,0],[LX1,0,LZ1],[LX1,0,0]]);
  wall('d17ceil',dCeilAlb(),(i,j)=>[LX0+i/WPX,LHH,LZ1-j/WPX],[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX0,LHH,0],[LX1,LHH,0]],-4);
  // el mueble, la tele y el vídeo
  boxQ(Q,CAB.x0,CAB.x1,0,CAB.h,CAB.z0,CAB.z1,[96,72,50],{bias:0,front:(g,K,it)=>{}});
  boxQ(Q,TVB.x0,TVB.x1,TVB.y0,TVB.y1,TVB.z0,TVB.z1,[38,38,40],{bias:.02});
  Q.push({p:[[TVS.x0,TVS.y0,TVS.z],[TVS.x1,TVS.y0,TVS.z],[TVS.x1,TVS.y1,TVS.z]],c:[0,0,0],a:0,bias:.5,nocull:1,f:(g,K)=>{if(ss.mode==='sday'){polyFill(g,K,[[TVS.x0,TVS.y1,TVS.z],[TVS.x1,TVS.y1,TVS.z],[TVS.x1,TVS.y0,TVS.z],[TVS.x0,TVS.y0,TVS.z]],rgbm([50,54,56],lit([0,.8,3.9])));return}
    texQuad(g,K,[[TVS.x0,TVS.y1,TVS.z],[TVS.x1,TVS.y1,TVS.z],[TVS.x0,TVS.y0,TVS.z],[TVS.x1,TVS.y0,TVS.z]],TVW,TVH,x=>{x.drawImage(TVC,0,0);const vg=x.createRadialGradient(TVW/2,TVH/2,TVH*.3,TVW/2,TVH/2,TVH*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=vg;x.fillRect(0,0,TVW,TVH);
      x.fillStyle='rgba(255,255,255,.07)';x.beginPath();x.ellipse(TVW*.3,TVH*.25,TVW*.35,TVH*.18,-.3,0,7);x.fill()},false);
    const c=K.P(0,.76,TVS.z);if(c)glowAt(g,c[0],c[1],K.F*.5/c[2],[200,210,255],.18)}});
  {const y0=.3,y1=.39,z=CAB.z0-.002;Q.push({p:[[-.24,y0,z],[.24,y0,z],[.24,y1,z]],c:[0,0,0],a:0,bias:.04,nocull:1,f:(g,K)=>texQuad(g,K,[[-.24,y1,z],[.24,y1,z],[-.24,y0,z],[.24,y0,z]],240,45,x=>{x.fillStyle='#1a1a1c';x.fillRect(0,0,240,45);x.fillStyle='#050505';x.fillRect(20,12,110,16);x.fillStyle='rgba(120,255,160,.95)';x.font='22px VT';x.textAlign='left';x.fillText(hmsStr(ss.clock).slice(0,5),160,30);
      const tp=ss.mode==='sday'?null:tapeAt(ss.mo,ss.clock);if(tp&&!tp.stop){x.fillStyle='rgba(120,255,160,.95)';x.fillText('▶',140,30)}},{L:lit([0,.35,3.9])*1.1,fk:0,fc:[0,0,0]})})}
  // la mesa baja, el sofá
  boxQ(Q,CTAB.x0,CTAB.x1,CTAB.h-.04,CTAB.h,CTAB.z0,CTAB.z1,[110,82,56],{bias:0});[[CTAB.x0+.04,CTAB.z0+.04],[CTAB.x1-.04,CTAB.z0+.04],[CTAB.x0+.04,CTAB.z1-.04],[CTAB.x1-.04,CTAB.z1-.04]].forEach(([x,z])=>boxQ(Q,x-.02,x+.02,0,CTAB.h-.04,z-.02,z+.02,[80,60,40],{bias:-.01}));
  const sc=[96,86,78];boxQ(Q,SOFA.x0,SOFA.x1,.1,SOFA.hs,SOFA.zs,SOFA.ze,sc,{bias:-.02});boxQ(Q,SOFA.x0,SOFA.x1,.1,SOFA.hb,SOFA.zb,SOFA.zs,sc.map(v=>v*.92),{bias:.3});
  boxQ(Q,SOFA.x0-.16,SOFA.x0,.1,.64,SOFA.zb,SOFA.ze,sc,{bias:.05});boxQ(Q,SOFA.x1,SOFA.x1+.16,.1,.64,SOFA.zb,SOFA.ze,sc,{bias:.05});
  // la caja de las cintas (de día): solapas que se cierran y la cinta de embalar
  if(ss.mode==='sday'){const bx=[-.2,.2],bz=[2.8,3.12],by=[CTAB.h,CTAB.h+.24];boxQ(Q,bx[0],bx[1],by[0],by[1],bz[0],bz[1],[170,140,100],{bias:.1});
    Q.push({p:[[bx[0],by[1],bz[0]],[bx[1],by[1],bz[0]],[bx[1],by[1],bz[1]]],c:[0,0,0],a:0,bias:.16,f:(g,K)=>{const L=lit([0,.7,2.95]),k=ss.box;
      if(k<.9){[[-.15,2.85],[-.02,2.86],[.11,2.84]].forEach(([x,z])=>polyFill(g,K,[[x,by[1]-.01,z],[x+.11,by[1]-.01,z],[x+.11,by[1]-.01,z+.2],[x,by[1]-.01,z+.2]],rgbm([24,24,26],L)))}
      const a=lerp(1.45,0,k),fl=(x0,x1,z0,z1,dir)=>{const h=(z1-z0)/2,hz=dir>0?z0:z1;polyFill(g,K,[[x0,by[1],hz],[x1,by[1],hz],[x1,by[1]+h*Math.sin(a),hz+dir*h*Math.cos(a)],[x0,by[1]+h*Math.sin(a),hz+dir*h*Math.cos(a)]],rgbm([186,156,112],L*(.8+.2*Math.cos(a))))};
      fl(bx[0],bx[1],bz[0],bz[1],1);fl(bx[0],bx[1],bz[0],bz[1],-1);if(ss.tape>0)polyFill(g,K,[[-.03,by[1]+.002,bz[0]],[.03,by[1]+.002,bz[0]],[.03,by[1]+.002,lerp(bz[0],bz[1],ss.tape)],[-.03,by[1]+.002,lerp(bz[0],bz[1],ss.tape)]],rgbm([200,190,160],L*1.2))}})}
  // la gente
  ss.people.forEach(pp=>{const J=skJoints(toP(pp.P),pp.cfg);Q.push(figItem16(J,pp.cfg,{lit:q=>Math.min(1.1,lit(q)),hl:[0,-.3],bias:.2,fingers:1,post:(g,K,J)=>{if(pp.cfg===NAR&&ss.mode!=='sday'){const a=J.arms[1],p=K.P(...a.ht),q=K.P(...vC(a.ht,vN(vS(a.ht,a.wr)),.12));if(p&&q){g.strokeStyle='rgb(20,20,22)';g.lineWidth=Math.max(2,K.F*.035/p[2]);g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}}}}))});
  return {QB,Q,env,lit}}
const [RC2,rc2]=OFF(W,H);
function salonFrame(g,ss,K,t){if(ss.mode!=='sday')tvImage(ss.mo,ss.clock,t);const M=salonWorld(ss,K,t);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return M}
function cam2Shot(g,t,mo,u,o={}){const ss=salonState(mo,u);let z=o.zoom||1,at=o.at||[0,.8,3.6];if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  const K=cam3(zoomCam(CAM2,at,z));salonFrame(rc2,ss,K,t);const day=ss.mode==='sday';
  cctv(g,RC2,t,{soft:.6,con:day?1.12:1.25,br:(day?1.04:1.1)*(o.br||1),noise:day?.13:.2,tint:'rgb(236,236,232)'});
  SHOT={kind:'cctv',cam:2,place:'SALÓN',date:DAYS[mo].date,sec:ss.clock,zoom:z,ir:0};return ss}
// ---------- la pantalla partida del grabador (las dos cámaras a la vez) ----------
const [SPA,spa]=OFF(W,H),[SPB,spb]=OFF(W,H);
function splitShot(g,t,u,oTop,oBot){cam1Shot(spa,t,'proof',u,oTop);cam2Shot(spb,t,'proof',u,oBot);const hh=H/2;
  g.fillStyle='#000';g.fillRect(0,0,W,H);g.drawImage(SPA,0,160,W,hh,0,0,W,hh);g.drawImage(SPB,0,640,W,hh,0,hh,W,hh);g.fillStyle='rgba(235,235,230,.9)';g.fillRect(0,hh-3,W,6);
  g.save();g.font='46px VT';g.fillStyle='rgba(240,240,236,.92)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.textAlign='left';g.fillText('CAM 1  DORMITORIO  IR',40,hh-30);g.fillText('CAM 2  SALÓN',40,H-60);g.restore();
  SHOT={kind:'cctv',cam:'1+2',place:'CUADRANTE',date:DAYS.proof.date,sec:clockOf('proof',u),zoom:1,ir:0}}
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
// ================== INSERTOS (RECREACIÓN, en blanco y negro): el caso de Florencia, 2017 ==================
// Una fotocopia de un caso clínico sobre la mesa (sin cabecera de ninguna revista real) y unas notas a mano.
const CSW=900,CSH=1300;let CASE=null;
function drop(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy-s*1.6);x.quadraticCurveTo(cx+s,cy-s*.2,cx+s*.9,cy+s*.35);x.arc(cx,cy+s*.35,s*.9,0,Math.PI);x.quadraticCurveTo(cx-s,cy-s*.2,cx,cy-s*1.6);x.fill()}
function buildCase(){if(CASE)return;const [c,x]=OFF(CSW,CSH);paperClip(x,CSW,CSH,'rgb(226,224,218)',91);
  x.fillStyle='rgba(30,30,30,.85)';x.font='700 30px Inter';x.textAlign='left';x.fillText('CASO CLÍNICO',70,95);x.font='26px Inter';x.fillStyle='rgba(40,40,40,.7)';x.fillText('Dermatología · Florencia (Italia) · 2017',70,135);
  x.fillStyle='rgba(30,30,30,.5)';x.fillRect(70,155,CSW-140,3);fakeText(x,70,600,CSW-140,4,40,113,null,'rgba(40,40,40,.4)');fakeText(x,70,1120,CSW-140,3,40,127,null,'rgba(40,40,40,.4)');
  // el dibujo a lápiz: la cara con gotas y las dos palmas
  x.strokeStyle='rgba(50,50,50,.8)';x.lineCap='round';x.lineWidth=3;const cx=300,cy=380;x.beginPath();x.ellipse(cx,cy,120,160,0,0,7);x.stroke();
  x.lineWidth=2;x.beginPath();x.moveTo(cx-120,cy-40);x.bezierCurveTo(cx-150,cy-200,cx+150,cy-230,cx+122,cy-40);x.stroke();for(let i=0;i<14;i++){x.beginPath();x.moveTo(cx-110+i*16,cy-150+Math.abs(i-7)*6);x.lineTo(cx-125+i*18,cy-80+Math.abs(i-7)*4);x.stroke()}
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(cx+s*70,cy-10);x.quadraticCurveTo(cx+s*45,cy+5,cx+s*20,cy-10);x.stroke();x.beginPath();x.moveTo(cx+s*75,cy-40);x.lineTo(cx+s*20,cy-45);x.stroke()});
  x.beginPath();x.moveTo(cx,cy);x.lineTo(cx-10,cy+55);x.lineTo(cx+8,cy+60);x.stroke();x.beginPath();x.moveTo(cx-35,cy+95);x.quadraticCurveTo(cx,cy+105,cx+35,cy+95);x.stroke();
  x.fillStyle='rgba(40,40,40,.85)';[[-60,-100,7],[-20,-120,6],[40,-95,8],[80,-60,6],[-85,30,7],[90,40,8],[-50,70,6],[60,90,7],[5,-70,5],[-95,-50,5]].forEach(([dx,dy,s])=>drop(x,cx+dx,cy+dy,s));
  x.strokeStyle='rgba(40,40,40,.7)';x.lineWidth=2.5;[[-60,-100,60],[90,40,70],[-85,30,55]].forEach(([dx,dy,l])=>{x.beginPath();x.moveTo(cx+dx,cy+dy+8);x.lineTo(cx+dx+2,cy+dy+l);x.stroke()});
  [[640,330,1],[640,470,-1]].forEach(([hx,hy,s])=>{x.strokeStyle='rgba(50,50,50,.8)';x.lineWidth=2.5;x.beginPath();x.ellipse(hx,hy,62,52,0,0,7);x.stroke();for(let f=0;f<4;f++){const a=-1.2+f*.35;x.beginPath();x.moveTo(hx+Math.cos(a)*55*s,hy+Math.sin(a)*45);x.lineTo(hx+Math.cos(a)*120*s,hy+Math.sin(a)*95);x.stroke()}
    x.beginPath();x.moveTo(hx-50*s,hy+30);x.lineTo(hx-95*s,hy+70);x.stroke();x.fillStyle='rgba(40,40,40,.85)';[[0,0,9],[-20,15,7],[18,-12,6],[25,18,7]].forEach(([dx,dy,sz])=>drop(x,hx+dx,hy+dy,sz))});
  x.fillStyle='rgba(40,40,40,.7)';x.font='italic 24px Bask';x.fillText('Fig. 1 — (dibujo)',70,580);CASE=c}
function caseShot(g,t){const u=t-LT(1);tableBG(ins);buildCase();const k=ez(u,0,10.6);const s=lerp(1.0,1.16,k),fx=lerp(CSW/2,CSW*.45,k),fy=lerp(CSH*.55,CSH*.62,k);
  ins.save();insXf(ins,fx,fy,W/2,H*.56,s,lerp(-.025,-.008,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(CASE,0,0);ins.shadowColor='transparent';
  const pen='rgba(20,20,20,.92)';
  writeOn(ins,'HEMATIDROSIS',70,700,seg01(u,1.2,2.2),'700 86px Hand',pen,1.3,51);
  const ku=seg01(u,2.2,2.7);if(ku>0)penPath(ins,[[64,720],[640,712]],ku,pen,5);
  writeOn(ins,'mujer, 21 años',70,860,seg01(u,6.1,7.3),'700 62px Hand',pen,1.2,57);
  writeOn(ins,'sangra por la CARA',70,960,seg01(u,7.6,8.7),'700 62px Hand',pen,1.2,61);
  writeOn(ins,'y las PALMAS',70,1050,seg01(u,8.8,9.6),'700 62px Hand',pen,1.2,67);
  const kc=seg01(u,8.9,9.8);if(kc>0){ins.strokeStyle=pen;ins.lineWidth=4;ins.beginPath();for(let i=0;i<=60*kc;i++){const a=-2+i/60*6.6;ins.lineTo(300+Math.cos(a)*175,380+Math.sin(a)*215)}ins.stroke()}
  stampTxt(ins,640,1210,.85*ez(u,.4,.7),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:0,sep:0,soft:.8,con:1.12});SHOT={kind:'ins',label:'RECREACIÓN',sub:'CASO CLÍNICO · FLORENCIA · 2017'}}
// ---------- las notas: cuándo le pasaba ----------
const NTW=900,NTH=1420;let NOTES=null;
function buildNotes(){if(NOTES)return;const [c,x]=OFF(NTW,NTH);paperClip(x,NTW,NTH,'rgb(232,230,224)',97);x.fillStyle='rgba(30,30,30,.8)';x.font='700 italic 34px Bask';x.textAlign='left';x.fillText('Notas — episodios',70,100);
  x.strokeStyle='rgba(90,90,90,.3)';x.lineWidth=1;for(let y=150;y<NTH-60;y+=46){x.beginPath();x.moveTo(60,y);x.lineTo(NTW-60,y);x.stroke()}fakeText(x,70,170,760,3,46,131,null,'rgba(50,50,50,.45)');NOTES=c}
function notesShot(g,t){const u=t-LT(2);tableBG(ins);buildNotes();const k=ez(u,0,6.6);const s=lerp(1.0,1.1,k);
  ins.save();insXf(ins,NTW/2,lerp(NTH*.52,NTH*.58,k),W/2,H*.56,s,lerp(.02,0,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NOTES,0,0);ins.shadowColor='transparent';
  const ink='rgba(20,20,40,.92)';
  writeOn(ins,'— con angustia o',70,640,seg01(u,.1,1.0),'700 56px Hand',ink,1,71);writeOn(ins,'   miedo extremo',70,720,seg01(u,1.0,1.9),'700 56px Hand',ink,1,73);
  writeOn(ins,'— a veces, DORMIDA',70,840,seg01(u,2.5,3.7),'700 56px Hand',ink,1,79);const ku=seg01(u,3.6,3.9);if(ku>0)penPath(ins,[[372,856],[640,852]],ku,ink,4);
  writeOn(ins,'— de 1 a 5 minutos',70,960,seg01(u,4.1,5.2),'700 56px Hand',ink,1,83);
  // la línea de tiempo con las gotas
  const kt=seg01(u,4.6,5.8);if(kt>0){penPath(ins,[[110,1120],[790,1120]],kt,ink,4);for(let i=0;i<=5;i++){if(i/5>kt)break;const X=110+i*136;penPath(ins,[[X,1100],[X,1140]],1,ink,3);ins.fillStyle=ink;ins.font='700 40px Hand';ins.textAlign='center';ins.fillText(i+'′',X,1190)}
    ins.fillStyle='rgba(20,20,20,.9)';for(let i=0;i<Math.floor(kt*9);i++)drop(ins,130+i*72,1070-(i%2)*14,9)}
  stampTxt(ins,620,1300,.85*ez(u,.3,.6),'RECREACIÓN',.08);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:0,sep:0,soft:.8,con:1.12});SHOT={kind:'ins',label:'RECREACIÓN',sub:'NOTAS DEL CASO · 2017'}}
// ================== PLANOS ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const HF=[.38,.87,3.26],HFE=[.38,.885,3.25],PILW=[.42,.84,3.34],ROOM=[.1,.7,2.9],SIT=[.36,1.27,2.64],SETF=[.47,1.24,1.7],UNDER=[1.0,1.52,1.1],TVC3=[0,.765,3.97];
const SC={
  hook:(g,t)=>{const u=t-LT(0);cam1Shot(g,t,'hook',u,zat([[0,2.7,PILW],[1.6,3.0,PILW],[3.5,5.4,HF],[4.7,6.2,HF],[7.6,10.5,HF]],u))},
  real1:(g,t)=>caseShot(g,t),real2:(g,t)=>notesShot(g,t),
  setup:(g,t)=>{const u=t-LT(3);cam1Shot(g,t,'setup',u,zat([[0,1.45,[.35,.8,2.3]],[2.2,1.6,[.35,.8,2.4]],[3.2,3.4,[.4,.8,3.42]],[4.6,3.6,[.4,.8,3.42]],[5.4,3.2,SETF],[7.97,3.6,SETF]],u))},
  cam:(g,t)=>{const u=t-LT(4);cam1Shot(g,t,'cam',u,zat([[0,1.35,ROOM],[2.3,1.6,[.2,.75,3.0]],[3.6,6.5,HF],[7.78,8.2,HF]],u))},
  eyes:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'eyes',u,zat([[0,8.2,HF],[.45,1.5,[-.2,1.0,2.4]],[1.5,1.55,[-.7,1.0,1.9]],[2.3,5.2,HF],[3.4,7.5,HF],[4.5,11.5,HFE],[6.22,12.5,HFE]],u))},
  test:(g,t)=>{const u=t-LT(6);cam2Shot(g,t,'test',u,zat([[0,1.0,[0,.8,3.6]],[1.6,1.25,[.2,.85,3.3]],[4.03,1.5,[.1,.85,3.6]]],u))},
  proof:(g,t)=>{const u=t-LT(7);splitShot(g,t,u,zat([[0,4.5,HF],[7.87,6.5,HF]],u),zat([[0,1.35,[.15,.85,3.4]],[7.87,1.45,[.15,.85,3.4]]],u))},
  realize:(g,t)=>{const u=t-LT(8);cam2Shot(g,t,'realize',u,zat([[0,1.3,[.1,.85,3.5]],[.8,1.4,[.05,.8,3.7]],[3.0,7.5,TVC3],[4.49,9.2,TVC3]],u))},
  brother:(g,t)=>{const u=t-LT(9);cam2Shot(g,t,'brother',u,zat([[0,1.25,[-.1,.9,3.2]],[2.2,1.35,[-.15,.9,3.1]],[4.12,1.7,[-.2,.95,2.9]]],u))},
  climax:(g,t)=>{const u=t-LT(10);if(u>=C_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'climax',u,zat([[0,3.0,SIT],[.9,3.4,SIT],[1.5,6.2,SIT],[1.84,6.6,SIT],[1.85,1.45,[.75,1.0,1.8]],[2.2,1.45,[.8,1.05,1.7]],[3.3,1.55,[.95,1.3,1.3]],[3.6,1.75,UNDER],[4.3,1.9,UNDER]],u))},
  after:(g,t)=>{const u=t-LT(11);if(u<1.75){cam1Shot(g,t,'after',u,zat([[0,1.5,[.2,.6,2.6]],[1.75,2.0,[.35,.6,2.9]]],u));return}
    cam2Shot(g,t,'after2',u-1.75,zat([[0,1.6,[0,.55,2.95]],[3.84,2.2,[0,.55,2.95]]],u-1.75))},
  upload:(g,t)=>uploadShot(g,t),
  twist:(g,t)=>{const u=t-LT(13);cam1Shot(g,t,'twist',u,zat([[0,1.35,ROOM],[1.8,1.6,[.2,.75,3.0]],[4.4,5.0,HF],[5.38,5.6,HF]],u))},
  end:(g,t)=>{const u=t-LT(14);cam1Shot(g,t,'end',u,zat([[0,5.6,HF],[1.9,8.2,HF],[4.17,9.4,HF]],u))},
  last:(g,t)=>{const u=t-LT(15);if(u>=L_TITLE){titleCard(g,t,u-L_TITLE);return}if(u>=L_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'last',u,zat([[0,9.4,HF],[1.3,12.5,HFE],[2.19,13,HFE],[2.2,1.7,UNDER],[L_STATIC,2.05,[1.04,1.55,1.02]]],u),u>=L_JUMP?{}:{})}};
// ---------- la subida (pantalla del móvil, 2026) ----------
let THUMB=null;
function buildThumb(){if(THUMB)return;const [c,x]=OFF(TVW,TVH);const rs=roomState('eyes',4.8);const base=Object.assign({},CAM1,{F:CAM1.F*TVW/W*1.25});const K=cam3s(zoomCam(base,HFE,7),TVW,TVH);roomFrame(tvr,rs,K);
  x.filter='grayscale(1) contrast(1.3) brightness(1.08) blur(.6px)';x.drawImage(TVR,0,0);x.filter='none';x.font='22px VT';x.fillStyle='rgba(240,240,236,.9)';x.textAlign='left';x.fillText('CAM 1  DORMITORIO',16,30);x.textAlign='right';x.fillText('16-03-1999',TVW-16,30);x.fillText('03:07:13',TVW-16,52);THUMB=c}
function uploadShot(g,t){const u=t-LT(12);buildThumb();g.fillStyle='rgb(16,16,18)';g.fillRect(0,0,W,H);
  g.fillStyle='rgba(240,240,240,.92)';g.font='500 44px Inter';g.textAlign='left';g.fillText('←   Subir vídeo',60,150);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,185,W,2);
  // el título, que se escribe solo
  g.fillStyle='rgba(240,240,240,.55)';g.font='500 30px Inter';g.fillText('Título',60,262);
  const title='cinta 3  ·  16-03-1999  ·  dormitorio';const n=Math.floor(title.length*seg01(u,.15,1.4));g.fillStyle='rgba(250,250,250,.96)';g.font='500 40px Inter';g.fillText(title.slice(0,n)+(u<1.5&&Math.floor(u*3)%2?'|':''),60,322);
  g.fillStyle='rgba(255,255,255,.14)';g.fillRect(60,346,W-120,2);
  // la miniatura (la cinta del 16, a las 3:07)
  const tw=W-200,th=tw*.75,tx=100,ty=730;g.drawImage(THUMB,tx,ty,tw,th);g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=2;g.strokeRect(tx,ty,tw,th);
  // la barra de subida, debajo de los subtítulos
  const p=clamp(seg01(u,1.4,2.9)),by=1660;g.fillStyle='rgba(255,255,255,.15)';g.fillRect(60,by,W-120,14);g.fillStyle='rgba(235,235,235,.95)';g.fillRect(60,by,(W-120)*p,14);
  g.fillStyle='rgba(240,240,240,.85)';g.font='500 36px Inter';g.textAlign='left';g.fillText(p<1?`Subiendo…  ${Math.floor(p*100)}%`:'Publicado  ✓',60,by+70);
  g.textAlign='right';g.fillStyle='rgba(240,240,240,.5)';g.font='500 30px Inter';g.fillText('08/12/2026  22:41',W-60,by+70);
  // el dedo que le da al play
  if(u>2.95){const cx=tx+tw/2,cy=ty+th/2;g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.arc(cx+5,cy,95,0,7);g.fill();g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.moveTo(cx-30,cy-50);g.lineTo(cx+55,cy);g.lineTo(cx-30,cy+50);g.closePath();g.fill();
    if(u>3.2){g.fillStyle=`rgba(255,255,255,${.35*(1-seg01(u,3.2,3.6))})`;g.beginPath();g.arc(cx+10,cy,40+120*seg01(u,3.2,3.6),0,7);g.fill()}}
  SHOT={kind:'none'}}
// ---------- la cartela del final ----------
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NO LA',830,200,k);big(g,'*MIRES*',1010,210,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 4/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 4 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
window.COVER_AT=LT(5)+6.0;
window.DATE=()=>'';
const CUTS=[1,2,3,4,6,7,8,9,10,11,12,13].map(LT).concat([LT(10)+C_SKIP,LT(11)+1.75,LT(15)+L_JUMP]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});const s=LT(10)+C_COVER;if(t>s-.05&&t<s+.25)a=Math.max(a,.3);return a};
window.TEXT_OFF=LT(15)+L_STATIC;
// ================== SONIDO (anclado a lo que se ve: el zoom, la sangre, el mando, el vídeo, los pasos, la mano) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
const PH=pan1(HF),PTV=pan2([0,.76,3.97]),PNAR=pan2([NAR_X,1,SEAT_Z]),PHER=pan2([HER_X,1,SEAT_Z]);
const zoomS=(t0,list)=>list.forEach(([a,b])=>snd(t0+a,'m_zoom',{end:t0+b,cut:t0+b+.05}));
const dropsS=(a,b,step,s,v,pan,seed)=>{let t=a,i=0;while(t<b){snd(t,'m_drop',{s,v:v*(.6+.4*hash(seed+i)),pan});t+=step*(.6+.8*hash(seed*3+i));i++}};
// ---------- ambientes ----------
[[0,LT(1),'b17ir'],[LT(1),LT(3),'ins16'],[LT(3),LT(4),'b17day'],[LT(4),LT(6),'b17ir'],[LT(6),LT(10),'s17tv'],[LT(10),LT(10)+C_STATIC,'b17ir'],
 [LT(11),LT(11)+1.75,'b17day'],[LT(11)+1.75,LT(12),'s17day'],[LT(12),LT(13),'ph17'],[LT(13),LT(15)+L_STATIC,'b17ir26']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- el gancho: dormida, sangrando, y el zoom que se acerca ----------
{const t0=LT(0),t1=LT(1);snd(t0,'z_breath',{end:t1,per:4.4,v:1.3,pan:PH});snd(t0+.3,'m_ooze',{end:t1-.05,k0:.55,k1:1.35,pan:PH,cut:t1});
  zoomS(t0,[[1.6,3.5],[4.7,7.6]]);dropsS(t0+.8,t1-.3,1.1,'cloth',.8,PH,3);snd(t0+5.6,'sub',{end:t1-.05,cut:t1})}
// ---------- los insertos: el caso clínico y las notas ----------
{const t0=LT(1);snd(t0+.05,'paper');snd(t0+.55,'z_stamp');snd(t0+1.2,'pen',{end:t0+2.2,rate:3,gain:.3});snd(t0+2.2,'pen',{end:t0+2.7,rate:1.5,gain:.25});
  [[6.1,7.3],[7.6,8.7],[8.8,9.6]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.28}));snd(t0+8.9,'z_marker',{end:t0+9.8,gain:.7,pan:.1})}
{const t0=LT(2);snd(t0+.05,'paper');snd(t0+.5,'z_stamp');[[.1,1.0],[1.0,1.9],[2.5,3.7],[3.6,3.9],[4.1,5.2],[4.6,5.8]].forEach(([a,b])=>snd(t0+a,'pen',{end:t0+b,rate:2.6,gain:.26}))}
// ---------- 15-03, de día: sentada a los pies de la cama; mira a la cámara ----------
{const t0=LT(3);snd(t0+.3,'z_bed',{end:t0+.9,v:.6,thump:.2});zoomS(t0,[[2.2,3.2],[4.6,5.4]]);snd(t0+5.2,'sub',{end:t0+5.95,cut:t0+6.0});snd(t0+6.0,'hit2')}
// ---------- 16-03: la cámara de infrarrojos; a las 3:07 empieza a sudar sangre; abre los ojos y mira a la cámara ----------
{const t0=LT(4),tb=DAYS.cam.s0,on=(T307+.64)-tb;snd(t0,'z_breath',{end:LT(5)+2.4,per:4.2,v:1.2,pan:PH});zoomS(t0,[[2.3,3.6]]);
  snd(t0+on,'m_ooze',{end:LT(6),k0:.05,k1:.9,pan:PH,cut:LT(6)});dropsS(t0+on+1.6,LT(6)-.2,1.3,'cloth',.7,PH,7)}
{const t0=LT(5);zoomS(t0,[[.45,1.5],[1.5,2.3],[2.3,4.5]]);snd(t0+1.8,'sub',{end:t0+2.45,cut:t0+2.47});snd(t0+2.45,'k_lid',{v:1.2,pan:PH});snd(t0+2.47,'hit2');snd(t0+2.5,'z_sting',{gain:1});
  snd(t0+2.5,'m_pant',{end:LT(6)-.05,per:1.6,shake:.3,v:.6,pan:PH,cut:LT(6)});snd(t0+3.75,'tinnitus',{end:LT(6)-.05})}
// ---------- 17-03: el salón; el mando, PLAY, STOP, PLAY. Arriba, en el dormitorio, sangra a la vez ----------
{const tA=LT(6);snd(tA+.3,'k_cloth',{end:tA+.8,v:.4,pan:PNAR});snd(tA+2.2,'m_remote',{pan:PNAR});snd(tA+2.3,'vcrplay',{pan:PTV,gain:.4});snd(tA+2.36,'m_crt',{pan:PTV});
  const tS=LT(7)+3.83,tP=LT(7)+4.88;snd(tA+2.4,'m_tapeaud',{end:tS,pan:PTV,cut:tS});snd(tS-.08,'m_remote',{pan:PNAR});snd(tS,'vcrstop',{pan:PTV});snd(tS+.04,'m_crt',{pan:PTV,v:.8});
  snd(tP-.08,'m_remote',{pan:PNAR});snd(tP,'vcrplay',{pan:PTV,gain:.4});snd(tP+.06,'m_crt',{pan:PTV});snd(tP+.1,'m_tapeaud',{end:LT(10),pan:PTV,cut:LT(10)});
  // la parte de arriba de la pantalla partida: su respiración y la sangre, que se paran con el STOP y vuelven con el PLAY
  const t0=LT(7),on=t0+2.2;snd(t0,'z_breath',{end:on,per:4.2,v:.9});snd(on,'m_ooze',{end:tS,k0:.15,k1:.8,cut:tS+.02});snd(on+.2,'m_pant',{end:tS,per:1.3,shake:.4,v:.5,cut:tS+.02});
  snd(tS+.05,'z_breath',{end:tP,per:3.4,v:.9,cut:tP});snd(tP+.05,'m_ooze',{end:LT(8),k0:.8,k1:1.3,cut:LT(8)});snd(tP+.05,'m_pant',{end:LT(8),per:1.0,shake:.6,v:.6,cut:LT(8)});
  snd(tS-.3,'sub',{end:tS,cut:tS+.02});snd(tP+.12,'hit2')}
// ---------- se da cuenta: el zoom a la tele, ella mirando desde la pantalla ----------
{const t0=LT(8);snd(t0+1.8,'k_cloth',{end:t0+2.6,v:.5,pan:PNAR});zoomS(t0,[[.8,4.4]]);snd(t0,'heart',{end:LT(9),bpm0:64,bpm1:92});snd(t0+3.0,'sub',{end:LT(9)-.02,cut:LT(9)})}
// ---------- el hermano: se gira, y luego se inclina hacia la tele ----------
{const t0=LT(9);snd(t0+.8,'k_cloth',{end:t0+1.2,v:.5,pan:PHER});snd(t0+2.25,'k_cloth',{end:t0+3.0,v:.6,pan:PHER});snd(t0+2.3,'creak',{end:t0+2.9});snd(t0+2.6,'sub',{end:LT(10)-.02,cut:LT(10)})}
// ---------- 18-03, 03:08: se incorpora llorando sangre, salto, va hasta la cámara y la tapa con la mano ----------
{const t0=LT(10),pc=pan1([.36,1.25,2.6]);snd(t0,'z_bed',{end:t0+.9,v:1,thump:.4,pan:pc});snd(t0+.1,'m_pant',{end:t0+C_SKIP,per:.9,shake:.8,v:.9,pan:pc,cut:t0+C_SKIP});
  snd(t0+.1,'m_ooze',{end:t0+C_SKIP,k0:1.2,k1:1.6,pan:pc,cut:t0+C_SKIP});[.5,.85,1.25,1.6].forEach((u,i)=>snd(t0+u,'m_drop',{s:'cloth',v:.9,pan:pc}));
  snd(t0+C_SKIP,'hit2');snd(t0+C_SKIP+.02,'z_gasp',{gain:.6});
  for(let u=C_WALK[0]+.05,i=0;u<C_WALK[1];u+=.56,i++)snd(t0+u,'m_bare',{wet:1,v:.8+.15*i,pan:pan1([1.02,.1,lerp(2.3,1.08,clamp((u-C_WALK[0])/(C_WALK[1]-C_WALK[0]),0,1))])});
  dropsS(t0+C_SKIP+.15,t0+C_COVER,.33,'wood',1,pan1([1.0,0,1.6]),21);
  snd(t0+C_SKIP+.1,'m_pant',{end:t0+C_COVER,per:.8,shake:.9,v:1.2,pan:.3,cut:t0+C_COVER});snd(t0+C_UP[0],'sub',{end:t0+C_COVER,cut:t0+C_COVER+.02});
  snd(t0+C_ARM[0],'k_cloth',{end:t0+C_ARM[1],v:.7,pan:.3});
  snd(t0+C_COVER,'m_lenshit',{v:1});snd(t0+C_COVER,'hit');snd(t0+C_COVER+.02,'z_sting',{gain:1.1});
  snd(t0+C_COVER+.1,'m_pant',{end:t0+C_STATIC,per:.85,shake:1,v:.7,cut:t0+C_STATIC});
  snd(t0+C_COVER+.75,'m_smear',{end:t0+C_STATIC-.1,v:1,cut:t0+C_STATIC});
  snd(t0+C_STATIC,'z_tapecut');snd(t0+C_STATIC,'z_static',{end:LT(11)});snd(t0+C_STATIC,'hit2')}
// ---------- por la mañana: la cama sin sábanas; luego, el salón: la caja de las cintas ----------
{const t0=LT(11);zoomS(t0,[[.2,1.7]]);const tb=t0+1.75,pb=pan2([0,.6,2.95]);[.6,1.3,2.0].forEach(u=>snd(tb+u,'m_flap',{pan:pb}));snd(tb+2.5,'m_packtape',{end:tb+3.6,pan:pb,cut:LT(12)});
  snd(tb+.2,'step',{surf:'wood',gain:.5,soft:1})}
// ---------- 2026: el móvil; escribe el título, sube y le da al play ----------
{const t0=LT(12);for(let u=.15,i=0;u<1.4;u+=.075+.07*hash(i*3.3),i++)snd(t0+u,'m_tap',{v:.8+.3*hash(i)});snd(t0+1.42,'m_tap',{v:1.1});snd(t0+2.92,'notify');snd(t0+3.2,'m_tap',{v:1.3});snd(t0+3.22,'hit2')}
// ---------- esta noche: duerme tranquila; empieza a sangrar con tu play; abre los ojos; está debajo de la cámara ----------
{const t0=LT(13);snd(t0,'z_breath',{end:LT(14)+2.2,per:4.6,v:1.2,pan:PH});zoomS(t0,[[1.8,4.4]])}
{const t0=LT(14),on=(T307)-DAYS.end.s0;snd(t0+on,'m_ooze',{end:LT(15)+L_JUMP,k0:.1,k1:1.4,pan:PH,cut:LT(15)+L_JUMP});zoomS(t0,[[0,4.17]]);
  snd(t0+2.0,'m_pant',{end:LT(15)+L_JUMP,per:1.5,shake:.4,v:.6,pan:PH,cut:LT(15)+L_JUMP});dropsS(t0+on+1.2,LT(15)+L_JUMP,1.0,'cloth',.7,PH,33);snd(t0+2.6,'sub',{end:LT(15)+L_OPEN[0],cut:LT(15)+L_OPEN[0]+.02})}
{const t0=LT(15);zoomS(t0,[[0,2.19]]);snd(t0+L_OPEN[0],'k_lid',{v:1.3,pan:PH});snd(t0+L_OPEN[0]+.02,'hit2');snd(t0+L_OPEN[0]+.05,'z_sting',{gain:1});snd(t0+L_LOOK[0],'tinnitus',{end:t0+L_JUMP});
  snd(t0+L_JUMP,'hit');snd(t0+L_JUMP+.02,'z_sting',{gain:1.2});snd(t0+L_JUMP,'m_pant',{end:t0+L_STATIC,per:.75,shake:1,v:1.4,pan:.25,cut:t0+L_STATIC});
  dropsS(t0+L_JUMP+.1,t0+L_STATIC,.3,'wood',1,.2,41);snd(t0+L_JUMP+.4,'sub',{end:t0+L_STATIC,cut:t0+L_STATIC+.02});
  snd(t0+L_STATIC,'z_tapecut');snd(t0+L_STATIC,'z_static',{end:t0+L_TITLE+.15});snd(t0+L_STATIC,'hit2');snd(t0+L_TITLE,'w_title');snd(t0+L_TITLE,'hit')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
