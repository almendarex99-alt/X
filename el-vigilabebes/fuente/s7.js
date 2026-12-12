// S7 · "EL VIGILABEBÉS" — short vertical de terror analógico (hecho real: los vigilabebés antiguos ven en infrarrojo y los analógicos de 2,4 GHz captan señales ajenas; el resto es ficción).
// Cada objeto cuenta: el monitor sobre la mesa, la barra de LED que sube con la voz, la cámara con su anillo de LED infrarrojos, el balancín, la cuna, la cinta aislante.
// Lo que la pantalla ve y lo que ven los ojos son dos imágenes distintas: la criatura solo existe en la imagen infrarroja.
window.CINE=1;window.GRADE='rgba(110,200,150,.05)';window.COVER_TEXT=['EL','*VIGILABEBÉS*'];window.NOZOOM_ALL=1;window.SUBS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}
const STP=[[.18,'step',{surf:'wood',soft:1}]];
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
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);// ================== S7 · TIEMPOS CLAVE ==================
const DZ=2.55,XS=-.2,HS=.53;                         // plano del narrador, cadera sentado
const RX0=-3.2,RX1=2.3,RZ1=3.8,RH=2.5;               // cocina
const MONX=.34,MONY=.76,MONZ=2.5;                    // monitor de pie sobre la mesa
const T_PUT=LT(1)+1.5,T_DOZE=LT(1)+3.0,T_WAKE=LT(3)+.15;
const T_ENT=LT(4)+2.7;                               // la criatura aparece en la imagen infrarroja
const T_TURN0=LT(6)+.2,T_TURN1=LT(6)+1.0;            // gira la cabeza hacia la cámara
const T_RISE=LT(7)+.0,T_HALL=LT(7)+1.15;             // se levanta de la mesa con el monitor / corte al pasillo
const T_LON=LT(8)+.75,T_LOFF=LT(9)+.5;               // luz del techo del cuarto encendida / apagada
const T_FING=LT(11)+.35;                             // dedo sobre los labios
const T_LIFT=LT(12)+1.5;                             // levanta a Lía de la cuna
const T_TAPE=LT(14)+4.2;                            // el último LED queda tapado y la imagen muere
const T_BR0=T_TAPE+.35;                              // empieza a oírse respirar por el micro
const T_STAND=LT(0)+4.1;                             // (hook) destello de ojos en la esquina

// ================== TEXTOS DE TIEMPO ==================
function clockStr(t){if(t<LT(2))return '10:00 PM';if(t<LT(2)+3.3)return '2:59 AM';if(t<LT(14))return '3:00 AM';if(t<LT(16))return '7:12 AM';return '3:00 AM'}

// ================== UTILIDADES 2D ==================
const SKIN=[206,160,130];
function capsule(g,x1,y1,x2,y2,w,c0,c1){g.save();g.lineCap='round';g.strokeStyle=c0;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=c1;g.lineWidth=w*.72;g.beginPath();g.moveTo(x1-1,y1-3);g.lineTo(x2-1,y2-3);g.stroke();g.restore()}
const wallXs=(Q,x,z0,z1,y0,y1,c,st=.5)=>{for(let z=z0;z<z1-1e-6;z+=st){const z2=Math.min(z1,z+st);for(let y=y0;y<y1-1e-6;y+=1.25){const y2=Math.min(y1,y+1.25);quadW(Q,[[x,y,z2],[x,y2,z2],[x,y2,z],[x,y,z]],c)}}};
const tileF=(g,K,it,q)=>{if(it.d>7)return;g.strokeStyle='rgba(20,20,24,.35)';g.lineWidth=1.2;g.beginPath();const xs=q.p.map(p=>p[0]),zs=q.p.map(p=>p[2]),xa=Math.min(...xs),xb=Math.max(...xs),za=Math.min(...zs),zb=Math.max(...zs);
  for(let xx=Math.ceil(xa/.4)*.4;xx<xb;xx+=.4){const a=K.P(xx,0,za),b=K.P(xx,0,zb);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
  for(let zz=Math.ceil(za/.4)*.4;zz<zb;zz+=.4){const a=K.P(xa,0,zz),b=K.P(xb,0,zz);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()};

// ================== EL MONITOR (unidad de los padres, analógico de 2,4 GHz) ==================
// nivel de la barra de LED: sigue la voz (envolvente real del audio), el siseo del altavoz y la respiración
const envAt=(i,t)=>{const a=(window.ENVD||{})[i];if(!a)return 0;const k=(t-LT(i))*50;if(k<0||k>=a.length-1)return 0;const j=Math.floor(k);return lerp(a[j],a[j+1],k-j)};
const breathLvl=t=>{const ph=(t-T_BR0)/2.4;return t<T_BR0?0:Math.pow(Math.max(0,Math.sin(ph*Math.PI*2)),1.5)};
function monLevel(t){let l=0;[3,11,18].forEach(i=>{l=Math.max(l,envAt(i,t)*1.3)});
  if(t>LT(2)+2.5&&t<LT(3))l=Math.max(l,.3+.35*Math.abs(Math.sin(t*23))*Math.abs(Math.sin(t*7.3)));
  if(t>=T_BR0&&t<LT(17))l=Math.max(l,breathLvl(t)*(t>=LT(16)?.78:.55));
  if(t>=LT(17)&&t<LT(18))l=Math.max(l,.25*Math.abs(Math.sin(t*9)));
  return clamp(l)}
const LEDC=[[70,255,110],[70,255,110],[255,230,70],[255,150,40],[255,60,50]];
function drawMon(g,cx,cy,s,o={}){g.save();g.translate(cx,cy);g.rotate(o.rot||0);g.scale(s,s);const lit=o.lit??1,lvl=o.lvl||0;
  if(o.glow>0){g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(0,-140,40,0,-140,620);gg.addColorStop(0,`rgba(90,255,140,${.32*o.glow})`);gg.addColorStop(1,'rgba(90,255,140,0)');g.fillStyle=gg;g.fillRect(-700,-760,1400,1500);g.restore()}
  // antena
  g.strokeStyle=rgbm([30,31,34],lit);g.lineWidth=15;g.lineCap='round';g.beginPath();g.moveTo(-205,-338);g.lineTo(-222,-488);g.stroke();g.fillStyle=rgbm([46,48,52],lit);g.beginPath();g.arc(-223,-496,14,0,7);g.fill();
  // cuerpo
  const bg=g.createLinearGradient(-260,-350,260,350);bg.addColorStop(0,rgbm([78,80,86],lit));bg.addColorStop(.5,rgbm([44,46,50],lit));bg.addColorStop(1,rgbm([26,27,30],lit));g.fillStyle=bg;rr(g,-262,-352,524,704,58);g.fill();
  g.strokeStyle=`rgba(190,200,210,${.18*lit})`;g.lineWidth=3;rr(g,-258,-348,516,696,56);g.stroke();
  // marco de la pantalla y pantalla (4:3)
  g.fillStyle='#050607';rr(g,-232,-318,464,368,26);g.fill();
  const SX=-216,SY=-302,SW=432,SH=324;g.save();rr(g,SX,SY,SW,SH,10);g.clip();g.fillStyle='#020403';g.fillRect(SX,SY,SW,SH);
  if(o.feed)g.drawImage(o.feed,0,0,o.feed.width,o.feed.height,SX,SY,SW,SH);
  // rejilla de píxeles y reflejo
  g.fillStyle='rgba(0,0,0,.16)';for(let y=SY;y<SY+SH;y+=3)g.fillRect(SX,y,SW,1);
  if(s>1.3){g.fillStyle='rgba(0,0,0,.12)';for(let x=SX;x<SX+SW;x+=3)g.fillRect(x,SY,1,SH)}
  const rf=g.createLinearGradient(SX,SY,SX+SW,SY+SH);rf.addColorStop(0,'rgba(255,255,255,.1)');rf.addColorStop(.35,'rgba(255,255,255,0)');rf.addColorStop(1,'rgba(255,255,255,.03)');g.fillStyle=rf;g.fillRect(SX,SY,SW,SH);
  // OSD del monitor: canal, icono de visión nocturna y pila
  g.font='26px VT';g.fillStyle='rgba(170,255,190,.8)';g.fillText('CH1',SX+14,SY+30);g.fillText('IR',SX+14,SY+SH-12);g.strokeStyle='rgba(170,255,190,.8)';g.lineWidth=2;g.strokeRect(SX+SW-52,SY+10,32,16);g.fillRect(SX+SW-20,SY+14,4,8);g.fillRect(SX+SW-48,SY+14,20,8);
  g.restore();
  // fila de LED de nivel de sonido
  g.fillStyle='#0a0b0c';rr(g,-150,72,300,56,28);g.fill();
  for(let i=0;i<5;i++){const x=-100+i*50,on=lvl>(i+.3)/5.2,c=LEDC[i];g.fillStyle=on?`rgb(${c[0]},${c[1]},${c[2]})`:`rgb(${c[0]*.12|0},${c[1]*.12|0},${c[2]*.12|0})`;g.beginPath();g.arc(x,100,15,0,7);g.fill();
    if(on){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(x,100,2,x,100,50);gl.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},.7)`);gl.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`);g.fillStyle=gl;g.fillRect(x-50,50,100,100);g.restore()}}
  g.font='22px VT';g.fillStyle=`rgba(200,210,220,${.5*lit})`;g.textAlign='center';g.fillText('SOUND LEVEL',0,158);g.textAlign='left';
  // altavoz (rejilla) y botones
  g.fillStyle=rgbm([14,15,17],lit);for(let r=0;r<5;r++){rr(g,-120,190+r*28,240,12,6);g.fill()}
  [[-170,300],[-110,300],[110,300],[170,300]].forEach(([x,y],i)=>{g.fillStyle=rgbm([20,21,23],lit);g.beginPath();g.arc(x,y,20,0,7);g.fill();g.strokeStyle=`rgba(160,170,180,${.3*lit})`;g.lineWidth=2;g.stroke()});
  g.fillStyle=o.on===false?'#1a2a1a':'#46ff6a';g.beginPath();g.arc(0,310,8,0,7);g.fill();if(o.on!==false){g.save();g.globalCompositeOperation='lighter';const pg=g.createRadialGradient(0,310,1,0,310,30);pg.addColorStop(0,'rgba(70,255,110,.5)');pg.addColorStop(1,'rgba(70,255,110,0)');g.fillStyle=pg;g.fillRect(-30,280,60,60);g.restore()}
  g.restore()}

// ================== LA COCINA ==================
const timeOfK=t=>t<LT(2)?'eve':'night';
function clockFace(x,t){x.fillStyle='#e8e2d2';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#1c1c1c';x.lineWidth=7;x.stroke();x.fillStyle='#222';for(let i=0;i<12;i++){const a=i*Math.PI/6;x.fillRect(100+Math.sin(a)*82-3,100-Math.cos(a)*82-3,6,i%3?6:10)}
  let h=10,m=0,s=0;if(t>=LT(2)){h=2;m=59;s=((t-LT(2))*8)%60}if(t>=LT(2)+3.3){h=3;m=0;s=(t*1.2)%60}if(t>=LT(14)&&t<LT(16)){h=7;m=12}if(t>=LT(16)){h=3;m=0;s=(t*1.2)%60}
  const hand=(a,l,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(a)*l,100-Math.cos(a)*l);x.stroke()};
  hand(((h%12)+m/60)*Math.PI/6,48,9,'#111');hand((m+s/60)*Math.PI/30,72,6,'#111');hand(s*Math.PI/30,78,2.5,'#b02020')}
function chairQ(Q,cx,pz,col){const P=(lx,ly,lz)=>[cx+lx,ly,pz+lz];
  [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(([a,b])=>lineItem(Q,[P(a,0,b),P(a,.22,b),P(a,.42,b)],col,.022,{bias:.2}));
  cube(Q,S0,cx-.23,cx+.23,.41,.46,pz-.23,pz+.23,col.map(v=>v*1.1),{bias:.1});
  cube(Q,S0,cx-.25,cx-.21,.46,1.02,pz-.23,pz+.23,col.map(v=>v*.95),{bias:.1});
  [-.2,.2].forEach(b=>lineItem(Q,[P(-.23,.46,b),P(-.23,.75,b),P(-.23,1.0,b)],col,.025,{bias:.2}))}
const XS2=XS-.13;
const chairX=t=>t<T_RISE?XS:t<T_RISE+.6?lerp(XS,-.62,ease((t-T_RISE)/.6)):t<LT(16)?-.62:XS2;
function kitchenSet(g,t,cam,o={}){const Q=[],QF=[],night=t>=LT(2),mon=monPos(t),lvl=monLevel(t);
  const lampOn=t<LT(2)?1:0;
  const env={lights:[],amb:night?.05:.1,fall:.45,tint:night?[.82,.95,1.12]:[1.05,.98,.9],max:1.3};
  if(lampOn)env.lights.push({x:.55,y:1.9,z:2.9,i:2.0,on:1});env.lights.push({x:-.7,y:1.7,z:3.7,i:night?.26:.1,on:1});
  if(t>=LT(14)&&t<LT(16))env.lights.push({x:-.7,y:1.7,z:3.6,i:.9,on:1});
  if(mon.mode==='table')env.lights.push({x:MONX,y:1.0,z:MONZ-.2,i:.34*(.35+.65*(t<T_TAPE||t>=LT(16)?1:.5)),on:1});
  const wf=(g2,K,it,q)=>{if(it.d>9)return;g2.strokeStyle='rgba(0,0,0,.08)';g2.lineWidth=Math.max(1,K.F*.012/it.d);g2.beginPath();const xa=Math.min(q.x0,q.x1);for(let xx=Math.ceil(xa/.2)*.2;xx<Math.max(q.x0,q.x1);xx+=.2){const a=K.P(xx,0,RZ1),b=K.P(xx,RH,RZ1);if(a&&b){g2.moveTo(a[0],a[1]);g2.lineTo(b[0],b[1])}}g2.stroke()};
  floorWalls(Q,RX0,RX1,0,RZ1,RH,{floorF:tileF,wallF:wf,wall:[108,118,112],floor:[132,128,118],ceil:[40,40,44],noLeft:1,noRight:1});
  quadW(Q,[[RX0,.01,RZ1-.005],[RX0,.11,RZ1-.005],[RX1,.11,RZ1-.005],[RX1,.01,RZ1-.005]],[70,72,70],{bias:.05});
  // ventana con persiana (ciudad de noche)
  const WP=[[-.15,2.15,RZ1-.012],[-1.15,2.15,RZ1-.012],[-.15,1.2,RZ1-.012],[-1.15,1.2,RZ1-.012]];
  Q.push({p:[WP[1],WP[0],WP[2],WP[3]],c:[0,0,0],a:0,bias:.05,f:(g2,K)=>texQuad(g2,K,WP,300,300,x=>{const sk=x.createLinearGradient(0,0,0,300);sk.addColorStop(0,night?'#0b1630':'#0a1228');sk.addColorStop(1,night?'#1d3055':'#233a68');x.fillStyle=sk;x.fillRect(0,0,300,300);
    if(night){x.fillStyle='rgba(235,240,250,.95)';x.beginPath();x.arc(215,66,20,0,7);x.fill()}x.fillStyle='#04060c';x.fillRect(0,236,70,64);x.fillRect(120,208,90,92);x.fillRect(232,226,68,74);
    x.fillStyle='rgba(255,205,125,.85)';[[140,222],[170,236],[250,246],[20,254],[46,262]].forEach(([a,b])=>x.fillRect(a,b,6,8));x.strokeStyle='#cfd3da';x.lineWidth=12;x.strokeRect(0,0,300,300);x.beginPath();x.moveTo(150,0);x.lineTo(150,300);x.stroke()},false)});
  // reloj de pared (marca las 10, las 3, las 7)
  const CK=[[.75,2.1,RZ1-.012],[1.15,2.1,RZ1-.012],[.75,1.7,RZ1-.012],[1.15,1.7,RZ1-.012]];
  Q.push({p:[CK[0],CK[1],CK[3],CK[2]],c:[0,0,0],a:0,bias:.05,f:(g2,K,it)=>texQuad(g2,K,CK,200,200,x=>clockFace(x,t),{L:clamp((it.L||.3)*1.15+.05,0,1.1),fk:0,fc:[0,0,0]})});
  // encimera y armario a la izquierda; nevera al fondo
  cube(Q,S0,-3.05,-1.3,0,.92,3.2,3.78,[86,92,88]);cube(Q,S0,-3.07,-1.28,.92,.96,3.18,3.78,[150,150,146],{bias:.1});
  for(let i=0;i<4;i++)quadW(Q,[[-3.0+i*.43,.1,3.195],[-2.62+i*.43,.1,3.195],[-2.62+i*.43,.85,3.195],[-3.0+i*.43,.85,3.195]],[70,76,72],{bias:.1});
  cube(Q,S0,-3.05,-1.3,1.55,2.3,3.5,3.78,[96,102,98]);
  cube(Q,S0,-1.28,-.62,0,1.78,3.12,3.78,[190,194,196]);quadW(Q,[[-1.275,.9,3.118],[-.625,.9,3.118],[-.625,1.78,3.118],[-1.275,1.78,3.118]],[200,204,206],{bias:.1});lineItem(Q,[[-.7,1.0,3.11],[-.7,1.5,3.11]],[90,94,98],.02,{bias:.2});
  // ---- mesa de la cocina (el frente y la pata delantera van en QF para tapar bien las piernas)
  cube(Q,S0,0,1.15,.72,.76,2.25,3.7,[150,112,72],{bias:-.05});
  const TP=[[.0,.762,2.25],[1.15,.762,2.25],[.0,.762,3.7],[1.15,.762,3.7]];
  Q.push({p:[TP[0],TP[1],TP[3],TP[2]],c:[0,0,0],a:0,bias:-.04,f:(g2,K,it)=>texQuad(g2,K,TP,230,290,x=>{x.fillStyle='#d6cfc0';x.fillRect(0,0,230,290);x.fillStyle='rgba(176,52,52,.55)';for(let i=0;i<12;i++)for(let j=0;j<15;j++)if((i+j)%2===0)x.fillRect(i*20,j*20,20,20)},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})});
  cube(Q,S0,.75,1.15,0,.72,2.3,3.66,[120,88,56],{bias:-.05});
  [[.03,3.65],[.03,2.29]].forEach(([a,b])=>lineItem(Q,[[a,0,b],[a,.36,b],[a,.72,b]],[110,80,50],.05,{bias:.0}));
  lineItem(QF,[[.04,0,2.29],[.04,.36,2.29],[.04,.72,2.29]],[116,84,52],.055,{bias:.4});cube(QF,S0,0,.75,.64,.72,2.25,2.29,[126,92,58],{bias:.4});
  chairQ(Q,chairX(t),DZ,[150,98,60]);
  // taza (con su vapor de noche no: lleva horas fría)
  cube(Q,S0,.78,.88,.762,.85,2.82,2.92,[200,200,196],{bias:-.02});
  // el monitor: de pie sobre la mesa mientras nadie lo sujeta
  if(mon.mode==='table'){Q.push({p:[[MONX-.08,MONY,MONZ],[MONX+.08,MONY,MONZ],[MONX+.08,MONY+.24,MONZ]],c:[0,0,0],a:0,bias:.2,f:(g2,K)=>{const p=K.P(MONX,MONY+.1,MONZ),b=K.P(MONX,MONY,MONZ+.02);if(!p||!b)return;const sc=K.F/p[2],ws=sc*.17/520;
      g2.save();g2.fillStyle='rgba(0,0,0,.45)';g2.filter='blur(3px)';g2.beginPath();g2.ellipse(b[0],b[1],sc*.11,sc*.02,0,0,7);g2.fill();g2.restore();
      drawMon(g2,p[0],p[1]+ws*10,ws,{feed:monFeedFrame(t,.0),lvl,glow:.7,lit:night?.62:1,on:true});
      glowAt(g2,p[0],b[1]-sc*.01,sc*.5,[90,255,140],.16)}})}
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env,QF,mon,night}}
function monPos(t){if(t<T_PUT-.35)return {mode:'hand'};if(t<T_RISE+.3)return {mode:'table'};if(t<LT(16))return {mode:'hand'};return {mode:'table'}}
function monFeedFrame(t,z){return window.__feedCur||null}   // se rellena antes de dibujar el plano (ver irFeed)

// ================== EL NARRADOR EN LA COCINA ==================
const NAR=Object.assign({},NARR,{surf:'tile'});
const SEATF=[[.4,.08],[.33,.08]],SEATF2=[[.27,.08],[.2,.08]];
const KIT=mkChar(NAR,{x:XS,z:DZ,hy:HS,f:1,lean:.12,head:1,tilt:.05,feet:SEATF,hands:[W0(.12,.79),W0(.34,.97)],item:null,hs:'none',light:0},[
 // línea 1: con el monitor en la mano (la lejana), lo baja y lo deja sobre la mesa; lo comprueba un segundo
 {t:LT(1)+.4,dur:.7,set:{hands:[null,W0(.36,.9)],lean:.2}},{t:T_PUT-.35,dur:.35,set:{hands:[null,W0(MONX,.8)],lean:.3},snd:[[.3,'monput']]},{t:T_PUT+.05,dur:.3,set:{hands:[null,W0(MONX-.1,.77)]}},
 {t:T_PUT+.5,dur:.7,set:{hands:[null,W0(.2,.82)],lean:.1,tilt:.02}},
 // se queda dormido sobre la mesa (noche): el torso cae hacia delante y la cabeza baja
 {t:T_DOZE,dur:1.3,set:{lean:.62,tilt:.55,hands:[W0(.22,.79),W0(.34,.79)]}},{t:LT(2)+.3,dur:.02,set:{lean:.64,tilt:.58}},
 // el altavoz suelta un susurro: levanta la cabeza de golpe
 {t:T_WAKE,dur:.35,set:{lean:.12,tilt:-.1,hands:[W0(.2,.8),W0(.36,.8)]},snd:[[.1,'cloth']]},
 // línea 7: se levanta (silla hacia atrás), coge el monitor de la mesa y sale corriendo
 {t:T_RISE-.35,dur:.35,set:{lean:.32,hands:[null,W0(MONX,.86)]}},
 {t:T_RISE,dur:.6,set:{x:XS+.05,hy:.93,lean:.2,tilt:0,feet:[[XS+.1,.08],[XS,.08]],hands:[L0(.1,.84),W0(MONX-.05,1.0)]},snd:[[.05,'scrape'],[.15,'creak'],[.3,'monpick']]},
 // noche siguiente: sentado con Lía en brazos (se oculta el corte con el fundido de escena)
 {t:LT(16)-.05,dur:.02,set:{x:XS2,z:DZ,hy:HS,f:1,lean:.1,tilt:.04,feet:SEATF2,hands:[L0(.27,HS+.1),L0(.12,HS+.36)]}},
 {t:LT(16)+3.0,dur:.5,set:{lean:.06,tilt:-.1}},{t:LT(17)-.4,dur:.4,set:{lean:.02,tilt:-.04}}]);
const kitScared=t=>(t>=LT(3)&&t<LT(7)+1)||t>=LT(16)+3;
function bundleDraw(g,cx,cy,sc,ang,o={}){g.save();g.translate(cx,cy);g.rotate(ang);const L=sc*.5,Wd=sc*.085;
  const gr=g.createLinearGradient(0,-Wd,0,Wd);gr.addColorStop(0,rgbm([240,238,230],o.lit??1));gr.addColorStop(1,rgbm([168,166,170],o.lit??1));g.fillStyle=gr;g.beginPath();g.moveTo(-L*.5,-Wd*.5);g.quadraticCurveTo(-L*.52,-Wd*1.0,-L*.1,-Wd*.95);g.quadraticCurveTo(L*.28,-Wd*.9,L*.34,-Wd*.62);g.lineTo(L*.34,Wd*.62);g.quadraticCurveTo(L*.26,Wd*.95,-L*.1,Wd*.98);g.quadraticCurveTo(-L*.52,Wd*1.0,-L*.5,Wd*.5);g.closePath();g.fill();
  g.strokeStyle=`rgba(90,100,130,${.45*(o.lit??1)})`;g.lineWidth=Math.max(1,sc*.006);for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(-L*.4,i*Wd*.4);g.quadraticCurveTo(0,i*Wd*.4+Wd*.12,L*.3,i*Wd*.4);g.stroke()}
  const fx=L*.5+(o.fx||0),fr=Wd*.9;g.fillStyle=rgbm([226,184,156],o.lit??1);g.beginPath();g.arc(fx-fr*.2,0,fr,0,7);g.fill();g.fillStyle=rgbm([214,188,200],o.lit??1);g.beginPath();g.arc(fx-fr*.2,-fr*.35,fr*1.02,Math.PI*1.02,Math.PI*1.98);g.closePath();g.fill();
  if(o.eyes){g.fillStyle='#1a0f0c';g.beginPath();g.ellipse(fx+fr*.15,-fr*.05,fr*.12,fr*(o.eyes>1?.16:.04),0,0,7);g.fill();g.beginPath();g.ellipse(fx-fr*.4,-fr*.05,fr*.1,fr*(o.eyes>1?.14:.04),0,0,7);g.fill()}
  g.strokeStyle='rgba(120,50,40,.6)';g.lineWidth=Math.max(1,fr*.08);g.beginPath();g.arc(fx-fr*.1,fr*.35,fr*.16,.2,Math.PI-.2);g.stroke();g.restore()}

// ================== LÍA (dibujo en metros) ==================
// Origen en el culito (donde apoya el antebrazo del padre); x hacia la espalda de Lía, y hacia abajo.
// Mira al pecho del padre (cara hacia -x) con la cabeza girada hacia la cámara, igual que en el primer plano (gorrito azul, manta gris).
const BLANK=[214,212,224],CAPC=[185,201,220];const [LIAC,liac]=OFF(W,H);
// cuando el padre se inclina con el monitor sobre la cuna, la luz verde le llega a Lía: fundido de la luz de la habitación a la del monitor
const LIA_X0=LT(12)+.2,LIA_X1=LT(12)+.8,liaMix=t=>clamp((t-LIA_X0)/(LIA_X1-LIA_X0));
function liaLayer(g,M,o,al){if(al<=0)return;if(al>=1){g.save();g.transform(M.a[0],M.a[1],M.b[0],M.b[1],M.e[0],M.e[1]);liaDraw(g,o);g.restore();return}
  liac.setTransform(1,0,0,1,0,0);liac.clearRect(0,0,W,H);liac.transform(M.a[0],M.a[1],M.b[0],M.b[1],M.e[0],M.e[1]);liaDraw(liac,o);liac.setTransform(1,0,0,1,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=al;g.drawImage(LIAC,0,0);g.restore()}
function liaDraw(c,o={}){const lt=o.lit??1,eyes=o.eyes||0,sm=o.smile||0,br=1+.012*Math.sin((o.t||0)*2.6);
  c.save();c.scale(1,br);
  // manta: cuerpo envuelto, con las piernas recogidas abajo
  const bg=c.createLinearGradient(-.08,0,.09,0);bg.addColorStop(0,rgbm(BLANK,.6*lt));bg.addColorStop(.55,rgbm(BLANK,1.05*lt));bg.addColorStop(1,rgbm(BLANK,.7*lt));c.fillStyle=bg;
  c.beginPath();c.moveTo(-.072,-.03);c.quadraticCurveTo(-.062,.022,.0,.02);c.quadraticCurveTo(.082,.018,.088,-.05);c.quadraticCurveTo(.096,-.2,.072,-.3);c.quadraticCurveTo(.056,-.35,.02,-.362);c.lineTo(-.046,-.356);c.quadraticCurveTo(-.082,-.3,-.079,-.2);c.quadraticCurveTo(-.081,-.1,-.072,-.03);c.closePath();c.fill();
  c.strokeStyle=rgbm(BLANK,.48*lt);c.lineWidth=.006;c.lineCap='round';
  [[-.06,-.07,.075,-.11],[-.066,-.16,.083,-.2],[-.05,-.255,.066,-.285]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2,(b+e)/2+.022,d,e);c.stroke()});
  c.fillStyle=rgbm([236,234,240],.95*lt);c.beginPath();c.ellipse(-.01,-.352,.064,.019,-.08,0,7);c.fill();
  // cabeza apoyada junto al hombro del padre
  const hx=-.014,hy=-.41,r=.058;const hg=c.createRadialGradient(hx-.018,hy-.012,.004,hx,hy,r*1.1);hg.addColorStop(0,rgbm([240,206,182],lt));hg.addColorStop(1,rgbm([204,156,132],lt));c.fillStyle=hg;c.beginPath();c.arc(hx,hy,r,0,7);c.fill();
  c.fillStyle=rgbm([218,164,140],lt);c.beginPath();c.ellipse(hx+r*.46,hy+r*.1,r*.15,r*.21,0,0,7);c.fill();
  // gorrito de punto (el mismo del primer plano)
  c.fillStyle=rgbm(CAPC,lt);c.beginPath();c.moveTo(hx-r*1.04,hy-r*.12);c.quadraticCurveTo(hx-r*.95,hy-r*1.25,hx+r*.1,hy-r*1.2);c.quadraticCurveTo(hx+r*1.15,hy-r*1.05,hx+r*1.06,hy-r*.05);c.quadraticCurveTo(hx+r*.5,hy-r*.42,hx-r*.1,hy-r*.46);c.quadraticCurveTo(hx-r*.65,hy-r*.45,hx-r*1.04,hy-r*.12);c.fill();
  c.strokeStyle=rgbm(CAPC,.68*lt);c.lineWidth=.004;c.beginPath();c.moveTo(hx-r*.95,hy-r*.28);c.quadraticCurveTo(hx,hy-r*.62,hx+r*.98,hy-r*.2);c.stroke();
  // cara en tres cuartos, hacia el pecho del padre
  const fx=hx-r*.42,fy=hy+r*.12;c.fillStyle=`rgba(226,118,112,${.26*lt})`;c.beginPath();c.arc(fx+r*.02,fy+r*.3,r*.17,0,7);c.fill();
  [[fx-r*.3,fy-r*.08],[fx+r*.14,fy-r*.09]].forEach(([ex,ey])=>{if(eyes>=2){c.fillStyle=`rgba(22,14,10,${lt})`;c.beginPath();c.ellipse(ex,ey,r*.09,r*.11,0,0,7);c.fill();c.fillStyle=`rgba(255,255,255,${.85*lt})`;c.beginPath();c.arc(ex-r*.035,ey-r*.045,r*.032,0,7);c.fill()}
    else{c.strokeStyle=`rgba(46,28,20,${.85*lt})`;c.lineWidth=.0035;c.beginPath();c.arc(ex,ey-r*.04,r*.09,.25,Math.PI-.25);c.stroke()}});
  c.fillStyle=rgbm([200,140,118],lt);c.beginPath();c.arc(fx-r*.1,fy+r*.16,r*.055,0,7);c.fill();
  c.strokeStyle=`rgba(140,56,52,${.75*lt})`;c.lineWidth=.0035;c.beginPath();if(sm>0)c.arc(fx-r*.08,fy+r*.3,r*.13*(.6+.4*sm),.3,Math.PI-.3);else{c.moveTo(fx-r*.16,fy+r*.4);c.lineTo(fx,fy+r*.4)}c.stroke();
  c.restore();
  // mano del padre sobre la espalda de Lía (la otra mano)
  if(o.backHand){c.fillStyle=rgbm(o.skin||SKIN,(o.handLit??.85)*lt);c.beginPath();c.ellipse(.082,-.2,.026,.048,.2,0,7);c.fill();
    for(let i=0;i<4;i++){c.beginPath();c.ellipse(.07-i*.011,-.248-i*.004,.0075,.03,-.35,0,7);c.fill()}
    c.strokeStyle=rgbm(o.skin||SKIN,.45*lt);c.lineWidth=.003;for(let i=0;i<3;i++){c.beginPath();c.moveTo(.064-i*.011,-.235);c.lineTo(.07-i*.011,-.225);c.stroke()}}}
// matriz de Lía tumbada boca arriba en la cuna (cabeza hacia -x, hacia el balancín), en el plano de la cuna
function liaLyingM(K){const e=K.P(1.24,.66,3.0),pd=K.P(1.24,.65,3.0),px=K.P(1.25,.66,3.0);if(!e||!pd||!px)return null;
  return {e:[e[0],e[1]],a:[(pd[0]-e[0])*100,(pd[1]-e[1])*100],b:[(px[0]-e[0])*100,(px[1]-e[1])*100]}}
// Lía en brazos, dibujada DENTRO del personaje: después del torso y antes del brazo cercano, que pasa por debajo de ella
function liaHook(o={}){return (c,d)=>{const {Lp,arms,K}=d;const wr=arms[0].wr,bx=wr[0]-.1,by=wr[1]+.03;
  const O=Lp(bx,by),X1=Lp(bx+.1,by),Y1=Lp(bx,by+.1);let a=[(X1[0]-O[0])*10,(X1[1]-O[1])*10],b=[(O[0]-Y1[0])*10,(O[1]-Y1[1])*10],e=O;
  const k=o.k??1;
  if(k<1){const F=liaLyingM(K);if(F){const ang=v=>Math.atan2(v[1],v[0]),len=v=>Math.hypot(v[0],v[1]);const a0=ang(F.a),a1=ang(a);let da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
    const aa=a0+da*k,la=lerp(len(F.a),len(a),k),lb=lerp(len(F.b),len(b),k),sg=Math.sign(a[0]*b[1]-a[1]*b[0])||1;
    a=[Math.cos(aa)*la,Math.sin(aa)*la];b=[Math.cos(aa+sg*Math.PI/2)*lb,Math.sin(aa+sg*Math.PI/2)*lb];e=[lerp(F.e[0],O[0],k),lerp(F.e[1],O[1],k)-Math.sin(Math.PI*k)*la*.12]}}
  liaLayer(c,{a,b,e},o,o.alpha??1)}}
// ================== EL CUARTO DE LÍA ==================
const NX0=-2.4,NX1=2.6,NZ1=3.5,NH=2.5,DOORN=[1.85,2.75];
const CRX0=.35,CRX1=1.55,CRZ0=2.7,CRZ1=3.4;            // cuna contra la pared del fondo, cerca de la puerta
const ENX=-.4,ENZ=3.05;                                  // dónde está la criatura (entre la cuna y el balancín)
const RKX=-1.4,RKZ=3.0;                                  // balancín, mirando a la cuna
const IRCAM={x:2.44,y:2.2,z:.4,yaw:-.8,pitch:-.45,F:540}; // la cámara del vigilabebés, montada alta en la pared derecha
const babyIn=t=>t<LT(12)+.8;
const rockAng=t=>{const k=clamp((t-(T_ENT-.5))/1.2);return t>T_TAPE+4?0:(.03*k)*Math.sin(t*1.7)+.004*Math.sin(t*.6)};
const gridZ=(Q,x0,x1,y0,y1,z,c,o={})=>{const sx=o.sx||.6,sy=o.sy||.6;for(let x=x0;x<x1-1e-6;x+=sx){const x2=Math.min(x1,x+sx);for(let y=y0;y<y1-1e-6;y+=sy){const y2=Math.min(y1,y+sy);quadW(Q,[[x,y,z],[x,y2,z],[x2,y2,z],[x2,y,z]],c,o.f?{f:o.f,x0:x,x1:x2}:{})}}};
const gridX=(Q,x,z0,z1,y0,y1,c,o={})=>{const sz=o.sz||.6,sy=o.sy||.6,dir=o.dir||1;for(let z=z0;z<z1-1e-6;z+=sz){const z2=Math.min(z1,z+sz);for(let y=y0;y<y1-1e-6;y+=sy){const y2=Math.min(y1,y+sy);quadW(Q,dir>0?[[x,y,z2],[x,y2,z2],[x,y2,z],[x,y,z]]:[[x,y,z],[x,y2,z],[x,y2,z2],[x,y,z2]],c)}}};
function rocker(Q,t,col){const th=rockAng(t),r=1.0,C0=[RKX,r],Cx=RKX+r*th,cs=Math.cos(th),sn=Math.sin(th);
  const R=(x,y,z)=>{const dx=x-C0[0],dy=y-C0[1];return [Cx+dx*cs-dy*sn,C0[1]+dx*sn+dy*cs,z]};
  [RKZ-.26,RKZ+.26].forEach(z=>{const pts=[];for(let a=-.48;a<=.48;a+=.08)pts.push(R(RKX+r*Math.sin(a),r-r*Math.cos(a)+.012,z));lineItem(Q,pts,col.map(v=>v*.9),.028,{bias:.1});
    [[-.26],[.26]].forEach(([dx])=>{const rx=RKX+dx,ry=r-Math.sqrt(r*r-dx*dx)+.012;lineItem(Q,[R(rx,ry,z),R(rx,.46,z)],col,.026,{bias:.12})});
    // brazo
    lineItem(Q,[R(RKX-.26,.46,z),R(RKX-.3,.9,z)],col,.03,{bias:.12});lineItem(Q,[R(RKX-.3,.7,z),R(RKX+.2,.68,z)],col,.024,{bias:.12});lineItem(Q,[R(RKX+.2,.68,z),R(RKX+.26,.46,z)],col,.024,{bias:.12})});
  // asiento y respaldo (con cojín)
  const S=[R(RKX-.3,.46,RKZ-.27),R(RKX+.28,.46,RKZ-.27),R(RKX+.28,.46,RKZ+.27),R(RKX-.3,.46,RKZ+.27)];Q.push({p:S,c:[170,140,112],bias:.15});
  lineItem(Q,[R(RKX-.3,.5,RKZ-.26),R(RKX-.33,1.0,RKZ-.26)],col.map(v=>v*1.05),.032,{bias:.14});lineItem(Q,[R(RKX-.3,.5,RKZ+.26),R(RKX-.33,1.0,RKZ+.26)],col.map(v=>v*1.05),.032,{bias:.14});
  for(let i=0;i<4;i++){const y=.62+i*.1;lineItem(Q,[R(RKX-.31-i*.004,y,RKZ-.26),R(RKX-.31-i*.004,y,RKZ+.26)],col,.018,{bias:.14})}}
function nurseryWorld(g,t,cam,o={}){const Q=[],QF=[],QB=[],QD=[],mode=o.mode||'dark',ir=mode==='ir',lit=mode==='lit';
  const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.35};
  if(ir){env.amb=.03;env.fall=.2;env.lights.push({x:IRCAM.x-.1,y:IRCAM.y-.1,z:IRCAM.z+.1,i:(o.irPow??1)*2.7,on:1});env.max=1.05}
  else if(lit){env.amb=.17;env.fall=.34;env.max=1.1;env.tint=[1.06,1.0,.9];env.lights.push({x:.5,y:1.9,z:1.9,i:1.15,on:1});env.lights.push({x:-1.0,y:2.0,z:2.0,i:.4,on:1})}
  else if(mode==='dawn'){env.amb=.2;env.fall=.22;env.tint=[1.06,1.0,.92];env.lights.push({x:-.4,y:1.8,z:3.3,i:1.5,on:1});env.lights.push({x:1.4,y:1.2,z:.6,i:.8,on:1})}
  else{env.amb=.06;env.fall=.5;env.tint=[.78,.9,1.18];env.lights.push({x:-.4,y:1.75,z:3.35,i:.4,on:1});env.lights.push({x:2.1,y:.5,z:3.38,i:.55*(o.nl??1),on:1})}
  const wallC=ir?[150,150,150]:[222,200,150],floorC=ir?[125,125,125]:[158,120,86],ceilC=ir?[140,140,140]:[226,226,222];
  // suelo y techo en cuadrículas finas (la luz de la cámara infrarroja se degrada con la distancia) y se extienden hacia delante (no hay pared frontal)
  const NZ0=-3;for(let x=NX0;x<NX1-1e-6;x+=.5)for(let z=NZ0;z<NZ1-1e-6;z+=.5){const x2=Math.min(NX1,x+.5),z2=Math.min(NZ1,z+.5);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],floorC,{f:plankF});quadW(QB,[[x,NH,z],[x2,NH,z],[x2,NH,z2],[x,NH,z2]],ceilC)}
  gridZ(QB,NX0,NX1,0,NH,NZ1,wallC);gridX(QB,NX0,NZ0,NZ1,0,NH,wallC.map(v=>v*.92),{sz:.75});
  // pared derecha con el hueco de la puerta
  gridX(QB,NX1,NZ0,DOORN[0],0,NH,wallC.map(v=>v*.88),{dir:-1,sz:.75});gridX(QB,NX1,DOORN[1],NZ1,0,NH,wallC.map(v=>v*.88),{dir:-1});gridX(QB,NX1,DOORN[0],DOORN[1],2.05,NH,wallC.map(v=>v*.88),{dir:-1,sz:.9,sy:.45});
  [[DOORN[0]-.07,DOORN[0]],[DOORN[1],DOORN[1]+.07]].forEach(([a,b])=>quadW(QD,[[NX1-.01,0,b],[NX1-.01,2.12,b],[NX1-.01,2.12,a],[NX1-.01,0,a]],ir?[230,230,230]:[236,232,222],{bias:.03}));
  quadW(QD,[[NX1-.01,2.05,DOORN[1]],[NX1-.01,2.12,DOORN[1]],[NX1-.01,2.12,DOORN[0]],[NX1-.01,2.05,DOORN[0]]],ir?[230,230,230]:[236,232,222],{bias:.03});
  quadW(QD,[[NX0,.01,NZ1-.005],[NX0,.11,NZ1-.005],[NX1,.11,NZ1-.005],[NX1,.01,NZ1-.005]],ir?[235,235,235]:[240,236,226],{bias:.05});
  // el hueco de la puerta deja ver el pasillo (luz tenue)
  QB.push({p:[[NX1+1.0,0,DOORN[0]],[NX1+1.0,2.05,DOORN[0]],[NX1+1.0,2.05,DOORN[1]],[NX1+1.0,0,DOORN[1]]],c:ir?[90,90,90]:(lit?[190,160,110]:[40,36,40]),e:ir?.4:(lit?.5:.35),bias:-.5});
  // ventana con cortinas (ciudad de noche / luz de amanecer)
  const WP=[[-.85,2.15,NZ1-.012],[.05,2.15,NZ1-.012],[-.85,1.2,NZ1-.012],[.05,1.2,NZ1-.012]],dawn=mode==='dawn';
  QD.push({p:[WP[0],WP[1],WP[3],WP[2]],c:[0,0,0],a:0,bias:.05,f:(g2,K)=>texQuad(g2,K,WP,300,320,x=>{if(ir){x.fillStyle='#050505';x.fillRect(0,0,300,320);x.strokeStyle='#bbb';x.lineWidth=12;x.strokeRect(0,0,300,320);x.beginPath();x.moveTo(150,0);x.lineTo(150,320);x.stroke();return}
    const sk=x.createLinearGradient(0,0,0,320);sk.addColorStop(0,dawn?'#f2b98a':'#0b1630');sk.addColorStop(1,dawn?'#ffe2b8':'#233a68');x.fillStyle=sk;x.fillRect(0,0,300,320);if(!dawn){x.fillStyle='rgba(235,240,250,.95)';x.beginPath();x.arc(80,70,20,0,7);x.fill();x.fillStyle='rgba(255,205,125,.85)';[[200,250],[230,262],[60,270]].forEach(([a,b])=>x.fillRect(a,b,6,8))}
    x.fillStyle=dawn?'#6a5a52':'#04060c';x.fillRect(0,250,90,70);x.fillRect(150,225,110,95);x.strokeStyle=ir?'#bbb':'#e8e8ea';x.lineWidth=12;x.strokeRect(0,0,300,320);x.beginPath();x.moveTo(150,0);x.lineTo(150,320);x.stroke()},false)});
  [[-.98,-.85],[.05,.18]].forEach(([a,b],i)=>quadW(QD,[[a,2.3,NZ1-.02],[b,2.3,NZ1-.02],[b,.9,NZ1-.02],[a,.9,NZ1-.02]].map(p=>p),ir?[200,200,200]:[150,190,205],{bias:.08}));
  // luna y estrellas pintadas sobre la cuna
  const MP=[[.55,2.0,NZ1-.012],[1.35,2.0,NZ1-.012],[.55,1.3,NZ1-.012],[1.35,1.3,NZ1-.012]];
  QD.push({p:[MP[0],MP[1],MP[3],MP[2]],c:[0,0,0],a:0,bias:.05,f:(g2,K,it)=>texQuad(g2,K,MP,320,280,x=>{x.fillStyle=ir?'#ddd':'#f4e6a8';x.beginPath();x.arc(150,130,66,0,7);x.fill();x.fillStyle=ir?'#bbb':'#e2d08a';x.beginPath();x.arc(172,112,56,0,7);x.fill();x.fillStyle=ir?'#ddd':'#f4e6a8';x.beginPath();x.arc(122,138,50,0,7);x.fill();
    [[40,40],[270,50],[60,230],[262,210],[210,24],[30,150]].forEach(([a,b])=>{x.save();x.translate(a,b);x.beginPath();for(let i=0;i<10;i++){const r=i%2?7:16,an=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(an)*r,Math.sin(an)*r)}x.closePath();x.fill();x.restore()})},{L:clamp((it.L||.3)*1.15+.04,0,1.1),fk:0,fc:[0,0,0]})});
  // alfombra redonda
  if(!ir){const RG=[[-.8,.006,1.4],[1.0,.006,1.4],[-.8,.006,2.4],[1.0,.006,2.4]];
  QD.push({p:[RG[0],RG[1],RG[3],RG[2]],c:[0,0,0],a:0,bias:-.2,f:(g2,K,it)=>texQuad(g2,K,RG,360,200,x=>{x.fillStyle=ir?'#8a8a8a':'#7aa088';x.beginPath();x.ellipse(180,100,176,96,0,0,7);x.fill();x.strokeStyle=ir?'#ddd':'#e8e0c8';x.lineWidth=9;x.beginPath();x.ellipse(180,100,150,80,0,0,7);x.stroke()},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})})}
  // cómoda contra la pared izquierda
  const dc=ir?[215,215,215]:[232,226,212];cube(Q,S0,NX0+.02,NX0+.55,0,.86,2.5,3.45,dc);for(let i=0;i<3;i++)quadW(Q,[[NX0+.56,.1+i*.25,2.55],[NX0+.56,.3+i*.25,2.55],[NX0+.56,.3+i*.25,3.4],[NX0+.56,.1+i*.25,3.4]],dc.map(v=>v*.86),{bias:.2});
  // ---- cuna: patas, colchón, barrotes delanteros/traseros/laterales, barandilla
  const cw=ir?[190,190,190]:[236,230,216];[[CRX0,CRZ0],[CRX1,CRZ0],[CRX0,CRZ1],[CRX1,CRZ1]].forEach(([x,z])=>cube(Q,S0,x-.025,x+.025,0,1.06,z-.025,z+.025,cw,{bias:.1}));
  cube(Q,S0,CRX0+.03,CRX1-.03,.46,.56,CRZ0+.03,CRZ1-.03,ir?[200,200,200]:[190,208,230],{bias:-.02});
  cube(Q,S0,CRX0,CRX1,1.0,1.06,CRZ1-.04,CRZ1,cw,{bias:.1});
  for(let x=CRX0+.07;x<CRX1-.03;x+=.082)lineItem(Q,[[x,.56,CRZ1-.02],[x,1.02,CRZ1-.02]],cw,.014,{bias:.05});
  for(let z=CRZ0+.08;z<CRZ1-.04;z+=.082){lineItem(Q,[[CRX0,.56,z],[CRX0,1.02,z]],cw,.014,{bias:.08});lineItem(Q,[[CRX1,.56,z],[CRX1,1.02,z]],cw,.014,{bias:.08})}
  cube(Q,S0,CRX0-.01,CRX0+.01,1.0,1.06,CRZ0,CRZ1,cw,{bias:.1});cube(Q,S0,CRX1-.01,CRX1+.01,1.0,1.06,CRZ0,CRZ1,cw,{bias:.1});
  // Lía dentro de la cuna (entre el colchón y los barrotes delanteros)
  if(babyIn(t)){const bx=1.0,bz=3.0;Q.push({p:[[bx-.28,.56,bz],[bx+.28,.56,bz],[bx+.28,.74,bz]],c:[0,0,0],a:0,bias:.02,f:(g2,K,it)=>{const M=liaLyingM(K);if(!M)return;liaLayer(g2,M,{t,lit:ir?1.25:clamp((it.L||.2)*1.5+.15,.25,1.25),eyes:0},o.who==='tap'?1:1-liaMix(t))}})}
  // barrotes delanteros (por delante de Lía)
  for(let x=CRX0+.07;x<CRX1-.03;x+=.082)lineItem(QF,[[x,.56,CRZ0+.02],[x,1.02,CRZ0+.02]],cw,.014,{bias:.05});cube(QF,S0,CRX0,CRX1,1.0,1.06,CRZ0,CRZ0+.04,cw,{bias:.1});
  // móvil colgado sobre la cuna: sus figuras giran muy despacio
  Q.push({p:[[.95,2.5,3.0],[.95,2.2,3.0],[1.0,2.2,3.0]],c:[0,0,0],a:0,bias:.3,f:(g2,K,it)=>{const top=K.P(.95,2.5,3.05),ar=K.P(.95,1.95,3.05);if(!top||!ar)return;const sc=K.F/ar[2];g2.strokeStyle=ir?'#ddd':'#c8c0b0';g2.lineWidth=Math.max(1,sc*.008);g2.beginPath();g2.moveTo(top[0],top[1]);g2.lineTo(ar[0],ar[1]);g2.stroke();
    for(let i=0;i<4;i++){const a=t*.5+i*Math.PI/2,hx=.95+.24*Math.cos(a),hz=3.05+.1*Math.sin(a),p0=K.P(.95,1.95,3.05),p1=K.P(hx,1.95,hz),p2=K.P(hx,1.74,hz);if(!p0||!p1||!p2)continue;g2.beginPath();g2.moveTo(p0[0],p0[1]);g2.lineTo(p1[0],p1[1]);g2.lineTo(p2[0],p2[1]);g2.stroke();
      g2.fillStyle=ir?['#ddd','#bbb','#eee','#ccc'][i]:['#e8a0a0','#a0c8e8','#e8d890','#a8d8a8'][i];g2.beginPath();g2.arc(p2[0],p2[1]+sc*.04,sc*.05,0,7);g2.fill()}}});
  // balancín
  rocker(Q,t,ir?[200,200,200]:[130,92,60]);
  // lámpara del techo y luz de noche
  if(!ir){Q.push({p:[[.5,2.45,1.9],[.55,2.45,1.9],[.55,2.4,1.9]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(.5,2.42,1.9);if(!p)return;const sc=K.F/p[2];g2.fillStyle=lit?'#fff6dd':'#3a3a3c';g2.beginPath();g2.ellipse(p[0],p[1],sc*.16,sc*.045,0,0,7);g2.fill();if(lit)glowAt(g2,p[0],p[1]+sc*.1,sc*.8,[255,226,160],.2)}});
    Q.push({p:[[2.1,.4,3.48],[2.15,.4,3.48],[2.15,.3,3.48]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(2.12,.35,3.48);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#ffcc88';g2.beginPath();g2.arc(p[0],p[1],sc*.04,0,7);g2.fill();glowAt(g2,p[0],p[1],sc*(lit?.5:1.1),[255,170,90],lit?.25:.55*(o.nl??1))}})}
  if(o.stool)cube(Q,S0,TSTX-.22,TSTX+.22,0,STH,TSTZ-.22,TSTZ+.22,[168,128,84],{bias:.05});
  // interruptor junto a la puerta (pared derecha)
  quadW(QD,[[NX1-.012,1.38,1.64],[NX1-.012,1.38,1.54],[NX1-.012,1.24,1.54],[NX1-.012,1.24,1.64]].map(p=>p),ir?[240,240,240]:[240,238,230],{bias:.1});
  // la cámara del vigilabebés, montada alta en la pared derecha: con su anillo de LED infrarrojos (se ven rojos muy tenues)
  if(!ir){const cx=NX1-.1,cy=2.2,cz=IRCAM.z,tp=o.tape||0;cube(Q,S0,cx-.04,cx+.1,cy-.05,cy+.05,cz-.06,cz+.06,[236,236,232],{bias:.08});
    Q.push({p:[[cx-.045,cy+.05,cz-.06],[cx-.045,cy+.05,cz+.06],[cx-.045,cy-.05,cz+.06],[cx-.045,cy-.05,cz-.06]],c:[0,0,0],a:0,bias:.15,f:(g2,K,it)=>{const p=K.P(cx-.045,cy,cz);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#0a0a0c';g2.beginPath();g2.arc(p[0],p[1],sc*.032,0,7);g2.fill();g2.fillStyle='#223';g2.beginPath();g2.arc(p[0],p[1],sc*.018,0,7);g2.fill();
      for(let i=0;i<8;i++){const a=i*Math.PI/4,lx=p[0]+Math.cos(a)*sc*.046,ly=p[1]+Math.sin(a)*sc*.046,cov=tp>=3||(tp>=2&&i>=2&&i<6)||(tp>=1&&i<3);g2.fillStyle=cov?'#050505':'#3a0808';g2.beginPath();g2.arc(lx,ly,Math.max(1.2,sc*.008),0,7);g2.fill();if(!cov&&mode!=='lit'&&mode!=='dawn')glowAt(g2,lx,ly,Math.max(3,sc*.03),[255,40,30],.5)}}})}
  const K=cam3(cam);drawWorld(g,K,QB,env);drawWorld(g,K,QD,env);drawWorld(g,K,Q,env);return {K,env,QF,mode}}

// ================== LA CRIATURA (solo existe en la imagen infrarroja) ==================
const ENTC={s:1.22,top:[232,235,232],pants:[232,235,232],shoe:[232,235,232],skin:[238,240,236],hair:'#101010',longHair:1,dress:1,headK:.9,surf:'wood',noFace:1};
const ENT=mkChar(ENTC,{x:ENX,z:ENZ,hy:.93*1.22,f:1,lean:.02,head:1,tilt:.15,feet:[[ENX+.06,.08*1.22],[ENX-.05,.08*1.22]],hands:[L0(.03,.86),L0(-.04,.84)],item:null,hs:'none',light:0},[
 // línea 11: levanta la mano derecha y se la pone sobre los labios
 {t:T_FING-.1,dur:.7,set:{hands:[W0(ENX+.25,1.95),null],lean:.0}},{t:LT(12)+.4,dur:.5,set:{hands:[L0(.03,.86),null]}},
 // línea 13: se acerca a la cuna (dos pasos) y se queda mirándola con la cabeza inclinada
 {t:LT(13)+.3,dur:.5,step:1,set:{x:ENX+.25,feet:[[ENX+.32,.08*1.22],[ENX+.2,.08*1.22]],tilt:.6,lean:.1},snd:STP},{t:LT(13)+.95,dur:.5,step:1,set:{x:ENX+.52,feet:[[ENX+.6,.08*1.22],[ENX+.46,.08*1.22]],tilt:.75,lean:.16},snd:STP}]);
const entVis=t=>t>=T_ENT&&t<T_TAPE+.15;
const entTurn=t=>clamp((t-T_TURN0)/(T_TURN1-T_TURN0));
// 0 = de perfil mirando a la cuna · 1 = de frente a la cámara (entre la vuelta de la cabeza y el cierre de la puerta)
const entFace=t=>t<T_TURN0?0:t<LT(7)?entTurn(t):t<LT(8)?1:t<LT(11)?1-ease(clamp((t-LT(8)-.0)/1.0)):t<T_FING+.2?ease(clamp((t-LT(11)+.0)/.35)):t<LT(13)?1:0;
function entityFlicker(t){if(t<T_ENT+.5){const k=t-T_ENT;return Math.sin(k*70)>-.2||k>.4?1:0}return 1}
function frontalHead(g,hc,r,o={}){const a=o.a??1,th=o.turn??1;g.save();g.translate(hc[0],hc[1]);g.rotate(o.tilt||0);g.scale(Math.max(.4,th),1);g.globalAlpha=a;
  // pelo largo y negro a ambos lados, cara larga y muy pálida
  g.fillStyle='#0b0b0b';g.beginPath();g.moveTo(-r*1.05,-r*.6);g.quadraticCurveTo(-r*1.25,r*1.6,-r*.8,r*3.0);g.lineTo(-r*.2,r*2.4);g.lineTo(-r*.55,r*.3);g.closePath();g.fill();g.beginPath();g.moveTo(r*1.05,-r*.6);g.quadraticCurveTo(r*1.25,r*1.6,r*.8,r*3.0);g.lineTo(r*.2,r*2.4);g.lineTo(r*.55,r*.3);g.closePath();g.fill();
  const fg=g.createLinearGradient(0,-r*1.1,0,r*1.4);fg.addColorStop(0,'#f2f4f0');fg.addColorStop(1,'#cdd2cc');g.fillStyle=fg;g.beginPath();g.ellipse(0,0,r*.86,r*1.18,0,0,7);g.fill();
  g.fillStyle='#0b0b0b';g.beginPath();g.moveTo(-r*.98,-r*.2);g.quadraticCurveTo(0,-r*1.7,r*.98,-r*.2);g.quadraticCurveTo(r*.3,-r*.75,0,-r*.62);g.quadraticCurveTo(-r*.3,-r*.75,-r*.98,-r*.2);g.fill();
  // cuencas hundidas y ojos que reflejan la luz infrarroja (brillan blancos)
  const eyeY=-r*.12,ex=r*.34;g.fillStyle='#161616';[-1,1].forEach(s=>{g.beginPath();g.ellipse(s*ex,eyeY,r*.24,r*.2,0,0,7);g.fill()});
  const eg=o.eye??1;[-1,1].forEach(s=>{g.fillStyle=`rgba(255,255,255,${.95*eg})`;g.beginPath();g.arc(s*ex,eyeY,r*.09,0,7);g.fill();const gl=g.createRadialGradient(s*ex,eyeY,1,s*ex,eyeY,r*.7);gl.addColorStop(0,`rgba(255,255,255,${.55*eg})`);gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(s*ex-r,eyeY-r,r*2,r*2)});
  g.strokeStyle='rgba(60,60,60,.55)';g.lineWidth=r*.04;g.beginPath();g.moveTo(0,eyeY+r*.15);g.lineTo(-r*.05,r*.42);g.lineTo(r*.06,r*.45);g.stroke();
  // boca: una línea fina que se abre un poco más de lo debido
  const mo=o.mouth||0;g.fillStyle='#0c0c0c';g.beginPath();g.ellipse(0,r*.72,r*(.2+.08*mo),r*(.015+.1*mo),0,0,7);g.fill();
  if(o.finger){g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=r*.12;g.fillStyle='#f4f6f2';g.strokeStyle='rgba(20,20,20,.8)';g.lineWidth=r*.04;g.beginPath();g.roundRect(-r*.1,r*.12,r*.2,r*1.0,r*.1);g.fill();g.stroke();
    g.beginPath();g.moveTo(-r*.1,r*.32);g.lineTo(r*.1,r*.32);g.moveTo(-r*.1,r*.6);g.lineTo(r*.1,r*.6);g.stroke();g.beginPath();g.ellipse(r*.02,r*1.08,r*.34,r*.28,0,0,7);g.fill();g.stroke();g.restore()}
  g.restore()}

// ================== EL NARRADOR EN EL CUARTO ==================
const NURC=Object.assign({},NARR,{surf:'wood'});
const NSW=[[NX1+.2,2.3]];
const NUR=mkChar(NURC,{x:3.3,z:2.3,hy:.93,f:-1,lean:.04,head:1,tilt:0,feet:[[3.28,.08],[3.36,.08]],hands:[L0(.06,.86),{l:[.2,1.0],keep:1}],item:null,hs:'none',light:0},[
 // entra por la puerta con el monitor en la mano lejana y, ya dentro, estira el brazo hacia atrás para accionar el interruptor
 {t:LT(8)-.05,walk:{to:2.2,z:2.3,v:2.3,surf:'wood'}},
 {t:T_LON-.3,dur:.28,set:{lean:.08,hands:[W0(NX1-.02,1.32),W0(1.8,1.02)]}},{t:T_LON-.02,dur:.05,set:{hands:[W0(NX1-.02,1.32),null]}},
 {t:T_LON+.35,dur:.4,set:{lean:.03,hands:[L0(.06,.86),W0(1.8,1.0)]}},
 // mira la cuna y el rincón
 {t:LT(8)+2.2,dur:.5,set:{head:.3,tilt:.05}},{t:LT(8)+3.0,dur:.5,set:{head:1}},
 // apaga la luz y sube el monitor hasta la altura de los ojos
 {t:T_LOFF-.3,dur:.28,set:{lean:.08,hands:[W0(NX1-.02,1.32),null]}},{t:T_LOFF-.02,dur:.05,set:{hands:[W0(NX1-.02,1.3),null]}},
 {t:T_LOFF+.3,dur:.55,set:{lean:.1,tilt:.12,hands:[L0(.05,.86),W0(1.78,1.36)]}},
 // línea 12: da un paso, se inclina sobre la cuna, recoge a Lía con el brazo libre y se retira de espaldas sin soltar el monitor
 {t:LT(12)+.1,dur:.4,step:1,set:{x:1.85,lean:.3,feet:[[1.92,.08],[1.8,.08]],hands:[W0(1.5,1.12),W0(1.2,1.36)]},snd:STP},
 {t:LT(12)+.5,dur:.55,set:{x:1.85,hy:.78,lean:.6,tilt:.2,feet:[[1.95,.08],[1.75,.08]],hands:[W0(1.16,.86),W0(1.2,1.36)]}},
 {t:T_LIFT,dur:.65,set:{x:1.85,hy:.93,lean:.1,tilt:.08,feet:[[1.92,.08],[1.8,.08]],hands:[L0(.27,1.0),L0(.47,1.38)]}},
 {t:T_LIFT+.7,dur:.3,step:1,set:{x:2.05,lean:.04,feet:[[2.12,.08],[2.0,.08]]},snd:STP},{t:T_LIFT+1.05,dur:.3,step:1,set:{x:2.3,feet:[[2.37,.08],[2.25,.08]]},snd:STP},{t:T_LIFT+1.4,dur:.3,step:1,set:{x:2.55,feet:[[2.62,.08],[2.5,.08]]},snd:STP},
 {t:T_LIFT+1.75,dur:.3,step:1,set:{x:2.8,feet:[[2.87,.08],[2.75,.08]]},snd:STP},{t:T_LIFT+2.1,dur:.3,step:1,set:{x:3.05,feet:[[3.12,.08],[3.0,.08]]},snd:STP}]);
const nurScared=t=>t>=LT(8)+2.0;

// ================== IMAGEN INFRARROJA: lo que ve la cámara ==================
const [IRW,irw]=OFF(W,H);                              // render 3D completo de la cámara
const [IRC,irc]=OFF(720,540);                          // imagen procesada 4:3 (lo que sale en la pantalla del monitor)
const IRPOW=t=>{if(t<stripAt[0])return 1;if(t<LT(14)+3.1)return 1-.7*(t-stripAt[0])/(LT(14)+3.1-stripAt[0]);if(t<T_TAPE)return .3*(1-(t-LT(14)-3.1)/(T_TAPE-LT(14)-3.1));return 0};
function irFeed(t,o={}){
  const on=t<T_TAPE+.1,pw=on?IRPOW(t):0;const z=o.zoom||1,fx=o.fx??540,fy=o.fy??405;
  irw.setTransform(1,0,0,1,0,0);irw.fillStyle='#000';irw.fillRect(0,0,W,H);
  // zoom óptico: la cámara re-apunta a lo que se mira y estrecha el campo (más detalle que ampliar el recorte)
  const zr=Math.min(z,3.4),zc=z/zr;
  if(on){const cam=Object.assign({},IRCAM);if(zr>1.05){cam.yaw+=Math.atan((fx-540)/IRCAM.F)*.97;cam.pitch-=Math.atan((fy-405)/IRCAM.F)*.97;cam.F=IRCAM.F*zr}
    const r=nurseryWorld(irw,t,cam,{mode:'ir',irPow:Math.max(.12,pw)}),K=r.K;
    // quién está en la habitación en este instante (la cámara los ve a todos, y ellos no ven a la criatura)
    if(t>=LT(12)-.5&&t<T_LIFT+1.2){const st=charState(NUR,t,{breath:1});st.scared=true;const cfgN=Object.assign({},NURC,{top:[170,172,180],pants:[160,164,176],shoe:[230,230,230]});drawPerson(irw,K,st,cfgN,{dark:.1,src:[],elb:t>=T_LIFT+.3?[1,0]:null,mid:t>=LIA_X0?liaHook({t,k:babyCarry(t),lit:1.2,alpha:liaMix(t)}):null},t);r.nst=st}
    if(entVis(t)&&entityFlicker(t)){const st=charState(ENT,t,{breath:1});const fc=entFace(t);const head=lerp(1,.3,Math.min(1,fc*1.6));st.head=head;const cfgE=Object.assign({},ENTC);drawPerson(irw,K,st,cfgE,{dark:.0,src:[]},t);
      if(fc>.25){const hw=headW(st,ENTC);const pr=K.P(hw[0],hw[1]+.01,st.z);if(pr){const sc=K.F/pr[2],rr0=sc*.1*ENTC.s*.95;
        // tapa la cabeza de perfil con la de frente (el giro: la cara pasa de ser un perfil estrecho a mostrarse entera)
        const tk=clamp((fc-.25)/.75);frontalHead(irw,[pr[0],pr[1]],rr0,{turn:.45+.55*tk,tilt:ease(clamp((t-LT(13))/.8))*0+(t>=LT(13)?.35:0)*0,eye:1,mouth:t>=LT(11)&&t<LT(12)?0:Math.max(0,Math.sin(t*3)*.0),finger:t>=T_FING&&t<LT(12)+.5})}}
      // ojos que reflejan el infrarrojo (también de lejos y de perfil): dos puntos blancos
      if(fc<=.25){const hw=headW(st,ENTC),pr=K.P(hw[0]+.07*ENTC.s,hw[1]+.0,st.z);if(pr&&t>=T_ENT+.4){const sc=K.F/pr[2];glowAt(irw,pr[0],pr[1],sc*.06,[255,255,255],.9)}}
      r.ent=st}
    if(o.eyeshine&&o.eyeshine>0){const hw=[ENX,1.95],a=K.P(hw[0]-.05,hw[1],ENZ),b=K.P(hw[0]+.05,hw[1],ENZ);[a,b].forEach(p=>{if(p){const sc=K.F/p[2];glowAt(irw,p[0],p[1],sc*.07,[255,255,255],o.eyeshine);irw.fillStyle=`rgba(255,255,255,${o.eyeshine})`;irw.beginPath();irw.arc(p[0],p[1],sc*.012,0,7);irw.fill()}})}
  }
  // recorte 4:3 desde el centro del render y procesado a "visión nocturna" (blanco y negro verdoso, contraste duro, ruido)
  const sw=1080/zc,sh=810/zc,fxx=zr>1.05?540:fx,fyy=zr>1.05?405:fy,sx=clamp(fxx-sw/2,0,1080-sw)+0,sy=clamp(fyy-sh/2,0,810-sh);const oy=VPH-405;
  irc.setTransform(1,0,0,1,0,0);irc.fillStyle='#000';irc.fillRect(0,0,720,540);
  irc.filter=`grayscale(1) contrast(${1.45+.3*(1-pw)}) brightness(${on?1.18:0})`;irc.drawImage(IRW,sx,oy+sy,sw,sh,0,0,720,540);irc.filter='none';
  irc.globalCompositeOperation='multiply';irc.fillStyle='rgb(170,255,190)';irc.fillRect(0,0,720,540);irc.globalCompositeOperation='source-over';
  // viñeteado y suciedad típicos de una cámara barata
  const vg=irc.createRadialGradient(360,270,120,360,270,470);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.62)');irc.fillStyle=vg;irc.fillRect(0,0,720,540);
  // ruido y líneas
  irc.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<540;y+=3)irc.fillRect(0,y,720,1);
  const ns=on?.12+.5*(1-pw):.5;for(let i=0;i<260*(1+3*(1-pw));i++){const v=hash(i*7.1+Math.floor(t*30)*3.3);irc.fillStyle=`rgba(200,255,215,${(.1+.3*hash(i*1.7+t))*ns})`;irc.fillRect(hash(i*3.3+t*31)*720,hash(i*9.1+t*17)*540,1+hash(i)*3,1)}
  const bar=((t*70)%900)-120;irc.fillStyle='rgba(0,0,0,.14)';irc.fillRect(0,bar,720,38);
  if(Math.sin(t*3.7)>.985){irc.drawImage(IRC,0,200,720,14,hash(t)*30-15,200,720,14)}
  window.__feedCur=IRC;return IRC}
// ================== EL PASILLO ==================
const HX0=-4.3,HX1=4.2,HZ1=3.0,HH=2.4,HDZ=[1.7,2.6],HAZ=2.15;
const doorAng=t=>t<LT(13)+1.15?1.45:t<LT(13)+1.7?1.45*(1-ease((t-LT(13)-1.15)/.55)):0;
function hallSet(g,t,cam,o={}){const Q=[],hx=o.hx??0;
  const env={lights:[],amb:.05,fall:.55,tint:[.9,.98,1.12],max:1.2};env.lights.push({x:-.4,y:1.85,z:2.8,i:.55,on:1});env.lights.push({x:1.9,y:.3,z:2.9,i:.28,on:1});env.lights.push({x:hx,y:1.3,z:1.9,i:.4,on:1});
  floorWalls(Q,HX0,HX1,0,HZ1,HH,{floorF:plankF,floor:[112,82,58],wall:[100,96,108],ceil:[64,62,68],noLeft:1,noRight:1});
  quadW(Q,[[HX0,.01,HZ1-.005],[HX0,.11,HZ1-.005],[HX1,.11,HZ1-.005],[HX1,.01,HZ1-.005]],[60,52,46],{bias:.05});
  // pared del fondo del pasillo: puertas cerradas, cuadros y una lámpara de pared
  for(const [a,b] of [[-2.2,-1.3],[.2,1.1],[2.6,3.5]]){const P=[[a,2.05,HZ1-.012],[b,2.05,HZ1-.012],[a,0,HZ1-.012],[b,0,HZ1-.012]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.06,f:(g2,K,it)=>texQuad(g2,K,P,180,410,x=>doorTex(x,'#cfc8b8'),{L:clamp((it.L||.3)*1.15+.04,0,1.1),fk:0,fc:[0,0,0]})})}
  [[-.9,1.9],[1.5,1.8],[-3.3,1.85]].forEach(([cx,cy],i)=>{const P=[[cx-.28,cy+.2,HZ1-.012],[cx+.28,cy+.2,HZ1-.012],[cx-.28,cy-.2,HZ1-.012],[cx+.28,cy-.2,HZ1-.012]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.06,f:(g2,K,it)=>texQuad(g2,K,P,280,200,x=>{x.fillStyle='#2a2018';x.fillRect(0,0,280,200);x.fillStyle=['#8aa4b8','#c8a874','#9ab890'][i];x.fillRect(14,14,252,172);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(110+i*30,120,40,0,7);x.fill();x.fillRect(150,90,70,80)},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})})});
  Q.push({p:[[-.4,1.85,HZ1-.02],[-.35,1.85,HZ1-.02],[-.35,1.75,HZ1-.02]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(-.38,1.8,HZ1-.03);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#e8d8b8';g2.fillRect(p[0]-sc*.04,p[1]-sc*.05,sc*.08,sc*.1);glowAt(g2,p[0],p[1],sc*.9,[255,210,140],.3)}});
  // alfombra de pasillo y una lamparita enchufada junto al suelo
  const RP=[[-2.6,.008,1.6],[2.8,.008,1.6],[-2.6,.008,2.7],[2.8,.008,2.7]];Q.push({p:[RP[0],RP[1],RP[3],RP[2]],c:[0,0,0],a:0,bias:-.2,f:(g2,K,it)=>texQuad(g2,K,RP,540,110,x=>{x.fillStyle='#6a3a3a';x.fillRect(0,0,540,110);x.strokeStyle='#caa87a';x.lineWidth=6;x.strokeRect(10,10,520,90)},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})});
  Q.push({p:[[1.8,.3,HZ1-.02],[1.85,.3,HZ1-.02],[1.85,.2,HZ1-.02]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(1.82,.28,HZ1-.03);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#bfe0ff';g2.beginPath();g2.arc(p[0],p[1],sc*.035,0,7);g2.fill();glowAt(g2,p[0],p[1],sc*.8,[150,200,255],.35)}});
  // extremo izquierdo: la puerta del cuarto de Lía (se abre hacia el pasillo)
  wallXs(Q,HX0,0,HDZ[0],0,HH,[100,96,108]);wallXs(Q,HX0,HDZ[1],HZ1,0,HH,[100,96,108]);wallXs(Q,HX0,HDZ[0],HDZ[1],2.05,HH,[100,96,108]);
  const wcenter=hingedDoor(Q,{hx:HX0,hz:HDZ[1],w:HDZ[1]-HDZ[0],plane:'x',out:-1,a:doorAng(t),col:'#d8d2c2',behind:[12,14,28],behind2:[6,8,16],knobSide:true});
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env}}
const HALC=Object.assign({},NARR,{surf:'wood'});
const HAL=mkChar(HALC,{x:3.7,z:HAZ,hy:.93,f:-1,lean:.12,head:1,tilt:0,feet:[[3.68,.08],[3.76,.08]],hands:[L0(.06,.86),{l:[.3,1.1],keep:1}],item:null,hs:'none',light:0},[
 // línea 7: corre por el pasillo hacia el cuarto con el monitor en la mano (la lejana)
 {t:T_HALL,walk:{to:-3.0,z:HAZ,v:3.1,surf:'wood'}},
 // línea 13: sale de espaldas con Lía contra el pecho (antebrazo cercano bajo ella) y el monitor delante; como tiene las dos manos ocupadas, cierra la puerta con el pie
 {t:LT(13)-.05,dur:.02,set:{x:-4.25,z:HAZ,f:-1,hy:.93,lean:.06,feet:[[-4.2,.08],[-4.3,.08]],hands:[L0(.27,1.0),L0(.47,1.3)]}},
 {t:LT(13)+.05,dur:.3,step:1,set:{x:-3.95,feet:[[-3.9,.08],[-4.0,.08]]},snd:STP},{t:LT(13)+.4,dur:.3,step:1,set:{x:-3.65,feet:[[-3.6,.08],[-3.7,.08]]},snd:STP},
 {t:LT(13)+.75,dur:.3,step:1,set:{x:-3.35,feet:[[-3.3,.08],[-3.4,.08]]},snd:[[.2,'step',{surf:'wood',soft:1}]]},
 // levanta el pie cercano hasta la hoja de la puerta y la empuja hasta que encaja
 {t:LT(13)+1.05,dur:.28,set:{x:-3.42,lean:-.04,feet:[[-3.62,.3],[-3.36,.08]]}},
 {t:LT(13)+1.33,dur:.34,set:{x:-3.56,lean:-.08,feet:[[-4.12,.32],[-3.4,.08]]}},
 {t:LT(13)+1.8,dur:.35,set:{x:-3.52,lean:.05,feet:[[-3.62,.08],[-3.44,.08]]},snd:[[.3,'step',{surf:'wood',soft:1}]]},
 {t:LT(13)+2.2,dur:.5,set:{lean:.04,tilt:.12,hands:[L0(.27,1.0),L0(.45,1.34)]}}]);
const halScared=t=>t>=T_HALL;

// ================== EL NARRADOR SOBRE EL TABURETE (amanecer) ==================
const TAPC=Object.assign({},NARR,{surf:'wood'});
const TSTX=2.18,TSTZ=.4,STH=.45;
const stripAt=[LT(14)+1.55,LT(14)+2.15,LT(14)+2.75],tapeN=t=>stripAt.filter(a=>t>=a+.35).length;
const TAP=mkChar(TAPC,{x:TSTX,z:TSTZ,hy:.93+STH,f:1,lean:.06,head:1,tilt:-.22,feet:[[TSTX+.07,STH+.08],[TSTX-.05,STH+.08]],hands:[W0(TSTX+.3,1.9),W0(TSTX+.12,1.55)],item:null,hs:'none',light:0},[
 // sube al taburete, alcanza la cámara y va tapando los LED con tiras de cinta
 {t:LT(14)+.5,dur:.7,set:{lean:.12,tilt:-.3,hands:[W0(TSTX+.22,2.1),null]}},{t:stripAt[0]-.3,dur:.3,set:{hands:[W0(TSTX+.24,2.22),null]}},{t:stripAt[0]+.2,dur:.18,set:{hands:[W0(TSTX+.24,2.18),null]}},
 {t:stripAt[1]-.3,dur:.3,set:{hands:[W0(TSTX+.25,2.24),null]}},{t:stripAt[1]+.2,dur:.18,set:{hands:[W0(TSTX+.25,2.2),null]}},
 {t:stripAt[2]-.3,dur:.3,set:{hands:[W0(TSTX+.24,2.14),null]}},{t:stripAt[2]+.2,dur:.18,set:{hands:[W0(TSTX+.24,2.19),null]}},{t:T_TAPE-.15,dur:.2,set:{hands:[W0(TSTX+.24,2.2),null]}},
 {t:T_TAPE+.15,dur:.5,set:{lean:.04,tilt:.05,hands:[W0(TSTX+.12,1.56),W0(TSTX+.1,1.5)]}}]);

// ================== FOTOGRAMA 3D + RECORTES ==================
const [CB,cbx]=OFF(W,H);
const CAMK={x:.3,y:1.45,z:.5,yaw:0,pitch:-.2,F:1000},CAMKW={x:.4,y:1.75,z:-1.0,yaw:.33,pitch:-.2,F:620};
const CAMN={x:.3,y:1.55,z:-.7,yaw:0,pitch:-.12,F:640};
const nurMode=t=>t<T_LON?'dark':t<T_LOFF?'lit':t<LT(14)?'dark':'dawn';
function overlayMonitor(g,K,st,t,o={}){const h=st.hands[1].w,p=K.P(h[0],h[1],st.z);if(!p)return;const sc=K.F/p[2],ws=sc*.17/520;
  const lit=o.lit??1;drawMon(g,p[0]+(o.dx||0)*sc,p[1]-ws*(o.up??95),ws,{feed:window.__feedCur,lvl:monLevel(t),glow:.9,lit,rot:o.rot||0});
  // dedos que lo sujetan
  g.fillStyle=rgbm(SKIN,.8*lit+.2);g.beginPath();g.ellipse(p[0]-ws*30,p[1]-ws*10,ws*66,ws*36,-.15,0,7);g.fill();g.fillStyle=rgbm(SKIN,.65*lit+.15);for(let i=0;i<3;i++){g.beginPath();g.ellipse(p[0]-ws*120+i*ws*8,p[1]+ws*(15+i*34),ws*42,ws*17,.1,0,7);g.fill()}}
function babyCarry(t){return ease(clamp((t-T_LIFT)/.65))}
// Lía en brazos: el sprite tiene la cabeza en el extremo +x; de cara a la derecha se refleja y siempre queda con la cabeza hacia el hombro
function overlayBundle(g,K,st,t,o={}){const f=st.f,hip=st.x,lit=o.lit??1;let cx,cy,cz,ang=o.ang??-1.25;
  if(o.mode==='crib'){const k2=babyCarry(t);cx=lerp(1.0,hip+f*.2,k2);cy=lerp(.66,1.18,k2)+Math.sin(Math.PI*k2)*.12;cz=lerp(3.0,st.z,k2);ang=lerp(0,-1.25,k2)}
  else{cx=hip+f*(o.dx??.2);cy=o.cy??1.18;cz=st.z}
  const p=K.P(cx,cy,cz);if(!p)return;const sc=K.F/p[2];
  g.save();g.translate(p[0],p[1]);g.scale(f>0?-1:1,1);bundleDraw(g,0,0,sc,ang,{lit,eyes:o.eyes??0,fx:0});g.restore()}
// ----- kitchen / nursery / hall / tape frames -----
function kitFrame(t,cam,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);irFeed(t,{});const cm=hh(t,cam,o.hhA??.22);
  const r=kitchenSet(cbx,t,cm,o),K=r.K;const st=charState(KIT,t,{breath:1});st.scared=kitScared(t);
  const night=r.night,mon=r.mon,gl=night&&(t<T_TAPE||t>=LT(16));
  drawPerson(cbx,K,st,NAR,{dark:night?.5:.28,src:lsrc(K,[[MONX,1.05,MONZ-.15,[110,255,150],gl?.42:.12],[.55,1.9,2.9,[255,200,130],t<LT(2)?.34:0],[-.7,1.7,3.7,[130,170,255],night?.14:.05]]),elb:t>=LT(16)-.05?[1,0]:null,mid:t>=LT(16)-.05?liaHook({t,lit:1.1,backHand:1,eyes:t>=LT(17)+.05?2:0,smile:ease(clamp((t-(LT(17)+1.5))/1.8))}):null},t);
  drawWorld(cbx,K,r.QF,r.env);
  if(mon.mode==='hand')overlayMonitor(cbx,K,st,t,{lit:night?.9:1});
  r.st=st;return K}
function nurFrame(t,cam,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);irFeed(t,{});const cm=hh(t,cam,o.hhA??.18),mode=o.mode||nurMode(t);
  const r=nurseryWorld(cbx,t,cm,{mode,tape:tapeN(t),stool:o.stool}),K=r.K;let st=null;
  if(o.who==='tap'){st=charState(TAP,t,{breath:1});st.scared=false;
    // taburete
    drawPerson(cbx,K,st,TAPC,{dark:.2,src:lsrc(K,[[1.4,1.2,.6,[255,190,130],.3]])},t);
    // rollo de cinta en la mano libre
    const h=st.hands[1].w,p=(h[0]-st.x)*st.f>.17?K.P(h[0],h[1],st.z):null;if(p){const sc=K.F/p[2];cbx.fillStyle='#111';cbx.beginPath();cbx.arc(p[0]+sc*.02,p[1],sc*.04,0,7);cbx.fill();cbx.fillStyle='#8a8a90';cbx.beginPath();cbx.arc(p[0]+sc*.02,p[1],sc*.018,0,7);cbx.fill()}}
  else if(t<T_LIFT+2.6){st=charState(NUR,t,{breath:1});st.scared=nurScared(t);const dark=mode==='lit'?.2:.55;
    drawPerson(cbx,K,st,NURC,{dark,src:lsrc(K,[[st.hands[1].w[0],st.hands[1].w[1],st.z,[110,255,150],mode==='lit'?.1:.5],[2.1,.4,3.4,[255,170,90],.12],[.5,2.3,1.9,[255,226,160],mode==='lit'?.3:0]]),elb:t>=T_LIFT+.3?[1,0]:null,mid:t>=LIA_X0?liaHook({t,k:babyCarry(t),lit:1.15,alpha:liaMix(t)}):null},t);
    drawWorld(cbx,K,r.QF,r.env);
    const nz=nurMonVisible(t);if(nz)overlayMonitor(cbx,K,st,t,{lit:mode==='lit'?1:.95});
    r.st=st;return K}
  drawWorld(cbx,K,r.QF,r.env);
  if(o.who==='tap'){/* nada más */}
  return K}
const nurMonVisible=t=>t>=LT(8)-.1&&t<T_LIFT+2.6;
function hallFrame(t,cam,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);irFeed(t,{});const st0=charState(HAL,t,{breath:1});const cm=hh(t,cam,o.hhA??.2);cm.x+=o.cx??0;
  const r=hallSet(cbx,t,cm,{hx:st0.x}),K=r.K;const st=st0;st.scared=true;
  drawPerson(cbx,K,st,HALC,{dark:.5,src:lsrc(K,[[st.hands[1].w[0],st.hands[1].w[1],st.z,[110,255,150],.55],[-.4,1.85,2.8,[255,210,140],.2]]),elb:t>=LT(13)-.05?[1,0]:null,mid:t>=LT(13)-.05?liaHook({t,lit:1.15}):null},t);
  drawWorld(cbx,K,r.QF||[],r.env);
  overlayMonitor(cbx,K,st,t,{lit:.95});
  r.st=st;return K}
function camLook(g,o={}){g.save();g.translate(W/2,H/2);const z=o.zoom||1;g.scale(z,z);const cx=clamp(o.cx??W/2,W/(2*z),W-W/(2*z)),cy=clamp(o.cy??H/2,H/(2*z),H-H/(2*z));g.translate(-cx,-cy);g.filter=`contrast(1.08) saturate(.95) brightness(${o.br??1.2})`;g.drawImage(CB,0,0);g.filter='none';g.restore()}
function zshotG(g,t,ks,frame,cam,P0,z0,z1,dur,P1,o={}){const K=frame(t,cam,o),k=ease(clamp(ks/dur)),P=P1?P0.map((v,i)=>lerp(v,P1[i],k)):P0,p=K.P(...P);g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,{zoom:lerp(z0,z1,k),cx:p?p[0]:W/2,cy:p?p[1]:H/2,br:o.br})}
const charP=(C,t,y=1.0)=>{const st=evalChar(C,t);return [st.x,y,st.z]};
// ================== PLANOS DE INSERTO: monitor, cámara con la cinta, cara de Lía ==================
// punto de la imagen infrarroja (coordenadas del recorte 4:3) donde está algo del cuarto
function irPt(x,y,z){const K=cam3(IRCAM),p=K.P(x,y,z);return p?[p[0],p[1]-(VPH-405)]:[540,405]}
const entHead=t=>{const st=evalChar(ENT,t),hw=headW(st,ENTC);return irPt(hw[0],hw[1],st.z)};
const entBody=t=>{const st=evalChar(ENT,t);return irPt(st.x,1.2,st.z)};
const hookEye=t=>t>T_STAND&&t<T_STAND+1.4?Math.max(0,Math.sin((t-T_STAND)/1.4*Math.PI))*(Math.sin(t*37)>-.5?1:.2):0;
function handsOnMon(g,cx,cy,s,lit){g.save();const sk=(k)=>rgbm(SKIN,k*lit);
  [-1,1].forEach(d=>{g.fillStyle=sk(.5);g.beginPath();g.ellipse(cx+d*272*s,cy+215*s,28*s,84*s,d*.05,0,7);g.fill();   // dedos que abrazan el lateral
    g.fillStyle=sk(.74);g.beginPath();g.ellipse(cx+d*236*s,cy+130*s,30*s,18*s,d*.45,0,7);g.fill();                  // el pulgar sobre el borde del cuerpo
    g.strokeStyle=sk(.36);g.lineWidth=2.5*s;for(let i=0;i<3;i++){g.beginPath();g.moveTo(cx+d*250*s,cy+(170+i*36)*s);g.lineTo(cx+d*292*s,cy+(176+i*36)*s);g.stroke()}});g.restore()}
function monitorShot(g,t,ks,o={}){const k=ease(clamp(ks/(o.dur||5)));
  g.fillStyle=o.bgc||'#040505';g.fillRect(0,0,W,H);
  const s=lerp(o.s0||2,o.s1??o.s0??2,k),scy=lerp(o.cy0??930,o.cy1??o.cy0??930,k),scx=lerp(o.cx0??540,o.cx1??o.cx0??540,k),rot=lerp(o.rot0||0,o.rot1??o.rot0??0,k);
  const sh=o.shake||0,jx=Math.sin(t*43)*sh,jy=Math.sin(t*37+1)*sh;
  const fz=lerp(o.fz0||1,o.fz1??o.fz0??1,k),foc=o.focus?o.focus(t,k):[540,405];
  const feed=irFeed(t,{zoom:fz,fx:foc[0],fy:foc[1],eyeshine:o.eyeshine?o.eyeshine(t):0});
  const lit=o.lit??1,bx=scx+jx,by=scy+140*s+jy;
  if(o.bg==='table'){const tb=g.createLinearGradient(0,by+260*s,0,H);tb.addColorStop(0,'#2a1c12');tb.addColorStop(1,'#0c0806');g.fillStyle=tb;g.fillRect(0,by+300*s,W,H);}
  if(o.glowBg){g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(bx,by-140*s,60,bx,by-140*s,900);gg.addColorStop(0,`rgba(90,255,140,${.18*o.glowBg})`);gg.addColorStop(1,'rgba(90,255,140,0)');g.fillStyle=gg;g.fillRect(0,0,W,H);g.restore()}
  drawMon(g,bx,by,s,{feed,lvl:monLevel(t),glow:o.glow??1,rot,lit});
  if(o.hands)handsOnMon(g,bx,by,s,lit);
  if(o.over)o.over(g,t,ks,{bx,by,s})}

// ----- la cámara de la pared vista de frente: anillo de LED infrarrojos y las tiras de cinta -----
function camClose(g,t,ks,o={}){const cx=540,cy=900;
  const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#cdb79c');wg.addColorStop(1,'#a8927a');g.fillStyle=wg;g.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){g.fillStyle=`rgba(0,0,0,${.02+.03*hash(i)})`;g.fillRect(hash(i*3.3)*W,0,1+hash(i*7)*3,H)}
  // sombra y carcasa
  g.save();g.fillStyle='rgba(30,20,12,.4)';g.filter='blur(18px)';g.beginPath();g.ellipse(cx+30,cy+40,360,300,0,0,7);g.fill();g.restore();
  const hg=g.createLinearGradient(cx-330,cy-280,cx+330,cy+280);hg.addColorStop(0,'#fbfbf7');hg.addColorStop(1,'#cfd0ca');g.fillStyle=hg;rr(g,cx-340,cy-290,680,580,150);g.fill();g.strokeStyle='rgba(60,60,55,.35)';g.lineWidth=5;g.stroke();
  g.fillStyle='#16171a';g.beginPath();g.ellipse(cx,cy,300,252,0,0,7);g.fill();
  // lente
  const lg=g.createRadialGradient(cx-30,cy-30,10,cx,cy,125);lg.addColorStop(0,'#2b3a54');lg.addColorStop(.5,'#0c1220');lg.addColorStop(1,'#04060a');g.fillStyle=lg;g.beginPath();g.arc(cx,cy,125,0,7);g.fill();g.strokeStyle='#3a3d44';g.lineWidth=12;g.stroke();
  g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(cx-42,cy-46,34,20,-.6,0,7);g.fill();
  // LED infrarrojos
  const LEDS=[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,R=215;return [cx+Math.cos(a)*R*1.12,cy+Math.sin(a)*R*.94,a]});
  const done=i=>{const sts=[[5,6,7],[3,4],[0,1,2]];return sts.some((S,j)=>S.includes(i)&&t>=stripAt[j]+.35)};
  LEDS.forEach(([x,y],i)=>{const cov=done(i);g.fillStyle='#2a0707';g.beginPath();g.arc(x,y,30,0,7);g.fill();g.fillStyle=cov?'#050505':'#5a0c0c';g.beginPath();g.arc(x,y,21,0,7);g.fill();
    if(!cov){const pw=.55+.25*Math.sin(t*5+i);glowAt(g,x,y,95,[255,40,30],.5*pw*IRPOW(t))}});
  // tiras de cinta negra (cada una cubre un grupo de LED); la mano las alisa de un extremo al otro
  const strips=[[5,6,7,-1],[3,4,0,1],[0,1,2,1]];
  [[5,6,7],[3,4],[0,1,2]].forEach((S,j)=>{const pts=S.map(i=>LEDS[i]),a=pts[0],b=pts[pts.length-1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],ang=Math.atan2(dy,dx),len=Math.hypot(dx,dy)+210;
    const p=clamp((t-stripAt[j])/.35);if(p<=0)return;const q=ease(p);g.save();g.translate(mx,my);g.rotate(ang);
    g.fillStyle='#0b0b0d';g.beginPath();g.moveTo(-len/2,-62);g.lineTo(-len/2+len*q,-62);g.lineTo(-len/2+len*q,62);g.lineTo(-len/2,62);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=3;g.beginPath();g.moveTo(-len/2,-58);g.lineTo(-len/2+len*q,-58);g.stroke();g.strokeStyle='rgba(255,255,255,.05)';g.beginPath();g.moveTo(-len/2,52);g.lineTo(-len/2+len*q,52);g.stroke();
    // borde ondulado al principio
    g.fillStyle='#0b0b0d';for(let u=-60;u<60;u+=20){g.beginPath();g.arc(-len/2,u+10,10,0,7);g.fill()}
    g.restore();
    // la mano que presiona la tira: avanza con su extremo, luego se retira
    const act=t>=stripAt[j]-.35&&t<stripAt[j]+.8;if(act){const hx=lerp(0,len,q)-len/2,ux=Math.cos(ang),uy=Math.sin(ang),px=mx+ux*hx+Math.sin(t*50)*1.5,py=my+uy*hx;const out=clamp((t-stripAt[j]-.4)/.4),inn=clamp((t-(stripAt[j]-.35))/.35);const off=(1-ease(inn))*420+ease(out)*420;
      g.save();g.translate(px+off*.7,py+off*.7);const th=Math.PI*.75;g.rotate(th);
      // dedos: pulgar e índice-corazón apoyados sobre la cinta
      capsule(g,0,-18,-140,-26,50,rgbm(SKIN,.7),rgbm(SKIN,.95));capsule(g,0,12,-150,18,48,rgbm(SKIN,.7),rgbm(SKIN,.95));capsule(g,10,40,-120,62,44,rgbm(SKIN,.6),rgbm(SKIN,.88));
      g.fillStyle=rgbm(SKIN,.68);g.beginPath();g.ellipse(-210,10,90,64,0,0,7);g.fill();g.restore()}});
  g.save();g.globalCompositeOperation='multiply';const vg=g.createRadialGradient(cx,cy,300,cx,cy,1100);vg.addColorStop(0,'rgba(255,255,255,1)');vg.addColorStop(1,'rgba(90,80,70,1)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}

// ----- Lía: cara en primer plano, ojos abiertos, sonríe a algo por encima del hombro de su padre -----
function babyFaceShot(g,t,ks,o={}){const kk=ks;const bg=g.createRadialGradient(780,380,60,540,960,1300);bg.addColorStop(0,'#1c2a30');bg.addColorStop(1,'#050607');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const bob=Math.sin(t*1.7)*6,cx=500,cy=900+bob,R=330;
  const eyeK=ease(clamp((t-(LT(17)+.05))/.28));            // abre los ojos de golpe con el golpe de sonido
  const smk=ease(clamp((t-(LT(17)+1.5))/1.8));            // la sonrisa se abre despacio
  const gz=[34,-40];                                       // mira hacia arriba y a la derecha (por encima del hombro)
  // manta de abajo
  const bl=g.createLinearGradient(0,1150,0,1920);bl.addColorStop(0,'#cfd0d8');bl.addColorStop(1,'#6a6c78');g.fillStyle=bl;g.beginPath();g.moveTo(-50,1250);g.quadraticCurveTo(300,1150,cx,1180);g.quadraticCurveTo(800,1160,1130,1280);g.lineTo(1130,1960);g.lineTo(-50,1960);g.fill();
  g.strokeStyle='rgba(90,100,130,.45)';g.lineWidth=5;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-30,1330+i*80);g.quadraticCurveTo(500,1290+i*80,1100,1350+i*80);g.stroke()}
  // cabeza
  const hg=g.createRadialGradient(cx-60,cy-90,40,cx,cy,R*1.15);hg.addColorStop(0,'#e2c4ac');hg.addColorStop(.7,'#c8a088');hg.addColorStop(1,'#7a5848');g.fillStyle=hg;g.beginPath();g.ellipse(cx,cy,R,R*1.04,0,0,7);g.fill();
  [-1,1].forEach(d=>{g.fillStyle='#d9a888';g.beginPath();g.ellipse(cx+d*(R+4),cy+20,34,58,d*.1,0,7);g.fill()});
  // gorrito de punto
  g.fillStyle='#b9c9dc';g.beginPath();g.moveTo(cx-R*1.01,cy-40);g.quadraticCurveTo(cx-R*.9,cy-R*1.25,cx,cy-R*1.28);g.quadraticCurveTo(cx+R*.9,cy-R*1.25,cx+R*1.01,cy-40);g.quadraticCurveTo(cx+R*.5,cy-150,cx,cy-165);g.quadraticCurveTo(cx-R*.5,cy-150,cx-R*1.01,cy-40);g.fill();
  g.strokeStyle='rgba(70,90,120,.35)';g.lineWidth=4;for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(cx+i*54,cy-R*1.26+Math.abs(i)*12);g.quadraticCurveTo(cx+i*56,cy-200,cx+i*50,cy-165+Math.abs(i)*3);g.stroke()}
  g.fillStyle='#dfe6ef';g.beginPath();g.arc(cx,cy-R*1.3,34,0,7);g.fill();
  // mejillas y ojos
  g.fillStyle='rgba(230,120,110,.28)';[-1,1].forEach(d=>{g.beginPath();g.ellipse(cx+d*200,cy+130,70,50,0,0,7);g.fill()});
  [-1,1].forEach(d=>{const ex=cx+d*128,ey=cy-20,op=eyeK;g.save();g.beginPath();g.ellipse(ex,ey,66,Math.max(3,50*op),0,0,7);g.clip();g.fillStyle='#f4f4f0';g.fillRect(ex-70,ey-60,140,120);
    const ix=ex+gz[0]*eyeK*.9,iy=ey+gz[1]*eyeK*.9;const ig=g.createRadialGradient(ix,iy,4,ix,iy,40);ig.addColorStop(0,'#1a0f0a');ig.addColorStop(.55,'#2c1b12');ig.addColorStop(1,'#5a3a24');g.fillStyle=ig;g.beginPath();g.arc(ix,iy,38,0,7);g.fill();g.fillStyle='#050302';g.beginPath();g.arc(ix,iy,22+8*smk,0,7);g.fill();
    // brillos y el reflejo de algo alto y pálido de pie detrás del padre (crece a medida que sonríe)
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(ix-12,iy-14,7,0,7);g.fill();
    const rf=.25+.75*smk;g.fillStyle=`rgba(225,240,230,${.55*rf})`;g.beginPath();g.roundRect(ix+4,iy-16,8,34*rf,3);g.fill();g.beginPath();g.arc(ix+8,iy-20*rf+2,6,0,7);g.fill();
    g.restore();g.strokeStyle='rgba(120,70,50,.55)';g.lineWidth=5;g.beginPath();g.ellipse(ex,ey,66,Math.max(3,50*op),0,Math.PI,Math.PI*2);g.stroke()});
  g.strokeStyle='rgba(120,70,50,.4)';g.lineWidth=6;[-1,1].forEach(d=>{g.beginPath();g.moveTo(cx+d*70,cy-120);g.quadraticCurveTo(cx+d*140,cy-150-eyeK*18,cx+d*205,cy-110);g.stroke()});
  // nariz y boca: sonrisa que se abre
  g.fillStyle='rgba(170,100,80,.5)';g.beginPath();g.ellipse(cx,cy+78,26,18,0,0,7);g.fill();
  const my=cy+205,mw=70+90*smk;g.fillStyle=`rgba(70,20,24,${.85*smk})`;g.beginPath();g.moveTo(cx-mw,my-10*smk);g.quadraticCurveTo(cx,my+30+70*smk,cx+mw,my-10*smk);g.quadraticCurveTo(cx,my+10+8*smk,cx-mw,my-10*smk);g.fill();
  g.strokeStyle='rgba(150,70,70,.85)';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(cx-mw,my-10*smk);g.quadraticCurveTo(cx,my+16+60*smk,cx+mw,my-10*smk);g.stroke();
  // hombro de su padre, borroso, en primer plano (lleva puesta la sudadera gris azulada)
  g.save();g.filter='blur(7px)';const sg=g.createLinearGradient(700,1200,1080,1900);sg.addColorStop(0,'#3a3e4c');sg.addColorStop(1,'#14161c');g.fillStyle=sg;g.beginPath();g.moveTo(1100,1050);g.quadraticCurveTo(840,1120,760,1330);g.quadraticCurveTo(700,1560,820,1960);g.lineTo(1140,1960);g.closePath();g.fill();g.restore();
  // algo alto y pálido, desenfocado, muy por encima del hombro de su padre: se hace visible solo al final
  const pk=ease(clamp((t-(LT(17)+1.9))/2.2));if(pk>0){g.save();g.filter='blur(14px)';g.globalAlpha=.55*pk;const pg=g.createLinearGradient(0,60,0,820);pg.addColorStop(0,'#dfe8e2');pg.addColorStop(1,'rgba(223,232,226,0)');g.fillStyle=pg;g.beginPath();g.ellipse(930,230,62,95,0,0,7);g.fill();g.fillRect(884,300,92,520);g.restore();
    g.save();g.globalAlpha=pk*.9;[-1,1].forEach(d=>{glowAt(g,930+d*26,214,34,[235,255,240],.8);g.fillStyle='#fff';g.beginPath();g.arc(930+d*26,214,3.5,0,7);g.fill()});g.restore()}
  // luz verde del monitor desde abajo-izquierda
  g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(40,1500,40,40,1500,900);gg.addColorStop(0,'rgba(90,255,140,.22)');gg.addColorStop(1,'rgba(90,255,140,0)');g.fillStyle=gg;g.fillRect(0,0,W,H);g.restore();
  g.save();g.globalCompositeOperation='multiply';const vg=g.createRadialGradient(540,900,300,540,900,1200);vg.addColorStop(0,'rgba(255,255,255,1)');vg.addColorStop(1,'rgba(40,46,50,1)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
window.ENVD={"3": [0.03, 0.84, 1.0, 0.91, 0.93, 0.97, 0.83, 0.66, 0.51, 0.33, 0.31, 0.22, 0.2, 0.34, 0.43, 0.54, 0.36, 0.24, 0.21, 0.14, 0.54, 0.87, 0.74, 0.45, 0.4, 0.31, 0.25, 0.57, 0.64, 0.59, 0.57, 0.39, 0.41, 0.5, 0.71, 0.77, 0.61, 0.75, 0.58, 0.61, 0.68, 0.78, 0.8, 0.74, 0.55, 0.33, 0.37, 0.6, 0.79, 0.87, 0.95, 0.79, 0.61, 0.38, 0.67, 0.37, 0.25, 0.33, 0.42, 0.57, 0.4, 0.29, 0.24, 0.13, 0.55, 0.81, 0.47, 0.59, 0.38, 0.25, 0.38, 0.62, 0.79, 0.71, 0.62, 0.56, 0.57, 0.57, 0.35, 0.23, 0.22, 0.16, 0.11, 0.09, 0.04, 0.02, 0.02, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "11": [0.19, 0.47, 0.62, 0.74, 0.86, 0.93, 0.75, 0.77, 0.73, 0.51, 0.58, 1.0, 0.86, 0.68, 0.4, 0.32, 0.64, 0.83, 0.58, 0.26, 0.26, 0.21, 0.18, 0.14, 0.07, 0.61, 0.8, 0.8, 0.73, 0.63, 0.39, 0.36, 0.31, 0.16, 0.11, 0.08, 0.05, 0.46, 0.58, 0.55, 0.44, 0.42, 0.22, 0.21, 0.17, 0.12, 0.1, 0.07, 0.05, 0.04, 0.04, 0.03, 0.02, 0.01, 0.01, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "18": [0.06, 0.71, 0.92, 1.0, 0.89, 0.79, 0.67, 0.51, 0.38, 0.39, 0.23, 0.29, 0.36, 0.41, 0.35, 0.28, 0.2, 0.13, 0.2, 0.69, 0.73, 0.58, 0.48, 0.41, 0.24, 0.21, 0.25, 0.31, 0.6, 0.5, 0.48, 0.49, 0.47, 0.33, 0.25, 0.21, 0.13, 0.12, 0.07, 0.04, 0.02, 0.01, 0.01, 0.01, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]};
// ================== PLANOS ==================
const CAMW2={x:-.15,y:1.62,z:-1.0,yaw:.18,pitch:-.13,F:640};
const CAMT={x:.9,y:1.5,z:-1.0,yaw:.5,pitch:-.08,F:640};
const CAMH2={x:-1.2,y:1.5,z:-.5,yaw:-.74,pitch:-.1,F:700};
function hallCam(t){const st=evalChar(HAL,t);return {x:clamp(st.x-.6,-3.2,3.0),y:1.5,z:-.5,yaw:0,pitch:-.1,F:680}}
const blackMon=(g,t,ks,o)=>monitorShot(g,t,ks,Object.assign({s0:2.0,s1:2.2,dur:4,fz0:1,bgc:'#020303'},o||{}));
const SC={
  hook:(g,t,ks)=>monitorShot(g,t,ks,{s0:1.9,s1:2.1,dur:5.8,fz0:1,fz1:1.3,focus:()=>irPt(-.35,1.2,3.05),eyeshine:hookEye,glowBg:1}),
  setup:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[.12,1.0,2.55],1.2,1.6,4.7),
  night:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[.12,.98,2.55],1.2,1.75,4.5,null,{br:1.7}),
  hum:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[.12,.98,2.55],1.7,2.15,2.8,null,{br:1.6}),
  screen:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.0,s1:2.1,dur:5.2,fz0:1,fz1:1.2,focus:()=>irPt(-.15,1.0,3.05)}),
  shadow:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.15,s1:2.3,dur:2.2,fz0:1.3,fz1:1.55,focus:t=>entBody(t)}),
  turn:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.2,s1:2.45,dur:2.3,fz0:1.9,fz1:3.6,focus:t=>entHead(t),shake:0}),
  run:(g,t,ks)=>t<T_HALL?zshotG(g,t,ks,kitFrame,CAMK,[.1,1.0,2.55],1.2,1.45,1.15,null,{br:1.5}):zshotG(g,t,ks,hallFrame,hallCam(t),charP(HAL,t,1.05),1.25,1.25,1,null,{br:1.55}),
  room:(g,t,ks)=>zshotG(g,t,ks,nurFrame,CAMN,[1.35,1.1,2.4],1.15,1.4,3.9,null,{br:t<T_LON?1.7:t<T_LOFF?.95:1.6}),
  dark:(g,t,ks)=>zshotG(g,t,ks,nurFrame,CAMN,[2.0,1.25,2.3],1.45,1.9,3.3,null,{br:t<T_LOFF?.95:1.6}),
  see:(g,t,ks)=>ks<2.0?monitorShot(g,t,ks,{s0:2.05,s1:2.15,dur:2.0,fz0:1,fz1:1.25,focus:()=>irPt(.1,1.1,3.05),hands:1,glowBg:1,cy0:960}):zshotG(g,t,ks-2.0,nurFrame,CAMN,[-.4,1.2,3.05],1.1,1.35,1.8,null,{br:1.5}),
  warn:(g,t,ks)=>monitorShot(g,t,ks,{s0:2.3,s1:2.5,dur:1.5,fz0:3.2,fz1:3.6,focus:t=>entHead(t),shake:1.6}),
  take:(g,t,ks)=>zshotG(g,t,ks,nurFrame,CAMN,[1.5,1.15,2.4],1.25,1.4,3.9,null,{br:1.6}),
  close:(g,t,ks)=>ks<1.9?zshotG(g,t,ks,hallFrame,CAMH2,[-3.85,1.15,2.15],1.2,1.5,1.9,null,{br:1.6}):monitorShot(g,t,ks-1.9,{s0:2.05,s1:2.15,dur:2.0,fz0:1.1,fz1:1.3,focus:()=>irPt(.45,.9,3.05),hands:1,glowBg:1,cy0:960}),
  tape:(g,t,ks)=>ks<1.4?zshotG(g,t,ks,(tt,c,o)=>nurFrame(tt,c,Object.assign({who:'tap',stool:1,mode:'dawn'},o)),CAMT,[2.3,1.9,.9],1.15,1.5,1.4,null,{br:1.15}):t<LT(14)+3.4?camClose(g,t,ks-1.4):monitorShot(g,t,t-LT(14)-3.4,{s0:2.1,s1:2.2,dur:2.0,fz0:1.1,hands:1,glowBg:1,cy0:960,focus:()=>irPt(.45,.9,3.05)}),
  black:(g,t,ks)=>blackMon(g,t,ks,{s0:2.0,s1:2.25,dur:3.0,glowBg:.5}),
  night2:(g,t,ks)=>zshotG(g,t,ks,kitFrame,CAMK,[-.05,.98,2.55],1.35,1.95,5.8,null,{br:1.75}),
  smile:(g,t,ks)=>babyFaceShot(g,t,ks),
  lull:(g,t,ks)=>blackMon(g,t,ks,{s0:2.2,s1:2.45,dur:3.6,glowBg:.8,over:(g2,t2,k2,m)=>{const e=clamp((t2-(LT(18)+1.9))/1.1);if(e<=0)return;const sx=m.bx,sy=m.by-140*m.s;[-1,1].forEach(d=>{glowAt(g2,sx+d*36*m.s,sy-22*m.s,34*m.s,[230,255,235],.55*e);g2.fillStyle=`rgba(240,255,245,${.9*e})`;g2.beginPath();g2.arc(sx+d*36*m.s,sy-22*m.s,3.4*m.s,0,7);g2.fill()})}})};
// ================== MARCAS DE LA VISTA ==================
window.COVER_AT=LT(6)+1.55;
window.DATE=(L,t)=>clockStr(t);
window.GLITCH=(t,L,k)=>{let a=0;
  if(t>T_ENT-.05&&t<T_ENT+.55)a=Math.max(a,.55);if(t>T_TURN1-.05&&t<T_TURN1+.2)a=Math.max(a,.5);if(L.i===6&&k<.3)a=Math.max(a,.4);
  if(L.i===11&&k<.4)a=Math.max(a,.5);if(t>T_FING-.05&&t<T_FING+.2)a=Math.max(a,.3);
  if(t>T_TAPE-.05&&t<T_TAPE+.4)a=Math.max(a,.6);
  if(L.i===3&&k<.25)a=Math.max(a,.35);if(L.i===18&&k<.3)a=Math.max(a,.5);if(t>T_STAND+.5&&t<T_STAND+.65)a=Math.max(a,.4);
  return a};
function osd(g,t,date){if(!date)return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  g.fillStyle='rgba(240,240,232,.82)';g.beginPath();g.moveTo(74,238);g.lineTo(74,272);g.lineTo(102,255);g.closePath();g.fill();g.fillText('PLAY',114,270);
  g.textAlign='right';g.fillStyle='rgba(240,240,232,.9)';g.fillText(date,W-70,270);g.font='46px VT';g.fillStyle='rgba(240,240,232,.7)';
  const L=lineAt(t).i;g.fillText(L<=0?'CAM 1 · IR':L<=3?'COCINA':L<=6?'CAM 1 · IR':L===7&&t>=T_HALL?'PASILLO':L===7?'COCINA':L<=12&&!(L===10&&t<LT(10)+2)&&L!==11?'CUARTO':L<=12?'CAM 1 · IR':L===13?(t<LT(13)+1.9?'PASILLO':'CAM 1 · IR'):L===14?(t<LT(14)+3.9?'CUARTO':'CAM 1 · IR'):L===15?'CAM 1 · OFF':L<=16?'COCINA':L===17?'COCINA':'CAM 1 · OFF',W-70,322);g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'dark',end:LT(14)}],[LT(14),'zone',{kind:'nbdawn',end:LT(15)+.1}],[LT(15)+.1,'zone',{kind:'dark',end:TL.dur}]];
  // el monitor: siseo de la señal analógica, con chasquidos de interferencia; más presente cuando la cámara ya está muerta
  ex.push([0,'monhiss',{end:T_TAPE,gain:.034}],[T_TAPE,'monhiss',{end:TL.dur,gain:.052}]);
  ex.push([LT(1),'clocktick',{end:LT(3)}],[LT(16),'clocktick',{end:LT(17)}]);
  // cocina: dejar el monitor, la silla, levantarse de golpe
  ex.push([LT(2)+2.75,'monwhisper',{end:LT(3)}]);
  // apertura del VOX cuando el monitor "habla"
  [LT(3),LT(11),LT(18)].forEach(a=>ex.push([a-.05,'squelch']));
  // la criatura entra en la imagen: golpe grave y un chasquido de la señal
  ex.push([T_ENT-.05,'glitch'],[T_ENT,'sub',{end:T_ENT+1.6}]);
  ex.push([T_TURN1-.05,'hit'],[T_TURN0,'sub',{end:LT(7)+.2}]);
  ex.push([LT(5)+.2,'heart',{end:LT(13)+2.6,bpm0:66,bpm1:150}]);
  // pasillo y cuarto: pasos (salen de las teclas del personaje), puerta, interruptor
  ex.push([LT(8)-.3,'creak'],[T_LON-.05,'swclick'],[T_LOFF-.05,'swclick']);
  ex.push([T_LON+.02,'buzzon']);
  ex.push([LT(8)+.2,'babybreath',{end:T_LIFT}],[LT(10),'breath3',{end:LT(12)+.5}]);
  ex.push([T_FING,'sub',{end:LT(12)+.3}]);
  // levanta a Lía: tela, quejidito, y el retroceso
  ex.push([T_LIFT-.2,'cloth'],[T_LIFT+.1,'babybreath',{end:LT(13)}]);
  ex.push([LT(13)+1.62,'doorclose'],[LT(13)+1.72,'latch']);
  // amanecer: cinta aislante sobre los LED
  stripAt.forEach(a=>{ex.push([a-.12,'tapetear'],[a+.33,'tapepress'])});
  ex.push([T_TAPE,'nosignal',{end:T_TAPE+.35}],[T_TAPE+.05,'radiodie']);
  // sin imagen: se oye respirar por el micro, justo al ritmo de la barra de LED
  ex.push([T_BR0,'monbreath',{end:LT(18)-.15,gain:1}]);
  ex.push([LT(16)+.1,'babybreath',{end:LT(17)+.2}],[LT(16)+3.0,'heart',{end:LT(17)+2.0,bpm0:104,bpm1:142}]);
  ex.push([LT(17)+2.3,'babygiggle']);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
