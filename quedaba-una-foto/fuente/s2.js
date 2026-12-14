// S2 · "QUEDABA UNA FOTO" — short vertical de terror (historia original del canal).
// Cada objeto cuenta: la cámara desechable, la nota, las fotos reveladas, el contador, el piloto del flash, la puerta y el pasillo.
// Cada destello del flash enseña algo más cerca. Cada acción tiene su sonido.
window.CINE=1;window.GRADE='rgba(120,140,255,.04)';window.COVER_TEXT=['QUEDABA','*UNA FOTO*'];window.NOZOOM_ALL=1;window.SUBS=1;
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
// ================== LA CÁMARA DESECHABLE ==================
// vista trasera: visor, piloto del flash, ventanita del contador y rueda de arrastre
function camBack(g,cx,cy,s,o={}){g.save();g.translate(cx,cy);g.scale(s,s);g.rotate(o.rot||0);
  g.fillStyle='rgba(0,0,0,.55)';g.filter='blur(18px)';rr(g,-380,-190,780,420,50);g.fill();g.filter='none';
  const yb=g.createLinearGradient(0,-210,0,210);yb.addColorStop(0,'#f6c62a');yb.addColorStop(.55,'#e0a812');yb.addColorStop(1,'#a87808');g.fillStyle=yb;rr(g,-400,-210,800,420,46);g.fill();
  g.fillStyle='#111214';rr(g,-400,-40,800,120,10);g.fill();g.fillStyle='#e8e2d0';g.font='800 64px Inter';g.textAlign='left';g.fillText('LUMA',-370,48);g.fillStyle='#e0262a';g.font='800 44px Inter';g.fillText('400',-190,46);g.fillStyle='#e8e2d0';g.font='700 30px Inter';g.fillText('FLASH · 27 EXP',60,42);
  for(let i=0;i<40;i++){g.strokeStyle=`rgba(90,60,0,${.08+hash(i)*.12})`;g.lineWidth=1+hash(i*3)*2;g.beginPath();const x=-390+hash(i*7)*760,y=-200+hash(i*5)*400;g.moveTo(x,y);g.lineTo(x+20+hash(i)*60,y+hash(i*9)*6);g.stroke()}
  // visor
  g.fillStyle='#1a1b1e';rr(g,-330,-170,170,100,16);g.fill();const vg=g.createLinearGradient(-320,-160,-170,-80);vg.addColorStop(0,'#3a4a5a');vg.addColorStop(.5,'#0a0e12');vg.addColorStop(1,'#1a2430');g.fillStyle=vg;rr(g,-312,-154,134,68,10);g.fill();g.fillStyle='rgba(255,255,255,.25)';rr(g,-300,-148,50,14,6);g.fill();
  // piloto del flash
  const led=o.led||0;g.fillStyle=led>0?`rgb(${180+75*led|0},${60+70*led|0},20)`:'#3a2a1a';g.beginPath();g.arc(-110,-120,18,0,7);g.fill();if(led>0){g.save();g.globalCompositeOperation='lighter';glowAt(g,-110,-120,90,[255,140,40],.75*led);g.restore()}
  g.fillStyle='#2a2a2a';g.font='700 20px Inter';g.fillText('READY',-140,-84);
  // contador
  g.fillStyle='#0d0d0e';g.beginPath();g.arc(170,-120,52,0,7);g.fill();g.fillStyle='#1c1c1e';g.beginPath();g.arc(170,-120,44,0,7);g.fill();const cnt=String(o.count??1);const dr=o.countRoll||0;
  g.save();g.beginPath();g.arc(170,-120,40,0,7);g.clip();g.fillStyle='#f2ede0';g.font='800 54px Inter';g.textAlign='center';g.fillText(cnt,170,-100+dr*60);if(dr){g.fillText(o.countPrev??'0',170,-100+dr*60-60)}g.restore();g.strokeStyle='#e0262a';g.lineWidth=4;g.beginPath();g.moveTo(170,-170);g.lineTo(170,-162);g.stroke();
  // rueda de arrastre (gira)
  const ph=o.wheel||0;g.save();g.beginPath();rr(g,300,-210,96,170,14);g.clip();g.fillStyle='#202124';g.fillRect(300,-210,96,170);for(let i=-2;i<14;i++){const y=-210+((i*14+ph*14)%180+180)%180;g.fillStyle=i%2?'#3a3b3f':'#0e0f11';g.fillRect(300,y,96,7)}const wg=g.createLinearGradient(300,0,396,0);wg.addColorStop(0,'rgba(0,0,0,.6)');wg.addColorStop(.5,'rgba(255,255,255,.12)');wg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=wg;g.fillRect(300,-210,96,170);g.restore();
  // pegatina, nota y desgaste
  if(o.note){g.save();g.translate(-40,120);g.rotate(-.05);g.fillStyle='#f4efe0';g.fillRect(-250,-60,500,140);g.fillStyle='rgba(200,200,190,.55)';g.fillRect(-60,-80,120,40);g.fillStyle='#14141a';g.font='italic 600 52px Inter';g.textAlign='center';g.fillText('Revela las demás.',0,30);g.restore()}
  g.restore()}
// vista frontal pequeña (en la mesilla o en la mano)
function camFront(g,cx,cy,s,o={}){g.save();g.translate(cx,cy);g.scale(s,s);g.rotate(o.rot||0);const yb=g.createLinearGradient(0,-60,0,60);yb.addColorStop(0,'#f6c62a');yb.addColorStop(1,'#a87808');g.fillStyle=yb;rr(g,-110,-60,220,120,14);g.fill();g.fillStyle='#111214';g.fillRect(-110,-8,220,30);
  g.fillStyle='#0a0a0c';g.beginPath();g.arc(-10,0,34,0,7);g.fill();const lg=g.createRadialGradient(-18,-8,2,-10,0,30);lg.addColorStop(0,'#5a6a80');lg.addColorStop(1,'#05070a');g.fillStyle=lg;g.beginPath();g.arc(-10,0,26,0,7);g.fill();
  g.fillStyle=o.fire?'#ffffff':'#d8dde2';g.fillRect(48,-50,52,30);if(o.fire){g.save();g.globalCompositeOperation='lighter';glowAt(g,74,-35,260,[230,240,255],.9*o.fire);g.restore()}g.fillStyle='#1a1b1e';g.fillRect(-90,-50,40,22);
  if(o.led){g.fillStyle='#ff8a20';g.beginPath();g.arc(84,40,6,0,7);g.fill();g.save();g.globalCompositeOperation='lighter';glowAt(g,84,40,40,[255,140,40],.7*o.led);g.restore()}g.restore()}

// ================== EL FOTÓGRAFO (de frente, con su cámara) ==================
function photographer(g,x,fy,h,t,o={}){const s=h/100;g.save();g.translate(x,fy);const lit=o.lit??1;
  if(o.shadow){g.save();g.translate(o.shadow[0]*s,o.shadow[1]*s);g.fillStyle='rgba(0,0,0,.55)';g.filter='blur(6px)';g.beginPath();g.ellipse(0,-50*s,15*s,50*s,0,0,7);g.ellipse(0,-92*s,8*s,10*s,0,0,7);g.fill();g.restore()}
  g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.ellipse(0,0,14*s,2.6*s,0,0,7);g.fill();
  const sk=rgbm([226,222,214],lit),coatC=rgbm([34,34,38],lit*1.3),dk=rgbm([10,10,12],1);
  g.fillStyle=rgbm([20,20,22],lit);g.fillRect(-5*s,-30*s,4*s,29*s);g.fillRect(1*s,-30*s,4*s,29*s);g.fillStyle=dk;g.fillRect(-6*s,-2*s,6*s,2*s);g.fillRect(.5*s,-2*s,6*s,2*s);
  const cg=g.createLinearGradient(-13*s,0,13*s,0);cg.addColorStop(0,dk);cg.addColorStop(.5,coatC);cg.addColorStop(1,dk);g.fillStyle=cg;g.beginPath();g.moveTo(-10*s,-82*s);g.quadraticCurveTo(0,-85*s,10*s,-82*s);g.lineTo(13*s,-28*s);g.lineTo(-13*s,-28*s);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=.8*s;g.beginPath();g.moveTo(0,-80*s);g.lineTo(-1*s,-28*s);g.stroke();
  // brazos doblados sosteniendo la cámara a la altura del pecho
  g.fillStyle=coatC;[-1,1].forEach(d=>{g.beginPath();g.moveTo(d*9.5*s,-80*s);g.quadraticCurveTo(d*14*s,-70*s,d*12*s,-60*s);g.lineTo(d*6*s,-61*s);g.lineTo(d*7*s,-78*s);g.closePath();g.fill()});
  g.fillStyle=sk;[-1,1].forEach(d=>{g.beginPath();g.ellipse(d*6.5*s,-61*s,2.4*s,2*s,0,0,7);g.fill();for(let f=0;f<3;f++){g.beginPath();g.ellipse(d*(4.6+f*.2)*s,(-63.2+f*1.6)*s,1.4*s,.7*s,0,0,7);g.fill()}});
  g.save();g.translate(0,-62*s);const yb=g.createLinearGradient(0,-4*s,0,4*s);yb.addColorStop(0,rgbm([246,198,42],lit));yb.addColorStop(1,rgbm([168,120,8],lit));g.fillStyle=yb;rr(g,-6.5*s,-3.6*s,13*s,7.2*s,.8*s);g.fill();g.fillStyle='#050506';g.beginPath();g.arc(-.6*s,0,2*s,0,7);g.fill();g.fillStyle=o.fire?'#fff':rgbm([215,220,226],lit);g.fillRect(2.6*s,-3*s,3*s,1.8*s);
  if(o.fire){g.globalCompositeOperation='lighter';glowAt(g,4*s,-2*s,40*s,[235,240,255],o.fire)}g.restore();
  // cabeza: pálida, pelo largo y lacio, ojos rojos por el flash
  g.save();g.translate(1*s,-91*s);g.rotate(o.tilt??.12);g.fillStyle=sk;g.beginPath();g.ellipse(0,0,5.2*s,7.4*s,0,0,7);g.fill();g.fillStyle=rgbm([200,196,188],lit);g.fillRect(-1.8*s,5*s,3.6*s,5*s);
  g.fillStyle='#0c0b0c';g.beginPath();g.moveTo(-5.8*s,-2*s);g.quadraticCurveTo(-6.5*s,-9*s,0,-8.4*s);g.quadraticCurveTo(6.5*s,-9*s,5.8*s,-2*s);g.lineTo(6.2*s,12*s);g.lineTo(4.2*s,12*s);g.lineTo(4.4*s,-3*s);g.quadraticCurveTo(0,-6*s,-4.4*s,-3*s);g.lineTo(-4.2*s,12*s);g.lineTo(-6.2*s,12*s);g.closePath();g.fill();
  [-1,1].forEach(d=>{g.fillStyle='rgba(30,20,22,.85)';g.beginPath();g.ellipse(d*2*s,-.5*s,1.5*s,1.1*s,0,0,7);g.fill();if(o.redeye){g.fillStyle='#ff2a1a';g.shadowColor='#ff2a1a';g.shadowBlur=5*s;g.beginPath();g.arc(d*2*s,-.4*s,.62*s,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(d*2*s+.2*s,-.6*s,.18*s,0,7);g.fill()}});
  g.strokeStyle='rgba(60,30,30,.7)';g.lineWidth=.45*s;g.beginPath();g.moveTo(-1.6*s,3.6*s);g.quadraticCurveTo(0,4.1*s,1.6*s,3.6*s);g.stroke();g.restore();g.restore()}

// ================== DORMITORIO Y PASILLO ==================
// habitación x -2..2.4, z -3..1.4; la puerta está en la pared izquierda (z -2.15..-1.25), justo enfrente de la cama,
// y el pasillo sigue recto hacia -x hasta la puerta de la calle (x -6.5)
const DZ=[-2.15,-1.25],CZ2=[-2.4,-1.0],CXE=-6.5;
function roomSet(g,t,cam,o={}){if(!o.noClear){g.fillStyle='#000';g.fillRect(0,0,W,H)}const Q=[],QF=[];const lamp=o.lamp||0,fl=o.flash;
  const env={lights:[],amb:fl?.0:.012,fall:fl?.3:.55,tint:fl?[.96,1,1.08]:[.82,.9,1.18],max:fl?2.4:1.5};
  if(fl)env.lights.push({x:fl.x,y:fl.y,z:fl.z,i:fl.i||7,on:1});else{env.lights.push({x:2.9,y:1.6,z:.3,i:.8,on:1});env.lights.push({x:-4.2,y:1.4,z:-2.9,i:.35,on:1});if(lamp)env.lights.push({x:2.08,y:1.0,z:-.7,i:1.5*lamp,on:1})}
  const wc=[86,92,104],fc=[100,76,56],hc=[92,88,84];
  floorWalls(Q,-2.0,2.4,-3.0,1.4,2.5,{floorF:plankF,noLeft:1,noRight:1,wall:wc,floor:fc});
  // pared izquierda con el hueco de la puerta
  [[-3,DZ[0],0,2.5],[DZ[1],1.4,0,2.5],[DZ[0],DZ[1],2.05,2.5]].forEach(([z0,z1,y0,y1])=>quadW(Q,[[-2.0,y0,z0],[-2.0,y1,z0],[-2.0,y1,z1],[-2.0,y0,z1]],wc));
  hingedDoor(Q,{hx:-2.0,hz:DZ[1],w:.9,plane:'x',a:o.door??1.42,out:-1,col:'#d8d0c0',noBehind:1,knobAtLeft:false});
  // pared derecha con ventana (luz de luna)
  [[-3,-.3,0,2.5],[.9,1.4,0,2.5],[-.3,.9,0,.9],[-.3,.9,2.0,2.5]].forEach(([z0,z1,y0,y1])=>quadW(Q,[[2.4,y0,z1],[2.4,y1,z1],[2.4,y1,z0],[2.4,y0,z0]],wc));
  const WP=[[2.39,2.0,.9],[2.39,2.0,-.3],[2.39,.9,.9],[2.39,.9,-.3]];Q.push({p:[WP[0],WP[1],WP[3],WP[2]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>texQuad(g,K,WP,200,180,x=>{const sk=x.createLinearGradient(0,0,0,180);sk.addColorStop(0,'#0a1426');sk.addColorStop(1,'#1a2a44');x.fillStyle=sk;x.fillRect(0,0,200,180);x.fillStyle='#e8ecf4';x.beginPath();x.arc(140,48,18,0,7);x.fill();const mg=x.createRadialGradient(140,48,10,140,48,80);mg.addColorStop(0,'rgba(200,215,255,.35)');mg.addColorStop(1,'rgba(200,215,255,0)');x.fillStyle=mg;x.fillRect(0,0,200,180);x.fillStyle='#05070c';x.beginPath();x.moveTo(0,150);x.lineTo(40,120);x.lineTo(70,135);x.lineTo(120,110);x.lineTo(200,128);x.lineTo(200,180);x.lineTo(0,180);x.fill();x.strokeStyle='#cfd4dc';x.lineWidth=7;x.strokeRect(0,0,200,180);x.beginPath();x.moveTo(100,0);x.lineTo(100,180);x.stroke();x.fillStyle='rgba(170,180,200,.8)';x.fillRect(0,0,28,180);x.fillRect(172,0,28,180)},fl?{L:.12,fk:0,fc:[0,0,0]}:false)});
  if(!fl)quadW(Q,[[2.38,.005,.95],[1.2,.005,1.1],[1.0,.005,-.4],[2.38,.005,-.35]],[120,140,200].map(v=>v*.35),{e:1,a:.35,bias:-.1});
  // pasillo recto hacia -x
  for(let x=CXE;x<-2.0-1e-6;x+=.75){const x2=Math.min(-2.0,x+.75);quadW(Q,[[x,0,CZ2[1]],[x2,0,CZ2[1]],[x2,0,CZ2[0]],[x,0,CZ2[0]]],fc,{f:plankF,bias:-.2});quadW(Q,[[x,2.5,CZ2[0]],[x2,2.5,CZ2[0]],[x2,2.5,CZ2[1]],[x,2.5,CZ2[1]]],[30,30,34]);
    quadW(Q,[[x,0,CZ2[1]],[x,2.5,CZ2[1]],[x2,2.5,CZ2[1]],[x2,0,CZ2[1]]],hc);
    if(x2<=-4.6+1e-6||x>=-3.8-1e-6)quadW(Q,[[x2,0,CZ2[0]],[x2,2.5,CZ2[0]],[x,2.5,CZ2[0]],[x,0,CZ2[0]]],hc);else{quadW(Q,[[x2,0,CZ2[0]],[x2,1.0,CZ2[0]],[x,1.0,CZ2[0]],[x,0,CZ2[0]]],hc);quadW(Q,[[x2,1.9,CZ2[0]],[x2,2.5,CZ2[0]],[x,2.5,CZ2[0]],[x,1.9,CZ2[0]]],hc)}}
  const LW=[[-3.8,1.9,CZ2[0]+.01],[-4.6,1.9,CZ2[0]+.01],[-3.8,1.0,CZ2[0]+.01],[-4.6,1.0,CZ2[0]+.01]];Q.push({p:[LW[0],LW[1],LW[3],LW[2]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>texQuad(g,K,LW,120,120,x=>{x.fillStyle='#14203a';x.fillRect(0,0,120,120);x.fillStyle='rgba(220,230,255,.5)';x.beginPath();x.arc(80,34,10,0,7);x.fill();x.strokeStyle='#bfc4cc';x.lineWidth=6;x.strokeRect(0,0,120,120);x.beginPath();x.moveTo(60,0);x.lineTo(60,120);x.stroke()},fl?{L:.12,fk:0,fc:[0,0,0]}:false)});
  if(!fl)quadW(Q,[[-4.7,.004,CZ2[0]],[-3.8,.004,CZ2[0]],[-3.6,.004,CZ2[1]],[-4.4,.004,CZ2[1]]],[130,150,210].map(v=>v*.32),{e:1,a:.3,bias:-.1});
  // puerta de la calle al fondo, perchero y cuadro
  quadW(Q,[[CXE,0,CZ2[1]],[CXE,2.5,CZ2[1]],[CXE,2.5,CZ2[0]],[CXE,0,CZ2[0]]],hc);const FD=[[CXE+.01,2.05,CZ2[1]-.25],[CXE+.01,2.05,CZ2[0]+.25],[CXE+.01,0,CZ2[1]-.25],[CXE+.01,0,CZ2[0]+.25]];
  Q.push({p:[FD[0],FD[1],FD[3],FD[2]],c:[0,0,0],a:0,bias:.05,f:(g,K,it)=>texQuad(g,K,FD,300,690,x=>{doorTex(x,'#4a3424');x.fillStyle='#c9a659';x.beginPath();x.arc(250,345,14,0,7);x.fill();x.beginPath();x.arc(150,180,6,0,7);x.fill()},{L:clamp(it.L*1.3+.03,0,1),fk:0,fc:[0,0,0]})});
  lineItem(Q,[[-5.6,1.75,CZ2[1]-.05],[-5.6,1.55,CZ2[1]-.2],[-5.55,1.0,CZ2[1]-.25]],[40,40,46],.16,{bias:.1});
  const PF=[[-2.9,1.75,CZ2[1]-.01],[-3.4,1.75,CZ2[1]-.01],[-2.9,1.35,CZ2[1]-.01],[-3.4,1.35,CZ2[1]-.01]];Q.push({p:[PF[0],PF[1],PF[3],PF[2]],c:[0,0,0],a:0,bias:.05,f:(g,K,it)=>texQuad(g,K,PF,100,80,x=>{x.fillStyle='#2a1a10';x.fillRect(0,0,100,80);x.fillStyle='#6a7a8a';x.fillRect(8,8,84,64);x.fillStyle='#d8c0a0';x.beginPath();x.arc(36,40,12,0,7);x.arc(62,42,10,0,7);x.fill()},{L:clamp(it.L*1.3+.05,0,1),fk:0,fc:[0,0,0]})});
  // cama (cabecero contra la pared derecha), mesilla con lámpara, silla con ropa, póster, alfombra
  cube(Q,S0,0,2.25,0,.36,-2.4,-1.0,[92,64,44]);cube(Q,S0,0,2.25,.36,.55,-2.38,-1.02,[222,222,214]);cube(Q,S0,2.25,2.38,0,1.15,-2.45,-.95,[80,56,38]);cube(Q,S0,1.75,2.2,.55,.68,-2.2,-1.25,[236,236,228]);
  cube(Q,S0,1.86,2.32,0,.55,-.98,-.45,[86,60,42]);cube(Q,S0,1.88,2.3,.5,.53,-1.0,-.43,[70,48,34]);
  const lp=[2.1,.95,-.68];quadW(Q,[lp,lp,lp],[0,0,0],{a:0,bias:.4,f:(g,K)=>{const a=K.P(...lp),b=K.P(2.1,.55,-.68);if(!a||!b)return;const sc=K.F/a[2];g.strokeStyle='#2a2a2e';g.lineWidth=Math.max(1,sc*.015);g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(a[0],a[1]+sc*.1);g.stroke();g.fillStyle=lamp?'#f6dcaa':(fl?'#d8d0c0':'#3a342c');g.beginPath();g.moveTo(a[0]-sc*.1,a[1]+sc*.1);g.lineTo(a[0]+sc*.1,a[1]+sc*.1);g.lineTo(a[0]+sc*.07,a[1]-sc*.06);g.lineTo(a[0]-sc*.07,a[1]-sc*.06);g.closePath();g.fill();if(lamp){g.save();g.globalCompositeOperation='lighter';glowAt(g,a[0],a[1]+sc*.05,sc*1.2,[255,200,130],.4*lamp);g.restore()}}});
  if(o.camOnStand){const cp2=[2.0,.6,-.62];QF.push({p:[cp2,cp2,cp2],c:[0,0,0],a:0,f:(g,K)=>{const a=K.P(...cp2);if(!a)return;camFront(g,a[0],a[1]-K.F*.03/a[2],K.F/a[2]*.00055,{led:o.led||0,rot:.1})}})}
  cube(Q,S0,-1.4,-.9,0,.45,.5,1.0,[60,46,36]);cube(Q,S0,-1.4,-.9,.45,1.0,.95,1.0,[60,46,36]);cube(Q,S0,-1.38,-.92,.45,.56,.52,.96,[70,90,120]);
  const PO=[[.2,1.95,1.39],[1.2,1.95,1.39],[.2,1.2,1.39],[1.2,1.2,1.39]];Q.push({p:[PO[0],PO[1],PO[3],PO[2]],c:[0,0,0],a:0,bias:.05,f:(g,K,it)=>texQuad(g,K,PO,140,110,x=>{x.fillStyle='#1a1a2a';x.fillRect(0,0,140,110);x.fillStyle='#c83a3a';x.font='800 26px Anton';x.fillText('NIGHT',14,40);x.fillText('DRIVE',14,72);x.fillStyle='#e8b040';x.beginPath();x.arc(108,70,18,0,7);x.fill()},{L:clamp(it.L*1.4+.05,0,1),fk:0,fc:[0,0,0]})});
  quadW(Q,[[-.8,.006,-.3],[1.4,.006,-.3],[1.4,.006,-2.6],[-.8,.006,-2.6]],[110,80,90],{bias:-.15});
  if(o.extra)o.extra(Q,env,QF);
  // edredón por delante de las piernas
  if(!o.noDuvet){cube(QF,S0,-.02,1.55,.5,.72,-2.42,-.98,[86,104,132]);QF.push({p:[[0,.72,-2.42],[1.55,.72,-2.42],[1.55,.72,-.98]],c:[0,0,0],a:0,f:(g,K,it)=>{const a=K.P(.2,.72,-2.42),b=K.P(1.5,.72,-2.42);if(!a||!b)return;g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let i=1;i<6;i++){const p=K.P(lerp(0,1.55,i/6),.72,-2.42),q=K.P(lerp(0,1.55,i/6),.5,-2.42);if(p&&q){g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}}}})}
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env,QF}}

// ================== FLASHES ==================
const FL=[LT(8)+.95,LT(10)+.85,LT(11)+.35,LT(12)+.2],FB=LT(13);
const flashI=t=>{let v=0;FL.forEach(F=>{const d=t-F;if(d>=0)v=Math.max(v,d<.05?1:Math.exp(-(d-.05)*7.5))});return v};
const lastFlash=t=>{let r=-1;FL.forEach((F,i)=>{if(t>=F)r=i});return r};
const WHINES=[[LT(6)+1.45,LT(6)+3.6],[LT(9)+1.9,LT(9)+3.7],[FL[1]+.45,FL[1]+2.1],[FL[2]+.4,FL[2]+1.6],[LE(12)+.3,FB-.15],[LT(16)+1.3,LT(16)+2.4]];
function ledAt(t){let v=0;WHINES.forEach(([a,b])=>{if(t>a&&t<b)v=Math.max(v,.25+.75*((t*7)%1<.5?1:0)*((t-a)/(b-a)))});
  const ready=(a,b)=>t>=a&&t<b;if(ready(WHINES[0][1],FL[0])||ready(WHINES[1][1],FL[1])||ready(WHINES[2][1],FL[2])||ready(WHINES[3][1],FL[3])||t>=WHINES[5][1])v=1;return v}
// ================== PERSONAJE ==================
const ME2=Object.assign({},NARR,{hood:0,top:[70,74,84],pants:[50,56,74],shoe:[70,70,80],surf:'wood'});
const CB={x:.45,y:1.5,z:-4.4,yaw:.06,pitch:-.1,F:1000},CPOV={x:1.42,y:1.28,z:-1.7,yaw:-Math.PI/2,pitch:-.04,F:1000};
const HB=mkChar(ME2,{x:1.72,z:-1.7,hy:.72,f:-1,lean:.05,head:1,tilt:.15,feet:[[.98,.62],[1.04,.6]],hands:[W0(1.4,.8),W0(1.45,.78)],item:null,hs:'none',light:0},[
  {t:LT(5)+.25,dur:.7,set:{hands:[touch(CB,[2.0,.64,-.62],-1.7),null],lean:-.06,head:-1,tilt:.2},snd:[[.1,'springs']]},
  {t:LT(5)+1.15,dur:.55,set:{hands:[W0(1.4,.8),null],head:1,lean:.05,tilt:.15}},
  {t:LT(5)+3.2,dur:.4,set:{tilt:-.12,scared:1}},
  {t:LT(6)+1.6,dur:.45,set:{head:-1,tilt:.15}},
  {t:LT(7)+.1,dur:.5,set:{hands:[touch(CB,[2.0,.64,-.62],-1.7),null],lean:-.06},snd:[[.05,'springs']]},
  {t:LT(7)+.75,dur:.6,set:{hands:[W0(1.36,1.2),W0(1.33,1.17)],head:1,tilt:0,lean:.12}}]);
function camInHand(t){if(t<LT(5)+1.0)return 'hand';if(t<LT(7)+.6)return 'stand';return 'hand'}
// durmiendo (para la foto): el mismo esqueleto tumbado boca arriba
const SLEEP={x:1.1,z:-1.7,hy:.93,f:1,lean:0,head:1,tilt:0,feet:[[1.15,.08],[1.04,.08]],hands:[L0(.06,.84),L0(.02,.86)],item:null,hs:'none',light:0,blink:1};
const KLie=(K,st)=>({F:K.F,tr:K.tr,P:(x,y,z)=>K.P(st.x+(y-.93),.8+(x-st.x),z)});

// ================== FOTOS REVELADAS ==================
function dateStamp(x,w,h,txt){x.save();x.font=`700 ${h*.055|0}px VT`;x.textAlign='right';x.fillStyle='rgba(255,140,40,.92)';x.shadowColor='rgba(255,120,30,.8)';x.shadowBlur=6;x.fillText(txt,w*.95,h*.93);x.restore()}
function photoPost(x,w,h,txt){const vg=x.createRadialGradient(w/2,h/2,w*.15,w/2,h/2,w*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');x.fillStyle=vg;x.fillRect(0,0,w,h);
  x.globalCompositeOperation='soft-light';x.fillStyle='rgba(255,210,170,.25)';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';for(let i=0;i<2500;i++){x.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:255},.05)`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}dateStamp(x,w,h,txt)}
const PHOTO={};
function photo(k){if(PHOTO[k])return PHOTO[k];const [c,x]=OFF(1080,720);const w=1080,h=720;
  if(k==='portal'){x.fillStyle='#0a0a0c';x.fillRect(0,0,w,h);const fg=x.createRadialGradient(540,380,20,540,380,700);fg.addColorStop(0,'#8a8478');fg.addColorStop(1,'#1a1814');x.fillStyle=fg;x.fillRect(0,0,w,h);
    x.fillStyle='#2a2a2e';x.fillRect(330,120,420,600);x.fillStyle='#4a5a66';x.fillRect(350,140,380,560);x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(560,360,50,30,0,0,7);x.fill();x.strokeStyle='#1a1a1c';x.lineWidth=14;x.beginPath();x.moveTo(540,140);x.lineTo(540,700);x.stroke();
    x.fillStyle='#b8b0a0';x.fillRect(790,280,90,170);for(let i=0;i<8;i++){x.fillStyle='#2a2a2a';x.fillRect(805,300+i*18,60,10)}x.fillStyle='#d8c890';x.font='700 70px Inter';x.fillText('8',220,240);x.fillStyle='#3a3026';x.fillRect(300,640,480,80);photoPost(x,w,h,"14 11 '24")}
  else if(k==='door'){const fg=x.createRadialGradient(540,380,20,540,380,700);fg.addColorStop(0,'#9a8a70');fg.addColorStop(1,'#141210');x.fillStyle=fg;x.fillRect(0,0,w,h);x.fillStyle='#5a3a24';x.fillRect(330,60,420,660);x.strokeStyle='rgba(20,10,4,.6)';x.lineWidth=10;x.strokeRect(370,100,340,260);x.strokeRect(370,400,340,300);
    x.fillStyle='#c9a659';x.beginPath();x.arc(690,430,16,0,7);x.fill();x.beginPath();x.arc(540,170,9,0,7);x.fill();x.fillStyle='#d8d0b8';x.fillRect(480,215,120,56);x.fillStyle='#1a1a1a';x.font='700 38px Inter';x.textAlign='center';x.fillText('2º A',540,256);
    x.fillStyle='#3a2a1c';x.fillRect(360,660,360,60);x.fillStyle='#8a6a40';x.font='700 34px Inter';x.fillText('HOLA',540,702);photoPost(x,w,h,"14 11 '24")}
  else{const [vc,vx]=OFF(W,H);let cam,sleeper=0;if(k==='hall')cam={x:-6.2,y:1.5,z:-1.7,yaw:Math.PI/2,pitch:-.06,F:760};else if(k==='room')cam={x:-2.7,y:1.55,z:-1.6,yaw:Math.PI/2+.08,pitch:-.12,F:800};else{cam={x:-.7,y:1.65,z:-.55,yaw:2.15,pitch:-.4,F:900};sleeper=1}
    const r=roomSet(vx,0,cam,{flash:{x:cam.x,y:cam.y-.1,z:cam.z,i:k==='hall'?9:6},door:1.42,noDuvet:!sleeper&&k!=='room'});if(sleeper||k==='room'){const st=cp(SLEEP);drawPerson(vx,KLie(r.K,st),st,ME2,{dark:.12,src:[]},0)}drawWorld(vx,r.K,r.QF,r.env);
    x.filter='contrast(1.25) brightness(1.15)';x.drawImage(vc,0,600,1080,720,0,0,w,h);x.filter='none';photoPost(x,w,h,"14 11 '24")}
  return PHOTO[k]=c}
function photoCard(g,img,cx,cy,s,rot,sh=1){g.save();g.translate(cx,cy);g.rotate(rot);g.scale(s,s);g.fillStyle='rgba(0,0,0,.55)';g.filter='blur(14px)';g.fillRect(-560+18,-380+26,1120,760);g.filter='none';g.fillStyle='#f4efe4';g.fillRect(-560,-380,1120,760);g.drawImage(img,-540,-360,1080,720);
  const gl=g.createLinearGradient(-560,-380,560,380);gl.addColorStop(0,'rgba(255,255,255,.12)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(255,255,255,.06)');g.fillStyle=gl;g.fillRect(-560,-380,1120,760);g.restore()}
function tableBg(g,t){g.fillStyle='#120c08';g.fillRect(0,0,W,H);const wd=g.createLinearGradient(0,0,W,H);wd.addColorStop(0,'#3a2616');wd.addColorStop(1,'#160e08');g.fillStyle=wd;g.fillRect(0,0,W,H);for(let i=0;i<30;i++){g.strokeStyle=`rgba(0,0,0,${.12+hash(i)*.15})`;g.lineWidth=3;g.beginPath();g.moveTo(0,hash(i*3)*H);g.bezierCurveTo(W*.3,hash(i*5)*H,W*.6,hash(i*7)*H,W,hash(i*9)*H);g.stroke()}
  const lg=g.createRadialGradient(W*.55,H*.42,40,W*.55,H*.45,1100);lg.addColorStop(0,'rgba(255,200,130,.35)');lg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=lg;g.fillRect(0,0,W,H)}
function photosShot(g,t,ks){tableBg(g,t);
  // sobre de revelado
  g.save();g.translate(W*.5,H*.86);g.rotate(.06);g.fillStyle='#e8dcc0';g.fillRect(-420,-170,840,340);g.fillStyle='#c41420';g.fillRect(-420,-170,840,70);g.fillStyle='#fff';g.font='800 50px Inter';g.textAlign='center';g.fillText('FOTO EXPRÉS · 1 H',0,-120);g.fillStyle='#3a2a20';g.font='500 34px Inter';g.fillText('27 EXP · COLOR · 10×15',0,-40);g.restore();
  const deals=[['portal',LT(2)+1.85,-.08,[.5,.33]],['door',LT(3)+.25,.07,[.46,.37]],['hall',LT(3)+.98,-.05,[.53,.4]],['room',LT(3)+1.92,.04,[.48,.43]]];
  deals.forEach(([k,t0,rot,pos],i)=>{if(t<t0)return;const e=ease(clamp((t-t0)/.35));const cx=lerp(W*1.3,W*pos[0],e),cy=lerp(H*.75,H*pos[1],e);photoCard(g,photo(k),cx,cy,.78,rot+(1-e)*.4)});
  // la última: él durmiendo, a pantalla completa
  if(t>=LT(4)){const k=t-LT(4);const e=ease(clamp(k/.25));g.save();g.fillStyle=`rgba(0,0,0,${.6*e})`;g.fillRect(0,0,W,H);g.restore();photoCard(g,photo('sleep'),W/2,H*.46,lerp(.6,.92+k*.02,e),-.03*(1-e))}
  // mano que reparte
  const lastDeal=deals.filter(d=>t>=d[1]).pop();if(lastDeal&&t-lastDeal[1]<.5&&t<LT(4)){const e=ease(clamp((t-lastDeal[1])/.35));g.save();g.translate(lerp(W*1.25,W*.85,e),H*.62);g.rotate(-.5);g.fillStyle='#c48a70';rr(g,-90,-60,300,120,60);g.fill();g.restore()}
  noise(g,.05,t)}
// ================== BUZÓN ==================
function mailbox(g,t,ks,o={}){const day=o.day;g.fillStyle=day?'#8a8e94':'#1a1a1e';g.fillRect(0,0,W,H);
  const mg=g.createLinearGradient(0,0,W,0);mg.addColorStop(0,day?'#a8acb2':'#3a3c42');mg.addColorStop(.5,day?'#c8ccd2':'#55585e');mg.addColorStop(1,day?'#8a8e94':'#2a2c30');g.fillStyle=mg;g.fillRect(0,0,W,H);
  for(let r=0;r<4;r++)for(let c=0;c<2;c++){const x0=80+c*470,y0=200+r*400;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x0-6,y0-6,452,372);g.fillStyle=day?'#b8bcc2':'#44474d';g.fillRect(x0,y0,440,360);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x0+60,y0+60,320,24);
    g.fillStyle='#d8d0b8';g.fillRect(x0+130,y0+250,180,50);g.fillStyle='#1a1a1a';g.font='700 32px Inter';g.textAlign='center';g.fillText(`${3-r}º ${'AB'[c]}`,x0+220,y0+286)}
  // el suyo (2º A): se abre
  const x0=80,y0=600,op=o.open??ease(clamp((ks-.25)/.6));g.fillStyle='#0a0a0c';g.fillRect(x0,y0,440,360);
  if(o.item==='cam'){camBack(g,x0+220,y0+200,.42,{count:1,rot:-.12,note:1})}if(o.item==='env'){g.save();g.translate(x0+220,y0+60);g.rotate(-.04);g.fillStyle='#f4f0e6';g.fillRect(-180,-20,360,200);g.fillStyle='#2a2a3a';g.font='italic 600 34px Inter';g.textAlign='center';g.fillText('2º A',0,90);g.restore()}
  g.save();g.translate(x0,y0);g.transform(1-op*.85,op*.25,0,1,0,0);g.fillStyle=day?'#c0c4ca':'#4a4d53';g.fillRect(0,0,440,360);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(60,60,320,24);g.fillStyle='#d8d0b8';g.fillRect(130,250,180,50);g.fillStyle='#1a1a1a';g.font='700 32px Inter';g.textAlign='center';g.fillText('2º A',220,286);g.restore();
  if(!day){const lg=g.createRadialGradient(W*.3,H*.2,20,W*.3,H*.2,1300);lg.addColorStop(0,'rgba(255,220,170,.2)');lg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=lg;g.fillRect(0,0,W,H)}noise(g,.05,t)}
// ================== PLANOS ==================
const lampAt=t=>t<LT(5)+3.05?1:0;
function bedShot(g,t,cam,o={}){const st=charState(HB,t,{breath:1,shake:t>LT(6)+1.5&&t<LT(8)?.004:0});const where=camInHand(t),led=ledAt(t);
  const r=roomSet(g,t,hh(t,cam,o.hand??.6),{lamp:lampAt(t),camOnStand:where==='stand',led});const K=r.K;
  drawPerson(g,K,st,ME2,{dark:lampAt(t)?.2:.42,src:lsrc(K,[[2.08,1.0,-.7,[255,200,140],.25*lampAt(t)],[2.6,1.5,.3,[150,175,255],.14]])},t);
  if(where==='hand'){const h=handW(st,st.hands[0]);const p=K.P(h[0]-.05,h[1]+.02,st.z);if(p)camFront(g,p[0],p[1],K.F/p[2]*.00055,{led,rot:.08})}
  drawWorld(g,K,r.QF,r.env);if(!lampAt(t)){g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(100,110,155,1)';g.fillRect(0,0,W,H);g.restore()}
  if(led>0&&where!=='stand'){const h=handW(st,st.hands[0]);const p=K.P(h[0]-.05,h[1]+.02,st.z);if(p){g.save();g.globalCompositeOperation='lighter';glowAt(g,p[0],p[1],K.F*.12/p[2],[255,140,40],.5*led);g.restore()}}
  if(where==='stand'&&led>0){const p=K.P(2.0,.62,-.62);if(p){g.save();g.globalCompositeOperation='lighter';glowAt(g,p[0],p[1],K.F*.1/p[2],[255,140,40],.55*led);g.restore()}}return K}
// POV desde la cama hacia la puerta: oscuridad azul y, en cada disparo, el cuarto quemado por el flash
const [FLB,flx]=OFF(W,H);
function figPos(t){const i=lastFlash(t);if(i===1)return {x:-6.0,z:-1.7,show:t<FL[1]+1.4};if(i===2)return {x:-2.2,z:-1.7,show:1};return null}
function povShot(g,t,ks){const i=lastFlash(t),zoomF=1000+Math.max(0,i)*90+Math.sin(t*.7)*6;const cam=hh(t,Object.assign({},CPOV,{F:zoomF}),.5);
  const r=roomSet(g,t,cam,{lamp:0,noDuvet:1});const K=r.K;g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(60,70,110,1)';g.fillRect(0,0,W,H);g.restore();
  // silueta apenas visible entre destellos (cruza la luz de la luna del pasillo)
  const fp=figPos(t);if(fp&&fp.show&&i===1&&t>FL[1]+1.4&&t<FL[2]){const k=(t-FL[1]-1.4)/(FL[2]-FL[1]-1.4);const x=lerp(-5.2,-2.9,k);const a=K.P(x,0,-1.7),b=K.P(x,1.95,-1.7);if(a&&b){g.save();g.globalAlpha=.22*Math.sin(Math.PI*k);photographer(g,a[0],a[1],a[1]-b[1],t,{lit:.1});g.restore()}}
  if(i===2&&t<FL[3]){const a=K.P(-2.2,0,-1.7),b=K.P(-2.2,1.95,-1.7);if(a&&b){g.save();g.globalAlpha=.16;photographer(g,a[0],a[1],a[1]-b[1],t,{lit:.08});g.restore()}}
  const fi=flashI(t);if(i>=0&&t-FL[i]<1.2){flx.setTransform(1,0,0,1,0,0);const rr2=roomSet(flx,t,cam,{flash:{x:cam.x+.05,y:cam.y-.08,z:cam.z,i:7},noDuvet:1});
    if(fp&&fp.show){const a=rr2.K.P(fp.x,0,fp.z),b=rr2.K.P(fp.x,1.95,fp.z);if(a&&b)photographer(flx,a[0],a[1],a[1]-b[1],t,{redeye:1,lit:fp.x<-4?.8:1.15,shadow:[6,-2]})}
    if(fi>0){g.save();g.globalAlpha=fi;g.filter='contrast(1.35) brightness(1.2) saturate(.75)';g.drawImage(FLB,0,0);g.restore();if(t-FL[i]<.05){g.fillStyle='rgba(235,242,255,.85)';g.fillRect(0,0,W,H)}}
    const ad=t-FL[i];if(ad>.12&&ad<1.2){g.save();g.globalCompositeOperation='screen';g.globalAlpha=.16*(1-ad/1.2);g.filter='invert(1) hue-rotate(180deg) blur(3px)';g.drawImage(FLB,0,0);g.restore()}}
  // la cámara en sus manos, abajo, con el piloto
  const led=ledAt(t);g.save();g.translate(W*.5,H*.97);g.rotate(-.04);camFront(g,0,0,1.7,{led,fire:fi>.5&&i>=0&&t-FL[i]<.08?1:0});g.restore();
  g.fillStyle='rgba(180,130,110,.9)';rr(g,W*.5-260,H*.92,120,200,50);g.fill();rr(g,W*.5+150,H*.93,120,200,50);g.fill();
  noise(g,.07,t);return K}
// detrás de él: el flash se dispara solo
function personSil(g,o){// silueta de frente sentada en la cama, con la cámara en las manos
  const {x,y,s}=o;g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-60,-330);g.bezierCurveTo(-62,-420,62,-420,60,-330);g.bezierCurveTo(58,-280,30,-262,22,-250);g.lineTo(24,-225);g.bezierCurveTo(95,-215,150,-200,160,-140);g.lineTo(200,40);g.lineTo(130,60);g.lineTo(110,-80);g.lineTo(80,-20);
  g.lineTo(-80,-20);g.lineTo(-110,-80);g.lineTo(-130,60);g.lineTo(-200,40);g.lineTo(-160,-140);g.bezierCurveTo(-150,-200,-95,-215,-24,-225);g.lineTo(-22,-250);g.bezierCurveTo(-30,-262,-58,-280,-60,-330);g.closePath();g.fill();g.restore()}
function behindShot(g,t,ks){const k=t-FB;g.fillStyle='#020203';g.fillRect(0,0,W,H);const fi=k<0?0:k<.06?1:Math.exp(-(k-.06)*3.0);const bx=W*.6,by=H*.4;
  if(fi>.01){const bg=g.createRadialGradient(bx,by,10,bx,by,W*1.5);bg.addColorStop(0,`rgba(255,255,255,${fi})`);bg.addColorStop(.18,`rgba(225,233,255,${.85*fi})`);bg.addColorStop(.6,`rgba(60,66,90,${.5*fi})`);bg.addColorStop(1,`rgba(6,7,12,${.3*fi})`);g.fillStyle=bg;g.fillRect(0,0,W,H);
    // el fotógrafo, alto y delgado, con la cámara delante de la cara (su flash es la luz)
    g.save();g.globalAlpha=Math.min(1,fi*1.5);g.fillStyle='#060607';g.translate(bx,by);g.beginPath();g.moveTo(-70,-260);g.bezierCurveTo(-72,-370,70,-370,68,-260);g.bezierCurveTo(66,-230,40,-205,30,-190);g.bezierCurveTo(90,-180,120,-150,126,-90);
    g.bezierCurveTo(140,20,150,300,170,900);g.lineTo(-170,900);g.bezierCurveTo(-150,300,-140,20,-126,-90);g.bezierCurveTo(-120,-150,-90,-180,-30,-190);g.bezierCurveTo(-40,-205,-66,-230,-70,-260);g.closePath();g.fill();
    g.beginPath();g.moveTo(-120,-80);g.bezierCurveTo(-170,-40,-110,10,-60,-10);g.lineTo(-40,-60);g.closePath();g.fill();g.beginPath();g.moveTo(120,-80);g.bezierCurveTo(170,-40,110,10,60,-10);g.lineTo(40,-60);g.closePath();g.fill();g.restore();
    g.save();g.globalCompositeOperation='lighter';glowAt(g,bx-10,by-8,260,[235,242,255],fi);g.restore();
    // haces de luz alrededor de él y su sombra larga hacia nosotros
    g.save();g.globalAlpha=.55*fi;g.fillStyle='#000';g.beginPath();g.moveTo(W*.42-120,H*.62);g.lineTo(W*.42+120,H*.62);g.lineTo(W*.42+520,H);g.lineTo(W*.42-640,H);g.closePath();g.fill();g.restore()}
  // él, de frente en la cama, recortado contra el destello (borde iluminado en pelo y hombros)
  const sa=Math.max(.12,Math.min(1,fi*1.8));g.save();g.globalAlpha=sa;g.fillStyle='#0a0a0c';personSil(g,{x:W*.42,y:H*.66,s:1.05});g.restore();
  if(fi>.05){g.save();g.globalAlpha=Math.min(1,fi*1.3);g.strokeStyle='rgba(230,238,255,.9)';g.lineWidth=7;g.beginPath();g.ellipse(W*.42,H*.66-1.05*350,66,92,0,-1.5,.4);g.stroke();g.beginPath();g.moveTo(W*.42+25,H*.66-1.05*225);g.bezierCurveTo(W*.42+100,H*.66-1.05*215,W*.42+160,H*.66-1.05*190,W*.42+168,H*.66-1.05*130);g.stroke();g.restore()}
  g.fillStyle='#0d0e12';g.fillRect(0,H*.8,W,H*.2);camFront(g,W*.42,H*.66-40,.85,{led:fi<.3?ledAt(t):0});
  // al apagarse, queda el piloto naranja de SU cámara, justo detrás
  if(k>.9){const a=clamp((k-.9)/.5)*(.6+.4*Math.sin(t*9));g.save();g.globalCompositeOperation='lighter';glowAt(g,bx+40,by-30,70,[255,140,40],.85*a);g.fillStyle=`rgba(255,160,60,${a})`;g.beginPath();g.arc(bx+40,by-30,8,0,7);g.fill();g.restore()}
  noise(g,.08,t)}
// la foto nueva: él, de espaldas, con la cámara en la mano
const [LPC,lpx]=OFF(1080,720);let LP_OK=0;function lastPhoto(){if(LP_OK)return LPC;LP_OK=1;const x=lpx,w=1080,h=720;
  // tomada desde detrás de él con flash: su nuca y sus brazos levantados, la cámara asomando, la puerta oscura delante y su sombra enorme en la pared
  const fg=x.createRadialGradient(540,320,40,540,360,820);fg.addColorStop(0,'#8a8c94');fg.addColorStop(1,'#101014');x.fillStyle=fg;x.fillRect(0,0,w,h);
  x.fillStyle='#070708';x.fillRect(150,60,230,470);x.strokeStyle='#cfc8bc';x.lineWidth=10;x.strokeRect(150,60,230,470);
  x.fillStyle='rgba(0,0,0,.6)';x.beginPath();x.ellipse(640,240,110,130,0,0,7);x.fill();x.beginPath();x.moveTo(420,560);x.bezierCurveTo(440,330,520,330,560,330);x.lineTo(720,330);x.bezierCurveTo(760,330,840,330,860,560);x.fill();
  x.beginPath();x.moveTo(470,300);x.lineTo(400,170);x.lineTo(450,150);x.lineTo(520,280);x.fill();x.beginPath();x.moveTo(810,300);x.lineTo(880,170);x.lineTo(830,150);x.lineTo(760,280);x.fill();
  x.fillStyle='#6c7894';x.fillRect(0,560,w,160);x.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<6;i++)x.fillRect(i*190,560,8,160);
  x.fillStyle='#4a4e58';x.beginPath();x.moveTo(330,720);x.bezierCurveTo(340,520,420,470,560,465);x.bezierCurveTo(700,470,780,520,790,720);x.fill();
  x.fillStyle='#525866';x.beginPath();x.moveTo(390,520);x.bezierCurveTo(360,430,360,380,400,330);x.lineTo(450,330);x.bezierCurveTo(430,380,440,440,470,500);x.fill();x.beginPath();x.moveTo(730,520);x.bezierCurveTo(760,430,760,380,720,330);x.lineTo(670,330);x.bezierCurveTo(690,380,680,440,650,500);x.fill();
  x.fillStyle='#e0a812';x.fillRect(410,300,40,70);x.fillRect(670,300,40,70);x.fillStyle='#b8846a';x.beginPath();x.ellipse(430,322,30,40,0,0,7);x.ellipse(690,322,30,40,0,0,7);x.fill();
  const hg=x.createRadialGradient(560,330,20,560,350,160);hg.addColorStop(0,'#4a3424');hg.addColorStop(1,'#140e0a');x.fillStyle=hg;x.beginPath();x.ellipse(560,350,105,125,0,0,7);x.fill();x.fillStyle='#c48a70';x.beginPath();x.ellipse(458,362,14,24,0,0,7);x.ellipse(662,362,14,24,0,0,7);x.fill();
  x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=5;x.beginPath();x.ellipse(560,350,105,125,0,-2.7,-.4);x.stroke();photoPost(x,w,h,"14 11 '24  3:09");return LPC}
function lastPhotoShot(g,t,ks){tableBg(g,t);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,0,W,H);const e=ease(clamp(ks/.35));photoCard(g,lastPhoto(),W/2,lerp(H*1.2,H*.45,e),.9+ks*.02,-.04*(1-e)+.01);noise(g,.05,t)}
function camClose(g,t,ks,o={}){g.fillStyle='#050405';g.fillRect(0,0,W,H);if(o.night){const lg=g.createRadialGradient(W*.8,H*.1,10,W*.8,H*.1,1500);lg.addColorStop(0,'rgba(140,160,255,.18)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(0,0,W,H)}
  else{tableBg(g,t);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,0,W,H)}const z=(o.z0||1)+ks*(o.zs||.04);camBack(g,W/2+(o.dx||0)*z,H*.5+(o.dy||0)*z,z,Object.assign({},o.cam||{},{led:ledAt(t)}));noise(g,.06,t)}
const SC={
  hook:(g,t,ks)=>{if(ks<2.6)return mailbox(g,t,ks,{item:'cam'});const k=ks-2.6;camClose(g,t,k,{z0:1.0+k*.9,zs:0,dx:-170,dy:120,cam:{count:1,note:1,rot:0}})},
  note:(g,t,ks)=>camClose(g,t,ks,{z0:1.1,zs:.03,dx:40,dy:330,cam:{count:1,note:ks<2.6}}),
  photos:(g,t,ks)=>photosShot(g,t,ks),
  bed:(g,t)=>bedShot(g,t,CB),
  whine:(g,t,ks)=>{if(ks<1.2)return bedShot(g,t,CB);camClose(g,t,ks,{night:1,z0:1.05,zs:.05,dx:100,dy:120,cam:{count:1,rot:.05}});g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(80,90,140,1)';g.fillRect(0,0,W,H);g.restore();
    const led=ledAt(t);if(led>0){g.save();g.globalCompositeOperation='lighter';glowAt(g,W/2+(100-110)*1.1,H*.5+(120-120)*1.1,240,[255,140,40],.6*led);g.restore()}},
  grab:(g,t)=>bedShot(g,t,CB),
  flash:(g,t,ks)=>povShot(g,t,ks),
  counter:(g,t,ks)=>{camClose(g,t,ks,{night:1,z0:1.6,zs:.05,dx:-170,dy:150,cam:{count:0,wheel:(clamp((t-LT(9)-.4)/.25)+clamp((t-LT(9)-.85)/.25))*.6,rot:0}});g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(110,120,170,1)';g.fillRect(0,0,W,H);g.restore()},
  behind:(g,t,ks)=>behindShot(g,t,ks),
  morning:(g,t,ks)=>mailbox(g,t,ks,{day:1,item:'env'}),
  lastphoto:(g,t,ks)=>lastPhotoShot(g,t,ks),
  loop:(g,t,ks)=>{const k=t-LT(16)-.9;const roll=clamp(k/.35);camClose(g,t,ks,{night:1,z0:1.3,zs:.06,dx:-170,dy:150,cam:{count:roll>0?1:0,countPrev:0,countRoll:roll>0&&roll<1?1-roll:0,wheel:roll*1.2}})},
};
window.COVER_AT=FL[2]+.14;window.DATE=(L,t)=>{if(t<LT(5))return 'PM 6:'+String(40+Math.floor(t/3)).padStart(2,'0');if(t<LT(14))return 'AM 3:0'+Math.min(9,Math.floor((t-LT(5))/6));return 'AM 8:1'+Math.floor((t-LT(14))/2)};
window.GLITCH=(t,L,k)=>{let a=0;FL.forEach(F=>{if(t>F&&t<F+.12)a=.5});if(t>FB&&t<FB+.25)a=.8;if(t>LT(5)+3.05&&t<LT(5)+3.3)a=Math.max(a,.5);return a};
function osd(g,t,date){g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,15,0,7);g.fill();g.fillStyle='rgba(240,240,232,.9)';g.fillText('REC',114,270);
  g.textAlign='right';g.fillText(date,W-70,270);g.font='46px VT';g.fillText(t<LT(14)?'14 NOV':'15 NOV',W-70,322);g.restore()}
// ================== SONIDO ==================
{const ex=[[0,'zone',{kind:'indoor',end:LT(5)}],[LT(5),'zone',{kind:'dark',end:LT(14)}],[LT(14),'zone',{kind:'nbdawn',end:TL.dur}]];
  ex.push([.4,'mailbox'],[LT(0)+2.0,'camgrab'],[LT(1)+2.3,'paper'],[LT(2)+.3,'paper'],[LT(4)+.05,'photo']);[[LT(2)+1.85],[LT(3)+.25],[LT(3)+.98],[LT(3)+1.92]].forEach(([t])=>ex.push([t,'photo']));
  ex.push([LT(5)+1.0,'thud',{soft:1}],[LT(5)+3.05,'breaker'],[LT(6),'heart',{end:FB-.2,bpm0:78,bpm1:150}],[LT(7)+.6,'camgrab']);
  WHINES.forEach(([a,b])=>ex.push([a,'whine',{end:b}]));FL.forEach(F=>{ex.push([F-.05,'shutter'],[F,'flashpop'])});ex.push([FB,'flashpop',{big:1}]);
  ex.push([LT(9)+.4,'ratchet',{stuck:1}],[LT(9)+.85,'ratchet',{stuck:1}]);
  [1.0,1.9,2.8].forEach(d=>ex.push([FL[1]+d,'step',{surf:'wood',gain:.35+d*.08,far:1,creak:2}]));ex.push([FL[2]-.25,'creak'],[FL[3]+.9,'creak',{}]);
  ex.push([LT(14)+.5,'mailbox'],[LT(14)+1.5,'paper'],[LT(15)+.1,'photo'],[LT(16)+.9,'ratchet',{}]);
  SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
function COVER(g){const bg=g.createLinearGradient(0,H*.6,0,H);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,.9)');g.fillStyle=bg;g.fillRect(0,H*.6,W,H*.4);
  g.save();g.textAlign='center';g.lineJoin='round';[['QUEDABA',1430,'#f2ece0',190],['UNA FOTO',1630,'#e0162b',200]].forEach(([tx,y,c,sz])=>{g.font=`${sz}px Anton`;g.strokeStyle='#000';g.lineWidth=26;g.strokeText(tx,W/2,y);g.fillStyle=c;g.fillText(tx,W/2,y)});g.restore()}
