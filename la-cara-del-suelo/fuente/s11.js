// S11 · "LA CARA DEL SUELO" — short vertical de terror analógico: las cámaras de seguridad (blanco y negro, infrarrojos) de una casa de pueblo, abril de 1997.
// Hecho real de partida: las caras de Bélmez (Jaén, 1971): una cara apareció en el suelo de cemento de una cocina; la picaron y echaron cemento
// nuevo, volvió a salir; al cavar debajo aparecieron restos humanos. El resto es ficción.
// Consecuencias: la mancha que frota sigue ahí; lo picado se rellena con cemento (parche oscuro, luego seco y más claro); el agujero se rellena
// y queda el parche; cada cara que sale se queda; la sexta (con gafas) sale en el único hueco libre y el suelo se agrieta alrededor con la forma
// de una tumba y se hunde.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['TIENE','*MIS GAFAS*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
const WT=(i,s)=>LT(i)+s;
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600)%24)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
// ================== LOS DÍAS ==================
// Cada plano enseña un momento (k) con su fecha y su hora de grabador; u = segundos desde el inicio de ese momento.
// La noche de la sexta cara (27-04, la del gancho y el final) se cuenta con u = 0 a las 03:10:00, que es el inicio de la línea 13.
const DAYS={
  rent:{date:'07-04-1997',s0:hms(20,12,4),mode:'lit'},  cams:{date:'07-04-1997',s0:hms(23,41,12),mode:'ir'},
  stain:{date:'14-04-1997',s0:hms(21,5,10),mode:'lit'}, eyes:{date:'15-04-1997',s0:hms(21,32,40),mode:'lit'},
  pick:{date:'16-04-1997',s0:hms(10,20,5),mode:'day'},  trowel:{date:'16-04-1997',s0:hms(10,58,31),mode:'day'},
  rec:{date:'16-04-1997',s0:hms(23,52,6),mode:'ir'},    n1:{date:'17-04-1997',s0:hms(3,9,57),mode:'ir'},
  dig:{date:'17-04-1997',s0:hms(9,41,20),mode:'day'},   bones:{date:'17-04-1997',s0:hms(11,24,8),mode:'day'},
  sack:{date:'17-04-1997',s0:hms(13,46,51),mode:'day'}, fill:{date:'18-04-1997',s0:hms(19,31,40),mode:'lit'},
  m1:{date:'19-04-1997',s0:hms(3,10,2),mode:'ir'},m2:{date:'20-04-1997',s0:hms(3,10,1),mode:'ir'},m3:{date:'21-04-1997',s0:hms(3,10,3),mode:'ir'},
  m4:{date:'22-04-1997',s0:hms(3,10,0),mode:'ir'},m5:{date:'23-04-1997',s0:hms(3,10,2),mode:'ir'},
  n6:{date:'27-04-1997',s0:hms(3,10,0),mode:'ir'}};
// ---- 27-04, la sexta cara (u desde el inicio de la línea 13) ----
const U6_F0=-.55,U6_F1=3.3;          // la cara con gafas sale en el suelo
const U6_C0=5.6,U6_C1=10.15;         // la grieta recorre el contorno (una tumba alrededor de la cara)
const U6_SINK=10.6;                  // la losa se hunde
const U6_GLASS=WT(13,1.95)-LT(13);   // se lleva la mano a las gafas («Tiene gafas»)
const U6_STAND=11.0;                 // se levanta de la cama al oír el golpe
const HOOK_U0=.5;                    // el gancho enseña la misma noche desde u = 0,5
const u6=t=>t-LT(13);
// ---- 07-04, entra por primera vez ----
const R_DOOR=.25,R_WALK0=.55,R_BAG=2.75;
// ---- 07-04 noche: mira la tele del dormitorio y, al final, la cámara ----
const C_LOOK=WT(4,3.85)-LT(4);
// ---- 14-04: frota la mancha ----
const S_STOP=WT(5,3.45)-LT(5);
// ---- 15-04: la mancha tiene ojos ----
const E_BACK=WT(6,1.3)-LT(6);
// ---- 16-04: pica y echa cemento (corte a las 10:58) ----
const P_HITS=[.95,1.62,2.2].map(x=>x),P_CUT=WT(7,2.32)-LT(7);
// ---- 16-04 noche: deja grabando; 17-04 03:10: vuelve a salir en el cemento fresco ----
const N1_CUT=WT(8,1.72)-LT(8),N1_F0=WT(8,2.75)-LT(8),N1_F1=WT(8,4.5)-LT(8);
// ---- 17-04: cava (cámara rápida) y saca el primer cráneo ----
const DG_HIT=WT(9,2.18)-LT(9);
const B_LIFT0=-.35,B_LIFT1=.55,B_PUT=2.6;
// ---- montaje de las noches: una cara cada noche ----
const M_FILL1=WT(12,1.05),M_SEG=[WT(12,1.05),WT(12,1.95),WT(12,2.75),WT(12,3.45),WT(12,4.05),WT(12,4.85)];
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
  const add=(a,b,ra,rb,col,nm,post)=>{if(zc){const ax=zc.ax??2,ia=a[ax]>zc.z,ib=b[ax]>zc.z,wantIn=zc.keep==='in';
      if(ia!==ib){const k=(zc.z-a[ax])/(b[ax]-a[ax]),m=vM(a,b,k),rm=lerp(ra,rb,k);if(ia===wantIn){b=m;rb=rm}else{a=m;ra=rm}}else if(ia!==wantIn)return}
    const th=(cfg.thin&&nm!=='pel'&&nm!=='rib'&&nm!=='abd')?cfg.thin:(cfg.thin?Math.sqrt(cfg.thin):1);parts.push({a,b,ra:ra*s*th,rb:rb*s*th,col,nm,post})};
  const {arms,legs,up,fr}=J,skin=cfg.skin;
  if(!o.noLegs)legs.forEach((l,j)=>{add(l.hp,l.kn,.088,.064,cfg.pants,'th');add(l.kn,l.an,.06,.042,cfg.pants,'sh');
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
  parts.push({head:1,a:J.head,b:J.head,ra:0,rb:0,cut:zc&&((J.head[zc.ax??2]>zc.z)!==(zc.keep==='in'))});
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
    if(cfg.glasses){g.globalAlpha=1;g.strokeStyle=o.ir?'rgba(20,20,20,.95)':'rgba(16,14,12,.92)';g.lineWidth=Math.max(1,r*.075);
      [-1,1].forEach(sd=>{const e=P3(.1,.012,sd*.037);if(!e)return;g.beginPath();g.ellipse(e[0],e[1],Math.max(1,r*.21*Math.max(.3,fv)+r*.04),r*.16,ang,0,7);g.stroke();
        if(o.glint){glowAt(g,e[0]+r*.06,e[1]-r*.05,r*.16,[255,255,255],o.glint)}});
      const b0=P3(.106,.018,-.016),b1=P3(.106,.018,.016);if(b0&&b1){g.beginPath();g.moveTo(b0[0],b0[1]);g.quadraticCurveTo((b0[0]+b1[0])/2,(b0[1]+b1[1])/2-r*.04,b1[0],b1[1]);g.stroke()}}
    g.restore()}
  // las patillas de las gafas (se ven de lado y por detrás, sobre las orejas)
  if(cfg.glasses&&fv<.6)[-1,1].forEach(sd=>{if(sd*rv<-.2)return;const a=K.P(...vC(J.head,hf.F,.09*s,hf.U,.016*s,hf.R,sd*.066*s)),b=K.P(...vC(J.head,hf.F,-.03*s,hf.U,.01*s,hf.R,sd*.09*s));if(!a||!b)return;
    g.strokeStyle='rgba(16,14,12,.9)';g.lineWidth=Math.max(1,r*.06);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()})}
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
// ================== EL QUE ALQUILÓ LA CASA ==================
// Jersey oscuro, vaqueros, zapatillas de casa y gafas. Todo lo que coge (la bolsa, el trapo, el pico, la llana, la pala, el cráneo)
// va pegado a sus manos, y sus pies y rodillas se apoyan en el suelo (o en el fondo del agujero).
const MANC={s:1,skin:[196,160,136],top:[64,64,68],pants:[66,74,92],shoe:[34,30,28],hair:'#2a221c',sleeve:'long',kind:'civ',glasses:1,hairF:.04,hairU:.06,hairR:.98};
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// girar en el sitio: pasitos alternos (empieza el pie del lado del giro)
function turnFeet(x,z,yA,yB,k,w=.11,fy=.075){const ns=Math.max(2,Math.ceil(Math.abs(yB-yA)/.7)),lead=yB>yA?1:0;
  const stance=(yw,j)=>{const R=[Math.cos(yw),0,-Math.sin(yw)],sd=j?1:-1;return [x+R[0]*sd*w,fy,z+R[2]*sd*w]};
  const ph=clamp(k)*ns,i=Math.min(ns-1,Math.floor(ph)),f=ph-i,yawAt=m=>lerp(yA,yB,m/ns),foot=s=>(s+lead)%2;
  return [0,1].map(j=>{let last=-1;for(let s=0;s<i;s++)if(foot(s)===j)last=s;if(k>=1){last=-1;for(let s=0;s<ns;s++)if(foot(s)===j)last=s;return stance(last<0?yA:yawAt(last+1),j)}
    const from=stance(last<0?yA:yawAt(last+1),j);if(foot(i)===j){const to=stance(yawAt(i+1),j),p=vM(from,to,ease(f));p[1]+=.07*Math.sin(Math.PI*f);return p}return from})}
const turnSteps=(yA,yB)=>Math.max(2,Math.ceil(Math.abs(yB-yA)/.7));
// andando: las manos se balancean al revés que las piernas
function walkP(G,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py+(o.dy||0),pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,MANC),up=J0.up,sw=G.swing||0;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
// de rodillas: las rodillas en el suelo, las espinillas planas hacia atrás; sit 0 = erguido, 1 = sentado sobre los talones
function kneelP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,sit=o.sit??0,w=.12,fy=o.fy||0;const py=lerp(.56,.38,sit)+fy,hy=py-.055-fy,f=Math.sqrt(Math.max(0,.45*.45-(hy-.06)**2));
  const kn=j=>{const sd=j?1:-1;return [x+R[0]*sd*w+F[0]*f,.06+fy,z+R[2]*sd*w+F[2]*f]};
  const feet=[0,1].map(j=>{const k=kn(j);return [k[0]-F[0]*.42,.075+fy,k[2]-F[2]*.42]});
  return Object.assign({x,z,yaw,py,pitch:o.pitch??.08,feet,knee:[0,1].map(()=>vC([0,0,0],F,1,[0,1,0],-.4)),toe:[0,1].map(()=>vC([0,0,0],F,-1,[0,1,0],-.2))},o.set||{})}
const restHand=(J,j)=>vC(J.arms[j].sh,J.up.U,-.5,J.up.F,.06,J.up.R,(j?1:-1)*.06);
// ---------- objetos ----------
function stick(Q,a,b,col,wid,bias=.05){lineItem(Q,[a,vM(a,b,.5),b],col,wid,{bias})}
// el pico: mango de madera (G = agarre de abajo, d = dirección del mango) y la cabeza de hierro
function pickItem(Q,G,d,side){const L=.86,Hd=vC(G,d,L),s=vN(vX(side,d)),sg=s[1]<0?1:-1;stick(Q,vC(G,d,-.04),Hd,[150,120,80],.032,.07);
  stick(Q,vC(Hd,s,-.2*sg),vC(Hd,s,.27*sg),[70,70,74],.045,.08);return {head:Hd,tip:vC(Hd,s,.27*sg)}}
// la pala: mango, y la hoja plana al final (con tierra si va cargada)
function shovelItem(Q,G,d,side,load,clip){const L=.82,B0=vC(G,d,L),B1=vC(B0,d,.28),r=vN(vX(d,side).every(v=>Math.abs(v)<1e-6)?[1,0,0]:side);let A=vC(G,d,-.06),E=B0;
  // en la pasada normal solo se pinta lo que asoma por encima del suelo (lo de dentro del agujero va en la pasada de antes)
  if(clip){if(A[1]<0&&E[1]<0)return {blade:B1};if(E[1]<0){E=vM(A,E,A[1]/(A[1]-E[1]))}else if(A[1]<0){A=vM(E,A,E[1]/(E[1]-A[1]))}}
  stick(Q,A,E,[150,120,80],.03,.07);const P=[vC(B0,r,-.11),vC(B0,r,.11),vC(B1,r,.1),vC(B1,r,-.1)];if(clip&&P.some(q=>q[1]<0))return {blade:B1};quadW(Q,P,[120,122,126],{bias:.075});
  if(load>0){const c=vC(vM(B0,B1,.5),[0,1,0],.03);Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:.09,f:(g,K,it)=>{const q=K.P(...c);if(!q)return;const r2=K.F*.1*load/q[2];g.fillStyle=rgbm([96,80,62],clamp(it.L,.05,1.2));g.beginPath();g.ellipse(q[0],q[1],r2*1.1,r2*.7,0,0,7);g.fill()}})}
  return {blade:B1}}
// la llana: mango corto y la hoja plana (paralela al suelo)
function trowelItem(Q,h,yaw,y){const f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],c=[h[0]+f[0]*.06,y,h[2]+f[2]*.06];stick(Q,h,[c[0],y+.04,c[2]],[120,90,60],.025,.08);
  quadW(Q,[vC(c,r,-.07,f,-.03),vC(c,r,.07,f,-.03),vC(c,f,.17),vC(c,f,.17)],[150,152,156],{bias:.06})}
// el trapo: un pañuelo arrugado
function clothItem(Q,h,lit){Q.push({p:[h,vA(h,[.01,0,0]),vA(h,[0,.01,0])],c:[0,0,0],a:0,bias:.09,f:(g,K)=>{const q=K.P(...h);if(!q)return;const r=K.F*.06/q[2],L=lit(h);g.fillStyle=rgbm([200,196,186],L);g.beginPath();for(let i=0;i<9;i++){const a=i/9*6.28,rr=r*(.7+.5*hash(i*3.3));i?g.lineTo(q[0]+Math.cos(a)*rr,q[1]+Math.sin(a)*rr*.7):g.moveTo(q[0]+Math.cos(a)*rr,q[1]+Math.sin(a)*rr*.7)}g.closePath();g.fill()}})}
// bolsa de plástico de la compra (cuelga de la mano o descansa en la mesa)
function bagItem(Q,top,lit,onTable){const c=onTable?vA(top,[0,.13,0]):vA(top,[0,-.17,0]);Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const q=K.P(...c),t=K.P(...(onTable?vA(top,[0,.27,0]):top));if(!q||!t)return;const s=K.F/q[2],L=lit(c);
  g.fillStyle=rgbm([214,212,204],L);g.beginPath();g.moveTo(t[0]-s*.05,t[1]);g.quadraticCurveTo(q[0]-s*.2,q[1]-s*.05,q[0]-s*.15,q[1]+s*.15);g.lineTo(q[0]+s*.15,q[1]+s*.15);g.quadraticCurveTo(q[0]+s*.2,q[1]-s*.05,t[0]+s*.05,t[1]);g.closePath();g.fill();
  g.fillStyle=rgbm([120,40,36],L);g.fillRect(q[0]-s*.08,q[1]+s*.02,s*.16,s*.035);g.strokeStyle=rgbm([160,156,150],L);g.lineWidth=Math.max(1,s*.006);g.beginPath();g.moveTo(q[0]-s*.1,q[1]-s*.08);g.lineTo(q[0]-s*.04,q[1]+s*.12);g.stroke()}})}
// cubo de cinc (con agua o con mortero) y su asa
function bucketItem(Q,x,z,lit,fill){cylItem(Q,x,z,0,.3,.13,.16,[150,152,150],{lit,topCol:fill||[70,80,90],post:(g,K,L)=>{const pts=[];for(let i=0;i<=10;i++){const a=Math.PI*i/10,p=K.P(x+Math.cos(a)*.16,.3+Math.sin(a)*.1,z);if(!p)return;pts.push(p)}g.strokeStyle=rgbm([90,90,90],L);g.lineWidth=Math.max(1,K.F*.006/pts[5][2]);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}
// el montón de tierra
function pileItem(Q,x,z,r,h,lit){if(h<.01)return;Q.push({p:[[x-r,0,z],[x+r,0,z],[x,h,z]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{const n=7;for(let i=0;i<n;i++){const y=h*i/n,rr=r*(1-Math.pow(i/n,1.5))+.01,pts=[];for(let k=0;k<22;k++){const a=k/22*6.28,j=1+.12*(hash(i*7+k*1.3)-.5);const p=K.P(x+Math.cos(a)*rr*j,y,z+Math.sin(a)*rr*j*.85);if(!p)return;pts.push(p)}
    g.fillStyle=rgbm([100,84,64],lit([x,y,z])*lerp(.6,1.05,i/n));g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
  for(let i=0;i<30;i++){const a=hash(i*3.1)*6.28,rr=r*Math.sqrt(hash(i*5.3))*.9,y=h*(1-Math.pow(rr/r,1.4))*.9,p=K.P(x+Math.cos(a)*rr,y,z+Math.sin(a)*rr*.85);if(!p)continue;const s=K.F*(.01+.015*hash(i))/p[2];g.fillStyle=hash(i*9)<.5?rgbm([60,50,40],lit([x,y,z])):rgbm([150,140,120],lit([x,y,z]));g.beginPath();g.ellipse(p[0],p[1],s*1.3,s,0,0,7);g.fill()}}})}
// un cráneo: se dibuja según desde dónde lo mira la cámara (de frente: cuencas, nariz y dientes; de lado: el perfil)
function skullItem(Q,c,yaw,lit,o={}){Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:o.bias??.1,f:(g,K)=>skullDraw(g,K,c,yaw,lit(c),o)})}
function skullDraw(g,K,c,yaw,L,o={}){const q=K.P(...c);if(!q)return;const s=K.F*(o.s||1)/q[2],cam=K.c,toC=vN([cam.x-c[0],cam.y-c[1],cam.z-c[2]]),F=[Math.sin(yaw),0,Math.cos(yaw)],fv=vD(F,toC),R=[Math.cos(yaw),0,-Math.sin(yaw)],rv=vD(R,toC);
  const bone=m=>rgbm([214,204,180],L*m),P=(f,u,r)=>K.P(c[0]+F[0]*f+R[0]*r,c[1]+u,c[2]+F[2]*f+R[2]*r);
  g.save();g.fillStyle=bone(.62);const j=P(.055,-.06,0);if(j){g.beginPath();g.ellipse(j[0],j[1],s*.05,s*.035,0,0,7);g.fill()}
  const gr=g.createRadialGradient(q[0]-s*.03,q[1]-s*.04,s*.01,q[0],q[1],s*.11);gr.addColorStop(0,bone(1.1));gr.addColorStop(.7,bone(.85));gr.addColorStop(1,bone(.55));g.fillStyle=gr;g.beginPath();g.ellipse(q[0],q[1]-s*.01,s*(.075+.02*Math.abs(rv)),s*.08,0,0,7);g.fill();
  if(fv>-.2){const a=clamp((fv+.2)/.5);g.globalAlpha=a;[-1,1].forEach(sd=>{const e=P(.07,-.005,sd*.028);if(e){g.fillStyle='rgba(10,8,6,.92)';g.beginPath();g.ellipse(e[0],e[1],s*.021*Math.max(.3,fv),s*.02,0,0,7);g.fill()}});
    const n=P(.085,-.035,0);if(n){g.fillStyle='rgba(14,10,8,.85)';g.beginPath();g.moveTo(n[0],n[1]-s*.014);g.lineTo(n[0]-s*.01,n[1]+s*.01);g.lineTo(n[0]+s*.01,n[1]+s*.01);g.closePath();g.fill()}
    const t=P(.075,-.065,0);if(t){g.fillStyle=bone(.95);g.fillRect(t[0]-s*.03,t[1]-s*.008,s*.06,s*.016);g.strokeStyle='rgba(30,24,18,.7)';g.lineWidth=Math.max(.6,s*.003);for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(t[0]+i*s*.008,t[1]-s*.008);g.lineTo(t[0]+i*s*.008,t[1]+s*.008);g.stroke()}}}
  if(o.dirt){g.globalAlpha=1;g.fillStyle='rgba(70,56,40,.55)';g.beginPath();g.ellipse(q[0]+s*.02,q[1]-s*.03,s*.05,s*.03,.4,0,7);g.fill()}g.restore()}
// huesos largos (fémur, tibia) tirados en el suelo o sobre papel
function boneItem(Q,a,b,lit){Q.push({p:[a,b,vA(a,[0,.01,0])],c:[0,0,0],a:0,bias:.09,f:(g,K)=>{const A=K.P(...a),B=K.P(...b);if(!A||!B)return;const s=K.F/A[2],L=lit(vM(a,b,.5));g.fillStyle=rgbm([206,196,170],L*.75);capsule(g,A,B,s*.014,s*.014);g.fillStyle=rgbm([206,196,170],L);
  [A,B].forEach(P=>{g.beginPath();g.ellipse(P[0],P[1],s*.026,s*.018,0,0,7);g.fill()})}})}
// papel de periódico extendido en el suelo
function paperItem(Q,x0,z0,x1,z1,lit,seed){const P=[[x0,.004,z1],[x1,.004,z1],[x0,.004,z0],[x1,.004,z0]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.01,f:(g,K)=>texQuad(g,K,P,300,200,x=>{x.fillStyle='#d8d4c6';x.fillRect(0,0,300,200);x.fillStyle='#222';x.font='bold 22px EBG';x.fillText('DIARIO',12,26);
  for(let c=0;c<4;c++)for(let i=0;i<20;i++){x.fillStyle='rgba(30,30,30,.45)';x.fillRect(12+c*72,40+i*8,60*(.7+.3*hash(seed+c*31+i)),3)}x.fillStyle='rgba(30,30,30,.6)';x.fillRect(160,40,120,70)},{L:lit([(x0+x1)/2,0,(z0+z1)/2]),fk:0,fc:[0,0,0]})})}
// saco de rafia (con los huesos dentro)
function sackItem(Q,x,z,lit){const c=[x,.22,z];Q.push({p:[[x-.2,0,z],[x+.2,0,z],[x,.45,z]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const q=K.P(...c),b=K.P(x,0,z);if(!q||!b)return;const s=K.F/q[2],L=lit(c);g.fillStyle=rgbm([200,196,180],L*.85);g.beginPath();
  g.moveTo(b[0]-s*.2,b[1]);g.quadraticCurveTo(b[0]-s*.26,q[1],b[0]-s*.12,q[1]-s*.24);g.lineTo(b[0]+s*.14,q[1]-s*.26);g.quadraticCurveTo(b[0]+s*.27,q[1],b[0]+s*.2,b[1]);g.closePath();g.fill();
  g.strokeStyle=rgbm([140,136,120],L);g.lineWidth=Math.max(1,s*.004);for(let i=0;i<8;i++){g.beginPath();g.moveTo(b[0]-s*.2+i*s*.05,b[1]);g.lineTo(b[0]-s*.13+i*s*.04,q[1]-s*.24);g.stroke()}
  g.fillStyle=rgbm([210,200,176],L);[[-.06,-.29],[.05,-.31]].forEach(([dx,dy])=>{g.beginPath();g.ellipse(b[0]+s*dx,q[1]+s*dy,s*.025,s*.018,0,0,7);g.fill()})}})}
// trozos de cemento que saltan con cada golpe de pico (caen y se quedan)
function chipsItem(Q,T,since,lit,seed){if(since<0)return;Q.push({p:[T,vA(T,[.01,0,0]),vA(T,[0,.01,0])],c:[0,0,0],a:0,bias:.12,nocull:1,f:(g,K)=>{for(let i=0;i<12;i++){const a=hash(seed+i*3.3)*6.28,v=.6+hash(seed+i*1.7)*1.4,vy=1.2+hash(seed+i*5.1)*1.6,tt=Math.min(since,vy/4.9);
    const p=[T[0]+Math.cos(a)*v*tt*.5,Math.max(.005,T[1]+vy*tt-4.9*tt*tt),T[2]+Math.sin(a)*v*tt*.5],q=K.P(...p);if(!q)continue;const s=K.F*(.008+.008*hash(i))/q[2];g.fillStyle=rgbm([200,196,186],lit(p));g.fillRect(q[0]-s,q[1]-s,2*s,2*s)}
  if(since<.6){const q=K.P(T[0],T[1]+.08,T[2]);if(q)glowAt(g,q[0],q[1],K.F*(.12+.25*since)/q[2],[220,216,206],.35*(1-since/.6))}}})}
// ================== LA COCINA (cámara 1) ==================
// x a la derecha, z hacia el fondo, y arriba. La cámara 1 está arriba, en la pared de delante, cerca de la esquina derecha.
// Suelo de cemento: una sola textura (FLOOR) con todo lo que pasa en él: la mancha, las caras, lo picado, el cemento nuevo,
// el agujero, el parche relleno, la grieta y la losa que se hunde. La luz se hornea en la textura con la misma función de luz
// que usan las paredes y el hombre (bombilla, ventana de día, infrarrojos de la cámara).
const KX0=-2.1,KX1=2.1,KZ0=0,KZ1=3.8,KH=2.75;
const CAM1B={x:1.78,y:2.52,z:.14};
let CAM1=aimCam(CAM1B,[-.3,0,2.05],880);
const HE={x0:-1.45,x1:-.35,z0:3.3,hb:.12,my:1.12};            // la chimenea: base, jambas, repisa, campana
const DR={x0:.55,x1:1.35,h:2.05};                              // puerta del patio: bisagra en x1, abre hacia dentro
const FRI={x0:1.55,x1:2.08,z0:3.12,h:1.45};                    // frigorífico
const CT={x1:-1.52,z0:.9,z1:3.2,h:.86};                        // encimera de azulejo contra la pared izquierda
const SINK={z0:1.85,z1:2.45},WIN={z0:1.8,z1:2.5,y0:1.15,y1:1.95},COOK={z0:2.68,z1:3.12};
const TB={x0:.88,x1:1.72,z0:1.5,z1:2.2,h:.76};                 // mesa con hule
const CH1={x:1.3,z:1.2,yaw:0},CH2={x:1.32,z:2.66,yaw:-1.62};
const BULB=[0,2.28,1.9],SWITCH=[.4,1.22,KZ1-.012],CLOCK=[-.02,2.12],BUT=[-1.8,3.5];
// las caras: F1 (la primera), R1 (la que sale en el parche relleno), F2…F5 (una por noche) y F6 (la suya, con gafas)
const FACES={F1:{x:-1.02,z:2.86,s:.62,a:.3,seed:11,open:.5},R1:{x:-1.05,z:2.84,s:.64,a:.18,seed:23,open:.8},F2:{x:-1.15,z:1.86,s:.6,a:.55,seed:37,open:.3},
  F3:{x:.4,z:2.86,s:.58,a:-.35,seed:51,open:.9},F4:{x:-1.3,z:1.02,s:.62,a:.85,seed:67,open:.6},F5:{x:.52,z:.98,s:.6,a:-.2,seed:83,open:1},
  F6:{x:-.17,z:2.3,s:.7,a:0,seed:97,open:.15,glasses:1}};
const HOLE={x0:-1.42,x1:-.66,z0:2.5,z1:3.18,d:1.0};
const PATCH={x0:-1.48,x1:-.62,z0:2.45,z1:3.25};
const GRAVE={x0:-.5,x1:.16,z0:.85,z1:2.72};
const PILE={x:-1.15,z:1.78,r:.46,h:.4};
const MOMENTS=['rent','cams','stain','eyes','pick','trowel','rec','n1','dig','bones','sack','fill','m1','m2','m3','m4','m5','n6'];
const mi=m=>MOMENTS.indexOf(m);
// ---------- luz: puntual con caída propia y foco opcional (infrarrojos de la cámara) ----------
lightAt=function(env,x,y,z){let L=env.amb||0;const f0=env.fall||.08;for(const l of env.lights){const on=l.on??1;if(on<=0)continue;const dx=x-l.x,dy=y-l.y,dz=z-l.z,d=dx*dx+dy*dy*1.4+dz*dz;
  let k=l.i*on/(1+d*(l.fall??f0));if(l.dir){const dl=Math.sqrt(dx*dx+dy*dy+dz*dz)||1,c=(dx*l.dir[0]+dy*l.dir[1]+dz*l.dir[2])/dl;k*=Math.pow(Math.max(0,c),l.pw||2)}L+=k}return Math.min(L,env.max||1.5)};
function irLight(cam,i=2.3){const d=dirYP(cam.yaw,cam.pitch);return {x:cam.x,y:cam.y-.05,z:cam.z,i,fall:.1,dir:d,pw:2.2}}
function kitchenEnv(mode){const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.45,mode};
  if(mode==='lit'){env.lights.push({x:BULB[0],y:BULB[1]-.08,z:BULB[2],i:3.3,fall:.3});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:KX0-.45,y:1.65,z:(WIN.z0+WIN.z1)/2,i:1.5,fall:.2});env.lights.push({x:DR.x0+.4,y:1.4,z:KZ1+.6,i:.25,fall:.3});env.amb=.36}
  else{env.lights.push(irLight(CAM1B.x!=null?CAM1:CAM1,2.35));env.amb=.02;env.ir=1}
  return env}
// ---------- horneado de luz sobre una textura (albedo × luz, píxel a píxel) ----------
const LMC={};
function lightMap(key,w,h,P,env,extra){if(LMC[key])return LMC[key];const m=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=P(i+.5,j+.5);m[j*w+i]=lightAt(env,p[0],p[1],p[2])+(extra?extra(p):0)}LMC[key]=m;return m}
function bake(dst,src,lm,w,h){const x=dst.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(src,0,0);x.globalCompositeOperation='source-over';const d=x.getImageData(0,0,w,h),a=d.data;
  for(let i=0,n=w*h;i<n;i++){const L=lm[i],o=i*4;a[o]=Math.min(255,a[o]*L);a[o+1]=Math.min(255,a[o+1]*L);a[o+2]=Math.min(255,a[o+2]*L)}x.putImageData(d,0,0)}
// ---------- el suelo ----------
const FPX=200,FW=Math.round((KX1-KX0)*FPX),FH=Math.round((KZ1-KZ0)*FPX);
const fxp=x=>(x-KX0)*FPX,fzp=z=>(KZ1-z)*FPX;
const [FBASE,fbase]=OFF(FW,FH),[FA,fa]=OFF(FW,FH),[FLOOR,floorx]=OFF(FW,FH),[FCV,fcv]=OFF(240,300),[SLAB,slabx]=OFF(FW,FH);
(function(){const x=fbase,w=FW,h=FH;x.fillStyle='rgb(160,156,148)';x.fillRect(0,0,w,h);
  // el cemento viejo: manchas, poros, juntas de llana y grietas finas
  for(let i=0;i<260;i++){const px=hash(i*3.7)*w,py=hash(i*5.1)*h,r=20+hash(i*2.3)*90,gr=x.createRadialGradient(px,py,0,px,py,r);const dk=hash(i*9.7)<.5;gr.addColorStop(0,dk?'rgba(70,64,58,.10)':'rgba(220,216,206,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<9000;i++){x.fillStyle=hash(i*1.31)<.5?`rgba(40,36,32,${.08+.15*hash(i*7.7)})`:`rgba(235,230,220,${.06+.1*hash(i*3.3)})`;x.fillRect(hash(i*4.1)*w,hash(i*6.7)*h,1+hash(i)*2,1+hash(i*2.9)*1.5)}
  x.strokeStyle='rgba(60,56,50,.35)';x.lineWidth=1.2;for(let c=0;c<7;c++){let px=hash(c*11.1)*w,py=hash(c*12.7)*h;x.beginPath();x.moveTo(px,py);for(let s=0;s<14;s++){px+=(hash(c*3+s)-.5)*40;py+=(hash(c*5+s*1.7)-.5)*40;x.lineTo(px,py)}x.stroke()}
  // marcas de la llana de quien echó el suelo (arcos muy suaves)
  x.strokeStyle='rgba(255,255,250,.035)';x.lineWidth=6;for(let i=0;i<70;i++){const px=hash(i*8.1)*w,py=hash(i*9.3)*h;x.beginPath();x.arc(px,py,30+hash(i)*40,hash(i*2)*6,hash(i*2)*6+1.4);x.stroke()}
  // sombras de contacto: junto a las paredes y bajo los muebles (no se mueven nunca)
  const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(fxp(x0),fzp(z1),(x1-x0)*FPX,(z1-z0)*FPX);x.restore()};
  sh(KX0,KZ1-.06,KX1,KZ1,.28,8);sh(KX0,0,KX0+.06,KZ1,.28,8);sh(KX1-.06,0,KX1,KZ1,.28,8);
  sh(KX0,CT.z0,CT.x1+.03,CT.z1,.45,7);sh(HE.x0-.02,HE.z0-.03,HE.x1+.02,KZ1,.35,6);sh(FRI.x0-.03,FRI.z0-.04,FRI.x1,KZ1,.45,7);
  sh(TB.x0+.05,TB.z0+.05,TB.x1-.05,TB.z1-.05,.22,22);[[TB.x0+.04,TB.z0+.04],[TB.x1-.04,TB.z0+.04],[TB.x0+.04,TB.z1-.04],[TB.x1-.04,TB.z1-.04]].forEach(([a,b])=>sh(a-.04,b-.04,a+.04,b+.04,.45,3));
  [CH1,CH2].forEach(c=>{sh(c.x-.22,c.z-.22,c.x+.22,c.z+.22,.16,12)});sh(BUT[0]-.17,BUT[1]-.17,BUT[0]+.17,BUT[1]+.17,.35,6)})();
// ---------- las caras ----------
// Como las de Bélmez: grises, alargadas, con las cuencas oscuras, la boca abierta y el contorno sin cerrar. Salen poco a poco:
// primero una mancha (k 0–.38), luego cuencas y boca (.3–.72), y al final nariz, contorno y detalle (.62–1). F6 lleva gafas.
function faceArt(x,F,k){const cx=120,cy=150,R=i=>hash(F.seed*13.7+i*7.31);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,240,300);
  const k1=ez(k,0,.38),k2=ez(k,.3,.72),k3=ez(k,.62,1),D=a=>`rgba(34,28,24,${a})`,Lc=a=>`rgba(214,208,196,${a})`;
  for(let i=0;i<46;i++){const a=R(i)*7,rr=Math.sqrt(R(i+100))*88,px=cx+Math.cos(a)*rr*.78,py=cy+Math.sin(a)*rr;const r=16+R(i+200)*26,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,D(.16*k1));gr.addColorStop(1,D(0));x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  if(k2>0){const ex=30+R(1)*7,ey=-22+R(2)*8,er=19+R(3)*5;
    [-1,1].forEach(sd=>{const px=cx+sd*ex,py=cy+ey+sd*R(4)*4,gr=x.createRadialGradient(px,py,2,px,py,er*1.5);gr.addColorStop(0,D(1*k2));gr.addColorStop(.55,D(.85*k2));gr.addColorStop(1,D(0));x.fillStyle=gr;x.beginPath();x.ellipse(px,py,er*1.5,er*1.1,sd*.15,0,7);x.fill();
      // el blanco del ojo y la pupila (lo más inquietante de Bélmez: miran)
      if(k3>0){x.fillStyle=Lc(.55*k3);x.beginPath();x.ellipse(px+sd*2,py+1,er*.55,er*.32,0,0,7);x.fill();x.fillStyle=D(.9*k3);x.beginPath();x.arc(px+sd*1+(R(5)-.5)*5,py+1,er*.24,0,7);x.fill()}});
    const mo=F.open,my=cy+52+R(6)*8,mw=18+R(7)*8,mh=6+mo*17,gm=x.createRadialGradient(cx,my,1,cx,my,mw*1.4);gm.addColorStop(0,D(.95*k2));gm.addColorStop(1,D(0));x.fillStyle=gm;x.beginPath();x.ellipse(cx+(R(8)-.5)*6,my,mw*1.3,mh*1.25,(R(9)-.5)*.3,0,7);x.fill()}
  if(k3>0){x.lineCap='round';
    // nariz: sombra larga y fosas
    x.strokeStyle=D(.85*k3);x.lineWidth=9;x.beginPath();x.moveTo(cx+3,cy-14);x.quadraticCurveTo(cx+9,cy+10,cx+5,cy+28);x.stroke();
    x.fillStyle=D(.6*k3);[-1,1].forEach(sd=>{x.beginPath();x.ellipse(cx+sd*8+3,cy+30,5,3.5,0,0,7);x.fill()});x.strokeStyle=Lc(.35*k3);x.lineWidth=3;x.beginPath();x.moveTo(cx-3,cy-12);x.quadraticCurveTo(cx+1,cy+8,cx-2,cy+24);x.stroke();
    // cejas, pómulos y surcos
    x.strokeStyle=D(.6*k3);x.lineWidth=7;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(cx+sd*14,cy-50+sd*R(10)*3);x.quadraticCurveTo(cx+sd*34,cy-62,cx+sd*52,cy-46);x.stroke()});
    x.lineWidth=5;x.strokeStyle=D(.45*k3);[-1,1].forEach(sd=>{x.beginPath();x.moveTo(cx+sd*24,cy+18);x.quadraticCurveTo(cx+sd*36,cy+48,cx+sd*22,cy+72);x.stroke()});
    // contorno sin cerrar
    x.strokeStyle=D(.8*k3);x.lineWidth=9;x.beginPath();for(let i=0;i<=40;i++){const a=-1.25+i/40*(Math.PI*2-.9),jit=(R(30+i)-.5)*6;const px=cx+Math.cos(a+Math.PI/2)*(78+jit),py=cy-6+Math.sin(a+Math.PI/2)*(112+jit);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    // pelo: trazos oscuros arriba
    x.strokeStyle=D(.35*k3);x.lineWidth=5;for(let i=0;i<9;i++){const a=-2.6+i*.18;x.beginPath();x.moveTo(cx+Math.cos(a)*70,cy-8+Math.sin(a)*104);x.lineTo(cx+Math.cos(a)*92,cy-8+Math.sin(a)*128);x.stroke()}}
  if(F.glasses){const kg=ez(k,.55,.95);if(kg>0){const ex=30+R(1)*7,ey=-22+R(2)*8;x.strokeStyle=D(.92*kg);x.lineWidth=8;[-1,1].forEach(sd=>{x.beginPath();x.ellipse(cx+sd*ex,cy+ey+sd*R(4)*4,27,22,0,0,7);x.stroke()});
    x.beginPath();x.moveTo(cx-ex+27,cy+ey-2);x.quadraticCurveTo(cx,cy+ey-12,cx+ex-27,cy+ey+2);x.stroke();x.lineWidth=6;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(cx+sd*(ex+27),cy+ey-4);x.lineTo(cx+sd*80,cy+ey-8);x.stroke()})}}}
function faceOnFloor(x,F,k,o={}){if(k<=0)return;faceArt(fcv,F,k);const hpx=F.s*FPX,wpx=hpx*.8;x.save();x.translate(fxp(F.x),fzp(F.z));x.rotate(F.a);x.globalAlpha=o.a??1;x.filter='blur(1.2px)';x.drawImage(FCV,-wpx/2,-hpx/2,wpx,hpx);x.restore()}
// ---------- formas que se repiten ----------
function jagPoly(x0,z0,x1,z1,seed,amp=.018,step=.04){const P=[],E=[[x0,z1,x1,z1],[x1,z1,x1,z0],[x1,z0,x0,z0],[x0,z0,x0,z1]];
  E.forEach(([a,b,c,d],e)=>{const L=Math.hypot(c-a,d-b),n=Math.max(2,Math.round(L/step));for(let i=0;i<n;i++){const k=i/n,px=lerp(a,c,k),pz=lerp(b,d,k),nx=(d-b)/L,nz=-(c-a)/L,j=(hash(seed+e*31+i*1.7)-.5)*2*amp;P.push([px+nx*j,pz+nz*j])}});return P}
const tracePoly=(x,P)=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(fxp(p[0]),fzp(p[1])):x.moveTo(fxp(p[0]),fzp(p[1])));x.closePath()};
const HOLEP=jagPoly(HOLE.x0,HOLE.z0,HOLE.x1,HOLE.z1,401,.025,.035),PATCHP=jagPoly(PATCH.x0,PATCH.z0,PATCH.x1,PATCH.z1,433,.02,.05);
// la grieta: recorre el contorno de la tumba desde la cabecera (detrás de la cara) por los dos lados hasta los pies
const GRAVEP=(()=>{const g=GRAVE,P=[],add=(a,b,c,d,s)=>{const L=Math.hypot(c-a,d-b),n=Math.round(L/.028);for(let i=0;i<n;i++){const k=i/n,nx=(d-b)/L,nz=-(c-a)/L,j=(hash(s+i*1.37)-.5)*.026+(hash(s+Math.floor(i/5)*3.1)-.5)*.02;P.push([lerp(a,c,k)+nx*j,lerp(b,d,k)+nz*j])}};
  const mx=(g.x0+g.x1)/2;add(mx,g.z1,g.x1,g.z1,1);add(g.x1,g.z1,g.x1,g.z0,2);add(g.x1,g.z0,mx,g.z0,3);add(mx,g.z0,g.x0,g.z0,4);add(g.x0,g.z0,g.x0,g.z1,5);add(g.x0,g.z1,mx,g.z1,6);return P})();
function crackDraw(x,p,lit){const n=GRAVEP.length,half=n/2,m=Math.floor(half*clamp(p));if(m<1)return;x.save();x.lineCap='round';x.lineJoin='round';
  const run=(dir)=>{const pts=[];for(let i=0;i<=m;i++){const q=dir>0?GRAVEP[i%n]:GRAVEP[(n-i)%n];pts.push(q)}return pts};
  [1,-1].forEach(dir=>{const pts=run(dir);x.strokeStyle='rgba(225,220,208,.3)';x.lineWidth=4.5;x.beginPath();pts.forEach((q,i)=>i?x.lineTo(fxp(q[0])+1,fzp(q[1])+1):x.moveTo(fxp(q[0])+1,fzp(q[1])+1));x.stroke();
    x.strokeStyle='rgba(18,14,12,.95)';x.lineWidth=2.6;x.beginPath();pts.forEach((q,i)=>i?x.lineTo(fxp(q[0]),fzp(q[1])):x.moveTo(fxp(q[0]),fzp(q[1])));x.stroke();
    // grietas finas que se ramifican
    x.lineWidth=1.1;x.strokeStyle='rgba(30,26,22,.7)';for(let i=6;i<pts.length;i+=11){const q=pts[i],a=hash(i*7.1+dir)*6.28,l=.03+hash(i*3.3)*.05;x.beginPath();x.moveTo(fxp(q[0]),fzp(q[1]));x.lineTo(fxp(q[0]+Math.cos(a)*l),fzp(q[1]+Math.sin(a)*l));x.stroke()}});
  x.restore()}
// ---------- estado del suelo en cada momento ----------
// fs: {mo, u, faces:{id:k}, wet, crater, trowel, patch, hole, holeD, refill, refillWet, crack, sink, dirt, prints, shadows:[[x,z,r,a]]}
function floorAlbedo(fs){const x=fa;x.globalCompositeOperation='source-over';x.globalAlpha=1;x.filter='none';x.drawImage(FBASE,0,0);
  // humedad de fregar (oscurece el cemento alrededor de la mancha)
  if(fs.wet>0){const p=[fxp(FACES.F1.x),fzp(FACES.F1.z)],r=.42*FPX,gr=x.createRadialGradient(p[0],p[1],r*.2,p[0],p[1],r);gr.addColorStop(0,`rgba(40,36,32,${.32*fs.wet})`);gr.addColorStop(1,'rgba(40,36,32,0)');x.fillStyle=gr;x.fillRect(p[0]-r,p[1]-r,2*r,2*r)}
  // tierra pisada alrededor del agujero y del montón
  if(fs.dirt>0){x.save();x.globalAlpha=fs.dirt;for(let i=0;i<70;i++){const a=hash(i*3.3)*6.28,r=.15+hash(i*5.5)*.6,px=lerp(PILE.x,(HOLE.x0+HOLE.x1)/2,hash(i*2.1))+Math.cos(a)*r*.6,pz=lerp(PILE.z,(HOLE.z0+HOLE.z1)/2,hash(i*2.1))+Math.sin(a)*r*.5,rr=(.03+hash(i*9.9)*.08)*FPX;
      const gr=x.createRadialGradient(fxp(px),fzp(pz),0,fxp(px),fzp(pz),rr);gr.addColorStop(0,'rgba(70,58,44,.5)');gr.addColorStop(1,'rgba(70,58,44,0)');x.fillStyle=gr;x.fillRect(fxp(px)-rr,fzp(pz)-rr,2*rr,2*rr)}
    // pisadas de tierra hacia la puerta
    for(let i=0;i<9;i++){const k=i/8,px=lerp(-.7,.85,k)+(i%2?.07:-.07),pz=lerp(2.3,3.45,k*k);x.save();x.translate(fxp(px),fzp(pz));x.rotate(-.9+k*.5);x.fillStyle='rgba(60,50,40,.35)';x.beginPath();x.ellipse(0,0,10,22,0,0,7);x.fill();x.restore()}x.restore()}
  // las caras que ya están (y la que se está formando)
  for(const id in fs.faces){const F=FACES[id];if(id==='R1'||(fs.patch&&id==='F1'))continue;faceOnFloor(x,F,fs.faces[id])}
  // lo picado: cráter con trozos sueltos
  if(fs.crater>0){const F=FACES.F1,r=fs.crater;x.save();x.translate(fxp(F.x),fzp(F.z));for(let i=0;i<34;i++){const a=i/34*6.28,rr=r*FPX*(.75+.45*hash(i*3.7));x.fillStyle=`rgba(${110+hash(i)*60|0},${104+hash(i)*56|0},${96+hash(i)*50|0},.9)`;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);x.lineTo(Math.cos(a+.2)*rr*.9,Math.sin(a+.2)*rr*.9);x.fill()}
    const gr=x.createRadialGradient(0,0,0,0,0,r*FPX);gr.addColorStop(0,'rgba(40,36,30,.75)');gr.addColorStop(.7,'rgba(70,64,56,.4)');gr.addColorStop(1,'rgba(70,64,56,0)');x.fillStyle=gr;x.beginPath();x.arc(0,0,r*FPX,0,7);x.fill();
    for(let i=0;i<26;i++){const a=hash(i*5.3)*6.28,rr=(r+.04+hash(i*2.2)*.18)*FPX;x.fillStyle=`rgba(${190+hash(i)*30|0},${186+hash(i)*28|0},${176+hash(i)*24|0},.85)`;x.fillRect(Math.cos(a)*rr,Math.sin(a)*rr,3+hash(i*4.4)*6,2+hash(i*6.6)*5)}x.restore()}
  // el parche de cemento nuevo (mojado = oscuro y con brillo; seco = más claro); la llana va alisándolo
  if(fs.patch){const F=FACES.F1,w=.34*FPX,h=.3*FPX;x.save();x.translate(fxp(F.x),fzp(F.z));const wet=fs.patchWet??1;x.fillStyle=`rgb(${lerp(172,104,wet)|0},${lerp(168,100,wet)|0},${lerp(160,94,wet)|0})`;
    x.beginPath();for(let i=0;i<24;i++){const a=i/24*6.28,rr=1+.08*(hash(i*7.7)-.5);i?x.lineTo(Math.cos(a)*w*rr,Math.sin(a)*h*rr):x.moveTo(Math.cos(a)*w*rr,Math.sin(a)*h*rr)}x.closePath();x.fill();
    x.strokeStyle=`rgba(40,36,32,${.5-.2*wet})`;x.lineWidth=2;x.stroke();
    const sm=fs.smooth??1;x.save();x.clip();for(let i=0;i<40;i++){const px=(hash(i*3.1)-.5)*2*w,py=(hash(i*4.7)-.5)*2*h;if((px/w+1)/2>sm){x.fillStyle=`rgba(${wet>.5?60:120},${wet>.5?56:116},${wet>.5?52:110},.6)`;x.beginPath();x.arc(px,py,4+hash(i)*7,0,7);x.fill()}}
    x.strokeStyle=`rgba(255,255,255,${.06+.1*wet})`;x.lineWidth=9;for(let i=0;i<8;i++){if(i/8>sm)break;x.beginPath();x.arc(-w+i*w*.28,-h*.2,h*.9,-.6,.9);x.stroke()}x.restore();x.restore()}
  if(fs.patch&&fs.faces.F1&&fs.faceOnPatch)faceOnFloor(x,FACES.F1,fs.faces.F1);
  // el parche del agujero rellenado
  if(fs.refill){const wet=fs.refillWet??0;x.save();tracePoly(x,PATCHP);x.fillStyle=`rgb(${lerp(176,98,wet)|0},${lerp(172,94,wet)|0},${lerp(162,88,wet)|0})`;x.fill();x.strokeStyle=`rgba(40,36,32,${.55-.2*wet})`;x.lineWidth=2.4;x.stroke();
    x.clip();x.strokeStyle=`rgba(255,255,255,${.05+.1*wet})`;x.lineWidth=10;for(let i=0;i<9;i++){x.beginPath();x.arc(fxp(PATCH.x0)+i*20,fzp(PATCH.z1)+40+hash(i)*60,60,-.8,.8);x.stroke()}x.restore();
    if(fs.faces.R1)faceOnFloor(x,FACES.R1,fs.faces.R1)}
  // el borde roto alrededor del agujero (cemento partido)
  if(fs.hole){x.save();tracePoly(x,HOLEP);x.lineWidth=14;x.strokeStyle='rgba(120,112,100,.55)';x.stroke();x.lineWidth=5;x.strokeStyle='rgba(60,52,44,.7)';x.stroke();x.restore()}
  // sombras del hombre y de lo que hay en el suelo
  (fs.shadows||[]).forEach(([sx,sz,r,a])=>{const rr=r*FPX,gr=x.createRadialGradient(fxp(sx),fzp(sz),0,fxp(sx),fzp(sz),rr);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(fxp(sx)-rr,fzp(sz)-rr,2*rr,2*rr)});
  return FA}
function floorLightKey(env){return 'floor_'+env.mode}
function sunExtra(p){// mancha de sol que entra por la ventana (de día): el rayo hacia el sol pasa por el hueco de la ventana y no lo tapa la encimera
  const d=vN([-.62,.62,.12]),t=(KX0-p[0])/d[0],y=p[1]+d[1]*t,z=p[2]+d[2]*t;if(t<=0)return 0;const yc=p[1]+d[1]*((CT.x1-p[0])/d[0]);if(p[0]>CT.x1&&yc<CT.h+.02)return 0;
  const e=(a,lo,hi,s)=>clamp((a-lo)/s)*clamp((hi-a)/s);let bar=1;for(let i=1;i<5;i++){const zb=lerp(WIN.z0,WIN.z1,i/5);bar*=clamp(Math.abs(z-zb)/.018)}bar*=clamp(Math.abs(y-(WIN.y0+WIN.y1)/2)/.016);
  return .42*e(y,WIN.y0,WIN.y1,.06)*e(z,WIN.z0,WIN.z1,.06)*(.25+.75*bar)}
function floorLit(fs,env){const A=floorAlbedo(fs);const lm=lightMap(floorLightKey(env),FW,FH,(i,j)=>[KX0+i/FPX,0,KZ1-j/FPX],env,env.mode==='day'?sunExtra:null);bake(FLOOR,A,lm,FW,FH);
  const x=floorx;x.filter='none';x.globalAlpha=1;
  // la grieta se dibuja encima con su propia luz (es una raja: negra)
  if(fs.crack>0)crackDraw(x,fs.crack);
  // el agujero y la losa hundida: se recortan del suelo (debajo se ve la tierra)
  if(fs.hole){x.save();x.globalCompositeOperation='destination-out';tracePoly(x,HOLEP);x.fill();x.restore()}
  if(fs.sink>0){slabx.globalCompositeOperation='copy';slabx.drawImage(FLOOR,0,0);slabx.globalCompositeOperation='destination-in';tracePoly(slabx,GRAVEP);slabx.fill();slabx.globalCompositeOperation='source-over';
    x.save();x.globalCompositeOperation='destination-out';tracePoly(x,GRAVEP);x.fill();x.restore()}
  return FLOOR}
// ---------- paredes horneadas ----------
const WPX=110;
function wallAlbedo(key,w,h,fn){return txc('wa_'+key,Math.round(w*WPX),Math.round(h*WPX),(x,pw,ph)=>fn(x,pw,ph))}
function whitewash(x,w,h,seed,zocH=.5){x.fillStyle='rgb(206,202,190)';x.fillRect(0,0,w,h);
  for(let i=0;i<160;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h,r=10+hash(seed+i*2.3)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,hash(seed+i)<.6?'rgba(120,110,95,.08)':'rgba(255,255,250,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<2500;i++){x.fillStyle=`rgba(60,55,50,${.04+.06*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*w,hash(seed+i*6.7)*h,1.5,1.5)}
  // zócalo pintado (gris verdoso) y humedad que sube del suelo
  const zh=zocH*WPX;x.fillStyle='rgb(108,116,108)';x.fillRect(0,h-zh,w,zh);x.fillStyle='rgba(40,44,40,.5)';x.fillRect(0,h-zh-2,w,3);
  for(let i=0;i<14;i++){const px=hash(seed+i*9.1)*w,r=30+hash(seed+i*4.3)*70,gr=x.createRadialGradient(px,h-zh,0,px,h-zh,r);gr.addColorStop(0,'rgba(90,84,70,.16)');gr.addColorStop(1,'rgba(90,84,70,0)');x.fillStyle=gr;x.fillRect(px-r,h-zh-r,2*r,2*r)}}
function bakedWall(key,albedo,P,env){const w=albedo.width,h=albedo.height,ck='bw_'+key+'_'+env.mode;if(TXC[ck])return TXC[ck];const [c]=OFF(w,h);bake(c,albedo,lightMap('lm_'+key+'_'+env.mode,w,h,P,env),w,h);TXC[ck]=c;return c}
// pared del fondo (z = KZ1): con el hueco de la puerta transparente
function backWallAlb(){return wallAlbedo('back',KX1-KX0,KH,(x,w,h)=>{whitewash(x,w,h,11);const X=v=>(v-KX0)*WPX,Y=v=>(KH-v)*WPX;
  // hollín sobre la chimenea
  const gr=x.createRadialGradient(X((HE.x0+HE.x1)/2),Y(1.9),10,X((HE.x0+HE.x1)/2),Y(1.9),140);gr.addColorStop(0,'rgba(40,36,30,.28)');gr.addColorStop(1,'rgba(40,36,30,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  // cerco de la puerta (marco de madera pintado)
  x.fillStyle='rgb(92,70,48)';x.fillRect(X(DR.x0)-9,Y(DR.h)-9,X(DR.x1)-X(DR.x0)+18,Y(0)-Y(DR.h)+9);x.clearRect(X(DR.x0),Y(DR.h),X(DR.x1)-X(DR.x0),Y(0)-Y(DR.h)+1);
  // interruptor de baquelita
  x.fillStyle='rgb(220,214,196)';x.fillRect(X(SWITCH[0])-8,Y(SWITCH[1])-11,16,22);x.fillStyle='rgb(150,140,120)';x.fillRect(X(SWITCH[0])-2,Y(SWITCH[1])-5,4,10);
  // calendario de abril de 1997 (los días tachados los pinta la escena)
  })}
function leftWallAlb(){return wallAlbedo('left',KZ1-KZ0,KH,(x,w,h)=>{whitewash(x,w,h,29);const X=z=>(z-KZ0)*WPX,Y=v=>(KH-v)*WPX;
  // azulejos sobre la encimera
  x.fillStyle='rgb(222,224,214)';x.fillRect(X(CT.z0),Y(1.56),X(CT.z1)-X(CT.z0),Y(CT.h)-Y(1.56));x.strokeStyle='rgba(90,90,84,.45)';x.lineWidth=1.4;
  for(let z=CT.z0;z<=CT.z1+1e-6;z+=.15){x.beginPath();x.moveTo(X(z),Y(1.56));x.lineTo(X(z),Y(CT.h));x.stroke()}for(let y=CT.h;y<=1.561;y+=.15){x.beginPath();x.moveTo(X(CT.z0),Y(y));x.lineTo(X(CT.z1),Y(y));x.stroke()}
  for(let i=0;i<20;i++){const z=CT.z0+hash(i*3.3)*(CT.z1-CT.z0),y=CT.h+hash(i*5.1)*.7;x.fillStyle='rgba(30,60,120,.35)';x.fillRect(X(z)+3,Y(y)+3,10,10)}
  // grasa y hollín encima del fogón
  const gr=x.createRadialGradient(X((COOK.z0+COOK.z1)/2),Y(1.3),5,X((COOK.z0+COOK.z1)/2),Y(1.5),90);gr.addColorStop(0,'rgba(60,50,30,.25)');gr.addColorStop(1,'rgba(60,50,30,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  // hueco de la ventana (transparente: detrás va lo de fuera)
  x.fillStyle='rgb(150,140,124)';x.fillRect(X(WIN.z0)-6,Y(WIN.y1)-6,X(WIN.z1)-X(WIN.z0)+12,Y(WIN.y0)-Y(WIN.y1)+12);x.clearRect(X(WIN.z0),Y(WIN.y1),X(WIN.z1)-X(WIN.z0),Y(WIN.y0)-Y(WIN.y1))})}
function rightWallAlb(){return wallAlbedo('right',KZ1-KZ0,KH,(x,w,h)=>{whitewash(x,w,h,47);
  // un cuadro de la Virgen y un almanaque viejo
  const X=z=>(KZ1-z)*WPX,Y=v=>(KH-v)*WPX;x.fillStyle='rgb(70,50,30)';x.fillRect(X(2.2),Y(1.9),X(1.75)-X(2.2),Y(1.4)-Y(1.9));x.fillStyle='rgb(150,120,90)';x.fillRect(X(2.2)+5,Y(1.9)+5,X(1.75)-X(2.2)-10,Y(1.4)-Y(1.9)-10)})}
function ceilAlb(){return wallAlbedo('ceil',KX1-KX0,KZ1-KZ0,(x,w,h)=>{x.fillStyle='rgb(196,192,180)';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=`rgba(60,50,40,${.05*hash(i)})`;x.fillRect(hash(i*3)*w,hash(i*5)*h,30,6)}
  x.fillStyle='rgba(30,26,20,.12)';for(let i=0;i<5;i++)x.fillRect(0,i*h/5+20,w,14)})}
// ---------- dibujos de pared ----------
function clockFace(x,sec){x.fillStyle='#efece2';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#2a2018';x.lineWidth=10;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.strokeStyle='#202020';x.beginPath();x.moveTo(100+Math.sin(a)*76,100-Math.cos(a)*76);x.lineTo(100+Math.sin(a)*88,100-Math.cos(a)*88);x.stroke()}
  const h=Math.floor(sec/3600),m=Math.floor(sec/60)%60,s=sec%60;const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=10;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*46,100-Math.cos(ha)*46);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*70,100-Math.cos(ma)*70);x.stroke();
  x.strokeStyle='#a02020';x.lineWidth=2.5;const sa=Math.floor(s)/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
function calApril(x,w,h,day){x.fillStyle='#f1eee2';x.fillRect(0,0,w,h);x.fillStyle='#b8281e';x.fillRect(0,0,w,64);x.fillStyle='#fff';x.font='bold 26px Inter';x.textAlign='center';x.fillText('ABRIL 1997',w/2,42);
  x.font='15px Inter';const first=1;for(let d=1;d<=30;d++){const k=d+first-1,c=k%7,r=Math.floor(k/7);x.fillStyle=c===6?'#b8281e':'#333';x.fillText(String(d),18+c*27,92+r*32);
    if(d<day){x.strokeStyle='rgba(30,30,30,.7)';x.lineWidth=2.2;x.beginPath();x.moveTo(8+c*27,78+r*32);x.lineTo(28+c*27,98+r*32);x.stroke()}}
  x.fillStyle='#555';x.font='12px Inter';x.fillText('FERRETERÍA · ULTRAMARINOS',w/2,h-12)}
const wallTex2=(P4,w,h,fn,Lf)=>(g,K,it)=>texQuad(g,K,P4,w,h,fn,{L:Lf(it),fk:0,fc:[0,0,0]});
const onWall=(x0,x1,y0,y1,z)=>[[x0,y1,z],[x1,y1,z],[x0,y0,z],[x1,y0,z]];
const onWallL=(z0,z1,y0,y1,x)=>[[x,y1,z0],[x,y1,z1],[x,y0,z0],[x,y0,z1]];
function polyFill(g,K,pts,col){const s=pts.map(p=>K.P(...p));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
// cilindro (cubo, bombona): elipses de la tapa y del fondo unidas
function cylItem(Q,x,z,y0,y1,r0,r1,col,o={}){const c=[x,(y0+y1)/2,z];Q.push({p:[[x-r0,y0,z],[x+r0,y0,z],[x,y1,z]],c:[0,0,0],a:0,bias:o.bias||0,f:(g,K,it)=>{const L=(o.lit?o.lit(c):it.L);
  const ring=(y,r)=>{const o2=[];for(let i=0;i<20;i++){const a=i/20*Math.PI*2,p=K.P(x+Math.cos(a)*r,y,z+Math.sin(a)*r);if(!p)return null;o2.push(p)}return o2};const A=ring(y0,r0),B=ring(y1,r1);if(!A||!B)return;
  const all=A.concat(B),xs=all.map(p=>p[0]);const mn=Math.min(...xs),mx=Math.max(...xs);
  // cuerpo: casco convexo aproximado (los dos anillos y el contorno)
  const hull=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of pts.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))};
  const H=hull(all),gr=g.createLinearGradient(mn,0,mx,0);gr.addColorStop(0,rgbm(col,.55*L));gr.addColorStop(.4,rgbm(col,1.05*L));gr.addColorStop(1,rgbm(col,.5*L));g.fillStyle=gr;g.beginPath();H.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  if(o.top!==false){g.fillStyle=o.topCol?rgbm(o.topCol,L):rgbm(col,.35*L);g.beginPath();B.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle=rgbm(col,1.2*L);g.lineWidth=Math.max(1,K.F*.008/it.d);g.stroke()}
  if(o.post)o.post(g,K,L)}})}
// ---------- el mundo de la cocina ----------
// ks: {mo,u,mode, door (ángulo), light (0/1), fs (estado del suelo), man, props:[fn(Q,lit)], clock (segundos), day (día del calendario)}
function kitchenWorld(ks){const QB=[],Q=[],env=kitchenEnv(ks.mode),lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08,.02,1.35);ks.lit=lit;
  const LB=(key,alb,P)=>bakedWall(key,alb,P,env);
  // paredes y techo (horneados)
  const bw=LB('back',backWallAlb(),(i,j)=>[KX0+i/WPX,KH-j/WPX,KZ1]);
  QB.push({p:[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX1,0,KZ1],[KX0,0,KZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX0,0,KZ1],[KX1,0,KZ1]],bw.width,bw.height,x=>x.drawImage(bw,0,0),false)});
  const lw=LB('left',leftWallAlb(),(i,j)=>[KX0,KH-j/WPX,KZ0+i/WPX]);
  QB.push({p:[[KX0,KH,KZ0],[KX0,KH,KZ1],[KX0,0,KZ1],[KX0,0,KZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX0,KH,KZ0],[KX0,KH,KZ1],[KX0,0,KZ0],[KX0,0,KZ1]],lw.width,lw.height,x=>x.drawImage(lw,0,0),false)});
  const rw=LB('right',rightWallAlb(),(i,j)=>[KX1,KH-j/WPX,KZ1-i/WPX]);
  QB.push({p:[[KX1,KH,KZ1],[KX1,KH,KZ0],[KX1,0,KZ0],[KX1,0,KZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX1,KH,KZ1],[KX1,KH,KZ0],[KX1,0,KZ1],[KX1,0,KZ0]],rw.width,rw.height,x=>x.drawImage(rw,0,0),false)});
  const cw=LB('ceil',ceilAlb(),(i,j)=>[KX0+i/WPX,KH,KZ1-j/WPX]);
  QB.push({p:[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX1,KH,KZ0],[KX0,KH,KZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX0,KH,KZ0],[KX1,KH,KZ0]],cw.width,cw.height,x=>x.drawImage(cw,0,0),false)});
  // lo de detrás de la puerta (pasillo al patio, oscuro) y de la ventana
  const outL=ks.mode==='day'?1:ks.mode==='lit'?.12:.05;
  QB.push({p:[[DR.x0-.3,0,KZ1+1.4],[DR.x1+.3,0,KZ1+1.4],[DR.x1+.3,2.3,KZ1+1.4]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{polyFill(g,K,[[DR.x0-.3,0,KZ1],[DR.x1+.3,0,KZ1],[DR.x1+.3,0,KZ1+1.5],[DR.x0-.3,0,KZ1+1.5]],rgbm([110,104,96],outL*.8));
    polyFill(g,K,[[DR.x0-.3,0,KZ1+1.5],[DR.x1+.3,0,KZ1+1.5],[DR.x1+.3,2.4,KZ1+1.5],[DR.x0-.3,2.4,KZ1+1.5]],rgbm([150,146,136],outL*.7));polyFill(g,K,[[DR.x0-.3,0,KZ1],[DR.x0-.3,0,KZ1+1.5],[DR.x0-.3,2.4,KZ1+1.5],[DR.x0-.3,2.4,KZ1]],rgbm([130,126,118],outL*.6))}});
  QB.push({p:[[KX0-.5,WIN.y0,WIN.z0],[KX0-.5,WIN.y1,WIN.z1],[KX0-.5,WIN.y0,WIN.z1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{const day=ks.mode==='day';polyFill(g,K,onWallL(WIN.z0-.2,WIN.z1+.2,WIN.y0-.3,WIN.y1+.4,KX0-.4).slice(0,2).concat(onWallL(WIN.z0-.2,WIN.z1+.2,WIN.y0-.3,WIN.y1+.4,KX0-.4).slice(2).reverse()),day?'rgb(250,250,246)':ks.mode==='ir'?'rgb(14,14,14)':'rgb(8,10,14)');
    if(day){polyFill(g,K,[[KX0-.38,WIN.y0-.3,WIN.z0-.2],[KX0-.38,WIN.y0-.3,WIN.z1+.2],[KX0-.38,WIN.y0+.25,WIN.z1+.2],[KX0-.38,WIN.y0+.1,WIN.z0-.2]],'rgb(170,170,160)')}}});
  // el suelo
  const FL=floorLit(ks.fs,env);
  if(ks.fs.hole||ks.fs.sink>0)QB.push({p:[[KX0,-1,0],[KX1,-1,0],[0,-1,KZ1]],c:[0,0,0],a:0,bias:-9,nocull:1,f:(g,K)=>pitDraw(g,K,ks,env,lit)});
  QB.push({p:[[KX0,0,KZ1],[KX1,0,KZ1],[KX1,0,KZ0],[KX0,0,KZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>{texQuad(g,K,[[KX0,0,KZ1],[KX1,0,KZ1],[KX0,0,KZ0],[KX1,0,KZ0]],FW,FH,x=>x.drawImage(FL,0,0),false);if(ks.underFloor)ks.underFloor(g,K)}});
  furniture(Q,ks,env,lit);
  (ks.props||[]).forEach(f=>f(Q,lit,env));
  return {QB,Q,env,lit}}
// ---------- el agujero (tierra) y la losa hundida ----------
function pitDraw(g,K,ks,env,lit){const fs=ks.fs;
  if(fs.hole){const d=fs.holeD??HOLE.d,h=HOLE,cx=(h.x0+h.x1)/2,cz=(h.z0+h.z1)/2;const L=y=>clamp(lightAt(env,cx,y,cz)*.9,.02,1.2),soil=[96,80,62];
    // paredes de tierra (las que miran a la cámara) y el fondo
    const wl=(P,k)=>{const yy=(P[0][1]+P[2][1])/2,col=rgbm(soil,L(yy)*k);polyFill(g,K,P,col)};
    polyFill(g,K,[[h.x0-.04,-d,h.z0-.04],[h.x1+.04,-d,h.z0-.04],[h.x1+.04,-d,h.z1+.04],[h.x0-.04,-d,h.z1+.04]],rgbm(soil,L(-d)*.55));
    for(let s=0;s<4;s++){const y0=-d*s/4,y1=-d*(s+1)/4,k=lerp(.9,.45,s/3);
      wl([[h.x0-.04,y0,h.z1+.04],[h.x1+.04,y0,h.z1+.04],[h.x1+.04,y1,h.z1+.04],[h.x0-.04,y1,h.z1+.04]],k*.95);
      wl([[h.x0-.04,y0,h.z0-.04],[h.x0-.04,y0,h.z1+.04],[h.x0-.04,y1,h.z1+.04],[h.x0-.04,y1,h.z0-.04]],k*.8);
      wl([[h.x1+.04,y0,h.z0-.04],[h.x1+.04,y0,h.z1+.04],[h.x1+.04,y1,h.z1+.04],[h.x1+.04,y1,h.z0-.04]],k*.7);
      wl([[h.x0-.04,y0,h.z0-.04],[h.x1+.04,y0,h.z0-.04],[h.x1+.04,y1,h.z0-.04],[h.x0-.04,y1,h.z0-.04]],k*.7)}
    // la capa de cemento cortada (gris) en el borde de arriba y piedras en la tierra
    const lip=[[h.x0-.04,0,h.z1+.04],[h.x1+.04,0,h.z1+.04],[h.x1+.04,-.09,h.z1+.04],[h.x0-.04,-.09,h.z1+.04]];polyFill(g,K,lip,rgbm([150,146,138],L(0)*.9));
    polyFill(g,K,[[h.x0-.04,0,h.z0-.04],[h.x0-.04,0,h.z1+.04],[h.x0-.04,-.09,h.z1+.04],[h.x0-.04,-.09,h.z0-.04]],rgbm([150,146,138],L(0)*.75));
    for(let i=0;i<26;i++){const px=lerp(h.x0,h.x1,hash(i*3.1)),py=-d*hash(i*5.7),q=K.P(px,py,h.z1+.035);if(!q)continue;const r=K.F*(.008+.014*hash(i))/q[2];g.fillStyle=rgbm([130,120,104],L(py)*.8);g.beginPath();g.ellipse(q[0],q[1],r*1.3,r,0,0,7);g.fill()}
    if(ks.pitExtra)ks.pitExtra(g,K,L)}
  if(fs.sink>0){const s=fs.sink,G=GRAVE;const L0=clamp(lightAt(env,(G.x0+G.x1)/2,0,(G.z0+G.z1)/2),.02,1.2);
    // el hueco que deja la losa: oscuro, y la losa (con la cara) un poco más abajo
    polyFill(g,K,GRAVEP.map(p=>[p[0],0,p[1]]),'rgb(6,5,4)');
    texQuad(g,K,[[KX0,-s,KZ1],[KX1,-s,KZ1],[KX0,-s,KZ0],[KX1,-s,KZ0]],FW,FH,x=>{x.drawImage(SLAB,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,FW,FH);x.globalCompositeOperation='source-over'},false)}}
// ---------- muebles y cosas fijas ----------
function furniture(Q,ks,env,lit){const Lp=p=>lit(p);
  // chimenea: base, jambas, hogar con hollín, repisa, campana y cañón hasta el techo
  const stone=[176,170,158];cube(Q,S0,HE.x0,HE.x1,0,HE.hb,HE.z0,KZ1-.005,stone.map(v=>v*.9));
  cube(Q,S0,HE.x0,HE.x0+.16,HE.hb,HE.my,HE.z0+.04,KZ1-.005,stone);cube(Q,S0,HE.x1-.16,HE.x1,HE.hb,HE.my,HE.z0+.04,KZ1-.005,stone);
  Q.push({p:[[HE.x0+.16,HE.hb,KZ1-.01],[HE.x1-.16,HE.hb,KZ1-.01],[HE.x0+.16,HE.my,KZ1-.01]],c:[0,0,0],a:0,bias:-.05,f:(g,K)=>{const P=[[HE.x0+.16,HE.my,KZ1-.008],[HE.x1-.16,HE.my,KZ1-.008],[HE.x1-.16,HE.hb,KZ1-.008],[HE.x0+.16,HE.hb,KZ1-.008]];polyFill(g,K,P,rgbm([26,22,18],Lp([HE.x0+.5,.6,KZ1])));
    // ceniza y dos troncos a medio quemar
    polyFill(g,K,[[HE.x0+.2,HE.hb+.002,KZ1-.4],[HE.x1-.2,HE.hb+.002,KZ1-.4],[HE.x1-.2,HE.hb+.002,KZ1-.05],[HE.x0+.2,HE.hb+.002,KZ1-.05]],rgbm([110,104,96],Lp([HE.x0+.5,.2,KZ1-.2])));
    lineItemNow(g,K,[[HE.x0+.3,HE.hb+.05,KZ1-.25],[HE.x1-.35,HE.hb+.06,KZ1-.2]],[40,30,22],.07,Lp([HE.x0+.5,.2,KZ1-.2]));lineItemNow(g,K,[[HE.x0+.4,HE.hb+.1,KZ1-.15],[HE.x1-.25,HE.hb+.09,KZ1-.3]],[52,40,28],.06,Lp([HE.x0+.5,.2,KZ1-.2]))}});
  cube(Q,S0,HE.x0-.06,HE.x1+.06,HE.my,HE.my+.05,HE.z0-.04,KZ1-.005,[120,92,64],{bias:.02});
  Q.push({p:[[HE.x0,HE.my+.05,HE.z0+.02],[HE.x1,HE.my+.05,HE.z0+.02],[HE.x0+.12,1.78,KZ1-.22]],c:stone.map(v=>v*.95),bias:.01});
  Q.push({p:[[HE.x0,HE.my+.05,HE.z0+.02],[HE.x1,HE.my+.05,HE.z0+.02],[HE.x1-.12,1.78,KZ1-.22],[HE.x0+.12,1.78,KZ1-.22]],c:[198,194,182],bias:.01});
  [[HE.x0,HE.x0+.12],[HE.x1,HE.x1-.12]].forEach(([a,b])=>Q.push({p:[[a,HE.my+.05,HE.z0+.02],[b,1.78,KZ1-.22],[b,1.78,KZ1],[a,HE.my+.05,KZ1]],c:[180,176,164]}));
  cube(Q,S0,HE.x0+.12,HE.x1-.12,1.78,KH,KZ1-.22,KZ1-.004,[198,194,182]);
  // en la repisa: dos platos, una aceitera y una foto
  [[HE.x0+.15,.18],[HE.x0+.45,.16]].forEach(([x,r])=>Q.push({p:onWall(x-r/2,x+r/2,HE.my+.05,HE.my+.05+r,KZ1-.03).slice(0,3),c:[0,0,0],a:0,bias:.05,f:wallTex2(onWall(x-r/2,x+r/2,HE.my+.05,HE.my+.05+r,KZ1-.03),100,100,x2=>{x2.fillStyle='#e8e2d2';x2.beginPath();x2.arc(50,50,48,0,7);x2.fill();x2.strokeStyle='#3050a0';x2.lineWidth=6;x2.beginPath();x2.arc(50,50,36,0,7);x2.stroke()},it=>clamp(it.L,0,1.2))}));
  cylItem(Q,HE.x1-.25,KZ1-.12,HE.my+.05,HE.my+.2,.03,.02,[150,140,100],{lit:Lp});
  // reloj y calendario (entre la chimenea y la puerta)
  {const P4=onWall(CLOCK[0]-.15,CLOCK[0]+.15,CLOCK[1]-.15,CLOCK[1]+.15,KZ1-.02);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex2(P4,200,200,x=>clockFace(x,ks.clock||0),()=>clamp(Lp([CLOCK[0],CLOCK[1],KZ1-.1])*1.05,0,1.2))})}
  {const P4=onWall(-.17,.13,1.02,1.45,KZ1-.012);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.08,f:wallTex2(P4,200,286,x=>calApril(x,200,286,ks.day||7),()=>clamp(Lp([0,1.2,KZ1-.1])*1.05,0,1.2))})}
  // la puerta (madera, abre hacia dentro; bisagra a la derecha)
  {const a=ks.door||0,w=DR.x1-DR.x0,hx=DR.x1,hz=KZ1,ed=[hx-Math.cos(a)*w,hz-Math.sin(a)*w];const A=[ed[0],DR.h-.01,ed[1]],B=[hx,DR.h-.01,hz-.005],D=[ed[0],.01,ed[1]],C=[hx,.01,hz-.005];
    Q.push({p:[A,B,C,D],c:[110,84,58],bias:.06,f:(g,K,it)=>texQuad(g,K,[A,B,D,C],160,410,x=>{x.fillStyle='rgb(116,88,60)';x.fillRect(0,0,160,410);x.strokeStyle='rgba(40,28,18,.6)';x.lineWidth=4;x.strokeRect(14,14,132,170);x.strokeRect(14,206,132,190);
      for(let i=0;i<40;i++){x.fillStyle=`rgba(60,40,24,${.15*hash(i)})`;x.fillRect(hash(i*3)*160,0,2,410)}x.fillStyle='#c8b070';x.beginPath();x.arc(20,205,7,0,7);x.fill()},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})})}
  // frigorífico
  {const f=FRI;cube(Q,S0,f.x0,f.x1,0,f.h,f.z0,KZ1-.01,[214,212,204]);lineItem(Q,[[f.x0+.06,f.h-.12,f.z0-.012],[f.x0+.06,f.h-.45,f.z0-.012]],[150,150,146],.025,{bias:.03});lineItem(Q,[[f.x0,f.h-.5,f.z0-.005],[f.x1,f.h-.5,f.z0-.005]],[120,120,116],.008,{bias:.02})}
  // encimera: muebles bajos con cortinilla, encimera de azulejo, fregadero, fogón de butano y la ventana con rejas
  {const c=CT;cube(Q,S0,KX0+.005,c.x1,0,c.h-.04,c.z0,c.z1,[150,140,126],{sideR:(g,K,it,q)=>{texQuad(g,K,[[c.x1+.001,c.h-.05,c.z0],[c.x1+.001,c.h-.05,c.z1],[c.x1+.001,.02,c.z0],[c.x1+.001,.02,c.z1]],460,160,x=>{x.fillStyle='rgb(150,134,112)';x.fillRect(0,0,460,160);
      for(let i=0;i<46;i++){x.fillStyle=i%2?'rgba(60,40,30,.25)':'rgba(255,240,220,.08)';x.fillRect(i*10,0,6,160)}x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,0,460,6)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})}});
    cube(Q,S0,KX0+.005,c.x1+.02,c.h-.04,c.h,c.z0-.02,c.z1+.01,[224,222,212]);
    Q.push({p:[[KX0+.1,c.h+.002,SINK.z0],[c.x1-.08,c.h+.002,SINK.z0],[c.x1-.08,c.h+.002,SINK.z1]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{polyFill(g,K,[[KX0+.12,c.h+.003,SINK.z0],[c.x1-.08,c.h+.003,SINK.z0],[c.x1-.08,c.h+.003,SINK.z1],[KX0+.12,c.h+.003,SINK.z1]],rgbm([60,60,58],Lp([-1.8,.9,2.1])));
      lineItemNow(g,K,[[KX0+.08,c.h,(SINK.z0+SINK.z1)/2],[KX0+.08,c.h+.28,(SINK.z0+SINK.z1)/2],[KX0+.22,c.h+.3,(SINK.z0+SINK.z1)/2]],[170,170,166],.022,Lp([-1.9,1.1,2.1]))}});
    cube(Q,S0,KX0+.1,c.x1-.04,c.h,c.h+.1,COOK.z0,COOK.z1,[60,60,62],{bias:.02});
    Q.push({p:[[KX0+.15,c.h+.102,COOK.z0],[c.x1-.06,c.h+.102,COOK.z0],[c.x1-.06,c.h+.102,COOK.z1]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{[COOK.z0+.12,COOK.z1-.12].forEach(z=>{const s=[];for(let i=0;i<16;i++){const a=i/16*6.28,p=K.P(-1.81+Math.cos(a)*.08,c.h+.103,z+Math.sin(a)*.08);if(!p)return;s.push(p)}g.strokeStyle=rgbm([20,20,20],1);g.lineWidth=Math.max(1,K.F*.012/s[0][2]);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()})}});
    // rejas de la ventana
    for(let i=1;i<5;i++){const z=lerp(WIN.z0,WIN.z1,i/5);lineItem(Q,[[KX0+.02,WIN.y0,z],[KX0+.02,WIN.y1,z]],[40,40,40],.014,{bias:.04})}lineItem(Q,[[KX0+.02,(WIN.y0+WIN.y1)/2,WIN.z0],[KX0+.02,(WIN.y0+WIN.y1)/2,WIN.z1]],[40,40,40],.012,{bias:.04})}
  // bombona de butano (naranja) en el rincón
  cylItem(Q,BUT[0],BUT[1],0,.58,.15,.15,[200,110,40],{lit:Lp,topCol:[120,70,30],post:(g,K,L)=>{const a=K.P(BUT[0],.58,BUT[1]),b=K.P(BUT[0],.68,BUT[1]);if(a&&b){g.strokeStyle=rgbm([120,120,120],L);g.lineWidth=Math.max(1,K.F*.03/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}});
  lineItem(Q,[[BUT[0],.66,BUT[1]],[-1.75,.5,3.3],[-1.6,.8,COOK.z1-.05]],[50,50,50],.012,{bias:.03});
  // mesa con hule de cuadros
  {const t=TB;Q.push({p:[[t.x0,t.h,t.z0],[t.x1,t.h,t.z0],[t.x1,t.h,t.z1],[t.x0,t.h,t.z1]],c:[0,0,0],a:0,bias:.02,f:(g,K,it)=>{const L=Lp([(t.x0+t.x1)/2,t.h,(t.z0+t.z1)/2]);texQuad(g,K,[[t.x0-.04,t.h+.002,t.z1+.04],[t.x1+.04,t.h+.002,t.z1+.04],[t.x0-.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h+.002,t.z0-.04]],300,250,x=>{x.fillStyle='#e8e4d8';x.fillRect(0,0,300,250);x.fillStyle='rgba(150,30,30,.55)';for(let i=0;i<300;i+=25)x.fillRect(i,0,12,250);for(let j=0;j<250;j+=25)x.fillRect(0,j,300,12)},{L,fk:0,fc:[0,0,0]})}});
    Q.push({p:[[t.x0-.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h-.14,t.z0-.05],[t.x0-.04,t.h-.14,t.z0-.05]],c:[205,196,186],bias:.03});
    Q.push({p:[[t.x1+.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h+.002,t.z1+.04],[t.x1+.05,t.h-.14,t.z1+.04],[t.x1+.05,t.h-.14,t.z0-.04]],c:[180,172,162],bias:.03});
    [[t.x0+.04,t.z0+.04],[t.x1-.04,t.z0+.04],[t.x0+.04,t.z1-.04],[t.x1-.04,t.z1-.04]].forEach(([x,z])=>cube(Q,S0,x-.025,x+.025,0,t.h-.14,z-.025,z+.025,[90,66,44]))}
  [CH1,CH2].forEach(c=>chairItem(Q,c,Lp));
  // la bombilla del techo (con su cable) y su brillo
  lineItem(Q,[[BULB[0],KH,BULB[2]],[BULB[0],BULB[1]+.06,BULB[2]]],[30,30,30],.008,{bias:.02});
  Q.push({p:[[BULB[0]-.04,BULB[1],BULB[2]],[BULB[0]+.04,BULB[1],BULB[2]],[BULB[0],BULB[1]+.06,BULB[2]]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const p=K.P(...BULB);if(!p)return;const r=K.F*.035/p[2],on=ks.mode==='lit';
    g.fillStyle=on?'rgb(255,250,236)':rgbm([150,150,146],Lp(BULB));g.beginPath();g.ellipse(p[0],p[1],r*.8,r,0,0,7);g.fill();if(on){glowAt(g,p[0],p[1],K.F*.6/p[2],[255,240,210],.55);glowAt(g,p[0],p[1],K.F*.15/p[2],[255,255,250],.9)}}})}
function lineItemNow(g,K,pts,col,wid,L){const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))return;g.strokeStyle=rgbm(col,L);g.lineWidth=Math.max(1,K.F*wid/sp[0][2]);g.lineCap='round';g.beginPath();sp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}
// silla de enea: patas, asiento y respaldo (hacia atrás de donde mira)
function chairItem(Q,c,Lp){const f=[Math.sin(c.yaw),0,Math.cos(c.yaw)],r=[Math.cos(c.yaw),0,-Math.sin(c.yaw)],P=(a,y,b)=>[c.x+r[0]*a+f[0]*b,y,c.z+r[2]*a+f[2]*b],w=.2,sh=.45;
  [[-w,-w],[w,-w],[-w,w],[w,w]].forEach(([a,b])=>lineItem(Q,[P(a,0,b),P(a,sh,b)],[90,66,44],.03,{bias:.02}));
  Q.push({p:[P(-w-.02,sh,-w-.02),P(w+.02,sh,-w-.02),P(w+.02,sh,w+.02),P(-w-.02,sh,w+.02)],c:[170,140,90],bias:.03});
  [-w,w].forEach(a=>lineItem(Q,[P(a,sh,-w),P(a*1.02,.95,-w-.06)],[90,66,44],.032,{bias:.03}));
  [.62,.78,.92].forEach(y=>lineItem(Q,[P(-w,y,-w-.06*(y-sh)/.5),P(w,y,-w-.06*(y-sh)/.5)],[100,74,50],.025,{bias:.035}))}
// ---------- plano de la cocina ----------
let KPRE=null;   // pasada previa (lo que está bajo el suelo: el hombre dentro del agujero)
function kitchenFrame(g,ks,cam){const K=cam3(cam);const M=kitchenWorld(ks);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);if(ks.post)ks.post(g,K,M);return {K,M}}
// ================== LO QUE HACE EN LA COCINA, DÍA A DÍA ==================
// Cada función devuelve la postura (p), si está dentro del agujero (bajo el suelo) y lo que lleva en las manos.
const HX=(HOLE.x0+HOLE.x1)/2+.02,HZ=(HOLE.z0+HOLE.z1)/2+.06;
// ---- 07-04: abre la puerta, entra, enciende la luz y deja la bolsa en la mesa ----
const RP1=mkPath([[.88,4.12],[.84,3.5]]),RP2=mkPath([[.84,3.5],[.52,2.85],[.6,2.12],[.62,1.92]]);
const R_PUSH=.24,R_IN0=.62,R_IN1=R_IN0+RP1.L/.9,R_TURN1=R_IN1+.35,R_REACH=R_TURN1-.12,R_LIGHT=R_REACH+.26,R_TURN2=R_LIGHT+.3,R_W0=R_TURN2+.3,R_W1=R_W0+RP2.L/.95,
  R_TURN3=R_W1+.4,R_PLACE=R_TURN3+.42,R_LOOK=R_PLACE+.45;
const R_YAW1=Math.PI+1.0,R_YAW2=RP2.yaw(.05)+2*Math.PI*0;
function doorRent(u){if(u<R_PUSH)return 0;const k=seg01(u,R_PUSH,R_PUSH+.85);return 1.45*(1-Math.pow(1-k,3))+.03*Math.sin(k*9)*(1-k)*(k>0?1:0)}
function manRent(u){const T={bagHand:true};let p;
  if(u<R_IN0){const J0=skJoints(standP(.88,4.12,Math.PI),MANC);p=standP(.88,4.12,Math.PI,{pitch:.06});
    // empuja la puerta con la mano derecha (desde el pasillo)
    const a=doorRent(u),w=DR.x1-DR.x0,hd=[DR.x1-Math.cos(a)*(w-.06),1.0,KZ1-Math.sin(a)*(w-.06)];const reach=ez(u,R_PUSH-.2,R_PUSH)*(1-ez(u,R_PUSH+.2,R_PUSH+.38));
    p.hands=[restHand(J0,0),vM(restHand(J0,1),hd,reach)];p.pitch=.06+.1*reach}
  else if(u<R_IN1){const G=gait(RP1,(u-R_IN0)*.9,MANC,{step:.6});p=walkP(G)}
  else if(u<R_TURN2+.3){// se gira hacia el interruptor (detrás, a la derecha), lo pulsa y vuelve
    const yA=Math.PI,k1=seg01(u,R_IN1,R_TURN1),k2=seg01(u,R_TURN2,R_TURN2+.3),yaw=u<R_TURN2?lerp(yA,R_YAW1,ease(k1)):lerp(R_YAW1,R_YAW2+2*Math.PI,ease(k2));
    const ft=u<R_TURN2?turnFeet(.84,3.5,yA,R_YAW1,k1):turnFeet(.84,3.5,R_YAW1,R_YAW2+2*Math.PI,k2);p={x:.84,z:3.5,yaw,py:.95,pitch:.05,feet:ft};const J0=skJoints(p,MANC);
    const r=ez(u,R_REACH,R_LIGHT-.04)*(1-ez(u,R_LIGHT+.06,R_TURN2+.1));p.hands=[restHand(J0,0),vM(restHand(J0,1),[SWITCH[0]+.01,SWITCH[1]+(u>R_LIGHT?-.012:.01),SWITCH[2]-.03],r)];p.tw=.25*r;p.hy=.35*r}
  else if(u<R_W1){const G=gait(RP2,(u-R_W0)*.95,MANC,{step:.6});p=walkP(G)}
  else{const yA=RP2.yaw(RP2.L),yB=Math.PI/2,k=seg01(u,R_W1,R_TURN3);p={x:.62,z:1.92,yaw:lerpAng(yA,yB,ease(k)),py:.95,pitch:.05,feet:turnFeet(.62,1.92,yA,yB,k)};const J0=skJoints(p,MANC);
    const put=[1.0,TB.h+.02,2.03],k2=ez(u,R_TURN3,R_PLACE),k3=ez(u,R_PLACE+.05,R_PLACE+.35);p.pitch=.05+.22*k2*(1-k3);p.hands=[vM(vM(restHand(J0,0),put,k2),restHand(J0,0),k3),restHand(J0,1)];
    if(u>R_PLACE)T.bagHand=false;
    // mira al suelo, hacia la chimenea
    const lk=ez(u,R_LOOK,R_LOOK+.7);p.hy=.75*lk;p.hp=.38*lk}
  return {p,T}}
// ---- 14-04: de rodillas, frota la mancha con un trapo ----
const SK={x:-1.22,z:2.36,yaw:.42};
function manStain(u){const F=FACES.F1,base=kneelP(SK.x,SK.z,SK.yaw,{pitch:.62,sit:.12});
  const stop=ez(u,S_STOP,S_STOP+.55),rest=kneelP(SK.x,SK.z,SK.yaw,{pitch:.14,sit:.75});let p=pMix(base,rest,stop,MANC);const J0=skJoints(p,MANC);
  const sc=u<S_STOP?1:1-stop,ph=u*2*Math.PI*1.7,hand=[F.x+.03+Math.cos(ph)*.11*sc,.025,F.z-.05+Math.sin(ph)*.07*sc];
  const lh=vC(J0.pel,J0.fr.R,-.28,J0.fr.F,.32);lh[1]=.02;const thighR=vC(J0.pel,J0.fr.R,.1,J0.fr.F,.3,[0,1,0],-.08),thighL=vC(J0.pel,J0.fr.R,-.1,J0.fr.F,.3,[0,1,0],-.08);
  p.hands=[vM(lh,thighL,stop),vM(hand,thighR,stop)];p.hp=.25+.2*stop;return {p,T:{cloth:1}}}
// ---- 15-04: de pie mirando la mancha, que ya tiene ojos; da dos pasos atrás y se tapa la boca ----
const EY0=[-.72,3.1],EY1=[-.3,3.18],EY_YAW=-2.4,EP=mkPath([EY0,EY1]);
function manEyes(u){let p;if(u<E_BACK){p=standP(EY0[0],EY0[1],EY_YAW,{pitch:.12});p.py=.95+.004*Math.sin(u*2)}
  else{const G=gait(EP,EP.L*ez(u,E_BACK,E_BACK+.7),MANC,{step:.3,yaw:EY_YAW});p={x:G.x,z:G.z,yaw:EY_YAW,py:G.py,pitch:.08,feet:G.feet}}
  const J0=skJoints(p,MANC);p.hp=.55-.15*ez(u,E_BACK,E_BACK+.6);const m=ez(u,E_BACK+.75,E_BACK+1.25);const J1=skJoints(p,MANC);
  p.hands=[vM(restHand(J1,0),vC(J1.head,J1.hf.F,.1,J1.hf.U,-.06),m),restHand(J1,1)];p.elb=[vC([0,0,0],J1.up.R,-.6,J1.up.U,-.4),null];return {p,T:{cloth:1}}}
// ---- 16-04, de día: pica la cara (tres golpes) ----
const PK={x:-.47,z:2.6},PK_T=[FACES.F1.x+.04,0,FACES.F1.z-.02],PK_YAW=Math.atan2(PK_T[0]-PK.x,PK_T[2]-PK.z);
function pickS(u){const H=P_HITS;for(let i=0;i<H.length;i++){const h=H[i],r0=(i?H[i-1]+.12:.32),r1=h-.2;if(u<r0)return 0;if(u<r1)return ease(seg01(u,r0,r1));if(u<h){const k=seg01(u,r1,h);return 1-k*k}}return 0}
function manPick(u){const s=pickS(u),p=standP(PK.x,PK.z,PK_YAW,{stance:.16});p.py=lerp(.87,.95,s);p.pitch=lerp(.42,-.06,s);p.hp=lerp(.4,.05,s);
  const fr=skFrame(PK_YAW),F=fr.F,R=fr.R,body=[PK.x,0,PK.z];const Gd=vC(body,F,.3,[0,1,0],.8),dd=vN(vS(PK_T,Gd)),Gu=vC(body,F,-.04,[0,1,0],1.62,R,.05),du=vN(vC([0,0,0],F,-.5,[0,1,0],.86));
  const G=vM(Gd,Gu,s),arc=Math.sin(Math.PI*s)*.12;G[1]+=arc;const d=vN(vM(dd,du,s));p.hands=[G,vC(G,d,lerp(.1,.36,s))];p.elb=[vC([0,0,0],R,-.5,[0,1,0],-.3),vC([0,0,0],R,.5,[0,1,0],-.3)];
  return {p,T:{pick:{G,d,side:R}}}}
const pickHits=u=>P_HITS.filter(h=>u>=h).length;
// ---- 16-04, 10:58: de rodillas, alisa el cemento fresco con la llana ----
function manTrowel(u,cx,cz,kx,kz,yaw){const p=kneelP(kx,kz,yaw,{pitch:.55,sit:.22});const J0=skJoints(p,MANC);
  const h=[cx+Math.sin(u*2.3)*.15+.02,.035,cz+Math.cos(u*1.15)*.07-.04];p.hands=[vC(J0.pel,J0.fr.R,-.14,J0.fr.F,.36,[0,1,0],-.12),h];p.hp=.35;return {p,T:{trowel:{h,yaw:yaw+Math.sin(u*2.3)*.5}}}}
// ---- 17-04: cava (cámara rápida) y la pala choca con algo ----
const DG_LAPSE=2.0,DG_STEPS=8;
const digDepth=u=>u<DG_LAPSE?lerp(.12,.96,Math.floor(u/DG_LAPSE*DG_STEPS)/(DG_STEPS-1)):1.0;
function inHoleP(d,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,y0=-d,c=o.crouch||0;return {x:HX,z:HZ,yaw,py:y0+.95-c,pitch:o.pitch??.1,hp:o.hp??.2,feet:[[HX-R[0]*.13+F[0]*.04,y0+.075,HZ-R[2]*.13+F[2]*.04],[HX+R[0]*.13-F[0]*.04,y0+.075,HZ+R[2]*.13-F[2]*.04]],knee:[vK(F,1),vK(F,1)]}}
function digPose(kind,d,yaw){const fr=skFrame(yaw),F=fr.F,R=fr.R,y0=-d;let p,G,dir,load=0;
  if(kind==='in'){p=inHoleP(d,yaw,{pitch:.32,crouch:.08,hp:.45});const B=[HX+F[0]*.28,y0+.03,HZ+F[2]*.28];dir=vN(vC([0,0,0],F,.22,[0,1,0],-.95));G=vC(B,dir,-1.1)}
  else if(kind==='lift'){p=inHoleP(d,yaw,{pitch:.22,crouch:.05,hp:.3});G=vC([HX,y0+1.02,HZ],F,.12,R,.06);dir=vN(vC([0,0,0],F,1,[0,1,0],-.3));load=1}
  else{const toP=vN([PILE.x-HX,0,PILE.z-HZ]);p=inHoleP(d,yaw,{pitch:.05,hp:.0});G=vC([HX,y0+1.18,HZ],F,.1);dir=vN(vC([0,0,0],toP,1,[0,1,0],.32));load=.4}
  const J0=skJoints(p,MANC);p.hands=[vC(G,dir,.38),G];p.elb=[vC([0,0,0],R,-.6,[0,1,0],-.2),vC([0,0,0],R,.6,[0,1,0],-.2)];return {p,G,dir,load,side:R}}
function manDig(u){const yaw=Math.PI-.15;let r;
  if(u<DG_LAPSE){const i=Math.floor(u/DG_LAPSE*DG_STEPS),kind=['in','lift','throw','in','throw','lift','in','throw'][i%8];r=digPose(kind,digDepth(u),yaw+(hash(i*3.3)-.5)*.5)}
  else if(u<DG_HIT){const k=seg01(u,DG_LAPSE,DG_HIT);const A=digPose('lift',1,yaw),B=digPose('in',1,yaw);r=B;r.p=pMix(A.p,B.p,ease(k),MANC);r.G=vM(A.G,B.G,ease(k));r.dir=vN(vM(A.dir,B.dir,ease(k)));r.load=0;r.p.hands=[vC(r.G,r.dir,.38),r.G]}
  else{r=digPose('in',1,yaw);// se queda quieto; luego se agacha a mirar
    const k=ez(u,DG_HIT+.5,DG_HIT+1.4);r.p.pitch=lerp(.32,.62,k);r.p.py-=.12*k;r.p.hp=lerp(.45,.6,k)}
  return {p:r.p,hole:true,T:{shovel:{G:r.G,d:r.dir,side:r.side,load:r.load}}}}
// ---- 17-04, 11:24: saca el cráneo del fondo y lo deja en el borde ----
const BN_Y=Math.PI-.15,BN_SK0=[HX-.06,-1+.07,HZ-.24],BN_SK2=[HX-.04,.065,HOLE.z0-.14];
function manBones(u){const fr=skFrame(BN_Y),F=fr.F;const down=inHoleP(1,BN_Y,{pitch:1.0,crouch:.3,hp:.4}),up=inHoleP(1,BN_Y,{pitch:.08,hp:.35}),lean=inHoleP(1,BN_Y,{pitch:.45,crouch:.04,hp:.5});
  const k1=ez(u,.18,.95),k2=ez(u,2.45,3.15);let p=k2>0?pMix(up,lean,k2,MANC):pMix(down,up,k1,MANC);const J=skJoints(p,MANC);
  const chest=vC([HX,-1+1.22,HZ],F,.3),sk=k2>0?vM(chest,BN_SK2,k2):vM(BN_SK0,chest,k1);const hold=u<3.2;
  let hands=[vC(sk,J.fr.R,-.075),vC(sk,J.fr.R,.075)];if(!hold){const k3=ez(u,3.2,3.6);hands=hands.map((h,j)=>vM(h,[HX+(j?.24:-.24),.015,HOLE.z0-.03],k3))}p.hands=hands;
  const rot=BN_Y+Math.PI+lerp(.5,0,ez(u,.9,2.2));return {p,hole:true,T:{skull:{c:hold?sk:BN_SK2,yaw:rot}}}}
// ---- 17-04, 13:46: sentado, mirando los cinco cráneos ----
function manSack(u){const c=CH2,fr=skFrame(c.yaw),F=fr.F,R=fr.R,seat=[c.x+F[0]*.04,.45,c.z+F[2]*.04];
  const p={x:seat[0],z:seat[2],yaw:c.yaw,py:.58+.004*Math.sin(u*1.9),pitch:.34,hunch:.2,feet:[vC([c.x,.075,c.z],F,.46,R,-.13),vC([c.x,.075,c.z],F,.44,R,.13)],knee:[vC([0,0,0],F,1,[0,1,0],.5),vC([0,0,0],F,1,[0,1,0],.5)]};
  const J0=skJoints(p,MANC),kn=vC(J0.pel,F,.36,[0,1,0],.0);p.hands=[vC(kn,R,-.02,[0,1,0],.03),vC(kn,R,.02,[0,1,0],.05)];p.elb=[vC([0,0,0],R,-.5,[0,1,0],-.3),vC([0,0,0],R,.5,[0,1,0],-.3)];
  p.hy=.42;p.hp=.25;return {p,T:{}}}
// ---------- todo lo del suelo y los objetos en cada momento ----------
const dayOf=mo=>parseInt(DAYS[mo].date);
function fsFor(mo,u){const m=mi(mo),fs={faces:{},shadows:[]};
  if(mo==='stain'){fs.faces.F1=.3;fs.wet=ez(u,.3,3.2)*.85}
  if(mo==='eyes'){fs.faces.F1=.8;fs.wet=.35}
  if(mo==='pick'){fs.faces.F1=.82;fs.crater=[0,.09,.15,.21][pickHits(u)]}
  if(mo==='trowel'||mo==='rec'||mo==='n1'){fs.patch=1;fs.patchWet=mo==='trowel'?1:mo==='rec'?.85:.7;fs.smooth=mo==='trowel'?.3+.7*ez(u,0,2.6):1;
    if(mo==='n1'){fs.faces.F1=.88*ez(u,N1_F0-N1_CUT,N1_F1-N1_CUT);fs.faceOnPatch=1}}
  if(mo==='dig'||mo==='bones'||mo==='sack'){fs.hole=1;fs.holeD=mo==='dig'?digDepth(u):HOLE.d;fs.dirt=mo==='dig'?.4+.6*clamp(u/DG_LAPSE):1}
  if(m>=mi('fill')){fs.refill=1;fs.refillWet=mo==='fill'?1:0;fs.dirt=mo==='fill'?.55:.25;
    const order=['R1','F2','F3','F4','F5'],mm=['m1','m2','m3','m4','m5'];
    mm.forEach((q,i)=>{if(m>mi(q))fs.faces[order[i]]=1;else if(m===mi(q))fs.faces[order[i]]=MFORM(u)})}
  if(mo==='n6'){fs.faces.F6=ez(u,U6_F0,U6_F1);fs.crack=crackP(u);fs.sink=u>U6_SINK?.045*sinkK(u-U6_SINK):0}
  return fs}
// la grieta avanza a tirones; la losa baja de golpe y rebota un poco
function crackP(u){const k=seg01(u,U6_C0,U6_C1);let p=0;const n=7;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,t0=U6_C0+(U6_C1-U6_C0)*(i/n+.03*hash(i)),t1=t0+(U6_C1-U6_C0)/n*.45;p=Math.max(p,lerp(a,b,ease(seg01(u,t0,t1))));if(u<t0)break}return u>=U6_C1?1:p}
const sinkK=d=>d<=0?0:d<.09?Math.pow(d/.09,2):1+.12*Math.exp(-(d-.09)*14)*Math.sin((d-.09)*40);
let MFORM=u=>1;
function kState(mo,u,o={}){const D=DAYS[mo],m=mi(mo);let mode=D.mode,flash=0,door=0;
  if(mo==='rent'){door=doorRent(u);if(u<R_LIGHT){mode='ir'}else{mode='lit';flash=.75*Math.exp(-(u-R_LIGHT)*3.2)}}
  const fs=fsFor(mo,u),props=[];let man=null;
  if(mo==='rent')man=manRent(u);if(mo==='stain')man=manStain(u);if(mo==='eyes')man=manEyes(u);if(mo==='pick')man=manPick(u);
  if(mo==='trowel')man=manTrowel(u,FACES.F1.x,FACES.F1.z,-1.22,2.36,.42);if(mo==='fill')man=manTrowel(u,(PATCH.x0+PATCH.x1)/2,(PATCH.z0+PATCH.z1)/2-.02,-1.18,2.26,.3);
  if(mo==='dig')man=manDig(u);if(mo==='bones')man=manBones(u);if(mo==='sack')man=manSack(u);
  if(o.noMan)man=null;if(o.man)man=o.man;
  // lo que hay en el suelo y en las manos
  if(mo==='stain'||mo==='eyes')props.push((Q,lit)=>bucketItem(Q,-.1,2.45,lit,[60,70,80]));
  if(mi(mo)>=mi('pick')&&mi(mo)<=mi('fill'))props.push((Q,lit)=>{const cs=[.08,.002,3.3];cementSack(Q,cs,lit,mi(mo)>=mi('trowel'))});
  if(mo==='trowel'||mo==='fill')props.push((Q,lit)=>bucketItem(Q,-.5,2.42,lit,[120,118,112]));
  if(mo==='trowel')props.push((Q,lit)=>{stick(Q,[-.32,.025,2.05],[-.38,.025,2.9],[150,120,80],.03,.02);stick(Q,[-.48,.03,2.88],[-.24,.03,2.95],[70,70,74],.04,.03)});
  if(mo==='dig'||mo==='bones'||mo==='sack'){const ph=mo==='dig'?clamp(u/DG_LAPSE)*.9+.1:1;props.push((Q,lit)=>pileItem(Q,PILE.x,PILE.z,PILE.r*Math.sqrt(ph),PILE.h*ph,lit));
    props.push((Q,lit)=>{stick(Q,[-.42,.025,1.62],[-.6,.025,2.45],[150,120,80],.03,.02);stick(Q,[-.69,.03,2.4],[-.5,.03,2.52],[70,70,74],.04,.03)})}
  if(mo==='bones'||mo==='sack')props.push((Q,lit)=>{stick(Q,[-.56,.03,1.98],[-.2,.03,2.72],[150,120,80],.03,.02);quadW(Q,[[-.25,.01,2.66],[-.13,.01,2.72],[-.06,.01,2.98],[-.2,.01,2.94]],[120,122,126],{bias:.02})});
  if(mo==='sack')props.push((Q,lit)=>{paperItem(Q,-.36,2.92,.46,3.36,lit,7);[[-.22,3.2],[-.04,3.22],[.14,3.19],[.32,3.21],[.06,3.05]].forEach(([x,z],i)=>skullItem(Q,[x,.075,z],Math.atan2(CAM1.x-x,CAM1.z-z)+(hash(i*3)-.5)*.8,lit,{dirt:1}));
    boneItem(Q,[-.3,.02,2.99],[.02,.02,2.97],lit);boneItem(Q,[.08,.02,3.0],[.4,.02,2.98],lit);boneItem(Q,[-.25,.02,3.33],[.05,.02,3.31],lit);sackItem(Q,.62,3.12,lit)});
  if(man){const J=skJoints(man.p,MANC),T=man.T||{};
    // sombra bajo los pies y el cuerpo
    if(!man.hole){fs.shadows.push([J.pel[0],J.pel[2],.38,mode==='day'?.22:.32]);J.legs.forEach(l=>fs.shadows.push([l.an[0],l.an[2],.13,.35]))}
    props.push((Q,lit)=>{if(man.hole){Q.push(figItem(J,MANC,{lit,zcut:{ax:1,z:0,keep:'in'},hl:[0,-.3]}))}else Q.push(figItem(J,MANC,{lit,hl:[0,-.3]}))});
    if(T.bagHand!=null)props.push((Q,lit)=>bagItem(Q,T.bagHand?J.arms[0].wr:[1.0,TB.h,2.03],lit,!T.bagHand));
    if(T.cloth)props.push((Q,lit)=>clothItem(Q,J.arms[1].wr,lit));
    if(T.pick)props.push((Q)=>pickItem(Q,T.pick.G,T.pick.d,T.pick.side));
    if(T.trowel)props.push((Q)=>trowelItem(Q,T.trowel.h,T.trowel.yaw,.03));
    if(T.shovel)props.push((Q)=>shovelItem(Q,T.shovel.G,T.shovel.d,T.shovel.side,T.shovel.load,true));
    if(T.skull&&T.skull.c[1]>=0)props.push((Q,lit)=>skullItem(Q,T.skull.c,T.skull.yaw,lit,{dirt:1,bias:.2}));
    man.J=J}
  if(mo==='pick')P_HITS.forEach((h,i)=>{if(u>=h)props.push((Q,lit)=>chipsItem(Q,PK_T,u-h,lit,i*17+3))});
  const ks={mo,u,mode,door,flash,fs,props,clock:D.s0+u,day:dayOf(mo),man};
  if(o.clock!=null)ks.clock=o.clock;
  // el hombre dentro del agujero: lo de debajo del suelo se pinta antes que el suelo (y el suelo lo tapa salvo por el hueco)
  if(man&&man.hole)ks.pitExtra=(g,K,L)=>{skDraw(g,K,man.J,MANC,{lit:p=>clamp(L(p[1])*1.1,.03,1.2),zcut:{ax:1,z:0,keep:'out'},hl:[0,-.3]});const T=man.T;
    if(T.shovel){const Q2=[];shovelItem(Q2,T.shovel.G,T.shovel.d,T.shovel.side,T.shovel.load);drawWorld(g,K,Q2,kitchenEnv(mode))}
    if(T.skull&&T.skull.c[1]<0)skullDraw(g,K,T.skull.c,T.skull.yaw,L(T.skull.c[1]),{dirt:1})};
  return ks}
// saco de cemento de papel (cerrado; abierto y medio vacío después)
function cementSack(Q,c,lit,open){Q.push({p:[c,vA(c,[.3,0,0]),vA(c,[0,.2,0])],c:[0,0,0],a:0,bias:.04,f:(g,K)=>{const P=[[c[0]-.2,0,c[2]-.13],[c[0]+.2,0,c[2]-.13],[c[0]+.2,0,c[2]+.13],[c[0]-.2,0,c[2]+.13]],h=open?.09:.14,L=lit(c);
  polyFill(g,K,P.map(p=>[p[0],h,p[2]]),rgbm([196,180,150],L*1.05));polyFill(g,K,[P[0],P[1],[P[1][0],h,P[1][2]],[P[0][0],h,P[0][2]]],rgbm([180,164,134],L*.8));polyFill(g,K,[P[1],P[2],[P[2][0],h,P[2][2]],[P[1][0],h,P[1][2]]],rgbm([170,154,124],L*.7));
  const t=K.P(c[0],h+.001,c[2]);if(t){const s=K.F/t[2];g.fillStyle=rgbm([60,60,120],L);g.font=`bold ${Math.max(6,s*.05)|0}px Inter`;g.textAlign='center';g.fillText('CEMENTO',t[0],t[1]+s*.015)}
  if(open){polyFill(g,K,[[c[0]+.08,h+.001,c[2]-.08],[c[0]+.19,h+.001,c[2]-.08],[c[0]+.19,h+.001,c[2]+.08],[c[0]+.08,h+.001,c[2]+.08]],rgbm([130,128,122],L))}}})}
// ================== EL DORMITORIO (cámara 2) ==================
// La cámara está arriba, en la pared de la cabecera, a la derecha: ve al hombre en la cama de espaldas y, enfrente, la tele
// con el vídeo debajo. La tele enseña en directo la cámara 1 (la cocina). x a la derecha, z hacia la tele.
const BX0=-1.6,BX1=1.6,BZ0=0,BZ1=3.3,BH=2.6;
const CAM2B={x:1.28,y:2.32,z:.12};
const CAM2=aimCam(CAM2B,[-.12,.6,2.2],900);
const BED={x0:-.78,x1:.62,z0:.05,z1:2.05,h:.55};
const DRS={x0:-.78,x1:.78,z0:2.88,h:.78};                    // cómoda
const TV={x0:-.48,x1:.14,y0:DRS.h,y1:DRS.h+.5,z0:2.86,z1:3.26,sx0:-.42,sx1:.07,sy0:DRS.h+.07,sy1:DRS.h+.43};
const VCR={x0:.22,x1:.68,y0:DRS.h,y1:DRS.h+.09,z0:2.92,z1:3.2};
const NST={x0:.72,x1:1.14,z0:.06,z1:.48,h:.55},LAMP=[.93,.98,.27];
const BWIN={z0:.95,z1:1.85,y0:.95,y1:2.0},BDOOR={z0:2.15,z1:2.95,h:2.02};
const WARD={x0:BX0,x1:BX0+.58,z0:2.05,z1:3.25,h:2.05};
function bedEnv(mode,tvI){const env={lights:[],amb:.03,fall:.4,tint:[1,1,1],max:1.25,mode};
  if(mode==='lamp'){env.lights.push({x:LAMP[0],y:LAMP[1],z:LAMP[2],i:1.1,fall:.55});env.amb=.05}
  else{env.lights.push(irLight(CAM2,1.7));env.amb=.015}
  env.lights.push({x:(TV.sx0+TV.sx1)/2,y:(TV.sy0+TV.sy1)/2,z:TV.z0-.25,i:tvI,fall:.7,dir:[0,-.1,-1],pw:1.2});return env}
// ---------- texturas ----------
function wallpaper(x,w,h,seed){x.fillStyle='rgb(196,188,166)';x.fillRect(0,0,w,h);for(let j=0;j<h;j+=34)for(let i=(j/34%2)*20;i<w;i+=40){x.fillStyle='rgba(120,100,80,.22)';x.beginPath();x.ellipse(i,j,6,9,0,0,7);x.fill();x.fillStyle='rgba(90,110,80,.18)';x.fillRect(i-1,j+8,2,10)}
  for(let i=0;i<80;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h,r=20+hash(seed+i*2.3)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(90,70,50,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  x.fillStyle='rgb(110,84,60)';x.fillRect(0,h-.12*WPX,w,.12*WPX)}
function bedFloorAlb(){return txc('bfloor',Math.round((BX1-BX0)*120),Math.round((BZ1-BZ0)*120),(x,w,h)=>{const t=.2*120;for(let j=0;j*t<h;j++)for(let i=0;i*t<w;i++){const k=(i+j)%2;x.fillStyle=k?'rgb(170,160,146)':'rgb(132,122,110)';x.fillRect(i*t,j*t,t,t);
    x.strokeStyle='rgba(60,50,40,.35)';x.lineWidth=1.2;x.beginPath();x.arc(i*t+t/2,j*t+t/2,t*.28,0,7);x.stroke();x.strokeStyle='rgba(40,34,28,.4)';x.strokeRect(i*t,j*t,t,t)}
  const X=v=>(v-BX0)*120,Z=v=>(BZ1-v)*120;const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*120,(z1-z0)*120);x.restore()};
  sh(BED.x0-.02,BED.z0,BED.x1+.02,BED.z1+.03,.55,9);sh(DRS.x0,DRS.z0-.03,DRS.x1,BZ1,.45,7);sh(NST.x0,NST.z0,NST.x1,NST.z1+.02,.45,6);sh(WARD.x0,WARD.z0-.03,WARD.x1+.02,WARD.z1,.45,7);
  // alfombrilla junto a la cama y las zapatillas
  x.fillStyle='rgb(110,60,50)';x.fillRect(X(.64),Z(1.6),.55*120,.9*120);x.strokeStyle='rgba(230,200,150,.5)';x.lineWidth=3;x.strokeRect(X(.64)+6,Z(1.6)+6,.55*120-12,.9*120-12)})}
// ---------- la tele: lo que enseña (la cámara 1 en directo, con sus rótulos) ----------
const [TVC,tvc]=OFF(480,360),[RCM,rcm]=OFF(W,H),[MONF,monf]=OFF(W,H);
const N6_JUMP=31*60+7;   // el corte de señal se come media hora
// después del corte: él en la cocina, de pie junto a la tumba hundida, mirando dentro
function manGrave(){return manGraveEnd(0)}
function manGraveEnd(v){const k=ez(v,1.0,1.8);const p=standP(-.86,1.8,Math.PI/2,{pitch:lerp(.12,.0,k)});p.hp=lerp(.62,-.3,k);p.hy=lerp(0,.52,k);p.tw=lerp(0,.12,k);p.hunch=.1;
  const J0=skJoints(p,MANC);p.hands=[restHand(J0,0),restHand(J0,1)];return {p,T:{}}}
function tvFeed(t,mo,u){const gone=mo==='n6'&&u>=N6_GONE();const ks=mo==='cams'?Object.assign(kState('rent',4,{noMan:1}),{door:0,mode:'ir',flash:0,clock:DAYS.cams.s0+u}):kState(mo,u,gone?{man:manGrave()}:{noMan:1});if(gone)ks.clock+=N6_JUMP;
  if(mo==='cams'){ks.fs=fsFor('rent',0)}
  const {K}=kitchenFrame(rcm,ks,CAM1);cctv(monf,RCM,t,{soft:1.1,con:1.3,br:1.15,noise:.2,vig:.35});
  const c=K.P(...FP('F6'))||[W/2,H*.55],cy=clamp(c[1]-420,0,H-810);tvc.drawImage(MONF,0,cy,W,810,0,0,480,360);
  tvc.fillStyle='rgba(255,255,255,.92)';tvc.font='bold 21px monospace';tvc.textAlign='left';tvc.fillText('CAM 1',16,30);tvc.textAlign='right';tvc.fillText(DAYS[mo==='cams'?'cams':mo].date+' '+hmsStr(ks.clock),466,30);tvc.textAlign='left';
  return ks}
// ---------- el hombre ----------
const SITB={x:-.28,z:1.84};
// sentado en el borde de los pies de la cama, de espaldas a la cámara, mirando la tele; pies en el suelo
function sitBedP(u,o={}){const x=SITB.x,z=SITB.z,F=[0,0,1],R=[1,0,0];
  const p={x,z,yaw:0,py:.71+.003*Math.sin(u*1.7),pitch:o.pitch??.14,hunch:o.hunch??.12,tw:o.tw||0,hy:o.hy||0,hp:o.hp??.08,hr:o.hr||0,
    feet:[[x-.13,.075,z+.5],[x+.13,.075,z+.48]],knee:[[0,.5,1],[0,.5,1]]};
  const J0=skJoints(p,MANC),kn=vC(J0.pel,F,.33,[0,1,0],-.02);p.hands=[vC(kn,R,-.1),vC(kn,R,.1)];p.elb=[[-.6,-.3,0],[.6,-.3,0]];return p}
const N6_GONE=()=>END_CUT+.95-LT(13);      // tras el corte: la cama vacía
function manBed(mo,u){let p;
  if(mo==='cams'){// mira la tele; al final se gira y mira a la cámara
    const k=ez(u,C_LOOK,C_LOOK+.75);p=sitBedP(u,{tw:.55*k,hy:1.25*k,hp:lerp(.08,-.55,k),pitch:lerp(.14,.02,k)})}
  else if(mo==='rec'){// de pie delante del vídeo: pulsa REC
    const x=.45,z=2.42;p=standP(x,z,0,{pitch:.18});p.hp=.4;const J0=skJoints(p,MANC),btn=[VCR.x0+.08,VCR.y0+.045,VCR.z0-.01],k=ez(u,.45,.82)*(1-ez(u,1.1,1.5));p.hands=[restHand(J0,0),vM(restHand(J0,1),btn,k)];p.pitch=.18+.12*k}
  else{if(u>=N6_GONE())return null;
    // la noche del 27: sentado, mira la tele; «Tiene gafas»: se toca las gafas; con el golpe se echa hacia delante y se agarra a la cama
    const lean=ez(u,U6_SINK,U6_SINK+.3);p=sitBedP(u,{pitch:lerp(.18,.42,lean),hunch:lerp(.12,.2,lean),hp:lerp(.06,.12,lean)});
    const J0=skJoints(p,MANC),g=ez(u,U6_GLASS-.35,U6_GLASS+.1)*(1-ez(u,U6_GLASS+1.6,U6_GLASS+2.2));
    if(g>0){const tgt=vC(J0.head,J0.hf.F,.11,J0.hf.R,.05,J0.hf.U,.012);p.hands=[p.hands[0],vM(p.hands[1],tgt,g)];p.elb=[p.elb[0],[.7,-.5,-.1]]}
    if(lean>0){const grip=[[SITB.x-.24,.6,SITB.z+.13],[SITB.x+.24,.6,SITB.z+.13]];p.hands=p.hands.map((h,j)=>vM(h,grip[j],lean))}}
  return p}
// ---------- el mundo del dormitorio ----------
function bedWorld(mo,u,t){const lampOn=mo!=='n6',tvI=.55+.18*Math.sin(t*7.3)*Math.sin(t*2.1)+.08*hash(Math.floor(t*12));const env=bedEnv(lampOn?'lamp':'ir',tvI);const lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08,.02,1.35);
  const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall('b'+key,alb,P,env);
  const fA=bedFloorAlb(),fl=bakedWall('bfl',fA,(i,j)=>[BX0+i/120,0,BZ1-j/120],env);
  QB.push({p:[[BX0,0,BZ1],[BX1,0,BZ1],[BX1,0,BZ0],[BX0,0,BZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,0,BZ1],[BX1,0,BZ1],[BX0,0,BZ0],[BX1,0,BZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const back=wallAlbedo('bback',BX1-BX0,BH,(x,w,h)=>{wallpaper(x,w,h,5);const X=v=>(v-BX0)*WPX,Y=v=>(BH-v)*WPX;x.fillStyle='rgb(80,60,40)';x.fillRect(X(-.25),Y(2.05),X(.25)-X(-.25),Y(1.55)-Y(2.05));x.fillStyle='rgb(170,160,140)';x.fillRect(X(-.21),Y(2.01),X(.21)-X(-.21),Y(1.59)-Y(2.01))});
  const bw=LB('back',back,(i,j)=>[BX0+i/WPX,BH-j/WPX,BZ1]);QB.push({p:[[BX0,BH,BZ1],[BX1,BH,BZ1],[BX1,0,BZ1],[BX0,0,BZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,BH,BZ1],[BX1,BH,BZ1],[BX0,0,BZ1],[BX1,0,BZ1]],bw.width,bw.height,x=>x.drawImage(bw,0,0),false)});
  const left=wallAlbedo('bleft',BZ1-BZ0,BH,(x,w,h)=>{wallpaper(x,w,h,9);const X=z=>(z-BZ0)*WPX,Y=v=>(BH-v)*WPX;x.fillStyle='rgb(90,70,50)';x.fillRect(X(BWIN.z0)-7,Y(BWIN.y1)-7,X(BWIN.z1)-X(BWIN.z0)+14,Y(BWIN.y0)-Y(BWIN.y1)+14);
    // persiana bajada (lamas)
    for(let y=Y(BWIN.y1);y<Y(BWIN.y0);y+=9){x.fillStyle='rgb(150,140,120)';x.fillRect(X(BWIN.z0),y,X(BWIN.z1)-X(BWIN.z0),7);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(X(BWIN.z0),y+7,X(BWIN.z1)-X(BWIN.z0),2)}});
  const lw=LB('left',left,(i,j)=>[BX0,BH-j/WPX,BZ0+i/WPX]);QB.push({p:[[BX0,BH,BZ0],[BX0,BH,BZ1],[BX0,0,BZ1],[BX0,0,BZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,BH,BZ0],[BX0,BH,BZ1],[BX0,0,BZ0],[BX0,0,BZ1]],lw.width,lw.height,x=>x.drawImage(lw,0,0),false)});
  const right=wallAlbedo('bright',BZ1-BZ0,BH,(x,w,h)=>{wallpaper(x,w,h,13);const X=z=>(BZ1-z)*WPX,Y=v=>(BH-v)*WPX;x.fillStyle='rgb(84,62,42)';x.fillRect(X(BDOOR.z1)-8,Y(BDOOR.h)-8,X(BDOOR.z0)-X(BDOOR.z1)+16,Y(0)-Y(BDOOR.h)+8);
    x.fillStyle='rgb(120,90,62)';x.fillRect(X(BDOOR.z1),Y(BDOOR.h),X(BDOOR.z0)-X(BDOOR.z1),Y(0)-Y(BDOOR.h));x.strokeStyle='rgba(40,28,18,.6)';x.lineWidth=4;x.strokeRect(X(BDOOR.z1)+14,Y(BDOOR.h)+14,X(BDOOR.z0)-X(BDOOR.z1)-28,(Y(0)-Y(BDOOR.h))*.42);x.strokeRect(X(BDOOR.z1)+14,Y(BDOOR.h)+(Y(0)-Y(BDOOR.h))*.5,X(BDOOR.z0)-X(BDOOR.z1)-28,(Y(0)-Y(BDOOR.h))*.44);
    x.fillStyle='#c8b070';x.beginPath();x.arc(X(BDOOR.z0)-16,Y(1.0),6,0,7);x.fill()});
  const rw=LB('right',right,(i,j)=>[BX1,BH-j/WPX,BZ1-i/WPX]);QB.push({p:[[BX1,BH,BZ1],[BX1,BH,BZ0],[BX1,0,BZ0],[BX1,0,BZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX1,BH,BZ1],[BX1,BH,BZ0],[BX1,0,BZ1],[BX1,0,BZ0]],rw.width,rw.height,x=>x.drawImage(rw,0,0),false)});
  QB.push({p:[[BX0,BH,BZ1],[BX1,BH,BZ1],[BX1,BH,BZ0],[BX0,BH,BZ0]],c:[188,184,172],bias:-.2});
  // cama: patas, somier, colchón, cabecero (sin piecero: se sienta en el borde), almohadas y la colcha encima de todo
  const B=BED;[[B.x0+.03,B.z0+.06],[B.x1-.07,B.z0+.06],[B.x0+.03,B.z1-.06],[B.x1-.07,B.z1-.06]].forEach(([x,z])=>cube(Q,S0,x,x+.04,0,.18,z-.02,z+.02,[70,52,36]));
  cube(Q,S0,B.x0,B.x1,.18,.32,B.z0+.02,B.z1,[90,66,46]);cube(Q,S0,B.x0+.02,B.x1-.02,.32,.5,B.z0+.04,B.z1-.02,[176,172,162]);
  cube(Q,S0,B.x0-.03,B.x1+.03,0,1.05,B.z0-.04,B.z0+.02,[96,70,48]);
  [[B.x0+.17,.27],[B.x1-.19,.27]].forEach(([x,z])=>{Q.push({p:[[x-.25,B.h-.03,z-.13],[x+.25,B.h-.03,z-.13],[x+.25,B.h+.17,z+.09],[x-.25,B.h+.17,z+.09]],c:[196,194,186],bias:.2})});
  const BT=.58,Z0=.64;const CP=[[B.x0-.04,BT,Z0],[B.x1+.04,BT,Z0],[B.x0-.05,BT-.01,B.z1+.03],[B.x1+.05,BT-.01,B.z1+.03]];
  Q.push({p:[CP[0],CP[1],CP[3],CP[2]],c:[120,110,140],bias:.35,f:(g,K,it)=>texQuad(g,K,CP,300,420,x=>{x.fillStyle='rgb(150,130,160)';x.fillRect(0,0,300,420);
    x.fillStyle='rgb(214,210,200)';x.fillRect(0,0,300,26);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,26,300,5);
    x.strokeStyle='rgba(60,40,70,.45)';x.lineWidth=5;for(let i=20;i<300;i+=40){x.beginPath();x.moveTo(i,30);x.lineTo(i,420);x.stroke()}
    [[70,30,50,390],[200,30,46,390]].forEach(r=>{const gr=x.createLinearGradient(r[0],0,r[0]+r[2],0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(0,0,0,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(...r)});
    // el hundido donde se sienta (se queda aunque se levante)
    const sx=(SITB.x-B.x0+.04)/(B.x1-B.x0+.08)*300,sz=(SITB.z-Z0)/(B.z1+.03-Z0)*420,gr=x.createRadialGradient(sx,sz,10,sx,sz,120);gr.addColorStop(0,'rgba(0,0,0,.38)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,300,420);
    x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=3;for(let k=0;k<5;k++){x.beginPath();x.arc(sx,sz,40+k*18,-.6-k*.1,.7+k*.1);x.stroke()}},{L:clamp(it.L,0,1.1),fk:0,fc:[0,0,0]})});
  Q.push({p:[[B.x0-.05,BT,Z0],[B.x0-.05,BT,B.z1+.03],[B.x0-.06,.26,B.z1+.03],[B.x0-.06,.26,Z0]],c:[112,98,126],bias:.35});
  Q.push({p:[[B.x1+.05,BT,B.z1+.03],[B.x1+.05,BT,Z0],[B.x1+.06,.26,Z0],[B.x1+.06,.26,B.z1+.03]],c:[112,98,126],bias:.35});
  Q.push({p:[[B.x0-.05,BT,B.z1+.03],[B.x1+.05,BT,B.z1+.03],[B.x1+.06,.26,B.z1+.06],[B.x0-.06,.26,B.z1+.06]],c:[100,88,114],bias:.35});
  // mesilla con lámpara
  cube(Q,S0,NST.x0,NST.x1,0,NST.h,NST.z0,NST.z1,[110,80,54]);cylItem(Q,LAMP[0],LAMP[2],NST.h,NST.h+.28,.03,.025,[150,140,120],{lit});
  cylItem(Q,LAMP[0],LAMP[2],NST.h+.24,NST.h+.44,.15,.09,[230,220,190],{lit:p=>lampOn?1.25:lit(p),top:false});
  if(lampOn)Q.push({p:[LAMP,vA(LAMP,[.01,0,0]),vA(LAMP,[0,.01,0])],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{const q=K.P(LAMP[0],NST.h+.34,LAMP[2]);if(q)glowAt(g,q[0],q[1],K.F*.45/q[2],[255,230,190],.35)}});
  // cómoda, tele y vídeo
  cube(Q,S0,DRS.x0,DRS.x1,0,DRS.h,DRS.z0,BZ1-.01,[104,76,52],{front:(g,K,it)=>{texQuad(g,K,[[DRS.x0,DRS.h-.02,DRS.z0-.001],[DRS.x1,DRS.h-.02,DRS.z0-.001],[DRS.x0,.05,DRS.z0-.001],[DRS.x1,.05,DRS.z0-.001]],300,140,x=>{x.fillStyle='rgb(104,76,52)';x.fillRect(0,0,300,140);x.strokeStyle='rgba(30,20,10,.6)';x.lineWidth=3;[6,50,94].forEach(y=>x.strokeRect(6,y,288,40));x.fillStyle='#c8b070';[26,70,114].forEach(y=>{x.fillRect(80,y-2,24,5);x.fillRect(196,y-2,24,5)})},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})}});
  cube(Q,S0,TV.x0,TV.x1,TV.y0,TV.y1,TV.z0,TV.z1,[46,44,42],{bias:.02});
  Q.push({p:[[TV.sx0,TV.sy1,TV.z0-.004],[TV.sx1,TV.sy1,TV.z0-.004],[TV.sx1,TV.sy0,TV.z0-.004],[TV.sx0,TV.sy0,TV.z0-.004]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{
    texQuad(g,K,[[TV.sx0,TV.sy1,TV.z0-.004],[TV.sx1,TV.sy1,TV.z0-.004],[TV.sx0,TV.sy0,TV.z0-.004],[TV.sx1,TV.sy0,TV.z0-.004]],480,360,x=>{x.drawImage(TVC,0,0);const gr=x.createRadialGradient(240,180,60,240,180,300);gr.addColorStop(0,'rgba(255,255,255,.06)');gr.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=gr;x.fillRect(0,0,480,360);x.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<360;y+=3)x.fillRect(0,y,480,1)},false);
    const c=K.P((TV.sx0+TV.sx1)/2,(TV.sy0+TV.sy1)/2,TV.z0-.01);if(c)glowAt(g,c[0],c[1],K.F*.5/c[2],[200,210,230],.12*tvI)}});
  cube(Q,S0,VCR.x0,VCR.x1,VCR.y0,VCR.y1,VCR.z0,VCR.z1,[40,40,42],{bias:.02,front:(g,K,it)=>{texQuad(g,K,[[VCR.x0+.005,VCR.y1-.005,VCR.z0-.001],[VCR.x1-.005,VCR.y1-.005,VCR.z0-.001],[VCR.x0+.005,VCR.y0+.005,VCR.z0-.001],[VCR.x1-.005,VCR.y0+.005,VCR.z0-.001]],460,80,x=>{
    x.fillStyle='rgb(36,36,38)';x.fillRect(0,0,460,80);x.fillStyle='rgb(20,20,20)';x.fillRect(150,18,170,22);x.fillStyle='rgb(12,22,14)';x.fillRect(330,14,110,32);
    x.fillStyle='rgba(110,255,150,.95)';x.font='bold 22px monospace';x.fillText(hmsStr(VCRCLK).slice(0,5),338,38);if(VCRREC&&Math.floor(t*2)%2===0){x.fillStyle='rgba(255,60,50,.95)';x.font='bold 14px monospace';x.fillText('● REC',338,62)}
    x.fillStyle='rgb(70,70,72)';[30,62,94].forEach(px=>x.fillRect(px,52,26,12));x.fillStyle='rgb(150,40,36)';x.fillRect(10,52,16,12)},{L:1,fk:0,fc:[0,0,0]})}});
  // armario y la puerta (cerrada)
  cube(Q,S0,WARD.x0+.005,WARD.x1,0,WARD.h,WARD.z0,WARD.z1,[96,72,50]);
  const man=manBed(mo,u),J=man?skJoints(man,MANC):null;if(man)Q.push(figItem(J,MANC,{lit,hl:[0,-.3],glint:0,bias:1.0}));
  return {QB,Q,env,lit,J}}
let VCRCLK=0,VCRREC=false;
function cam2Shot(g,t,mo,u,o={}){const ks=tvFeed(t,mo,u);VCRCLK=ks.clock;VCRREC=mo!=='rec'||u>.8;const z=o.zoom||1;
  const K=cam3(CAM2),M=bedWorld(mo,u,t);rc2.fillStyle='#000';rc2.fillRect(0,0,W,H);drawWorld(rc2,K,M.QB,M.env);drawWorld(rc2,K,M.Q,M.env);
  const at=o.at==='mid'?vM(M.J.head,[(TV.sx0+TV.sx1)/2,(TV.sy0+TV.sy1)/2,TV.z0],.45):o.at==='head'?M.J.head:o.at==='tv'?[(TV.sx0+TV.sx1)/2,(TV.sy0+TV.sy1)/2,TV.z0]:(o.at||[0,1,1.6]);const src=digiZoom(RC2,K,at,z);
  cctv(g,src,t,{soft:.6,con:1.2,br:mo==='n6'?1.12:1.04,noise:.15});SHOT={kind:'cctv',cam:2,place:'DORMITORIO',date:DAYS[mo].date,sec:DAYS[mo].s0+u+(mo==='n6'&&u>=N6_GONE()?N6_JUMP:0),zoom:z,ir:mo==='n6'};return M}
// ================== LAS CÁMARAS (blanco y negro, infrarrojos de noche) ==================
// cámara barata de 1997: se graba a 810×1440, sin color; el zoom del grabador amplía la imagen YA GRABADA
const RW=810,RH=1440;
const [RC1,rc1]=OFF(W,H),[RC2,rc2]=OFF(W,H),[SM11,sm11]=OFF(540,960);
const NZ11=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
function cctv(g,src,t,o={}){sm11.setTransform(1,0,0,1,0,0);sm11.filter=`blur(${o.soft??.6}px)`;sm11.drawImage(src,0,0,540,960);sm11.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`grayscale(1) contrast(${o.con??1.18}) brightness(${o.br??1.06})`;g.drawImage(SM11,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(232,234,230)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.14;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.95){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.5})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  // al encender la luz, la cámara se queda deslumbrada un momento (exposición automática)
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
const [REC11,rec11]=OFF(RW,RH),[DZ11,dz11]=OFF(W,H);
function digiZoom(src,K,P,z){rec11.filter='blur(.5px)';rec11.drawImage(src,0,0,RW,RH);rec11.filter='none';if(z<=1.001)return REC11;
  const q=K.P(...P)||[W/2,H/2],sx=RW/W,cw=RW/z,ch=RH/z;let cx=q[0]*sx-cw/2,cy=q[1]*sx-ch/2;cx=clamp(cx,0,RW-cw);cy=clamp(cy,0,RH-ch);
  dz11.imageSmoothingEnabled=true;dz11.imageSmoothingQuality='high';dz11.drawImage(REC11,cx,cy,cw,ch,0,0,W,H);return DZ11}
// ---------- pérdida de señal ----------
function lostSignal(g,t,cam){const fi=Math.floor(t*25);g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5;g.drawImage(NZ11[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);g.fillStyle='rgba(240,240,236,.95)';g.font='64px VT';g.textAlign='center';g.fillText(`CAM ${cam} · SIN SEÑAL`,W/2,H*.47);SHOT={kind:'none'}}
// ================== RÓTULOS ==================
let SHOT={kind:'cctv',cam:1,place:'COCINA',date:'27-04-1997',sec:0,zoom:1};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362);
    if(S.ir){g.fillText('IR',70,412)}
    g.textAlign='right';g.fillText(S.date,W-70,262);g.fillText(hmsStr(S.sec),W-70,312);let y=362;if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y);y+=50}
    if(S.lapse){g.fillStyle='rgba(255,230,120,.95)';g.fillText(`▶▶ ${S.lapse}`,W-70,y)}}
  else if(S.kind==='ins'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
// ================== INSERTOS: el recorte de prensa de 1971 y la recreación de Bélmez ==================
const [INS,ins]=OFF(W,H);
// paso de vídeo casero: algo de color apagado, ruido, líneas y viñeta (no es la cámara de seguridad)
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,0,0,W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// ---------- el recorte (se dibuja una vez) ----------
const CPW=900,CPH=1250,[CLIP,clp]=OFF(CPW,CPH);let CLIP_OK=0;
const [PHO,pho]=OFF(380,260),[PFC,pfc]=OFF(240,300);
// foto de periódico: trama de puntos según lo oscuro
function halftone(x,src,X,Y,w,h,cell){const sw=src.width,sh=src.height,d=src.getContext('2d').getImageData(0,0,sw,sh).data;x.fillStyle='rgb(236,228,206)';x.fillRect(X,Y,w,h);x.fillStyle='rgb(24,20,18)';
  for(let j=0;j*cell<h;j++)for(let i=0;i*cell<w;i++){const ox=(j%2)*cell/2,sx=Math.min(sw-1,((i*cell+ox)/w*sw)|0),sy=Math.min(sh-1,(j*cell/h*sh)|0),k=(sy*sw+sx)*4,l=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;
    const r=cell*.62*Math.sqrt(clamp(1-l,0,1));if(r>.3){x.beginPath();x.arc(X+i*cell+ox,Y+j*cell,r,0,7);x.fill()}}}
// líneas de texto simuladas (ilegibles a esta distancia)
function fakeText(x,X,Y,w,n,lh,seed,first){for(let i=0;i<n;i++){let px=X+(i===0&&first?0:0);const y=Y+i*lh,end=i===n-1?X+w*(.35+hash(seed+i)*.4):X+w;
  if(i===0&&first){x.fillStyle='rgb(30,26,22)';x.font='700 19px Bask';x.textAlign='left';x.fillText(first,X,y+5);px=X+x.measureText(first).width+8}
  x.fillStyle='rgba(40,34,28,.62)';while(px<end-8){const ww=Math.min(end-px,14+hash(seed*7+i*13+px)*58);x.fillRect(px,y-4,ww,9);px+=ww+7}}}
function buildClip(){if(CLIP_OK)return;CLIP_OK=1;
  // la foto: cemento iluminado con flash y la cara en medio
  pho.fillStyle='rgb(150,146,138)';pho.fillRect(0,0,380,260);for(let i=0;i<900;i++){pho.fillStyle=`rgba(${hash(i)>.5?40:230},${hash(i)>.5?36:226},${hash(i)>.5?30:216},${.05+hash(i*3)*.1})`;pho.fillRect(hash(i*1.3)*380,hash(i*2.9)*260,2+hash(i*5)*5,2+hash(i*7)*4)}
  pho.strokeStyle='rgba(30,26,22,.5)';pho.lineWidth=2;pho.beginPath();pho.moveTo(0,212);pho.lineTo(380,226);pho.stroke();
  faceArt(pfc,{seed:5,open:.7},1);pho.save();pho.filter='blur(1.4px)';pho.drawImage(PFC,110,10,170,212);pho.restore();
  const fl=pho.createRadialGradient(190,120,30,190,130,260);fl.addColorStop(0,'rgba(255,255,255,.12)');fl.addColorStop(1,'rgba(0,0,0,.5)');pho.fillStyle=fl;pho.fillRect(0,0,380,260);
  // el papel, amarillento y con el borde recortado a mano
  const x=clp;x.clearRect(0,0,CPW,CPH);x.save();x.beginPath();const pts=[];for(let i=0;i<=40;i++)pts.push([i/40*CPW,6+hash(i*1.7)*10]);for(let i=0;i<=56;i++)pts.push([CPW-6-hash(i*2.3)*10,i/56*CPH]);
  for(let i=40;i>=0;i--)pts.push([i/40*CPW,CPH-6-hash(i*3.1)*12]);for(let i=56;i>=0;i--)pts.push([6+hash(i*4.7)*9,i/56*CPH]);pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();
  x.fillStyle='rgb(226,214,184)';x.fillRect(0,0,CPW,CPH);for(let i=0;i<70;i++){const px=hash(i*9.1)*CPW,py=hash(i*4.3)*CPH,r=40+hash(i*2.2)*160,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,110,60,${.05+hash(i)*.07})`);gr.addColorStop(1,'rgba(150,110,60,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  x.fillStyle='rgb(28,24,20)';x.textAlign='left';x.font='700 26px Inter';x.fillText('SUCESOS',50,62);x.fillRect(50,76,800,4);x.fillRect(50,84,800,1.5);
  x.font='700 76px Bask';x.textAlign='center';['APARECE UNA CARA','EN EL SUELO','DE UNA COCINA'].forEach((s,i)=>x.fillText(s,CPW/2,168+i*86,820));
  x.font='italic 400 27px Bask';['En Bélmez de la Moraleda (Jaén). Los vecinos','hacen cola en la puerta de la casa para verla.'].forEach((s,i)=>x.fillText(s,CPW/2,452+i*38));
  halftone(x,PHO,70,510,760,520,6.5);x.strokeStyle='rgb(28,24,20)';x.lineWidth=2;x.strokeRect(70,510,760,520);
  x.font='italic 400 22px Bask';x.textAlign='left';x.fillText('El rostro, en el suelo de la cocina de la casa.',72,1062);
  [70,330,590].forEach((cx,c)=>fakeText(x,cx,1100,240,6,26,c*31+5,c===0?'BÉLMEZ. —':null));
  // pliegue
  const fg=x.createLinearGradient(0,690,0,730);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.5,'rgba(60,40,20,.16)');fg.addColorStop(.55,'rgba(255,250,235,.16)');fg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=fg;x.fillRect(0,690,CPW,40);x.restore()}
// la mesa: madera oscura, la lámpara arriba
function tableBG(x){x.fillStyle='rgb(46,34,24)';x.fillRect(0,0,W,H);for(let i=0;i<140;i++){x.strokeStyle=`rgba(${hash(i)>.5?20:90},${hash(i)>.5?14:66},${hash(i)>.5?8:44},${.12+hash(i*3)*.2})`;x.lineWidth=1+hash(i*5)*4;x.beginPath();const y=hash(i*7)*H;x.moveTo(0,y);x.bezierCurveTo(W*.3,y+(hash(i*2)-.5)*60,W*.7,y+(hash(i*4)-.5)*60,W,y+(hash(i*6)-.5)*40);x.stroke()}}
function clippingShot(g,t){buildClip();const u=t-LT(1);
  tableBG(ins);const k0=ez(u,0,3.1),k1=ez(u,3.1,LE(1)-LT(1)+.1);const s=lerp(lerp(.9,.97,k0),1.5,k1),fx=CPW/2,fy=lerp(560,770,k1),cx=W/2+lerp(0,0,k1),cy=lerp(1185,1040,k1),rot=lerp(-.035,-.02,k1);
  ins.save();ins.translate(cx,cy);ins.rotate(rot);ins.scale(s,s);ins.translate(-fx,-fy);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(CLIP,0,0);ins.restore();
  const lg=ins.createRadialGradient(W*.46,H*.5,80,W*.5,H*.55,H*.75);lg.addColorStop(0,'rgba(255,230,190,.10)');lg.addColorStop(1,'rgba(0,0,0,.55)');ins.fillStyle=lg;ins.fillRect(0,0,W,H);
  vhsPass(g,INS,t,{sat:.5,sep:.25,soft:.8});SHOT={kind:'ins',label:'ARCHIVO',sub:'PRENSA · JAÉN, 1971 (RECREACIÓN)'}}
// ---------- la recreación: corte del suelo con la cara, el pico, el cemento, la cara otra vez y la fosa ----------
const DG={A:[150,925],B:[790,925],d:[170,-175],m:150};   // bloque: esquina delantera izq/der, fondo y píxeles por metro
const DGW={pic:.21,cem:1.25,vol:2.11,cav:3.32,hue:4.81};
function blockPt(fx,fz,y){return [DG.A[0]+(DG.B[0]-DG.A[0])*fx+DG.d[0]*fz,DG.A[1]+DG.d[1]*fz+y*DG.m]}
function diagramShot(g,t){const u=t-LT(2),x=ins;x.fillStyle='rgb(14,15,17)';x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=1;for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<H;j+=40){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
  const kPic=ez(u,DGW.pic,DGW.cem-.1),kCem=ez(u,DGW.cem,DGW.vol-.1),kVol=ez(u,DGW.vol,DGW.vol+.8),kCav=ez(u,DGW.cav,DGW.hue-.15),kHue=ez(u,DGW.hue,DGW.hue+.5);
  const A=DG.A,B=DG.B,d=DG.d,bot=3.0,FX=.5,FW=.3;// la cara en el borde delantero, en medio
  const P=(fx,fz,y)=>blockPt(fx,fz,y);const poly=(pts,fill,stroke,lw)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw||2;x.stroke()}};
  // cara delantera: losa y tierra por capas
  poly([P(0,0,0),P(1,0,0),P(1,0,bot+.15),P(0,0,bot+.15)],'rgb(72,58,44)');
  for(let i=0;i<5;i++){const y0=.12+i*.6;poly([P(0,0,y0),P(1,0,y0),P(1,0,y0+.6),P(0,0,y0+.6)],`rgb(${78-i*9},${62-i*7},${46-i*5})`)}
  x.save();x.beginPath();x.rect(A[0],A[1],B[0]-A[0],(bot+.15)*DG.m);x.clip();for(let i=0;i<220;i++){const px=A[0]+hash(i*3.3)*(B[0]-A[0]),py=A[1]+20+hash(i*5.9)*(bot*DG.m);x.fillStyle=`rgba(${hash(i)>.5?150:30},${hash(i)>.5?130:24},${hash(i)>.5?100:18},.5)`;x.beginPath();x.ellipse(px,py,2+hash(i*7)*7,2+hash(i*9)*4,hash(i)*3,0,7);x.fill()}
    x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let i=-30;i<40;i++){x.beginPath();x.moveTo(A[0]+i*24,A[1]+20);x.lineTo(A[0]+i*24+300,A[1]+320+bot*DG.m);x.stroke()}x.restore();
  poly([P(0,0,0),P(1,0,0),P(1,0,.12),P(0,0,.12)],'rgb(170,168,160)','rgba(255,255,255,.5)',1.5);
  // lado derecho
  poly([P(1,0,0),P(1,1,0),P(1,1,bot+.15),P(1,0,bot+.15)],'rgb(44,36,28)');poly([P(1,0,0),P(1,1,0),P(1,1,.12),P(1,0,.12)],'rgb(120,118,112)');
  // arriba: el suelo de la cocina
  poly([P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0)],'rgb(150,148,140)','rgba(255,255,255,.55)',2);
  // la cara, el picado, el cemento nuevo y la cara otra vez (en el suelo, en perspectiva)
  const face=(a)=>{if(a<=0)return;faceArt(pfc,{seed:5,open:.7},1);const bl=P(FX-FW/2,.9,0),br=P(FX+FW/2,.9,0),fl=P(FX-FW/2,.1,0);x.save();x.globalAlpha=a;x.filter='blur(.8px)';
    x.setTransform((br[0]-bl[0])/240,(br[1]-bl[1])/240,(fl[0]-bl[0])/300,(fl[1]-bl[1])/300,bl[0],bl[1]);x.drawImage(PFC,0,0);x.restore()};
  const patch=[P(FX-FW*.62,.05,0),P(FX+FW*.62,.05,0),P(FX+FW*.62,.95,0),P(FX-FW*.62,.95,0)];
  face(1-kPic);
  if(kPic>0)poly(patch,`rgba(70,64,58,${.85*kPic*(1-kCem)})`,`rgba(255,255,255,${.3*kPic*(1-kCem)})`,1.5);
  if(kCem>0){x.save();x.beginPath();patch.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();const y0=patch[2][1],y1=patch[0][1];x.fillStyle='rgb(186,184,176)';x.fillRect(0,y1-(y1-y0)*kCem,W,(y1-y0)*kCem+4);x.restore();
    poly(patch,null,`rgba(255,255,255,${.45*kCem})`,1.5)}
  face(kVol);
  // el pico: tres golpes
  if(u>DGW.pic-.15&&u<DGW.cem){const ph=((u-DGW.pic)/.32)%1,hit=u-DGW.pic,an=-1.2+Math.min(1,ph*1.6)*1.25;const hx=P(FX,.5,0);x.save();x.translate(hx[0]+150,hx[1]-170);x.rotate(an);x.strokeStyle='rgb(190,150,100)';x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(-150,170);x.stroke();
    x.strokeStyle='rgb(200,200,206)';x.lineWidth=14;x.beginPath();x.moveTo(-200,140);x.quadraticCurveTo(-150,165,-110,215);x.stroke();x.restore();
    if(hit>0)for(let i=0;i<14;i++){const ag=((hit/.32)%1),c=P(FX+(hash(i)-.5)*.2,.5,0);x.fillStyle=`rgba(200,196,186,${1-ag})`;x.fillRect(c[0]+(hash(i*3)-.5)*160*ag,c[1]-90*ag+120*ag*ag,6,6)}}
  // la fosa, en el corte delantero
  if(kCav>0){const dep=bot*kCav,w0=FW*1.25,w1=FW*.95,pts=[P(FX-w0/2,0,0),P(FX+w0/2,0,0),P(FX+w1/2,0,dep),P(FX-w1/2,0,dep)];poly(pts,'rgb(8,8,9)','rgba(255,255,255,.75)',2.5);
    poly([P(FX-w0/2,0,0),P(FX+w0/2,0,0),P(FX+w0/2,.9,0),P(FX-w0/2,.9,0)],`rgba(8,8,9,${kCav})`,`rgba(255,255,255,${.5*kCav})`,2)}
  // los huesos al fondo
  if(kHue>0){x.save();x.globalAlpha=kHue;const c=P(FX,0,bot-.18);x.strokeStyle='rgb(236,232,220)';x.fillStyle='rgb(236,232,220)';x.lineWidth=5;x.lineCap='round';
    [[-44,-4,.2],[34,4,-.3]].forEach(([dx,dy,a])=>{x.save();x.translate(c[0]+dx,c[1]+dy);x.rotate(a);x.fillStyle='rgb(236,232,220)';x.beginPath();x.ellipse(0,0,27,23,0,0,7);x.fill();x.fillRect(-12,15,24,11);x.fillStyle='rgb(8,8,9)';x.beginPath();x.ellipse(-10,-1,7,8,0,0,7);x.fill();x.beginPath();x.ellipse(10,-1,7,8,0,0,7);x.fill();x.beginPath();x.moveTo(0,6);x.lineTo(-3,12);x.lineTo(3,12);x.fill();x.restore()});x.lineWidth=7;
    [[-70,22,40,24],[ -10,26,60,18],[0,14,70,4]].forEach(([dx,dy,ex,ey])=>{x.beginPath();x.moveTo(c[0]+dx,c[1]+dy);x.lineTo(c[0]+dx+ex,c[1]+dy+ey-10);x.stroke()});x.restore()}
  // regla de profundidad
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;x.fillStyle='rgba(255,255,255,.85)';x.font='34px VT';x.textAlign='right';const r0=P(0,0,0);x.beginPath();x.moveTo(r0[0]-24,r0[1]);x.lineTo(r0[0]-24,r0[1]+bot*DG.m);x.stroke();
  for(let m=0;m<=3;m++){const y=r0[1]+m*DG.m;x.beginPath();x.moveTo(r0[0]-36,y);x.lineTo(r0[0]-24,y);x.stroke();x.fillText(m+' m',r0[0]-42,y+10)}
  // rótulos
  const lab=(s,p,q,a,red)=>{if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=red?'rgb(232,40,40)':'rgba(255,255,255,.85)';x.fillStyle=red?'rgb(240,60,56)':'rgb(240,240,236)';x.lineWidth=2.5;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();x.beginPath();x.arc(p[0],p[1],5,0,7);x.fill();x.font='500 38px Inter';x.textAlign=q[0]>p[0]?'left':'right';s.split('\n').forEach((l,i)=>{const tx=q[0]+(q[0]>p[0]?12:-12),ty=q[1]+12+i*44;x.lineWidth=7;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(l,tx,ty);x.fillText(l,tx,ty)});x.restore()};
  const fc=P(FX,.5,0);lab('la cara',fc,[fc[0]+190,fc[1]-150],(1-kPic)*ez(u,0,.25)*(1-kVol)+0,false);
  lab('picada',fc,[fc[0]+190,fc[1]-150],kPic*(1-kCem),false);lab('cemento nuevo',fc,[fc[0]+190,fc[1]-150],kCem*(1-kVol),false);lab('vuelve a salir',fc,[fc[0]+190,fc[1]-150],kVol*(1-ez(u,DGW.cav,DGW.cav+.3)),true);
  if(kVol>0&&u<DGW.cav){const pu=(u-DGW.vol)%.7/.7;x.save();x.strokeStyle=`rgba(240,50,46,${.8*(1-pu)})`;x.lineWidth=4;x.beginPath();x.ellipse(fc[0],fc[1],80+pu*60,40+pu*30,0,0,7);x.stroke();x.restore()}
  const bc=P(FX,0,bot-.15);lab('restos humanos\na casi 3 m',bc,[bc[0]+190,bc[1]-150],kHue,true);if(kHue>0){const pu=((u-DGW.hue)%.8)/.8;x.save();x.strokeStyle=`rgba(240,50,46,${.85*(1-pu)*kHue})`;x.lineWidth=4;x.beginPath();x.ellipse(bc[0],bc[1]+6,70+pu*50,34+pu*22,0,0,7);x.stroke();x.restore()}
  if(kCav>0&&kHue<=0){const dc=P(FX,0,bot*kCav);lab(`cavan: ${(bot*kCav).toFixed(1).replace('.',',')} m`,dc,[dc[0]+190,dc[1]-30],kCav,false)}
  vhsPass(g,INS,t,{sat:.75,soft:.6,noise:.1,vig:.45});SHOT={kind:'ins',label:'RECREACIÓN',sub:'BÉLMEZ DE LA MORALEDA · 1971-1972'}}
// ================== PLANOS ==================
DAYS.n1.s0=hms(3,9,59);
const FP=id=>[FACES[id].x,0,FACES[id].z];
// plano de la cámara 1: momento (mo), segundos dentro de ese momento (u), zoom del grabador sobre un punto (at)
function cam1Shot(g,t,mo,u,o={}){const z=o.zoom||1;const ks=kState(mo,u,o);const {K}=kitchenFrame(rc1,ks,CAM1);const src=digiZoom(RC1,K,o.at||[-.3,.3,2.3],z);
  const ir=ks.mode==='ir';cctv(g,src,t,{soft:.6,con:ir?1.28:1.16,br:ir?1.12:1.04,flash:ks.flash,noise:ir?.18:.13});
  SHOT={kind:'cctv',cam:1,place:'COCINA',date:DAYS[mo].date,sec:o.clock??ks.clock,zoom:z,ir,lapse:o.lapse};return ks}
const hookU=t=>HOOK_U0+(t-LT(0));
// montaje de las noches: «Tapé el agujero» (18-04, con luz) y luego una cara cada noche, a las 03:10
const MSEG=[0,1.3,2.1,2.85,3.5,4.15].map(x=>WT(12,x)),MNAME=['fill','m1','m2','m3','m4','m5'],MFACE=[null,'R1','F2','F3','F4','F5'];
function montage(g,t){let i=0;for(let j=0;j<MSEG.length;j++)if(t>=MSEG[j])i=j;const mo=MNAME[i],u=t-MSEG[i],end=i<5?MSEG[i+1]:LE(12),dur=end-MSEG[i];
  if(i===0){cam1Shot(g,t,'fill',u+.4);return}
  // cada noche la cara sale en pocos segundos de grabación: la cinta va acelerada (▶▶) y el reloj salta
  const k=clamp(u/(dur-.12));MFORM=()=>ease(clamp(k*1.15));const lap=i<5;const id=MFACE[i];
  cam1Shot(g,t,mo,u*(lap?40:1),{lapse:lap?'x40':null,zoom:i===5?lerp(1.5,1.0,ez(t,MSEG[5]+.3,LE(12)-.4)):1.5,at:i===5?[-.4,0,2.0]:vM(FP(id),[-.35,0,2.0],.35)})}
const SC={
  hook:(g,t)=>{const u=hookU(t);cam1Shot(g,t,'n6',u,{zoom:lerp(1,2.5,ez(t,LT(0)+.5,LT(0)+3.6)),at:vA(FP('F6'),[0,0,.02])})},
  news:(g,t)=>clippingShot(g,t),
  belmez:(g,t)=>diagramShot(g,t),
  rent:(g,t)=>cam1Shot(g,t,'rent',t-LT(3)),
  cams:(g,t)=>cam2Shot(g,t,'cams',t-LT(4),{zoom:lerp(1,2.3,ez(t,WT(4,C_LOOK+.05),WT(4,C_LOOK+.75))),at:'head'}),
  stain:(g,t)=>cam1Shot(g,t,'stain',t-LT(5),{zoom:lerp(1,1.6,ez(t,WT(5,2.6),WT(5,4.2))),at:FP('F1')}),
  eyes:(g,t)=>cam1Shot(g,t,'eyes',t-LT(6),{zoom:lerp(1.3,2.7,ez(t,LT(6),WT(6,1.6))),at:FP('F1')}),
  pick:(g,t)=>{const c=WT(7,P_CUT);if(t<c)cam1Shot(g,t,'pick',t-LT(7),{zoom:1.25,at:[-.7,.6,2.6]});else cam1Shot(g,t,'trowel',t-c,{zoom:lerp(1.25,1.7,ez(t,c,LE(7))),at:FP('F1')})},
  night:(g,t)=>{const c=WT(8,N1_CUT);if(t<c){cam2Shot(g,t,'rec',t-LT(8));return}cam1Shot(g,t,'n1',t-c,{zoom:lerp(1.2,2.7,ez(t,WT(8,2.4),WT(8,4.4))),at:FP('F1')})},
  dig:(g,t)=>{const u=t-LT(9),D=DAYS.dig;const lap=u<DG_LAPSE;const clock=lap?D.s0+Math.floor(u/DG_LAPSE*DG_STEPS)*742+(u%(DG_LAPSE/DG_STEPS))*30:hms(11,20,41)+(u-DG_LAPSE);
    cam1Shot(g,t,'dig',u,{clock,lapse:lap?'x360':null,zoom:lap?1.3:lerp(1.3,1.9,ez(t,WT(9,DG_HIT),WT(9,DG_HIT+.8))),at:[HX,-.2,HZ]})},
  bones:(g,t)=>{const u=t-LT(10);cam1Shot(g,t,'bones',u,{zoom:lerp(1.4,2.6,ez(t,WT(10,.6),WT(10,2.0)))*(1-0)-(lerp(0,1.0,ez(t,WT(10,3.4),WT(10,5.0)))),at:vM([HX,.1,HZ-.15],BN_SK2,ez(t,WT(10,2.5),WT(10,3.3)))})},
  guardia:(g,t)=>{const u=t-LT(11);const k=ez(t,WT(11,2.2),WT(11,3.2));cam1Shot(g,t,'sack',u,{zoom:lerp(1.2,2.6,k),at:vM([.3,.4,2.6],[.05,.05,3.15],k)})},
  more:(g,t)=>montage(g,t),
  sixth:(g,t)=>{const k1=ez(t,LT(13)+.3,LT(13)+1.5),k2=ez(t,LT(13)+1.55,LT(13)+1.95);cam2Shot(g,t,'n6',t-LT(13),{zoom:lerp(lerp(1,2.6,k1),1.35,k2),at:k2>0?'mid':'tv'})},
  mine:(g,t)=>cam1Shot(g,t,'n6',t-LT(13),{zoom:3.3,at:vA(FP('F6'),[.0,0,.02])}),
  rule:(g,t)=>cam1Shot(g,t,'n6',t-LT(13),{zoom:lerp(3.3,1.2,ez(t,LT(15),WT(15,2.6))),at:vM(vA(FP('F6'),[0,0,.02]),[(GRAVE.x0+GRAVE.x1)/2,0,(GRAVE.z0+GRAVE.z1)/2],ez(t,LT(15),WT(15,2.6)))}),
  end:(g,t)=>{if(t<END_CUT){cam1Shot(g,t,'n6',t-LT(13),{zoom:lerp(1.2,1.45,ez(t,WT(16,.5),END_CUT)),at:[(GRAVE.x0+GRAVE.x1)/2,0,(GRAVE.z0+GRAVE.z1)/2]})}else{const E2=END_CUT+.95;if(t>=E2-.02&&t<E2+.3){lostSignal(g,t,2);return}
    if(t<E2)cam2Shot(g,t,'n6',t-LT(13),{zoom:lerp(1.15,1.3,ez(t,END_CUT,E2)),at:'head'});
    else if(t<E3)cam2Shot(g,t,'n6',t-LT(13),{zoom:lerp(1.2,1.32,ez(t,E2,E3)),at:'tv'});
    else{// la cocina, media hora después: él, de pie al borde de su tumba; al final levanta la cabeza hacia la cámara
      const u=t-LT(13);cam1Shot(g,t,'n6',u,{man:manGraveEnd(t-E3),clock:DAYS.n6.s0+u+N6_JUMP,zoom:lerp(1.45,2.2,ez(t,E3,DUR-.2)),at:[-.62,1.0,1.8]})}}}};
const END_CUT=LT(13)+U6_SINK+1.5,E3=END_CUT+.95+.3+.8;
window.COVER_AT=LT(0)+3.9;
window.DATE=()=>'';
const CAMCUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT);
const CUTS=[WT(7,P_CUT),WT(8,N1_CUT),...MSEG.slice(1),END_CUT,LT(13)+U6_SINK,...CAMCUTS,END_CUT+.93,END_CUT+1.25];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach((c,i)=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*(i===9?.7:.45))});return a};
window.TEXT_OFF=WT(16,2.35);
// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
function stepsAlong(t0,t1,dfn,L,fn){let n0=Math.floor(Math.max(0,dfn(t0))/L+1e-6),last=-9,d1=Math.max(0,dfn(t1));
  for(let t=t0+.005;t<=t1;t+=.005){const n=Math.floor(Math.max(0,dfn(t))/L+1e-6);if(n!==n0){fn(t);last=t}n0=n}
  if(d1>.05){let te=t1;for(let t=t0;t<=t1;t+=.005)if(Math.max(0,dfn(t))>=d1-.01){te=t;break}if(te-last>.25)fn(te)}}
const turnAt=(t0,dur,yA,yB,o={})=>{const ns=turnSteps(yA,yB);for(let s=0;s<ns;s++)snd(t0+dur*(s+1)/ns-.03,'step',Object.assign({surf:'tile',gain:.4},o))};
const ticks=(t0,a,b)=>{const k0=Math.ceil(a-t0-1e-6);if(t0+k0<b)snd(t0+k0,'clocktick',{end:b,per:1,cut:b})};
const E2=END_CUT+.95;
LINES[6].fx='';                                           // el golpe va cuando él retrocede, no al empezar la frase
// ---------- ambientes por plano ----------
const R_ON=LT(3)+R_LIGHT,N1A=WT(8,N1_CUT);
[[0,LE(0),'kitnight'],[LT(1),LE(1),'archive'],[LT(2),LE(2),'diagram'],[LT(3),R_ON,'kitnight'],[R_ON,LE(3),'kitlit'],[LT(4),LE(4),'bedroom'],
 [LT(5),LE(6),'kitlit'],[LT(7),LE(7),'kitday'],[LT(8),N1A,'bedroom'],[N1A,LE(8),'kitnight'],[LT(9),LE(11),'kitday'],[LT(12),MSEG[1],'kitlit'],[MSEG[1],LE(12),'kitnight'],
 [LT(13),LE(13),'bednight'],[LT(14),END_CUT,'kitnight'],[END_CUT,E3,'bednight'],[E3,DUR,'kitnight']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// el reloj de pared de la cocina, en los planos de noche y de tarde (cuadra con los segundos del rótulo)
ticks(LT(0)-HOOK_U0,0,LE(0));ticks(LT(5),LT(5),LE(5));ticks(LT(6),LT(6),LE(6));ticks(N1A,N1A,LE(8));ticks(LT(13),LT(14),LT(13)+U6_SINK-.15);
// ---------- gancho: la cara se forma en el cemento; el zoom sube y para en «no estaba» ----------
const F6P=pan1(FP('F6')),F1P=pan1(FP('F1'));
snd(.05,'k_face',{end:LT(0)+U6_F1-HOOK_U0,gain:1.1,pan:F6P});
snd(LT(0)+.5,'sub',{end:WT(0,3.78),cut:LE(0)});snd(WT(0,3.78),'hit');
// ---------- archivo: el recorte ----------
snd(LT(1)+.05,'paper',{cut:LE(1)});snd(WT(1,3.1),'sub',{end:WT(1,3.7),cut:LE(1)});snd(WT(1,3.7),'hit2');
// ---------- recreación: el pico, el cemento, la cara otra vez, la fosa, los huesos ----------
for(let k=0;k<3;k++){const h=LT(2)+DGW.pic+.32*(k+.625);snd(h-.17,'k_swing',{pan:.2});snd(h,'k_pick',{gain:.75,pan:0})}
snd(LT(2)+DGW.cem,'k_pour',{end:LT(2)+DGW.cem+.7});
snd(LT(2)+DGW.vol,'k_face',{end:LT(2)+DGW.vol+.8,gain:.9,speed:1.6});snd(LT(2)+DGW.vol,'hit2');
for(let k=0;k<5;k++){const tt=LT(2)+DGW.cav+.04+k*.29;snd(tt,k%2?'k_dirt':'k_shovel',{gain:.7})}
snd(LT(2)+DGW.hue,'hit');snd(LT(2)+DGW.hue+.04,'k_skull',{gain:.8});snd(LT(2)+DGW.hue+.12,'k_skull',{gain:.5});
// ---------- 07-04: abre la puerta, entra, da la luz, deja la bolsa ----------
{const t0=LT(3),dp=pan1([(DR.x0+DR.x1)/2,1,KZ1]);
  snd(t0+R_PUSH-.05,'unlock',{});snd(t0+R_PUSH,'k_doorcreak',{end:t0+R_PUSH+.85,pan:dp});snd(t0+R_PUSH+.86,'thud',{soft:1});
  snd(t0+R_IN0-.1,'k_bag',{end:t0+R_W1,gain:.35,pan:dp});
  stepsAlong(t0+R_IN0,t0+R_IN1,t=>(t-t0-R_IN0)*.9,.6,t=>snd(t,'step',{surf:'tile',gain:.7}));
  turnAt(t0+R_IN1,R_TURN1-R_IN1,Math.PI,R_YAW1);
  snd(t0+R_REACH,'cloth');snd(t0+R_LIGHT-.015,'swclick',{});
  turnAt(t0+R_TURN2,.3,R_YAW1,R_YAW2+2*Math.PI);
  stepsAlong(t0+R_W0,t0+R_W1,t=>(t-t0-R_W0)*.95,.6,t=>snd(t,'step',{surf:'tile',gain:.7}));
  turnAt(t0+R_W1,R_TURN3-R_W1,RP2.yaw(RP2.L),Math.PI/2);
  const tp=pan1([1.0,TB.h,2.03]);snd(t0+R_TURN3,'k_bag',{end:t0+R_PLACE+.3,gain:.9,pan:tp});snd(t0+R_PLACE,'thud',{soft:1});
  snd(t0+R_LOOK,'cloth')}
// ---------- dormitorio: las cámaras; se gira y mira a la cámara ----------
snd(LT(4),'k_tvhiss',{end:LE(4)});snd(LT(4)+C_LOOK,'springs',{});snd(LT(4)+C_LOOK+.08,'cloth');
snd(LT(4)+C_LOOK-.4,'sub',{end:LT(4)+C_LOOK+.75,cut:LE(4)});snd(LT(4)+C_LOOK+.75,'hit2');
// ---------- 14-04: frota la mancha ----------
snd(LT(5)+.3,'k_scrub',{end:LT(5)+S_STOP+.6,u0:.3,rate:1.7,stop:LT(5)+S_STOP,gain:1,pan:F1P});
snd(LT(5)+S_STOP+.15,'cloth');snd(LT(5)+S_STOP+.35,'exhale',{end:LT(5)+S_STOP+1.5,gain:.1,pan:F1P});
// ---------- 15-04: los ojos; retrocede y se tapa la boca ----------
snd(LT(6),'sub',{end:LT(6)+E_BACK,cut:LE(6)});snd(LT(6)+E_BACK,'hit');
stepsAlong(LT(6)+E_BACK,LT(6)+E_BACK+.7,t=>EP.L*ez(t-LT(6),E_BACK,E_BACK+.7),.21,t=>snd(t,'step',{surf:'tile',gain:.6}));
snd(LT(6)+E_BACK+.78,'cloth');snd(LT(6)+E_BACK+1.15,'hidebreath',{end:LE(6),gain:.13,rate:.9,cut:LE(6)});
// ---------- 16-04: el pico (tres golpes) y la llana ----------
P_HITS.forEach((h,i)=>{snd(LT(7)+h-.2,'k_swing',{pan:F1P});snd(LT(7)+h,'k_pick',{gain:1,pan:F1P});if(i===0)snd(LT(7)+(i?P_HITS[i-1]+.12:.32),'cloth')});
snd(WT(7,P_CUT),'k_trowel',{end:LE(7),u0:0,w:2.3,gain:1,pan:F1P});
// ---------- 16-04 noche: deja la cámara grabando; a las 03:10 la cara sale en el cemento fresco ----------
snd(LT(8)+.78,'recclick',{});snd(LT(8)+.9,'reelmotor',{end:N1A,cut:N1A});snd(LT(8),'k_tvhiss',{end:N1A});
snd(WT(8,N1_F0),'k_face',{end:WT(8,N1_F1),gain:1.1,pan:F1P});snd(WT(8,N1_F0),'sub',{end:WT(8,3.75),cut:LE(8)});snd(WT(8,3.75),'hit2');
// ---------- 17-04: cava (cámara rápida) y la pala da con algo ----------
{const t0=LT(9),HP=pan1([HX,0,HZ]),PP=pan1([PILE.x,0,PILE.z]);snd(t0,'ffwd',{end:t0+DG_LAPSE,cut:t0+DG_LAPSE});
  for(let i=0;i<DG_STEPS;i++){const kind=['in','lift','throw','in','throw','lift','in','throw'][i%8],tt=t0+i*DG_LAPSE/DG_STEPS;snd(tt,'ptap');
    if(kind==='in')snd(tt+.01,'k_shovel',{gain:.8,pan:HP});else if(kind==='throw')snd(tt+.03,'k_dirt',{gain:.8,pan:PP});else snd(tt+.01,'k_soil',{end:tt+.2,pan:HP})}
  snd(t0+DG_LAPSE+.02,'cloth');snd(t0+DG_HIT-.05,'k_shovel',{gain:.6,pan:HP});snd(t0+DG_HIT,'k_bonehit',{pan:HP});snd(t0+DG_HIT+.02,'hit2');
  snd(t0+DG_HIT+.55,'cloth');snd(t0+DG_HIT+.7,'k_soil',{end:t0+DG_HIT+1.3,gain:.6,pan:HP})}
// ---------- 17-04, 11:24: saca el cráneo y lo deja en el borde; la campana de la iglesia ----------
{const t0=LT(10),HP=pan1([HX,0,HZ]),SP=pan1(BN_SK2);snd(t0+.05,'hit2');snd(t0+.2,'cloth');snd(t0+.4,'k_soil',{end:t0+1.3,gain:.9,pan:HP});
  snd(t0+.95,'sub',{end:WT(10,3.14),cut:LE(10)});snd(t0+2.45,'cloth');snd(t0+3.15,'k_skull',{pan:SP});snd(t0+3.3,'cloth');snd(t0+3.55,'k_soil',{end:t0+4.3,gain:.6,pan:HP});
  snd(WT(10,3.14),'k_bell',{gain:1,pan:-.55});snd(WT(10,3.14)+2.6,'k_bell',{gain:.8,pan:-.55})}
// ---------- 17-04, 13:46: llega la Guardia Civil (en la calle, fuera de plano) ----------
snd(WT(11,.55),'k_fardoor',{pan:.6});snd(WT(11,.85),'k_fardoor',{pan:.62,gain:.8});snd(WT(11,1.25),'k_farradio',{end:WT(11,2.3),pan:.6});
snd(WT(11,2.2),'sub',{end:WT(11,3.1),cut:LE(11)});snd(WT(11,3.1),'hit2');
// ---------- el montaje: tapa el agujero; una cara cada noche (la cinta va acelerada) ----------
snd(LT(12),'k_trowel',{end:MSEG[1],u0:.4,w:2.3,gain:.9,pan:pan1([(PATCH.x0+PATCH.x1)/2,0,(PATCH.z0+PATCH.z1)/2])});
for(let i=1;i<MSEG.length;i++){const a=MSEG[i],b=i<5?MSEG[i+1]:LE(12),lap=i<5,fp=pan1(FP(MFACE[i]));snd(a-.02,'glitch');snd(a,'ptap');
  if(lap)snd(a,'ffwd',{end:b,cut:b});snd(a+.02,'k_face',{end:a+(b-a)*(lap?.8:.9),gain:lap?.8:1,speed:lap?2.2:1.2,pan:fp,cut:b})}
// ---------- 27-04, dormitorio: la tele enseña la cocina; «Tiene gafas»: se toca las gafas ----------
snd(LT(13),'k_tvhiss',{end:LE(13)});snd(LT(13)+U6_GLASS-.38,'cloth');snd(LT(13)+U6_GLASS+.04,'k_glasses',{pan:pan2([SITB.x,1.3,SITB.z])});snd(LT(13)+U6_GLASS+1.7,'cloth');
snd(LT(13)+.8,'heart',{end:LT(13)+U6_SINK-.15,bpm0:70,bpm1:128});
snd(LT(14),'sub',{end:LT(15),cut:LT(15)});
// ---------- la grieta dibuja una tumba alrededor de su cara; la losa se hunde ----------
{const gp=pan1([(GRAVE.x0+GRAVE.x1)/2,0,(GRAVE.z0+GRAVE.z1)/2]),n=7;
  for(let i=0;i<n;i++){const t0=LT(13)+U6_C0+(U6_C1-U6_C0)*(i/n+.03*hash(i)),d=(U6_C1-U6_C0)/n*.45;snd(t0,'k_crack',{end:t0+d,gain:.8+.04*i,pan:gp})}
  const TS=LT(13)+U6_SINK;snd(TS-1.7,'riser',{end:TS-.12});
  snd(TS-.12,'silence',{end:TS});                       // (después de todo lo anterior: lo deja mudo)
  snd(TS,'stinger');snd(TS,'k_slab',{pan:gp});snd(TS,'hit');snd(TS+.35,'k_pebbles',{end:END_CUT,pan:gp})}
// ---------- el final: él en la cama; se va la señal; la cama vacía; él en la cocina, al borde, mira a la cámara ----------
snd(END_CUT,'k_tvhiss',{end:E3});snd(END_CUT+.05,'springs',{});snd(END_CUT,'hidebreath',{end:E2-.02,gain:.2,rate:1.25,cut:E2});
snd(E2-.02,'glitch');snd(E2,'hit2');snd(E2,'nosignal',{end:E2+.3});
snd(E3-.02,'glitch');snd(E3,'hit2');
snd(E3+.95,'cloth');snd(E3+.9,'sub',{end:E3+1.78,cut:E3+1.8});snd(E3+1.78,'hit');
// ---------- cambios de plano: un tirón de estática ----------
[...CAMCUTS,WT(7,P_CUT),N1A,END_CUT].forEach(t=>snd(t-.02,'glitch'));[LT(3),LT(8),LT(12),LT(13)].forEach(t=>snd(t,'hit2'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
