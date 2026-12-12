// S10 · "19 HERCIOS" — short vertical de terror analógico: grabaciones de las cámaras de seguridad de una fábrica (marzo de 1998).
// Hecho real de partida: Vic Tandy (1998, "The Ghost in the Machine"): un extractor nuevo creaba en su laboratorio una onda de ~19 Hz;
// el infrasonido hace vibrar el globo ocular y se ven figuras grises por el rabillo del ojo; su florete, sujeto en un tornillo de banco, vibraba solo.
// El resto es ficción. Lo que se ve tiene su consecuencia: el extractor apagado se queda apagado (palanca en OFF, aspas quietas),
// la hoja de sierra deja de temblar cuando el extractor se para, y la figura está en todas las cintas, cada noche más cerca.
window.CINE=1;window.GRADE='rgba(150,160,170,.05)';window.COVER_TEXT=['19','*HERCIOS*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
const WT=(i,s)=>LT(i)+s;
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600))}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
// ================== LAS NOCHES ==================
// Cada plano enseña una noche (n) en su segundo del día (s). u = segundos desde la referencia de esa noche.
// n=1 02-03-1998 · n=2 03-03 · n=3 05-03 (el tornillo de banco) · n=5 control 05-03 (revisa las cintas) · n=6 esta noche, 06-03
const NIGHT={1:{date:'02-03-1998',s0:hms(1,42,5),t0:()=>LT(3)},2:{date:'03-03-1998',s0:hms(2,17,40),t0:()=>LT(4)},3:{date:'05-03-1998',s0:hms(3,12,20),t0:()=>LT(6)},
  5:{date:'05-03-1998',s0:hms(3,58,10),t0:()=>LT(8)},6:{date:'06-03-1998',s0:hms(2,53,30),t0:()=>LT(13)}};
const nU=(n,t)=>t-NIGHT[n].t0();                 // u de la noche n que se ve en el instante t del vídeo
// ---- noche 1 (línea 3): entra por la puerta del taller y alumbra el extractor nuevo ----
const N1_DOOR=.25,N1_IN=.75,N1_STOP=3.35,N1_FAN=WT(3,3.9)-LT(3);
// ---- noche 2 (líneas 4-5): la ronda, el frío en la nuca, se gira con la linterna ----
const N2_STOP=2.05,N2_NAPE=WT(4,2.05)-LT(4),N2_LOOK=WT(4,3.6)-LT(4),N2_TURN=WT(5,.1)-LT(4),N2_BACK=WT(5,2.55)-LT(4);
// ---- noche 3 (líneas 6-7 y el gancho): la hoja que tiembla, apaga el extractor ----
const N3_WALK=WT(7,-.55)-LT(6),N3_REACH=WT(7,.35)-LT(6),N3_OFF=WT(7,.62)-LT(6),N3_RELAX=WT(7,2.75)-LT(6);
// el gancho: la misma cinta de la noche 3, desde 2,2 s antes de la línea 6
const HOOK_U0=-2.2;
// ---- control, 05-03 (líneas 8-11): mete la cinta y la ve ----
const C5_TAPE=WT(8,.55)-LT(8),C5_IN=WT(8,1.1)-LT(8),C5_PLAY=WT(8,1.55)-LT(8);
// ---- esta noche (12-15) ----
const N6_WALK0=WT(13,.4)-LT(13),N6_WALK1=WT(13,3.25)-LT(13);     // la figura cruza desde la esquina hasta detrás de la silla
const N6_NAPE=WT(13,1.95)-LT(13);                                 // se toca la nuca
const N6_BTN=WT(14,.38)-LT(13);                                   // pulsa el botón del multiplexor: el monitor pasa a la cámara 3
const N6_BEND0=WT(15,.35)-LT(13),N6_BEND1=WT(15,2.9)-LT(13);      // se inclina hasta su oreja
const N6_LOOK=WT(15,4.05)-LT(13);                                 // gira la cabeza hacia la cámara
const N6_LOST=WT(15,6.0)-LT(13);                                  // se pierde la señal
// velocidad del extractor (vueltas/s): 4 aspas a 4,75 vueltas/s = 19 pasos de aspa por segundo
const FAN_RPS=4.75,FAN_TAU=2.1;
function fanOn(n,u){if(n===1||n===2)return true;if(n===3)return u<N3_OFF;return false}
function fanRPS(n,u){if(n===1||n===2)return FAN_RPS;if(n===3)return u<N3_OFF?FAN_RPS:FAN_RPS*Math.exp(-(u-N3_OFF)/FAN_TAU);return 0}
// ángulo de las aspas (vueltas): integral de la velocidad (se para poco a poco tras apagarlo)
function fanAng(n,u){const base={1:.13,2:.61,3:.37,6:.21}[n]||0;if(n===3&&u>N3_OFF)return base+FAN_RPS*N3_OFF+FAN_RPS*FAN_TAU*(1-Math.exp(-(u-N3_OFF)/FAN_TAU));if(n===6||n===5)return .21;return base+FAN_RPS*u}
// la hoja de sierra: amplitud de la vibración (sigue a la onda de 19 Hz; con el extractor parándose, cae con la velocidad al cuadrado)
function bladeAmp(n,u){if(n===1||n===2)return .55;if(n===3){if(u<N3_OFF)return 1;const r=fanRPS(n,u)/FAN_RPS;return r*r>.02?r*r:0}return 0}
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
const lsrc=(K,list)=>list.map(([x,y,z,col,a])=>{const p=K.P(x,y,z);return p?[p[0],p[1],col,a]:null}).filter(Boolean);// ================== UTILIDADES (copiadas del motor de «El cajón 14») ==================
const TXC={};
function txc(key,w,h,fn){if(!TXC[key]){const [c,x]=OFF(w,h);fn(x,w,h);TXC[key]=c}return TXC[key]}
function steel(x,w,h,k=1){const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,rgbm([196,200,202],k));g.addColorStop(.5,rgbm([168,172,176],k));g.addColorStop(1,rgbm([150,154,158],k));x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<220;i++){const y=hash(i*7.3)*h,l=20+hash(i*3.1)*w*.6,x0=hash(i*1.7)*w;x.fillStyle=hash(i*9.1)<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';x.fillRect(x0,y,l,1)}}
function tileF(nu,nv,col){return (g,K,it,q)=>{if(it.d>9)return;const [A,B,C,D]=q.p;g.strokeStyle=col;g.lineWidth=Math.max(.7,K.F*.004/it.d);g.beginPath();
  for(let i=1;i<nu;i++){const a=K.P(...vM(A,D,i/nu)),b=K.P(...vM(B,C,i/nu));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
  for(let i=1;i<nv;i++){const a=K.P(...vM(A,B,i/nv)),b=K.P(...vM(D,C,i/nv));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}}
function obox(Q,cx,cz,yaw,len,wid,y0,y1,c,o={}){const f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],P=(l,y,w)=>[cx+f[0]*l+r[0]*w,y,cz+f[2]*l+r[2]*w],L=len/2,Wd=wid/2,b=o.bias||0;
  quadW(Q,[P(-L,y1,-Wd),P(L,y1,-Wd),P(L,y1,Wd),P(-L,y1,Wd)],c.map(v=>v*1.08),{bias:b});
  [[-L,-Wd,L,-Wd,.75],[L,-Wd,L,Wd,.9],[L,Wd,-L,Wd,.75],[-L,Wd,-L,-Wd,.9]].forEach(([l0,w0,l1,w1,k])=>quadW(Q,[P(l0,y0,w0),P(l0,y1,w0),P(l1,y1,w1),P(l1,y0,w1)],c.map(v=>v*k),{bias:b}))}
function rbox(Q,cx,cz,th,w,d,y0,y1,c,o={}){const ca=Math.cos(th),sa=Math.sin(th);const P=(u,y,v)=>[cx+u*ca-v*sa,y,cz+u*sa+v*ca];
  const hw=w/2,hd=d/2,b=o.bias||0;const C=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  quadW(Q,C.map(([u,v])=>P(u,y1,v)),c.map(x=>x*1.08),{bias:b});
  for(let i=0;i<4;i++){const [u0,v0]=C[i],[u1,v1]=C[(i+1)%4];quadW(Q,[P(u0,y0,v0),P(u0,y1,v0),P(u1,y1,v1),P(u1,y0,v1)],c.map(x=>x*[.92,.75,.6,.75][i]),{bias:b})}}
function aimCam(base,P,F){const dx=P[0]-base.x,dy=P[1]-base.y,dz=P[2]-base.z;return Object.assign({},base,{yaw:Math.atan2(dx,dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),F})}
function zoomCam(base,P,z){if(z<=1.001)return base;const a=aimCam(base,P,base.F*z),k=clamp((z-1)/.6);return Object.assign({},base,{yaw:lerpAng(base.yaw,a.yaw,k),pitch:lerp(base.pitch,a.pitch,k),F:base.F*z})}
function floorPoly(g,K,pts,col,y=.003){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function ribbon(g,K,pts,wf,col){if(pts.length<2)return;const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,w=wf(i);L.push([p[0]-dz/l*w,p[1]+dx/l*w]);R.push([p[0]+dz/l*w,p[1]-dx/l*w])});floorPoly(g,K,[...L,...R.reverse()],col)}
function blob(g,K,cx,cz,r,seed,col,n=18,sx=1){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(.75+.5*hash(seed+i*1.7));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}floorPoly(g,K,pts,col)}
function figItem(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>skDraw(g,K,J,cfg,o)}}
const lerpAng=(a,b,k)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*k};
function standP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,s=o.s||1,w=(o.stance||.11)*s,fo=o.fo||0;
  return Object.assign({x,z,yaw,py:.95*s,feet:[[x-R[0]*w+F[0]*(.02+fo),.075*s,z-R[2]*w+F[2]*(.02+fo)],[x+R[0]*w-F[0]*.02,.075*s,z+R[2]*w-F[2]*.02]]},o)}
function pMix(A,B,k,cfg){if(k<=0)return A;if(k>=1)return B;const o={};['x','z','py','pitch','roll','tw','hunch','hy','hp','hr'].forEach(q=>{o[q]=lerp(A[q]||0,B[q]||0,k)});o.yaw=lerpAng(A.yaw||0,B.yaw||0,k);
  const JA=skJoints(A,cfg),JB=skJoints(B,cfg);o.hands=[0,1].map(j=>vM((A.hands&&A.hands[j])||JA.arms[j].wr,(B.hands&&B.hands[j])||JB.arms[j].wr,k));
  o.feet=[0,1].map(j=>vM((A.feet&&A.feet[j])||JA.legs[j].an,(B.feet&&B.feet[j])||JB.legs[j].an,k));
  ['toe','hdir','elb','knee'].forEach(q=>{if(A[q]||B[q])o[q]=[0,1].map(j=>{const a=A[q]&&A[q][j],b=B[q]&&B[q][j];return a&&b?vM(a,b,k):(k<.5?a:b)||null})});return o}
function kfEval(list,wt,cfg){const R=x=>typeof x==='function'?x(wt):x;if(wt<=list[0][0])return R(list[0][1]);for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(wt<t1)return pMix(R(a),R(b),ease((wt-t0)/(t1-t0)),cfg)}return R(list[list.length-1][1])}
// ================== CUERPOS EN 3D ==================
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
  const am=cfg.arm||1;const arms=[0,1].map(j=>{const sd=j?1:-1,sh=j?shR:shL,tg=(p.hands&&p.hands[j])||vC(sh,up.U,-.53*s*am,up.F,.05*s,up.R,sd*.05*s);
    const pole=(p.elb&&p.elb[j])||vC([0,0,0],up.F,-.8,up.R,sd*.45,up.U,-.15);const r=ik3(sh,tg,.29*s*am,.27*s*am,pole);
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
    const th=(cfg.thin&&nm!=='pel'&&nm!=='rib'&&nm!=='abd')?cfg.thin:(cfg.thin?Math.sqrt(cfg.thin):1);parts.push({a,b,ra:ra*s*th,rb:rb*s*th,col,nm,post})};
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
function skHead(g,K,J,cfg,lt,o){if(cfg.kind==='grey')return greyHead(g,K,J,cfg,lt,o);const s=J.s,hf=J.hf,c=K.P(...J.head);if(!c)return;const sc=K.F/c[2],r=.1*s*sc;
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
function torsoDetail(g,K,J,cfg,o,lt){if(cfg.kind==='guard')return guardDetail(g,K,J,cfg,o,lt);const s=J.s,up=J.up,P=(...a)=>K.P(...vC(J.shC,...a));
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

// la figura gris: cabeza lisa y alargada, sin pelo ni orejas; en la cara solo dos cuencas hundidas (ni ojos, ni nariz, ni boca)
function greyHead(g,K,J,cfg,lt,o){const s=J.s,hf=J.hf,c=K.P(...J.head);if(!c)return;const sc=K.F/c[2],r=.1*s*sc;
  const cam=K.c,toC=vN([cam.x-J.head[0],cam.y-J.head[1],cam.z-J.head[2]]),fv=vD(hf.F,toC);
  const up=K.P(...vC(J.head,hf.U,.1*s)),ang=up?Math.atan2(up[0]-c[0],-(up[1]-c[1])):0;const sk=m=>rgbm(cfg.skin,m*lt);
  const jw=K.P(...vC(J.head,hf.F,.03*s,hf.U,-.075*s));if(jw){g.fillStyle=sk(.6);g.beginPath();g.ellipse(jw[0],jw[1],r*.55,r*.7,ang,0,7);g.fill()}
  g.save();g.translate(c[0],c[1]);g.rotate(ang);const gr=g.createRadialGradient(-r*.2,-r*.4,r*.1,0,0,r*1.25);gr.addColorStop(0,sk(1.08));gr.addColorStop(.7,sk(.8));gr.addColorStop(1,sk(.52));g.fillStyle=gr;
  g.beginPath();g.ellipse(0,-r*.08,r*.8,r*1.16,0,0,7);g.fill();g.restore();
  if(fv>-.15){const al=clamp((fv+.15)/.4);const P3=(f,u,rr)=>K.P(...vC(J.head,hf.F,f*s,hf.U,u*s,hf.R,rr*s));g.save();g.globalAlpha=al;
    [-1,1].forEach(sd=>{const e=P3(.07,.0,sd*.034);if(!e)return;const rr=r*.24,so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],rr*1.5);so.addColorStop(0,'rgba(0,0,0,.97)');so.addColorStop(.55,'rgba(0,0,0,.85)');so.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=so;g.beginPath();g.ellipse(e[0],e[1],rr*1.5*Math.max(.35,fv),rr*1.75,ang,0,7);g.fill()});
    const m=P3(.08,-.075,0);if(m){g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=Math.max(1,r*.04);g.beginPath();g.moveTo(m[0]-r*.12,m[1]);g.lineTo(m[0]+r*.12,m[1]);g.stroke()}
    g.restore()}}

// el vigilante: cinturón con la emisora y el llavero, hombreras y el parche del brazo
function guardDetail(g,K,J,cfg,o,lt){const s=J.s,fr=J.fr,up=J.up,cam=K.c,toC=vN([cam.x-J.pel[0],cam.y-J.pel[1],cam.z-J.pel[2]]),front=vD(fr.F,toC)>0?1:-1;
  const B=a=>vC(J.pel,fr.U,.075*s,fr.R,Math.sin(a)*.14*s,fr.F,front*Math.cos(a)*.105*s);const pts=[];for(let i=0;i<=12;i++){const p=K.P(...B(lerp(-Math.PI/2,Math.PI/2,i/12)));if(!p)return;pts.push(p)}
  const sc=K.F/pts[6][2];g.strokeStyle=rgbm([18,18,20],lt);g.lineWidth=Math.max(1,sc*.035);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  const rad=K.P(...vC(J.pel,fr.U,.04*s,fr.R,.15*s,fr.F,-.02*s));if(rad){g.fillStyle=rgbm([20,20,22],lt);g.fillRect(rad[0]-sc*.025,rad[1]-sc*.05,sc*.05,sc*.1);g.fillStyle=rgbm([10,10,10],lt);g.fillRect(rad[0]-sc*.004,rad[1]-sc*.12,sc*.008,sc*.07)}
  const ky=K.P(...vC(J.pel,fr.U,.03*s,fr.R,-.15*s,fr.F,-.01*s));if(ky){g.fillStyle=rgbm([180,176,150],lt);g.beginPath();g.arc(ky[0],ky[1],Math.max(1,sc*.018),0,7);g.fill()}
  [-1,1].forEach(sd=>{const a=K.P(...vC(J.shC,up.R,sd*.16*s,up.U,.0)),b=K.P(...vC(J.shC,up.R,sd*.07*s,up.U,.02*s));if(a&&b){g.strokeStyle=rgbm([30,36,56],lt);g.lineWidth=Math.max(1,sc*.03);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}});
  const pa=K.P(...vC(J.arms[0].sh,up.U,-.09*s,up.R,-.045*s));if(pa){g.fillStyle=rgbma([200,170,60],lt,.9);g.beginPath();g.arc(pa[0],pa[1],Math.max(1,sc*.024),0,7);g.fill()}}
// ================== EL VIGILANTE Y LA FIGURA ==================
const VIGC={s:1,skin:[196,152,124],top:[46,56,84],pants:[34,38,52],shoe:[22,22,24],hair:'#221a14',sleeve:'long',kind:'guard',hairF:.04,hairU:.05,hairR:.98};
const GREYC={s:1.12,skin:[112,112,116],top:[104,104,108],pants:[100,100,104],shoe:null,hair:null,sleeve:'long',kind:'grey',thin:.68,arm:1.16};
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// girar en el sitio: pasitos alternos (empieza el pie del lado del giro)
function turnFeet(x,z,yA,yB,k,w=.11){const ns=Math.max(2,Math.ceil(Math.abs(yB-yA)/.7)),lead=yB>yA?1:0;
  const stance=(yw,j)=>{const R=[Math.cos(yw),0,-Math.sin(yw)],sd=j?1:-1;return [x+R[0]*sd*w,.075,z+R[2]*sd*w]};
  const ph=clamp(k)*ns,i=Math.min(ns-1,Math.floor(ph)),f=ph-i,yawAt=m=>lerp(yA,yB,m/ns),foot=s=>(s+lead)%2;
  return [0,1].map(j=>{let last=-1;for(let s=0;s<i;s++)if(foot(s)===j)last=s;if(k>=1){last=-1;for(let s=0;s<ns;s++)if(foot(s)===j)last=s;return stance(last<0?yA:yawAt(last+1),j)}
    const from=stance(last<0?yA:yawAt(last+1),j);if(foot(i)===j){const to=stance(yawAt(i+1),j),p=vM(from,to,ease(f));p[1]+=.07*Math.sin(Math.PI*f);return p}return from})}
const turnSteps=(yA,yB)=>Math.max(2,Math.ceil(Math.abs(yB-yA)/.7));
// la mano de la linterna (derecha): delante del pecho, apuntando a dir; el cuerpo de la linterna sale de la mano
function withFlash(p,dir,o={}){const J0=skJoints(p,VIGC),sh=J0.arms[1].sh,ext=o.ext??.4;let hand=vC(sh,dir,ext,[0,1,0],-(o.drop??.14));
  p.hands=[p.hands&&p.hands[0]||null,hand];p.hdir=[p.hdir&&p.hdir[0]||null,dir];const J=skJoints(p,VIGC),w=J.arms[1].wr;
  return {J,fl:{pos:vC(w,dir,.13),dir,on:o.on??1}}}
// ---------- la ronda ----------
const P1=mkPath([[4.3,3.45],[3.0,3.45],[2.3,3.72]]);
const P2=mkPath([[3.05,3.2],[2.7,3.4],[1.5,4.2],[.65,5.0]]);
const P3=mkPath([[.95,5.1],[.2,5.0],[-.3,5.25],[-.55,5.72]]);
const V1_SPD=1.15,V1_T0=.32,V1_T1=V1_T0+P1.L/V1_SPD;
const V2_D0=.4,V2_SPD=1.08,V2_T1=(P2.L-V2_D0)/V2_SPD;
const V3_T1=N3_WALK+1.2;
const FIG1=[-1.2,5.75],FIG2=[1.35,2.95],FIG3=[1.6,4.3];
function guardTaller(n,u){
  if(n===1){if(u<V1_T0-.05)return null;
    if(u<V1_T1){const G=gait(P1,(u-V1_T0)*V1_SPD,VIGC,{step:.62});return withFlash({x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.05,feet:G.feet},dirYP(G.yaw,-.38))}
    const yA=P1.yaw(P1.L),yB=Math.atan2(FAN.x-2.3,FAN.z-3.72),k=ez(u,V1_T1,V1_T1+.75),yaw=lerpAng(yA,yB,k);
    const p={x:2.3,z:3.72,yaw,py:.95,pitch:.03,feet:turnFeet(2.3,3.72,yA,yB,seg01(u,V1_T1,V1_T1+.75))};
    // alumbra el extractor nuevo
    const up=ez(u,N1_FAN-.45,N1_FAN),fanP=[FAN.x+.05*Math.sin(u*1.3),FAN.y,FAN.z-.1];const hp0=[2.3,1.25,3.72];
    const dir=vN(vM(dirYP(yaw,-.38),aimTo(hp0,fanP),up));p.hp=-.32*up;p.pitch=.03-.05*up;return withFlash(p,dir,{ext:lerp(.4,.5,up),drop:lerp(.14,.02,up)})}
  if(n===2){
    if(u<V2_T1){const G=gait(P2,V2_D0+u*V2_SPD,VIGC,{step:.62});return withFlash({x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.05,feet:G.feet},dirYP(G.yaw,-.4))}
    const X=.65,Z=5.0,yA=P2.yaw(P2.L);
    if(u<N2_TURN){const k=seg01(u,V2_T1,V2_T1+.55),yaw=lerpAng(yA,0,ease(k));const p={x:X,z:Z,yaw,py:.95+.006*Math.sin(u*2.2),pitch:.06,feet:turnFeet(X,Z,yA,0,k)};
      // la nuca: la mano izquierda detrás del cuello
      const nk=ez(u,N2_NAPE,N2_NAPE+.38)*(1-ez(u,N2_NAPE+1.35,N2_NAPE+1.8));
      // el rabillo del ojo: gira un poco la cabeza a la derecha, sin llegar a mirar
      const lk=ez(u,N2_LOOK,N2_LOOK+.35)*(1-ez(u,N2_LOOK+1.15,N2_LOOK+1.6));p.hy=.62*lk;p.hp=.12*nk-.05*lk;p.hunch=.06*nk;
      let r=withFlash(p,dirYP(yaw+.1*lk,-.62));
      if(nk>0){const J=r.J,tgt=vC(J.nt,J.hf.F,-.085,J.hf.U,-.01,J.hf.R,-.02),rest=J.arms[0].wr;p.hands=[vM(rest,tgt,nk),p.hands[1]];p.elb=[vC([0,0,0],J.up.R,-.6,J.up.U,-.2,J.up.F,-.2),null];r=withFlash(p,dirYP(yaw+.1*lk,-.62))}
      return r}
    // se gira con la linterna levantada (de derecha a izquierda por la espalda) y vuelve
    const Y1=3.38;
    if(u<N2_BACK){const k=seg01(u,N2_TURN,N2_TURN+1.55),yaw=lerp(0,Y1,ease(k));const p={x:X,z:Z,yaw,py:.95,pitch:.02,feet:turnFeet(X,Z,0,Y1,k)};
      const lead=.22*Math.sin(Math.PI*clamp(k*1.1));return withFlash(p,dirYP(yaw+lead,-.14),{ext:.46,drop:.04})}
    const k=seg01(u,N2_BACK,N2_BACK+1.15),yaw=lerp(Y1,.15,ease(k));const p={x:X,z:Z,yaw,py:.95,pitch:.05,feet:turnFeet(X,Z,Y1,.15,k)};
    return withFlash(p,dirYP(yaw,lerp(-.14,-.55,ease(k))),{ext:lerp(.46,.4,k),drop:lerp(.04,.14,k)})}
  if(n===3){const bt=[BLADE.x,BLADE.y0+.24,BLADE.z];
    if(u<N3_WALK){const b=.006*Math.sin(u*2.1),yw=-.42;const p={x:.95,z:5.1,yaw:yw,py:.95+b,pitch:.12,hp:.36,hy:-.08,hands:[[.88,BENCH.h+.012,BENCH.z0+.05],null],hdir:[[0,0,1],null]};
      const J0=skJoints(p,VIGC),h=vC(J0.arms[1].sh,dirYP(yw,0),.3,[0,1,0],-.16);return withFlash(p,aimTo(h,bt),{ext:.34,drop:.16})}
    if(u<V3_T1){const G=gait(P3,P3.L*ez(u,N3_WALK,V3_T1),VIGC,{step:.55});const yaw=u>V3_T1-.3?lerpAng(G.yaw,0,ez(u,V3_T1-.3,V3_T1)):G.yaw;
      return withFlash({x:G.x,z:G.z,yaw,py:G.py,pitch:.06,feet:G.feet},dirYP(yaw,-.5))}
    // en el interruptor: la mano izquierda a la maneta y la gira a OFF; luego alumbra la hoja (quieta) y se relaja
    const X=-.55,Z=5.72,a=isoA(3,u),tip=[ISO.x+Math.sin(a)*.09,ISO.y+Math.cos(a)*.09,TZ1-.15];
    const p={x:X,z:Z,yaw:0,py:.95,pitch:.05,feet:[[X-.11,.075,Z+.02],[X+.11,.075,Z-.02]]};
    const rest=[X-.24,.86,Z+.08],reach=ez(u,N3_REACH-.25,N3_REACH),back=ez(u,N3_OFF+.35,N3_OFF+.85);
    p.hands=[vM(vM(rest,tip,reach),rest,back),null];
    // se vuelve un poco a mirar la hoja
    const lk=ez(u,N3_OFF+.6,N3_OFF+1.3);p.yaw=.35*lk;p.hy=.25*lk;p.hp=.12*lk;
    // y se relaja: los hombros caen, suelta el aire
    const rx=ez(u,N3_RELAX,N3_RELAX+.9);p.hunch=.1*rx;p.py=.95-.012*rx;p.hp+=.12*rx;
    const J0=skJoints(p,VIGC),h=vC(J0.arms[1].sh,[0,0,1],.3,[0,1,0],-.15),toB=aimTo(h,bt),dn=dirYP(.35,-.95);
    return withFlash(p,vN(vM(vM(dirYP(0,-.5),toB,lk),dn,ez(u,N3_RELAX+.4,N3_RELAX+1.4))),{ext:.36,drop:.16})}
  return null}
// ---------- la figura gris ----------
// Siempre quieta y en silencio; se gira para no dejar de mirarle. Cada noche, más cerca.
function greyPose(x,z,yaw,o={}){const p=standP(x,z,yaw,{stance:.09,s:GREYC.s});Object.assign(p,{py:.95*GREYC.s,pitch:o.pitch??.07,hunch:o.hunch??.12,hy:o.hy||0,hp:o.hp??.12,hr:o.hr??.16,roll:o.roll||0});
  const J0=skJoints(p,GREYC);p.hands=[0,1].map(j=>vC(J0.arms[j].sh,J0.up.U,-.66*GREYC.s,J0.up.R,(j?1:-1)*.04,J0.up.F,.03));p.elb=[vC([0,0,0],J0.up.F,-.3,J0.up.R,-.5),vC([0,0,0],J0.up.F,-.3,J0.up.R,.5)];return p}
function greyTaller(n,u,G){const gp=G?[G.J.pel[0],G.J.pel[2]]:null,face=(x,z)=>gp?Math.atan2(gp[0]-x,gp[1]-z):0;
  if(n===1&&G)return skJoints(greyPose(FIG1[0],FIG1[1],face(...FIG1),{hp:.05}),GREYC);
  if(n===2&&G)return skJoints(greyPose(FIG2[0],FIG2[1],face(...FIG2),{hp:.08}),GREYC);
  if(n===3&&G){const y=face(...FIG3),y0=Math.atan2(.95-FIG3[0],5.1-FIG3[1]);   // el cuerpo apenas se gira; la cabeza le sigue
    return skJoints(greyPose(FIG3[0],FIG3[1],lerpAng(y0,y,.35),{pitch:.14,hunch:.18,hp:.24,hr:.2,hy:clamp(y-y0,-1,1)*.6}),GREYC)}
  return null}
// se dibuja aparte y se compone desenfocada (nunca está del todo a foco), con un temblor de 19 Hz
const [FGL,fgl]=OFF(W,H);
function greyItem(J,lit,u,o={}){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{
  fgl.setTransform(1,0,0,1,0,0);fgl.clearRect(0,0,W,H);skDraw(fgl,K,J,GREYC,{lit:q=>Math.max(.5,lit(q)*.95),hl:[0,-.2]});
  const c=K.P(...J.chest),sc=c?K.F/c[2]:300,bl=clamp(sc*.007,1.2,4.5),jx=Math.sin(u*19*Math.PI*2)*sc*.004;
  g.save();g.globalAlpha=o.alpha??.94;g.filter=`blur(${bl.toFixed(1)}px)`;g.drawImage(FGL,jx,0);g.restore()}}}
// ================== EL TALLER (cámara 1) ==================
// x a la derecha, z hacia el fondo. La cámara 1 está arriba, en la esquina delantera izquierda, mirando al banco y al extractor.
const TX0=-3.4,TX1=3.4,TZ0=0,TZ1=6.2,TH=3.6;
const CAM1={x:-2.95,y:2.95,z:1.15,yaw:0.785,pitch:-0.336,F:1000};
const BENCH={x0:-.2,x1:2.8,z0:5.5,h:.9};                       // banco de trabajo contra la pared del fondo
const VISE={x:.5,z:5.6,y:BENCH.h};                              // tornillo de banco en el borde delantero
const BLADE={x:VISE.x,y0:VISE.y+.17,len:.45,z:VISE.z+.01};       // hoja de sierra mecánica sujeta de canto, de pie
const FAN={x:1.5,y:2.55,z:TZ1,r:.44};                           // extractor nuevo (pared del fondo, sobre el banco)
const ISO={x:-.55,y:1.45,z:TZ1};                                // interruptor seccionador del extractor
const DOORT={x:TX1,z0:3.0,z1:3.9,h:2.1};                        // puerta del pasillo (bisagra en z1, abre hacia dentro)
const SHELF={x0:-3.3,x1:-1.65,z0:5.68};                         // estantería metálica contra el fondo, a la izquierda
const LATHE={x0:-2.6,x1:-1.85,z0:2.4,z1:4.2};                   // torno
const DRILL={x:3.02,z:5.0};                                     // taladro de columna
// ---------- estado de las cosas ----------
function doorTA(n,u){if(n!==1)return 0;if(u<N1_DOOR)return 0;if(u<N1_DOOR+.45)return 1.35*ease((u-N1_DOOR)/.45);if(u<1.9)return 1.35;
  const k=u-1.9;return clamp(1.35*Math.exp(-k*1.25)*Math.cos(Math.min(k*.55,Math.PI/2)),0,1.35)*(u<3.4?1:0)}
const T_DLATCH=N1_DOOR+3.15;   // el muelle la cierra y encaja el pestillo
function isoA(n,u){if(n===3){if(u<N3_OFF)return 0;return Math.PI/2*ez(u,N3_OFF,N3_OFF+.16)}return (n===6||n===5)?Math.PI/2:0}   // 0 = ON (vertical) · π/2 = OFF
function lampsTaller(n,u){return {bench:.55,door:.5}}
// ---------- la linterna: rayo contra el taller (suelo, paredes, banco, torno) y contra la figura ----------
function rayBox(p,d,b){let t0=-1e9,t1=1e9,nrm=null;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-9){if(p[i]<b[0][i]||p[i]>b[1][i])return null;continue}
    let a=(b[0][i]-p[i])/d[i],c=(b[1][i]-p[i])/d[i],sg=-1;if(a>c){const q=a;a=c;c=q;sg=1}if(a>t0){t0=a;nrm=i}if(c<t1)t1=c;if(t0>t1)return null}return t0>0?t0:null}
function rayTaller(p,d,fig){let best=1e9,hit=null,isFig=false;
  const planes=[[1,0,0],[1,TH,0],[0,TX0,0],[0,TX1,0],[2,TZ1,0],[2,TZ0,0]];
  for(const [ax,v] of planes){if(Math.abs(d[ax])<1e-6)continue;const t=(v-p[ax])/d[ax];if(t>.05&&t<best){best=t}}
  [[[BENCH.x0,0,BENCH.z0],[BENCH.x1,BENCH.h,TZ1]],[[LATHE.x0,0,LATHE.z0],[LATHE.x1,1.15,LATHE.z1]],[[SHELF.x0,0,SHELF.z0],[SHELF.x1,2.2,TZ1]]].forEach(b=>{const t=rayBox(p,d,b);if(t!=null&&t<best)best=t});
  if(fig){// la figura: cilindro vertical alrededor de su eje
    const c=[fig.pel[0],fig.pel[2]],ox=p[0]-c[0],oz=p[2]-c[1],a=d[0]*d[0]+d[2]*d[2],b=2*(ox*d[0]+oz*d[2]),cc=ox*ox+oz*oz-.2*.2,disc=b*b-4*a*cc;
    if(disc>0&&a>1e-6){const t=(-b-Math.sqrt(disc))/(2*a),y=p[1]+d[1]*t;if(t>.05&&t<best&&y>.1&&y<fig.head[1]+.12){best=t;isFig=true}}}
  return {pt:vC(p,d,best),t:best,fig:isFig}}
// ---------- dibujos de pared ----------
function clockFace(x,sec){x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
  const h=Math.floor(sec/3600),m=Math.floor(sec/60)%60,s=sec%60;const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();
  x.strokeStyle='#b02020';x.lineWidth=2;const sa=Math.floor(s)/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
function wallTex(P4,w,h,fn,L){return (g,K,it)=>texQuad(g,K,P4,w,h,fn,{L:L!=null?L:clamp(it.L*1.05+.03,0,1.1),fk:0,fc:[0,0,0]})}
const onWall=(x0,x1,y0,y1,z)=>[[x0,y1,z],[x1,y1,z],[x0,y0,z],[x1,y0,z]];
const onWallR=(z0,z1,y0,y1,x)=>[[x,y1,z0],[x,y1,z1],[x,y0,z0],[x,y0,z1]];
function gogglesSign(x,w,h){x.fillStyle='#f4f4f0';x.fillRect(0,0,w,h);x.fillStyle='#1f5fb0';x.beginPath();x.arc(w/2,92,74,0,7);x.fill();x.fillStyle='#fff';
  x.beginPath();x.ellipse(w/2-30,96,24,17,0,0,7);x.ellipse(w/2+30,96,24,17,0,0,7);x.fill();x.fillStyle='#1f5fb0';x.beginPath();x.ellipse(w/2-30,96,15,9,0,0,7);x.ellipse(w/2+30,96,15,9,0,0,7);x.fill();x.fillStyle='#fff';x.fillRect(w/2-8,92,16,6);
  x.fillStyle='#1b1b1b';x.font='bold 21px Inter';x.textAlign='center';x.fillText('USO OBLIGATORIO',w/2,196);x.fillText('DE GAFAS',w/2,222)}
function calTaller(x,w,h,day){x.fillStyle='#f3f0e4';x.fillRect(0,0,w,h);x.fillStyle='#a8281e';x.fillRect(0,0,w,60);x.fillStyle='#fff';x.font='bold 24px Inter';x.textAlign='center';x.fillText('MARZO 1998',w/2,40);
  x.font='14px Inter';const first=6;for(let d=1;d<=31;d++){const k=d+first-1,c=k%7,r=Math.floor(k/7);x.fillStyle=c===6?'#a8281e':'#333';x.fillText(String(d),18+c*26,84+r*30);
    if(d<day){x.strokeStyle='rgba(30,30,30,.65)';x.lineWidth=2;x.beginPath();x.moveTo(8+c*26,72+r*30);x.lineTo(28+c*26,90+r*30);x.stroke()}}
  x.fillStyle='#666';x.font='11px Inter';x.fillText('TALLERES METÁLICOS',w/2,h-10)}
// ---------- el extractor: carcasa, conducto, rejilla trasera (lamas), aspas con desenfoque de movimiento, motor y rejilla de alambre ----------
function circPts(cx,cy,z,r,n=28){const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r,z])}return o}
function polyFill(g,K,pts,col){const s=pts.map(p=>K.P(...p));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function fanItems(Q,n,u,lt){const on=fanRPS(n,u),k=on/FAN_RPS,z=FAN.z-.085,R=FAN.r,cx=FAN.x,cy=FAN.y;
  // carcasa cuadrada de chapa galvanizada (nueva: limpia, con la placa de características)
  cube(Q,S0,cx-.52,cx+.52,cy-.52,cy+.52,FAN.z-.08,FAN.z,[140,148,154],{bias:-.02});
  Q.push({p:[[cx-.4,cy+.4,z-.002],[cx+.4,cy+.4,z-.002],[cx,cy-.4,z-.002]],c:[0,0,0],a:0,bias:.03,f:(g,K,it)=>{const L=clamp(it.L*1.1,.05,1.2);
    // el hueco: detrás, las lamas exteriores; se abren con el aire (dejan pasar la luz naranja de la farola de fuera)
    polyFill(g,K,circPts(cx,cy,z-.001,R+.035),rgbm([60,64,68],L));polyFill(g,K,circPts(cx,cy,z+.004,R),'rgb(10,8,6)');
    const open=.15+.85*clamp(k*1.3);for(let i=0;i<9;i++){const y0=cy-R+(i+.5)*(2*R/9),hw=Math.sqrt(Math.max(0,R*R-(y0-cy)**2)),gap=.045*open*(.85+.3*hash(i*3.1+Math.floor(u*19)*.01*k));
      polyFill(g,K,[[cx-hw,y0+gap/2,z+.04],[cx+hw,y0+gap/2,z+.04],[cx+hw,y0-gap/2,z+.04],[cx-hw,y0-gap/2,z+.04]],`rgba(255,${150+20*hash(i)|0},70,${.22+.18*open})`)}
    const c=K.P(cx,cy,z+.05);if(c)glowAt(g,c[0],c[1],K.F*.45/c[2],[255,150,60],.05+.06*open);
    // aspas: 4, con su paso; desenfocadas según la velocidad (obturador de la cámara ~1/50 s)
    const ang=fanAng(n,u)*Math.PI*2,smear=on*Math.PI*2/50,N=on>.05?8:1;g.save();g.globalAlpha=N>1?1/N*2.1:1;
    for(let sI=0;sI<N;sI++){const a0=ang-smear*(sI/Math.max(1,N-1));for(let b=0;b<4;b++){const a=a0+b*Math.PI/2,pts=[];
        for(let q=0;q<=6;q++){const r=lerp(.07,R-.025,q/6),w=lerp(.18,.42,q/6);pts.push([cx+Math.cos(a-w*.5)*r,cy+Math.sin(a-w*.5)*r,z+.01])}
        for(let q=6;q>=0;q--){const r=lerp(.07,R-.025,q/6),w=lerp(.18,.42,q/6);pts.push([cx+Math.cos(a+w*.5+.06*q/6)*r,cy+Math.sin(a+w*.5+.06*q/6)*r,z+.01])}
        polyFill(g,K,pts,rgbm([150,154,158],L*1.05))}}
    g.restore();
    // motor y buje
    polyFill(g,K,circPts(cx,cy,z-.01,.12,18),rgbm([46,48,52],L));polyFill(g,K,circPts(cx,cy,z-.02,.05,14),rgbm([120,124,128],L));
    // rejilla de alambre delante (anillos y radios)
    g.strokeStyle=rgbm([170,174,176],L*.95);g.lineWidth=Math.max(1,K.F*.006/it.d);
    [.16,.27,.37,R].forEach(r=>{const s=circPts(cx,cy,z-.03,r,32).map(p=>K.P(...p));if(s.some(p=>!p))return;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()});
    for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,A=K.P(cx+Math.cos(a)*.12,cy+Math.sin(a)*.12,z-.03),B=K.P(cx+Math.cos(a)*R,cy+Math.sin(a)*R,z-.03);if(A&&B){g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}}
    // placa de características
    texQuad(g,K,onWall(cx+.3,cx+.48,cy-.5,cy-.42,FAN.z-.081),120,52,x=>{x.fillStyle='#e8e6dc';x.fillRect(0,0,120,52);x.fillStyle='#222';x.font='bold 13px Inter';x.fillText('EXTRACTOR AX-500',6,18);x.font='12px Inter';x.fillText('380 V · 1,1 kW',6,34);x.fillText('1425 r.p.m.',6,48)},{L,fk:0,fc:[0,0,0]})}})}
// ---------- la hoja de sierra en el tornillo de banco ----------
function bladeItem(Q,n,u){const amp=bladeAmp(n,u)*.05;Q.push({p:[[BLADE.x-.05,BLADE.y0,BLADE.z],[BLADE.x+.05,BLADE.y0,BLADE.z],[BLADE.x,BLADE.y0+BLADE.len,BLADE.z]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
  // hoja de sierra mecánica (pintada de azul, dientes de acero); vibrando, la cámara la ve como un abanico borroso, más marcado en los extremos
  const L=clamp(it.L*1.15,.05,1.3),N=amp>.001?12:1;g.save();if(N>1)g.globalAlpha=2.6/N;
  for(let i=0;i<N;i++){const ph=N>1?Math.sin(u*19*Math.PI*2*.07+i/N*Math.PI*2):0,dx=amp*ph;
    const pts=[];for(let q=0;q<=8;q++){const y=BLADE.y0+BLADE.len*q/8,sh=dx*Math.pow(q/8,1.8);pts.push([BLADE.x+sh,y,BLADE.z])}
    const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))continue;const w=Math.max(1.4,K.F*.028/it.d);
    g.strokeStyle=rgbm([88,112,156],L);g.lineWidth=w;g.lineCap='butt';g.beginPath();sp.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle=rgbm([214,218,222],L);g.lineWidth=Math.max(.8,w*.28);g.setLineDash([Math.max(1,w*.25),Math.max(1,w*.2)]);g.beginPath();sp.forEach((p,j)=>j?g.lineTo(p[0]+w*.42,p[1]):g.moveTo(p[0]+w*.42,p[1]));g.stroke();g.setLineDash([])}
  g.restore();
  // con la linterna encima, el canto brilla y parpadea al temblar
  const fl=FLASHNOW;if(fl&&fl.on){const tip=K.P(BLADE.x,BLADE.y0+BLADE.len*.75,BLADE.z);const d=vL(vS(fl.hit,[BLADE.x,BLADE.y0+.25,BLADE.z]));if(tip&&d<.3){const gl=amp>.001?.35+.5*Math.abs(Math.sin(u*19*Math.PI*2*1.03)):.55;glowAt(g,tip[0],tip[1],K.F*.06/tip[2],[255,255,240],gl*(1-d/.3))}}}})}
// ---------- el mundo ----------
let FLASHNOW=null;
function tallerWorld(n,u,o={}){const QB=[],Q=[],lamp=lampsTaller(n,u),G=o.noFig?null:guardTaller(n,u),F=o.noFig?null:greyTaller(n,u,G);
  const env={lights:[],amb:.035,fall:.32,tint:[1.0,.97,.92],max:1.35};
  env.lights.push({x:-1.25,y:2.55,z:TZ1-.15,i:lamp.bench,on:1});             // luz de vigilancia (tortuga) en la pared del fondo
  env.lights.push({x:TX1-.15,y:2.45,z:(DOORT.z0+DOORT.z1)/2,i:lamp.door,on:1});// luz de emergencia encima de la puerta
  const fk=fanRPS(n,u)/FAN_RPS;env.lights.push({x:FAN.x,y:FAN.y,z:TZ1-.35,i:(.07+.12*fk)*(1-.18*fk*Math.abs(Math.sin(fanAng(n,u)*Math.PI*8))),on:1});   // la farola de fuera a través de las aspas
  const fl=G&&G.fl;FLASHNOW=null;
  if(fl&&fl.on){const h=rayTaller(fl.pos,fl.dir,F);fl.hit=h.pt;fl.hitFig=h.fig;FLASHNOW=fl;const back=vC(h.pt,fl.dir,-.25);env.lights.push({x:back[0],y:back[1],z:back[2],i:.85*fl.on/(1+h.t*.12),on:1})}
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  // suelo de hormigón (losas de 1 m) con manchas de aceite y las líneas amarillas del pasillo
  for(let x=TX0;x<TX1-1e-6;x+=.85)for(let z=TZ0;z<TZ1-1e-6;z+=.775){const x2=Math.min(TX1,x+.85),z2=Math.min(TZ1,z+.775);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[124,122,116].map(v=>v*(.92+.12*hash(x*3.3+z*7.7))),{f:tileF(1,1,'rgba(0,0,0,.18)')})}
  QB.push({p:[[-1,.002,3],[2,.002,3],[0,.002,5]],c:[0,0,0],a:0,bias:-.5,f:(g,K,it)=>{
    const Y=(a,b,c,d,al)=>floorPoly(g,K,[[a,b],[c,b],[c,d],[a,d]],`rgba(214,176,30,${al})`,.004);
    Y(-1.6,2.95,TX1,3.04,.75);Y(-1.6,4.06,TX1,4.15,.75);Y(-1.69,2.95,-1.6,4.15,.75);
    // zona rayada alrededor del taladro
    for(let i=0;i<6;i++)floorPoly(g,K,[[2.55+i*.14,4.55],[2.62+i*.14,4.55],[2.62+i*.14-.12,5.45],[2.55+i*.14-.12,5.45]].map(p=>[Math.min(p[0],TX1),p[1]]),'rgba(214,176,30,.55)',.004);
    [[.9,4.6,.35,2],[-.6,3.5,.22,5],[2.1,2.2,.28,9],[.2,5.25,.3,12]].forEach(([x,z,r,s])=>blob(g,K,x,z,r,s,'rgba(20,18,14,.32)',16,1.4))}});
  // paredes: bloque de hormigón pintado (zócalo verde grisáceo hasta 1,2 m) y techo oscuro con vigas
  const wl=[172,172,164],wd=[86,102,96],tl='rgba(40,40,40,.22)';
  for(let x=TX0;x<TX1-1e-6;x+=.8){const x2=Math.min(TX1,x+.8);quadW(QB,[[x,TH,TZ1],[x2,TH,TZ1],[x2,1.2,TZ1],[x,1.2,TZ1]],wl,{f:tileF(2,6,tl)});quadW(QB,[[x,1.2,TZ1],[x2,1.2,TZ1],[x2,0,TZ1],[x,0,TZ1]],wd,{f:tileF(2,3,tl)})}
  for(let z=TZ0;z<TZ1-1e-6;z+=.775){const z2=Math.min(TZ1,z+.775);
    quadW(QB,[[TX0,TH,z],[TX0,TH,z2],[TX0,1.2,z2],[TX0,1.2,z]],wl.map(v=>v*.93),{f:tileF(2,6,tl)});quadW(QB,[[TX0,1.2,z],[TX0,1.2,z2],[TX0,0,z2],[TX0,0,z]],wd.map(v=>v*.93),{f:tileF(2,3,tl)});
    // pared derecha con el hueco de la puerta
    const inDoor=z2>DOORT.z0+.01&&z<DOORT.z1-.01;
    if(!inDoor){quadW(QB,[[TX1,TH,z2],[TX1,TH,z],[TX1,1.2,z],[TX1,1.2,z2]],wl.map(v=>v*.86),{f:tileF(2,6,tl)});quadW(QB,[[TX1,1.2,z2],[TX1,1.2,z],[TX1,0,z],[TX1,0,z2]],wd.map(v=>v*.86),{f:tileF(2,3,tl)})}}
  quadW(QB,[[TX1,TH,DOORT.z1],[TX1,TH,DOORT.z0],[TX1,DOORT.h,DOORT.z0],[TX1,DOORT.h,DOORT.z1]],wl.map(v=>v*.86));
  [[2.325,DOORT.z0],[DOORT.z1,3.1]].forEach(([a,b])=>{});
  // tramos de pared que faltan junto al hueco de la puerta (la rejilla de .775 no cae justo en el marco)
  {const zs=[];for(let z=TZ0;z<TZ1-1e-6;z+=.775)zs.push([z,Math.min(TZ1,z+.775)]);zs.forEach(([a,b])=>{if(b>DOORT.z0+.01&&a<DOORT.z1-.01){if(a<DOORT.z0){quadW(QB,[[TX1,DOORT.h,DOORT.z0],[TX1,DOORT.h,a],[TX1,0,a],[TX1,0,DOORT.z0]],wd.map(v=>v*.86));quadW(QB,[[TX1,TH,DOORT.z0],[TX1,TH,a],[TX1,DOORT.h,a],[TX1,DOORT.h,DOORT.z0]],wl.map(v=>v*.86))}
      if(b>DOORT.z1){quadW(QB,[[TX1,DOORT.h,b],[TX1,DOORT.h,DOORT.z1],[TX1,0,DOORT.z1],[TX1,0,b]],wd.map(v=>v*.86));quadW(QB,[[TX1,TH,b],[TX1,TH,DOORT.z1],[TX1,DOORT.h,DOORT.z1],[TX1,DOORT.h,b]],wl.map(v=>v*.86))}}})}
  // el pasillo de fuera (oscuro) que se ve por la puerta abierta
  quadW(QB,[[TX1+1.6,2.4,DOORT.z1+.6],[TX1+1.6,2.4,DOORT.z0-.6],[TX1+1.6,0,DOORT.z0-.6],[TX1+1.6,0,DOORT.z1+.6]],[60,62,64],{bias:-1});
  quadW(QB,[[TX1,0,DOORT.z1+.6],[TX1+1.6,0,DOORT.z1+.6],[TX1+1.6,0,DOORT.z0-.6],[TX1,0,DOORT.z0-.6]],[70,70,68],{bias:-1});
  // marco de la puerta
  cube(Q,S0,TX1-.05,TX1+.02,0,DOORT.h+.06,DOORT.z0-.06,DOORT.z0,[90,92,96]);cube(Q,S0,TX1-.05,TX1+.02,0,DOORT.h+.06,DOORT.z1,DOORT.z1+.06,[90,92,96]);cube(Q,S0,TX1-.05,TX1+.02,DOORT.h,DOORT.h+.06,DOORT.z0,DOORT.z1,[90,92,96]);
  // la hoja (chapa gris, barra antipánico) girando sobre su bisagra en z1
  {const a=doorTA(n,u),hz=DOORT.z1,wd_=DOORT.z1-DOORT.z0,ed=[TX1-Math.sin(a)*wd_,hz-Math.cos(a)*wd_],t=.05,nx=-Math.cos(a),nz=Math.sin(a);
    const P=(px,pz,y)=>[px,y,pz];const c0=[TX1-.01,hz],c1=[ed[0]-.01*Math.cos(a),ed[1]];
    quadW(Q,[P(c1[0],c1[1],DOORT.h-.02),P(c0[0],c0[1],DOORT.h-.02),P(c0[0],c0[1],0.01),P(c1[0],c1[1],0.01)],[118,122,126],{bias:.04,f:(g,K,it)=>{
      const A=[c1[0],DOORT.h-.02,c1[1]],B=[c0[0],DOORT.h-.02,c0[1]],D=[c1[0],.01,c1[1]],C=[c0[0],.01,c0[1]];texQuad(g,K,[A,B,D,C],180,380,x=>{x.fillStyle='rgb(118,122,126)';x.fillRect(0,0,180,380);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=3;x.strokeRect(2,2,176,376);
        x.fillStyle='#3a3c40';x.fillRect(14,190,150,12);x.fillStyle='#d8d8d0';x.fillRect(40,70,100,40);x.fillStyle='#b01818';x.font='bold 15px Inter';x.textAlign='center';x.fillText('SALIDA',90,88);x.fillStyle='#222';x.font='12px Inter';x.fillText('MANTENER CERRADA',90,104)},{L:clamp(it.L*1.1,0,1.1),fk:0,fc:[0,0,0]})}});
    obox(Q,(c0[0]+c1[0])/2+nx*.03,(c0[1]+c1[1])/2+nz*.03,Math.atan2(c1[0]-c0[0],c1[1]-c0[1]),wd_*.8,.025,1.02,1.08,[60,62,66],{bias:.06})}
  // luz de emergencia encima de la puerta y extintor
  cube(Q,S0,TX1-.1,TX1,2.3,2.4,(DOORT.z0+DOORT.z1)/2-.17,(DOORT.z0+DOORT.z1)/2+.17,[230,230,224],{bias:.05});
  Q.push({p:[[TX1-.11,2.35,3.4],[TX1-.11,2.35,3.5],[TX1-.11,2.3,3.45]],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{const p=K.P(TX1-.12,2.33,(DOORT.z0+DOORT.z1)/2);if(p)glowAt(g,p[0],p[1],K.F*.5/p[2],[255,236,200],.38)}});
  {const ex=[TX1-.1,4.45];lineItem(Q,[[ex[0],.35,ex[1]],[ex[0],.88,ex[1]]],[170,22,18],.13,{bias:.02});lineItem(Q,[[ex[0],.88,ex[1]],[ex[0],.97,ex[1]]],[40,40,40],.05,{bias:.03});
    Q.push({p:onWallR(4.3,4.6,1.5,1.85,TX1-.01).slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(onWallR(4.3,4.6,1.5,1.85,TX1-.01),120,140,x=>{x.fillStyle='#b81c18';x.fillRect(0,0,120,140);x.fillStyle='#fff';x.font='bold 22px Inter';x.textAlign='center';x.fillText('EXTINTOR',60,80)})})}
  // vigas del techo
  [1.6,3.4,5.2].forEach(z=>cube(QB,S0,TX0,TX1,TH-.32,TH,z-.08,z+.08,[70,72,76],{bias:.02}));
  // tubo fluorescente del techo (apagado de noche)
  [[0,2.3],[0,4.6]].forEach(([x,z])=>obox(QB,x,z,Math.PI/2,1.3,.18,TH-.42,TH-.34,[120,120,116],{bias:.05}));
  // ---- pared del fondo ----
  // luz de vigilancia tipo tortuga (encendida toda la noche)
  {const L0=[-1.25,2.55];obox(Q,L0[0],TZ1-.06,0,.32,.12,L0[1]-.1,L0[1]+.1,[40,40,40],{bias:.05});Q.push({p:[[L0[0]-.1,L0[1],TZ1-.13],[L0[0]+.1,L0[1],TZ1-.13],[L0[0],L0[1]+.1,TZ1-.13]],c:[0,0,0],a:0,bias:.12,f:(g,K)=>{const p=K.P(L0[0],L0[1],TZ1-.13);if(p){glowAt(g,p[0],p[1],K.F*.55/p[2],[255,214,150],.5);glowAt(g,p[0],p[1],K.F*.1/p[2],[255,250,230],.9)}}})}
  // reloj de pared (marca la hora del grabador)
  {const P4=onWall(-.05,.27,2.62,2.94,TZ1-.015);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(P4,200,200,x=>clockFace(x,NIGHT[n]?NIGHT[n].s0+u:o.sec||0))})}
  // calendario y cartel de gafas
  {const day={1:2,2:3,3:5,6:6}[n]||6,P4=onWall(2.92,3.22,1.55,1.98,TZ1-.015);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(P4,200,280,x=>calTaller(x,200,280,day))});
    const P5=onWall(2.92,3.22,2.15,2.55,TZ1-.015);Q.push({p:P5.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(P5,200,240,x=>gogglesSign(x,200,240))})}
  // panel perforado con herramientas encima del banco
  {const P4=onWall(-.1,1.0,1.2,1.95,TZ1-.012);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.08,f:wallTex(P4,330,225,x=>{x.fillStyle='#8a6e4a';x.fillRect(0,0,330,225);x.fillStyle='rgba(30,20,10,.55)';for(let i=8;i<330;i+=16)for(let j=8;j<225;j+=16){x.beginPath();x.arc(i,j,2.2,0,7);x.fill()}
    x.strokeStyle='#2a2a2e';x.lineCap='round';[[30,40,30,170,9],[60,40,60,150,7],[90,50,90,160,6]].forEach(([a,b,c,d,w])=>{x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
    x.fillStyle='#b8231c';x.fillRect(130,40,24,80);x.fillStyle='#2a2a2e';x.fillRect(122,30,40,18);x.fillStyle='#c9a000';x.fillRect(190,60,90,26);x.fillStyle='#333';x.fillRect(195,95,80,10);
    x.strokeStyle='#555';x.lineWidth=5;x.beginPath();x.arc(250,170,24,0,7);x.stroke()})})}
  // interruptor seccionador (caja amarilla, maneta roja) y el tubo del cable hasta el extractor
  cube(Q,S0,ISO.x-.11,ISO.x+.11,ISO.y-.15,ISO.y+.15,TZ1-.11,TZ1,[206,170,30],{bias:.04});
  {const a=isoA(n,u),c=[ISO.x,ISO.y,TZ1-.125],e=[ISO.x+Math.sin(a)*.1,ISO.y+Math.cos(a)*.1,TZ1-.135],e2=[ISO.x-Math.sin(a)*.035,ISO.y-Math.cos(a)*.035,TZ1-.135];
    lineItem(Q,[e2,c,e],[176,24,20],.045,{bias:.12});
    const P4=onWall(ISO.x-.1,ISO.x+.1,ISO.y-.14,ISO.y-.08,TZ1-.111);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.14,f:wallTex(P4,140,44,x=>{x.fillStyle='#f0f0e8';x.fillRect(0,0,140,44);x.fillStyle='#111';x.font='bold 17px Inter';x.textAlign='center';x.fillText('EXTRACTOR',70,19);x.font='bold 14px Inter';x.fillText('0 — OFF   I — ON',70,38)})})}
  lineItem(Q,[[ISO.x,ISO.y+.15,TZ1-.04],[ISO.x,3.15,TZ1-.04],[FAN.x,3.15,TZ1-.04],[FAN.x,FAN.y+.52,TZ1-.04]],[140,142,146],.03,{bias:.01});
  // ---- el banco: tablero de madera gruesa sobre bastidor de acero, balda inferior ----
  cube(Q,S0,BENCH.x0,BENCH.x1,BENCH.h-.06,BENCH.h,BENCH.z0,TZ1-.01,[150,116,78]);
  [[BENCH.x0+.05,BENCH.z0+.05],[BENCH.x1-.05,BENCH.z0+.05]].forEach(([x,z])=>cube(Q,S0,x-.03,x+.03,0,BENCH.h-.06,z-.03,z+.03,[52,70,96]));
  cube(Q,S0,BENCH.x0+.02,BENCH.x1-.02,.18,.22,BENCH.z0+.05,TZ1-.05,[52,70,96]);cube(Q,S0,BENCH.x0+.02,BENCH.x1-.02,BENCH.h-.14,BENCH.h-.06,BENCH.z0,BENCH.z0+.04,[52,70,96]);
  // cosas encima del banco: caja de herramientas, lima, martillo, bote con lápices
  cube(Q,S0,1.9,2.45,BENCH.h,BENCH.h+.2,5.78,6.05,[170,30,24]);cube(Q,S0,1.95,2.4,BENCH.h+.2,BENCH.h+.24,5.86,5.97,[40,40,42]);
  lineItem(Q,[[1.05,BENCH.h+.015,5.62],[1.4,BENCH.h+.015,5.7]],[70,70,74],.012);lineItem(Q,[[1.25,BENCH.h+.02,5.82],[1.55,BENCH.h+.02,5.78]],[120,80,40],.022);obox(Q,1.57,5.78,1.7,.04,.11,BENCH.h,BENCH.h+.035,[50,50,54]);
  cube(Q,S0,2.6,2.7,BENCH.h,BENCH.h+.13,5.6,5.7,[120,124,130]);
  // el tornillo de banco: cuerpo, mordazas, husillo y palanca; la hoja sujeta de canto entre las mordazas
  {const x=VISE.x,y=VISE.y,z=VISE.z;cube(Q,S0,x-.1,x+.1,y,y+.06,z-.02,z+.2,[52,76,104]);cube(Q,S0,x-.11,x+.11,y+.06,y+.17,z-.04,z+.0,[60,86,118]);cube(Q,S0,x-.11,x+.11,y+.06,y+.17,z+.02,z+.08,[60,86,118]);
    cube(Q,S0,x-.105,x+.105,y+.15,y+.17,z-.045,z-.035,[150,152,156],{bias:.01});lineItem(Q,[[x,y+.1,z-.04],[x,y+.1,z-.2]],[150,150,154],.018,{bias:.02});lineItem(Q,[[x-.11,y+.1,z-.2],[x+.11,y+.1,z-.2]],[170,170,174],.012,{bias:.03})}
  bladeItem(Q,n,u);
  // ---- el extractor ----
  fanItems(Q,n,u);
  // ---- estantería metálica (izquierda del fondo): cajas, botes de pintura ----
  {const s=SHELF;[s.x0+.02,s.x1-.02].forEach(x=>[s.z0+.02,TZ1-.03].forEach(z=>lineItem(Q,[[x,0,z],[x,2.2,z]],[70,74,80],.03,{bias:.02})));
    [.12,.68,1.24,1.8,2.18].forEach((y,i)=>{cube(Q,S0,s.x0,s.x1,y,y+.03,s.z0,TZ1-.02,[96,100,106]);
      if(i<4)for(let b=0;b<4;b++){const bx=s.x0+.08+b*.4,w=.3+.06*hash(i*7+b),hh=.28+.16*hash(i*3+b*5);if(hash(i*11+b)<.82)cube(Q,S0,bx,bx+w,y+.03,y+.03+hh,s.z0+.05,s.z0+.42,hash(b+i)<.5?[150,118,78]:[140,108,70])}})}
  // ---- torno (izquierda, delante) ----
  {const l=LATHE;cube(Q,S0,l.x0+.05,l.x1-.05,0,.8,l.z0+.1,l.z0+.4,[70,90,82]);cube(Q,S0,l.x0+.05,l.x1-.05,0,.8,l.z1-.4,l.z1-.1,[70,90,82]);
    cube(Q,S0,l.x0,l.x1,.8,.92,l.z0,l.z1,[78,100,90]);cube(Q,S0,l.x0+.05,l.x1-.05,.92,1.22,l.z0,l.z0+.45,[82,106,96]);cube(Q,S0,l.x0+.15,l.x1-.15,.92,1.1,l.z1-.35,l.z1-.1,[82,106,96]);
    lineItem(Q,[[(l.x0+l.x1)/2,1.06,l.z0+.45],[(l.x0+l.x1)/2,1.06,l.z0+.75]],[150,150,150],.05,{bias:.02});cube(Q,S0,l.x0+.1,l.x1-.1,.92,.98,l.z0+.9,l.z0+1.15,[60,62,66])}
  // ---- taladro de columna (contra la pared derecha) ----
  {const d=DRILL;cube(Q,S0,d.x-.22,d.x+.22,0,.06,d.z-.25,d.z+.25,[60,80,70]);lineItem(Q,[[d.x+.1,0,d.z],[d.x+.1,1.7,d.z]],[140,144,148],.06,{bias:.02});
    cube(Q,S0,d.x-.18,d.x+.22,.75,.8,d.z-.2,d.z+.2,[70,92,80]);cube(Q,S0,d.x-.22,d.x+.24,1.45,1.8,d.z-.16,d.z+.16,[70,92,80]);cube(Q,S0,d.x+.1,d.x+.3,1.62,1.85,d.z-.1,d.z+.1,[60,62,66]);
    lineItem(Q,[[d.x-.06,1.45,d.z],[d.x-.06,1.3,d.z]],[160,160,160],.02,{bias:.03});lineItem(Q,[[d.x-.2,1.6,d.z-.1],[d.x-.38,1.55,d.z-.25]],[150,150,150],.015,{bias:.03})}
  // ---- la gente ----
  if(G)Q.push(figItem(G.J,VIGC,{lit:o.lit,hl:[0,-.3]}));
  if(G&&G.fl)flashlightItem(Q,G.fl,o.lit);
  if(F)Q.push(greyItem(F,o.lit,u));
  return {QB,Q,env,G,F}}
// ---------- la linterna (cuerpo) y su haz ----------
function flashlightItem(Q,fl,lit){const p0=vC(fl.pos,fl.dir,-.24),p1=fl.pos;Q.push({p:[p0,p1,vA(p1,[0,.01,0])],c:[0,0,0],a:0,bias:.02,f:(g,K,it)=>{const A=K.P(...p0),B=K.P(...p1);if(!A||!B)return;const sc=K.F/A[2],L=clamp(lit(p1)*1.3,.15,1.1);
  g.fillStyle=rgbm([36,36,40],L);capsule(g,A,B,sc*.017,sc*.024);g.fillStyle=rgbm([80,80,86],L);capsule(g,A,vM(A,B,.25),sc*.018,sc*.018)}})}
function flashBeam(g,K,fl){if(!fl||!fl.on||!fl.hit)return;const a=K.P(...fl.pos),b=K.P(...fl.hit);if(!a||!b)return;
  g.save();g.globalCompositeOperation='lighter';const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,wb=K.F*.32/b[2];
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,`rgba(255,246,222,${.2*fl.on})`);gr.addColorStop(1,`rgba(255,246,222,${.035*fl.on})`);g.fillStyle=gr;g.filter='blur(7px)';
  g.beginPath();g.moveTo(a[0]+nx*3,a[1]+ny*3);g.lineTo(b[0]+nx*wb,b[1]+ny*wb);g.lineTo(b[0]-nx*wb,b[1]-ny*wb);g.lineTo(a[0]-nx*3,a[1]-ny*3);g.closePath();g.fill();g.filter='none';
  glowAt(g,b[0],b[1],wb*1.7,[255,244,220],(fl.hitFig?.3:.42)*fl.on);glowAt(g,a[0],a[1],K.F*.06/a[2],[255,255,240],.9*fl.on);g.restore()}
function tallerFrame(g,n,u,cam,o={}){const K=cam3(cam);const M=tallerWorld(n,u,o);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);flashBeam(g,K,M.G&&M.G.fl);return {K,M}}
// ================== LAS CÁMARAS DE SEGURIDAD ==================
// cámara barata de 1998: se graba a 540×960, color lavado, ruido, rayas; el zoom del grabador amplía la imagen YA GRABADA
const [RC1,rc1]=OFF(W,H),[SM10,sm10]=OFF(540,960);
const NZ10=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
function cctv(g,src,t,o={}){sm10.setTransform(1,0,0,1,0,0);sm10.filter=`blur(${o.soft??.7}px)`;sm10.drawImage(src,0,0,540,960);sm10.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`saturate(${o.sat??.62}) contrast(1.14) brightness(${o.br??1.08})`;g.drawImage(SM10,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(226,232,222)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.13;g.globalCompositeOperation='overlay';g.drawImage(NZ10[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.94){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.18,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
const [REC10,rec10]=OFF(540,960),[DZ10,dz10]=OFF(W,H);
function digiZoom(src,K,P,z){rec10.filter='blur(.6px)';rec10.drawImage(src,0,0,540,960);rec10.filter='none';if(z<=1.001)return src;
  const q=K.P(...P)||[W/2,H/2],cw=540/z,ch=960/z;let cx=q[0]/2-cw/2,cy=q[1]/2-ch/2;cx=clamp(cx,0,540-cw);cy=clamp(cy,0,960-ch);
  dz10.imageSmoothingEnabled=true;dz10.imageSmoothingQuality='high';dz10.drawImage(REC10,cx,cy,cw,ch,0,0,W,H);return DZ10}
// ---------- la cinta en el vídeo: tracking, temblor de cabeza, ruido de conmutación abajo; en pausa, la imagen salta ----------
function vhsPlay(g,t,o={}){const fi=Math.floor(t*30),pause=o.pause;g.save();
  if(pause){const j=((fi%2)?3:-2)+(hash(fi)-.5)*2;g.drawImage(g.canvas,0,0,W,H,0,j,W,H)}
  // líneas desplazadas (la imagen "nada")
  for(let i=0;i<7;i++){const y=(hash(fi*.37+i*3.1)*H)|0,h=6+(hash(fi+i)*26|0),dx=(hash(fi*1.3+i)-.5)*(pause?22:12);g.drawImage(g.canvas,0,y,W,h,dx,y,W,h)}
  // banda de tracking que sube despacio
  const by=pause?H*.62+Math.sin(t*3)*20:(H*1.05-((t*70)%(H*1.25)));g.globalAlpha=.55;g.drawImage(NZ10[fi%4],0,0,270,30,0,by,W,pause?60:36);g.globalAlpha=1;
  if(pause){g.globalAlpha=.45;g.drawImage(NZ10[(fi+1)%4],0,40,270,20,0,H*.22+Math.sin(t*2.3)*14,W,40);g.globalAlpha=1}
  // ruido de conmutación de cabezas (abajo del todo)
  g.drawImage(g.canvas,0,H-42,W,42,(hash(fi)-.5)*60,H-42,W,42);g.globalAlpha=.5;g.drawImage(NZ10[(fi+2)%4],0,100,270,12,0,H-38,W,38);g.globalAlpha=1;
  // color corrido
  g.globalCompositeOperation='lighter';g.globalAlpha=.06;g.drawImage(g.canvas,6,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.restore()}
// ---------- pérdida de señal ----------
function lostSignal(g,t,cam){const fi=Math.floor(t*25);g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9;g.drawImage(NZ10[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5;g.drawImage(NZ10[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);const bar=(t*900)%H;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,bar,W,120);
  g.fillStyle='rgba(240,240,236,.95)';g.font='64px VT';g.textAlign='center';g.fillText(`CAM ${cam} · SIN SEÑAL`,W/2,H*.47);SHOT={kind:'none'}}
// ---------- planos ----------
// n: noche · u: segundos de esa noche · o.zoom, o.at: zoom del grabador
function cam1Shot(g,t,n,u,o={}){const z=o.zoom||1;const {K}=tallerFrame(rc1,n,u,CAM1,{noFig:o.noFig});const src=digiZoom(RC1,K,o.at||[.8,1.2,4.6],z);cctv(g,src,t,{soft:.7,tint:'rgb(232,230,220)'});
  SHOT={kind:o.tape?'tape':'cctv',cam:1,place:'TALLER',date:NIGHT[n].date,sec:NIGHT[n].s0+u,zoom:z,vcr:o.vcr};if(o.tape)vhsPlay(g,t,{pause:o.vcr==='PAUSA'})}
// ================== RÓTULOS ==================
let SHOT={kind:'cctv',cam:1,place:'TALLER',date:'05-03-1998',sec:0,zoom:1};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'||S.kind==='tape'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(S.kind==='cctv'){if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362)}
    g.textAlign='right';g.fillText(S.date,W-70,262);g.fillText(hmsStr(S.sec),W-70,312);let y=362;if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y);y+=50}
    if(S.kind==='tape'){g.textAlign='left';g.font='60px VT';g.fillStyle='rgba(200,225,255,.95)';const blink=S.vcr==='PAUSA'?(Math.floor(t*2)%2===0):true;if(blink)g.fillText(S.vcr==='PAUSA'?'❚❚ PAUSA':'▶ PLAY',70,372)}}
  else if(S.kind==='photo'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  else if(S.kind==='scope'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
// ================== EL CUARTO DE CONTROL (cámara 3): mesa, monitor, vídeo y multiplexor, cintas, flexo, silla ==================
const OX0=-1.6,OX1=1.6,OZ0=0,OZ1=3.2,OH=2.6;
const DK={x0:-1.25,x1:.55,z0:2.5,z1:3.15,h:.75};
const MONP={cx:.0,y0:DK.h+.02,z0:2.6,w:.44,h:.38};
const VCR={x0:-.72,x1:-.3,z0:2.6,z1:2.95,h:.09};                 // vídeo de lapso de tiempo
const MUX={x0:-.68,x1:-.34,z0:2.64,z1:2.92,h:.06};                // multiplexor encima del vídeo (botones 1-4)
const TAPES={x:-1.0,z:2.7};                                     // pila de cintas (02-03, 03-03, 05-03)
const LAMP={x:-1.12,z:3.0};
const PHONE={x:OX0+.01,y:1.42,z:1.15};
const CAM3={x:1.25,y:2.35,z:0.45,yaw:-0.765,pitch:-0.532,F:1100};
const CHAIR={x:-.35,z:1.98};
// ---------- qué sale en el monitor ----------
// n=5: pantalla azul del vídeo hasta que pulsa PLAY; luego la cinta del 02-03 · n=6: la cámara 1 en directo; al pulsar el 3, la cámara 3 (esta sala)
const C5_TAPE_U0=.25;     // desde dónde arranca la cinta de la noche 1
function monSrc(n,u){if(n===5)return u<C5_PLAY?{kind:'blue'}:{kind:'tape',n:1,u:C5_TAPE_U0+(u-C5_PLAY)};if(n===6)return u<N6_BTN?{kind:'cam1'}:{kind:'cam3'};return {kind:'off'}}
// ---------- el vigilante sentado ----------
function seatP(){const c=CHAIR;return {x:c.x,z:c.z+.06,yaw:0,py:.6,pitch:-.06,feet:[[c.x-.13,.075,c.z+.42],[c.x+.13,.075,c.z+.4]],knee:[[0,.3,1],[0,.3,1]],hands:[[c.x-.21,DK.h+.03,DK.z0+.1],[c.x+.2,DK.h+.03,DK.z0+.08]],hp:.14}}
const tapeSlot=[(VCR.x0+VCR.x1)/2-.05,DK.h+.055,VCR.z0-.005],playBtn=[VCR.x1-.07,DK.h+.03,VCR.z0-.006],muxBtn=k=>[MUX.x0+.06+k*.075,DK.h+VCR.h+.03,MUX.z0-.006];
function tapeTop(){return [TAPES.x,DK.h+.025*3+.012,TAPES.z]}
function guardCtrl(n,u){const p=seatP();p.py+=.004*Math.sin(u*2.1);
  if(n===5){const L=p.hands[0],R=p.hands[1];
    // la mano izquierda coge la cinta de arriba, la lleva al vídeo y la mete; la derecha pulsa PLAY
    const k1=ez(u,0,C5_TAPE),k2=ez(u,C5_TAPE+.1,C5_IN-.12),k3=ez(u,C5_IN-.12,C5_IN),k4=ez(u,C5_IN+.15,C5_IN+.6);
    let lh=vM(L,tapeTop(),k1);lh=vM(lh,vC(tapeSlot,[0,0,-1],.12),k2);lh=vM(lh,vC(tapeSlot,[0,0,-1],.03),k3);lh=vM(lh,L,k4);
    const r1=ez(u,C5_PLAY-.45,C5_PLAY-.08),r2=ez(u,C5_PLAY+.15,C5_PLAY+.6),rh=vM(vM(R,vC(playBtn,[0,0,-1],.01),r1),R,r2);
    p.hands=[lh,rh];p.pitch=-.06+.1*Math.max(k1*(1-k4),r1*(1-r2));p.tw=-.25*k1*(1-k2)+.15*k2*(1-k4);p.hp=.18+.1*k1*(1-k4);
    // mirando el monitor: se acerca un poco al ver la cinta
    p.pitch+=.08*ez(u,C5_PLAY+.6,C5_PLAY+2.2);return {J:skJoints(p,VIGC),tape:u<C5_IN?(u<C5_TAPE?{at:'stack'}:{at:'hand'}):{at:'in',k:ez(u,C5_IN-.12,C5_IN+.05)}}}
  if(n===6){const R=p.hands[1];
    // el frío en la nuca: la mano derecha detrás del cuello, despacio
    const nk=ez(u,N6_NAPE-.2,N6_NAPE+.25)*(1-ez(u,N6_NAPE+1.2,N6_NAPE+1.6));
    // pulsa el 3 del multiplexor y se queda con la mano ahí, helado
    const b=ez(u,N6_BTN-.55,N6_BTN-.05),press=u>N6_BTN-.05&&u<N6_BTN+.12?.008:0;let rh=vM(R,vC(muxBtn(2),[0,0,-1],.012-press),b);
    const J0=skJoints(p,VIGC);if(nk>0){const tgt=vC(J0.nt,J0.hf.F,-.085,J0.hf.R,.02);rh=vM(rh,tgt,nk);p.elb=[null,vC([0,0,0],J0.up.R,.6,J0.up.U,-.2,J0.up.F,-.2)]}
    p.hands=[p.hands[0],rh];p.hp=.14+.1*nk;
    // al ver la cámara 3: se queda rígido, tiembla, no se gira
    const fr=ez(u,N6_BTN+1.2,N6_BTN+2.2),tr=fr*(.006+.006*ez(u,N6_BEND0,N6_BEND1));p.pitch=-.06-.05*fr+tr*Math.sin(u*41);p.hr=tr*2*Math.sin(u*37+1);p.hunch=.08*fr;
    p.hy=-.05*ez(u,N6_BEND0+.8,N6_BEND1)+tr*Math.sin(u*29);return {J:skJoints(p,VIGC)}}
  return {J:skJoints(p,VIGC)}}
// ---------- la figura, esta noche: cruza desde la esquina, se queda detrás de la silla, se inclina hasta su oreja y mira a la cámara ----------
const GPATH6=mkPath([[-1.45,.7],[-1.0,1.1],[-.58,1.42]]);
const G6_STAND=[-.58,1.42];
function greyCtrl(n,u,G){if(n!==6)return null;const gh=G?G.J.head:[-.2,1.3,1.8];
  const faceYaw=(x,z)=>Math.atan2(gh[0]-x,gh[2]-z);
  if(u<N6_WALK1){const d=GPATH6.L*ez(u,N6_WALK0,N6_WALK1),Gt=gait(GPATH6,d,GREYC,{step:.56,py:.95});const p=greyPose(Gt.x,Gt.z,Gt.yaw,{hp:.1});p.feet=Gt.feet;p.py=Gt.py;
    const J0=skJoints(p,GREYC);p.hands=[0,1].map(j=>vC(J0.arms[j].sh,J0.up.U,-.66*GREYC.s,J0.up.R,(j?1:-1)*.04,J0.up.F,.03+.05*Math.sin(d*3+j*Math.PI)));return skJoints(p,GREYC)}
  const [x,z]=G6_STAND,y0=GPATH6.yaw(GPATH6.L),y1=faceYaw(x,z),k=ez(u,N6_WALK1,N6_WALK1+.8),yaw=lerpAng(y0,y1,k);
  let p=greyPose(x,z,yaw,{hp:.18,pitch:.08});p.feet=turnFeet(x,z,y0,y1,k,.09);
  // se inclina: el cuerpo se dobla hacia delante y la cabeza baja junto a su oreja izquierda
  const bk=ez(u,N6_BEND0,N6_BEND1);if(bk>0){p.pitch=lerp(.08,.62,bk);p.hunch=lerp(.12,.38,bk);p.hp=lerp(.18,-.15,bk);p.hr=lerp(.16,.32,bk);p.x=x+Math.sin(yaw)*.1*bk;p.z=z+Math.cos(yaw)*.1*bk;p.py=lerp(.95,.9,bk)*GREYC.s}
  let J=skJoints(p,GREYC);
  // mira a la cámara: la cabeza gira de golpe, sin mover el cuerpo
  if(u>N6_LOOK-.02){const toC=[CAM3.x-J.head[0],CAM3.y-J.head[1],CAM3.z-J.head[2]],want=Math.atan2(toC[0],toC[2]);let d=want-yaw;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
    const kk=u<N6_LOOK+.16?ease(seg01(u,N6_LOOK,N6_LOOK+.16))*1.08:1+.08*Math.exp(-(u-N6_LOOK-.16)*9)*Math.cos((u-N6_LOOK)*30);p.hy=d*kk;p.hp=lerp(p.hp,-.35,clamp(kk));p.hr=p.hr*.6;J=skJoints(p,GREYC)}
  // las manos: cuelgan muy por debajo de las rodillas; al inclinarse, una se apoya en el respaldo
  return J}
// ---------- el mundo del cuarto de control ----------
function officeWorld(n,u,o={}){const Q=[],QB=[],G=o.noFig?null:guardCtrl(n,u),F=o.noFig?null:greyCtrl(n,u,G),ms=monSrc(n,u);
  const env={lights:[],amb:.03,fall:.55,tint:[1.04,.98,.9],max:1.35};
  env.lights.push({x:LAMP.x+.12,y:1.05,z:LAMP.z-.18,i:.75,on:1});                      // el flexo
  env.lights.push({x:MONP.cx,y:MONP.y0+.2,z:MONP.z0-.25,i:ms.kind==='blue'?.22:.12,on:1});// el monitor
  env.lights.push({x:OX1-.2,y:2.2,z:2.55,i:.06,on:1});                                 // el piloto de emergencia de la puerta
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  for(let x=OX0;x<OX1-1e-6;x+=.4)for(let z=OZ0;z<OZ1-1e-6;z+=.4){const x2=Math.min(OX1,x+.4),z2=Math.min(OZ1,z+.4);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[150,142,128].map(v=>v*(.95+.08*hash(x*5+z*11))));quadW(QB,[[x,OH,z],[x2,OH,z],[x2,OH,z2],[x,OH,z2]],[184,184,178],{f:tileF(1,1,'rgba(0,0,0,.22)')})}
  const wl=[196,198,184],wd=[92,112,124];
  for(let x=OX0;x<OX1-1e-6;x+=.8){const x2=Math.min(OX1,x+.8);quadW(QB,[[x,OH,OZ1],[x2,OH,OZ1],[x2,1.0,OZ1],[x,1.0,OZ1]],wl);quadW(QB,[[x,1.0,OZ1],[x2,1.0,OZ1],[x2,0,OZ1],[x,0,OZ1]],wd)}
  for(let z=OZ0;z<OZ1-1e-6;z+=.8){const z2=Math.min(OZ1,z+.8);quadW(QB,[[OX0,OH,z],[OX0,OH,z2],[OX0,1.0,z2],[OX0,1.0,z]],wl.map(v=>v*.93));quadW(QB,[[OX0,1.0,z],[OX0,1.0,z2],[OX0,0,z2],[OX0,0,z]],wd.map(v=>v*.93));
    quadW(QB,[[OX1,OH,z2],[OX1,OH,z],[OX1,1.0,z],[OX1,1.0,z2]],wl.map(v=>v*.88));quadW(QB,[[OX1,1.0,z2],[OX1,1.0,z],[OX1,0,z],[OX1,0,z2]],wd.map(v=>v*.88))}
  quadW(QB,[[OX1-.005,2.05,2.95],[OX1-.005,2.05,2.1],[OX1-.005,0,2.1],[OX1-.005,0,2.95]],[120,104,84],{bias:.05});
  obox(QB,-.3,1.6,0,1.25,.3,OH-.07,OH-.005,[140,140,136],{bias:.02});
  // reloj, calendario y parte de rondas
  QB.push({p:[[.0,2.1,OZ1-.01],[.3,2.1,OZ1-.01],[.3,1.8,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.03,2.12,OZ1-.01],[.29,2.12,OZ1-.01],[.03,1.86,OZ1-.01],[.29,1.86,OZ1-.01]],200,200,x=>clockFace(x,NIGHT[n].s0+u),{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})});
  {const day=n===5?5:6;QB.push({p:[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[1.12,1.4,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.72,1.95,OZ1-.01],[1.12,1.95,OZ1-.01],[.72,1.4,OZ1-.01],[1.12,1.4,OZ1-.01]],200,280,x=>calTaller(x,200,280,day),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})})}
  QB.push({p:[[-1.2,1.75,OZ1-.01],[-.7,1.75,OZ1-.01],[-.7,1.25,OZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[-1.2,1.75,OZ1-.01],[-.75,1.75,OZ1-.01],[-1.2,1.15,OZ1-.01],[-.75,1.15,OZ1-.01]],180,240,x=>x.drawImage(roundsTex(n),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  // teléfono de pared
  cube(Q,S0,PHONE.x,PHONE.x+.07,PHONE.y-.13,PHONE.y+.13,PHONE.z-.09,PHONE.z+.09,[58,56,52]);lineItem(Q,[[PHONE.x+.1,PHONE.y+.1,PHONE.z],[PHONE.x+.1,PHONE.y-.1,PHONE.z]],[44,42,40],.045,{bias:.02});
  {const pts=[];for(let i=0;i<=24;i++){const k=i/24,b=vM([PHONE.x+.08,PHONE.y-.12,PHONE.z+.04],[PHONE.x+.1,PHONE.y-.11,PHONE.z],k);b[1]-=Math.sin(k*Math.PI)*.28;b[0]+=.012*Math.sin(k*60);b[2]+=.012*Math.cos(k*60);pts.push(b)}lineItem(Q,pts,[40,38,36],.009,{bias:.03})}
  // la mesa
  const wood=[150,112,76];
  cube(Q,S0,DK.x0,DK.x1,DK.h-.035,DK.h,DK.z0,DK.z1,wood);
  cube(Q,S0,DK.x0+.02,-.85,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.92));
  cube(Q,S0,DK.x1-.04,DK.x1,0,DK.h-.035,DK.z0+.02,DK.z1-.02,wood.map(v=>v*.9));
  cube(Q,S0,-.85,DK.x1-.04,.15,DK.h-.035,DK.z1-.05,DK.z1-.03,wood.map(v=>v*.7),{bias:-.12});
  // el monitor de tubo
  const M=MONP,mx0=M.cx-M.w/2,mx1=M.cx+M.w/2,my1=M.y0+M.h;
  cube(Q,S0,mx0,mx1,M.y0,my1,M.z0,M.z0+.12,[196,192,178]);cube(Q,S0,mx0+.07,mx1-.07,M.y0+.04,my1-.05,M.z0+.12,M.z0+.42,[180,176,162]);
  Q.push({p:[[mx0+.03,my1-.03,M.z0-.003],[mx1-.03,my1-.03,M.z0-.003],[mx1-.03,M.y0+.06,M.z0-.003],[mx0+.03,M.y0+.06,M.z0-.003]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
    const P4=[[mx0+.035,my1-.035,M.z0-.004],[mx1-.035,my1-.035,M.z0-.004],[mx0+.035,M.y0+.065,M.z0-.004],[mx1-.035,M.y0+.065,M.z0-.004]];
    texQuad(g,K,P4,480,360,x=>{x.fillStyle='#0b0d0c';x.fillRect(0,0,480,360);if(ms.kind!=='off')x.drawImage(o.monPrev?MON43P:MON43,0,0);
      const gl=x.createLinearGradient(0,0,480,360);gl.addColorStop(0,'rgba(255,255,255,.08)');gl.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,480,360)},{L:1,fk:0,fc:[0,0,0]});
    const c=K.P(M.cx,M.y0+.2,M.z0-.01);if(c)glowAt(g,c[0],c[1],K.F*.35/c[2],ms.kind==='blue'?[90,120,255]:[190,220,210],.22)}});
  Q.push({p:[[mx1-.05,M.y0+.03,M.z0-.01],[mx1-.04,M.y0+.03,M.z0-.01],[mx1-.05,M.y0+.04,M.z0-.01]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const p=K.P(mx1-.05,M.y0+.035,M.z0-.012);if(p)glowAt(g,p[0],p[1],K.F*.03/p[2],[90,255,120],.9)}});
  // el vídeo (con la ranura, el reloj y PLAY) y, encima, el multiplexor con los botones de cámara
  cube(Q,S0,VCR.x0,VCR.x1,DK.h,DK.h+VCR.h,VCR.z0,VCR.z1,[44,44,46],{front:(g,K,it)=>{const P4=[[VCR.x0+.01,DK.h+VCR.h-.008,VCR.z0-.001],[VCR.x1-.01,DK.h+VCR.h-.008,VCR.z0-.001],[VCR.x0+.01,DK.h+.008,VCR.z0-.001],[VCR.x1-.01,DK.h+.008,VCR.z0-.001]];
    texQuad(g,K,P4,420,80,x=>{x.fillStyle='#262628';x.fillRect(0,0,420,80);x.fillStyle='#0c0c0e';x.fillRect(40,22,190,26);x.fillStyle='#3a3a3c';x.fillRect(44,26,182,18);
      x.fillStyle='#0a1a10';x.fillRect(248,16,110,34);x.fillStyle='#5dff8a';x.font='bold 26px monospace';x.fillText(hmsStr(NIGHT[n].s0+u).slice(0,5),254,42);
      const pl=monSrc(n,u).kind==='tape';x.fillStyle=pl?'#5dff8a':'#2a4a30';x.font='bold 14px monospace';x.fillText(pl?'▶ PLAY':'',254,64);x.fillStyle='#ff3030';x.beginPath();x.arc(370,34,5,0,7);x.fill();
      x.fillStyle='#555';[0,1,2,3].forEach(i=>x.fillRect(250+i*34,66,26,8));x.fillStyle='#8a8a8a';x.font='11px Inter';x.fillText('TIME LAPSE  24H',44,66)},{L:1,fk:0,fc:[0,0,0]})}});
  cube(Q,S0,MUX.x0,MUX.x1,DK.h+VCR.h,DK.h+VCR.h+MUX.h,MUX.z0,MUX.z1,[176,176,170],{front:(g,K,it)=>{const sel=monSrc(n,u).kind==='cam3'?2:0,P4=[[MUX.x0+.01,DK.h+VCR.h+MUX.h-.006,MUX.z0-.001],[MUX.x1-.01,DK.h+VCR.h+MUX.h-.006,MUX.z0-.001],[MUX.x0+.01,DK.h+VCR.h+.006,MUX.z0-.001],[MUX.x1-.01,DK.h+VCR.h+.006,MUX.z0-.001]];
    texQuad(g,K,P4,340,60,x=>{x.fillStyle='#b0b0aa';x.fillRect(0,0,340,60);for(let i=0;i<4;i++){x.fillStyle='#303032';x.fillRect(30+i*72,18,48,30);x.fillStyle='#ddd';x.font='bold 18px Inter';x.textAlign='center';x.fillText(String(i+1),54+i*72,39);
      x.fillStyle=(n===6&&i===sel)?'#ff5030':'#402018';x.beginPath();x.arc(54+i*72,10,4,0,7);x.fill()}},{L:clamp(it.L*1.2,0,1.1),fk:0,fc:[0,0,0]})}});
  // la pila de cintas con sus etiquetas (la de arriba, la del 02-03, la coge y la mete en el vídeo)
  {const tp=G&&G.tape,labels=['05-03','03-03','02-03'];for(let i=0;i<3;i++){if(i===2&&n===5&&tp&&tp.at!=='stack')continue;const y=DK.h+i*.025;tapeBox(Q,TAPES.x,y,TAPES.z,0,labels[i])}
    if(n===5&&tp&&tp.at==='hand'){const h=G.J.arms[0].ht;tapeBox(Q,h[0],h[1]-.012,h[2]+.02,0,'02-03')}
    if(n===5&&tp&&tp.at==='in'&&tp.k<1){const z=lerp(tapeSlot[2]-.04,tapeSlot[2]+.1,tp.k);tapeBox(Q,tapeSlot[0],tapeSlot[1]-.012,z,0,'02-03',{clipZ:VCR.z0})}}
  // el flexo
  {const b=[LAMP.x,DK.h,LAMP.z];cube(Q,S0,b[0]-.07,b[0]+.07,DK.h,DK.h+.02,b[2]-.07,b[2]+.07,[40,40,42]);lineItem(Q,[[b[0],DK.h+.02,b[2]],[b[0]+.02,1.12,b[2]-.05],[b[0]+.12,1.12,b[2]-.18]],[40,40,42],.014,{bias:.02});
    obox(Q,b[0]+.12,b[2]-.2,0,.12,.1,1.04,1.11,[40,40,42],{bias:.03});Q.push({p:[[b[0]+.1,1.03,b[2]-.2],[b[0]+.14,1.03,b[2]-.2],[b[0]+.12,1.03,b[2]-.16]],c:[0,0,0],a:0,bias:.12,f:(g,K)=>{const p=K.P(b[0]+.12,1.03,b[2]-.2);if(p){glowAt(g,p[0],p[1],K.F*.3/p[2],[255,220,160],.45);glowAt(g,p[0],p[1],K.F*.05/p[2],[255,250,235],.9)}}})}
  // libro de registro y la taza
  quadW(Q,[[.25,DK.h+.004,2.62],[.5,DK.h+.004,2.62],[.5,DK.h+.004,2.86],[.25,DK.h+.004,2.86]],[226,222,206],{bias:.03});cube(Q,S0,.44,.5,DK.h,DK.h+.1,2.92,3.0,[230,230,226]);
  // la silla
  const cs={x:CHAIR.x,z:CHAIR.z,yaw:0},cf=[Math.sin(cs.yaw),0,Math.cos(cs.yaw)],cr=[Math.cos(cs.yaw),0,-Math.sin(cs.yaw)],CP=(r,y,f)=>[cs.x+cr[0]*r+cf[0]*f,y,cs.z+cr[2]*r+cf[2]*f];
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3,e=[cs.x+Math.sin(a)*.3,.06,cs.z+Math.cos(a)*.3];lineItem(Q,[[cs.x,.08,cs.z],e],[34,34,36],.03);obox(Q,e[0],e[2],a,.05,.03,0,.05,[20,20,22])}
  lineItem(Q,[[cs.x,.08,cs.z],[cs.x,.42,cs.z]],[60,60,64],.04);obox(Q,cs.x,cs.z,cs.yaw,.46,.46,.42,.49,[52,58,70]);
  const bk=[CP(-.21,.55,-.24),CP(.21,.55,-.24),CP(.21,.95,-.27),CP(-.21,.95,-.27)];quadW(Q,bk,[48,54,66]);quadW(Q,[bk[1],bk[0],bk[3],bk[2]],[40,46,56]);lineItem(Q,[CP(0,.44,-.2),CP(0,.6,-.25)],[30,30,32],.03);
  if(G)Q.push(figItem(G.J,VIGC,{lit:o.lit,hl:[0,-.3]}));
  if(F)Q.push(greyItem(F,o.lit,u,{bias:-.05}));
  return {QB,Q,env,G,F}}
function tapeBox(Q,x,y,z,yaw,label,o={}){const w=.19,d=.105,h=.025;let z1=z+d/2;if(o.clipZ!=null&&z-d/2>o.clipZ)return;
  cube(Q,S0,x-w/2,x+w/2,y,y+h,z-d/2,Math.min(z1,o.clipZ!=null?Math.max(o.clipZ,z-d/2+.001):z1),[26,26,28],{bias:.02,front:(g,K,it)=>{texQuad(g,K,[[x-w/2+.01,y+h-.003,z-d/2-.001],[x+w/2-.01,y+h-.003,z-d/2-.001],[x-w/2+.01,y+.003,z-d/2-.001],[x+w/2-.01,y+.003,z-d/2-.001]],190,26,c=>{c.fillStyle='#1a1a1c';c.fillRect(0,0,190,26);c.fillStyle='#efeee6';c.fillRect(40,3,110,20);c.fillStyle='#202060';c.font='bold 16px Inter';c.textAlign='center';c.fillText(label,95,19)},{L:clamp(it.L*1.25,0,1.1),fk:0,fc:[0,0,0]})}})}
function roundsTex(n){return txc('rounds'+n,180,240,(x,w,h)=>{x.fillStyle='#ecebe2';x.fillRect(0,0,w,h);x.fillStyle='#222';x.font='bold 15px Inter';x.fillText('PARTE DE RONDAS',12,24);x.font='11px Inter';x.fillText('MARZO 1998',12,40);
  const rows=['02/03  01:40  SIN NOVEDAD','03/03  02:15  SIN NOVEDAD','04/03  02:30  SIN NOVEDAD','05/03  03:12  EXTRACTOR','           APAGADO'];rows.forEach((r,i)=>{if(n===5&&i>=3)return;x.fillStyle='rgba(30,30,80,.85)';x.font='italic 11px Inter';x.fillText(r,12,64+i*18)});
  for(let i=0;i<6;i++){x.fillStyle='rgba(30,30,30,.25)';x.fillRect(12,160+i*13,150,1)}})}
// ---------- lo que se ve en el monitor ----------
const [MONF,monf]=OFF(W,H),[MON43,mon43]=OFF(480,360),[MON43P,mon43p]=OFF(480,360),[RCM,rcm]=OFF(W,H);
function monFeed(t,n,u){const ms=monSrc(n,u);mon43p.drawImage(MON43,0,0);
  if(ms.kind==='blue'){mon43.fillStyle='#1428b8';mon43.fillRect(0,0,480,360);mon43.fillStyle='#e8ecff';mon43.font='bold 26px monospace';mon43.fillText('VÍDEO',22,40);if(u>C5_IN)mon43.fillText('▶',22,76);return}
  if(ms.kind==='tape'||ms.kind==='cam1'){const nn=ms.kind==='tape'?ms.n:6,uu=ms.kind==='tape'?ms.u:u-0;const {K}=tallerFrame(rcm,nn,uu,CAM1,{});cctv(monf,RCM,t,{soft:1.4});mon43.drawImage(MONF,0,H/2-405,W,810,0,0,480,360);
    if(ms.kind==='tape')vhsSmall(mon43,t);
    mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.textAlign='left';mon43.fillText('CAM 1',16,30);mon43.textAlign='right';mon43.fillText(NIGHT[nn].date+' '+hmsStr(NIGHT[nn].s0+uu),464,30);mon43.textAlign='left';
    if(ms.kind==='tape'){mon43.fillStyle='rgba(200,225,255,.95)';mon43.fillText('▶ PLAY',16,60)}return}
  if(ms.kind==='cam3'){const {K}=officeFrame(rcm,t,n,u,CAM3,{monPrev:1});cctv(monf,RCM,t,{soft:1.2,br:1.25});mon43.drawImage(MONF,0,470,900,675,0,0,480,360);
    // al cambiar de cámara, la imagen rueda un momento
    const k=u-N6_BTN;if(k<.35){const off=(1-k/.35)*360;mon43.drawImage(MON43,0,0,480,360,0,off-360,480,360);mon43.fillStyle='#000';mon43.fillRect(0,off-8,480,14)}
    mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.textAlign='left';mon43.fillText('CAM 3',16,30);mon43.textAlign='right';mon43.fillText(NIGHT[n].date+' '+hmsStr(NIGHT[n].s0+u),464,30);mon43.textAlign='left'}}
function vhsSmall(x,t){const fi=Math.floor(t*30);for(let i=0;i<3;i++){const y=(hash(fi*.37+i*3.1)*360)|0;x.drawImage(x.canvas,0,y,480,6,(hash(fi+i)-.5)*8,y,480,6)}x.globalAlpha=.5;x.drawImage(NZ10[fi%4],0,0,270,20,0,330,480,30);x.globalAlpha=1}
function officeFrame(g,t,n,u,cam,o={}){const K=cam3(cam);if(!o.monPrev&&monSrc(n,u).kind!=='off')monFeed(t,n,u);const M=officeWorld(n,u,o);
  g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
const [RC3,rc3]=OFF(W,H);
function cam3Shot(g,t,n,u,o={}){const z=o.zoom||1;const {K}=officeFrame(rc3,t,n,u,CAM3,{});const src=digiZoom(RC3,K,o.at||[-.3,.9,2.2],z);cctv(g,src,t,{soft:.7,tint:'rgb(232,228,214)'});
  SHOT={kind:'cctv',cam:3,place:'CONTROL',date:NIGHT[n].date,sec:NIGHT[n].s0+u,zoom:z}}
// ================== INSERTOS: el artículo de 1998 y la recreación de la onda de 19 Hz ==================
const [PH10,ph10]=OFF(W,H);
const pr10=(i,s=0)=>hash(i*12.9898+s*78.233);
function paperBase(x,w,h,seed,tone=[236,232,218]){x.fillStyle=rgbm(tone,1);x.fillRect(0,0,w,h);
  for(let i=0;i<2600;i++){x.fillStyle=`rgba(0,0,0,${.02+.05*pr10(i,seed)})`;x.fillRect(pr10(i,seed+1)*w,pr10(i,seed+2)*h,1+pr10(i,seed+3)*2,1)}
  const g=x.createRadialGradient(w*.5,h*.45,w*.2,w*.5,h*.5,w*.9);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(60,40,10,.18)');x.fillStyle=g;x.fillRect(0,0,w,h)}
function textLines(x,X,Y,w,n,lh,seed,col='rgba(40,40,40,.55)'){for(let i=0;i<n;i++){const ww=i%9===8?w*(.3+.4*pr10(i,seed)):w*(.92+.08*pr10(i,seed));x.fillStyle=col;let cx=X;while(cx<X+ww){const wl=10+pr10(cx*.1+i,seed)*34;x.fillRect(cx,Y+i*lh,Math.min(wl,X+ww-cx),lh*.42);cx+=wl+7}}}
// la página del artículo (fotocopia sobre la mesa)
function articleTex(){return txc('article',1300,1840,(x,w,h)=>{paperBase(x,w,h,3);
  x.fillStyle='#1b1b1b';x.textAlign='center';x.font='600 30px EBG';x.fillText('JOURNAL OF THE SOCIETY FOR PSYCHICAL RESEARCH',w/2,120);
  x.font='italic 26px EBG';x.fillText('Vol. 62, No. 851 · April 1998',w/2,162);x.fillRect(120,190,w-240,3);
  x.font='700 78px EBG';x.fillText('THE GHOST IN THE MACHINE',w/2,300);
  x.font='500 34px EBG';x.fillText('by VIC TANDY and TONY R. LAWRENCE',w/2,370);
  textLines(x,130,440,w-260,6,34,5,'rgba(30,30,30,.5)');
  textLines(x,110,700,520,22,31,7);textLines(x,w-630,700,520,9,31,9);
  // figura 1: el laboratorio visto desde arriba, el extractor en una pared y la onda estacionaria con el máximo en el centro (donde estaba su mesa)
  const fx=w-640,fy=1000,fw=540,fh=420;x.strokeStyle='#222';x.lineWidth=3;x.strokeRect(fx,fy,fw,fh);
  x.fillStyle='#ddd8c8';x.fillRect(fx+fw-30,fy+150,26,120);x.strokeRect(fx+fw-30,fy+150,26,120);x.font='18px Inter';x.textAlign='center';x.fillStyle='#222';x.fillText('extractor',fx+fw-60,fy+140);
  x.strokeStyle='#333';x.lineWidth=2.5;x.beginPath();for(let i=0;i<=200;i++){const k=i/200,X=fx+20+k*(fw-60),A=Math.sin(Math.PI*k)*120;x.lineTo(X,fy+fh/2-A)}x.stroke();
  x.beginPath();for(let i=0;i<=200;i++){const k=i/200,X=fx+20+k*(fw-60),A=Math.sin(Math.PI*k)*120;x.lineTo(X,fy+fh/2+A)}x.stroke();
  x.fillStyle='#b9a77e';x.fillRect(fx+fw/2-50,fy+fh/2-28,100,56);x.strokeRect(fx+fw/2-50,fy+fh/2-28,100,56);x.fillStyle='#222';x.fillText('mesa',fx+fw/2,fy+fh/2+6);
  x.font='italic 22px EBG';x.textAlign='left';x.fillText('Fig. 1. Onda estacionaria en el laboratorio.',fx,fy+fh+34);
  textLines(x,110,1400,w-220,12,31,11);x.font='22px EBG';x.textAlign='center';x.fillStyle='#333';x.fillText('360',w/2,h-50)})}
function photoGrade(g,t,flashAt){const k=t-flashAt;if(k>=0&&k<.25){g.fillStyle=`rgba(255,255,255,${.85*(1-k/.25)})`;g.fillRect(0,0,W,H)}
  const vg=g.createRadialGradient(W*.5,H*.45,H*.15,W*.5,H*.5,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.62)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
function articleShot(g,t){const k=t-LT(1),T=articleTex();g.fillStyle='#16110c';g.fillRect(0,0,W,H);
  // la mesa: madera oscura con la luz del flexo
  const lg=g.createRadialGradient(W*.55,H*.4,50,W*.55,H*.45,H*.8);lg.addColorStop(0,'rgba(120,86,50,.9)');lg.addColorStop(1,'rgba(20,14,8,1)');g.fillStyle=lg;g.fillRect(0,0,W,H);
  // encuadre: arriba (la cabecera, "1998") → abajo a la derecha (la figura)
  const m=ez(k,2.6,6.0),sc=lerp(.82,1.3,m)+.03*k/7,cx=lerp(650,930,m),cy=lerp(560,1180,m);
  g.save();g.translate(W/2,H*.5);g.rotate(-.035);g.scale(sc,sc);g.translate(-cx,-cy);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.drawImage(T,0,0);g.shadowBlur=0;
  // a boli rojo: círculo en "1998", subrayado de los autores, "≈ 19 Hz" junto a la figura
  g.strokeStyle='rgba(190,20,20,.85)';g.lineWidth=5;g.lineCap='round';
  const c1=clamp((k-.25)/.8);if(c1>0){g.beginPath();g.ellipse(818,153,98,30,-.04,-.4,-.4+c1*Math.PI*2.1);g.stroke()}
  const c2=clamp((k-1.85)/.7);if(c2>0){g.beginPath();g.moveTo(400,384);g.lineTo(400+520*c2,386+4*c2);g.stroke()}
  const c3=clamp((k-3.6)/.9);if(c3>0){g.font='italic 700 50px EBG';g.fillStyle='rgba(190,20,20,.9)';g.save();g.beginPath();g.rect(680,1010,300*c3,80);g.clip();g.fillText('≈ 19 Hz',690,1062);g.restore();
    if(c3>.6){const a=(c3-.6)/.4;g.beginPath();g.moveTo(880,1050);g.lineTo(lerp(880,915,a),lerp(1050,1084,a));g.stroke()}}
  g.restore();photoGrade(g,t,LT(1));cctvPostLite(g,t);SHOT={kind:'photo',label:'ARCHIVO',sub:'J. SOC. PSYCH. RES. · 1998'}}
function cctvPostLite(g,t){const fi=Math.floor(t*25);g.save();g.globalAlpha=.1;g.globalCompositeOperation='overlay';g.drawImage(NZ10[fi%4],0,0,230,420,0,0,W,H);g.restore()}
// ---------- la recreación: osciloscopio (19 Hz), el oído no llega, el ojo resuena, la figura en el rabillo ----------
function sevenSeg(x,str,X,Y,s,on='#ff3a22',off='rgba(80,12,8,.5)'){const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};let cx=X;
  for(const ch of str){if(ch==='.'||ch===','){x.fillStyle=on;x.beginPath();x.arc(cx-s*.12,Y+s*1.9,s*.12,0,7);x.fill();continue}
    const segs=SEG[ch]||'';const P={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[0,2,1,2],e:[0,1,0,2],f:[0,0,0,1],g:[0,1,1,1]};
    for(const k in P){const [a,b,c,d]=P[k];x.strokeStyle=segs.includes(k)?on:off;x.lineWidth=s*.2;x.lineCap='round';x.beginPath();x.moveTo(cx+a*s,Y+b*s);x.lineTo(cx+c*s,Y+d*s);x.stroke()}cx+=s*1.6}}
function scopeShot(g,t){const k=t-LT(2);g.fillStyle='#0b0b0b';g.fillRect(0,0,W,H);
  if(k<3.75){// el osciloscopio: rejilla verde, la traza, y el frecuencímetro
    const X0=120,Y0=700,SW=840,SH=540;g.fillStyle='#2a2b2c';rr(g,X0-60,Y0-60,SW+120,SH+280,30);g.fill();g.fillStyle='#050a06';g.fillRect(X0,Y0,SW,SH);
    g.strokeStyle='rgba(80,200,120,.22)';g.lineWidth=2;for(let i=0;i<=10;i++){g.beginPath();g.moveTo(X0+i*SW/10,Y0);g.lineTo(X0+i*SW/10,Y0+SH);g.stroke()}for(let j=0;j<=8;j++){g.beginPath();g.moveTo(X0,Y0+j*SH/8);g.lineTo(X0+SW,Y0+j*SH/8);g.stroke()}
    // 5 ms/div → 50 ms en pantalla: ~0,95 ciclos a 19 Hz; la traza tiembla un poco
    g.save();g.shadowColor='rgba(120,255,160,.9)';g.shadowBlur=18;g.strokeStyle='rgba(170,255,190,.95)';g.lineWidth=5;g.beginPath();
    for(let i=0;i<=420;i++){const tt=i/420*.05*2,y=Y0+SH/2-Math.sin(2*Math.PI*18.98*tt+k*.4)*SH*.32*(1+.02*Math.sin(i*.9+k*30));if(i)g.lineTo(X0+i/420*SW,y);else g.moveTo(X0,y)}g.stroke();g.restore();
    g.fillStyle='rgba(150,240,170,.9)';g.font='34px VT';g.fillText('CH1  0.5 V/div',X0+16,Y0+40);g.fillText('10 ms/div',X0+SW-180,Y0+40);
    // frecuencímetro de LEDs: 18.98 Hz (cuenta hasta fijarse cuando dice "diecinueve hercios")
    const fix=ez(k,1.3,2.1),val=fix<1?(10+8.98*fix+(1-fix)*hash(Math.floor(k*12))*3).toFixed(2):'18.98';
    g.fillStyle='#120606';g.fillRect(X0+130,Y0+SH+30,SW-260,170);sevenSeg(g,val,X0+190,Y0+SH+60,50);g.fillStyle='#ff6a50';g.font='bold 50px Inter';g.fillText('Hz',X0+SW-230,Y0+SH+165);
    // "no se oye": la escala del oído humano empieza en 20 Hz
    const a=ez(k,2.75,3.1);if(a>0){g.save();g.globalAlpha=a;const yy=Y0+SH-150;g.fillStyle='rgba(8,8,8,.86)';g.fillRect(X0+10,yy-80,SW-20,170);g.strokeStyle='#ddd';g.lineWidth=4;g.beginPath();g.moveTo(X0+250,yy+10);g.lineTo(X0+SW-40,yy+10);g.stroke();
      g.fillStyle='#ddd';g.font='34px VT';g.fillText('20 Hz',X0+215,yy+60);g.fillText('20.000 Hz',X0+SW-190,yy+60);g.font='38px VT';g.fillText('LO QUE OYE EL OÍDO',X0+330,yy-25);
      g.fillStyle='#ff4a3a';g.beginPath();g.arc(X0+110,yy+10,14,0,7);g.fill();g.font='40px VT';g.fillText('19 Hz',X0+62,yy-30);g.restore()}
    SHOT={kind:'scope',label:'RECREACIÓN',sub:'EXTRACTOR · 18,98 Hz'};}
  else{// el ojo: corte de perfil, vibrando · después, el campo de visión con la figura gris en el borde
    const kk=k-3.75,x=ph10;paperBase(x,W,H,21,[226,222,206]);x.textAlign='center';
    if(kk<1.5){const cx=560,cy=990,R=230,vib=Math.sin(t*19*Math.PI*2)*7*ez(kk,.15,.5);
      x.save();x.translate(vib,0);x.strokeStyle='#2a2a2a';x.lineWidth=6;x.fillStyle='rgba(180,200,220,.25)';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.stroke();
      x.beginPath();x.arc(cx-R-30,cy,90,-.95,.95);x.stroke();x.fillStyle='rgba(120,140,170,.5)';x.beginPath();x.ellipse(cx-R+60,cy,40,95,0,0,7);x.fill();x.stroke();
      x.strokeStyle='#8a3a2a';x.lineWidth=10;x.beginPath();x.arc(cx,cy,R-14,-2.3,2.3,false);x.stroke();
      x.fillStyle='#d8c080';x.strokeStyle='#2a2a2a';x.lineWidth=5;x.beginPath();x.moveTo(cx+R-12,cy-40);x.lineTo(cx+R+170,cy-55);x.lineTo(cx+R+170,cy+55);x.lineTo(cx+R-12,cy+40);x.closePath();x.fill();x.stroke();x.restore();
      x.fillStyle='#1a1a1a';x.font='600 44px EBG';x.fillText('GLOBO OCULAR',cx,cy-R-50);x.font='italic 38px EBG';x.fillText('resonancia ≈ 18 Hz',cx,cy+R+75);
      x.font='italic 26px EBG';x.fillStyle='#333';x.fillText('córnea',cx-R-70,cy-120);x.fillText('cristalino',cx-R+60,cy+150);x.fillText('retina',cx+R-20,cy-R+10);x.fillText('nervio óptico',cx+R+90,cy+100);
      x.strokeStyle='#b01a1a';x.lineWidth=6;[-1,1].forEach(s=>{const ax=cx+s*(R+40),ay=cy-R-10;x.beginPath();x.moveTo(ax-30,ay);x.lineTo(ax+30,ay);x.moveTo(ax-30,ay);x.lineTo(ax-14,ay-12);x.moveTo(ax-30,ay);x.lineTo(ax-14,ay+12);x.moveTo(ax+30,ay);x.lineTo(ax+14,ay-12);x.moveTo(ax+30,ay);x.lineTo(ax+14,ay+12);x.stroke()})}
    else{// campo de visión visto desde arriba: el centro nítido y, en el borde, la figura gris
      const vx=540,vy=1390,R=640;x.fillStyle='rgba(60,60,60,.12)';x.beginPath();x.moveTo(vx,vy);x.arc(vx,vy,R,-Math.PI/2-1.2,-Math.PI/2+1.2);x.closePath();x.fill();
      x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(vx,vy);x.arc(vx,vy,R,-Math.PI/2-.28,-Math.PI/2+.28);x.closePath();x.fill();x.strokeStyle='#444';x.lineWidth=3;x.stroke();
      x.fillStyle='#1a1a1a';x.font='italic 34px EBG';x.fillText('visión central',vx,vy-R+120);x.fillText('rabillo del ojo',vx-300,vy-120);x.beginPath();x.arc(vx,vy+18,26,0,7);x.fill();
      x.font='600 40px EBG';x.fillText('LO QUE SE VE',vx,720);
      const fg=ez(kk,1.75,2.3);if(fg>0){x.save();x.globalAlpha=fg*.9;x.filter='blur(5px)';x.fillStyle='#5d5d60';const sx=vx-380,sy=vy-330;x.beginPath();x.ellipse(sx,sy-130,22,30,0,0,7);x.fill();rr(x,sx-26,sy-98,52,130,18);x.fill();x.fillRect(sx-19,sy+24,15,100);x.fillRect(sx+4,sy+24,15,100);x.fillRect(sx-40,sy-90,12,120);x.fillRect(sx+28,sy-90,12,120);x.restore()}}
    g.drawImage(PH10,0,0);photoGrade(g,t,LT(2)+(kk<1.5?3.75:5.25));cctvPostLite(g,t);SHOT={kind:'scope',label:'RECREACIÓN',sub:'EL OJO RESUENA A ≈ 18 Hz'}}}
// ================== PLANOS ==================
const HEADG=[.9,1.62,5.15],HEADF=[FIG3[0],2.0,FIG3[1]];
const hookU=t=>HOOK_U0+(t-LT(0));
// las cintas: la figura en todas, cada noche más cerca (los objetivos del zoom son las cabezas de verdad)
const headAt=(n,u,who)=>{const G=guardTaller(n,u);if(who==='g')return G?G.J.head:HEADG;const F=greyTaller(n,u,G);return F?F.head:HEADF};
const MT1=WT(10,1.62);
function montage(g,t){if(t<MT1){const u=N2_TURN+.5+(t-LT(10));cam1Shot(g,t,2,u,{zoom:lerp(1.5,1.9,ez(t,LT(10),MT1)),at:vM(headAt(2,u,'f'),[.65,1.4,5.0],.25),tape:1,vcr:'PLAY'});return}
  const u=-1.1+(t-MT1),hg=headAt(3,u,'g'),hf=headAt(3,u,'f'),k=ez(t,WT(10,2.6),LE(10));cam1Shot(g,t,3,u,{zoom:lerp(1.25,2.3,k),at:vM(vM(hg,hf,.5),hf,.3*k),tape:1,vcr:'PLAY'})}
const SC={
  hook:(g,t)=>{const u=hookU(t),hg=headAt(3,u,'g'),hf=headAt(3,u,'f');cam1Shot(g,t,3,u,{zoom:lerp(1,2.15,ez(t,LT(0)+.9,LT(0)+5.3)),at:vM(vM(hg,hf,.5),hf,ez(t,LT(0)+3.8,LT(0)+5.6)*.4)})},
  tandy:(g,t)=>articleShot(g,t),
  hz:(g,t)=>scopeShot(g,t),
  job:(g,t)=>cam1Shot(g,t,1,nU(1,t),{zoom:lerp(1,1.3,ez(t,WT(3,3.7),WT(3,5.4))),at:[FAN.x-.4,FAN.y-.5,FAN.z-.4]}),
  dread:(g,t)=>cam1Shot(g,t,2,nU(2,t)),
  turn:(g,t)=>cam1Shot(g,t,2,nU(2,t)),
  vise:(g,t)=>cam1Shot(g,t,3,nU(3,t),{zoom:lerp(1,2.6,ez(t,WT(6,.5),WT(6,2.7))),at:[BLADE.x,BLADE.y0+.15,BLADE.z]}),
  off:(g,t)=>{const z=t<WT(7,1.1)?lerp(2.6,1.5,ez(t,LT(7)-.3,WT(7,.3))):t<WT(7,2.6)?lerp(1.5,2.6,ez(t,WT(7,1.1),WT(7,1.8))):lerp(2.6,1.0,ez(t,WT(7,2.75),WT(7,3.9)));
    const at=t<WT(7,1.1)?vM([BLADE.x,BLADE.y0+.15,BLADE.z],[ISO.x+.3,1.3,5.6],ez(t,LT(7)-.3,WT(7,.3))):[BLADE.x,BLADE.y0+.15,BLADE.z];cam1Shot(g,t,3,nU(3,t),{zoom:z,at})},
  tapes:(g,t)=>cam3Shot(g,t,5,nU(5,t),{zoom:lerp(1,1.5,ez(t,WT(8,2.0),LE(8))),at:[MONP.cx,MONP.y0+.2,MONP.z0]}),
  noeyes:(g,t)=>{const u=2.4+(t-LT(9));cam1Shot(g,t,1,u,{zoom:lerp(1,2.3,ez(t,WT(9,.9),WT(9,2.1))),at:vM([.8,1.4,4.6],headAt(1,u,'f'),ez(t,WT(9,.9),WT(9,2.1))),tape:1,vcr:'PLAY'})},
  closer:(g,t)=>montage(g,t),
  letme:(g,t)=>{const u=-1.1+(LE(10)-MT1),hg=headAt(3,u,'g'),hf=headAt(3,u,'f');cam1Shot(g,t,3,u,{zoom:lerp(2.3,2.75,ez(t,WT(11,1.9),WT(11,2.9))),at:vM(vM(hg,hf,.5),hf,.3+.5*ez(t,WT(11,1.9),WT(11,2.9))),tape:1,vcr:'PAUSA'})},
  tonight:(g,t)=>cam1Shot(g,t,6,nU(6,t),{zoom:lerp(1,1.35,ez(t,WT(12,.3),WT(12,1.6)))*(1-0)+0,at:[.6,1.6,TZ1-.3]}),
  cold:(g,t)=>cam3Shot(g,t,6,nU(6,t)),
  chair:(g,t)=>cam3Shot(g,t,6,nU(6,t),{zoom:lerp(1,3.2,ez(t,WT(14,.9),WT(14,2.7))),at:[MONP.cx,MONP.y0+.21,MONP.z0]}),
  end:(g,t)=>{const u=nU(6,t);if(u>=N6_LOST){lostSignal(g,t,3);return}
    let z=lerp(3.2,1.0,ez(t,LT(15),LT(15)+.55)),at=[MONP.cx,MONP.y0+.2,MONP.z0];if(u>=N6_LOOK){const F=greyCtrl(6,u,guardCtrl(6,u));z=2.35;at=F.head}
    cam3Shot(g,t,6,u,{zoom:z,at});
    // al mirar a la cámara, la imagen tiembla (19 Hz, como si el infrasonido volviera)
    if(u>N6_LOOK){const a=ez(u,N6_LOOK,N6_LOOK+1.2)*9,dy=Math.sin(t*19*Math.PI*2)*a,dx=Math.cos(t*19*Math.PI*2*1.3)*a*.4;g.drawImage(g.canvas,dx,dy)}}};
window.COVER_AT=LT(0)+5.1;
window.DATE=()=>'';
const CAMCUTS=[1,2,3,4,6,8,9,10,12,13].map(LT);
const CUTS=[MT1,LT(11),LT(2)+3.75,LT(2)+5.25,LT(13)+N6_LOOK,LT(13)+N6_LOST,...CAMCUTS];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach((c,i)=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*(i<6?.6:.45))});return a};
window.TEXT_OFF=WT(15,2.2);   // la cosa termina de inclinarse y mira a cámara sin texto encima
// ================== SONIDO (cada efecto anclado a lo que se ve) ==================
// NEV: sucesos de cada noche en su tiempo (u). Cada noche se oye en los planos que la enseñan en directo
// (las cintas de CCTV no graban sonido: en las cintas solo suena el vídeo).
const NEV={1:[],2:[],3:[],5:[],6:[]};const nev=(n,u,ty,o={})=>NEV[n].push([u,ty,o]);
function stepsAlong(t0,t1,dfn,L,fn){let n0=Math.floor(Math.max(0,dfn(t0))/L+1e-6),last=-9,d1=Math.max(0,dfn(t1));
  for(let t=t0+.005;t<=t1;t+=.005){const n=Math.floor(Math.max(0,dfn(t))/L+1e-6);if(n!==n0){fn(t);last=t}n0=n}
  if(d1>.05){let te=t1;for(let t=t0;t<=t1;t+=.005)if(Math.max(0,dfn(t))>=d1-.01){te=t;break}if(te-last>.25)fn(te)}}
const turnAt=(n,u0,dur,yA,yB,o={})=>{const ns=turnSteps(yA,yB);for(let s=0;s<ns;s++)nev(n,u0+dur*(s+1)/ns-.03,'step',Object.assign({surf:'boot',gain:.45},o))};
const T_LOOK=LT(13)+N6_LOOK,T_LOST=LT(13)+N6_LOST,T_OFF3=LT(6)+N3_OFF;
LINES[15].fx='';                                           // el golpe va cuando gira la cabeza, no al empezar la frase
const PAN_DOOR=.55,PAN_FAN=.2,PAN_VISE=-.1,PAN_ISO=-.35;
// ---- noche 1 · 02-03: entra por la puerta metálica; la puerta se cierra sola con el muelle ----
nev(1,N1_DOOR,'pushbar',{gain:.6,pan:PAN_DOOR});nev(1,N1_DOOR+.04,'hinge',{dur:.5,gain:.14,pan:PAN_DOOR});
stepsAlong(V1_T0,V1_T1,u=>(u-V1_T0)*V1_SPD,.62*VIGC.s,u=>nev(1,u,'step',{surf:'boot',gain:.75}));
nev(1,V1_T0+.35,'keys');nev(1,V1_T0+1.3,'keys');
turnAt(1,V1_T1,.75,P1.yaw(P1.L),Math.atan2(FAN.x-2.3,FAN.z-3.72));
nev(1,T_DLATCH,'doorclose',{dur:1.5,gain:.62,pan:PAN_DOOR});
nev(1,N1_FAN-.45,'cloth',{});
// ---- noche 2 · 03-03: la ronda, el frío en la nuca, se gira con la linterna ----
stepsAlong(0,V2_T1,u=>V2_D0+u*V2_SPD,.62*VIGC.s,u=>nev(2,u,'step',{surf:'boot',gain:.72}));
nev(2,.3,'keys');nev(2,1.45,'keys');
turnAt(2,V2_T1,.55,P2.yaw(P2.L),0);
nev(2,N2_NAPE-.05,'cloth');nev(2,N2_LOOK,'cloth');
turnAt(2,N2_TURN,1.55,0,3.38,{gain:.5});nev(2,N2_TURN+.1,'cloth');nev(2,N2_TURN+.3,'keys');
turnAt(2,N2_BACK,1.15,3.38,.15,{gain:.45});
snd(LT(4)+6.82,'flutter19',{end:LT(4)+8.37,rise:.45,fall:.7,gain:.32,cut:LE(5)});   // el haz pasa por encima de la figura
// ---- noche 3 · 05-03: la hoja tiembla; va al seccionador y lo apaga ----
stepsAlong(N3_WALK,V3_T1,u=>P3.L*ez(u,N3_WALK,V3_T1),.55*VIGC.s,u=>nev(3,u,'step',{surf:'boot',gain:.72}));
nev(3,N3_WALK+.1,'keys');nev(3,N3_REACH-.2,'cloth');
nev(3,N3_OFF+.08,'isolator',{gain:.75,pan:PAN_ISO});
nev(3,N3_OFF+.6,'cloth');nev(3,N3_OFF+3.2,'louver',{gain:.3,pan:PAN_FAN});
nev(3,N3_RELAX+.1,'cloth');
// ---- control · 05-03: coge la cinta del 02-03, la mete y le da a PLAY ----
nev(5,C5_TAPE-.35,'chairsqueak');nev(5,C5_TAPE-.03,'vhscase',{gain:.36,pan:-.35});
nev(5,C5_IN-.14,'vcrin',{gain:.5,pan:-.3});nev(5,C5_PLAY-.08,'vcrplay',{gain:.5,pan:-.3});
nev(5,C5_PLAY+.85,'reelmotor',{end:LE(8)-LT(8)});nev(5,C5_PLAY+.3,'crackle',{dur:.2});
// ---- control · esta noche: la figura entra sin hacer ruido; él se toca la nuca y cambia el monitor a la cámara 3 ----
{const Lg=.56*GREYC.s;stepsAlong(N6_WALK0,N6_WALK1,u=>GPATH6.L*ez(u,N6_WALK0,N6_WALK1),Lg,u=>nev(6,u,'barefoot',{gain:.07,pan:lerp(-.6,-.25,ez(u,N6_WALK0,N6_WALK1))}))}
nev(6,N6_NAPE-.1,'cloth');nev(6,N6_BTN-.5,'chairsqueak');nev(6,N6_BTN,'muxclick',{gain:.55,pan:-.2});
nev(6,N6_BEND0+.1,'crepitus',{n:3,spread:.5,gain:.16,pan:-.25});
nev(6,N6_BEND1-.5,'exhale',{end:N6_BEND1+1.1,gain:.17,pan:-.4});
// ---- el mundo de cada noche, en los planos que la enseñan (y la noche 3 también en el gancho) ----
const WIN=[[1,LT(3),LT(3),LE(3)],[2,LT(4),LT(4),LE(5)],[3,LT(6),LT(6),LE(7)],[3,LT(0)-HOOK_U0,LT(0),LE(0)],[5,LT(8),LT(8),LE(8)],[6,LT(13),LT(13),T_LOOK-.12]];
WIN.forEach(([n,t0,a,b])=>NEV[n].forEach(([u,ty,o])=>{const t=t0+u;if(t<a-.01||t>=b)return;const q=Object.assign({},o,{cut:b});if(q.end!=null)q.end=Math.min(t0+q.end,b);SNDS.push([t,ty,q])}));
// ---- el extractor y la hoja: suenan mientras se ven (y se paran con la física del plano) ----
snd(LT(0),'fan',{end:LE(0),gain:.3,pan:PAN_FAN,cut:LE(0)});snd(LT(0),'bladebuzz',{end:LE(0),amp:1,gain:.2,pan:PAN_VISE,cut:LE(0)});
snd(LT(3),'fan',{end:LE(3),gain:.3,pan:PAN_FAN,cut:LE(3)});snd(LT(3),'bladebuzz',{end:LE(3),amp:.55,gain:.18,pan:PAN_VISE,cut:LE(3)});
snd(LT(4),'fan',{end:LE(5),gain:.3,pan:PAN_FAN,cut:LE(5)});snd(LT(4),'bladebuzz',{end:LE(5),amp:.55,gain:.18,pan:PAN_VISE,cut:LE(5)});
snd(LT(6),'fan',{end:LE(7),off:T_OFF3,tau:FAN_TAU,gain:.3,pan:PAN_FAN,cut:LE(7)});snd(LT(6),'bladebuzz',{end:LE(7),off:T_OFF3,tau:FAN_TAU,amp:1,gain:.36,pan:PAN_VISE,cut:LE(7)});
// ---- relojes de pared: con el extractor parado se oye el segundero ----
const ticks=(t0,a,b)=>{const k0=Math.ceil(a-t0-1e-6);snd(t0+k0,'clocktick',{end:b,per:1,cut:b})};
ticks(LT(6),T_OFF3+2.6,LE(7));ticks(LT(13),LT(12),LE(12));ticks(LT(8),LT(8),LE(8));ticks(LT(13),LT(13),T_LOOK-.15);
// ---- inserto: el artículo de 1998 (papel y boli rojo) ----
snd(LT(1)+.03,'paper',{cut:LE(1)});
snd(LT(1)+.25,'pen',{end:LT(1)+1.05,rate:1.3,cut:LE(1)});snd(LT(1)+1.85,'pen',{end:LT(1)+2.55,rate:.7,cut:LE(1)});snd(LT(1)+3.6,'pen',{end:LT(1)+4.5,rate:4,cut:LE(1)});
// ---- inserto: el osciloscopio cuenta hasta 18,98 Hz; el ojo resuena; la figura en el rabillo ----
snd(LT(2)+.1,'ticks',{end:LT(2)+2.1,rate:12,gain:.05});snd(LT(2)+2.1,'beep',{f:2400,dur:.09,gain:.13});
snd(LT(2)+2.1,'flutter19',{end:LE(2),rise:1.2,fall:.3,gain:.22,cut:LE(2)});
[LT(2)+3.75,LT(2)+5.25].forEach(t=>{snd(t-.02,'glitch');snd(t,'click')});
snd(LT(2)+5.05,'sub',{end:LT(2)+6.05,cut:LE(2)});
// ---- gancho: la tensión sube con el zoom y para en seco en «no» ----
snd(LT(0)+3.55,'sub',{end:WT(0,5.28),cut:LE(0)});snd(WT(0,5.28),'hit2');
// ---- las cintas: vídeo en marcha, avance rápido entre noches, pausa ----
snd(LT(9),'reelmotor',{end:LE(10),cut:LE(10)});
snd(MT1-.28,'rewind',{end:MT1,cut:MT1});snd(MT1-.02,'glitch');
snd(WT(10,1.7),'flutter19',{end:LE(11),rise:3,fall:.4,gain:.24,cut:LE(11)});
snd(LT(11)-.03,'remclick');snd(LT(11),'vcrpause',{end:LE(11),gain:.12,cut:LE(11)});
// ---- esta noche: vuelve el frío; el pulso y la respiración mientras la cosa se inclina ----
snd(LT(13)+N6_NAPE-.6,'flutter19',{end:T_LOOK-.12,rise:4,fall:.1,gain:.16,cut:T_LOOK-.12});
snd(LT(13)+N6_BTN+.8,'heart',{end:T_LOOK-.15,bpm0:76,bpm1:126,cut:T_LOOK-.12});
snd(LT(13)+N6_BTN+1.2,'hidebreath',{end:T_LOOK-.1,gain:.15,rate:.95,cut:T_LOOK-.12});
// ---- cambios de cámara: un tirón de estática; los más duros, con golpe grave ----
CAMCUTS.forEach(t=>snd(t-.02,'glitch'));[LT(3),LT(8),LT(12),LT(13)].forEach(t=>snd(t,'hit2'));
// ---- ambientes por plano ----
const ZN=[[0,LE(0),'taller'],[LT(1),LE(1),'desk'],[LT(2),LE(2),'scope'],[LT(3),LE(7),'taller'],[LT(8),LE(8),'ctrl'],[LT(9),LE(11),'tape'],[LT(12),LE(12),'taller'],[LT(13),T_LOST,'ctrl']];
ZN.forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---- gira la cabeza hacia la cámara: subida, un instante de nada, el golpe; la imagen tiembla a 19 Hz; se va la señal ----
snd(T_LOOK-1.75,'riser',{end:T_LOOK-.12});
snd(T_LOOK-.12,'silence',{end:T_LOOK});                    // (después de todo lo anterior: lo deja mudo)
snd(T_LOOK,'stinger');snd(T_LOOK,'hit');
snd(T_LOOK-.02,'neckgrind',{end:T_LOOK+.17,dens:70,gain:.45,pan:-.1});snd(T_LOOK+.02,'crepitus',{n:5,spread:.15,gain:.42,pan:-.1});
snd(T_LOOK,'flutter19',{end:T_LOST,rise:.08,fall:.05,gain:.62,cut:T_LOST});
snd(T_LOST-.02,'glitch');snd(T_LOST,'hit2');snd(T_LOST,'nosignal',{end:DUR});
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
