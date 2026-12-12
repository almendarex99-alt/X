// S3 · "EL JUEGO DEL ASCENSOR" — short vertical de terror (versión original del canal de la leyenda).
// Cada objeto cuenta: los botones, el indicador de planta, el reflejo de las puertas, los zapatos rojos, la cámara de seguridad.
// Cada acción tiene su sonido: pitidos, campanas, puertas, motor, tacones, susurro.
window.CINE=1;window.GRADE='rgba(120,255,160,.03)';window.COVER_TEXT=['EL JUEGO DEL','*ASCENSOR*'];window.NOZOOM_ALL=1;window.SUBS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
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
  const arms=[0,1].map(j=>{const sp=[sh[0]+(j?-.04:.02)*s,sh[1]-.03*s],wr=toL(handW(st,st.hands[j])),el=ikJ(sp,wr,LNA.ua*s,LNA.fa*s,(a,b)=>(a[1]-a[0]*.6)<(b[1]-b[0]*.6)?a:b);return {sp,el,wr}});
  const Lm=(pts,w,c0,c1,c2)=>limb(c,pts.map(p=>Lp(p[0],p[1])),w.map(v=>v*sc*s),c0,c1,c2);
  const shoe=(an,dk)=>{const a=Lp(an[0]-.06*s,an[1]-.06*s),b=Lp(an[0]+.17*s,an[1]-.06*s),tp=Lp(an[0]+.12*s,an[1]+.01*s),bk=Lp(an[0]-.06*s,an[1]+.03*s);c.fillStyle=rgbm(cfg.shoe,dk);c.beginPath();c.moveTo(bk[0],bk[1]);c.lineTo(tp[0],tp[1]);c.quadraticCurveTo(b[0],tp[1],b[0],b[1]);c.lineTo(a[0],a[1]);c.closePath();c.fill();c.fillStyle='#202020';c.fillRect(Math.min(a[0],b[0]),a[1]-sc*.02*s,Math.abs(b[0]-a[0]),sc*.022*s)};
  const leg=(l,dk)=>{Lm([l.hp,l.kn,l.an],[.15,.11,.085],rgbm(cfg.pants,dk*.5),rgbm(cfg.pants,dk*1.05),rgbm(cfg.pants,dk*.45));shoe(l.an,dk)};
  const arm=(a,dk,j)=>{Lm([a.sp,a.el,a.wr],[.105,.085,.07],rgbm(cfg.top,dk*.55),rgbm(cfg.top,dk*1.1),rgbm(cfg.top,dk*.5));const h=Lp(a.wr[0],a.wr[1]),e=Lp(a.el[0],a.el[1]),an=Math.atan2(h[1]-e[1],h[0]-e[0]);if(!cfg.dress){c.save();c.translate(h[0],h[1]);c.rotate(an);c.fillStyle=rgbm(cfg.top,dk*.5);c.fillRect(-sc*.05*s,-sc*.04*s,sc*.035*s,sc*.08*s);c.restore()}c.save();c.translate(h[0],h[1]);c.rotate(an);c.fillStyle=rgbm(cfg.skin,dk*.95);c.beginPath();c.ellipse(sc*.045*s,0,sc*.055*s,sc*.038*s,0,0,7);c.fill();
    if(j===(cfg.itemHand??1)&&st.item==='phone'){c.fillStyle='#111';c.fillRect(sc*.03*s,-sc*.06*s,sc*.05*s,sc*.1*s);if(st.phoneOn){c.fillStyle='rgba(150,210,255,.9)';c.fillRect(sc*.035*s,-sc*.055*s,sc*.04*s,sc*.085*s)}}c.restore()};
  arm(arms[1],.65,1);leg(legs[1],.7);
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
  c.restore();arm(arms[0],1,0);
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
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);
// ================== ESTADO DEL ASCENSOR ==================
const PRESS2=[LT(2)+2.1,LT(2)+2.58,LT(2)+3.12,LT(2)+3.78,LT(2)+4.33],SEQ=[4,2,6,2,10];
const MONT=[[LT(3)+.0,4],[LT(3)+.85,2],[LT(3)+1.7,6],[LT(3)+2.55,2],[LT(3)+3.4,10]];
const UPT=[LT(8)+0,LT(8)+.65,LT(8)+1.29,LT(8)+1.84,LT(8)+2.41];
const PRESS10=[LT(10)+1.9,LT(10)+2.25,LT(10)+2.6,LT(10)+2.95,LT(10)+3.25];
function floorAt(t){if(t<LT(2)+4.4)return 1;if(t<LT(3))return 1;for(let i=MONT.length-1;i>=0;i--)if(t>=MONT[i][0]&&t<LT(4))return MONT[i][1];
  if(t<LT(4)+1.6)return 10;if(t<LT(5)){const k=(t-LT(4)-1.6)/(LT(5)-LT(4)-1.6);return 10-Math.min(4,Math.floor(k*5))}
  if(t<UPT[0]-.01){return t<LT(7)+1.5?5:6}for(let i=UPT.length-1;i>=0;i--)if(t>=UPT[i]&&t<LT(13)+1.9)return 6+i;
  if(t<LT(13)+3.5){const k=(t-LT(13)-1.9)/1.6;return Math.max(1,10-Math.floor(k*10))}return 1}
function dirAt(t){if(t>LT(4)+1.6&&t<LT(5))return -1;if(t>LT(7)+1.5&&t<LT(9)-.3)return 1;if(t>LT(13)+1.9&&t<LT(13)+3.6)return -1;return 0}
const DOORS=[[LT(1)+2.8,LT(2)+.2],...MONT.map(([m])=>[m+.05,m+.3]),[LT(5)+.15,LT(6)+.05],[LT(9)+.05,LT(10)+.6],[LT(13)+4.05,99]];
function doorsAt(t){for(const [a,b] of DOORS){if(t>=a-.01&&t<b+.6){const o=clamp((t-a)/.55),c=clamp((t-b)/.55);return ease(o)*(1-ease(c))}}return 0}
function pressedAt(t){const L=[];PRESS2.forEach((p,i)=>{if(t>=p&&t<LT(3))L.push(SEQ[i])});if(t>=LT(4)+1.3&&t<LT(5))L.push(5);if(t>=LT(7)+.25&&t<LT(9))L.push(1);PRESS10.forEach((p,i)=>{if(t>=p&&t<LT(11))L.push(SEQ[i])});if(t>=LT(13)+1.1&&t<LT(13)+3.6)L.push(1);return L}
function lightFlick(t){let v=1;UPT.forEach(u=>{const d=t-u;if(d>0&&d<.18)v=Math.min(v,hash(Math.floor(t*40))>.5?.35:1)});if(t>LT(12)-.2&&t<LT(12)+.9)v=Math.min(v,hash(Math.floor(t*14))>.55?.25:1);if(t>LT(9)&&t<LT(10)+.6)v*=.85;return v}

// ================== ASCENSOR 3D ==================
// cabina x 0..1.7, z 0..1.6, alto 2.4 (sin pared delantera: vista de corte). Puertas en la pared x=0 (z .3..1.3). Panel en el fondo (z=1.6).
const STEEL=(x,w,h,tone=1)=>{const g2=x.createLinearGradient(0,0,w,0);g2.addColorStop(0,rgbm([150,154,160],tone));g2.addColorStop(.5,rgbm([196,200,206],tone));g2.addColorStop(1,rgbm([130,134,140],tone));x.fillStyle=g2;x.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){x.fillStyle=`rgba(${hash(i)>.5?255:0},${hash(i)>.5?255:0},${hash(i)>.5?255:0},${.03+hash(i*3)*.04})`;x.fillRect(i,0,1,h)}};
function elevSet(g,t,cam,o={}){if(!o.noClear){g.fillStyle='#000';g.fillRect(0,0,W,H)}const Q=[],QF=[];const fl=o.floor??floorAt(t),dop=o.doors??doorsAt(t),lf=o.light??lightFlick(t),red=fl===10&&!o.cctv&&t>LT(9)-.3&&t<LT(13);
  const env={lights:[{x:.85,y:2.3,z:.8,i:1.5*lf,on:1}],amb:o.cctv?.25:.05,fall:.5,tint:red?[1.15,.85,.85]:[.98,1,.98],max:1.6};
  if(dop>.05)env.lights.push({x:-1.5,y:2.0,z:.8,i:red?1.6:.5,on:1});
  // suelo, techo con plafón, paredes
  quadW(Q,[[0,0,1.6],[1.7,0,1.6],[1.7,0,0],[0,0,0]],[46,46,50],{f:(g,K,it)=>{if(it.d>6)return;g.fillStyle='rgba(0,0,0,.25)';for(let x=.1;x<1.7;x+=.2)for(let z=.1;z<1.6;z+=.2){const p=K.P(x,.002,z);if(p){g.beginPath();g.arc(p[0],p[1],Math.max(1,K.F*.012/p[2]),0,7);g.fill()}}}});
  quadW(Q,[[0,2.4,0],[1.7,2.4,0],[1.7,2.4,1.6],[0,2.4,1.6]],[40,40,44]);const LP=[[.35,2.39,.35],[1.35,2.39,.35],[1.35,2.39,1.25],[.35,2.39,1.25]];quadW(Q,LP,[255,250,235].map(v=>v*.9*lf),{e:1,bias:.1});
  const RW=[[1.7,2.4,0],[1.7,2.4,1.6],[1.7,0,0],[1.7,0,1.6]];Q.push({p:[RW[0],RW[1],RW[3],RW[2]],c:[0,0,0],a:0,bias:-.2,f:(g,K,it)=>texQuad(g,K,RW,320,480,x=>{STEEL(x,320,480);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,300,320,4)},{L:clamp(it.L*1.2+.1,0,1),fk:0,fc:[0,0,0]})});
  const BW=[[0,2.4,1.6],[1.7,2.4,1.6],[0,0,1.6],[1.7,0,1.6]];Q.push({p:[BW[0],BW[1],BW[3],BW[2]],c:[0,0,0],a:0,bias:-.2,f:(g,K,it)=>texQuad(g,K,BW,340,480,x=>{STEEL(x,340,480);
      // espejo en la mitad de arriba
      const mg=x.createLinearGradient(0,40,0,250);mg.addColorStop(0,'#5a6068');mg.addColorStop(.5,'#2a2e34');mg.addColorStop(1,'#4a5058');x.fillStyle=mg;x.fillRect(120,40,200,220);x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.moveTo(140,40);x.lineTo(200,40);x.lineTo(150,260);x.lineTo(120,260);x.fill();
      // panel de botones
      x.fillStyle='#9a9ea6';x.fillRect(26,150,72,150);x.strokeStyle='#5a5e66';x.lineWidth=2;x.strokeRect(26,150,72,150);const pr=pressedAt(t);for(let i=0;i<10;i++){const n=10-i,cx=46+(i%2)*32,cy=166+Math.floor(i/2)*24;const on=pr.includes(n)&&!o.cctv;x.fillStyle=on?'#ffb030':'#c8ccd2';x.beginPath();x.arc(cx,cy,8,0,7);x.fill()}
      x.fillStyle='#c8141e';x.beginPath();x.arc(62,292,7,0,7);x.fill()},{L:clamp(it.L*1.2+.1,0,1),fk:0,fc:[0,0,0]})});
  // pared de las puertas: acero alrededor del hueco, indicador de planta encima
  [[0,.3,0,2.4],[1.3,1.6,0,2.4],[.3,1.3,2.08,2.4]].forEach(([z0,z1,y0,y1])=>{const P=[[0,y1,z1],[0,y1,z0],[0,y0,z1],[0,y0,z0]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.05,f:(g,K,it)=>texQuad(g,K,P,120,240,x=>STEEL(x,120,240,.92),{L:clamp(it.L*1.2+.1,0,1),fk:0,fc:[0,0,0]})})});
  const DP=[[.01,2.33,1.0],[.01,2.33,.6],[.01,2.13,1.0],[.01,2.13,.6]];Q.push({p:[DP[0],DP[1],DP[3],DP[2]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>texQuad(g,K,DP,160,80,x=>{x.fillStyle='#0c0606';x.fillRect(0,0,160,80);x.fillStyle=o.cctv?'#bbb':'#ff2a1a';x.font='700 54px VT';x.textAlign='center';x.fillText(String(o.cctv?1:fl),96,60);const d=o.cctv?0:dirAt(t);if(d){x.beginPath();if(d>0){x.moveTo(30,52);x.lineTo(44,26);x.lineTo(58,52)}else{x.moveTo(30,28);x.lineTo(44,54);x.lineTo(58,28)}x.fill()}},false)});
  // hojas de la puerta (se deslizan dentro de la pared)
  [[.3,.8,-1],[.8,1.3,1]].forEach(([a,b,d])=>{const sh=d*dop*.5,P=[[-.02,2.08,b+sh],[-.02,2.08,a+sh],[-.02,0,b+sh],[-.02,0,a+sh]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:-.05,f:(g,K,it)=>texQuad(g,K,P,120,420,x=>{STEEL(x,120,420,1.05);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(d>0?0:116,0,4,420)},{L:clamp(it.L*1.2+.12,0,1),fk:0,fc:[0,0,0]})})});
  if(o.cctv){const FW=[[0,2.4,0],[1.7,2.4,0],[0,0,0],[1.7,0,0]];Q.push({p:[FW[0],FW[1],FW[3],FW[2]],c:[0,0,0],a:0,bias:-.2,f:(g,K,it)=>texQuad(g,K,FW,340,480,x=>STEEL(x,340,480),{L:clamp(it.L*1.2+.1,0,1),fk:0,fc:[0,0,0]})})}
  // pasamanos y cámara de seguridad (cúpula con piloto rojo)
  lineItem(Q,[[1.66,.92,.15],[1.66,.92,.8],[1.66,.92,1.45]],[200,204,210],.035,{bias:.15});const dc=[.12,2.34,.1];quadW(Q,[dc,dc,dc],[0,0,0],{a:0,bias:.3,f:(g,K)=>{const p=K.P(...dc);if(!p)return;const sc=K.F/p[2];g.fillStyle='#16161a';g.beginPath();g.arc(p[0],p[1],sc*.07,Math.PI,0);g.fill();g.fillStyle=Math.floor(t*1.5)%2?'#ff2020':'#401010';g.beginPath();g.arc(p[0]+sc*.03,p[1]-sc*.02,Math.max(1.5,sc*.008),0,7);g.fill()}});
  // rellano de la planta (al otro lado de las puertas)
  if(dop>.02&&!o.noOutside){const rc=red?[150,30,30]:[54,56,62];quadW(Q,[[-2.4,0,2.6],[0,0,2.6],[0,0,-1.0],[-2.4,0,-1.0]],red?[90,20,20]:[60,58,56],{bias:-1});quadW(Q,[[-2.4,2.6,-1],[0,2.6,-1],[0,2.6,2.6],[-2.4,2.6,2.6]],[20,20,22],{bias:-1});
    quadW(Q,[[-2.4,0,-1],[-2.4,2.6,-1],[0,2.6,-1],[0,0,-1]],rc,{bias:-1});quadW(Q,[[0,0,2.6],[0,2.6,2.6],[-2.4,2.6,2.6],[-2.4,0,2.6]],rc,{bias:-1});
    if(fl===10){[[-1,.3],[1.3,2.6]].forEach(([a,b])=>quadW(Q,[[-2.4,0,b],[-2.4,2.6,b],[-2.4,2.6,a],[-2.4,0,a]],rc,{bias:-1}));quadW(Q,[[-2.4,2.1,1.3],[-2.4,2.6,1.3],[-2.4,2.6,.3],[-2.4,2.1,.3]],rc,{bias:-1});
      for(let x=-16;x<-2.4;x+=2){quadW(Q,[[x,0,1.3],[x+2,0,1.3],[x+2,0,.3],[x,0,.3]],[80,16,16],{bias:-1.2});quadW(Q,[[x,0,.3],[x,2.2,.3],[x+2,2.2,.3],[x+2,0,.3]],[110,24,24],{bias:-1.2});quadW(Q,[[x+2,0,1.3],[x+2,2.2,1.3],[x,2.2,1.3],[x,0,1.3]],[110,24,24],{bias:-1.2});quadW(Q,[[x,2.2,.3],[x+2,2.2,.3],[x+2,2.2,1.3],[x,2.2,1.3]],[30,8,8],{bias:-1.2})}
      const cr=[-15.9,1.3,.8];Q.push({p:[cr,cr,cr],c:[0,0,0],a:0,bias:2,f:(g,K)=>{const p=K.P(...cr);if(!p)return;const on=t>LT(9)+3.0?(.85+.15*Math.sin(t*20)):0;if(on<=0)return;const sc=K.F/p[2];g.save();g.globalCompositeOperation='lighter';glowAt(g,p[0],p[1],sc*1.6,[255,30,30],.8*on);g.fillStyle=`rgba(255,60,50,${on})`;g.fillRect(p[0]-sc*.06,p[1]-sc*.3,sc*.12,sc*.6);g.fillRect(p[0]-sc*.22,p[1]-sc*.14,sc*.44,sc*.12);g.restore()}})}
    else{const NP=[[-2.39,2.0,1.4],[-2.39,2.0,.2],[-2.39,.6,1.4],[-2.39,.6,.2]];Q.push({p:[NP[0],NP[1],NP[3],NP[2]],c:[0,0,0],a:0,bias:-.5,f:(g,K,it)=>texQuad(g,K,NP,240,280,x=>{x.fillStyle='rgba(0,0,0,0)';x.clearRect(0,0,240,280);x.fillStyle=`rgba(230,226,214,${.85})`;x.font='800 230px Anton';x.textAlign='center';x.fillText(String(fl),120,240)},{L:clamp(it.L*1.5+.05,0,1),fk:0,fc:[0,0,0]})})}}
  if(o.extra)o.extra(Q,env,QF);
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env,QF}}

// ================== VESTÍBULO (planta baja, de noche) ==================
function lobbyExtra(t){return (Q,env)=>{env.lights.push({x:-3.5,y:2.6,z:.5,i:.5,on:1});env.lights.push({x:-5.5,y:2.2,z:2.4,i:.4,on:1});
  quadW(Q,[[-7,0,2.6],[-.01,0,2.6],[-.01,0,-3],[-7,0,-3]],[70,72,78],{bias:-1,f:(g,K,it)=>{if(it.d>12)return;g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;for(let x=-7;x<0;x+=.6){const a=K.P(x,0,-3),b=K.P(x,0,2.6);if(a&&b){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  quadW(Q,[[-7,3,-3],[-.01,3,-3],[-.01,3,2.6],[-7,3,2.6]],[24,24,28],{bias:-1});quadW(Q,[[-7,0,2.6],[-7,3,2.6],[-.01,3,2.6],[-.01,0,2.6]],[86,84,80],{bias:-1});
  [[-3,.3,0,3],[1.3,2.6,0,3],[.3,1.3,2.08,3]].forEach(([z0,z1,y0,y1])=>quadW(Q,[[-.01,y0,z0],[-.01,y1,z0],[-.01,y1,z1],[-.01,y0,z1]],[120,116,110],{bias:.3}));
  // botón de llamada, recepción, cartel de salida verde, planta
  const cb=[-.02,1.1,.05];Q.push({p:[cb,cb,cb],c:[0,0,0],a:0,bias:.5,f:(g,K)=>{const p=K.P(...cb);if(!p)return;const sc=K.F/p[2];g.fillStyle='#b8bcc2';g.fillRect(p[0]-sc*.04,p[1]-sc*.07,sc*.08,sc*.14);const on=t>LT(1)+1.65&&t<LT(1)+2.8;g.fillStyle=on?'#ffb030':'#d8dce2';g.beginPath();g.arc(p[0],p[1],sc*.018,0,7);g.fill();if(on){g.save();g.globalCompositeOperation='lighter';glowAt(g,p[0],p[1],sc*.15,[255,170,60],.6);g.restore()}}});
  cube(Q,S0,-5.6,-3.6,0,1.05,1.6,2.3,[70,54,40],{bias:-.5});cube(Q,S0,-5.7,-3.5,1.05,1.12,1.55,2.35,[40,36,34],{bias:-.5});
  const ex=[-6.99,2.55,1.2];Q.push({p:[ex,ex,ex],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{const p=K.P(...ex);if(!p)return;const sc=K.F/p[2];g.fillStyle='#1aff6a';g.fillRect(p[0]-sc*.25,p[1]-sc*.08,sc*.5,sc*.16);g.fillStyle='#fff';g.font=`700 ${sc*.09|0}px Inter`;g.textAlign='center';g.fillText('SALIDA',p[0],p[1]+sc*.03);g.save();g.globalCompositeOperation='lighter';glowAt(g,p[0],p[1],sc*1.2,[40,255,120],.35);g.restore()}});
  cube(Q,S0,-1.6,-1.2,0,.4,2.0,2.4,[60,50,44],{bias:-.4});lineItem(Q,[[-1.4,.4,2.2],[-1.35,1.0,2.15],[-1.5,1.4,2.2]],[40,90,50],.25,{bias:-.3})}}

// ================== PRIMEROS PLANOS 2D ==================
function steelBg(g,x0,y0,w,h,tone=1){const g2=g.createLinearGradient(x0,0,x0+w,0);g2.addColorStop(0,rgbm([120,124,130],tone));g2.addColorStop(.5,rgbm([176,180,186],tone));g2.addColorStop(1,rgbm([104,108,114],tone));g.fillStyle=g2;g.fillRect(x0,y0,w,h);
  for(let i=0;i<w;i+=3){g.fillStyle=`rgba(${hash(i)>.5?255:0},${hash(i)>.5?255:0},${hash(i)>.5?255:0},${.025+hash(i*3)*.04})`;g.fillRect(x0+i,y0,2,h)}}
const btnPos=n=>[(10-n)%2?.39:.23,1.57-Math.floor((10-n)/2)*.12,1.59];
function panelInsert(g,t,ks){const lf=lightFlick(t);steelBg(g,0,0,W,H,.8*lf+.2);const pr=pressedAt(t);g.save();g.translate(W/2,H*.47);
  g.fillStyle='rgba(0,0,0,.35)';rr(g,-330,-620,660,1240,40);g.fill();steelBg(g,-320,-610,640,1220,1.05*lf);g.strokeStyle='#5a5e66';g.lineWidth=6;rr(g,-320,-610,640,1220,30);g.stroke();
  for(let i=0;i<10;i++){const n=10-i,cx=(i%2?120:-120),cy=-470+Math.floor(i/2)*210;const on=pr.includes(n);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(cx+6,cy+8,78,0,7);g.fill();
    const bg2=g.createRadialGradient(cx-20,cy-20,10,cx,cy,80);bg2.addColorStop(0,'#eef0f4');bg2.addColorStop(1,'#8a8e96');g.fillStyle=bg2;g.beginPath();g.arc(cx,cy,74,0,7);g.fill();g.strokeStyle=on?'#ffb030':'#6a6e76';g.lineWidth=on?10:4;g.beginPath();g.arc(cx,cy,74,0,7);g.stroke();
    if(on){g.save();g.globalCompositeOperation='lighter';glowAt(g,cx,cy,150,[255,170,60],.55);g.restore()}g.fillStyle='#2a2c30';g.font='700 70px Inter';g.textAlign='center';g.fillText(String(n),cx,cy+25);for(let q=0;q<3;q++){g.fillStyle='#4a4e56';g.beginPath();g.arc(cx+95,cy-20+q*18,5,0,7);g.fill()}}
  g.fillStyle='#c8141e';g.beginPath();g.arc(0,560,60,0,7);g.fill();g.fillStyle='#fff';g.font='700 40px Inter';g.fillText('🔔',0,575);
  // el dedo que pulsa (sigue a la última pulsación)
  const all=[...PRESS2.map((p,i)=>[p,SEQ[i]]),[LT(4)+1.3,5],[LT(7)+.25,1],...PRESS10.map((p,i)=>[p,SEQ[i]]),[LT(13)+1.1,1]];let cur=null;all.forEach(a=>{if(t>=a[0]-.35&&t<a[0]+.35)cur=a});
  if(cur){const n=cur[1],i=10-n,cx=(i%2?120:-120),cy=-470+Math.floor(i/2)*210,k=t-cur[0],push=k<0?clamp(1+k/.35):clamp(1-k/.35);g.save();g.translate(cx+40+(1-push)*260,cy+30+(1-push)*200);g.rotate(-.5);
    const fg=g.createLinearGradient(-60,0,60,0);fg.addColorStop(0,'#9a6a54');fg.addColorStop(.5,'#e0b296');fg.addColorStop(1,'#9a6a54');g.fillStyle=fg;rr(g,-55,-40,110,520,55);g.fill();g.fillStyle='#ecc8b4';g.beginPath();g.ellipse(0,-6,36,44,0,0,7);g.fill();g.fillStyle='#1c1e24';g.fillRect(-120,380,260,500);g.restore()}
  g.restore();noise(g,.05,t)}
function displayInsert(g,t,ks){const lf=lightFlick(t);steelBg(g,0,0,W,H,.55*lf+.15);g.save();g.translate(W/2,H*.44);g.fillStyle='#050202';rr(g,-420,-260,840,520,30);g.fill();g.strokeStyle='#3a3c40';g.lineWidth=14;rr(g,-420,-260,840,520,30);g.stroke();
  const fl=floorAt(t),d=dirAt(t);g.fillStyle='#ff2a1a';g.shadowColor='#ff2a1a';g.shadowBlur=40;g.font='420px VT';g.textAlign='center';g.fillText(String(fl),110,150);if(d){g.beginPath();if(d>0){g.moveTo(-330,90);g.lineTo(-250,-80);g.lineTo(-170,90)}else{g.moveTo(-330,-80);g.lineTo(-250,90);g.lineTo(-170,-80)}g.fill()}g.shadowBlur=0;
  g.fillStyle='rgba(255,60,40,.06)';for(let y=-250;y<250;y+=8)g.fillRect(-410,y,820,3);g.restore();const lg=g.createRadialGradient(W/2,H*.44,100,W/2,H*.44,900);lg.addColorStop(0,'rgba(255,40,20,.12)');lg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=lg;g.fillRect(0,0,W,H);noise(g,.05,t)}
// reflejo en las puertas de acero: él, borroso, y detrás los zapatos rojos
function reflInsert(g,t,ks,o={}){const lf=lightFlick(t);steelBg(g,0,0,W,H,.75*lf+.2);const ty=o.tilt??ease(clamp((ks-.7)/1.6));g.save();g.translate(0,-ty*1150);
  g.fillStyle='rgba(0,0,0,.45)';g.fillRect(W/2-5,0,10,H*2);
  g.save();g.filter='blur(14px)';g.globalAlpha=.55;g.fillStyle='#1c1e26';g.beginPath();g.ellipse(W*.38,H*.42,120,150,0,0,7);g.fill();g.beginPath();g.moveTo(W*.38-260,H*.62);g.quadraticCurveTo(W*.38-240,H*.5,W*.38,H*.52);g.quadraticCurveTo(W*.38+240,H*.5,W*.38+250,H*.62);g.lineTo(W*.38+230,H*1.6);g.lineTo(W*.38-240,H*1.6);g.fill();
  g.fillStyle='#08080a';g.beginPath();g.ellipse(W*.74,H*.5,80,105,0,0,7);g.fill();g.fillRect(W*.74-90,H*.55,180,H*.42);g.restore();
  // piernas con medias negras y los zapatos rojos, nítidos abajo
  g.save();g.filter='blur(3px)';g.globalAlpha=.85;g.fillStyle='#101012';g.fillRect(W*.74-60,H*.95,34,H*.45);g.fillRect(W*.74+18,H*.95,34,H*.45);g.restore();
  [[W*.74-46,H*1.4],[W*.74+38,H*1.4]].forEach(([x,y])=>{g.save();g.translate(x,y);const sg=g.createLinearGradient(-40,-30,40,30);sg.addColorStop(0,'#ff3a40');sg.addColorStop(1,'#7a0a12');g.fillStyle=sg;g.beginPath();g.moveTo(-26,-40);g.quadraticCurveTo(-30,0,-46,26);g.lineTo(48,30);g.quadraticCurveTo(30,4,22,-40);g.closePath();g.fill();g.fillStyle='#5a0810';g.fillRect(18,0,8,40);g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(-10,-6,10,26,.3,0,7);g.fill();g.restore()});
  g.restore();for(let i=0;i<16;i++){g.fillStyle=`rgba(255,255,255,${.03+hash(i)*.04})`;g.fillRect(hash(i*7)*W,0,2+hash(i)*6,H)}
  if(o.five){g.fillStyle='#120606';g.fillRect(W/2-150,40,300,180);g.fillStyle='#ff2a1a';g.shadowColor='#ff2a1a';g.shadowBlur=30;g.font='190px VT';g.textAlign='center';g.fillText('5',W/2,190);g.shadowBlur=0}noise(g,.06,t)}

// ================== PERSONAJES ==================
const HEc=Object.assign({},NARR,{top:[44,48,62],surf:'tile'});
const WOMc={s:.98,top:[18,16,20],pants:[22,20,24],shoe:[175,18,28],skin:[214,208,204],hair:'#060606',longHair:1,hairFace:1,dress:1,headK:1.0,surf:'heel'};
const CE={x:.85,y:1.55,z:-1.75,yaw:0,pitch:-.08,F:960},CW={x:1.1,y:1.62,z:-.55,yaw:.05,pitch:-.06,F:1150},CLB={x:-2.6,y:1.6,z:-3.6,yaw:.42,pitch:-.08,F:900},COS={x:1.5,y:1.62,z:.8,yaw:-Math.PI/2,pitch:-.03,F:950};
function pressKfs(times,nums,cam){const k=[];times.forEach((p,i)=>{const b=btnPos(nums[i]);k.push({t:p-.2,dur:.18,set:{hands:[touch(cam,b,.75),null]}});k.push({t:p+.05,dur:.15,set:{hands:[touch(cam,[b[0]+.05,b[1]-.02,1.5],.75),null]}})});k.push({t:times[times.length-1]+.35,dur:.35,set:{hands:[L0(.05,.86),null]}});return k}
const HE=mkChar(HEc,{x:.95,z:.75,hy:.93,f:-1,lean:.02,head:1,tilt:.05,feet:[[.9,.08],[1.02,.08]],hands:[L0(.05,.86),L0(.05,.86)],item:null,hs:'none',light:0},[
  ...pressKfs(PRESS2,SEQ,CE),...pressKfs([LT(4)+1.3],[5],CE),...pressKfs([LT(7)+.25],[1],CE),...pressKfs(PRESS10,SEQ,CE),...pressKfs([LT(13)+1.1],[1],CE),
  {t:LT(5)+1.0,dur:.4,set:{tilt:.25,scared:1}},{t:LT(11)+.3,dur:.6,set:{tilt:.35,lean:-.04}},{t:LT(12)+.1,dur:.25,set:{tilt:.45,blink:1}},{t:LT(13)+.2,dur:.4,set:{tilt:.2}}]);
const WOM=mkChar(WOMc,{x:1.42,z:1.15,hy:.9,f:-1,lean:.05,head:1,tilt:.7,feet:[[1.36,.08],[1.48,.08]],hands:[L0(.0,.82),L0(-.02,.84)],item:null,hs:'none',light:0},[
  {t:LT(11)+.2,dur:1.6,set:{lean:.38,x:1.33,tilt:.55}},{t:LT(13)+.3,dur:1.0,set:{lean:.05,x:1.42,tilt:.7}}]);
// vestíbulo: llega, pulsa el botón de llamada y entra
const HL3=mkChar(HEc,{x:-4.6,z:.8,hy:.93,f:1,lean:.03,head:1,tilt:.05,feet:[[-4.55,.08],[-4.7,.08]],hands:[L0(.05,.86),L0(.05,.86)],item:null,hs:'none',light:0},[
  {t:LT(1)-.2,walk:{to:-.6,v:1.25,surf:'tile'}},{t:LT(1)+1.4,dur:.3,set:{hands:[touch(CLB,[-.02,1.1,.05],.8),null]},snd:[[.28,'btn']]},{t:LT(1)+1.9,dur:.3,set:{hands:[L0(.05,.86),null]}}]);
// cámara de seguridad: la cabina desde la cúpula, sin moverse, y ella en la esquina desde el principio
const WOMcctv=mkChar(WOMc,{x:1.42,z:1.3,hy:.9,f:-1,lean:.05,head:1,tilt:.75,feet:[[1.36,.08],[1.48,.08]],hands:[L0(.0,.82),L0(-.02,.84)],item:null,hs:'none',light:0},[{t:LT(18)+1.6,dur:1.0,set:{tilt:-.35}}]);
// ================== PLANOS ==================
function elevShot(g,t,cam,o={}){const st=charState(HE,t,{breath:1,shake:t>LT(5)+1&&t<LT(13)?.003:0});const lf=lightFlick(t);const r=elevSet(g,t,hh(t,cam,o.hand??.4),o.set||{});const K=r.K;
  const light={dark:.26,src:lsrc(K,[[.85,2.3,.8,[255,250,235],.16*lf]])};const showW=t>LT(5)+1.4&&t<LT(13)+3.6;
  if(showW){const ws=charState(WOM,t,{breath:1});drawPerson(g,K,ws,WOMc,light,t)}if(!o.noHe)drawPerson(g,K,st,HEc,light,t);drawWorld(g,K,r.QF,r.env);
  if(t>LT(9)-.3&&t<LT(13)&&floorAt(t)===10){g.save();g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,40,30,.35)';g.fillRect(0,0,W,H);g.restore()}return K}
function shoulder(g,t){g.save();g.translate(Math.sin(t*1.3)*4,Math.sin(t*.9)*3);const hg=g.createLinearGradient(W*.75,0,W,0);hg.addColorStop(0,'#1a1c24');hg.addColorStop(1,'#07080a');g.fillStyle=hg;g.beginPath();g.ellipse(W*.95,H*.44,150,190,-.15,0,7);g.fill();g.fillStyle='#14151a';g.beginPath();g.moveTo(W*.68,H);g.bezierCurveTo(W*.7,H*.72,W*.8,H*.62,W*.95,H*.6);g.lineTo(W*1.1,H*.6);g.lineTo(W*1.1,H);g.fill();g.strokeStyle='rgba(255,240,220,.14)';g.lineWidth=5;g.beginPath();g.ellipse(W*.95,H*.44,150,190,-.15,3.3,4.5);g.stroke();g.beginPath();g.moveTo(W*.7,H*.85);g.bezierCurveTo(W*.72,H*.7,W*.8,H*.63,W*.92,H*.61);g.stroke();g.restore()}
function overShoulder(g,t,ks){const look=floorAt(t)===5&&t>LT(5)+.45&&t<LT(6)?ease(clamp((t-LT(5)-.45)/.5)):0;const r=elevSet(g,t,hh(t,Object.assign({},COS,{pitch:-.03-.5*look}),.4),{});const K=r.K;
  // en la quinta: él baja la mirada; entra su sombra por la luz del rellano y después sus tacones rojos
  if(floorAt(t)===5&&t>LT(5)+.5&&t<LT(6)){const k=clamp((t-LT(5)-.75)/1.35);const a=K.P(-.3-k*.2,0,.8);if(a){g.save();g.globalAlpha=.7*clamp(k*3);g.filter='blur(10px)';g.fillStyle='#000';g.beginPath();g.moveTo(a[0]-50,a[1]);g.lineTo(a[0]+50,a[1]);g.lineTo(a[0]+120+k*300,a[1]+700);g.lineTo(a[0]-160-k*200,a[1]+700);g.closePath();g.fill();g.restore()}
    const st2=[[LT(5)+1.1,-1],[LT(5)+1.45,1],[LT(5)+1.8,-1]];st2.forEach(([ts,sd],j)=>{if(t<ts-.25)return;const kk=clamp((t-ts+.25)/.4),x=W*.42+sd*60+j*70,y=H*.55+kk*H*.32+j*120,sc=.8+kk*.5+j*.3;g.save();g.translate(x,y);g.scale(sc,sc);g.fillStyle='#0c0c0e';g.fillRect(-14,-420,28,400);const sg=g.createLinearGradient(-40,-30,40,30);sg.addColorStop(0,'#ff3a40');sg.addColorStop(1,'#7a0a12');g.fillStyle=sg;g.beginPath();g.moveTo(-18,-30);g.quadraticCurveTo(-22,0,-40,18);g.lineTo(44,22);g.quadraticCurveTo(26,2,18,-30);g.closePath();g.fill();g.fillStyle='#5a0810';g.fillRect(14,0,7,32);g.restore()})}
  drawWorld(g,K,r.QF,r.env);if(floorAt(t)===10){g.save();g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,40,30,.45)';g.fillRect(0,0,W,H);g.restore()}shoulder(g,t);noise(g,.05,t)}
function lobbyShot(g,t,ks){const st=charState(HL3,t,{breath:1});const r=elevSet(g,t,hh(t,CLB,.5),{floor:1,noOutside:1,extra:lobbyExtra(t)});const K=r.K;drawPerson(g,K,st,HEc,{dark:.3,src:lsrc(K,[[-3.5,2.6,.5,[230,240,255],.12]])},t);drawWorld(g,K,r.QF,r.env);noise(g,.05,t)}
// ===== cámara de seguridad (grabación en blanco y negro) =====
const [CCB,ccx]=OFF(W,H),[CCS,ccs]=OFF(360,640);const CCAM={x:.12,y:2.3,z:1.5,yaw:2.41,pitch:-.6,F:620};let HEADP=[230,250];
function cctvTime(t){if(t<LT(15))return 2*3600+14*60+37+(t-LT(14))*1;if(t<LT(16))return 2*3600+14*60+40+(t-LT(15))*1;if(t<LT(17))return 2*3600+14*60+43+(t-LT(16))*380;if(t<LT(17)+2.3)return 2*3600+33*60+10-(t-LT(17))*480;if(t<LT(18))return 2*3600+14*60;return 2*3600+34*60+2+(t-LT(18))}
const fmtT=s=>{s=Math.max(0,Math.floor(s));return `${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor(s/60)%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
function cctvFrame(t,o={}){ccx.setTransform(1,0,0,1,0,0);const back=t>=LT(17)+2.3&&t<LT(18);const ff=t>=LT(16)&&t<LT(17);
  const r=elevSet(ccx,t,CCAM,{cctv:1,floor:1,doors:0,light:1,noOutside:1});const K=r.K;const light={dark:.1,src:[]};
  const ws=charState(WOMcctv,t);drawPerson(ccx,K,ws,WOMc,light,t);
  const he={x:back?.35:.95,z:.75,hy:.93,f:-1,lean:.02,head:1,tilt:.05,feet:back?[[.3,.08],[.42,.08]]:[[.9,.08],[1.02,.08]],hands:[L0(.05,.86),L0(.05,.86)],item:null,hs:'none',light:0};
  if(ff){const ph=(t*7)%1;he.hands=[ph<.5?touch(CE,btnPos(1+Math.floor(t*3)%10),.75):L0(.05,.86),L0(.05,.86)];he.hands=he.hands.map(h=>({w:handW(he,h)}))}
  if(!back)drawPerson(ccx,K,he,HEc,light,t);drawWorld(ccx,K,r.QF,r.env);{const hp=headW(ws,WOMc),p=K.P(hp[0],hp[1],ws.z);if(p)HEADP=[p[0]*360/W,p[1]*640/H]}
  // ella levanta la cabeza y mira a la cámara (último fotograma)
  if(t>LT(18)+1.6){const hp=headW(ws,WOMc);const p=K.P(hp[0],hp[1],ws.z);if(p){const k=ease(clamp((t-LT(18)-1.6)/1.0)),sc=K.F/p[2]*.11;ccx.save();ccx.translate(p[0],p[1]-sc*.1);ccx.globalAlpha=k;
    ccx.fillStyle='#d8d4d0';ccx.beginPath();ccx.ellipse(0,0,sc*.75,sc*.98,0,0,7);ccx.fill();ccx.fillStyle='#060606';ccx.beginPath();ccx.moveTo(-sc*.95,sc*1.2);ccx.quadraticCurveTo(-sc*1.0,-sc*1.25,0,-sc*1.15);ccx.quadraticCurveTo(sc*1.0,-sc*1.25,sc*.95,sc*1.2);ccx.lineTo(sc*.62,sc*1.1);ccx.quadraticCurveTo(sc*.7,-sc*.6,0,-sc*.72);ccx.quadraticCurveTo(-sc*.7,-sc*.6,-sc*.62,sc*1.1);ccx.closePath();ccx.fill();
    [-1,1].forEach(d=>{ccx.fillStyle='#000';ccx.beginPath();ccx.ellipse(d*sc*.3,-sc*.05,sc*.17,sc*.21,0,0,7);ccx.fill();ccx.fillStyle='rgba(255,255,255,.9)';ccx.beginPath();ccx.arc(d*sc*.3+sc*.03,-sc*.1,sc*.03,0,7);ccx.fill()});ccx.fillStyle='rgba(0,0,0,.6)';ccx.fillRect(-sc*.18,sc*.5,sc*.36,sc*.05);ccx.restore()}}
  // a blanco y negro, baja resolución, ruido y textos de la cámara
  ccs.filter='grayscale(1) contrast(1.15) brightness(1.3)';ccs.drawImage(CCB,0,0,360,640);ccs.filter='none';for(let i=0;i<500;i++){const v=Math.random()*255|0;ccs.fillStyle=`rgba(${v},${v},${v},.12)`;ccs.fillRect(Math.random()*360,Math.random()*640,1.5,1.5)}
  for(let y=0;y<640;y+=3){ccs.fillStyle='rgba(0,0,0,.18)';ccs.fillRect(0,y,360,1)}ccs.fillStyle='rgba(255,255,255,.9)';ccs.font='18px VT';ccs.textAlign='left';ccs.fillText('CAM 03 · ASCENSOR B',12,22);ccs.fillText('14/11/2024  '+fmtT(cctvTime(t)),12,42);ccs.textAlign='right';ccs.fillText('PLANTA 1',348,22);
  if(ff){ccs.fillText('▶▶ ×20',348,42)}if(t>=LT(17)&&t<LT(17)+2.3){ccs.fillText('◀◀ ×40',348,42)}if(Math.floor(t*1.5)%2){ccs.fillStyle='#fff';ccs.beginPath();ccs.arc(340,58,5,0,7);ccs.fill()}return CCS}
function cctvShot(g,t,ks,o={}){const src=cctvFrame(t,o);g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();g.imageSmoothingEnabled=!!o.smooth;const z=o.zoom||1,cx=o.cx??180,cy=o.cy??320;const sw=360/z,sh=640/z;g.drawImage(src,cx-sw/2,cy-sh/2,sw,sh,0,0,W,H);g.restore();
  const vg=g.createRadialGradient(W/2,H/2,300,W/2,H/2,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H);noise(g,.06,t)}
function securityRoom(g,t,ks){g.fillStyle='#07080a';g.fillRect(0,0,W,H);const src=cctvFrame(t);
  g.save();g.translate(W/2,H*.42);g.fillStyle='#1c1d20';rr(g,-470,-560,940,1060,40);g.fill();g.fillStyle='#000';rr(g,-420,-510,840,940,30);g.fill();g.save();rr(g,-410,-500,820,920,26);g.clip();g.imageSmoothingEnabled=false;g.drawImage(src,0,0,360,640,-410,-500,820,920*1.0);g.restore();
  const gl=g.createRadialGradient(-120,-300,20,0,0,700);gl.addColorStop(0,'rgba(255,255,255,.1)');gl.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=gl;rr(g,-410,-500,820,920,26);g.fill();g.restore();
  const glow=g.createRadialGradient(W/2,H*.42,200,W/2,H*.42,1100);glow.addColorStop(0,'rgba(200,210,230,.12)');glow.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=glow;g.fillRect(0,0,W,H);
  g.fillStyle='#2a2420';g.fillRect(0,H*.82,W,H*.18);g.fillStyle='#16171a';rr(g,W*.2,H*.86,W*.55,90,10);g.fill();g.fillStyle='#e8e2d4';rr(g,W*.8,H*.8,110,130,12);g.fill();g.fillStyle='#3a2a1c';g.beginPath();g.ellipse(W*.8+55,H*.8+10,48,12,0,0,7);g.fill();
  const k=ease(clamp((ks-.6)/.6));g.save();g.translate(W*.92-k*260,H*.74-k*120);g.rotate(-.6);g.fillStyle='#1a2030';g.fillRect(-60,40,170,600);g.fillStyle='#c48a70';rr(g,-40,-60,90,170,40);g.fill();rr(g,-30,-200,46,170,22);g.fill();g.restore();noise(g,.06,t)}
const SC={
  hook:(g,t,ks)=>reflInsert(g,t,ks,{five:1,tilt:ease(clamp((ks-1.2)/2.6))*.85}),
  lobby:(g,t,ks)=>lobbyShot(g,t,ks),
  seq:(g,t,ks)=>ks<1.6?elevShot(g,t,CE):panelInsert(g,t,ks),
  floors:(g,t,ks)=>overShoulder(g,t,ks),
  five:(g,t,ks)=>ks<1.0?displayInsert(g,t,ks):(ks<2.0?panelInsert(g,t,ks):displayInsert(g,t,ks)),
  enter:(g,t,ks)=>overShoulder(g,t,ks),
  refl:(g,t,ks)=>reflInsert(g,t,ks),
  up:(g,t,ks)=>ks<1.2?panelInsert(g,t,ks):displayInsert(g,t,ks),
  count:(g,t,ks)=>ks<1.9?displayInsert(g,t,ks):elevShot(g,t,CE),
  ten:(g,t,ks)=>overShoulder(g,t,ks),
  again:(g,t,ks)=>ks<1.7?elevShot(g,t,CE):panelInsert(g,t,ks),
  whisper:(g,t,ks)=>elevShot(g,t,CW,{hand:.25}),
  down:(g,t,ks)=>ks<1.6?panelInsert(g,t,ks):(t<LT(13)+3.9?displayInsert(g,t,ks):overShoulder(g,t,ks)),
  cctv:(g,t,ks,L)=>L.i===14?securityRoom(g,t,ks):cctvShot(g,t,ks),
  cctv2:(g,t,ks)=>{cctvFrame(t);const e=ease(clamp(ks/1.2));cctvShot(g,t,ks,{zoom:lerp(1,1.6,e),cx:lerp(180,HEADP[0],e*.6),cy:lerp(320,HEADP[1]+60,e*.6)})},
  face:(g,t,ks)=>{cctvFrame(t);const e=ease(clamp(ks/2.2));cctvShot(g,t,ks,{zoom:lerp(1.6,5.2,e),cx:lerp(180+(HEADP[0]-180)*.6,HEADP[0],e),cy:lerp(320+(HEADP[1]+60-320)*.6,HEADP[1],e)})},
};
window.COVER_AT=LT(18)+3.1;window.DATE=(L,t)=>t<LT(14)?'AM 2:'+String(Math.min(59,1+Math.floor(t/4))).padStart(2,'0'):'AM 9:3'+Math.floor((t-LT(14))/5);
window.GLITCH=(t,L,k)=>{let a=0;if(t>LT(12)-.1&&t<LT(12)+.3)a=.5;if(t>LT(18)+2.8&&t<LT(18)+3.3)a=.85;if(t>LT(17)&&t<LT(17)+.3)a=.6;return a};
function osd(g,t,date){if(lineAt(t).scene.startsWith('cctv')||lineAt(t).scene==='face')return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,15,0,7);g.fill();g.fillStyle='rgba(240,240,232,.9)';g.fillText('REC',114,270);
  g.textAlign='right';g.fillText(date,W-70,270);g.font='46px VT';g.fillText(t<LT(14)?'14 NOV':'15 NOV',W-70,322);g.restore()}
function COVER(g){const bg=g.createLinearGradient(0,H*.6,0,H);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,.9)');g.fillStyle=bg;g.fillRect(0,H*.6,W,H*.4);
  g.save();g.textAlign='center';g.lineJoin='round';[['NUNCA LA MIRES',1420,'#f2ece0',140],['EL JUEGO DEL ASCENSOR',1600,'#e0162b',104]].forEach(([tx,y,c,sz])=>{g.font=`${sz}px Anton`;g.strokeStyle='#000';g.lineWidth=22;g.strokeText(tx,W/2,y);g.fillStyle=c;g.fillText(tx,W/2,y)});g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'elev',end:LT(14)}],[LT(14),'zone',{kind:'office',end:TL.dur}],[LT(1)+2.75,'ding'],[LT(1)+2.8,'edoor'],[LT(2)+.2,'edoor'],[LT(1)+1.68,'btn']];
  PRESS2.forEach(p=>ex.push([p,'btn']));PRESS10.forEach(p=>ex.push([p,'btn']));[LT(4)+1.3,LT(7)+.25,LT(13)+1.1].forEach(p=>ex.push([p,'btn']));
  MONT.forEach(([m,f],i)=>{ex.push([m,'ding'],[m+.05,'edoor',{short:1}])});
  ex.push([LT(2)+2.3,'motor',{end:LT(3),up:1}],[LT(4)+1.6,'motor',{end:LT(5)-.1}],[LT(5)+.02,'ding'],[LT(5)+.15,'edoor'],[LT(6)+.05,'edoor']);[1.1,1.45,1.8].forEach(d=>ex.push([LT(5)+d,'step',{surf:'heel'}]));
  ex.push([LT(7)+1.5,'motor',{end:LT(9)-.3,up:1,rise:1}]);UPT.forEach(u=>ex.push([u,'tick']));ex.push([LT(9)-.25,'ding',{low:1}],[LT(9)+.05,'edoor'],[LT(9)+3.0,'buzzon'],[LT(10)+.6,'edoor']);
  ex.push([LT(11)+.3,'breath',{end:LT(12)}],[LT(5)+1.2,'heart',{end:LT(13)+1,bpm0:84,bpm1:150}],[LT(13)+1.9,'motor',{end:LT(13)+3.6}],[LT(13)+3.9,'ding'],[LT(13)+4.05,'edoor']);
  ex.push([LT(14)+.8,'ptap'],[LT(16),'ffwd',{end:LT(17)}],[LT(17),'rewind',{end:LT(17)+2.3}],[LT(18)+2.8,'hit']);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
