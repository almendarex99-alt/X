// S1 · "ME SIGUIÓ A CASA" — short vertical de terror (historia original del canal).
// Cada objeto cuenta: las llaves entre los dedos, el llavero "3º B" que se cae en el charco, el interruptor que no se enciende,
// la ventana, el móvil, la luz de la escalera y la foto que entra por debajo de la puerta. Cada acción tiene su sonido.
window.CINE=1;window.GRADE='rgba(255,150,80,.04)';window.COVER_TEXT=['ME SIGUIÓ','*A CASA*'];window.NOZOOM_ALL=1;window.SUBS=1;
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
  const arm=(a,dk,j)=>{Lm([a.sp,a.el,a.wr],[.105,.085,.07],rgbm(cfg.top,dk*.55),rgbm(cfg.top,dk*1.1),rgbm(cfg.top,dk*.5));const h=Lp(a.wr[0],a.wr[1]),e=Lp(a.el[0],a.el[1]),an=Math.atan2(h[1]-e[1],h[0]-e[0]);c.save();c.translate(h[0],h[1]);c.rotate(an);c.fillStyle=rgbm(cfg.skin,dk*.95);c.beginPath();c.ellipse(sc*.045*s,0,sc*.055*s,sc*.038*s,0,0,7);c.fill();
    if(j===(cfg.itemHand??1)&&st.item==='phone'){c.fillStyle='#111';c.fillRect(sc*.03*s,-sc*.06*s,sc*.05*s,sc*.1*s);if(st.phoneOn){c.fillStyle='rgba(150,210,255,.9)';c.fillRect(sc*.035*s,-sc*.055*s,sc*.04*s,sc*.085*s)}}c.restore()};
  arm(arms[1],.65,1);leg(legs[1],.7);
  const tp=[Lp(-.11*s,st.hy),Lp(.12*s,st.hy),Lp(sh[0]+.13*s,sh[1]-.06*s),Lp(sh[0]+.04*s,sh[1]+.05*s),Lp(sh[0]-.13*s,sh[1]+.02*s),Lp(sh[0]-.15*s,sh[1]-.1*s)];const tg=c.createLinearGradient(tp[5][0],0,tp[2][0],0);tg.addColorStop(0,rgbm(cfg.top,.6));tg.addColorStop(.5,rgbm(cfg.top,1.15));tg.addColorStop(1,rgbm(cfg.top,.75));c.fillStyle=tg;
  c.beginPath();c.moveTo(tp[0][0],tp[0][1]);tp.slice(1).forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill();
  if(cfg.hood){const hd=Lp(sh[0]-.12*s,sh[1]+.02*s);c.fillStyle=rgbm(cfg.top,.8);c.beginPath();c.ellipse(hd[0],hd[1],sc*.08*s,sc*.06*s,0,0,7);c.fill()}
  if(cfg.print){const pc=Lp(sh[0]*.5+.03*s,st.hy+.3*s);c.fillStyle=cfg.print;c.beginPath();c.arc(pc[0],pc[1],sc*.035*s,0,7);c.fill()}
  leg(legs[0],1);
  const ht=st.head??1,hc=Lp(head[0],head[1]),r=sc*.1*s*(cfg.headK||1),hfs=fa*ht>=0?1:-1;c.save();c.translate(hc[0],hc[1]);const nk=Lp(neck[0],neck[1]);c.fillStyle=rgbm(cfg.skin,.8);c.fillRect(nk[0]-hc[0]-sc*.04*s,nk[1]-hc[1]-sc*.06*s,sc*.08*s,sc*.08*s);
  c.rotate((st.tilt||0)*.35*hfs);c.scale(hfs*Math.max(.25,Math.abs(ht)),1);const hg=c.createRadialGradient(r*.3,-r*.3,r*.1,0,0,r*1.1);hg.addColorStop(0,rgbm(cfg.skin,1.15));hg.addColorStop(1,rgbm(cfg.skin,.7));c.fillStyle=hg;
  c.beginPath();c.arc(0,0,r,0,7);c.fill();c.beginPath();c.moveTo(r*.55,-r*.2);c.lineTo(r*1.1,r*.02);c.lineTo(r*.9,r*.2);c.quadraticCurveTo(r*.9,r*.75,r*.35,r*.95);c.lineTo(-r*.2,r*.9);c.closePath();c.fill();
  if(!cfg.noFace){c.fillStyle='#1a120e';c.beginPath();c.ellipse(r*.62,-r*.1,r*.09,r*(st.blink?.01:.06),0,0,7);c.fill();c.strokeStyle='#2a1a12';c.lineWidth=r*.07;c.beginPath();c.moveTo(r*.45,-r*.28);c.lineTo(r*.78,-r*(st.scared?.34:.26));c.stroke();
  c.strokeStyle='rgba(90,40,30,.6)';c.lineWidth=r*.05;c.beginPath();if(st.scared){c.ellipse(r*.78,r*.48,r*.06,r*.08,0,0,7)}else{c.moveTo(r*.68,r*.48);c.lineTo(r*.85,r*.46)}c.stroke();
  }c.fillStyle=rgbm(cfg.skin,.85);c.beginPath();c.ellipse(-r*.1,r*.02,r*.16,r*.22,0,0,7);c.fill();
  c.fillStyle=cfg.hair;if(cfg.longHair){c.beginPath();c.moveTo(r*.3,-r*1.0);c.quadraticCurveTo(-r*1.3,-r*1.0,-r*1.05,r*1.6);c.lineTo(-r*.2,r*1.5);c.quadraticCurveTo(-r*.35,r*.3,-r*.25,-r*.1);c.quadraticCurveTo(r*.2,-r*.5,r*.85,-r*.45);c.quadraticCurveTo(r*.8,-r*.95,r*.3,-r*1.0);c.fill()}
  else{c.beginPath();c.moveTo(-r*1.02,r*.3);c.quadraticCurveTo(-r*1.15,-r*.9,r*.15,-r*1.12);c.quadraticCurveTo(r*.85,-r*1.0,r*.9,-r*.42);c.quadraticCurveTo(r*.5,-r*.62,r*.2,-r*.5);c.quadraticCurveTo(-r*.2,-r*.45,-r*.35,-r*.1);c.quadraticCurveTo(-r*.6,r*.2,-r*1.02,r*.3);c.fill()}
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
    if(a>.02){const gr=g.createLinearGradient(0,fp[0][1],0,fp[2][1]);gr.addColorStop(0,rgba(o.behind||[10,8,6],1));gr.addColorStop(1,rgba((o.behind2||o.behind||[10,8,6]),1));g.fillStyle=gr;g.fillRect(0,0,W,H);if(o.behindF)o.behindF(g,K,fp)}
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
// ================== CALLE MOJADA DE NOCHE ==================
const PX=26,SW=2.4,SY=.12,LAMPS=[-16,-7,2,11,20],GAP=[3,6.2];
const KX=(K,dy)=>({F:K.F,P:(x,y,z)=>K.P(x,y+dy,z),tr:K.tr});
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
function streetSet(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const Q=[],QF=[];
  const env={lights:[],amb:.03,fall:.22,tint:[1.0,.9,.8],max:1.6,fogD:.018,fogC:[14,12,14]};
  LAMPS.forEach((lx,i)=>{const on=lampOn(i,t);env.lights.push({x:lx,y:4.2,z:-.4,i:2.4*on,on:1})});
  // calzada, bordillo y acera
  for(let x=-30;x<PX;x+=3)for(let z=-7;z<0;z+=1.75)quadW(Q,[[x,0,z+1.75],[x+3,0,z+1.75],[x+3,0,z],[x,0,z]],[30,30,34],{bias:-.3});
  for(let x=-30;x<PX;x+=3){const x2=Math.min(PX,x+3);cube(Q,S0,x,x2,0,SY,-.02,.18,[88,86,82]);quadW(Q,[[x,SY,SW],[x2,SY,SW],[x2,SY,.18],[x,SY,.18]],[74,72,70],{bias:-.25,f:(g,K,it,q)=>{if(it.d>14)return;g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();for(let xx=Math.ceil(x/.6)*.6;xx<x2;xx+=.6){const a=K.P(xx,SY,.18),b=K.P(xx,SY,SW);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}for(let zz=.6;zz<SW;zz+=.6){const a=K.P(x,SY,zz),b=K.P(x2,SY,zz);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}})}
  // fachadas (con hueco de la bocacalle)
  const segs=[[-30,-22],[-22,-15],[-15,-8],[-8,-1.5],[-1.5,GAP[0]],[GAP[1],12],[12,19],[19,PX]];
  segs.forEach(([a,b],i)=>{const hm=12+hash(i*5)*3,T=facadeTex(i+1,b-a,hm);const P=[[a,hm,SW],[b,hm,SW],[a,0,SW],[b,0,SW]];
    Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:-2,f:(g,K,it)=>texQuad(g,K,P,T.w,T.h,x=>x.drawImage(T.c,0,0),{L:clamp(it.L*1.4+.08,0,1),fk:it.fk||0,fc:env.fogC})});
    T.wins.forEach(([wx,wy,ww,wh,f,k])=>{if(hash(i*13+f*7+k)<.62)return;const x0=a+wx,y0=wy;const col=hash(i+f+k)>.5?[255,196,120]:[200,215,255];quadW(Q,[[x0,y0+wh,SW-.01],[x0+ww,y0+wh,SW-.01],[x0+ww,y0,SW-.01],[x0,y0,SW-.01]],col.map(v=>v*.75),{e:.9,bias:2.5})})});
  // bocacalle: suelo y paredes laterales que se pierden
  quadW(Q,[[GAP[0],0,14],[GAP[1],0,14],[GAP[1],0,SW],[GAP[0],0,SW]],[28,28,32],{bias:-.3});quadW(Q,[[GAP[0],0,SW],[GAP[0],10,SW],[GAP[0],10,14],[GAP[0],0,14]],[70,64,60]);quadW(Q,[[GAP[1],0,14],[GAP[1],10,14],[GAP[1],10,SW],[GAP[1],0,SW]],[80,74,68]);
  // edificio del final (su portal y su ventana)
  const ET=facadeTex(9,11.4,12.8,{end:1}),EP=[[PX,12.8,SW],[PX,12.8,-9],[PX,0,SW],[PX,0,-9]];
  Q.push({p:[EP[0],EP[1],EP[3],EP[2]],c:[0,0,0],a:0,bias:-2,f:(g,K,it)=>texQuad(g,K,EP,ET.w,ET.h,x=>{x.drawImage(ET.c,0,0);
      const ppm=48,zx=z=>(SW-z)*ppm,yy=y=>ET.h-y*ppm;x.fillStyle='#4a4038';x.fillRect(zx(1.72),yy(2.45),1.42*ppm,2.45*ppm);x.fillStyle='#2e2822';x.fillRect(zx(1.65),yy(2.38),1.28*ppm,2.38*ppm);x.fillStyle='#3a2a20';x.fillRect(zx(2.5),yy(2.0),.9*ppm,.25*ppm);
      x.fillStyle='#c9a659';x.font=`700 ${ppm*.32|0}px Inter`;x.textAlign='center';x.fillText('14',zx(1.95),yy(2.2));
      x.fillStyle='#2a2a2e';x.fillRect(zx(.25),yy(1.55),.22*ppm,.42*ppm);for(let q=0;q<6;q++){x.fillStyle='#b0b0b0';x.fillRect(zx(.22),yy(1.5-q*.06),.06*ppm,.03*ppm)}},{L:clamp(it.L*1.4+.08,0,1),fk:it.fk||0,fc:env.fogC})});
  // ventanas del edificio del final: todas encendidas menos la suya (3º, encima del portal)
  [[-8,0],[-5.6,0],[-3.2,0],[-.6,0],[.4,0],[-8,1],[-5.6,1],[-3.2,1],[-.6,1],[.4,1],[-8,2],[-5.6,2],[-3.2,2],[-.6,2],[.4,2]].forEach(([z0,f])=>{
    const y0=3.75+f*2.9,mine=(f===2&&z0===.4);const P=[[PX-.01,y0+1.5,z0+1.1],[PX-.01,y0+1.5,z0],[PX-.01,y0,z0+1.1],[PX-.01,y0,z0]];
    Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:3,f:(g,K,it)=>texQuad(g,K,P,60,82,x=>{x.fillStyle=mine?'#6a645c':'#d8d2c6';x.fillRect(0,0,60,82);
      if(mine){x.fillStyle='#07080b';x.fillRect(5,5,50,72);const cur=o.curtain||0;x.fillStyle='#14161c';x.fillRect(5,5,22-cur*10,72);x.fillRect(33+cur*6,5,22-cur*6,72);if(o.face){x.fillStyle=`rgba(200,180,165,${o.face})`;x.beginPath();x.ellipse(29,34,5,7,0,0,7);x.fill();x.fillStyle=`rgba(0,0,0,${o.face})`;x.fillRect(27,32,2,1.5);x.fillRect(31,32,2,1.5)}}
      else{const gw=x.createLinearGradient(0,0,0,82);gw.addColorStop(0,'#ffd9a0');gw.addColorStop(1,'#d89a50');x.fillStyle=gw;x.fillRect(5,5,50,72);x.fillStyle='rgba(120,70,40,.7)';x.fillRect(5,5,12,72);x.fillRect(43,5,12,72);if(hash(z0*3+f)>.6){x.fillStyle='rgba(40,20,10,.6)';x.beginPath();x.ellipse(30,60,8,16,0,0,7);x.fill()}}
      if(mine){const rg=x.createLinearGradient(0,5,60,77);rg.addColorStop(0,'rgba(255,170,90,.18)');rg.addColorStop(.4,'rgba(255,170,90,0)');x.fillStyle=rg;x.fillRect(5,5,50,72)}x.strokeStyle=mine?'#6a645c':'#d8d2c6';x.lineWidth=3;x.beginPath();x.moveTo(30,5);x.lineTo(30,77);x.stroke()},false)})});
  // puerta del portal (bisagra en z=1.5, se abre hacia dentro)
  hingedDoor(Q,{hx:PX,hz:1.58,w:1.06,plane:'x',a:o.door||0,out:-1,col:'#3a2a1c',glass:1,behind:[60,44,24],behind2:[20,14,8],knobAtLeft:true});
  const tl=[PX-.02,2.3,1.05];quadW(Q,[tl,tl,tl],[0,0,0],{a:0,bias:.2,f:(g,K)=>{const p=K.P(...tl);if(!p)return;const sc=K.F/p[2];g.fillStyle='#ffe9b8';g.fillRect(p[0]-sc*.12,p[1]-sc*.03,sc*.24,sc*.06);glowAt(g,p[0],p[1],sc*1.2,[255,200,130],.25)}});
  // farolas
  LAMPS.forEach((lx,i)=>{lineItem(Q,[[lx,SY,.3],[lx,2.3,.3],[lx,4.5,.3]],[30,32,34],.1,{bias:.05});lineItem(Q,[[lx,4.5,.3],[lx,4.6,-.1],[lx,4.45,-.55]],[30,32,34],.07,{bias:.05});cube(Q,S0,lx-.22,lx+.22,4.3,4.42,-.75,-.35,[40,40,44],{bias:.1})});
  // charcos (reflejan las farolas) y papelera, bolardos
  PUDDLES.forEach(([px,pz,rw,rd])=>{const c0=[px,SY+.003,pz];Q.push({p:[[px-rw,SY+.003,pz-rd],[px+rw,SY+.003,pz-rd],[px+rw,SY+.003,pz+rd],[px-rw,SY+.003,pz+rd]],c:[0,0,0],a:0,bias:-.2,f:(g,K)=>{const pts=[];for(let a=0;a<6.3;a+=.35)pts.push(K.P(px+Math.cos(a)*rw*(1+.12*Math.sin(a*3+px)),SY+.003,pz+Math.sin(a)*rd));if(pts.some(q=>!q))return;
      g.save();g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle='rgba(8,8,12,.75)';g.fill();g.clip();LAMPS.forEach((lx,i)=>{const r=K.P(lx,-4.2+SY*2,-.4);if(r)glowAt(g,r[0],r[1],K.F*1.4/r[2],[255,170,90],.5*lampOn(i,t))});
      for(let k=0;k<5;k++){const ph=(t*1.3+hash(px*7+k))%1,cx=px+(hash(k*3+px)-.5)*rw*1.2,cz=pz+(hash(k*5+pz)-.5)*rd;const cc=K.P(cx,SY+.004,cz);if(cc){const sc=K.F/cc[2];g.strokeStyle=`rgba(255,220,180,${.35*(1-ph)})`;g.lineWidth=1.2;g.beginPath();g.ellipse(cc[0],cc[1],sc*.12*ph,sc*.03*ph,0,0,7);g.stroke()}}g.restore()}})});
  cube(Q,S0,9.2,9.75,SY,1.1,1.9,2.35,[34,58,40]);cube(Q,S0,9.15,9.8,1.1,1.16,1.85,2.4,[24,40,28]);[14.5,15.5,16.5].forEach(x=>cube(Q,S0,x-.06,x+.06,SY,.85,.22,.34,[50,50,54]));
  if(o.extra)o.extra(Q,env,QF);
  const K=cam3(cam);drawWorld(g,K,Q,env);
  // reflejos de las farolas en el asfalto mojado, halo de las bombillas y conos de lluvia
  g.save();g.globalCompositeOperation='lighter';LAMPS.forEach((lx,i)=>{const on=lampOn(i,t);if(on<=0)return;const r=K.P(lx,-4.4,-.5);if(r){const sc=K.F/r[2];g.save();g.translate(r[0],r[1]);g.scale(.45,1.8);glowAt(g,0,0,sc*1.6,[255,160,80],.32*on);g.restore()}
    const p=K.P(lx,4.32,-.55),b=K.P(lx,SY,-.55);if(p){const sc=K.F/p[2];glowAt(g,p[0],p[1],sc*.9,[255,200,130],.85*on);if(b){const gr=g.createLinearGradient(0,p[1],0,b[1]);gr.addColorStop(0,`rgba(255,190,120,${.16*on})`);gr.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=gr;g.beginPath();g.moveTo(p[0]-sc*.12,p[1]);g.lineTo(p[0]+sc*.12,p[1]);g.lineTo(b[0]+sc*1.6,b[1]);g.lineTo(b[0]-sc*1.6,b[1]);g.closePath();g.fill()}}});g.restore();
  return {K,env,QF}}
const PUDDLES=[[1.5,1.2,.7,.35],[7.5,.7,.5,.25],[13.8,1.5,.8,.4],[17.2,.6,.45,.22],[25.6,.75,.38,.24],[22.4,1.6,.6,.3],[-4,1.0,.6,.3],[-11,1.5,.7,.35]];
function lampOn(i,t){if(i===2){const a=LT(5)+2.2;if(t>a&&t<a+.9){const q=hash(Math.floor(t*16));return q>.5?1:q>.25?.15:0}}return 1}
// lluvia por delante de todo (gotas inclinadas y salpicaduras)
function rain(g,t,K,o={}){g.save();g.strokeStyle=`rgba(200,210,225,${o.a??.32})`;g.lineWidth=o.w||1.6;g.beginPath();const n=o.n||320;for(let i=0;i<n;i++){const sp=1800+hash(i)*900,len=40+hash(i*3)*50,x=(hash(i*7)*W*1.2+t*sp*.12)%(W*1.2)-W*.1,y=(hash(i*5)*H+t*sp)%(H+200)-100;g.moveTo(x,y);g.lineTo(x-len*.12,y+len)}g.stroke();g.restore()}
// la figura que le sigue, de frente bajo la farola: capucha, cara en sombra, manos en los bolsillos
function stalkerFront(g,x,fy,h,t,o={}){const s=h/100;g.save();g.translate(x,fy);g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.ellipse(0,0,16*s,3*s,0,0,7);g.fill();
  const coat=g.createLinearGradient(-14*s,0,14*s,0);coat.addColorStop(0,'#050506');coat.addColorStop(.5,'#16171b');coat.addColorStop(1,'#050506');
  g.fillStyle='#0a0a0c';g.fillRect(-7*s,-44*s,5.5*s,43*s);g.fillRect(1.5*s,-44*s,5.5*s,43*s);g.fillStyle='#08080a';g.fillRect(-8*s,-3*s,7*s,3*s);g.fillRect(1*s,-3*s,7*s,3*s);
  g.fillStyle=coat;g.beginPath();g.moveTo(-13*s,-80*s);g.quadraticCurveTo(0,-85*s,13*s,-80*s);g.lineTo(15*s,-34*s);g.lineTo(-15*s,-34*s);g.closePath();g.fill();
  g.fillStyle='#0b0b0e';g.beginPath();g.ellipse(-14*s,-55*s,4*s,20*s,.1,0,7);g.ellipse(14*s,-55*s,4*s,20*s,-.1,0,7);g.fill();
  g.fillStyle='#121216';g.beginPath();g.ellipse(0,-91*s,9*s,11*s,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.ellipse(0,-88*s,6*s,7.5*s,0,0,7);g.fill();
  // brillo de la lluvia en hombros y capucha (luz de arriba)
  g.strokeStyle=`rgba(255,190,120,${o.rim??.35})`;g.lineWidth=1.4*s;g.beginPath();g.ellipse(0,-91*s,9*s,11*s,0,Math.PI*1.1,Math.PI*1.9);g.stroke();g.beginPath();g.moveTo(-13*s,-80*s);g.quadraticCurveTo(0,-85*s,13*s,-80*s);g.stroke();g.restore()}

// ================== PRIMEROS PLANOS 2D ==================
function bokeh(g,t,warm=1){g.fillStyle='#07070a';g.fillRect(0,0,W,H);for(let i=0;i<26;i++){const x=hash(i*3)*W,y=hash(i*7)*H*.7,r=40+hash(i*5)*90;const gr=g.createRadialGradient(x,y,0,x,y,r);const c=hash(i)>.3?[255,170,90]:[200,210,255];gr.addColorStop(0,rgba(c,.22*warm));gr.addColorStop(.7,rgba(c,.12*warm));gr.addColorStop(1,rgba(c,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
function keyShape(g,len,col,teeth=1){const kg=g.createLinearGradient(0,-10,0,10);kg.addColorStop(0,col[0]);kg.addColorStop(.5,col[1]);kg.addColorStop(1,col[2]);g.fillStyle=kg;g.beginPath();g.moveTo(0,-9);g.lineTo(len,-9);g.lineTo(len+8,-3);g.lineTo(len+8,4);
  if(teeth)for(let q=len;q>len*.45;q-=10){g.lineTo(q,4);g.lineTo(q-4,10);g.lineTo(q-8,4)}g.lineTo(0,9);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(len*.2,-2,len*.7,2)}
function tagShape(g,t,lab=1){g.save();const tg=g.createLinearGradient(-60,-36,60,36);tg.addColorStop(0,'#e0283a');tg.addColorStop(1,'#8a0e1c');g.fillStyle=tg;rr(g,-70,-34,140,68,16);g.fill();g.fillStyle='#f6f2e8';rr(g,-50,-22,100,44,6);g.fill();
  if(lab){g.fillStyle='#1a1a1a';g.font='700 34px Inter';g.textAlign='center';g.fillText('3º B',0,12)}g.fillStyle='#2a2a2a';g.beginPath();g.arc(-58,0,7,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';rr(g,-66,-30,60,10,5);g.fill();g.restore()}
function ring(g,r){g.strokeStyle='#b8bcc4';g.lineWidth=5;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,r,-2.6,-1.4);g.stroke()}
// la mano saca las llaves y las pone entre los dedos (con el llavero rojo "3º B" colgando)
function keysInsert(g,t,ks){bokeh(g,t);const up=ease(clamp(ks/.6)),bob=Math.sin(t*9)*10*clamp(ks-1.0),sh=Math.sin(t*37)*3;g.save();g.translate(W*.5+sh,H*.6+(1-up)*700+bob);g.rotate(-.12);
  // manga mojada de la sudadera
  const sl=g.createLinearGradient(-300,0,300,0);sl.addColorStop(0,'#1a1c22');sl.addColorStop(.5,'#3a3e4a');sl.addColorStop(1,'#14161a');g.fillStyle=sl;g.beginPath();g.moveTo(-260,260);g.lineTo(220,260);g.lineTo(160,900);g.lineTo(-300,900);g.closePath();g.fill();
  for(let i=0;i<30;i++){g.fillStyle='rgba(200,220,255,.25)';g.beginPath();g.arc(-240+hash(i)*420,300+hash(i*3)*500,2+hash(i*5)*3,0,7);g.fill()}
  // llavero colgando bajo el puño
  const sw=Math.sin(t*6.5)*.35;g.save();g.translate(-40,270);g.rotate(sw);ring(g,34);g.translate(0,120);g.rotate(-sw*.6);tagShape(g,t);g.restore();
  // puño
  const sk=g.createLinearGradient(-220,-200,220,200);sk.addColorStop(0,'#e0b294');sk.addColorStop(1,'#9a6a54');g.fillStyle=sk;rr(g,-230,-140,420,400,120);g.fill();
  // llaves saliendo entre los dedos
  [[-130,-150],[-10,-170],[110,-150]].forEach(([kx,ky],i)=>{g.save();g.translate(kx,ky);g.rotate(-Math.PI/2+(i-1)*.12);keyShape(g,150,i===1?['#f0d070','#c9a040','#7a5a20']:['#f2f4f8','#b4b8c0','#5a5e66']);g.restore()});
  for(let i=0;i<4;i++){const fx=-225+i*105;const fg=g.createLinearGradient(fx,-150,fx+100,0);fg.addColorStop(0,'#e8b89c');fg.addColorStop(.6,'#c98e74');fg.addColorStop(1,'#9a6450');g.fillStyle=fg;rr(g,fx,-150,100,165,46);g.fill();
    g.fillStyle='rgba(255,235,220,.35)';g.beginPath();g.ellipse(fx+48,-118,26,14,0,0,7);g.fill();g.strokeStyle='rgba(110,60,45,.55)';g.lineWidth=3;g.beginPath();g.moveTo(fx+14,-62);g.quadraticCurveTo(fx+50,-44,fx+86,-62);g.stroke();g.beginPath();g.moveTo(fx+20,-20);g.quadraticCurveTo(fx+50,-8,fx+80,-20);g.stroke();
    g.fillStyle='rgba(60,30,20,.35)';g.fillRect(fx+98,-140,7,150)}
  const th=g.createLinearGradient(150,-60,270,140);th.addColorStop(0,'#dca88e');th.addColorStop(1,'#9a6450');g.fillStyle=th;g.beginPath();g.moveTo(160,140);g.quadraticCurveTo(150,-40,200,-70);g.quadraticCurveTo(262,-80,262,-10);g.quadraticCurveTo(262,90,230,150);g.closePath();g.fill();
  g.fillStyle='#e8c4b0';g.beginPath();g.ellipse(232,-46,22,30,.2,0,7);g.fill();g.strokeStyle='rgba(120,70,55,.6)';g.lineWidth=2;g.beginPath();g.ellipse(232,-46,22,30,.2,0,7);g.stroke();
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-230,15,420,30);for(let i=0;i<22;i++){g.fillStyle='rgba(210,230,255,.4)';g.beginPath();g.arc(-200+hash(i*9)*400,-140+hash(i*4)*160,2+hash(i)*3,0,7);g.fill()}g.restore();rain(g,t,null,{a:.25,n:140});
  const lg=g.createRadialGradient(W*.75,H*.2,10,W*.75,H*.2,900);lg.addColorStop(0,'rgba(255,160,80,.18)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(0,0,W,H)}
// charco con las llaves (o solo el llavero) bajo la lluvia, iluminado por la farola o por un flash
function puddleArt(g,w,h,t,o={}){g.save();const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,o.flash?'#5a564e':'#1a1816');bg.addColorStop(1,o.flash?'#3a3832':'#0c0b0a');g.fillStyle=bg;g.fillRect(0,0,w,h);
  g.strokeStyle=o.flash?'rgba(0,0,0,.35)':'rgba(0,0,0,.5)';g.lineWidth=3;for(let x=-w;x<w*2;x+=w*.28){g.beginPath();g.moveTo(x,0);g.lineTo(x+w*.35,h);g.stroke()}for(let y=h*.1;y<h;y+=h*.22){g.beginPath();g.moveTo(0,y);g.lineTo(w,y+h*.05);g.stroke()}
  const px=w*.52,py=h*.56,pw=w*.42,ph=h*.3;g.save();g.beginPath();g.ellipse(px,py,pw,ph,-.1,0,7);g.clip();const pg=g.createLinearGradient(0,py-ph,0,py+ph);pg.addColorStop(0,o.flash?'#202024':'#0a0a10');pg.addColorStop(1,o.flash?'#34343a':'#121218');g.fillStyle=pg;g.fillRect(0,0,w,h);
  if(!o.flash){const r=g.createRadialGradient(px+pw*.3,py-ph*.3,0,px+pw*.3,py-ph*.3,pw*.6);r.addColorStop(0,'rgba(255,180,100,.75)');r.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle='rgba(30,30,36,.9)';g.fillRect(px+pw*.28,py-ph,w*.012,ph*1.2)}
  for(let k=0;k<7;k++){const ph2=(t*1.1+hash(k*3))%1,cx=px+(hash(k*7)-.5)*pw*1.4,cy=py+(hash(k*11)-.5)*ph*1.3;g.strokeStyle=`rgba(255,220,190,${.45*(1-ph2)})`;g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,w*.08*ph2,h*.025*ph2,0,0,7);g.stroke()}g.restore();
  g.save();if(o.noKeys){g.translate(px-pw*.05,py+ph*.05);g.scale(w/1080*2.6,w/1080*2.6);g.rotate(-.25);tagShape(g,t);g.restore();if(o.flash){const fg=g.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.8);fg.addColorStop(0,'rgba(255,255,255,.18)');fg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=fg;g.fillRect(0,0,w,h)}g.restore();return}
  g.translate(px-pw*.12,py+ph*.05);g.scale(w/1080*2.1,w/1080*2.1);g.rotate(.4);if(!o.noKeys){ring(g,30);[[-.4,'#f2f4f8'],[.2,'#f0d070'],[.9,'#d8dce4']].forEach(([a,c],i)=>{g.save();g.rotate(a);g.translate(28,0);keyShape(g,150,i===1?['#f0d070','#c9a040','#7a5a20']:['#f2f4f8','#b4b8c0','#5a5e66']);g.restore()})}
  g.translate(-40,150);g.rotate(-.8);tagShape(g,t);g.restore();
  if(o.flash){const fg=g.createRadialGradient(w*.5,h*.5,10,w*.5,h*.5,w*.8);fg.addColorStop(0,'rgba(255,255,255,.18)');fg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=fg;g.fillRect(0,0,w,h)}g.restore()}
function hook2Shot(g,t,ks){g.fillStyle='#000';g.fillRect(0,0,W,H);const z=1+ks*.03;g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);puddleArt(g,W,H,t,{});g.restore();rain(g,t,null,{a:.35,n:220})}
// la cerradura de casa: dos vueltas de llave
function lockInsert(g,t,ks){g.fillStyle='#0b0907';g.fillRect(0,0,W,H);const wd=g.createLinearGradient(0,0,W,0);wd.addColorStop(0,'#24190f');wd.addColorStop(.5,'#3a2a1c');wd.addColorStop(1,'#1c130b');g.fillStyle=wd;g.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){g.strokeStyle=`rgba(0,0,0,${.08+hash(i)*.15})`;g.lineWidth=2;g.beginPath();g.moveTo(hash(i*3)*W,0);g.bezierCurveTo(hash(i*5)*W,H*.3,hash(i*7)*W,H*.6,hash(i*3)*W+20,H);g.stroke()}
  const lg=g.createRadialGradient(W*.85,H*.2,10,W*.85,H*.2,1300);lg.addColorStop(0,'rgba(255,170,90,.26)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(0,0,W,H);
  const T1=LT(9)+1.75,T2=LT(9)+2.25,turn=k=>ease(clamp(k/.34)),th=(turn(t-T1)+turn(t-T2))*Math.PI*2+Math.sin(t*30)*.015;
  // proyección 3/4: puerta en el plano z=0, la llave sale hacia la cámara
  const cx=W*.5,cy=H*.5,S=5200,cyaw=.62,cp=.28;const P=(x,y,z)=>{let X=x*Math.cos(cyaw)+z*Math.sin(cyaw),Z=-x*Math.sin(cyaw)+z*Math.cos(cyaw),Y=y;const Y2=Y*Math.cos(cp)-Z*Math.sin(cp);Z=Y*Math.sin(cp)+Z*Math.cos(cp)+.42;return [cx+S*X/Z*.42,cy+S*Y2/Z*.42]};
  const poly=(pts,fill)=>{g.beginPath();pts.forEach((q,i)=>{const v=P(...q);i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1])});g.closePath();g.fillStyle=fill;g.fill()};
  // escudo de latón y bombín
  const plate=[];for(let a=0;a<6.3;a+=.2)plate.push([Math.cos(a)*.032,Math.sin(a)*.06-.01,0]);const pg=g.createLinearGradient(cx-200,cy-300,cx+200,cy+300);pg.addColorStop(0,'#e8d098');pg.addColorStop(.5,'#a8884e');pg.addColorStop(1,'#5a4626');poly(plate,pg);
  const cyl=[];for(let a=0;a<6.3;a+=.2)cyl.push([Math.cos(a)*.014,Math.sin(a)*.014,.004]);poly(cyl,'#c8a868');const ks2=[];for(let a=0;a<6.3;a+=.3)ks2.push([Math.cos(a)*.009,Math.sin(a)*.009,.0045]);poly(ks2,'#8a7040');
  // llave: caña y cabeza en el plano que gira con th
  const u=[Math.cos(th),Math.sin(th),0],K3=(s2,r)=>[u[0]*r,u[1]*r,s2];g.save();g.translate(30,26);g.filter='blur(10px)';const sh2=[];for(let a=-Math.PI/2;a<=Math.PI*1.5;a+=.3)sh2.push(K3(.045+Math.sin(a)*.02,Math.cos(a)*.019));poly(sh2,'rgba(0,0,0,.45)');g.restore();const cosv=Math.abs(Math.cos(th-cyaw*0));
  poly([K3(.004,-.0035),K3(.026,-.0035),K3(.026,.0035),K3(.004,.0035)],'#8a8e96');
  const bow=[];for(let a=-Math.PI/2;a<=Math.PI*1.5;a+=.25)bow.push(K3(.045+Math.sin(a)*.02,Math.cos(a)*.019));const bg=g.createLinearGradient(cx-200,cy-200,cx+200,cy+200);bg.addColorStop(0,'#f4f6fa');bg.addColorStop(.5,'#aeb2ba');bg.addColorStop(1,'#5e626a');poly(bow,bg);
  const hole=[];for(let a=0;a<6.3;a+=.4)hole.push(K3(.055+Math.sin(a)*.004,Math.cos(a)*.004));poly(hole,'#120d08');
  // pestillo que sale por el canto (se ve a la derecha)
  const bolt=clamp((t-T1)/.34)*.5+clamp((t-T2)/.34)*.5;g.fillStyle='#120c06';g.fillRect(W-150,cy+120,150,90);g.fillStyle='#d8bc80';g.fillRect(W-150+150*(1-bolt),cy+135,150*bolt,60);noise(g,.05,t)}
// la foto que entra por debajo de la puerta
function polaroidArt(g,w,h,t){g.fillStyle='#ece6d8';g.fillRect(0,0,w,h);const ix=w*.07,iy=w*.07,iw=w*.86,ih=w*.86;g.save();g.beginPath();g.rect(ix,iy,iw,ih);g.clip();
  g.fillStyle='#0c0d12';g.fillRect(ix,iy,iw,ih);const ppm=iw/4.2;g.fillStyle='#4a4038';g.fillRect(ix,iy,iw,ih);
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const wx=ix+iw*.1+c*iw*.3,wy=iy+ih*.08+r*ih*.31,ww=iw*.2,wh=ih*.24,mine=(r===1&&c===1);g.fillStyle='#d8d2c6';g.fillRect(wx-6,wy-6,ww+12,wh+12);
    if(mine){g.fillStyle='#050608';g.fillRect(wx,wy,ww,wh);g.fillStyle='#101218';g.fillRect(wx,wy,ww*.38,wh);g.fillRect(wx+ww*.62,wy,ww*.38,wh);g.fillStyle='#b8a898';g.beginPath();g.ellipse(wx+ww*.5,wy+wh*.42,ww*.09,wh*.13,0,0,7);g.fill();g.fillStyle='#000';g.fillRect(wx+ww*.45,wy+wh*.39,ww*.03,wh*.02);g.fillRect(wx+ww*.52,wy+wh*.39,ww*.03,wh*.02);g.fillStyle='#14161c';g.fillRect(wx+ww*.38,wy+wh*.5,ww*.24,wh*.5)}
    else{const gw=g.createLinearGradient(0,wy,0,wy+wh);gw.addColorStop(0,'#ffd9a0');gw.addColorStop(1,'#c88a40');g.fillStyle=gw;g.fillRect(wx,wy,ww,wh)}}
  for(let i=0;i<120;i++){g.strokeStyle='rgba(220,230,240,.25)';g.lineWidth=1.5;const x=ix+hash(i)*iw,y=iy+hash(i*3)*ih;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+30);g.stroke()}
  for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:255},.06)`;g.fillRect(ix+Math.random()*iw,iy+Math.random()*ih,2,2)}
  const vg=g.createRadialGradient(ix+iw/2,iy+ih/2,iw*.2,ix+iw/2,iy+ih/2,iw*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(ix,iy,iw,ih);g.restore();
  g.fillStyle='#1a1a3a';g.font=`italic 500 ${w*.075|0}px Inter`;g.textAlign='center';g.fillText('3º B',w*.5,h-w*.08)}
const [POLC,polx]=OFF(600,720);let POL_OK=0;function polaroid(t){if(!POL_OK){polaroidArt(polx,600,720,t);POL_OK=1}return POLC}
function underInsert(g,t,ks){const lit=stairLight(t);g.fillStyle='#050403';g.fillRect(0,0,W,H);
  // suelo de madera en perspectiva y la rendija de luz bajo la puerta
  const hz=H*.38;for(let i=0;i<14;i++){const x0=-W*.6+i*W*.17;g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=3;g.beginPath();g.moveTo(W/2+(x0-W/2)*.25,hz);g.lineTo(x0,H);g.stroke()}
  const fl=g.createLinearGradient(0,hz,0,H);fl.addColorStop(0,`rgba(255,190,110,${.35*lit})`);fl.addColorStop(.25,`rgba(120,80,40,${.25*lit})`);fl.addColorStop(1,'rgba(20,14,8,.2)');g.fillStyle=fl;g.fillRect(0,hz,W,H-hz);
  g.fillStyle='#1a120c';g.fillRect(0,0,W,hz-14);g.fillStyle=`rgba(255,200,120,${lit})`;g.fillRect(0,hz-14,W,14);if(lit>0){g.save();g.globalCompositeOperation='lighter';glowAt(g,W/2,hz,W*.8,[255,190,110],.35*lit);g.restore()}
  if(lit>0){g.fillStyle='rgba(0,0,0,.95)';[[W*.3,150],[W*.58,150]].forEach(([x,w])=>g.fillRect(x,hz-14,w,14))}
  // la foto se desliza hacia nosotros
  const sk=ease(clamp((t-(LT(16)+.1))/1.1));if(sk>0){const pw=360,ph=432;g.save();g.translate(W/2-40,hz+sk*(H*.42));g.transform(1,0,-.25*(1-sk),.45+.3*sk,0,0);g.drawImage(polaroid(t),-pw/2,-ph*(1-sk*.2),pw,ph);g.restore()}
  const zk=ease(clamp((t-(LT(16)+1.55))/.9));if(zk>0){g.save();g.globalAlpha=zk;g.fillStyle='#050403';g.fillRect(0,0,W,H);const s=.9+zk*.35+(t-LT(16)-1.55)*.02;g.translate(W/2,H*.48);g.rotate(-.03);g.scale(s,s);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(-300+18,-360+24,600,720);g.drawImage(polaroid(t),-300,-360,600,720);
    const lg=g.createLinearGradient(0,360,0,-360);lg.addColorStop(0,`rgba(255,190,110,${.25*lit})`);lg.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=lg;g.fillRect(-300,-360,600,720);g.restore();if(lit<1){g.fillStyle=`rgba(0,0,0,${(1-lit)*.85})`;g.fillRect(0,0,W,H)}}
  noise(g,.06,t)}

// ================== PORTAL POR DENTRO Y SU PISO ==================
function stairLight(t){const a=LT(15)-.7,b=LT(16)+3.3;return t>a&&t<b?1:0}
function aptSet(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const Q=[],QF=[];const lob=o.lobby;
  const env={lights:[],amb:lob?.03:.02,fall:.45,tint:[1,.92,.85],max:1.5};
  env.lights.push({x:.9,y:1.9,z:2.4,i:lob?0:1.6,on:1});if(lob)env.lights.push({x:-2.6,y:1.5,z:.55,i:1.1,on:1});if(o.under)env.lights.push({x:-2.05,y:.05,z:.55,i:.8*o.under,on:1});
  const wc=lob?[96,92,84]:[64,68,78],fc=lob?[110,104,96]:[78,58,42];
  floorWalls(Q,-2.2,2.6,-3.2,1.4,2.6,{floorF:lob?null:plankF,noLeft:1,noBack:1,wall:wc,floor:fc});
  for(let z=-3.2;z<1.4-1e-6;z+=.6){const z2=Math.min(1.4,z+.6);if(z2<=.1+1e-6||z>=1.0-1e-6)quadW(Q,[[-2.2,0,z],[-2.2,2.6,z],[-2.2,2.6,z2],[-2.2,0,z2]],wc);else{if(z<.1)quadW(Q,[[-2.2,0,z],[-2.2,2.6,z],[-2.2,2.6,.1],[-2.2,0,.1]],wc);if(z2>1.0)quadW(Q,[[-2.2,0,1.0],[-2.2,2.6,1.0],[-2.2,2.6,z2],[-2.2,0,z2]],wc)}}
  quadW(Q,[[-2.2,2.05,.1],[-2.2,2.6,.1],[-2.2,2.6,1.0],[-2.2,2.05,1.0]],wc);
  // pared del fondo con la ventana (en el portal: buzones)
  const WX=[.3,1.5],WY=[.9,2.2];[[-2.2,WX[0],0,2.6],[WX[1],2.6,0,2.6],[WX[0],WX[1],0,WY[0]],[WX[0],WX[1],WY[1],2.6]].forEach(([a,b,y0,y1])=>quadW(Q,[[a,y0,1.4],[a,y1,1.4],[b,y1,1.4],[b,y0,1.4]],wc));
  if(!lob){const WP=[[WX[0],WY[1],1.39],[WX[1],WY[1],1.39],[WX[0],WY[0],1.39],[WX[1],WY[0],1.39]];Q.push({p:[WP[0],WP[1],WP[3],WP[2]],c:[0,0,0],a:0,bias:.04,f:(g,K)=>texQuad(g,K,WP,240,260,x=>{const sk=x.createLinearGradient(0,0,0,260);sk.addColorStop(0,'#0a0c14');sk.addColorStop(1,'#3a2416');x.fillStyle=sk;x.fillRect(0,0,240,260);
      x.fillStyle='#14121a';x.fillRect(0,120,240,140);for(let r=0;r<3;r++)for(let c=0;c<4;c++){if(hash(r*5+c)>.55){x.fillStyle='#e8a860';x.fillRect(12+c*58,136+r*40,22,26)}}const gl=x.createRadialGradient(170,250,5,170,250,160);gl.addColorStop(0,'rgba(255,170,90,.6)');gl.addColorStop(1,'rgba(255,170,90,0)');x.fillStyle=gl;x.fillRect(0,0,240,260);
      for(let i=0;i<40;i++){const yy=(hash(i*3)*260+t*60*(1+hash(i)))%260;x.fillStyle='rgba(200,220,255,.35)';x.fillRect(hash(i*7)*240,yy,2,8+hash(i)*10)}x.strokeStyle='#cfc8bc';x.lineWidth=8;x.strokeRect(0,0,240,260);x.beginPath();x.moveTo(120,0);x.lineTo(120,260);x.stroke()},false)});
    // cortinas: la izquierda se aparta cuando se asoma
    const cu=o.curtain||0;[[WX[0]-.12,WX[0]+.32-cu*.22,0],[WX[1]-.32,WX[1]+.12,1]].forEach(([a,b,j])=>{const P=[[a,2.35,1.33],[b,2.35,1.33],[a,.7,1.33],[b,.7,1.33]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.12,f:(g,K,it)=>texQuad(g,K,P,120,300,x=>{x.fillStyle='#5a3a3a';x.fillRect(0,0,120,300);for(let i=0;i<8;i++){x.fillStyle=`rgba(0,0,0,${.15+.15*Math.sin(i*1.7+(j?0:cu*6))})`;x.fillRect(i*15,0,8,300)}},{L:clamp(it.L*1.4+.05,0,1),fk:0,fc:[0,0,0]})})});
    // luz de la farola que entra por la ventana y se pinta en el suelo
    quadW(Q,[[WX[0]-.2,.004,.2],[WX[1]+.4,.004,.2],[WX[1]+.1,.004,1.2],[WX[0]-.05,.004,1.2]],[255,170,90].map(v=>v*.25),{e:1,a:.35,bias:-.1})}
  else{const MP=[[-1.9,1.9,1.39],[-.4,1.9,1.39],[-1.9,1.0,1.39],[-.4,1.0,1.39]];Q.push({p:[MP[0],MP[1],MP[3],MP[2]],c:[0,0,0],a:0,bias:.04,f:(g,K,it)=>texQuad(g,K,MP,300,180,x=>{x.fillStyle='#8a7a5a';x.fillRect(0,0,300,180);for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.fillStyle='#b8a878';x.fillRect(8+c*73,8+r*43,66,37);x.fillStyle='#2a2418';x.fillRect(14+c*73,14+r*43,40,5);x.fillStyle='#1a1a1a';x.font='700 12px Inter';x.fillText(`${r}º ${'ABCD'[c]}`,14+c*73,38+r*43)}},{L:clamp(it.L*1.4+.1,0,1),fk:0,fc:[0,0,0]})});
    for(let i=0;i<7;i++){const x0=1.4+i*.3,y=(i+1)*.18;cube(Q,S0,x0,x0+.3,0,y,.3,1.38,[120,112,100])}}
  // puerta de entrada con mirilla; interruptor (o pulsador de la escalera) a su lado
  hingedDoor(Q,{hx:-2.2,hz:1.0,w:.9,plane:'x',a:o.door||0,out:-1,under:o.under||0,feet:o.feet,col:lob?'#3a3026':'#5a4130',behind:lob?[60,44,30]:[24,20,16],behind2:[10,8,6],knobAtLeft:false,shake:o.shake});
  const sw=[-2.19,1.15,-.15];quadW(Q,[sw,sw,sw],[0,0,0],{a:0,bias:.3,f:(g,K)=>{const p=K.P(...sw);if(!p)return;const sc=K.F/p[2];g.save();g.translate(p[0],p[1]);g.transform(.55,.12,0,1,0,0);g.fillStyle='#d8d4cc';rr(g,-sc*.045,-sc*.06,sc*.09,sc*.12,sc*.01);g.fill();
    if(lob){g.fillStyle='#ff8a2a';rr(g,-sc*.025,-sc*.025,sc*.05,sc*.05,sc*.008);g.fill();g.restore();glowAt(g,p[0],p[1],sc*.25,[255,140,50],.6)}else{g.fillStyle='#bcb8b0';rr(g,-sc*.02,-sc*.035,sc*.04,sc*.07,sc*.006);g.fill();g.restore()}}});
  if(!lob){const ph=[-2.19,1.5,.55];QF.push({p:[ph,ph,ph],c:[0,0,0],a:0,f:(g,K)=>{const p=K.P(...ph);if(!p||(o.door||0)>.05)return;const sc=K.F/p[2];g.fillStyle='#c9a659';g.beginPath();g.ellipse(p[0],p[1],sc*.012,sc*.018,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.ellipse(p[0],p[1],sc*.006,sc*.01,0,0,7);g.fill()}});
    cube(Q,S0,-1.95,-1.0,0,.78,1.02,1.36,[60,42,30]);const bw=[-1.45,.8,1.2];quadW(Q,[bw,bw,bw],[0,0,0],{a:0,bias:.2,f:(g,K)=>{const p=K.P(...bw);if(!p)return;const sc=K.F/p[2];g.fillStyle='#3a5a6a';g.beginPath();g.ellipse(p[0],p[1],sc*.11,sc*.04,0,0,Math.PI);g.fill()}});
    cube(Q,S0,1.85,2.6,0,.42,-1.6,.5,[52,50,58]);cube(Q,S0,2.3,2.6,.42,.9,-1.6,.5,[46,44,52]);lineItem(Q,[[-2.05,1.7,-.6],[-2.05,1.0,-.6],[-2.0,.6,-.55]],[40,46,60],.22,{bias:.1})}
  if(o.extra)o.extra(Q,env,QF);
  const K=cam3(cam);drawWorld(g,K,Q,env);
  if(o.under){const p=K.P(-2.1,0,.55);if(p){g.save();g.globalCompositeOperation='lighter';g.translate(p[0],p[1]);g.scale(1,.3);glowAt(g,0,0,K.F*1.0/p[2],[255,180,100],.45*o.under);g.restore()}}
  return {K,env,QF}}
// ================== MÓVIL (vertical) ==================
const PCHAT=[];
function phoneV(g,t,k,o={}){g.fillStyle='#050507';g.fillRect(0,0,W,H);const on=t>LT(12)+.12;if(on){const gl=g.createRadialGradient(W/2,H*.45,50,W/2,H*.45,1100);gl.addColorStop(0,'rgba(90,130,190,.22)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(0,0,W,H)}
  const bz=PCHAT.some(c=>t>c[0]&&t<c[0]+.45)||(t>LT(12)+.12&&t<LT(12)+.6),sh=bz?Math.sin(t*95)*5:0;const zm=o.zoom||0;
  g.save();g.translate(W/2+sh+Math.sin(t*.8)*5,H*.5+Math.sin(t*1.1)*5);const zs=1+zm*1.35;g.scale(zs,zs);g.translate(zm*-30,zm*150);g.rotate(-.03);
  g.fillStyle='#b98a6e';rr(g,-420,300,190,520,90);g.fill();
  g.fillStyle='#0b0c0f';rr(g,-360,-700,720,1400,70);g.fill();g.fillStyle='#15171d';rr(g,-344,-684,688,1368,58);g.fill();g.save();rr(g,-332,-672,664,1344,50);g.clip();g.fillStyle=on?'#0e1117':'#030304';g.fillRect(-332,-672,664,1344);
  if(on&&t<LT(12)+1.5){g.fillStyle='#eef3f6';g.font='300 150px Inter';g.textAlign='center';g.fillText('23:14',0,-380);g.font='500 34px Inter';g.fillText('martes, 14 de noviembre',0,-320);g.fillStyle='rgba(40,44,54,.9)';rr(g,-300,-220,600,150,30);g.fill();g.fillStyle='#eef3f6';g.textAlign='left';g.font='700 30px Inter';g.fillText('+34 6·· ··· 731',-260,-160);g.font='500 30px Inter';g.fillStyle='#b8c0ca';g.fillText('📷 Foto',-260,-112)}
  else if(on){g.fillStyle='#1a1f29';g.fillRect(-332,-672,664,150);g.fillStyle='#5a6270';g.beginPath();g.arc(-250,-597,46,0,7);g.fill();g.fillStyle='#d8dde4';g.font='700 46px Inter';g.textAlign='center';g.fillText('?',-250,-581);g.textAlign='left';g.fillStyle='#eef3f6';g.font='700 38px Inter';g.fillText('+34 6·· ··· 731',-180,-604);g.fillStyle='#7f8a96';g.font='500 28px Inter';g.fillText('Número desconocido',-180,-566);
    let y=-470;PCHAT.forEach(c=>{if(t<c[0])return;if(c[1]==='foto'){g.fillStyle='#262c38';rr(g,-300,y,440,500,30);g.fill();g.save();rr(g,-286,y+14,412,472,20);g.clip();g.translate(-286,y+14);puddleArt(g,412,472,t,{flash:1,noKeys:1});g.restore();y+=520}
      else{g.font='500 38px Inter';const tw=g.measureText(c[2]).width;g.fillStyle='#262c38';rr(g,-300,y,Math.min(600,tw+56),84,30);g.fill();g.fillStyle='#fff';g.fillText(c[2],-272,y+55);y+=104}});
    const ty=PCHAT.find(c=>t>c[0]-1.1&&t<c[0]);if(ty){g.fillStyle='#262c38';rr(g,-300,y,140,70,30);g.fill();for(let q=0;q<3;q++){g.fillStyle=`rgba(220,230,240,${.4+.6*(Math.floor(t*4)%3===q)})`;g.beginPath();g.arc(-255+q*28,y+35,9,0,7);g.fill()}}}
  g.restore();g.fillStyle='#b98a6e';[[0,0],[0,90],[0,180]].forEach(([dx,dy],q)=>{rr(g,300+dx,-120+dy+q*10,120,70,34);g.fill()});g.restore();noise(g,.05,t)}

// ================== PERSONAJE Y CÁMARAS ==================
const ME=Object.assign({},NARR,{hoodUp:1,top:[44,48,60],pants:[34,40,58],shoe:[190,190,190],surf:'wet'});
const CP={x:23.6,y:1.5,z:-1.05,yaw:.62,pitch:-.08,F:1000},CL={x:.4,y:1.45,z:-2.6,yaw:-.45,pitch:-.06,F:900},
  CA={entry:{x:.5,y:1.45,z:-2.8,yaw:-.42,pitch:-.07,F:880},sw:{x:-.15,y:1.4,z:-2.0,yaw:-.62,pitch:-.05,F:1050},win:{x:-.75,y:1.5,z:-1.15,yaw:.42,pitch:-.03,F:1000},knock:{x:1.7,y:1.5,z:-2.7,yaw:-.55,pitch:-.07,F:900}};
const KEYF=t=>({x:25.8,y:0,z:.95});
// calle y portal
const HS=mkChar(ME,{x:8.2,z:1.1,hy:.93,f:1,lean:.04,head:1,tilt:.05,feet:[[8.26,.08],[8.12,.08]],hands:[L0(.05,.86),L0(.05,.86)],item:null,hs:'none',light:0},[
  {t:5.3,walk:{to:19.0,v:1.3,surf:'wet'}},
  {t:13.65,dur:.3,set:{lean:-.04,tilt:-.08}},
  {t:LT(5)-.5,dur:.45,flip:1,step:1,set:{f:-1,tilt:0},snd:[[.4,'step',{surf:'wet',soft:1}]]},
  {t:LT(6)-.35,dur:.4,flip:1,step:1,set:{f:1},snd:[[.35,'step',{surf:'wet',soft:1}]]},
  {t:LT(6)+.0,dur:.25,set:{hands:[{l:[.28,1.0],keep:1},null]},snd:[[.05,'cloth'],[.2,'keys']]},
  {t:LT(6)+.25,walk:{to:25.5,v:1.9,surf:'wet'}},
  {t:LT(7)+.3,dur:.45,set:{hands:[W0(25.93,1.05),null],lean:.08}},
  {t:LT(7)+2.35,dur:.18,ease:'lin',set:{hands:[W0(25.82,.95),null]}},
  {t:LT(7)+2.6,dur:.6,set:{hy:.52,lean:.5,feet:[[25.6,.08],[25.38,.08]],hands:[W0(25.8,.05),W0(25.55,.35)],tilt:.4},snd:[[.1,'cloth']]},
  {t:LT(8)+.75,dur:.5,set:{hy:.93,lean:.06,feet:[[25.58,.08],[25.44,.08]],hands:[L0(.25,1.0),L0(.05,.86)],tilt:.05},snd:[[.2,'cloth']]},
  {t:LT(8)+1.3,dur:.35,set:{hands:[W0(25.93,1.05),null]},snd:[[.32,'keyin'],[.55,'unlock']]},
  {t:LT(8)+1.75,dur:.3,set:{hands:[W0(26.15,1.08),null],lean:.12}}]);
function portalDoor(t){const a=LT(8)+1.75;return t<a?0:1.05*ease(clamp((t-a)/.35))}
// portal por dentro
const HL=mkChar(ME,{x:-2.05,z:.55,hy:.93,f:1,lean:.08,head:1,tilt:.05,feet:[[-2.0,.08],[-2.12,.08]],hands:[L0(.25,1.0),L0(.05,.86)],item:null,hs:'none',light:0},[
  {t:LT(8)+2.05,walk:{to:-1.5,v:1.4,surf:'stone'}},
  {t:LT(8)+2.45,dur:.25,flip:1,step:1,set:{f:-1}},
  {t:LT(8)+2.65,dur:.22,ease:'lin',set:{hands:[touch(CL,[-2.2+Math.sin(.9)*.5,1.1,1.0-Math.cos(.9)*.5],.55),null],lean:.2}},
  {t:LT(8)+3.0,dur:.3,flip:1,step:1,set:{f:1,lean:.03,hands:[L0(.25,1.0),L0(.05,.86)]}},
  {t:LT(8)+3.3,walk:{to:1.3,v:1.7,surf:'stone'}}]);
function lobbyDoor(t){const a=LT(8)+2.7;if(t<a)return 1.0;return 1.0*(1-clamp((t-a)/.25)**2)}
// su piso
const HA=mkChar(Object.assign({},ME,{surf:'wood'}),{x:-2.0,z:.5,hy:.93,f:1,lean:.06,head:1,tilt:.05,feet:[[-1.95,.08],[-2.08,.08]],hands:[L0(.25,1.0),L0(.05,.86)],item:null,hs:'none',light:0},[
  {t:LT(9)+.05,walk:{to:-1.45,v:1.2,surf:'wood'}},
  {t:LT(9)+.55,dur:.3,flip:1,step:1,set:{f:-1}},
  {t:LT(9)+.85,dur:.3,set:{hands:[touch(CA.entry,[-2.2+Math.sin(1.0)*.6,1.05,1.0-Math.cos(1.0)*.6],.5),null],lean:.12}},
  {t:LT(9)+1.4,dur:.3,set:{hands:[touch(CA.entry,[-2.19,1.0,.22],.5),null],lean:.08}},
  {t:LT(10)+.1,dur:.55,set:{hands:[touch(CA.sw,[-2.19,1.15,-.15],.5),null],lean:.05,tilt:-.05}},
  {t:LT(10)+1.4,dur:.4,set:{hands:[L0(.05,.86),null]}},
  {t:LT(10)+1.85,dur:.35,flip:1,step:1,set:{f:1,tilt:.05}},
  {t:LT(10)+2.2,walk:{to:.15,z:.95,v:1.15,surf:'wood',creak:1}},
  {t:LT(11)+.0,dur:.4,set:{hands:[touch(CA.win,[.45,1.45,1.32],.95),null],lean:.1},snd:[[.2,'rings']]},
  {t:LT(15)-.45,dur:.45,flip:1,step:1,set:{f:-1,hands:[L0(.05,.86),null],lean:0},snd:[[.1,'cloth']]},
  {t:LT(15)+1.7,dur:.25,set:{lean:-.06,scared:1}}]);
function aptDoor(t){const a=LT(9)+.95;if(t<a)return 1.25;return 1.25*(1-clamp((t-a)/.4)**2)}
function curtain(t){return t<LT(11)+.1?0:ease(clamp((t-LT(11)-.1)/.4))}
// llaves y llavero
function keysPos(t,st){const hand=()=>{const h=handW(st,st.hands[0]);return [h[0],h[1],st.z]};const T0=LT(6)+.05,TD=LT(7)+2.4,TL=TD+.35,TP=LT(8)+.15;
  if(t<T0)return null;if(t<TD)return {p:hand(),tag:1,hang:1};if(t<TL){const k=(t-TD)/(TL-TD);return {p:[lerp(25.86,25.8,k),lerp(.98,0,k*k),lerp(1.1,.95,k)],tag:1,spin:k*5}}
  if(t<TP)return {p:[25.8,0,.95],tag:0,ground:1};return {p:hand(),tag:0,hang:1}}
function tagPos(t){const TL=LT(7)+2.75;if(t<TL)return null;const k=ease(clamp((t-TL)/.35));return [lerp(25.8,25.62,k),0,lerp(.95,.78,k)]}
function drawKeys(g,K,kp,t){const a=K.P(kp.p[0],kp.p[1]+(kp.ground?.01:0),kp.p[2]);if(!a)return;const sc=K.F/a[2]*.0009;g.save();g.translate(a[0],a[1]);g.scale(sc,sc*(kp.ground?.5:1));g.rotate(kp.spin||(kp.ground?.3:Math.sin(t*7)*.2));ring(g,30);[[-.4],[.3],[1.0]].forEach(([r],i)=>{g.save();g.rotate(r);g.translate(26,0);keyShape(g,130,i===1?['#f0d070','#c9a040','#7a5a20']:['#f2f4f8','#b4b8c0','#5a5e66']);g.restore()});
  if(kp.tag){g.translate(-10,110);g.rotate(-.3+Math.sin(t*6)*.3);g.scale(.8,.8);tagShape(g,t)}g.restore()}
function drawTag(g,K,p,t){const a=K.P(p[0],p[1]+.005,p[2]);if(!a)return;const sc=K.F/a[2]*.0009;g.save();g.translate(a[0],a[1]);g.scale(sc*.8,sc*.4);g.rotate(.5);tagShape(g,t);g.restore();g.save();g.globalCompositeOperation='lighter';glowAt(g,a[0],a[1],K.F*.08/a[2],[255,80,80],.25);g.restore()}
const lampSrc=(K,t)=>lsrc(K,LAMPS.map((lx,i)=>[lx,4.2,-.4,[255,180,100],.22*lampOn(i,t)]));

// ================== PLANOS ==================
function streetShot(g,t,cam,o={}){const st=charState(HS,t,{breath:1,shake:t>LT(7)+.6&&t<LT(7)+2.4?.008:0});const r=streetSet(g,t,cam,{door:portalDoor(t)});const K=r.K,KS=KX(K,SY);
  const tg=tagPos(t);if(tg&&t<LT(9))drawTag(g,KS,tg,t);const kp=keysPos(t,st);if(kp&&kp.ground)drawKeys(g,KS,kp,t);
  if(!o.noChar){drawPerson(g,KS,st,ME,{dark:.3,src:lampSrc(K,t)},t);if(kp&&!kp.ground&&!o.noKeys&&t>LT(7))drawKeys(g,KS,kp,t)}
  drawWorld(g,K,r.QF,r.env);rain(g,t,K);return K}
function trackCam(t,dz=-2.9){const x=evalChar(HS,t).x;return {x:x+.35,y:1.5,z:dz,yaw:0,pitch:-.04,F:960}}
function lookShot(g,t,ks){const F=lerp(1000,2300,ease(clamp((ks-.4)/3.2)));const cam=hh(t,{x:19.3,y:1.6,z:1.1,yaw:-Math.PI/2,pitch:.005,F},.6);const r=streetSet(g,t,cam,{});const K=r.K;
  const on=lampOn(2,t);const a=K.P(2.6,SY,1.5),b=K.P(2.6,SY+1.85,1.5);if(a&&b&&on>.1){stalkerFront(g,a[0],a[1],a[1]-b[1],t,{rim:.4*on})}else if(a&&b){g.save();g.globalAlpha=.25;stalkerFront(g,a[0],a[1],a[1]-b[1],t,{rim:0});g.restore()}
  rain(g,t,K,{a:.28})}
function hookShot(g,t,ks){const cam=hh(t,{x:9.5+ks*.35,y:1.6,z:-2.6,yaw:1.47,pitch:.3,F:1080},.5);const r=streetSet(g,t,cam,{});rain(g,t,r.K,{a:.3});
  const p=r.K.P(PX-.01,10.3,.95);if(p&&ks>1.4){const a=clamp((ks-1.4)/.4)*(.6+.4*Math.sin(t*6));g.save();g.strokeStyle=`rgba(255,40,40,${a})`;g.lineWidth=6;g.beginPath();g.arc(p[0],p[1],70+Math.sin(t*4)*4,0,7);g.stroke();g.restore()}}
function lobbyShot(g,t){const st=charState(HL,t,{breath:1});const r=aptSet(g,t,hh(t,CL,.6),{lobby:1,door:lobbyDoor(t)});const K=r.K;const kp={p:(()=>{const h=handW(st,st.hands[0]);return [h[0],h[1],st.z]})(),tag:0};
  drawPerson(g,K,st,ME,{dark:.32,src:lsrc(K,[[-2.6,1.5,.55,[255,170,90],.2],[-2.19,1.15,-.15,[255,140,50],.12]])},t);drawKeys(g,K,kp,t);drawWorld(g,K,r.QF,r.env)}
function aptShot(g,t,cam,o={}){const st=charState(HA,t,{breath:1,shake:(t>LT(10)+.6&&t<LT(10)+1.4)?.006:0});const un=stairLight(t);let shk=0;KNOCKS.forEach(k=>{const d=t-k;if(d>0&&d<.3)shk+=.012*Math.exp(-d*14)});
  const r=aptSet(g,t,hh(t,cam,o.hand??.8),{door:aptDoor(t),curtain:curtain(t),under:un,feet:un?[.3,.58]:null,shake:shk});const K=r.K;
  drawPerson(g,K,st,Object.assign({},ME,{surf:'wood'}),{dark:.34,src:lsrc(K,[[.9,1.6,1.3,[255,170,90],.2],[-2.1,.1,.55,[255,190,110],.25*un]])},t);drawWorld(g,K,r.QF,r.env);return K}
const KNOCKS=[LT(15)+1.65,LT(15)+2.1,LT(15)+2.55];
const SC={
  hook:(g,t,ks)=>hookShot(g,t,ks),
  hook2:(g,t,ks)=>hook2Shot(g,t,ks),
  street:(g,t)=>streetShot(g,t,hh(t,trackCam(t))),
  look:(g,t,ks)=>lookShot(g,t,ks),
  keys:(g,t,ks)=>ks<1.6?keysInsert(g,t,ks):streetShot(g,t,hh(t,trackCam(t,-3.1))),
  portal:(g,t,ks)=>streetShot(g,t,hh(t,CP,.7)),
  portal2:(g,t,ks)=>t<LT(8)+2.05?streetShot(g,t,hh(t,CP,.7)):lobbyShot(g,t),
  apt:(g,t,ks)=>t<LT(9)+1.45?aptShot(g,t,CA.entry):lockInsert(g,t,ks),
  switch:(g,t,ks)=>t<LT(10)+1.75?aptShot(g,t,CA.sw,{hand:.4}):aptShot(g,t,CA.entry),
  window:(g,t,ks)=>{if(t<LT(11)+.65)return aptShot(g,t,CA.win);const k=t-LT(11)-.65;const r=streetSet(g,t,hh(t,{x:25.8,y:10.35,z:.9,yaw:-Math.PI/2-.12+Math.sin(t*.4)*.02,pitch:-.42,F:760+k*25},.4),{});rain(g,t,r.K,{a:.3});
    g.save();const cg=g.createLinearGradient(0,0,W*.22,0);cg.addColorStop(0,'rgba(30,14,14,.97)');cg.addColorStop(1,'rgba(30,14,14,0)');g.fillStyle=cg;g.fillRect(0,0,W*.22,H);g.restore()},
  phone:(g,t,ks)=>phoneV(g,t,ks),
  phone2:(g,t,ks)=>phoneV(g,t,ks,{zoom:ease(clamp(ks/1.4))}),
  knock:(g,t)=>aptShot(g,t,CA.knock),
  under:(g,t,ks)=>underInsert(g,t,ks),
};
PCHAT.push([LT(12)+1.7,'foto'],[LT(13)+.15,'txt','Buena idea, lo de la luz.'],[LT(13)+1.45,'txt','Pero se te cayó esto.']);
window.COVER_AT=LT(5)+2.0;window.DATE=(L,t)=>{const m=Math.floor(t/12);return 'PM 11:'+String(Math.min(59,2+m)).padStart(2,'0')};
window.GLITCH=(t,L,k)=>{if(L.scene==='look'&&t>LT(5)+2.2&&t<LT(5)+3.1)return .4;if(L.scene==='under'&&k<.4)return .5;return 0};
// sonido: ambientes, pasos del que le sigue (un instante después de los suyos) y cada objeto
{const ex=[[0,'zone',{kind:'rain',end:LT(8)+2.05}],[LT(8)+2.05,'zone',{kind:'indoor',end:TL.dur}],[LT(11)+.65,'rainwin',{end:LT(12)}]];
  const mine=SNDS.filter(([t,ty,o])=>ty==='step'&&o.surf==='wet');mine.forEach(([t])=>{if(t>LT(3)-.3&&t<13.7)ex.push([t+.24,'step',{surf:'boot',gain:.5,far:1}]);if(t>LT(6)+.3&&t<LT(7)+.2)ex.push([t+.19,'step',{surf:'boot',gain:.6,far:1}])});
  ex.push([13.61+.38,'step',{surf:'boot',gain:.5,far:1}],[13.61+.86,'step',{surf:'boot',gain:.45,far:1}]);
  ex.push([LT(4)+1.0,'heart',{end:LT(7)+.5,bpm0:88,bpm1:130}],[LT(5)+2.2,'buzzon'],[LT(5)+2.65,'buzzon'],[LT(7)+2.75,'keydrop'],[LT(8)+.15,'keys'],[LT(8)+1.75,'creak'],[LT(8)+2.95,'slam']);
  for(let q=0;q<7;q++)ex.push([LT(8)+3.95+q*.27,'step',{surf:'stone',gain:.5}]);
  ex.push([LT(9)+1.35,'doorclose'],[LT(9)+1.75,'keyturn'],[LT(9)+2.25,'keyturn'],[LT(12)+.15,'buzz'],[LT(12)+.2,'notify'],[LT(12)+1.5,'ptap']);
  PCHAT.forEach(c=>{ex.push([c[0],'buzz'],[c[0]+.05,'notify'])});
  [-2.6,-2.05,-1.5].forEach(d=>ex.push([LT(15)+d,'step',{surf:'boot',gain:.42,far:1}]));ex.push([LT(15)-.7,'timer'],[LT(16)+.1,'paper'],[LT(16)+3.3,'timeroff'],[LT(14)+.2,'heart',{end:LT(16)+3.3,bpm0:95,bpm1:140}]);
  KNOCKS.forEach(k=>ex.push([k,'knock',{}]));
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
function osd(g,t,date){g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,15,0,7);g.fill();g.fillStyle='rgba(240,240,232,.9)';g.fillText('REC',114,270);
  g.textAlign='right';g.fillText(date,W-70,270);g.font='46px VT';g.fillText('14 NOV',W-70,322);g.restore()}
