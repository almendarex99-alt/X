// S9 · "EL CAJÓN 14" — short vertical de terror analógico: grabaciones de las cámaras de seguridad del depósito de un hospital (1997).
// Hecho real de partida: el síndrome de Lázaro (circulación espontánea que vuelve minutos después de parar la reanimación) y las lesiones
// de la reanimación (costillas y esternón rotos). El resto es ficción. Cada cosa tiene su consecuencia: la puerta del 14 rayada por dentro,
// la sábana que se queda en el suelo, el rastro que lleva del 14 a la puerta, la linterna en el suelo, el 15 que no llega a cerrar.
window.CINE=1;window.GRADE='rgba(150,170,160,.05)';window.COVER_TEXT=['EL CAJÓN','*14*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[440,585];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}
const lerpA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
// ---------- vectores 3D ----------
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
// ================== TIEMPOS (segundos del vídeo) ==================
// palabra a palabra: WT(línea, segundos desde que empieza a hablar)
const WT=(i,s)=>LT(i)+s;
const T_GUR=WT(2,1.3);                    // la camilla empuja la puerta del depósito
const T_PUSH=WT(4,.05),T_PUSHE=WT(4,1.75); // mete la bandeja del 14
const T_SHUT=WT(4,1.95),T_LATCH=WT(4,2.95);// cierra la puerta (la empuja y se cierra sola) y baja la palanca
const KNOCKS=[1.58,1.86,2.08,2.62,2.8,2.95,3.3].map(s=>WT(5,s));   // los golpes desde dentro
const K15=[WT(19,2.6),WT(19,4.15)];        // al final, desde dentro del 15
const T_UNL=WT(6,.35),T_DOPEN=WT(6,.55),T_PULL=WT(6,1.45),T_SHEET=WT(6,2.6);
const T_PHONE=WT(8,.3);
const T_SIT=WT(9,.05);
const T_LOFF=WT(10,1.42);                 // se va la luz (las 4:12)
const T_IRSW=T_LOFF+.32;                  // las cámaras pasan a infrarrojos (clic del filtro)
const T_BANG=WT(11,1.0),T_LATCH14=WT(11,1.78),T_OPEN14=WT(11,2.05);   // revienta el cierre y la puerta se abre
const T_ROLL=WT(12,-.25);                 // la bandeja sale rodando
const T_SLIDE=WT(12,.2),T_DROP=WT(12,1.0),T_CRAWL=WT(12,1.25),T_CRAWLE=WT(13,.05);
const T_RISE=WT(13,.05),T_UP=WT(13,1.75);
const T_MOFF=WT(15,.42);                  // apaga el monitor
const T_DING=WT(16,.95),T_DOC=WT(16,1.85);// el ascensor y la doctora
const T_GRAB=WT(17,.2),T_THUD=WT(17,.55),T_JUMP=WT(17,1.55),T_CLOSE15=WT(17,2.55),T_EXIT=WT(17,3.62);
const T_G0=WT(2,.45),T_G1=LE(2)-.25;        // la camilla entra
// ================== RELOJ DEL GRABADOR (segundos del día) ==================
const hms=(h,m,s)=>h*3600+m*60+s;
function dvrSec(t){const L=lineAt(t),i=L.i,k=t-LT(i);
  if(i>=9&&i<=15)return hms(4,12,0)+(t-T_LOFF);
  if(i===16||i===17)return t>=T_JUMP?hms(4,33,41)+(t-T_JUMP):hms(4,31,20)+(t-LT(16));
  if(i>=18)return hms(7,2,9)+(t-LT(18));
  const base=[hms(4,12,0),0,hms(3,40,12),0,hms(3,52,40),hms(4,0,2),hms(4,3,17),0,hms(4,6,5)][i];return base+k}
function clockHM(t){const s=dvrSec(t);return [Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s%60)]}
const pad2=n=>String(n).padStart(2,'0');
function dvrStr(t){const [h,m,s]=clockHM(t);return `${pad2(h)}:${pad2(m)}:${pad2(s)}`}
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
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);// ================== CUERPOS EN 3D ==================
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
  const arms=[0,1].map(j=>{const sd=j?1:-1,sh=j?shR:shL,tg=(p.hands&&p.hands[j])||vC(sh,up.U,-.53*s,up.F,.05*s,up.R,sd*.05*s);
    const pole=(p.elb&&p.elb[j])||vC([0,0,0],up.F,-.8,up.R,sd*.45,up.U,-.15);const r=ik3(sh,tg,.29*s,.27*s,pole);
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
  const add=(a,b,ra,rb,col,nm,post)=>{if(zc){const ia=a[2]>zc.z,ib=b[2]>zc.z,wantIn=zc.keep==='in';
      if(ia!==ib){const k=(zc.z-a[2])/(b[2]-a[2]),m=vM(a,b,k),rm=lerp(ra,rb,k);if(ia===wantIn){b=m;rb=rm}else{a=m;ra=rm}}else if(ia!==wantIn)return}
    parts.push({a,b,ra:ra*s,rb:rb*s,col,nm,post})};
  const {arms,legs,up,fr}=J,skin=cfg.skin;
  legs.forEach((l,j)=>{add(l.hp,l.kn,.088,.064,cfg.pants,'th');add(l.kn,l.an,.06,.042,cfg.pants,'sh');
    if(cfg.shoe)add(l.an,l.toe,.048,.04,cfg.shoe,'ft');else add(vC(l.an,[0,1,0],.0),l.toe,.04,.03,skin,'ft',(g2,a,b,sc)=>{if(j===1&&cfg.tag)toeTag(g2,K,l,sc,lit(l.an))})});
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
  parts.push({head:1,a:J.head,b:J.head,ra:0,rb:0,cut:zc&&((J.head[2]>zc.z)!==(zc.keep==='in'))});
  // de atrás hacia delante
  parts.forEach(q=>{q.d=K.tr(...vM(q.a,q.b,.5))[2]+(q.head?-.02:0)});parts.sort((x,y)=>y.d-x.d);
  for(const q of parts){if(q.head){if(!q.cut)skHead(g,K,J,cfg,lit(J.head),o);continue}
    const a=K.P(...q.a),b=K.P(...q.b);if(!a||!b)continue;const sa=K.F/a[2],sb=K.F/b[2];capS(g,a,b,Math.max(.6,q.ra*sa),Math.max(.6,q.rb*sb),q.col,lit(vM(q.a,q.b,.5)),o.hl);if(q.post)q.post(g,a,b,(sa+sb)/2)}}
// la cabeza: cráneo (elipse girada según el eje de la cabeza), mandíbula, orejas, pelo y, si mira hacia la cámara, la cara
function skHead(g,K,J,cfg,lt,o){const s=J.s,hf=J.hf,c=K.P(...J.head);if(!c)return;const sc=K.F/c[2],r=.1*s*sc;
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
    [-1,1].forEach(sd=>{const e=P3(.082,.012,sd*.036);if(!e)return;const so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.3);so.addColorStop(0,`rgba(0,0,0,${o.dead?.55:.35})`);so.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=so;g.beginPath();g.arc(e[0],e[1],r*.3,0,7);g.fill();
      if(o.eyes>0){glowAt(g,e[0],e[1],r*.35,[255,255,255],.8*o.eyes);g.fillStyle=`rgba(255,255,255,${.95*o.eyes})`;g.beginPath();g.arc(e[0],e[1],Math.max(1,r*.07),0,7);g.fill()}
      else{g.fillStyle=o.dead?'rgba(200,205,205,.75)':'rgba(30,22,20,.9)';g.beginPath();g.ellipse(e[0],e[1],Math.max(.8,r*.1*fv),Math.max(.6,r*(o.blink?.02:.06)),ang,0,7);g.fill();if(o.dead){g.fillStyle='rgba(90,95,100,.7)';g.beginPath();g.arc(e[0],e[1],Math.max(.5,r*.04),0,7);g.fill()}}});
    // nariz
    const n0=P3(.096,.0,0),n1=P3(.118,-.035,0);if(n0&&n1){g.strokeStyle=sk(.55*dk);g.lineWidth=Math.max(1,r*.12);g.lineCap='round';g.beginPath();g.moveTo(n0[0],n0[1]);g.lineTo(n1[0],n1[1]);g.stroke();g.strokeStyle=sk(1.0);g.lineWidth=Math.max(.7,r*.05);g.beginPath();g.moveTo(n0[0],n0[1]);g.lineTo(n1[0],n1[1]);g.stroke()}
    // boca
    const m=P3(.088,-.058,0);if(m){if((o.mouth||0)>.05){g.fillStyle='rgba(12,6,6,.92)';g.beginPath();g.ellipse(m[0],m[1]+r*.06*o.mouth,r*.16,r*(.05+.22*o.mouth),ang,0,7);g.fill()}
      else{g.strokeStyle='rgba(60,30,28,.75)';g.lineWidth=Math.max(1,r*.06);g.beginPath();g.moveTo(m[0]-r*.15,m[1]);g.quadraticCurveTo(m[0],m[1]+r*.03,m[0]+r*.15,m[1]);g.stroke()}}
    // cejas
    if(!o.dead)[-1,1].forEach(sd=>{const b0=P3(.088,.045,sd*.018),b1=P3(.082,.05,sd*.056);if(b0&&b1){g.strokeStyle=cfg.hair||'rgba(40,30,25,.8)';g.lineWidth=Math.max(1,r*.07);g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}});
    g.restore()}}
// el tronco: escote del pijama, la bata, o (en el cadáver) los electrodos, el pecho hundido y las costillas
function torsoDetail(g,K,J,cfg,o,lt){const s=J.s,up=J.up,P=(...a)=>K.P(...vC(J.shC,...a));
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
// ================== EL DEPÓSITO ==================
// x a la derecha, z hacia el fondo. La cámara 2 está arriba, en la esquina delantera izquierda.
const MX0=-2.8,MX1=2.8,MZ0=-.2,MZ1=5.4,MH=2.8,BZ=5.33;
const DCOL=[-1.95,-1.2,-.45],DROW=[1.64,1.0,.36],DW=.68,DH=.56,CDEP=2.1;
// puerta n: bisagra a la DERECHA (se abre hacia la cámara y enseña la cara interior), palanca a la izquierda
const DOOR=n=>{const r=Math.floor((n-10)/3),c=(n-10)%3;return {n,r,c,cx:DCOL[c],y0:DROW[r],y1:DROW[r]+DH,hx:DCOL[c]+DW/2,ty:DROW[r]+.1}};
const D14=DOOR(14),D15=DOOR(15);
const XD={x0:1.15,x1:2.15,h:2.1};                // puerta del pasillo (bisagra a la derecha, abre hacia dentro)
const AUT={x0:1.6,x1:2.3,z0:.9,z1:2.7,h:.9};     // mesa de autopsias
const GUR={len:1.95,w:.6,h:1.0};                 // camilla
const CAM2={x:-.9,y:2.62,z:-.1,yaw:.158,pitch:-.309,F:1150};
// ---------- texturas que no cambian (se pintan una vez) ----------
const TXC={};
function txc(key,w,h,fn){if(!TXC[key]){const [c,x]=OFF(w,h);fn(x,w,h);TXC[key]=c}return TXC[key]}
function steel(x,w,h,k=1){const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,rgbm([196,200,202],k));g.addColorStop(.5,rgbm([168,172,176],k));g.addColorStop(1,rgbm([150,154,158],k));x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<220;i++){const y=hash(i*7.3)*h,l=20+hash(i*3.1)*w*.6,x0=hash(i*1.7)*w;x.fillStyle=hash(i*9.1)<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';x.fillRect(x0,y,l,1)}}
// cara de una puerta de nevera vista de frente: palanca a la izquierda, placa con el número arriba, junta de goma
function doorFront(n,card){return txc('df'+n+(card?'c':''),340,280,(x,w,h)=>{steel(x,w,h,1);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=4;x.strokeRect(2,2,w-4,h-4);
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=2;x.strokeRect(10,10,w-20,h-20);
  // palanca de cierre (vertical, cromada) con su pestillo
  const lg=x.createLinearGradient(26,0,58,0);lg.addColorStop(0,'#5a5e62');lg.addColorStop(.4,'#eef0f2');lg.addColorStop(1,'#6a6e72');x.fillStyle=lg;rr(x,30,70,26,150,10);x.fill();x.fillStyle='#3a3c40';x.fillRect(24,90,38,14);x.fillRect(24,186,38,14);
  // placa negra con el número y portatarjetas
  x.fillStyle='#16181a';rr(x,w/2-40,22,80,48,6);x.fill();x.font='bold 40px Inter';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e8e8e0';x.fillText(String(n),w/2,47);
  x.strokeStyle='rgba(40,40,40,.7)';x.lineWidth=3;x.strokeRect(w/2+70,26,110,70);x.fillStyle='rgba(235,232,220,.92)';x.fillRect(w/2+74,30,102,62);
  if(card){x.fillStyle='rgba(30,30,80,.85)';x.font='italic 500 19px Inter';x.textAlign='left';x.fillText('V. 14',w/2+82,48);x.fillText('03:40',w/2+82,74)}
  else{x.strokeStyle='rgba(120,120,120,.5)';x.lineWidth=1;[48,62,76].forEach(y=>{x.beginPath();x.moveTo(w/2+82,y);x.lineTo(w/2+168,y);x.stroke()})}})}
// cara interior: chapa lisa, la junta negra alrededor y (en la del 14, desde las cuatro) las rayas de sangre de unos dedos sin uñas
function doorInner(n,scr){return txc('di'+n+(scr?'s':''),340,280,(x,w,h)=>{steel(x,w,h,.82);x.strokeStyle='#121214';x.lineWidth=14;rr(x,8,8,w-16,h-16,10);x.stroke();
  if(scr)scratches(x,w,h,7)})}
function scratches(x,w,h,seed){for(let gI=0;gI<11;gI++){const bx=40+hash(gI*3.7+seed)*(w-120),by=30+hash(gI*5.1+seed)*(h-110),len=40+hash(gI*2.3+seed)*110,ang=-.25+hash(gI*7.7+seed)*.5,dry=.55+hash(gI*1.9)*.4;
    for(let f=0;f<4;f++){x.strokeStyle=`rgba(${90+40*hash(gI+f)|0},${8+10*hash(f*3+gI)|0},10,${dry*(1-f*.12)})`;x.lineWidth=2.2+hash(gI*5+f)*3.2;x.lineCap='round';x.beginPath();const ox=bx+f*11*Math.cos(ang),oy=by+f*11*Math.sin(ang)*.3;
      x.moveTo(ox,oy);x.bezierCurveTo(ox+len*.3*Math.sin(ang),oy+len*.35,ox+len*.15*Math.sin(ang),oy+len*.7,ox+len*.25*Math.sin(ang),oy+len);x.stroke();
      x.fillStyle=`rgba(110,12,12,${dry})`;x.beginPath();x.ellipse(ox,oy,3.2,4.5,0,0,7);x.fill()}}
  // una uña entera, arrancada, pegada en la junta
  x.fillStyle='rgba(225,200,180,.95)';x.save();x.translate(w-40,h*.55);x.rotate(.5);x.beginPath();x.ellipse(0,0,7,10,0,0,7);x.fill();x.fillStyle='rgba(120,20,20,.9)';x.fillRect(-6,6,12,4);x.restore()}
// azulejos: líneas de junta proyectadas sobre una cara rectangular (p0 arriba-izq, p1 arriba-der, p3 abajo-izq)
function tileF(nu,nv,col){return (g,K,it,q)=>{if(it.d>9)return;const [A,B,C,D]=q.p;g.strokeStyle=col;g.lineWidth=Math.max(.7,K.F*.004/it.d);g.beginPath();
  for(let i=1;i<nu;i++){const a=K.P(...vM(A,D,i/nu)),b=K.P(...vM(B,C,i/nu));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
  for(let i=1;i<nv;i++){const a=K.P(...vM(A,B,i/nv)),b=K.P(...vM(D,C,i/nv));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}}
// caja orientada (camilla, carro): centro (cx,cz), rumbo yaw (largo a lo largo del rumbo)
function obox(Q,cx,cz,yaw,len,wid,y0,y1,c,o={}){const f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],P=(l,y,w)=>[cx+f[0]*l+r[0]*w,y,cz+f[2]*l+r[2]*w],L=len/2,Wd=wid/2,b=o.bias||0;
  quadW(Q,[P(-L,y1,-Wd),P(L,y1,-Wd),P(L,y1,Wd),P(-L,y1,Wd)],c.map(v=>v*1.08),{bias:b});
  [[-L,-Wd,L,-Wd,.75],[L,-Wd,L,Wd,.9],[L,Wd,-L,Wd,.75],[-L,Wd,-L,-Wd,.9]].forEach(([l0,w0,l1,w1,k])=>quadW(Q,[P(l0,y0,w0),P(l0,y1,w0),P(l1,y1,w1),P(l1,y0,w1)],c.map(v=>v*k),{bias:b}))}
// ---------- estado del mundo en el instante wt ----------
// ángulo de las puertas: 0 cerrada · ~1.6 abierta del todo
function door14A(wt){
  if(wt<LT(4)-.6)return 0;                                   // llega el cuerpo: el 14 está cerrado y vacío
  if(wt<T_SHUT)return 1.75;                                  // la bandeja fuera, con él encima
  if(wt<T_SHUT+.45)return lerp(1.75,.6,ez(wt,T_SHUT,T_SHUT+.45));               // la arrastra con la mano mientras se aparta
  if(wt<T_SHUT+.6)return .6*(1-Math.pow(seg01(wt,T_SHUT+.45,T_SHUT+.6),2));       // y se cierra sola (golpe)
  if(wt<T_DOPEN){let a=0;KNOCKS.forEach(k=>{if(wt>k&&wt<k+.25)a=Math.max(a,.012*Math.exp(-(wt-k)*16)*Math.cos((wt-k)*90))});return Math.abs(a)}
  if(wt<LT(7)+.1)return wt<T_DOPEN+.5?1.0*ez(wt,T_DOPEN,T_DOPEN+.5):lerp(1.0,1.6,ez(wt,T_DOPEN+.5,T_DOPEN+.85));
  if(wt<T_BANG)return 0;
  if(wt<T_LATCH14){const k=wt-T_BANG;return .015*Math.exp(-k*12)*Math.abs(Math.cos(k*70))}
  if(wt<T_OPEN14)return .1*ez(wt,T_LATCH14,T_LATCH14+.12);
  return lerp(.1,1.85,ez(wt,T_OPEN14,T_OPEN14+1.3))}
function tray14(wt){
  if(wt<LT(4)-.6)return 0;
  if(wt<T_PUSH)return 1.85;
  if(wt<T_PUSHE)return 1.85*(1-ez(wt,T_PUSH,T_PUSHE));
  if(wt<T_PULL)return 0;
  if(wt<LT(7)+.1)return 1.1*ez(wt,T_PULL,T_PULL+1.0);
  if(wt<T_ROLL)return 0;
  return .9*ez(wt,T_ROLL,T_SLIDE)}
function door15A(wt){if(wt<T_JUMP)return 0;if(wt<T_CLOSE15)return lerp(1.2,.25,ez(wt,T_JUMP,T_CLOSE15));const k=wt-T_CLOSE15;let a=k<.25?.06+.05*Math.exp(-k*14)*Math.abs(Math.cos(k*40)):.06;K15.forEach(q=>{if(wt>q&&wt<q+.3)a+=.012*Math.exp(-(wt-q)*14)*Math.abs(Math.cos((wt-q)*80))});return a}
// la puerta del pasillo: la camilla la empuja; la doctora la abre; la cosa sale
function xdoorA(wt){if(wt>=LT(18))return 0;let a=0;const swing=(t0,open,hold)=>{if(wt<t0)return 0;const k=wt-t0;if(k<.35)return open*ease(k/.35);if(k<.35+hold)return open;const q=k-.35-hold;return open*Math.exp(-q*2.2)*Math.cos(q*3.2)};
  a=Math.max(a,swing(T_GUR-.15,1.45,2.6));a=Math.max(a,swing(T_DOC-.35,1.3,.9));a=Math.max(a,swing(T_EXIT,1.2,.7));return clamp(a,0,1.6)}
const isIR=wt=>wt>=T_IRSW&&wt<LT(18);
const lightsOn=wt=>wt<T_LOFF||wt>=LT(18);
// ---------- el mundo ----------
// o.mode: 'lit' | 'ir' ; o.monoff (sin figuras, para el cuadro del monitor)
function morgueWorld(wt,o={}){const QB=[],QI=[],QF0=[],QD=[],QK=[],Q=[],ir=o.mode==='ir';
  const env={lights:[],amb:ir?.03:.2,fall:ir?.15:.13,tint:ir?[1,1,1]:[.95,1.02,1.0],max:1.35};
  if(ir)env.lights.push({x:CAM2.x+.2,y:CAM2.y-.15,z:CAM2.z+.2,i:3.6,on:1});
  else{const fl=lightsOn(wt)?1:0;env.lights.push({x:-1.0,y:2.72,z:3.6,i:.9*fl,on:1},{x:1.0,y:2.72,z:1.9,i:.9*fl,on:1})}
  env.lights.push({x:1.65,y:2.3,z:5.3,i:.06,on:1});                     // el cartel de salida
  const fl=flashState(wt);if(fl&&fl.on)env.lights.push({x:fl.hit[0],y:fl.hit[1]+.2,z:fl.hit[2],i:.55,on:1});
  // suelo de resina gris (con la pendiente al sumidero), paredes de azulejo blanco y techo de placas
  const fc=[118,120,116],wc=[206,210,204],cc=[180,182,176];
  for(let x=MX0;x<MX1-1e-6;x+=.56)for(let z=MZ0;z<MZ1-1e-6;z+=.56){const x2=Math.min(MX1,x+.56),z2=Math.min(MZ1,z+.56);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],fc.map(v=>v*(.97+.06*hash(x*3+z*7))));quadW(QB,[[x,MH,z],[x2,MH,z],[x2,MH,z2],[x,MH,z2]],cc,{f:tileF(1,1,'rgba(0,0,0,.25)')})}
  const tl='rgba(80,90,88,.35)';
  for(let x=MX0;x<MX1-1e-6;x+=.56)for(let y=0;y<MH-1e-6;y+=.7){const x2=Math.min(MX1,x+.56),y2=Math.min(MH,y+.7);if(x2>XD.x0+.01&&x<XD.x1-.01&&y<XD.h-.01)continue;quadW(QB,[[x,y2,MZ1],[x2,y2,MZ1],[x2,y,MZ1],[x,y,MZ1]],wc,{f:tileF(5,4,tl)})}
  [[XD.x0,XD.x1,XD.h,MH]].forEach(([a,b,y0,y1])=>quadW(QB,[[a,y1,MZ1],[b,y1,MZ1],[b,y0,MZ1],[a,y0,MZ1]],wc,{f:tileF(4,1,tl)}));
  for(let z=MZ0;z<MZ1-1e-6;z+=.56)for(let y=0;y<MH-1e-6;y+=.7){const z2=Math.min(MZ1,z+.56),y2=Math.min(MH,y+.7);quadW(QB,[[MX0,y2,z],[MX0,y2,z2],[MX0,y,z2],[MX0,y,z]],wc.map(v=>v*.94),{f:tileF(5,4,tl)});quadW(QB,[[MX1,y2,z2],[MX1,y2,z],[MX1,y,z],[MX1,y,z2]],wc.map(v=>v*.9),{f:tileF(5,4,tl)})}
  // zócalo sanitario (media caña) y franja verde de azulejo
  [[MX0+.004,MX1-.004]].forEach(([a,b])=>{quadW(QD,[[a,.12,MZ1-.004],[b,.12,MZ1-.004],[b,0,MZ1-.004],[a,0,MZ1-.004]],[110,140,128]);quadW(QD,[[a,1.22,MZ1-.004],[b,1.22,MZ1-.004],[b,1.15,MZ1-.004],[a,1.15,MZ1-.004]],[90,150,132])});
  quadW(QD,[[MX0+.004,.12,MZ0],[MX0+.004,.12,MZ1],[MX0+.004,0,MZ1],[MX0+.004,0,MZ0]],[106,136,124]);quadW(QD,[[MX1-.004,.12,MZ1],[MX1-.004,.12,MZ0],[MX1-.004,0,MZ0],[MX1-.004,0,MZ1]],[100,130,118]);
  quadW(QD,[[MX0+.004,1.22,MZ0],[MX0+.004,1.22,MZ1],[MX0+.004,1.15,MZ1],[MX0+.004,1.15,MZ0]],[88,146,128]);quadW(QD,[[MX1-.004,1.22,MZ1],[MX1-.004,1.22,MZ0],[MX1-.004,1.15,MZ0],[MX1-.004,1.15,MZ1]],[84,140,124]);
  // sumidero redondo en el centro del suelo
  QD.push({p:[[.25,.002,2.65],[.55,.002,2.65],[.55,.002,2.95]],c:[0,0,0],a:0,f:(g,K,it)=>{const c=K.P(.4,.002,2.8),e=K.P(.52,.002,2.8),f=K.P(.4,.002,2.92);if(!c||!e||!f)return;const rx=Math.hypot(e[0]-c[0],e[1]-c[1]),ry=Math.hypot(f[0]-c[0],f[1]-c[1]);
    g.fillStyle=rgbm([40,42,40],clamp(it.L*1.4,.1,1));g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,7);g.fill();g.strokeStyle=rgbm([150,152,150],clamp(it.L*1.4,.1,1));g.lineWidth=1.5;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(c[0]+i*rx/4,c[1]-ry*Math.sqrt(1-(i/4)**2));g.lineTo(c[0]+i*rx/4,c[1]+ry*Math.sqrt(1-(i/4)**2));g.stroke()}}});
  // lo que se ha ido quedando en el suelo: el rastro, la sangre de la doctora, la sábana
  QD.push({p:[[-1.2,.002,4.0],[1,.002,4.0],[0,.002,3.0]],c:[0,0,0],a:0,f:(g,K,it)=>floorMarks(g,K,wt,ir,it.L)});
  // techo: dos pantallas fluorescentes (encendidas o apagadas)
  [[-1.0,3.6],[1.0,1.9]].forEach(([x,z])=>{const on=lightsOn(wt)&&!ir;obox(QK,x,z,0,1.25,.32,MH-.08,MH-.005,on?[255,255,250]:[150,150,146],{bias:.02});
    if(on)QK.push({p:[[x-.1,MH-.09,z],[x+.1,MH-.09,z],[x,MH-.09,z+.1]],c:[0,0,0],a:0,f:(g,K)=>{const p=K.P(x,MH-.1,z);if(p)glowAt(g,p[0],p[1],K.F*.9/p[2],[235,245,240],.35)}})});
  // reloj de pared encima de la puerta (marca lo mismo que el grabador)
  const ck=[.55,2.38,MZ1-.01];QK.push({p:[[ck[0]-.15,ck[1]+.15,ck[2]],[ck[0]+.15,ck[1]+.15,ck[2]],[ck[0]+.15,ck[1]-.15,ck[2]],[ck[0]-.15,ck[1]-.15,ck[2]]],c:[0,0,0],a:0,f:(g,K,it)=>{const P4=[[ck[0]-.15,ck[1]+.15,ck[2]],[ck[0]+.15,ck[1]+.15,ck[2]],[ck[0]-.15,ck[1]-.15,ck[2]],[ck[0]+.15,ck[1]-.15,ck[2]]];
    texQuad(g,K,P4,200,200,x=>{x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
      const [h,m,s]=clockHM(wt);const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();x.strokeStyle='#b02020';x.lineWidth=2;const sa=s/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()},{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})}});
  // cartel de SALIDA (con batería: se queda encendido en el apagón)
  QK.push({p:[[1.4,2.32,MZ1-.03],[1.9,2.32,MZ1-.03],[1.9,2.15,MZ1-.03]],c:[0,0,0],a:0,f:(g,K)=>{const P4=[[1.4,2.33,MZ1-.03],[1.9,2.33,MZ1-.03],[1.4,2.15,MZ1-.03],[1.9,2.15,MZ1-.03]];texQuad(g,K,P4,250,90,x=>{x.fillStyle='#1e8a3a';x.fillRect(0,0,250,90);x.fillStyle='#f4fff4';x.font='bold 50px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('SALIDA',125,47)},{L:1,fk:0,fc:[0,0,0]});const p=K.P(1.65,2.24,MZ1-.04);if(p)glowAt(g,p[0],p[1],K.F*.35/p[2],[120,255,150],ir?.25:.12)}});
  // ---- la pared de neveras: marco, puertas cerradas y los huecos del 14 y el 15 ----
  const bankC=[178,182,184];
  // interior de los compartimentos 14 y 15 (se ve por el hueco cuando su puerta no está cerrada del todo)
  [D14,D15].forEach(D=>{const a=D===D14?door14A(wt):door15A(wt);if(a<.004)return;const x0=D.cx-.31,x1=D.cx+.31,y0=D.y0+.03,y1=D.y1-.03,z1=BZ+CDEP,ic=[60,64,70];
    quadW(QI,[[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1]],ic.map(v=>v*.5));quadW(QI,[[x0,y0,BZ],[x0,y1,BZ],[x0,y1,z1],[x0,y0,z1]],ic.map(v=>v*.8));quadW(QI,[[x1,y0,z1],[x1,y1,z1],[x1,y1,BZ],[x1,y0,BZ]],ic.map(v=>v*.7));
    quadW(QI,[[x0,y1,BZ],[x1,y1,BZ],[x1,y1,z1],[x0,y1,z1]],ic.map(v=>v*.6));quadW(QI,[[x0,y0,z1],[x1,y0,z1],[x1,y0,BZ],[x0,y0,BZ]],ic.map(v=>v*.9));
    // rieles de la bandeja
    [x0+.02,x1-.02].forEach(xr=>lineItem(QI,[[xr,D.ty-.03,BZ],[xr,D.ty-.03,BZ+1],[xr,D.ty-.03,z1]],[120,124,128],.02,{bias:-.1}))});
  // lo que hay dentro del 14 y el 15 (bandeja y cuerpo), antes de pintar la cara de las neveras: solo se ve por el hueco
  QI.push({p:[[D14.cx,D14.ty,BZ+1],[D14.cx+.1,D14.ty,BZ+1],[D14.cx,D14.ty+.1,BZ+1]],c:[0,0,0],a:0,f:(g,K)=>{if(door14A(wt)>.004){drawTray(g,K,D14,tray14(wt),'in',wt,o)}}});
  QI.push({p:[[D15.cx,D15.ty,BZ+1],[D15.cx+.1,D15.ty,BZ+1],[D15.cx,D15.ty+.1,BZ+1]],c:[0,0,0],a:0,f:(g,K)=>{if(door15A(wt)>.004)drawTray(g,K,D15,0,'in',wt,o)}});
  const BX0=-2.36,BX1=-.04,BY0=.2,BY1=2.3;
  // marco: tiras entre los huecos (los huecos del 14 y el 15 quedan abiertos para sus puertas)
  const cells=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)cells.push(DOOR(10+r*3+c));
  const xs=[BX0,...DCOL.flatMap(c=>[c-DW/2,c+DW/2]),BX1],ys=[BY0,...[...DROW].reverse().flatMap(y=>[y,y+DH]),BY1];
  for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const inC=i%2===1&&j%2===1;if(inC)continue;quadW(QF0,[[xs[i],ys[j+1],BZ],[xs[i+1],ys[j+1],BZ],[xs[i+1],ys[j],BZ],[xs[i],ys[j],BZ]],bankC)}
  // laterales y remate de la pared de neveras (sobresale 7 cm)
  quadW(QF0,[[BX1,BY0,BZ],[BX1,BY1,BZ],[BX1,BY1,MZ1],[BX1,BY0,MZ1]],bankC.map(v=>v*.8));quadW(QF0,[[BX0,BY1,BZ],[BX1,BY1,BZ],[BX1,BY1,MZ1],[BX0,BY1,MZ1]],bankC.map(v=>v*1.05));
  quadW(QF0,[[BX0,BY0,BZ],[BX1,BY0,BZ],[BX1,0,BZ],[BX0,0,BZ]],[70,74,78]);
  // puertas cerradas (las que no se mueven nunca)
  cells.forEach(D=>{if(D.n===14||D.n===15)return;const P4=[[D.cx-DW/2,D.y1,BZ-.004],[D.cx+DW/2,D.y1,BZ-.004],[D.cx-DW/2,D.y0,BZ-.004],[D.cx+DW/2,D.y0,BZ-.004]];
    QF0.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[150,150,150],a:0,f:(g,K,it)=>texQuad(g,K,P4,340,280,x=>x.drawImage(doorFront(D.n,0),0,0),{L:clamp(it.L*1.0+.04,0,1.2),fk:0,fc:[0,0,0]})})});
  // puertas 14 y 15: hoja con grosor, cara de fuera, cara de dentro y canto
  [[D14,door14A(wt),wt>=KNOCKS[0]],[D15,door15A(wt),false]].forEach(([D,a,scr])=>leafItems(Q,D,a,scr,wt));
  // ---- la bandeja del 14 / 15 fuera de la nevera (lo que asoma) ----
  Q.push({p:[[D14.cx,D14.ty,BZ-.3],[D14.cx+.1,D14.ty,BZ-.3],[D14.cx,D14.ty,BZ-.6]],c:[0,0,0],a:0,bias:.0,f:(g,K)=>drawTray(g,K,D14,tray14(wt),'out',wt,o)});
  // ---- puerta del pasillo (doble acción, con ventanuco de vidrio armado) ----
  xdoorItems(QB,Q,wt,ir);
  // ---- mesa de autopsias, balanza colgante y carro de instrumental ----
  const ss=[188,192,196];cube(Q,S0,AUT.x0,AUT.x1,AUT.h-.05,AUT.h,AUT.z0,AUT.z1,ss,{bias:.02});
  quadW(Q,[[AUT.x0+.06,AUT.h+.002,AUT.z0+.08],[AUT.x1-.06,AUT.h+.002,AUT.z0+.08],[AUT.x1-.06,AUT.h+.002,AUT.z1-.08],[AUT.x0+.06,AUT.h+.002,AUT.z1-.08]],ss.map(v=>v*.82),{bias:.05});
  cube(Q,S0,(AUT.x0+AUT.x1)/2-.14,(AUT.x0+AUT.x1)/2+.14,0,AUT.h-.05,(AUT.z0+AUT.z1)/2-.3,(AUT.z0+AUT.z1)/2+.3,ss.map(v=>v*.75));
  lineItem(Q,[[1.95,MH,1.4],[1.95,2.2,1.4],[1.95,1.75,1.4]],[90,90,90],.012,{bias:.1});rbox(Q,1.95,1.4,0,.22,.22,1.55,1.75,[200,200,196]);
  QK.push({p:[[1.95,1.5,1.4],[2.05,1.5,1.4],[1.95,1.45,1.5]],c:[0,0,0],a:0,f:(g,K,it)=>{const c=K.P(1.95,1.46,1.4),e=K.P(2.12,1.46,1.4);if(!c||!e)return;const r=Math.abs(e[0]-c[0]);g.fillStyle=rgbm([170,174,176],clamp(it.L*1.3,.1,1.1));g.beginPath();g.ellipse(c[0],c[1],r,r*.35,0,0,Math.PI);g.fill()}});
  cube(Q,S0,.95,1.4,.85,.88,1.7,2.2,ss);[[.97,1.72],[1.38,1.72],[.97,2.18],[1.38,2.18]].forEach(([x,z])=>cube(Q,S0,x-.012,x+.012,0,.85,z-.012,z+.012,[120,120,124]));cube(Q,S0,.95,1.4,.3,.32,1.7,2.2,ss.map(v=>v*.85));
  [[1.02,1.8,.18,.03],[1.08,1.95,.22,.025],[1.2,2.05,.16,.02]].forEach(([x,z,l,w])=>cube(Q,S0,x,x+l,.88,.895,z,z+w,[220,224,228],{bias:.05}));
  // ---- camilla aparcada junto a la pared (después de pasar el cuerpo a la bandeja) ----
  const gp=gurneyAt(wt);if(gp)Q.push({p:[[gp.x,.5,gp.z],[gp.x+.1,.5,gp.z],[gp.x,.6,gp.z]],c:[0,0,0],a:0,f:(g,K)=>drawGurney(g,K,gp,wt,o,env)});
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  return {QB,QI,QF0,QD,QK,Q,env}}
// hoja de una puerta de nevera girada a (bisagra a la derecha)
function leafCorners(D,a,off=0){const d=[-Math.cos(a),0,-Math.sin(a)],n=[Math.sin(a),0,-Math.cos(a)],h=[D.hx,0,BZ],f=vC(h,d,DW);const o=vK(n,off);
  return {d,n,TLf:vA([f[0],D.y1,f[2]],o),TRf:vA([h[0],D.y1,h[2]],o),BLf:vA([f[0],D.y0,f[2]],o),BRf:vA([h[0],D.y0,h[2]],o)}}
function leafItems(Q,D,a,scr,wt){const fr=leafCorners(D,a,.004),bk=leafCorners(D,a,-.05);
  const front=[fr.TLf,fr.TRf,fr.BLf,fr.BRf],back=[bk.TRf,bk.TLf,bk.BRf,bk.BLf];
  Q.push({p:[back[0],back[1],back[3],back[2]],c:[140,140,140],a:0,bias:a<.02?-.03:0,f:(g,K,it)=>texQuad(g,K,back,340,280,x=>x.drawImage(doorInner(D.n,scr),0,0),{L:clamp(it.L*.9+.03,0,1.2),fk:0,fc:[0,0,0]})});
  quadW(Q,[fr.TLf,bk.TLf,bk.BLf,fr.BLf],[150,154,158],{bias:a<.02?-.02:.01});
  Q.push({p:[front[0],front[1],front[3],front[2]],c:[150,150,150],a:0,bias:a<.02?.03:.02,f:(g,K,it)=>{texQuad(g,K,front,340,280,x=>x.drawImage(doorFront(D.n,D.n===14),0,0),{L:clamp(it.L*1.0+.04,0,1.2),fk:0,fc:[0,0,0]});
    // dedos que asoman por la rendija y se agarran al canto (el 14, al abrirse desde dentro)
    if(D.n===14&&wt>=T_LATCH14-.05&&wt<T_SLIDE+.2)edgeFingers(g,K,D,a,wt);if(D.n===15&&wt>=LT(19)+.4)edgeFingers15(g,K,D,a,wt)}})}
// cuatro dedos grises, sin uñas, que salen de dentro y rodean el canto libre de la puerta
function edgeFingers(g,K,D,a,wt){const lc=leafCorners(D,a,0),k=ez(wt,T_LATCH14-.05,T_LATCH14+.35),out=ez(wt,T_SLIDE-.3,T_SLIDE+.1);if(k<=0||out>=1)return;
  for(let f=0;f<4;f++){const y=D.y0+.22+f*.03+.006*Math.sin(wt*9+f),base=vC([lc.TLf[0],y,lc.TLf[2]],lc.n,.04),tip=vC(base,lc.n,-.055*k,lc.d,-.045*k);const A=K.P(...base),B=K.P(...tip),C=K.P(...vC(tip,lc.d,-.02*k));if(!A||!B||!C)continue;const sc=K.F/A[2];
    g.fillStyle=rgbm([168,166,160],.9);g.lineCap='round';capsule(g,A,B,sc*.0095,sc*.0085);capsule(g,B,C,sc*.0085,sc*.0075);g.fillStyle='rgba(110,12,14,.95)';g.beginPath();g.arc(C[0],C[1],sc*.008,0,7);g.fill();
    g.strokeStyle='rgba(120,14,14,.7)';g.lineWidth=Math.max(1,sc*.004);g.beginPath();g.moveTo(C[0],C[1]);g.lineTo(C[0]+sc*.004,C[1]+sc*.03*(1+f%2));g.stroke()}}
function edgeFingers15(g,K,D,a,wt){const lc=leafCorners(D,a,0),k=ez(wt,LT(19)+.4,LT(19)+1.0);if(k<=0)return;
  for(let f=0;f<3;f++){const y=D.y0+.08+f*.032,sc0=Math.sin(wt*7+f*1.3)*.008,base=vC([lc.TLf[0],y,lc.TLf[2]],lc.n,.035),tip=vC(base,lc.n,-.05*k,lc.d,-(.028+sc0)*k);const A=K.P(...base),B=K.P(...tip);if(!A||!B)continue;const sc=K.F/A[2];
    g.fillStyle=rgbm([226,190,170],.95);g.lineCap='round';capsule(g,A,B,sc*.009,sc*.008);g.fillStyle=f===1?'rgba(150,20,30,.95)':'rgba(120,10,12,.95)';g.beginPath();g.arc(B[0],B[1],sc*.0085,0,7);g.fill();
    g.strokeStyle='rgba(120,10,12,.75)';g.lineWidth=Math.max(1,sc*.004);g.beginPath();g.moveTo(B[0],B[1]);g.lineTo(B[0]-sc*.004,B[1]+sc*.035);g.stroke()}}
// la bandeja de acero (fuera: lo que asoma; dentro: lo que se ve por el hueco), con lo que lleve encima
function drawTray(g,K,D,o,part,wt,opt){const x0=D.cx-.27,x1=D.cx+.27,y=D.ty,zf=BZ-o,zb=zf+2.0,za=part==='out'?zf:Math.max(zf,BZ),zz=part==='out'?Math.min(BZ,zb):zb;if(zz>za+.005){
  const L=clamp(opt.lit?opt.lit([D.cx,y,(za+zz)/2]):.8,.05,1.2);const Pq=pp=>pp.map(p=>K.P(...p));
  const poly=(pts,col)=>{const s=Pq(pts);if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
  poly([[x0,y-.03,za],[x1,y-.03,za],[x1,y-.03,zz],[x0,y-.03,zz]],rgbm([120,124,128],L*.7));
  poly([[x0,y,za],[x1,y,za],[x1,y,zz],[x0,y,zz]],rgbm([186,190,194],L));
  [x0,x1].forEach(xx=>poly([[xx,y,za],[xx,y+.025,za],[xx,y+.025,zz],[xx,y,zz]],rgbm([210,214,218],L)));
  if(part==='out'){poly([[x0,y-.03,zf],[x1,y-.03,zf],[x1,y+.025,zf],[x0,y+.025,zf]],rgbm([150,154,158],L));const h0=K.P(D.cx-.12,y+.01,zf-.04),h1=K.P(D.cx+.12,y+.01,zf-.04);if(h0&&h1){g.strokeStyle=rgbm([225,228,230],L);g.lineWidth=Math.max(1.5,K.F*.014/h0[2]);g.beginPath();g.moveTo(h0[0],h0[1]);g.lineTo(h1[0],h1[1]);g.stroke()}}
  // sangre en la bandeja (después de que salga)
  if(D.n===14&&wt>=T_SLIDE){const s=Pq([[D.cx-.12,y+.003,zf+.05],[D.cx+.15,y+.003,zf+.05],[D.cx+.1,y+.003,Math.min(zz,zf+.9)],[D.cx-.14,y+.003,Math.min(zz,zf+.9)]]);if(s.every(Boolean)){g.fillStyle=`rgba(${opt.mode==='ir'?40:90},${opt.mode==='ir'?40:14},${opt.mode==='ir'?40:14},.55)`;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}}
  }if(opt.noFig)return;
  // el que esté en la bandeja
  if(D.n===14){const zc={z:BZ,keep:part};const bs=bodyState(wt);if(bs&&bs.where==='tray'){const J=bs.J;skDraw(g,K,J,CORPSE,{lit:opt.lit,zcut:zc,dead:!bs.alive,eyes:bs.eyes||0,mouth:bs.mouth||0,hl:opt.hl});if(bs.sheet!=null)drawSheet(g,K,bs.sheetP,bs.sheet,opt.lit,zc)}}
  if(D.n===15&&part==='in'&&wt>=T_JUMP){const J=docInDrawer();skDraw(g,K,J,DOCC,{lit:opt.lit,zcut:{z:BZ,keep:'in'},hl:opt.hl})}}
// ---- la sábana: malla sobre el cuerpo tumbado (sigue su perfil) ----
// sp: {o:[x,y,z] cabecera (centro, a la altura del soporte), dir:[x,0,z] hacia los pies, w: ancho del soporte}; top: hasta dónde cubre (0 = desde la cabeza, .3 = desde el pecho)
function drawSheet(g,K,sp,top,lit,zc){const N=14,M=8,len=2.05,hw=.36,D=vN(sp.dir),Rr=[D[2],0,-D[0]],prof=u=>{const L=u*len;return L<.25?.2*Math.sin(clamp(L/.25)*Math.PI*.5+.0)*.9:L<.55?.21:L<.9?.2:L<1.05?.18:L<1.7?.13:L<1.85?.17:.05};
  const pt=(i,j)=>{const u=lerp(top,1,i/N),v=lerp(-1,1,j/M),L=u*len,h=prof(u),cr=Math.max(0,1-Math.pow(Math.abs(v)/.78,2.2));let y=sp.o[1]+.015+h*Math.pow(cr,.55);
      const lat=v*hw;if(Math.abs(v)>.78)y=sp.o[1]+.015-(Math.abs(v)-.78)/.22*.09;return vC(sp.o,D,L,Rr,lat,[0,1,0],y-sp.o[1])};
  const G=[];for(let i=0;i<=N;i++){G.push([]);for(let j=0;j<=M;j++)G[i].push(pt(i,j))}
  const qs=[];for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=G[i][j],b=G[i+1][j],c=G[i+1][j+1],d=G[i][j+1];if(zc){const inn=[a,b,c,d].map(p=>p[2]>zc.z);const keep=zc.keep==='in';if(inn.every(v=>v!==keep))continue}
    const n=vN(vX(vS(b,a),vS(d,a)));qs.push({p:[a,b,c,d],n,dd:K.tr(...vM(a,c,.5))[2]})}
  qs.sort((x,y)=>y.dd-x.dd);const Ld=vN([-.3,1,-.4]);
  qs.forEach(q=>{const s=q.p.map(p=>K.P(...p));if(s.some(p=>!p))return;const sh=.55+.45*Math.abs(vD(q.n,Ld)),L=clamp((lit?lit(q.p[0]):1)*sh,.05,1.15);g.fillStyle=rgbm([236,236,230],L);g.strokeStyle=g.fillStyle;g.lineWidth=.8;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke()});
  // borde de la sábana doblada (cuando está bajada hasta el pecho)
  if(top>.05){const e0=K.P(...G[0][1]),e1=K.P(...G[0][M-1]);if(e0&&e1){g.strokeStyle=rgbm([200,200,194],clamp(lit?lit(G[0][4]):1,.05,1.1));g.lineWidth=Math.max(2,K.F*.025/e0[2]);g.beginPath();g.moveTo(e0[0],e0[1]);G[0].slice(1,M).forEach(p=>{const s=K.P(...p);if(s)g.lineTo(s[0],s[1])});g.stroke()}}}
// ---- la puerta del pasillo ----
function xdoorItems(QB,Q,wt,ir){const a=xdoorA(wt),h=XD.h,hx=XD.x1,w=XD.x1-XD.x0,f=[hx-Math.cos(a)*w,MZ1-Math.sin(a)*w];
  // marco y lo que se ve detrás (el pasillo en penumbra)
  QB.push({p:[[XD.x0,h,MZ1],[XD.x1,h,MZ1],[XD.x1,0,MZ1],[XD.x0,0,MZ1]],c:[0,0,0],a:0,f:(g,K)=>{const P=[[XD.x0,h,MZ1],[XD.x1,h,MZ1],[XD.x1,0,MZ1],[XD.x0,0,MZ1]].map(p=>K.P(...p));if(P.some(p=>!p))return;
    const on=!ir&&lightsOn(wt)||wt>=LT(16)&&wt<LT(18);g.fillStyle=on?'rgb(70,72,66)':'rgb(14,15,14)';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const fl=K.P(XD.x0+.1,0,MZ1+1.2),fr=K.P(XD.x1-.1,0,MZ1+1.2);if(fl&&fr){g.fillStyle=on?'rgb(96,94,86)':'rgb(22,22,20)';g.beginPath();g.moveTo(P[3][0],P[3][1]);g.lineTo(P[2][0],P[2][1]);g.lineTo(fr[0],fr[1]);g.lineTo(fl[0],fl[1]);g.closePath();g.fill()}}});
  quadW(QB,[[XD.x0-.06,h+.06,MZ1-.006],[XD.x1+.06,h+.06,MZ1-.006],[XD.x1+.06,h,MZ1-.006],[XD.x0-.06,h,MZ1-.006]],[150,154,150]);
  [[XD.x0-.06,XD.x0],[XD.x1,XD.x1+.06]].forEach(([a0,a1])=>quadW(QB,[[a0,h,MZ1-.006],[a1,h,MZ1-.006],[a1,0,MZ1-.006],[a0,0,MZ1-.006]],[150,154,150]));
  const P4=[[f[0],h,f[1]],[hx,h,MZ1],[f[0],0,f[1]],[hx,0,MZ1]];
  Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:-.02,f:(g,K,it)=>texQuad(g,K,P4,300,630,x=>{x.fillStyle='#8c9a94';x.fillRect(0,0,300,630);x.fillStyle='#a8b4ae';x.fillRect(12,12,276,606);
      x.fillStyle=(!ir&&lightsOn(wt))?'#5c6460':'#1a1c1a';x.fillRect(95,70,110,150);x.strokeStyle='rgba(200,210,205,.35)';x.lineWidth=1.5;for(let q=80;q<220;q+=16){x.beginPath();x.moveTo(95,q);x.lineTo(205,q);x.stroke()}for(let q=105;q<205;q+=16){x.beginPath();x.moveTo(q,70);x.lineTo(q,220);x.stroke()}
      x.strokeStyle='#5a625e';x.lineWidth=6;x.strokeRect(95,70,110,150);x.fillStyle='#c8ccc8';x.fillRect(30,300,60,140);x.fillStyle='#7a8680';x.fillRect(0,540,300,90)},{L:clamp(it.L*1.0+.03,0,1.2),fk:0,fc:[0,0,0]})})}
// ---- la camilla ----
function gurneyAt(wt){if(wt>=LT(2)-.2&&wt<LT(3)){const g=gurPath(wt);return g}if(wt>=LT(3))return {x:-2.42,z:2.1,yaw:0,body:false};return null}
function drawGurney(g,K,gp,wt,opt,env){const f=[Math.sin(gp.yaw),0,Math.cos(gp.yaw)],r=[Math.cos(gp.yaw),0,-Math.sin(gp.yaw)],L=GUR.len/2,Wd=GUR.w/2,P=(l,y,w)=>[gp.x+f[0]*l+r[0]*w,y,gp.z+f[2]*l+r[2]*w];
  const lit=opt.lit||(()=>1),Lc=clamp(lit([gp.x,.8,gp.z]),.05,1.2),S=p=>K.P(...p);const poly=(pts,col)=>{const s=pts.map(S);if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
  const ln=(a,b,w,col)=>{const A=S(a),B=S(b);if(!A||!B)return;g.strokeStyle=col;g.lineWidth=Math.max(1,K.F*w/A[2]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()};
  const legs=[[-L+.08,-Wd+.05],[L-.08,-Wd+.05],[-L+.08,Wd-.05],[L-.08,Wd-.05]];
  const toCam=vN([K.c.x-gp.x,0,K.c.z-gp.z]);legs.sort((a,b)=>vD(vS(P(b[0],0,b[1]),P(a[0],0,a[1])),toCam));
  legs.forEach(([l,w])=>{ln(P(l,.1,w),P(l,GUR.h-.06,w),.022,rgbm([150,154,158],Lc));const wh=S(P(l,.05,w));if(wh){g.fillStyle=rgbm([30,30,32],Lc);g.beginPath();g.arc(wh[0],wh[1],K.F*.045/wh[2],0,7);g.fill()}});
  poly([P(-L+.05,.32,-Wd+.04),P(L-.05,.32,-Wd+.04),P(L-.05,.32,Wd-.04),P(-L+.05,.32,Wd-.04)],rgbm([160,164,168],Lc*.85));
  poly([P(-L,GUR.h-.06,-Wd),P(L,GUR.h-.06,-Wd),P(L,GUR.h-.06,Wd),P(-L,GUR.h-.06,Wd)],rgbm([150,154,158],Lc*.8));
  poly([P(-L,GUR.h-.03,-Wd+.02),P(L,GUR.h-.03,-Wd+.02),P(L,GUR.h-.03,Wd-.02),P(-L,GUR.h-.03,Wd-.02)],rgbm([70,90,110],Lc));
  // barandillas y asa de empuje (atrás)
  [-Wd,Wd].forEach(w=>ln(P(-L+.15,GUR.h+.12,w),P(L-.15,GUR.h+.12,w),.016,rgbm([200,204,208],Lc)));ln(P(-L-.02,GUR.h+.1,-Wd+.05),P(-L-.02,GUR.h+.1,Wd-.05),.02,rgbm([210,214,218],Lc));
  if(gp.body){const J=bodyOnGurney(gp);skDraw(g,K,J,CORPSE,{lit,dead:true,hl:opt.hl});drawSheet(g,K,{o:P(L-.05,GUR.h-.03,0),dir:vK(f,-1),w:GUR.w},0,lit)}
  if(!gp.body&&wt>=LT(3)){// la sábana quedó doblada sobre la camilla vacía? no: se fue con el cuerpo; queda la funda de plástico del colchón
  }}
// ================== REPARTO ==================
const ATTC={s:1,skin:[196,150,122],top:[62,136,138],pants:[58,128,130],shoe:[232,232,228],hair:'#2a1e16',sleeve:'short',kind:'scrubs'};
const DOCC={s:.95,skin:[214,172,148],top:[236,236,232],pants:[44,44,52],shoe:[30,30,34],hair:'#3a2618',sleeve:'long',coat:1,bun:1,kind:'coat',hairF:.03,hairU:.06};
const CORPSE={s:1.02,skin:[140,138,136],top:[140,138,136],pants:[124,132,144],shoe:null,hair:'#2c2a28',sleeve:'short',kind:'corpse',tag:1,raw:1,hairR:.98};
const lerpAng=(a,b,k)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*k};
function standP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,s=o.s||1,w=(o.stance||.11)*s,fo=o.fo||0;
  return Object.assign({x,z,yaw,py:.95*s,feet:[[x-R[0]*w+F[0]*(.02+fo),.075*s,z-R[2]*w+F[2]*(.02+fo)],[x+R[0]*w-F[0]*.02,.075*s,z+R[2]*w-F[2]*.02]]},o)}
// mezcla de dos posturas (las manos y los pies que falten se resuelven con la postura en reposo)
function pMix(A,B,k,cfg){if(k<=0)return A;if(k>=1)return B;const o={};['x','z','py','pitch','roll','tw','hunch','hy','hp','hr'].forEach(q=>{o[q]=lerp(A[q]||0,B[q]||0,k)});o.yaw=lerpAng(A.yaw||0,B.yaw||0,k);
  const JA=skJoints(A,cfg),JB=skJoints(B,cfg);o.hands=[0,1].map(j=>vM((A.hands&&A.hands[j])||JA.arms[j].wr,(B.hands&&B.hands[j])||JB.arms[j].wr,k));
  o.feet=[0,1].map(j=>vM((A.feet&&A.feet[j])||JA.legs[j].an,(B.feet&&B.feet[j])||JB.legs[j].an,k));
  ['toe','hdir','elb','knee'].forEach(q=>{if(A[q]||B[q])o[q]=[0,1].map(j=>{const a=A[q]&&A[q][j],b=B[q]&&B[q][j];return a&&b?vM(a,b,k):(k<.5?a:b)||null})});return o}
// claves [t, postura | (wt)=>postura]
function kfEval(list,wt,cfg){const R=x=>typeof x==='function'?x(wt):x;if(wt<=list[0][0])return R(list[0][1]);for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(wt<t1)return pMix(R(a),R(b),ease((wt-t0)/(t1-t0)),cfg)}return R(list[list.length-1][1])}
// ================== EL CELADOR ==================
// línea 2: empuja la camilla desde el pasillo (camino con curva) — él va detrás, con las manos en el asa
const GPATH=mkPath([[1.65,9.0],[1.65,4.35],...arcPts(.75,4.35,.9,Math.PI/2,Math.PI,12).slice(1),[-.3,3.45]]);
const G_D0=1.6,G_BACK=GUR.len/2+.42;
const gurD=wt=>lerp(G_D0,GPATH.L,ease(seg01(wt,T_G0,T_G1)));
function gurPath(wt){const d=gurD(wt),p=GPATH.at(d);return {x:p[0],z:p[1],yaw:GPATH.yaw(d),body:true,d}}
// cuándo toca la puerta la parte delantera de la camilla
const T_GUR2=(()=>{for(let w=T_G0;w<T_G1;w+=.01){const g=gurPath(w);if(g.z+Math.cos(g.yaw)*GUR.len/2<MZ1+.02)return w}return T_G0})();
function gurHandle(gp,j){const f=[Math.sin(gp.yaw),0,Math.cos(gp.yaw)],r=[Math.cos(gp.yaw),0,-Math.sin(gp.yaw)];return vC([gp.x,GUR.h+.1,gp.z],f,-GUR.len/2-.02,r,(j?1:-1)*(GUR.w/2-.1))}
// asa de la bandeja del 14 y canto libre / palanca de su puerta
const trayHandle=(o,j)=>[D14.cx+(j?.1:-.1),D14.ty+.01,BZ-o-.045];
function leafPt(D,a,dist,y,off=0){const d=[-Math.cos(a),0,-Math.sin(a)],n=[Math.sin(a),0,-Math.cos(a)];return vC([D.hx,y,BZ],d,dist,n,off)}
const LEVER=a=>leafPt(D14,a,DW*.873,1.3,-.035);
function attState(wt){
  // ---- línea 2: la camilla ----
  if(wt>=LT(2)-.2&&wt<LT(3)){const gp=gurPath(wt),G=gait(GPATH,gp.d-G_BACK,ATTC,{step:.56});const fr=skFrame(G.yaw),p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.14,feet:G.feet,hands:[gurHandle(gp,0),gurHandle(gp,1)],elb:[-1,1].map(sd=>vC([0,0,0],fr.F,-.4,[0,1,0],-1,fr.R,sd*.35))};return skJoints(p,ATTC)}
  // ---- línea 4: mete la bandeja, cierra la puerta (se aparta mientras la arrastra) y baja la palanca ----
  if(wt>=LT(4)-.6&&wt<LT(5)){const o=tray14(wt),cx=D14.cx;
    if(wt<T_PUSHE){const G=gait(mkPath([[cx,3.06],[cx,4.91]]),1.85-o,ATTC,{step:.5});return skJoints({x:G.x,z:G.z,yaw:0,py:G.py,pitch:.22,feet:G.feet,hands:[trayHandle(o,0),trayHandle(o,1)]},ATTC)}
    const a=door14A(wt),edge=leafPt(D14,Math.max(a,.6),.62,1.27,.02);
    if(wt<T_SHUT+.45){const k=ez(wt,T_SHUT,T_SHUT+.45),G=gait(mkPath([[cx,4.91],[cx-.05,4.45]]),.46*k,ATTC,{yaw:0,step:.45});
      const hand=wt<T_SHUT?vM(trayHandle(0,1),leafPt(D14,1.75,.62,1.27,.02),ez(wt,T_PUSHE,T_SHUT)):edge;return skJoints({x:G.x,z:G.z,yaw:-.1,py:G.py,pitch:.18,feet:G.feet,hands:[null,hand],tw:-.15},ATTC)}
    const k=ez(wt,T_SHUT+.6,T_LATCH-.15),G=gait(mkPath([[cx-.05,4.45],[cx-.15,4.82]]),.38*k,ATTC,{step:.42,yaw:0});
    const lv=LEVER(0),down=ez(wt,T_LATCH-.2,T_LATCH),rel=ez(wt,T_LATCH+.15,T_LATCH+.45),hand=wt<T_SHUT+.6?edge:vM(vM(edge,[lv[0],lv[1]+.08,lv[2]],ez(wt,T_SHUT+.6,T_LATCH-.2)),[lv[0],lv[1]-.06,lv[2]],down);
    return skJoints({x:G.x,z:G.z,yaw:0,py:G.py,pitch:.16,feet:G.feet,hands:[null,rel>0?vM(hand,vC([G.x,.55,G.z],[1,0,0],.24),rel):hand]},ATTC)}
  // ---- línea 6: abre el 14, saca la bandeja y le baja la sábana hasta el pecho ----
  if(wt>=LT(6)&&wt<LE(6)+.4){const cx=D14.cx;
    if(wt<T_DOPEN+.85){const a=door14A(wt),lv=LEVER(a),k=ez(wt,T_DOPEN,T_DOPEN+.5),G=gait(mkPath([[-1.3,4.85],[-1.4,4.45]]),.41*k,ATTC,{yaw:-.15+.4*k,step:.42});
      const lift=ez(wt,T_UNL,T_UNL+.2),hand=wt<T_UNL?null:wt<T_DOPEN+.5?vC(lv,[0,1,0],.06*lift):vM(lv,vC([G.x,.6,G.z],[-1,0,0],.22),ez(wt,T_DOPEN+.5,T_DOPEN+.85));
      return skJoints({x:G.x,z:G.z,yaw:-.15+.4*k,py:G.py,pitch:.12,feet:G.feet,hands:[hand,null]},ATTC)}
    if(wt<T_PULL){const k=ez(wt,T_DOPEN+.85,T_PULL),G=gait(mkPath([[-1.4,4.45],[cx,4.91]]),.53*k,ATTC,{step:.45,yaw:lerp(.25,0,k)});
      return skJoints({x:G.x,z:G.z,yaw:lerp(.25,0,k),py:G.py,pitch:.18,feet:G.feet,hands:[0,1].map(j=>vM(vC([G.x,.6,G.z],[1,0,0],(j?1:-1)*.24),trayHandle(0,j),ez(wt,T_PULL-.35,T_PULL)))},ATTC)}
    const o=tray14(wt);
    if(wt<T_PULL+1.05){const G=gait(mkPath([[cx,4.91],[cx,3.81]]),o,ATTC,{back:true,step:.42});return skJoints({x:G.x,z:G.z,yaw:0,py:G.py,pitch:.2,feet:G.feet,hands:[trayHandle(o,0),trayHandle(o,1)]},ATTC)}
    // la sábana: la coge por el borde de la cabeza y la baja hasta el pecho
    const zf=BZ-1.1,sk=sheetTop(wt),zs=zf+.06+2.05*sk,k=ez(wt,T_PULL+1.05,T_SHEET);
    const hands=[0,1].map(j=>vM(trayHandle(1.1,j),[cx+(j?.17:-.17),D14.ty+.2,zs],k));
    if(wt<T_SHEET+.7)return skJoints(standP(cx,3.81+.2*ez(wt,T_PULL+1.05,T_SHEET+.4),0,{pitch:.18+.3*ez(wt,T_SHEET-.2,T_SHEET+.4),hands}),ATTC);
    // suelta la sábana y retrocede un paso; se queda mirándole la cara
    const r=ez(wt,T_SHEET+.7,T_SHEET+1.6),SP=mkPath([[cx,4.01],[cx+.28,3.82],[cx+.52,3.74]]),G=gait(SP,SP.L*r,ATTC,{step:.36,yaw:-.62*r});
    const rest=[0,1].map(j=>vC([G.x,.86,G.z],[1,0,0],(j?1:-1)*.2,[0,0,1],.1));
    return skJoints({x:G.x,z:G.z,yaw:-.62*r,py:G.py,pitch:lerp(.48,.12,r),feet:G.feet,hands:[0,1].map(j=>vM(hands[j],rest[j],r)),hy:-.05*r,hp:.25*r},ATTC)}
  return null}
const sheetTop=wt=>wt<T_SHEET?0:.25*ez(wt,T_SHEET,T_SHEET+.55);
// ================== EL CUERPO ==================
// tumbado boca arriba: centro de la cabeza, dirección hacia los pies, altura de la superficie
function supineJ(head,dir,y,o={}){const D=vN(dir),U=vK(D,-1),fr=frUF(U,[0,1,0]),R=fr.R,s=CORPSE.s;const pel=vC(head,D,.68*s);pel[1]=y+.115;
  const hands=[-1,1].map(sd=>{const v=vC(pel,R,sd*.25,U,-.04);v[1]=y+.045;return v}),feet=[-1,1].map(sd=>{const v=vC(pel,R,sd*.1,U,-.9);v[1]=y+.075;return v});
  return skJoints({frame:fr,x:pel[0],py:pel[1],z:pel[2],hp:o.hp||-.05,hy:o.hy||0,hands,feet,toe:[-1,1].map(sd=>vN(vC([0,1,0],R,sd*.3,U,-.25))),hdir:[D,D],elb:[[0,-1,0],[0,-1,0]],knee:[[0,1,0],[0,1,0]]},CORPSE)}
function bodyOnGurney(gp){const f=[Math.sin(gp.yaw),0,Math.cos(gp.yaw)],y=GUR.h-.03,head=vC([gp.x,y+.11,gp.z],f,-(GUR.len/2-.2));return supineJ(head,f,y)}
// el camino del cuerpo al salir: por la bandeja, por encima del borde y por el suelo (curva suave, re-muestreada por longitud)
const ZE=BZ-.9;
const CPATH=(()=>{const K0=[[-1.2,1.22,BZ+1.95],[-1.2,1.22,ZE+.3],[-1.2,1.22,ZE+.05],[-1.2,1.12,ZE-.17],[-1.2,.84,ZE-.38],[-1.19,.48,ZE-.52],[-1.17,.19,ZE-.66],[-1.12,.12,ZE-.86],[-.92,.12,ZE-1.02],[-.58,.12,ZE-1.1],[-.15,.12,ZE-1.07],[.27,.12,ZE-.97],[.57,.12,ZE-.84],[.78,.12,ZE-.72]];
  const pts=[];for(let i=0;i<K0.length-1;i++){const p0=K0[Math.max(0,i-1)],p1=K0[i],p2=K0[i+1],p3=K0[Math.min(K0.length-1,i+2)];for(let s=0;s<10;s++){const t=s/10,t2=t*t,t3=t2*t;
    pts.push([0,1,2].map(c=>.5*((2*p1[c])+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3)))}}pts.push(K0[K0.length-1]);
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+vL(vS(pts[i],pts[i-1])));const L=cum[cum.length-1];
  const at=u=>{u=clamp(u,0,L);let lo=0,hi=cum.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(cum[m]<=u)lo=m;else hi=m}const k=(u-cum[lo])/((cum[hi]-cum[lo])||1);return vM(pts[lo],pts[hi],k)};
  const uz=(z,from=0)=>{for(let u=from;u<L;u+=.005){if(at(u)[2]<=z)return u}return L};
  const uy=(y,from=0)=>{for(let u=from;u<L;u+=.005){if(at(u)[1]<=y)return u}return L};
  return {L,at,uz,uy}})();
const U_H0=CPATH.uz(ZE+.13),U_FL=CPATH.uy(.125),U_D1=U_FL-.05,U_D2=U_FL+.5,U_END=CPATH.L;
function cFrame(u){const a=CPATH.at(u-.04),b=CPATH.at(u+.04),T=vN(vS(b,a));let side=vX([0,1,0],T);side=vL(side)<1e-3?[-1,0,0]:vN(side);const N=vN(vX(T,side));return {T,N,fr:frUF(T,vK(N,-1))}}
// cuánto ha avanzado la cabeza por el camino
function crawlU(wt){if(wt<T_SLIDE)return U_H0;if(wt<T_DROP){const k=seg01(wt,T_SLIDE,T_DROP);return lerp(U_H0,U_D1,Math.pow(k,1.6)+.04*Math.sin(k*Math.PI*3)*k*(1-k))}
  if(wt<T_DROP+.22)return lerp(U_D1,U_D2,ease(seg01(wt,T_DROP,T_DROP+.22)));if(wt<T_CRAWL)return U_D2;
  const n=6,k=seg01(wt,T_CRAWL,T_CRAWLE)*n,i=Math.floor(k),f=k-i;return lerp(U_D2,U_END,Math.min(n,i+ease(Math.min(1,f*1.25)))/n)}
// apoyos de las manos en el suelo: adelantados a la cabeza, alternando lados
const PLANTS=(()=>{const o=[];for(let k=0;k<14;k++){const u=U_FL+.42+k*.3;if(u>U_END+.35)break;const j=k%2,F=cFrame(Math.min(u,U_END-.05)),side=vN(vX(F.T,[0,1,0])),p=CPATH.at(Math.min(u,U_END));
  o.push({u,j,p:[p[0]-side[0]*(j?1:-1)*.24,.02,p[2]-side[2]*(j?1:-1)*.24],dir:[F.T[0],0,F.T[2]]})}return o})();
function crawlHand(j,uh,wt){const sd=j?1:-1;const trayG=[D14.cx+sd*.25,D14.ty+.035,ZE+.03];
  if(wt<T_ROLL){// dentro: una mano (la izquierda) agarrada al canto de la puerta que se abre; la otra empujando
    const a=door14A(wt);if(j===0&&wt>=T_LATCH14-.05)return leafPt(D14,a,DW-.02,D14.y0+.26,.03);return [D14.cx+sd*.2,D14.ty+.05,BZ+.12]}
  if(wt<T_SLIDE+.5)return wt<T_SLIDE?vM(leafPt(D14,door14A(wt),DW-.02,D14.y0+.26,.03),trayG,j===0?ez(wt,T_ROLL,T_ROLL+.3):1):trayG;
  const first=[[-1.47,.02,ZE-.62],[-.93,.02,ZE-.62]][j];
  if(wt<T_DROP-.15)return vM(trayG,first,ez(wt,T_SLIDE+.5,T_DROP-.15));
  let cur=first,prev=first,ku=-1;PLANTS.forEach(pl=>{if(pl.j===j&&uh>=pl.u-.55){prev=cur;cur=pl.p;ku=pl.u}});
  if(ku<0)return first;const k=clamp((uh-(ku-.55))/.12);const q=vM(prev,cur,ease(k));q[1]+=.12*Math.sin(Math.PI*k);return q}
function crawlJ(wt){const uh=crawlU(wt),s=CORPSE.s,dz=.9-tray14(wt);const P=u=>{const p=CPATH.at(u);return p[2]>=ZE-1e-6?[p[0],p[1],p[2]+dz]:p};
  const Fh=cFrame(uh),Fs=cFrame(uh-.2),Fp=cFrame(uh-.68);
  const head=vC(P(uh),Fh.N,.05),nt=P(uh-.1),nb=P(uh-.16),shC=P(uh-.2),chest=P(uh-.43),pel=P(uh-.68);
  const R=Fs.fr.R,Rp=Fp.fr.R;const shL=vC(shC,R,-.185*s),shR=vC(shC,R,.185*s),hipL=vC(pel,Rp,-.095*s),hipR=vC(pel,Rp,.095*s);
  const onFloor=wt>=T_DROP;const hf=frRot(Fh.fr,Math.sin(wt*1.7)*.15,onFloor?-.75:-.2,0);
  const arms=[0,1].map(j=>{const sh=j?shR:shL,sd=j?1:-1,tg=crawlHand(j,uh,wt),pole=vC([0,0,0],R,sd,Fh.N,.7);const r=ik3(sh,tg,.29*s,.27*s,pole);const hd=wt>=T_DROP?vN(vC([0,0,0],Fh.T,1,[0,-1,0],.3)):vN(vS(r.e,r.j));return {sh,el:r.j,wr:r.e,ht:vC(r.e,hd,.16*s)}});
  const legs=[0,1].map(j=>{const sd=j?1:-1,u1=uh-1.13,u2=uh-1.57,F1=cFrame(u1),F2=cFrame(u2);const kn=vC(P(u1),F1.fr.R,sd*.1,F1.N,-.05),an=vC(P(u2),F2.fr.R,sd*.11,F2.N,-.07);
    return {hp:j?hipR:hipL,kn,an,toe:vC(an,F2.T,-.06,F2.N,-.08)}});
  return {pel,chest,shC,nb,nt,head,hipL,hipR,arms,legs,fr:Fp.fr,up:Fs.fr,hf,s}}
// se levanta: a cuatro patas, de rodillas, de pie (a tirones) y se queda encorvado mirando a la puerta
const RISE=(()=>{const T=cFrame(U_END-.4).T,yaw=Math.atan2(T[0],T[2]),pe=CPATH.at(U_END-.68),fr=skFrame(yaw),F=fr.F,R=fr.R,X=pe[0],Z=pe[2];
  const at=(f,r,y)=>[X+F[0]*f+R[0]*r,y,Z+F[2]*f+R[2]*r];const yaw2=Math.atan2(1.65-X,MZ1-Z),YS=2.25;
  return {yaw,yaw2,X,Z,keys:[
    [T_RISE+.05,{x:X,z:Z,yaw,py:.42,pitch:1.38,hunch:.1,hp:-.55,hands:[at(.62,-.22,.02),at(.62,.22,.02)],hdir:[F,F],feet:[at(-.48,-.12,.06),at(-.48,.12,.06)],toe:[vC(F,[0,1,0],-.6),vC(F,[0,1,0],-.6)].map(v=>vK(v,-1)),knee:[vC(F,[0,1,0],-.5),vC(F,[0,1,0],-.5)]}],
    [T_RISE+.55,{x:X+F[0]*.05,z:Z+F[2]*.05,yaw,py:.5,pitch:1.15,hunch:.15,hp:-.35,hands:[at(.55,-.22,.02),at(.58,.22,.02)],hdir:[F,F],feet:[at(-.45,-.12,.06),at(-.45,.12,.06)],toe:[vK(F,-1),vK(F,-1)],knee:[vC(F,[0,1,0],-.5),vC(F,[0,1,0],-.5)]}],
    [T_RISE+.95,{x:X+F[0]*.1,z:Z+F[2]*.1,yaw,py:.55,pitch:.35,hunch:.4,hp:.55,hr:.2,feet:[at(.45,-.12,.075),at(-.35,.12,.06)],toe:[F,vK(F,-1)],knee:[F,vC(F,[0,1,0],-.5)]}],
    [T_RISE+1.3,{x:X+F[0]*.18,z:Z+F[2]*.18,yaw,py:.72,pitch:.6,hunch:.35,hp:.65,hr:.25,feet:[at(.4,-.12,.075),at(.05,.12,.075)]}],
    [T_UP,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,lerpAng(yaw,YS,.6),{stance:.13}),{py:.92,pitch:.24,hunch:.28,roll:.1,hp:.45,hr:.15})],
    [T_UP+.6,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,YS,{stance:.13}),{py:.92,pitch:.22+.03*Math.sin(w*2.6),hunch:.26+.06*Math.sin(w*2.6),roll:.1,hp:.4+.04*Math.sin(w*1.3),hr:.15})],
    [LT(14)-.15,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,YS,{stance:.13}),{py:.92,pitch:.22+.03*Math.sin(w*2.6),hunch:.26+.06*Math.sin(w*2.6),roll:.1,hp:.4,hr:.15})],
    [LT(14)+.25,(w)=>{const p=standP(X+F[0]*.3,Z+F[2]*.3,lerpAng(YS,yaw2,.5),{stance:.13});p.feet[1][1]=.16;return Object.assign(p,{py:.9,pitch:.2,hunch:.28,roll:.06,hp:.3,hr:.1})}],
    [LT(14)+.6,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,yaw2,{stance:.13}),{py:.92,pitch:.22+.03*Math.sin(w*2.6),hunch:.26+.06*Math.sin(w*2.6),roll:.1,hp:.4+.04*Math.sin(w*1.3),hr:.15})]]}})();
// ¿dónde está y cómo? (en la bandeja: lo pinta la bandeja, con el corte en la boca de la nevera; fuera: es un objeto más de la sala)
function bodyState(wt){
  if(wt>=LT(4)-.6&&wt<LT(7)+.1){const o=tray14(wt),zf=BZ-o,J=supineJ([D14.cx,D14.ty+.115,zf+.2],[0,0,1],D14.ty);return {where:'tray',J,alive:false,sheet:sheetTop(wt),sheetP:{o:[D14.cx,D14.ty,zf+.02],dir:[0,0,1]}}}
  if(wt>=T_LATCH14-.05&&wt<LT(16)){
    if(wt<T_RISE+.05){const J=crawlJ(wt),inside=[J.head,J.shC,J.pel,J.legs[0].an].some(p=>p[2]>BZ-.02);return {where:inside?'tray':'room',J,alive:true,eyes:1,mouth:.55}}
    const J0=crawlJ(T_RISE+.05),J1=skJoints(neckTurn(kfEval(RISE.keys,wt,CORPSE),wt),CORPSE);return {where:'room',J:wt<T_RISE+.45?skMix(J0,J1,ez(wt,T_RISE+.05,T_RISE+.45)):J1,alive:true,eyes:1,mouth:.45,ribs:wt>T_UP-.3?1.6:0}}
  if(wt>=LT(16)&&wt<T_THUD+.05)return {where:'room',J:skJoints(creatureLate(wt),CORPSE),alive:true,eyes:1,mouth:.5};
  if(wt>=T_JUMP&&wt<LT(18)){const p=creatureAfter(wt);return p?{where:'room',J:skJoints(p,CORPSE),alive:true,eyes:1,mouth:.4}:null}
  return null}
// línea 14: gira la cabeza hacia la cámara — primero despacio (unos 100°), luego el chasquido hasta quedar casi del revés (~172°)
const T_NK0=WT(14,.9),T_NK1=WT(14,1.6),T_CRACK=WT(14,2.66);
const neckYaw=wt=>wt<T_NK0?0:1.72*ez(wt,T_NK0,T_NK1)+1.29*ez(wt,T_CRACK-.03,T_CRACK+.16)+(wt>T_CRACK+.16?.025*Math.sin(wt*23)*Math.exp(-(wt-T_CRACK)*3):0);
function neckTurn(p,wt){if(wt<T_NK0)return p;const k=ez(wt,T_NK0,T_NK1);return Object.assign({},p,{hy:neckYaw(wt),hp:lerp(p.hp||0,-.06,k),hr:lerp(p.hr||0,.16,k)})}
// ---- 4:31: de pie junto a la puerta, de cara a la pared y con la cabeza vuelta del todo hacia la cámara ----
const CRW={x:.9,z:5.08,yaw:.6};
function creatureLate(wt){const base=standP(CRW.x,CRW.z,CRW.yaw,{stance:.12});Object.assign(base,{py:.93,pitch:.12,hunch:.2,roll:.08,hy:Math.PI-.02,hp:-.05+.02*Math.sin(wt*1.1),hr:.12});
  if(wt<T_GRAB)return base;
  // se lanza por detrás de la doctora: dos zancadas, los brazos por delante
  const d=docState(T_THUD),tgt=d?[d.pel[0],0,d.pel[2]]:[.55,0,4.3];const yaw=Math.atan2(tgt[0]-CRW.x,tgt[2]-CRW.z);
  const P=mkPath([[CRW.x,CRW.z],[lerp(CRW.x,tgt[0],.72),lerp(CRW.z,tgt[2],.72)]]),G=gait(P,P.L*ez(wt,T_GRAB,T_THUD),CORPSE,{step:.7,yaw:lerpAng(CRW.yaw,yaw,ez(wt,T_GRAB,T_GRAB+.15))});
  const fr=skFrame(G.yaw);return {x:G.x,z:G.z,yaw:G.yaw,py:G.py-.03,feet:G.feet,pitch:.35,hunch:.2,hy:lerp(Math.PI-.02,0,ez(wt,T_GRAB,T_GRAB+.2)),hp:.1,hands:[-1,1].map(sd=>vC([G.x,1.3,G.z],fr.F,.55,fr.R,sd*.2))}}
// ---- 4:33: cierra el 15 con la mano (la doctora ya está dentro) y se va por la puerta ----
const WOUT=mkPath([[.05,4.55],[.75,4.42],[1.5,4.6],[1.65,5.2],[1.65,6.8]]);
const T_WALK=T_CLOSE15+.2;
function creatureAfter(wt){if(wt<T_WALK){const a=door15A(wt),hp=leafPt(D15,Math.max(a,.75),.55,1.27,.03),push=wt<T_JUMP+.7;const k=ez(wt,T_JUMP,T_JUMP+.7);
    return Object.assign(standP(.05-.12*k,4.55+.1*k,-1.15,{stance:.13,fo:.12}),{py:.93,pitch:.3,hunch:.22,roll:.08,hp:.3,hands:[push?hp:vM(hp,[-.1,.7,4.45],ez(wt,T_JUMP+.7,T_WALK)),null]})}
  const d=(wt-T_WALK)*1.35;if(d>WOUT.L-.2)return null;const G=gait(WOUT,d,CORPSE,{step:.6});return {x:G.x,z:G.z,yaw:G.yaw,py:G.py-.02,feet:G.feet,pitch:.22,hunch:.25,roll:.1,hp:.35,hr:.12}}
// ================== LA DOCTORA ==================
const DPATH=mkPath([[1.65,6.5],[1.65,5.05],[1.2,4.45],[.5,4.15],[-.2,4.0]]);
function docState(wt){if(wt<T_DOC-.6||wt>=T_THUD+.05)return null;const d=(wt-(T_DOC-.6))*1.12,G=gait(DPATH,d,DOCC,{step:.52});const fr=skFrame(G.yaw);
  const aim=[D14.cx,D14.ty+.1,ZE+.2],sh=vC([G.x,1.33,G.z],fr.R,.17),hand=vC(sh,vN(vS(aim,sh)),.5);
  if(wt>=T_GRAB+.1){// se gira al oír algo detrás
    const k=ez(wt,T_GRAB+.1,T_THUD);return skJoints({x:G.x,z:G.z,yaw:G.yaw,py:G.py,feet:G.feet,pitch:.05,tw:-.5*k,hy:-.9*k,hands:[null,vM(hand,vC(sh,fr.F,.25,fr.R,-.25,[0,1,0],-.1),k)]},DOCC)}
  return skJoints({x:G.x,z:G.z,yaw:G.yaw,py:G.py,feet:G.feet,pitch:.05,hy:.25,hands:[null,hand]},DOCC)}
function docInDrawer(){return supineJ([D15.cx,D15.ty+.115,BZ+.24],[0,0,1],D15.ty)}
// la linterna: en su mano mientras anda; después, tirada en el suelo apuntando al 15
const FLASH_FLOOR=[.62,.035,4.26];
function flashState(wt){if(wt>=T_DOC-.6&&wt<T_THUD){const J=docState(wt);if(!J)return null;const h=J.arms[1].ht,w=J.arms[1].wr,dir=vN(vS(h,w));const aim=[D14.cx,D14.ty+.1,ZE+.2];const d2=vN(vS(aim,h));return {on:1,pos:h,dir:d2,hit:aim,held:1}}
  if(wt>=T_JUMP&&wt<LT(19)+9){const tg=[D15.cx-.05,D15.y0+.25,BZ];return {on:wt<LT(18)?1:.35,pos:FLASH_FLOOR,dir:vN(vS(tg,FLASH_FLOOR)),hit:tg,held:0}}return null}
// ================== LA CÁMARA DE SEGURIDAD ==================
function rbox(Q,cx,cz,th,w,d,y0,y1,c,o={}){const ca=Math.cos(th),sa=Math.sin(th);const P=(u,y,v)=>[cx+u*ca-v*sa,y,cz+u*sa+v*ca];
  const hw=w/2,hd=d/2,b=o.bias||0;const C=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  quadW(Q,C.map(([u,v])=>P(u,y1,v)),c.map(x=>x*1.08),{bias:b});
  for(let i=0;i<4;i++){const [u0,v0]=C[i],[u1,v1]=C[(i+1)%4];quadW(Q,[P(u0,y0,v0),P(u0,y1,v0),P(u1,y1,v1),P(u1,y0,v1)],c.map(x=>x*[.92,.75,.6,.75][i]),{bias:b})}}
function aimCam(base,P,F){const dx=P[0]-base.x,dy=P[1]-base.y,dz=P[2]-base.z;return Object.assign({},base,{yaw:Math.atan2(dx,dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),F})}
// zoom del grabador: la cámara se re-apunta hacia lo que se mira y cierra el campo
function zoomCam(base,P,z){if(z<=1.001)return base;const a=aimCam(base,P,base.F*z),k=clamp((z-1)/.6);return Object.assign({},base,{yaw:lerpAng(base.yaw,a.yaw,k),pitch:lerp(base.pitch,a.pitch,k),F:base.F*z})}
// ---------- lo que queda en el suelo ----------
function floorPoly(g,K,pts,col,y=.003){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function ribbon(g,K,pts,wf,col){if(pts.length<2)return;const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,w=wf(i);L.push([p[0]-dz/l*w,p[1]+dx/l*w]);R.push([p[0]+dz/l*w,p[1]-dx/l*w])});floorPoly(g,K,[...L,...R.reverse()],col)}
function blob(g,K,cx,cz,r,seed,col,n=18,sx=1){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(.75+.5*hash(seed+i*1.7));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}floorPoly(g,K,pts,col)}
function handprint(g,K,p,dir,drag,col,seed){const d=vN([dir[0],0,dir[2]]),s=[d[2],0,-d[0]],P2=(a,b)=>[p[0]+d[0]*a+s[0]*b,p[2]+d[2]*a+s[2]*b];
  if(drag>.004)ribbon(g,K,[P2(-drag-.02,0),P2(-.01,0),P2(.02,0)],i=>[.03,.042,.045][i],col.replace(/[\d.]+\)$/,m=>(parseFloat(m)*.55).toFixed(2)+')'));
  const palm=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=1+.18*(hash(seed+i*1.3)-.5);palm.push(P2(Math.cos(a)*.048*r,Math.sin(a)*.04*r))}floorPoly(g,K,palm,col);
  for(let f=0;f<4;f++){const ang=(f-1.5)*.17,len=.075-Math.abs(f-1.5)*.012,b0=P2(.035,(f-1.5)*.019),tip=[b0[0]+(d[0]*Math.cos(ang)+s[0]*Math.sin(ang))*len,b0[1]+(d[2]*Math.cos(ang)+s[2]*Math.sin(ang))*len];
    ribbon(g,K,[b0,vM([b0[0],0,b0[1]],[tip[0],0,tip[1]],.5).filter((v,i)=>i!==1),tip],i=>[.0105,.0095,.008][i],col);blob(g,K,tip[0],tip[1],.009,seed+f*2.7,col,8)}
  const th=P2(.0,.05),te=P2(.04,.085);ribbon(g,K,[th,te],()=>.011,col)}
// mancha de arrastre: muchas vetas a lo largo (lo que deja un cuerpo mojado de sangre al reptar), con huecos y bordes irregulares
function smear(g,K,pts,W0,colA,seed){const n=pts.length;if(n<2)return;const nz=(x,y)=>{const i=Math.floor(x),f=x-i,a=hash(i*7.1+y),b=hash((i+1)*7.1+y);return lerp(a,b,f*f*(3-2*f))};
  ribbon(g,K,pts,i=>W0*(.55+.35*nz(i*.35,seed)),colA(.32));
  for(let l=0;l<9;l++){const off=(l/8-.5)*2*W0*.9,lw=W0*(.05+.09*hash(seed+l*3.3));let run=[];
    const flush=()=>{if(run.length>1){const L=[];run.forEach(([p,i])=>L.push(p));ribbon(g,K,L,i=>lw*(.6+.8*nz((run[i]?run[i][1]:0)*.5,l+seed)),colA(.35+.45*hash(l+seed*.7)))}run=[]};
    for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;
      const gap=nz(i*.45,l*13+seed)<(Math.abs(off)>W0*.5?.45:.18);if(gap){flush();continue}run.push([[pts[i][0]-dz/L*off,pts[i][1]+dx/L*off],i])}flush()}}
function floorMarks(g,K,wt,ir,Lw){const dry=wt>=LT(18),C=a=>dry?`rgba(70,18,12,${a})`:`rgba(104,10,10,${a})`;
  // el rastro: el pecho arrastrándose por el suelo
  if(wt>=T_DROP&&wt<LT(16)||wt>=LT(16)){const uc=wt<T_RISE?crawlU(wt)-.43:U_END-.43,u0=U_FL-.05;if(uc>u0+.02){const pts=[];for(let u=u0;u<=uc;u+=.035){const p=CPATH.at(u);pts.push([p[0],p[2]])}
    smear(g,K,pts,.11,C,3);
    for(let i=0;i<pts.length;i+=3)blob(g,K,pts[i][0]+(hash(i)-.5)*.2,pts[i][1]+(hash(i+.5)-.5)*.2,.012+.012*hash(i*3),i,C(.75),8)}}
  // las manos: cada apoyo deja una mano con los dedos arrastrados
  if(wt>=T_DROP-.15){const uh=wt<T_RISE?crawlU(wt):U_END;[[-1.47,ZE-.62],[-.93,ZE-.62]].forEach((q,j)=>handprint(g,K,[q[0],0,q[1]],[0,0,-1],.05,C(.7),j*7));
    PLANTS.forEach((pl,i)=>{if(uh>=pl.u-.43){const drag=clamp(uh-(pl.u-.43),0,.5)*.35;handprint(g,K,pl.p,pl.dir,drag,C(.75),i*3.3)}})}
  // goteo al pie de la bandeja
  if(wt>=T_SLIDE+.3)for(let i=0;i<9;i++)blob(g,K,D14.cx+(hash(i*2.2)-.5)*.4,ZE-.04-hash(i*1.1)*.22,.01+.014*hash(i*3.9),i*5,C(.8),8);
  // pisadas descalzas, de donde se levantó a la puerta (con sangre de las manos y del pecho)
  if(wt>=T_JUMP){const P=WOUT;for(let d=.3;d<P.L-.9;d+=.62){const q=P.at(d),yw=P.yaw(d),R=[Math.cos(yw),-Math.sin(yw)],sd=(Math.round(d/.62)%2)?1:-1;const fx=q[0]+R[0]*sd*.1,fz=q[1]+R[1]*sd*.1;blob(g,K,fx,fz,.045,d*9,C(.45),10,.55)}}
  // la doctora: el charco donde cayó y el arrastre hasta el 15 (y uno de sus zuecos)
  if(wt>=T_JUMP){blob(g,K,.52,4.22,.23,3.1,C(.82),22);blob(g,K,.4,4.36,.12,8.7,C(.9),14);
    const dr=[];for(let k=0;k<=12;k++){const u=k/12;dr.push([lerp(.42,-.36,u)+.05*Math.sin(u*7),lerp(4.36,5.2,u)])}ribbon(g,K,dr,i=>.07+.03*hash(i*4.4),C(.55));
    const sh=[.92,4.02];const s=[[sh[0]-.13,sh[1]-.04],[sh[0]+.13,sh[1]-.02],[sh[0]+.12,sh[1]+.05],[sh[0]-.12,sh[1]+.04]];floorPoly(g,K,s,ir?'rgb(200,200,200)':'rgb(32,32,36)',.03);floorPoly(g,K,s.map(p=>[p[0],p[1]]),ir?'rgb(230,230,230)':'rgb(48,48,54)',.06)}}
// ---------- la linterna ----------
function flashBeam(g,K,wt){const f=flashState(wt);if(!f||!f.on)return;const a=K.P(...f.pos),b=K.P(...f.hit);if(!a||!b)return;
  g.save();g.globalCompositeOperation='lighter';const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,wb=K.F*.3/b[2];
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,`rgba(255,250,232,${.26*f.on})`);gr.addColorStop(1,`rgba(255,250,232,${.05*f.on})`);g.fillStyle=gr;g.filter='blur(8px)';
  g.beginPath();g.moveTo(a[0]+nx*3,a[1]+ny*3);g.lineTo(b[0]+nx*wb,b[1]+ny*wb);g.lineTo(b[0]-nx*wb,b[1]-ny*wb);g.lineTo(a[0]-nx*3,a[1]-ny*3);g.closePath();g.fill();g.filter='none';
  glowAt(g,b[0],b[1],wb*1.6,[255,248,230],.5*f.on);glowAt(g,a[0],a[1],K.F*.07/a[2],[255,255,240],.9*f.on);g.restore()}
function flashBody(Q,wt){const f=flashState(wt);if(!f||f.held)return;const p0=vC(f.pos,f.dir,-.19),p1=f.pos;
  Q.push({p:[p0,p1,vA(p1,[0,.01,0])],c:[0,0,0],a:0,f:(g,K,it)=>{const A=K.P(...p0),B=K.P(...p1);if(!A||!B)return;const sc=K.F/A[2];g.fillStyle=rgbm([40,40,44],clamp(it.L*1.4,.2,1));capsule(g,A,B,sc*.02,sc*.026);g.fillStyle=rgbm([90,90,96],clamp(it.L*1.4,.2,1));capsule(g,A,vM(A,B,.3),sc*.021,sc*.021)}})}
// ---------- un cuadro del depósito ----------
function figItem(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>skDraw(g,K,J,cfg,o)}}
function morgueFrame(g,wt,cam,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),K=cam3(cam),opt={mode,noFig:o.noFig,hl:mode==='ir'?[0,0]:[0,-.3]};
  const M=morgueWorld(wt,opt),env=M.env,lit=opt.lit;g.fillStyle='#000';g.fillRect(0,0,W,H);
  [M.QB,M.QI,M.QF0,M.QD,M.QK].forEach(q=>drawWorld(g,K,q,env));
  if(!o.noFig){const att=attState(wt);if(att)M.Q.push(figItem(att,ATTC,{lit,hl:opt.hl}));
    const bs=bodyState(wt);if(bs&&bs.where==='room')M.Q.push(figItem(bs.J,CORPSE,{lit,hl:opt.hl,eyes:mode==='ir'?bs.eyes:0,mouth:bs.mouth,ribs:bs.ribs||0,rbt:wt,fingers:o.fingers}));
    const doc=docState(wt);if(doc)M.Q.push(figItem(doc,DOCC,{lit,hl:opt.hl}))}
  flashBody(M.Q,wt);drawWorld(g,K,M.Q,env);flashBeam(g,K,wt);return K}
// ---------- el procesado de la imagen: cámara barata de 1997 (color lavado o infrarrojo) ----------
const [RC9,rc9]=OFF(W,H),[SM9,sm9]=OFF(540,960);
const NZ9=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
function cctv(g,src,t,mode,o={}){sm9.setTransform(1,0,0,1,0,0);sm9.filter=`blur(${o.soft??.7}px)`;sm9.drawImage(src,0,0,540,960);sm9.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=mode==='ir'?`grayscale(1) contrast(${o.con??1.4}) brightness(${o.br??1.15})`:`saturate(.6) contrast(1.12) brightness(${o.br??1.04})`;g.drawImage(SM9,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=mode==='ir'?'rgb(224,230,236)':'rgb(212,236,224)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=mode==='ir'?.2:.1;g.globalCompositeOperation='overlay';g.drawImage(NZ9[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.93){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.18,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${mode==='ir'?.72:.45})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// lo que muestra la pantalla: un plano de la cámara 2 en el instante wt (con zoom opcional)
// zoom digital del grabador: se recorta la imagen YA GRABADA (540×960) alrededor del punto y se amplía — el detalle se pierde de verdad
const [REC9,rec9]=OFF(540,960),[DZ9,dz9]=OFF(W,H);
function digiZoom(src,K,P,z){rec9.filter='blur(.6px)';rec9.drawImage(src,0,0,540,960);rec9.filter='none';if(z<=1.001)return src;
  const q=K.P(...P)||[W/2,H/2],cw=540/z,ch=960/z;let cx=q[0]/2-cw/2,cy=q[1]/2-ch/2;cx=clamp(cx,0,540-cw);cy=clamp(cy,0,960-ch);
  dz9.imageSmoothingEnabled=true;dz9.imageSmoothingQuality='high';dz9.drawImage(REC9,cx,cy,cw,ch,0,0,W,H);return DZ9}
function cam2Shot(g,t,wt,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),z=o.zoom||1;
  const K=morgueFrame(rc9,wt,CAM2,{mode,fingers:o.fingers});const src=digiZoom(RC9,K,o.at||[-.5,.9,4.2],z);cctv(g,src,t,mode,{soft:.7});SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:mode==='ir',zoom:z,wt}}
// ================== RÓTULOS DEL GRABADOR ==================
let SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:false,zoom:1,wt:0};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362);
    g.textAlign='right';g.fillText('14-11-1997',W-70,262);g.fillText(dvrStr(S.wt),W-70,312);let y=362;if(S.ir){g.fillText('IR',W-70,y);y+=50}if(S.zoom>1.05)g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y)}
  else if(S.kind==='photo'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
// ================== LA GARITA (cámara 3): mesa, monitor de la cámara 2, teléfono de pared, silla ==================
const OX0=-1.6,OX1=1.6,OZ0=0,OZ1=3.2,OH=2.6;
const DK={x0:-1.25,x1:.55,z0:2.5,z1:3.15,h:.75};          // mesa (hueco para las piernas entre x -.85 y .5)
const MONP={cx:-.25,y0:DK.h+.02,z0:2.6,w:.44,h:.38};      // monitor de tubo (pantalla mirando a la sala)
const PHONE={x:OX0+.01,y:1.42,z:1.15};                      // teléfono de pared (pared izquierda)
const CAM3={x:1.45,y:2.42,z:.12,yaw:-.8,pitch:-.42,F:900};
const T_HANG=WT(8,5.0),T_WALK3=WT(8,5.45),T_SIT3=T_SIT,T_ROLL3=T_SIT+.75,T_HIDE0=T_MOFF+.55;
function clockFace(x,wt){x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
  const [h,m,s]=clockHM(wt);const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();
  x.strokeStyle='#b02020';x.lineWidth=2;const sa=s/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
// la silla: rueda hacia atrás cuando se levanta para esconderse
function chairState(wt){if(wt<T_SIT3+.3)return {x:-.2,z:1.72,yaw:-.25};if(wt<T_HIDE0)return {x:-.2,z:lerp(1.72,1.98,ez(wt,T_SIT3+.35,T_ROLL3)),yaw:lerp(-.25,0,ez(wt,T_SIT3+.3,T_ROLL3))};
  const k=ez(wt,T_HIDE0,T_HIDE0+.9);return {x:lerp(-.2,.12,k),z:lerp(1.98,1.38,k),yaw:lerp(0,.55,k)}}
// estado del monitor: 1 encendido; al apagarlo el tubo se cierra en una raya y un punto
const monK=wt=>wt<T_MOFF?1:wt<T_MOFF+.14?1-ez(wt,T_MOFF,T_MOFF+.14)*.92:wt<T_MOFF+.5?.08*(1-ez(wt,T_MOFF+.14,T_MOFF+.5)):0;
// ---------- el celador en la garita ----------
function offAtt(wt){const cs=chairState(wt);
  // al teléfono, de cara al monitor (mira lo que pasa en la cámara 2 mientras habla)
  const PX=-1.18,PZ=1.22,PY=Math.atan2(MONP.cx-PX,MONP.z0-PZ);
  const ear=J=>vC(J.head,J.hf.R,-.085,J.hf.U,-.01,J.hf.F,.0),mouth=J=>vC(J.head,J.hf.R,-.05,J.hf.U,-.12,J.hf.F,.08);
  if(wt<T_WALK3){const sway=.015*Math.sin(wt*1.3),base=standP(PX+sway,PZ,PY,{stance:.12});base.py=.95;base.pitch=.04;base.hy=-.08+.05*Math.sin(wt*.7);base.hp=.08;base.hr=-.12;
    let J=skJoints(base,ATTC);const hs=vM(ear(J),mouth(J),.45),cr=[PHONE.x+.11,PHONE.y+.02,PHONE.z],hang=ez(wt,T_HANG,T_HANG+.4);
    const hand=hang>0?vM(hs,cr,hang):hs;const rest=vC([J.pel[0],.82,J.pel[2]],J.fr.R,.22,J.fr.F,.06);
    base.hands=[wt<T_HANG+.55?hand:vM(cr,vC([J.pel[0],.84,J.pel[2]],J.fr.R,-.22),ez(wt,T_HANG+.4,T_HANG+.8)),rest];base.hdir=[vN(vS(mouth(J),ear(J))),null];
    J=skJoints(base,ATTC);J.handset=hang<1?{a:hang>0?vM(ear(J),[cr[0],cr[1]+.09,cr[2]],hang):ear(J),b:hang>0?vM(mouth(J),[cr[0],cr[1]-.09,cr[2]],hang):mouth(J)}:null;return J}
  // camina a la silla (rodeándola) y se sienta de cara al monitor
  const SX=-.2,SZ=2.14;
  if(wt<T_SIT3){const P=mkPath([[PX,PZ],[-.75,1.95],[-.42,2.16],[SX,SZ]]),d=P.L*ez(wt,T_WALK3,T_SIT3),G=gait(P,d,ATTC,{step:.5});
    const yaw=d>P.L-.25?lerpAng(G.yaw,0,clamp((d-(P.L-.25))/.25)):G.yaw;return skJoints({x:G.x,z:G.z,yaw,py:G.py,pitch:.04,feet:G.feet},ATTC)}
  const seat=(c,pz)=>({x:c.x,z:c.z+.06,yaw:0,py:.6,pitch:-.06,feet:[[c.x-.13,.075,c.z+.42],[c.x+.13,.075,c.z+.4]],knee:[[0,.3,1],[0,.3,1]],hands:[[c.x-.21,DK.h+.03,DK.z0+.1],[c.x+.2,DK.h+.03,DK.z0+.08]],hp:.12});
  if(wt<T_HIDE0){let p;if(wt<T_SIT3+.55){const k=ez(wt,T_SIT3,T_SIT3+.55),st=standP(SX,SZ,0,{stance:.12}),s=seat({x:-.2,z:1.72});p=pMix(Object.assign(st,{pitch:.1}),Object.assign(s,{pitch:.32}),k,ATTC);if(k>.6)p.pitch=lerp(.32,-.06,(k-.6)/.4)}
    else p=seat(cs);
    // se apagan las luces: levanta la cabeza un momento
    if(wt>T_LOFF){p.hp=lerp(p.hp,-.35,ez(wt,T_LOFF+.1,T_LOFF+.4)*(1-ez(wt,T_LOFF+1.4,T_LOFF+2.1)));p.hy=.18*ez(wt,T_LOFF+.1,T_LOFF+.4)*(1-ez(wt,T_LOFF+1.4,T_LOFF+2.1))}
    // apaga el monitor: la mano derecha al botón
    if(wt>T_MOFF-.4){const k=ez(wt,T_MOFF-.4,T_MOFF)*(1-ez(wt,T_MOFF+.1,T_HIDE0));p.hands=[p.hands[0],vM(p.hands[1],[MONP.cx+.16,MONP.y0+.05,MONP.z0-.02],k)];p.pitch+= .12*k}
    return skJoints(p,ATTC)}
  // se escurre de la silla, se arrodilla y se mete de espaldas debajo de la mesa, hecho un ovillo
  const K0=seat({x:-.2,z:1.98}),K1={x:-.2,z:2.16,yaw:0,py:.62,pitch:.62,hunch:.3,feet:[[-.33,.075,2.0],[-.07,.075,1.92]],hands:[[-.42,DK.h+.03,DK.z0+.05],[0,DK.h+.03,DK.z0+.05]],hp:.2},
    K2={x:-.2,z:2.3,yaw:-.6,py:.42,pitch:1.05,hunch:.35,feet:[[-.18,.06,1.86],[.02,.06,1.95]],knee:[[0,-1,0],[0,-1,0]],hands:[[-.38,.03,2.62],[-.02,.03,2.64]],hp:-.3},
    K3={x:-.2,z:2.8,yaw:Math.PI,py:.13,pitch:.9,hunch:.55,feet:[[-.33,.075,2.42],[-.07,.075,2.4]],knee:[[0,1,-.4],[0,1,-.4]],hands:[[-.31,.3,2.5],[-.09,.32,2.48]],hp:.55,hy:.15};
  const L=[[T_HIDE0,K0],[T_HIDE0+.45,K1],[T_HIDE0+.95,K2],[T_HIDE0+1.65,K3]];let p=kfEval(L,wt,ATTC);
  if(wt>T_HIDE0+1.65){p=Object.assign({},K3);const b=Math.sin((wt-T_HIDE0)*5.5)*.012;p.py+=b;p.hy=.15+.25*Math.sin((wt-T_HIDE0)*.9)*ez(wt,T_HIDE0+2,T_HIDE0+2.6)}
  return skJoints(p,ATTC)}
// ---------- lo que se ve en el monitor: la cámara 2 en directo, recortada a 4:3 ----------
const [MONF,monf]=OFF(W,H),[MON43,mon43]=OFF(480,360);
function monFeed(t,wt){morgueFrame(rc9,wt,CAM2,{});cctv(monf,RC9,t,isIR(wt)?'ir':'lit',{soft:1.4});mon43.drawImage(MONF,0,H/2-405,W,810,0,0,480,360);
  mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.fillText('CAM 2',16,30);mon43.textAlign='right';mon43.fillText(dvrStr(wt),464,30);mon43.textAlign='left'}
// ---------- el mundo de la garita ----------
function officeWorld(wt,o={}){const Q=[],QB=[],ir=o.mode==='ir',lit=!ir&&lightsOn(wt),mk_=monK(wt);
  const env={lights:[],amb:ir?.03:lit?.22:.02,fall:ir?.09:.16,tint:ir?[1,1,1]:[1.02,1.0,.94],max:1.35};
  if(ir)env.lights.push({x:CAM3.x-.15,y:CAM3.y-.12,z:CAM3.z+.15,i:2.6,on:1});else if(lit)env.lights.push({x:-.3,y:2.5,z:1.6,i:1.0,on:1});
  if(mk_>0)env.lights.push({x:MONP.cx,y:MONP.y0+.2,z:MONP.z0-.25,i:(ir?.25:.1)*mk_,on:1});
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  // suelo de terrazo, paredes pintadas (zócalo verde oscuro) y techo de placas
  for(let x=OX0;x<OX1-1e-6;x+=.4)for(let z=OZ0;z<OZ1-1e-6;z+=.4){const x2=Math.min(OX1,x+.4),z2=Math.min(OZ1,z+.4);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[150,142,128].map(v=>v*(.95+.08*hash(x*5+z*11))));quadW(QB,[[x,OH,z],[x2,OH,z],[x2,OH,z2],[x,OH,z2]],[184,184,178],{f:tileF(1,1,'rgba(0,0,0,.22)')})}
  const wl=[200,204,184],wd=[96,122,104];
  for(let x=OX0;x<OX1-1e-6;x+=.8){const x2=Math.min(OX1,x+.8);quadW(QB,[[x,OH,OZ1],[x2,OH,OZ1],[x2,1.0,OZ1],[x,1.0,OZ1]],wl);quadW(QB,[[x,1.0,OZ1],[x2,1.0,OZ1],[x2,0,OZ1],[x,0,OZ1]],wd)}
  for(let z=OZ0;z<OZ1-1e-6;z+=.8){const z2=Math.min(OZ1,z+.8);quadW(QB,[[OX0,OH,z],[OX0,OH,z2],[OX0,1.0,z2],[OX0,1.0,z]],wl.map(v=>v*.93));quadW(QB,[[OX0,1.0,z],[OX0,1.0,z2],[OX0,0,z2],[OX0,0,z]],wd.map(v=>v*.93));
    quadW(QB,[[OX1,OH,z2],[OX1,OH,z],[OX1,1.0,z],[OX1,1.0,z2]],wl.map(v=>v*.88));quadW(QB,[[OX1,1.0,z2],[OX1,1.0,z],[OX1,0,z],[OX1,0,z2]],wd.map(v=>v*.88))}
  // puerta (pared derecha) y el fluorescente del techo
  quadW(QB,[[OX1-.005,2.05,2.95],[OX1-.005,2.05,2.1],[OX1-.005,0,2.1],[OX1-.005,0,2.95]],[120,104,84],{bias:.05});
  {const on=lit;obox(QB,-.3,1.6,0,1.25,.3,OH-.07,OH-.005,on?[255,255,248]:[140,140,136],{bias:.02});if(on)QB.push({p:[[-.4,OH-.08,1.6],[-.2,OH-.08,1.6],[-.3,OH-.08,1.7]],c:[0,0,0],a:0,f:(g,K)=>{const p=K.P(-.3,OH-.09,1.6);if(p)glowAt(g,p[0],p[1],K.F*.8/p[2],[240,245,235],.32)}})}
  // reloj (marca la hora del grabador), calendario, el cuadrante de turnos
  QB.push({p:[[.0,2.1,OZ1-.01],[.3,2.1,OZ1-.01],[.3,1.8,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.03,2.12,OZ1-.01],[.29,2.12,OZ1-.01],[.03,1.86,OZ1-.01],[.29,1.86,OZ1-.01]],200,200,x=>clockFace(x,wt),{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[1.12,1.4,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[.72,1.4,OZ1-.01],[1.12,1.4,OZ1-.01]],200,275,x=>x.drawImage(calTex(),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[-1.2,1.75,OZ1-.01],[-.7,1.75,OZ1-.01],[-.7,1.25,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[-1.2,1.75,OZ1-.01],[-.75,1.75,OZ1-.01],[-1.2,1.15,OZ1-.01],[-.75,1.15,OZ1-.01]],180,240,x=>x.drawImage(rosterTex(),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  // teléfono de pared (con el auricular en su horquilla si no lo tiene en la mano)
  cube(Q,S0,PHONE.x,PHONE.x+.07,PHONE.y-.13,PHONE.y+.13,PHONE.z-.09,PHONE.z+.09,[58,56,52]);
  const J=o.noFig?null:offAtt(wt);const hs=J&&J.handset;
  if(!hs)lineItem(Q,[[PHONE.x+.1,PHONE.y+.1,PHONE.z],[PHONE.x+.1,PHONE.y-.1,PHONE.z]],[44,42,40],.045,{bias:.02});
  {const top=hs?hs.b:[PHONE.x+.1,PHONE.y-.11,PHONE.z],pts=[];for(let i=0;i<=24;i++){const k=i/24,b=vM([PHONE.x+.08,PHONE.y-.12,PHONE.z+.04],top,k);b[1]-=Math.sin(k*Math.PI)*(hs?.18:.28);b[0]+=.012*Math.sin(k*60);b[2]+=.012*Math.cos(k*60);pts.push(b)}lineItem(Q,pts,[40,38,36],.009,{bias:.03})}
  if(hs)lineItem(Q,[hs.a,vM(hs.a,hs.b,.5),hs.b],[44,42,40],.045,{bias:-.02});
  // la mesa: tablero, cajonera a la izquierda, panel a la derecha y faldón del fondo (hueco para las piernas)
  const wood=[150,112,76],mt=[112,116,118];
  cube(Q,S0,DK.x0,DK.x1,DK.h-.035,DK.h,DK.z0,DK.z1,wood);
  cube(Q,S0,DK.x0+.02,-.85,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.92),{front:(g,K,it,q)=>{for(let i=0;i<3;i++){const y=.12+i*.21,a=K.P(-1.07,y+.1,DK.z0+.015),b=K.P(-1.03,y+.1,DK.z0+.015);if(a&&b){g.strokeStyle='rgba(30,22,14,.7)';g.lineWidth=Math.max(1,K.F*.012/it.d);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  cube(Q,S0,DK.x1-.04,DK.x1,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.9));
  cube(Q,S0,-.85,DK.x1-.04,.15,DK.h-.035,DK.z1-.05,DK.z1-.03,wood.map(v=>v*.7),{bias:-.12});
  // monitor de tubo: carcasa que se estrecha hacia atrás y la pantalla con la cámara 2
  const M=MONP,mx0=M.cx-M.w/2,mx1=M.cx+M.w/2,my1=M.y0+M.h;
  cube(Q,S0,mx0,mx1,M.y0,my1,M.z0,M.z0+.12,[196,192,178]);cube(Q,S0,mx0+.07,mx1-.07,M.y0+.04,my1-.05,M.z0+.12,M.z0+.42,[180,176,162]);
  Q.push({p:[[mx0+.03,my1-.03,M.z0-.003],[mx1-.03,my1-.03,M.z0-.003],[mx1-.03,M.y0+.06,M.z0-.003],[mx0+.03,M.y0+.06,M.z0-.003]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
    const P4=[[mx0+.035,my1-.035,M.z0-.004],[mx1-.035,my1-.035,M.z0-.004],[mx0+.035,M.y0+.065,M.z0-.004],[mx1-.035,M.y0+.065,M.z0-.004]];
    texQuad(g,K,P4,480,360,x=>{x.fillStyle='#0b0d0c';x.fillRect(0,0,480,360);if(mk_>0){if(mk_>=.99)x.drawImage(MON43,0,0);else{const hh=Math.max(2,360*Math.max(0,(mk_-.08)/.92)),ww=mk_>.08?480:480*mk_/.08;x.globalAlpha=.95;x.drawImage(MON43,(480-ww)/2,(360-hh)/2,ww,hh);x.globalAlpha=1}}
      const gl=x.createLinearGradient(0,0,480,360);gl.addColorStop(0,'rgba(255,255,255,.08)');gl.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,480,360)},{L:mk_>0?1:clamp(it.L*.6,0,1),fk:0,fc:[0,0,0]});
    const c=K.P(M.cx,M.y0+.2,M.z0-.01);if(c&&mk_>0)glowAt(g,c[0],c[1],K.F*.35/c[2],ir?[255,255,255]:[190,230,210],.25*mk_)}});
  // piloto del monitor y el vídeo/multiplexor con su reloj
  Q.push({p:[[mx1-.05,M.y0+.03,M.z0-.01],[mx1-.04,M.y0+.03,M.z0-.01],[mx1-.05,M.y0+.04,M.z0-.01]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const p=K.P(mx1-.05,M.y0+.035,M.z0-.012);if(p)glowAt(g,p[0],p[1],K.F*.03/p[2],mk_>0?[90,255,120]:[255,150,60],.9)}});
  cube(Q,S0,.08,.5,DK.h,DK.h+.09,2.62,2.98,[44,44,46],{front:(g,K,it)=>{const P4=[[.1,DK.h+.08,2.619],[.48,DK.h+.08,2.619],[.1,DK.h+.01,2.619],[.48,DK.h+.01,2.619]];texQuad(g,K,P4,380,70,x=>{x.fillStyle='#262628';x.fillRect(0,0,380,70);x.fillStyle='#0a1a10';x.fillRect(200,16,150,38);x.fillStyle='#5dff8a';x.font='bold 30px monospace';x.fillText(dvrStr(wt).slice(0,5),210,46);x.fillStyle='#3a3a3c';x.fillRect(20,28,150,10);x.fillStyle='#ff3030';x.beginPath();x.arc(185,35,5,0,7);x.fill()},{L:1,fk:0,fc:[0,0,0]})}});
  // libro de registro abierto, bolígrafo y taza
  quadW(Q,[[-.72,DK.h+.004,2.6],[-.38,DK.h+.004,2.6],[-.38,DK.h+.004,2.84],[-.72,DK.h+.004,2.84]],[226,222,206],{bias:.03,f:(g,K,it)=>{g.strokeStyle='rgba(40,40,80,.45)';g.lineWidth=1;for(let i=1;i<9;i++){const a=K.P(-.7,DK.h+.005,2.6+i*.026),b=K.P(-.4,DK.h+.005,2.6+i*.026);if(a&&b){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  cube(Q,S0,-.24-.04,-.24+.04,DK.h,DK.h+.1,2.92,3.0,[200,40,36]);
  // la silla de oficina (cinco patas con ruedas, pistón, asiento y respaldo)
  const cs=chairState(wt),cf=[Math.sin(cs.yaw),0,Math.cos(cs.yaw)],cr=[Math.cos(cs.yaw),0,-Math.sin(cs.yaw)],CP=(r,y,f)=>[cs.x+cr[0]*r+cf[0]*f,y,cs.z+cr[2]*r+cf[2]*f];
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+cs.yaw,e=[cs.x+Math.sin(a)*.3,.06,cs.z+Math.cos(a)*.3];lineItem(Q,[[cs.x,.08,cs.z],e],[34,34,36],.03);obox(Q,e[0],e[2],a,.05,.03,0,.05,[20,20,22])}
  lineItem(Q,[[cs.x,.08,cs.z],[cs.x,.42,cs.z]],[60,60,64],.04);
  obox(Q,cs.x,cs.z,cs.yaw,.46,.46,.42,.49,[52,58,70]);
  const bk=[CP(-.21,.55,-.24),CP(.21,.55,-.24),CP(.21,.95,-.27),CP(-.21,.95,-.27)];quadW(Q,bk,[48,54,66]);quadW(Q,[bk[1],bk[0],bk[3],bk[2]],[40,46,56]);
  lineItem(Q,[CP(0,.44,-.2),CP(0,.6,-.25)],[30,30,32],.03);
  // la figura
  if(J)Q.push(figItem(J,ATTC,{lit:o.lit,hl:ir?[0,0]:[0,-.3]}));
  return {QB,Q,env}}
function calTex(){return txc('cal97',200,275,(x,w,h)=>{x.fillStyle='#f4f1e6';x.fillRect(0,0,w,h);x.fillStyle='#2b4a8a';x.fillRect(0,0,w,70);x.fillStyle='#fff';x.font='bold 24px Inter';x.textAlign='center';x.fillText('NOVIEMBRE',w/2,32);x.font='bold 22px Inter';x.fillText('1997',w/2,60);
  x.fillStyle='#333';x.font='15px Inter';let d=1;for(let r=0;r<5;r++)for(let c=0;c<7;c++){const n=r*7+c-5;if(n>=1&&n<=30){x.fillStyle=n===14?'#c01818':'#333';x.fillText(String(n),20+c*27,100+r*34);if(n<14){x.strokeStyle='rgba(180,20,20,.7)';x.lineWidth=2;x.beginPath();x.moveTo(10+c*27,88+r*34);x.lineTo(30+c*27,104+r*34);x.stroke()}}}
  x.fillStyle='#555';x.font='12px Inter';x.fillText('HOSPITAL PROVINCIAL',w/2,h-12)})}
function rosterTex(){return txc('roster',180,240,(x,w,h)=>{x.fillStyle='#ecebe2';x.fillRect(0,0,w,h);x.fillStyle='#222';x.font='bold 16px Inter';x.fillText('TURNOS NOCHE',14,26);x.font='12px Inter';
  for(let i=0;i<12;i++){x.fillStyle='rgba(30,30,30,.7)';x.fillRect(14,44+i*15,60+hash(i*3.3)*80,4);x.fillRect(150,44+i*15,16,4)}x.fillStyle='rgba(200,160,40,.6)';x.fillRect(10,40+7*15,160,12)})}
function officeFrame(g,t,wt,cam,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),K=cam3(cam),opt={mode,noFig:o.noFig};
  if(monK(wt)>0)monFeed(t,wt);
  const M=officeWorld(wt,opt);
  g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return K}
const [RC3,rc3]=OFF(W,H);
function cam3Shot(g,t,wt,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),z=o.zoom||1;
  const K=officeFrame(rc3,t,wt,CAM3,{mode});const src=digiZoom(RC3,K,o.at||[-.3,.6,2.4],z);cctv(g,src,t,mode,{soft:.7});SHOT={kind:'cctv',cam:3,place:'CONTROL',ir:mode==='ir',zoom:z,wt}}
// ================== INSERTOS: monitor de ECG, fotos forenses y zooms del grabador ==================
const [PH,ph]=OFF(W,H),[PX9,px9]=OFF(270,480);
const pr9=(i,s=0)=>hash(i*12.9898+s*78.233);
// mancha suave: elipse con degradado radial (rot en radianes)
function soft(x,cx,cy,rx,ry,rot,c0,c1){x.save();x.translate(cx,cy);x.rotate(rot||0);x.scale(1,ry/rx);const gr=x.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,c0);gr.addColorStop(1,c1||'rgba(0,0,0,0)');x.fillStyle=gr;x.beginPath();x.arc(0,0,rx,0,7);x.fill();x.restore()}
// mancha irregular (contorno con ruido)
function splot(x,cx,cy,r,seed,col,n=28,j=.35,sx=1){x.fillStyle=col;x.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,rr=r*(1-j/2+j*(.6*pr9(i%n,seed)+.4*pr9((i*3)%n,seed+1)));const px=cx+Math.cos(a)*rr*sx,py=cy+Math.sin(a)*rr;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.fill()}
// textura de piel: moteado (se usa con 'multiply' / 'overlay')
const SKN=txc('skn',512,512,(x,w,h)=>{const id=x.createImageData(w,h);for(let i=0;i<w*h;i++){const xx=i%w,yy=i/w|0;const v=128+60*(hash(xx*.71+yy*13.3)-.5)+40*(Math.sin(xx*.05+Math.sin(yy*.031)*3)*Math.cos(yy*.043+xx*.011));id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=v;id.data[i*4+3]=255}x.putImageData(id,0,0)});
function skinTex(x,X0,Y0,w,h,a,mode='overlay'){x.save();x.globalAlpha=a;x.globalCompositeOperation=mode;for(let yy=Y0;yy<Y0+h;yy+=512)for(let xx=X0;xx<X0+w;xx+=512)x.drawImage(SKN,xx,yy);x.restore()}
// acero cepillado (mesa, bandeja, puerta)
function brushed(x,X0,Y0,w,h,k=1,seed=1){const g=x.createLinearGradient(X0,Y0,X0+w,Y0+h);g.addColorStop(0,rgbm([170,174,176],k));g.addColorStop(.5,rgbm([206,208,208],k));g.addColorStop(1,rgbm([150,154,156],k));x.fillStyle=g;x.fillRect(X0,Y0,w,h);
  x.globalAlpha=.16;for(let i=0;i<260;i++){const yy=Y0+pr9(i,seed)*h;x.fillStyle=pr9(i,seed+2)>.5?'#fff':'#333';x.fillRect(X0,yy,w,.8+pr9(i,seed+3)*1.6)}x.globalAlpha=1}
// regla forense en L (tipo ABFO)
function ruler(x,X,Y,L,ang){x.save();x.translate(X,Y);x.rotate(ang);x.fillStyle='#f3f1ea';x.fillRect(0,0,L,64);x.fillRect(0,0,64,L*.6);x.fillStyle='#111';
  for(let i=0;i<=L/9;i++){const t=i%10===0?26:i%5===0?18:10;x.fillRect(64+i*9,0,1.6,t)}for(let i=0;i<=L*.6/9;i++){const t=i%10===0?26:i%5===0?18:10;x.fillRect(0,64+i*9,t,1.6)}
  x.font='bold 16px Inter';for(let i=1;i*90<L-64;i++)x.fillText(String(i),64+i*90-4,44);[[L*.45,34],[L*.75,34]].forEach(([a,b])=>{x.lineWidth=3;x.strokeStyle='#111';x.beginPath();x.arc(a,b,12,0,7);x.stroke()});x.font='bold 13px Inter';x.fillText('ABFO No.2',L-118,58);x.restore()}
function caseCard(x,X,Y,ang,lines){x.save();x.translate(X,Y);x.rotate(ang);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(8,10,300,170);x.fillStyle='#f6f4ec';x.fillRect(0,0,300,170);x.strokeStyle='#335';x.lineWidth=2;for(let i=1;i<5;i++){x.beginPath();x.moveTo(12,34*i);x.lineTo(288,34*i);x.stroke()}
  x.fillStyle='#1b2a6a';x.font='italic 600 24px Inter';lines.forEach((l,i)=>x.fillText(l,16,28+i*34));x.restore()}
// la cara del muerto (de frente). o: ir, eyes 'cloudy'|'shine', mouth 0..1, look (desplazamiento de iris)
function paintFace(x,cx,cy,S,o={}){const ir=o.ir,sk=ir?[214,214,214]:[170,166,154],sh=ir?[52,52,52]:[64,58,66],C=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
  const head=()=>{x.beginPath();x.moveTo(cx,cy-.56*S);x.bezierCurveTo(cx+.3*S,cy-.56*S,cx+.4*S,cy-.32*S,cx+.39*S,cy-.08*S);x.bezierCurveTo(cx+.38*S,cy+.16*S,cx+.33*S,cy+.36*S,cx+.18*S,cy+.48*S);x.quadraticCurveTo(cx,cy+.58*S,cx-.18*S,cy+.48*S);
    x.bezierCurveTo(cx-.33*S,cy+.36*S,cx-.38*S,cy+.16*S,cx-.39*S,cy-.08*S);x.bezierCurveTo(cx-.4*S,cy-.32*S,cx-.3*S,cy-.56*S,cx,cy-.56*S);x.closePath()};
  // orejas
  [-1,1].forEach(sd=>{soft(x,cx+sd*.4*S,cy+.02*S,.07*S,.13*S,0,C(sk.map(v=>v*.8)),C(sk.map(v=>v*.6),.9));x.fillStyle=C(sk.map(v=>v*.78));x.beginPath();x.ellipse(cx+sd*.4*S,cy+.02*S,.055*S,.12*S,0,0,7);x.fill()});
  x.save();head();x.clip();
  const g0=x.createRadialGradient(cx-.08*S,cy-.12*S,.05*S,cx,cy,.62*S);g0.addColorStop(0,C(sk.map(v=>v*1.08)));g0.addColorStop(.6,C(sk));g0.addColorStop(1,C(sh));x.fillStyle=g0;x.fillRect(cx-S,cy-S,2*S,2*S);
  skinTex(x,cx-S,cy-S,2*S,2*S,ir?.18:.28);
  if(!ir){soft(x,cx,cy+.3*S,.3*S,.22*S,0,'rgba(110,120,150,.22)');soft(x,cx-.25*S,cy+.15*S,.15*S,.12*S,0,'rgba(140,110,140,.15)');soft(x,cx+.25*S,cy+.15*S,.15*S,.12*S,0,'rgba(140,110,140,.15)')}
  // cuencas hundidas, mejillas chupadas, sombra lateral
  [-1,1].forEach(sd=>{soft(x,cx+sd*.15*S,cy-.06*S,.2*S,.13*S,0,C(sh,.95));soft(x,cx+sd*.14*S,cy-.1*S,.13*S,.06*S,0,C(sh.map(v=>v*.7),.7));soft(x,cx+sd*.26*S,cy+.2*S,.13*S,.19*S,sd*.3,C(sh,.6));soft(x,cx+sd*.17*S,cy+.08*S,.1*S,.05*S,sd*.2,C(sh,.6));
    soft(x,cx+sd*.3*S,cy+.05*S,.07*S,.05*S,sd*.4,C(sk.map(v=>v*1.15),.45));soft(x,cx+sd*.33*S,cy-.2*S,.07*S,.12*S,0,C(sh,.45));
    x.strokeStyle=C(sh,.5);x.lineWidth=.01*S;x.beginPath();x.moveTo(cx+sd*.08*S,cy+.17*S);x.quadraticCurveTo(cx+sd*.16*S,cy+.26*S,cx+sd*.14*S,cy+.36*S);x.stroke()});
  soft(x,cx,cy+.5*S,.3*S,.12*S,0,C(sh,.7));
  soft(x,cx+.36*S,cy,.2*S,.5*S,0,C(sh,.6));
  // pelo corto con entradas
  x.fillStyle=ir?'#5a5a5a':'#231c18';x.beginPath();x.moveTo(cx-.5*S,cy-.2*S);for(let i=0;i<=30;i++){const k=i/30,xx=cx-.42*S+k*.84*S,yy=cy-.36*S-.06*S*Math.sin(k*Math.PI)+((k>.2&&k<.38)||(k>.62&&k<.8)?-.05*S*Math.sin((k%.2)*Math.PI*5):0)+.012*S*(pr9(i,3)-.5);x.lineTo(xx,yy)}x.lineTo(cx+.5*S,cy-.2*S);x.lineTo(cx+.5*S,cy-.8*S);x.lineTo(cx-.5*S,cy-.8*S);x.closePath();x.fill();
  // cejas
  [-1,1].forEach(sd=>{x.strokeStyle=ir?'rgba(70,70,70,.8)':'rgba(40,30,26,.75)';x.lineWidth=.022*S;x.lineCap='round';x.beginPath();x.moveTo(cx+sd*.06*S,cy-.15*S);x.quadraticCurveTo(cx+sd*.16*S,cy-.19*S,cx+sd*.26*S,cy-.14*S);x.stroke()});
  // ojos abiertos: esclerótica apagada, iris turbio (o el brillo del infrarrojo)
  [-1,1].forEach(sd=>{const ex=cx+sd*.15*S,ey=cy-.05*S,ew=.09*S,eh=.038*S;x.save();x.beginPath();x.moveTo(ex-ew,ey);x.quadraticCurveTo(ex,ey-eh*1.6,ex+ew,ey);x.quadraticCurveTo(ex,ey+eh*1.3,ex-ew,ey);x.closePath();x.clip();
    x.fillStyle=ir?'#cfcfcf':'#b3a88e';x.fillRect(ex-ew,ey-eh*2,2*ew,4*eh);if(!ir){soft(x,ex-sd*.06*S,ey+.004*S,.03*S,.016*S,0,'rgba(90,50,40,.7)');soft(x,ex+sd*.06*S,ey+.004*S,.026*S,.014*S,0,'rgba(90,50,40,.5)')}soft(x,ex,ey,ew,eh*1.5,0,'rgba(0,0,0,0)','rgba(40,30,30,.5)');
    const ix=ex+(o.look||0)*.02*S,iy=ey-.004*S;
    if(o.eyes==='shine'){soft(x,ix,iy,.06*S,.06*S,0,'rgba(255,255,255,1)','rgba(255,255,255,0)');x.fillStyle='#fff';x.beginPath();x.arc(ix,iy,.03*S,0,7);x.fill()}
    else{x.fillStyle=ir?'#8a8a8a':'#55606a';x.beginPath();x.arc(ix,iy,.036*S,0,7);x.fill();x.strokeStyle='rgba(20,22,26,.8)';x.lineWidth=.006*S;x.stroke();x.fillStyle='rgba(16,16,18,.75)';x.beginPath();x.arc(ix,iy,.021*S,0,7);x.fill();soft(x,ix,iy,.042*S,.042*S,0,'rgba(200,208,212,.55)','rgba(200,208,212,.15)');x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(ix-.012*S,iy-.012*S,.006*S,0,7);x.fill()}
    x.fillStyle=C(sh.map(v=>v*1.3),.92);x.beginPath();x.moveTo(ex-ew,ey-eh*2);x.lineTo(ex+ew,ey-eh*2);x.lineTo(ex+ew,ey-eh*.1);x.quadraticCurveTo(ex,ey-eh*.95,ex-ew,ey-eh*.1);x.fill();x.restore();
    x.strokeStyle=C(sh.map(v=>v*.6),.9);x.lineWidth=.008*S;x.beginPath();x.moveTo(ex-ew,ey);x.quadraticCurveTo(ex,ey-eh*1.6,ex+ew,ey);x.stroke();
    if(o.eyes==='shine')soft(x,ix,iy,.16*S,.16*S,0,'rgba(255,255,255,.45)','rgba(255,255,255,0)')});
  // nariz
  x.strokeStyle=C(sh,.55);x.lineWidth=.012*S;x.beginPath();x.moveTo(cx-.03*S,cy-.08*S);x.quadraticCurveTo(cx-.05*S,cy+.07*S,cx-.065*S,cy+.15*S);x.stroke();soft(x,cx+.045*S,cy+.06*S,.035*S,.1*S,0,C(sh,.4));
  soft(x,cx,cy+.14*S,.06*S,.04*S,0,C(sk.map(v=>v*1.12),.7));[-1,1].forEach(sd=>{x.fillStyle=C(sh.map(v=>v*.5),.85);x.beginPath();x.ellipse(cx+sd*.035*S,cy+.175*S,.022*S,.012*S,sd*.3,0,7);x.fill()});
  // boca entreabierta, labios grises
  const mo=o.mouth??.4,my=cy+.31*S;x.fillStyle=ir?'#9a9a9a':'rgb(122,108,128)';x.beginPath();x.moveTo(cx-.11*S,my);x.quadraticCurveTo(cx,my-.045*S,cx+.11*S,my);x.quadraticCurveTo(cx,my+(.05+.06*mo)*S,cx-.11*S,my);x.fill();
  x.fillStyle='#0d0a0b';x.beginPath();x.moveTo(cx-.085*S,my+.004*S);x.quadraticCurveTo(cx,my-.012*S,cx+.085*S,my+.004*S);x.quadraticCurveTo(cx,my+(.02+.05*mo)*S,cx-.085*S,my+.004*S);x.fill();
  x.fillStyle=ir?'rgba(200,200,200,.8)':'rgba(205,196,170,.85)';for(let i=-2;i<=2;i++)x.fillRect(cx+i*.022*S-.009*S,my-.002*S,.018*S,.014*S);
  // barba de dos días
  x.fillStyle=ir?'rgba(60,60,60,.25)':'rgba(30,24,22,.22)';for(let i=0;i<900;i++){const a=pr9(i,7)*Math.PI,r=.3*S+pr9(i,8)*.2*S,px=cx+Math.cos(a)*r*.75,py=cy+.12*S+Math.sin(a)*r*.75;if(py>cy+.18*S)x.fillRect(px,py,1.6,1.6)}
  x.restore()}
// ---------- (1) el monitor de ECG: asistolia y, de repente, un latido ----------
const T_BEAT=WT(1,3.05);
function ecgInsert(g,t){const k=t-LT(1);g.fillStyle='#050806';g.fillRect(0,0,W,H);
  // carcasa del monitor y la pantalla de fósforo verde (curva, con reflejo)
  const zx=1+.05*k/6;g.save();g.translate(W/2,H*.5);g.scale(zx,zx);g.translate(-W/2,-H*.5);
  g.fillStyle='#2a2b27';rr(g,40,520,W-80,900,40);g.fill();g.fillStyle='#0a120c';rr(g,90,580,W-180,700,30);g.fill();
  const sx=110,sy=600,sw=W-220,sh2=660;g.save();rr(g,sx,sy,sw,sh2,24);g.clip();g.fillStyle='#04100a';g.fillRect(sx,sy,sw,sh2);
  g.strokeStyle='rgba(60,160,90,.12)';g.lineWidth=1;for(let i=1;i<12;i++){g.beginPath();g.moveTo(sx+i*sw/12,sy);g.lineTo(sx+i*sw/12,sy+sh2);g.stroke()}for(let i=1;i<8;i++){g.beginPath();g.moveTo(sx,sy+i*sh2/8);g.lineTo(sx+sw,sy+i*sh2/8);g.stroke()}
  // la traza: barrido de izquierda a derecha; plana hasta T_BEAT, luego complejos sueltos e irregulares
  const beats=[T_BEAT,T_BEAT+1.35,T_BEAT+2.25,T_BEAT+2.95];const qrs=s=>{if(s<0||s>.42)return 0;if(s<.05)return .08*Math.sin(s/.05*Math.PI);if(s<.1)return 0;if(s<.12)return -.12*(s-.1)/.02;if(s<.15)return -.12+1.2*(s-.12)/.03;if(s<.19)return 1.08-1.45*(s-.15)/.04;if(s<.22)return -.37+.37*(s-.19)/.03;if(s<.3)return 0;return .18*Math.sin((s-.3)/.12*Math.PI)};
  const v=tt=>{let a=0;beats.forEach(b=>{a+=qrs(tt-b)});return a+.008*Math.sin(tt*31)};
  const sweep=3.2,base=sy+sh2*.52,amp=sh2*.34,head=(k%sweep)/sweep*sw;g.lineWidth=5;g.lineJoin='round';
  for(let pass=0;pass<2;pass++){g.strokeStyle=pass?'rgba(150,255,170,.95)':'rgba(60,255,120,.35)';g.lineWidth=pass?4:14;g.beginPath();let first=true;
    for(let px=0;px<sw;px+=3){const dx=head-px;const tt=t-(dx>=0?dx:dx+sw)/sw*sweep;if(dx<0&&dx>-40)continue;if(dx>=0&&dx<6){}const y=base-v(tt)*amp;if(first){g.moveTo(sx+px,y);first=false}else g.lineTo(sx+px,y)}g.stroke()}
  glowAt(g,sx+head,base-v(t)*amp,40,[120,255,150],.8);
  // números: FC, alarma de asistolia, tiempo de parada
  const hr=t<T_BEAT?'---':t<T_BEAT+1.35?'14':t<T_BEAT+2.3?'31':'38';g.fillStyle='#7dff9a';g.font='bold 150px VT';g.textAlign='right';g.fillText(hr,sx+sw-30,sy+150);g.font='48px VT';g.fillText('FC',sx+sw-30,sy+200);
  g.textAlign='left';g.font='52px VT';g.fillStyle='#7dff9a';g.fillText('II  x1',sx+24,sy+60);
  if(t<T_BEAT){if(Math.floor(k*2.5)%2===0){g.fillStyle='#ff5a4a';g.font='bold 70px VT';g.fillText('ASISTOLIA',sx+24,sy+sh2-40)}}
  else{g.fillStyle='#ffd04a';g.font='bold 60px VT';g.fillText('ACTIVIDAD ELÉCTRICA',sx+24,sy+sh2-40)}
  g.fillStyle='#7dff9a';g.font='44px VT';const pm=7*60+12+Math.floor(k);g.fillText(`PCR ${pad2(Math.floor(pm/60))}:${pad2(pm%60)}`,sx+24,sy+120);
  g.fillStyle='rgba(0,0,0,.18)';for(let y=sy;y<sy+sh2;y+=4)g.fillRect(sx,y,sw,1.5);
  const rf=g.createLinearGradient(sx,sy,sx+sw,sy+sh2);rf.addColorStop(0,'rgba(255,255,255,.07)');rf.addColorStop(.4,'rgba(255,255,255,0)');g.fillStyle=rf;g.fillRect(sx,sy,sw,sh2);g.restore();
  g.fillStyle='#bdbdb2';g.font='bold 30px Inter';g.textAlign='left';g.fillText('MONITOR 3 · BOX REANIMACIÓN',110,1340);g.fillStyle='#3d6';g.beginPath();g.arc(W-140,1330,9,0,7);g.fill();g.restore();
  // grano y viñeta de vídeo doméstico
  cctvPost(g,t,.08);SHOT={kind:'photo',label:'URGENCIAS · 03:01',sub:'REGISTRO DEL MONITOR',wt:t}}
function cctvPost(g,t,na){const fi=Math.floor(t*25);g.save();g.globalAlpha=na;g.globalCompositeOperation='overlay';g.drawImage(NZ9[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.restore();
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
// ---------- (3) foto forense del tórax: esternón hundido, costillas rotas, quemaduras de las palas y electrodos ----------
function chestTex(){return txc('chest',W,H,(x)=>{brushed(x,0,0,W,H,.92,3);
  // drenaje de la mesa
  for(let i=0;i<9;i++){x.fillStyle='rgba(30,30,32,.75)';x.beginPath();x.arc(60,180+i*190,12,0,7);x.fill();x.beginPath();x.arc(W-60,180+i*190,12,0,7);x.fill()}
  const sk=[184,168,154];x.save();x.translate(540,980);x.scale(.8,.8);x.translate(-540,-900);
  // cuello y barbilla (la cara queda fuera del encuadre, por respeto a la identificación)
  {const ng=x.createLinearGradient(400,0,680,0);ng.addColorStop(0,rgbm(sk,.6));ng.addColorStop(.5,rgbm(sk,1.02));ng.addColorStop(1,rgbm(sk,.6));x.fillStyle=ng;x.beginPath();x.moveTo(430,200);x.bezierCurveTo(420,60,410,-60,380,-160);x.bezierCurveTo(430,-250,650,-250,700,-160);x.bezierCurveTo(670,-60,660,60,650,200);x.closePath();x.fill();
    soft(x,540,-150,150,60,0,'rgba(60,40,45,.45)');x.fillStyle='rgba(30,22,20,.25)';for(let i=0;i<500;i++){const px=400+pr9(i,21)*280,py=-260+pr9(i,22)*120;x.fillRect(px,py,2,2)}
    x.strokeStyle='rgba(255,235,230,.25)';x.lineWidth=10;x.beginPath();x.moveTo(470,190);x.quadraticCurveTo(500,40,460,-120);x.moveTo(610,190);x.quadraticCurveTo(580,40,620,-120);x.stroke();soft(x,540,20,30,40,0,'rgba(255,240,235,.25)')}
  const torso=()=>{x.beginPath();x.moveTo(430,-20);x.lineTo(440,170);x.bezierCurveTo(330,230,170,250,120,330);x.bezierCurveTo(60,420,60,560,80,700);x.lineTo(70,1560);x.lineTo(230,1560);x.bezierCurveTo(225,1300,230,1150,250,1040);
    x.bezierCurveTo(270,1250,250,1400,245,1560);x.lineTo(835,1560);x.bezierCurveTo(830,1400,810,1250,830,1040);x.bezierCurveTo(850,1150,855,1300,850,1560);x.lineTo(1010,1560);x.lineTo(1000,700);x.bezierCurveTo(1020,560,1020,420,960,330);x.bezierCurveTo(910,250,750,230,640,170);x.lineTo(650,-20);x.closePath()};
  x.save();x.fillStyle='rgba(0,0,0,.35)';x.translate(14,18);torso();x.fill();x.restore();
  x.save();torso();x.clip();const g0=x.createRadialGradient(540,700,80,540,800,760);g0.addColorStop(0,rgbm(sk,1.1));g0.addColorStop(.7,rgbm(sk,.95));g0.addColorStop(1,rgbm([150,120,128],.85));x.fillStyle=g0;x.fillRect(0,0,W,H);
  skinTex(x,0,0,W,H,.3);
  // brazos a los lados (separación con el tronco) y vía en el antebrazo derecho (cinta y cánula)
  [[250,1040,245,1560],[830,1040,835,1560]].forEach(([a,b,c,d])=>{x.strokeStyle='rgba(70,50,55,.45)';x.lineWidth=10;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
  soft(x,160,1330,70,40,.1,'rgba(90,40,70,.55)');x.fillStyle='rgba(235,232,220,.95)';x.save();x.translate(160,1320);x.rotate(.05);x.fillRect(-55,-22,110,44);x.fillStyle='rgba(200,60,60,.6)';x.fillRect(-12,-8,24,16);x.restore();
  // clavículas, cuello y sombra lateral de las costillas
  [-1,1].forEach(sd=>{x.strokeStyle='rgba(255,240,235,.35)';x.lineWidth=18;x.beginPath();x.moveTo(540+sd*70,250);x.quadraticCurveTo(540+sd*220,215,540+sd*360,300);x.stroke();x.strokeStyle='rgba(80,55,60,.25)';x.lineWidth=12;x.beginPath();x.moveTo(540+sd*70,275);x.quadraticCurveTo(540+sd*220,245,540+sd*360,325);x.stroke();
    for(let i=0;i<7;i++){const y=420+i*95;x.strokeStyle='rgba(90,60,66,.16)';x.lineWidth=14;x.beginPath();x.moveTo(540+sd*120,y);x.quadraticCurveTo(540+sd*330,y+40,540+sd*440,y+150);x.stroke()}});
  // pezones
  [-1,1].forEach(sd=>{soft(x,540+sd*235,640,30,26,0,'rgba(120,80,78,.8)','rgba(120,80,78,0)');x.fillStyle='rgba(110,70,68,.9)';x.beginPath();x.arc(540+sd*235,640,9,0,7);x.fill()});
  // vello
  x.strokeStyle='rgba(40,28,24,.35)';x.lineWidth=2;for(let i=0;i<500;i++){const a=pr9(i,2)*Math.PI*2,r=Math.sqrt(pr9(i,3))*300;const px=540+Math.cos(a)*r*.9,py=760+Math.sin(a)*r*1.1;const an=Math.atan2(py-760,px-540)+.6;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(an)*12,py+Math.sin(an)*12);x.stroke()}
  // el hematoma de las compresiones, encima del esternón (morado en el centro, verdoso en el borde)
  splot(x,540,820,250,11,'rgba(130,120,60,.14)',40,.4);splot(x,540,820,205,12,'rgba(110,50,80,.3)',40,.4);splot(x,548,830,150,13,'rgba(80,25,55,.4)',36,.45);soft(x,540,840,120,170,0,'rgba(60,15,40,.5)');
  skinTex(x,300,560,480,560,.25,'multiply');
  // el esternón hundido: sombra alargada con los bordes iluminados (las costillas rotas se quedan de pie a los lados)
  soft(x,540,830,95,260,0,'rgba(40,10,25,.75)');[-1,1].forEach(sd=>{x.strokeStyle='rgba(255,225,225,.28)';x.lineWidth=14;x.beginPath();x.moveTo(540+sd*95,600);x.bezierCurveTo(540+sd*130,760,540+sd*130,920,540+sd*90,1080);x.stroke();
    for(let i=0;i<4;i++){const y=690+i*85;x.strokeStyle='rgba(255,230,230,.25)';x.lineWidth=8;x.beginPath();x.moveTo(540+sd*105,y);x.lineTo(540+sd*170,y+18+(pr9(i,sd)-.5)*16);x.stroke();x.fillStyle='rgba(60,10,30,.5)';x.beginPath();x.arc(540+sd*112,y+4,7,0,7);x.fill()}});
  x.strokeStyle='rgba(50,10,25,.6)';x.lineWidth=5;x.beginPath();x.moveTo(470,905);x.quadraticCurveTo(540,930,612,900);x.stroke();
  // rozaduras de la reanimación (piel levantada)
  for(let i=0;i<6;i++)splot(x,500+pr9(i,9)*90,760+pr9(i,10)*170,10+pr9(i,11)*10,30+i,'rgba(150,45,45,.42)',14,.6);
  // quemaduras de las palas del desfibrilador: rectángulos con el borde más oscuro y ampollas
  [[300,450,-.15],[800,1010,.35]].forEach(([px,py,a],j)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='rgba(160,80,64,.34)';rr(x,-130,-95,260,190,30);x.fill();x.strokeStyle='rgba(100,36,28,.5)';x.lineWidth=12;rr(x,-125,-90,250,180,28);x.stroke();
    for(let i=0;i<5;i++){x.fillStyle=`rgba(${200+pr9(i,j)*30|0},${150+pr9(i,j+1)*40|0},120,.3)`;x.beginPath();x.ellipse(-110+pr9(i,j+3)*220,-70+pr9(i,j+4)*140,8+pr9(i,j+5)*12,6+pr9(i,j+6)*8,0,0,7);x.fill()}x.restore()});
  // electrodos que se quedan puestos (no se retiran en un caso judicial)
  [[230,330],[850,330],[820,1240]].forEach(([px,py],j)=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(px+5,py+6,42,0,7);x.fill();x.fillStyle='#f1efe6';x.beginPath();x.arc(px,py,40,0,7);x.fill();x.strokeStyle='#d8d4c6';x.lineWidth=3;x.beginPath();x.arc(px,py,30,0,7);x.stroke();
    x.fillStyle='#8a8f95';x.beginPath();x.arc(px,py,12,0,7);x.fill();x.fillStyle='#c8ccd0';x.beginPath();x.arc(px-3,py-3,5,0,7);x.fill()});
  // la sábana a la altura de la cintura
  x.restore();x.fillStyle='#e9e7e0';x.beginPath();x.moveTo(-200,1500);for(let i=0;i<=20;i++)x.lineTo(-200+i*74,1500+18*Math.sin(i*1.7)+10*pr9(i,4));x.lineTo(1300,2400);x.lineTo(-200,2400);x.fill();for(let i=0;i<10;i++){x.strokeStyle='rgba(120,120,110,.25)';x.lineWidth=6;x.beginPath();x.moveTo(80+i*100,1520);x.quadraticCurveTo(120+i*100,1700,60+i*105,2300);x.stroke()}
  x.restore();ruler(x,600,1600,420,-.04);caseCard(x,70,1640,.03,['EXP. 97/1114','14-11-97  03:52','V. — CAJÓN 14','FOTO 3 · TÓRAX'])})}
function photoShot(g,t,src,o){const k=(t-o.t0)/(o.t1-o.t0),z=(o.base||1)*(1.04+(o.zoom||.08)*k),cx=o.cx??W/2,cy=o.cy??H/2;g.fillStyle='#000';g.fillRect(0,0,W,H);
  g.save();g.filter=o.filter||`blur(${o.blur??1.4}px) contrast(1.18) saturate(.82) sepia(.12) brightness(.98)`;g.translate(W/2,H/2);g.scale(z,z);g.rotate((o.rot||0)+.006*Math.sin(t*.7));g.translate(-cx,-cy);g.drawImage(src,0,0);g.restore();g.filter='none';
  // flash: centro quemado, caída a los bordes
  const fl=g.createRadialGradient(W*.5,H*.42,60,W*.5,H*.5,H*.75);fl.addColorStop(0,'rgba(255,250,240,.1)');fl.addColorStop(.6,'rgba(0,0,0,0)');fl.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=fl;g.fillRect(0,0,W,H);
  if(o.flashAt!=null&&t-o.flashAt<.18&&t>=o.flashAt){g.fillStyle=`rgba(255,255,255,${.9*(1-(t-o.flashAt)/.18)})`;g.fillRect(0,0,W,H)}
  g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgb(255,236,214)';g.fillRect(0,0,W,H);g.restore();cctvPost(g,t,.2);SHOT={kind:'photo',label:o.label,sub:o.sub,wt:t}}
// ---------- (7) las yemas: sin uñas, en carne viva ----------
function finger(x,b,t,w0,w1,sk){const dx=t[0]-b[0],dy=t[1]-b[1],L=Math.hypot(dx,dy),a=Math.atan2(dy,dx);x.save();x.translate(b[0],b[1]);x.rotate(a);
  const g=x.createLinearGradient(0,-w0/2,0,w0/2);g.addColorStop(0,rgbm(sk,.62));g.addColorStop(.3,rgbm(sk,1.0));g.addColorStop(.55,rgbm(sk,1.08));g.addColorStop(1,rgbm(sk,.55));x.fillStyle=g;
  x.beginPath();x.moveTo(0,-w0/2);x.bezierCurveTo(L*.5,-w0/2,L*.8,-w1/2,L-w1/2,-w1/2);x.arc(L-w1/2,0,w1/2,-Math.PI/2,Math.PI/2);x.bezierCurveTo(L*.8,w1/2,L*.5,w0/2,0,w0/2);x.closePath();x.fill();
  // pliegues de los nudillos
  [.38,.68].forEach((f,i)=>{const ww=lerp(w0,w1,f)*.42;x.strokeStyle='rgba(70,55,60,.45)';x.lineWidth=2.4;for(let j=0;j<3;j++){x.beginPath();x.moveTo(L*f+j*5-6,-ww);x.quadraticCurveTo(L*f+j*5+3,0,L*f+j*5-6,ww);x.stroke()}soft(x,L*f,0,ww*1.3,ww*.9,0,'rgba(255,245,240,.18)')});
  x.restore();return {L,a}}
function handTex(){return txc('hand',W,H,(x)=>{brushed(x,0,0,W,H,.84,5);for(let i=0;i<46;i++)splot(x,pr9(i,1)*W,pr9(i,2)*H,5+pr9(i,3)*16,i,'rgba(80,16,14,.38)',10,.5);
  const sk=[178,166,160],cx=560,cy=1230;
  // sombra de contacto
  x.save();x.filter='blur(18px)';x.fillStyle='rgba(0,0,0,.42)';x.beginPath();x.ellipse(cx+30,cy+120,260,520,-.05,0,7);x.fill();x.restore();
  // antebrazo y dorso
  const dg=x.createLinearGradient(cx-260,0,cx+260,0);dg.addColorStop(0,rgbm(sk,.6));dg.addColorStop(.35,rgbm(sk,1.02));dg.addColorStop(.65,rgbm(sk,1.06));dg.addColorStop(1,rgbm(sk,.58));x.fillStyle=dg;
  x.beginPath();x.moveTo(cx-150,H+20);x.bezierCurveTo(cx-170,cy+500,cx-190,cy+250,cx-215,cy+60);x.bezierCurveTo(cx-240,cy-120,cx-200,cy-260,cx-150,cy-300);x.lineTo(cx+175,cy-265);x.bezierCurveTo(cx+215,cy-150,cx+225,cy+60,cx+200,cy+260);x.bezierCurveTo(cx+190,cy+450,cx+175,cy+560,cx+170,H+20);x.closePath();x.fill();
  // tendones y venas del dorso
  [[-118,-280],[-28,-300],[62,-285],[148,-245]].forEach(([dx,dy])=>{x.strokeStyle='rgba(255,245,240,.16)';x.lineWidth=12;x.beginPath();x.moveTo(cx+dx,cy+dy);x.quadraticCurveTo(cx+dx*.6,cy+60,cx+dx*.35,cy+330);x.stroke()});
  x.strokeStyle='rgba(80,96,130,.32)';x.lineWidth=9;x.beginPath();x.moveTo(cx-40,cy+700);x.bezierCurveTo(cx-60,cy+400,cx+10,cy+150,cx-20,cy-120);x.moveTo(cx-40,cy+100);x.bezierCurveTo(cx+40,cy-20,cx+90,cy-100,cx+70,cy-200);x.stroke();
  // nudillos
  [[-118,-280],[-28,-300],[62,-285],[148,-245]].forEach(([dx,dy])=>soft(x,cx+dx,cy+dy,42,30,0,'rgba(255,240,236,.28)'));
  // dedos (índice, corazón, anular, meñique) y pulgar; en cada punta, el lecho de la uña en carne viva
  const F=[[[-118,-280],[-160,-700],66,54],[[-28,-300],[-34,-770],68,56],[[62,-285],[92,-725],64,52],[[148,-245],[205,-590],56,46],[[-205,-40],[-340,-330],74,60]];
  F.forEach(([b0,t0,w0,w1],i)=>{const b=[cx+b0[0],cy+b0[1]],t=[cx+t0[0],cy+t0[1]],r=finger(x,b,t,w0,w1,sk);x.save();x.translate(b[0],b[1]);x.rotate(r.a);const L=r.L,nx=L-w1*.95;
    // el lecho: carne viva, brillante, con el borde de la cutícula arrancado y costra oscura alrededor
    x.fillStyle='rgba(40,6,8,.9)';rr(x,nx-w1*.62,-w1*.44,w1*1.22,w1*.88,w1*.36);x.fill();
    const ng=x.createRadialGradient(nx,0,2,nx,0,w1*.55);ng.addColorStop(0,'rgba(222,70,72,.98)');ng.addColorStop(.6,'rgba(160,22,28,.98)');ng.addColorStop(1,'rgba(90,10,14,.98)');x.fillStyle=ng;rr(x,nx-w1*.52,-w1*.36,w1*1.02,w1*.72,w1*.3);x.fill();
    for(let j=0;j<9;j++){x.fillStyle=`rgba(60,6,8,${.5+pr9(j,i)*.4})`;x.beginPath();x.arc(nx-w1*.55+pr9(j,i+1)*w1*1.05,(pr9(j,i+2)>.5?-1:1)*w1*(.36+pr9(j,i+3)*.08),3+pr9(j,i+4)*5,0,7);x.fill()}
    x.fillStyle='rgba(255,230,230,.75)';for(let j=0;j<4;j++){x.beginPath();x.ellipse(nx-w1*.3+pr9(j,i+5)*w1*.6,-w1*.12+pr9(j,i+6)*w1*.24,3,1.6,0,0,7);x.fill()}
    // un trozo de uña que se quedó en un lado (en dos dedos)
    if(i===1||i===3){x.fillStyle='rgba(232,220,205,.92)';x.beginPath();x.moveTo(nx-w1*.4,-w1*.36);x.lineTo(nx+w1*.25,-w1*.38);x.lineTo(nx+w1*.1,-w1*.24);x.lineTo(nx-w1*.35,-w1*.22);x.closePath();x.fill()}
    // sangre seca que ha corrido hacia los nudillos
    x.strokeStyle='rgba(84,12,12,.7)';x.lineCap='round';for(let j=0;j<3;j++){const yy=(pr9(j,i+7)-.5)*w1*.6;x.lineWidth=3+pr9(j,i+8)*5;x.beginPath();x.moveTo(nx-w1*.5,yy);x.quadraticCurveTo(nx-w1*1.4,yy+(pr9(j,i+9)-.5)*10,nx-w1*(1.6+pr9(j,i+10)*2.2),yy*1.2);x.stroke()}
    x.restore()});
  skinTex(x,cx-420,cy-820,840,1500,.2);
  ruler(x,90,1690,520,-.02);caseCard(x,700,1730,-.04,['EXP. 97/1114','MANO DCHA.','FOTO 7'])})}
// ---------- (7b) la puerta del 14 por dentro: arañazos con sangre y una uña clavada en la goma ----------
function scratchTex(){return txc('scr',W,H,(x)=>{brushed(x,0,0,W,H,.8,9);
  // goma de la junta a la izquierda
  const gg=x.createLinearGradient(0,0,150,0);gg.addColorStop(0,'#0c0c0d');gg.addColorStop(.6,'#2a2a2c');gg.addColorStop(1,'#111');x.fillStyle=gg;x.fillRect(0,0,150,H);x.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<4;i++)x.fillRect(30+i*28,0,6,H);
  // arañazos: grupos de 4 surcos curvos (las uñas abren el acero y dejan la sangre dentro); de los de arriba, casi limpios, a los de abajo, cargados
  for(let gI=0;gI<14;gI++){const bx=220+pr9(gI,4)*700,by=100+pr9(gI,5)*1250,len=190+pr9(gI,6)*330,ang=-.55+pr9(gI,7)*1.1,dry=.35+pr9(gI,8)*.6,cu=(pr9(gI,9)-.5)*.5;
    for(let f=0;f<4;f++){const sp=26+pr9(gI,10)*10,ox=bx+f*sp*Math.cos(ang),oy=by+f*sp*Math.sin(ang)*.4+(f===0||f===3?18:0);const ex=ox+Math.sin(ang+cu)*len*.35,ey=oy+len,mx=ox+Math.sin(ang)*len*.25+cu*60,my=oy+len*.5;
      x.lineCap='round';x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.moveTo(ox+2,oy);x.quadraticCurveTo(mx+2,my,ex+2,ey);x.stroke();
      x.strokeStyle='rgba(40,40,44,.5)';x.lineWidth=1.6;x.beginPath();x.moveTo(ox-2,oy);x.quadraticCurveTo(mx-2,my,ex-2,ey);x.stroke();
      const bl=dry*(1-f*.12)*(gI%3===0?.35:1);x.strokeStyle=`rgba(${105+40*pr9(f,gI)|0},${10+12*pr9(f+3,gI)|0},12,${bl})`;x.lineWidth=5+pr9(gI*5+f,1)*7;x.beginPath();x.moveTo(ox,oy);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();
      splot(x,ex,ey,8+pr9(f,gI+2)*6,gI*7+f,`rgba(100,10,10,${bl})`,10,.5);
      if(pr9(f,gI+4)>.55){x.strokeStyle=`rgba(96,10,10,${bl*.8})`;x.lineWidth=3.5;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+3,ey+50+pr9(f,gI+5)*120);x.stroke()}}}
  // la uña arrancada, clavada en la goma, con la raíz ensangrentada
  x.save();x.translate(118,880);x.rotate(.5);x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(6,8,34,46,0,0,7);x.fill();const ng=x.createLinearGradient(-30,0,30,0);ng.addColorStop(0,'rgba(220,205,190,.95)');ng.addColorStop(.5,'rgba(245,235,222,.98)');ng.addColorStop(1,'rgba(200,185,170,.95)');
  x.fillStyle=ng;x.beginPath();x.moveTo(-30,-40);x.quadraticCurveTo(0,-56,30,-40);x.lineTo(28,34);x.quadraticCurveTo(0,44,-28,34);x.closePath();x.fill();x.fillStyle='rgba(140,20,20,.9)';x.beginPath();x.moveTo(-28,22);x.quadraticCurveTo(0,30,28,22);x.lineTo(28,36);x.quadraticCurveTo(0,52,-28,36);x.fill();
  splot(x,0,44,14,3,'rgba(110,10,10,.9)',12,.6);x.strokeStyle='rgba(150,130,120,.5)';x.lineWidth=2;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*10,-44);x.lineTo(i*9,30);x.stroke()}x.restore();
  // testigo amarillo y regla
  x.save();x.translate(820,1530);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(10,14,150,150);x.fillStyle='#f2c400';x.beginPath();x.moveTo(0,160);x.lineTo(75,0);x.lineTo(150,160);x.closePath();x.fill();x.fillStyle='#111';x.font='bold 90px Inter';x.textAlign='center';x.fillText('7',75,140);x.restore();
  ruler(x,240,1640,520,.01)})}
// ---------- (13) zoom IR al costado: el volet costal que se hunde al respirar (respiración paradójica) ----------
function ribsIR(g,t){const x=ph,k=t;x.fillStyle='#161616';x.fillRect(0,0,W,H);const br=Math.sin(t*2.6),cx=600,cy=980;
  x.save();x.translate(cx,cy);x.rotate(.06);x.translate(-cx,-cy);
  // costado y espalda del tronco (pálido en IR), el brazo colgando delante
  const g0=x.createLinearGradient(150,0,1000,0);g0.addColorStop(0,'#5c5c5c');g0.addColorStop(.35,'#d8d8d8');g0.addColorStop(.75,'#bdbdbd');g0.addColorStop(1,'#444');
  x.fillStyle=g0;x.beginPath();x.moveTo(220,-50);x.bezierCurveTo(160,500,170,1200,240,2000);x.lineTo(1040,2000);x.bezierCurveTo(1010,1300,990,600,960,-50);x.closePath();x.fill();skinTex(x,0,0,W,H,.35);
  // costillas: crestas blandas bajo la piel que bajan en diagonal hacia delante; tres rotas (el volet) se hunden al inspirar
  x.save();x.filter='blur(9px)';for(let i=0;i<9;i++){const y=300+i*165+i*i*3,fl=i>=3&&i<=5,d=fl?-br*30:br*5;
    x.strokeStyle='rgba(255,255,255,.42)';x.lineWidth=34-i;x.beginPath();x.moveTo(230,y-60);x.bezierCurveTo(420,y-10+d*.5,640,y+70+d,980,y+150);x.stroke();
    x.strokeStyle='rgba(0,0,0,.42)';x.lineWidth=30-i;x.beginPath();x.moveTo(230,y+20);x.bezierCurveTo(420,y+75+d*.5,640,y+150+d,980,y+235);x.stroke()}x.restore();
  // la zona rota: piel que se hunde y la punta de una costilla que levanta la piel
  soft(x,600,1080,210+br*30,250,.3,`rgba(0,0,0,${.4+.25*Math.max(0,br)})`);soft(x,520,980-br*18,60,30,.5,`rgba(255,255,255,${.35+.2*Math.max(0,-br)})`);
  soft(x,700,900,190,150,0,'rgba(10,10,10,.35)');soft(x,430,1350,140,110,0,'rgba(10,10,10,.3)');
  x.save();x.filter='blur(4px)';x.strokeStyle='rgba(40,40,40,.4)';x.lineWidth=7;x.beginPath();x.moveTo(820,300);x.bezierCurveTo(780,700,860,1000,800,1500);x.stroke();x.restore();
  // brazo delante (borde izquierdo), algo desenfocado
  x.save();x.filter='blur(6px)';const ga=x.createLinearGradient(0,0,260,0);ga.addColorStop(0,'#2a2a2a');ga.addColorStop(.6,'#e8e8e8');ga.addColorStop(1,'#555');x.fillStyle=ga;x.beginPath();x.moveTo(-40,-50);x.bezierCurveTo(140,600,120,1300,60,2000);x.lineTo(-200,2000);x.lineTo(-200,-50);x.fill();x.restore();x.restore();
  pixZoom(g,t,2.4,'ir');SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:true,zoom:3.6,wt:t}}
// el zoom digital del grabador: baja resolución, bloques y luego el procesado de cámara
const [PX9b,px9b]=OFF(135,240);
function pixZoom(g,t,res,mode){px9b.imageSmoothingEnabled=true;px9b.filter='blur(1px)';px9b.drawImage(PH,0,0,135,240);px9b.filter='none';const x2=rc9;x2.save();x2.imageSmoothingEnabled=true;x2.drawImage(PX9b,0,0,W,H);x2.restore();
  x2.save();x2.imageSmoothingEnabled=false;x2.globalAlpha=.35;x2.drawImage(PX9b,0,0,W,H);x2.restore();x2.save();x2.filter=`blur(${res+3}px)`;x2.globalAlpha=.3;x2.drawImage(PH,0,0);x2.restore();cctv(g,RC9,t,mode,{soft:1.4})}
// ---------- (6) zoom a la cara en la bandeja: gris, frío, con los ojos abiertos ----------
function faceZoom(g,t,k){const x=ph;brushed(x,0,0,W,H,.7,2);
  // la sábana bajada hasta el pecho
  x.fillStyle='#d9d6cc';x.beginPath();x.moveTo(0,1500);x.quadraticCurveTo(540,1420,W,1490);x.lineTo(W,H);x.lineTo(0,H);x.fill();
  // cuello y hombros
  const sk=[170,162,160];x.fillStyle=rgbm(sk,.85);x.beginPath();x.moveTo(380,1200);x.lineTo(700,1200);x.bezierCurveTo(760,1350,960,1400,1080,1450);x.lineTo(1080,1560);x.lineTo(0,1560);x.lineTo(0,1450);x.bezierCurveTo(120,1400,320,1350,380,1200);x.fill();skinTex(x,0,1150,W,450,.25);
  [[300,1480],[790,1480]].forEach(([px,py])=>{x.fillStyle='#efede4';x.beginPath();x.arc(px,py,36,0,7);x.fill();x.fillStyle='#8a8f95';x.beginPath();x.arc(px,py,11,0,7);x.fill()});
  x.save();x.translate(560,880);x.rotate(.22);x.scale(1,.9);paintFace(x,0,0,640,{eyes:'cloudy',mouth:.6,look:-.25});x.restore();soft(x,540,900,560,640,0,'rgba(0,0,0,0)','rgba(0,0,0,.4)');
  pixZoom(g,t,1.6,'lit');SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:false,zoom:4.0,wt:t}}
// ---------- (14) la cabeza vuelta del revés: espalda hacia nosotros, la cara mirando a cámara ----------
function neckIR(g,t){const x=ph;x.fillStyle='#101010';x.fillRect(0,0,W,H);const cr=t-T_CRACK,sn=cr>0?Math.exp(-cr*7)*Math.sin(cr*60)*10:0,tw=(t<T_CRACK?.9:1)+(cr>0?0:0);
  // hombros y espalda (omóplatos y la columna), en IR
  const g0=x.createRadialGradient(540,1500,100,540,1500,700);g0.addColorStop(0,'#d6d6d6');g0.addColorStop(1,'#4a4a4a');x.fillStyle=g0;x.beginPath();x.moveTo(-40,1950);x.bezierCurveTo(-20,1400,180,1180,420,1130);x.lineTo(660,1130);x.bezierCurveTo(900,1180,1100,1400,1120,1950);x.closePath();x.fill();
  skinTex(x,0,1100,W,850,.3);[-1,1].forEach(sd=>{soft(x,540+sd*250,1500,170,240,sd*.3,'rgba(255,255,255,.35)');soft(x,540+sd*330,1560,90,250,sd*.2,'rgba(0,0,0,.3)')});
  for(let i=0;i<8;i++){soft(x,540,1250+i*85,22,18,0,'rgba(255,255,255,.4)');soft(x,540,1290+i*85,16,12,0,'rgba(0,0,0,.35)')}
  // el cuello retorcido: pliegues en espiral, la nuez y los tendones girados
  x.save();x.translate(540+sn,0);const ng=x.createLinearGradient(-190,0,190,0);ng.addColorStop(0,'#3e3e3e');ng.addColorStop(.5,'#cfcfcf');ng.addColorStop(1,'#353535');x.fillStyle=ng;x.beginPath();x.moveTo(-160,1180);x.bezierCurveTo(-190,1050,-175,950,-150,860);x.lineTo(150,860);x.bezierCurveTo(175,950,190,1050,160,1180);x.closePath();x.fill();
  x.save();x.filter='blur(5px)';for(let i=0;i<5;i++){const y=900+i*58;x.strokeStyle=`rgba(0,0,0,${.45+.2*tw})`;x.lineWidth=16-i;x.beginPath();x.moveTo(-170,y+70*tw);x.bezierCurveTo(-70,y-25,70,y+85*tw,175,y-5);x.stroke();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=10;x.beginPath();x.moveTo(-165,y+86*tw);x.bezierCurveTo(-65,y-9,75,y+101*tw,170,y+11);x.stroke()}x.restore();
  x.save();x.filter='blur(3px)';x.strokeStyle='rgba(20,20,20,.55)';x.lineWidth=18;x.beginPath();x.moveTo(-120,870);x.bezierCurveTo(-40,960,60,1040,110,1170);x.stroke();x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=10;x.beginPath();x.moveTo(-96,870);x.bezierCurveTo(-16,960,84,1040,134,1170);x.stroke();x.restore();
  soft(x,-30,1010,40,26,.6,'rgba(255,255,255,.4)');x.restore();
  // la cara (girada ~172°), con el brillo de los ojos del infrarrojo
  x.save();x.translate(540+sn*1.4,600);x.rotate(.08+(cr>0?Math.exp(-cr*6)*.05:0));paintFace(x,0,0,620,{ir:true,eyes:'shine',mouth:.75});x.restore();soft(x,540,600,520,560,0,'rgba(0,0,0,0)','rgba(0,0,0,.35)');
  pixZoom(g,t,1.4,'ir');SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:true,zoom:5.0,wt:t}}
// ================== PLANOS ==================
// gancho: las 4:12 en infrarrojos — el cajón 14 revienta desde dentro (se ve otra vez, entero, en la línea 11)
const hookWT=t=>T_BANG-1.25+(t-LT(0));
const D14C=[-1.2,1.24,5.3],D15C=[-.45,1.24,5.3];
let SIG=0;   // pérdida de vídeo (golpe seco)
function lostSignal(g,t){const fi=Math.floor(t*25);g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9;g.drawImage(NZ9[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5;g.drawImage(NZ9[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);const bar=(t*900)%H;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,bar,W,120);
  g.fillStyle='rgba(240,240,236,.95)';g.font='64px VT';g.textAlign='center';g.fillText('CAM 2 · SIN SEÑAL',W/2,H*.47);SHOT={kind:'none'}}
const SC={
  hook:(g,t)=>{const wt=hookWT(t);cam2Shot(g,t,wt,{zoom:lerp(1,1.9,ez(t,1.0,6.4)),at:D14C})},
  lazaro:(g,t)=>ecgInsert(g,t),
  shift:(g,t)=>cam2Shot(g,t,t),
  cpr:(g,t)=>photoShot(g,t,chestTex(),{t0:LT(3),t1:LE(3),zoom:.1,base:1.6,cx:W*.5,cy:H*.5,flashAt:LT(3),label:'EXP. 97/1114',sub:'FOTO 3 · TÓRAX'}),
  drawer:(g,t)=>cam2Shot(g,t,t),
  knock:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1,2.1,ez(t,LT(5)+.4,KNOCKS[0]+.3)),at:D14C}),
  open:(g,t)=>{const h=bodyState(t);cam2Shot(g,t,t,{zoom:lerp(1,2.5,ez(t,WT(6,3.1),WT(6,4.3))),at:h?h.J.head:D14C})},
  nails:(g,t)=>{if(t<WT(7,2.45))photoShot(g,t,scratchTex(),{t0:LT(7),t1:WT(7,2.45),zoom:.15,base:2.4,cx:200,cy:900,flashAt:LT(7),label:'EXP. 97/1114',sub:'FOTO 8 · UÑA EN LA JUNTA'});
    else photoShot(g,t,scratchTex(),{t0:WT(7,2.45),t1:LE(7),zoom:.1,base:1.3,cx:W*.52,cy:H*.45,flashAt:WT(7,2.45),label:'EXP. 97/1114',sub:'FOTO 9 · CAJÓN 14, INTERIOR'})},
  call:(g,t)=>cam3Shot(g,t,t),
  watch:(g,t)=>cam3Shot(g,t,t,{zoom:lerp(1,1.5,ez(t,LT(9)+.9,LE(9))),at:[MONP.cx,MONP.y0+.2,MONP.z0]}),
  lights:(g,t)=>cam3Shot(g,t,t,{zoom:1.5,at:[MONP.cx,MONP.y0+.2,MONP.z0]}),
  opens:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1.35,1.15,ez(t,T_OPEN14,LE(11))),at:D14C}),
  crawl:(g,t)=>cam2Shot(g,t,t,{zoom:1.2,at:[-.4,.5,4.1]}),
  stand:(g,t)=>{const h=bodyState(t);cam2Shot(g,t,t,{zoom:lerp(1.2,2.0,ez(t,T_RISE+.6,WT(13,2.6))),at:h?vM(h.J.chest,[.5,1.1,3.5],.3):[.5,1.1,3.5]})},
  neck:(g,t)=>{const h=bodyState(t);cam2Shot(g,t,t,{zoom:lerp(2.0,2.5,ez(t,WT(14,.4),WT(14,2.0))),at:h?vM(h.J.head,h.J.shC,.35):[.6,1.5,3.7]})},
  hide:(g,t)=>cam3Shot(g,t,t),
  doc:(g,t)=>cam2Shot(g,t,t),
  thud:(g,t)=>{if(t>=T_THUD+.06&&t<T_JUMP)lostSignal(g,t);else cam2Shot(g,t,t)},
  morning:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1,1.25,ez(t,LT(18)+1.5,LE(18))),at:[-.4,.4,4.2]}),
  end:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1.25,2.7,ez(t,LT(19)+.1,LT(19)+3.2)),at:D15C})};
window.COVER_AT=LT(0)+5.05;   // portada: sale del 14 por encima del borde de la bandeja (gancho)
window.DATE=(L,t)=>SHOT&&SHOT.wt!=null?dvrStr(SHOT.wt):'';
// cortes dentro de una línea (al insertar una foto o un zoom): un tirón corto de la imagen
const CAMCUTS=[1,2,3,4,7,8,11,15,16,18].map(LT);   // cambios de cámara o de material
const CUTS=[WT(7,2.45),T_THUD+.06,T_JUMP,...CAMCUTS];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach((c,i)=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*(i<3?.8:.45))});return a};
// ================== SONIDO (cada efecto anclado a la acción que se ve) ==================
// WEV: sucesos del mundo en tiempo de grabación (wt). El gancho enseña otra vez el tramo del cajón 14 (líneas 11-12):
// los mismos sucesos se copian desplazados al gancho y se cortan en seco al cambiar de plano.
const WEV=[];const ev=(t,ty,o={})=>WEV.push([t,ty,o]);
// pasos: un golpe cada vez que el recorrido de la marcha (gait) cruza un múltiplo del paso, y uno al terminar
function stepsAlong(t0,t1,dfn,L,fn){let n0=Math.floor(Math.max(0,dfn(t0))/L+1e-6),last=-9,d1=Math.max(0,dfn(t1));
  for(let t=t0+.005;t<=t1;t+=.005){const n=Math.floor(Math.max(0,dfn(t))/L+1e-6);if(n!==n0){fn(t);last=t}n0=n}
  if(d1>.05){let te=t1;for(let t=t0;t<=t1;t+=.005)if(Math.max(0,dfn(t))>=d1-.01){te=t;break}if(te-last>.25)fn(te)}}
const PAN_D14=-.3,PAN_D15=-.08,PAN_DOOR=.6;
for(const i of [11,14,17])LINES[i].fx='';           // el impacto va en el golpe de verdad, no al empezar la frase
// ---- 1 · urgencias: el monitor en asistolia, luego latidos sueltos ----
snd(LT(1),'flatline',{end:T_BEAT-.02,gain:.07});
[T_BEAT,T_BEAT+1.35,T_BEAT+2.25,T_BEAT+2.95].forEach(t=>snd(t+.12,'ecgbeep'));
// ---- 2 · la camilla entra por la puerta batiente ----
ev(T_G0,'gurney',{end:T_G1,p0:.6,p1:-.25});ev(T_GUR-.15,'swingdoor',{hold:2.6,pan:PAN_DOOR,gain:.5});
stepsAlong(LT(2)-.2,LT(3)-.05,wt=>gurPath(wt).d-G_BACK,.56*ATTC.s,t=>ev(t,'step',{surf:'tile',gain:.8}));
ev(T_G1-.05,'thud',{soft:1});
// ---- 3 / 7 · fotos del expediente ----
snd(LT(3)+.02,'flashpop');snd(LT(7)+.02,'flashpop');snd(WT(7,2.45)+.02,'flashpop');snd(WT(7,2.45),'glitch');
// ---- 4 · mete la bandeja, cierra la puerta y baja la palanca ----
ev(T_PUSH,'trayroll',{end:T_PUSHE,stop:.5,pan:PAN_D14,gain:.42});
stepsAlong(T_PUSH,T_PUSHE,wt=>1.85-tray14(wt),.5,t=>ev(t,'step',{surf:'tile',gain:.75}));
ev(T_SHUT,'hinge',{dur:.5,gain:.16,pan:PAN_D14});
stepsAlong(T_SHUT,T_SHUT+.45,wt=>.46*ez(wt,T_SHUT,T_SHUT+.45),.45,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_SHUT+.59,'colddoor',{gain:.78,pan:PAN_D14});
stepsAlong(T_SHUT+.6,T_LATCH-.15,wt=>.38*ez(wt,T_SHUT+.6,T_LATCH-.15),.42,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_LATCH-.03,'lever',{gain:.5,pan:PAN_D14});
// ---- 5 · los golpes desde dentro ----
KNOCKS.forEach((t,i)=>ev(t,'steelknock',{gain:[.62,.7,.66,.8,.74,.78,.9][i],pan:PAN_D14}));
// ---- 6 · abre el 14, saca la bandeja, baja la sábana ----
ev(T_UNL,'lever',{gain:.45,pan:PAN_D14});ev(T_DOPEN,'colddoor',{open:1,gain:.55,pan:PAN_D14});ev(T_DOPEN+.03,'hinge',{dur:.85,gain:.2,pan:PAN_D14});
stepsAlong(T_DOPEN,T_DOPEN+.5,wt=>.41*ez(wt,T_DOPEN,T_DOPEN+.5),.42,t=>ev(t,'step',{surf:'tile',gain:.7}));
stepsAlong(T_DOPEN+.85,T_PULL,wt=>.53*ez(wt,T_DOPEN+.85,T_PULL),.45,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_PULL,'trayroll',{end:T_PULL+1.0,stop:.3,pan:PAN_D14,gain:.4});
stepsAlong(T_PULL,T_PULL+1.05,wt=>tray14(wt),.42,t=>ev(t,'step',{surf:'tile',gain:.7}));
ev(T_SHEET-.12,'cloth');ev(T_SHEET+.25,'cloth');
{const cx=D14.cx,SP=mkPath([[cx,4.01],[cx+.28,3.82],[cx+.52,3.74]]);stepsAlong(T_SHEET+.7,T_SHEET+1.6,wt=>SP.L*ez(wt,T_SHEET+.7,T_SHEET+1.6),.36,t=>ev(t,'step',{surf:'tile',gain:.6}))}
ev(WT(6,3.1),'sub',{end:WT(6,4.4)});                   // los ojos abiertos
// ---- 8 · el teléfono (la doctora, diminuta, al otro lado), cuelga y va a la silla ----
snd(LT(8),'fluo',{end:T_LOFF,gain:.035});
snd(LT(8)+.25,'phonevoice',{end:LT(8)+1.7,gain:.07,cut:LE(8)});snd(LT(8)+2.5,'phonevoice',{end:T_HANG-.35,gain:.07,cut:LE(8)});
snd(T_HANG+.4,'hangup',{gain:.45});
{const P=mkPath([[-1.18,1.22],[-.75,1.95],[-.42,2.16],[-.2,2.14]]);stepsAlong(T_WALK3,T_SIT,wt=>P.L*ez(wt,T_WALK3,T_SIT),.5,t=>snd(t,'step',{surf:'tile',gain:.6}))}
snd(T_SIT+.35,'chairroll');snd(T_SIT+.5,'chairsqueak');
// ---- 10 · se va la luz; las cámaras pasan a infrarrojos ----
snd(T_LOFF,'lightsoff',{gain:.75});snd(T_IRSW,'irclick',{gain:.35});snd(T_LOFF+.15,'cloth');
snd(T_IRSW+.6,'sub',{end:LE(10)+.05});
// ---- 11 · el 14 revienta desde dentro ----
ev(T_BANG,'steelknock',{big:1,gain:1.0,pan:PAN_D14});ev(T_BANG+.02,'hit');
ev(T_BANG+.42,'steelknock',{gain:.62,pan:PAN_D14});
ev(T_LATCH14,'latchbreak',{gain:.72,pan:PAN_D14});ev(T_LATCH14+.06,'handslap',{gain:.22,pan:PAN_D14});
ev(T_OPEN14,'hinge',{dur:1.3,gain:.32,bump:.42,pan:PAN_D14});
// ---- 12 · sale la bandeja, resbala, cae y se arrastra ----
ev(T_ROLL,'trayroll',{end:T_SLIDE,stop:.62,pan:PAN_D14,gain:.45});
ev(T_SLIDE,'skinslide',{end:T_DROP,gain:.45,pan:PAN_D14});
ev(T_DROP-.16,'handslap',{gain:.4,pan:-.35});ev(T_DROP-.1,'handslap',{gain:.36,pan:-.2});
ev(T_DROP,'bodydrop',{gain:1.0,pan:-.25});ev(T_DROP+.24,'thud',{soft:1});
{const n=6,dt=(T_CRAWLE-T_CRAWL)/n;for(let i=0;i<n;i++){const a=T_CRAWL+i*dt;ev(a+.02,'drag',{end:a+dt*.8,gain:.36,pan:lerp(-.25,.35,i/(n-1))})}
  PLANTS.forEach(pl=>{const u=pl.u-.43;for(let t=T_DROP;t<T_CRAWLE+.3;t+=.005)if(crawlU(t)>=u){if(t>T_DROP+.25)ev(t,'handslap',{gain:.42,pan:clamp(CPATH.at(pl.u)[0]*.35,-.5,.5)});break}})}
// ---- 13 · se levanta: rodillas, columna y las costillas rotas ----
ev(T_RISE+.1,'crepitus',{n:5,spread:.35,gain:.35,pan:.2});ev(WT(13,.6),'crepitus',{n:7,spread:.4,gain:.4,pan:.25});
ev(WT(13,1.0),'barefoot',{gain:.3,pan:.25});ev(WT(13,1.35),'barefoot',{gain:.3,pan:.3});
ev(T_UP-.35,'neckgrind',{end:T_UP+.1,dens:28,gain:.42,pan:.3});ev(T_UP,'crepitus',{n:10,spread:.25,gain:.5,pan:.3});
ev(T_UP+.3,'rattle',{end:T_UP+2.0,gain:.26,pan:.3});
[T_UP+.85,T_UP+1.45,T_UP+2.05].forEach(t=>ev(t,'crepitus',{n:4,spread:.2,gain:.32,pan:.3}));
ev(LT(14)+.62,'barefoot',{gain:.42,pan:.3});
// ---- 14 · gira la cabeza del todo; le cruje el cuello ----
ev(T_NK0,'neckgrind',{end:T_NK1+.03,dens:50,gain:.5,pan:.3});
ev(T_NK1+.1,'sub',{end:T_CRACK-.02});
ev(T_CRACK-.01,'bonesnap',{gain:1.0,pan:.3});ev(T_CRACK,'neckgrind',{end:T_CRACK+.2,dens:140,gain:.5,pan:.3});ev(T_CRACK,'hit');
ev(T_CRACK+.55,'rattle',{end:LE(14)-.1,gain:.2,pan:.3});
// ---- 15 · apaga el monitor y se esconde ----
snd(T_MOFF,'crtoff');snd(T_HIDE0+.02,'chairroll');snd(T_HIDE0+.15,'cloth');snd(T_HIDE0+.95,'thud',{soft:1,cut:LE(15)});snd(T_HIDE0+1.2,'cloth');
snd(T_HIDE0+1.6,'thud',{soft:1,cut:LE(15)});
snd(T_HIDE0+1.1,'hidebreath',{end:LE(15),gain:.26,cut:LE(15)});snd(T_HIDE0+.5,'heart',{end:LE(15),bpm0:112,bpm1:132,cut:LE(15)});
// ---- 16 · el ascensor; la doctora baja con la linterna ----
ev(T_DING,'liftding',{gain:.32,pan:.65});
ev(T_DOC-.35,'swingdoor',{hold:.9,pan:PAN_DOOR,gain:.42});
stepsAlong(T_DOC-.6,Math.min(T_THUD,T_DOC-.6+DPATH.L/1.12),wt=>(wt-(T_DOC-.6))*1.12,.52*DOCC.s,t=>ev(t,'step',{surf:'heel',gain:.85}));
ev(WT(16,2.9),'rattle',{end:LE(16)+.2,gain:.15,pan:.15});
// ---- 17 · el golpe seco, la señal se va; un cajón cerrándose ----
ev(T_GRAB+.1,'barefoot',{gain:.55,pan:.1});ev(T_GRAB+.24,'barefoot',{gain:.6,pan:.05});ev(T_GRAB+.12,'gasp',{gain:.42,pan:0});
ev(T_THUD,'bodydrop',{gain:.95,pan:.05});ev(T_THUD,'hit');ev(T_THUD+.06,'flashdrop',{gain:.5,pan:0});
snd(T_THUD+.06,'glitch');snd(T_THUD+.06,'nosignal',{end:T_JUMP});snd(T_JUMP,'glitch');
ev(T_THUD+.3,'trayroll',{end:T_JUMP-.12,stop:.4,pan:PAN_D15,gain:.22});   // detrás de la estática: la bandeja del 15 entrando
ev(T_JUMP+.02,'hinge',{dur:T_CLOSE15-T_JUMP,gain:.2,pan:PAN_D15});
ev(T_CLOSE15,'colddoor',{gain:.85,pan:PAN_D15});ev(T_CLOSE15+.12,'lever',{gain:.18,pan:PAN_D15});
stepsAlong(T_WALK,LT(18)-.05,wt=>(wt-T_WALK)*1.35,.6*CORPSE.s,t=>ev(t,'barefoot',{gain:.45,pan:.3,cut:LT(18)}));
ev(T_EXIT,'swingdoor',{hold:.7,pan:PAN_DOOR,gain:.42,cut:LT(18)});
// ---- 18 · las siete: la luz, el turno de mañana al fondo ----
snd(LT(18)+.8,'chatter',{end:LE(18)-.3});
// ---- 19 · desde dentro del 15 ----
snd(LT(19)+.4,'nailscratch',{end:DUR-.1,gain:.46,pan:PAN_D15});
K15.forEach((t,i)=>snd(t,'steelknock',{gain:.38+.1*i,pan:PAN_D15}));
// ---- cambios de cámara: un tirón de estática; los más duros, con golpe grave ----
CAMCUTS.forEach(t=>snd(t-.02,'glitch'));[LT(2),LT(11),LT(15),LT(18)].forEach(t=>snd(t,'hit2'));
// ---- ambientes por plano ----
const ZN=[[0,LE(0),'morgdark'],[LT(1),LE(1),'er'],[LT(2),LE(2),'morgue'],[LT(3),LE(3),'tape'],[LT(4),LE(6),'morgue'],[LT(7),LE(7),'tape'],
  [LT(8),T_LOFF,'office'],[T_LOFF,LE(10),'odark'],[LT(11),LE(14),'morgdark'],[LT(15),LE(15),'odark'],[LT(16),LE(17),'morgdark'],[LT(18),DUR,'morgue']];
ZN.forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---- el mundo a su hora y, además, en el gancho ----
{const off=hookWT(LT(0))-LT(0),h0=hookWT(LT(0)),h1=hookWT(LE(0));
  WEV.forEach(([t,ty,o])=>{SNDS.push([t,ty,o]);if(t>=h0&&t<h1){const q=Object.assign({},o,{cut:LE(0)});if(q.end!=null)q.end=Math.min(q.end-off,LE(0));SNDS.push([t-off,ty,q])}})}
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
