// S12 · "SONÁMBULO" — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche) en un piso de
// Madrid, marzo de 1999: CAM 1 en el recibidor (mira por el pasillo hacia la puerta de casa) y CAM 2 en el dormitorio.
// Hecho real de partida: Kenneth Parks (Toronto, 24-05-1987) se levantó dormido, condujo unos 23 km hasta casa de sus suegros, mató a su
// suegra e hirió a su suegro; no recordaba nada; el jurado lo absolvió (1988) y el Supremo de Canadá lo confirmó (1992). El resto es ficción.
// Consecuencias: cada vuelta deja huellas de barro (se quedan en el suelo); la puerta que se deja abierta se queda abierta; la llave se queda
// en el cajón; la campanilla se queda en el picaporte; el que entra deja huellas en el pasillo y en el dormitorio; por la mañana él tiene
// los pies llenos de barro y las sábanas manchadas.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['EL QUE ENTRA','*TAMBIÉN SOY YO*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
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
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// ================== LOS MOMENTOS ==================
// Cada plano enseña un momento con su cámara, su fecha, su hora de grabador (s0 = hora en u = 0) y su luz.
const FLASH={};
const DAYS={
  set2:{date:'12-03-1999',s0:hms(23,48,10),mode:'lit',cam:2},  set1:{date:'12-03-1999',s0:hms(23,51,2),mode:'lit',cam:1},
  n1:{date:'13-03-1999',s0:hms(3,12,0)-1.3,mode:'ir',cam:2},   n1h:{date:'13-03-1999',s0:hms(3,13,41),mode:'ir',cam:1},
  n1b:{date:'13-03-1999',s0:hms(4,40,17),mode:'ir',cam:1},     lock:{date:'13-03-1999',s0:hms(23,6,44),mode:'lit',cam:1},
  n2:{date:'14-03-1999',s0:hms(3,13,20),mode:'ir',cam:1},      n3s:{date:'15-03-1999',s0:hms(3,12,10),mode:'ir',cam:2},
  n3h:{date:'15-03-1999',s0:hms(4,40,2),mode:'ir',cam:1},      n3b:{date:'15-03-1999',s0:0,mode:'ir',cam:2},
  mw:{date:'15-03-1999',s0:hms(8,1,14),mode:'day',cam:2},      md:{date:'15-03-1999',s0:hms(8,3,27),mode:'day',cam:1},
  mp:{date:'15-03-1999',s0:hms(8,5,12),mode:'day',cam:1},      mf:{date:'15-03-1999',s0:hms(8,6,2),mode:'day',cam:2}};
// ---- tiempos de cada plano (u = segundos desde que empieza ese momento) ----
const T_SET1=WT(4,2.2),T_N1=WT(4,3.4);                   // «y otra en la entrada» / «La primera noche…»
const N1_UP=1.33;                                         // «me levanté»: se incorpora de golpe
const T_N1H=WT(5,.96);                                    // «Abrí la puerta de casa»: la puerta de casa
const H1_OPEN=.55,H1_OUT=1.5;                             // abre (u) / sale
const B1_IN=.45;                                          // vuelve: aparece en la puerta (u)
const LK_TURN=[.62,.98],LK_DRAW=[1.85,2.05,2.2,2.38,2.6],LK_BELL=[3.35,4.5];   // giros de llave / cajón: abre, suelta, cierra / campanilla
const N2_AT=1.75,N2_RATTLE=[1.95,2.4],N2_LAPSE=2.8,N2_X=1200;                   // llega a la puerta / la sacude / cámara rápida
const S3_LAPSE=1.3,S3_END=hms(4,39,31);                                         // la noche durmiendo (cámara rápida hasta las 04:39)
const H3_RING=1.32,H3_KEY=[2.85,3.55],H3_HANDLE=4.25,H3_OPEN=[4.45,5.6],H3_IN=5.25;   // campanilla, dos vueltas de llave, picaporte, abre, entra
const T_MD=WT(11,1.95);                                   // «La llave seguía en el cajón»: corte a la mañana
const U3B=t=>t-LT(12);                                    // el dormitorio, 04:40: u = 0 al empezar la línea 12 (y el gancho igual)
DAYS.n3b.s0=DAYS.n3h.s0+(LT(12)-LT(10));
const B3_OPEN=[.1,1.0],B3_WALK=[.75,2.2],B3_GO=4.85,B3_LEAN=[5.85,6.75],B3_LOOK=[6.8,7.15],B3_CUT=WT(13,2.55)-LT(12);
const HOOK_END=LE(0),HK_J=5.6,HK_TO=6.72;   // el gancho salta (con corte) al momento en que mira a la cámara
const W_UP=[.3,1.25],W_JUMP=1.25,W_JUMPS=38;              // la mañana: se despierta, se incorpora; salto de grabación al borde de la cama
const T_MP=WT(15,.0),T_MF=WT(15,1.95);                    // el pasillo con las huellas / el dormitorio, el final
const F_BELL=.9,F_LOOK=[1.0,1.45],F_HANDLE=[1.55,2.0],F_CRACK=[1.95,2.6],F_STATIC=2.85;   // (u del final) campanilla en el pasillo, gira la cabeza, el picaporte baja, se abre una rendija, estática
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
// ================== LUZ Y PAREDES HORNEADAS (del motor de s11) ==================
lightAt=function(env,x,y,z){let L=env.amb||0;const f0=env.fall||.08;for(const l of env.lights){const on=l.on??1;if(on<=0)continue;const dx=x-l.x,dy=y-l.y,dz=z-l.z,d=dx*dx+dy*dy*1.4+dz*dz;
  let k=l.i*on/(1+d*(l.fall??f0));if(l.dir){const dl=Math.sqrt(dx*dx+dy*dy+dz*dz)||1,c=(dx*l.dir[0]+dy*l.dir[1]+dz*l.dir[2])/dl;k*=Math.pow(Math.max(0,c),l.pw||2)}L+=k}return Math.min(L,env.max||1.5)};
function irLight(cam,i=2.3){const d=dirYP(cam.yaw,cam.pitch);return {x:cam.x,y:cam.y-.05,z:cam.z,i,fall:.1,dir:d,pw:2.2}}
// ---------- horneado de luz sobre una textura (albedo × luz, píxel a píxel) ----------
const LMC={};
function lightMap(key,w,h,P,env,extra){if(LMC[key])return LMC[key];const m=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=P(i+.5,j+.5);m[j*w+i]=lightAt(env,p[0],p[1],p[2])+(extra?extra(p):0)}LMC[key]=m;return m}
function bake(dst,src,lm,w,h){const x=dst.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(src,0,0);x.globalCompositeOperation='source-over';const d=x.getImageData(0,0,w,h),a=d.data;
  for(let i=0,n=w*h;i<n;i++){const L=lm[i],o=i*4;a[o]=Math.min(255,a[o]*L);a[o+1]=Math.min(255,a[o+1]*L);a[o+2]=Math.min(255,a[o+2]*L)}x.putImageData(d,0,0)}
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
  if(!o.noLegs)legs.forEach((l,j)=>{add(l.hp,l.kn,.088,.064,cfg.pants,'th');add(l.kn,l.an,.06,.042,cfg.pants,'sh',cfg.mud?(g2,pa,pb,sc)=>{const m=K.P(...vM(l.kn,l.an,.72));if(m){g2.fillStyle=rgbma(cfg.mudCol,lit(l.an)*.85,.9*cfg.mud);capsule(g2,m,pb,sc*.052*s,sc*.044*s)}}:null);
    if(cfg.shoe)add(l.an,l.toe,.048,.04,cfg.shoe,'ft');else add(vC(l.an,[0,1,0],.0),l.toe,.04,.03,cfg.mud?skin.map((v,i)=>lerp(v,cfg.mudCol[i],cfg.mud)):skin,'ft',(g2,a,b,sc)=>{if(j===1&&cfg.tag)toeTag(g2,K,l,sc,lit(l.an))})});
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
    [-1,1].forEach(sd=>{const e=P3(.082,.012,sd*.036);if(!e)return;const so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.3);so.addColorStop(0,`rgba(0,0,0,${o.dead?.55:o.eyes>0?.85:.35})`);so.addColorStop(.6,`rgba(0,0,0,${o.eyes>0?.55:.12})`);so.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=so;g.beginPath();g.arc(e[0],e[1],r*.3,0,7);g.fill();
      if(o.eyes>0){const cz=window.COVERMODE?1.5:1;glowAt(g,e[0],e[1],Math.max(5,r*.42*cz),[255,255,255],.8*o.eyes);glowAt(g,e[0],e[1],Math.max(3,r*.2),[255,255,255],1*o.eyes);g.fillStyle=`rgba(255,255,255,${o.eyes})`;g.beginPath();g.arc(e[0],e[1],Math.max(1.6,r*.09),0,7);g.fill()}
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
function torsoDetail(g,K,J,cfg,o,lt){if(cfg.kind==='pyj')return pyjDetail(g,K,J,cfg,o,lt);if(cfg.kind==='guard')return guardDetail(g,K,J,cfg,o,lt);const s=J.s,up=J.up,P=(...a)=>K.P(...vC(J.shC,...a));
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

// pijama: cuello de solapa, la tira de botones y el bolsillo (solo si mira hacia la cámara)
function pyjDetail(g,K,J,cfg,o,lt){const s=J.s,up=J.up,cam=K.c,toC=vN([cam.x-J.chest[0],cam.y-J.chest[1],cam.z-J.chest[2]]),front=vD(up.F,toC);if(front<-.1)return;
  const P=(...a)=>K.P(...vC(J.shC,...a)),al=clamp((front+.1)/.4);const a=P(up.R,-.075*s,up.F,.11*s,up.U,.01*s),v=P(up.F,.15*s,up.U,-.13*s),c=P(up.R,.075*s,up.F,.11*s,up.U,.01*s),bt=K.P(...vC(J.pel,J.fr.U,.06*s,J.fr.F,.13*s));
  if(!a||!v||!c||!bt)return;const sc=K.F/v[2];g.save();g.globalAlpha=al;g.strokeStyle=rgbm(cfg.trim||[60,62,70],lt);g.lineWidth=Math.max(1,sc*.014);g.lineJoin='round';
  g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(v[0],v[1]);g.lineTo(c[0],c[1]);g.stroke();g.lineWidth=Math.max(.8,sc*.006);g.beginPath();g.moveTo(v[0],v[1]);g.lineTo(bt[0],bt[1]);g.stroke();
  g.fillStyle=rgbm(cfg.trim||[60,62,70],lt);for(let i=1;i<4;i++){const q=[lerp(v[0],bt[0],i/4.2)+sc*.012,lerp(v[1],bt[1],i/4.2)];g.beginPath();g.arc(q[0],q[1],Math.max(.8,sc*.008),0,7);g.fill()}
  const pk=P(up.R,-.085*s,up.F,.135*s,up.U,-.13*s);if(pk){g.lineWidth=Math.max(.8,sc*.006);g.strokeRect(pk[0]-sc*.035,pk[1]-sc*.01,sc*.06,sc*.05)}g.restore()}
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
// ================== ÉL (y el otro) ==================
// Pijama claro de rayas finas, descalzo. El que vuelve de fuera (y el que entra la tercera noche) trae los pies y los bajos del pijama
// llenos de barro; por la mañana, él también.
const MANC={s:1,skin:[196,160,136],top:[178,182,190],pants:[170,174,184],shoe:null,hair:'#2a221c',sleeve:'long',kind:'pyj',trim:[64,66,78],hairF:.04,hairU:.06,hairR:.98};
const MANM=Object.assign({},MANC,{mud:1,mudCol:[62,52,42]});
// sonámbulo andando: brazos casi quietos, cabeza al frente
function sleepWalkP(G,o={}){G.swing=(G.swing||0)*(o.sw??.25);const p=walkP(G,{pitch:o.pitch??.0});p.hp=o.hp??.02;return p}
// ---------- en la cama (dormitorio: cabecero contra la pared izquierda, x hacia los pies) ----------
const BED={x0:-1.55,x1:.45,z0:.95,z1:2.35,top:.5};
const LIE={x:-.62,z:1.85};                       // pelvis del que duerme (en la mitad del fondo de la cama)
// tumbado boca arriba: cabeza hacia -x sobre la almohada, piernas estiradas bajo la colcha
function lieP(o={}){const x=LIE.x,z=LIE.z,yaw=Math.PI/2;
  const p={x,z,yaw,py:.57,pitch:-Math.PI/2+.05,roll:o.roll||0,tw:0,hunch:o.hunch??.22,hy:o.hy||0,hp:o.hp??.42,hr:o.hr||0,
    feet:[[x+.84,.58,z+.11],[x+.84,.58,z-.11]],knee:[[.2,1,0],[.2,1,0]],toe:[[.35,1,0],[.35,1,0]]};
  p.hands=[[x-.2,.64,z+.09],[x-.14,.64,z-.08]];p.elb=[[0,-.6,1],[0,-.6,-1]];
  if(o.armOut){p.hands[1]=[x-.25,.6,z-.42];p.elb[1]=[0,-.5,-1]}return p}
// incorporarse en la cama (k 0 tumbado → 1 sentado, las piernas siguen bajo la colcha)
function sitUpP(k,o={}){const A=lieP(o),x=LIE.x,z=LIE.z;const p=Object.assign({},A);p.pitch=lerp(A.pitch,-.08,k);p.hunch=lerp(A.hunch,.06,k);p.hp=lerp(A.hp,o.hpUp??.05,k);p.hy=o.hy||0;
  p.feet=[[x+.8,lerp(.6,.58,k),z+.11],[x+.8,lerp(.6,.58,k),z-.11]];p.knee=[[.2,1,0],[.2,1,0]];
  const J0=skJoints(p,MANC);const hk=[[x+.28,.6,z+.2],[x+.28,.6,z-.2]];p.hands=[vM(A.hands[0],hk[0],k),vM(A.hands[1],hk[1],k)];p.elb=[[-.2,-.4,1],[-.2,-.4,-1]];return p}
// sentado en el borde de la cama, los pies en el suelo (yaw = hacia dónde mira)
function sitEdgeP(x,z,yaw,o={}){const fr=skFrame(yaw),F=fr.F,R=fr.R,f0=[x,.075,z];
  const p={x,z,yaw,py:.6+.003*Math.sin((o.u||0)*1.7),pitch:o.pitch??.16,hunch:o.hunch??.14,tw:o.tw||0,hy:o.hy||0,hp:o.hp??.12,hr:o.hr||0,
    feet:[vC(f0,F,.5,R,-.13),vC(f0,F,.48,R,.13)],knee:[vC([0,0,0],F,1,[0,1,0],.5),vC([0,0,0],F,1,[0,1,0],.5)]};
  const J0=skJoints(p,MANC),kn=vC(J0.pel,F,.33,[0,1,0],-.02);p.hands=[vC(kn,R,-.1),vC(kn,R,.1)];p.elb=[vC([0,0,0],R,-.6,[0,1,0],-.3),vC([0,0,0],R,.6,[0,1,0],-.3)];return p}
// cabeza que mira a un punto (giro y cabeceo relativos al pecho)
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
// ---------- huellas de barro ----------
// las pisadas de un camino: dónde apoya cada pie y a qué distancia del camino (d) se apoya
const PRC={};
function printsOf(key,path,step=.55){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.015){const G=gait(path,d,MANC,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;
    last[j]=q;out.push({x:q[0],z:q[1],yaw:path.yaw(d),j,d})})}
  PRC[key]=out;return out}
// una huella: talón, planta y dedos (el pie izquierdo es el espejo del derecho)
function footprint(g,K,f,col,a){const F=[Math.sin(f.yaw),0,Math.cos(f.yaw)],R=[Math.cos(f.yaw),0,-Math.sin(f.yaw)],sd=f.j?1:-1,P=(fw,rt)=>K.P(f.x+F[0]*fw+R[0]*rt*sd,.004,f.z+F[2]*fw+R[2]*rt*sd);
  const pts=[[-.1,0],[-.11,.025],[-.095,.04],[-.04,.042],[.03,.05],[.07,.052],[.085,.035],[.08,-.01],[.05,-.03],[-.02,-.02],[-.07,-.028],[-.1,-.02]].map(([a1,b])=>P(a1,b-.005));if(pts.some(p=>!p))return;
  const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length;g.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${a*.35})`;g.beginPath();pts.forEach((p,i)=>{const q=[cx+(p[0]-cx)*1.3,cy+(p[1]-cy)*1.3];i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fill();
  g.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${a})`;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  [[.105,.04,.014],[.112,.018,.011],[.11,-.0,.01],[.104,-.017,.009],[.095,-.031,.008]].forEach(([fw,rt,r])=>{const c=P(fw,rt);if(!c)return;const s=K.F*r/c[2];g.beginPath();g.ellipse(c[0],c[1],s*1.1,s*.8,0,0,7);g.fill()})}
// todas las huellas de un camino hasta la distancia d (las primeras con más barro)
function printsItem(Q,key,path,d,lit,o={}){const P=printsOf(key,path,o.step||.55);const n=P.length;Q.push({p:[[0,.004,0],[1,.004,0],[0,.004,1]],c:[0,0,0],a:0,bias:o.bias??-4,nocull:1,f:(g,K)=>{
  P.forEach((f,i)=>{if(f.d>d)return;if(o.zmin!=null&&f.z<o.zmin)return;const k=i/Math.max(1,n-1),a=lerp(o.a0??.95,o.a1??.6,k);const L=Math.min(1,lit([f.x,0,f.z]));footprint(g,K,f,[30*L|0,24*L|0,18*L|0],a)})}})}
// ---------- objetos pequeños ----------
// la llave (con su anilla y una etiqueta blanca de cartón)
function keyItem(Q,c,dir,lit,o={}){Q.push({p:[c,vA(c,[.01,0,0]),vA(c,[0,.01,0])],c:[0,0,0],a:0,bias:o.bias??.12,f:(g,K)=>{const a=K.P(...c),b=K.P(...vC(c,dir,.055));if(!a||!b)return;const s=K.F/a[2],L=lit(c);
  g.strokeStyle=rgbm([200,196,170],L*1.1);g.lineWidth=Math.max(1,s*.006);g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
  g.beginPath();g.arc(a[0],a[1],Math.max(1.2,s*.011),0,7);g.stroke();if(o.tag!==false){const t=K.P(...vC(c,dir,-.035,[0,1,0],-.02));if(t){g.fillStyle=rgbm([230,226,214],L);g.save();g.translate(t[0],t[1]);g.rotate(.5);g.fillRect(-s*.012,-s*.018,s*.024,s*.036);g.restore()}}}})}
// la campanilla de latón con su cordel (cuelga de un punto y se balancea: ang en radianes)
function bellItem(Q,top,ang,lit,o={}){const L0=o.len??.1,d=[Math.sin(ang)*(o.ax??1),-Math.cos(ang),Math.sin(ang)*(o.az??0)],b=vC(top,d,L0);Q.push({p:[top,b,vA(b,[.01,0,0])],c:[0,0,0],a:0,bias:o.bias??.15,f:(g,K)=>{const A=K.P(...top),B=K.P(...b);if(!A||!B)return;const s=K.F/B[2],L=lit(b);
  g.strokeStyle=rgbm([150,60,50],L);g.lineWidth=Math.max(.8,s*.004);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();
  const r=s*.022,an=Math.atan2(B[0]-A[0],B[1]-A[1]);g.save();g.translate(B[0],B[1]);g.rotate(-an);const gr=g.createLinearGradient(-r,0,r,0);gr.addColorStop(0,rgbm([120,96,40],L));gr.addColorStop(.45,rgbm([230,200,110],L*1.15));gr.addColorStop(1,rgbm([110,86,36],L));
  g.fillStyle=gr;g.beginPath();g.moveTo(-r*.45,-r*.1);g.quadraticCurveTo(-r*.6,r*.9,-r*1.1,r*1.5);g.lineTo(r*1.1,r*1.5);g.quadraticCurveTo(r*.6,r*.9,r*.45,-r*.1);g.closePath();g.fill();
  g.fillStyle=rgbm([60,50,30],L);g.beginPath();g.arc(0,r*1.6,r*.25,0,7);g.fill();g.restore()}})}
// balanceo de la campanilla: suma de golpes (cada golpe arranca un vaivén que se apaga)
function bellSwing(u,hits){let a=0;for(const [t0,amp] of hits){const d=u-t0;if(d<0)continue;a+=amp*Math.sin(d*13)*Math.exp(-d*2.6)}return a}
// ================== EL RECIBIDOR (cámara 1) ==================
// Pasillo estrecho de piso de Madrid. x a la derecha, z hacia la puerta de casa (al fondo), y arriba. La cámara está arriba, en la pared
// de delante, en el centro. A la derecha (cerca) la puerta del dormitorio; a la izquierda el paso al salón; al fondo a la derecha el mueble
// del recibidor con su cajón; la puerta de casa abre hacia dentro con la bisagra a la izquierda.
const HX0=-.7,HX1=.7,HZ0=0,HZ1=3.7,HH=2.5;
const CAM1B={x:.05,y:2.38,z:.08};
const CAM1=aimCam(CAM1B,[.05,.82,3.3],820);
const FD={x0:-.45,x1:.45,h:2.05,z:HZ1-.03,w:.9};
const BDH={z0:.9,z1:1.7,h:2.0};
const LVD={z0:1.3,z1:2.1,h:2.05};
const HT={x0:.38,x1:HX1,z0:2.2,z1:2.8,h:.8,dz0:2.28,dz1:2.72,dy0:.645,dy1:.755};
const HLAMP=[0,2.45,1.9],MAT={x0:-.36,x1:.36,z0:3.22,z1:3.62};
const BELL_T=[.5,.815,2.32];
function hallEnv(mode){const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.4,mode};if(String(mode).startsWith('flash')){const f=FLASH[mode];env.lights.push({x:f[0],y:f[1],z:f[2],i:2.4,fall:.32});env.amb=.1;return env}
  if(mode==='lit'){env.lights.push({x:HLAMP[0],y:HLAMP[1]-.12,z:HLAMP[2],i:2.4,fall:.3});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:HX0-.9,y:1.4,z:(LVD.z0+LVD.z1)/2,i:1.5,fall:.3});env.lights.push({x:HX1+1.1,y:1.4,z:(BDH.z0+BDH.z1)/2,i:.6,fall:.4});env.amb=.2}
  else{env.lights.push(irLight(CAM1,2.2));env.amb=.015;env.ir=1}return env}
// ---------- la puerta de casa: puntos sobre la hoja (s desde la bisagra, y, off hacia dentro del piso) ----------
function fdPt(a,s,y,off=0){return [FD.x0+Math.cos(a)*s-Math.sin(a)*off,y,FD.z-Math.sin(a)*s-Math.cos(a)*off]}
const fdHandle=(a,hd)=>fdPt(a,.8,1.0,.07);
// ---------- texturas ----------
function gotele(x,w,h,seed,col=[214,208,196]){x.fillStyle=rgbm(col,1);x.fillRect(0,0,w,h);
  for(let i=0;i<w*h/24;i++){const px=hash(seed+i*1.37)*w,py=hash(seed+i*2.71)*h,r=.7+hash(seed+i*3.3)*1.5;x.fillStyle=hash(seed+i*5.9)<.55?'rgba(255,255,250,.2)':'rgba(70,64,56,.15)';x.fillRect(px-r,py-r,r*2,r*2)}
  for(let i=0;i<40;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=30+hash(seed+i*2.2)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(110,100,84,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const bh=.08*WPX;x.fillStyle='rgb(118,90,62)';x.fillRect(0,h-bh,w,bh);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,h-bh,w,2);x.fillStyle='rgba(255,240,220,.12)';x.fillRect(0,h-bh+2,w,2)}
function frameHole(x,X0,X1,Y0,Y1){x.fillStyle='rgb(104,78,52)';x.fillRect(X0-9,Y0-9,X1-X0+18,Y1-Y0+9);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X0-2,Y0-2,X1-X0+4,Y1-Y0+2);x.clearRect(X0,Y0,X1-X0,Y1-Y0)}
function hallFarAlb(){return wallAlbedo('hfar',HX1-HX0,HH,(x,w,h)=>{gotele(x,w,h,3);const X=v=>(v-HX0)*WPX,Y=v=>(HH-v)*WPX;frameHole(x,X(FD.x0),X(FD.x1),Y(FD.h),Y(0))})}
function hallLeftAlb(){return wallAlbedo('hleft',HZ1-HZ0,HH,(x,w,h)=>{gotele(x,w,h,7);const X=z=>(z-HZ0)*WPX,Y=v=>(HH-v)*WPX;frameHole(x,X(LVD.z0),X(LVD.z1),Y(LVD.h),Y(0));
  // un cuadro (lámina de un paisaje), el telefonillo y el interruptor
  x.fillStyle='rgb(60,44,30)';x.fillRect(X(2.48),Y(1.74),X(2.92)-X(2.48),Y(1.3)-Y(1.74));x.fillStyle='rgb(200,196,180)';x.fillRect(X(2.51),Y(1.71),X(2.89)-X(2.51),Y(1.33)-Y(1.71));
  const gr=x.createLinearGradient(0,Y(1.71),0,Y(1.33));gr.addColorStop(0,'rgb(140,160,180)');gr.addColorStop(.55,'rgb(190,190,170)');gr.addColorStop(.6,'rgb(90,110,70)');gr.addColorStop(1,'rgb(70,90,60)');x.fillStyle=gr;x.fillRect(X(2.54),Y(1.68),X(2.86)-X(2.54),Y(1.36)-Y(1.68));
  x.fillStyle='rgb(222,218,204)';x.fillRect(X(3.3),Y(1.62),X(3.42)-X(3.3),Y(1.38)-Y(1.62));x.fillStyle='rgb(60,60,60)';x.fillRect(X(3.32),Y(1.58),X(3.4)-X(3.32),Y(1.52)-Y(1.58));for(let i=0;i<4;i++)x.fillRect(X(3.33)+i*3,Y(1.48),2,6);
  x.fillStyle='rgb(230,226,214)';x.fillRect(X(3.52),Y(1.16),X(3.6)-X(3.52),Y(1.04)-Y(1.16));x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X(3.55),Y(1.13),3,10)})}
function hallRightAlb(){return wallAlbedo('hright',HZ1-HZ0,HH,(x,w,h)=>{gotele(x,w,h,13);const X=z=>(HZ1-z)*WPX,Y=v=>(HH-v)*WPX;frameHole(x,X(BDH.z1),X(BDH.z0),Y(BDH.h),Y(0));
  // lámina enmarcada encima del mueble
  x.fillStyle='rgb(40,34,28)';x.fillRect(X(2.74),Y(1.78),X(2.26)-X(2.74),Y(1.24)-Y(1.78));x.fillStyle='rgb(226,220,204)';x.fillRect(X(2.7),Y(1.74),X(2.3)-X(2.7),Y(1.28)-Y(1.74));
  x.fillStyle='rgba(60,50,40,.7)';x.beginPath();x.ellipse((X(2.7)+X(2.3))/2,(Y(1.74)+Y(1.28))/2,(X(2.3)-X(2.7))*.28,(Y(1.28)-Y(1.74))*.32,0,0,7);x.fill()})}
function hallCeilAlb(){return wallAlbedo('hceil',HX1-HX0,HZ1-HZ0,(x,w,h)=>{gotele(x,w,h,19,[220,216,206]);x.clearRect(0,h-.09*WPX,w,.09*WPX);x.fillStyle='rgb(220,216,206)';x.fillRect(0,h-.09*WPX,w,.09*WPX);
  x.strokeStyle='rgba(80,70,60,.25)';x.lineWidth=3;x.strokeRect(6,6,w-12,h-12)})}
const HFPX=150;
function hallFloorAlb(){return txc('hfloor',Math.round((HX1-HX0)*HFPX),Math.round((HZ1-HZ0)*HFPX),(x,w,h)=>{x.fillStyle='rgb(178,174,166)';x.fillRect(0,0,w,h);
  // terrazo: granos de mármol de varios tonos y juntas cada 40 cm
  for(let i=0;i<w*h/7;i++){const px=hash(i*1.13)*w,py=hash(i*2.07)*h,r=.6+hash(i*3.71)*2.2,v=hash(i*5.3);x.fillStyle=v<.3?'rgba(90,86,80,.32)':v<.55?'rgba(230,228,220,.38)':v<.7?'rgba(150,124,104,.28)':'rgba(120,122,126,.24)';x.beginPath();x.arc(px,py,r,0,7);x.fill()}
  x.strokeStyle='rgba(70,64,56,.45)';x.lineWidth=1.4;const t=.4*HFPX;for(let i=0;i*t<=w;i++){x.beginPath();x.moveTo(i*t+(w%t)/2,0);x.lineTo(i*t+(w%t)/2,h);x.stroke()}for(let j=0;j*t<=h;j++){x.beginPath();x.moveTo(0,j*t);x.lineTo(w,j*t);x.stroke()}
  const X=v=>(v-HX0)*HFPX,Z=v=>(HZ1-v)*HFPX;const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*HFPX,(z1-z0)*HFPX);x.restore()};
  sh(HX0,0,HX0+.05,HZ1,.3,6);sh(HX1-.05,0,HX1,HZ1,.3,6);sh(HX0,HZ1-.05,HX1,HZ1,.3,6);sh(HT.x0,HT.z0,HT.x1,HT.z1,.4,10);
  // felpudo de coco
  x.fillStyle='rgb(120,92,60)';x.fillRect(X(MAT.x0),Z(MAT.z1),(MAT.x1-MAT.x0)*HFPX,(MAT.z1-MAT.z0)*HFPX);for(let i=0;i<900;i++){x.fillStyle=hash(i*3.3)<.5?'rgba(60,40,20,.35)':'rgba(200,170,120,.25)';x.fillRect(X(MAT.x0)+hash(i*1.9)*(MAT.x1-MAT.x0)*HFPX,Z(MAT.z1)+hash(i*2.9)*(MAT.z1-MAT.z0)*HFPX,1.5,3)}
  x.strokeStyle='rgba(40,28,16,.6)';x.lineWidth=3;x.strokeRect(X(MAT.x0)+4,Z(MAT.z1)+4,(MAT.x1-MAT.x0)*HFPX-8,(MAT.z1-MAT.z0)*HFPX-8)})}
// ---------- caminos ----------
const PIN1=mkPath([[.0,4.7],[.08,3.9],[.15,3.2],[.18,2.5],[.26,2.05],[.46,1.55],[.86,1.3]]);   // 13-03, vuelve (04:40)
const PIN3=mkPath([[.08,3.95],[.07,3.3],[.1,2.5],[.2,2.0],[.42,1.55],[.86,1.3]]);             // 15-03, el que entra
const PN2=mkPath([[.86,1.3],[.45,1.5],[.2,2.0],[.15,2.7],[.17,3.28]]);                          // 14-03, va hasta la puerta
const PS1=mkPath([[.05,1.6],[.3,1.45],[.86,1.3]]);
// cerca de una puerta del fondo: lo que queda al otro lado se pinta con las paredes (la pared y la hoja lo tapan) y lo de este lado, encima
function figSplitWall(QB,Q,J,cfg,o,wz,bIn){if(J.pel[2]<wz-.45&&J.head[2]<wz-.3)return false;QB.push(figItem(J,cfg,Object.assign({},o,{bias:-5.5,zcut:{ax:2,z:wz,keep:'in'}})));Q.push(figItem(J,cfg,Object.assign({},o,{bias:bIn,zcut:{ax:2,z:wz,keep:'out'}})));return true}
const LANDK=p=>p[2]>3.72?clamp(1-(p[2]-3.72)*1.6,.06,1):1;      // el rellano: oscuro
// paso: de una postura de pie a otra moviendo un pie y luego el otro
function stepMove(A,B,k){const p=pMix(A,B,clamp(k),MANC);p.feet=[0,1].map(j=>{const kk=clamp((k-j*.5)/.5),f=vM(A.feet[j],B.feet[j],ease(kk));f[1]+=.06*Math.sin(Math.PI*kk);return f});return p}
// ---------- estado del recibidor en cada momento ----------
// ks: {mo,u,mode,fd (ángulo de la puerta de casa),hd (picaporte 0..1),bolt (cerrojo 0..1),bell ('table'|'hand'|'door'),bellHits,drawer,key ('lock'|'hand'|'drawer'),
//      bd (puerta del dormitorio abierta 0..1),man,cfg,eyes,prints:[[key,path,d]],clock,lapse}
function hState(mo,u){const D=DAYS[mo];const ks={mo,u,mode:D.mode,fd:0,hd:0,bolt:0,bell:'door',bellHits:[],drawer:0,key:'drawer',bd:1.3,man:null,cfg:MANC,eyes:0,prints:[],clock:D.s0+u};
  const W2=(path,d0,u0,v)=>gait(path,d0+Math.max(0,u-u0)*v,MANC,{step:.55});
  if(mo==='set1'){ks.bell=null;ks.key='bowl';const k=ez(u,.75,1.25);let p=standP(.05,1.6,lerp(Math.PI,Math.PI/2,k));p.feet=turnFeet(.05,1.6,Math.PI,Math.PI/2,k);lookAt(p,[CAM1B.x,CAM1B.y,CAM1B.z],1-k);p.hp=lerp(p.hp,.15,k);ks.man=p}
  else if(mo==='n1h'){ks.bell=null;ks.key='bowl';const hd=ez(u,.3,.5)*(1-ez(u,1.3,1.45));ks.hd=hd;ks.fd=1.1*ease(seg01(u,H1_OPEN,1.4));
    if(u<1.5){const A=standP(.28,3.22,-.15),B=standP(.45,2.95,-.35);const p=stepMove(A,B,ez(u,.65,1.25));const J0=skJoints(p,MANC);const h=fdHandle(ks.fd,hd);
      const g=ez(u,0,.3)*(1-ez(u,1.35,1.5));p.hands=[vM(restHand(J0,0),vC(h,[0,1,0],.02),g),restHand(J0,1)];p.elb=[[-.6,-.4,-.2],null];ks.man=p}
    else{const P=mkPath([[.45,2.95],[.3,3.4],[.12,4.1],[0,4.7]]);ks.man=sleepWalkP(gait(P,(u-1.5)*.85,MANC,{step:.55}))}}
  else if(mo==='n1b'){ks.bell=null;ks.key='bowl';ks.fd=1.1;ks.cfg=MANM;const d=Math.max(0,u-B1_IN)*.86;ks.man=sleepWalkP(gait(PIN1,d,MANC,{step:.55}));ks.eyes=1;ks.prints=[['in1',PIN1,d]]}
  else if(mo==='lock'){ks.bolt=u<LK_TURN[0]?0:u<LK_TURN[1]?.5:1;ks.key=u<1.15?'lock':u<LK_DRAW[2]?'hand':'drawer';ks.bell=u<2.72?'table':u<LK_BELL[1]+.05?'hand':'door';ks.bellHits=[[LK_BELL[1]+.05,.32]];
    ks.drawer=.2*ez(u,LK_DRAW[0],LK_DRAW[1])*(1-ez(u,LK_DRAW[3],LK_DRAW[4]));
    const A=standP(.17,3.28,0),M=standP(.13,2.92,Math.PI/4),B=standP(.08,2.52,Math.PI/2),M2=standP(.12,2.92,Math.PI/4),C=standP(.17,3.3,0);let p;
    if(u<1.3)p=A;else if(u<1.55)p=stepMove(A,M,ez(u,1.3,1.55));else if(u<1.8)p=stepMove(M,B,ez(u,1.55,1.8));else if(u<2.85)p=B;else if(u<3.07)p=stepMove(B,M2,ez(u,2.85,3.07));else if(u<3.3)p=stepMove(M2,C,ez(u,3.07,3.3));else p=stepMove(C,standP(.14,3.12,0),ez(u,4.65,5.1));
    p=Object.assign({},p);const J0=skJoints(p,MANC);const keyP=fdPt(0,.79,1.24,.06),pull=[HT.x0-ks.drawer-.03,.7,2.5];let hR=restHand(J0,1),hL=restHand(J0,0);
    if(u<1.3){hR=vM(hR,keyP,ez(u,0,.35)*(1-ez(u,1.12,1.3)*.5));if(u>LK_TURN[0]-.1&&u<LK_TURN[1]+.1)hR=vA(hR,[.006*Math.sin(u*40),0,0])}
    else if(u<2.85){const k1=ez(u,1.72,LK_DRAW[0]),k2=ez(u,LK_DRAW[1],LK_DRAW[2]),k3=ez(u,LK_DRAW[2],LK_DRAW[3]),k4=ez(u,LK_DRAW[4],2.75);
      let tg=vM(hR,pull,k1);tg=vM(tg,[HT.x0-.1,.82,2.5],k2);tg=vM(tg,pull,k3);tg=vM(tg,vA(BELL_T,[0,.06,0]),k4);hR=tg;p.pitch=.04+.2*Math.max(k1*(1-k4*.5),k4)}
    else if(u<LK_BELL[1]+.05){const h=fdHandle(0,0),w=Math.sin(u*9)*.012;hR=vM(hR,vA(h,[.03,-.04+w,0]),ez(u,3.05,3.35));hL=vM(hL,vA(h,[-.05,-.03-w,0]),ez(u,3.1,3.4));p.pitch=.12*ez(u,3.0,3.3);p.hp=.35}
    else{p.hp=lerp(.35,.25,ez(u,4.6,5))}
    p.hands=[hL,hR];ks.man=p;ks.hand=hR}
  else if(mo==='n2'){ks.bolt=1;ks.bellHits=[[N2_RATTLE[0],.38],[N2_RATTLE[0]+.22,.15],[N2_RATTLE[1],.38],[N2_RATTLE[1]+.22,.15]];
    const L=PN2.L,d=Math.min(L,L-(N2_AT-u)*.9);let p;
    if(u<N2_AT)p=sleepWalkP(gait(PN2,d,MANC,{step:.55}));else{p=standP(.17,3.28,0);
      const lap=u>N2_LAPSE?Math.floor((u-N2_LAPSE)*6):-1;if(lap>=0){const r=k=>(hash(lap*7.1+k)-.5);p.hr=r(1)*.16;p.hp=.05+r(2)*.14;p.pitch=r(3)*.05;p.x+=r(4)*.03;p.hunch=.05+r(5)*.08}
      const J0=skJoints(p,MANC),h=fdHandle(0,0);const g=ez(u,N2_AT,N2_AT+.15)*(1-ez(u,2.7,2.95));let hR=vM(restHand(J0,1),vA(h,[0,.02,0]),g);
      const sh=[N2_RATTLE[0],N2_RATTLE[1]].reduce((a,t0)=>a+ (u>t0&&u<t0+.25?Math.sin((u-t0)*40)*.012:0),0);hR=vA(hR,[0,0,-Math.abs(sh)]);ks.fdJit=sh*.5;
      ks.hd=[N2_RATTLE[0],N2_RATTLE[1]].reduce((a,t0)=>Math.max(a,ez(u,t0-.05,t0+.03)*(1-ez(u,t0+.2,t0+.3))),0);p.hands=[restHand(J0,0),hR]}
    ks.man=p;if(u>N2_LAPSE){ks.clock=D.s0+N2_LAPSE+(u-N2_LAPSE)*N2_X;ks.lapse='x'+N2_X}}
  else if(mo==='n3h'){ks.bolt=u<H3_KEY[0]?1:u<H3_KEY[1]?.5:0;ks.bd=0;ks.cfg=MANM;
    ks.hd=Math.max(ez(u,H3_RING,H3_RING+.1)*(1-ez(u,1.8,1.95)),ez(u,H3_HANDLE,H3_HANDLE+.1)*(1-ez(u,4.85,5.0)));
    ks.fd=1.15*Math.pow(ease(seg01(u,H3_OPEN[0],H3_OPEN[1])),1.25);ks.bellHits=[[H3_RING,.45],[1.92,.22],[H3_HANDLE,.35],[H3_OPEN[0]+.05,.55],[4.95,.25]];
    if(u>=4.3){const d=Math.max(0,u-5.85)*.8;const G=gait(PIN3,d,MANC,{step:.55});ks.man=sleepWalkP(G);ks.eyes=1;ks.prints=[['in3',PIN3,d]]}}
  else if(mo==='md'){ks.fd=1.15;ks.cfg=MANM;ks.prints=[['in3',PIN3,9]];ks.key=u<.62?'drawer':'hand';ks.drawer=.2*ez(u,.1,.4);
    const p=standP(.06,2.48,Math.PI/2);const J0=skJoints(p,MANC);const pull=[HT.x0-ks.drawer-.03,.7,2.5];let hR=vM(restHand(J0,1),pull,ez(u,0,.12));
    hR=vM(hR,[HT.x0-.08,.69,2.5],ez(u,.42,.6));const up=vC(J0.shC,J0.up.F,.3,J0.up.U,-.12,J0.up.R,.05);hR=vM(hR,up,ez(u,.68,1.1));p.pitch=.18*ez(u,0,.3)*(1-ez(u,.8,1.1));
    p.hp=lerp(.1,.45,ez(u,.9,1.2));if(u>1.6){p.hy=-.95*ez(u,1.65,2.1);p.hp=lerp(.45,.05,ez(u,1.65,2.1))}p.hands=[restHand(J0,0),hR];ks.man=p;ks.hand=hR}
  else if(mo==='mp'){ks.prints=[['in3',PIN3,9]];ks.key='hand'}
  if(mo==='set1'||mo==='lock'){ks.bd=1.3}
  return ks}
// ---------- el mundo del recibidor ----------
function hallWorld(ks,K){const env=hallEnv(ks.mode),ir=ks.mode==='ir';const lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08*LANDK(p),.015,1.35);ks.lit=lit;
  const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall(key,alb,P,env);
  // detrás de los huecos: el rellano (puerta de casa), el salón y el dormitorio
  const outL=ks.mode==='day'?.55:ks.mode==='lit'?.1:.07;
  QB.push({p:[[-.8,0,HZ1],[.8,0,HZ1],[.8,2.3,HZ1+1.4]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{const Lf=(p,m)=>rgbm([150,146,138],m*(ks.mode==='ir'?lit(p)*.9:outL));
    polyFill(g,K,[[-.9,0,HZ1],[.9,0,HZ1],[.9,0,HZ1+1.3],[-.9,0,HZ1+1.3]],Lf([0,0,HZ1+.3],.8));polyFill(g,K,[[-.9,0,HZ1+1.3],[.9,0,HZ1+1.3],[.9,2.4,HZ1+1.3],[-.9,2.4,HZ1+1.3]],Lf([0,1,HZ1+1.3],.7));
    polyFill(g,K,[[-.55,0,HZ1+1.29],[.25,0,HZ1+1.29],[.25,2.02,HZ1+1.29],[-.55,2.02,HZ1+1.29]],Lf([0,1,HZ1+1.3],.42));
    polyFill(g,K,[[.9,0,HZ1],[.9,0,HZ1+1.3],[.9,2.4,HZ1+1.3],[.9,2.4,HZ1]],Lf([.9,1,HZ1+.6],.55))}});
  QB.push({p:[[HX0,0,LVD.z0],[HX0,0,LVD.z1],[HX0,2,LVD.z1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{const m=ks.mode==='day'?1:ks.mode==='lit'?.12:.05;
    polyFill(g,K,[[HX0-2.5,0,LVD.z0-.6],[HX0,0,LVD.z0-.6],[HX0,0,LVD.z1+.8],[HX0-2.5,0,LVD.z1+.8]],rgbm([140,120,100],m*.8));polyFill(g,K,[[HX0-2.5,0,LVD.z1+.8],[HX0,0,LVD.z1+.8],[HX0,2.5,LVD.z1+.8],[HX0-2.5,2.5,LVD.z1+.8]],rgbm([200,196,186],m*.9));
    polyFill(g,K,[[HX0-2.4,0,LVD.z0-.6],[HX0-2.4,0,LVD.z1+.8],[HX0-2.4,2.5,LVD.z1+.8],[HX0-2.4,2.5,LVD.z0-.6]],rgbm([210,206,196],m))}});
  QB.push({p:[[HX1,0,BDH.z0],[HX1,0,BDH.z1],[HX1,2,BDH.z1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{const m=ks.mode==='day'?.75:ks.mode==='lit'?.1:.03;
    polyFill(g,K,[[HX1,0,BDH.z0-.5],[HX1+3,0,BDH.z0-.5],[HX1+3,0,BDH.z1+1],[HX1,0,BDH.z1+1]],rgbm([150,120,90],m*.7));polyFill(g,K,[[HX1+3,0,BDH.z0-.5],[HX1+3,0,BDH.z1+1],[HX1+3,2.5,BDH.z1+1],[HX1+3,2.5,BDH.z0-.5]],rgbm([200,196,186],m))}});
  // suelo, paredes y techo horneados
  const fA=hallFloorAlb(),fl=bakedWall('hfl',fA,(i,j)=>[HX0+i/HFPX,0,HZ1-j/HFPX],env);
  QB.push({p:[[HX0,0,HZ1],[HX1,0,HZ1],[HX1,0,HZ0],[HX0,0,HZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[HX0,0,HZ1],[HX1,0,HZ1],[HX0,0,HZ0],[HX1,0,HZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const fw=LB('hfar',hallFarAlb(),(i,j)=>[HX0+i/WPX,HH-j/WPX,HZ1]);QB.push({p:[[HX0,HH,HZ1],[HX1,HH,HZ1],[HX1,0,HZ1],[HX0,0,HZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[HX0,HH,HZ1],[HX1,HH,HZ1],[HX0,0,HZ1],[HX1,0,HZ1]],fw.width,fw.height,x=>x.drawImage(fw,0,0),false)});
  const lw=LB('hleft',hallLeftAlb(),(i,j)=>[HX0,HH-j/WPX,HZ0+i/WPX]);QB.push({p:[[HX0,HH,HZ0],[HX0,HH,HZ1],[HX0,0,HZ1],[HX0,0,HZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[HX0,HH,HZ0],[HX0,HH,HZ1],[HX0,0,HZ0],[HX0,0,HZ1]],lw.width,lw.height,x=>x.drawImage(lw,0,0),false)});
  const rw=LB('hright',hallRightAlb(),(i,j)=>[HX1,HH-j/WPX,HZ1-i/WPX]);QB.push({p:[[HX1,HH,HZ1],[HX1,HH,HZ0],[HX1,0,HZ0],[HX1,0,HZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[HX1,HH,HZ1],[HX1,HH,HZ0],[HX1,0,HZ1],[HX1,0,HZ0]],rw.width,rw.height,x=>x.drawImage(rw,0,0),false)});
  const cw=LB('hceil',hallCeilAlb(),(i,j)=>[HX0+i/WPX,HH,HZ1-j/WPX]);QB.push({p:[[HX0,HH,HZ1],[HX1,HH,HZ1],[HX1,HH,HZ0],[HX0,HH,HZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[HX0,HH,HZ1],[HX1,HH,HZ1],[HX0,HH,HZ0],[HX1,HH,HZ0]],cw.width,cw.height,x=>x.drawImage(cw,0,0),false)});
  // huellas de barro
  ks.prints.forEach(([key,path,d])=>printsItem(Q,key,path,d,lit));
  // plafón del techo
  Q.push({p:[vA(HLAMP,[-.15,0,0]),vA(HLAMP,[.15,0,0]),vA(HLAMP,[0,0,.15])],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const pts=[];for(let i=0;i<20;i++){const a=i/20*6.28,p=K.P(HLAMP[0]+Math.cos(a)*.17,HH-.005,HLAMP[2]+Math.sin(a)*.17);if(!p)return;pts.push(p)}const c=K.P(HLAMP[0],HH-.07,HLAMP[2]);if(!c)return;
    const on=ks.mode==='lit';g.fillStyle=on?'rgb(255,250,236)':rgbm([214,210,200],lit(HLAMP));g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const r=K.F*.12/c[2];g.beginPath();g.ellipse(c[0],c[1]-r*.15,r*1.35,r*.55,0,0,Math.PI);g.fill();if(on){glowAt(g,c[0],c[1],K.F*.7/c[2],[255,240,210],.5);glowAt(g,c[0],c[1],K.F*.2/c[2],[255,255,250],.8)}}});
  // la puerta del dormitorio (cerca, a la derecha): abre hacia dentro del cuarto (bisagra en z1)
  {const a=ks.bd||0,w=BDH.z1-BDH.z0,ed=[HX1+Math.sin(a)*w,BDH.z1-Math.cos(a)*w];const A=[ed[0],BDH.h-.01,ed[1]],B=[HX1+.005,BDH.h-.01,BDH.z1],C=[HX1+.005,.01,BDH.z1],D=[ed[0],.01,ed[1]];
    Q.push({p:[A,B,C,D],c:[200,196,186],bias:-.1,f:(g,K,it)=>texQuad(g,K,[A,B,D,C],160,400,x=>{x.fillStyle='rgb(206,202,192)';x.fillRect(0,0,160,400);x.strokeStyle='rgba(90,80,70,.5)';x.lineWidth=3;x.strokeRect(16,16,128,170);x.strokeRect(16,214,128,170);
      x.fillStyle='#b8a060';x.fillRect(10,192,22,10)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})})}
  // el mueble del recibidor: tapa, faldón con el cajón, patas, teléfono y cuenco
  {const t=HT,col=[96,70,48];cube(Q,S0,t.x0-.02,t.x1,t.h-.04,t.h,t.z0-.02,t.z1+.02,col.map(v=>v*1.1));
    cube(Q,S0,t.x0,t.x1,t.dy0-.01,t.h-.04,t.z0,t.z1,col);[[t.x0+.03,t.z0+.03],[t.x0+.03,t.z1-.03]].forEach(([x,z])=>cube(Q,S0,x-.02,x+.02,0,t.dy0,z-.02,z+.02,col.map(v=>v*.9)));
    const o=ks.drawer;if(o>.005){Q.push({p:[[t.x0+.002,t.dy0,t.dz0],[t.x0+.002,t.dy1,t.dz0],[t.x0+.002,t.dy1,t.dz1],[t.x0+.002,t.dy0,t.dz1]],c:[14,10,8],bias:.01});
      Q.push({p:[[t.x0-o,t.dy0+.01,t.dz0+.01],[t.x0,t.dy0+.01,t.dz0+.01],[t.x0,t.dy0+.01,t.dz1-.01],[t.x0-o,t.dy0+.01,t.dz1-.01]],c:[70,52,36],bias:.02});
      [t.dz0+.01,t.dz1-.01].forEach(z=>Q.push({p:[[t.x0-o,t.dy0+.01,z],[t.x0-o,t.dy1-.012,z],[t.x0,t.dy1-.012,z],[t.x0,t.dy0+.01,z]],c:[110,84,58],bias:.025}))}
    const fx=t.x0-o-.003;Q.push({p:[[fx,t.dy1,t.dz0],[fx,t.dy1,t.dz1],[fx,t.dy0,t.dz1],[fx,t.dy0,t.dz0]],c:col.map(v=>v*1.05),bias:.04,f:(g,K,it)=>{const P=[[fx,t.dy1,t.dz0],[fx,t.dy1,t.dz1],[fx,t.dy0,t.dz0],[fx,t.dy0,t.dz1]];
      texQuad(g,K,P,220,60,x=>{x.fillStyle='rgb(104,76,52)';x.fillRect(0,0,220,60);x.strokeStyle='rgba(30,20,10,.55)';x.lineWidth=3;x.strokeRect(3,3,214,54);x.fillStyle='#c8b070';x.fillRect(96,25,28,8)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})}});
    if(o>.005&&ks.key==='drawer')keyItem(Q,[t.x0-o+.07,t.dy0+.02,2.48],[0,0,1],lit,{bias:.03});
    // teléfono inalámbrico y cuenco de las llaves
    cube(Q,S0,.5,.64,t.h,t.h+.06,2.56,2.72,[48,48,50]);lineItem(Q,[[.53,t.h+.09,2.6],[.53,t.h+.09,2.7]],[40,40,42],.035,{bias:.06});
    cylItem(Q,.55,2.4,t.h,t.h+.05,.06,.09,[150,120,90],{lit,topCol:[60,44,30]});
    if(ks.bell==='table')bellItem(Q,vA(BELL_T,[0,.06,0]),0,lit,{len:.05})}
  // la puerta de casa: hoja (de dentro o de fuera según de qué lado la ve la cámara), picaporte, cerrojo, mirilla y campanilla
  {const a=(ks.fd||0)+(ks.fdJit||0),H=[FD.x0,0,FD.z],dir=[Math.cos(a),0,-Math.sin(a)],n=[-Math.sin(a),0,-Math.cos(a)],E=vC(H,dir,FD.w);
    const inside=vD(vS([K.c.x,K.c.y,K.c.z],H),n)>0,off=inside?0:-.05;const P4=[vC(H,[0,1,0],FD.h,n,off),vC(E,[0,1,0],FD.h,n,off),vC(H,n,off),vC(E,n,off)];
    Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[100,74,50],bias:.05,f:(g,K,it)=>{texQuad(g,K,inside?P4:[P4[1],P4[0],P4[3],P4[2]],180,410,x=>{x.fillStyle='rgb(92,66,44)';x.fillRect(0,0,180,410);
      for(let i=0;i<50;i++){x.fillStyle=`rgba(40,26,14,${.18*hash(i*1.7)})`;x.fillRect(hash(i*3.1)*180,0,2,410)}x.strokeStyle='rgba(30,20,10,.7)';x.lineWidth=5;
      [[20,20,140,110],[20,150,140,110],[20,280,140,110]].forEach(r=>{x.strokeRect(...r);x.strokeStyle='rgba(255,230,200,.12)';x.lineWidth=2;x.strokeRect(r[0]+5,r[1]+5,r[2]-10,r[3]-10);x.strokeStyle='rgba(30,20,10,.7)';x.lineWidth=5});
      x.fillStyle='rgb(200,180,120)';x.beginPath();x.arc(inside?90:90,(2.05-1.55)/2.05*410,5,0,7);x.fill()},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})}});
    Q.push({p:[E,vA(E,[0,FD.h,0]),vC(E,n,-.05,[0,1,0],FD.h)],c:[70,50,34],bias:.05,f:(g,K)=>polyFill(g,K,[vC(E,[0,1,0],FD.h),vC(E,n,-.05,[0,1,0],FD.h),vC(E,n,-.05),E],rgbm([90,66,44],lit(vA(E,[0,1,0])))) });
    // cerradero del marco (el cerrojo entra en él)
    Q.push({p:[[FD.x1,1.2,FD.z],[FD.x1+.06,1.2,FD.z],[FD.x1,1.3,FD.z]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>polyFill(g,K,[[FD.x1+.005,1.31,FD.z-.002],[FD.x1+.065,1.31,FD.z-.002],[FD.x1+.065,1.17,FD.z-.002],[FD.x1+.005,1.17,FD.z-.002]],rgbm([150,146,130],lit([FD.x1,1.25,FD.z])))});
    if(inside){// caja del cerrojo y su pasador
      Q.push({p:[fdPt(a,.68,1.18,.02),fdPt(a,.86,1.18,.02),fdPt(a,.68,1.3,.02)],c:[0,0,0],a:0,bias:.09,f:(g,K)=>{const L=lit(fdPt(a,.8,1.25,.04));polyFill(g,K,[fdPt(a,.68,1.31,.035),fdPt(a,.87,1.31,.035),fdPt(a,.87,1.17,.035),fdPt(a,.68,1.17,.035)],rgbm([176,170,150],L));
        polyFill(g,K,[fdPt(a,.68,1.17,.035),fdPt(a,.87,1.17,.035),fdPt(a,.87,1.17,.0),fdPt(a,.68,1.17,.0)],rgbm([120,116,100],L));
        const k=K.P(...fdPt(a,.79,1.24,.036));if(k){const s=K.F/k[2];g.fillStyle=rgbm([30,28,24],L);g.beginPath();g.arc(k[0],k[1],Math.max(1,s*.009),0,7);g.fill();g.fillRect(k[0]-s*.003,k[1],s*.006,s*.016)}
        const bl=ks.bolt||0;if(bl>0&&a<.02)polyFill(g,K,[fdPt(a,.87,1.26,.022),fdPt(a,.87+.07*bl,1.26,.022),fdPt(a,.87+.07*bl,1.22,.022),fdPt(a,.87,1.22,.022)],rgbm([200,196,176],L*1.1))}});
      if(ks.key==='lock')keyItem(Q,fdPt(a,.79,1.24,.1),n,lit,{bias:.12});
      // picaporte de palanca (baja con hd)
      const hb=fdPt(a,.8,1.0,.02),hm=fdPt(a,.8,1.0,.065),ang=-.55*(ks.hd||0),tip=vC(hm,dir,-.12*Math.cos(ang),[0,1,0],.12*Math.sin(ang));
      Q.push({p:[hb,hm,tip],c:[0,0,0],a:0,bias:.13,f:(g,K)=>{const L=lit(hm);const a1=K.P(...hb),b1=K.P(...hm),c1=K.P(...tip);if(!a1||!b1||!c1)return;const s=K.F/b1[2];
        g.fillStyle=rgbm([190,170,110],L);g.beginPath();g.ellipse(a1[0],a1[1],s*.028,s*.04,0,0,7);g.fill();g.strokeStyle=rgbm([200,182,120],L*1.1);g.lineCap='round';g.lineWidth=Math.max(1,s*.018);g.beginPath();g.moveTo(a1[0],a1[1]);g.lineTo(b1[0],b1[1]);g.lineTo(c1[0],c1[1]);g.stroke()}});
      if(ks.bell==='door'){const top=vM(hm,tip,.55);bellItem(Q,top,bellSwing(ks.u,ks.bellHits)+.04*Math.sin(ks.u*1.3)*0,lit,{ax:Math.cos(a),az:-Math.sin(a),bias:.14})}
      Q.push({p:[fdPt(a,.45,1.55,.0),fdPt(a,.46,1.55,.0),fdPt(a,.45,1.56,.0)],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const q=K.P(...fdPt(a,.45,1.55,.01));if(q){const s=K.F/q[2];g.fillStyle=rgbm([200,180,120],lit(q));g.beginPath();g.arc(q[0],q[1],Math.max(1,s*.012),0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(q[0],q[1],Math.max(.6,s*.005),0,7);g.fill()}}})}
    else{const q=fdPt(a,.8,1.0,-.09);Q.push({p:[q,vA(q,[.01,0,0]),vA(q,[0,.01,0])],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{const p=K.P(...q);if(!p)return;const s=K.F/p[2];g.fillStyle=rgbm([190,170,110],lit(q));g.beginPath();g.arc(p[0],p[1],Math.max(1,s*.03),0,7);g.fill()}});
      if(ks.bell==='door'){const hm=fdPt(a,.8,1.0,.065),tip=vC(hm,dir,-.12);bellItem(Q,vM(hm,tip,.55),bellSwing(ks.u,ks.bellHits),lit,{ax:Math.cos(a),az:-Math.sin(a),bias:-.2})}}}
  // él
  if(ks.man){const J=skJoints(ks.man,ks.cfg);const o={lit,hl:[0,-.3],eyes:ir&&ks.eyes?1:0,ir};if(!figSplitWall(QB,Q,J,ks.cfg,o,FD.z,.3))Q.push(figItem(J,ks.cfg,Object.assign({},o,{zcut:{ax:0,z:HX1+.02,keep:'out'},bias:.3})));
    if(ks.key==='hand'&&ks.hand)keyItem(Q,J.arms[1].ht,[0,-1,0],lit,{bias:.5});if(ks.bell==='hand')bellItem(Q,J.arms[1].ht,0,lit,{len:.05,bias:.5});ks.J=J}
  return {QB,Q,env,lit}}
// ---------- plano de la cámara 1 ----------
const [RC1,rc1]=OFF(W,H);
function hallFrame(g,ks,cam){const K=cam3(cam);const M=hallWorld(ks,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
function cam1Shot(g,t,mo,u,o={}){const ks=hState(mo,u);const z=o.zoom||1;const {K}=hallFrame(rc1,ks,CAM1);let at=o.at||[.05,.9,3.0];if(at==='head')at=ks.J?ks.J.head:[.1,1.5,2];if(at==='feet')at=ks.J?vM(ks.J.legs[0].an,ks.J.legs[1].an,.5):[.1,.1,2];
  const src=digiZoom(RC1,K,at,z);const ir=ks.mode==='ir';cctv(g,src,t,{soft:.6,con:ir?1.3:1.16,br:ir?1.12:1.04,noise:ir?.18:.13});
  SHOT={kind:'cctv',cam:1,place:'RECIBIDOR',date:DAYS[mo].date,sec:o.clock??ks.clock,zoom:z,ir,lapse:ks.lapse};return ks}
// ================== EL DORMITORIO (cámara 2) ==================
// La cámara está arriba, en la esquina de delante a la derecha. La cama tiene el cabecero contra la pared izquierda (x = -1.55) y los pies
// hacia la derecha; la puerta (que da al pasillo) está en la pared del fondo, a la derecha, y abre hacia dentro con la bisagra en x1.
const BX0=-1.55,BX1=1.55,BZ0=0,BZ1=3.4,BHH=2.5;
const CAM2B={x:1.3,y:2.32,z:.12};
const CAM2=aimCam(CAM2B,[-.25,.8,2.3],820);
const BDR={x0:.45,x1:1.25,h:2.0,w:.8};
const NST={x0:-1.5,x1:-1.1,z0:2.45,z1:2.85,h:.55};
const DRS={x0:-.85,x1:.1,z0:2.95,h:.86};
const BWIN={z0:1.0,z1:2.1,y0:.9,y1:2.1};
const CHAIR={x:-1.15,z:.45,yaw:.5};
const BLAMP=[0,2.45,1.7],NLAMP=[-1.3,.86,2.66];
function bedEnv(mode){const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.35,mode};if(String(mode).startsWith('flash')){const f=FLASH[mode];env.lights.push({x:f[0],y:f[1],z:f[2],i:2.4,fall:.32});env.amb=.1;return env}
  if(mode==='lit'){env.lights.push({x:BLAMP[0],y:BLAMP[1]-.12,z:BLAMP[2],i:2.2,fall:.3});env.lights.push({x:NLAMP[0],y:NLAMP[1],z:NLAMP[2],i:.6,fall:.6});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:BX1+.5,y:1.5,z:(BWIN.z0+BWIN.z1)/2,i:1.7,fall:.22});env.amb=.22}
  else{env.lights.push(irLight(CAM2,1.8));env.amb=.015;env.ir=1}return env}
function bdPt(a,s,y,off=0){return [BDR.x1-Math.cos(a)*s+Math.sin(a)*off,y,BZ1-.03-Math.sin(a)*s-Math.cos(a)*off]}
// ---------- paredes ----------
function bedBackAlb(){return wallAlbedo('bback',BX1-BX0,BHH,(x,w,h)=>{gotele(x,w,h,31,[208,204,196]);const X=v=>(v-BX0)*WPX,Y=v=>(BHH-v)*WPX;frameHole(x,X(BDR.x0),X(BDR.x1),Y(BDR.h),Y(0));
  // un calendario de 1999 y un póster
  x.fillStyle='rgb(236,232,220)';x.fillRect(X(-.42),Y(1.75),X(-.12)-X(-.42),Y(1.35)-Y(1.75));x.fillStyle='rgb(160,60,50)';x.fillRect(X(-.42),Y(1.75),X(-.12)-X(-.42),12);x.fillStyle='rgba(40,40,40,.6)';for(let r=0;r<5;r++)for(let c=0;c<7;c++)x.fillRect(X(-.4)+c*4.6,Y(1.66)+r*7,3,3);
  x.fillStyle='rgb(30,30,36)';x.fillRect(X(-1.3),Y(2.05),X(-.95)-X(-1.3),Y(1.55)-Y(2.05));x.fillStyle='rgb(200,190,150)';x.beginPath();x.arc((X(-1.3)+X(-.95))/2,Y(1.82),12,0,7);x.fill()})}
function bedLeftAlb(){return wallAlbedo('bleft',BZ1-BZ0,BHH,(x,w,h)=>{gotele(x,w,h,37,[208,204,196]);const X=z=>(z-BZ0)*WPX,Y=v=>(BHH-v)*WPX;
  // una lámina encima del cabecero
  x.fillStyle='rgb(50,40,30)';x.fillRect(X(1.35),Y(1.75),X(1.95)-X(1.35),Y(1.3)-Y(1.75));x.fillStyle='rgb(180,170,150)';x.fillRect(X(1.38),Y(1.72),X(1.92)-X(1.38),Y(1.33)-Y(1.72));
  const gr=x.createLinearGradient(X(1.38),0,X(1.92),0);gr.addColorStop(0,'rgba(60,70,90,.5)');gr.addColorStop(1,'rgba(200,190,160,.2)');x.fillStyle=gr;x.fillRect(X(1.4),Y(1.7),X(1.9)-X(1.4),Y(1.35)-Y(1.7))})}
function bedRightAlb(){return wallAlbedo('bright',BZ1-BZ0,BHH,(x,w,h)=>{gotele(x,w,h,41,[208,204,196]);const X=z=>(BZ1-z)*WPX,Y=v=>(BHH-v)*WPX;
  x.fillStyle='rgb(220,216,206)';x.fillRect(X(BWIN.z1)-8,Y(BWIN.y1)-8,X(BWIN.z0)-X(BWIN.z1)+16,Y(BWIN.y0)-Y(BWIN.y1)+16);x.clearRect(X(BWIN.z1),Y(BWIN.y1),X(BWIN.z0)-X(BWIN.z1),Y(BWIN.y0)-Y(BWIN.y1))})}
function bedCeilAlb(){return wallAlbedo('bceil',BX1-BX0,BZ1-BZ0,(x,w,h)=>gotele(x,w,h,43,[222,218,210]))}
const BFPX=120;
function bedFloorAlb(){return txc('bfloor',Math.round((BX1-BX0)*BFPX),Math.round((BZ1-BZ0)*BFPX),(x,w,h)=>{x.fillStyle='rgb(150,112,74)';x.fillRect(0,0,w,h);
  // parqué de tablillas (espiga sencilla en filas)
  const L=.36*BFPX,Wd=.07*BFPX;for(let j=0;j*Wd<h;j++){const off=(j%2)*L/2;for(let i=-1;i*L<w;i++){const v=hash(j*13.1+i*7.7);x.fillStyle=`rgb(${130+v*40|0},${96+v*30|0},${62+v*20|0})`;x.fillRect(i*L+off,j*Wd,L-1,Wd-1)}}
  for(let i=0;i<500;i++){x.fillStyle=`rgba(60,40,20,${.05+.08*hash(i)})`;x.fillRect(hash(i*2.3)*w,hash(i*4.1)*h,8+hash(i*5)*20,1)}
  const X=v=>(v-BX0)*BFPX,Z=v=>(BZ1-v)*BFPX;const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*BFPX,(z1-z0)*BFPX);x.restore()};
  sh(BED.x0,BED.z0-.03,BED.x1+.03,BED.z1+.03,.6,10);sh(NST.x0,NST.z0,NST.x1,NST.z1,.45,6);sh(DRS.x0,DRS.z0-.03,DRS.x1,BZ1,.45,7);sh(BX0,0,BX0+.05,BZ1,.3,5);sh(BX1-.05,0,BX1,BZ1,.3,5);sh(BX0,BZ1-.05,BX1,BZ1,.3,5)})}
// ---------- la colcha: malla con el bulto del cuerpo (y = altura) ----------
// st: {xt (borde de arriba), torso, legs (bulto), thrown (0..1: echada hacia el fondo)}
function blanketPts(st){const xs=[],zs=[];const xt=st.xt,xf=BED.x1+.02,thr=st.thrown||0,zn=lerp(BED.z0-.02,1.62,thr),zf=BED.z1+.02,zb=LIE.z;
  const NX=16,NZ=12;for(let i=0;i<=NX;i++)xs.push(lerp(xt,xf,i/NX));for(let j=0;j<=NZ;j++)zs.push(lerp(zn,zf,j/NZ));
  const hAt=(x,z)=>{let y=.535;const gz=(c,w)=>Math.exp(-(((z-c)/w)**2));const tx=clamp((LIE.x+.08-x)/.12)*(st.torso||0),lx=clamp((x-(LIE.x-.1))/.1)*clamp((LIE.x+.8-x)/.12)*(st.legs||0);
    y+=tx*.19*gz(zb,.25)+lx*.085*(gz(zb-.1,.09)+gz(zb+.1,.09))+(st.legs||0)*.11*Math.exp(-(((x-(LIE.x+.88))/.07)**2))*(gz(zb-.1,.07)+gz(zb+.1,.07));
    if(thr>0)y+=thr*.13*Math.exp(-(((z-zn-.1)/.12)**2))*(1+.3*Math.sin(x*9));return y};
  const G=xs.map((x,i)=>zs.map((z,j)=>{let y=hAt(x,z);if((j===0&&thr<.5)||j===NZ||i===NX){y=.3}let xx=x,zz=z;if(i===NX)xx=xf+.015;if(j===0&&thr<.5)zz=zn-.015;if(j===NZ)zz=zf+.015;return [xx,y,zz]}));return {G,NX,NZ}}
function blanketItem(Q,st,lit,env){const {G,NX,NZ}=blanketPts(st);const c0=[150,136,160],L0=env.lights[0];
  Q.push({p:[G[0][0],G[NX][0],G[0][NZ]],c:[0,0,0],a:0,bias:st.bias??.45,nocull:1,f:(g,K)=>{const P=G.map(r=>r.map(p=>K.P(...p)));const cells=[];
    for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const a=G[i][j],b=G[i+1][j],c=G[i+1][j+1],d=G[i][j+1];const m=[(a[0]+c[0])/2,(a[1]+b[1]+c[1]+d[1])/4,(a[2]+c[2])/2];cells.push({i,j,m,dd:K.tr(...m)[2]})}
    cells.sort((x,y)=>y.dd-x.dd);
    for(const q of cells){const {i,j,m}=q;const a=P[i][j],b=P[i+1][j],c=P[i+1][j+1],d=P[i][j+1];if(!a||!b||!c||!d)continue;
      const A=G[i][j],B=G[i+1][j],D=G[i][j+1];let n=vN(vX(vS(D,A),vS(B,A)));if(n[1]<0)n=vK(n,-1);const ld=vN([L0.x-m[0],L0.y-m[1],L0.z-m[2]]);const dif=Math.max(0,vD(n,ld));
      const stripe=(i%4===1||i%4===2)?.9:1,fold=i===0?1.35:1;const col=i===0?[214,212,204]:c0;const Lv=lit(m)*(.42+.72*dif)*stripe*fold;
      const f=rgbm(col,Lv);g.fillStyle=f;g.strokeStyle=f;g.lineWidth=1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke()}}})}
// ---------- caminos del otro (la tercera noche) ----------
const P3B=mkPath([[.85,3.62],[.85,3.15],[.75,2.8],[.62,2.62]]);
const P3L=mkPath([[.62,2.62],[.2,2.66],[-.35,2.66],[-.72,2.62]]);
const SLEEPH=()=>skJoints(lieP(),MANC).head;
// ---------- él y el otro en cada momento ----------
// bs: {mo,u,mode,bd (puerta),bdh (picaporte),sleeper:{p,k (incorporado)},other:p,blanket,eyesS,eyesO,prints,mud (sábana),clock,lapse}
function bState(mo,u){const D=DAYS[mo];const bs={mo,u,mode:D.mode,bd:0,bdh:0,sleeper:null,other:null,blanket:{xt:LIE.x-.46,torso:1,legs:1},eyesS:0,eyesO:0,prints:[],mud:0,clock:D.s0+u,sCfg:MANC};
  if(mo==='set2'){bs.blanket={xt:-1.0,torso:0,legs:0};const k=ez(u,1.55,2.1);const p=standP(.72,1.2,lerp(-2.6,-1.6,k));p.feet=turnFeet(.72,1.2,-2.6,-1.6,k);lookAt(p,[CAM2B.x,CAM2B.y,CAM2B.z],1-k);p.hp=lerp(p.hp,.2,k);bs.other=p;bs.oCfg=MANC}
  else if(mo==='n1'){const k=clamp((u-N1_UP)/.55);const kk=k<1?k*k*(3-2*k):1;bs.sleeper=kk>0?sitUpP(kk):lieP();bs.blanket={xt:lerp(LIE.x-.46,LIE.x-.04,kk),torso:1-kk,legs:1};bs.sk=kk;bs.eyesS=u>N1_UP+.2?1:0}
  else if(mo==='n3s'){let o={};if(u>S3_LAPSE){const f=Math.floor((u-S3_LAPSE)*4),r=k=>hash(f*3.7+k)-.5;o={hy:r(1)*.9,armOut:r(2)>.15,hr:r(3)*.2};bs.clock=D.s0+S3_LAPSE+(u-S3_LAPSE)/(5.45-S3_LAPSE)*(S3_END-D.s0-S3_LAPSE);bs.lapse='x1250'}
    bs.sleeper=lieP(o)}
  else if(mo==='n3b'){bs.sleeper=lieP({hy:.12});bs.bd=1.35*ease(seg01(u,B3_OPEN[0],B3_OPEN[1]));bs.oCfg=MANM;bs.eyesO=1;
    let p;if(u<B3_WALK[0])p=standP(.85,3.62,Math.PI);else if(u<B3_WALK[1])p=sleepWalkP(gait(P3B,(u-B3_WALK[0])/(B3_WALK[1]-B3_WALK[0])*P3B.L,MANC,{step:.5}));
    else if(u<B3_GO){const y0=P3B.yaw(P3B.L),y1=-1.97,k=ez(u,B3_WALK[1],B3_WALK[1]+.4);p=standP(.62,2.62,lerp(y0,y1,k));p.feet=turnFeet(.62,2.62,y0,y1,k);
      lookAt(p,SLEEPH(),ez(u,2.3,2.9));p.hr=.2*ez(u,2.8,3.4);p.pitch=.06*ez(u,2.6,3.2)}
    else if(u<B3_LEAN[0])p=sleepWalkP(gait(P3L,(u-B3_GO)/(B3_LEAN[0]-B3_GO)*P3L.L,MANC,{step:.5}));
    else{const y0=-Math.PI/2,y1=-2.58,k=ez(u,B3_LEAN[0],B3_LEAN[0]+.3),kl=ez(u,B3_LEAN[0]+.1,B3_LEAN[1]);p=standP(-.72,2.62,lerp(y0,y1,k));p.feet=turnFeet(-.72,2.62,y0,y1,k);
      p.pitch=.95*kl;p.hunch=.18*kl;p.py=.95-.04*kl;const J0=skJoints(p,MANC);p.hands=[vM(restHand(J0,0),[-.9,.56,2.3],kl),vM(restHand(J0,1),[-.5,.56,2.33],kl)];p.elb=[[-.5,.2,.4],[.5,.2,.4]];
      lookAt(p,SLEEPH(),kl);const kc=ez(u,B3_LOOK[0],B3_LOOK[1]);if(kc>0){p.pitch-=.42*kc;p.hunch-=.06*kc;lookAt(p,[CAM2B.x,CAM2B.y,CAM2B.z],kc);p.hr=.22*kc}}
    bs.other=p;bs.prints=[['b3a',P3B,u<B3_WALK[0]?0:(u-B3_WALK[0])/(B3_WALK[1]-B3_WALK[0])*P3B.L]];if(u>B3_GO)bs.prints.push(['b3b',P3L,(u-B3_GO)/(B3_LEAN[0]-B3_GO)*P3L.L])}
  else if(mo==='mw'){bs.prints=[['b3a',P3B,9],['b3b',P3L,9]];bs.sCfg=MANM;bs.bd=1.35;
    if(u<W_JUMP){const k=ez(u,W_UP[0],W_UP[1]);bs.sleeper=k>0?sitUpP(k,{hpUp:.25}):lieP();bs.blanket={xt:lerp(LIE.x-.46,LIE.x-.04,k),torso:1-k,legs:1};bs.sk=k}
    else{bs.clock+=W_JUMPS;bs.blanket={xt:-1.0,torso:0,legs:0,thrown:1};bs.mud=1;const p=sitEdgeP(-.25,1.07,Math.PI,{u,hp:.62,pitch:.22,hunch:.2});bs.sleeper=p;bs.sk=2}}
  else if(mo==='mf'){bs.prints=[['b3a',P3B,9],['b3b',P3L,9]];bs.sCfg=MANM;bs.blanket={xt:-1.0,torso:0,legs:0,thrown:1};bs.mud=1;
    const kl=ez(u,F_LOOK[0],F_LOOK[1]);const p=sitEdgeP(-.25,1.07,Math.PI,{u,hp:.62,pitch:.22,hunch:.2,tw:-.55*kl});if(kl>0){lookAt(p,bdPt(0,.72,1.0),kl)}bs.sleeper=p;bs.sk=2;
    bs.bdh=ez(u,F_HANDLE[0],F_HANDLE[1])*(1-ez(u,2.35,2.55)*.6);bs.bd=1.12*Math.pow(seg01(u,F_CRACK[0],F_CRACK[1]),1.7);
    if(u>F_CRACK[0]){const q=standP(.56,3.58,Math.PI);q.hp=.12;q.hunch=.08;q.hy=-.12;bs.other=q;bs.oCfg=MANM;bs.oDark=.42}
    const kf=ez(u,2.25,2.55);if(kf>0){p.hunch+=.1*kf;p.pitch-=.12*kf}}
  return bs}
// ---------- el mundo del dormitorio ----------
function bedWorld(bs,K){const env=bedEnv(bs.mode),ir=bs.mode==='ir';const lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08*(p[2]>BZ1?clamp(1-(p[2]-BZ1)*2.6,.1,1):1),.015,1.35);bs.lit=lit;
  const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall(key,alb,P,env);
  // detrás de la puerta: el pasillo (oscuro de noche)
  QB.push({p:[[BDR.x0,0,BZ1],[BDR.x1,0,BZ1],[BDR.x1,2,BZ1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{const m=bs.mode==='day'?.45:bs.mode==='lit'?.12:.02;
    polyFill(g,K,[[BDR.x0-.6,0,BZ1],[BDR.x1+.6,0,BZ1],[BDR.x1+.6,0,BZ1+1.4],[BDR.x0-.6,0,BZ1+1.4]],rgbm([170,166,158],m*.8));polyFill(g,K,[[BDR.x0-.6,0,BZ1+1.4],[BDR.x1+.6,0,BZ1+1.4],[BDR.x1+.6,2.5,BZ1+1.4],[BDR.x0-.6,2.5,BZ1+1.4]],rgbm([210,206,196],m))}});
  QB.push({p:[[BX1,BWIN.y0,BWIN.z0],[BX1,BWIN.y0,BWIN.z1],[BX1,BWIN.y1,BWIN.z1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>polyFill(g,K,[[BX1+.02,BWIN.y1,BWIN.z0],[BX1+.02,BWIN.y1,BWIN.z1],[BX1+.02,BWIN.y0,BWIN.z1],[BX1+.02,BWIN.y0,BWIN.z0]],bs.mode==='day'?'rgb(250,248,240)':'rgb(14,14,16)')});
  const fA=bedFloorAlb(),fl=bakedWall('bfl',fA,(i,j)=>[BX0+i/BFPX,0,BZ1-j/BFPX],env);
  QB.push({p:[[BX0,0,BZ1],[BX1,0,BZ1],[BX1,0,BZ0],[BX0,0,BZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,0,BZ1],[BX1,0,BZ1],[BX0,0,BZ0],[BX1,0,BZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const bw=LB('bback',bedBackAlb(),(i,j)=>[BX0+i/WPX,BHH-j/WPX,BZ1]);QB.push({p:[[BX0,BHH,BZ1],[BX1,BHH,BZ1],[BX1,0,BZ1],[BX0,0,BZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,BHH,BZ1],[BX1,BHH,BZ1],[BX0,0,BZ1],[BX1,0,BZ1]],bw.width,bw.height,x=>x.drawImage(bw,0,0),false)});
  const lw=LB('bleft',bedLeftAlb(),(i,j)=>[BX0,BHH-j/WPX,BZ0+i/WPX]);QB.push({p:[[BX0,BHH,BZ0],[BX0,BHH,BZ1],[BX0,0,BZ1],[BX0,0,BZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,BHH,BZ0],[BX0,BHH,BZ1],[BX0,0,BZ0],[BX0,0,BZ1]],lw.width,lw.height,x=>x.drawImage(lw,0,0),false)});
  const rw=LB('bright',bedRightAlb(),(i,j)=>[BX1,BHH-j/WPX,BZ1-i/WPX]);QB.push({p:[[BX1,BHH,BZ1],[BX1,BHH,BZ0],[BX1,0,BZ0],[BX1,0,BZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX1,BHH,BZ1],[BX1,BHH,BZ0],[BX1,0,BZ1],[BX1,0,BZ0]],rw.width,rw.height,x=>x.drawImage(rw,0,0),false)});
  const cw=LB('bceil',bedCeilAlb(),(i,j)=>[BX0+i/WPX,BHH,BZ1-j/WPX]);QB.push({p:[[BX0,BHH,BZ1],[BX1,BHH,BZ1],[BX1,BHH,BZ0],[BX0,BHH,BZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,BHH,BZ1],[BX1,BHH,BZ1],[BX0,BHH,BZ0],[BX1,BHH,BZ0]],cw.width,cw.height,x=>x.drawImage(cw,0,0),false)});
  // persiana (de día entra luz por las rendijas)
  {const P4=[[BX1-.01,BWIN.y1,BWIN.z1],[BX1-.01,BWIN.y1,BWIN.z0],[BX1-.01,BWIN.y0,BWIN.z1],[BX1-.01,BWIN.y0,BWIN.z0]],day=bs.mode==='day';
    Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:-.1,f:(g,K)=>texQuad(g,K,P4,200,220,x=>{x.fillStyle=day?'rgb(250,246,230)':'rgb(30,30,32)';x.fillRect(0,0,200,220);for(let y=0;y<220;y+=10){x.fillStyle=day?'rgb(190,184,168)':rgbm([150,144,130],lit([BX1,1.5,1.55]));x.fillRect(0,y,200,day?7:9)}},false)});
    if(day)Q.push({p:[P4[0],P4[1],P4[3]],c:[0,0,0],a:0,bias:-.05,f:(g,K)=>{const c=K.P(BX1-.05,(BWIN.y0+BWIN.y1)/2,(BWIN.z0+BWIN.z1)/2);if(c)glowAt(g,c[0],c[1],K.F*.9/c[2],[255,250,235],.25)}})}
  // huellas
  bs.prints.forEach(([key,path,d])=>printsItem(Q,key,path,d,lit,{step:.5}));
  // lámpara del techo
  Q.push({p:[vA(BLAMP,[-.15,0,0]),vA(BLAMP,[.15,0,0]),vA(BLAMP,[0,0,.15])],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const c=K.P(BLAMP[0],BHH-.12,BLAMP[2]);if(!c)return;const on=bs.mode==='lit',r=K.F*.16/c[2];
    g.strokeStyle=rgbm([40,40,40],1);g.lineWidth=1;const t0=K.P(BLAMP[0],BHH,BLAMP[2]);if(t0){g.beginPath();g.moveTo(t0[0],t0[1]);g.lineTo(c[0],c[1]-r*.4);g.stroke()}
    g.fillStyle=on?'rgb(255,246,226)':rgbm([200,190,170],lit(BLAMP));g.beginPath();g.moveTo(c[0]-r*.3,c[1]-r*.4);g.lineTo(c[0]+r*.3,c[1]-r*.4);g.lineTo(c[0]+r,c[1]+r*.3);g.lineTo(c[0]-r,c[1]+r*.3);g.closePath();g.fill();
    if(on){glowAt(g,c[0],c[1]+r*.4,K.F*.6/c[2],[255,240,210],.45)}}});
  // la cama: patas, somier, colchón (sábana bajera), cabecero, almohadas y la colcha
  const B=BED;[[B.x0+.06,B.z0+.05],[B.x1-.05,B.z0+.05],[B.x0+.06,B.z1-.05],[B.x1-.05,B.z1-.05]].forEach(([x,z])=>cube(Q,S0,x-.025,x+.025,0,.2,z-.025,z+.025,[70,52,36]));
  cube(Q,S0,B.x0+.04,B.x1,.2,.32,B.z0,B.z1,[96,70,48]);cube(Q,S0,B.x0+.06,B.x1-.01,.32,B.top,B.z0+.01,B.z1-.01,[204,202,194]);
  if(bs.mud>0)Q.push({p:[[B.x1-.3,B.top+.002,1.6],[B.x1,B.top+.002,1.6],[B.x1,B.top+.002,2.1]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{[[.08,1.78,.07],[.12,1.95,.06],[.22,1.86,.05],[-.05,1.9,.05]].forEach(([x,z,r],i)=>{const c=K.P(x,B.top+.003,z);if(!c)return;const s=K.F*r/c[2];
    g.fillStyle=rgbma([70,58,46],lit([x,.5,z]),.75);g.beginPath();g.ellipse(c[0],c[1],s*1.4,s*.6,.2*i,0,7);g.fill()})}});
  cube(Q,S0,B.x0,B.x0+.05,0,1.08,B.z0-.05,B.z1+.05,[92,66,44]);
  [[1.04,1.6],[1.68,2.28]].forEach(([z0,z1],k)=>{const y=B.top+.11+(k?0:-.01);Q.push({p:[[B.x0+.08,y,z0],[B.x0+.5,y,z0],[B.x0+.5,y,z1],[B.x0+.08,y,z1]],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{
    const pts=[];for(let i=0;i<24;i++){const a=i/24*6.28,cx=Math.cos(a),cz=Math.sin(a),px=B.x0+.29+Math.sign(cx)*Math.pow(Math.abs(cx),.5)*.21,pz=(z0+z1)/2+Math.sign(cz)*Math.pow(Math.abs(cz),.5)*(z1-z0)/2,p=K.P(px,y-.04*(Math.abs(cx)>.8||Math.abs(cz)>.8?1:0),pz);if(!p)return;pts.push(p)}
    const c=[B.x0+.29,y,(z0+z1)/2];g.fillStyle=rgbm([216,214,208],lit(c)*.8);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const q=K.P(...c);if(q){const gr=g.createRadialGradient(q[0],q[1],0,q[0],q[1],K.F*.25/q[2]);gr.addColorStop(0,rgbma([240,238,232],lit(c),.6));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fill()}}})});
  // mesilla, lámpara y radio-despertador (los números se ven con los infrarrojos)
  cube(Q,S0,NST.x0,NST.x1,0,NST.h,NST.z0,NST.z1,[104,76,52],{front:(g,K,it)=>texQuad(g,K,[[NST.x0,NST.h-.03,NST.z0-.001],[NST.x1,NST.h-.03,NST.z0-.001],[NST.x0,.04,NST.z0-.001],[NST.x1,.04,NST.z0-.001]],120,160,x=>{x.fillStyle='rgb(104,76,52)';x.fillRect(0,0,120,160);x.strokeStyle='rgba(30,20,10,.5)';x.lineWidth=3;x.strokeRect(6,6,108,60);x.strokeRect(6,76,108,78);x.fillStyle='#c8b070';x.fillRect(54,32,12,6)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})});
  cylItem(Q,NLAMP[0],NLAMP[2],NST.h,NST.h+.2,.05,.03,[150,140,120],{lit});cylItem(Q,NLAMP[0],NLAMP[2],NST.h+.18,NST.h+.34,.13,.08,[226,216,190],{lit:p=>bs.mode==='lit'?1.2:lit(p),top:false});
  {const cz=2.52,cx=-1.18,P4=[[cx-.07,NST.h+.07,cz],[cx+.07,NST.h+.07,cz],[cx-.07,NST.h,cz],[cx+.07,NST.h,cz]];cube(Q,S0,cx-.08,cx+.08,NST.h,NST.h+.08,cz,cz+.1,[40,40,42]);
    Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>texQuad(g,K,[[cx-.07,NST.h+.07,cz-.002],[cx+.07,NST.h+.07,cz-.002],[cx-.07,NST.h+.005,cz-.002],[cx+.07,NST.h+.005,cz-.002]],140,70,x=>{x.fillStyle='#111';x.fillRect(0,0,140,70);x.fillStyle='rgba(255,70,50,.95)';x.font='bold 40px VT';x.textAlign='center';x.fillText(hmsStr(bs.clock).slice(0,5),70,50)},false)});
    Q.push({p:[P4[0],P4[1],P4[2]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const c=K.P(cx,NST.h+.04,cz-.01);if(c)glowAt(g,c[0],c[1],K.F*.12/c[2],[255,90,70],.25)}})}
  // cómoda del fondo, con una caja y un marco de fotos
  cube(Q,S0,DRS.x0,DRS.x1,0,DRS.h,DRS.z0,BZ1-.01,[100,74,50],{front:(g,K,it)=>texQuad(g,K,[[DRS.x0,DRS.h-.02,DRS.z0-.001],[DRS.x1,DRS.h-.02,DRS.z0-.001],[DRS.x0,.05,DRS.z0-.001],[DRS.x1,.05,DRS.z0-.001]],280,240,x=>{x.fillStyle='rgb(100,74,50)';x.fillRect(0,0,280,240);x.strokeStyle='rgba(30,20,10,.6)';x.lineWidth=3;[6,84,162].forEach(y=>x.strokeRect(6,y,268,72));x.fillStyle='#c8b070';[40,118,196].forEach(y=>{x.fillRect(60,y,22,6);x.fillRect(198,y,22,6)})},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})});
  cube(Q,S0,-.7,-.42,DRS.h,DRS.h+.12,3.08,3.3,[150,40,40].map(v=>v*.8));cube(Q,S0,-.15,-.03,DRS.h,DRS.h+.2,3.2,3.24,[60,50,40]);
  // silla con ropa
  {const c=CHAIR,f=[Math.sin(c.yaw),0,Math.cos(c.yaw)],r=[Math.cos(c.yaw),0,-Math.sin(c.yaw)],P=(a,y,b)=>[c.x+r[0]*a+f[0]*b,y,c.z+r[2]*a+f[2]*b],w=.2;
    [[-w,-w],[w,-w],[-w,w],[w,w]].forEach(([a,b])=>lineItem(Q,[P(a,0,b),P(a,.45,b)],[80,60,40],.025,{bias:.02}));Q.push({p:[P(-w,.45,-w),P(w,.45,-w),P(w,.45,w),P(-w,.45,w)],c:[90,66,44],bias:.03});
    [-w,w].forEach(a=>lineItem(Q,[P(a,.45,-w),P(a,.92,-w-.04)],[80,60,40],.028,{bias:.03}));Q.push({p:[P(-w-.03,.93,-w-.05),P(w+.03,.93,-w-.05),P(w+.05,.5,-w+.05),P(-w-.04,.52,-w+.02)],c:[60,64,80],bias:.05})}
  // la puerta del dormitorio (hoja, picaporte)
  {const a=bs.bd||0,H=[BDR.x1,0,BZ1-.03],dir=[-Math.cos(a),0,-Math.sin(a)],n=[Math.sin(a),0,-Math.cos(a)],E=vC(H,dir,BDR.w);const inside=vD(vS([K.c.x,K.c.y,K.c.z],H),n)>0,off=inside?0:-.04;
    const P4=[vC(H,[0,1,0],BDR.h,n,off),vC(E,[0,1,0],BDR.h,n,off),vC(H,n,off),vC(E,n,off)];
    Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[200,196,186],bias:.05,f:(g,K,it)=>texQuad(g,K,inside?[P4[1],P4[0],P4[3],P4[2]]:P4,160,400,x=>{x.fillStyle='rgb(206,202,192)';x.fillRect(0,0,160,400);x.strokeStyle='rgba(90,80,70,.5)';x.lineWidth=3;x.strokeRect(16,16,128,170);x.strokeRect(16,214,128,170)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})});
    Q.push({p:[E,vA(E,[0,BDR.h,0]),vC(E,n,-.04)],c:[150,146,136],bias:.05,f:(g,K)=>polyFill(g,K,[vC(E,[0,1,0],BDR.h),vC(E,n,-.04,[0,1,0],BDR.h),vC(E,n,-.04),E],rgbm([170,166,156],lit(vA(E,[0,1,0]))))});
    if(inside){const hb=bdPt(a,.72,1.0,.005),hm=bdPt(a,.72,1.0,.06),ang=-.8*(bs.bdh||0),tip=vC(hm,dir,.17*Math.cos(ang),[0,1,0],.17*Math.sin(ang));
      Q.push({p:[hb,hm,tip],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{const L=lit(hm);const a1=K.P(...hb),b1=K.P(...hm),c1=K.P(...tip);if(!a1||!b1||!c1)return;const s=K.F/b1[2];
        const pl=[[-.04,.12],[.04,.12],[.04,-.13],[-.04,-.13]].map(([w,h])=>K.P(...vC(hb,dir,w,[0,1,0],h)));if(pl.every(Boolean)){g.fillStyle=rgbm([58,50,42],L);g.beginPath();pl.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}
        g.fillStyle=rgbm([235,228,210],L);g.beginPath();g.ellipse(a1[0],a1[1],s*.02,s*.02,0,0,7);g.fill();
        g.strokeStyle=rgbm([240,234,216],L*1.15);g.lineCap='round';g.lineWidth=Math.max(2,s*.03);g.beginPath();g.moveTo(a1[0],a1[1]);g.lineTo(b1[0],b1[1]);g.lineTo(c1[0],c1[1]);g.stroke()}})}}
  // los dos: el que duerme (bajo la colcha) y el que entra (partido en dos: lo de debajo de la cama se pinta antes que la cama)
  let JS=null,JO=null;
  if(bs.sleeper){JS=skJoints(bs.sleeper,bs.sCfg);const o={lit,hl:[0,-.3],eyes:ir&&bs.eyesS?1:0,ir};
    if(bs.sk===2){Q.push(figItem(JS,bs.sCfg,Object.assign({},o,{bias:.6})))}
    else{const ys=lerp(.95,.64,clamp(bs.sk||0));Q.push(figItem(JS,bs.sCfg,Object.assign({},o,{bias:.2,zcut:{ax:1,z:ys,keep:'out'}})));Q.push(figItem(JS,bs.sCfg,Object.assign({},o,{bias:.7,zcut:{ax:1,z:ys,keep:'in'}})))}}
  blanketItem(Q,Object.assign({bias:.45},bs.blanket),lit,env);
  if(bs.other){JO=skJoints(bs.other,bs.oCfg||MANC);const o={lit:bs.oDark?(p=>lit(p)*bs.oDark):lit,hl:[0,-.3],eyes:ir&&bs.eyesO?1:0,ir};const ys=BED.top+.07;
    if(!figSplitWall(QB,Q,JO,bs.oCfg||MANC,o,BZ1-.03,1.2)){Q.push(figItem(JO,bs.oCfg||MANC,Object.assign({},o,{bias:.12,zcut:{ax:1,z:ys,keep:'out'}})));Q.push(figItem(JO,bs.oCfg||MANC,Object.assign({},o,{bias:1.2,zcut:{ax:1,z:ys,keep:'in'}})))}}
  bs.JS=JS;bs.JO=JO;return {QB,Q,env,lit}}
const [RC2,rc2]=OFF(W,H);
function bedFrame(g,bs,cam){const K=cam3(cam);const M=bedWorld(bs,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
function cam2Shot(g,t,mo,u,o={}){const bs=bState(mo,u);const z=o.zoom||1;const {K}=bedFrame(rc2,bs,CAM2);let at=o.at||[-.3,.6,2.0];
  const hS=bs.JS?bs.JS.head:[-1.2,.75,1.85],hO=bs.JO?bs.JO.head:[.8,1.6,3.2];if(at==='sleeper')at=hS;else if(at==='other')at=hO;else if(at==='both')at=vM(hS,hO,.5);else if(at==='feet')at=bs.JS?vM(bs.JS.legs[0].an,bs.JS.legs[1].an,.5):[-.25,.1,.6];else if(at==='door')at=[.85,1.0,BZ1];else if(at==='body')at=bs.JS?vM(bs.JS.head,vM(bs.JS.legs[0].an,bs.JS.legs[1].an,.5),.55):[-.25,.5,1.0];
  const src=digiZoom(RC2,K,at,z);const ir=bs.mode==='ir';cctv(g,src,t,{soft:.6,con:ir?1.3:1.16,br:ir?1.12:1.04,noise:ir?.18:.13});
  SHOT={kind:'cctv',cam:2,place:'DORMITORIO',date:DAYS[mo].date,sec:o.clock??bs.clock,zoom:z,ir,lapse:bs.lapse};return bs}
// ================== LAS CÁMARAS (blanco y negro, infrarrojos de noche) ==================
// cámara barata de 1997: se graba a 810×1440, sin color; el zoom del grabador amplía la imagen YA GRABADA
const RW=810,RH=1440;
const [SM11,sm11]=OFF(540,960);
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
let SHOT={kind:'cctv',cam:1,place:'DORMITORIO',date:'15-03-1999',sec:0,zoom:1};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362);
    if(S.ir){g.fillText('IR',70,412)}
    g.textAlign='right';g.fillText(S.date,W-70,262);g.fillText(hmsStr(S.sec),W-70,312);let y=362;if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y);y+=50}
    if(S.lapse){g.fillStyle='rgba(255,230,120,.95)';g.fillText(`▶▶ ${S.lapse}`,W-70,y)}}
  else if(S.kind==='ins'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
// ================== INSERTOS: el recorte de 1987, el informe del juicio (1988) y las polaroids del piso (1999) ==================
const [INS,ins]=OFF(W,H);
// paso de vídeo casero: color apagado, ruido, líneas y viñeta (no es la cámara de seguridad)
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,(o.dx||0),(o.dy||0),W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// foto de periódico: trama de puntos según lo oscuro
function halftone(x,src,X,Y,w,h,cell){const sw=src.width,sh=src.height,d=src.getContext('2d').getImageData(0,0,sw,sh).data;x.fillStyle='rgb(236,228,206)';x.fillRect(X,Y,w,h);x.fillStyle='rgb(24,20,18)';
  for(let j=0;j*cell<h;j++)for(let i=0;i*cell<w;i++){const ox=(j%2)*cell/2,sx=Math.min(sw-1,((i*cell+ox)/w*sw)|0),sy=Math.min(sh-1,(j*cell/h*sh)|0),k=(sy*sw+sx)*4,l=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;
    const r=cell*.62*Math.sqrt(clamp(1-l,0,1));if(r>.3){x.beginPath();x.arc(X+i*cell+ox,Y+j*cell,r,0,7);x.fill()}}}
// líneas de texto simuladas (ilegibles a esta distancia)
function fakeText(x,X,Y,w,n,lh,seed,first,col){for(let i=0;i<n;i++){let px=X;const y=Y+i*lh,end=i===n-1?X+w*(.35+hash(seed+i)*.4):X+w;
  if(i===0&&first){x.fillStyle='rgb(30,26,22)';x.font='700 19px Bask';x.textAlign='left';x.fillText(first,X,y+5);px=X+x.measureText(first).width+8}
  x.fillStyle=col||'rgba(40,34,28,.62)';while(px<end-8){const ww=Math.min(end-px,14+hash(seed*7+i*13+px)*58);x.fillRect(px,y-4,ww,9);px+=ww+7}}}
// la mesa: madera oscura
function tableBG(x){x.fillStyle='rgb(46,34,24)';x.fillRect(0,0,W,H);for(let i=0;i<140;i++){x.strokeStyle=`rgba(${hash(i)>.5?20:90},${hash(i)>.5?14:66},${hash(i)>.5?8:44},${.12+hash(i*3)*.2})`;x.lineWidth=1+hash(i*5)*4;x.beginPath();const y=hash(i*7)*H;x.moveTo(0,y);x.bezierCurveTo(W*.3,y+(hash(i*2)-.5)*60,W*.7,y+(hash(i*4)-.5)*60,W,y+(hash(i*6)-.5)*40);x.stroke()}}
// papel con el borde recortado a mano
function paperClip(x,w,h,col,seed){x.beginPath();const pts=[];for(let i=0;i<=40;i++)pts.push([i/40*w,6+hash(seed+i*1.7)*10]);for(let i=0;i<=56;i++)pts.push([w-6-hash(seed+i*2.3)*10,i/56*h]);
  for(let i=40;i>=0;i--)pts.push([i/40*w,h-6-hash(seed+i*3.1)*12]);for(let i=56;i>=0;i--)pts.push([6+hash(seed+i*4.7)*9,i/56*h]);pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();
  x.fillStyle=col;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=40+hash(seed+i*2.2)*160,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,110,60,${.04+hash(i)*.06})`);gr.addColorStop(1,'rgba(150,110,60,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}}
// dibuja un lienzo sobre la mesa con escala/giro alrededor de un punto del lienzo
function onTable(x,src,fx,fy,cx,cy,s,rot,sh=1){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.translate(-fx,-fy);x.shadowColor=`rgba(0,0,0,${.7*sh})`;x.shadowBlur=40;x.shadowOffsetY=14;x.drawImage(src,0,0);x.restore()}
function lamp(x){const lg=x.createRadialGradient(W*.46,H*.5,80,W*.5,H*.55,H*.75);lg.addColorStop(0,'rgba(255,230,190,.10)');lg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=lg;x.fillRect(0,0,W,H)}

// ---------- 1) el recorte de prensa (1987) ----------
const CPW=900,CPH=1250,[CLIP,clp]=OFF(CPW,CPH);let CLIP_OK=0;
const [PHO,pho]=OFF(380,260);
function buildClip(){if(CLIP_OK)return;CLIP_OK=1;
  // la foto: una casa de una planta de noche, el coche en la entrada, la luz del porche
  const p=pho;let gr=p.createLinearGradient(0,0,0,260);gr.addColorStop(0,'rgb(30,30,34)');gr.addColorStop(1,'rgb(70,70,72)');p.fillStyle=gr;p.fillRect(0,0,380,260);
  p.fillStyle='rgb(54,54,52)';p.fillRect(0,196,380,64);p.fillStyle='rgb(120,118,112)';p.beginPath();p.moveTo(222,196);p.lineTo(300,196);p.lineTo(380,260);p.lineTo(250,260);p.fill();   // la entrada de coches
  p.fillStyle='rgb(150,146,138)';p.fillRect(40,110,250,88);p.fillStyle='rgb(40,38,36)';p.beginPath();p.moveTo(26,114);p.lineTo(165,58);p.lineTo(304,114);p.closePath();p.fill();   // casa y tejado
  p.fillStyle='rgb(80,76,70)';p.fillRect(212,120,78,78);p.strokeStyle='rgb(110,106,100)';p.lineWidth=2;for(let i=0;i<6;i++){p.beginPath();p.moveTo(212,128+i*12);p.lineTo(290,128+i*12);p.stroke()}   // garaje
  [[62,130,46,36,.95],[128,130,46,36,.35]].forEach(([x0,y0,w0,h0,l])=>{p.fillStyle=`rgb(${60+l*190|0},${58+l*180|0},${50+l*150|0})`;p.fillRect(x0,y0,w0,h0);p.strokeStyle='rgb(40,38,34)';p.strokeRect(x0,y0,w0,h0);p.beginPath();p.moveTo(x0+w0/2,y0);p.lineTo(x0+w0/2,y0+h0);p.stroke()});
  p.fillStyle='rgb(50,46,42)';p.fillRect(184,140,22,58);gr=p.createRadialGradient(195,132,2,195,132,40);gr.addColorStop(0,'rgba(255,250,230,.9)');gr.addColorStop(1,'rgba(255,250,230,0)');p.fillStyle=gr;p.fillRect(150,92,90,90);
  p.fillStyle='rgb(26,26,28)';p.beginPath();p.moveTo(248,214);p.lineTo(262,192);p.lineTo(318,190);p.lineTo(338,212);p.lineTo(352,214);p.lineTo(352,236);p.lineTo(244,238);p.closePath();p.fill();   // el coche
  p.fillStyle='rgb(150,150,150)';p.beginPath();p.moveTo(268,194);p.lineTo(314,193);p.lineTo(328,210);p.lineTo(258,212);p.fill();p.fillStyle='rgb(10,10,10)';[[262,238],[332,238]].forEach(([cx,cy])=>{p.beginPath();p.arc(cx,cy,10,0,7);p.fill()});
  p.strokeStyle='rgb(20,20,22)';p.lineWidth=4;p.beginPath();p.moveTo(14,198);p.lineTo(18,60);p.stroke();p.lineWidth=2;[[18,90,-30,60],[18,110,30,74],[17,130,-24,100]].forEach(([a,b,c,d])=>{p.beginPath();p.moveTo(a,b);p.lineTo(a+c,d);p.stroke()});
  // el papel
  const x=clp;x.clearRect(0,0,CPW,CPH);x.save();paperClip(x,CPW,CPH,'rgb(226,214,184)',3);
  x.fillStyle='rgb(28,24,20)';x.textAlign='left';x.font='700 26px Inter';x.fillText('SUCESOS',50,62);x.font='500 19px Inter';x.textAlign='right';x.fillText('MARTES, 26 DE MAYO DE 1987',850,62);x.fillRect(50,76,800,4);x.fillRect(50,84,800,1.5);
  x.font='700 76px Bask';x.textAlign='center';['CONDUJO DORMIDO','Y ATACÓ A SUS','SUEGROS'].forEach((s,i)=>x.fillText(s,CPW/2,168+i*86,820));
  x.font='italic 400 27px Bask';['Un hombre de 23 años condujo de madrugada más','de 20 km hasta su casa. Dice que no recuerda nada.'].forEach((s,i)=>x.fillText(s,CPW/2,452+i*38,820));
  halftone(x,PHO,70,510,760,520,6.5);x.strokeStyle='rgb(28,24,20)';x.lineWidth=2;x.strokeRect(70,510,760,520);
  x.font='italic 400 22px Bask';x.textAlign='left';x.fillText('La casa de sus suegros, en Scarborough (Toronto).',72,1062);
  [70,330,590].forEach((cx,c)=>fakeText(x,cx,1100,240,6,26,c*31+7,c===0?'TORONTO. —':null));
  const fg=x.createLinearGradient(0,690,0,730);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.5,'rgba(60,40,20,.16)');fg.addColorStop(.55,'rgba(255,250,235,.16)');fg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=fg;x.fillRect(0,690,CPW,40);x.restore()}
const C87_PUSH=[2.85,3.9],C87_DOWN=[4.4,6.2];   // (u de la frase 1) «un hombre se levantó dormido» → titular; «condujo… y atacó» → la foto
function clip87Shot(g,t){buildClip();const u=t-LT(1);tableBG(ins);
  const k0=ez(u,0,2.8),k1=ez(u,C87_PUSH[0],C87_PUSH[1]),k2=ez(u,C87_DOWN[0],C87_DOWN[1]);
  const s=lerp(lerp(lerp(.9,.96,k0),1.42,k1),1.3,k2),fy=lerp(lerp(560,240,k1),800,k2),fx=CPW/2,cy=lerp(lerp(1110,920,k1),1000,k2),rot=lerp(-.035,-.015,k1);
  onTable(ins,CLIP,fx,fy,W/2,cy,s,rot);lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.25,soft:.8});SHOT={kind:'ins',label:'ARCHIVO',sub:'PRENSA · TORONTO, 1987 (RECREACIÓN)'}}

// ---------- 2) el informe del juicio: el registro del sueño y el veredicto (1988) ----------
const [CRT,crt]=OFF(CPW,CPH);let CRT_OK=0;
const EEG={x:60,y:470,w:780,h:400,ch:['Fp1-C3','C3-O1','Fp2-C4','C4-O2','EOG','EMG'],burst:[.56,.74]};   // el tramo marcado (fracción del ancho)
function eegY(c,f){// una señal por canal: ondas lentas y grandes (sueño profundo) y, en el tramo marcado, un despertar brusco a medias
  const b=EEG.burst,inB=f>b[0]&&f<b[1],k=inB?Math.sin((f-b[0])/(b[1]-b[0])*Math.PI):0;let v=0;
  if(c<4){v=Math.sin(f*70+c)*.35+Math.sin(f*31+c*2)*.3+(hash(c*97+Math.floor(f*900))-.5)*.25;v=v*(1-k*.3)+k*(Math.sin(f*420+c)*.45+(hash(c*31+Math.floor(f*1700))-.5)*.9)}
  else if(c===4){v=Math.sin(f*9+1)*.2+(inB?Math.sin(f*60)*.8*k:0)+(hash(Math.floor(f*600))-.5)*.08}
  else{v=(hash(Math.floor(f*2400)+7)-.5)*(.12+k*1.3)}
  return v}
function buildCourt(){if(CRT_OK)return;CRT_OK=1;const x=crt;x.clearRect(0,0,CPW,CPH);x.save();paperClip(x,CPW,CPH,'rgb(232,228,214)',11);
  x.fillStyle='rgb(30,28,26)';x.textAlign='left';x.font='700 22px Inter';x.fillText('TORONTO, 1988',60,70);x.font='500 18px Inter';x.textAlign='right';x.fillText('EXPEDIENTE N.º 87-1124 · PÁG. 3',840,70);x.fillRect(60,84,780,2);
  x.textAlign='left';x.font='700 40px Bask';x.fillText('INFORME MÉDICO',60,148);x.font='italic 400 28px Bask';x.fillText('Estudio del sueño del acusado (polisomnografía)',60,190);
  fakeText(x,60,240,780,7,28,41);
  // el registro
  x.fillStyle='rgb(244,242,232)';x.fillRect(EEG.x,EEG.y,EEG.w,EEG.h);x.strokeStyle='rgba(200,80,70,.25)';x.lineWidth=1;for(let i=0;i<=EEG.w;i+=26){x.beginPath();x.moveTo(EEG.x+i,EEG.y);x.lineTo(EEG.x+i,EEG.y+EEG.h);x.stroke()}
  for(let j=0;j<=EEG.h;j+=26){x.beginPath();x.moveTo(EEG.x,EEG.y+j);x.lineTo(EEG.x+EEG.w,EEG.y+j);x.stroke()}x.strokeStyle='rgb(30,28,26)';x.lineWidth=2;x.strokeRect(EEG.x,EEG.y,EEG.w,EEG.h);
  const n=EEG.ch.length,rh=EEG.h/n,x0=EEG.x+92;x.font='500 16px Inter';EEG.ch.forEach((c,i)=>{const cy=EEG.y+rh*(i+.5);x.fillStyle='rgb(30,28,26)';x.fillText(c,EEG.x+10,cy+6);
    x.strokeStyle='rgb(26,26,40)';x.lineWidth=1.3;x.beginPath();for(let px=0;px<=EEG.w-102;px++){const f=px/(EEG.w-102),y=cy+eegY(i,f)*rh*.42;px?x.lineTo(x0+px,y):x.moveTo(x0+px,y)}x.stroke()});
  x.font='500 15px Inter';x.fillStyle='rgb(30,28,26)';x.textAlign='center';['03:00','03:10','03:20','03:30','03:40'].forEach((s,i)=>x.fillText(s,x0+i*(EEG.w-102)/4,EEG.y+EEG.h+22));
  x.textAlign='left';x.font='italic 400 22px Bask';x.fillText('Fig. 2 — Despertar parcial desde el sueño profundo (fase N3).',60,EEG.y+EEG.h+60);
  fakeText(x,60,EEG.y+EEG.h+110,780,6,28,77);
  x.font='700 24px Inter';x.fillText('VEREDICTO DEL JURADO:',60,1170);x.fillRect(380,1174,300,2);x.restore()}
const CR_CIRC=[1.55,2.25],CR_NOTE=[2.2,2.9],CR_STAMP=4.05;
function courtShot(g,t){buildCourt();const u=t-LT(2);tableBG(ins);
  const bx=EEG.x+92+(EEG.w-102)*(EEG.burst[0]+EEG.burst[1])/2,by=EEG.y+EEG.h/2;
  const k1=ez(u,1.0,2.0),k2=ez(u,3.25,3.95);const s=lerp(lerp(lerp(.86,.9,ez(u,0,1)),1.4,k1),1.12,k2),fx=lerp(lerp(CPW/2,bx-40,k1),CPW/2+20,k2),fy=lerp(lerp(620,by,k1),1060,k2);
  const sh=u>CR_STAMP&&u<CR_STAMP+.25?(1-(u-CR_STAMP)/.25)*14:0,jx=(hash(Math.floor(t*50))-.5)*sh,jy=(hash(Math.floor(t*50)+.5)-.5)*sh;
  const cx=W/2+jx,cy=lerp(1120,1090,k1)+jy,rot=-.02;
  // sobre el papel: el círculo rojo, la nota a mano y el sello (se dibujan en el lienzo del papel cada vez)
  const [TMP,tmp]=CRT_TMP;tmp.clearRect(0,0,CPW,CPH);tmp.drawImage(CRT,0,0);
  const kc=seg01(u,CR_CIRC[0],CR_CIRC[1]);if(kc>0){tmp.save();tmp.strokeStyle='rgba(206,30,30,.9)';tmp.lineWidth=5;tmp.lineCap='round';tmp.beginPath();const rw=(EEG.w-102)*(EEG.burst[1]-EEG.burst[0])*.62,rh=EEG.h*.56;
    for(let i=0;i<=60*kc;i++){const a=-2.2+i/60*Math.PI*2.15,r=1+.04*Math.sin(i*.7);const px=bx+Math.cos(a)*rw*r,py=by+Math.sin(a)*rh*r;i?tmp.lineTo(px,py):tmp.moveTo(px,py)}tmp.stroke();tmp.restore()}
  const kn=seg01(u,CR_NOTE[0],CR_NOTE[1]);if(kn>0){tmp.save();tmp.fillStyle='rgba(206,30,30,.92)';tmp.font='italic 700 46px EBG';tmp.textAlign='left';const s0='sonambulismo';tmp.beginPath();tmp.rect(bx-150,EEG.y-82,tmp.measureText(s0).width*kn,70);tmp.clip();tmp.translate(bx-150,EEG.y-30);tmp.rotate(-.05);tmp.fillText(s0,0,0);tmp.restore()}
  if(u>CR_STAMP){const ks=clamp((u-CR_STAMP)/.12),sc=lerp(1.7,1,ks);tmp.save();tmp.globalAlpha=ks*.88;tmp.translate(560,1150);tmp.rotate(-.14);tmp.scale(sc,sc);tmp.strokeStyle='rgb(196,28,28)';tmp.fillStyle='rgb(196,28,28)';tmp.lineWidth=7;
    tmp.strokeRect(-210,-58,420,116);tmp.lineWidth=2.5;tmp.strokeRect(-198,-46,396,92);tmp.font='700 78px Anton';tmp.textAlign='center';tmp.fillText('ABSUELTO',0,30);
    tmp.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){tmp.fillStyle=`rgba(0,0,0,${.3+hash(i*3.3)*.6})`;tmp.fillRect(-215+hash(i*1.7)*430,-62+hash(i*2.9)*124,2+hash(i*5)*6,1+hash(i*7)*3)}tmp.restore()}
  onTable(ins,TMP,fx,fy,cx,cy,s,rot);lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.2,soft:.8});SHOT={kind:'ins',label:'ARCHIVO',sub:'JUICIO · TORONTO, 1988 (RECREACIÓN)'}}
const CRT_TMP=OFF(CPW,CPH);

// ---------- 3) las polaroids (Madrid, 1999): el piso con flash, mis pies, las huellas ----------
const PLW=620,PLH=740,PLI=560;   // polaroid: ancho, alto, lado de la foto
const POLA={};
function polaPhoto(key){if(POLA[key])return POLA[key];const [C,c]=OFF(W,H);const [P,p]=OFF(PLW,PLH);
  let cam;
  if(key==='A'){cam=aimCam({x:-.15,y:1.55,z:.35},[.05,1.05,3.6],620);FLASH.flashA=[cam.x+.1,cam.y+.25,cam.z];const ks=hState('mp',0);ks.mode='flashA';ks.prints=[];ks.man=null;ks.key='drawer';ks.fd=0;hallFrame(c,ks,cam)}
  else if(key==='B'){const bs=bState('mw',2.2);bs.mode='flashB';const J=skJoints(bs.sleeper,bs.sCfg);const F=[Math.sin(bs.sleeper.yaw),0,Math.cos(bs.sleeper.yaw)];
    const feet=vM(J.legs[0].an,J.legs[1].an,.5),R=[Math.cos(bs.sleeper.yaw),0,-Math.sin(bs.sleeper.yaw)],eye=vC(feet,F,.5,R,.18,[0,1,0],.55);cam=aimCam({x:eye[0],y:eye[1],z:eye[2]},[feet[0]-F[0]*.05,.08,feet[2]-F[2]*.05],620);FLASH.flashB=[eye[0],eye[1]+.1,eye[2]];
    bedFrame(c,bs,cam)}
  else{cam=aimCam({x:.2,y:1.55,z:1.35},[.12,0,2.75],600);FLASH.flashC=[cam.x,cam.y+.2,cam.z];const ks=hState('mp',0);ks.mode='flashC';ks.man=null;ks.key='drawer';hallFrame(c,ks,cam)}
  // el marco blanco, la foto (algo quemada por el flash) y lo escrito a mano
  p.fillStyle='rgb(240,238,230)';p.fillRect(0,0,PLW,PLH);const ox=(PLW-PLI)/2,oy=ox;p.save();p.beginPath();p.rect(ox,oy,PLI,PLI);p.clip();
  p.filter='contrast(1.12) saturate(.8) sepia(.18) brightness(1.06)';p.drawImage(C,W/2-430,H*.5-430,860,860,ox,oy,PLI,PLI);p.filter='none';
  const vg=p.createRadialGradient(PLW/2,oy+PLI/2,PLI*.2,PLW/2,oy+PLI/2,PLI*.75);vg.addColorStop(0,'rgba(255,250,235,.06)');vg.addColorStop(1,'rgba(0,0,0,.45)');p.fillStyle=vg;p.fillRect(ox,oy,PLI,PLI);p.restore();
  p.strokeStyle='rgba(0,0,0,.25)';p.lineWidth=1;p.strokeRect(ox,oy,PLI,PLI);
  p.fillStyle='rgb(30,40,90)';p.font='italic 700 40px EBG';p.textAlign='center';p.save();p.translate(PLW/2,oy+PLI+80);p.rotate(-.025);p.fillText({A:'Madrid, marzo 1999',B:'otra vez. 11-03',C:'¿de dónde?'}[key],0,0);p.restore();
  POLA[key]=P;return P}
const PL_B=3.78,PL_C=5.0;   // (u de la frase 3) «Empecé a despertarme…» y «…los pies llenos de barro»
function polaShot(g,t){const u=t-LT(3);tableBG(ins);
  const A=polaPhoto('A'),B=polaPhoto('B'),C=polaPhoto('C');const sA=lerp(1.1,1.16,ez(u,0,3.6));
  const kB=ez(u,PL_B-.05,PL_B+.45),kC=ez(u,PL_C-.05,PL_C+.45),push=ez(u,PL_C+.5,7.4);
  ins.save();ins.translate(W/2,H/2);ins.scale(lerp(1,1.08,push),lerp(1,1.08,push));ins.translate(-W/2,-H/2);
  onTable(ins,A,PLW/2,PLH/2,lerp(W/2,W*.42,kB),lerp(H*.47,H*.36,kB),sA*lerp(1,.86,kB),lerp(-.04,-.12,kB));
  if(kB>0)onTable(ins,B,PLW/2,PLH/2,lerp(W*1.5,W*.56,kB),lerp(H*.62,H*.56,kB),1.02*lerp(1,.94,kC),lerp(.35,.07,kB));
  if(kC>0)onTable(ins,C,PLW/2,PLH/2,lerp(-W*.5,W*.45,kC),lerp(H*.9,H*.7,kC),1.0,lerp(-.4,-.05,kC));
  ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.6,sep:.12,soft:.7});SHOT={kind:'ins',label:'FOTOS',sub:'MADRID · 1999'}}
// ================== PLANOS ==================
const mixAt=(list,u)=>{// [[u0,valor],...] con transiciones suaves entre valores (números o puntos)
  if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
// el dormitorio a las 04:40 (gancho y líneas 12-13): misma grabación, distintos zooms
function n3bShot(g,t,u,mode){const bs0=bState('n3b',u);const JS=skJoints(bs0.sleeper,MANC),JO=bs0.other?skJoints(bs0.other,MANM):null;const hS=JS.head,hO=JO?JO.head:[.85,1.6,3.5],mid=[.3,1.0,2.5];
  let zoom,at;
  if(mode==='hook'){zoom=mixAt([[0,1.25],[2.6,1.3],[2.95,2.5],[3.85,2.5],[4.2,2.0],[5.6,2.0],[6.2,2.3]],u);
    at=mixAt([[0,mid],[2.6,mid],[2.95,hS],[3.85,hS],[4.2,hO],[5.6,hO],[6.2,vM(hS,hO,.5)]],u)}
  else{zoom=mixAt([[0,1],[2.1,1.1],[2.5,2.2],[4.7,2.2],[5.0,2.0],[5.9,2.0],[6.4,2.5],[6.85,2.5],[7.15,3.1]],u);
    at=mixAt([[0,mid],[2.1,mid],[2.5,hO],[4.7,hO],[5.9,hO],[6.4,vM(hS,hO,.5)],[6.85,vM(hS,hO,.5)],[7.15,hO]],u)}
  cam2Shot(g,t,'n3b',u,{zoom,at})}
const SC={
  hook:(g,t)=>{const u=t-LT(0);if(u<HK_J){n3bShot(g,t,u,'hook');return}const u2=u-HK_J+HK_TO;if(u2>=B3_CUT){lostSignal(g,t,2);return}n3bShot(g,t,u2,'tape')},
  news:(g,t)=>clip87Shot(g,t),
  court:(g,t)=>courtShot(g,t),
  photos:(g,t)=>polaShot(g,t),
  cams:(g,t)=>{if(t<T_SET1){cam2Shot(g,t,'set2',t-LT(4),{zoom:lerp(1.1,1.35,ez(t,LT(4),T_SET1)),at:[.7,1.4,1.3]});return}
    if(t<T_N1){cam1Shot(g,t,'set1',t-T_SET1,{zoom:1.25,at:[.05,1.3,1.7]});return}
    cam2Shot(g,t,'n1',t-T_N1,{zoom:lerp(1,1.7,ez(t,WT(4,4.6),WT(4,5.7))),at:'sleeper'})},
  out:(g,t)=>{if(t<T_N1H){cam2Shot(g,t,'n1',t-T_N1,{zoom:lerp(1.7,3.0,ez(t,LT(5)-.1,LT(5)+.45)),at:'sleeper'});return}
    const u=t-T_N1H;cam1Shot(g,t,'n1h',u,{zoom:mixAt([[0,2.1],[.9,2.1],[2.0,1.4]],u),at:[.12,1.1,3.35]})},
  back:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'n1b',u,{zoom:mixAt([[0,1.9],[1.3,1.9],[1.6,2.6],[2.75,2.6],[3.05,2.4],[3.95,2.4],[4.6,1.4]],u),at:u<1.45?[.05,1.0,3.6]:u<2.9?'feet':'head'})},
  lock:(g,t)=>{const u=t-LT(7);cam1Shot(g,t,'lock',u,{zoom:mixAt([[0,2.0],[3.1,2.0],[3.45,2.7],[4.6,2.7],[5.2,2.1]],u),at:mixAt([[0,[.22,1.15,3.3]],[1.3,[.25,.95,3.05]],[2.8,[.25,.95,3.05]],[3.3,[.32,1.0,3.62]],[4.6,[.32,1.0,3.62]],[5.2,[.2,1.1,3.4]]],u)})},
  door:(g,t)=>{const u=t-LT(8);cam1Shot(g,t,'n2',u,{zoom:mixAt([[0,1.2],[1.5,1.6],[1.9,2.3],[2.7,2.3],[3.2,2.0]],u),at:mixAt([[0,[.1,1.1,2.6]],[1.6,[.18,1.2,3.4]]],u)})},
  slept:(g,t)=>{const u=t-LT(9);cam2Shot(g,t,'n3s',u,{zoom:lerp(1,1.6,ez(t,LT(9)+.4,LT(9)+1.4)),at:'sleeper'})},
  bell:(g,t)=>{const u=t-LT(10);cam1Shot(g,t,'n3h',u,{zoom:mixAt([[0,1.0],[1.2,1.5],[1.45,2.8],[2.55,2.8],[2.75,3.4],[4.15,3.4],[4.45,1.8]],u),
    at:mixAt([[0,[.05,1.0,3.5]],[1.2,[.05,1.0,3.5]],[1.45,[.33,.98,3.62]],[2.55,[.33,.98,3.62]],[2.75,[.38,1.2,3.64]],[4.15,[.38,1.2,3.64]],[4.45,[.05,1.0,3.6]]],u)})},
  enter:(g,t)=>{if(t<T_MD){const u=t-LT(10);cam1Shot(g,t,'n3h',u,{zoom:mixAt([[5.36,1.8],[6.1,2.2],[6.5,2.5],[7.3,2.5]],u),at:u<6.4?'head':'feet'});return}
    const u=t-T_MD;cam1Shot(g,t,'md',u,{zoom:mixAt([[0,2.0],[.6,2.4],[1.2,2.7]],u),at:mixAt([[0,[.25,.85,2.9]],[.9,[.25,1.25,2.9]]],u)})},
  watch:(g,t)=>n3bShot(g,t,U3B(t),'tape'),
  lean:(g,t)=>{const u=U3B(t);if(u<B3_CUT){n3bShot(g,t,u,'tape');return}lostSignal(g,t,2)},
  morning:(g,t)=>{const u=t-LT(14);cam2Shot(g,t,'mw',u,{zoom:u<W_JUMP?mixAt([[0,1.3],[1.2,1.5]],u):mixAt([[W_JUMP,1.45],[2.2,1.6],[3.8,1.95]],u),at:u<W_JUMP?'sleeper':'body'})},
  end:(g,t)=>{if(t<T_MF){const u=t-LT(15);cam1Shot(g,t,'mp',u,{zoom:mixAt([[0,2.3],[.5,2.3],[1.9,1.35]],u),at:mixAt([[0,[.1,0,3.15]],[.5,[.12,0,3.0]],[1.9,[.25,.45,2.3]]],u)});return}
    const u=t-T_MF;if(u>=F_STATIC){lostSignal(g,t,2);return}
    cam2Shot(g,t,'mf',u,{zoom:mixAt([[0,1.7],[1.0,1.75],[1.4,1.0],[1.6,1.0],[2.1,1.3],[2.85,1.55]],u),at:mixAt([[0,[-.25,.95,1.0]],[1.0,[-.25,.95,1.0]],[1.4,[-.25,.8,2.3]],[1.6,[-.25,.8,2.3]],[2.1,[.3,.95,2.8]],[2.85,[.55,1.05,3.1]]],u)})}};
window.COVER_AT=LT(12)+7.22;
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,14,15].map(LT),LT(0)+HK_J,LT(0)+HK_J-HK_TO+B3_CUT,T_SET1,T_N1,T_N1H,T_MD,LT(12)+B3_CUT,LT(14)+W_JUMP,T_MF,T_MF+F_STATIC];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=WT(15,1.9);

// portada: oscurece alrededor y deja la cara (y los ojos) más clara
COVER=function(g){const [a,b]=window.COVER_TEXT;const rg=g.createRadialGradient(524,956,90,524,956,520);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=rg;g.fillRect(0,0,W,H);
  big(g,a,560,a.length>8?190:240,1);big(g,b,800,b.length>9?190:240,1)};
// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p);
// pisadas: salen de los mismos apoyos que dejan las huellas (d = distancia andada cuando el pie se planta)
function walkSnd(key,path,step,uOf,t0,o,panf,tmin=-1,tmax=1e9){printsOf('snd_'+key,path,step).forEach(f=>{if(f.d<.04)return;const t=t0+uOf(f.d);if(t<tmin||t>tmax)return;snd(t,'z_step',Object.assign({pan:panf([f.x,0,f.z])},o))})}
// un paso de stepMove: un pie a mitad del tramo y el otro al final
const stepPair=(t0,a,b,o,pn)=>{snd(t0+(a+b)/2,'z_step',Object.assign({pan:pn},o));snd(t0+b,'z_step',Object.assign({pan:pn},o))};
const HK_STAT=LT(0)+HK_J-HK_TO+B3_CUT,T_B3CUT=LT(12)+B3_CUT,T_FS=T_MF+F_STATIC;
// ---------- ambientes por plano ----------
[[0,HK_STAT,'b12night'],[LT(1),LE(3),'arch12'],[LT(4),T_SET1,'b12lit'],[T_SET1,T_N1,'h12lit'],[T_N1,T_N1H,'b12night'],[T_N1H,LE(6),'h12night'],
 [LT(7),LE(7),'h12lit'],[LT(8),LE(8),'h12night'],[LT(9),LE(9),'b12night'],[LT(10),T_MD,'h12night'],[T_MD,LT(12),'h12day'],[LT(12),T_B3CUT,'b12night'],
 [LT(14),LE(14),'b12day'],[LT(15),T_MF,'h12day'],[T_MF,T_FS,'b12day']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// sin señal: el corte de la cinta y la nieve
[[HK_STAT,LE(0)],[T_B3CUT,LE(13)],[T_FS,DUR]].forEach(([a,b])=>{snd(a,'z_tapecut');snd(a,'z_static',{end:b});snd(a,'hit2')});
// ---------- el dormitorio, 04:40 (sale en el gancho y entero en las líneas 12-13) ----------
const DOOR2=pan2([.85,1,3.4]),BED2=pan2([-.6,.5,1.8]);
function n3bSnd(t0,u0,u1){const S=(u,ty,o)=>{if(u>=u0&&u<u1)snd(t0+u,ty,o)};
  S(.04,'z_handle',{pan:DOOR2,gain:.7});S(B3_OPEN[0],'z_door',{end:t0+B3_OPEN[1]+.15,pan:DOOR2,gain:.8});
  const st={surf:'wood',mud:1,v:.42};
  walkSnd('b3a',P3B,.5,d=>B3_WALK[0]+d/P3B.L*(B3_WALK[1]-B3_WALK[0]),t0,st,pan2,t0+u0,t0+u1);
  S(2.32,'z_step',Object.assign({},st,{v:.25,pan:pan2([.62,0,2.62])}));S(2.55,'z_step',Object.assign({},st,{v:.25,pan:pan2([.62,0,2.62])}));
  walkSnd('b3l',P3L,.5,d=>B3_GO+d/P3L.L*(B3_LEAN[0]-B3_GO),t0,st,pan2,t0+u0,t0+u1);
  S(B3_LEAN[0]+.12,'z_step',Object.assign({},st,{v:.22,pan:pan2([-.72,0,2.62])}));
  S(6.3,'z_bed',{end:t0+6.75,thump:.35,gain:.8,pan:BED2});S(6.35,'z_sheet',{end:t0+6.8,pan:BED2});
  S(B3_LOOK[0]+.02,'z_sting',{gain:1});S(B3_LOOK[0]+.05,'hit')}
snd(LT(0),'z_breath',{end:LT(0)+HK_J,pan:BED2,gain:.9});n3bSnd(LT(0),0,HK_J);
snd(LT(0)+HK_J-.02,'glitch');n3bSnd(LT(0)+HK_J-HK_TO,HK_TO,B3_CUT);
snd(LT(12),'z_breath',{end:T_B3CUT,pan:BED2,gain:.9});n3bSnd(LT(12),0,B3_CUT);
// ---------- archivo: el recorte, el informe, las polaroids ----------
snd(LT(1)+.05,'paper',{cut:LE(1)});snd(WT(1,C87_PUSH[0]),'sub',{end:WT(1,C87_PUSH[1]),cut:LE(1)});snd(WT(1,6.75),'hit2');
snd(LT(2)+.05,'paper',{cut:LE(2)});snd(WT(2,CR_CIRC[0]),'z_marker',{end:WT(2,CR_CIRC[1]),pan:.15});snd(WT(2,CR_NOTE[0]),'z_marker',{end:WT(2,CR_NOTE[1]),pan:-.1,gain:.8});
snd(WT(2,CR_STAMP)-.25,'sub',{end:WT(2,CR_STAMP),cut:WT(2,CR_STAMP)+.02});snd(WT(2,CR_STAMP),'z_stamp');snd(WT(2,CR_STAMP),'hit');
snd(WT(3,PL_B+.32),'z_photo',{pan:.35});snd(WT(3,PL_C+.32),'z_photo',{pan:-.3});snd(WT(3,PL_C+.34),'hit2');
// ---------- las cámaras: la tarde que las pone, la primera noche ----------
snd(LT(4)+1.7,'z_step',{surf:'wood',v:.3,pan:pan2([.72,0,1.2])});snd(LT(4)+1.98,'z_step',{surf:'wood',v:.3,pan:pan2([.72,0,1.2])});
snd(T_SET1+.92,'z_step',{surf:'terr',v:.3,pan:pan1([.05,0,1.6])});snd(T_SET1+1.2,'z_step',{surf:'terr',v:.3,pan:pan1([.05,0,1.6])});
snd(T_N1,'z_breath',{end:T_N1+N1_UP,pan:BED2,gain:1.1});
snd(T_N1+N1_UP,'z_bed',{end:T_N1+N1_UP+.55,thump:.9,pan:BED2});snd(T_N1+N1_UP,'z_sheet',{end:T_N1+N1_UP+.7,pan:BED2,gain:1.3});snd(T_N1+N1_UP+.02,'hit');
snd(LT(5)-.1,'sub',{end:LT(5)+.45,cut:LT(5)+.5});snd(LT(5)+.45,'hit2');
// sale: picaporte, la puerta de casa, dos pasos atrás, y se va escaleras abajo
{const t0=T_N1H,FD=pan1([0,1,3.6]);snd(t0+.3,'z_handle',{pan:FD});snd(t0+H1_OPEN,'z_door',{end:t0+1.4,heavy:1,pan:FD});snd(t0+1.37,'z_handle',{up:1,pan:FD,gain:.6});
  stepPair(t0,.65,1.25,{surf:'terr',v:.32},pan1([.4,0,3.0]));
  const P=mkPath([[.45,2.95],[.3,3.4],[.12,4.1],[0,4.7]]);walkSnd('n1out',P,.55,d=>1.5+d/.85,t0,{surf:'terr',v:.26},pan1,t0,LT(6)-.05)}
// vuelve: descalzo y con barro, hasta el dormitorio
walkSnd('in1',PIN1,.55,d=>B1_IN+d/.86,LT(6),{surf:'terr',mud:1,v:.45},pan1,LT(6),LE(6)-.05);snd(WT(6,1.52),'hit2');
// ---------- la noche de la llave: cierra, guarda la llave, ata la campanilla ----------
{const t0=LT(7),FD=pan1([0,1.2,3.6]),TB=pan1([.5,.7,2.5]);
  snd(t0+.3,'z_keyin',{pan:FD,gain:.6});LK_TURN.forEach(u=>snd(t0+u,'z_keyturn',{pan:FD}));snd(t0+1.12,'z_keyout',{pan:FD});
  const st={surf:'terr',v:.3};stepPair(t0,1.3,1.55,st,pan1([.13,0,2.9]));stepPair(t0,1.55,1.8,st,pan1([.08,0,2.55]));
  snd(t0+LK_DRAW[0],'z_drawer',{end:t0+LK_DRAW[1],pan:TB});snd(t0+LK_DRAW[2]-.02,'z_keys',{pan:TB});snd(t0+LK_DRAW[3],'z_drawer',{end:t0+LK_DRAW[4],close:1,pan:TB});
  snd(t0+2.72,'z_bell',{amp:.16,pan:TB});
  stepPair(t0,2.85,3.07,st,pan1([.12,0,2.9]));stepPair(t0,3.07,3.3,st,pan1([.17,0,3.3]));[2.96,3.07,3.19,3.3].forEach(u=>snd(t0+u+.01,'z_bell',{amp:.07,n:1,pan:FD}));
  snd(t0+LK_BELL[0],'z_string',{end:t0+LK_BELL[1],pan:FD});snd(t0+LK_BELL[1]+.05,'z_bell',{amp:.32,pan:FD});
  stepPair(t0,4.65,5.1,st,pan1([.15,0,3.2]))}
// ---------- la segunda noche: va hasta la puerta, la sacude; cámara rápida ----------
{const t0=LT(8),FD=pan1([0,1.2,3.6]),L=PN2.L;
  walkSnd('pn2',PN2,.55,d=>N2_AT-(L-d)/.9,t0,{surf:'terr',v:.28},pan1,t0,t0+N2_AT+.05);
  snd(t0+N2_AT+.1,'z_handle',{pan:FD});N2_RATTLE.forEach(u=>{snd(t0+u,'z_rattle',{pan:FD});snd(t0+u+.01,'z_bell',{amp:.38,pan:FD});snd(t0+u+.22,'z_bell',{amp:.15,n:1,pan:FD})});
  snd(WT(8,1.9),'hit2');snd(t0+N2_LAPSE,'z_lapse',{end:LE(8)});
  for(let k=0;k<5;k++){const u=N2_LAPSE+.35+k*(LE(8)-LT(8)-N2_LAPSE-.6)/5;snd(t0+u,'z_bell',{amp:.12,n:2,dur:.05,fsh:1.25,pan:FD,gain:.6})}}
// ---------- la tercera noche: duerme (cámara rápida hasta las 04:39) ----------
snd(LT(9),'z_breath',{end:LT(9)+S3_LAPSE,pan:BED2,gain:1.1});snd(LT(9)+S3_LAPSE,'z_lapse',{end:LE(9)});
for(let u=S3_LAPSE+.1;u<LE(9)-LT(9)-.1;u+=.5)snd(LT(9)+u,'z_sheet',{end:LT(9)+u+.12,pan:BED2,gain:.8});
// ---------- 04:40: la campanilla, la llave desde fuera, la puerta, entra ----------
{const t0=LT(10),FD=pan1([0,1.2,3.6]);
  snd(t0+H3_RING,'z_handle',{pan:FD,gain:.55});snd(t0+H3_RING+.01,'z_bell',{amp:.5,pan:FD});snd(t0+H3_RING+.03,'hit2');
  snd(t0+1.9,'z_handle',{up:1,pan:FD,gain:.5});snd(t0+1.92,'z_bell',{amp:.22,pan:FD});
  snd(t0+2.5,'z_keyin',{pan:FD,gain:.55});H3_KEY.forEach(u=>snd(t0+u,'z_keyturn',{pan:FD,gain:1.1}));
  snd(t0+3.6,'sub',{end:t0+H3_OPEN[0],cut:t0+H3_OPEN[0]+.05});
  snd(t0+H3_HANDLE,'z_handle',{pan:FD});snd(t0+H3_HANDLE+.01,'z_bell',{amp:.35,pan:FD});
  snd(t0+H3_OPEN[0],'z_door',{end:t0+H3_OPEN[1],heavy:1,pan:FD});snd(t0+H3_OPEN[0]+.05,'z_bell',{amp:.55,pan:FD});snd(t0+4.95,'z_bell',{amp:.25,pan:FD});snd(t0+H3_OPEN[0]+.3,'hit');
  walkSnd('in3',PIN3,.55,d=>5.85+d/.8,t0,{surf:'terr',mud:1,v:.48},pan1,t0,T_MD-.03)}
// la mañana: el cajón, y la llave sigue ahí
{const t0=T_MD,TB=pan1([.5,.7,2.5]);snd(t0+.1,'z_drawer',{end:t0+.4,pan:TB});snd(t0+.62,'z_keys',{pick:1,pan:TB});snd(t0+.64,'hit2')}
// ---------- la mañana en el dormitorio: se despierta, salto, los pies ----------
{const t0=LT(14);snd(t0,'z_breath',{end:t0+W_UP[0],pan:BED2});snd(t0+W_UP[0],'z_gasp',{pan:BED2});snd(t0+W_UP[0]+.05,'z_bed',{end:t0+W_UP[1],thump:.5,pan:BED2});snd(t0+W_UP[0],'z_sheet',{end:t0+W_UP[1],pan:BED2,gain:1.4});
  snd(WT(14,1.87),'hit2');snd(t0+2.6,'z_sheet',{end:t0+2.9,pan:BED2,gain:.6})}
// ---------- el final: la campanilla en el recibidor, el picaporte, la puerta, alguien ----------
{const t0=T_MF;snd(t0+F_BELL,'z_bell',{amp:.75,far:1,pan:DOOR2,gain:1.2});snd(t0+F_BELL+.25,'z_door',{end:t0+F_BELL+1.0,heavy:1,pan:DOOR2,gain:.35});
  snd(t0+F_LOOK[0],'z_sheet',{end:t0+F_LOOK[1],pan:BED2,gain:.9});snd(t0+F_HANDLE[0]+.05,'z_handle',{pan:DOOR2,gain:1.1});
  snd(t0+F_CRACK[0],'z_door',{end:t0+F_CRACK[1]+.1,pan:DOOR2,gain:1.1});snd(t0+2.3,'z_sting',{gain:1.1});snd(t0+2.3,'hit');snd(t0+2.32,'z_gasp',{pan:BED2,gain:1.2});snd(t0+2.3,'z_bed',{end:t0+2.55,thump:.3,pan:BED2,gain:.7})}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
