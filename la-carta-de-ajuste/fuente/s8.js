// S8 · "LA CARTA DE AJUSTE" — short vertical de terror analógico (hecho real: al cerrar la emisión, la tele dejaba una imagen fija con un pitido de 1 kHz; el resto es ficción).
// Cada objeto cuenta: el pitido que se vuelve respiración, el mando sobre la mesa, el piloto de la tele (verde encendida, rojo en reposo), el reloj del vídeo,
// el cristal negro del tubo que refleja el salón y la ventana que trae la luz del día. La figura solo se ve en la pantalla (y en su reflejo), hasta el final.
window.CINE=1;window.GRADE='rgba(120,150,220,.05)';window.COVER_TEXT=['LA CARTA','*DE AJUSTE*'];window.NOZOOM_ALL=1;window.SUBS=1;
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
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);// ================== TIEMPOS ==================
const T_DISS=LT(6)+1.7;                 // la carta se deshace y sale el salón
const T_FIG=LT(9)+.05;                  // aparece la figura detrás del sofá (en la tele)
const T_GRAB=LT(12)+.02,T_PICK=LT(12)+.38,T_OFF=LT(12)+.95;   // coge el mando de la mesa y apaga
const T_ON=LT(17)+1.9;                  // la tele se enciende sola
const nightOf=t=>t<LT(1)?2:t<LT(3)?0:t<LT(4)?1:t<LT(6)?2:t<LT(15)?3:t<LT(17)?-1:4;
const tvState=t=>t<LT(6)?'card':t<T_DISS?'snow':t<T_OFF?'room':t<T_OFF+1.6?'off':t<T_ON?'glass':t<T_ON+.9?'on':'card';
// luz del día: 0 noche · 1 mañana (a través de la ventana)
const dayK=t=>t<LT(15)+.3?0:t<LT(16)-.2?ease(clamp((t-LT(15)-.3)/(LT(16)-LT(15)-.5))):t<LT(17)?1:0;
function clockStr(t){if(t>=LT(15)&&t<LT(17)){const m=t<LT(16)?Math.round(lerp(3*60+21,7*60+6,clamp((t-LT(15)-.3)/(LT(16)-LT(15)-.5)))):7*60+12;return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')} AM`}
  const n=nightOf(t),base=n===0?0:n===4?0:n===3?3:n===1?4:1,mm=Math.min(9,base+Math.floor((t-lineAt(t).t)/20));return `3:${String(mm).padStart(2,'0')} AM`}

// ================== EL SALÓN ==================
const RX0=-2.5,RX1=2.4,RZ0=-3,RZ1=4.0,RHH=2.5;
const SOFA={x0:-2.0,xb:-1.62,x1:-.95,z0:1.55,z1:3.65,seat:.44,back:.98,arm:.64};
const CT={x0:-.55,x1:.25,z0:2.1,z1:2.85,y:.44};             // mesa baja
const REM={x:-.49,z:2.36};                                    // el mando, sobre la mesa
const TVP={x:1.85,z:3.0,y0:.56,w:.6,h:.5,d:.5};               // tele de tubo sobre el mueble
const TVTH=Math.atan2(3.0-2.5,1.85-(-1.4));                  // girada para mirar al sofá
const TVN=[-Math.cos(TVTH),0,-Math.sin(TVTH)],TVT=[-Math.sin(TVTH),0,Math.cos(TVTH)];  // normal de la pantalla y su eje horizontal (hacia la derecha de quien la mira)
const tvPt=(u,v,n=0)=>[TVP.x+TVT[0]*u*-1+TVN[0]*(TVP.d/2+n),TVP.y0+v,TVP.z+TVT[2]*u*-1+TVN[2]*(TVP.d/2+n)];
// la pantalla: u de -SW a SW (izquierda a derecha vista de frente), v en altura
const SW=.235,SH=.18,SCY=.25;
const scrQuad=(n=.004)=>[tvPt(-SW,SCY+SH,n),tvPt(SW,SCY+SH,n),tvPt(-SW,SCY-SH,n),tvPt(SW,SCY-SH,n)];
function rbox(Q,cx,cz,th,w,d,y0,y1,c,o={}){const ca=Math.cos(th),sa=Math.sin(th);const P=(u,y,v)=>[cx+u*ca-v*sa,y,cz+u*sa+v*ca];
  const hw=w/2,hd=d/2,b=o.bias||0;const C=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  quadW(Q,C.map(([u,v])=>P(u,y1,v)),c.map(x=>x*1.08),{bias:b});
  for(let i=0;i<4;i++){const [u0,v0]=C[i],[u1,v1]=C[(i+1)%4];quadW(Q,[P(u0,y0,v0),P(u0,y1,v0),P(u1,y1,v1),P(u1,y0,v1)],c.map(x=>x*[.92,.75,.6,.75][i]),{bias:b})}}
function testFont(x,txt,X,Y,sz,col){x.font=`${sz}px VT`;x.textAlign='center';x.fillStyle=col;x.fillText(txt,X,Y)}
// ---- el mundo 3D ----
// o.mode: 'night' | 'day'; o.tvL: luz que da la tele (0..1.4); o.scr(g2,K,it): pinta la pantalla; o.layer: 'all' | 'back' | 'sofa' | 'front'
function roomWorld(t,o={}){const QB=[],QD=[],QS=[],QSA=[],Q=[],QF=[],day=o.day??dayK(t),tvL=o.tvL??0;
  const env={lights:[],amb:.035+.12*day,fall:.32,tint:lerpA([.82,.9,1.15],[1.06,1.0,.93],day),max:1.15};
  // la tele ilumina el salón (azulada); la farola entra por la ventana; de día, la luz de la mañana
  const sc=tvPt(0,SCY,.3);if(tvL>0)env.lights.push({x:sc[0],y:sc[1],z:sc[2],i:1.25*tvL,on:1});
  env.lights.push({x:.15,y:1.6,z:3.6,i:.28*(1-day)+.95*day,on:1});
  if(o.vcr!==false)env.lights.push({x:1.6,y:.4,z:2.9,i:.05,on:1});
  const wallC=[176,166,142],floorC=[120,86,58],ceilC=[196,194,186];
  for(let x=RX0;x<RX1-1e-6;x+=.5)for(let z=RZ0;z<RZ1-1e-6;z+=.5){const x2=Math.min(RX1,x+.5),z2=Math.min(RZ1,z+.5);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],floorC,{f:plankF});quadW(QB,[[x,RHH,z],[x2,RHH,z],[x2,RHH,z2],[x,RHH,z2]],ceilC)}
  for(let x=RX0;x<RX1-1e-6;x+=.5)for(let y=0;y<RHH-1e-6;y+=.625)quadW(QB,[[x,y,RZ1],[x,y+.625,RZ1],[Math.min(RX1,x+.5),y+.625,RZ1],[Math.min(RX1,x+.5),y,RZ1]],wallC);
  for(let z=RZ0;z<RZ1-1e-6;z+=.5)for(let y=0;y<RHH-1e-6;y+=.625){const z2=Math.min(RZ1,z+.5);quadW(QB,[[RX0,y,z],[RX0,y+.625,z],[RX0,y+.625,z2],[RX0,y,z2]],wallC.map(v=>v*.93));quadW(QB,[[RX1,y,z2],[RX1,y+.625,z2],[RX1,y+.625,z],[RX1,y,z]],wallC.map(v=>v*.9))}
  // zócalos
  quadW(QD,[[RX0,.01,RZ1-.006],[RX0,.1,RZ1-.006],[RX1,.1,RZ1-.006],[RX1,.01,RZ1-.006]],[200,190,170]);quadW(QD,[[RX0+.006,.01,RZ0],[RX0+.006,.1,RZ0],[RX0+.006,.1,RZ1],[RX0+.006,.01,RZ1]],[196,186,166]);
  // ventana del fondo con cortinas: de noche la farola, de día el cielo
  const WP=[[-.45,2.1,RZ1-.01],[.75,2.1,RZ1-.01],[-.45,1.0,RZ1-.01],[.75,1.0,RZ1-.01]];
  QD.push({p:[WP[0],WP[1],WP[3],WP[2]],c:[0,0,0],a:0,f:(g2,K)=>texQuad(g2,K,WP,360,330,x=>{const sk=x.createLinearGradient(0,0,0,330);
      sk.addColorStop(0,lerpC([10,16,34],[150,180,215],day));sk.addColorStop(1,lerpC([42,40,58],[250,214,170],day));x.fillStyle=sk;x.fillRect(0,0,360,330);
      x.fillStyle=lerpC([8,8,14],[96,92,104],day);x.fillRect(0,215,120,115);x.fillRect(160,190,140,140);x.fillRect(310,240,60,90);
      if(day<.6){x.fillStyle=`rgba(255,196,110,${.9*(1-day)})`;[[30,240],[70,262],[190,210],[230,236],[262,262],[200,290]].forEach(([a,b])=>x.fillRect(a,b,12,14));
        const fg=x.createRadialGradient(330,120,5,330,120,140);fg.addColorStop(0,`rgba(255,170,80,${.55*(1-day)})`);fg.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=fg;x.fillRect(0,0,360,330)}
      x.strokeStyle='#e6e0d2';x.lineWidth=14;x.strokeRect(0,0,360,330);x.beginPath();x.moveTo(180,0);x.lineTo(180,330);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(0,120);x.lineTo(360,120);x.stroke()},{L:clamp(.55+.5*day,0,1.1),fk:0,fc:[0,0,0]})});
  const curt=[150,62,48];[[-.72,-.38],[.68,1.02]].forEach(([a,b])=>{for(let k=0;k<4;k++){const xa=lerp(a,b,k/4),xb=lerp(a,b,(k+1)/4),dz=k%2?.03:.0;quadW(QD,[[xa,2.25,RZ1-.04-dz],[xb,2.25,RZ1-.04-(k%2?0:.03)],[xb,.95,RZ1-.04-(k%2?0:.03)],[xa,.95,RZ1-.04-dz]],curt.map(v=>v*(k%2?.8:1)))}});
  lineItem(QD,[[-.8,2.28,RZ1-.05],[.25,2.28,RZ1-.05],[1.1,2.28,RZ1-.05]],[60,50,40],.02,{bias:.2});
  // cuadro en la pared de detrás del sofá (paisaje) y foto en la estantería
  const PP=[[RX0+.012,1.95,2.15],[RX0+.012,1.95,2.85],[RX0+.012,1.35,2.15],[RX0+.012,1.35,2.85]];
  QD.push({p:[PP[0],PP[1],PP[3],PP[2]],c:[0,0,0],a:0,f:(g2,K,it)=>texQuad(g2,K,PP,280,240,x=>{x.fillStyle='#3a2a1a';x.fillRect(0,0,280,240);const s=x.createLinearGradient(0,20,0,220);s.addColorStop(0,'#9fb4c4');s.addColorStop(.55,'#d8cfa8');s.addColorStop(1,'#6c7a48');x.fillStyle=s;x.fillRect(18,18,244,204);
      x.fillStyle='#55603a';x.beginPath();x.moveTo(18,170);x.quadraticCurveTo(90,120,160,160);x.quadraticCurveTo(220,130,262,150);x.lineTo(262,222);x.lineTo(18,222);x.fill();x.fillStyle='#7a6a52';x.fillRect(190,120,30,34);x.beginPath();x.moveTo(184,122);x.lineTo(205,100);x.lineTo(226,122);x.fill()},{L:clamp((it.L||.3)*1.15+.03,0,1.1),fk:0,fc:[0,0,0]})});
  // interruptor y puerta del pasillo (pared derecha, cerrada)
  const DP=[[RX1-.012,2.05,.4],[RX1-.012,2.05,1.25],[RX1-.012,0,.4],[RX1-.012,0,1.25]];
  QD.push({p:[DP[0],DP[1],DP[3],DP[2]],c:[0,0,0],a:0,f:(g2,K,it)=>texQuad(g2,K,DP,300,690,x=>{doorTex(x,'#cfc4ae');x.fillStyle='#c9a659';x.beginPath();x.arc(40,345,14,0,7);x.fill()},{L:clamp((it.L||.3)*1.1+.03,0,1.1),fk:0,fc:[0,0,0]})});
  // ---- muebles ----
  // estantería con libros (fondo derecha)
  cube(Q,S0,1.0,1.95,0,1.95,3.62,RZ1-.01,[92,64,42]);for(let s=0;s<4;s++){const y=.08+s*.47;let x=1.05;let k=0;while(x<1.88){const w=.03+((k*37+s*11)%5)*.012,h=.26+((k*13+s*7)%4)*.04;cube(Q,S0,x,x+w,y,y+h,3.66,3.86,[[150,40,40],[40,70,120],[190,160,80],[60,110,70],[120,100,150],[200,190,170]][(k+s)%6],{bias:.05});x+=w+.006;k++}}
  // lámpara de pie (apagada) junto al sofá
  lineItem(Q,[[-2.2,0,3.78],[-2.2,.8,3.78],[-2.2,1.55,3.78]],[40,36,32],.025,{bias:.1});rbox(Q,-2.2,3.78,0,.32,.32,1.55,1.8,[214,196,160]);cube(Q,S0,-2.32,-2.08,0,.03,3.66,3.9,[40,36,32]);
  // planta en maceta junto a la ventana (hojas largas que se abren desde la tierra)
  cube(Q,S0,-1.28,-1.02,0,.34,3.62,3.88,[150,78,52]);cube(Q,S0,-1.26,-1.04,.3,.33,3.64,3.86,[52,36,24],{bias:.02});
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2+.4,r=.2+.12*hash(k*3.7),h=.75+.35*hash(k*1.9),bx=-1.15,bz=3.75;
    lineItem(Q,[[bx,.33,bz],[bx+Math.cos(a)*r*.5,.33+h*.62,bz+Math.sin(a)*r*.4],[bx+Math.cos(a)*r,.33+h*.8-.12*hash(k),bz+Math.sin(a)*r*.7]],[52,96,48].map(v=>v*(.8+.4*hash(k*5.1))),.028,{bias:.03})}
  // lámpara del techo (apagada)
  rbox(Q,.1,1.6,0,.34,.34,RHH-.12,RHH-.005,[210,204,186]);lineItem(Q,[[.1,RHH-.12,1.6],[.1,RHH-.18,1.6]],[200,190,170],.06,{bias:.05});
  // manta doblada sobre el brazo del fondo del sofá
  cube(QS,S0,-1.82,-1.22,.64,.72,3.44,3.63,[86,104,132],{bias:.06});cube(QS,S0,-1.82,-1.22,.66,.7,3.42,3.44,[120,60,56],{bias:.07});
  // de día: la luz de la ventana dibuja su rectángulo en el suelo
  if(day>.02)QD.push({p:[[-.5,.008,3.95],[.8,.008,3.95],[.8,.008,2.7],[-.5,.008,2.7]],c:[0,0,0],a:0,bias:-.05,f:(g2,K)=>{const P=[[-.55,.008,3.9],[.75,.008,3.9],[1.15,.008,2.75],[-.1,.008,2.75]].map(p=>K.P(...p));if(P.some(p=>!p))return;
    g2.save();g2.globalCompositeOperation='lighter';g2.filter='blur(6px)';g2.fillStyle=`rgba(255,214,160,${.16*day})`;g2.beginPath();P.forEach((p,i)=>i?g2.lineTo(p[0],p[1]):g2.moveTo(p[0],p[1]));g2.closePath();g2.fill();
    g2.strokeStyle=`rgba(40,30,20,${.25*day})`;g2.lineWidth=6;const a=K.P(.13,.008,3.9),b=K.P(.48,.008,2.75);if(a&&b){g2.beginPath();g2.moveTo(a[0],a[1]);g2.lineTo(b[0],b[1]);g2.stroke()}g2.restore()}});
  // alfombra
  const RG=[[-1.05,.006,1.75],[.85,.006,1.75],[-1.05,.006,3.35],[.85,.006,3.35]];
  QD.push({p:[RG[0],RG[1],RG[3],RG[2]],c:[0,0,0],a:0,f:(g2,K,it)=>texQuad(g2,K,RG,380,320,x=>{x.fillStyle='#6a2c2a';x.fillRect(0,0,380,320);x.strokeStyle='#c8a26a';x.lineWidth=10;x.strokeRect(16,16,348,288);x.lineWidth=4;x.strokeRect(40,40,300,240);x.strokeStyle='rgba(200,160,100,.6)';for(let i=0;i<5;i++){x.beginPath();x.arc(190,160,30+i*22,0,7);x.stroke()}},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})});
  // ---- sofá (de cara a la tele) ----
  const sf=[122,96,68],sfD=sf.map(v=>v*.8);const S=SOFA;
  [[S.x0+.04,S.z0+.05],[S.x1-.06,S.z0+.05],[S.x0+.04,S.z1-.05],[S.x1-.06,S.z1-.05]].forEach(([x,z])=>cube(QS,S0,x-.03,x+.03,0,.12,z-.03,z+.03,[40,30,22],{bias:.05}));
  cube(QS,S0,S.x0,S.x1,.12,.34,S.z0+.02,S.z1-.02,sfD);                                  // base
  for(let k=0;k<2;k++){const za=lerp(S.z0+.23,S.z1-.23,k/2)+.004,zb=lerp(S.z0+.23,S.z1-.23,(k+1)/2)-.004;cube(QS,S0,S.xb,S.x1,.34,S.seat,za,zb,sf,{bias:-.02});   // cojines del asiento
    cube(QS,S0,S.x0,S.xb,.34,S.back,za,zb,sf.map(v=>v*.95),{bias:-.03})}                // respaldo
  cube(QSA,S0,S.x0,S.x1,.12,S.arm,S.z0,S.z0+.23,sf.map(v=>v*1.02),{bias:.04});cube(QS,S0,S.x0,S.x1,.12,S.arm,S.z1-.23,S.z1,sf.map(v=>v*1.02),{bias:.04});  // brazos
  // ---- mesa baja con el mando y un vaso de agua (delante del sofá: la pinta encima del personaje) ----
  const ctc=[96,66,44];cube(QF,S0,CT.x0,CT.x1,CT.y-.04,CT.y,CT.z0,CT.z1,ctc,{bias:.1});[[CT.x0+.04,CT.z0+.04],[CT.x1-.04,CT.z0+.04],[CT.x0+.04,CT.z1-.04],[CT.x1-.04,CT.z1-.04]].forEach(([x,z])=>cube(QF,S0,x-.022,x+.022,0,CT.y-.04,z-.022,z+.022,ctc.map(v=>v*.8),{bias:.1}));
  cube(QF,S0,CT.x0+.05,CT.x1-.05,.08,.1,CT.z0+.05,CT.z1-.05,ctc.map(v=>v*.85),{bias:.1});
  if(o.remote!==false)cube(QF,S0,REM.x-.09,REM.x+.09,CT.y,CT.y+.022,REM.z-.025,REM.z+.025,[22,22,24],{bias:.16});
  QF.push({p:[[.02,CT.y,2.62],[.02,CT.y+.13,2.62],[.08,CT.y+.13,2.62]],c:[0,0,0],a:0,bias:.2,f:(g2,K,it)=>{const a=K.P(.05,CT.y,2.62),b=K.P(.05,CT.y+.12,2.62);if(!a||!b)return;const r=K.F*.035/a[2];
    g2.fillStyle=`rgba(200,220,235,${.25+.25*clamp(it.L||.3)})`;g2.beginPath();g2.ellipse(a[0],a[1],r,r*.3,0,0,7);g2.fill();g2.fillRect(a[0]-r,b[1],2*r,a[1]-b[1]);g2.fillStyle=`rgba(230,240,250,${.35+.3*clamp(it.L||.3)})`;g2.beginPath();g2.ellipse(b[0],b[1],r,r*.3,0,0,7);g2.fill();
    g2.strokeStyle='rgba(255,255,255,.35)';g2.lineWidth=Math.max(1,r*.12);g2.beginPath();g2.moveTo(a[0]-r*.6,b[1]+r*.3);g2.lineTo(a[0]-r*.6,a[1]-r*.2);g2.stroke()}});
  // ---- mueble de la tele, vídeo VHS y tele de tubo ----
  cube(Q,S0,1.5,2.25,0,TVP.y0,2.55,3.45,[70,48,32]);quadW(Q,[[1.5-.005,.06,3.38],[1.5-.005,.48,3.38],[1.5-.005,.48,2.62],[1.5-.005,.06,2.62]],[18,14,12],{bias:.08});
  const VF=[[1.5-.012,.36,3.2],[1.5-.012,.36,2.78],[1.5-.012,.27,3.2],[1.5-.012,.27,2.78]];
  Q.push({p:[VF[0],VF[1],VF[3],VF[2]],c:[0,0,0],a:0,bias:.12,f:(g2,K)=>{texQuad(g2,K,VF,420,90,x=>{x.fillStyle='#202024';x.fillRect(0,0,420,90);x.fillStyle='#0a0a0c';x.fillRect(30,22,180,16);x.fillStyle='#08100f';x.fillRect(250,18,140,50);
      x.font='44px VT';x.textAlign='center';x.fillStyle='#7fe8ff';x.shadowColor='#5fd8ff';x.shadowBlur=10;x.fillText(clockStr(t).replace(' AM',''),320,58);x.shadowBlur=0;x.fillStyle='#555';[50,90,130,170].forEach(a=>x.fillRect(a,55,26,12))},{L:1,fk:0,fc:[0,0,0]});
    const p=K.P(1.49,.315,2.86);if(p)glowAt(g2,p[0],p[1],K.F*.12/p[2],[110,220,255],.35)}});
  // carcasa de la tele (caja girada) y su pantalla
  const tc=[34,34,38];rbox(Q,TVP.x,TVP.z,TVTH,TVP.d,TVP.w,TVP.y0,TVP.y0+TVP.h,tc,{bias:.02});
  const SQ=scrQuad();Q.push({p:[SQ[0],SQ[1],SQ[3],SQ[2]],c:[0,0,0],a:0,bias:.3,f:(g2,K,it)=>{if(o.scr)o.scr(g2,K,SQ,it)}});
  // piloto de encendido (verde = encendida, rojo = en reposo)
  Q.push({p:[tvPt(.2,.05,.006),tvPt(.21,.05,.006),tvPt(.21,.06,.006)],c:[0,0,0],a:0,bias:.32,f:(g2,K)=>{const p=K.P(...tvPt(.2,.055,.006));if(!p)return;const r=Math.max(1.2,K.F*.006/p[2]),on=o.led||'g';
    g2.fillStyle=on==='g'?'#5dff8a':'#ff3a2a';g2.beginPath();g2.arc(p[0],p[1],r,0,7);g2.fill();glowAt(g2,p[0],p[1],r*7,on==='g'?[90,255,140]:[255,60,40],.5)}});
  return {QB,QD,QS,QSA,Q,QF,env}}
const lerpA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
// ================== EL HOMBRE DEL SOFÁ ==================
const MANC={s:1,top:[78,84,100],pants:[70,68,78],shoe:[150,138,124],skin:[200,152,122],hair:'#2a1e16',hood:1,surf:'wood'};
const MX=-1.42,MZ=2.45,MHY=.52;
const remHeld=t=>t>=T_PICK;
const MAN=mkChar(MANC,{x:MX,z:MZ,hy:MHY,f:1,lean:-.1,head:1,tilt:.05,feet:[[-.84,.08],[-.93,.08]],hands:[L0(.32,.62),L0(.26,.6)],item:null,hs:'none',light:0},[
 // línea 2: se hunde en el sofá, con sueño
 {t:LT(2)+.3,dur:1.2,set:{lean:-.16,tilt:.2},snd:[[.1,'cloth']]},
 // línea 5: el pitido cambia; se incorpora y se inclina hacia la tele, con los antebrazos sobre las rodillas
 {t:LT(5)+.25,dur:.8,set:{lean:.34,tilt:-.04,hands:[L0(.5,.6),L0(.46,.58)]},snd:[[.1,'creak'],[.2,'cloth']]},
 {t:LT(7)+.3,dur:.8,set:{lean:.16,hands:[L0(.36,.63),L0(.3,.61)]},snd:[[.2,'cloth']]},
 // línea 8: levanta la mano despacio, con la palma hacia la pantalla
 {t:LT(8)+.15,dur:.9,set:{hands:[L0(.36,1.28),null]},snd:[[.1,'cloth']]},
 {t:LT(9)+1.0,dur:.6,set:{hands:[L0(.36,.66),null],lean:.12}},
 // línea 10: se gira a mirar detrás del sofá; no hay nadie; vuelve a la pantalla
 {t:LT(10)+.02,dur:.42,set:{head:-1,lean:.02,tilt:-.08},snd:[[.05,'creak'],[.1,'cloth']]},
 {t:LT(10)+1.45,dur:.4,set:{head:1,lean:.12,tilt:-.02}},
 // línea 12: se lanza a por el mando de la mesa, lo coge y apunta a la tele
 {t:T_GRAB,dur:.34,set:{x:MX+.14,lean:.86,tilt:.1,hands:[W0(REM.x,CT.y+.035),null]},snd:[[.04,'creak'],[.12,'cloth']]},
 {t:T_PICK,dur:.4,set:{x:MX+.06,lean:.14,tilt:-.02,hands:[L0(.56,1.0),null]},snd:[[.0,'pickup']]},
 {t:LT(12)+1.7,dur:.7,set:{lean:.06,hands:[L0(.4,.7),null]},snd:[[.2,'cloth']]},
 // amanecer: se deja caer contra el respaldo, agotado
 {t:LT(15)+2.6,dur:1.0,set:{x:MX,lean:-.06,tilt:.12,hands:[L0(.36,.64),null]},snd:[[.2,'cloth'],[.3,'creak']]},
 // noche siguiente: dormido en el sofá con el mando en el regazo; la tele le despierta
 {t:LT(17)-.05,dur:.02,set:{x:MX,lean:-.18,tilt:.42,head:1,hands:[L0(.34,.63),L0(.27,.6)]}},
 {t:T_ON+.08,dur:.32,set:{lean:.06,tilt:-.06},snd:[[.02,'creak'],[.06,'cloth']]},
 {t:LT(18)+.6,dur:1.0,set:{lean:.16,tilt:-.02}}]);
// el mando en la mano (en la escena 3D va sobre la mesa hasta que lo coge)
function drawRemote(g,K,st,a=1){const h=st.hands[0].w,p=K.P(h[0],h[1],st.z-.02);if(!p)return;const sc=K.F/p[2];
  const sh=K.P(st.x+Math.sin(st.lean)*.5,st.hy+Math.cos(st.lean)*.47,st.z);const an=sh?Math.atan2(p[1]-sh[1],p[0]-sh[0]):0;
  g.save();g.translate(p[0],p[1]);g.rotate(an);g.fillStyle=`rgba(20,20,22,${a})`;g.fillRect(-sc*.03,-sc*.022,sc*.17,sc*.044);g.fillStyle='rgba(120,30,30,.9)';g.fillRect(sc*.12,-sc*.008,sc*.012,sc*.016);g.restore();
  g.fillStyle=rgbm(MANC.skin,.55);g.beginPath();g.ellipse(p[0]+sc*.01,p[1]+sc*.01,sc*.05,sc*.034,an,0,7);g.fill()}
// ---- articulaciones en 3D (para verle DE FRENTE desde la tele) ----
function manJoints(st){const l=st.lean||0,x=st.x,z=st.z,hip=[x,st.hy,z],sh=[x+Math.sin(l)*.5,st.hy+Math.cos(l)*.5,z];
  const head=[sh[0]+Math.sin(l)*.07+.02,sh[1]+.2-(st.tilt||0)*.035,z];const legs=[0,1].map(j=>{const hp=[(j?-.03:.02),st.hy],an=[st.feet[j][0]-x,st.feet[j][1]];
    const kn=ikJ(hp,an,LNA.th,LNA.sh,(a,b)=>((an[0]-hp[0])*(a[1]-hp[1])-(an[1]-hp[1])*(a[0]-hp[0]))>0?a:b);const s=j?1:-1;
    return {hp:[x+hp[0],hp[1]+.02,z+s*.1],kn:[x+kn[0],kn[1]+.02,z+s*.115],an:[x+an[0],an[1],z+s*.12]}});
  const arms=[0,1].map(j=>{const s=j?1:-1,spL=[sh[0]-x+(j?-.04:.02),sh[1]-.05],w=st.hands[j].w,wr=[w[0]-x,w[1]];const el=ikJ(spL,wr,LNA.ua,LNA.fa,(a,b)=>a[0]<b[0]?a:b);
    const up=w[1]>sh[1]-.2;return {sp:[x+spL[0],spL[1],z+s*.18],el:[x+el[0],el[1],z+s*(up?.26:.225)],wr:[w[0],w[1],z+s*(up?.24:.17)],up}});
  return {hip,sh,head,legs,arms}}
// cápsula (miembro redondeado) entre dos puntos de pantalla
function capsule(g,a,b,ra,rb){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1e-3,nx=-dy/L,ny=dx/L,an=Math.atan2(ny,nx);
  g.beginPath();g.moveTo(a[0]+nx*ra,a[1]+ny*ra);g.lineTo(b[0]+nx*rb,b[1]+ny*rb);g.arc(b[0],b[1],rb,an,an+Math.PI,true);g.lineTo(a[0]-nx*ra,a[1]-ny*ra);g.arc(a[0],a[1],ra,an+Math.PI,an,true);g.closePath();g.fill()}
// miembro con volumen: sombra en los bordes y luz en el centro (la luz viene de la propia tele, de frente)
function limb3(g,K,a3,b3,wa,wb,col,lt){const a=K.P(...a3),b=K.P(...b3);if(!a||!b)return;const sa=K.F/a[2],sb=K.F/b[2];
  g.fillStyle=rgbm(col,.5*lt);capsule(g,a,b,wa*sa/2,wb*sb/2);g.fillStyle=rgbm(col,.82*lt);capsule(g,a,b,wa*sa*.34,wb*sb*.34);g.fillStyle=rgbm(col,1.02*lt);capsule(g,[a[0]-sa*.004,a[1]],[b[0]-sb*.004,b[1]],wa*sa*.16,wb*sb*.16)}
function manFront(g,K,st,o={}){const J=manJoints(st),P=p=>K.P(p[0],p[1],p[2]),lt=o.lit??1,c=MANC;const ps=P(J.sh);if(!ps)return;const sc=K.F/ps[2];
  const S=(dz,y,dx=0)=>P([J.sh[0]+dx,y,J.sh[2]+dz]),Hp=(dz,y,dx=0)=>P([J.hip[0]+.03+dx,y,J.hip[2]+dz]),sy=J.sh[1],hy=J.hip[1];
  // piernas: muslos de frente (casi en escorzo), espinillas hasta el suelo y zapatillas
  J.legs.forEach(l=>{limb3(g,K,l.hp,l.kn,.17,.14,c.pants,lt*.95);limb3(g,K,l.kn,l.an,.13,.1,c.pants,lt*.85);
    const a=P([l.an[0]+.07,l.an[1]-.02,l.an[2]]);if(a){const s2=K.F/a[2];g.fillStyle=rgbm(c.shoe,.7*lt);g.beginPath();g.ellipse(a[0],a[1],s2*.055,s2*.04,0,0,7);g.fill();g.fillStyle=rgbm(c.shoe,1*lt);g.beginPath();g.ellipse(a[0],a[1]-s2*.008,s2*.04,s2*.022,0,0,7);g.fill();g.fillStyle=rgbm([40,40,40],lt);g.fillRect(a[0]-s2*.055,a[1]+s2*.028,s2*.11,s2*.012)}});
  // capucha recogida detrás del cuello
  const hc=S(0,sy+.035,-.05);if(hc){g.fillStyle=rgbm(c.top,.38*lt);g.beginPath();g.ellipse(hc[0],hc[1],sc*.14,sc*.06,0,0,7);g.fill()}
  // sudadera: hombros redondeados, costados y cintura elástica
  const nL=S(-.07,sy+.03),nR=S(.07,sy+.03),sL=S(-.2,sy-.02),sR=S(.2,sy-.02),cL=S(-.18,sy+.035),cR=S(.18,sy+.035),aL=S(-.2,sy-.22),aR=S(.2,sy-.22),eL=S(-.222,sy-.1),eR=S(.222,sy-.1),wL=Hp(-.165,hy+.06),wR=Hp(.165,hy+.06),bm=Hp(0,hy+.03),nd=S(0,sy-.01,.03);
  if([nL,nR,sL,sR,cL,cR,aL,aR,eL,eR,wL,wR,bm,nd].every(Boolean)){const gr=g.createLinearGradient(sL[0],0,sR[0],0);gr.addColorStop(0,rgbm(c.top,.5*lt));gr.addColorStop(.3,rgbm(c.top,.9*lt));gr.addColorStop(.5,rgbm(c.top,1.05*lt));gr.addColorStop(.7,rgbm(c.top,.9*lt));gr.addColorStop(1,rgbm(c.top,.5*lt));g.fillStyle=gr;
    g.beginPath();g.moveTo(nL[0],nL[1]);g.quadraticCurveTo(cL[0],cL[1],sL[0],sL[1]);g.quadraticCurveTo(eL[0],eL[1],aL[0],aL[1]);g.lineTo(wL[0],wL[1]);g.quadraticCurveTo(bm[0],bm[1],wR[0],wR[1]);g.lineTo(aR[0],aR[1]);g.quadraticCurveTo(eR[0],eR[1],sR[0],sR[1]);g.quadraticCurveTo(cR[0],cR[1],nR[0],nR[1]);g.quadraticCurveTo(nd[0],nd[1],nL[0],nL[1]);g.fill();
    // costuras: cremallera, cordones, bolsillo canguro y elástico de abajo
    g.strokeStyle=rgbm(c.top,.42*lt);g.lineWidth=Math.max(1,sc*.007);const z1=S(0,sy-.01,.04),z2=Hp(0,hy+.07,.03);if(z1&&z2){g.beginPath();g.moveTo(z1[0],z1[1]);g.lineTo(z2[0],z2[1]);g.stroke()}
    [-1,1].forEach(q=>{const d1=S(q*.035,sy-.01,.05),d2=S(q*.045,sy-.17,.06);if(d1&&d2){g.strokeStyle=rgbm([220,220,220],.5*lt);g.beginPath();g.moveTo(d1[0],d1[1]);g.lineTo(d2[0],d2[1]);g.stroke()}});
    const p1=Hp(-.12,hy+.2,.04),p2=Hp(.12,hy+.2,.04),p3=Hp(.14,hy+.08,.04),p4=Hp(-.14,hy+.08,.04);if(p1&&p2&&p3&&p4){g.strokeStyle=rgbm(c.top,.4*lt);g.beginPath();g.moveTo(p4[0],p4[1]);g.lineTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1]);g.lineTo(p3[0],p3[1]);g.stroke()}
    g.fillStyle=rgbm(c.top,.55*lt);g.beginPath();g.moveTo(wL[0],wL[1]);g.quadraticCurveTo(bm[0],bm[1],wR[0],wR[1]);const wR2=Hp(.165,hy+.1),wL2=Hp(-.165,hy+.1),bm2=Hp(0,hy+.07);if(wR2&&wL2&&bm2){g.lineTo(wR2[0],wR2[1]);g.quadraticCurveTo(bm2[0],bm2[1],wL2[0],wL2[1])}g.closePath();g.fill()}
  // brazos: hombro, codo, muñeca (con el puño de la manga) y la mano
  J.arms.forEach((a,j)=>{const k=j?.88:1;limb3(g,K,a.sp,a.el,.105,.09,c.top,lt*k);limb3(g,K,a.el,a.wr,.088,.072,c.top,lt*k);
    const h=P(a.wr);if(!h)return;const s2=K.F/h[2];g.fillStyle=rgbm(c.top,.4*lt);g.beginPath();g.ellipse(h[0],h[1]-(a.up?s2*.0:s2*.012),s2*.038,s2*.02,0,0,7);g.fill();
    if(j===0&&o.remote){g.fillStyle='#141416';g.fillRect(h[0]-s2*.018,h[1]-s2*.02,s2*.036,s2*.11);g.fillStyle='rgba(160,40,40,.9)';g.fillRect(h[0]-s2*.006,h[1]+s2*.075,s2*.012,s2*.01)}
    const sk=(m)=>rgbm(c.skin,m*lt*k);
    if(a.up&&!(j===0&&o.remote)){// palma abierta hacia la pantalla
      g.fillStyle=sk(.85);g.beginPath();g.ellipse(h[0],h[1]-s2*.05,s2*.042,s2*.05,0,0,7);g.fill();g.fillStyle=sk(1);g.beginPath();g.ellipse(h[0],h[1]-s2*.055,s2*.03,s2*.035,0,0,7);g.fill();
      g.strokeStyle=sk(.92);g.lineCap='round';g.lineWidth=s2*.019;for(let f=0;f<4;f++){const fx=h[0]+(f-1.5)*s2*.02;g.beginPath();g.moveTo(fx,h[1]-s2*.085);g.lineTo(fx+(f-1.5)*s2*.006,h[1]-s2*(.15-Math.abs(f-1.5)*.012));g.stroke()}
      const q=j?1:-1;g.beginPath();g.moveTo(h[0]-q*s2*.035,h[1]-s2*.04);g.lineTo(h[0]-q*s2*.065,h[1]-s2*.085);g.stroke()}
    else{g.fillStyle=sk(.8);g.beginPath();g.ellipse(h[0],h[1]+s2*.02,s2*.042,s2*.036,0,0,7);g.fill();g.fillStyle=sk(.95);g.beginPath();g.ellipse(h[0],h[1]+s2*.012,s2*.03,s2*.024,0,0,7);g.fill();
      g.strokeStyle=sk(.6);g.lineWidth=Math.max(1,s2*.005);for(let f=0;f<3;f++){const fx=h[0]+(f-1)*s2*.018;g.beginPath();g.moveTo(fx,h[1]+s2*.035);g.lineTo(fx,h[1]+s2*.055);g.stroke()}}});
  // cuello y cabeza; la cara se va de lado al girarse (head = coseno del giro)
  const nb=P([J.sh[0]+.01,J.sh[1]+.01,J.sh[2]]),ch=P([J.head[0],J.head[1]-.08,J.head[2]]),hd=P(J.head);if(!nb||!hd||!ch)return;const r=K.F/hd[2]*.1;
  g.fillStyle=rgbm(c.skin,.5*lt);capsule(g,nb,ch,sc*.05,r*.45);g.fillStyle=rgbm(c.skin,.68*lt);capsule(g,nb,ch,sc*.03,r*.3);
  const ht=clamp(st.head??1,-1,1),ang=Math.acos(ht),sx=Math.sin(ang)*r*.62,fv=Math.cos(ang);
  g.fillStyle=rgbm(c.skin,.62*lt);[-1,1].forEach(s=>{const ex=hd[0]+s*r*.8*Math.max(.25,Math.abs(fv))-sx*.5;g.beginPath();g.ellipse(ex,hd[1]+r*.02,r*.12,r*.2,0,0,7);g.fill()});
  const hg=g.createRadialGradient(hd[0]-sx*.4,hd[1]-r*.15,r*.15,hd[0],hd[1],r*1.1);hg.addColorStop(0,rgbm(c.skin,1.08*lt));hg.addColorStop(.7,rgbm(c.skin,.88*lt));hg.addColorStop(1,rgbm(c.skin,.6*lt));g.fillStyle=hg;
  g.beginPath();g.moveTo(hd[0]-r*.8,hd[1]-r*.2);g.quadraticCurveTo(hd[0]-r*.82,hd[1]+r*.55,hd[0]-sx*.3,hd[1]+r*1.0);g.quadraticCurveTo(hd[0]+r*.82,hd[1]+r*.55,hd[0]+r*.8,hd[1]-r*.2);g.quadraticCurveTo(hd[0]+r*.8,hd[1]-r*1.0,hd[0],hd[1]-r*1.0);g.quadraticCurveTo(hd[0]-r*.8,hd[1]-r*1.0,hd[0]-r*.8,hd[1]-r*.2);g.fill();
  if(fv>0){const fx=hd[0]-sx,ey=hd[1]-r*.04;g.save();g.globalAlpha=clamp(fv*1.6);const sc2=!!o.scared;
    [-1,1].forEach(s=>{const ex=fx+s*r*.33*fv;if(sc2){g.fillStyle=`rgba(225,222,212,${.85*lt})`;g.beginPath();g.ellipse(ex,ey,r*.11*fv+.5,r*.075,0,0,7);g.fill()}
      g.fillStyle='#1a120e';g.beginPath();g.ellipse(ex,ey,r*.07*fv+.5,r*(st.blink?.012:.055),0,0,7);g.fill();
      g.strokeStyle='#2a1a12';g.lineWidth=r*.06;g.lineCap='round';g.beginPath();g.moveTo(ex-s*r*.13*fv,ey-r*(sc2?.24:.18));g.lineTo(ex+s*r*.13*fv,ey-r*(sc2?.2:.2));g.stroke()});
    g.strokeStyle=rgbm(c.skin,.55*lt);g.lineWidth=r*.045;g.beginPath();g.moveTo(fx+r*.03,ey+r*.05);g.quadraticCurveTo(fx+r*.1,ey+r*.28,fx-r*.02,ey+r*.34);g.stroke();
    g.fillStyle=rgbm(c.skin,.45*lt);[-1,1].forEach(s=>{g.beginPath();g.ellipse(fx+s*r*.06*fv,ey+r*.36,r*.03,r*.018,0,0,7);g.fill()});
    g.strokeStyle='rgba(110,50,42,.9)';g.lineWidth=r*.055;g.beginPath();if(sc2){g.fillStyle='rgba(50,20,18,.9)';g.ellipse(fx,ey+r*.58,r*.09*fv+.5,r*.065,0,0,7);g.fill()}else{g.moveTo(fx-r*.16*fv,ey+r*.57);g.quadraticCurveTo(fx,ey+r*.6,fx+r*.16*fv,ey+r*.57);g.stroke()}g.restore()}
  // pelo corto: flequillo de frente; si se gira, se le ve la nuca
  g.fillStyle=c.hair;g.beginPath();g.moveTo(hd[0]-r*.84,hd[1]-r*.12);g.quadraticCurveTo(hd[0]-r*.9,hd[1]-r*1.1,hd[0]+sx*.2,hd[1]-r*1.08);g.quadraticCurveTo(hd[0]+r*.9,hd[1]-r*1.1,hd[0]+r*.84,hd[1]-r*.12);
  g.quadraticCurveTo(hd[0]+r*.7,hd[1]-r*.5,hd[0]+r*.3-sx,hd[1]-r*.5);g.quadraticCurveTo(hd[0]-sx,hd[1]-r*.62,hd[0]-r*.35-sx,hd[1]-r*.48);g.quadraticCurveTo(hd[0]-r*.72,hd[1]-r*.45,hd[0]-r*.84,hd[1]-r*.12);g.fill();
  if(fv<.25){g.save();g.globalAlpha=clamp((.25-fv)/.5);g.beginPath();g.ellipse(hd[0]+sx*.2,hd[1]-r*.1,r*.82,r*.95,0,0,7);g.fill();g.restore()}}

// ================== LA FIGURA ==================
// poses en 3D vistas desde la tele: de pie detrás del sofá · inclinada sobre él · con la cara junto a la suya
const FP={
  stand:{head:[-2.12,2.04,2.45],sh:[-2.13,1.75,2.45],hip:[-2.14,1.12,2.45],el:[[-2.12,1.42,2.17],[-2.12,1.42,2.73]],hd:[[-2.1,1.02,2.14],[-2.1,1.02,2.76]],tilt:0},
  lean:{head:[-1.68,1.56,2.45],sh:[-1.94,1.6,2.45],hip:[-2.14,1.08,2.45],el:[[-1.98,1.32,2.05],[-1.98,1.32,2.85]],hd:[[-1.8,1.0,2.06],[-1.8,1.0,2.84]],tilt:.12},
  face:{head:[-1.5,1.25,2.69],sh:[-1.92,1.44,2.6],hip:[-2.14,1.05,2.55],el:[[-1.95,1.2,2.2],[-1.9,1.2,2.95]],hd:[[-1.72,.99,2.12],[-1.62,1.08,2.9]],tilt:-.08}};
function figPose(t){const mix=(a,b,k)=>{const o={};for(const q in a){o[q]=Array.isArray(a[q][0])?a[q].map((v,i)=>v.map((x,j)=>lerp(x,b[q][i][j],k))):Array.isArray(a[q])?a[q].map((x,j)=>lerp(x,b[q][j],k)):lerp(a[q],b[q],k)}return o};
  if(t<LT(11))return FP.stand;if(t<LT(14)+.05)return mix(FP.lean,FP.face,.12*clamp((t-LT(11))/(LT(13)-LT(11))));return FP.face}
const figVisTV=t=>t>=T_FIG&&t<T_OFF;            // en la imagen de la tele
const figVisRef=t=>t>=T_OFF+.3&&t<LT(15);        // en el reflejo del cristal (hasta que entra la luz)
const figRefA=t=>t<LT(14)+.05?.38*clamp((t-T_OFF-.3)/1.2):1;
const FSKIN=[214,212,204],FSUIT=[30,30,34];
// la cara: alargada, calva, cuencas hundidas, mejillas chupadas y una boca demasiado ancha que apenas sonríe
function figHead(g,r,lt,o={}){const sk=m=>rgbm(FSKIN,m*lt);
  const fg=g.createRadialGradient(-r*.15,-r*.35,r*.1,0,0,r*1.35);fg.addColorStop(0,sk(1.05));fg.addColorStop(.65,sk(.86));fg.addColorStop(1,sk(.55));g.fillStyle=fg;
  g.beginPath();g.moveTo(0,-r*1.28);g.bezierCurveTo(r*.78,-r*1.28,r*.8,-r*.2,r*.62,r*.5);g.bezierCurveTo(r*.48,r*1.05,r*.2,r*1.28,0,r*1.3);g.bezierCurveTo(-r*.2,r*1.28,-r*.48,r*1.05,-r*.62,r*.5);g.bezierCurveTo(-r*.8,-r*.2,-r*.78,-r*1.28,0,-r*1.28);g.fill();
  const sh=(x,y,rx,ry,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
  sh(0,-r*1.0,r*.55,r*.3,.22);[-1,1].forEach(q=>{sh(q*r*.42,r*.38,r*.2,r*.32,.38);sh(q*r*.28,-r*.12,r*.27,r*.22,.95);sh(q*r*.28,-r*.12,r*.15,r*.11,1)});
  [-1,1].forEach(q=>{g.fillStyle=`rgba(230,235,228,${.8*(o.shine??1)})`;g.beginPath();g.arc(q*r*.27,-r*.1,Math.max(.7,r*.028),0,7);g.fill()});
  g.strokeStyle=sk(.62);g.lineWidth=Math.max(1,r*.035);g.beginPath();g.moveTo(-r*.03,-r*.02);g.lineTo(-r*.05,r*.3);g.stroke();g.fillStyle='rgba(20,14,14,.75)';[-1,1].forEach(q=>{g.beginPath();g.ellipse(q*r*.06,r*.36,r*.03,r*.016,0,0,7);g.fill()});
  g.strokeStyle='rgba(28,14,14,.92)';g.lineWidth=Math.max(1,r*.045);g.lineCap='round';g.beginPath();g.moveTo(-r*.56,r*.6);g.bezierCurveTo(-r*.25,r*.72,r*.25,r*.72,r*.56,r*.6);g.stroke();
  g.lineWidth=Math.max(.8,r*.025);g.strokeStyle='rgba(40,24,22,.6)';[-1,1].forEach(q=>{g.beginPath();g.moveTo(q*r*.56,r*.6);g.quadraticCurveTo(q*r*.64,r*.54,q*r*.66,r*.44);g.stroke()});
  g.strokeStyle=sk(.7);g.lineWidth=Math.max(.8,r*.03);g.beginPath();g.moveTo(-r*.3,r*.8);g.quadraticCurveTo(0,r*.86,r*.3,r*.8);g.stroke()}
function figFront(g,K,F,o={}){const P=p=>K.P(p[0],p[1],p[2]),lt=o.lit??1,a=o.a??1;const ph=P(F.head);if(!ph)return;const r=K.F/ph[2]*.1;g.save();g.globalAlpha=a;
  const s=F.sh,hp=F.hip,dz=.25;
  // piernas hasta el suelo (el respaldo del sofá, que se pinta después, tapa lo que queda por debajo)
  [-1,1].forEach(q=>limb3(g,K,[hp[0],hp[1]-.04,hp[2]+q*.1],[hp[0]-.04,.06,hp[2]+q*.13],.15,.11,FSUIT,lt));
  // brazos larguísimos (detrás del cuerpo en el arranque)
  [0,1].forEach(j=>{const q=j?1:-1;limb3(g,K,[s[0],s[1]-.05,s[2]+q*(dz-.03)],F.el[j],.1,.085,FSUIT,lt*1.1);limb3(g,K,F.el[j],F.hd[j],.085,.065,FSUIT,lt*1.1)});
  // chaqueta con hombreras rectas; solapas, camisa y corbata estrecha
  const sp=(dzz,y,dx=0)=>P([s[0]+dx,y,s[2]+dzz]),hpp=(dzz,y)=>P([hp[0],y,hp[2]+dzz]);
  const T=[sp(-.07,s[1]+.04),sp(-dz,s[1]+.01),sp(-dz+.01,s[1]-.12),hpp(-.16,hp[1]-.02),hpp(.16,hp[1]-.02),sp(dz-.01,s[1]-.12),sp(dz,s[1]+.01),sp(.07,s[1]+.04)];
  if(T.every(Boolean)){const gr=g.createLinearGradient(T[1][0],0,T[6][0],0);gr.addColorStop(0,rgbm(FSUIT,.6*lt));gr.addColorStop(.5,rgbm(FSUIT,1.25*lt));gr.addColorStop(1,rgbm(FSUIT,.6*lt));g.fillStyle=gr;g.beginPath();T.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
    const v0=sp(0,s[1]+.03,.03),vl=sp(-.06,s[1]+.04,.03),vr=sp(.06,s[1]+.04,.03),vb=sp(0,s[1]-.3,.05);if(v0&&vl&&vr&&vb){g.fillStyle=rgbm([200,200,194],.85*lt);g.beginPath();g.moveTo(vl[0],vl[1]);g.lineTo(vr[0],vr[1]);g.lineTo(vb[0],vb[1]);g.closePath();g.fill();
      const tb=sp(0,s[1]-.27,.05);g.strokeStyle='#08080a';g.lineWidth=Math.max(1,K.F/v0[2]*.025);g.beginPath();g.moveTo(v0[0],v0[1]+K.F/v0[2]*.015);g.lineTo(tb[0],tb[1]);g.stroke();
      g.strokeStyle=rgbm(FSUIT,.45*lt);g.lineWidth=Math.max(1,K.F/v0[2]*.012);[vl,vr].forEach(q=>{g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(vb[0],vb[1]);g.stroke()})}}
  // manos pálidas de dedos muy largos
  [0,1].forEach(j=>{const hd=P(F.hd[j]);if(!hd)return;const s2=K.F/hd[2];g.fillStyle=rgbm(FSKIN,.88*lt);g.beginPath();g.ellipse(hd[0],hd[1]+s2*.015,s2*.032,s2*.04,0,0,7);g.fill();g.strokeStyle=rgbm(FSKIN,.82*lt);g.lineCap='round';g.lineWidth=Math.max(1,s2*.011);
    for(let f=0;f<4;f++){g.beginPath();g.moveTo(hd[0]+(f-1.5)*s2*.016,hd[1]+s2*.045);g.quadraticCurveTo(hd[0]+(f-1.5)*s2*.022,hd[1]+s2*.12,hd[0]+(f-1.5)*s2*.019,hd[1]+s2*.18);g.stroke()}});
  // cuello largo y la cabeza
  const nb=sp(0,s[1]+.02,.01);if(nb){g.fillStyle=rgbm(FSKIN,.55*lt);capsule(g,nb,ph,K.F/nb[2]*.04,r*.32)}
  g.save();g.translate(ph[0],ph[1]);g.rotate(F.tilt||0);figHead(g,r*.82,lt,o);g.restore();g.restore()}
// la figura de perfil (solo al final, ya en el salón): de pie detrás del sofá, doblada sobre él
const FIGC={s:1.28,top:FSUIT,pants:FSUIT,shoe:[12,12,12],skin:FSKIN,hair:'rgba(0,0,0,0)',headK:.9,surf:'wood',noFace:1};
// de pie, altísima, detrás del respaldo: las manos apoyadas en el sofá a los lados de él y la cabeza agachada mirándole
const FIG=mkChar(FIGC,{x:-2.24,z:2.62,hy:1.15,f:1,lean:.2,head:1,tilt:.9,feet:[[-2.2,.1],[-2.33,.1]],hands:[W0(-1.86,1.0),W0(-1.92,1.01)],item:null,hs:'none',light:0},[
 {t:LT(19)+.3,dur:3.6,set:{lean:.36,tilt:1.15,hy:1.13},ease:'lin'}]);
const figVisRoom=t=>t>=LT(19)-.02;
function figProfileFace(g,K,st){const hw=headW(st,FIGC),p=K.P(hw[0],hw[1]-(st.tilt||0)*.03*FIGC.s,st.z);if(!p)return;const r=K.F/p[2]*.1*FIGC.s*.9,sk=m=>rgbm(FSKIN,m*.55);
  g.save();g.translate(p[0],p[1]);g.rotate((st.tilt||0)*.35);
  const sh=(x,y,rx,ry,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
  sh(r*.55,-r*.12,r*.24,r*.18,.95);sh(r*.4,r*.4,r*.25,r*.3,.35);g.fillStyle='rgba(230,235,228,.75)';g.beginPath();g.arc(r*.62,-r*.1,Math.max(.7,r*.03),0,7);g.fill();
  g.strokeStyle='rgba(28,14,14,.9)';g.lineWidth=Math.max(1,r*.05);g.lineCap='round';g.beginPath();g.moveTo(r*.32,r*.55);g.quadraticCurveTo(r*.7,r*.62,r*.95,r*.42);g.stroke();g.restore()}
// ================== LA IMAGEN DE LA TELE ==================
const TVW=1080,TVH=810,CROPY=VPH-TVH/2;
const [TVC,tvx]=OFF(TVW,TVH),[CARD,cdx]=OFF(TVW,TVH),[RC,rcx]=OFF(W,H),[CB,cbx]=OFF(W,H),[LASTC,lcx]=OFF(TVW,TVH);
// ruido analógico precalculado (cuatro cuadros, semilla fija: todos los procesos de render dan lo mismo)
const NZF=[0,1,2,3].map(i=>{const [c,x]=OFF(540,405),d=x.createImageData(540,405);let sd=1234+i*7777;
  for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// ---- la carta de ajuste: genérica (sin logotipos ni cadenas reales) ----
let cardOK=0;
function buildCard(){const x=cdx;x.save();x.scale(TVW/800,TVH/600);const cx=400,cy=300,R=252,Wt='#ececec',Bk='#121212';
  x.fillStyle='#7b7b7b';x.fillRect(0,0,800,600);
  x.strokeStyle=Wt;x.lineWidth=2.5;
  for(let k=-8;k<=8;k++){x.beginPath();x.moveTo(cx+k*50,0);x.lineTo(cx+k*50,600);x.stroke()}
  for(let k=-6;k<=6;k++){x.beginPath();x.moveTo(0,cy+k*50);x.lineTo(800,cy+k*50);x.stroke()}
  for(let k=0;k<12;k++){x.fillStyle=k%2?Wt:Bk;x.fillRect(0,k*50,25,50);x.fillRect(775,k*50,25,50)}
  for(let k=0;k<16;k++){x.fillStyle=k%2?Bk:Wt;x.fillRect(k*50,0,50,25);x.fillRect(k*50,575,50,25)}
  [[75,125,'#cdbd22'],[675,125,'#22b4c4'],[75,425,'#c23c2c'],[675,425,'#3040b2']].forEach(([X,Y,c])=>{x.fillStyle=c;x.fillRect(X,Y,50,50)});
  x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();
  x.fillStyle='#7b7b7b';x.fillRect(0,0,800,600);
  x.fillStyle=Wt;x.fillRect(0,40,800,70);x.fillStyle=Bk;for(let k=-6;k<6;k+=2)x.fillRect(cx+k*42,58,42,52);                     // almenas
  ['#d4cc22','#22c4cc','#22b444','#c032c0','#cc3222','#2a36c4'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(148+i*84,110,84,66)}); // barras de color
  x.fillStyle=Bk;x.fillRect(0,176,800,64);[14,10,7,5,3.5,2.5].forEach((w,i)=>{const x0=148+i*84;x.fillStyle=Wt;for(let X=x0;X<x0+84;X+=2*w)x.fillRect(X,180,w,56)}); // rejillas de frecuencia
  x.fillStyle='#7b7b7b';x.fillRect(0,240,800,120);
  for(let i=0;i<6;i++){const v=18+i*46;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(148+i*84,360,84,58)}                         // escalera de grises
  x.fillStyle=Wt;x.fillRect(0,418,800,66);x.fillStyle=Bk;x.fillRect(236,424,328,54);                                          // caja de identificación
  x.font='44px VT';x.textAlign='center';x.textBaseline='middle';x.fillStyle=Wt;x.fillText('FIN DE EMISIÓN',400,453);
  x.fillStyle='#b8a422';x.fillRect(0,484,400,80);x.fillStyle='#bc3a26';x.fillRect(400,484,400,80);
  x.fillStyle=Bk;for(let k=-5;k<5;k+=2)x.fillRect(cx+k*42,500,42,64);
  x.restore();
  x.strokeStyle=Wt;x.lineWidth=2.5;x.beginPath();x.moveTo(cx-R+4,cy);x.lineTo(cx+R-4,cy);x.moveTo(cx,240);x.lineTo(cx,360);x.stroke();
  for(let k=-10;k<=10;k++){if(!k)continue;x.beginPath();x.moveTo(cx+k*22,cy-6);x.lineTo(cx+k*22,cy+6);x.stroke()}
  x.lineWidth=4;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.restore();cardOK=document.fonts.check("44px VT")?1:0;if(!cardOK)document.fonts.load("44px VT")}
// la silueta del círculo: altísima, de traje, brazos que le cuelgan hasta media pierna
function sil(x,cx,by,h,a,t,o={}){if(a<=0||h<2)return;const u=h/8,top=by-h,br=1+Math.sin(t*1.7)*.01;x.save();x.globalAlpha=a;x.fillStyle='#0a0a0b';
  x.translate(cx,by);x.scale(1+Math.sin(t*1.7+1)*.006,br);x.translate(-cx,-by);x.filter=`blur(${Math.max(.6,h*.006).toFixed(1)}px)`;
  x.beginPath();x.ellipse(cx,top+u*.55,u*.4,u*.56,0,0,7);x.fill();
  x.fillRect(cx-u*.13,top+u*1.0,u*.26,u*.55);
  x.beginPath();x.moveTo(cx-u*.95,top+u*1.58);x.quadraticCurveTo(cx,top+u*1.28,cx+u*.95,top+u*1.58);x.lineTo(cx+u*.68,top+u*4.1);x.lineTo(cx-u*.68,top+u*4.1);x.closePath();x.fill();
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(cx+s*u*.95,top+u*1.6);x.quadraticCurveTo(cx+s*u*1.16,top+u*3.2,cx+s*u*1.02,top+u*4.95);x.lineTo(cx+s*u*.8,top+u*4.95);x.quadraticCurveTo(cx+s*u*.9,top+u*3.2,cx+s*u*.72,top+u*1.95);x.closePath();x.fill();
    x.beginPath();x.ellipse(cx+s*u*.92,top+u*5.2,u*.12,u*.3,0,0,7);x.fill();
    x.fillRect(s<0?cx-u*.5:cx+u*.08,top+u*4.0,u*.42,h-u*4.0)});
  x.filter='none';
  if(o.eyes){x.globalAlpha=a*o.eyes;x.fillStyle='rgba(235,240,235,.9)';[-1,1].forEach(s=>{x.beginPath();x.arc(cx+s*u*.15,top+u*.5,Math.max(.8,u*.045),0,7);x.fill()})}
  x.restore()}
const silH=n=>n===1?66:n===2?205:0;
// ---- la cámara de la tele: desde el centro de la pantalla, mirando al sofá ----
const TVCAM=(()=>{const p=tvPt(0,SCY,.03);return {x:p[0],y:p[1],z:p[2],yaw:Math.atan2(TVN[0],TVN[2]),pitch:.1,F:760}})();
const feedPt=(x,y,z)=>{const p=cam3(TVCAM).P(x,y,z);return p?[p[0],p[1]-CROPY]:[TVW/2,TVH/2]};
function aimCam(base,P,F){const dx=P[0]-base.x,dy=P[1]-base.y,dz=P[2]-base.z;return Object.assign({},base,{yaw:Math.atan2(dx,dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),F})}
function manState(t){const st=charState(MAN,t,{breath:1});st.scared=(t>T_FIG+.5&&t<LT(15)+2.4)||t>T_ON+.05;if(t>=LT(17)-.05&&t<T_ON+.05)st.blink=true;return st}
// el salón visto desde la tele (también es lo que refleja el cristal cuando está apagada)
function tvCamRender(t,o={}){const x=rcx;x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,W,H);
  const K=cam3(o.cam||TVCAM),r=roomWorld(t,{tvL:o.tvL??.6,day:o.day,remote:!remHeld(t),vcr:true});
  if(o.amb)r.env.amb+=o.amb;
  drawWorld(x,K,r.QB,r.env);drawWorld(x,K,r.QD,r.env);drawWorld(x,K,r.Q,r.env);
  const L3=p=>clamp(lightAt(r.env,p[0],p[1],p[2])*(o.litK||2.0),.07,1.15);
  if(o.fig){const F=o.fig;figFront(x,K,F,{lit:L3(F.head),a:o.figA??1,shine:o.shine??1})}
  drawWorld(x,K,r.QS,r.env);drawWorld(x,K,r.QSA,r.env);
  const st=manState(t),J=manJoints(st);manFront(x,K,st,{lit:L3(J.head),remote:remHeld(t),scared:st.scared});
  drawWorld(x,K,r.QF,r.env);return K}
// ---- luz y piloto de la tele ----
function tvLight(t){const s=tvState(t),fl=1+.04*Math.sin(t*13)+.03*Math.sin(t*31);
  if(s==='card')return .9*fl;if(s==='snow')return .7*(1+.15*Math.sin(t*47));if(s==='room')return .55*fl;
  if(s==='off'){const k=t-T_OFF;return k<.09?.55+.5*k/.09:Math.max(0,.3*Math.exp(-(k-.09)*7))}
  if(s==='on'){const k=t-T_ON;return k<.12?.6*k/.12:.9*fl}return 0}
const ledOf=t=>{const s=tvState(t);return s==='off'||s==='glass'?'r':'g'};
// ---- efectos analógicos sobre la imagen ----
function analog(x,t,a=1){const fi=Math.floor(t*30);x.save();
  x.globalAlpha=.07*a;x.globalCompositeOperation='overlay';x.drawImage(NZF[fi%4],(hash(fi)*80)|0,(hash(fi+.5)*60)|0,540,405,-40,-30,TVW+80,TVH+60);x.globalCompositeOperation='source-over';
  for(let i=0;i<3;i++){const y=(hash(fi*3+i)*TVH)|0,h=4+(hash(fi*7+i)*20)|0,dx=(hash(fi*5+i)-.5)*16*a;if(hash(fi*11+i)<.55)x.drawImage(TVC,0,y,TVW,h,dx,y,TVW,h)}
  const ty=((t*90)%(TVH+120))-60;const tg=x.createLinearGradient(0,ty-14,0,ty+14);tg.addColorStop(0,'rgba(255,255,255,0)');tg.addColorStop(.5,`rgba(255,255,255,${.06*a})`);tg.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=1;x.fillStyle=tg;x.fillRect(0,ty-14,TVW,28);
  x.restore()}
function snow(x,t,a=1){const fi=Math.floor(t*30);x.save();x.globalAlpha=a;x.drawImage(NZF[fi%4],(hash(fi)*60)|0,(hash(fi+.3)*40)|0,480,360,0,0,TVW,TVH);x.globalAlpha=a*.35;x.drawImage(NZF[(fi+2)%4],0,0,270,203,0,0,TVW,TVH);x.restore()}
function cardFrame(x,t,n){if(!cardOK)buildCard();x.drawImage(CARD,0,0);const h=silH(n)*TVH/600;
  if(h>0)sil(x,TVW/2+Math.sin(t*.7)*1.5,TVH/2+h*.5,h,.93,t,{eyes:n===2?.8*(.6+.4*Math.sin(t*2.1)):0})}
// el salón tal y como sale en la tele: encuadre de la cámara de la tele, tono azulado y la figura cuando toca
function roomFeed(x,t,tt){const vis=figVisTV(tt);tvCamRender(tt,{tvL:.6,fig:vis?figPose(tt):null,figA:vis?clamp((tt-T_FIG)/.08):0});
  x.save();x.filter='saturate(.55) contrast(1.12) brightness(1.5)';x.drawImage(RC,0,CROPY,TVW,TVH,0,0,TVW,TVH);x.filter='none';
  x.globalCompositeOperation='multiply';x.fillStyle='rgb(170,195,255)';x.fillRect(0,0,TVW,TVH);x.globalCompositeOperation='source-over';x.restore()}
// el reflejo del cristal apagado: el salón, al revés, oscuro; de día, claro
function reflImage(x,t,a){const day=dayK(t),vis=figVisRef(t);tvCamRender(t,{tvL:0,day,amb:.03,litK:2.4,fig:vis?figPose(t):null,figA:vis?figRefA(t):0,shine:.6});
  x.save();x.globalAlpha=a;x.translate(TVW,0);x.scale(-1,1);x.filter=`blur(1.2px) saturate(.5) contrast(1.1) brightness(${lerp(2.1,1.05,day)})`;x.drawImage(RC,0,CROPY,TVW,TVH,0,0,TVW,TVH);x.filter='none';x.restore()}
function glassBase(x,t){const day=dayK(t),g=x.createRadialGradient(TVW*.45,TVH*.4,40,TVW/2,TVH/2,TVW*.75);g.addColorStop(0,lerpC([22,28,26],[70,78,74],day));g.addColorStop(1,lerpC([6,8,8],[36,40,38],day));x.fillStyle=g;x.fillRect(0,0,TVW,TVH)}
// compone la imagen de la tele del instante t en TVC (una vez por fotograma)
let feedT=-1;
function feed(t){if(t===feedT)return;feedT=t;const x=tvx,s=tvState(t);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,TVW,TVH);
  if(s==='card'){cardFrame(x,t,nightOf(t));analog(x,t,1)}
  else if(s==='snow'){const k=clamp((t-(T_DISS-.45))/.45);if(k>0){roomFeed(x,t,t);snow(x,t,1-k*.55)}else snow(x,t,1)}
  else if(s==='room'){const k=t-T_DISS;roomFeed(x,t,t);
    if(k<.9){const off=Math.pow(1-k/.9,2)*TVH*1.6%TVH;x.save();x.drawImage(TVC,0,0,TVW,TVH,0,off,TVW,TVH);x.drawImage(TVC,0,0,TVW,TVH,0,off-TVH-36,TVW,TVH);x.fillStyle='#000';x.fillRect(0,off-36,TVW,36);x.restore();snow(x,t,(1-k/.9)*.55)}
    analog(x,t,1.2)}
  else if(s==='off'){const k=t-T_OFF;glassBase(x,t);reflImage(x,t,clamp((k-.3)/1.0)*.8);
    if(!LASTC.ok){const sv=tvx;roomFeed(lcx,T_OFF-.02,T_OFF-.02);LASTC.ok=1}
    // el tubo se apaga: la imagen se aplasta en una línea, la línea en un punto, y el punto se va apagando
    x.save();x.globalCompositeOperation='lighter';
    if(k<.09){const e=k/.09,hh=Math.max(4,TVH*(1-e));x.filter=`brightness(${1+e*2})`;x.drawImage(LASTC,0,TVH/2-hh/2,TVW,hh);x.filter='none'}
    else if(k<.22){const e=(k-.09)/.13,ww=Math.max(10,TVW*(1-e)*.98);x.fillStyle='rgba(235,245,255,.95)';x.fillRect(TVW/2-ww/2,TVH/2-3,ww,6);glowAt(x,TVW/2,TVH/2,ww*.4,[200,225,255],.5)}
    else{const e=Math.exp(-(k-.22)*2.6);glowAt(x,TVW/2,TVH/2,60*e+8,[210,230,255],.9*e);x.fillStyle=`rgba(255,255,255,${.95*e})`;x.beginPath();x.arc(TVW/2,TVH/2,5*e+1,0,7);x.fill()}
    x.restore()}
  else if(s==='glass'){glassBase(x,t);reflImage(x,t,lerp(.8,.6,dayK(t)))}
  else if(s==='on'){const k=t-T_ON;
    if(k<.12){glassBase(x,t);const e=k/.12;x.save();x.globalCompositeOperation='lighter';x.fillStyle='rgba(240,248,255,.95)';x.fillRect(TVW/2-TVW*e/2,TVH/2-3,TVW*e,6);glowAt(x,TVW/2,TVH/2,200,[200,225,255],.6);x.restore()}
    else{const e=clamp((k-.12)/.18),hh=Math.max(6,TVH*e);cardFrame(x,t,4);const ww=1+.05*Math.sin(k*40)*Math.exp(-k*4);
      // desmagnetizado: la imagen se abre de golpe y tiembla con manchas de color que se van
      x.save();x.drawImage(TVC,0,TVH/2-hh/2,TVW,hh);x.fillStyle='#000';x.fillRect(0,0,TVW,TVH/2-hh/2);x.fillRect(0,TVH/2+hh/2,TVW,TVH);x.restore();
      x.save();x.translate(TVW/2,TVH/2);x.scale(ww,1);x.translate(-TVW/2,-TVH/2);x.drawImage(TVC,0,0);x.restore();
      const dg=Math.exp(-(k-.12)*3.5);x.save();x.globalCompositeOperation='overlay';[[200,60,200],[60,220,120],[240,120,40]].forEach((c,i)=>{const gx=TVW*(.25+.25*i)+Math.sin(k*9+i)*90,gy=TVH*(.4+.2*Math.sin(k*7+i*2));const gr=x.createRadialGradient(gx,gy,10,gx,gy,TVW*.45);gr.addColorStop(0,rgba(c,.75*dg));gr.addColorStop(1,rgba(c,0));x.fillStyle=gr;x.fillRect(0,0,TVW,TVH)});x.restore();
      x.globalAlpha=Math.exp(-(k-.12)*12);x.fillStyle='#fff';x.fillRect(0,0,TVW,TVH);x.globalAlpha=1;analog(x,t,1.6)}}}
// la pantalla dentro del salón 3D
function scr3D(t){return (g2,K,SQ)=>{feed(t);texQuad(g2,K,SQ,TVW,TVH,x=>{x.drawImage(TVC,0,0);x.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<TVH;y+=6)x.fillRect(0,y,TVW,2)},{L:1,fk:0,fc:[0,0,0]});
  const c=K.P(...tvPt(0,SCY,.02)),L=tvLight(t);if(c&&L>0)glowAt(g2,c[0],c[1],K.F*.42/c[2],[160,185,255],.3*L)}}
// ================== PLANOS DEL SALÓN (de perfil) ==================
function sofaClip(g,K){const a=K.P(SOFA.x0,SOFA.back,SOFA.z0+.02),b=K.P(SOFA.x0,SOFA.back,SOFA.z1-.02);if(!a||!b)return;const m=(b[1]-a[1])/((b[0]-a[0])||1e-3),yl=a[1]+(-4000-a[0])*m,yr=a[1]+(4000-a[0])*m;
  g.beginPath();g.moveTo(-4000,-4000);g.lineTo(4000,-4000);g.lineTo(4000,yr);g.lineTo(-4000,yl);g.closePath();
  const q=[[SOFA.x0,SOFA.z0+.02],[SOFA.xb,SOFA.z0+.02],[SOFA.xb,SOFA.z1-.02],[SOFA.x0,SOFA.z1-.02]].map(([x,z])=>K.P(x,SOFA.back,z));if(q.every(Boolean)){g.moveTo(q[0][0],q[0][1]);q.slice(1).forEach(p=>g.lineTo(p[0],p[1]));g.closePath()}
  g.clip('nonzero')}
function roomFrame(t,cam,o={}){feed(t);cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);const K=cam3(hh(t,cam,o.hhA??.2));
  const tvL=tvLight(t),day=dayK(t);const r=roomWorld(t,{tvL,day,remote:!remHeld(t),led:ledOf(t),scr:scr3D(t)});
  drawWorld(cbx,K,r.QB,r.env);drawWorld(cbx,K,r.QD,r.env);drawWorld(cbx,K,r.Q,r.env);drawWorld(cbx,K,r.QS,r.env);
  const tvs=tvPt(0,SCY,.15),tvc=[150,178,255];
  // la figura (solo al final): detrás del sofá, doblada sobre él; el respaldo le tapa las piernas, las manos se apoyan encima
  if(figVisRoom(t)){const sf=charState(FIG,t,{breath:1});cbx.save();sofaClip(cbx,K);drawPerson(cbx,K,sf,FIGC,{dark:.5,src:lsrc(K,[[...tvs,tvc,.4*tvL]])},t);figProfileFace(cbx,K,sf);cbx.restore()}
  drawWorld(cbx,K,r.QF,r.env);
  const st=manState(t);drawPerson(cbx,K,st,MANC,{dark:lerp(.48,.14,day),src:lsrc(K,[[...tvs,tvc,.5*tvL],[.15,1.6,3.6,[255,190,120],.08*(1-day)],[.15,1.8,3.8,[255,236,205],.3*day]])},t);
  if(remHeld(t))drawRemote(cbx,K,st);
  drawWorld(cbx,K,r.QSA,r.env);
  return K}
function camLook(g,o={}){g.save();g.translate(W/2,H/2);const z=o.zoom||1;g.scale(z,z);const cx=clamp(o.cx??W/2,W/(2*z),W-W/(2*z)),cy=clamp(o.cy??H/2,H/(2*z),H-H/(2*z));g.translate(-cx,-cy);g.filter=`contrast(1.08) saturate(.95) brightness(${o.br??1.2})`;g.drawImage(CB,0,0);g.filter='none';g.restore()}
function zshot(g,t,ks,cam,P0,z0,z1,dur,P1,o={}){const K=roomFrame(t,cam,o),k=ease(clamp(ks/dur)),P=P1?P0.map((v,i)=>lerp(v,P1[i],k)):P0,p=K.P(...P);g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,{zoom:lerp(z0,z1,k),cx:p?p[0]:W/2,cy:p?p[1]:H/2,br:o.br})}
// ================== PLANO DE LA TELE (de frente) ==================
const SX0=160,SY0=560,SWD=760,SHD=570;     // la pantalla en coordenadas del dibujo
const fd=p=>[SX0+p[0]/TVW*SWD,SY0+p[1]/TVH*SHD];
function scrPath(g,b=10,r=34){const x0=SX0,y0=SY0,x1=SX0+SWD,y1=SY0+SHD,cx=(x0+x1)/2,cy=(y0+y1)/2;g.beginPath();g.moveTo(x0+r,y0);g.quadraticCurveTo(cx,y0-b,x1-r,y0);g.quadraticCurveTo(x1,y0,x1,y0+r);g.quadraticCurveTo(x1+b,cy,x1,y1-r);g.quadraticCurveTo(x1,y1,x1-r,y1);g.quadraticCurveTo(cx,y1+b,x0+r,y1);g.quadraticCurveTo(x0,y1,x0,y1-r);g.quadraticCurveTo(x0-b,cy,x0,y0+r);g.quadraticCurveTo(x0,y0,x0+r,y0);g.closePath()}
function drawTVFront(g,t,o={}){const L=tvLight(t),day=dayK(t),tc=[150,178,255];
  // pared del fondo y mueble, iluminados por la pantalla (o por la mañana)
  const wl=lerp(.05,.32,day);g.fillStyle=rgbm([176,166,142],wl+L*.08);g.fillRect(-2000,-2000,5000,3340+2000);
  const gw=g.createRadialGradient(540,845,100,540,845,900);gw.addColorStop(0,rgba(tc,.22*L));gw.addColorStop(1,rgba(tc,0));g.fillStyle=gw;g.fillRect(-2000,-2000,5000,5000);
  const wd=[96,66,44],lw=lerp(.12,.55,day)+L*.25;g.fillStyle=rgbm(wd,lw*1.15);g.fillRect(-2000,1336,5000,40);g.fillStyle=rgbm(wd,lw*.62);g.fillRect(-2000,1376,5000,3000);
  // sombra de la tele sobre el mueble
  g.save();g.filter='blur(14px)';g.fillStyle='rgba(0,0,0,.55)';g.fillRect(90,1330,900,22);g.restore();
  // vídeo VHS en el hueco del mueble: ranura, botones y reloj azul
  g.fillStyle=rgbm([20,14,12],1);g.fillRect(70,1400,940,190);g.fillStyle=rgbm([34,34,38],.6+lw*.6);rr(g,110,1418,860,132,8);g.fill();
  g.fillStyle='#0a0a0c';rr(g,160,1448,330,30,4);g.fill();g.fillStyle=rgbm([60,60,64],.5+lw*.5);[0,1,2,3,4].forEach(i=>{rr(g,180+i*62,1498,46,20,4);g.fill()});
  g.fillStyle='#050a0a';rr(g,640,1440,280,84,6);g.fill();g.save();g.font='74px VT';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#86ecff';g.shadowColor='#5fd8ff';g.shadowBlur=16;g.fillText(clockStr(t).replace(' AM',''),780,1484);g.restore();
  glowAt(g,780,1484,200,[110,220,255],.12);
  // carcasa de la tele
  const bg=g.createLinearGradient(0,470,0,1340);bg.addColorStop(0,rgbm([46,46,50],.55+L*.25+day*.5));bg.addColorStop(1,rgbm([26,26,29],.6+L*.15+day*.5));g.fillStyle=bg;rr(g,80,470,920,870,46);g.fill();
  g.strokeStyle=rgba([200,210,230],.08+L*.06);g.lineWidth=3;rr(g,82,472,916,866,46);g.stroke();
  g.fillStyle='#0b0b0d';rr(g,SX0-36,SY0-36,SWD+72,SHD+72,44);g.fill();
  g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=2;rr(g,SX0-36,SY0-36,SWD+72,SHD+72,44);g.stroke();
  // panel de abajo: rejilla del altavoz, botones, piloto y número de canal
  g.fillStyle=rgbm([14,14,16],1);for(let i=0;i<9;i++)g.fillRect(130,1192+i*13,330,6);
  g.fillStyle=rgbm([52,52,56],.6+L*.3+day*.4);[0,1,2,3].forEach(i=>{rr(g,620+i*58,1222,42,30,5);g.fill()});
  const on=ledOf(t)==='g';g.fillStyle=on?'#5dff8a':'#ff3a2a';g.beginPath();g.arc(905,1237,7,0,7);g.fill();glowAt(g,905,1237,40,on?[90,255,140]:[255,60,40],.55);
  if(on){g.save();g.font='40px VT';g.fillStyle='#ff4a30';g.shadowColor='#ff3020';g.shadowBlur=8;g.fillText('01',520,1252);g.restore()}
  // la pantalla: imagen, curvatura, líneas de barrido, viñeta y brillo del cristal
  feed(t);g.save();scrPath(g);g.clip();g.drawImage(TVC,SX0-6,SY0-5,SWD+12,SHD+10);
  g.fillStyle='rgba(0,0,0,.2)';for(let y=SY0;y<SY0+SHD;y+=3)g.fillRect(SX0,y,SWD,1.2);
  const vg=g.createRadialGradient(540,845,150,540,845,520);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(SX0,SY0,SWD,SHD);
  const hl=g.createLinearGradient(SX0,SY0,SX0+SWD*.6,SY0+SHD*.6);hl.addColorStop(0,`rgba(255,255,255,${.07+.08*day})`);hl.addColorStop(.5,'rgba(255,255,255,.015)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(SX0,SY0,SWD,SHD);
  if(o.over)o.over(g,t);g.restore();
  // la luz de la pantalla se derrama un poco fuera del cristal
  if(L>0){g.save();g.globalCompositeOperation='lighter';g.filter='blur(30px)';g.globalAlpha=.22*L;g.drawImage(TVC,SX0,SY0,SWD,SHD);g.restore()}}
function tvShot(g,t,ks,o={}){const k=ease(clamp(ks/(o.dur||4)));const s=lerp(o.s0||1,o.s1??o.s0??1,k);
  const f0=o.f0?o.f0(t):[TVW/2,TVH/2],f1=o.f1?o.f1(t):f0,fp=fd([lerp(f0[0],f1[0],k),lerp(f0[1],f1[1],k)]),m=clamp((s-1)/1.0);
  const cx=o.cx??lerp(540,fp[0],m),cy=o.cy??lerp(900,fp[1],m),sh=o.shake||0;
  g.fillStyle='#030305';g.fillRect(0,0,W,H);g.save();g.translate(540+Math.sin(t*41)*sh,960+Math.sin(t*37+1)*sh);g.scale(s,s);g.translate(-cx,-cy);drawTVFront(g,t,o);g.restore()}
// ================== EL REFLEJO DE CERCA ==================
// el cristal negro llena el plano: el salón al revés, y las dos cabezas
function reflShot(g,t,ks,o={}){const k=ease(clamp(ks/(o.dur||4))),day=dayK(t),vis=figVisRef(t);
  const P=o.P||[-1.42,1.2,2.57],cam=aimCam(TVCAM,P,lerp(o.F0||1800,o.F1??o.F0??1800,k));
  tvCamRender(t,{cam,tvL:0,day,amb:.03,litK:2.4,fig:vis?figPose(t):null,figA:vis?figRefA(t):0,shine:.6});
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  const gb=g.createRadialGradient(W*.45,H*.42,80,W/2,H/2,H*.75);gb.addColorStop(0,lerpC([20,26,24],[66,74,70],day));gb.addColorStop(1,lerpC([4,6,6],[30,34,32],day));g.fillStyle=gb;g.fillRect(0,0,W,H);
  g.save();g.globalAlpha=lerp(.8,.62,day);g.translate(W,0);g.scale(-1,1);g.filter=`blur(${lerp(1.6,2.2,day)}px) saturate(${lerp(.45,.35,day)}) contrast(${lerp(1.1,.9,day)}) brightness(${lerp(1.45,.95,day)})`;g.drawImage(RC,0,0);g.filter='none';g.restore();
  if(day>0){g.save();g.globalCompositeOperation='screen';g.fillStyle=`rgba(120,128,122,${.22*day})`;g.fillRect(0,0,W,H);g.restore()}
  // la máscara de fósforo del tubo (rejilla muy fina) y el polvo sobre el cristal
  g.save();g.globalAlpha=.07;g.fillStyle='#000';for(let x=0;x<W;x+=4)g.fillRect(x,0,1.5,H);g.restore();
  for(let i=0;i<70;i++){const x=hash(i*3.1)*W,y=hash(i*5.7)*H,r=.6+hash(i*1.3)*1.8;g.fillStyle=`rgba(210,215,210,${.05+.08*hash(i*9.1)})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  const hl=g.createLinearGradient(0,0,W*.8,H*.5);hl.addColorStop(0,`rgba(255,255,255,${.08+.1*day})`);hl.addColorStop(.45,'rgba(255,255,255,.02)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(0,0,W,H);
  const vg=g.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
// ================== PLANOS ==================
const CAMW={x:-.2,y:1.5,z:-.9,yaw:0,pitch:-.1,F:640};
const CAMM={x:-1.0,y:1.32,z:.45,yaw:-.12,pitch:-.12,F:700};
const fMan=()=>feedPt(-1.36,1.05,2.42),fHead=()=>feedPt(-1.34,1.2,2.45),fFig=()=>feedPt(-2.05,1.55,2.45),fLean=()=>feedPt(-1.55,1.3,2.45),fRef=()=>{const p=feedPt(-1.4,1.2,2.55);return [TVW-p[0],p[1]]};
const SC={
  hook:(g,t,ks)=>tvShot(g,t,ks,{s0:1.0,s1:1.62,dur:6.4}),
  rule:(g,t,ks)=>zshot(g,t,ks,CAMW,[-.15,1.0,2.6],1.22,1.42,LD(1)),
  sleep:(g,t,ks)=>zshot(g,t,ks,CAMM,[-1.3,1.02,2.45],1.25,1.55,LD(2)),
  n1:(g,t,ks)=>tvShot(g,t,ks,{s0:1.2,s1:2.4,dur:LD(3)}),
  n2:(g,t,ks)=>tvShot(g,t,ks,{s0:1.75,s1:2.05,dur:LD(4)}),
  breath:(g,t,ks)=>zshot(g,t,ks,CAMW,[-1.1,1.0,2.5],1.5,1.7,LD(5),[-.5,1.0,2.6]),
  n3:(g,t,ks)=>tvShot(g,t,ks,{s0:1.12,s1:1.32,dur:LD(6)}),
  mine:(g,t,ks)=>tvShot(g,t,ks,{s0:1.3,s1:1.7,dur:LD(7),f0:fMan}),
  hand:(g,t,ks)=>ks<1.6?zshot(g,t,ks,CAMM,[-1.15,1.12,2.45],1.4,1.55,1.6):tvShot(g,t,ks-1.6,{s0:1.6,s1:1.8,dur:LD(8)-1.6,f0:fMan}),
  behind:(g,t,ks)=>tvShot(g,t,ks,{s0:1.45,s1:1.95,dur:LD(9),f0:fMan,f1:fFig}),
  turn:(g,t,ks)=>zshot(g,t,ks,CAMW,[-1.6,1.25,2.5],1.65,1.85,LD(10),null,{hhA:.35}),
  lean:(g,t,ks)=>window.COVERMODE?tvShot(g,t,ks,{s0:1.32,cx:540,cy:640}):tvShot(g,t,ks,{s0:1.8,s1:2.15,dur:LD(11),f0:fLean,shake:1.2}),
  off:(g,t,ks)=>t<T_OFF?zshot(g,t,ks,CAMW,[-.85,.88,2.45],1.85,1.95,.95,null,{hhA:.4}):tvShot(g,t,t-T_OFF,{s0:1.15,s1:1.2,dur:1.3}),
  glass:(g,t,ks)=>tvShot(g,t,ks,{s0:1.15,s1:1.6,dur:LD(13),f0:fRef}),
  face:(g,t,ks)=>reflShot(g,t,ks,{F0:1850,F1:2350,dur:LD(14)}),
  dawn:(g,t,ks)=>zshot(g,t,ks,CAMW,[-.2,1.15,2.8],1.18,1.3,LD(15)),
  day:(g,t,ks)=>reflShot(g,t,ks,{F0:2250,F1:2350,dur:LD(16)}),
  on:(g,t,ks)=>t>=T_ON-.15&&t<T_ON+1.1?tvShot(g,t,t-T_ON+.15,{s0:1.05,s1:1.12,dur:1.25}):zshot(g,t,ks,CAMW,[-.3,1.0,2.6],1.25,1.4,LD(17),null,{hhA:t>T_ON?.5:.2}),
  empty:(g,t,ks)=>tvShot(g,t,ks,{s0:1.3,s1:2.3,dur:LD(18)}),
  end:(g,t,ks)=>zshot(g,t,ks,CAMW,[-1.6,1.45,2.55],1.55,1.75,LD(19))};
// ================== MARCAS DE LA VISTA ==================
window.COVER_AT=LT(11)+2.0;
window.DATE=(L,t)=>clockStr(t);
window.GLITCH=(t,L,k)=>{let a=0;const sp=(c,d,v)=>{if(t>c-.04&&t<c+d)a=Math.max(a,v)};
  sp(T_DISS-.45,.6,.5);sp(T_FIG,.35,.6);sp(LT(11),.3,.55);sp(T_OFF,.12,.35);sp(LT(14),.35,.6);sp(T_ON,.3,.5);
  if(L.i===3&&k<.2)a=Math.max(a,.3);if(L.i===18&&k<.25)a=Math.max(a,.35);return a};
const LABEL=i=>i<=2?'CANAL 1':i===3?'NOCHE 1':i<=5?'NOCHE 2':i<=14?'NOCHE 3':i<=16?'AMANECER':'NOCHE 4';
function osd(g,t,date){if(!date)return;g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  g.fillStyle='rgba(240,240,232,.82)';g.beginPath();g.moveTo(74,238);g.lineTo(74,272);g.lineTo(102,255);g.closePath();g.fill();g.fillText('PLAY',114,270);
  g.textAlign='right';g.fillStyle='rgba(240,240,232,.9)';g.fillText(date,W-70,270);g.font='46px VT';g.fillStyle='rgba(240,240,232,.7)';g.fillText(LABEL(lineAt(t).i),W-70,322);g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'dark',end:LT(15)+.5}],[LT(15)+.5,'zone',{kind:'nbdawn',end:LT(17)}],[LT(17),'zone',{kind:'dark',end:TL.dur}]];
  // el pitido de la carta (1 kHz por el altavoz de la tele); en la segunda noche se vuelve una respiración
  ex.push([0,'tone1k',{end:LT(5)+.3,gain:.02}],[LT(5)+.3,'tonebreath',{end:LT(6)+.05,gain:.02}]);
  ex.push([0,'hum50',{end:T_OFF,gain:.05}],[T_ON+.1,'hum50',{end:TL.dur,gain:.05}]);
  // tercera noche: sin carta, nieve; la imagen rueda y sale el salón
  ex.push([LT(6)+.05,'nosignal',{end:T_DISS+.2}],[T_DISS-.45,'roll'],[T_DISS+.1,'roomtone',{end:T_OFF}]);
  // la figura aparece detrás del sofá; el corazón sube hasta que entra la luz
  ex.push([T_FIG,'sub',{end:T_FIG+1.4}],[T_FIG+.4,'heart',{end:LT(15)+.6,bpm0:84,bpm1:146}]);
  ex.push([LT(10)+.3,'breath3',{end:LT(12)+.2}]);
  ex.push([LT(11),'sub',{end:LT(11)+1.2}]);
  // el mando: lo coge de la mesa (pickup del personaje), clic del botón y el tubo que se apaga
  ex.push([T_OFF-.03,'remclick'],[T_OFF,'crtoff'],[T_OFF+.25,'crackle',{dur:.9}]);
  // en el reflejo: algo respira pegado a su oreja
  ex.push([LT(14)+.1,'sub',{end:LT(14)+1.6}],[LT(14)+.25,'monbreath',{end:LT(15)+.2,gain:.8}]);
  // la tele se enciende sola: golpe, desmagnetizado, crepitar de estática y el pitido otra vez
  ex.push([T_ON,'crton'],[T_ON+.35,'tone1k',{end:TL.dur,gain:.02}]);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
