// S4 · "EL ÚLTIMO VIAJE" — short vertical de terror (historia original del canal).
// Cada objeto cuenta: la foto del conductor, la matrícula, el seguro de las puertas, el retrovisor, el GPS, el maletero, el móvil que suena dentro.
// Cada acción tiene su sonido: motor, intermitente, seguros, golpes en el maletero, el tono de llamada amortiguado, la radio, la sirena.
window.CINE=1;window.GRADE='rgba(90,140,255,.04)';window.COVER_TEXT=['EL ÚLTIMO','*VIAJE*'];window.NOZOOM_ALL=1;window.SUBS=1;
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
// fachadas reutilizadas de la calle de "Me siguió a casa"
const TEXC={};
function facadeTex(seed,wm,hm,o={}){const key=seed+'_'+wm+'_'+hm+(o.end?'e':'');if(TEXC[key])return TEXC[key];const ppm=48,w=Math.round(wm*ppm),h=Math.round(hm*ppm);const [c,x]=OFF(w,h);const R=i=>hash(seed*31+i);
  const pal=[[150,132,112],[128,124,118],[126,82,64],[160,146,120],[112,118,124]][seed%5];x.fillStyle=rgbm(pal,1);x.fillRect(0,0,w,h);
  for(let i=0;i<400;i++){x.fillStyle=`rgba(0,0,0,${R(i)*.05})`;x.fillRect(R(i+1)*w,R(i+2)*h,2+R(i+3)*30,2+R(i+4)*8)}
  for(let i=0;i<40;i++){const sx=R(i+90)*w;const g2=x.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=g2;x.fillRect(sx,R(i+70)*h*.5,4+R(i)*10,h)}
  if(pal[0]===126)for(let y=0;y<h;y+=7){for(let xx=(y/7)%2?0:10;xx<w;xx+=20){x.fillStyle=`rgba(${60+R(xx+y)*30|0},20,10,.25)`;x.fillRect(xx,y,19,6)}}
  const fl=2.9*ppm,wins=[];x.fillStyle='rgba(0,0,0,.25)';for(let f=1;f<5;f++)x.fillRect(0,h-f*fl-3,w,6);
  // bajos: persiana con grafiti o puerta
  const shopW=Math.min(w-20,3.4*ppm);const sx0=(w-shopW)/2;if(!o.end){x.fillStyle='#5a5e62';x.fillRect(sx0,h-2.6*ppm,shopW,2.6*ppm);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;for(let yy=h-2.6*ppm;yy<h;yy+=7){x.beginPath();x.moveTo(sx0,yy);x.lineTo(sx0+shopW,yy);x.stroke()}
    x.save();x.globalAlpha=.75;x.font=`700 ${ppm*.9|0}px Anton`;x.fillStyle=['#c8306a','#2aa8c8','#e8c020','#40c060'][seed%4];x.translate(sx0+shopW*.5,h-1.2*ppm);x.rotate(-.08);x.textAlign='center';x.fillText(['NOX','RK','LOBO','TÚ?'][seed%4],0,0);x.strokeStyle='#111';x.lineWidth=3;x.strokeText(['NOX','RK','LOBO','TÚ?'][seed%4],0,0);x.restore();
    x.fillStyle='#2a2420';x.fillRect(sx0-6,h-2.75*ppm,shopW+12,10)}
  for(let f=1;f<4;f++)for(let k=0;k<Math.floor(wm/2.1);k++){if(o.end)continue;const wx=(k+.5)*w/Math.floor(wm/2.1)-.45*ppm,wy=h-(f+1)*fl+.6*ppm,ww=.9*ppm,wh=1.5*ppm;if(o.end&&f===0)continue;
    x.fillStyle='#d8d2c6';x.fillRect(wx-5,wy-5,ww+10,wh+10);x.fillStyle='#1a1e26';x.fillRect(wx,wy,ww,wh);x.fillStyle='rgba(40,50,60,.6)';x.fillRect(wx,wy,ww,wh*(.2+R(f*9+k)*.5));for(let yy=wy;yy<wy+wh*(.2+R(f*9+k)*.5);yy+=4){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(wx,yy,ww,1)}
    x.fillStyle='#c8c2b6';x.fillRect(wx-8,wy+wh+4,ww+16,5);if(R(f*7+k*3)>.55){x.strokeStyle='#2a2a2e';x.lineWidth=2;x.strokeRect(wx-6,wy+wh*.62,ww+12,wh*.38);for(let q=wx;q<wx+ww;q+=6){x.beginPath();x.moveTo(q,wy+wh*.62);x.lineTo(q,wy+wh);x.stroke()}}
    wins.push([wx/ppm,(h-wy-wh)/ppm,ww/ppm,wh/ppm,f,k])}
  return TEXC[key]={c,w,h,wins}}
const KX=(K,dy)=>({F:K.F,P:(x,y,z)=>K.P(x,y+dy,z),tr:K.tr});

// ================== MOVIMIENTO DEL COCHE ==================
// velocidad en m/s: parado hasta que arranca, 11 m/s por la ciudad, frena en el semáforo de la patrulla
const T_GO=LT(5)+.15,T_STOP=LT(15)-.4;
function speedAt(t){if(t<T_GO)return 0;if(t<T_GO+2.5)return 11*ease((t-T_GO)/2.5);if(t<T_STOP-2)return 11;if(t<T_STOP)return 11*(1-ease((t-T_STOP+2)/2));return 0}
const POSC=[];{let x=0;for(let i=0;i<=Math.ceil(DUR*30)+2;i++){POSC.push(x);x+=speedAt(i/30)/30}}
const posAt=t=>{const f=clamp(t*30,0,POSC.length-1.001),i=Math.floor(f);return lerp(POSC[i],POSC[i+1],f-i)};
const LAMPSP=22,BLK=13;
// ================== CALLE INFINITA (se genera alrededor de la cámara) ==================
function roadSet(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const Q=[];const x0=Math.floor((cam.x-12)/BLK)*BLK,x1=cam.x+(o.far||140);
  const env={lights:[],amb:.03,fall:.2,tint:[1,.92,.85],max:1.6,fogD:.012,fogC:[10,10,16]};
  for(let lx=Math.floor((cam.x-10)/LAMPSP)*LAMPSP;lx<x1;lx+=LAMPSP){env.lights.push({x:lx,y:4.4,z:-3.0,i:2.6,on:1});env.lights.push({x:lx+11,y:4.4,z:3.0,i:2.2,on:1})}
  if(o.police)env.lights.push({x:o.police[0],y:1.4,z:o.police[1],i:2.2*o.policeOn,on:1});
  for(let x=x0;x<x1;x+=BLK){const i=Math.round(x/BLK);
    quadW(Q,[[x,0,3.5],[x+BLK,0,3.5],[x+BLK,0,-3.5],[x,0,-3.5]],[28,28,32],{bias:-.4});
    for(let q=0;q<BLK;q+=3)quadW(Q,[[x+q,.005,.06],[x+q+1.5,.005,.06],[x+q+1.5,.005,-.06],[x+q,.005,-.06]],[200,196,180],{bias:-.35});
    cube(Q,S0,x,x+BLK,0,.12,-5.9,-3.5,[78,76,72]);cube(Q,S0,x,x+BLK,0,.12,3.5,5.9,[78,76,72]);
    [[-5.9,1],[5.9,-1]].forEach(([fz,side],j)=>{const hm=11+hash(i*3+j)*5,T=facadeTex((((i*7+j*3)%40)+40)%40+1,BLK,hm);const P=side>0?[[x+BLK,hm,fz],[x,hm,fz],[x+BLK,0,fz],[x,0,fz]]:[[x,hm,fz],[x+BLK,hm,fz],[x,0,fz],[x+BLK,0,fz]];
      Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:-2,f:(g,K,it)=>texQuad(g,K,P,T.w,T.h,x2=>x2.drawImage(T.c,0,0),{L:clamp(it.L*1.4+.06,0,1),fk:it.fk||0,fc:env.fogC})});
      T.wins.forEach(([wx,wy,ww,wh,f,k])=>{if(hash(i*13+f*7+k+j*5)<.6)return;const xa=side>0?x+BLK-wx-ww:x+wx;const col=hash(i+f+k+j)>.5?[255,196,120]:[190,210,255];const zz=fz+(side>0?.01:-.01)*-1;quadW(Q,[[xa,wy+wh,zz],[xa+ww,wy+wh,zz],[xa+ww,wy,zz],[xa,wy,zz]],col.map(v=>v*.75),{e:.9,bias:2.5})})});
    if(hash(i*5)>.55){const pz=-3.0,px=x+3+hash(i)*6;cube(Q,S0,px,px+4.2,.15,.75,pz-.85,pz+.85,[40+hash(i*9)*60,40+hash(i*7)*40,46],{bias:.1});cube(Q,S0,px+1.0,px+3.2,.75,1.3,pz-.78,pz+.78,[30,32,40],{bias:.1})}}
  for(let lx=Math.floor((cam.x-10)/LAMPSP)*LAMPSP;lx<x1;lx+=LAMPSP){[[lx,-3.7,-3.0],[lx+11,3.7,3.0]].forEach(([px,pz,hz])=>{lineItem(Q,[[px,.12,pz],[px,2.3,pz],[px,4.6,pz]],[30,32,34],.12,{bias:.05});lineItem(Q,[[px,4.6,pz],[px,4.55,(pz+hz)/2],[px,4.4,hz]],[30,32,34],.08,{bias:.05})})}
  if(o.tlight){const tx=o.tlight;lineItem(Q,[[tx,.12,-3.8],[tx,2.0,-3.8],[tx,3.6,-3.8]],[24,24,26],.12,{bias:.1});const tp=[tx,3.3,-3.8];Q.push({p:[tp,tp,tp],c:[0,0,0],a:0,bias:2,f:(g,K)=>{const p=K.P(...tp);if(!p)return;const sc=K.F/p[2];g.fillStyle='#111';rr(g,p[0]-sc*.15,p[1]-sc*.45,sc*.3,sc*.9,sc*.05);g.fill();g.fillStyle='#ff2a1a';g.beginPath();g.arc(p[0],p[1]-sc*.26,sc*.09,0,7);g.fill();g.save();g.globalCompositeOperation='lighter';glowAt(g,p[0],p[1]-sc*.26,sc*1.3,[255,40,30],.6);g.restore();g.fillStyle='#2a2a1a';g.beginPath();g.arc(p[0],p[1],sc*.09,0,7);g.arc(p[0],p[1]+sc*.26,sc*.09,0,7);g.fill()}})}
  if(o.extra)o.extra(Q,env);
  const K=cam3(cam);drawWorld(g,K,Q,env);
  g.save();g.globalCompositeOperation='lighter';for(let lx=Math.floor((cam.x-10)/LAMPSP)*LAMPSP;lx<x1;lx+=LAMPSP){[[lx,-3.0],[lx+11,3.0]].forEach(([px,hz])=>{const p=K.P(px,4.38,hz);if(p){const sc=K.F/p[2];glowAt(g,p[0],p[1],sc*1.0,[255,200,130],.85);const r=K.P(px,-4.3,hz);if(r){g.save();g.translate(r[0],r[1]);g.scale(.5,1.6);glowAt(g,0,0,sc*1.2,[255,160,80],.22);g.restore()}}})}g.restore();
  return {K,env}}
// ================== COCHE POR FUERA (de perfil) ==================
function carSide(g,K,x,z,t,o={}){const P=(a,b)=>K.P(x+a,b,z);const pts=[[-2.3,.32],[-2.3,.82],[-1.25,.95],[-.72,1.42],[.95,1.42],[1.55,.95],[2.32,.85],[2.32,.32]].map(([a,b])=>P(a,b));if(pts.some(v=>!v))return;
  const sh=P(0,0);const sc=K.F/sh[2];g.save();g.filter='blur(6px)';g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.ellipse(sh[0],sh[1],sc*2.5,sc*.18,0,0,7);g.fill();g.restore();
  const bg=g.createLinearGradient(0,pts[3][1],0,pts[0][1]);bg.addColorStop(0,'#8a9098');bg.addColorStop(.5,'#5a6068');bg.addColorStop(1,'#2a2e34');g.fillStyle=bg;g.beginPath();pts.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill();
  const wq=[[-1.1,.98],[-.66,1.36],[.84,1.36],[1.36,.98]].map(([a,b])=>P(a,b));g.fillStyle='#10141a';g.beginPath();wq.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill();const bp2=P(.12,.98),bp3=P(.12,1.36);g.strokeStyle='#5a6068';g.lineWidth=sc*.06;g.beginPath();g.moveTo(bp2[0],bp2[1]);g.lineTo(bp3[0],bp3[1]);g.stroke();
  // maletero (a la izquierda: el coche va hacia +x) con su tapa que salta en cada golpe
  const tk=o.trunk||0;const tl=P(-2.3,.85),tr2=P(-1.25,.95);g.save();g.translate(0,-tk*sc*.05);g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=2;g.beginPath();g.moveTo(tl[0],tl[1]);g.lineTo(tr2[0],tr2[1]);g.stroke();g.restore();
  const dl=[P(-.7,.35),P(-.7,.98)],dr=[P(.12,.35),P(.12,.98)];g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=2;[dl,dr].forEach(([a,b])=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()});[P(-.5,.78),P(.32,.78)].forEach(h=>{g.fillStyle='#2a2e34';g.fillRect(h[0],h[1],sc*.18,sc*.04)});
  [-1.5,1.5].forEach(a=>{const c=P(a,.34);g.fillStyle='#0b0b0c';g.beginPath();g.arc(c[0],c[1],sc*.34,0,7);g.fill();g.fillStyle='#7a7c80';g.beginPath();g.arc(c[0],c[1],sc*.16,0,7);g.fill();g.strokeStyle='#333';g.lineWidth=2;const rot=-(o.roll||0);for(let q=0;q<5;q++){const an=q*1.256+rot;g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[0]+Math.cos(an)*sc*.15,c[1]+Math.sin(an)*sc*.15);g.stroke()}});
  const hl=P(2.28,.72);g.fillStyle='#fff4d0';g.beginPath();g.arc(hl[0],hl[1],sc*.08,0,7);g.fill();g.save();g.globalCompositeOperation='lighter';glowAt(g,hl[0],hl[1],sc*1.3,[255,240,200],.35);g.restore();const tll=P(-2.28,.72);g.fillStyle='#ff2020';g.fillRect(tll[0]-sc*.04,tll[1]-sc*.09,sc*.07,sc*.18);g.save();g.globalCompositeOperation='lighter';glowAt(g,tll[0],tll[1],sc*.6,[255,30,30],.4);g.restore();
  if(o.taxi){const tp=P(.1,1.42);g.fillStyle='#1a1a1e';g.fillRect(tp[0]-sc*.25,tp[1]-sc*.12,sc*.5,sc*.12)}}

// ================== APP DE COCHES EN EL MÓVIL ==================
// retrato de Andrés (el conductor de verdad): sonriente, gafas, pelo corto
function andresPortrait(x,cx,cy,r){x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle='#8fb4d8';x.fillRect(cx-r,cy-r,2*r,2*r);x.fillStyle='#f2f2f2';x.beginPath();x.ellipse(cx,cy+r*1.05,r*.95,r*.6,0,0,7);x.fill();
  x.fillStyle='#d8a588';x.beginPath();x.ellipse(cx,cy+r*.05,r*.46,r*.56,0,0,7);x.fill();x.fillRect(cx-r*.16,cy+r*.45,r*.32,r*.2);x.beginPath();x.ellipse(cx-r*.46,cy+r*.08,r*.09,r*.14,0,0,7);x.ellipse(cx+r*.46,cy+r*.08,r*.09,r*.14,0,0,7);x.fill();
  x.fillStyle='#3a2a1c';x.beginPath();x.ellipse(cx,cy-r*.36,r*.5,r*.28,0,Math.PI,0);x.fill();x.fillRect(cx-r*.5,cy-r*.38,r*1.0,r*.14);
  x.strokeStyle='#1a1a1a';x.lineWidth=r*.04;x.strokeRect(cx-r*.36,cy-r*.04,r*.28,r*.18);x.strokeRect(cx+r*.08,cy-r*.04,r*.28,r*.18);x.beginPath();x.moveTo(cx-r*.08,cy+r*.02);x.lineTo(cx+r*.08,cy+r*.02);x.stroke();
  x.fillStyle='#2a1a12';x.beginPath();x.arc(cx-r*.22,cy+r*.05,r*.04,0,7);x.arc(cx+r*.22,cy+r*.05,r*.04,0,7);x.fill();x.strokeStyle='#8a3a2a';x.lineWidth=r*.04;x.beginPath();x.arc(cx,cy+r*.24,r*.16,.3,Math.PI-.3);x.stroke();x.restore()}
function mapDraw(x,w,h,t,o={}){x.fillStyle='#1b1f27';x.fillRect(0,0,w,h);x.strokeStyle='#2a303c';for(let i=0;i<14;i++){x.lineWidth=i%4?6:12;x.beginPath();x.moveTo(-50,i*h/12+((t*0)%1));x.lineTo(w+50,i*h/12-80);x.stroke();x.beginPath();x.moveTo(i*w/7,-50);x.lineTo(i*w/7+90,h+50);x.stroke()}
  x.fillStyle='#22382a';x.fillRect(w*.62,h*.12,w*.22,h*.14);x.fillStyle='#1c2a3a';x.beginPath();x.ellipse(w*.18,h*.8,w*.16,h*.07,.3,0,7);x.fill();
  // ruta prevista (azul) y recorrido real del coche
  const route=[[w*.5,h*.88],[w*.5,h*.62],[w*.7,h*.48],[w*.72,h*.2],[w*.78,h*.06]];x.strokeStyle='#3aa0ff';x.lineWidth=14;x.lineCap='round';x.beginPath();route.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
  x.fillStyle='#3aa0ff';x.beginPath();x.arc(route[4][0],route[4][1],16,0,7);x.fill();x.fillStyle='#fff';x.font='700 22px Inter';x.fillText('CASA',route[4][0]+22,route[4][1]+8);
  const k=o.k??0,off=o.off??0;let cp;if(k<.5){const kk=k/.5;cp=[lerp(route[0][0],route[1][0],kk),lerp(route[0][1],route[1][1],kk)]}else{const kk=(k-.5)/.5;cp=[lerp(route[1][0],route[1][0]-w*.45*off-w*.02,kk),lerp(route[1][1],route[1][1]-h*.05-h*.18*off,kk)]}
  if(off>0){x.strokeStyle='rgba(255,90,90,.7)';x.lineWidth=8;x.setLineDash([14,10]);x.beginPath();x.moveTo(route[1][0],route[1][1]);x.lineTo(cp[0],cp[1]);x.stroke();x.setLineDash([])}
  x.save();x.translate(cp[0],cp[1]);x.rotate(off>0?-1.9:-Math.PI/2+.0);x.fillStyle='#fff';x.beginPath();x.moveTo(22,0);x.lineTo(-14,14);x.lineTo(-6,0);x.lineTo(-14,-14);x.closePath();x.fill();x.restore();
  if(off>.3){x.fillStyle='rgba(20,24,32,.92)';rr(x,w*.08,h*.04,w*.84,70,20);x.fill();x.fillStyle='#ffb040';x.font='700 30px Inter';x.textAlign='center';x.fillText('Recalculando…',w/2,h*.04+46);x.textAlign='left'}}
const [MAPC,mpx]=OFF(600,900);
function phoneApp(g,t,k,o={}){g.fillStyle='#050507';g.fillRect(0,0,W,H);const gl=g.createRadialGradient(W/2,H*.45,50,W/2,H*.45,1100);gl.addColorStop(0,'rgba(90,130,190,.2)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  const bz=o.buzz&&t>o.buzz&&t<o.buzz+.45,sh=bz?Math.sin(t*95)*6:0;const zm=o.zoom||0;g.save();g.translate(W/2+sh+Math.sin(t*.8)*5,H*.5+Math.sin(t*1.1)*5);g.scale(1+zm,1+zm);g.translate(o.zx||0,o.zy||0);g.rotate(-.025);
  g.fillStyle='#b98a6e';rr(g,-420,300,190,520,90);g.fill();g.fillStyle='#0b0c0f';rr(g,-360,-700,720,1400,70);g.fill();g.fillStyle='#15171d';rr(g,-344,-684,688,1368,58);g.fill();g.save();rr(g,-332,-672,664,1344,50);g.clip();
  const sc=o.screen;if(sc==='map'||sc==='card'||sc==='search'||sc==='notif'){mapDraw(mpx,600,900,t,{k:o.k||0,off:o.off||0});g.drawImage(MAPC,-332,-672,664,996)}
  g.fillStyle='#e8e8ec';g.font='500 26px Inter';g.textAlign='right';g.fillText(o.clock||'03:02',300,-640);g.textAlign='left';g.fillStyle='rgba(255,255,255,.9)';g.font='800 34px Inter';
  if(sc==='search'){g.fillStyle='#14171e';rr(g,-332,250,664,430,40);g.fill();g.fillStyle='#fff';g.font='700 40px Inter';g.fillText('Buscando conductor…',-280,330);for(let i=0;i<3;i++){g.fillStyle=`rgba(80,160,255,${.3+.7*((Math.floor(t*3)+i)%3===0)})`;g.beginPath();g.arc(-250+i*40,390,12,0,7);g.fill()}g.fillStyle='#7f8a96';g.font='500 30px Inter';g.fillText('VIAJA · Destino: Casa',-280,460)}
  if(sc==='card'||sc==='map'||sc==='notif'){g.fillStyle='#14171e';rr(g,-332,300,664,380,40);g.fill();andresPortrait(g,-220,420,78);g.fillStyle='#fff';g.font='800 46px Inter';g.fillText('Andrés',-120,405);const hl=o.hl||'';g.fillStyle=hl==='stars'?'#ffd24a':'#c8ccd2';g.font='600 34px Inter';g.fillText('★ 4,9',-120,455);g.fillStyle=hl==='car'?'#ffd24a':'#9aa4b0';g.font='500 30px Inter';g.fillText('Sedán gris',-120,500);
    g.fillStyle='#f4f2ea';rr(g,90,388,220,70,10);g.fill();g.fillStyle='#1a1a1a';g.font='800 40px Inter';g.textAlign='center';g.fillText('4821 KLM',200,438);g.textAlign='left';g.fillStyle='#2a6aff';rr(g,-290,560,580,80,30);g.fill();g.fillStyle='#fff';g.font='700 32px Inter';g.textAlign='center';g.fillText(o.callBtn?'📞  Llamar al conductor':'Tu conductor está llegando',0,612);g.textAlign='left'}
  if(sc==='notif'||o.banner){const e=ease(clamp((t-(o.banner||0))/.3));g.save();g.translate(0,-260*(1-e));g.fillStyle='rgba(32,36,46,.97)';rr(g,-310,-640,620,170,30);g.fill();g.fillStyle='#2a6aff';rr(g,-280,-610,60,60,14);g.fill();g.fillStyle='#fff';g.font='800 30px Inter';g.fillText('V',-260,-568);g.font='700 30px Inter';g.fillText('VIAJA · ahora',-200,-580);g.font='600 34px Inter';g.fillStyle='#ff8a8a';g.fillText('Andrés ha cancelado tu viaje.',-280,-512);g.restore()}
  if(sc==='call'){g.fillStyle='#0e1117';g.fillRect(-332,-672,664,1344);andresPortrait(g,0,-280,130);g.fillStyle='#fff';g.font='800 56px Inter';g.textAlign='center';g.fillText('Andrés',0,-90);g.fillStyle='#9fb0bc';g.font='500 34px Inter';g.fillText('Llamando…',0,-40);
    for(let q=0;q<3;q++){const r2=(t*1.2+q/3)%1;g.strokeStyle=`rgba(80,160,255,${1-r2})`;g.lineWidth=4;g.beginPath();g.arc(0,-280,130+r2*90,0,7);g.stroke()}g.fillStyle='#e0162b';g.beginPath();g.arc(0,450,70,0,7);g.fill();g.textAlign='left'}
  if(sc==='rating'||sc==='final'){g.fillStyle='#0e1117';g.fillRect(-332,-672,664,1344);g.fillStyle='#fff';g.font='800 44px Inter';g.textAlign='center';g.fillText('Tu valoración',0,-520);g.fillStyle='#7f8a96';g.font='500 28px Inter';g.fillText('Viaje del 14 nov · 03:04',0,-472);
    // avatar del "conductor": una silueta con gorra (no es Andrés)
    g.save();g.beginPath();g.arc(0,-300,110,0,7);g.clip();g.fillStyle='#2a2e38';g.fillRect(-110,-410,220,220);g.fillStyle='#0a0b0e';g.beginPath();g.ellipse(0,-290,50,62,0,0,7);g.fill();g.beginPath();g.ellipse(0,-200,95,60,0,0,7);g.fill();g.fillStyle='#14161c';g.beginPath();g.ellipse(0,-330,58,30,0,Math.PI,0);g.fill();g.fillRect(-10,-332,90,14);g.restore();
    g.fillStyle='#c8ccd2';g.font='600 30px Inter';g.fillText('Valoración de tu conductor',0,-140);const ns=sc==='final'?clamp((t-LT(18))/.8)*5:0;for(let i=0;i<5;i++){g.fillStyle=i<ns?'#ffd24a':'#3a404c';g.font='90px Inter';g.fillText('★',-200+i*100,-30)}
    if(sc==='final'){const txt='«Pasajero tranquilo. Repetiría.»';const n=Math.floor(clamp((t-LT(18)-1.15)/1.0)*txt.length);g.fillStyle='#fff';g.font='italic 600 40px Inter';g.fillText(txt.slice(0,n),0,90)}else{g.fillStyle='#7f8a96';g.font='500 32px Inter';g.fillText('Ya tienes una valoración',0,60)}g.textAlign='left'}
  g.restore();g.fillStyle='#b98a6e';[[0,0],[0,90],[0,180]].forEach(([dx,dy],q)=>{rr(g,300+dx,-120+dy+q*10,120,70,34);g.fill()});g.restore();noise(g,.05,t)}

// ================== DENTRO DEL COCHE (desde el asiento de atrás) ==================
// barrido de luz cuando una farola pasa por encima del coche
function sweepAt(t){const p=posAt(t);let best=0,pos=0;for(let k=-1;k<3;k++){const lx=(Math.floor(p/LAMPSP)+k)*LAMPSP;const d=(p+1.2-lx);const v=Math.exp(-d*d/6);if(v>best){best=v;pos=d}}return {v:best*(speedAt(t)>0||t<T_GO?1:1),pos}}
function eyeLook(t){if(t>=LT(6)+2.75&&t<LT(8))return 1;if(t>=LT(13)+1.9&&t<LT(15))return 1;if(t>=LT(6)&&t<LT(6)+2.75)return clamp((t-LT(6)-2.2)/.5);return 0}
function driverBack(g,t,sw,o={}){const bob=Math.sin(t*2.1)*2;g.save();g.translate(0,bob);
  // hombros y cuello de la chaqueta (verde oscuro) a los lados del asiento
  const jk=g.createLinearGradient(80,1050,640,1050);jk.addColorStop(0,'#141a14');jk.addColorStop(.5,'#26301f');jk.addColorStop(1,'#10140f');g.fillStyle=jk;g.beginPath();g.moveTo(40,1400);g.bezierCurveTo(60,1170,160,1080,300,1068);g.lineTo(470,1068);g.bezierCurveTo(610,1080,700,1170,720,1400);g.closePath();g.fill();
  g.fillStyle='#1c2418';g.beginPath();g.moveTo(290,1075);g.quadraticCurveTo(385,1040,480,1075);g.lineTo(470,1110);g.quadraticCurveTo(385,1080,300,1110);g.closePath();g.fill();
  // nuca, orejas y la gorra muy bajada (vista desde atrás: corona, cierre y tira)
  const sk=g.createLinearGradient(300,0,470,0);sk.addColorStop(0,'#8a6a58');sk.addColorStop(.5,'#b58a72');sk.addColorStop(1,'#7a5a4a');g.fillStyle=sk;g.fillRect(330,980,110,100);
  [[296,948,-1],[474,948,1]].forEach(([ex,ey,d])=>{g.fillStyle='#c4927a';g.beginPath();g.ellipse(ex,ey,16,30,d*.15,0,7);g.fill();g.strokeStyle='rgba(80,50,40,.6)';g.lineWidth=3;g.beginPath();g.ellipse(ex-d*2,ey,8,18,d*.15,-1.4,1.4);g.stroke()});
  g.fillStyle='#2a1d16';g.beginPath();g.ellipse(385,940,92,96,0,0,7);g.fill();g.strokeStyle='rgba(255,230,200,.08)';g.lineWidth=3;for(let q=0;q<9;q++){g.beginPath();g.moveTo(310+q*17,905);g.quadraticCurveTo(312+q*17,960,318+q*16,1010);g.stroke()}
  const cg=g.createRadialGradient(360,860,10,385,900,140);cg.addColorStop(0,'#2a3040');cg.addColorStop(1,'#0c0e14');g.fillStyle=cg;g.beginPath();g.moveTo(285,935);g.bezierCurveTo(280,820,340,790,385,790);g.bezierCurveTo(430,790,490,820,486,935);g.quadraticCurveTo(385,915,285,935);g.fill();
  g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=3;[0,1,2].forEach(i=>{g.beginPath();g.moveTo(385,795);g.quadraticCurveTo(330+i*55,850,300+i*85,930);g.stroke()});g.fillStyle='#0c0e14';g.beginPath();g.arc(385,792,9,0,7);g.fill();
  g.fillStyle='#16110e';g.beginPath();g.ellipse(385,925,34,18,0,Math.PI,0);g.fill();g.fillStyle='#2a2a2e';g.fillRect(352,920,66,8);
  if(sw>0){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,190,120,${.35*sw})`;g.lineWidth=6;g.beginPath();g.moveTo(290,930);g.bezierCurveTo(285,825,340,795,385,795);g.bezierCurveTo(430,795,485,825,482,930);g.stroke();g.beginPath();g.moveTo(80,1300);g.bezierCurveTo(100,1170,180,1090,300,1075);g.stroke();g.restore()}
  g.restore()}
function seatBack(g,x,w,y,o={}){const sg=g.createLinearGradient(x,0,x+w,0);sg.addColorStop(0,'#16171b');sg.addColorStop(.5,'#3a3d45');sg.addColorStop(1,'#131418');g.fillStyle=sg;rr(g,x,y,w,H-y+40,60);g.fill();g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=3;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+w*i/4,y+60);g.lineTo(x+w*i/4,H);g.stroke()}
  g.fillStyle='#2e3038';rr(g,x+w*.2,y-170,w*.6,150,40);g.fill();g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=3;rr(g,x+w*.22,y-162,w*.56,134,34);g.stroke();g.fillStyle='#8a8e96';g.fillRect(x+w*.33,y-22,10,28);g.fillRect(x+w*.62,y-22,10,28)}
function carInterior(g,t,o={}){const p=posAt(t);const cam={x:p-.4,y:1.2,z:-2.15,yaw:Math.PI/2-.05+Math.sin(t*.9)*.004,pitch:-.03+Math.sin(t*1.7)*.003*(speedAt(t)>1?1:0),F:640};
  const r=roadSet(g,t,cam,o.road||{});const sw=sweepAt(t).v;
  // marco del parabrisas, techo, pilares y luneta
  g.save();g.fillStyle='#07080a';g.beginPath();g.rect(0,0,W,H);g.moveTo(150,560);g.quadraticCurveTo(540,500,930,560);g.lineTo(1010,1010);g.lineTo(70,1010);g.closePath();g.fill('evenodd');g.restore();
  const roof=g.createLinearGradient(0,0,0,560);roof.addColorStop(0,'#2c2e36');roof.addColorStop(1,'#16171c');g.fillStyle=roof;g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,520);g.quadraticCurveTo(540,470,0,520);g.closePath();g.fill();
  if(sw>0){g.save();g.globalCompositeOperation='lighter';const sp=sweepAt(t).pos;const y=clamp(300+sp*120,0,H);const lb=g.createLinearGradient(0,y-200,0,y+200);lb.addColorStop(0,'rgba(255,190,120,0)');lb.addColorStop(.5,`rgba(255,190,120,${.12*sw})`);lb.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=lb;g.fillRect(0,0,W,H);g.restore()}
  // retrovisor (lo que refleja: el conductor; sus ojos miran la carretera o a ti)
  g.fillStyle='#0a0a0c';g.fillRect(530,470,20,70);g.save();rr(g,370,520,340,110,26);g.fillStyle='#111216';g.fill();rr(g,382,532,316,86,20);g.clip();const mg=g.createLinearGradient(382,532,698,618);mg.addColorStop(0,'#2a2c34');mg.addColorStop(1,'#14151a');g.fillStyle=mg;g.fillRect(382,532,316,86);
  eyesPatch(g,540,590,1.0,t);g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.moveTo(420,532);g.lineTo(470,532);g.lineTo(430,618);g.lineTo(390,618);g.fill();g.restore();
  // salpicadero con el móvil del GPS y la radio
  const db=g.createLinearGradient(0,1000,0,1200);db.addColorStop(0,'#141519');db.addColorStop(1,'#07080a');g.fillStyle=db;g.beginPath();g.moveTo(0,1040);g.quadraticCurveTo(540,960,W,1040);g.lineTo(W,1260);g.lineTo(0,1260);g.closePath();g.fill();
  g.save();g.translate(700,1010);g.rotate(-.04);g.fillStyle='#0b0c0f';rr(g,-80,-120,160,250,18);g.fill();g.save();rr(g,-70,-110,140,230,12);g.clip();mapDraw(mpx,600,900,t,{k:o.mapK??.2,off:o.mapOff||0});g.drawImage(MAPC,-70,-110,140,230);g.restore();g.restore();
  g.fillStyle='#0c0d10';rr(g,430,1150,220,70,10);g.fill();g.fillStyle='#ffb040';g.shadowColor='#ffb040';g.shadowBlur=12;g.font='34px VT';g.textAlign='center';g.fillText(o.radio?('FM 98.4  ▮'+'▮'.repeat(Math.floor(o.radio*8))):'FM 98.4',540,1196);g.shadowBlur=0;g.textAlign='left';
  // volante y la mano enguantada (izquierda)
  g.strokeStyle='#0a0a0c';g.lineWidth=46;g.beginPath();g.arc(330,1330,260,Math.PI*1.18,Math.PI*1.72);g.stroke();g.fillStyle='#0d0d10';rr(g,170,1110,90,110,40);g.fill();
  {const ig=g.createRadialGradient(300,1080,10,300,1080,220);ig.addColorStop(0,'rgba(120,180,255,.35)');ig.addColorStop(1,'rgba(120,180,255,0)');g.fillStyle=ig;g.fillRect(80,860,440,440)}
  for(let i=0;i<3;i++){g.fillStyle='#1c1d22';rr(g,470+i*70,1080,54,34,8);g.fill();g.strokeStyle='#30323a';g.lineWidth=2;for(let q=0;q<4;q++){g.beginPath();g.moveTo(474+i*70,1086+q*7);g.lineTo(520+i*70,1086+q*7);g.stroke()}}
  g.save();g.translate(380,1060);g.scale(1.32,1.32);g.translate(-380,-1060);driverBack(g,t,sw);g.restore();seatBack(g,0,700,1220);seatBack(g,760,400,1290);
  if(o.lockDown){g.fillStyle='#c0c4cc';g.fillRect(1010,1240,14,10)}
  // ventanilla lateral derecha (aquí para la patrulla)
  if(o.side)o.side(g,t);
  const vg=g.createRadialGradient(W/2,H*.45,300,W/2,H*.45,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);noise(g,.06,t);return r.K}
// ojos del conductor bajo la visera (reflejados en el retrovisor o en primer plano)
function eyesPatch(g,cx,cy,s,t){const lk=eyeLook(t);g.save();g.translate(cx,cy);g.scale(s,s);
  const fg=g.createLinearGradient(0,-40,0,60);fg.addColorStop(0,'#5a4034');fg.addColorStop(1,'#a07a64');g.fillStyle=fg;g.fillRect(-160,-40,320,120);
  g.fillStyle='#0c0d12';g.beginPath();g.moveTo(-170,-60);g.lineTo(170,-60);g.lineTo(170,-14);g.quadraticCurveTo(0,4,-170,-14);g.closePath();g.fill();
  [-1,1].forEach(d=>{const ex=d*62;g.fillStyle='rgba(30,18,14,.6)';g.beginPath();g.ellipse(ex,14,40,22,0,0,7);g.fill();g.fillStyle='#e8e0d8';g.beginPath();g.ellipse(ex,14,30,13,0,0,7);g.fill();
    const px=lerp(-14+d*4,0,lk),py=lerp(-3,2,lk);g.fillStyle='#2a1a10';g.beginPath();g.arc(ex+px,14+py,11,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(ex+px,14+py,5.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(ex+px+4,10+py,2.5,0,7);g.fill();
    g.strokeStyle='rgba(20,10,8,.8)';g.lineWidth=5;g.beginPath();g.ellipse(ex,14,31,14,0,Math.PI*1.05,Math.PI*1.95);g.stroke()});
  g.fillStyle='#8a6a58';g.fillRect(-14,30,28,50);g.restore()}
function mirrorShot(g,t,ks){carInterior(g,t);g.save();g.fillStyle='rgba(0,0,0,.65)';g.fillRect(0,0,W,H);g.restore();const z=1+ks*.02;g.save();g.translate(W/2,H*.45);g.scale(z,z);g.rotate(-.02);
  g.fillStyle='#0a0a0c';g.fillRect(-12,-700,24,500);rr(g,-500,-230,1000,420,80);g.fillStyle='#16171c';g.fill();rr(g,-470,-200,940,360,60);g.save();g.clip();const mg=g.createLinearGradient(-470,-200,470,160);mg.addColorStop(0,'#2a2c34');mg.addColorStop(1,'#0e0f13');g.fillStyle=mg;g.fillRect(-470,-200,940,360);
  const sw=sweepAt(t).v;eyesPatch(g,0,-10,2.6,t);if(sw>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,190,120,${.15*sw})`;g.fillRect(-470,-200,940,360);g.restore()}g.fillStyle='rgba(255,255,255,.06)';g.beginPath();g.moveTo(-400,-200);g.lineTo(-250,-200);g.lineTo(-380,160);g.lineTo(-470,160);g.fill();g.restore();g.restore();noise(g,.06,t)}

// ================== PRIMEROS PLANOS ==================
function nightBokeh(g,t){g.fillStyle='#06070a';g.fillRect(0,0,W,H);for(let i=0;i<22;i++){const x=hash(i*3)*W,y=hash(i*7)*H*.6,r=40+hash(i*5)*90;const c=hash(i)>.3?[255,170,90]:[200,210,255];const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(c,.2));gr.addColorStop(1,rgba(c,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
// la parte de atrás del coche: matrícula 4821 KLM (la misma que en la app)
function plateInsert(g,t,ks){nightBokeh(g,t);g.save();g.translate(W*.55,H*.52);const bg=g.createLinearGradient(0,-380,0,380);bg.addColorStop(0,'#7a8088');bg.addColorStop(.5,'#4a5058');bg.addColorStop(1,'#1a1c20');g.fillStyle=bg;rr(g,-520,-340,1040,700,90);g.fill();
  g.fillStyle='#101418';rr(g,-420,-330,840,170,40);g.fill();g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=5;g.beginPath();g.moveTo(-500,-120);g.quadraticCurveTo(0,-150,500,-120);g.stroke();
  [-1,1].forEach(d=>{g.fillStyle='#c41420';rr(g,d>0?300:-490,-100,190,110,26);g.fill();g.save();g.globalCompositeOperation='lighter';glowAt(g,d*395,-45,260,[255,30,30],.5);g.restore()});
  g.fillStyle='#f4f2ea';rr(g,-260,40,520,130,14);g.fill();g.fillStyle='#1a3a9a';g.fillRect(-260,40,60,130);g.fillStyle='#fff';g.font='700 26px Inter';g.textAlign='center';g.fillText('E',-230,150);g.fillStyle='#111';g.font='800 100px Inter';g.fillText('4821 KLM',40,145);
  g.fillStyle='#0a0a0c';rr(g,-520,230,1040,140,40);g.fill();for(let i=0;i<5;i++){const k=(t*.6+i/5)%1;g.fillStyle=`rgba(200,200,210,${.12*(1-k)})`;g.beginPath();g.arc(380+k*120,280-k*260,40+k*90,0,7);g.fill()}g.restore();
  // su móvil con la app: misma matrícula
  g.save();g.translate(W*.16,H*.86);g.rotate(.12);g.fillStyle='#0b0c0f';rr(g,-170,-330,340,660,36);g.fill();g.fillStyle='#14171e';rr(g,-156,-316,312,632,28);g.fill();g.fillStyle='#f4f2ea';rr(g,-120,-200,240,64,8);g.fill();g.fillStyle='#111';g.font='800 40px Inter';g.textAlign='center';g.fillText('4821 KLM',0,-152);g.fillStyle='#fff';g.font='700 30px Inter';g.fillText('Andrés',0,-240);g.restore();
  g.fillStyle='#b98a6e';rr(g,W*.02,H*.9,170,260,80);g.fill();noise(g,.06,t)}
function doorPanel(g,t,o={}){g.fillStyle='#08090b';g.fillRect(0,0,W,H);const sw=sweepAt(t).v;
  // ventanilla con las luces de la calle pasando
  g.save();g.beginPath();g.moveTo(80,140);g.lineTo(1000,140);g.lineTo(1000,860);g.lineTo(80,860);g.closePath();g.clip();g.fillStyle='#0b0e16';g.fillRect(0,0,W,H);const p=posAt(t);for(let i=0;i<16;i++){const x=((i*140-p*60)%2200+2200)%2200-200;g.fillStyle=hash(i)>.5?'rgba(255,190,120,.55)':'rgba(190,210,255,.4)';g.fillRect(x,300+hash(i*3)*300,10+hash(i)*40,6+hash(i*7)*20)}
  for(let i=0;i<5;i++){const x=((i*480-p*120)%2400+2400)%2400-300;const gr=g.createRadialGradient(x,200,10,x,200,260);gr.addColorStop(0,'rgba(255,200,130,.5)');gr.addColorStop(1,'rgba(255,200,130,0)');g.fillStyle=gr;g.fillRect(x-260,0,520,700)}g.restore();
  const pg=g.createLinearGradient(0,860,0,H);pg.addColorStop(0,'#24262c');pg.addColorStop(1,'#0c0d10');g.fillStyle=pg;g.fillRect(0,860,W,H-860);g.fillStyle='#16171b';g.fillRect(0,840,W,46);
  // seguro de la puerta (sube/baja)
  const down=o.lock??0;g.fillStyle='#0a0a0c';g.fillRect(860,800,70,50);const ly=800-60*(1-down);g.fillStyle='#c8ccd4';rr(g,875,ly,40,70,16);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(882,ly+6,10,40);
  // manilla interior
  const pull=o.pull||0;g.fillStyle='#0c0d10';rr(g,300,1100,420,170,40);g.fill();g.save();g.translate(330,1185);g.rotate(-.16*pull);const hg=g.createLinearGradient(0,-30,0,30);hg.addColorStop(0,'#d8dce2');hg.addColorStop(1,'#6a6e76');g.fillStyle=hg;rr(g,0,-28,330,56,24);g.fill();g.restore();
  if(o.hand){g.save();g.translate(520+pull*-20,1200);g.rotate(-.2);const fg=g.createLinearGradient(-120,-80,120,80);fg.addColorStop(0,'#d8a588');fg.addColorStop(1,'#8a5a44');g.fillStyle=fg;rr(g,-100,-70,260,140,60);g.fill();for(let q=0;q<4;q++){rr(g,-150,-60+q*32,90,30,15);g.fill()}g.fillStyle='#1c2230';g.fillRect(150,-90,400,190);g.restore()}
  if(sw>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,190,120,${.12*sw})`;g.fillRect(0,0,W,H);g.restore()}noise(g,.06,t)}
function radioInsert(g,t,ks){g.fillStyle='#07080a';g.fillRect(0,0,W,H);const k=clamp((t-LT(13)-1.0)/.9);g.save();g.translate(W/2,H*.48);g.fillStyle='#121317';rr(g,-480,-300,960,600,40);g.fill();g.fillStyle='#050505';rr(g,-380,-220,760,200,20);g.fill();
  g.fillStyle='#ffb040';g.shadowColor='#ffb040';g.shadowBlur=24;g.font='110px VT';g.textAlign='center';g.fillText('FM 98.4',-60,-80);g.font='48px VT';g.fillText('VOL '+String(8+Math.floor(k*24)).padStart(2,'0'),220,-150);g.shadowBlur=0;
  for(let i=0;i<16;i++){g.fillStyle=i<4+k*12?'#ffb040':'#2a2014';g.fillRect(-340+i*42,-10,30,30)}
  const kr=-1.2+k*2.6;g.save();g.translate(300,160);g.fillStyle='#1c1d22';g.beginPath();g.arc(0,0,110,0,7);g.fill();g.rotate(kr);g.fillStyle='#ffb040';g.fillRect(-6,-100,12,40);g.restore();
  g.save();g.translate(300,160);g.rotate(kr*.8);g.fillStyle='#0c0c0e';g.beginPath();g.ellipse(-130,40,120,70,.4,0,7);g.fill();rr(g,-110,-80,70,180,30);g.fill();rr(g,60,-110,70,200,30);g.fill();g.fillStyle='#1a1a1e';g.fillRect(-300,60,260,400);g.restore();g.restore();noise(g,.06,t)}
// por fuera: el coche de perfil, la tapa del maletero salta con cada golpe
const KNOCKS4=[LE(9)+.15,LE(9)+.6,LE(9)+1.05];
function trunkShot(g,t,ks){const p=posAt(t);const cam={x:p-1.2+Math.sin(t*.7)*.1,y:1.25,z:3.6,yaw:Math.PI+.06,pitch:-.05,F:820};const r=roadSet(g,t,cam,{});let tk=0;KNOCKS4.forEach(k=>{const d=t-k;if(d>0&&d<.3)tk=Math.max(tk,Math.exp(-d*14))});carSide(g,r.K,p,-1.75,t,{trunk:tk,roll:p});noise(g,.06,t)}
// la patrulla se para al lado y él golpea el cristal
const BANGS4=[LT(15)+2.5,LT(15)+2.85,LT(15)+3.2,LT(15)+3.55,LT(15)+3.9];
function policeSide(g,t){const on=t>LT(15)+.9;const k=clamp((t-LT(15)-.9)/1.2);g.save();g.beginPath();g.moveTo(960,520);g.lineTo(W,500);g.lineTo(W,1240);g.lineTo(980,1200);g.closePath();g.clip();g.fillStyle='#0a0c14';g.fillRect(900,480,200,800);
  if(on){g.fillStyle='#1a1c22';g.fillRect(940+(1-k)*200,820,200,260);const ph=Math.floor(t*6)%2;g.save();g.globalCompositeOperation='lighter';glowAt(g,1000+(1-k)*200,820,260,ph?[60,80,255]:[255,40,40],.8);g.restore()}g.restore();
  if(on){const ph=Math.floor(t*6)%2;g.save();g.globalCompositeOperation='lighter';g.fillStyle=ph?'rgba(40,60,255,.09)':'rgba(255,40,40,.09)';g.fillRect(0,0,W,H);g.restore()}
  BANGS4.forEach((b,i)=>{const d=t-b;if(d>-.12&&d<.25){const push=d<0?1+d/.12:Math.exp(-d*10);g.save();g.translate(1000+(i%2)*25,780+(i%2)*110);g.rotate(-.25+(i%2)*.15);g.scale(.9+push*.15,.9+push*.15);
    const hg=g.createRadialGradient(-10,-10,10,0,0,120);hg.addColorStop(0,'#e8b89c');hg.addColorStop(1,'#a06a54');g.fillStyle=hg;g.beginPath();g.ellipse(0,20,62,72,0,0,7);g.fill();
    [[-42,-70,.18],[-14,-88,.06],[14,-86,-.04],[40,-70,-.16]].forEach(([fx,fy,r])=>{g.save();g.translate(fx,fy);g.rotate(r);rr(g,-13,-38,26,80,13);g.fill();g.fillStyle='rgba(255,230,215,.5)';g.beginPath();g.ellipse(0,-26,8,9,0,0,7);g.fill();g.fillStyle=hg;g.restore()});
    g.save();g.translate(-62,20);g.rotate(.9);rr(g,-14,-40,28,70,14);g.fill();g.restore();g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.ellipse(-10,0,40,50,0,0,7);g.fill();g.fillStyle='#1c2230';g.fillRect(-60,80,120,260);g.restore()}})}
// después: luces de policía, el maletero abierto y Andrés envuelto en una manta
function afterShot(g,t,ks){const p=posAt(t);const cam={x:p-3.0,y:1.45,z:4.4,yaw:Math.PI+.12,pitch:-.07,F:900};const ph=Math.floor(t*5)%2;const r=roadSet(g,t,cam,{tlight:p+12,police:[p+4,1.5],policeOn:1});const K=r.K;carSide(g,K,p,-1.75,t,{trunk:1});
  const pc=[p-7.2,0,0];carSide(g,K,pc[0],-1.5,t,{});{const t0=K.P(p-2.3,.86,-1.75),t1=K.P(p-1.25,.96,-1.75),t2=K.P(p-1.4,1.75,-1.75),t3=K.P(p-2.15,1.62,-1.75);if(t0&&t1&&t2&&t3){g.fillStyle='#3a4048';g.beginPath();[t0,t1,t2,t3].forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fill();g.fillStyle='rgba(255,220,160,.35)';const c0=K.P(p-2.25,.9,-1.75),c1=K.P(p-1.3,.98,-1.75);if(c0&&c1){g.fillRect(c0[0],c0[1]-6,c1[0]-c0[0],10)}}}const lb=K.P(pc[0],1.55,1.2);if(lb){g.save();g.globalCompositeOperation='lighter';glowAt(g,lb[0]-30,lb[1],320,ph?[60,80,255]:[255,40,40],.9);glowAt(g,lb[0]+30,lb[1],320,ph?[255,40,40]:[60,80,255],.7);g.restore()}
  // Andrés sentado en el borde del maletero, manta térmica
  const a=K.P(p-2.4,.55,-1.75);if(a){const sc=K.F/a[2];g.save();g.translate(a[0],a[1]);const mg=g.createLinearGradient(-sc*.4,0,sc*.4,0);mg.addColorStop(0,'#8a6a2a');mg.addColorStop(.5,'#ffd870');mg.addColorStop(1,'#8a6a2a');g.fillStyle=mg;g.beginPath();g.moveTo(-sc*.32,sc*.1);g.quadraticCurveTo(-sc*.35,-sc*.6,0,-sc*.7);g.quadraticCurveTo(sc*.35,-sc*.6,sc*.32,sc*.1);g.closePath();g.fill();
    g.fillStyle='#c89878';g.beginPath();g.ellipse(0,-sc*.85,sc*.13,sc*.16,0,0,7);g.fill();g.fillStyle='#3a2a1c';g.beginPath();g.ellipse(0,-sc*.95,sc*.13,sc*.08,0,Math.PI,0);g.fill();g.strokeStyle='#111';g.lineWidth=Math.max(1,sc*.012);g.strokeRect(-sc*.1,-sc*.88,sc*.08,sc*.05);g.strokeRect(sc*.02,-sc*.88,sc*.08,sc*.05);g.restore()}
  g.save();g.globalCompositeOperation='lighter';g.fillStyle=ph?'rgba(40,60,255,.07)':'rgba(255,40,40,.07)';g.fillRect(0,0,W,H);g.restore();noise(g,.06,t)}

// ================== LLEGA EL COCHE Y SUBE ==================
const HEc4=Object.assign({},NARR,{top:[52,58,72],pants:[40,46,62],shoe:[210,210,210],surf:'tile'});
const CA4={x:-.9,y:1.55,z:-5.45,yaw:.04,pitch:-.05,F:820};
const T_DOOR=LT(3)+2.05,T_IN=LT(3)+2.55,T_CLOSE=LT(4)-.45;
const HP=mkChar(HEc4,{x:-2.3,z:-4.3,hy:.93,f:1,lean:.03,head:1,tilt:.15,feet:[[-2.25,.08],[-2.38,.08]],hands:[L0(.05,.86),{l:[.3,1.12],keep:1}],item:'phone',hs:'none',light:0,phoneOn:1},[
  {t:LT(3)+1.1,walk:{to:-1.05,v:1.1,surf:'tile'}},
  {t:T_DOOR-.2,dur:.35,set:{hands:[touch(CA4,[-.62,.95,-2.6],-4.3),null],lean:.08},snd:[[.3,'carhandle']]},
  {t:T_IN,dur:.55,step:1,set:{hy:.62,lean:.45,tilt:.3,feet:[[-.8,.08],[-.95,.08]]},snd:[[.1,'cloth']]}]);
function rearDoorA(t){if(t<T_DOOR)return 0;if(t<T_CLOSE)return 1.05*ease(clamp((t-T_DOOR)/.45));return 1.05*(1-ease(clamp((t-T_CLOSE)/.25)))}
function arriveShot(g,t,ks){const r=roadSet(g,t,hh(t,CA4,.5),{far:110});const K=r.K;const KS=KX(K,.12);
  carSide(g,K,0,-1.75,t,{roll:0});const st=charState(HP,t,{breath:1});const hidden=t>T_IN+.45;
  if(!hidden)drawPerson(g,KS,st,HEc4,{dark:.3,src:lsrc(K,[[0,4.4,-3,[255,190,120],.2]])},t);
  // puerta trasera derecha (se abre hacia la acera y se cierra con él dentro)
  const a=rearDoorA(t);if(a>.01){const hx=.12,hz=-2.62,L=.82,fx=hx-Math.cos(a)*L,fz=hz-Math.sin(a)*L;const pts=[[hx,.38,hz],[fx,.38,fz],[fx,1.36,fz],[hx,1.36,hz]].map(p=>K.P(...p));if(pts.every(Boolean)){
    const dg=g.createLinearGradient(pts[0][0],0,pts[1][0],0);dg.addColorStop(0,'#3a4048');dg.addColorStop(1,'#6a7078');g.fillStyle=dg;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const w0=K.P(hx-.08*Math.cos(a),1.0,hz-.08*Math.sin(a)),w1=K.P(fx+.06*Math.cos(a),1.0,fz+.06*Math.sin(a)),w2=K.P(fx+.1*Math.cos(a),1.32,fz+.1*Math.sin(a)),w3=K.P(hx-.14*Math.cos(a),1.32,hz-.14*Math.sin(a));if(w0&&w1&&w2&&w3){g.fillStyle='rgba(16,20,26,.9)';g.beginPath();[w0,w1,w2,w3].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()}}}
  if(hidden&&t<T_CLOSE+.3){const st2=st;}noise(g,.06,t)}
// ================== PLANOS ==================
const SC={
  hook:(g,t,ks)=>{if(ks<2.2)return phoneApp(g,t,ks,{screen:'card',zoom:.35+ks*.05,zy:-420,clock:'03:01'});mirrorShot(g,t,ks)},
  app:(g,t,ks,L)=>L.i===1?phoneApp(g,t,ks,{screen:'search',clock:'03:01'}):phoneApp(g,t,ks,{screen:'card',hl:t>LT(2)+2.4?'car':t>LT(2)+.75?'stars':'',clock:'03:02'}),
  arrive:(g,t,ks)=>ks<1.3?plateInsert(g,t,ks):arriveShot(g,t,ks),
  inside:(g,t,ks)=>carInterior(g,t,{}),
  lock:(g,t,ks)=>ks<.95?carInterior(g,t,{}):doorPanel(g,t,{lock:ease(clamp((t-LT(5)-1.2)/.12))}),
  mirror:(g,t,ks)=>mirrorShot(g,t,ks),
  map:(g,t,ks)=>phoneApp(g,t,ks,{screen:'map',k:.5+clamp(ks/2.2)*.5,off:clamp((ks-.6)/1.6),clock:'03:07'}),
  notif:(g,t,ks)=>phoneApp(g,t,ks,{screen:'map',k:1,off:1,banner:LT(8)+1.5,buzz:LT(8)+.75,clock:'03:08'}),
  thump:(g,t,ks)=>ks<2.4?carInterior(g,t,{mapK:1,mapOff:1}):trunkShot(g,t,ks),
  door:(g,t,ks)=>{let pull=0;[.35,.65,1.0].forEach(d=>{const k=t-LT(10)-d;if(k>0&&k<.25)pull=Math.max(pull,Math.sin(Math.PI*k/.25))});doorPanel(g,t,{lock:1,pull,hand:1})},
  call:(g,t,ks)=>phoneApp(g,t,ks,{screen:ks<.9?'map':'call',k:1,off:1,callBtn:1,clock:'03:09'}),
  ring:(g,t,ks)=>carInterior(g,t,{mapK:1,mapOff:1}),
  radio:(g,t,ks,L)=>L.i===13?(ks<1.0?carInterior(g,t,{mapK:1,mapOff:1}):radioInsert(g,t,ks)):mirrorShot(g,t,ks+3),
  police:(g,t,ks)=>carInterior(g,t,{mapK:1,mapOff:1,road:{tlight:posAt(t)+14},side:policeSide,radio:1}),
  after:(g,t,ks)=>afterShot(g,t,ks),
  rating:(g,t,ks)=>phoneApp(g,t,ks,{screen:'rating',clock:'07:41'}),
  final:(g,t,ks)=>phoneApp(g,t,ks,{screen:'final',clock:'07:41',zoom:ks*.04}),
};
window.COVER_AT=LT(6)+3.2;window.DATE=(L,t)=>t<LT(16)?'AM 3:0'+Math.min(9,1+Math.floor(t/9)):'AM 7:4'+Math.floor((t-LT(16))/5);
window.GLITCH=(t,L,k)=>{let a=0;if(t>LT(0)+2.15&&t<LT(0)+2.5)a=.6;if(t>LT(8)+1.5&&t<LT(8)+1.75)a=.35;if(t>LT(12)-.05&&t<LT(12)+.3)a=.6;return a};
function osd(g,t,date){const sc=lineAt(t).scene;if(['app','map','notif','call','rating','final'].includes(sc)||(sc==='hook'&&t<LT(0)+2.2))return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,15,0,7);g.fill();g.fillStyle='rgba(240,240,232,.9)';g.fillText('REC',114,270);
  g.textAlign='right';g.fillText(date,W-70,270);g.font='46px VT';g.fillText('14 NOV',W-70,322);g.restore()}
function COVER(g){const bg=g.createLinearGradient(0,H*.6,0,H);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,.9)');g.fillStyle=bg;g.fillRect(0,H*.6,W,H*.4);
  g.save();g.textAlign='center';g.lineJoin='round';[['NO ERA',1380,'#f2ece0',170],['EL CONDUCTOR',1560,'#e0162b',150]].forEach(([tx,y,c,sz])=>{g.font=`${sz}px Anton`;g.strokeStyle='#000';g.lineWidth=24;g.strokeText(tx,W/2,y);g.fillStyle=c;g.fillText(tx,W/2,y)});g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'phone',end:LT(3)+1.3}],[LT(3)+1.3,'zone',{kind:'street',end:LT(4)}],[LT(4),'zone',{kind:'car',end:LT(16)}],[LT(16),'zone',{kind:'street',end:LT(17)}],[LT(17),'zone',{kind:'phone',end:TL.dur}]];
  ex.push([LT(1)+.4,'ptap'],[LT(2)+.1,'notify'],[LT(3)+.2,'idle',{end:LT(3)+1.3}],[T_DOOR+.05,'cardoor2',{open:1}],[T_CLOSE+.22,'cardoor2'],[LT(5)+.1,'engine'],[LT(5)+1.25,'lockclick'],[LT(6)+2.75,'heart',{end:LT(15)+4.5,bpm0:80,bpm1:150}]);
  ex.push([LT(7)+.6,'indicator',{end:LT(7)+2.2}],[LT(8)+.75,'buzz'],[LT(8)+1.5,'notify']);KNOCKS4.forEach(k=>ex.push([k,'trunkknock']));
  [.35,.65,1.0].forEach(d=>ex.push([LT(10)+d,'handle']));ex.push([LT(11)+.9,'ptap'],[LT(11)+1.1,'ringback',{end:LT(12)}],[LT(12),'ringtrunk',{end:LT(13)+1.2}],[LT(13)+1.0,'radio',{end:LT(15)+.2}]);
  ex.push([T_STOP-2,'brake'],[LT(15)+.9,'siren',{end:LT(16)+2}]);BANGS4.forEach(b=>ex.push([b,'glassbang']));ex.push([LT(16)+2.8,'run']);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
