// NB · "NO BAJES — la noche de las voces". Video largo horizontal de terror analógico (historia original del canal).
// Personajes con esqueleto e IK y fotogramas clave: cada movimiento tiene su consecuencia física y su sonido.
const DUR=TL.dur,LINES=TL.lines;window.NOLOOP=true;window.CINE=1;
function lineAt(t){let r=LINES[0];for(const l of LINES){if(t>=l.t)r=l;else break}return r}
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const kb=(g,k,d,fn,z=.04,cx=W/2,cy=H/2)=>{g.save();const s=1+z*clamp(k/Math.max(d,1));g.translate(cx,cy);g.scale(s,s);g.translate(-cx,-cy);fn();g.restore()};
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
  c.fillStyle='#1a120e';c.beginPath();c.ellipse(r*.62,-r*.1,r*.09,r*(st.blink?.01:.06),0,0,7);c.fill();c.strokeStyle='#2a1a12';c.lineWidth=r*.07;c.beginPath();c.moveTo(r*.45,-r*.28);c.lineTo(r*.78,-r*(st.scared?.34:.26));c.stroke();
  c.strokeStyle='rgba(90,40,30,.6)';c.lineWidth=r*.05;c.beginPath();if(st.scared){c.ellipse(r*.78,r*.48,r*.06,r*.08,0,0,7)}else{c.moveTo(r*.68,r*.48);c.lineTo(r*.85,r*.46)}c.stroke();
  c.fillStyle=rgbm(cfg.skin,.85);c.beginPath();c.ellipse(-r*.1,r*.02,r*.16,r*.22,0,0,7);c.fill();
  c.fillStyle=cfg.hair;if(cfg.longHair){c.beginPath();c.moveTo(r*.3,-r*1.0);c.quadraticCurveTo(-r*1.3,-r*1.0,-r*1.05,r*1.6);c.lineTo(-r*.2,r*1.5);c.quadraticCurveTo(-r*.35,r*.3,-r*.25,-r*.1);c.quadraticCurveTo(r*.2,-r*.5,r*.85,-r*.45);c.quadraticCurveTo(r*.8,-r*.95,r*.3,-r*1.0);c.fill()}
  else{c.beginPath();c.moveTo(-r*1.02,r*.3);c.quadraticCurveTo(-r*1.15,-r*.9,r*.15,-r*1.12);c.quadraticCurveTo(r*.85,-r*1.0,r*.9,-r*.42);c.quadraticCurveTo(r*.5,-r*.62,r*.2,-r*.5);c.quadraticCurveTo(-r*.2,-r*.45,-r*.35,-r*.1);c.quadraticCurveTo(-r*.6,r*.2,-r*1.02,r*.3);c.fill()}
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

// ================== PANTALLAS 2D ==================
const [EASC,eax]=OFF(1440,1080);
function typed(str,t0,t1,t){return str.slice(0,Math.max(0,Math.floor(clamp((t-t0)/Math.max(.3,t1-t0))*str.length)))}
function easDraw(t,mode){const x=eax,Wc=1440,Hc=1080;x.setTransform(1,0,0,1,0,0);x.fillStyle=mode==='end'?'#0a5a2a':'#0a1a8a';x.fillRect(0,0,Wc,Hc);
  x.fillStyle=mode==='end'?'#0f7a3a':'#c41420';x.fillRect(0,70,Wc,130);x.fillStyle='#fff';x.font='100px VT';x.textAlign='center';x.fillText(mode==='end'?'FIN DE LA ALERTA':'⚠ ALERTA DE EMERGENCIA ⚠',Wc/2,165);
  x.font='58px VT';x.fillText('SISTEMA DE ALERTA LOCAL · CONDADO DE VALLE HONDO',Wc/2,270);
  const rows={eas1:[[0,'TRANSMISIÓN DE EMERGENCIA'],[1,'VOCES QUE IMITAN A FAMILIARES']],eas2:[[2,'1. NO RESPONDA A VOCES CONOCIDAS'],[3,'2. NO ABRA PUERTAS · NO BAJE'],[3,'3. PERMANEZCA CON LUZ'],[4,'4. CONOCEN SU NOMBRE'],[5,'5. COMPRUEBE POR TELÉFONO'],[6,'NO BAJE']],
    end:[[102,'LOS RESIDENTES YA PUEDEN'],[102,'SALIR DE SUS HABITACIONES']],final:[[118,'SI ALGUIEN DE SU FAMILIA'],[118,'LE LLAMA DESDE ABAJO:'],[118,'NO BAJE.']]}[mode]||[];
  let y=380;rows.forEach(([li,str],k)=>{const L=LINES[li],n=rows.filter(r=>r[0]===li).length,idx=rows.filter((r,q)=>r[0]===li&&q<k).length,seg=L.dur/n;x.fillStyle=str==='NO BAJE'||str==='NO BAJE.'?'#ffdf3a':'#fff';x.font=(str.startsWith('NO BAJE')?'96px':'64px')+' VT';x.fillText(typed(str,L.t+seg*idx,L.t+seg*(idx+1),t),Wc/2,y);y+=str.startsWith('NO BAJE')?110:84});
  x.fillStyle='#000';x.fillRect(0,Hc-90,Wc,70);x.fillStyle='#ffdf3a';x.font='48px VT';x.textAlign='left';const tk='   NO RESPONDA A VOCES CONOCIDAS  ·  NO ABRA PUERTAS  ·  NO BAJE  ·  PERMANEZCA CON LUZ  ·';const tw=x.measureText(tk).width;x.fillText(tk+tk,-((t*160)%tw),Hc-40);
  for(let yy=0;yy<Hc;yy+=4){x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,yy,Wc,2)}}
function easFeed(g,t,mode){easDraw(t,mode);
  // CRT: dibujado con curvatura y marco
  g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();rr(g,240,30,1440,1020,60);g.clip();g.drawImage(EASC,240,30,1440,1020);const v=g.createRadialGradient(W/2,H/2,300,W/2,H/2,900);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=v;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.04)';g.beginPath();g.ellipse(700,220,500,160,-.2,0,7);g.fill();g.restore();g.strokeStyle='#1a1a1a';g.lineWidth=40;rr(g,240,30,1440,1020,60);g.stroke()}
function titleCard(g,t,k){g.fillStyle='#030303';g.fillRect(0,0,W,H);noise(g,.12,t);g.save();g.textAlign='center';g.font='260px Anton';g.lineJoin='round';const sp=Math.max(0,14*Math.exp(-k*3));g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,0,40,.6)';g.fillText('NO BAJES',W/2-sp,H*.52);g.fillStyle='rgba(0,200,255,.5)';g.fillText('NO BAJES',W/2+sp,H*.52);g.globalCompositeOperation='source-over';g.fillStyle='#f2ece0';g.fillText('NO BAJES',W/2,H*.52);
  g.font='60px VT';g.fillStyle='#e0162b';g.globalAlpha=clamp(k-1);g.fillText('LA NOCHE DE LAS VOCES',W/2,H*.64);g.globalAlpha=clamp(k-2.2);g.fillStyle='#b9b3a8';g.font='40px VT';g.fillText('CINTA 1 DE 1  ·  14 DE NOVIEMBRE',W/2,H*.72);g.restore()}
function chapterCard(g,t,n,title,a){g.save();g.globalAlpha=a;g.fillStyle='#030303';g.fillRect(0,0,W,H);noise(g,.1,t);g.textAlign='center';g.fillStyle='#e0162b';g.fillRect(W/2-300,H*.55,600,5);g.font='150px Anton';g.fillStyle='#f2ece0';g.fillText(String(n),W/2,H*.48);g.font='64px VT';g.fillStyle='#e9e2d2';g.fillText(title,W/2,H*.65);g.restore()}
// ---------- móvil: chat con mamá ----------
const CHAT=[];// [t, quien, texto, tEscribe0, tEscribe1]
function chatInit(){const m=(i,txt)=>CHAT.push([LT(i)+LD(i)*.15,'yo',txt,LT(i)+LD(i)*.35,LT(i)+LD(i)*.95]),r=(i,txt,typ)=>CHAT.push([LT(i)+.15,'mama',txt,typ?LT(typ):0,0]);
  m(22,'¿Estás en la cocina?');r(24,'Estoy en mi cama. No bajes. Hay algo en la casa.',23);m(28,'¿Lucía está contigo?');r(29,'No. Pensaba que estaba en su cuarto.');m(73,'Hay algo arriba');r(74,'Lo oigo. Está delante de mi puerta. No salgáis.');r(81,'No abras. Sigo en mi cuarto.');m(106,'¿Eres tú?');
  CHAT.forEach(c=>{if(c[1]==='mama'){snd(c[0],'buzz');snd(c[0]+.05,'notify')}else{for(let q=c[3];q<c[4];q+=.11+hash(q)*.07)snd(q,'ptap');snd(c[4]+.1,'whoosh')}})}
function phoneShot(g,t,k,o={}){g.fillStyle='#06070a';g.fillRect(0,0,W,H);const gl=g.createRadialGradient(W/2,H/2,50,W/2,H/2,900);gl.addColorStop(0,'rgba(80,120,170,.25)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  const bz=CHAT.some(c=>c[1]==='mama'&&t>c[0]&&t<c[0]+.5),sh=bz?Math.sin(t*90)*4:0;g.save();g.translate(W/2+sh+Math.sin(t*.8)*6,H/2+20+Math.sin(t*1.1)*5);g.rotate(-.04+Math.sin(t*.5)*.01);
  // mano
  g.fillStyle='#b98a6e';rr(g,-300,120,160,380,70);g.fill();rr(g,170,60,140,90,40);g.fill();rr(g,175,170,140,80,40);g.fill();
  g.fillStyle='#0b0c0f';rr(g,-250,-470,500,940,56);g.fill();g.fillStyle='#14161c';rr(g,-236,-456,472,912,46);g.fill();
  const S=(x0,y0,w,h)=>{g.save();rr(g,x0,y0,w,h,40);g.clip()};S(-226,-446,452,892);g.fillStyle='#0e1117';g.fillRect(-226,-446,452,892);
  g.fillStyle='#1a1f29';g.fillRect(-226,-446,452,110);g.fillStyle='#eef3f6';g.font='700 34px Inter';g.textAlign='left';g.fillText('Mamá ❤',-130,-376);g.fillStyle='#7f8a96';g.font='500 22px Inter';g.fillText(o.calling?'llamando…':'en línea',-130,-346);g.fillStyle='#c9748a';g.beginPath();g.arc(-180,-380,34,0,7);g.fill();
  g.fillStyle='#eef3f6';g.font='500 20px Inter';g.textAlign='right';g.fillText(o.clock||'03:02',210,-420);
  // burbujas visibles hasta t
  const vis=CHAT.filter(c=>t>=(c[1]==='yo'?c[3]:c[0]));let y=330;const draw=[];vis.slice().reverse().forEach(c=>{let txt=c[2];if(c[1]==='yo'&&t<c[4])txt=typed(c[2],c[3],c[4],t);g.font='500 30px Inter';const words=txt.split(' '),lines=[];let cur='';words.forEach(w=>{const tr=cur?cur+' '+w:w;if(g.measureText(tr).width>300&&cur){lines.push(cur);cur=w}else cur=tr});lines.push(cur);
    const bh=lines.length*40+30,bw=Math.max(...lines.map(l=>g.measureText(l).width))+44;y-=bh+18;if(y<-330)return;const me=c[1]==='yo';const bx=me?200-bw:-200;g.fillStyle=me?'#2b6cff':'#262c38';rr(g,bx,y,bw,bh,24);g.fill();g.fillStyle='#fff';g.textAlign='left';lines.forEach((l,q)=>g.fillText(l,bx+22,y+44+q*40))});
  const typing=CHAT.find(c=>c[1]==='mama'&&c[3]&&t>=c[3]&&t<c[0]);if(typing){g.fillStyle='#262c38';rr(g,-200,300,120,56,26);g.fill();for(let q=0;q<3;q++){g.fillStyle=`rgba(220,230,240,${.4+.6*(Math.floor(t*4)%3===q)})`;g.beginPath();g.arc(-160+q*24,328,8,0,7);g.fill()}}
  if(o.calling){g.fillStyle='rgba(6,8,12,.92)';g.fillRect(-226,-446,452,892);g.fillStyle='#c9748a';g.beginPath();g.arc(0,-150,90,0,7);g.fill();g.fillStyle='#eef3f6';g.font='700 48px Inter';g.textAlign='center';g.fillText('Mamá ❤',0,0);g.font='500 30px Inter';g.fillStyle='#9fb0bc';g.fillText('Llamando…',0,50);
    for(let q=0;q<3;q++){const rr2=(t*1.3+q/3)%1;g.strokeStyle=`rgba(201,116,138,${1-rr2})`;g.lineWidth=4;g.beginPath();g.arc(0,-150,90+rr2*80,0,7);g.stroke()}g.fillStyle='#e0162b';g.beginPath();g.arc(0,300,56,0,7);g.fill()}
  g.fillStyle='#1a1f29';g.fillRect(-226,370,452,76);g.fillStyle='#2a303c';rr(g,-200,386,330,46,22);g.fill();g.restore();
  g.fillStyle='#b98a6e';[[-60,0],[0,-10],[60,-5]].forEach(([dx,dy],q)=>{rr(g,250+dx*.2,-30+q*70+dy,90,50,25);g.fill()});g.restore()}
// ---------- radio de emergencias ----------
function radioShot(g,t,k){g.fillStyle='#0a0908';g.fillRect(0,0,W,H);const tg=g.createRadialGradient(W/2,H*.4,50,W/2,H/2,1000);tg.addColorStop(0,'rgba(120,140,180,.18)');tg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=tg;g.fillRect(0,0,W,H);
  g.save();g.translate(W/2,H*.56);g.fillStyle='#d4561c';rr(g,-560,-260,1120,520,50);g.fill();g.fillStyle='#1a1a1c';rr(g,-520,-220,1040,440,30);g.fill();
  g.fillStyle='#0b0b0c';rr(g,-480,-180,560,360,24);g.fill();g.fillStyle='#2a2a2e';for(let yy=-160;yy<170;yy+=22)for(let xx=-460;xx<70;xx+=22){g.beginPath();g.arc(xx,yy,6,0,7);g.fill()}
  const L=lineAt(t),lvl=L.voice==='r'&&t<L.t+L.dur?(.4+.6*Math.abs(Math.sin(t*23)*Math.sin(t*7.3))):.05;g.save();g.translate(-200,0);g.scale(1+lvl*.03,1+lvl*.03);g.fillStyle='rgba(255,255,255,.04)';g.beginPath();g.arc(0,0,170,0,7);g.fill();g.restore();
  g.fillStyle='#0d1a10';rr(g,140,-170,340,120,12);g.fill();g.fillStyle='#4dff7a';g.shadowColor='#4dff7a';g.shadowBlur=14;g.font='64px VT';g.textAlign='center';g.fillText('162.550',310,-92);g.font='30px VT';g.fillText('ALERTA',310,-60);g.shadowBlur=0;
  for(let q=0;q<10;q++){g.fillStyle=q<lvl*10?(q>7?'#ff4040':'#4dff7a'):'#1c2a20';g.fillRect(160+q*30,10,22,40)}
  g.fillStyle='#ff3030';g.beginPath();g.arc(450,120,16,0,7);g.fill();glowAt(g,450,120,60,[255,60,60],.6*(Math.floor(t*2)%2));g.fillStyle='#c9c9c9';g.beginPath();g.arc(240,150,40,0,7);g.fill();g.strokeStyle='#666';g.lineWidth=4;g.beginPath();g.moveTo(240,150);g.lineTo(240+Math.cos(t)*30,150+Math.sin(t)*30);g.stroke();
  g.strokeStyle='#9a9a9a';g.lineWidth=10;g.beginPath();g.moveTo(480,-260);g.lineTo(620,-560);g.stroke();g.restore();noise(g,.06,t)}
// ---------- dibujo de Lucía (primer plano con la linterna) ----------
let DRAW_C=null;const DRAWF=()=>DRAW_C||(DRAW_C=(()=>{const [c,x]=OFF(900,660);x.fillStyle='#f1ece0';x.fillRect(0,0,900,660);x.strokeStyle='rgba(0,0,0,.06)';for(let i=0;i<40;i++){x.beginPath();x.moveTo(0,i*17);x.lineTo(900,i*17+3);x.stroke()}
  x.fillStyle='rgba(120,200,255,.6)';x.fillRect(0,0,900,140);x.fillStyle='#4cae4c';x.fillRect(0,560,900,100);x.fillStyle='#ffd23a';x.beginPath();x.arc(780,80,50,0,7);x.fill();
  const fig=(cx,h,col,hair,name)=>{x.strokeStyle='#222';x.lineWidth=6;x.lineCap='round';const top=560-h;x.fillStyle='#f3c9a8';x.beginPath();x.arc(cx,top+h*.12,h*.12,0,7);x.fill();x.stroke();x.fillStyle=hair;x.beginPath();x.arc(cx,top+h*.08,h*.12,Math.PI,0);x.fill();
    x.fillStyle=col;x.beginPath();x.moveTo(cx-h*.12,top+h*.26);x.lineTo(cx+h*.12,top+h*.26);x.lineTo(cx+h*.18,top+h*.62);x.lineTo(cx-h*.18,top+h*.62);x.closePath();x.fill();x.beginPath();x.moveTo(cx-h*.07,top+h*.62);x.lineTo(cx-h*.1,560);x.moveTo(cx+h*.07,top+h*.62);x.lineTo(cx+h*.1,560);x.moveTo(cx-h*.12,top+h*.3);x.lineTo(cx-h*.3,top+h*.45);x.moveTo(cx+h*.12,top+h*.3);x.lineTo(cx+h*.3,top+h*.45);x.stroke();
    x.fillStyle='#222';x.beginPath();x.arc(cx-h*.04,top+h*.11,4,0,7);x.arc(cx+h*.04,top+h*.11,4,0,7);x.fill();x.beginPath();x.arc(cx,top+h*.15,h*.04,0,Math.PI);x.stroke();x.font='700 26px "Special Elite", Inter';x.textAlign='center';x.fillStyle='#333';x.fillText(name,cx,595)};
  // figura alta detrás de mamá (negra, sin cara)
  x.fillStyle='#111';x.beginPath();x.ellipse(250,150,34,44,0,0,7);x.fill();x.fillRect(222,190,56,330);x.lineWidth=10;x.strokeStyle='#111';x.beginPath();x.moveTo(225,200);x.lineTo(150,460);x.moveTo(275,200);x.lineTo(330,470);x.moveTo(235,520);x.lineTo(228,560);x.moveTo(265,520);x.lineTo(272,560);x.stroke();
  fig(250,260,'#d94f7a','#6a3a1a','MAMÁ');fig(420,280,'#3a6ad9','#2a1a10','PAPÁ');fig(560,220,'#5a6a7a','#1a120e','YO');fig(680,170,'#f08ac0','#6a3a1a','LUCÍA');
  x.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<300;i++)x.fillRect(hash(i)*900,hash(i*3)*660,2,2);return c})());
function drawShot(g,t,k){g.fillStyle='#0c0d12';g.fillRect(0,0,W,H);for(let i=0;i<60;i++){g.fillStyle=`rgba(${60+hash(i)*20},${64},${80},.5)`;g.fillRect(hash(i)*W,hash(i*7)*H,3,3)}
  const z=1+k*.03;g.save();g.translate(W/2,H/2);g.scale(z,z);g.rotate(-.02);g.drawImage(DRAWF(),-450,-330);g.fillStyle='rgba(220,220,200,.8)';[[-450,-330],[390,-330]].forEach(([x0,y0])=>g.fillRect(x0+10,y0-10,60,26));g.restore();
  const bx=W*.5+Math.sin(t*.7)*300-k*40,by=H*.5+Math.sin(t*.9)*120;g.save();g.globalCompositeOperation='multiply';const dk=g.createRadialGradient(bx,by,80,bx,by,520);dk.addColorStop(0,'rgba(255,255,255,1)');dk.addColorStop(1,'rgba(10,10,14,1)');g.fillStyle=dk;g.fillRect(0,0,W,H);g.restore()}

// ================== DECORADOS 3D ==================
const S0=sec(0,0,0,0);function quadW(Q,p,c,o={}){Q.push(Object.assign({p,c},o))}
function floorWalls(Q,x0,x1,z0,z1,h,o={}){const fc=o.floor||[86,62,44],wc=o.wall||[42,46,54];
  for(let x=x0;x<x1-1e-6;x+=1){const x2=Math.min(x1,x+1);if(o.hole&&x>=o.hole[0]&&x2<=o.hole[1])continue;for(let z=z0;z<z1-1e-6;z+=.6){const z2=Math.min(z1,z+.6);quadW(Q,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],fc,{f:o.floorF})}
    if(!o.noBack)quadW(Q,[[x,0,z1],[x,h,z1],[x2,h,z1],[x2,0,z1]],wc,{f:o.wallF,x0:x,x1:x2});quadW(Q,[[x,h,z0],[x2,h,z0],[x2,h,z1],[x,h,z1]],o.ceil||[32,34,40])}
  for(let z=z0;z<z1-1e-6;z+=.6){const z2=Math.min(z1,z+.6);if(!o.noLeft)quadW(Q,[[x0,0,z],[x0,h,z],[x0,h,z2],[x0,0,z2]],wc);if(!o.noRight)quadW(Q,[[x1,0,z2],[x1,h,z2],[x1,h,z],[x1,0,z]],wc)}}
const plankF=(g,K,it,q)=>{if(it.d>8)return;g.strokeStyle='rgba(25,15,8,.45)';g.lineWidth=1.2;g.beginPath();const xa=Math.min(q.p[0][0],q.p[1][0]),xb=Math.max(q.p[0][0],q.p[1][0]);for(let xx=Math.ceil(xa/.18)*.18;xx<xb;xx+=.18){const a=K.P(xx,0,q.p[2][2]),b=K.P(xx,0,q.p[0][2]);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()};
function doorTex(x,col='#5a4130'){x.fillStyle=col;x.fillRect(0,0,300,690);x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=6;x.strokeRect(30,40,240,260);x.strokeRect(30,360,240,280)}
// puerta con bisagra: hinge (x,z), ancho, eje del plano ('x' pared lateral / 'z' pared del fondo), ángulo y sentido. Se recorta al hueco.
function hingedDoor(Q,o){const {hx,hz,w,plane,out}=o,a=o.a+(o.shake||0),h=2.05;let free,frame;
  if(plane==='x'){free=[hx-out*Math.sin(a)*w,hz-Math.cos(a)*w];frame=[[hx,h,hz],[hx,h,hz-w],[hx,0,hz],[hx,0,hz-w]]}
  else{free=[hx-Math.cos(a)*w*(o.dir||1),hz+Math.sin(a)*w*out];frame=[[hx-w*(o.dir||1),h,hz],[hx,h,hz],[hx-w*(o.dir||1),0,hz],[hx,0,hz]]}
  const leaf=plane==='x'?[[hx,h,hz],[free[0],h,free[1]],[hx,0,hz],[free[0],0,free[1]]]:[[free[0],h,free[1]],[hx,h,hz],[free[0],0,free[1]],[hx,0,hz]];
  const mid=frame[0];Q.push({p:[frame[0],frame[1],frame[3],frame[2]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{const fp=frame.map(p=>K.P(...p));if(fp.some(p=>!p))return;
    g.save();g.beginPath();g.moveTo(fp[0][0],fp[0][1]);g.lineTo(fp[1][0],fp[1][1]);g.lineTo(fp[3][0],fp[3][1]);g.lineTo(fp[2][0],fp[2][1]);g.closePath();g.clip();
    if(a>.02){const gr=g.createLinearGradient(0,fp[0][1],0,fp[2][1]);gr.addColorStop(0,rgba(o.behind||[10,8,6],1));gr.addColorStop(1,rgba((o.behind2||o.behind||[10,8,6]),1));g.fillStyle=gr;g.fillRect(0,0,W,H);if(o.behindF)o.behindF(g,K,fp)}
    texQuad(g,K,leaf,300,690,x=>{doorTex(x,o.col);if(o.knobSide!==false){x.fillStyle='#c9a659';x.beginPath();x.arc(o.knobAtLeft?40:260,345,14,0,7);x.fill()}},{L:clamp((it.L||.3)*1.2+.1,0,1),fk:0,fc:[0,0,0]});g.restore();
    if(o.under&&a<.05){const a1=K.P(...(plane==='x'?[hx+.01,.0,hz]:[hx-w*(o.dir||1),.0,hz-.01])),b1=K.P(...(plane==='x'?[hx+.01,.0,hz-w]:[hx,.0,hz-.01])),c1=K.P(...(plane==='x'?[hx+.01,.035,hz-w]:[hx,.035,hz-.01])),d1=K.P(...(plane==='x'?[hx+.01,.035,hz]:[hx-w*(o.dir||1),.035,hz-.01]));
      if(a1&&b1&&c1&&d1){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,200,120,${Math.min(1,2.6*o.under)})`;g.beginPath();g.moveTo(a1[0],a1[1]);g.lineTo(b1[0],b1[1]);g.lineTo(c1[0],c1[1]);g.lineTo(d1[0],d1[1]);g.fill();g.restore();
        if(o.feet){g.fillStyle='rgba(0,0,0,.9)';o.feet.forEach(u=>{const pa=K.P(...(plane==='x'?[hx+.01,0,hz-u]:[hx-w*(o.dir||1)+u,0,hz-.01])),pb=K.P(...(plane==='x'?[hx+.01,.025,hz-u-.12]:[hx-w*(o.dir||1)+u+.12,.025,hz-.01]));if(pa&&pb)g.fillRect(Math.min(pa[0],pb[0]),pb[1],Math.abs(pb[0]-pa[0])+2,pa[1]-pb[1]+1)})}}}}})}
// ---------- cuarto del narrador (vista lateral) ----------
const [TVC,tvx2]=OFF(640,480);
function tvSmall(t,mode){const x=tvx2;if(mode==='off'){x.fillStyle='#0b0d0e';x.fillRect(0,0,640,480);return}if(mode==='static'){for(let i=0;i<500;i++){const v=Math.random()*255|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(Math.random()*640,Math.random()*480,14,6)}return}
  x.drawImage(EASC,0,0,1440,1080,0,0,640,480)}
function bedTV(t){if(t<LT(10)+3.9)return 'off';if(t<LT(10)+4.4)return 'static';if(t<LT(102)+.1&&t>=LT(90)+.2)return 'off';return 'eas'}
function bedroom(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const Q=[],QF=[],tm=bedTV(t);const env={lights:[],amb:.035,fall:.9,tint:[.92,.94,1.04],max:1.5};
  if(tm!=='off'){easDraw(t,'eas2');env.lights.push({x:.6,y:1.05,z:.55,i:tm==='static'?1.4:2.0,on:.85+.15*Math.sin(t*23)*Math.sin(t*7)})}
  env.lights.push({x:2.55,y:1.0,z:.55,i:.9,on:1});env.lights.push({x:1.85,y:1.7,z:1.1,i:.3,on:1});const hl=hallLight(t);env.lights.push({x:-1.5,y:.05,z:.55,i:.5*hl,on:1});
  floorWalls(Q,-1.6,3.4,-4.8,1.2,2.6,{floorF:plankF,noLeft:1});
  for(let z=-4.8;z<1.2-1e-6;z+=.6){const z2=Math.min(1.2,z+.6);if(z2<=.1||z>=1.0)quadW(Q,[[-1.6,0,z],[-1.6,2.6,z],[-1.6,2.6,z2],[-1.6,0,z2]],[40,44,52])}quadW(Q,[[-1.6,2.05,.1],[-1.6,2.6,.1],[-1.6,2.6,1.0],[-1.6,2.05,1.0]],[40,44,52]);
  hingedDoor(Q,{hx:-1.6,hz:1.0,w:.9,plane:'x',a:doorBed(t),out:1,under:hl,behind:[60,45,20],behind2:[20,16,10],knobAtLeft:false});
  // armario cerrado, mueble con tele, ventana, escritorio
  quadW(Q,[[-.75,0,1.18],[-.75,2.1,1.18],[-.05,2.1,1.18],[-.05,0,1.18]],[0,0,0],{a:0,bias:.05,f:(g,K,it)=>texQuad(g,K,tq4([-.75,2.1,1.18],[-.05,2.1,1.18],[-.75,0,1.18]),280,840,x=>{x.fillStyle='#6b5340';x.fillRect(0,0,280,840);x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=5;x.strokeRect(14,20,118,800);x.strokeRect(148,20,118,800);x.fillStyle='#c9a659';x.fillRect(120,420,8,30);x.fillRect(152,420,8,30)},{L:clamp(it.L*1.3+.15,0,1),fk:0,fc:[0,0,0]})});
  cube(Q,S0,.15,1.05,0,.68,.72,1.18,[60,44,34]);cube(Q,S0,.3,.9,.68,1.22,.75,1.15,[30,30,32]);
  const TP=[[.36,1.17,.745],[.84,1.17,.745],[.36,.74,.745],[.84,.74,.745]];quadW(Q,[TP[0],TP[1],TP[3],TP[2]],[0,0,0],{a:0,bias:.3,f:(g,K)=>{tvSmall(t,tm);texQuad(g,K,TP,640,480,x=>x.drawImage(TVC,0,0),false);if(tm!=='off'){const c=K.P(.6,.95,.745);if(c)glowAt(g,c[0],c[1],K.F*1.2/c[2],tm==='static'?[200,210,220]:[70,110,255],.3)}}});
  const WP=[[1.35,2.15,1.19],[2.3,2.15,1.19],[1.35,1.25,1.19],[2.3,1.25,1.19]];quadW(Q,[WP[0],WP[1],WP[3],WP[2]],[0,0,0],{a:0,bias:.05,f:(g,K)=>texQuad(g,K,WP,200,190,x=>{x.fillStyle='#07101c';x.fillRect(0,0,200,190);for(let i=0;i<25;i++){x.fillStyle=`rgba(255,${200+hash(i)*40|0},120,${.3+hash(i*3)*.5})`;x.fillRect(hash(i*7)*200,100+hash(i*5)*80,3,4)}x.strokeStyle='rgba(190,210,230,.35)';for(let i=0;i<30;i++){const yy=(hash(i*9)*190+t*150)%190,xx=hash(i*13)*200;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-2,yy+12);x.stroke()}x.strokeStyle='#1a1a20';x.lineWidth=8;x.strokeRect(0,0,200,190);x.beginPath();x.moveTo(100,0);x.lineTo(100,190);x.stroke()},false)});
  cube(Q,S0,2.0,3.3,.72,.76,.2,1.05,[30,30,34]);[[3.24,.22],[2.02,.98],[3.24,.98]].forEach(([x,z])=>cube(Q,S0,x,x+.05,0,.72,z,z+.05,[20,20,24]));cube(QF,S0,2.02,2.07,0,.72,.22,.27,[20,20,24]);
  cube(Q,S0,2.62,2.68,.76,1.02,.55,.65,[16,16,18]);cube(Q,S0,2.6,2.66,.95,1.32,.3,.95,[12,12,14]);
  const MP=[[2.595,1.3,.92],[2.595,1.3,.33],[2.595,.97,.92],[2.595,.97,.33]];quadW(Q,[MP[0],MP[1],MP[3],MP[2]],[0,0,0],{a:0,bias:.2,f:(g,K)=>texQuad(g,K,MP,320,180,x=>{x.fillStyle=t>LT(10)+2?'#1a0c10':'#0c1a24';x.fillRect(0,0,320,180);x.fillStyle='#1f6a5a';x.fillRect(0,120,320,60);x.fillStyle='#e9eef2';x.font='700 14px Inter';x.fillText(t>LT(10)+2?'COMPAÑERO DESCONECTADO':'HOLLOW PINES',10,20)},false)});
  cube(Q,S0,2.08,2.36,.76,.785,.45,.75,[14,14,16]);lineItem(Q,[[2.0,.74,1.05],[2.65,.74,1.05],[3.3,.74,1.05]],'rgba(190,80,255,1)',.012,{raw:1});
  if(o.hsDesk){const p=[2.42,.8,.6];quadW(Q,[p,p,p],[0,0,0],{a:0,bias:.3,f:(g,K)=>{const a=K.P(...p);if(a)headsetObj(g,a[0],a[1],K.F/a[2],.15)}})}
  if(o.phoneDesk){const p=[2.28,.77,.42];quadW(Q,[p,p,p],[0,0,0],{a:0,bias:.35,f:(g,K)=>{const a=K.P(...p);if(!a)return;const sc=K.F/a[2];g.fillStyle='#0b0b0d';g.save();g.translate(a[0],a[1]);g.transform(1,0,-.6,.3,0,0);g.fillRect(-sc*.04,-sc*.08,sc*.08,sc*.16);g.restore();if(o.phoneLit){glowAt(g,a[0],a[1],sc*.25,[120,180,255],.4)}}})}
  const K=cam3(cam);drawWorld(g,K,Q,env);if(hl>0){const p=K.P(-1.5,0,.55);if(p){g.save();g.globalCompositeOperation='lighter';g.translate(p[0],p[1]);g.scale(1,.28);glowAt(g,0,0,K.F*.9/p[2],[255,170,90],.35*hl/.34);g.restore()}}return {K,QF,env}}
// ---------- pasillo de arriba ----------
const HZ=1.4,HDOORS={mom:[-5.6,-4.7],me:[-3.9,-3.0],bath:[-1.9,-1.0],sis:[1.3,2.2]},TABLE=[-.4,.5],STX=3.0;
function hallway(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const Q=[],QF=[],RQ=o.railFG?QF:Q;const nv=o.nv;
  const env={lights:[],amb:nv?.12:(o.dark?.012:.025),fall:nv?.16:.6,tint:nv?[1,1,1]:[.95,.95,1.05],max:1.5};
  if(!o.dark)env.lights.push({x:4.4,y:-1.2,z:.9,i:nv?0:3.2*(o.kitchen??1),on:1});
  floorWalls(Q,-7,STX,-5,HZ,2.5,{floorF:plankF,wall:[70,62,56],floor:[92,66,46],noRight:1});
  // rellano delante del hueco de la escalera, pared del fondo del pasillo y pared lateral del hueco
  for(let z=-5;z<.38-1e-6;z+=.6){const z2=Math.min(.38,z+.6);quadW(Q,[[STX,0,z2],[4.6,0,z2],[4.6,0,z],[STX,0,z]],[92,66,46],{f:plankF});quadW(Q,[[4.6,0,z2],[4.6,2.5,z2],[4.6,2.5,z],[4.6,0,z]],[70,62,56])}
  quadW(Q,[[4.6,1.0,1.4],[4.6,2.5,1.4],[4.6,2.5,.38],[4.6,1.0,.38]],[70,62,56]);for(let x=STX;x<7;x+=.8){const x2=Math.min(7,x+.8),top=x>=4.6-1e-6?2.5:0;quadW(Q,[[x,-2.7,.38],[x2,-2.7,.38],[x2,top,.38],[x,top,.38]],[62,54,48])}
  // pared del fondo y techo sobre la escalera; paredes del hueco de la escalera
  for(let x=STX;x<7;x+=1){quadW(Q,[[x,-2.7,HZ],[x,2.5,HZ],[x+1,2.5,HZ],[x+1,-2.7,HZ]],[70,62,56]);quadW(Q,[[x,2.5,-5],[x+1,2.5,-5],[x+1,2.5,HZ],[x,2.5,HZ]],[32,34,40])}
  for(let i=0;i<13;i++){const x0=STX+.05+i*.28,y=-(i+1)*.2;cube(Q,S0,x0,x0+.28,y-.2,y,.4,1.38,[96,70,50].map(v=>v*(.9+hash(i)*.1)))}
  quadW(Q,[[STX+3.7,-2.7,.4],[STX+3.7,-2.7,1.38],[9,-2.7,1.38],[9,-2.7,.4]],[150,140,110],{e:o.kitchen??1});
  // barandilla
  lineItem(RQ,[[STX,.95,.35],[STX+1.8,.95-1.3,.35],[STX+3.6,.95-2.6,.35]],[60,40,28],.05);for(let i=0;i<13;i++){const x0=STX+.15+i*.28,yb=-(i+1)*.2;lineItem(RQ,[[x0,yb,.35],[x0,yb+.47,.35],[x0,yb+.95,.35]],[70,50,34],.025)}
  lineItem(RQ,[[STX,0,.35],[STX,.5,.35],[STX,1.0,.35]],[60,40,28],.07);lineItem(RQ,[[STX,.95,.35],[STX,.95,.9],[STX,.95,1.38]],[60,40,28],.05);
  // puertas
  const dz=HZ-.01;hingedDoor(Q,{hx:HDOORS.mom[1],hz:dz,w:.9,plane:'z',a:0,out:1,under:o.momLight??.25,feet:o.momFeet});
  hingedDoor(Q,{hx:HDOORS.me[0],hz:dz,w:.9,plane:'z',a:o.meDoor??1.25,out:-1,dir:-1,knobAtLeft:true,behind:[20,26,60],behind2:[8,10,20]});
  hingedDoor(Q,{hx:HDOORS.bath[1],hz:dz,w:.9,plane:'z',a:0,out:1,col:'#d8d4c8',under:o.bathLight??0});
  hingedDoor(Q,{hx:HDOORS.sis[1],hz:dz,w:.9,plane:'z',a:o.sisDoor??.32,out:1,behind:[16,14,26],behind2:[6,6,10],col:'#e8dcd0',behindF:(g,K,fp)=>{for(let i=0;i<14;i++){const px=lerp(fp[0][0],fp[1][0],hash(i*3)),py=lerp(fp[0][1],fp[2][1],hash(i*5));g.fillStyle=`rgba(255,240,180,${.3+.3*Math.sin(t*2+i)})`;g.fillRect(px+Math.sin(t*.5+i)*8,py,3,3)}}});
  // mesita con lámpara y el marco de la foto
  cube(Q,S0,TABLE[0],TABLE[1],.76,.8,1.05,1.38,[74,48,30].map(v=>v*(1+tableShake(t)*0)),{bias:-.02});[[TABLE[0]+.02,1.07],[TABLE[1]-.06,1.07],[TABLE[0]+.02,1.32],[TABLE[1]-.06,1.32]].forEach(([x,z])=>cube(Q,S0,x+tableShake(t)*.02,x+.04+tableShake(t)*.02,0,.76,z,z+.04,[54,34,20]));
  cube(Q,S0,-.28,-.14,.8,.84,1.2,1.32,[30,30,30]);cube(Q,S0,-.23,-.19,.84,1.1,1.24,1.28,[30,30,30]);
  const fr=frameState(t);quadW(Q,[[fr.x,fr.y,fr.z],[fr.x,fr.y,fr.z],[fr.x,fr.y,fr.z]],[0,0,0],{a:0,bias:.3,f:(g,K)=>{const a=K.P(fr.x,fr.y,fr.z);if(!a)return;const sc=K.F/a[2];g.save();g.translate(a[0],a[1]);g.rotate(fr.rot);
    if(!fr.broken){g.fillStyle='#c9a659';g.fillRect(-sc*.1,-sc*.24,sc*.2,sc*.24);g.fillStyle='#4a5a6a';g.fillRect(-sc*.085,-sc*.225,sc*.17,sc*.21);g.fillStyle='rgba(240,200,160,.8)';for(let q=0;q<4;q++){g.beginPath();g.arc(-sc*.055+q*sc*.037,-sc*.14,sc*.018,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-sc*.085,-sc*.225,sc*.05,sc*.21)}
    else{g.fillStyle='#c9a659';g.fillRect(-sc*.12,-sc*.02,sc*.24,sc*.03);g.fillStyle='rgba(220,235,245,.8)';for(let q=0;q<14;q++){const px=(hash(q*3)-.5)*sc*.6,py=-(hash(q*7))*sc*.03;g.beginPath();g.moveTo(px,py);g.lineTo(px+sc*.02,py-sc*.01);g.lineTo(px+sc*.01,py+sc*.005);g.fill()}}g.restore()}});
  // fotos en la pared, cámara del vigilabebés
  [[-6.3,1.5],[-2.5,1.6],[.8,1.45],[2.65,1.6]].forEach(([x,y],i)=>{const P=[[x-.18,y+.24,HZ-.02],[x+.18,y+.24,HZ-.02],[x-.18,y-.2,HZ-.02],[x+.18,y-.2,HZ-.02]];quadW(Q,[P[0],P[1],P[3],P[2]],[0,0,0],{a:0,bias:.04,f:(g,K,it)=>texQuad(g,K,P,90,110,x=>{x.fillStyle='#2a1a10';x.fillRect(0,0,90,110);x.fillStyle=['#7a8a6a','#8a6a5a','#5a6a8a','#7a7a5a'][i];x.fillRect(8,8,74,94);x.fillStyle='rgba(240,210,170,.8)';x.beginPath();x.arc(45,48,16,0,7);x.fill()},{L:clamp(it.L*1.4+.1,0,1),fk:0,fc:[0,0,0]})})});
  const cmp=[-6.6,2.38,.9];quadW(Q,[cmp,cmp,cmp],[0,0,0],{a:0,bias:.1,f:(g,K)=>{const a=K.P(...cmp);if(!a)return;const sc=K.F/a[2];g.fillStyle='#e8e8e8';rr(g,a[0]-sc*.06,a[1]-sc*.04,sc*.12,sc*.08,sc*.02);g.fill();g.fillStyle='#111';g.beginPath();g.arc(a[0]+sc*.02,a[1],sc*.025,0,7);g.fill();g.fillStyle=Math.floor(t*2)%2?'#ff2020':'#401010';g.beginPath();g.arc(a[0]-sc*.035,a[1]-sc*.02,sc*.008,0,7);g.fill()}});
  if(o.corr){for(let x=-7;x<4.6-1e-6;x+=1){const x2=Math.min(4.6,x+1);quadW(Q,[[x2,0,-.6],[x2,2.5,-.6],[x,2.5,-.6],[x,0,-.6]],[70,62,56])}[[-5.2,1.5],[-2.2,1.6],[.6,1.45]].forEach(([x,y],i)=>{const P=[[x+.2,y+.25,-.58],[x-.2,y+.25,-.58],[x+.2,y-.2,-.58],[x-.2,y-.2,-.58]];quadW(Q,[P[0],P[1],P[3],P[2]],[0,0,0],{a:0,bias:.04,f:(g,K,it)=>texQuad(g,K,P,90,110,x=>{x.fillStyle='#2a1a10';x.fillRect(0,0,90,110);x.fillStyle=['#7a8a6a','#8a6a5a','#5a6a8a'][i];x.fillRect(8,8,74,94)},{L:clamp(it.L*1.2,0,1),fk:0,fc:[0,0,0]})})})}
  if(nv)env.lights.push({x:-6.2,y:2.1,z:.4,i:4.5,on:1});
  if(o.extra)o.extra(Q,env);
  const K=cam3(cam);drawWorld(g,K,Q,env);
  // luz amarilla que sube por la escalera
  if(!o.dark&&!nv){const p=K.P(STX+1.6,-.8,.9);if(p)glowAt(g,p[0],p[1],K.F*3/p[2],[255,190,100],.28*(o.kitchen??1))}
  return {K,env,QF}}
// la cosa: altísima, muy delgada, encorvada bajo el techo; la cabeza le cuelga a la altura de los hombros (vista de frente)
function thingDraw(g,x,fy,h,t,o={}){const s=h/100;g.save();g.translate(x,fy);const col=o.col||'#c8c8c0',dk=o.dk||'#5a5a56',sw=Math.sin(t*1.1)*.6,br=1+.012*Math.sin(t*2.3);
  g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(0,0,13*s,2.4*s,0,0,7);g.fill();
  // piernas largas y huesudas
  [-1,1].forEach(d=>{limb(g,[[d*3.6*s,-46*s],[d*5.6*s,-25*s],[d*4.6*s,-2*s]],[3.8*s,2.2*s,1.6*s],dk,col,dk);g.fillStyle=col;g.beginPath();g.arc(d*5.6*s,-25*s,1.7*s,0,7);g.fill();g.fillStyle=dk;g.beginPath();g.ellipse(d*5.6*s,-1*s,3*s,1.1*s,0,0,7);g.fill()});
  // pelvis y torso consumido
  const tg=g.createLinearGradient(-10*s,0,10*s,0);tg.addColorStop(0,dk);tg.addColorStop(.5,col);tg.addColorStop(1,dk);g.fillStyle=tg;
  g.beginPath();g.moveTo(-9.5*s,-80*s);g.quadraticCurveTo(0,-83*s*br,9.5*s,-80*s);g.quadraticCurveTo(7.5*s,-70*s,6*s,-62*s);g.quadraticCurveTo(3.6*s,-55*s,4*s,-49*s);g.lineTo(5.2*s,-45*s);g.lineTo(-5.2*s,-45*s);g.lineTo(-4*s,-49*s);g.quadraticCurveTo(-3.6*s,-55*s,-6*s,-62*s);g.quadraticCurveTo(-7.5*s,-70*s,-9.5*s,-80*s);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.5*s;for(let i=0;i<5;i++){const y=-76*s+i*3.2*s;g.beginPath();g.moveTo(-6.5*s+i*.5*s,y);g.quadraticCurveTo(-2*s,y+1.8*s,-.6*s,y+.6*s);g.moveTo(6.5*s-i*.5*s,y);g.quadraticCurveTo(2*s,y+1.8*s,.6*s,y+.6*s);g.stroke()}
  g.beginPath();g.moveTo(0,-79*s);g.lineTo(0,-60*s);g.stroke();
  // brazos larguísimos hasta las rodillas, dedos finos que se mueven
  [-1,1].forEach(d=>{const ex=d*12.5*s,ey=-57*s,wx=d*10.5*s+d*sw*s,wy=-31*s;limb(g,[[d*9*s,-79*s],[ex,ey],[wx,wy]],[3*s,1.9*s,1.5*s],dk,col,dk);g.fillStyle=col;g.beginPath();g.arc(ex,ey,1.4*s,0,7);g.fill();g.strokeStyle=col;g.lineWidth=.7*s;g.lineCap='round';for(let f=0;f<4;f++){const fx=wx+d*(f-1.5)*1.0*s,curl=Math.sin(t*3+f+d)*.9*s;g.beginPath();g.moveTo(fx,wy);g.quadraticCurveTo(fx+d*.4*s,wy+5*s,fx+curl,wy+11*s+f%2*s);g.stroke()}});
  // cuello doblado: la cabeza cuelga a la altura del pecho, ladeada
  g.strokeStyle=col;g.lineWidth=2.4*s;g.beginPath();g.moveTo(0,-81*s);g.quadraticCurveTo(1*s,-86*s,2.4*s,-83*s);g.stroke();
  g.save();g.translate(2.6*s,-79*s);g.rotate(o.tilt??.55);const hg=g.createRadialGradient(-1*s,-3*s,.5*s,0,0,8*s);hg.addColorStop(0,col);hg.addColorStop(1,dk);g.fillStyle=hg;g.beginPath();g.ellipse(0,-.5*s,4.4*s,7.6*s,0,0,7);g.fill();
  const tn=o.turn||0;g.translate(tn*2.2*s,0);g.scale(1-.5*Math.abs(tn),1);
  const eg=(ex)=>{const r=g.createRadialGradient(ex,-1.2*s,.1*s,ex,-1.2*s,1.9*s);r.addColorStop(0,'rgba(0,0,0,.95)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.beginPath();g.ellipse(ex,-1.2*s,1.5*s,2.1*s,0,0,7);g.fill()};eg(-1.7*s);eg(1.7*s);
  if(o.eyes){g.fillStyle='rgba(255,255,255,.95)';g.shadowColor='#fff';g.shadowBlur=4*s;g.beginPath();g.arc(-1.7*s,-1.1*s,.42*s,0,7);g.arc(1.7*s,-1.1*s,.42*s,0,7);g.fill();g.shadowBlur=0}
  const mg=g.createRadialGradient(0,4.2*s,.1*s,0,4.2*s,2.2*s);mg.addColorStop(0,'rgba(0,0,0,.95)');mg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=mg;g.beginPath();g.ellipse(0,4.4*s,.9*s,2.3*s+.3*s*Math.sin(t*2.3),0,0,7);g.fill();g.restore();g.restore()}
// ---------- vista escalera abajo (cocina iluminada y la sombra) ----------
function stairsPOV(g,t,ks){const sk2=clamp((ks-.8)/4.6);const r=hallway(g,t,{x:STX-.25,y:1.62,z:.86,yaw:Math.PI/2+Math.sin(t*.5)*.012,pitch:-.6+Math.sin(t*.7)*.008,F:700},{kitchen:1.3,extra:(Q,env)=>{
    for(let x=6.45;x<10;x+=.4)for(let z=.0;z<1.8;z+=.4)quadW(Q,[[x,-2.69,z+.4],[x+.4,-2.69,z+.4],[x+.4,-2.69,z],[x,-2.69,z]],((Math.round(x/.4)+Math.round(z/.4))%2)?[230,220,190]:[170,160,135],{e:1.15});
    // sombra alargada que cruza el suelo de la cocina, muy despacio
    const pz=lerp(-.3,1.9,sk2),px=6.3;quadW(Q,[[px,-2.68,pz],[px,-2.68,pz],[px,-2.68,pz]],[0,0,0],{a:0,bias:2,f:(g,K)=>{if(sk2<=0||sk2>=1)return;const pts=[];for(let i=0;i<=20;i++){const u=i/20,w=(u>.84?.3:.13)*(1-u*.15);pts.push([px+.2+u*2.2,pz-w]);}for(let i=20;i>=0;i--){const u=i/20,w=(u>.84?.3:.13)*(1-u*.15);pts.push([px+.2+u*2.2,pz+w])}
      const sp=pts.map(([x,z])=>K.P(x,-2.685,z));if(sp.some(q=>!q))return;g.save();g.filter='blur(5px)';g.fillStyle='rgba(0,0,0,.82)';g.beginPath();sp.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();g.restore()}})}});
  const p=r.K.P(7.5,-2.5,.9);if(p)glowAt(g,p[0],p[1],600,[255,190,110],.18);return r}

// ---------- cuarto de Lucía ----------
// puerta en la pared izquierda (x=-2.8, bisagra z=1.0, abre hacia dentro), cama x -1.8..-0.2 contra el fondo, mesilla con lámpara y proyector,
// ventana, balda con la radio y armario empotrado de dos puertas (hueco real de 0.6 m detrás de la pared del fondo)
const SZ=1.3,SX0=-2.8,SX1=2.8,CLX=[1.6,2.6],CLD=1.9;
function sisRoom(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const Q=[],QF=[];const lamp=o.lamp??1,proj=o.proj??1,dawn=o.dawn||0;
  const env={lights:[],amb:(lamp||dawn?.016:.003)+.22*dawn,fall:lamp?.55:.9,tint:dawn?[1.0,1,1.02]:[.95,.9,1.08],max:1.5};
  if(lamp)env.lights.push({x:.15,y:.95,z:1.0,i:1.1,on:lamp*(.92+.05*Math.sin(t*1.7))});if(proj&&!dawn)env.lights.push({x:.08,y:.7,z:1.05,i:lamp?.35:.12,on:1});
  if(o.phoneLight)env.lights.push({x:o.phoneLight[0],y:o.phoneLight[1],z:o.phoneLight[2]??.6,i:.45,on:1});if(dawn)env.lights.push({x:.85,y:1.5,z:1.0,i:2.2*dawn,on:1});
  if(o.radio)env.lights.push({x:1.27,y:.7,z:1.05,i:.25,on:1});
  floorWalls(Q,SX0,SX1,-4.5,SZ,2.5,{floorF:plankF,wall:[92,72,98],floor:[96,72,52],noLeft:1,noBack:1});
  const WC=[92,72,98];[[SX0,-1.8],[-1.8,-.8],[-.8,.2],[.2,1.2],[1.2,CLX[0]],[CLX[1],SX1]].forEach(([a,b])=>quadW(Q,[[a,0,SZ],[a,2.5,SZ],[b,2.5,SZ],[b,0,SZ]],WC));quadW(Q,[[CLX[0],2.1,SZ],[CLX[0],2.5,SZ],[CLX[1],2.5,SZ],[CLX[1],2.1,SZ]],WC);
  if(o.front)for(let x=SX0;x<SX1-1e-6;x+=1)quadW(Q,[[x,0,-4.5],[x+1,0,-4.5],[x+1,2.5,-4.5],[x,2.5,-4.5]],WC);
  for(let z=-4.5;z<SZ-1e-6;z+=.6){const z2=Math.min(SZ,z+.6);if(z2<=.1+1e-6||z>=1.0-1e-6)quadW(Q,[[SX0,0,z],[SX0,2.5,z],[SX0,2.5,z2],[SX0,0,z2]],WC);else{if(z<.1)quadW(Q,[[SX0,0,z],[SX0,2.5,z],[SX0,2.5,.1],[SX0,0,.1]],WC);if(z2>1.0)quadW(Q,[[SX0,0,1.0],[SX0,2.5,1.0],[SX0,2.5,z2],[SX0,0,z2]],WC)}}
  quadW(Q,[[SX0,2.05,.1],[SX0,2.5,.1],[SX0,2.5,1.0],[SX0,2.05,1.0]],WC);
  // hueco del armario: fondo, laterales, suelo y techo; ropa colgada
  quadW(Q,[[CLX[0],0,CLD],[CLX[0],2.1,CLD],[CLX[1],2.1,CLD],[CLX[1],0,CLD]],[40,34,40]);quadW(Q,[[CLX[0],0,SZ],[CLX[0],2.1,SZ],[CLX[0],2.1,CLD],[CLX[0],0,CLD]],[46,38,46]);quadW(Q,[[CLX[1],0,CLD],[CLX[1],2.1,CLD],[CLX[1],2.1,SZ],[CLX[1],0,SZ]],[46,38,46]);
  quadW(Q,[[CLX[0],0,CLD],[CLX[1],0,CLD],[CLX[1],0,SZ],[CLX[0],0,SZ]],[60,46,36]);quadW(Q,[[CLX[0],2.1,SZ],[CLX[1],2.1,SZ],[CLX[1],2.1,CLD],[CLX[0],2.1,CLD]],[24,20,24]);
  lineItem(Q,[[CLX[0],1.92,1.75],[2.1,1.92,1.75],[CLX[1],1.92,1.75]],[150,150,150],.02,{bias:-.1});
  for(let i=0;i<7;i++){const x=1.68+i*.13,col=[[110,60,90],[60,80,130],[130,100,60],[70,110,80],[140,60,60],[90,90,110],[160,130,150]][i],len=.55+hash(i*9)*.35;quadW(Q,[[x,1.9,1.82],[x,1.9-len,1.82],[x+.11,1.9-len,1.7],[x+.11,1.9,1.7]],col,{bias:-.05})}
  // puerta (abre hacia dentro: out=-1) con su pomo y el pestillo
  hingedDoor(Q,{hx:SX0,hz:1.0,w:.9,plane:'x',a:o.door??0,out:-1,under:o.under??0,feet:o.feet,col:'#e8dcd0',behind:[24,20,16],behind2:[8,7,6],knobAtLeft:false,shake:o.doorShake});
  if((o.door??0)<.05){const kp=[SX0+.04,1.02,.22];QF.push({p:[kp,kp,kp],c:[0,0,0],a:0,f:(g,K)=>{const a=K.P(...kp);if(!a)return;const sc=K.F/a[2];g.save();g.translate(a[0],a[1]);g.fillStyle='#8a7240';g.beginPath();g.ellipse(0,0,sc*.035,sc*.04,0,0,7);g.fill();g.rotate(o.knobRot||0);const kg=g.createRadialGradient(-sc*.01,-sc*.012,1,0,0,sc*.03);kg.addColorStop(0,'#f6e3a0');kg.addColorStop(1,'#8a6a2a');g.fillStyle=kg;g.beginPath();g.ellipse(0,0,sc*.026,sc*.03,0,0,7);g.fill();g.strokeStyle='rgba(60,40,10,.8)';g.lineWidth=Math.max(1,sc*.004);g.beginPath();g.moveTo(-sc*.02,0);g.lineTo(sc*.02,0);g.stroke();g.restore();
    const lp=K.P(SX0+.04,1.2,.22);if(lp){g.save();g.translate(lp[0],lp[1]);g.fillStyle='#8a7240';g.fillRect(-sc*.02,-sc*.012,sc*.04,sc*.024);g.fillStyle='#d8c070';g.fillRect(o.latch?-sc*.02:-sc*.005,-sc*.006,sc*.028,sc*.012);g.restore()}}})}
  // alfombra, cama, sábanas por el suelo
  quadW(Q,[[-1.6,.004,.4],[.7,.004,.4],[.7,.004,-1.0],[-1.6,.004,-1.0]],[150,110,140],{bias:-.2});cube(Q,S0,-1.8,-.2,0,.32,.42,1.28,[80,60,50]);cube(Q,S0,-1.8,-.2,.32,.46,.42,1.28,[220,190,210]);cube(Q,S0,-1.78,-1.4,.46,.58,.6,1.15,[240,230,240]);
  cube(Q,S0,-1.82,-1.74,0,.95,1.2,1.3,[90,66,54]);quadW(Q,[[-.9,.012,.2],[-.1,.012,.3],[-.2,.012,-.4],[-.95,.012,-.3]],[210,180,200],{bias:-.15});
  // mesilla con lámpara y proyector de estrellas
  cube(Q,S0,-.12,.38,0,.5,.92,1.28,[200,180,160]);cube(Q,S0,.2,.3,.5,.53,1.05,1.15,[60,60,70]);cube(Q,S0,.24,.26,.53,.82,1.09,1.11,[60,60,70]);
  const lp=[.25,.9,1.1];quadW(Q,[lp,lp,lp],[0,0,0],{a:0,bias:.3,f:(g,K)=>{const a=K.P(...lp);if(!a)return;const sc=K.F/a[2];g.fillStyle=lamp?'#f4dcb0':'#6a5a4a';g.beginPath();g.moveTo(a[0]-sc*.09,a[1]+sc*.08);g.lineTo(a[0]+sc*.09,a[1]+sc*.08);g.lineTo(a[0]+sc*.06,a[1]-sc*.06);g.lineTo(a[0]-sc*.06,a[1]-sc*.06);g.closePath();g.fill();if(lamp)glowAt(g,a[0],a[1],sc*1.1,[255,200,130],.35*lamp)}});
  const pj=[.0,.56,1.08];quadW(Q,[pj,pj,pj],[0,0,0],{a:0,bias:.3,f:(g,K)=>{const a=K.P(...pj);if(!a)return;const sc=K.F/a[2];g.fillStyle='#2e3466';g.beginPath();g.arc(a[0],a[1],sc*.06,Math.PI,0);g.fill();g.fillStyle='#1c1f3a';g.fillRect(a[0]-sc*.065,a[1],sc*.13,sc*.03);if(proj){for(let i=0;i<6;i++){g.fillStyle='rgba(255,240,170,.9)';const an=t*.8+i;g.beginPath();g.arc(a[0]+Math.cos(an)*sc*.035,a[1]-sc*.03+Math.sin(an)*sc*.012,1.6,0,7);g.fill()}glowAt(g,a[0],a[1]-sc*.03,sc*.35,[255,230,150],.4)}}});
  // balda con la radio de emergencias
  cube(Q,S0,1.0,1.5,0,.55,.95,1.28,[200,180,160]);const rd=[1.25,.55,1.12];quadW(Q,[rd,rd,rd],[0,0,0],{a:0,bias:.35,f:(g,K)=>{const a=K.P(...rd);if(!a)return;const sc=K.F/a[2];g.fillStyle='#d4561c';rr(g,a[0]-sc*.16,a[1]-sc*.18,sc*.32,sc*.18,sc*.03);g.fill();g.fillStyle='#1a1a1c';rr(g,a[0]-sc*.14,a[1]-sc*.16,sc*.17,sc*.14,sc*.02);g.fill();g.strokeStyle='#999';g.lineWidth=Math.max(1.5,sc*.008);g.beginPath();g.moveTo(a[0]+sc*.12,a[1]-sc*.18);g.lineTo(a[0]+sc*.2,a[1]-sc*.42);g.stroke();
    g.fillStyle=o.radio?'#4dff7a':'#1c2a20';g.fillRect(a[0]+sc*.04,a[1]-sc*.14,sc*.08,sc*.04);if(o.radio)glowAt(g,a[0]+sc*.08,a[1]-sc*.12,sc*.35,[80,255,120],.45)}});
  // estrellas del proyector por paredes y techo (giran)
  if(proj&&dawn<.5)Q.push({p:[[0,2.4,SZ],[0,2.4,SZ],[0,2.4,SZ]],c:[0,0,0],a:0,bias:-8,f:(g,K)=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const a=hash(i*3)*6.28+t*.12,r=.5+hash(i*7)*2.6,wx=.0+Math.cos(a)*r,wy=.9+Math.sin(a)*r*.75+hash(i)*.4;if(wy<.15||wy>2.48)continue;const p=K.P(clamp(wx,SX0+.02,SX1-.02),wy,SZ-.012);if(!p)continue;g.fillStyle=`rgba(255,240,170,${(.35+.25*Math.sin(t*3+i))*(1-dawn*2)*(lamp?1:1.6)})`;g.beginPath();g.arc(p[0],p[1],lamp?2.4:3.4,0,7);g.fill()}
    for(let i=0;i<40;i++){const a=hash(i*11)*6.28+t*.12,r=.6+hash(i*13)*2,wx=Math.cos(a)*r,wz=1.0+Math.sin(a)*r*.9-1.6;const p=K.P(clamp(wx,SX0+.02,SX1-.02),2.49,clamp(wz,-4.4,SZ-.02));if(!p)continue;g.fillStyle=`rgba(255,240,170,${.3+.2*Math.sin(t*2+i)})`;g.beginPath();g.arc(p[0],p[1],2,0,7);g.fill()}g.restore()}});
  // dibujos sobre la cama (uno es el de la familia)
  [[-1.55,1.42,0],[-1.15,1.55,1],[-.72,1.4,2],[-.4,1.6,3]].forEach(([x,y,i])=>{const P=[[x-.17,y+.13,SZ-.015],[x+.17,y+.13,SZ-.015],[x-.17,y-.13,SZ-.015],[x+.17,y-.13,SZ-.015]];quadW(Q,[P[0],P[1],P[3],P[2]],[0,0,0],{a:0,bias:.04,f:(g,K,it)=>texQuad(g,K,P,90,68,x=>{if(i===1){x.drawImage(DRAWF(),0,0,900,660,0,0,90,68)}else{x.fillStyle='#f1ece0';x.fillRect(0,0,90,68);x.fillStyle=['#ffb000','#4cae4c','#3a6ad9','#d94f7a'][i];x.beginPath();x.arc(45,34,18,0,7);x.fill();x.strokeStyle='#333';x.lineWidth=2;x.beginPath();x.moveTo(20,60);x.lineTo(70,60);x.stroke()}x.fillStyle='rgba(230,220,200,.8)';x.fillRect(38,0,14,6)},{L:clamp(it.L*1.5+.12,0,1),fk:0,fc:[0,0,0]})})});
  // ventana con cortinas
  const WP=[[.45,2.0,SZ-.01],[1.0,2.0,SZ-.01],[.45,1.05,SZ-.01],[1.0,1.05,SZ-.01]];quadW(Q,[WP[0],WP[1],WP[3],WP[2]],[0,0,0],{a:0,bias:.05,f:(g,K)=>texQuad(g,K,WP,140,240,x=>{const sk=x.createLinearGradient(0,0,0,240);if(dawn){sk.addColorStop(0,'#7d8fb0');sk.addColorStop(1,'#e8b89a')}else{sk.addColorStop(0,'#04070d');sk.addColorStop(1,'#0e1626')}x.fillStyle=sk;x.fillRect(0,0,140,240);
    x.fillStyle=dawn?'#4a4a5a':'#020305';x.beginPath();x.moveTo(0,190);x.lineTo(30,170);x.lineTo(60,182);x.lineTo(100,160);x.lineTo(140,175);x.lineTo(140,240);x.lineTo(0,240);x.fill();if(!dawn)for(let i=0;i<6;i++){x.fillStyle='rgba(255,210,140,.5)';x.fillRect(10+hash(i)*120,195+hash(i*3)*30,3,4)}
    x.strokeStyle='#e8e0e8';x.lineWidth=7;x.strokeRect(0,0,140,240);x.beginPath();x.moveTo(70,0);x.lineTo(70,240);x.stroke();x.fillStyle='rgba(230,190,220,.92)';x.fillRect(0,0,26,240);x.fillRect(114,0,26,240)},false)});
  // puertas del armario (bisagras en x=1.6 y x=2.6, se abren hacia la habitación)
  if(!o.noClosetDoors)[[CLX[0],1,0],[CLX[1],-1,1]].forEach(([hx,dir,j])=>{const a=j?(o.closetR??0):(o.closetL??0),fx=hx+dir*Math.cos(a)*.5,fz=SZ-Math.sin(a)*.5;const leaf=j?[[fx,2.1,fz],[hx,2.1,SZ],[fx,0,fz],[hx,0,SZ]]:[[hx,2.1,SZ],[fx,2.1,fz],[hx,0,SZ],[fx,0,fz]];
    (o.closetFG?QF:Q).push({p:[leaf[0],leaf[1],leaf[3],leaf[2]],c:[0,0,0],a:0,bias:a>.1?.4:.08,f:(g,K,it)=>texQuad(g,K,leaf,250,1050,x=>{x.fillStyle='#e8dcd0';x.fillRect(0,0,250,1050);x.fillStyle='rgba(0,0,0,.28)';for(let yy=60;yy<1000;yy+=34)x.fillRect(30,yy,190,12);x.fillStyle='#c9a659';x.fillRect(j?20:220,500,10,50)},{L:clamp((it.L||.3)*1.3+.1,0,1),fk:0,fc:[0,0,0]})})});
  if(o.extra)o.extra(Q,env,QF);
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env,QF}}

// ================== ESTADO DE LOS OBJETOS (cada acción deja huella) ==================
const TB=LT(43)+1.1,TF=LE(43)+.3,TFL=TF+.42,TPOW=LT(90)+.2,TPOW1=LT(101)+1.0;
const sk=(t,a,b)=>clamp((t-a)/(b-a));
function hallLight(t){let v=.34;const f0=LT(27)+.6;if(t>f0&&t<f0+2.8){const q=hash(Math.floor(t*14));v=q>.55?.34:q>.3?.08:0}if(t>=TPOW&&t<TPOW1)v=0;return v}
function doorBed(t){const t0=LT(37)+.75;if(t<t0)return 0;const k=(t-t0);return k<.7?.35*ease(k/.7):.35+.8*(1-Math.exp(-(k-.7)*1.1))}
function tableShake(t){const d=t-TB;return d>0&&d<1.4?Math.sin(d*38)*Math.exp(-d*4):0}
function frameState(t){if(t<TB)return {x:.22,y:.8,z:1.14,rot:0};if(t<TF){const d=t-TB;return {x:.22+.16*clamp(d/.3),y:.8,z:1.14,rot:.07*Math.sin(d*13)*Math.exp(-d*.9)+.05*clamp((t-TF+1)/1)}}
  if(t<TFL){const k=(t-TF)/(TFL-TF);return {x:lerp(.38,.62,k),y:.8*(1-k*k),z:lerp(1.14,1.0,k),rot:1.57*k}}return {x:.62,y:0,z:1.0,rot:0,broken:1}}
function sisDoorHall(t){const t0=LT(51)+.6;if(t<t0)return .32;return lerp(.32,1.42,ease(clamp((t-t0)/1.9)))}
function sisDoor(t){const t0=LT(55)+1.55;if(t<t0)return 1.4;const k=clamp((t-t0)/.8);return 1.4*(1-k*k)}
function knobRot(t){const a=LT(76)+.6,b=LT(77)+2.6;if(t<a)return 0;if(t<b)return .95*ease((t-a)/(b-a))+.02*Math.sin(t*30);if(t<LT(78)-.45)return .95;let r=0;if(t>LT(82)-.3&&t<LT(84))r=.08*Math.sin(t*17);return r}
const BANGS=[];{let q=LT(82)-.55,gap=1.25;while(q<LT(84)-.25){BANGS.push(q);q+=gap;gap=Math.max(.62,gap*.9)}}
function doorShake(t){let v=0;BANGS.forEach(b=>{const d=t-b;if(d>0&&d<.5)v+=.014*Math.exp(-d*9)*Math.cos(d*60)});if(t>LT(89)&&t<LT(90)+.2)v+=.005*(.5+.5*Math.sin((t-LT(89))*2.1));return v}
function closetL(t){if(t<LT(58)+1.0)return 0;if(t<LT(61)+2.6)return 1.35*ease(sk(t,LT(58)+1.0,LT(58)+1.9));if(t<LT(88)+.1)return 1.35*(1-ease(sk(t,LT(61)+2.6,LT(61)+3.5)));return 1.45*ease(sk(t,LT(88)+.1,LT(88)+.8))}
function underSis(t){if(t>=TPOW&&t<TPOW1)return 0;return .36}
function thingAtDoor(t){return t>LT(76)-.5&&t<LT(98)+3.4}
const lampOn=t=>(t<TPOW||t>=TPOW1)?1:0;
// silla gamer de perfil (base de cinco patas con ruedas)
function chairProf(g,K,cx,zc,dir=1){const P=(x,y)=>K.P(cx+dir*(x-cx),y,zc);const c=P(cx,.1);if(!c)return;const sc=K.F/c[2];
  g.save();g.filter='blur(5px)';g.fillStyle='rgba(0,0,0,.5)';const sh=P(cx,0);g.beginPath();g.ellipse(sh[0],sh[1],sc*.36,sc*.05,0,0,7);g.fill();g.restore();
  g.strokeStyle='#0c0c0e';g.lineCap='round';g.lineWidth=sc*.045;[-.3,-.05,.28].forEach(dx=>{const w=P(cx+dx,.06);g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(w[0],w[1]);g.stroke();const wh=P(cx+dx,.03);g.fillStyle='#050506';g.beginPath();g.arc(wh[0],wh[1],sc*.03,0,7);g.fill()});
  const a=P(cx,.12),b=P(cx,.44);g.lineWidth=sc*.05;g.strokeStyle='#26262c';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
  const s0=P(cx-.26,.5),s1=P(cx+.24,.43);g.fillStyle='#16161a';g.fillRect(Math.min(s0[0],s1[0]),s0[1],Math.abs(s1[0]-s0[0]),s1[1]-s0[1]);g.fillStyle='#a8141f';g.fillRect(Math.min(s0[0],s1[0]),s1[1]-sc*.015,Math.abs(s1[0]-s0[0]),sc*.012);
  const bb=P(cx-.25,.5),bt=P(cx-.36,1.4),bt2=P(cx-.22,1.4),bb2=P(cx-.12,.5);g.fillStyle='#141418';g.beginPath();g.moveTo(bb[0],bb[1]);g.lineTo(bt[0],bt[1]);g.quadraticCurveTo((bt[0]+bt2[0])/2,bt[1]-sc*.04,bt2[0],bt2[1]);g.lineTo(bb2[0],bb2[1]);g.fill();
  g.strokeStyle='#a8141f';g.lineWidth=sc*.015;g.beginPath();g.moveTo(bb2[0],bb2[1]);g.lineTo(bt2[0],bt2[1]);g.stroke();const ar0=P(cx-.15,.68),ar1=P(cx+.15,.68),ap=P(cx,.5);g.strokeStyle='#101014';g.lineWidth=sc*.03;g.beginPath();g.moveTo(ap[0],ap[1]);g.lineTo(ap[0],ar0[1]);g.moveTo(ar0[0],ar0[1]);g.lineTo(ar1[0],ar1[1]);g.stroke()}
function chairPos(t){const a=LT(34)+.2;const k=ease(sk(t,a,a+.75));return {x:lerp(1.65,1.22,k),z:lerp(.62,.86,k),f:t<a?1:1}}
// posición de la cabeza (para llevar la mano a la oreja o a la boca)
function headW(st,cfg){const s=cfg.s,l=st.lean||0,shx=Math.sin(l)*LNA.torso*s,shy=st.hy+Math.cos(l)*LNA.torso*s,hx=shx+Math.sin(l)*.07*s+.02*s,hy=shy+.19*s;return [st.x+st.f*hx,hy]}

// ================== PISTAS DE LOS PERSONAJES ==================
const CS={wide:{x:-.3,y:1.5,z:-3.6,yaw:-.02,pitch:-.11,F:880},door:{x:-1.75,y:1.25,z:-.85,yaw:-.88,pitch:-.06,F:1000},closet:{x:1.55,y:1.3,z:-1.45,yaw:.12,pitch:-.1,F:900},talk:{x:1.3,y:1.0,z:-.55,yaw:.14,pitch:-.12,F:1000},hold:{x:-.6,y:1.4,z:-2.4,yaw:-.42,pitch:-.07,F:900},floor:{x:.55,y:.95,z:-1.9,yaw:-.1,pitch:-.05,F:950},win:{x:.72,y:1.45,z:-.6,yaw:.03,pitch:.04,F:1100},radio:{x:1.3,y:1.0,z:-.9,yaw:.1,pitch:-.08,F:1000}};
const CB={wide:{x:.85,y:1.35,z:-3.4,yaw:0,pitch:-.06,F:900},desk:{x:1.95,y:1.3,z:-1.15,yaw:.05,pitch:-.08,F:980},hs:{x:1.85,y:1.25,z:-.6,yaw:.02,pitch:-.05,F:1060},tv:{x:.6,y:.96,z:-.25,yaw:0,pitch:0,F:1180},door:{x:-.3,y:.45,z:-.9,yaw:-.95,pitch:-.03,F:950},knob:{x:.35,y:1.35,z:-1.5,yaw:-.62,pitch:-.05,F:900},turn:{x:1.1,y:1.3,z:-2.4,yaw:.05,pitch:-.06,F:900}};
const W0=(x,y)=>({w:[x,y]}),L0=(x,y)=>({l:[x,y]});
function touch(cam,P3,z){const K=cam3(cam),T=K.P(...P3);let x=P3[0],y=P3[1];for(let i=0;i<12;i++){const a=K.P(x,y,z),bx=K.P(x+.01,y,z),by=K.P(x,y+.01,z);const jx=(bx[0]-a[0])/.01,jy=(by[1]-a[1])/.01;x+=(T[0]-a[0])/jx;y+=(T[1]-a[1])/jy}return W0(x,y)}
// --- narrador en su cuarto ---
const NB=mkChar(NARR,{x:1.67,z:.62,hy:.55,f:1,lean:.24,head:1,tilt:.25,feet:[[2.04,.08],[1.98,.08]],hands:[W0(2.14,.8),W0(2.3,.8)],item:null,hs:'head',light:0,phoneOn:0},[
  {t:LT(10)+4.25,dur:.45,set:{head:-1,tilt:0},snd:[[0,'cloth']]},
  {t:LT(12)+.05,dur:.4,set:{head:1,tilt:.3,lean:.3,hands:[W0(2.45,.8),null]},snd:[[.4,'pat']]},
  {t:LT(12)+.6,dur:.3,set:{hands:[W0(2.72,.8),null]},snd:[[.3,'pat',{rattle:1}]]},
  {t:LT(12)+1.05,dur:.35,set:{hands:[W0(2.2,.8),null]},snd:[[.35,'pat']]},
  {t:LT(12)+1.7,dur:.4,set:{lean:.2,tilt:.1,hands:[W0(2.12,.8),null]}},
  {t:LT(13)+0,dur:.38,set:{hands:[W0(1.78,1.24),null]}},
  {t:LT(13)+.42,dur:.32,set:{hands:[W0(1.86,1.5),null],hs:'hands'},snd:[[.05,'cloth']]},
  {t:LT(13)+.78,dur:.55,arc:.08,set:{hands:[W0(2.42,.83),null]}},
  {t:LT(13)+1.34,dur:.05,set:{hs:'desk'},snd:[[0,'thud',{soft:1}]]},
  {t:LT(13)+1.45,dur:.4,set:{hands:[W0(1.95,.62),null]}},
  {t:LT(13)+2.0,dur:.9,flip:1,step:1,set:{f:-1,head:1,tilt:.05,lean:.12,feet:[[1.30,.08],[1.36,.08]],hands:[W0(1.42,.64),W0(1.5,.66)]},snd:[[0,'chairsqueak']]},
  {t:LT(18)+.3,dur:.5,set:{lean:0,tilt:-.08,scared:1}},
  {t:LT(21)-.65,dur:.7,flip:1,step:1,set:{f:1,feet:[[2.04,.08],[1.98,.08]],hands:[W0(1.95,.62),W0(1.98,.64)],lean:.2,tilt:.1},snd:[[0,'chairsqueak']]},
  {t:LT(21)+.15,dur:.45,set:{hands:[null,W0(2.28,.8)]},snd:[[.45,'pickup']]},
  {t:LT(21)+.62,dur:.05,set:{item:'phone'}},
  {t:LT(21)+.72,dur:.5,set:{hands:[null,W0(2.0,1.08)],phoneOn:1,tilt:.35},snd:[[.5,'unlock']]},
  {t:LT(26)+.25,dur:.45,set:{head:-1,tilt:0}},{t:LT(27)+3.3,dur:.5,set:{head:1,tilt:.3}},
  {t:LT(31)+.2,dur:.4,set:{head:-1,tilt:0,scared:1}},{t:LT(32)+2.6,dur:.6,set:{head:1,tilt:.35}},
  {t:LT(34)+.1,dur:.9,step:1,set:{hy:.93,lean:.03,x:1.6,tilt:.1,feet:[[1.68,.08],[1.55,.08]],hands:[L0(.05,.86),L0(.3,1.12)]},snd:[[0,'cloth'],[.15,'chairroll']]},
  {t:LT(34)+1.05,dur:.4,flip:1,step:1,set:{f:-1,feet:[[1.55,.08],[1.68,.08]]},snd:[[.35,'step',{surf:'wood',soft:1}]]},
  {t:LT(34)+1.5,walk:{to:-1.2,z:.28,v:.9,creak:1}},
  {t:LT(35)+.15,dur:.6,set:{hands:[touch(CB.knob,[-1.6,1.025,.22],.28),null],lean:.05},snd:[[.6,'knobtouch']]},
  {t:LT(36)+.4,dur:1,set:{tilt:.4}},{t:LT(36)+4.0,dur:.6,set:{tilt:.05}},
  {t:LT(37)+.25,dur:.45,set:{hands:[touch(CB.knob,[-1.6,1.0,.22],.28),null]},snd:[[.3,'latch']]},
  {t:LT(37)+.75,dur:.7,set:{hands:[touch(CB.knob,[-1.6-Math.sin(.35)*.78,1.0,1.0-Math.cos(.35)*.78],.28),null],lean:.12}},
  {t:LT(37)+1.55,dur:.5,set:{hands:[L0(.05,.86),null],lean:.04}},
]);
// --- narrador en el pasillo ---
const NH=mkChar(NARR,{x:-3.42,z:1.18,hy:.93,f:1,lean:.03,head:1,tilt:.05,feet:[[-3.35,.08],[-3.5,.08]],hands:[L0(.05,.86),L0(.3,1.12)],item:'phone',hs:'desk',light:0,phoneOn:1},[
  {t:LT(38)+.4,dur:.8,step:1,set:{z:.98,feet:[[-3.3,.08],[-3.46,.08]]},snd:[[.75,'step',{surf:'wood',creak:1}]]},
  {t:LT(38)+1.6,dur:.5,set:{head:-1}},{t:LT(38)+3.2,dur:.5,set:{head:1,tilt:.15}},
  {t:LT(39)+.3,dur:.5,set:{hands:[null,L0(.34,1.18)],light:1},snd:[[.45,'flash']]},
  {t:LT(40)+2.2,walk:{to:-2.55,v:.55}},
  {t:LT(41)+.2,walk:{to:-1.95,v:.5,creak:2}},
  {t:LT(42)+.3,walk:{to:-1.05,v:.5,creak:1}},
  {t:LT(42)+2.4,dur:.6,set:{tilt:-.05}},
  {t:LT(43)+.3,walk:{to:-.66,v:.5}},
  {t:TB,dur:.16,ease:'lin',set:{x:-.72,lean:-.14,scared:1},snd:[[0,'bump'],[.02,'scrape']]},
  {t:TB+.18,dur:.5,set:{lean:.02}},
  {t:TF+.5,dur:.6,set:{tilt:.45}},{t:LT(45)+.4,dur:.6,set:{tilt:.0}},
  {t:LT(46)+.3,walk:{to:2.72,z:.75,v:.95,creak:1}},
  {t:LT(46)+4.0,dur:.6,set:{lean:.3,tilt:.5}},
  {t:LT(49)-.3,dur:.6,set:{lean:-.04,tilt:0}},
  {t:LT(50)+.2,dur:.45,flip:1,step:1,set:{f:-1},snd:[[.4,'step',{surf:'wood',soft:1}]]},
  {t:LT(50)+.7,walk:{to:1.98,z:1.12,v:.7,creak:1}},
  {t:LT(51)+.1,dur:.5,set:{hands:[touch({x:1.35,y:1.3,z:-.85,yaw:.12,pitch:-.05,F:980},[1.6,1.1,1.59],1.12),null]}},
  {t:LT(51)+1.15,dur:.5,set:{hands:[L0(.05,.86),null]}},
]);
// --- narrador en el cuarto de Lucía ---
const NS=mkChar(NARR,{x:-2.45,z:.55,hy:.93,f:1,lean:.03,head:1,tilt:.05,feet:[[-2.38,.08],[-2.52,.08]],hands:[L0(.05,.86),L0(.28,1.0)],item:'phone',hs:'desk',light:0,phoneOn:0},[
  {t:LT(52)+2.6,dur:.5,set:{tilt:.2}},{t:LT(54)+2.2,dur:.5,set:{tilt:0}},
  {t:LT(55)+.1,walk:{to:-1.95,v:.8}},
  {t:LT(55)+.85,dur:.35,flip:1,step:1,set:{f:-1}},
  {t:LT(55)+1.2,dur:.35,set:{hands:[touch(CS.wide,[-2.2,1.0,.9],.55),null]}},
  {t:LT(55)+1.75,dur:.4,set:{hands:[L0(.05,.86),null]}},
  {t:LT(55)+2.6,walk:{to:-2.33,z:.5,v:.6}},
  {t:LT(55)+3.3,dur:.4,set:{hands:[touch(CS.wide,[-2.76,1.2,.22],.5),null]},snd:[[.4,'lock']]},
  {t:LT(55)+3.9,dur:.4,set:{hands:[L0(.05,.86),null]}},
  {t:LT(56)+.6,dur:.5,flip:1,step:1,set:{f:1,head:1}},
  {t:LT(57)-.6,walk:{to:.55,z:.25,v:1.15}},
  {t:LT(57)+1.95,walk:{to:2.32,z:.75,v:1.0}},
  {t:LT(58)+.25,dur:.4,flip:1,step:1,set:{f:-1},snd:[[.35,'step',{surf:'wood',soft:1}]]},
  {t:LT(58)+.65,dur:.4,set:{hands:[touch(CS.closet,[2.04,1.05,1.3],.75),null],lean:.08}},
  {t:LT(58)+1.05,dur:.45,set:{hands:[touch(CS.closet,[1.85,1.05,1.1],.75),null]}},
  {t:LT(58)+1.6,dur:.4,set:{hands:[L0(.05,.86),null],lean:.03}},
  {t:LT(59)+.2,dur:.8,set:{hy:.5,lean:.3,feet:[[2.1,.08],[2.22,.08]],hands:[W0(2.02,.55),W0(2.06,.6)],tilt:.2},snd:[[.3,'cloth']]},
  {t:LT(61)+.2,dur:.6,set:{hy:.93,lean:.05,feet:[[2.26,.08],[2.38,.08]],hands:[L0(.05,.86),L0(.28,1.0)],tilt:0},snd:[[.1,'cloth']]},
  {t:LT(61)+.85,dur:.5,step:1,set:{x:2.0,z:1.12,feet:[[1.96,.08],null]},snd:[[.45,'step',{surf:'wood'}]]},
  {t:LT(61)+1.4,dur:.55,step:1,set:{x:2.36,z:1.74,feet:[null,[2.3,.08]]},snd:[[.5,'step',{surf:'wood',soft:1}]]},
  {t:LT(61)+2.05,dur:.5,set:{hands:[touch(CS.closet,[1.67,1.0,1.0],1.74),null]}},
  {t:LT(61)+3.5,dur:.9,set:{hy:.2,lean:.14,x:2.42,feet:[[1.99,.08],[2.05,.08]],hands:[W0(2.13,.44),W0(2.09,.47)],tilt:.25},snd:[[.2,'cloth']]},
  {t:LT(63)+.3,dur:.6,set:{tilt:.35}},{t:LT(72)+.2,dur:.5,set:{tilt:.25}},{t:LT(80)+.2,dur:.4,set:{tilt:.05}},
  {t:LT(86)+.3,dur:.5,set:{tilt:-.05}},{t:LT(87)+.4,dur:.6,set:{tilt:.42}},{t:LT(87)+2.6,dur:.5,set:{tilt:.08}},
  {t:LT(88)+.35,dur:.6,set:{hy:.93,lean:.05,feet:[[2.3,.08],[2.42,.08]],hands:[L0(.05,.86),L0(.28,1.0)],tilt:0},snd:[[.1,'cloth']]},
  {t:LT(88)+.95,dur:.5,step:1,set:{x:1.98,z:1.12,feet:[[1.92,.08],null]},snd:[[.45,'step',{surf:'wood'}]]},
  {t:LT(88)+1.45,dur:.45,step:1,set:{x:1.92,z:.84,feet:[null,[1.98,.08]]},snd:[[.4,'step',{surf:'wood'}]]},
  {t:LT(88)+1.9,walk:{to:1.25,z:.3,v:1.3}},
  {t:LT(88)+2.45,walk:{to:-2.33,z:.3,v:1.5}},
  {t:LT(89)+.95,dur:.4,set:{hands:[W0(-2.76,1.27),W0(-2.76,1.05)],lean:.16},snd:[[.38,'thud',{soft:1}]]},
  {t:LT(90)+1.4,dur:.4,set:{light:1},snd:[[.3,'flash']]},
  {t:LT(96)+.3,dur:1.3,set:{hands:[L0(.1,1.02),L0(.3,1.12)],lean:.03}},
  {t:LT(96)+2.3,dur:.5,set:{hands:[W0(-2.33-.13,1.56),null],tilt:.1},snd:[[.45,'cloth']]},
  {t:LT(98)+4.8,dur:.6,set:{hands:[L0(.05,.86),null]}},
]);
// sentados en el suelo hasta el amanecer (narrador y Lucía apoyados en el pie de la cama)
const NF=mkChar(NARR,{x:.02,z:.48,hy:.17,f:1,lean:-.06,head:1,tilt:.15,feet:[[.6,.08],[.52,.08]],hands:[W0(.42,.5),W0(.1,.62)],item:'phone',hs:'desk',light:0,phoneOn:0},[
  {t:LT(100)+2.5,dur:1,set:{tilt:.35}},{t:LT(101)+.6,dur:.8,set:{tilt:.1}},{t:LT(103)+.3,dur:.4,set:{head:1,tilt:-.05,scared:1}},
  {t:LT(106)-.6,dur:.5,set:{hands:[null,W0(.35,.78)],phoneOn:1,tilt:.3}},{t:LT(108)+.2,dur:.4,set:{tilt:0}},
  {t:LT(109)+.2,dur:.4,set:{head:-1}},{t:LT(110)+.5,dur:.5,set:{head:1,tilt:.1}}]);
// --- Lucía ---
const LU=mkChar(LUCI,{x:1.84,z:1.48,hy:.2,f:1,lean:.25,head:1,tilt:.2,feet:[[2.08,.06],[2.02,.06]],hands:[W0(2.08,.35),W0(2.04,.32)],item:null,hs:'none',light:0,phoneOn:0,scared:1},[
  {t:LT(58)+1.6,dur:.6,set:{tilt:-.15}},
  {t:LT(59)+.5,dur:.4,set:{tilt:0}},{t:LT(60)+3.0,dur:.4,set:{tilt:.25}},
  {t:LT(63)+.2,dur:.7,set:{lean:.34,tilt:.32,hands:[W0(2.0,.4),W0(1.97,.38)]},snd:[[.2,'cloth']]},
  {t:LT(66)-.7,dur:.6,set:{lean:.28,tilt:.45,hands:[W0(2.05,.5),W0(2.09,.47)]},snd:[[.1,'cloth']]},
  {t:LT(72)+.15,dur:.5,set:{tilt:.15,hands:[W0(2.11,.45),null]}},
  {t:LT(73)+.2,dur:.5,set:{tilt:.45,hands:[W0(2.05,.5),null]}},
  {t:LT(80)-.6,dur:.35,set:{hands:[W0(2.0,.12),W0(1.98,.1)],tilt:.3},snd:[[.35,'thud',{soft:1}]]},
  {t:LT(80)-.2,dur:.45,set:{lean:.25,tilt:0,hands:[W0(2.04,.67),W0(2.03,.62)]},snd:[[.3,'cloth']]},
  {t:LT(82)+.5,dur:.6,set:{tilt:.2}},
  {t:LT(86)+.2,dur:.5,set:{tilt:-.15,head:1,hands:[W0(2.0,.42),W0(1.96,.4)]}},
  {t:LT(86)+3.2,dur:.45,set:{head:-1,tilt:0}},{t:LT(87)+1.2,dur:.5,set:{head:1,tilt:-.1}},
  {t:LT(95)-2.0,dur:.6,set:{hy:.67,lean:.05,feet:[[1.9,.06],[1.8,.06]],hands:[L0(.05,.62),L0(-.02,.64)],tilt:0},snd:[[.1,'cloth']]},
  {t:LT(95)-1.35,dur:.45,step:1,set:{x:1.9,z:1.15,feet:[[1.96,.06],null]},snd:[[.4,'step',{surf:'wood',kid:1}]]},
  {t:LT(95)-.9,dur:.45,step:1,set:{x:1.95,z:.68,feet:[null,[1.9,.06]]},snd:[[.4,'step',{surf:'wood',kid:1}]]},
  {t:LT(95)-.45,dur:.35,flip:1,step:1,set:{f:-1}},
  {t:LT(95)-.05,walk:{to:1.6,v:.9}},
  {t:LT(95)+.45,dur:.4,set:{hands:[touch(CS.radio,[1.37,.62,1.12],.68),null]},snd:[[.4,'radiooff']]},
  {t:LT(95)+1.9,dur:.6,set:{hands:[L0(.05,.62),null],tilt:.3}},
]);
const LF={x:.18,z:.7,hy:.13,f:1,lean:.12,head:-1,tilt:.4,feet:[[.6,.06],[.55,.06]],hands:[W0(.45,.35),W0(.4,.38)],item:null,hs:'none',light:0,scared:1};
const LUF=mkChar(LUCI,LF,[{t:LT(103)+.3,dur:.4,set:{head:1,tilt:0}},{t:LT(109)+.2,dur:.4,set:{head:-1,tilt:.1}}]);
// temblor de manos (miedo) y tecleo
function charState(C,t,o={}){const st=evalChar(C,t);st.hands=st.hands.map(h=>({w:handW(st,h)}));if(o.type){st.hands[0].w[1]+=.012*Math.max(0,Math.sin(t*31));st.hands[1].w[1]+=.012*Math.max(0,Math.sin(t*27+1))}
  if(o.shake){st.hands.forEach((h,i)=>{h.w[0]+=o.shake*Math.sin(t*41+i*2);h.w[1]+=o.shake*Math.sin(t*37+i)})}if(o.breath){st.lean=(st.lean||0)+.012*Math.sin(t*2.2)}st.blink=(t*1000%3700)<120;return st}

// ================== VIGILABEBÉS: cámara del pasillo en visión nocturna ==================
const [MONB,mbx]=OFF(W,H),[MON2,m2x]=OFF(960,540);
const CUTS=[LT(69)+1.2,LT(69)+2.9,LT(69)+4.6,LT(69)+6.2];
function thingPos(t){const a=LT(67)+.6;
  if(t<a)return null;
  if(t<a+3.2){const k=(t-a)/3.2;const x=lerp(4.3,3.0,k);return {x,y:-Math.max(0,(x-3.0))/.28*.2,z:.88,walk:1}}
  if(t<LT(68)+.2){const k=ease(clamp((t-a-3.2)/(LT(68)+.2-a-3.2)));return {x:lerp(3.0,.95,k),y:0,z:.9,walk:1}}
  if(t<CUTS[0])return {x:.95,y:0,z:.9,look:'down'};
  const pos=[-.3,-1.7,-3.0,-4.05];for(let i=3;i>=0;i--)if(t>=CUTS[i]){if(t<LT(75))return {x:pos[i],y:0,z:.92,look:i===3&&t>LT(70)?'cam':null};break}
  if(t<LT(75)+LD(75)+.4){const k=(t-LT(75));return {x:-4.05,y:0,z:.92,turn:k<1.2?0:k<2.6?-ease(clamp((k-1.2)/.6)):k<3.2?lerp(-1,1,ease(clamp((k-2.6)/.6))):1}}
  const d0=LT(99)+.3;if(t>=d0&&t<d0+4.2){const k=(t-d0)/4.2;const x=lerp(2.2,4.6,k);return {x,y:-Math.max(0,(x-3.0))/.28*.2,z:.88,walk:1,back:1}}
  return null}
function feedCut(t){return CUTS.some(c=>t>c-.32&&t<c+.05)}
function monitorFeed(t){const cam={x:-6.55,y:2.3,z:.4,yaw:Math.PI/2+.05,pitch:-.25,F:720};
  const r=hallway(mbx,t,cam,{nv:1,dark:1,corr:1,sisDoor:t>LT(55)+2.3?0:.32,meDoor:1.25,momLight:.3,kitchen:.6});
  const th=thingPos(t);if(th){const K=r.K,a=K.P(th.x,th.y,th.z),b=K.P(th.x,th.y+2.42,th.z);if(a&&b){const h=a[1]-b[1];mbx.save();mbx.globalAlpha=.97;
    thingDraw(mbx,a[0]+(th.walk?Math.sin(t*3.3)*h*.008:0),a[1],h,t,{eyes:!th.back,col:'#dcdcd2',dk:'#6a6a64',tilt:th.look==='down'?.9:th.look==='cam'?.15:.55,turn:th.turn||0});mbx.restore()}}
  m2x.save();m2x.filter='grayscale(1) contrast(1.35) brightness(1.35)';m2x.drawImage(MONB,0,0,W,H,0,0,960,540);m2x.restore();
  m2x.save();m2x.globalCompositeOperation='multiply';m2x.fillStyle='rgb(150,255,165)';m2x.fillRect(0,0,960,540);m2x.restore();
  for(let i=0;i<2600;i++){m2x.fillStyle=`rgba(${Math.random()<.5?0:255},255,${Math.random()<.5?0:255},${Math.random()*.08})`;m2x.fillRect(Math.random()*960,Math.random()*540,2,2)}
  for(let y=0;y<540;y+=3){m2x.fillStyle='rgba(0,0,0,.12)';m2x.fillRect(0,y,960,1)}const by=(t*90)%600-30;m2x.fillStyle='rgba(200,255,200,.05)';m2x.fillRect(0,by,960,26);
  if(feedCut(t)){for(let y=0;y<540;y+=4){const v=Math.random()*200|0;m2x.fillStyle=`rgb(${v*.6|0},${v},${v*.6|0})`;m2x.fillRect(0,y,960,4)}m2x.fillStyle='#000';m2x.fillRect(330,240,300,60);m2x.fillStyle='#9f9';m2x.font='40px VT';m2x.textAlign='center';m2x.fillText('SIN SEÑAL',480,282)}
  m2x.font='30px VT';m2x.textAlign='left';m2x.fillStyle='rgba(210,255,210,.9)';m2x.fillText('CAM 1  PASILLO',24,40);m2x.textAlign='right';m2x.fillText('18°C  '+storyClock(t),936,40);m2x.fillText('▮▮▮'+(Math.floor(t*1.3)%3?'▮':'▯'),936,520);m2x.textAlign='left';m2x.fillText('◉ VOX',24,520)}
function monitorDevice(g,cx,cy,sc,t,on){g.save();g.translate(cx,cy);g.scale(sc,sc);g.fillStyle='rgba(0,0,0,.5)';g.filter='blur(30px)';rr(g,-560,-330,1120,700,90);g.fill();g.filter='none';
  const bg=g.createLinearGradient(0,-340,0,360);bg.addColorStop(0,'#eeeae2');bg.addColorStop(1,'#9c988f');g.fillStyle=bg;rr(g,-560,-340,1120,700,90);g.fill();g.fillStyle='#16181a';rr(g,-500,-290,1000,580,30);g.fill();
  if(on){g.save();rr(g,-480,-270,960,540,16);g.clip();monitorFeed(t);g.drawImage(MON2,-480,-270,960,540);const v=g.createRadialGradient(0,0,200,0,0,620);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=v;g.fillRect(-480,-270,960,540);g.restore()}
  else{g.fillStyle='#0a0c0b';rr(g,-480,-270,960,540,16);g.fill()}
  const L=lineAt(t),lv=L.voice==='d'&&t<L.t+L.dur?Math.abs(Math.sin(t*19)):(thingPos(t)?.15+.1*Math.sin(t*3):0);for(let i=0;i<5;i++){g.fillStyle=on&&i<lv*5+.5?(i>2?'#ff5a3a':'#7dff8a'):'#3a3d38';g.beginPath();g.arc(-120+i*60,318,10,0,7);g.fill()}
  g.fillStyle='#bdb8ae';rr(g,380,-430,40,110,16);g.fill();g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.ellipse(-250,-200,260,60,-.15,0,7);g.fill();g.restore()}
function monShot(g,t,k){g.fillStyle='#050605';g.fillRect(0,0,W,H);monitorDevice(g,W/2+Math.sin(t*.9)*6,H/2+30+Math.sin(t*1.3)*5,1.42+Math.min(k,8)*.006,t,1);noise(g,.05,t)}
function closetMonShot(g,t,k){g.fillStyle='#030304';g.fillRect(0,0,W,H);const on=t>LT(66)+1.0;const sh=Math.sin(t*23)*2;
  if(on){const gl=g.createRadialGradient(W/2,H*.48,100,W/2,H*.48,900);gl.addColorStop(0,'rgba(90,200,110,.22)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(0,0,W,H)}
  // ropa colgada alrededor
  for(let i=0;i<9;i++){g.fillStyle=`rgba(${30+hash(i)*30|0},${24+hash(i*3)*20|0},${30+hash(i*5)*30|0},.9)`;g.fillRect(i*230-60,-20,180,300+hash(i*7)*160)}
  monitorDevice(g,W/2+sh,H*.5+30,.62,t,on);
  // manos de Lucía sujetando el monitor
  [[-1,0],[1,0]].forEach(([sd])=>{g.save();g.translate(W/2+sd*345+sh,H*.5+150);g.rotate(sd*.25);g.fillStyle=on?'#a7c49a':'#3a2a24';rr(g,-60,-40,120,200,50);g.fill();g.fillStyle=on?'#8aa882':'#2a1e1a';for(let q=0;q<3;q++){rr(g,sd>0?-90:30,-50+q*42,60,34,16);g.fill()}g.fillStyle=on?'#c48aa6':'#3a2230';rr(g,-80,120,160,200,30);g.fill();g.restore()});
  if(t>LT(66)+.6&&t<LT(66)+1.0){g.fillStyle='rgba(120,255,140,.3)';g.fillRect(0,0,W,H)}noise(g,.08,t)}


// ================== EXTERIOR AL AMANECER ==================
const DADC={s:1.04,top:[40,52,78],pants:[52,50,48],shoe:[40,30,24],skin:[196,150,120],hair:'#2a2420',surf:'grass'};
const MOMC={s:.95,top:[170,150,160],pants:[120,110,130],shoe:[200,200,200],skin:[210,165,135],hair:'#4a2c1c',longHair:1,surf:'roof'};
const KX=(K,dy)=>({F:K.F,P:(x,y,z)=>K.P(x,y+dy,z)});
const ROOFY=2.72,ROOFZ=-.95;
const DAD=mkChar(DADC,{x:3.75,z:-6.75,hy:.55,f:1,lean:.1,head:1,tilt:0,feet:[[4.05,.08],[4.0,.08]],hands:[L0(.25,.75),W0(4.0,1.3)],item:'phone',hs:'none',light:0,phoneOn:1},[
  {t:LT(113)+.9,dur:.8,step:1,set:{hy:.98,lean:.02,feet:[[3.82,.08],[3.68,.08]],hands:[L0(.05,.9),W0(3.98,1.6)]},snd:[[0,'cardoor'],[.7,'step',{surf:'street'}]]},
  {t:LT(113)+2.1,walk:{to:6.7,v:1.1,surf:'street'}},
  {t:LT(114)+3.0,dur:.6,set:{head:1,tilt:-.25}}]);
const KID1=mkChar(NARR,{x:3.3,z:ROOFZ,hy:.5,f:1,lean:.3,head:1,tilt:0,feet:[[3.5,.08],[3.42,.08]],hands:[W0(3.6,.6),W0(3.55,.55)],item:null,hs:'none',light:0},[
  {t:LT(114)+.5,dur:.6,step:1,set:{hy:.93,lean:.05,feet:[[3.36,.08],[3.24,.08]],hands:[L0(.05,.86),L0(.05,.86)]},snd:[[.3,'step',{surf:'roof'}]]},
  {t:LT(114)+1.3,walk:{to:4.4,v:.6,surf:'roof'}}]);
const KID2=mkChar(LUCI,{x:2.95,z:ROOFZ,hy:.36,f:1,lean:.3,head:1,tilt:0,feet:[[3.1,.06],[3.05,.06]],hands:[W0(3.15,.42),W0(3.1,.4)],item:null,hs:'none',light:0},[
  {t:LT(114)+.2,dur:.6,step:1,set:{hy:.67,lean:.05,feet:[[3.0,.06],[2.9,.06]],hands:[L0(.05,.62),L0(.05,.62)]},snd:[[.3,'step',{surf:'roof',kid:1}]]},
  {t:LT(114)+.9,walk:{to:3.95,v:.55,surf:'roof',kid:1}}]);
const MOM=mkChar(MOMC,{x:-3.3,z:ROOFZ,hy:.48,f:1,lean:.3,head:1,tilt:0,feet:[[-3.1,.08],[-3.18,.08]],hands:[W0(-3.0,.55),W0(-3.05,.5)],item:null,hs:'none',light:0},[
  {t:LT(115)+.6,dur:.6,step:1,set:{hy:.88,lean:.05,feet:[[-3.25,.08],[-3.38,.08]],hands:[L0(.05,.82),L0(.05,.82)]},snd:[[.3,'step',{surf:'roof'}]]},
  {t:LT(115)+1.3,walk:{to:-1.2,v:.75,surf:'roof'}}]);
const CARX=t=>{const a=LT(111)+.3,b=a+3.4;if(t<a)return 16;if(t>b)return 3.6;const k=(t-a)/(b-a);return lerp(16,3.6,1-Math.pow(1-k,2.2))};
function treeAt(g,K,x,z,h,col,t){const p=K.P(x,0,z),q=K.P(x,h,z);if(!p||!q)return;const H=p[1]-q[1],sc=H/h;g.fillStyle='rgba(30,22,18,.9)';g.fillRect(p[0]-sc*.12,p[1]-H*.45,sc*.24,H*.45);
  for(let i=0;i<16;i++){const a=hash(x*7+i)*6.28,r=(.25+hash(x*3+i*5)*.75)*H*.28,cx=p[0]+Math.cos(a)*r*.9+Math.sin(t*.6+i)*sc*.03,cy=q[1]+H*.32+Math.sin(a)*r*.7,rr2=H*(.12+hash(i*11+x)*.1);const sh=.75+.5*((Math.cos(a)+1)/2);g.fillStyle=`rgb(${col[0]*sh|0},${col[1]*sh|0},${col[2]*sh|0})`;g.beginPath();g.arc(cx,cy,rr2,0,7);g.fill()}}
function houseFront(g,K,t,o){const P=(x,y,z=0)=>K.P(x,y,z),poly=(pts,col)=>{const q=pts.map(p=>P(...p));if(q.some(v=>!v))return;g.fillStyle=col;g.beginPath();q.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill()},line=(a,b,col,w)=>{const p=P(...a),q=P(...b);if(!p||!q)return;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()};const d=o.day||0;
  const sky=g.createLinearGradient(0,0,0,H*.62);if(d){sky.addColorStop(0,'#5f8fca');sky.addColorStop(1,'#dbe6ef')}else{sky.addColorStop(0,'#2e3a5c');sky.addColorStop(.45,'#8a6f8a');sky.addColorStop(.8,'#e0a08a');sky.addColorStop(1,'#f6cfa0')}g.fillStyle=sky;g.fillRect(0,0,W,H);
  for(let i=0;i<7;i++){const cx=((i*330+t*6)%2400)-200,cy=90+hash(i)*180;g.fillStyle=d?'rgba(255,255,255,.55)':'rgba(255,190,170,.35)';for(let j=0;j<5;j++){g.beginPath();g.ellipse(cx+j*46,cy+Math.sin(j)*8,70,22,0,0,7);g.fill()}}
  // casas vecinas
  [[-17,7,'#5a5462'],[13.5,6.5,'#585060'],[-25,6,'#4e4a58'],[22,7,'#4e4a58']].forEach(([x,h,c],i)=>{poly([[x-4,0,4],[x+4,0,4],[x+4,h-2,4],[x-4,h-2,4]],d?'#b8b0a4':c);poly([[x-4.6,h-2,4],[x+4.6,h-2,4],[x,h+.6,4]],d?'#6a4a42':'#3a3240');if(!d&&i<2){poly([[x-1.5,2.8,4],[x-.5,2.8,4],[x-.5,3.8,4],[x-1.5,3.8,4]],'#f0c070')}});
  for(let i=0;i<12;i++){const x=-28+i*5+hash(i)*2;treeAt(g,K,x,16,5+hash(i*3)*4,d?[70,110,70]:[46,50,64],t)}
  poly([[-40,0,30],[40,0,30],[40,0,-30],[-40,0,-30]],d?'#6e8c4c':'#56604a');
  for(let i=0;i<260;i++){const x=-20+hash(i)*40,z=-3.4+hash(i*7)*3.2;const p=P(x,0,z);if(!p)continue;const sc=K.F/p[2];g.strokeStyle=d?'rgba(40,70,30,.5)':'rgba(30,40,30,.45)';g.lineWidth=1;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+sc*.02,p[1]-sc*.07);g.stroke()}
  poly([[-40,.01,-4.2],[40,.01,-4.2],[40,.01,-8.4],[-40,.01,-8.4]],d?'#5c5e62':'#3c3e46');for(let x=-30;x<30;x+=3)poly([[x,.012,-6.35],[x+1.5,.012,-6.35],[x+1.5,.012,-6.25],[x,.012,-6.25]],d?'#e8e2c8':'#a8a28a');
  poly([[-40,.02,-3.55],[40,.02,-3.55],[40,.02,-4.2],[-40,.02,-4.2]],d?'#a6a49c':'#7a7874');poly([[-40,.12,-4.2],[40,.12,-4.2],[40,.0,-4.25],[-40,.0,-4.25]],'#5a5856');poly([[-.6,.015,-.2],[.6,.015,-.2],[.75,.015,-3.55],[-.75,.015,-3.55]],d?'#b2aea2':'#88857c');
  // farola encendida
  line([-8.5,0,-3.8],[-8.5,4.2,-3.8],'#22242a',5);line([-8.5,4.2,-3.8],[-7.7,4.3,-3.8],'#22242a',4);{const l=P(-7.7,4.15,-3.8);if(l&&!d){g.fillStyle='#ffe2a0';g.beginPath();g.arc(l[0],l[1],7,0,7);g.fill();glowAt(g,l[0],l[1],180,[255,210,140],.35)}}
  // buzón
  line([2.2,0,-3.3],[2.2,1.0,-3.3],'#3a2a20',5);poly([[1.95,1.0,-3.3],[2.45,1.0,-3.3],[2.45,1.3,-3.3],[1.95,1.3,-3.3]],'#2a3a5a');
  // fachada con lamas
  const wc=d?'#ddd6c6':'#b4a698',tr=d?'#f6f2ea':'#dcd4ca';poly([[-5.5,0],[5.5,0],[5.5,5.6],[-5.5,5.6]],wc);
  for(let y=.25;y<5.6;y+=.2)line([-5.5,y],[5.5,y],'rgba(0,0,0,.09)',1);
  poly([[-6.1,5.5],[6.1,5.5],[0,8.35]],d?'#6e3c32':'#4a3030');for(let k=1;k<9;k++){const f=k/9;line([-6.1+6.1*f,5.5+2.85*f],[6.1-6.1*f,5.5+2.85*f],'rgba(0,0,0,.18)',1.5)}
  poly([[-6.15,5.5],[6.15,5.5],[6.15,5.36],[-6.15,5.36]],d?'#e8e4dc':'#9a9290');poly([[2.6,7.0],[3.4,7.0],[3.4,8.6],[2.6,8.6]],d?'#8a4a3a':'#5a3a34');poly([[2.5,8.6],[3.5,8.6],[3.5,8.8],[2.5,8.8]],'#3a2a26');
  const win=(x0,y0,w,h,glass,curt,fn)=>{poly([[x0-.3,y0],[x0-.05,y0],[x0-.05,y0+h],[x0-.3,y0+h]],d?'#3a4a5a':'#2a3440');poly([[x0+w+.05,y0],[x0+w+.3,y0],[x0+w+.3,y0+h],[x0+w+.05,y0+h]],d?'#3a4a5a':'#2a3440');
    poly([[x0-.08,y0-.08],[x0+w+.08,y0-.08],[x0+w+.08,y0+h+.08],[x0-.08,y0+h+.08]],tr);poly([[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]],glass||(d?'#7a90a8':'#2a3246'));
    if(curt){poly([[x0,y0],[x0+w*.22,y0],[x0+w*.16,y0+h],[x0,y0+h]],curt);poly([[x0+w*.78,y0],[x0+w,y0],[x0+w,y0+h],[x0+w*.84,y0+h]],curt)}if(fn)fn();
    line([x0+w/2,y0],[x0+w/2,y0+h],tr,4);line([x0,y0+h/2],[x0+w,y0+h/2],tr,4);poly([[x0-.15,y0-.08],[x0+w+.15,y0-.08],[x0+w+.15,y0-.18],[x0-.15,y0-.18]],tr)};
  win(-4.2,3.4,1.2,1.4,o.momOpen?'#0b0d12':null,d?'#e8dcc8':'#b0a090');win(2.8,3.4,1.2,1.4,o.kidsOpen?'#0b0d12':null,d?'#f0c8dc':'#c090a8');win(-1.0,3.6,.9,1.1,null,null);
  win(-4.4,.9,1.6,1.3,d?'#3a4250':'#d09a5a',null,()=>{if(o.thing){const a=P(-3.7,.9),b=P(-3.7,2.15);if(a&&b){const h=(a[1]-b[1])/0.9;g.save();g.beginPath();const c0=P(-4.4,.9),c1=P(-2.8,2.2);g.rect(c0[0],c1[1],c1[0]-c0[0],c0[1]-c1[1]);g.clip();g.globalAlpha=o.thing;thingDraw(g,a[0],a[1]+h*.25,h*1.25,t,{col:'#141012',dk:'#050404',tilt:.4});g.restore()}}});
  win(2.4,.9,1.4,1.3,'#1c2026',null);
  poly([[-.55,0],[.55,0],[.55,2.2],[-.55,2.2]],d?'#6a2e24':'#44221c');poly([[-.3,1.5],[.3,1.5],[.3,2.0],[-.3,2.0]],'#d8c08a');{const k=P(.38,1.05);if(k){g.fillStyle='#d8b860';g.beginPath();g.arc(k[0],k[1],4,0,7);g.fill()}}
  {const pl=P(.85,2.0);if(pl&&!d){g.fillStyle='#ffe9b0';g.beginPath();g.arc(pl[0],pl[1],5,0,7);g.fill();glowAt(g,pl[0],pl[1],90,[255,220,150],.4)}}
  for(let k=0;k<3;k++)poly([[-.9,.0+k*.12,-.25-k*.3],[.9,.0+k*.12,-.25-k*.3],[.9,.12+k*.12,-.25-k*.3],[-.9,.12+k*.12,-.25-k*.3]],k%2?'#8a8478':'#9a9488');
  // setos
  [[-4.6,-2.6],[-2.8,-1.2],[2.0,4.8]].forEach(([a,b])=>{for(let x=a;x<b;x+=.35){const p=P(x,0,-.45),q=P(x,.75,-.45);if(p&&q){g.fillStyle=d?'#3e6a36':'#2c3a2c';g.beginPath();g.arc(p[0],(p[1]+q[1])/2,(p[1]-q[1])*.62,0,7);g.fill()}}});
  if(o.sign){const a=P(-2.9,0,-3.1),b=P(-2.9,1.5,-3.1);if(a&&b){const sc=(a[1]-b[1])/1.5*1.5;g.strokeStyle='#5a4a3a';g.lineWidth=sc*.06;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(b[0]+sc*.9,b[1]);g.stroke();g.fillStyle='#f4f0e6';g.fillRect(b[0]+sc*.1,b[1]+sc*.08,sc*.75,sc*.5);g.fillStyle='#c41420';g.fillRect(b[0]+sc*.1,b[1]+sc*.08,sc*.75,sc*.14);g.fillStyle='#fff';g.font=`700 ${sc*.11|0}px Inter`;g.textAlign='center';g.fillText('SE VENDE',b[0]+sc*.475,b[1]+sc*.19);g.fillStyle='#222';g.font=`500 ${sc*.07|0}px Inter`;g.fillText('INMOBILIARIA',b[0]+sc*.475,b[1]+sc*.4)}}
  // tejado del porche (por aquí salen) con barandilla
  poly([[-5.2,ROOFY+.2,0],[5.2,ROOFY+.2,0],[5.2,ROOFY-.25,-1.9],[-5.2,ROOFY-.25,-1.9]],d?'#5e4c4a':'#3e3238');for(let k=1;k<5;k++){const f=k/5;line([-5.2,ROOFY+.2-.45*f,-1.9*f],[5.2,ROOFY+.2-.45*f,-1.9*f],'rgba(0,0,0,.2)',1.5)}
  poly([[-5.2,ROOFY-.25,-1.9],[5.2,ROOFY-.25,-1.9],[5.2,ROOFY-.42,-1.9],[-5.2,ROOFY-.42,-1.9]],d?'#ece6da':'#bcb2a8');
  [-4.8,-1.6,1.6,4.8].forEach(x=>poly([[x-.09,0,-1.85],[x+.09,0,-1.85],[x+.09,ROOFY-.42,-1.85],[x-.09,ROOFY-.42,-1.85]],tr));
  line([-4.8,.95,-1.85],[-1.0,.95,-1.85],tr,4);line([1.0,.95,-1.85],[4.8,.95,-1.85],tr,4);for(let x=-4.7;x<4.8;x+=.32){if(Math.abs(x)<1.0)continue;line([x,0,-1.85],[x,.95,-1.85],tr,1.5)}
  if(!d){const fg=g.createLinearGradient(0,H*.55,0,H*.85);fg.addColorStop(0,'rgba(230,200,190,0)');fg.addColorStop(1,'rgba(230,200,190,.22)');g.fillStyle=fg;g.fillRect(0,H*.5,W,H*.5)}}
function carDraw(g,K,x,z,t,o={}){const P=(a,b)=>K.P(x+a,b,z);const pts=[[-2.3,.35],[-2.3,.85],[-1.2,.95],[-.7,1.42],[.9,1.42],[1.5,.95],[2.3,.85],[2.3,.35]].map(([a,b])=>P(a,b));if(pts.some(v=>!v))return;
  const sh=P(0,0);const sc=K.F/sh[2];g.save();g.filter='blur(6px)';g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(sh[0],sh[1],sc*2.5,sc*.18,0,0,7);g.fill();g.restore();
  const bg=g.createLinearGradient(0,pts[3][1],0,pts[0][1]);bg.addColorStop(0,'#5a6a7c');bg.addColorStop(1,'#2a3240');g.fillStyle=bg;g.beginPath();pts.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill();
  const wq=[[-1.05,.98],[-.62,1.36],[.82,1.36],[1.3,.98]].map(([a,b])=>P(a,b));g.fillStyle='#1a222c';g.beginPath();wq.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill();
  if(o.driver){const hp=P(.25,1.15);g.fillStyle='#0c0e12';g.beginPath();g.arc(hp[0],hp[1],sc*.12,0,7);g.fill();g.fillRect(hp[0]-sc*.15,hp[1]+sc*.08,sc*.3,sc*.2)}
  [-1.5,1.5].forEach(a=>{const c=P(a,.35);g.fillStyle='#0b0b0c';g.beginPath();g.arc(c[0],c[1],sc*.35,0,7);g.fill();g.fillStyle='#8a8c90';g.beginPath();g.arc(c[0],c[1],sc*.17,0,7);g.fill();g.strokeStyle='#444';g.lineWidth=2;for(let q=0;q<5;q++){const an=q*1.256-(o.roll||0)*x/.35;g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[0]+Math.cos(an)*sc*.16,c[1]+Math.sin(an)*sc*.16);g.stroke()}});
  const hl=P(-2.25,.75);g.fillStyle='#fff4d0';g.beginPath();g.arc(hl[0],hl[1],sc*.09,0,7);g.fill();if(o.lights)glowAt(g,hl[0],hl[1],sc*1.4,[255,240,200],.35);const tl=P(2.27,.75);g.fillStyle='#b01010';g.fillRect(tl[0]-sc*.05,tl[1]-sc*.08,sc*.08,sc*.16)}
function extShot(g,t,ks,o={}){const kk=ease(clamp(ks/22)),pz=o.day?-14.5:lerp(-15.5,-12.6,kk);const K=cam3({x:(o.day?.6:lerp(.6,1.7,kk))+Math.sin(t*.2)*.05,y:2.2,z:pz,yaw:Math.sin(t*.15)*.006,pitch:.07,F:1020});const d=o.day||0;
  houseFront(g,K,t,{day:d,kidsOpen:t>LT(114)-.4&&!d,momOpen:t>LT(115)+.3&&!d,thing:!d&&t>LT(115)+1.6?clamp((t-LT(115)-1.6)/1.2)*.85:0,sign:o.sign});
  if(!d){const cx=CARX(t);carDraw(g,K,cx,-5.9,t,{driver:t<LT(113)+.9,lights:t<LT(113)+.9,roll:1});
    const lite={dark:.32,src:[[W*.8,H*.2,[255,190,150],.18]]};
    const dd=charState(DAD,t);if(t>LT(113)+.9)drawPerson(g,K,dd,DADC,lite,t);
    const KR=KX(K,ROOFY-.03);if(t>LT(114)-.2){drawPerson(g,KR,charState(KID2,t),LUCI,lite,t)}if(t>LT(114)+.1){drawPerson(g,KR,charState(KID1,t),NARR,lite,t)}if(t>LT(115)+.3)drawPerson(g,KR,charState(MOM,t),MOMC,lite,t)}
  const sun=g.createRadialGradient(W*.86,H*.18,10,W*.86,H*.18,W*.7);sun.addColorStop(0,d?'rgba(255,255,230,.25)':'rgba(255,190,140,.3)');sun.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalCompositeOperation='screen';g.fillStyle=sun;g.fillRect(0,0,W,H);g.restore();
  // pájaros
  for(let i=0;i<5;i++){const bx=((t*60+i*300)%2400)-200,by=H*.18+Math.sin(t*2+i)*20+i*14;g.strokeStyle='rgba(20,20,26,.8)';g.lineWidth=3;const w=Math.sin(t*12+i)*8;g.beginPath();g.moveTo(bx-14,by-w);g.lineTo(bx,by);g.lineTo(bx+14,by-w);g.stroke()}}

// ================== PLANOS ==================
const hh=(t,c,a=1)=>Object.assign({},c,{x:c.x+Math.sin(t*.31)*.035*a,y:c.y+Math.sin(t*.83)*.012*a,yaw:(c.yaw||0)+Math.sin(t*.23)*.008*a,pitch:(c.pitch||0)+Math.sin(t*.41)*.005*a});
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);
function bedShot(g,t,cam,o={}){const st=charState(NB,t,{type:t<LT(10)+4.15,breath:1});const r=bedroom(g,t,hh(t,cam,o.hand??1),{hsDesk:st.hs==='desk',phoneDesk:st.item!=='phone',phoneLit:0});const K=r.K;
  const cp=chairPos(t);const sitting=t<LT(34)+.2;chairProf(g,K,cp.x,cp.z,sitting?Math.sign(st.f)||1:1);
  const tm=bedTV(t),src=[];if(tm!=='off')src.push([.6,.95,.75,tm==='static'?[220,225,235]:[80,120,255],.13]);if(st.f>0)src.push([2.6,1.1,.6,[90,200,255],.12]);src.push([-1.6,.1,.55,[255,170,90],.2*hallLight(t)/.34]);
  if(st.phoneOn&&st.item==='phone'){const hw=handW(st,st.hands[1]);src.push([hw[0],hw[1],st.z,[150,200,255],.25])}
  drawPerson(g,K,st,NARR,{dark:.3,src:lsrc(K,src)},t);drawWorld(g,K,r.QF,r.env);return K}
function hallShot(g,t,cam,o={}){const st=charState(NH,t,{breath:1,shake:t>TFL&&t<LT(46)?.004:0});const hw=handW(st,st.hands[1]);
  const r=hallway(g,t,hh(t,cam,o.hand??1),Object.assign({sisDoor:sisDoorHall(t),meDoor:1.25,railFG:o.railFG,kitchen:t>TFL&&t<LT(46)?.75:1,extra:(Q,env)=>{if(st.light>0){env.lights.push({x:hw[0]+st.f*1.2,y:.9,z:st.z+.2,i:1.0*st.light,on:1});env.lights.push({x:hw[0]+st.f*.25,y:1.1,z:st.z,i:.25*st.light,on:1})}}},o.h||{}));const K=r.K;
  if(!o.noChar){const src=[[4.2,-.6,.9,[255,190,110],.2]];if(st.light>0)src.push([hw[0],hw[1],st.z,[255,250,230],.3*st.light]);drawPerson(g,K,st,NARR,{dark:.24,src:lsrc(K,src)},t)}
  drawWorld(g,K,r.QF,r.env);return K}
function sisState(t){const s={door:t<LT(55)+1.55?1.4:sisDoor(t),latch:t>LT(55)+3.7,knobRot:knobRot(t),doorShake:doorShake(t),closetL:closetL(t),closetR:0,lamp:lampOn(t),under:underSis(t),feet:thingAtDoor(t)&&t<TPOW?[.25,.55]:null,radio:t>LT(92)+.3&&t<LT(95)+.85};
  const dw=t>LT(101)?clamp((t-LT(101))/4):0;s.dawn=dw;return s}
function sisShot(g,t,cam,o={}){const ss=sisState(t);const floor=t>=LT(100);const N=floor?NF:NS,Lc=floor?LUF:LU;
  const st=charState(N,t,{breath:1,shake:t>LT(96)&&t<LT(98)+4?.003:0}),lu=charState(Lc,t,{breath:1,shake:t>LT(95)+.9&&t<LT(95)+3?.006:.0015});
  const pl=st.light>0?(()=>{const hw=handW(st,st.hands[1]);return [hw[0]+st.f*.8,hw[1],st.z+.1]})():null;
  const light=K=>{const src=[[.25,.9,1.1,[255,200,130],.22*ss.lamp],[.0,.6,1.08,[255,230,150],.12]];if(ss.radio)src.push([1.25,.65,1.12,[80,255,120],.2]);if(pl)src.push([pl[0],pl[1],pl[2],[255,250,230],.3]);if(ss.dawn)src.push([.7,1.5,1.2,[255,210,170],.3*ss.dawn]);return {dark:.24-.08*ss.dawn,src:lsrc(K,src)}};
  const inC=c=>c.z>1.3;const showLu=o.lu!==false;
  const r=sisRoom(g,t,hh(t,cam,o.hand??1),Object.assign({},ss,{phoneLight:pl,closetFG:o.closetFG,front:o.front,extra:(Q,env)=>{
    if(showLu&&inC(lu))Q.push({p:[[lu.x,.4,lu.z],[lu.x,.4,lu.z],[lu.x,.4,lu.z]],c:[0,0,0],a:0,bias:.25,f:(g,K)=>drawPerson(g,K,lu,LUCI,light(K),t)});
    if(!o.noN&&inC(st))Q.push({p:[[st.x,.5,st.z],[st.x,.5,st.z],[st.x,.5,st.z]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>drawPerson(g,K,st,NARR,light(K),t)});
    if(st.light>0){const hw=handW(st,st.hands[1]);env.lights.push({x:hw[0]+st.f*.9,y:.9,z:st.z+.15,i:.3,on:1})}}},o.s||{}));const K=r.K;
  if(showLu&&!inC(lu))drawPerson(g,K,lu,LUCI,light(K),t);if(!o.noN&&!inC(st))drawPerson(g,K,st,NARR,light(K),t);drawWorld(g,K,r.QF,r.env);return K}
// desde dentro del armario, entre las lamas
function lucProfile(g,x,y,sc,mode,t){g.save();g.translate(x,y);g.scale(sc,sc);const sk='#3a2a26',hl='rgba(255,196,150,';
  // pelo largo detrás
  g.fillStyle='#120c0a';g.beginPath();g.moveTo(-40,-240);g.quadraticCurveTo(-230,-200,-210,120);g.quadraticCurveTo(-190,260,-120,330);g.lineTo(40,330);g.quadraticCurveTo(-60,120,-30,-80);g.closePath();g.fill();
  // cara de perfil mirando a la derecha
  g.fillStyle=sk;g.beginPath();g.moveTo(-60,-230);g.quadraticCurveTo(60,-250,95,-150);g.quadraticCurveTo(102,-120,98,-100);g.lineTo(122,-62);g.quadraticCurveTo(120,-50,100,-46);g.quadraticCurveTo(106,-30,98,-20);g.quadraticCurveTo(108,-10,98,4);g.quadraticCurveTo(96,40,60,56);g.quadraticCurveTo(20,70,-10,40);g.lineTo(-30,120);g.lineTo(-120,120);g.quadraticCurveTo(-150,-40,-60,-230);g.fill();
  g.fillStyle='#120c0a';g.beginPath();g.moveTo(-70,-232);g.quadraticCurveTo(40,-262,92,-170);g.quadraticCurveTo(20,-200,-20,-150);g.quadraticCurveTo(-60,-60,-90,40);g.lineTo(-130,40);g.quadraticCurveTo(-150,-160,-70,-232);g.fill();
  // hombro y brazo
  g.fillStyle='#1a1214';g.beginPath();g.moveTo(-200,330);g.quadraticCurveTo(-190,130,-40,120);g.quadraticCurveTo(80,130,120,330);g.fill();
  if(mode==='mouth'){g.fillStyle='#3a2a26';[[70,-10,.2],[86,10,-.15]].forEach(([hx,hy,r])=>{g.save();g.translate(hx,hy);g.rotate(r);g.beginPath();g.ellipse(0,0,60,26,0,0,7);g.fill();for(let f=0;f<4;f++){g.beginPath();g.ellipse(48,-16+f*11,16,6,0,0,7);g.fill()}g.restore()})}
  if(mode==='look'||mode==='mouth'){g.fillStyle='rgba(255,240,225,.9)';g.beginPath();g.ellipse(64,-118,13,7,0,0,7);g.fill();g.fillStyle='#0a0606';g.beginPath();g.arc(mode==='look'?58:66,-118,6,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(mode==='look'?56:64,-120,2,0,7);g.fill()}
  // franjas de luz que entran por las lamas
  g.globalCompositeOperation='source-atop';for(let i=0;i<6;i++){const yy=-220+i*70+Math.sin(t*.5)*4;const lg=g.createLinearGradient(0,yy,0,yy+18);lg.addColorStop(0,hl+'0)');lg.addColorStop(.5,hl+(.62+.12*Math.sin(t+i))+')');lg.addColorStop(1,hl+'0)');g.fillStyle=lg;g.fillRect(-260,yy,420,18)}
  g.restore()}
function closetPOV(g,t,k,o={}){const ss=sisState(t);sisRoom(g,t,hh(t,{x:1.98,y:.92,z:1.27,yaw:-1.78,pitch:-.04,F:760},.5),Object.assign({},ss,{closetR:0,closetL:0,noClosetDoors:1,front:1}));
  g.save();const off=Math.sin(t*.4)*3;for(let y=-40+off;y<H+40;y+=74){const gr=g.createLinearGradient(0,y,0,y+34);gr.addColorStop(0,'#0c0a0b');gr.addColorStop(.5,'#2e2729');gr.addColorStop(1,'#050405');g.fillStyle=gr;g.beginPath();g.moveTo(0,y);g.lineTo(W,y-8);g.lineTo(W,y+26);g.lineTo(0,y+34);g.closePath();g.fill()}
  g.fillStyle='#050405';g.fillRect(W*.27,0,34,H);g.fillRect(0,0,70,H);g.fillRect(W-70,0,70,H);const vg=g.createRadialGradient(W*.55,H/2,250,W*.55,H/2,1150);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore();
  if(o.lucia)lucProfile(g,260+Math.sin(t*1.1)*3,H*.58+(o.lucia==='mouth'?0:Math.sin(t*9)*1.5),1.25,o.lucia,t);
  if(o.hand){g.save();g.translate(W-330,H-60);g.rotate(-.3);g.fillStyle='#120e0d';rr(g,-120,-160,240,320,80);g.fill();g.fillStyle='#1c1513';rr(g,-200,-80,160,120,50);g.fill();g.restore()}}
// dentro del armario: plano medio de los dos hermanos agachados, luz de las rendijas y del vigilabebés
function monInHand(lu,t){if(t<LT(66)-.15)return null;if(t<LT(80)-.25){const a=handW(lu,lu.hands[0]),b=handW(lu,lu.hands[1]),near=Math.hypot(a[0]-b[0],a[1]-b[1])<.12;const h=near?[(a[0]+b[0])/2,(a[1]+b[1])/2]:b;return [h[0]+.02,h[1]+.03,lu.z-.04]}return [1.98,.04,1.5]}
function closetIn(g,t,ks,L,o={}){const ss=sisState(t);const cam=hh(t,{x:2.04,y:.7,z:-.5,yaw:0,pitch:-.07,F:1300},.35);
  const st=charState(NS,t,{breath:1}),lu=charState(LU,t,{breath:1,shake:(t>LT(63)&&t<LT(66))||(t>LT(80)-.2&&t<LT(84))?.004:.0015});
  const mp=monInHand(lu,t),mon=mp&&t>LT(66)+.8;
  const light=K=>{const src=[[2.1,1.05,1.25,[255,205,150],.13]];if(mon)src.push([mp[0],mp[1]+.08,mp[2],[110,255,140],.12]);return {dark:.36,src:lsrc(K,src)}};
  const r=sisRoom(g,t,cam,Object.assign({},ss,{noClosetDoors:1,extra:(Q,env)=>{
    Q.push({p:[[lu.x,.4,lu.z],[lu.x,.4,lu.z],[lu.x,.4,lu.z]],c:[0,0,0],a:0,bias:.25,f:(g,K)=>drawPerson(g,K,lu,LUCI,light(K),t)});
    Q.push({p:[[st.x,.5,st.z],[st.x,.5,st.z],[st.x,.5,st.z]],c:[0,0,0],a:0,bias:.3,f:(g,K)=>drawPerson(g,K,st,NARR,light(K),t)});
    if(mp)Q.push({p:[mp,mp,mp],c:[0,0,0],a:0,bias:.6,f:(g,K)=>{const a=K.P(...mp);if(!a)return;const sc=K.F/a[2];g.save();g.translate(a[0],a[1]);g.rotate(t<LT(80)-.25?-.15:0);
      g.fillStyle='#d9d4ca';rr(g,-sc*.07,-sc*.05,sc*.14,sc*.1,sc*.015);g.fill();g.fillStyle=mon?'#4cbf62':'#16181a';rr(g,-sc*.058,-sc*.04,sc*.116,sc*.07,sc*.008);g.fill();
      if(mon){g.fillStyle='rgba(20,60,25,.8)';g.fillRect(-sc*.01,-sc*.03,sc*.02,sc*.05);g.fillStyle='rgba(200,255,200,.5)';g.fillRect(-sc*.055,-sc*.038,sc*.11,sc*.006)}
      g.fillStyle='#bdb8ae';g.fillRect(sc*.045,-sc*.09,sc*.012,sc*.045);g.restore();if(mon){g.save();g.globalCompositeOperation='lighter';glowAt(g,a[0],a[1]-sc*.02,sc*.45,[90,255,120],.16);g.restore()}}});
    env.lights.push({x:2.1,y:.9,z:1.15,i:.5,on:1});if(mon)env.lights.push({x:mp[0],y:mp[1]+.1,z:mp[2]-.05,i:.25,on:1})}}));
  const K=r.K,c=[[1.6,2.1],[2.6,2.1],[2.6,0],[1.6,0]].map(([x,y])=>K.P(x,y,1.3));
  // marco del armario: todo lo de fuera queda a oscuras (estamos dentro, con las puertas cerradas)
  g.save();g.filter='blur(18px)';g.fillStyle='rgba(2,2,3,.97)';g.beginPath();g.rect(-60,-60,W+120,H+120);c.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill('evenodd');g.restore();
  // luz que entra por las rendijas: franjas suaves y difusas
  g.save();g.globalCompositeOperation='screen';g.filter='blur(9px)';for(let i=0;i<14;i++){const y=c[0][1]+(i+.5)*(c[3][1]-c[0][1])/14+Math.sin(t*.4)*3;g.fillStyle=`rgba(255,200,140,${.05+.02*Math.sin(t*.7+i)})`;g.beginPath();g.moveTo(c[0][0],y);g.lineTo(c[1][0],y+18);g.lineTo(c[1][0],y+32);g.lineTo(c[0][0],y+14);g.closePath();g.fill()}g.restore();
  noise(g,.04,t)}
// cuarto de Lucía · cámaras

const SC={
  eas1:(g,t)=>easFeed(g,t,'eas1'),eas2:(g,t)=>easFeed(g,t,'eas2'),eas_end:(g,t)=>easFeed(g,t,'end'),eas_final:(g,t)=>easFeed(g,t,'final'),
  title:(g,t,ks)=>titleCard(g,t,ks),
  bed_wide:(g,t,ks)=>bedShot(g,t,Object.assign({},CB.wide,{z:CB.wide.z+ks*.05})),
  bed_game:(g,t)=>bedShot(g,t,CB.desk),bed_tvon:(g,t)=>bedShot(g,t,CB.turn),bed_phones:(g,t)=>bedShot(g,t,CB.hs),
  tv_close:(g,t,ks)=>bedShot(g,t,Object.assign({},CB.tv,{z:CB.tv.z+ks*.02}),{hand:.6}),
  bed_wide2:(g,t)=>bedShot(g,t,CB.wide),bed_call:(g,t,ks)=>bedShot(g,t,Object.assign({},CB.turn,{x:1.0-ks*.03,z:-2.0+ks*.04})),bed_phone:(g,t)=>bedShot(g,t,CB.desk),
  bed_wide3:(g,t)=>bedShot(g,t,CB.turn),bed_flick:(g,t)=>bedShot(g,t,CB.door,{hand:.4}),bed_wide4:(g,t,ks)=>bedShot(g,t,Object.assign({},CB.wide,{z:CB.wide.z+ks*.03})),
  bed_stand:(g,t)=>bedShot(g,t,CB.wide),bed_knob:(g,t)=>bedShot(g,t,CB.knob),bed_open:(g,t)=>bedShot(g,t,CB.knob),
  phone1:(g,t,ks)=>phoneShot(g,t,ks,{clock:'03:04'}),phone2:(g,t,ks)=>phoneShot(g,t,ks,{clock:'03:06'}),phone3:(g,t,ks)=>phoneShot(g,t,ks,{clock:'03:41'}),phone4:(g,t,ks)=>phoneShot(g,t,ks,{clock:'03:52'}),phone5:(g,t,ks)=>phoneShot(g,t,ks,{clock:'06:04'}),
  hall_wide:(g,t)=>hallShot(g,t,{x:-1.6,y:1.45,z:-3.9,yaw:-.1,pitch:-.07,F:820}),
  hall_flash:(g,t)=>hallShot(g,t,{x:-2.7,y:1.35,z:-1.3,yaw:-.08,pitch:-.05,F:930}),
  hall_walk:(g,t)=>{const x=evalChar(NH,t).x;return hallShot(g,t,{x:x+.9,y:1.38,z:-2.1,yaw:-.05,pitch:-.06,F:900})},
  hall_bump:(g,t)=>hallShot(g,t,{x:-.1,y:1.2,z:-1.5,yaw:-.02,pitch:-.12,F:950}),
  hall_stairs:(g,t,ks)=>hallShot(g,t,{x:.6,y:1.5,z:-2.6+ks*.05,yaw:.42,pitch:-.12,F:850}),
  hall_look:(g,t)=>{const x=evalChar(NH,t).x;return hallShot(g,t,{x:x+.4,y:1.4,z:-2.5,yaw:.1,pitch:-.08,F:860},{railFG:1})},
  stairs_down:(g,t,ks)=>stairsPOV(g,t,ks),
  hall_still:(g,t,ks)=>hallShot(g,t,{x:1.75,y:1.5,z:-.6+ks*.03,yaw:.38,pitch:-.06,F:1050},{railFG:1,hand:.4}),
  hall_walk2:(g,t)=>hallShot(g,t,{x:1.9,y:1.4,z:-1.9,yaw:.04,pitch:-.07,F:900}),hall_push:(g,t)=>hallShot(g,t,{x:1.35,y:1.3,z:-.85,yaw:.12,pitch:-.05,F:980}),
  sis_wide:(g,t,ks)=>sisShot(g,t,Object.assign({},CS.wide,{z:CS.wide.z+ks*.05})),sis_draw:(g,t,ks)=>drawShot(g,t,ks),
  sis_enter:(g,t)=>sisShot(g,t,CS.wide),sis_closet:(g,t)=>sisShot(g,t,CS.wide),sis_open:(g,t)=>sisShot(g,t,CS.closet),sis_talk:(g,t,ks)=>sisShot(g,t,Object.assign({},CS.talk,{z:CS.talk.z+ks*.03})),
  sis_hide:(g,t)=>sisShot(g,t,CS.closet,{closetFG:1}),
  closet_pov:(g,t,ks,L)=>[63,72,80,86,87].includes(L.i)?closetIn(g,t,ks,L):closetPOV(g,t,ks,{}),
  closet_mon:(g,t,ks,L)=>closetIn(g,t,ks,L,{mon:1}),monitor1:(g,t,ks)=>monShot(g,t,ks),monitor2:(g,t,ks)=>monShot(g,t,ks),monitor3:(g,t,ks)=>monShot(g,t,ks),
  sis_door:(g,t,ks)=>sisShot(g,t,Object.assign({},CS.door,{z:CS.door.z+ks*.02}),{closetFG:0}),
  sis_bang:(g,t)=>{let sh=0;BANGS.forEach(b=>{const d=t-b;if(d>0&&d<.4)sh+=Math.exp(-d*10)*Math.sin(d*70)*.02});return sisShot(g,t,Object.assign({},CS.door,{x:CS.door.x+sh,y:CS.door.y+sh*.6}))},
  sis_hold:(g,t)=>{const x=evalChar(NS,t).x;return sisShot(g,t,Object.assign({},CS.hold,{x:clamp(x+1.3,-.6,2.2),yaw:lerp(-.42,-.05,clamp((x+.6)/2.8))}))},sis_dark:(g,t)=>sisShot(g,t,CS.hold),
  sis_radio:(g,t)=>sisShot(g,t,CS.radio),radio:(g,t,ks)=>radioShot(g,t,ks),sis_radio2:(g,t)=>sisShot(g,t,CS.radio),
  sis_release:(g,t)=>sisShot(g,t,CS.hold),sis_floor:(g,t)=>sisShot(g,t,CS.floor),sis_dawn:(g,t)=>sisShot(g,t,CS.floor),sis_ring:(g,t)=>sisShot(g,t,CS.floor),sis_window:(g,t,ks)=>sisShot(g,t,Object.assign({},CS.win,{z:CS.win.z+ks*.05})),
  house_ext:(g,t,ks)=>extShot(g,t,ks),
  house_ext2:(g,t,ks)=>{if(t<LT(117))return extShot(g,t,ks,{day:1,sign:1});return endPhone(g,t,t-LT(117))},
  outro:(g,t,ks)=>{stairsPOV(g,t,0);g.fillStyle=`rgba(0,0,0,${.35+.1*Math.sin(t)})`;g.fillRect(0,0,W,H);if(t>LT(120)+.6){const a=clamp((t-LT(120)-.6)/.6);g.save();g.globalAlpha=a;g.font='220px Anton';g.textAlign='center';g.lineJoin='round';g.strokeStyle='#000';g.lineWidth=24;g.strokeText('NO BAJES',W/2,H*.52);g.fillStyle='#e0162b';g.fillText('NO BAJES',W/2,H*.52);g.restore()}},
  credits:(g,t,ks)=>{g.fillStyle='#030303';g.fillRect(0,0,W,H);noise(g,.1,t);g.save();g.textAlign='center';g.font='92px Anton';g.fillStyle='#f2ece0';g.globalAlpha=clamp(ks/.5);g.fillText('¿TÚ HABRÍAS ABIERTO',W/2,H*.42);g.fillStyle='#e0162b';g.fillText('LA PUERTA?',W/2,H*.53);g.font='48px VT';g.fillStyle='#b9b3a8';g.globalAlpha=clamp((ks-.8)/.5);g.fillText('TE LEO EN LOS COMENTARIOS',W/2,H*.66);g.restore()},
};
// móvil del final: cada noche, el mismo mensaje
const ENDCHAT=[];function endPhone(g,t,k){const save=CHAT.splice(0,CHAT.length,...ENDCHAT);phoneShot(g,t,k,{clock:'23:48'});CHAT.splice(0,CHAT.length,...save)}
{const a=LT(117)+.3;ENDCHAT.push([a,'yo','Buenas noches mamá. ¿Estás en tu cama?',a+.1,a+1.6]);ENDCHAT.push([a+3.0,'mama','Sí, cariño. En mi cama. Buenas noches ❤',a+2.0,0]);
  for(let q=a+.1;q<a+1.6;q+=.12+hash(q)*.06)snd(q,'ptap');snd(a+1.7,'whoosh');snd(a+3.0,'buzz');snd(a+3.05,'notify')}

// ================== MONTAJE ==================
const CHT={1:'LA ALERTA',2:'LAS VOCES',3:'EL ARMARIO',4:'EL VIGILABEBÉS',5:'LA PUERTA',6:'LA RADIO',7:'LAS SEIS'};
const CLK=[[0,179],[44.4,180],[251.6,189],[328,221],[378,232],[453,236],[494.8,252],[502.9,360],[544,420],[566.9,421]];
function storyClock(t){if(t>=566.9)return '--:--';let i=0;while(i<CLK.length-2&&t>CLK[i+1][0])i++;const [a,ma]=CLK[i],[b,mb]=CLK[i+1];const m=Math.floor(lerp(ma,mb,clamp((t-a)/(b-a))));return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function osd(g,t,date){g.save();g.font='60px VT';g.fillStyle='rgba(240,240,232,.88)';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  g.fillStyle=Math.floor(t*1.6)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(78,72,14,0,7);g.fill();g.fillStyle='rgba(240,240,232,.88)';g.fillText('REC',104,92);
  g.textAlign='right';g.fillText(date,W-60,92);g.font='44px VT';g.fillText('14 NOV',W-60,142);g.restore()}
const VSTY={n:{c:'#f2ece0',f:'700 42px Inter'},m:{c:'#ffd76a',f:'italic 500 44px Inter'},md:{c:'#ffd76a',f:'italic 500 44px Inter'},mr:{c:'#fff0c0',f:'italic 500 44px Inter'},sm:{c:'#ff9ccf',f:'italic 500 44px Inter'},s:{c:'#ffc4e2',f:'italic 500 40px Inter'},d:{c:'#9cc8ff',f:'italic 500 44px Inter'},y:{c:'#d6d0ff',f:'italic 500 44px Inter'},r:{c:'#7dff8a',f:'50px VT'}};
function subs(g,L,k){if(window.COVERMODE||k>L.dur+.35||k<0)return;const st=VSTY[L.voice]||VSTY.n;g.save();g.font=st.f;g.textAlign='center';g.lineJoin='round';
  const words=L.text.split(' ');const lines=[];let cur='';words.forEach(w=>{const tr=cur?cur+' '+w:w;if(g.measureText(tr).width>1300&&cur){lines.push(cur);cur=w}else cur=tr});lines.push(cur);
  const pages=Math.ceil(lines.length/2),pg=Math.min(pages-1,Math.floor(clamp(k/Math.max(L.dur,.1))*pages));const show=lines.slice(pg*2,pg*2+2);
  show.forEach((l,i)=>{const y=H-(show.length===2?150:104)+i*56;g.strokeStyle='rgba(0,0,0,.92)';g.lineWidth=10;g.strokeText(l,W/2,y);g.fillStyle=st.c;g.fillText(l,W/2,y)});g.restore()}
const GRADE={1:'rgba(90,120,255,.05)',2:'rgba(255,170,90,.05)',3:'rgba(200,120,200,.05)',4:'rgba(120,255,140,.04)',5:'rgba(255,90,60,.05)',6:'rgba(90,255,120,.04)',7:'rgba(255,200,150,.06)'};
function chapAt(t){let c=0;LINES.forEach(l=>{if(l.chapter&&t>=l.t-2.4)c=l.chapter});return c}
function scene(g,t,forLoop){
  if(t<LINES[0].t){easFeed(g,t,'eas1');return 'CANAL 3'}
  const L=lineAt(t),k=t-L.t;let i0=L.i;while(i0>0&&LINES[i0-1].scene===L.scene)i0--;const ks=t-LINES[i0].t,span=LINES[L.i].end-LINES[i0].t,key=L.scene;
  g.save();g.translate(W/2,H/2);g.rotate(Math.sin(t*.45)*.003+Math.sin(t*1.3)*.001);g.translate(-W/2,-H/2);(SC[key]||SC.credits)(g,t,ks,L,k,span);g.restore();
  const ch=chapAt(t);if(GRADE[ch]){g.save();g.globalCompositeOperation='soft-light';g.fillStyle=GRADE[ch];g.fillRect(0,0,W,H);g.restore()}
  const tg=g.createLinearGradient(0,0,0,200);tg.addColorStop(0,'rgba(0,0,0,.5)');tg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=tg;g.fillRect(0,0,W,200);
  const bg=g.createLinearGradient(0,H-280,0,H);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,.66)');g.fillStyle=bg;g.fillRect(0,H-280,W,280);
  const nx=LINES[L.i+1];if(nx&&nx.chapter&&t>nx.t-2.4){const a=clamp((t-(nx.t-2.4))/.35)*clamp((nx.t-t)/.3);chapterCard(g,t,nx.chapter,CHT[nx.chapter],a);if(a>.98)return storyClock(t)}
  if(!forLoop)subs(g,L,k);
  if(['eas1','eas2','eas_end','eas_final','radio'].includes(key))return 'CANAL 3';if(key.startsWith('monitor'))return 'CAM 1';return storyClock(t)}
window.extraGlitch=t=>{let a=0;if(feedCut(t)&&lineAt(t).scene.startsWith('monitor'))a=.7;if(t>TPOW&&t<TPOW+.35)a=Math.max(a,.8);if(t>LT(10)+3.9&&t<LT(10)+4.4)a=Math.max(a,.35);
  const L=lineAt(t);if(L.voice==='sm'||L.voice==='y'||L.voice==='d')a=Math.max(a,.08+.12*(hash(Math.floor(t*8))>.8));return a};

// ---------- miniatura ----------
let COVER_T=LT(71)+1.2;
function COVER(g){monitorFeed(COVER_T);g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();g.filter='brightness(1.25) contrast(1.2)';g.drawImage(MON2,110,62,780,439,0,0,W,H);g.restore();
  const lg=g.createLinearGradient(0,0,W,0);lg.addColorStop(0,'rgba(0,0,0,.0)');lg.addColorStop(.5,'rgba(0,0,0,.25)');lg.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=lg;g.fillRect(0,0,W,H);
  g.save();g.textAlign='right';g.lineJoin='round';g.font='250px Anton';g.strokeStyle='#000';g.lineWidth=30;g.strokeText('NO',W-70,330);g.strokeText('BAJES',W-70,590);g.fillStyle='#f2ece0';g.fillText('NO',W-70,330);g.fillStyle='#e0162b';g.fillText('BAJES',W-70,590);g.restore();
  g.save();g.translate(W-760,690);g.fillStyle='rgba(20,22,28,.95)';rr(g,0,0,690,220,34);g.fill();g.fillStyle='#c9748a';g.beginPath();g.arc(70,70,40,0,7);g.fill();g.fillStyle='#eef3f6';g.font='700 40px Inter';g.fillText('Mamá ❤',130,84);g.font='500 44px Inter';const w1=g.measureText('Estoy en mi cama. ').width;g.fillText('Estoy en mi cama. ',40,160);g.fillStyle='#ff6a6a';g.fillText('No bajes.',40+w1,160);g.restore();
  g.save();g.font='54px VT';g.fillStyle='#7dff8a';g.fillText('CAM 1 · 03:44',60,H-60);g.restore()}

// ================== SONIDO (cada acción, su sonido) ==================
chatInit();
SNDS.forEach(([t,type,o])=>cue(t,type,o));
const ZN=[['eas',0,LT(7)],['tape',LT(7),LT(8)-2.4],['room',LT(8)-2.4,LT(38)],['hall',LT(38),LT(52)-2.4],['sisroom',LT(52)-2.4,TPOW],['dark',TPOW,TPOW1],['nbdawn',TPOW1,LT(111)],['morning',LT(111),LT(118)],['eas',LT(118),LT(119)],['tape',LT(119),DUR]];
ZN.forEach(([kind,a,b])=>cue(a,'zone',{kind,end:b}));
cue(0,'eas',{end:1.6,gain:.07});cue(LE(6)+.1,'eas',{end:LE(6)+1.2});cue(LT(118)-1.0,'eas',{end:LT(118)-.1});cue(LT(102)-.9,'eas',{end:LT(102)-.1,gain:.12});
LINES.forEach(l=>{if(l.chapter){cue(l.t-2.4,'hit');cue(l.t-2.5,'glitch')}});cue(LT(7),'hit');
cue(LT(8)-2.0,'typing',{end:LT(10)+4.1});cue(LT(10)+2.4,'riser',{end:LT(10)+3.85});cue(LT(10)+3.9,'tvon');cue(LT(10)+4.4,'eas',{end:LT(10)+7.5,gain:.05});
cue(LT(17)+1.6,'kitchen',{end:TFL});
cue(LT(27)+.6,'buzzon');cue(LT(27)+1.9,'buzzon');
[0,.9,1.8,2.7,3.6,4.5,5.4].forEach(d=>cue(LT(42)+1.6+d,'drip'));
cue(TFL,'glass');cue(TFL+.05,'hit');cue(LT(46)+.3+(.62+.68)/.95,'crunch');
[1.4,2.9,4.4,5.9].forEach(d=>cue(LT(47)+d,'thingstep',{gain:.35,far:1}));cue(LT(49)-.6,'heart',{end:LT(50)+.5,bpm0:95,bpm1:120});
cue(LT(64)+2.2,'thingstep',{gain:.4,far:1,stair:1});cue(LT(64)+3.4,'thingstep',{gain:.45,far:1,stair:1});[-.12,.38,.9].forEach(d=>cue(LT(65)+d,'thingstep',{gain:.6,stair:1}));[2.4,3.6,4.9].forEach(d=>cue(LT(65)+d,'thingstep',{gain:.5,stair:1}));
cue(LT(66)+.8,'monbeep');for(let q=LT(67)+.8;q<LT(68)+.2;q+=.82)cue(q,'thingstep',{gain:.55,stair:q<LT(67)+3.8});
CUTS.forEach(c=>{cue(c-.32,'nosignal',{end:c+.05});cue(c-.3,'glitch')});cue(LT(70)+.2,'heart',{end:LT(72)+2,bpm0:80,bpm1:110});
cue(LT(76)+.6,'knob',{end:LT(77)+2.6});cue(LT(77)+2.6,'click');[ -.85,-.5,-.15].forEach(d=>cue(LT(78)+d,'knock',{soft:1}));cue(LT(78)-.45,'knobsnap');
BANGS.forEach((b,i)=>cue(b,'bang',{gain:.45+.55*i/BANGS.length}));cue(LT(82)-1.6,'riser',{end:LT(82)-.6});
cue(LT(89)+1.3,'strain',{end:TPOW});cue(TPOW-1.4,'riser',{end:TPOW-.05});cue(TPOW,'breaker');
cue(LT(92)+.3,'radioon');cue(LT(92)+.4,'radiostatic',{end:LT(95)+.9});
cue(LT(97)+.4,'breath3',{end:LT(98)+1.4});[[3.45,.6],[3.88,.5],[4.45,.4],[5.2,.3],[5.9,.22],[6.6,.16]].forEach(([d,g])=>cue(LT(98)+d,'thingstep',{gain:g,far:1}));
for(let q=LT(99)+.4;q<LT(99)+4.4;q+=.85)cue(q,'thingstep',{gain:.28,far:1,stair:1});
cue(TPOW1,'powerup');cue(LT(101)+2.6,'eas',{end:LT(101)+4.2,gain:.05});[1.1,1.4,1.7].forEach(d=>cue(LT(103)+d-1.6,'knock',{}));
cue(LT(107)+.8,'ringdist',{end:LT(109)+1.5});
cue(LT(111)+.2,'car',{end:LT(113)+.9});cue(LT(112)+1.4,'ringout');cue(LT(114)-.4,'window');cue(LT(115)+.3,'window');
cue(LT(120)+.6,'hit');

cue(LT(37)+.75,'creak',{long:1});cue(LT(51)+.6,'creak',{long:1});cue(LT(55)+1.55,'creak');cue(LT(55)+2.35,'doorclose');
cue(LT(58)+1.0,'creak');cue(LT(61)+2.6,'creak');cue(LT(61)+3.45,'latch');cue(LT(88)+.1,'creak');
