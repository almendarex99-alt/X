// S5 · "NUBE" (La orden de las 3:12) — short vertical de terror (historia original del canal).
// Cada objeto cuenta: el altavoz y su anillo azul, el historial de voz, la silla bajo el pomo, el reloj que mide el pulso, el tabique falso del armario.
// Cada acción tiene su sonido: la silla que arrastra, la puerta del armario, el aviso del altavoz, los pasos, el pitido del SOS.
window.CINE=1;window.GRADE='rgba(90,130,255,.05)';window.COVER_TEXT=['NO LAS','*DI YO*'];window.NOZOOM_ALL=1;window.SUBS=1;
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
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);// ================== ESTADO (todo sale del tiempo) ==================
const T_PUSH1=LT(8)+.2,T_PUSH2=LT(8)+1.5,T_OPEN=LT(9)+.2,T_CLOSE0=LT(18)+3.5,T_DAYCLOSE=LT(5)+2.6;
// ángulo de la hoja izquierda del armario (0 = cerrada). De día amanece entreabierta; de noche la empuja desde dentro.
function doorA(t){
  if(t<LT(5)+.2)return .34;if(t<T_DAYCLOSE)return .34;if(t<T_DAYCLOSE+.45)return lerp(.34,0,ease((t-T_DAYCLOSE)/.45));
  if(t<T_PUSH1)return 0;if(t<T_PUSH1+.5)return lerp(0,.2,ease((t-T_PUSH1)/.5));if(t<T_PUSH2)return .2;if(t<T_PUSH2+.6)return lerp(.2,.42,ease((t-T_PUSH2)/.6));
  if(t<T_OPEN)return .42;if(t<T_OPEN+.55)return lerp(.42,1.35,ease((t-T_OPEN)/.55));if(t<T_CLOSE0)return 1.35;if(t<T_CLOSE0+1.0)return lerp(1.35,0,ease((t-T_CLOSE0)/1.0));return 0}
// silla: de día está aparte y la encaja bajo el pomo; de noche la hoja la empuja y acaba volcada
function chairPose(t){let dx=.3,dz=0,th=0;
  const a=LT(5)+3.65;if(t>=a)dx=lerp(.3,0,ease(clamp((t-a)/.8)));
  if(t>=T_PUSH1)dz=-lerp(0,.05,ease(clamp((t-T_PUSH1)/.5)));if(t>=T_PUSH2)dz=-lerp(.05,.16,ease(clamp((t-T_PUSH2)/.6)));
  if(t>=T_OPEN)dx-=lerp(0,.08,ease(clamp((t-T_OPEN)/.4)));
  return {dx,dz,th}}
const RING=[[LT(0)+2.7,LT(0)+5.4,'listen'],[LT(7)+2.5,LT(8)+.4,'listen'],[LT(10)+.3,LT(11)+.0,'listen'],[LT(11)+.05,LT(11)+1.3,'speak'],[LT(12)+.2,LT(12)+1.7,'listen'],[LT(12)+1.7,LT(13)+.9,'think'],[LT(14)+.1,LT(14)+3.95,'speak'],[LT(14)+3.95,LT(14)+4.7,'listen'],[LT(22)+.05,LT(22)+1.95,'listen']];
function ringAt(t){for(const [a,b,m] of RING)if(t>=a&&t<b)return {mode:m,k:t-a,i:m==='speak'?.85+.15*Math.sin((t-a)*16):m==='think'?.75:.6,left:b-t};return {mode:'off',k:0,i:0}}
function cctvClock(t){const A=2*3600+44*60,B=3*3600+11*60+58;let s;if(t<LE(6))s=lerp(A,B,clamp((t-LT(6))/(LE(6)-LT(6))));else s=B+(t-LE(6));const f=n=>String(Math.floor(n)).padStart(2,'0');return `${f(s/3600)}:${f(s%3600/60)}:${f(s%60)}`}

// ================== EL ALTAVOZ (dibujo 2D reutilizable: pequeño en la sala, enorme en el primer plano) ==================
function drawSpeaker(g,cx,by,w,h,rg,t,o={}){g.save();g.translate(cx,by);const ry=w*.13,big=w>200;
  // sombra de contacto
  g.fillStyle='rgba(0,0,0,.55)';g.filter=big?'blur(14px)':'none';g.beginPath();g.ellipse(0,0,w*.56,ry*.9,0,0,7);g.fill();g.filter='none';
  // cuerpo de tela: ligeramente más ancho abajo
  const bg=g.createLinearGradient(-w/2,0,w/2,0);bg.addColorStop(0,'#101216');bg.addColorStop(.3,'#3a3e48');bg.addColorStop(.62,'#24272e');bg.addColorStop(1,'#0a0b0e');
  g.fillStyle=bg;g.beginPath();g.moveTo(-w/2,0);g.lineTo(-w*.46,-h);g.lineTo(w*.46,-h);g.lineTo(w/2,0);g.ellipse(0,0,w/2,ry,0,0,Math.PI);g.closePath();g.fill();
  if(big){g.save();g.beginPath();g.moveTo(-w/2,0);g.lineTo(-w*.46,-h);g.lineTo(w*.46,-h);g.lineTo(w/2,0);g.ellipse(0,0,w/2,ry,0,0,Math.PI);g.closePath();g.clip();
    for(let yy=-h+6;yy<ry;yy+=9){for(let xx=-w/2+((Math.floor(yy/9)%2)*4.5);xx<w/2;xx+=9){g.fillStyle=`rgba(0,0,0,${.35+.2*hash(xx*.3+yy)})`;g.beginPath();g.arc(xx,yy,1.9,0,7);g.fill()}}g.restore()}
  // tapa superior
  g.fillStyle='#17191e';g.beginPath();g.ellipse(0,-h,w*.46,ry*.92,0,0,7);g.fill();
  g.strokeStyle='#2a2d34';g.lineWidth=Math.max(1,w*.006);g.beginPath();g.ellipse(0,-h,w*.46,ry*.92,0,0,7);g.stroke();
  // 4 micrófonos y botón de silencio
  g.fillStyle='#050608';[[-.22,-.04],[.22,-.04],[-.1,.06],[.1,.06]].forEach(([a,b])=>{g.beginPath();g.arc(a*w,-h+b*w*.5,w*.012+.6,0,7);g.fill()});
  // anillo de luz
  const rk=rg.mode==='off'?0:1;if(rk){const sweep=rg.mode==='listen'||rg.mode==='speak'?clamp(rg.k/.35):1;const col=rg.mode==='speak'?[170,215,255]:[40,140,255];
    g.save();g.translate(0,-h);g.scale(1,ry*.92/(w*.46));const R=w*.44;g.lineCap='round';
    if(rg.mode==='think'){for(let q=0;q<3;q++){const a0=t*5.2+q*2.09;g.strokeStyle=rgba(col,.95*rg.i);g.lineWidth=w*.03;g.beginPath();g.arc(0,0,R,a0,a0+.9);g.stroke()}}
    else{const sp=rg.mode==='speak'?1:sweep;g.strokeStyle=rgba(col,.95*rg.i);g.lineWidth=w*(rg.mode==='speak'?.04:.028);g.beginPath();g.arc(0,0,R,Math.PI*(.5-sp*.0),Math.PI*(.5+2*sp));g.stroke();if(rg.mode==='speak'){g.strokeStyle=rgba(col,.35*rg.i);g.lineWidth=w*.08;g.beginPath();g.arc(0,0,R,0,7);g.stroke()}}
    g.restore();
    g.save();g.globalCompositeOperation='lighter';glowAt(g,0,-h,w*(big?1.6:3.2),[50,140,255],.55*rg.i);glowAt(g,0,-h+ry*.3,w*.8,[120,190,255],.4*rg.i);if(o.wall)glowAt(g,0,-h*1.4,w*(big?2.4:5),[40,100,255],.25*rg.i);g.restore()}
  else{g.fillStyle='rgba(255,70,40,.8)';g.beginPath();g.arc(w*.3,-h+ry*.35,Math.max(1,w*.012),0,7);g.fill()}
  g.restore()}

// ================== LA SALA (en 3D) ==================
// pared del fondo z=4.2, armario a la derecha (x .6..2.4), consola con el altavoz a la izquierda, puerta del dormitorio en la pared derecha
const RX0=-3.0,RX1=3.0,RZ1=4.2,WA0=.6,WAM=1.5,WA1=2.4,WZ=3.6,SPK=[-1.5,.9,3.95];
function wardTex(x,col){x.fillStyle=col;x.fillRect(0,0,300,690);for(let i=0;i<90;i++){x.fillStyle=`rgba(0,0,0,${.03+.05*hash(i)})`;x.fillRect(hash(i*3)*300,0,1+hash(i*5)*2,690)}
  x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=5;x.strokeRect(22,30,256,300);x.strokeRect(22,370,256,290);x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=2;x.strokeRect(26,34,248,292);x.strokeRect(26,374,248,282);
  const kg=x.createLinearGradient(250,0,270,0);kg.addColorStop(0,'#e8dcb4');kg.addColorStop(1,'#8a7a50');x.fillStyle=kg;x.beginPath();x.arc(262,345,15,0,7);x.fill();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(268,356,12,7,0,0,7);x.fill()}
function wardLeaf(Q,hx,dir,a,col){const w=.9,h=2.05,fx=hx+dir*Math.cos(a)*w,fz=WZ-Math.sin(a)*w;const P=[[hx,h,WZ],[fx,h,fz],[hx,0,WZ],[fx,0,fz]];
  Q.push({p:[P[0],P[1],P[3],P[2]],c:[40,38,36],a:0,bias:.05,f:(g,K,it)=>{texQuad(g,K,P,300,690,x=>wardTex(x,col),{L:clamp(it.L*1.1+.04,0,1),fk:0,fc:[0,0,0]});
    if(a>.05){const e0=K.P(fx,h,fz),e1=K.P(fx,0,fz);if(e0&&e1){g.strokeStyle='rgba(235,225,200,.22)';g.lineWidth=Math.max(1,K.F/e0[2]*.012);g.beginPath();g.moveTo(e0[0],e0[1]);g.lineTo(e1[0],e1[1]);g.stroke()}}}})}
// la silla: puntos en local (x,y,z), giro hacia delante sobre las patas delanteras
function chairQ(Q,t){const cp=chairPose(t),cx=1.38+cp.dx,pz=3.02+cp.dz,th=cp.th;const T=(lx,ly,lz)=>{const z0=lz,y0=ly;return [cx+lx,y0*Math.cos(th)+z0*Math.sin(th),pz+z0*Math.cos(th)-y0*Math.sin(th)]};
  const col=[96,66,40];const leg=(lx,lz,top)=>lineItem(Q,[T(lx,0,lz),T(lx,top/2,lz),T(lx,top,lz)],col,.02,{bias:.3});
  leg(-.2,0,.45);leg(.2,0,.45);leg(-.2,.42,.45);leg(.2,.42,.45);
  quadW(Q,[T(-.22,.45,-.02),T(.22,.45,-.02),T(.22,.45,.46),T(-.22,.45,.46)],col.map(v=>v*1.15),{bias:.35});
  lineItem(Q,[T(-.2,.45,.44),T(-.2,.7,.45),T(-.2,.97,.46)],col,.02,{bias:.3});lineItem(Q,[T(.2,.45,.44),T(.2,.7,.45),T(.2,.97,.46)],col,.02,{bias:.3});
  quadW(Q,[T(-.22,.74,.45),T(.22,.74,.45),T(.22,.97,.46),T(-.22,.97,.46)],col.map(v=>v*1.05),{bias:.35});return cp}
function livingSet(g,t,cam,o={}){const Q=[],QF=[];const day=!!o.day,tn=day?[1,.98,.92]:[.78,.9,1.2];
  const ring=ringAt(t);const env={lights:[],amb:day?.2:.06,fall:.34,tint:tn,max:day?1.5:1.3};
  if(day){env.lights.push({x:-.3,y:1.7,z:3.7,i:1.0,on:1});env.lights.push({x:0,y:2.3,z:1.0,i:.4,on:1})}
  else{env.lights.push({x:-.3,y:1.7,z:3.5,i:.75,on:1});env.lights.push({x:SPK[0],y:SPK[1]+.3,z:SPK[2]-.3,i:ring.i*.5,on:ring.mode==='off'?0:1})}
  const wc=day?[150,144,132]:[112,118,140],fc=day?[150,112,80]:[88,70,60];
  floorWalls(Q,RX0,RX1,0,RZ1,2.5,{floorF:plankF,wall:wc,floor:fc,noRight:1});
  // pared derecha con el hueco de la puerta del dormitorio (z 1.0..1.9)
  [[0,1.0,0,2.5],[1.9,RZ1,0,2.5],[1.0,1.9,2.05,2.5]].forEach(([z0,z1,y0,y1])=>quadW(Q,[[RX1,y0,z1],[RX1,y1,z1],[RX1,y1,z0],[RX1,y0,z0]],wc));
  // ventana en la pared del fondo
  const WP=[[.2,2.0,RZ1-.01],[-.8,2.0,RZ1-.01],[.2,1.0,RZ1-.01],[-.8,1.0,RZ1-.01]];
  Q.push({p:[WP[1],WP[0],WP[2],WP[3]],c:[0,0,0],a:0,bias:.05,f:(g2,K)=>texQuad(g2,K,WP,200,200,x=>{const sk=x.createLinearGradient(0,0,0,200);if(day){sk.addColorStop(0,'#7f97b4');sk.addColorStop(1,'#b8b4a0')}else{sk.addColorStop(0,'#0a1426');sk.addColorStop(1,'#1c2c4a')}x.fillStyle=sk;x.fillRect(0,0,200,200);
    if(!day){x.fillStyle='#e8ecf4';x.beginPath();x.arc(60,50,16,0,7);x.fill()}x.fillStyle=day?'#6a7a6a':'#05070c';x.fillRect(0,150,40,50);x.fillRect(100,138,70,62);x.strokeStyle=day?'#e8e4dc':'#9aa2b0';x.lineWidth=8;x.strokeRect(0,0,200,200);x.beginPath();x.moveTo(100,0);x.lineTo(100,200);x.stroke()},false)});
  // consola con libros y el altavoz
  cube(Q,S0,-2.1,-.9,0,.8,3.6,4.15,[70,52,40]);cube(Q,S0,-2.0,-1.7,.8,1.0,3.9,4.1,[120,60,50]);cube(Q,S0,-1.2,-.95,.8,.98,3.88,4.1,[50,70,90]);
  Q.push({p:[SPK,SPK,SPK],c:[0,0,0],a:0,bias:.6,f:(g2,K)=>{const b=K.P(...SPK);if(!b)return;const sc=K.F/b[2];drawSpeaker(g2,b[0],b[1],sc*.2,sc*.24,ring,t,{wall:1})}});
  // sofá junto a la pared izquierda, mesa baja y alfombra
  cube(Q,S0,-3.0,-2.35,0,.42,1.4,3.2,[60,66,84]);cube(Q,S0,-3.0,-2.8,.42,.95,1.4,3.2,[54,60,78]);cube(Q,S0,-2.8,-2.35,.42,.62,1.4,1.65,[64,70,90]);cube(Q,S0,-2.8,-2.35,.42,.62,2.95,3.2,[64,70,90]);
  quadW(Q,[[-1.7,.01,1.2],[.9,.01,1.2],[.9,.01,3.0],[-1.7,.01,3.0]],[110,70,70].map(v=>v*(day?1:.6)),{bias:-.3});
  cube(Q,S0,-1.2,-.1,0,.4,1.6,2.3,[84,60,42]);cube(Q,S0,-1.1,-.82,.4,.5,1.75,1.95,[150,150,160]);
  // armario: cuerpo, interior, ropa colgada y el tabique falso del fondo (una junta apenas visible)
  const wb=[8,7,9];cube(Q,S0,WA0-.04,WA1+.04,2.05,2.35,WZ-.02,RZ1,[96,70,48]);
  quadW(Q,[[WA0,0,RZ1-.01],[WA0,2.05,RZ1-.01],[WA1,2.05,RZ1-.01],[WA1,0,RZ1-.01]],[22,20,24],{bias:.1});
  quadW(Q,[[WA0+.01,0,WZ],[WA0+.01,2.05,WZ],[WA0+.01,2.05,RZ1],[WA0+.01,0,RZ1]],[18,16,20],{bias:.1});quadW(Q,[[WA1-.01,0,WZ],[WA1-.01,2.05,WZ],[WA1-.01,2.05,RZ1],[WA1-.01,0,RZ1]],[18,16,20],{bias:.1});
  quadW(Q,[[WA0,.02,WZ],[WA1,.02,WZ],[WA1,.02,RZ1],[WA0,.02,RZ1]],[14,12,14],{bias:-.1});
  lineItem(Q,[[WA0,1.85,4.0],[1.5,1.85,4.0],[WA1,1.85,4.0]],[70,70,76],.015,{bias:.2});
  [[.82,36],[1.0,30],[1.22,40],[1.7,34],[1.95,30],[2.18,38]].forEach(([x,g1],i)=>lineItem(Q,[[x,1.82,4.05],[x+.03*(i%2?1:-1),1.4,4.05],[x,.95+hash(i)*.2,4.05]],[g1,g1-3,g1+4],.12+hash(i)*.04,{bias:.25}));
  lineItem(Q,[[1.65,.02,4.185],[1.65,.9,4.185],[1.65,1.7,4.185],[2.3,1.7,4.185],[2.3,.9,4.185],[2.3,.02,4.185]],[44,40,46],.006,{bias:.3});
  // hojas del armario (delante de la figura) y la silla
  const lc=day?'#a89878':'#5a5040';wardLeaf(QF,WA0,1,0,lc);wardLeaf(QF,WA1,-1,doorA(t),lc);const cp=chairQ(QF,t);
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env,QF,ring,cp}}
// ---------- el hombre del armario ----------
const HOMc=Object.assign({},NARR,{hoodUp:1,noFace:1,top:[38,40,50],pants:[28,30,40],shoe:[58,58,64],skin:[186,180,172],s:1.04,hood:1,surf:'wood'});
const HOM=mkChar(HOMc,{x:1.95,z:3.85,hy:.97,f:-1,lean:.04,head:1,tilt:.05,feet:[[1.99,.085],[1.89,.085]],hands:[L0(.05,.9),L0(.0,.9)],item:null,hs:'none',light:0},[
  {t:LT(9)+.4,dur:.5,step:1,set:{x:1.95,z:3.25,feet:[[2.0,.085],[1.9,.085]]},snd:[[.2,'step',{surf:'wood',soft:1}]]},
  {t:LT(9)+.9,dur:.5,step:1,set:{x:1.95,z:2.5,feet:[[1.98,.085],[1.92,.085]]},snd:[[.2,'step',{surf:'wood'}]]},
  {t:LT(9)+1.45,walk:{to:-.75,z:3.1,v:1.4,surf:'wood',creak:1}},
  {t:LT(10)+.2,dur:.5,set:{lean:.2,tilt:.12}},{t:LT(11)+.5,dur:.6,set:{lean:.05,tilt:0}},
  {t:LT(12)+.0,dur:.45,set:{lean:.2,tilt:.12}},{t:LT(12)+1.7,dur:.6,set:{lean:.03,tilt:0}},
  {t:LT(14)+2.3,dur:.8,set:{lean:-.02,tilt:-.05}},
  {t:LT(15)+.3,dur:.4,set:{head:-1}},{t:LT(15)+1.15,dur:.55,flip:1,step:1,set:{f:1,head:1,lean:.05},snd:[[.3,'step',{surf:'wood',soft:1}]]},
  {t:LT(15)+1.8,walk:{to:2.98,z:1.45,v:1.25,surf:'wood'}},
  {t:LT(17)+.1,dur:.05,set:{x:2.98,z:1.45,f:-1,head:1,feet:[[2.95,.085],[3.01,.085]]}},
  {t:LT(18)+1.2,walk:{to:2.05,z:2.45,v:1.1,surf:'wood'}},
  {t:LT(18)+2.1,dur:.5,step:1,set:{x:1.98,z:3.2,feet:[[2.02,.085],[1.94,.085]]},snd:[[.2,'step',{surf:'wood',soft:1}]]},
  {t:LT(18)+2.6,dur:.5,step:1,set:{x:1.95,z:3.86,lean:.08,feet:[[1.99,.085],[1.89,.085]]},snd:[[.2,'step',{surf:'wood',soft:1}]]}]);
function figVisible(t){return (t>T_OPEN+.12&&t<LT(17))||(t>LT(18)+.8&&t<T_CLOSE0+.75)}
// ---------- vista de la grabación (el móvil apoyado en la estantería) ----------
const CAMC={x:-.6,y:2.0,z:-.3,yaw:.14,pitch:-.3,F:960};
const [CB,cbx]=OFF(W,H);
const ME5=Object.assign({},NARR,{surf:'wood'});const DAYC={x:-.3,y:1.5,z:.6,yaw:.27,pitch:-.12,F:880};
const MEC=mkChar(ME5,{x:-.3,z:3.05,hy:.93,f:1,lean:.04,head:1,tilt:.05,feet:[[-.25,.08],[-.37,.08]],hands:[L0(.05,.86),L0(.05,.86)],item:null,hs:'none',light:0},[
  {t:LT(5)+.1,walk:{to:.9,z:3.05,v:1.0,surf:'wood'}},
  {t:LT(5)+1.9,dur:.45,set:{hands:[touch(DAYC,[1.56,1.05,3.31],3.05),null],lean:.12,tilt:.08}},
  {t:LT(5)+2.6,dur:.45,set:{hands:[touch(DAYC,[1.5,1.05,3.58],3.05),null],lean:.15}},
  {t:LT(5)+3.1,dur:.4,set:{hands:[L0(.05,.86),null],lean:.04,tilt:0}},
  {t:LT(5)+3.55,dur:.1,set:{hands:[touch(DAYC,[1.5,.95,3.48],3.05),null],lean:.1,tilt:.1}},
  {t:LT(5)+3.65,dur:.8,set:{hands:[touch(DAYC,[1.2,.95,3.48],3.05),null],lean:.08}},
  {t:LT(5)+4.55,dur:.45,set:{hands:[L0(.05,.86),null],lean:.03,tilt:0}}]);
function livingFrame(t,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);const cam=o.cam||hh(t,o.day?DAYC:CAMC,.3);const r=livingSet(cbx,t,cam,o);const K=r.K;const rg=r.ring;
  const hv=!o.day&&figVisible(t),hst=hv?charState(HOM,t,{breath:1}):null;const hdraw=()=>drawPerson(cbx,K,hst,HOMc,{dark:.28,src:lsrc(K,[[SPK[0]+.2,SPK[1]+.3,SPK[2]-.5,[70,150,255],.55*rg.i],[-1.0,1.7,3.0,[170,190,255],.1]])},t);
  if(hv&&hst.z>=3.45)hdraw();
  drawWorld(cbx,K,r.QF,r.env);if(hv&&hst.z<3.45)hdraw();
  if(o.day){const st=charState(MEC,t,{breath:1});drawPerson(cbx,K,st,ME5,{dark:.5,src:[]},t)}
  return K}
function camLook(g,t,o={}){g.save();g.translate(W/2,H/2);const z=o.zoom||1;g.scale(z,z);g.translate(-(o.cx??W/2),-(o.cy??H/2));g.filter=o.day?'none':`saturate(.6) contrast(1.1) brightness(${(1.42-.2*ringAt(t).i).toFixed(2)})`;g.drawImage(CB,0,0);g.filter='none';g.restore()}
function cctvShot(g,t,ks,o={}){livingFrame(t,o);g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,t,o);
  const r=ringAt(t);if(o.zoom>1&&r.mode!=='off'){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(40,90,200,${.04*r.i})`;g.fillRect(0,0,W,H);g.restore()}
  g.save();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;[[150,330,1],[W-150,330,-1],[150,H-400,1],[W-150,H-400,-1]].forEach(([x,y,d])=>{g.beginPath();g.moveTo(x,y+(y>H/2?-50:50));g.lineTo(x,y);g.lineTo(x+d*50,y);g.stroke()});g.restore();noise(g,.07,t)}

// ================== EL MÓVIL (app del altavoz) ==================
function phoneFrame(g,t,o,fn){g.fillStyle=o.bg||'#050507';g.fillRect(0,0,W,H);if(o.pre)o.pre(g);const gl=g.createRadialGradient(W/2,H*.45,50,W/2,H*.45,1100);gl.addColorStop(0,o.glow||'rgba(90,130,190,.2)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  const bz=o.buzz&&t>o.buzz&&t<o.buzz+.45,sh=bz?Math.sin(t*95)*6:0;const zm=o.zoom||0;g.save();g.translate(W/2+sh+Math.sin(t*.8)*5,H*.5+Math.sin(t*1.1)*5);g.scale(1+zm,1+zm);g.translate(o.zx||0,o.zy||0);g.rotate(-.025);
  g.fillStyle='#b98a6e';rr(g,-420,300,190,520,90);g.fill();g.fillStyle='#0b0c0f';rr(g,-360,-700,720,1400,70);g.fill();g.fillStyle='#15171d';rr(g,-344,-684,688,1368,58);g.fill();g.save();rr(g,-332,-672,664,1344,50);g.clip();
  fn(g);g.restore();g.fillStyle='#b98a6e';[[0,0],[0,90],[0,180]].forEach(([dx,dy],q)=>{rr(g,300+dx,-120+dy+q*10,120,70,34);g.fill()});g.restore();noise(g,.05,t)}
function wrapTxt(g,txt,x,y,wmax,lh){const ws=txt.split(' ');let cur='',yy=y;ws.forEach(w=>{const tr=cur?cur+' '+w:w;if(g.measureText(tr).width>wmax&&cur){g.fillText(cur,x,yy);yy+=lh;cur=w}else cur=tr});g.fillText(cur,x,yy);return yy}
const HROWS=[['¿Mario está dormido?','03:15',4,'Hoy'],['¿Cuánto tarda un somnífero en hacer efecto?','03:14',3,''],['Desactiva la alarma.','03:12',2,''],['Desactiva la alarma.','03:11',0,'Ayer'],['¿A qué hora sale Mario de casa?','03:26',0,'']];
function histUI(g,t,ks){g.fillStyle='#0d1016';g.fillRect(-332,-672,664,1344);g.fillStyle='#e8e8ec';g.font='500 26px Inter';g.textAlign='right';g.fillText('08:41',300,-640);g.textAlign='left';
  // cabecera: logotipo de Nube (anillo azul)
  g.strokeStyle='#3a8cff';g.lineWidth=7;g.beginPath();g.arc(-278,-566,30,0,7);g.stroke();g.save();g.globalCompositeOperation='lighter';glowAt(g,-278,-566,60,[60,140,255],.5);g.restore();
  g.fillStyle='#fff';g.font='800 46px Inter';g.fillText('Nube',-224,-548);g.fillStyle='#8a96a8';g.font='500 27px Inter';g.fillText('Historial de voz · Casa de Mario',-300,-488);
  const sl=1-ease(clamp(ks/.7));let y=-410+sl*60;g.globalAlpha=1-sl*.7;
  HROWS.forEach(([txt,tm,line,lab],i)=>{if(lab){g.fillStyle='#6f7b8c';g.font='700 26px Inter';g.fillText(lab.toUpperCase(),-300,y+10);y+=44}
    const hot=line&&t>=LT(line)&&t<LT(line+1)+.2,seen=line&&t>=LT(line);const rh=txt.length>26?190:150;
    if(hot){g.fillStyle='rgba(255,64,64,.14)';rr(g,-320,y-34,640,rh-12,24);g.fill();g.fillStyle='#ff4040';g.fillRect(-320,y-22,6,rh-38)}
    g.fillStyle=hot?'#fff':(seen?'#cfd6e2':'#8a93a2');g.font=`${hot?700:600} 31px Inter`;const ly=wrapTxt(g,'«'+txt+'»',-296,y+12,430,40);
    g.font='500 24px Inter';g.fillStyle=(seen||line===0)&&line?'#ff6a6a':'#6f7b8c';g.fillText(line?'Voz no reconocida':'Mario',-296,ly+40);
    g.fillStyle='#8a93a2';g.font='600 26px Inter';g.textAlign='right';g.fillText(tm,300,y+12);g.textAlign='left';
    if(hot){g.fillStyle='#ff5050';for(let q=0;q<9;q++){const hq=10+22*Math.abs(Math.sin(t*9+q*1.3));g.fillRect(140+q*16,y+70-hq/2,8,hq)}}
    y+=rh});g.globalAlpha=1}
function sosUI(g,t,ks){g.fillStyle='#0a0a0e';g.fillRect(-332,-672,664,1344);g.fillStyle='#e8e8ec';g.font='500 26px Inter';g.textAlign='right';g.fillText('03:16',300,-640);g.textAlign='center';
  const n=Math.max(0,Math.min(5,Math.floor((t-LT(17)-.9)/.25)+1)),call=t>LT(17)+2.05||t>=LT(18);
  if(!call){g.fillStyle='#fff';g.font='800 46px Inter';g.fillText('SOS emergencias',0,-420);g.fillStyle='#8a96a8';g.font='500 30px Inter';g.fillText('Pulsa 5 veces el botón lateral',0,-360);for(let i=0;i<5;i++){g.fillStyle=i<n?'#ff3b30':'#2a2e38';g.beginPath();g.arc(-140+i*70,-250,20,0,7);g.fill()}}
  else{const c=Math.max(0,3-Math.floor((t-LT(17)-2.05)/.55));g.fillStyle='#ff3b30';g.beginPath();g.arc(0,-260,150+Math.sin(t*14)*8,0,7);g.fill();g.fillStyle='#fff';g.font='800 150px Inter';g.fillText(String(Math.min(3,c||1)),0,-208);g.font='800 50px Inter';g.fillText('Llamando al 112',0,-30);g.fillStyle='#ffb0aa';g.font='500 30px Inter';g.fillText('Cuenta atrás de emergencia',0,26)}
  g.fillStyle='#14161d';rr(g,-290,330,580,100,50);g.fill();g.fillStyle='#ff3b30';g.beginPath();g.arc(-240,380,38,0,7);g.fill();g.fillStyle='#8a96a8';g.font='600 30px Inter';g.fillText('Desliza para llamar',30,392);g.textAlign='left'}
function finalUI(g,t,ks){const e=ease(clamp((t-LT(21)-3.45)/.3));g.fillStyle='#07090e';g.fillRect(-332,-672,664,1344);const wg=g.createLinearGradient(0,-672,0,672);wg.addColorStop(0,'#0d1426');wg.addColorStop(1,'#050608');g.fillStyle=wg;g.fillRect(-332,-672,664,1344);
  g.textAlign='center';g.fillStyle='#fff';g.font='700 150px Inter';g.fillText('03:12',0,-330);g.fillStyle='#9aa6b8';g.font='500 34px Inter';g.fillText('jueves, 14 de noviembre',0,-262);
  g.textAlign='left';const typed=t>=LT(22);const y=-170-(1-e)*300;g.globalAlpha=e;g.fillStyle='rgba(30,36,50,.97)';rr(g,-310,y,620,typed?290:200,34);g.fill();
  g.strokeStyle='#3a8cff';g.lineWidth=5;g.beginPath();g.arc(-266,y+52,22,0,7);g.stroke();g.fillStyle='#8fb0e0';g.font='700 27px Inter';g.fillText('NUBE · ahora',-228,y+48);
  g.fillStyle='#fff';g.font='700 34px Inter';g.fillText('Nueva orden registrada',-280,y+104);g.fillStyle='#ff6a6a';g.font='600 27px Inter';g.fillText('Voz no reconocida · Salón · 03:12',-280,y+146);
  if(typed){const txt='«Nube, avísame cuando vuelva Mario.»';const n=Math.floor(clamp((t-LT(22)-.05)/1.5)*txt.length);g.fillStyle='#fff';g.font='italic 600 31px Inter';wrapTxt(g,txt.slice(0,n),-280,y+208,570,40)}
  g.globalAlpha=1}

// ================== ALTAVOZ EN PRIMER PLANO (el plano de apertura) ==================
function speakerInsert(g,t,ks,o={}){g.fillStyle='#04060a';g.fillRect(0,0,W,H);const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0a1020');bg.addColorStop(.55,'#0e1628');bg.addColorStop(1,'#05070b');g.fillStyle=bg;g.fillRect(0,0,W,H);
  // al fondo, desenfocado: el armario con una rendija negra entre las hojas
  g.save();g.filter='blur(22px)';g.fillStyle='#2a2820';g.fillRect(560,500,520,1100);g.fillStyle='#1c1a16';g.fillRect(560,500,16,1100);g.fillStyle='#030304';g.fillRect(790,540,26,1040);g.fillStyle='#4a4638';g.fillRect(740,1000,12,60);g.restore();
  g.save();g.filter='blur(26px)';g.fillStyle='rgba(140,170,230,.16)';g.fillRect(60,420,300,420);g.restore();
  // mesa
  const tg=g.createLinearGradient(0,1430,0,H);tg.addColorStop(0,'#2a1e16');tg.addColorStop(1,'#0a0705');g.fillStyle=tg;g.fillRect(0,1430,W,H-1430);g.fillStyle='rgba(120,150,220,.12)';g.fillRect(0,1430,W,5);
  const z=1+clamp(ks/6)*.08;g.save();g.translate(W/2,1480);g.scale(z,z);g.translate(-W/2,-1480);
  // reloj despertador desenfocado: 03:11 → 03:12 al despertar el altavoz
  const rg=ringAt(t),flip=t>=LT(7)+2.5&&t<LT(8)||t>=LT(0)+2.7;g.save();g.filter='blur(5px)';g.fillStyle='#050505';rr(g,120,1360,230,100,12);g.fill();g.fillStyle='#ff2a1a';g.font='80px VT';g.textAlign='left';g.fillText(o.clock||(flip?'03:12':'03:11'),138,1436);g.restore();
  drawSpeaker(g,W/2+40,1520,470,560,rg,t,{wall:1});g.restore();
  if(rg.mode!=='off'){g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(W/2+40,1060,20,W/2+40,1060,900);gg.addColorStop(0,`rgba(50,120,255,${.28*rg.i})`);gg.addColorStop(1,'rgba(50,120,255,0)');g.fillStyle=gg;g.fillRect(0,0,W,H);g.restore()}
  noise(g,.08,t)}

// ================== EL RELOJ (mide el pulso mientras finge dormir) ==================
function bpmAt(t){const a=LT(13)+1.7;if(t<a)return 64+Math.round(2*Math.sin(t*3));const k=clamp((t-a)/2.9);return Math.round(lerp(66,112,ease(k))+(k>.2?2*Math.sin(t*9):0))}
function watchInsert(g,t,ks){const bpm=bpmAt(t),hot=clamp((bpm-70)/42);g.fillStyle='#050711';g.fillRect(0,0,W,H);
  // sábana en la oscuridad
  for(let i=0;i<7;i++){const y=200+i*260,gr=g.createLinearGradient(0,y,0,y+260);gr.addColorStop(0,'#0c1224');gr.addColorStop(.5,'#16203a');gr.addColorStop(1,'#080b16');g.fillStyle=gr;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(W*.3,y-60+hash(i)*60,W*.7,y+80,W,y+10);g.lineTo(W,y+300);g.lineTo(0,y+300);g.fill()}
  const sh=hot*Math.sin(t*50)*3,br=Math.sin(t*1.6)*8;g.save();g.translate(W/2+sh,H*.5+br);g.rotate(-.2);
  // antebrazo
  const ag=g.createLinearGradient(-300,0,300,0);ag.addColorStop(0,'#3a2a24');ag.addColorStop(.5,'#8a6a58');ag.addColorStop(1,'#3a2a24');g.fillStyle=ag;rr(g,-330,-190,660,380,170);g.fill();
  g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<40;i++){g.fillRect(-300+hash(i*3)*600,-170+hash(i*7)*340,2,10+hash(i)*10)}
  // correa y caja
  g.fillStyle='#0b0c10';rr(g,-100,-230,200,460,30);g.fill();g.fillStyle='#15171e';rr(g,-170,-210,340,420,80);g.fill();g.strokeStyle='#2a2d38';g.lineWidth=4;rr(g,-170,-210,340,420,80);g.stroke();
  g.fillStyle='#000';rr(g,-148,-188,296,376,64);g.fill();
  // pantalla
  const pulse=1+.08*Math.sin(t*(bpm/60)*2*Math.PI);g.fillStyle='#ff2a3a';g.save();g.translate(-70,-100);g.scale(pulse,pulse);g.beginPath();g.moveTo(0,16);g.bezierCurveTo(-30,-12,-24,-34,0,-18);g.bezierCurveTo(24,-34,30,-12,0,16);g.fill();g.restore();
  g.fillStyle='#fff';g.font='800 96px Inter';g.textAlign='center';g.fillText(String(bpm),20,10);g.fillStyle='#ff5a64';g.font='700 30px Inter';g.fillText('LPM',20,50);
  g.strokeStyle='#ff4a58';g.lineWidth=5;g.beginPath();for(let i=0;i<=40;i++){const x=-120+i*6,ph=((t*bpm/60)-(i/40)*1.5)%1,yy=ph>0&&ph<.12?-60*Math.sin(ph/.12*Math.PI):ph>.12&&ph<.2?18*Math.sin((ph-.12)/.08*Math.PI):0;i?g.lineTo(x,100+yy):g.moveTo(x,100+yy)}g.stroke();
  g.fillStyle='#6a78a0';g.font='600 24px Inter';g.fillText('☾ Seguimiento del sueño',10,150);
  g.save();g.globalCompositeOperation='lighter';glowAt(g,0,0,520,[80,110,255],.28+.2*hot);g.restore();
  g.fillStyle='rgba(255,255,255,.06)';rr(g,-148,-188,296,150,64);g.fill();g.restore();
  const vg=g.createRadialGradient(W/2,H/2,300,W/2,H/2,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.8)');g.fillStyle=vg;g.fillRect(0,0,W,H);noise(g,.07,t)}

// ================== LA PUERTA DEL DORMITORIO (desde la cama, bajo el edredón) ==================
function doorInsert(g,t,ks){const k=clamp(ks/2.4),op=ease(k);g.fillStyle='#04050a';g.fillRect(0,0,W,H);const dx=W/2,dw=300+op*120,dtop=340,dbot=1280;
  const wall=g.createLinearGradient(0,0,0,H);wall.addColorStop(0,'#0c1220');wall.addColorStop(1,'#080b14');g.fillStyle=wall;g.fillRect(0,0,W,H);
  // luz azul del altavoz que entra por la rendija y se extiende por el suelo
  const lg=g.createLinearGradient(0,dtop,0,dbot);lg.addColorStop(0,'#1c3a78');lg.addColorStop(1,'#3a74d8');g.fillStyle=lg;g.fillRect(dx-dw/2,dtop,dw,dbot-dtop);
  g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(60,130,255,${.22+.1*Math.sin(t*3)})`;g.beginPath();g.moveTo(dx-dw/2,dbot);g.lineTo(dx+dw/2,dbot);g.lineTo(dx+dw/2+520*op,H);g.lineTo(dx-dw/2-520*op,H);g.closePath();g.fill();g.restore();
  // jambas y marco
  g.fillStyle='#10131c';g.fillRect(dx-dw/2-34,dtop-34,34,dbot-dtop+34);g.fillRect(dx+dw/2,dtop-34,34,dbot-dtop+34);g.fillRect(dx-dw/2-34,dtop-34,dw+68,34);
  // la hoja de la puerta abierta hacia la izquierda
  g.fillStyle='#0e1119';g.beginPath();g.moveTo(dx-dw/2,dtop);g.lineTo(dx-dw/2-op*210,dtop-20-op*28);g.lineTo(dx-dw/2-op*210,dbot+20+op*30);g.lineTo(dx-dw/2,dbot);g.closePath();g.fill();
  // silueta: capucha, hombros y brazos caídos; da un paso hacia la cama
  const sc=1+k*.08,sw=Math.sin(t*1.4)*3;g.save();g.translate(dx+sw,dbot);g.scale(sc,sc);g.fillStyle='#02030a';
  g.beginPath();g.moveTo(-86,0);g.lineTo(-96,-420);g.quadraticCurveTo(-110,-560,-72,-610);g.quadraticCurveTo(-60,-740,0,-760);g.quadraticCurveTo(62,-740,66,-640);g.quadraticCurveTo(110,-560,100,-420);g.lineTo(88,0);g.closePath();g.fill();
  g.fillStyle='#050612';g.beginPath();g.ellipse(2,-690,52,70,0,0,7);g.fill();
  g.restore();
  // su sombra larga sobre el suelo, hacia mí
  g.fillStyle='rgba(0,0,6,.8)';g.beginPath();g.moveTo(dx-70*sc,dbot);g.lineTo(dx+70*sc,dbot);g.lineTo(dx+160+op*120,H);g.lineTo(dx-160-op*120,H);g.closePath();g.fill();
  // borde del edredón en primer plano (respira)
  const br=Math.sin(t*1.3)*10;const eg=g.createLinearGradient(0,1560+br,0,H);eg.addColorStop(0,'#0e1426');eg.addColorStop(1,'#030409');g.fillStyle=eg;g.beginPath();g.moveTo(0,1700+br);g.bezierCurveTo(W*.25,1560+br,W*.6,1620+br,W,1540+br);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  const vg=g.createRadialGradient(W/2,H*.5,400,W/2,H*.5,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=vg;g.fillRect(0,0,W,H);noise(g,.08,t)}

// ================== DETRÁS DEL ARMARIO (la policía con una linterna) ==================
const BEAM=[[LT(19),560,900],[LT(19)+1.2,360,900],[LT(19)+2.0,300,900],[LT(19)+2.35,430,1290],[LT(19)+2.9,430,1290],[LT(19)+3.2,840,1260],[LT(19)+3.8,840,1260],[LT(19)+4.15,440,1250],[LT(20),440,1250],[LT(20)+.35,905,850],[LT(21),905,850]];
function hideBeam(t){let i=0;while(i<BEAM.length-1&&t>=BEAM[i+1][0])i++;const A=BEAM[i],B=BEAM[Math.min(i+1,BEAM.length-1)];const k=B[0]>A[0]?ease(clamp((t-A[0])/(B[0]-A[0]))):0;return [lerp(A[1],B[1],k)+Math.sin(t*2.3)*14,lerp(A[2],B[2],k)-170+Math.sin(t*1.7)*10]}
function hideInsert(g,t,ks){const L=lineAt(t),k=t-L.t;const z=1+ks*.012;g.fillStyle='#07070a';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);g.translate(0,-170);
  // ladrillo visto sin enlucir, una viga y cables: es un hueco hecho a mano detrás del armario
  const pg=g.createLinearGradient(0,200,0,1450);pg.addColorStop(0,'#6a5448');pg.addColorStop(1,'#43362e');g.fillStyle=pg;g.fillRect(0,-200,W,1650);
  for(let r=-4;r<20;r++){const y=210+r*62;for(let c=-1;c<9;c++){const x=c*135+(r%2?68:0);g.fillStyle=`rgba(${84+hash(r*9+c)*30|0},${66+hash(r*7+c)*22|0},${58+hash(r*5+c)*18|0},.9)`;g.fillRect(x+4,y+4,128,54)}}
  g.fillStyle='#2a2018';g.fillRect(0,-200,W,422);g.strokeStyle='#14110e';g.lineWidth=6;g.beginPath();g.moveTo(240,210);g.bezierCurveTo(300,500,420,520,470,200);g.stroke();
  g.fillStyle='#1e1a16';g.fillRect(0,1430,W,490);
  // marcas de rayas en la pared: una por cada noche
  g.strokeStyle='rgba(20,16,12,.9)';g.lineWidth=5;for(let gI=0;gI<4;gI++)for(let i=0;i<5;i++){const x=650+gI*80+i*11,y=560+gI%2*70;g.beginPath();g.moveTo(x,y);g.lineTo(x+(i==4?-52:2),y+(i==4?44:-0)+ (i==4?0:48)*0);g.stroke();if(i<4){g.beginPath();g.moveTo(x,y);g.lineTo(x+2,y+50);g.stroke()}}
  // agujero en la pared del fondo (comunica con otro piso)
  g.fillStyle='#010102';g.beginPath();g.moveTo(850,700);g.lineTo(980,690);g.lineTo(990,1010);g.lineTo(840,1000);g.closePath();g.fill();
  // colchón fino a rayas
  g.fillStyle='#4a5870';g.beginPath();g.moveTo(120,1230);g.lineTo(720,1210);g.lineTo(780,1440);g.lineTo(60,1470);g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=6;for(let i=0;i<9;i++){g.beginPath();g.moveTo(120+i*72,1230);g.lineTo(60+i*80,1465);g.stroke()}
  // libreta abierta sobre el colchón y un bolígrafo
  g.save();g.translate(400,1290);g.rotate(-.07);g.fillStyle='#e8e0cc';g.fillRect(-120,-60,120,130);g.fillRect(4,-60,120,130);g.strokeStyle='rgba(60,50,40,.5)';g.lineWidth=2;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-110,-40+i*18);g.lineTo(-10,-40+i*18);g.moveTo(14,-40+i*18);g.lineTo(114,-40+i*18);g.stroke()}g.fillStyle='#1a1a26';g.fillRect(70,40,70,8);g.restore();
  // botellas de plástico en fila, algunas a medias
  [0,1,2,3,4,5].forEach(i=>{const x=780+i*34-(i>2?0:0),y=1440-(i%2)*18;g.fillStyle=i%3?'rgba(150,190,220,.55)':'rgba(150,190,220,.25)';rr(g,x,y-170,38,170,14);g.fill();g.fillStyle='#d8dde4';g.fillRect(x+9,y-188,20,20);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x+6,y-150,5,120)});
  // enchufe con un cargador encendido (alguien vive aquí)
  g.fillStyle='#e8e4da';rr(g,520,1330,70,70,10);g.fill();g.fillStyle='#1a1a1a';g.fillRect(540,1350,10,18);g.fillRect(560,1350,10,18);g.fillStyle='#37ff6a';g.beginPath();g.arc(555,1385,5,0,7);g.fill();
  // el tabique falso, abierto como una puerta, en primer plano a la izquierda
  const pn=g.createLinearGradient(0,0,190,0);pn.addColorStop(0,'#5a4430');pn.addColorStop(1,'#9a7e58');g.fillStyle=pn;g.beginPath();g.moveTo(0,160);g.lineTo(190,260);g.lineTo(190,1500);g.lineTo(0,1640);g.closePath();g.fill();g.strokeStyle='rgba(20,12,6,.55)';g.lineWidth=3;for(let i=0;i<7;i++){g.beginPath();g.moveTo(24*i+10,200+i*12);g.lineTo(24*i+10,1600-i*14);g.stroke()}g.fillStyle='#d8c890';g.beginPath();g.arc(140,860,12,0,7);g.fill();g.fillStyle='#1a1a1a';for(let i=0;i<3;i++)g.fillRect(176,420+i*400,12,60);
  g.restore();
  // linterna: todo lo que no toca el haz queda a oscuras
  const [bx,by]=hideBeam(t);
  g.save();const dk=g.createRadialGradient(bx,by,60,bx,by,640);dk.addColorStop(0,'rgba(0,0,6,0)');dk.addColorStop(.55,'rgba(0,0,6,.55)');dk.addColorStop(1,'rgba(0,0,6,.97)');g.fillStyle=dk;g.fillRect(0,0,W,H);g.restore();
  g.save();g.globalCompositeOperation='lighter';const wg=g.createRadialGradient(bx,by,10,bx,by,420);wg.addColorStop(0,'rgba(255,248,225,.28)');wg.addColorStop(1,'rgba(255,248,225,0)');g.fillStyle=wg;g.fillRect(0,0,W,H);g.restore();
  // la libreta se lee de cerca al final del plano
  const rk=L.i===19?ease(clamp((k-3.9)/.7)):(L.i===20?1-ease(clamp(k/.3)):0);if(rk>.01){g.save();g.globalAlpha=rk;g.translate(W/2,H*.52);g.rotate(-.03);g.fillStyle='#ece4d0';rr(g,-380,-330,760,640,16);g.fill();g.strokeStyle='rgba(60,50,40,.35)';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-340,-250+i*58);g.lineTo(340,-250+i*58);g.stroke()}
    g.fillStyle='#17202e';g.font='italic 700 54px EBG';g.textAlign='left';[['MARIO — salón','',-262],['Sale 8:15 · vuelve 19:00','',-204],['Duerme: 1:30','',-146],['Sueño profundo: 3:40','',-88],['Alarma → pedir a Nube','',-30]].forEach(([a],i)=>g.fillText(a,-340,-210+i*58));
    g.strokeStyle='#a01820';g.lineWidth=5;g.beginPath();g.moveTo(-340,62);g.lineTo(150,50);g.stroke();g.fillStyle='#a01820';g.font='italic 700 54px EBG';g.fillText('Noche 12',-340,150);g.restore()}
  const vg=g.createRadialGradient(W/2,H/2,500,W/2,H/2,1300);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=vg;g.fillRect(0,0,W,H);noise(g,.07,t)}
// ================== PLANOS ==================
function focusOf(K,P,z=1.9){const p=K.P(...P);return p?{cx:p[0],cy:p[1],zoom:z}:{zoom:1}}
// grabación con zoom hacia un punto de la sala (el zoom se suaviza con el tiempo)
function zshot(g,t,ks,P,z0,z1,dur,P1){livingFrame(t,{});const k=ease(clamp(ks/dur));const K=cam3(hh(t,CAMC,.3));const Q=P1?P.map((v,i)=>lerp(v,P1[i],k)):P;const f=focusOf(K,Q,lerp(z0,z1,k));cctvShotWith(g,t,f)}
function cctvShotWith(g,t,f){g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,t,f);const r=ringAt(t);if(f.zoom>1&&r.mode!=='off'){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(40,90,200,${.05*r.i})`;g.fillRect(0,0,W,H);g.restore()}
  g.save();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;[[150,330,1],[W-150,330,-1],[150,H-400,1],[W-150,H-400,-1]].forEach(([x,y,d])=>{g.beginPath();g.moveTo(x,y+(y>H/2?-50:50));g.lineTo(x,y);g.lineTo(x+d*50,y);g.stroke()});g.restore();noise(g,.07,t)}
const figP=(t,y=1.2)=>{const st=evalChar(HOM,t);return [st.x,y,st.z]};
const SC={
  hook:(g,t,ks)=>speakerInsert(g,t,ks),
  hist:(g,t,ks)=>phoneFrame(g,t,{zoom:t>=LT(4)?.1*ease(clamp((t-LT(4))/1.4)):0,zy:t>=LT(4)?-90*ease(clamp((t-LT(4))/1.4)):0},g2=>histUI(g2,t,ks)),
  wardrobe:(g,t,ks)=>{livingFrame(t,{day:1});g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,t,{day:1})},
  rec:(g,t,ks)=>{livingFrame(t,{});g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,t,{zoom:1+Math.sin(t*.9)*.004});cctvShotWith(g,t,{zoom:1})},
  blue:(g,t,ks)=>zshot(g,t,ks,[SPK[0],SPK[1]+.1,SPK[2]],1.25,2.6,3.0),
  chair:(g,t,ks)=>zshot(g,t,ks,[1.7,.9,3.3],1.5,2.0,3.5),
  emerge:(g,t,ks)=>zshot(g,t,ks,[1.9,1.0,3.3],2.0,1.25,2.6,[.5,1.0,3.3]),
  speak:(g,t,ks)=>zshot(g,t,ks,[-1.2,1.05,3.6],1.7,2.1,6.5),
  speak2:(g,t,ks)=>zshot(g,t,ks,[-1.15,1.3,3.6],2.1,2.9,4.5),
  watch:(g,t,ks)=>watchInsert(g,t,ks),
  turn:(g,t,ks)=>{const f=figP(t);zshot(g,t,ks,[lerp(-.4,f[0],.7),1.1,3.0],1.8,1.3,4.0)},
  door:(g,t,ks)=>doorInsert(g,t,ks),
  sos:(g,t,ks)=>phoneFrame(g,t,{bg:'#04060c',glow:'rgba(110,160,255,.35)',zoom:.05,pre:g2=>{for(let i=0;i<6;i++){const y=100+i*320,gr=g2.createLinearGradient(0,y,0,y+300);gr.addColorStop(0,'#0a1020');gr.addColorStop(1,'#04060c');g2.fillStyle=gr;g2.beginPath();g2.moveTo(0,y);g2.bezierCurveTo(W*.3,y-70+hash(i)*60,W*.7,y+70,W,y);g2.lineTo(W,y+330);g2.lineTo(0,y+330);g2.fill()}}},g2=>sosUI(g2,t,ks)),
  retreat:(g,t,ks)=>{const f=figP(t);zshot(g,t,ks,[lerp(1.7,f[0],.8),1.1,3.1],1.3,1.7,4.0)},
  hide:(g,t,ks)=>hideInsert(g,t,ks),
  final:(g,t,ks)=>phoneFrame(g,t,{zoom:t>=LT(22)?.06+.06*ease(clamp((t-LT(22))/1.8)):0,buzz:LT(21)+3.45,glow:'rgba(60,110,255,.25)'},g2=>finalUI(g2,t,ks))};
const CCTV_SC=['rec','blue','chair','emerge','speak','speak2','turn','retreat'];
window.COVER_AT=LT(11)+.75;
window.DATE=(L,t)=>CCTV_SC.includes(L.scene)?cctvClock(t):'';
window.GLITCH=(t,L,k)=>{let a=0;if(t>T_OPEN&&t<T_OPEN+.3)a=.5;if(L.i===14&&k>2.9&&k<3.2)a=.3;if(L.i===22&&k<.4)a=.6;if(L.i===9&&k<.2)a=.4;return a};
function osd(g,t,date){if(!date)return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,15,0,7);g.fill();g.fillStyle='rgba(240,240,232,.9)';g.fillText('REC',114,270);
  g.textAlign='right';g.fillText(date,W-70,270);g.font='46px VT';g.fillText('14 NOV · SALÓN',W-70,322);g.restore()}
function COVER(g){const bg=g.createLinearGradient(0,H*.6,0,H);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,.9)');g.fillStyle=bg;g.fillRect(0,H*.6,W,H*.4);
  g.save();g.textAlign='center';g.lineJoin='round';[['NO LAS',1380,'#f2ece0',170],['DI YO',1560,'#e0162b',190]].forEach(([tx,y,c,sz])=>{g.font=`${sz}px Anton`;g.strokeStyle='#000';g.lineWidth=24;g.strokeText(tx,W/2,y);g.fillStyle=c;g.fillText(tx,W/2,y)});g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'dark',end:LT(1)}],[LT(1),'zone',{kind:'phone',end:LT(5)}],[LT(5),'zone',{kind:'indoor',end:LT(6)}],[LT(6),'zone',{kind:'dark',end:LT(21)}],[LT(21),'zone',{kind:'phone',end:TL.dur}]];
  RING.forEach(([a,b,m])=>{if(m==='listen'&&a!==LT(11)+.0)ex.push([a,'wake']);if(m==='think')ex.push([a,'think',{end:b}])});
  ex.push([LT(1)+.3,'sub',{end:LT(5)-.2}],[LT(2),'thud',{soft:1}],[LT(3),'thud',{soft:1}],[LT(4),'thud'],[LT(4)+.2,'tinnitus',{end:LT(5)-.3}]);
  ex.push([LT(1)+.8,'ptap'],[LT(2)+.05,'ptap'],[LT(3)+.05,'ptap'],[LT(4)+.05,'ptap'],[LT(2)+.1,'notify']);
  ex.push([T_DAYCLOSE+.3,'wardclose'],[LT(5)+3.65,'scrape'],[LT(5)+4.5,'bump']);
  ex.push([LT(6)+.2,'ffwd',{end:LE(6)-.25}]);
  ex.push([T_PUSH1+.05,'scrape'],[T_PUSH1+.3,'creak'],[T_PUSH2+.05,'scrape'],[T_PUSH2+.3,'creak',{long:1}]);
  ex.push([T_OPEN+.02,'bump'],[T_OPEN+.1,'wardslam']);
  ex.push([LT(7)+2.5,'heart',{end:LE(17),bpm0:62,bpm1:142}]);
  ex.push([LT(13)+1.9,'cloth'],[LT(13)+2.2,'buzz'],[LT(15)+1.15,'cloth']);
  ex.push([LT(16)+.1,'creak',{long:1}],[LT(16)+1.0,'breath3',{end:LE(16)}]);
  [0,1,2,3,4].forEach(i=>ex.push([LT(17)+.9+i*.25,'btn']));
  ex.push([LT(17)+2.05,'sosbeep',{end:LT(18)+1.7}]);
  ex.push([T_CLOSE0+.02,'creak',{long:1}],[T_CLOSE0+1.0,'wardclose']);
  ex.push([LT(19)-.1,'click'],[LT(19)+4.15,'paper'],[LT(20)+.3,'whoosh']);
  ex.push([LT(21)+3.45,'buzz'],[LT(21)+3.5,'notify']);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
