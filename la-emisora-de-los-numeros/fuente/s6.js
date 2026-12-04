// S6 · "LA EMISORA DE LOS NÚMEROS" — short vertical de terror analógico (fenómeno real de las emisoras de números + ficción).
// Cada objeto cuenta: la radio-casete del abuelo, la tabla de claves, la libreta que se escribe sola, la puerta con mirilla, la franja de luz del pasillo, el reloj.
// Cada acción tiene su sonido: sintonía, casete, lápiz, silla, golpes, cadena, pasos, apagado de la radio.
window.CINE=1;window.GRADE='rgba(255,168,84,.055)';window.COVER_TEXT=['LA EMISORA','*DE NÚMEROS*'];window.NOZOOM_ALL=1;window.SUBS=1;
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
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);// ================== HISTORIA: TIEMPOS Y ESTADOS (todo sale del tiempo) ==================
const DZ=2.55,XS=-.2,HS=.53;                        // plano de Daniel, cadera sentado
const RX0=-3.2,RX1=2.3,RZ1=3.8,RH=2.5;               // sala: la puerta de la calle está en la pared derecha
const DOORZ=[1.55,2.45],PEEPZ=2.0,PEEPY=1.62;
const T_REC=LT(2)+.9,T_PENC=LT(2)+1.9,T_RISE=LT(10)+.9,T_OFF=LT(16)+.55,T_ON2=LT(18)+1.35;
const T_KNOCK=[LT(7)+1.5,LT(7)+2.6,LT(7)+3.75];
const T_SIT=LT(16)+3.3;
// --- aguja del dial: barre en el gancho, se afina en "find" y se queda en la emisora (.62)
const STN=[.14,.31,.47,.62,.83];
const needleRaw=t=>.5+.36*Math.sin(t*1.25)+.07*Math.sin(t*4.1+1);
function needle(t){const a=LT(1),b=a+4.3;if(t<a)return needleRaw(t);if(t<b){const k=clamp((t-a)/4.3);return lerp(needleRaw(a),.62,ease(k))+.05*Math.sin(t*7)*(1-k)*(1-k)}return .62+.0015*Math.sin(t*.6)}
function radLit(t){if(t<T_OFF)return 1;if(t<T_OFF+.45)return 1-ease((t-T_OFF)/.45);if(t<T_ON2)return 0;return ease(clamp((t-T_ON2)/.9))}
const recOn=t=>(t>=T_REC&&t<T_OFF)||t>=T_ON2+.8;
function reelAng(t){let a=0;if(t>T_REC)a+=(Math.min(t,T_OFF)-T_REC)*4.2;if(t>T_ON2+.8)a+=(t-T_ON2-.8)*4.2;return a}
function radState(t){const lit=radLit(t),nd=needle(t),locked=t>=LT(1)+4.3;let eye=0;if(lit>0)eye=(locked?.84+.05*Math.sin(t*13):clamp(.42+.24*Math.sin(t*9)+.2*Math.sin(t*3.1),.05,1))*lit;
  return {lit,needle:nd,eye,ang:reelAng(t),rec:recOn(t),keyRec:recOn(t),vol:.6,on:lit>.05,t}}
// --- lámpara de escritorio: parpadea con los golpes y con cada mensaje
function lampI(t){let k=1;T_KNOCK.forEach(tk=>{const d=t-tk;if(d>0&&d<.35)k*=(Math.sin(d*90)>0?.35:.85)});
  [LT(6)+1.3,LT(10)+.05,LT(15)+1.5,LT(19)+1.75].forEach(tk=>{const d=t-tk;if(d>0&&d<.3)k*=(Math.sin(d*110)>0?.2:.9)});return k}
const dawnK=t=>t>=T_SIT&&t<LE(16)+.2?ease(clamp((t-T_SIT)/.9)):0;
function doorShake(t){let s=0;T_KNOCK.forEach(tk=>{const d=t-tk;if(d>0&&d<.5)s+=Math.sin(d*70)*Math.exp(-d*9)});return s}
// --- el pasillo: la franja de luz bajo la puerta y quién la tapa
function hallState(t){const feet=[],bz=(DOORZ[0]+DOORZ[1])/2;
  if((t>=T_KNOCK[0]-.25&&t<LT(17))||t>=LT(19)+.25)feet.push(bz-.1,bz+.1);
  const day=t>=LT(17)&&t<LT(18);return {feet,i:day?1.1:(.8+.12*Math.sin(t*23)*(feet.length?1:0)+.05*Math.sin(t*3)),day}}
// --- hora que marcan el reloj y la esquina del vídeo
function clockSec(t){if(t<LT(1))return 3*3600;if(t<LT(17))return 3*3600+(t-LT(1))*14;if(t<LT(18))return 7*3600+(t-LT(17));return 3*3600+(t-T_ON2)-(T_ON2-LT(18))*0+0}
function clockStr(t,sec=true){let s=t>=LT(18)&&t<T_ON2?2*3600+59*60+40+(t-LT(18))*(20/(T_ON2-LT(18))):clockSec(t);const f=n=>String(Math.floor(n)).padStart(2,'0');return `${f(s/3600)}:${f(s%3600/60)}${sec?':'+f(s%60):''}`}

// ================== LA RADIO-CASETE (textura 460×370, 1 unidad = 1 mm) ==================
// R = estado (radState). L = luz 0..1.1. Lo que brilla (cristal del dial, ojo mágico, piloto REC) se pinta después de oscurecer.
function radioFront(x,t,L,R){
  let g1=x.createLinearGradient(0,0,0,370);g1.addColorStop(0,'#7e5230');g1.addColorStop(.5,'#5e3a20');g1.addColorStop(1,'#432813');x.fillStyle=g1;x.fillRect(0,0,460,370);
  for(let i=0;i<46;i++){x.fillStyle=`rgba(30,14,6,${.05+.07*hash(i*1.7)})`;x.fillRect(0,hash(i*3.1)*370,460,.8+hash(i*7)*1.8)}
  x.fillStyle='#16110f';rr(x,10,10,440,350,9);x.fill();x.strokeStyle='#a89870';x.lineWidth=2;rr(x,10,10,440,350,9);x.stroke();
  // altavoz: tela con trama
  const sg=x.createLinearGradient(22,0,152,0);sg.addColorStop(0,'#2a2018');sg.addColorStop(.5,'#46372a');sg.addColorStop(1,'#241a12');x.fillStyle=sg;rr(x,22,24,132,322,8);x.fill();
  x.save();rr(x,22,24,132,322,8);x.clip();x.fillStyle='rgba(0,0,0,.5)';for(let yy=28;yy<346;yy+=5){for(let xx=24+((yy/5|0)%2)*2.5;xx<152;xx+=5)x.fillRect(xx,yy,1.7,1.7)}
  const cg=x.createRadialGradient(88,185,6,88,185,72);cg.addColorStop(0,'rgba(0,0,0,.38)');cg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=cg;x.fillRect(22,24,132,322);x.restore();
  x.strokeStyle='#a89870';x.lineWidth=2;rr(x,22,24,132,322,8);x.stroke();
  // ventana del dial (apagada)
  const dx0=168,dy0=24,dw=272,dh=88;x.fillStyle='#0a0806';rr(x,dx0-4,dy0-4,dw+8,dh+8,8);x.fill();x.fillStyle='#2a261c';x.fillRect(dx0,dy0,dw,dh);
  x.fillStyle='rgba(255,255,255,.05)';x.fillRect(dx0,dy0,dw,dh*.4);
  // ojo mágico (apagado)
  x.fillStyle='#0b0a08';x.beginPath();x.arc(408,152,27,0,7);x.fill();x.strokeStyle='#b9a878';x.lineWidth=2;x.stroke();x.fillStyle='#1b2a1c';x.beginPath();x.arc(408,152,21,0,7);x.fill();
  // botones
  const knob=(cx,cy,r,a)=>{x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(cx+3,cy+5,r,r*.92,0,0,7);x.fill();const kg=x.createRadialGradient(cx-r*.3,cy-r*.3,r*.1,cx,cy,r);kg.addColorStop(0,'#3e382f');kg.addColorStop(.7,'#14110e');kg.addColorStop(1,'#050403');x.fillStyle=kg;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
    x.strokeStyle='#bba878';x.lineWidth=2;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1.4;for(let i=0;i<18;i++){const aa=i/18*Math.PI*2;x.beginPath();x.moveTo(cx+Math.cos(aa)*r*.8,cy+Math.sin(aa)*r*.8);x.lineTo(cx+Math.cos(aa)*r*.96,cy+Math.sin(aa)*r*.96);x.stroke()}
    x.strokeStyle='#ece4d0';x.lineWidth=3;x.beginPath();x.moveTo(cx+Math.cos(a)*r*.2,cy+Math.sin(a)*r*.2);x.lineTo(cx+Math.cos(a)*r*.82,cy+Math.sin(a)*r*.82);x.stroke()};
  knob(250,178,38,-2.2+R.needle*4.4);knob(344,182,25,-1.2+R.vol*2);knob(184,180,19,.6);
  x.fillStyle='#b9a878';x.font='600 9px Inter';x.textAlign='center';x.fillText('SINTONÍA',250,226);x.fillText('VOLUMEN',344,224);x.fillText('BANDA',184,222);x.textAlign='left';x.fillText('ONDA CORTA · 4 BANDAS',168,126);
  // casete: ventana, cinta y dos carretes que giran con ang
  x.fillStyle='#0c0a09';rr(x,168,236,272,70,6);x.fill();x.fillStyle='#2a2420';rr(x,178,242,252,58,6);x.fill();
  const reel=(cx,cy,rt,a)=>{x.fillStyle='#1a1410';x.beginPath();x.arc(cx,cy,rt,0,7);x.fill();x.fillStyle='#e8e2d2';x.beginPath();x.arc(cx,cy,15,0,7);x.fill();x.fillStyle='#2a2420';x.beginPath();x.arc(cx,cy,9,0,7);x.fill();x.strokeStyle='#e8e2d2';x.lineWidth=3;for(let q=0;q<6;q++){const aa=a+q*Math.PI/3;x.beginPath();x.moveTo(cx+Math.cos(aa)*6,cy+Math.sin(aa)*6);x.lineTo(cx+Math.cos(aa)*12,cy+Math.sin(aa)*12);x.stroke()}};
  const pr=clamp((R.ang)/70);reel(238,271,17+9*(1-pr),R.ang);reel(370,271,17+9*pr,R.ang);x.strokeStyle='#1a1410';x.lineWidth=2.5;x.beginPath();x.moveTo(238,271+17+9*(1-pr));x.lineTo(238,296);x.lineTo(370,296);x.lineTo(370,271+17+9*pr);x.stroke();
  x.fillStyle='rgba(255,255,255,.05)';x.fillRect(168,236,272,26);
  // teclas
  ['●','▶','◀◀','▶▶','■'].forEach((s,i)=>{const kx=170+i*54,dn=i===0&&R.keyRec?5:0;const kg=x.createLinearGradient(0,318+dn,0,352);kg.addColorStop(0,i===0?'#c8402c':'#d8d2c2');kg.addColorStop(1,i===0?'#7a1c10':'#8a8474');x.fillStyle=kg;rr(x,kx,318+dn,48,34-dn,4);x.fill();x.strokeStyle='#1a1410';x.lineWidth=2;x.stroke();
    x.fillStyle=i===0?'#fff':'#2a2620';x.font='700 15px Inter';x.textAlign='center';x.fillText(s,kx+24,340+dn);x.textAlign='left'});
  // oscurecer por la luz de la escena
  x.save();x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(0,0,0,${clamp(1-L,0,.93)})`;x.fillRect(0,0,460,370);x.restore();
  // lo que emite luz
  const lit=R.lit;if(lit>.01){x.save();x.globalAlpha=lit;const gg=x.createLinearGradient(dx0,0,dx0+dw,0);gg.addColorStop(0,'#c98a30');gg.addColorStop(.5,'#ffe2a0');gg.addColorStop(1,'#c98a30');x.fillStyle=gg;x.fillRect(dx0,dy0,dw,dh);
    const gv=x.createLinearGradient(0,dy0,0,dy0+dh);gv.addColorStop(0,'rgba(120,60,10,.35)');gv.addColorStop(.5,'rgba(0,0,0,0)');gv.addColorStop(1,'rgba(120,60,10,.4)');x.fillStyle=gv;x.fillRect(dx0,dy0,dw,dh);
    x.strokeStyle='rgba(60,30,10,.8)';x.fillStyle='rgba(60,30,10,.9)';x.font='600 12px Inter';x.textAlign='center';const x0=dx0+14,xw=dw-28;
    [[0,'3'],[.12,'4'],[.25,'5'],[.36,'6'],[.48,'7'],[.6,'9'],[.72,'12'],[.84,'15'],[1,'20']].forEach(([u,s])=>{x.lineWidth=2;x.beginPath();x.moveTo(x0+u*xw,dy0+44);x.lineTo(x0+u*xw,dy0+62);x.stroke();x.fillText(s,x0+u*xw,dy0+78)});
    x.lineWidth=1;for(let i=0;i<=50;i++){const xx=x0+i/50*xw;x.beginPath();x.moveTo(xx,dy0+44);x.lineTo(xx,dy0+(i%5?52:58));x.stroke()}
    x.textAlign='left';x.font='700 9px Inter';x.fillText('MHz',dx0+6,dy0+16);STN.forEach(u=>{x.fillRect(x0+u*xw-1.5,dy0+22,3,8)});
    const nx=x0+R.needle*xw;x.strokeStyle='#c4120e';x.lineWidth=3;x.beginPath();x.moveTo(nx,dy0+4);x.lineTo(nx,dy0+dh-4);x.stroke();x.fillStyle='rgba(255,60,40,.5)';x.fillRect(nx-5,dy0+4,10,dh-8);
    x.restore()}
  if(R.eye>.01){const ev=R.eye;x.save();const eg=x.createRadialGradient(408,152,2,408,152,21);eg.addColorStop(0,'#f2ffe6');eg.addColorStop(.45,'#6dff6a');eg.addColorStop(1,'#0f7a26');x.globalAlpha=.55+.45*ev;x.fillStyle=eg;x.beginPath();x.arc(408,152,21,0,7);x.fill();
    const wd=lerp(1.0,.12,ev);x.globalAlpha=1;x.fillStyle='#04200a';x.beginPath();x.moveTo(408,152);x.arc(408,152,21,-Math.PI/2-wd,-Math.PI/2+wd);x.closePath();x.fill();x.restore()}
  if(R.rec){x.fillStyle='#ff2a1a';x.beginPath();x.arc(432,312,4,0,7);x.fill();x.save();x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,40,20,.35)';x.beginPath();x.arc(432,312,9,0,7);x.fill();x.restore()}
}

// ================== LA SALA (3D) ==================
// pared del fondo z=3.8 · escritorio pegado a la radio-casete (cara frontal hacia la cámara) · puerta de la calle en la pared derecha (z 1.75..2.65)
const wallX=(Q,x,z0,z1,y0,y1,c,st=.5)=>{for(let z=z0;z<z1-1e-6;z+=st){const z2=Math.min(z1,z+st);for(let y=y0;y<y1-1e-6;y+=1.25){const y2=Math.min(y1,y+1.25);quadW(Q,[[x,y,z2],[x,y2,z2],[x,y2,z],[x,y,z]],c)}}};
function doorFace(x,t,hall){x.fillStyle='#2f3c2c';x.fillRect(0,0,360,820);
  for(let i=0;i<70;i++){x.fillStyle=`rgba(0,0,0,${.03+.05*hash(i*2.3)})`;x.fillRect(hash(i*3.7)*360,0,1+hash(i*5.1)*2.4,820)}
  x.strokeStyle='rgba(10,16,10,.7)';x.lineWidth=6;[[40,50,280,300],[40,350,280,150],[40,520,280,250]].forEach(([a,b,c,d])=>{x.strokeRect(a,b,c,d)});x.strokeStyle='rgba(120,150,110,.18)';x.lineWidth=2;[[44,54,272,292],[44,354,272,142],[44,524,272,242]].forEach(([a,b,c,d])=>{x.strokeRect(a,b,c,d)});
  const brass=(cx,cy,r)=>{const g=x.createRadialGradient(cx-r*.3,cy-r*.3,1,cx,cy,r);g.addColorStop(0,'#f3df9a');g.addColorStop(.6,'#b8903a');g.addColorStop(1,'#5a4018');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
  // mirilla
  brass(180,172,17);x.fillStyle='#050505';x.beginPath();x.arc(180,172,8,0,7);x.fill();
  // cerradura de seguridad y pomo
  brass(304,390,15);x.fillStyle='#3a2a10';x.fillRect(298,383,12,14);
  x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(308,468,24,20,0,0,7);x.fill();brass(304,452,24);brass(304,452,10);
  // guarda de la cadena: carril de latón + cadena colgando hasta el marco
  x.fillStyle='#a07c34';rr(x,250,250,80,14,4);x.fill();x.strokeStyle='#5a4018';x.lineWidth=2;x.stroke();
  x.strokeStyle='#b8b8b8';x.lineWidth=3.2;for(let i=0;i<9;i++){const px=258+i*10.5,py=268+Math.sin(i*.35)*5;x.beginPath();x.ellipse(px,py,6,3.2,0,0,7);x.stroke()}
  x.fillStyle='#d9d9d9';x.beginPath();x.arc(256,264,4.5,0,7);x.fill();
  // placa del piso
  x.fillStyle='#b8903a';rr(x,132,70,96,40,4);x.fill();x.fillStyle='#3a2a10';x.font='700 26px Inter';x.textAlign='center';x.fillText('3ºB',180,100);x.textAlign='left';
  if(hall.feet.length){x.save();x.globalCompositeOperation='lighter';const gg=x.createRadialGradient(180,172,0,180,172,60);gg.addColorStop(0,'rgba(210,255,200,.8)');gg.addColorStop(.25,'rgba(190,240,170,.28)');gg.addColorStop(1,'rgba(190,240,170,0)');x.fillStyle=gg;x.fillRect(100,100,160,160);x.restore()}}
function chairQ(Q,cx,pz){const col=[96,64,40],P=(lx,ly,lz)=>[cx+lx,ly,pz+lz];
  [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(([a,b])=>lineItem(Q,[P(a,0,b),P(a,.22,b),P(a,.42,b)],col,.022,{bias:.2}));
  cube(Q,S0,cx-.23,cx+.23,.41,.46,pz-.23,pz+.23,col.map(v=>v*1.1),{bias:.1});
  cube(Q,S0,cx-.25,cx-.21,.46,1.02,pz-.23,pz+.23,col.map(v=>v*.95),{bias:.1});
  [-.2,.2].forEach(b=>lineItem(Q,[P(-.23,.46,b),P(-.23,.75,b),P(-.23,1.0,b)],col,.025,{bias:.2}))}
const chairX=t=>t<T_RISE?XS:t<T_RISE+.6?lerp(XS,-.62,ease((t-T_RISE)/.6)):t<LT(17)?-.62:XS;
function roomSet(g,t,cam,o={}){const Q=[],QF=[],R=radState(t),lamp=lampI(t),dawn=o.dawn??dawnK(t),hall=hallState(t);
  const env={lights:[],amb:.05+.07*dawn,fall:.42,tint:[1.03,.97,.9],max:1.3};
  env.lights.push({x:.2,y:1.45,z:2.6,i:1.7*lamp,on:1});env.lights.push({x:-.7,y:1.7,z:3.6,i:.32+.5*dawn,on:1});if(R.lit>.02)env.lights.push({x:.5,y:1.0,z:2.4,i:.3*R.lit,on:1});
  const wf=(g2,K,it,q)=>{if(it.d>9)return;g2.strokeStyle='rgba(0,0,0,.09)';g2.lineWidth=Math.max(1,K.F*.012/it.d);g2.beginPath();const xa=Math.min(q.x0,q.x1);for(let xx=Math.ceil(xa/.16)*.16;xx<Math.max(q.x0,q.x1);xx+=.16){const a=K.P(xx,0,RZ1),b=K.P(xx,RH,RZ1);if(a&&b){g2.moveTo(a[0],a[1]);g2.lineTo(b[0],b[1])}}g2.stroke()};
  floorWalls(Q,RX0,RX1,0,RZ1,RH,{floorF:plankF,wallF:wf,wall:[96,98,108],floor:[110,80,54],ceil:[36,34,38],noLeft:1,noRight:1});
  const wc=[88,90,100];wallX(Q,RX1,0,DOORZ[0],0,RH,wc);wallX(Q,RX1,DOORZ[1],RZ1,0,RH,wc);wallX(Q,RX1,DOORZ[0],DOORZ[1],2.05,RH,wc);
  // rodapié
  quadW(Q,[[RX0,.01,RZ1-.005],[RX0,.11,RZ1-.005],[RX1,.11,RZ1-.005],[RX1,.01,RZ1-.005]],[60,46,36],{bias:.05});
  // ventana con persiana medio abierta (luz fría de calle)
  const WP=[[-.15,2.1,RZ1-.012],[-1.0,2.1,RZ1-.012],[-.15,1.15,RZ1-.012],[-1.0,1.15,RZ1-.012]];
  Q.push({p:[WP[1],WP[0],WP[2],WP[3]],c:[0,0,0],a:0,bias:.05,f:(g2,K)=>texQuad(g2,K,WP,300,300,x=>{const sk=x.createLinearGradient(0,0,0,300);sk.addColorStop(0,lerpC([8,16,34],[250,190,120],dawn));sk.addColorStop(1,lerpC([26,44,78],[255,230,170],dawn));x.fillStyle=sk;x.fillRect(0,0,300,300);
    if(dawn<.5){x.fillStyle='rgba(235,240,250,'+(1-dawn*2)+')';x.beginPath();x.arc(210,70,22,0,7);x.fill()}x.fillStyle=lerpC([5,8,14],[90,70,60],dawn);x.fillRect(0,230,70,70);x.fillRect(120,205,90,95);x.fillRect(230,225,70,75);
    x.fillStyle='rgba(255,200,120,.8)';[[140,222],[170,232],[250,246]].forEach(([a,b])=>x.fillRect(a,b,6,8));
    x.fillStyle=lerpC([28,32,40],[120,110,100],dawn);for(let i=0;i<9;i++)x.fillRect(0,i*34,300,22);x.strokeStyle='#cfd3da';x.lineWidth=12;x.strokeRect(0,0,300,300);x.beginPath();x.moveTo(150,0);x.lineTo(150,300);x.stroke()},false)});
  // retrato del abuelo
  const PP=[[.62,1.95,RZ1-.012],[1.02,1.95,RZ1-.012],[.62,1.45,RZ1-.012],[1.02,1.45,RZ1-.012]];
  Q.push({p:[PP[0],PP[1],PP[3],PP[2]],c:[40,30,24],a:0,bias:.05,f:(g2,K,it)=>texQuad(g2,K,PP,320,400,x=>{x.fillStyle='#2a1c12';x.fillRect(0,0,320,400);x.fillStyle='#7a5a3a';x.fillRect(16,16,288,368);const pg=x.createLinearGradient(0,0,0,400);pg.addColorStop(0,'#c8b48c');pg.addColorStop(1,'#8a7452');x.fillStyle=pg;x.fillRect(30,30,260,340);
    x.fillStyle='#4a3a2a';x.beginPath();x.ellipse(160,150,58,74,0,0,7);x.fill();x.fillStyle='#d8c4a0';x.beginPath();x.ellipse(160,160,48,62,0,0,7);x.fill();x.fillStyle='#e8e0cc';x.beginPath();x.ellipse(160,106,56,22,0,Math.PI,0);x.fill();x.fillStyle='#2a2018';x.fillRect(130,160,18,5);x.fillRect(172,160,18,5);x.fillRect(138,198,44,9);x.fillStyle='#3a2e22';x.beginPath();x.moveTo(60,370);x.lineTo(80,260);x.quadraticCurveTo(160,230,240,260);x.lineTo(260,370);x.fill()},{L:clamp((it.L||.3)*1.1,0,1),fk:0,fc:[0,0,0]})});
  // estantería a la izquierda
  cube(Q,S0,-2.1,-1.2,0,1.95,3.45,3.8,[70,48,32]);for(let r=0;r<4;r++)quadW(Q,[[-2.08,.35+r*.5,3.44],[-1.22,.35+r*.5,3.44],[-1.22,.35+r*.5,3.8],[-2.08,.35+r*.5,3.8]],[40,30,22],{bias:.1});
  for(let r=0;r<4;r++)for(let i=0;i<9;i++){const h=.22+hash(r*11+i)*.18,x0=-2.05+i*.095;cube(Q,S0,x0,x0+.075,.37+r*.5,.37+r*.5+h,3.5,3.74,[[120,60,50],[60,80,110],[110,100,60],[70,90,70],[100,70,100]][(r*3+i)%5].map(v=>v*.85),{bias:.2})}
  // ---- escritorio (el frente y la pata delantera van en QF para tapar bien las piernas)
  cube(Q,S0,0,1.15,.72,.76,2.25,3.7,[92,64,42],{bias:-.05});
  cube(Q,S0,.75,1.15,0,.72,2.3,3.66,[76,52,34],{bias:-.05});quadW(Q,[[.77,.5,2.298],[1.13,.5,2.298],[1.13,.66,2.298],[.77,.66,2.298]],[54,38,26],{bias:.0});
  [[.78,.34],[.78,.6],[1.13,.34],[1.13,.6]].forEach(([a,b])=>0);
  [[.03,3.65],[.03,2.29]].forEach(([a,b])=>lineItem(Q,[[a,0,b],[a,.36,b],[a,.72,b]],[70,48,30],.05,{bias:.0}));
  lineItem(QF,[[.04,0,2.29],[.04,.36,2.29],[.04,.72,2.29]],[78,54,34],.055,{bias:.4});cube(QF,S0,0,.75,.64,.72,2.25,2.29,[84,58,38],{bias:.4});
  // ---- radio-casete: cuerpo, frente con la textura animada, interruptor, antena telescópica
  const RFx0=.26,RFx1=.72,RFy0=.75,RFy1=1.12,RFz0=2.62,RFz1=3.0;cube(Q,S0,RFx0,RFx1,RFy0,RFy1,RFz0,RFz1,[96,62,36],{bias:-.02});
  const FP=[[RFx0,RFy1,RFz0-.003],[RFx1,RFy1,RFz0-.003],[RFx0,RFy0,RFz0-.003],[RFx1,RFy0,RFz0-.003]];
  Q.push({p:[FP[0],FP[1],FP[3],FP[2]],c:[0,0,0],a:0,bias:.03,f:(g2,K,it)=>{texQuad(g2,K,FP,460,370,x=>radioFront(x,t,clamp(it.L*1.05+.05,0,1.05),R),false);
    if(R.lit>.02){const gp=K.P(.49,.96,RFz0),sc=K.F/(gp?gp[2]:3);if(gp)glowAt(g2,gp[0],gp[1],sc*.5,[255,170,70],.16*R.lit);const ep=K.P(.668,.968,RFz0);if(ep&&R.eye>.02)glowAt(g2,ep[0],ep[1],sc*.14,[90,255,110],.7*R.eye)}}});
  lineItem(Q,[[.33,1.12,2.7],[.325,1.15,2.7],[.32,1.18+(R.on?0:-.01),2.7]],[200,200,205],.012,{bias:-.1});
  lineItem(Q,[[.68,1.12,2.9],[.62,1.45,2.95],[.52,1.78,3.0]],[170,174,180],.007,{bias:-.1});
  // ---- libreta abierta sobre la mesa (a la altura exacta de la tapa) con su texto y el lápiz
  const NP=[[.23,.762,2.35],[.23,.762,2.77],[.02,.762,2.35],[.02,.762,2.77]];
  Q.push({p:[NP[0],NP[1],NP[3],NP[2]],c:[0,0,0],a:0,bias:-.08,f:(g2,K,it)=>texQuad(g2,K,NP,420,200,x=>{x.fillStyle='#e8e0c8';x.fillRect(0,0,420,200);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(208,0,4,200);x.strokeStyle='rgba(70,90,140,.45)';x.lineWidth=1.4;for(let i=1;i<9;i++){x.beginPath();x.moveTo(8,i*21);x.lineTo(204,i*21);x.moveTo(216,i*21);x.lineTo(412,i*21);x.stroke()}
    x.fillStyle='rgba(40,40,60,.8)';x.font='italic 700 16px EBG';const pg0=NBSTATE(t);pg0.rows.forEach(r=>{if(r.pg===0)x.fillText(r.shown,14+r.pg*212,24+r.row*42)});pg0.rows.forEach(r=>{if(r.pg===1)x.fillText(r.shown,224,24+r.row*42)})},{L:clamp((it.L||.3)*1.15,0,1.1),fk:0,fc:[0,0,0]})});
  // ---- reloj despertador de dígitos rojos
  cube(Q,S0,.78,.95,.76,.84,2.38,2.52,[30,30,34],{bias:-.04});
  const CP=[[.78,.84,2.378],[.95,.84,2.378],[.78,.76,2.378],[.95,.76,2.378]];
  Q.push({p:[CP[0],CP[1],CP[3],CP[2]],c:[0,0,0],a:0,bias:.03,f:(g2,K,it)=>{texQuad(g2,K,CP,170,80,x=>{x.fillStyle='#0a0606';x.fillRect(0,0,170,80);x.fillStyle='#ff3a1e';x.font='62px VT';x.textAlign='center';x.fillText(clockStr(t,false).replace(':',Math.floor(t*2)%2?':':' '),85,58);x.textAlign='left'},false);const cp=K.P(.865,.8,2.378);if(cp)glowAt(g2,cp[0],cp[1],K.F*.1/cp[2],[255,60,30],.35)}});
  // ---- lámpara articulada y su luz
  lineItem(Q,[[1.0,.76,3.2],[.97,1.1,3.12],[.74,1.42,2.98]],[40,40,44],.014,{bias:-.1});lineItem(Q,[[.74,1.42,2.98],[.4,1.52,2.84],[.2,1.46,2.7]],[40,40,44],.014,{bias:-.1});cube(Q,S0,.94,1.06,.76,.78,3.14,3.26,[30,30,34],{bias:-.1});
  Q.push({p:[[.2,1.46,2.7],[.2,1.46,2.7],[.2,1.46,2.7]],c:[0,0,0],a:0,bias:-.2,f:(g2,K,it)=>{const lp=K.P(.2,1.44,2.7);if(!lp)return;const sc=K.F/lp[2];g2.fillStyle=rgbm([40,60,40],.55+.45*lamp);g2.beginPath();g2.moveTo(lp[0]-sc*.14,lp[1]+sc*.0);g2.lineTo(lp[0]+sc*.14,lp[1]);g2.lineTo(lp[0]+sc*.06,lp[1]-sc*.1);g2.lineTo(lp[0]-sc*.06,lp[1]-sc*.1);g2.fill();glowAt(g2,lp[0],lp[1]+sc*.1,sc*.9,[255,190,110],.5*lamp)}});
  // ---- la silla
  chairQ(Q,chairX(t),DZ);
  // ---- puerta de la calle (pared derecha): marco, hoja con mirilla, cadena y pomo; franja de luz del pasillo
  [[DOORZ[0]-.07,DOORZ[0]],[DOORZ[1],DOORZ[1]+.07]].forEach(([a,b])=>quadW(Q,[[RX1-.01,0,b],[RX1-.01,2.12,b],[RX1-.01,2.12,a],[RX1-.01,0,a]],[56,40,28],{bias:.02}));quadW(Q,[[RX1-.01,2.05,DOORZ[1]],[RX1-.01,2.12,DOORZ[1]],[RX1-.01,2.12,DOORZ[0]],[RX1-.01,2.05,DOORZ[0]]],[56,40,28],{bias:.02});
  const sh=doorShake(t)*.006,LP=[[RX1-.025,2.05,DOORZ[1]+sh],[RX1-.025,2.05,DOORZ[0]+sh],[RX1-.025,0,DOORZ[1]+sh],[RX1-.025,0,DOORZ[0]+sh]];
  Q.push({p:[LP[0],LP[1],LP[3],LP[2]],c:[0,0,0],a:0,bias:.03,f:(g2,K,it)=>{texQuad(g2,K,LP,360,820,x=>doorFace(x,t,hall),{L:clamp(it.L*1.2+.05,0,1),fk:0,fc:[0,0,0]});
    const hp=K.P(RX1-.03,1.62,PEEPZ);if(hp&&hall.feet.length)glowAt(g2,hp[0],hp[1],K.F*.07/hp[2],[210,255,200],.55)}});
  Q.push({p:[[RX1-.02,0,DOORZ[0]],[RX1-.02,.04,DOORZ[0]],[RX1-.02,.04,DOORZ[1]],[RX1-.02,0,DOORZ[1]]],c:[0,0,0],a:0,bias:.0,f:(g2,K,it)=>{const P=(z,y)=>K.P(RX1-.02,y,z);const a=P(DOORZ[0],0),b=P(DOORZ[1],0),c=P(DOORZ[1],.035),d=P(DOORZ[0],.035);if(!a||!b||!c||!d)return;
    g2.save();g2.globalCompositeOperation='lighter';g2.fillStyle=hall.day?`rgba(255,235,170,${.9*hall.i})`:`rgba(190,235,170,${.62*hall.i})`;g2.beginPath();g2.moveTo(a[0],a[1]);g2.lineTo(b[0],b[1]);g2.lineTo(c[0],c[1]);g2.lineTo(d[0],d[1]);g2.fill();g2.restore();
    hall.feet.forEach(z=>{const p0=P(z-.055,0),p1=P(z+.055,0),p2=P(z+.055,.036),p3=P(z-.055,.036);if(p0&&p1&&p2&&p3){g2.fillStyle='rgba(0,0,0,.92)';g2.beginPath();g2.moveTo(p0[0],p0[1]);g2.lineTo(p1[0],p1[1]);g2.lineTo(p2[0],p2[1]);g2.lineTo(p3[0],p3[1]);g2.fill()}});
    // reflejo de esa luz sobre el suelo, dentro de la sala
    g2.save();g2.globalCompositeOperation='lighter';const f0=P(DOORZ[0]+.06,0),f1=P(DOORZ[1]-.06,0),e0=K.P(RX1-.6,0,DOORZ[0]+.2),e1=K.P(RX1-.6,0,DOORZ[1]-.2);if(f0&&f1&&e0&&e1){const gr=g2.createLinearGradient(f0[0],f0[1],e0[0],e0[1]);gr.addColorStop(0,hall.day?`rgba(255,225,150,${.22*hall.i})`:`rgba(160,220,150,${.16*hall.i})`);gr.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=gr;g2.beginPath();g2.moveTo(f0[0],f0[1]);g2.lineTo(f1[0],f1[1]);g2.lineTo(e1[0],e1[1]);g2.lineTo(e0[0],e0[1]);g2.fill()}g2.restore()}});
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env,QF,R,lamp,hall}}
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}

// ================== LA LIBRETA: lo que se va escribiendo y cuándo ==================
// A1Z26: cada letra lleva su número encima. La libreta se escribe también sola (la mano de Daniel no puede parar).
const NBR=[
 {pg:0,row:0,raw:'4 7 9   0 2 1',t0:LT(2)+2.2,dt:.38,tn:0},
 {pg:0,row:1,words:'DANIEL',t0:LT(5)+1.2,dt:.5,tn:LT(4)},
 {pg:0,row:2,words:'NO ABRAS',t0:LT(6)+.15,dt:.09,tn:LT(4)},
 {pg:0,row:3,words:'LA PUERTA',t0:LT(6)+.85,dt:.07,tn:LT(4)},
 {pg:1,row:0,words:'NO ES TU',t0:LT(9)+.3,dt:.2,tn:LT(8)},
 {pg:1,row:1,words:'VECINA',t0:LT(9)+2.0,dt:.17,tn:LT(8)},
 {pg:1,row:2,words:'YA TIENE',t0:LT(15)+.15,dt:.1,tn:LT(14)},
 {pg:1,row:3,words:'TU VOZ',t0:LT(15)+.95,dt:.1,tn:LT(14)}];
const pair=c=>c===' '?'':String(c.charCodeAt(0)-64).padStart(2,'0');
function NBSTATE(t){const rows=NBR.map(r=>{const s=r.raw||r.words,n=t<r.t0?0:Math.min(s.length,Math.floor((t-r.t0)/r.dt)+1);return {pg:r.pg,row:r.row,raw:!!r.raw,src:s,n,tn:r.tn,t0:r.t0,dt:r.dt,shown:s.slice(0,n),done:n>=s.length,active:n>0&&n<s.length||(n>=s.length&&t<r.t0+(s.length-1)*r.dt+.6)}});
  const act=rows.filter(r=>r.n>0&&t<r.t0+(r.src.length-1)*r.dt+.55&&(r.n<r.src.length||t<r.t0+(r.src.length-1)*r.dt+.5)).pop();return {rows,act}}

// ================== DANIEL ==================
const DANC=Object.assign({},NARR,{surf:'wood'});
const SEATF=[[.4,.08],[.33,.08]],XD=RX1-.22;      // pies bajo la mesa; XD = donde se queda ante la puerta (nariz a un palmo de la mirilla)
const DAN=mkChar(DANC,{x:XS,z:DZ,hy:HS,f:1,lean:.3,head:1,tilt:.1,feet:SEATF,hands:[W0(.12,.79),W0(.5,.93)],item:null,hs:'none',light:0},[
 // línea 1: sintoniza con la mano derecha (la lejana) en el botón; la izquierda descansa en el borde de la mesa
 {t:LT(1)+1.0,dur:.7,set:{hands:[null,W0(.5,.97)]}},{t:LT(1)+2.0,dur:.8,set:{hands:[null,W0(.5,.9)],lean:.32}},{t:LT(1)+3.0,dur:.7,set:{hands:[null,W0(.5,.96)]}},{t:LT(1)+4.0,dur:.4,set:{hands:[null,W0(.51,.93)]}},
 {t:LT(1)+4.7,dur:.5,set:{hands:[null,W0(.2,.82)],lean:.22,tilt:.06}},
 // línea 2: pulsa REC con la izquierda (cerca de la cámara), coge el lápiz con la derecha y empieza a apuntar
 {t:LT(2)+.1,dur:.45,set:{hands:[W0(.45,.8),null],lean:.34}},{t:T_REC-.1,dur:.1,set:{hands:[W0(.45,.765),null]},snd:[[.1,'recclick']]},{t:T_REC+.12,dur:.14,set:{hands:[W0(.45,.795),null]}},
 {t:T_REC+.35,dur:.5,set:{hands:[W0(.1,.79),W0(.14,.83)],lean:.26,tilt:.12}},
 {t:T_PENC,dur:.5,set:{hands:[null,W0(.15,.83)],lean:.28}},{t:LT(2)+2.5,dur:.9,set:{hands:[null,W0(.16,.83)]}},{t:LT(2)+3.6,dur:.9,set:{hands:[null,W0(.14,.83)]}},
 // líneas 3..6 sigue escribiendo (entra la libreta). Línea 7: el primer golpe lo deja helado
 {t:LT(6)+1.0,dur:.4,set:{hands:[null,W0(.17,.83)],lean:.2}},
 {t:T_KNOCK[0]-.05,dur:.28,set:{hands:[W0(.12,.79),W0(.17,.80)],lean:.02,tilt:-.1}},
 {t:T_KNOCK[1]-.05,dur:.2,set:{lean:-.02}},{t:T_KNOCK[2]-.05,dur:.2,set:{lean:-.04,tilt:-.12}},
 // línea 9: la mano sigue escribiendo sola mientras mira la puerta
 {t:LT(9)+.2,dur:.4,set:{hands:[null,W0(.15,.83)],lean:.0}},{t:LT(9)+1.3,dur:.7,set:{hands:[null,W0(.17,.83)]}},{t:LT(9)+2.4,dur:.7,set:{hands:[null,W0(.15,.83)]}},
 // se levanta: deja el lápiz sobre la libreta, empuja la silla hacia atrás y se pone de pie sin rozar la mesa
 {t:T_RISE-.3,dur:.3,set:{hands:[null,W0(.15,.775)]},snd:[[.25,'pencildrop']]},
 {t:T_RISE,dur:.65,set:{x:XS+.05,hy:.93,lean:.14,tilt:0,feet:[[XS+.1,.08],[XS+.0,.08]],hands:[L0(.1,.84),L0(.06,.84)]},snd:[[.05,'scrape'],[.15,'creak'],[.45,'cloth']]},
 {t:T_RISE+.72,dur:.4,step:1,set:{z:2.27,feet:[[XS+.1,.08],[XS+.0,.08]]},snd:[[.2,'step',{surf:'wood',soft:1}]]},{t:T_RISE+1.17,dur:.38,step:1,set:{z:2.0,lean:.07},snd:[[.2,'step',{surf:'wood',soft:1}]]},
 // cruza la sala por delante de la mesa (carril z=2.0, sin rozar el escritorio) hasta la mirilla
 {t:T_RISE+1.65,walk:{to:XD,z:PEEPZ,v:1.5,surf:'wood',creak:1}},
 {t:LT(11)+1.85,dur:.4,set:{lean:.1,tilt:.04,hy:.93,hands:[W0(RX1-.04,1.3),L0(.04,.86)]}},
 // línea 14: pegado a la puerta; al acabar la frase se gira y se aleja
 {t:LT(14)+3.5,dur:.3,flip:1,step:1,set:{f:-1,head:1,x:XD-.1,lean:.06,tilt:0,feet:[[XD-.15,.08],[XD-.22,.08]],hands:[L0(.06,.84),L0(.02,.84)]},snd:[[.1,'step',{surf:'wood',soft:1}]]},
 {t:LT(14)+3.85,walk:{to:XS+.05,z:2.0,v:1.5,surf:'wood'}},
 {t:LT(15)+.55,dur:.3,flip:1,step:1,set:{f:1,x:XS+.05,feet:[[XS+.1,.08],[XS,.08]]},snd:[[.1,'step',{surf:'wood',soft:1}]]},
 {t:LT(15)+.9,dur:.35,step:1,set:{z:2.27},snd:[[.15,'step',{surf:'wood',soft:1}]]},{t:LT(15)+1.28,dur:.3,step:1,set:{z:DZ,lean:.1},snd:[[.1,'step',{surf:'wood',soft:1}]]},
 {t:LT(16)-.15,dur:.5,set:{lean:.42,hands:[W0(.325,1.115),L0(.05,.84)]}},{t:T_OFF-.08,dur:.08,set:{hands:[W0(.325,1.1),null]}},{t:T_OFF+.12,dur:.32,set:{hands:[W0(.3,1.2),null],lean:.2}},
 // "No abrí": vuelve a la puerta y se deja caer al suelo con la espalda contra ella
 {t:LT(16)+1.2,dur:.35,step:1,set:{z:2.27,lean:.06,hands:[L0(.06,.86),L0(-.02,.88)]},snd:[[.15,'step',{surf:'wood',soft:1}]]},{t:LT(16)+1.55,dur:.32,step:1,set:{z:2.0},snd:[[.15,'step',{surf:'wood',soft:1}]]},
 {t:LT(16)+1.9,walk:{to:XD,z:PEEPZ,v:1.65,surf:'wood'}},
 {t:T_SIT,dur:.3,flip:1,step:1,set:{f:-1,x:XD,feet:[[XD-.05,.08],[XD-.12,.08]]},snd:[[.1,'step',{surf:'wood',soft:1}]]},
 {t:T_SIT+.3,dur:.75,set:{hy:.16,x:XD,lean:-.1,tilt:.5,feet:[[XD-.52,.08],[XD-.6,.08]],hands:[W0(XD-.3,.54),W0(XD-.36,.58)]},snd:[[.45,'thud'],[.5,'cloth']]},
 // al día siguiente a las tres: otra vez sentado ante la radio (el corte se oculta con la mirilla de día)
 {t:LT(17)+.3,dur:.02,set:{x:XS,z:DZ,hy:HS,f:1,lean:.12,tilt:.04,feet:SEATF,hands:[W0(.12,.79),W0(.16,.79)]}},
 {t:T_ON2-.1,dur:.2,set:{lean:.0,tilt:-.12}},{t:T_ON2+.8,dur:.5,set:{lean:-.04,tilt:-.1}}]);
const danScared=t=>(t>=T_KNOCK[0]&&t<T_RISE+1.6)||(t>=LT(11)+2.2&&t<T_SIT+1)||t>=T_ON2;
function figVisible(t){return !(t>=LT(17)&&t<LT(17)+.3)}

// ================== FOTOGRAMA 3D + RECORTES ==================
const CAMD={x:.3,y:1.45,z:.5,yaw:0,pitch:-.2,F:1000},CAMW={x:.4,y:1.75,z:-1.0,yaw:.33,pitch:-.2,F:620};
const [CB,cbx]=OFF(W,H);
const writing=t=>t>=T_PENC+.2&&t<T_KNOCK[0]-.1&&!(t>=LT(3)&&t<LT(7));
const penHeld=t=>t>=T_REC+.35&&t<T_RISE-.05;
function roomFrame(t,cam,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);const cm=hh(t,cam,o.hhA??.25);
  T_KNOCK.forEach(tk=>{const d=t-tk;if(d>0&&d<.4){const a=Math.exp(-d*10)*Math.sin(d*60);cm.x+=a*.012;cm.y+=a*.008}});
  const r=roomSet(cbx,t,cm,o),K=r.K,R=r.R;
  if(figVisible(t)){const inv=(t>=LT(8)&&t<T_RISE-.3);const st=charState(DAN,t,{breath:1,type:writing(t),shake:inv?.003:0});st.scared=danScared(t);
    drawPerson(cbx,K,st,DANC,{dark:.3,src:lsrc(K,[[.2,1.45,2.6,[255,190,110],.42*r.lamp],[-.6,1.7,3.7,[130,170,255],.12+.3*dawnK(t)],[.5,1.0,2.45,[255,170,80],.2*R.lit]])},t);r.st=st}
  drawWorld(cbx,K,r.QF,r.env);
  // lápiz: en la mano que escribe, o apoyado sobre la libreta / en su sitio
  const pen=(a,b,w)=>{const p=K.P(...a),q=K.P(...b);if(!p||!q)return;cbx.save();cbx.lineCap='round';cbx.strokeStyle='#1a1208';cbx.lineWidth=w*K.F/p[2]*1.6;cbx.beginPath();cbx.moveTo(p[0],p[1]);cbx.lineTo(q[0],q[1]);cbx.stroke();cbx.strokeStyle='#d4a82c';cbx.lineWidth=w*K.F/p[2];cbx.beginPath();cbx.moveTo(p[0],p[1]);cbx.lineTo(q[0],q[1]);cbx.stroke();cbx.restore()};
  if(r.st&&penHeld(t)){const h=r.st.hands[1].w;pen([h[0]-.03,h[1]+.035,DZ],[h[0]+.06,h[1]-.065,DZ],.008)}
  else if(t>=T_RISE-.05)pen([.04,.763,2.47],[.2,.763,2.6],.008);else pen([.1,.763,2.9],[.1,.763,3.06],.008);
  return K}
function camLook6(g,o={}){g.save();g.translate(W/2,H/2);const z=o.zoom||1;g.scale(z,z);const cx=clamp(o.cx??W/2,W/(2*z),W-W/(2*z)),cy=clamp(o.cy??H/2,H/(2*z),H-H/(2*z));g.translate(-cx,-cy);g.filter=`contrast(1.08) saturate(.92) brightness(${o.br??1.15})`;g.drawImage(CB,0,0);g.filter='none';g.restore()}
function zshot6(g,t,ks,cam,P0,z0,z1,dur,P1,o={}){const K=roomFrame(t,cam,o),k=ease(clamp(ks/dur)),P=P1?P0.map((v,i)=>lerp(v,P1[i],k)):P0,p=K.P(...P);g.fillStyle='#000';g.fillRect(0,0,W,H);camLook6(g,{zoom:lerp(z0,z1,k),cx:p?p[0]:W/2,cy:p?p[1]:H/2,br:o.br})}
const danP=(t,y=1.0)=>{const st=evalChar(DAN,t);return [st.x,y,st.z]};

// ================== ENVOLVENTES DE VOZ (sincronía de labios y de la puerta) ==================
const envAt=(i,t)=>{const a=(window.ENVD||{})[i];if(!a)return 0;const k=(t-LT(i))*50;if(k<0||k>=a.length-1)return 0;const j=Math.floor(k);return lerp(a[j],a[j+1],k-j)};

// ================== PLANOS DE LA RADIO (dial, casete) ==================
function radioClose(g,t,ks,o){g.fillStyle='#07050a';g.fillRect(0,0,W,H);const R=radState(t),sc=lerp(o.s0,o.s1,ease(clamp(ks/(o.dur||5))));
  // arriba: tapa del mueble y pared; abajo: la mesa
  g.fillStyle='#0b0907';g.fillRect(0,0,W,H);const tg=g.createLinearGradient(0,0,0,H*.45);tg.addColorStop(0,'#08070a');tg.addColorStop(1,'#1c120a');g.fillStyle=tg;g.fillRect(0,0,W,H*.5);
  g.save();g.translate(W/2+Math.sin(t*1.3)*3,H/2+Math.cos(t*1.1)*3);g.scale(sc,sc);g.translate(-o.cx,-o.cy);
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(-300,370,1100,300);g.fillStyle='#2a1c12';g.fillRect(-300,372,1100,400);
  g.save();g.beginPath();g.rect(0,0,460,370);g.clip();radioFront(g,t,o.L??.95,R);g.restore();
  // lomo del mueble: franja superior y laterales
  const wg=g.createLinearGradient(0,-60,0,0);wg.addColorStop(0,'#2a1a0e');wg.addColorStop(1,'#7e5230');g.fillStyle=wg;g.fillRect(-100,-60,660,60);g.fillStyle='#4a2e18';g.fillRect(-100,0,100,370);g.fillRect(460,0,100,370);
  // antena
  g.strokeStyle='#bfc3c9';g.lineWidth=4;g.beginPath();g.moveTo(420,-60);g.lineTo(380,-520);g.stroke();
  g.restore();
  // brillo cálido del dial sobre todo y viñeta
  if(R.lit>.02){g.save();g.globalCompositeOperation='lighter';const gp=[W/2+(300-o.cx)*sc,H/2+(70-o.cy)*sc];glowAt(g,gp[0],gp[1],sc*220,[255,170,70],.16*R.lit);glowAt(g,W/2+(408-o.cx)*sc,H/2+(152-o.cy)*sc,sc*70,[90,255,110],.5*R.eye);g.restore()}
  const vg=g.createRadialGradient(W/2,H/2,300,W/2,H/2,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.78)');g.fillStyle=vg;g.fillRect(0,0,W,H);noise(g,.07,t)}

// ================== LA TABLA DE CLAVES (tapa trasera de la radio) ==================
function keyInsert(g,t,ks,L){const k=ease(clamp(ks/(LD(4)+.9)));g.fillStyle='#0a0705';g.fillRect(0,0,W,H);
  const lamp=lampI(t);g.save();g.translate(W/2,H/2);const z=lerp(.96,1.1,k);g.scale(z,z);g.rotate(lerp(.02,-.012,k));g.translate(-W/2,-H/2+lerp(-60,90,k));
  // tapa de contrachapado oscuro, con ranuras de ventilación, tornillos y la etiqueta
  const wg=g.createLinearGradient(0,0,W,H);wg.addColorStop(0,'#3a2616');wg.addColorStop(1,'#241608');g.fillStyle=wg;g.fillRect(-100,-200,W+200,H+400);
  for(let i=0;i<70;i++){g.fillStyle=`rgba(10,5,0,${.06+.08*hash(i*1.9)})`;g.fillRect(-100,hash(i*3.3)*H*1.2-100,W+200,1+hash(i*7.7)*2.5)}
  g.fillStyle='#0b0805';for(let i=0;i<9;i++){rr(g,150+i*92,150,48,10,5);g.fill()}
  [[90,110],[W-90,110],[90,1650],[W-90,1650]].forEach(([x,y])=>{const sg=g.createRadialGradient(x-5,y-5,2,x,y,28);sg.addColorStop(0,'#cfc9b8');sg.addColorStop(1,'#4a4538');g.fillStyle=sg;g.beginPath();g.arc(x,y,26,0,7);g.fill();g.strokeStyle='#1a1610';g.lineWidth=5;g.beginPath();g.moveTo(x-17,y+4);g.lineTo(x+17,y-4);g.stroke()});
  g.fillStyle='#b9b09a';rr(g,320,280,440,130,8);g.fill();g.fillStyle='#2a2418';g.font='700 38px Inter';g.textAlign='center';g.fillText('ONDA CORTA',540,334);g.font='500 26px Inter';g.fillText('220 V · 18 W · Nº 4417',540,376);
  // hoja amarillenta pegada con cinta
  g.save();g.translate(540,1010);g.rotate(-.025);g.fillStyle='rgba(0,0,0,.5)';g.filter='blur(14px)';g.fillRect(-418,-548,860,1130);g.filter='none';
  const pg=g.createLinearGradient(0,-560,0,560);pg.addColorStop(0,'#d9c590');pg.addColorStop(1,'#b8a06a');g.fillStyle=pg;g.fillRect(-430,-560,860,1120);
  for(let i=0;i<40;i++){g.fillStyle=`rgba(90,60,20,${.02+.04*hash(i)})`;g.beginPath();g.arc(-420+hash(i*5)*840,-550+hash(i*9)*1100,10+hash(i*3)*40,0,7);g.fill()}
  g.fillStyle='#1d2a55';g.font='italic 700 58px EBG';g.textAlign='center';g.fillText('CLAVE · A  =  01',0,-480);g.strokeStyle='#1d2a55';g.lineWidth=3;g.beginPath();g.moveTo(-330,-455);g.lineTo(330,-455);g.stroke();
  const cols=5;for(let i=0;i<26;i++){const c=i%cols,r=Math.floor(i/cols),x=-340+c*170,y=-340+r*165,ch=String.fromCharCode(65+i);
    g.fillStyle='#1d2a55';g.font='italic 700 88px EBG';g.textAlign='center';g.fillText(ch,x,y+30);g.font='italic 600 42px EBG';g.fillStyle='#3a4d8a';g.fillText(String(i+1).padStart(2,'0'),x,y+80)}
  // las letras de su nombre quedan señaladas en rojo, con tinta
  const mark=clamp((ks-LD(4)*.45)/1.2);if(mark>0){g.strokeStyle='#a01820';g.lineWidth=5;g.globalAlpha=mark;['D','A','N','I','E','L'].forEach(ch=>{const i=ch.charCodeAt(0)-65,c=i%cols,r=Math.floor(i/cols),x=-340+c*170,y=-340+r*165;g.beginPath();g.ellipse(x,y-4,58,70,-.1+hash(i)*.2,0,7*mark);g.stroke()});g.globalAlpha=1}
  g.fillStyle='#4a3a20';g.font='italic 600 40px EBG';g.textAlign='center';g.fillText('no perder — T.',0,520);
  // cintas marrones en las esquinas
  g.fillStyle='rgba(150,110,50,.85)';[[-430,-560,-.6],[430,-560,.6],[-430,560,.6],[430,560,-.6]].forEach(([x,y,a])=>{g.save();g.translate(x,y);g.rotate(a);g.fillRect(-60,-22,120,44);g.restore()});
  g.restore();g.restore();
  // luz de linterna de móvil que recorre la hoja
  const bx=lerp(240,820,ease(clamp(k*1.1))),by=lerp(1250,880,k);const dk=g.createRadialGradient(bx,by,80,bx,by,820);dk.addColorStop(0,'rgba(0,0,0,0)');dk.addColorStop(.6,'rgba(0,0,0,.4)');dk.addColorStop(1,'rgba(0,0,0,.88)');g.fillStyle=dk;g.fillRect(0,0,W,H);
  g.save();g.globalCompositeOperation='lighter';const wl=g.createRadialGradient(bx,by,10,bx,by,520);wl.addColorStop(0,'rgba(255,226,170,.28)');wl.addColorStop(1,'rgba(255,226,170,0)');g.fillStyle=wl;g.fillRect(0,0,W,H);g.restore();
  g.fillStyle=`rgba(0,0,0,${(1-lamp)*.6})`;g.fillRect(0,0,W,H);noise(g,.07,t)}

// ================== LA LIBRETA (plano cenital con la mano que escribe) ==================
const SKIN=[206,160,130],HOOD=[58,62,76];
function capsule(g,x1,y1,x2,y2,w,c0,c1){g.save();g.lineCap='round';g.strokeStyle=c0;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=c1;g.lineWidth=w*.72;g.beginPath();g.moveTo(x1-1,y1-3);g.lineTo(x2-1,y2-3);g.stroke();g.restore()}
function handPencil(g,tx,ty,t,o={}){const sh=(o.shake||0),jx=Math.sin(t*37)*sh,jy=Math.sin(t*29+1)*sh;tx+=jx;ty+=jy;const dir=[.5,.866],nrm=[-.866,.5],A=s=>[tx+dir[0]*s*640,ty+dir[1]*s*640];
  // sombra de la mano sobre el papel
  if(!o.only){g.save();g.filter='blur(10px)';g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(tx+250,ty+420,170,120,.9,0,7);g.fill();g.restore()}
  // manga de la sudadera, entrando por abajo a la derecha
  const w0=A(.95);if(!o.only){g.save();g.lineCap='round';g.strokeStyle=rgbm(HOOD,.55);g.lineWidth=180;g.beginPath();g.moveTo(w0[0],w0[1]);g.lineTo(w0[0]+300,w0[1]+460);g.stroke();g.strokeStyle=rgbm(HOOD,1);g.lineWidth=150;g.beginPath();g.moveTo(w0[0]-4,w0[1]);g.lineTo(w0[0]+296,w0[1]+456);g.stroke();g.strokeStyle=rgbm(HOOD,.45);g.lineWidth=14;g.beginPath();g.arc(w0[0]-10,w0[1]-10,78,.5,2.6);g.stroke();g.restore()}
  // lápiz (amarillo) con la punta
  const p0=A(0),p1=A(.02),p2=A(.07),p3=A(1.0);g.save();g.lineCap='butt';g.strokeStyle='#1a1208';g.lineWidth=30;g.beginPath();g.moveTo(p2[0],p2[1]);g.lineTo(p3[0],p3[1]);g.stroke();g.strokeStyle='#d8aa2a';g.lineWidth=24;g.beginPath();g.moveTo(p2[0],p2[1]);g.lineTo(p3[0],p3[1]);g.stroke();g.strokeStyle='rgba(255,230,140,.55)';g.lineWidth=7;g.beginPath();g.moveTo(p2[0]-3,p2[1]-3);g.lineTo(p3[0]-3,p3[1]-3);g.stroke();
  g.fillStyle='#d8b078';g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p2[0]+nrm[0]*12,p2[1]+nrm[1]*12);g.lineTo(p2[0]-nrm[0]*12,p2[1]-nrm[1]*12);g.closePath();g.fill();g.fillStyle='#2a2a2e';g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0]+nrm[0]*5,p1[1]+nrm[1]*5);g.lineTo(p1[0]-nrm[0]*5,p1[1]-nrm[1]*5);g.closePath();g.fill();g.restore();
  if(o.only)return;
  // dorso de la mano y dedos que sujetan el lápiz
  const sk=rgbm(SKIN,.62),sk2=rgbm(SKIN,1.05),bh=A(.8);g.save();g.translate(bh[0]+nrm[0]*-10,bh[1]+nrm[1]*-10);g.rotate(Math.atan2(dir[1],dir[0]));g.fillStyle=sk;g.beginPath();g.ellipse(0,0,150,92,0,0,7);g.fill();const hg=g.createRadialGradient(-20,-30,10,0,0,150);hg.addColorStop(0,sk2);hg.addColorStop(1,sk);g.fillStyle=hg;g.beginPath();g.ellipse(-4,-6,142,84,0,0,7);g.fill();
  g.strokeStyle='rgba(90,50,30,.35)';g.lineWidth=3;for(let q=0;q<3;q++){g.beginPath();g.moveTo(-90+q*30,-20);g.quadraticCurveTo(-60+q*30,10,-30+q*30,60);g.stroke()}g.restore();
  const th=A(.36),ix=A(.3),thB=A(.66),ixB=A(.7);capsule(g,thB[0]-nrm[0]*50,thB[1]-nrm[1]*50,th[0]+nrm[0]*10,th[1]+nrm[1]*10,40,sk,sk2);capsule(g,ixB[0]+nrm[0]*60,ixB[1]+nrm[1]*60,ix[0]-nrm[0]*2,ix[1]-nrm[1]*2,36,sk,sk2);
  g.fillStyle='rgba(255,230,210,.5)';[th,ix].forEach(p=>{g.beginPath();g.arc(p[0],p[1],10,0,7);g.fill()})}
function notebookInsert(g,t,ks,o={}){g.fillStyle='#0b0705';g.fillRect(0,0,W,H);const lamp=lampI(t),S=NBSTATE(t),k=ease(clamp(ks/(o.span||5)));
  // mesa de madera
  const mg=g.createLinearGradient(0,0,W,H);mg.addColorStop(0,'#3a2616');mg.addColorStop(1,'#1c1008');g.fillStyle=mg;g.fillRect(0,0,W,H);for(let i=0;i<50;i++){g.fillStyle=`rgba(8,4,0,${.06+.08*hash(i*2.1)})`;g.fillRect(0,hash(i*3.7)*H,W,1+hash(i*9.1)*3)}
  g.save();g.translate(W/2+(o.dx||0),H/2-50+(o.dy||0));const z=lerp(.98,1.1,k)*(o.zoom||1);g.scale(z,z);g.rotate(-.045+Math.sin(t*.7)*.002);
  // sombra y libreta abierta: dos páginas con las rayas, el margen y el lomo de espiral
  g.fillStyle='rgba(0,0,0,.55)';g.filter='blur(18px)';g.fillRect(-500,-380,1020,800);g.filter='none';
  for(let pgI=0;pgI<2;pgI++){const x0=pgI?10:-510;const pgG=g.createLinearGradient(x0,0,x0+500,0);pgG.addColorStop(pgI?0:1,'#c9bb94');pgG.addColorStop(pgI?1:0,'#ece2c6');g.fillStyle=pgG;g.fillRect(x0,-390,500,780);
    g.strokeStyle='rgba(60,80,140,.4)';g.lineWidth=2;for(let i=0;i<14;i++){g.beginPath();g.moveTo(x0+8,-340+i*56);g.lineTo(x0+492,-340+i*56);g.stroke()}g.strokeStyle='rgba(180,50,60,.45)';g.lineWidth=2.5;g.beginPath();g.moveTo(x0+(pgI?44:456),-390);g.lineTo(x0+(pgI?44:456),390);g.stroke()}
  g.fillStyle='#14100c';g.fillRect(-6,-390,16,780);g.strokeStyle='#bfc3c9';g.lineWidth=5;for(let i=0;i<13;i++){g.beginPath();g.ellipse(2,-360+i*60,14,8,0,0,7);g.stroke()}
  // texto: cada fila tiene la pareja de números encima y la letra a lápiz debajo
  S.rows.forEach(r=>{const x0=r.pg?10:-510,base=x0+(r.pg?64:30),y=-330+r.row*190,vis=t>=r.tn;if(!vis&&!r.n)return;
    if(r.raw){g.font='italic 700 74px EBG';g.fillStyle='#262630';g.textAlign='left';for(let i=0;i<r.n;i++){const ti=r.t0+i*r.dt,a=clamp((t-ti)/.08);g.globalAlpha=a;g.fillText(r.src[i],base+i*36+(hash(i)-.5)*4,y+90+(hash(i*3)-.5)*5)}g.globalAlpha=1;return}
    const colW=52;for(let i=0;i<r.src.length;i++){const c=r.src[i];if(c===' ')continue;const cx=base+i*colW;g.font='italic 600 28px EBG';g.fillStyle='#2a3f78';g.textAlign='center';g.fillText(pair(c),cx,y+28);
      if(i<r.n){const ti=r.t0+i*r.dt,a=clamp((t-ti)/.07),jx=(hash(i*7+r.row)-.5)*4,jy=(hash(i*5+r.pg)-.5)*5;g.globalAlpha=a;g.font='italic 700 68px EBG';g.fillStyle='#2a2a32';g.fillText(c,cx+jx,y+104+jy);g.globalAlpha=a*.4;g.fillText(c,cx+jx+1.2,y+104+jy+.9);g.globalAlpha=1}}
    g.textAlign='left'});
  // subrayado rojo con el golpe de cada mensaje
  const red=(x0,x1,y,a)=>{if(a<=0)return;g.strokeStyle='#a01820';g.lineWidth=6;g.globalAlpha=Math.min(1,a);g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo((x0+x1)/2,y+8,x0+(x1-x0)*Math.min(1,a),y-4);g.stroke();g.globalAlpha=1};
  red(-480,-60,-330+3*190+135,(t-(LT(6)+1.35))/.25);red(40,460,-330+1*190+135,(t-(LT(10)+.1))/.25);red(40,460,-330+3*190+135,(t-(LT(15)+1.35))/.2);
  // la mano que escribe (si hay una letra en curso): sigue a la punta del lápiz
  const act=S.act;const hv=act?1:0;if(hv){const r=act,x0=r.pg?10:-510,base=x0+(r.pg?64:30),y=-330+r.row*190;const n=Math.max(0,r.n);const tx=r.raw?base+n*36-4:base+(n-1)*52+24,ty=(r.raw?y+90:y+110);handPencil(g,tx,ty,t,{shake:o.shake||0,only:o.nohand})}
  g.restore();
  // luz cálida de la lámpara (foco arriba a la izquierda) y oscuridad en los bordes
  const lg=g.createRadialGradient(W*.4,H*.35,100,W*.4,H*.5,1250);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=lg;g.fillRect(0,0,W,H);g.save();g.globalCompositeOperation='lighter';const wl=g.createRadialGradient(W*.4,H*.38,20,W*.4,H*.4,760);wl.addColorStop(0,`rgba(255,200,130,${.17*lamp})`);wl.addColorStop(1,'rgba(255,200,130,0)');g.fillStyle=wl;g.fillRect(0,0,W,H);g.restore();
  g.fillStyle=`rgba(0,0,0,${(1-lamp)*.65})`;g.fillRect(0,0,W,H);noise(g,.07,t)}

// ================== LA PUERTA POR DENTRO (plano frontal) ==================
// misma textura que la puerta 3D; la franja de luz del suelo, los pies que la tapan, el temblor con cada golpe y con la voz de fuera
function doorInsert(g,t,ks,o={}){const hall=hallState(t),lamp=lampI(t),sh=doorShake(t)*16+(o.voice?(o.voice*6*Math.sin(t*60)):0);g.fillStyle='#07090a';g.fillRect(0,0,W,H);
  const k=ease(clamp(ks/(o.span||5))),z=lerp(1.0,o.z1||1.1,k);g.save();g.translate(W/2,H*.5);g.scale(z,z);g.translate(-W/2,-H*.5+(o.dy||0));
  // pared con papel de rayas, marco y rodapié
  const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#2a2f3a');wg.addColorStop(1,'#14171e');g.fillStyle=wg;g.fillRect(-200,-300,W+400,H+600);g.fillStyle='rgba(0,0,0,.14)';for(let x=-200;x<W+200;x+=44)g.fillRect(x,-300,14,H+600);
  g.fillStyle='#14100c';g.fillRect(168,200,744,1490);g.fillStyle='#3a2a1c';g.fillRect(178,210,724,1480);
  g.save();g.translate(225+sh,250);g.scale(1.75,1.75);doorFace(g,t,hall);g.restore();
  // zócalo y suelo de tarima
  g.fillStyle='#2a1c12';g.fillRect(-200,1640,W+400,50);const fg=g.createLinearGradient(0,1690,0,H+300);fg.addColorStop(0,'#3a2818');fg.addColorStop(1,'#120a05');g.fillStyle=fg;g.fillRect(-200,1690,W+400,H);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=3;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-200,1710+i*70);g.lineTo(W+200,1710+i*70);g.stroke()}
  // franja de luz del pasillo bajo la puerta (hueco de 2,5 cm) y quién la tapa
  const gx0=225+sh,gx1=855+sh;g.save();g.globalCompositeOperation='lighter';g.fillStyle=hall.day?`rgba(255,235,170,${.95*hall.i})`:`rgba(190,235,170,${.7*hall.i})`;g.fillRect(gx0,1685,gx1-gx0,22);
  const sg=g.createLinearGradient(0,1700,0,1920);sg.addColorStop(0,hall.day?`rgba(255,225,150,${.34*hall.i})`:`rgba(160,220,150,${.26*hall.i})`);sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.beginPath();g.moveTo(gx0,1700);g.lineTo(gx1,1700);g.lineTo(gx1+170,1920);g.lineTo(gx0-170,1920);g.fill();g.restore();
  const cz=(DOORZ[0]+DOORZ[1])/2;hall.feet.forEach(zz=>{const fx=gx0+(DOORZ[1]-zz)/(DOORZ[1]-DOORZ[0])*(gx1-gx0);g.fillStyle='rgba(2,2,3,.95)';rr(g,fx-44,1684,88,26,6);g.fill();g.save();g.filter='blur(12px)';g.fillStyle='rgba(2,2,3,.75)';g.beginPath();g.moveTo(fx-40,1706);g.lineTo(fx+40,1706);g.lineTo(fx+80,1920);g.lineTo(fx-80,1920);g.fill();g.restore()});
  g.restore();
  // luz cálida de la lámpara desde la izquierda y viñeta
  g.save();g.globalCompositeOperation='lighter';const wl=g.createRadialGradient(-80,780,20,-80,780,900);wl.addColorStop(0,`rgba(255,180,100,${.17*lamp})`);wl.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=wl;g.fillRect(0,0,W,H);g.restore();
  const vg=g.createRadialGradient(W/2,H/2,380,W/2,H/2,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.82)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  // polvo que cae con cada golpe
  T_KNOCK.forEach(tk=>{const d=t-tk;if(d>0&&d<1.2){g.fillStyle=`rgba(200,200,190,${.5*(1-d/1.2)})`;for(let i=0;i<26;i++){const px=300+hash(i*3.1)*480,py=300+hash(i*7.7)*200+d*(160+hash(i)*220);g.fillRect(px,py,2,2+hash(i*2)*3)}}});
  g.fillStyle=`rgba(0,0,0,${(1-lamp)*.6})`;g.fillRect(0,0,W,H);noise(g,.08,t)}

// ================== LA MIRILLA (ojo de pez) CON CARMEN ==================
const [SCN,sc2]=OFF(1000,1000),[SCZ,scz]=OFF(1000,1000);
function warpTri(g,img,s0,s1,s2,d0,d1,d2){const den=(s1[0]-s0[0])*(s2[1]-s0[1])-(s2[0]-s0[0])*(s1[1]-s0[1]);if(Math.abs(den)<1e-9)return;
  const a=((d1[0]-d0[0])*(s2[1]-s0[1])-(d2[0]-d0[0])*(s1[1]-s0[1]))/den,c=((d2[0]-d0[0])*(s1[0]-s0[0])-(d1[0]-d0[0])*(s2[0]-s0[0]))/den,b=((d1[1]-d0[1])*(s2[1]-s0[1])-(d2[1]-d0[1])*(s1[1]-s0[1]))/den,d=((d2[1]-d0[1])*(s1[0]-s0[0])-(d1[1]-d0[1])*(s2[0]-s0[0]))/den,e=d0[0]-a*s0[0]-c*s0[1],f=d0[1]-b*s0[0]-d*s0[1];
  const cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3,ex=p=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;return [p[0]+dx/l*.9,p[1]+dy/l*.9]};const q0=ex(d0),q1=ex(d1),q2=ex(d2);
  g.save();g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.lineTo(q2[0],q2[1]);g.closePath();g.clip();g.transform(a,b,c,d,e,f);
  const sx=Math.max(0,Math.floor(Math.min(s0[0],s1[0],s2[0]))-1),sy=Math.max(0,Math.floor(Math.min(s0[1],s1[1],s2[1]))-1),sw=Math.min(1000,Math.ceil(Math.max(s0[0],s1[0],s2[0]))+1)-sx,sh=Math.min(1000,Math.ceil(Math.max(s0[1],s1[1],s2[1]))+1)-sy;if(sw>0&&sh>0)g.drawImage(img,sx,sy,sw,sh,sx,sy,sw,sh);g.restore()}
function fisheye(g,img,cx,cy,Rc,N=26,K=1.5){const f=(sx,sy)=>{const vx=(sx-500)/500,vy=(sy-500)/500,r=Math.hypot(vx,vy);if(r<1e-6)return [cx,cy];const u=Math.atan(K*r)/Math.atan(K);return [cx+vx/r*u*Rc,cy+vy/r*u*Rc]};
  const P=[];for(let j=0;j<=N;j++){P.push([]);for(let i=0;i<=N;i++){const s=[i/N*1000,j/N*1000];P[j].push({s,d:f(s[0],s[1])})}}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=P[j][i],b=P[j][i+1],c=P[j+1][i],d=P[j+1][i+1];warpTri(g,img,a.s,b.s,c.s,a.d,b.d,c.d);warpTri(g,img,b.s,d.s,c.s,b.d,d.d,c.d)}}
// escena plana del rellano (1000×1000): la figura de pie, centrada, a un metro de la mirilla
function carmenScene(c,o){const night=o.mode==='fake',t=o.t,cx=500+(o.x||0);c.save();c.clearRect(0,0,1000,1000);
  // pared, rodapié y suelo del rellano
  const wg=c.createLinearGradient(0,0,0,1000);wg.addColorStop(0,night?'#4a5842':'#cfd6c8');wg.addColorStop(.75,night?'#2c3628':'#a6b0a0');wg.addColorStop(1,night?'#161c14':'#5e6658');c.fillStyle=wg;c.fillRect(0,0,1000,1000);
  c.fillStyle=night?'rgba(0,0,0,.1)':'rgba(120,100,60,.1)';for(let x=0;x<1000;x+=52)c.fillRect(x,0,18,860);
  c.fillStyle=night?'#2a3426':'#7c8672';c.fillRect(0,780,1000,18);c.fillStyle=night?'#12170f':'#6a5e4c';c.fillRect(0,860,1000,140);
  c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;for(let i=0;i<9;i++){c.beginPath();c.moveTo(0,880+i*16);c.lineTo(1000,880+i*16);c.stroke()}for(let i=-4;i<14;i++){c.beginPath();c.moveTo(i*110+(cx-500)*.2,860);c.lineTo(i*160-300,1000);c.stroke()}
  // puerta del vecino de enfrente y un buzón de pared
  c.fillStyle=night?'#2a2016':'#6a4a2a';c.fillRect(70,300,170,480);c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=4;c.strokeRect(90,330,130,170);c.strokeRect(90,530,130,220);c.fillStyle='#b8903a';c.beginPath();c.arc(210,560,9,0,7);c.fill();
  // plafón del techo, que parpadea
  const fl=night?(.75+.25*Math.sin(t*19)*Math.sin(t*3.3)>.7?1:.55):1;const lg=c.createRadialGradient(500,-40,10,500,-40,900);lg.addColorStop(0,night?`rgba(210,250,190,${.55*fl})`:'rgba(255,245,210,.5)');lg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=lg;c.fillRect(0,0,1000,1000);
  // sombra bajo ella
  c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(cx,950,190,34,0,0,7);c.fill();
  const hairC=night?'#0a0808':'#4a3a2e',skin=night?[200,196,184]:[226,184,156],sw=night?0:Math.sin(o.ph||0)*30;const S=(k)=>rgbm(skin,k);
  const side=(o.dir>0)?-1:1,sx=cx+side*300,hx=cx+side*182;
  if(!night){ // maleta roja con asa extensible: llegó con ella; el asa sube hasta su mano
    c.strokeStyle='#1a1a1e';c.lineWidth=11;c.beginPath();c.moveTo(sx-side*50,700);c.lineTo(hx,770);c.stroke();c.fillStyle='#2a2a2e';c.beginPath();c.arc(sx-side*50,700,12,0,7);c.fill();
    c.fillStyle='#b8201e';rr(c,sx-95,690,190,260,18);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=4;for(let i=1;i<5;i++){c.beginPath();c.moveTo(sx-85,690+i*50);c.lineTo(sx+85,690+i*50);c.stroke()}c.fillStyle='rgba(255,255,255,.18)';c.fillRect(sx-85,700,26,240);c.fillStyle='#111';c.beginPath();c.arc(sx-60,958,13,0,7);c.arc(sx+60,958,13,0,7);c.fill()}
  // pelo trasero
  c.fillStyle=hairC;if(night){c.beginPath();c.moveTo(cx-95,170);c.quadraticCurveTo(cx-170,330,cx-150,560);c.lineTo(cx-70,520);c.lineTo(cx+70,520);c.lineTo(cx+150,560);c.quadraticCurveTo(cx+170,330,cx+95,170);c.quadraticCurveTo(cx,70,cx-95,170);c.fill()}
  else{c.beginPath();c.ellipse(cx,200,102,108,0,0,7);c.fill()}
  // cuello
  c.fillStyle=S(.78);c.fillRect(cx-32,320,64,90);
  // ropa: camisón floreado con rebeca (de noche) / abrigo con bufanda (de día)
  const top=night?[198,186,170]:[52,64,94],cardi=night?[128,94,118]:[36,44,70];
  c.fillStyle=rgbm(top,1);c.beginPath();c.moveTo(cx-150,430);c.quadraticCurveTo(cx,390,cx+150,430);c.lineTo(cx+(night?200:170),night?880:860);c.lineTo(cx-(night?200:170),night?880:860);c.closePath();c.fill();
  if(night){c.fillStyle='rgba(180,90,110,.55)';for(let i=0;i<40;i++){const fx=cx-180+hash(i*3.3)*360,fy=450+hash(i*7.1)*410;c.beginPath();c.arc(fx,fy,6+hash(i)*5,0,7);c.fill()}}
  c.fillStyle=rgbm(cardi,1);[[-1],[1]].forEach(([s])=>{c.beginPath();c.moveTo(cx+s*120,420);c.quadraticCurveTo(cx+s*210,470,cx+s*190,700);c.lineTo(cx+s*150,700);c.quadraticCurveTo(cx+s*150,520,cx+s*85,430);c.closePath();c.fill()});
  if(!night){c.fillStyle='#a8201c';c.beginPath();c.ellipse(cx,420,80,34,0,0,7);c.fill();c.fillRect(cx-20,420,40,130)}
  // brazos y manos caídas
  const handY=night?740:720;[[-1],[1]].forEach(([s],i)=>{c.fillStyle=S(.85);c.beginPath();c.ellipse(cx+s*182,handY+((i&&!night)?0:0),32,50,s*.05,0,7);c.fill();c.strokeStyle=S(.45);c.lineWidth=3;for(let q=0;q<4;q++){c.beginPath();c.moveTo(cx+s*(168+q*8),handY+30);c.lineTo(cx+s*(170+q*8),handY+66);c.stroke()}});
  if(!night){c.fillStyle='#d8d8dc';c.fillRect(hx-10,handY+14,20,26)}
  // piernas: pálidas, y las zapatillas… de espaldas si es la falsa
  const legTop=night?880:860;[[-1],[1]].forEach(([s])=>{c.fillStyle=S(.8);c.beginPath();c.moveTo(cx+s*60,legTop);c.lineTo(cx+s*118,legTop);c.lineTo(cx+s*108+(s>0?sw:-sw),940);c.lineTo(cx+s*70+(s>0?sw:-sw),940);c.closePath();c.fill();c.fillStyle='rgba(0,0,0,.18)';c.fillRect(cx+s*(s>0?110:60)-(s>0?4:0),legTop,6,70)});
  if(night){ // los pies apuntan hacia atrás: se ve el talón y el borde de la suela, no la puntera
    [[-1],[1]].forEach(([s])=>{const fx=cx+s*90;c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(fx,985,54,10,0,0,7);c.fill();c.fillStyle='#8a5a68';rr(c,fx-34,930,68,56,22);c.fill();c.fillStyle='#6a3a4a';rr(c,fx-34,968,68,16,8);c.fill();c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=4;c.beginPath();c.moveTo(fx-26,944);c.quadraticCurveTo(fx,926,fx+26,944);c.stroke();c.fillStyle=S(.7);c.beginPath();c.ellipse(fx,934,18,14,0,0,7);c.fill();c.strokeStyle='#2a1a22';c.lineWidth=3;c.beginPath();c.moveTo(fx-34,966);c.lineTo(fx+34,966);c.stroke();c.fillStyle='#2a1a22';c.fillRect(fx-6,938,12,22)})}
  else{[[-1],[1]].forEach(([s])=>{const fx=cx+s*92+(s>0?sw:-sw),lf=Math.max(0,(s>0?1:-1)*Math.sin((o.ph||0)+Math.PI/2))*(o.ph?10:0);c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(fx,985,60,10,0,0,7);c.fill();c.fillStyle='#2a1e18';c.beginPath();c.ellipse(fx+10,960-lf,56,26,0,0,7);c.fill();c.fillStyle='#4a3a30';c.beginPath();c.ellipse(fx+10,950-lf,44,15,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.18)';c.fillRect(fx-22,948-lf,16,6)})}
  // cabeza
  const hg=c.createRadialGradient(cx-24,200,10,cx,240,110);hg.addColorStop(0,S(1.12));hg.addColorStop(1,S(.7));c.fillStyle=hg;c.beginPath();c.ellipse(cx,245,78,98,0,0,7);c.fill();
  // orejas
  c.fillStyle=S(.78);[[-1],[1]].forEach(([s])=>{c.beginPath();c.ellipse(cx+s*78,250,11,22,0,0,7);c.fill()});
  // sombras de las cuencas y ojos
  [[-1],[1]].forEach(([s])=>{const ex=cx+s*35,ey=232;c.fillStyle=`rgba(20,10,20,${night?.5:.18})`;c.beginPath();c.ellipse(ex,ey+4,27,20,0,0,7);c.fill();
    const blink=!night&&((t*1000)%3400<130);c.fillStyle='#f0ece4';c.beginPath();c.ellipse(ex,ey,19,blink?2:12,0,0,7);c.fill();if(!blink){c.fillStyle=night?'#050505':'#3a2a1a';c.beginPath();c.arc(ex+(night?0:s*-1),ey,night?9:7,0,7);c.fill();if(!night){c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(ex-3,ey-3,2.4,0,7);c.fill()}}
    c.strokeStyle=night?'#0a0808':'#5a4a3a';c.lineWidth=5;c.beginPath();c.moveTo(ex-20,ey-24);c.quadraticCurveTo(ex,ey-32+(night?4:0),ex+20,ey-22);c.stroke()});
  c.strokeStyle=S(.55);c.lineWidth=4;c.beginPath();c.moveTo(cx+4,236);c.quadraticCurveTo(cx+14,270,cx+2,284);c.stroke();c.fillStyle=S(.5);c.beginPath();c.ellipse(cx-8,290,6,4,0,0,7);c.ellipse(cx+12,290,6,4,0,0,7);c.fill();
  // boca: se abre y se cierra al ritmo de la radio (o sonríe si es la de verdad)
  const mo=o.mouth||0;c.fillStyle=night?'#4a2a2e':'#b8584a';c.beginPath();if(night){c.ellipse(cx,320+mo*8,24+mo*10,5+mo*32,0,0,7);c.fill();c.fillStyle='#10060a';c.beginPath();c.ellipse(cx,321+mo*8,18+mo*7,2+mo*27,0,0,7);c.fill();if(mo>.25){c.fillStyle='#d8d4c8';c.fillRect(cx-14,320-mo*8+4,28,5+mo*3)}}
  else{c.moveTo(cx-24,318);c.quadraticCurveTo(cx,334,cx+24,318);c.quadraticCurveTo(cx,326,cx-24,318);c.fill()}
  // pelo delantero
  c.fillStyle=hairC;if(night){c.beginPath();c.moveTo(cx-90,260);c.quadraticCurveTo(cx-96,130,cx,128);c.quadraticCurveTo(cx+96,130,cx+90,260);c.quadraticCurveTo(cx+70,190,cx+20,172);c.quadraticCurveTo(cx-30,180,cx-50,200);c.quadraticCurveTo(cx-72,210,cx-90,260);c.fill();
    [[-1],[1]].forEach(([s])=>{c.beginPath();c.moveTo(cx+s*70,200);c.quadraticCurveTo(cx+s*118,350,cx+s*108,560);c.lineTo(cx+s*78,560);c.quadraticCurveTo(cx+s*80,350,cx+s*62,220);c.fill()})}
  else{c.beginPath();c.moveTo(cx-86,230);c.quadraticCurveTo(cx-92,130,cx,128);c.quadraticCurveTo(cx+92,130,cx+86,230);c.quadraticCurveTo(cx+40,170,cx-10,182);c.quadraticCurveTo(cx-60,176,cx-86,230);c.fill();c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<8;i++){c.fillRect(cx-70+i*18,140+hash(i)*16,4,26)}}
  // tinte del rellano
  c.globalCompositeOperation='multiply';c.fillStyle=night?'rgba(180,230,170,.35)':'rgba(255,238,200,.2)';c.fillRect(0,0,1000,1000);c.globalCompositeOperation='source-over';c.restore()}
// cuánto se abre la boca de Carmen: en la línea 12 articula en silencio las palabras de la radio; en la 13 coincide con la voz real
function carmenMouth(t){if(t>=LT(13)&&t<LE(13))return clamp(envAt(13,t)*1.8);if(t>=LT(12)&&t<LT(13)){const tt=((t-LT(12)-.2)%2.3);if(tt<0)return 0;return clamp((window.ENVD&&window.ENVD[13]?window.ENVD[13][Math.min(window.ENVD[13].length-1,Math.floor(tt*50))]:0)*1.8)}return 0}
function peepInsert(g,t,ks,o={}){const mode=o.mode||'fake';carmenScene(sc2,{mode,t,mouth:mode==='fake'?(window.COVERMODE?.6:carmenMouth(t)):0,x:o.x||0,dir:o.dir||0,ph:o.ph||0});
  // recorte digital: de la cara a los pies, a la boca
  scz.setTransform(1,0,0,1,0,0);scz.fillStyle='#000';scz.fillRect(0,0,1000,1000);scz.save();scz.translate(500,500);const z=o.zoom||1;scz.scale(z,z);scz.translate(-(o.px??500),-(o.py??500));scz.drawImage(SCN,0,0);scz.restore();
  g.fillStyle='#030403';g.fillRect(0,0,W,H);const cx=W/2+Math.sin(t*1.9)*2.5,cy=H/2-20+Math.sin(t*1.4)*3+(window.COVERMODE?190:0),Rc=520;
  // el interior de la puerta que rodea la lente: madera oscura con el aro de latón
  const dg=g.createRadialGradient(cx,cy,Rc*.9,cx,cy,Rc*1.6);dg.addColorStop(0,'#1a1410');dg.addColorStop(1,'#050403');g.fillStyle=dg;g.fillRect(0,0,W,H);
  g.save();g.beginPath();g.arc(cx,cy,Rc,0,7);g.clip();fisheye(g,SCZ,cx,cy,Rc,26,1.45);
  // viñeteado de lente, brillo del cristal y aberración
  const vg=g.createRadialGradient(cx,cy,Rc*.35,cx,cy,Rc);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.75,'rgba(0,0,0,.3)');vg.addColorStop(1,'rgba(0,0,0,.92)');g.fillStyle=vg;g.fillRect(cx-Rc,cy-Rc,2*Rc,2*Rc);
  g.fillStyle='rgba(255,255,255,.05)';g.beginPath();g.ellipse(cx-Rc*.25,cy-Rc*.55,Rc*.4,Rc*.12,-.4,0,7);g.fill();g.restore();
  g.strokeStyle='#b8903a';g.lineWidth=16;g.beginPath();g.arc(cx,cy,Rc+8,0,7);g.stroke();g.strokeStyle='rgba(255,240,170,.35)';g.lineWidth=4;g.beginPath();g.arc(cx,cy,Rc+14,3.6,5.4);g.stroke();
  noise(g,.1,t)}
window.ENVD={"8": [0.0, 0.05, 0.68, 0.76, 0.75, 1.01, 0.78, 0.66, 0.53, 0.52, 0.65, 0.71, 0.83, 0.95, 1.08, 0.86, 0.67, 0.5, 0.39, 0.3, 0.23, 0.64, 1.0, 0.93, 0.92, 0.66, 0.56, 0.42, 0.33, 0.46, 0.78, 0.87, 0.83, 0.69, 0.63, 0.52, 0.45, 0.37, 0.32, 0.3, 0.25, 0.23, 0.21, 0.19, 0.16, 0.12, 0.13, 0.12, 0.09, 0.07, 0.05, 0.04, 0.13, 0.16, 0.18, 0.37, 0.51, 0.6, 0.56, 0.51, 0.42, 0.39, 0.41, 0.46, 0.51, 0.48, 0.42, 0.34, 0.26, 0.21, 0.23, 0.45, 0.74, 0.69, 0.66, 0.56, 0.47, 0.35, 0.29, 0.22, 0.15, 0.1, 0.07, 0.15, 0.16, 0.15, 0.12, 0.1, 0.08, 0.06, 0.05, 0.03, 0.02, 0.01, 0.01, 0.01, 0.0, 0.01, 0.06, 0.41, 0.89, 0.85, 0.69, 1.1, 0.87, 1.1, 1.16, 1.04, 0.88, 0.67, 0.58, 0.69, 0.65, 0.61, 0.57, 0.46, 0.38, 0.27, 0.22, 0.7, 1.15, 1.02, 0.82, 0.61, 0.49, 0.42, 0.31, 0.46, 0.85, 0.83, 0.77, 0.74, 0.71, 0.66, 0.71, 0.87, 0.82, 0.66, 0.57, 0.43, 0.33, 0.26, 0.17, 0.11, 0.07, 0.04, 0.03, 0.02, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0, 0.2, 0.73, 0.79, 0.71, 0.63, 0.54, 0.5, 0.47, 0.44, 0.39, 0.51, 0.52, 0.65, 0.62, 0.5, 0.4, 0.35, 0.32, 0.25, 0.23, 0.29, 0.36, 0.36, 0.32, 0.27, 0.26, 0.26, 0.24, 0.19, 0.14, 0.11, 0.09, 0.07, 0.04, 0.03, 0.02, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "13": [0.17, 0.31, 0.65, 1.2, 1.11, 1.01, 0.86, 0.77, 0.63, 0.47, 0.36, 0.28, 0.21, 0.62, 0.58, 0.51, 0.41, 0.36, 0.29, 0.22, 0.17, 0.12, 0.08, 0.05, 0.03, 0.02, 0.01, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0, 0.65, 1.05, 0.95, 0.74, 0.74, 0.91, 0.78, 0.68, 0.63, 0.48, 0.36, 0.29, 0.22, 0.17, 0.14, 0.13, 0.13, 0.13, 0.11, 0.11, 0.09, 0.07, 0.06, 0.04, 0.03, 0.02, 0.01, 0.01, 0.01, 0.01, 0.0, 0.1, 0.78, 1.12, 1.06, 0.91, 0.76, 0.57, 0.46, 0.34, 0.27, 0.31, 0.3, 0.55, 0.55, 0.52, 0.46, 0.35, 0.28, 0.22, 0.16, 0.1, 0.07, 0.04, 0.03, 0.02, 0.01, 0.01, 0.02, 0.02, 0.01, 0.01, 0.01], "19": [0.01, 0.02, 0.33, 1.11, 1.04, 0.95, 0.74, 0.55, 0.49, 0.56, 0.65, 0.78, 0.98, 1.03, 0.94, 0.78, 0.69, 0.6, 0.55, 0.5, 0.41, 0.35, 0.29, 0.25, 0.59, 0.93, 0.9, 0.94, 0.85, 0.73, 0.68, 0.64, 0.61, 0.48, 0.41, 0.36, 0.43, 0.82, 0.72, 0.63, 0.49, 0.38, 0.37, 0.32, 0.27, 0.18, 0.12, 0.08, 0.05, 0.03, 0.02, 0.01, 0.01, 0.0, 0.0, 0.25, 1.06, 0.82, 0.7, 0.78, 0.56, 0.93, 0.87, 0.72, 0.7, 0.53, 0.5, 0.43, 0.38, 0.43, 0.32, 0.24, 0.18, 0.17, 0.13, 0.1, 0.07, 0.05, 0.03, 0.02, 0.01, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0, 0.0]};
// ================== PLANOS ==================
const dp=(t,y)=>danP(t,y);
const CAMDW=[.3,1.0,2.55];
const SC={
  hook:(g,t,ks)=>radioClose(g,t,ks,{cx:304,cy:98,s0:3.0,s1:3.45,dur:5.2,L:.95}),
  find:(g,t,ks)=>zshot6(g,t,ks,CAMD,[.25,1.05,2.55],1.0,1.5,6.5),
  radio:(g,t,ks)=>zshot6(g,t,ks,CAMD,CAMDW,1.55,2.0,5.2),
  rec:(g,t,ks)=>ks<1.7?radioClose(g,t,ks,{cx:304,cy:292,s0:3.0,s1:3.3,dur:1.7,L:.95}):notebookInsert(g,t,ks-1.7,{span:LD(3)}),
  key:(g,t,ks,L)=>keyInsert(g,t,ks,L),
  decode:(g,t,ks)=>notebookInsert(g,t,ks,{span:5.6}),
  msg1:(g,t,ks)=>notebookInsert(g,t,ks,{span:3.2,zoom:1.08}),
  knock:(g,t,ks)=>{const k=ease(clamp((ks-3.2)/1.5));zshot6(g,t,0,CAMW,[lerp(.95,2.05,k),lerp(1.1,.8,k),lerp(2.4,2.05,k)],lerp(1.4,2.1,k),0,1)},
  neigh:(g,t,ks)=>doorInsert(g,t,ks,{span:5,voice:envAt(8,t)}),
  decode2:(g,t,ks)=>notebookInsert(g,t,ks,{span:4.3,shake:3,zoom:1.05,dx:-300,dy:-20}),
  msg2:(g,t,ks)=>t<LT(10)+.5?notebookInsert(g,t,ks,{span:2.3,shake:2,zoom:1.1}):zshot6(g,t,ks-.5,CAMW,dp(t,1.1),2.1,1.9,2.0),
  peep:(g,t,ks)=>{const a=LT(11)+2.2;if(t<a)return zshot6(g,t,ks,CAMW,dp(t,1.2),1.7,1.8,2.2);const k=ease(clamp((t-(LT(11)+3.0))/1.4));
    peepInsert(g,t,ks,{mode:'fake',zoom:lerp(1.25,2.3,k),px:500,py:lerp(290,925,k)})},
  lips:(g,t,ks)=>peepInsert(g,t,ks,{mode:'fake',zoom:lerp(1.7,2.9,ease(clamp(ks/1.6))),px:500,py:lerp(250,300,ease(clamp(ks/1.6)))}),
  digits:(g,t,ks)=>peepInsert(g,t,ks,{mode:'fake',zoom:lerp(2.9,1.8,ease(clamp(ks/2.9))),px:500,py:300}),
  ask:(g,t,ks)=>zshot6(g,t,ks,CAMW,dp(t,1.3),t<LT(14)+3.5?2.5:1.7,t<LT(14)+3.5?2.9:1.55,3.5),
  msg3:(g,t,ks)=>notebookInsert(g,t,ks,{span:2,nohand:1,zoom:1.08}),
  off:(g,t,ks)=>t<LT(16)+1.0?zshot6(g,t,ks,CAMD,[.3,1.1,2.5],1.55,1.9,1.4):zshot6(g,t,ks-1.0,CAMW,dp(t,.95),1.9,2.1,3.0),
  dawn:(g,t,ks)=>{const k=clamp((t-(LT(17)+.5))/4.3);peepInsert(g,t,ks,{mode:'real',x:lerp(-640,640,k),dir:1,zoom:1.05,px:500,py:480,ph:t*7})},
  end:(g,t,ks)=>zshot6(g,t,ks,CAMD,[.3,1.05,2.5],1.5,2.0,4.7),
  final:(g,t,ks)=>doorInsert(g,t,ks,{span:4.4,voice:envAt(19,t)})};
// ================== MARCAS DE LA VISTA ==================
window.COVER_AT=LT(11)+2.7;
window.DATE=(L,t)=>clockStr(t);
window.GLITCH=(t,L,k)=>{let a=0;T_KNOCK.forEach(tk=>{if(t>tk&&t<tk+.12)a=Math.max(a,.3)});
  if(L.i===6&&k<.35)a=Math.max(a,.5);if(L.i===10&&k<.3)a=Math.max(a,.5);if(L.i===11&&k>3.0&&k<3.3)a=Math.max(a,.35);if(L.i===12&&k<.2)a=Math.max(a,.3);
  if(t>T_OFF-.05&&t<T_OFF+.25)a=Math.max(a,.4);if(t>T_ON2&&t<T_ON2+.3)a=Math.max(a,.4);if(L.i===19&&k<.5)a=Math.max(a,.6);if(L.i===9&&k<.2)a=Math.max(a,.3);return a};
function osd(g,t,date){if(!date)return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  if(recOn(t)){g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,15,0,7);g.fill();g.fillStyle='rgba(240,240,232,.9)';g.fillText('REC',114,270)}
  else{g.fillStyle='rgba(240,240,232,.82)';g.beginPath();g.moveTo(74,238);g.lineTo(74,272);g.lineTo(102,255);g.closePath();g.fill();g.fillText('PLAY',114,270)}
  g.textAlign='right';g.fillStyle='rgba(240,240,232,.9)';g.fillText(date,W-70,270);g.font='46px VT';g.fillStyle='rgba(240,240,232,.7)';g.fillText(t<LT(17)?'3ºB · SALA':t<LT(18)?'3ºB · 7:00':'3ºB · NOCHE',W-70,322);g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'dark',end:LT(17)}],[LT(17),'zone',{kind:'nbdawn',end:LT(18)}],[LT(18),'zone',{kind:'dark',end:TL.dur}]];
  // la radio: barrido de sintonía (sigue la aguja), zumbido de válvulas y la señal de enganche
  const pts=[];for(let tt=.25;tt<LT(1)+4.3;tt+=.05)pts.push(+needle(tt).toFixed(3));
  ex.push([.25,'tune',{end:LT(1)+4.3,pts,stn:STN}]);
  ex.push([.25,'hum50',{end:T_OFF}],[LT(1)+4.3,'tubelock']);
  ex.push([LT(1)+4.5,'musicbox',{end:LT(2)-.1}]);
  ex.push([LT(2),'shortwave',{end:T_OFF}]);
  // grabación: tecla REC (pulsada por Daniel), motor del casete, lápiz sobre el papel
  ex.push([T_REC+.05,'reelmotor',{end:T_OFF}]);
  NBR.forEach(r=>{const s=r.raw||r.words;for(let i=0;i<s.length;i++){if(s[i]===' ')continue;ex.push([r.t0+i*r.dt,'pscr',{dur:Math.min(.3,r.dt*.9+.04)}])}});
  // fondo de números leídos por la radio mientras Daniel decodifica y mientras suena la puerta; se corta cuando ve a "Carmen"
  ex.push([LT(4),'wav',{file:'w/s6/bg/bg_a.wav',gain:.11}],[LT(11)+2.3,'silence',{end:LT(12)+.2}]);
  ex.push([LT(12)+.2,'wav',{file:'w/s6/voz/13.wav',gain:.2,pan:.2}],[LT(12)+2.5,'wav',{file:'w/s6/voz/13.wav',gain:.28,pan:.2}]);
  ex.push([LT(13)+3.05,'wav',{file:'w/s6/bg/bg_b.wav',gain:.1}]);
  // golpes en la puerta, con la lámpara que parpadea con cada uno
  T_KNOCK.forEach(tk=>{ex.push([tk,'knock'],[tk+.04,'thud',{soft:1}],[tk+.02,'buzz'])});
  ex.push([T_KNOCK[0]-.55,'step',{surf:'tile',far:1,soft:1}],[T_KNOCK[0]-.3,'step',{surf:'tile',far:1,soft:1}]);
  ex.push([LT(7)+.1,'sub',{end:T_KNOCK[0]+.3}]);
  ex.push([LT(8)+.4,'cloth'],[LT(8)+3.6,'chain'],[LT(8)+3.8,'chain']);
  
  // se acerca, mira por la mirilla, el corazón se desboca y el silencio cuando la ve
  ex.push([T_KNOCK[0]+.8,'heart',{end:LT(16),bpm0:64,bpm1:140}]);
  ex.push([LT(11)+2.2,'click'],[LT(11)+2.3,'cloth']);
  ex.push([LT(11)+3.2,'riser',{end:LT(11)+4.6}]);
  ex.push([LT(12)+.15,'sub',{end:LT(13)-.2}]);
  ex.push([LT(14)+.5,'breath3',{end:LT(14)+3.4}]);
  ex.push([LT(14)+3.4,'chain']);
  // apaga la radio: clic del interruptor, muere la válvula, silencio
  ex.push([T_OFF-.1,'swclick'],[T_OFF,'radiodie']);
  ex.push([LT(16)+.1,'heart',{end:LE(16)+.2,bpm0:140,bpm1:84}]);
  ex.push([T_SIT+.2,'cloth'],[T_SIT+.5,'thud'],[T_SIT+.65,'breath3',{end:LE(16)}]);
  // amanece: la maleta rueda por el rellano, pasos de zapato, llaves
  ex.push([LT(17)+.5,'wheels',{end:LT(17)+4.9}]);
  for(let i=0;i<8;i++)ex.push([LT(17)+.7+i*.56,'step',{surf:'tile',soft:i%2}]);
  ex.push([LT(17)+4.9,'keys'],[LT(17)+5.4,'unlock']);
  // la radio se enciende sola
  ex.push([T_ON2-.15,'tubeup'],[T_ON2,'radioon'],[T_ON2+.1,'shortwave',{end:LT(19)-.4}],[T_ON2+.1,'hum50',{end:LT(19)-.4}]);
  ex.push([T_ON2+.8,'recclick'],[T_ON2+.9,'reelmotor',{end:LT(19)-.4}]);
  ex.push([LT(19)+1.0,'chain'],[LT(19)+3.4,'knock',{soft:1}]);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
