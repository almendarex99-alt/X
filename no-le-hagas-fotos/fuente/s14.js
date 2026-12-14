// S14 · "NO LE HAGAS FOTOS" · Nº 1/100 — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche)
// en un museo de Asturias, noviembre de 1997: CAM 1 en la sala (la vitrina del muñeco) y CAM 2 en la garita del vigilante (el monitor de la CAM 1).
// Hecho real de partida: Robert, el muñeco de Key West (Florida, h. 1904): a los visitantes se les pide que le pidan permiso antes de
// hacerle una foto, y la pared de al lado está llena de cartas pidiéndole perdón. El resto es ficción (el muñeco del vídeo es otro, inventado).
// Consecuencias: desde la primera noche la cabeza se queda girada hacia la cámara; la carta pasa de encima de la vitrina a sus manos y se
// queda ahí; la cámara 1 acaba en el suelo y la sustituyen; el muñeco se queda mirando al suelo hasta que, al final, levanta la cabeza.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['NO LE HAGAS','*FOTOS*'];window.COVER_TAG='Nº 1/100';window.COVER_Y=[1090,1300];window.COVER_TAG_Y=170;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
  set1:{date:'17-11-1997',s0:hms(21,40,12),mode:'lit',cam:1},   set2:{date:'17-11-1997',s0:hms(21,41,3),mode:'lamp',cam:2},
  flash:{date:'17-11-1997',s0:hms(10,46,30),mode:'day',cam:1},  turn:{date:'18-11-1997',s0:hms(3,10,0)-.4,mode:'ir',cam:1},
  wrist:{date:'21-11-1997',s0:hms(9,12,48),mode:'day',cam:2},   letter:{date:'21-11-1997',s0:hms(21,52,6),mode:'lit',cam:1},
  inside:{date:'22-11-1997',s0:hms(3,10,0)-.3,mode:'ir',cam:1}, gar3:{date:'23-11-1997',s0:hms(3,10,0)+2.2,mode:'lamp',cam:2},
  n3:{date:'23-11-1997',s0:hms(3,10,0)+2.2,mode:'ir',cam:1},    morn:{date:'23-11-1997',s0:hms(10,27,40),mode:'day',cam:1},
  last:{date:'24-11-1997',s0:hms(3,10,0)-6.0,mode:'ir',cam:1},
  monW:{date:'21-11-1997',s0:hms(9,12,48),mode:'day',cam:1}};
// ---- la noche del final (n3, u = segundos de grabación; la misma u en la CAM 1 y en el monitor de la garita) ----
const N3_STAND=[1.9,3.1],N3_HAND=[4.15,4.55],N3_LOCK=4.75,N3_DOOR=[4.95,5.85],N3_STEP=[6.0,6.55],N3_WALK=[6.65,9.35];
const N3_TUG=[9.7,10.25],N3_FALL=[10.6,11.12],N3_APP=[11.7,12.7],N3_BEND=[12.95,14.1],N3_STATIC=16.75;
const OFF0=-.3;                       // gancho: u = t - LT(0) + OFF0 (se levanta mientras dice «quieto»; abre la vitrina en «abriendo»)
const OFF11=0,OFF12=4.95,OFF13=9.65;  // líneas 11, 12 y 13 (la grabación salta entre ellas, el reloj del grabador lo enseña)
const U11=t=>t-LT(11)+OFF11,U12=t=>t-LT(12)+OFF12,U13=t=>t-LT(13)+OFF13;
// ---- otros planos ----
const T_SET2=WT(4,1.46);                                       // «Yo la veía desde la garita»
const FL_AT=[1.95,3.55,4.5];                                   // los tres flashes del director (u de la línea 5)
const TURN=[1.6,3.25];                                         // la primera noche gira la cabeza (u de la línea 6)
const LET_PLACE=[2.1,2.9],LET_BACK=[3.2,4.4];                  // deja la carta encima (u de la línea 9)
const IN_JUMP=.95;                                             // la carta salta dentro (u de la línea 10)
const END_LIFT=[5.85,7.2],END_STATIC=8.05,TITLE_AT=8.45;       // al final levanta la cabeza; estática; la cartela (u de la línea 15)
const HOOK_END=LE(0);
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
// ================== LAS PERSONAS ==================
// el vigilante (yo): camisa azul marino de uniforme, pantalón oscuro, cinturón con radio y llaves
const GUARDC={s:1,skin:[176,142,120],top:[64,72,92],pants:[46,48,56],shoe:[28,26,26],hair:'#231a14',sleeve:'long',kind:'guard',hairF:.04,hairU:.06,hairR:.98};
// el director: traje gris oscuro, pelo canoso, gafas
const DIRC={s:1,skin:[184,150,130],top:[84,82,80],pants:[78,76,74],shoe:[30,26,24],hair:'#8c8882',sleeve:'long',kind:'casual',glasses:1,hairF:.03,hairU:.05,hairR:.97};
const MANC=GUARDC;     // walkP() balancea los brazos con estas medidas
// cabeza que mira a un punto (giro y cabeceo relativos al pecho)
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
// la cámara de fotos del director (réflex negra con el flash encima): se dibuja delante de la cara
function slrItem(Q,J,lit,flash=0){const hf=J.hf,c=vC(J.head,hf.F,.15,hf.U,-.02);const R=hf.R,U=hf.U,F=hf.F;
  const box=(cx,w,h,d,col,bias)=>{const P=(a,b,e)=>vC(cx,R,a*w/2,U,b*h/2,F,e*d/2);
    [[[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]].forEach((f,i)=>
      quadW(Q,f.map(v=>P(...v)),col.map(x=>x*[1.1,.8,.9,.7,.7][i]),{bias}))};
  box(c,.14,.09,.06,[34,34,36],.6);box(vC(c,F,.06),.06,.06,.07,[26,26,28],.62);box(vC(c,U,.075,F,-.005),.07,.05,.05,[40,40,42],.61);
  if(flash>0){const fp=vC(c,U,.075,F,.03);Q.push({p:[fp,vA(fp,[.01,0,0]),vA(fp,[0,.01,0])],c:[0,0,0],a:0,bias:.7,f:(g,K)=>{const q=K.P(...fp);if(q){glowAt(g,q[0],q[1],K.F*1.2/q[2],[255,255,255],.9*flash);glowAt(g,q[0],q[1],K.F*.15/q[2],[255,255,255],1*flash)}}})}
  return c}
// las escayolas del director: de los nudillos al codo, blancas, con los brazos doblados delante del pecho
function castsItem(Q,J,lit){Q.push({p:[J.chest,vA(J.chest,[.01,0,0]),vA(J.chest,[0,.01,0])],c:[0,0,0],a:0,bias:.4,f:(g,K)=>{J.arms.forEach(a=>{const p0=K.P(...vM(a.el,a.wr,.3)),p1=K.P(...vC(a.ht,vN(vS(a.ht,a.wr)),-.04));if(!p0||!p1)return;const s=K.F/p0[2];
    capS(g,p0,p1,Math.max(1,.042*s),Math.max(1,.036*s),[206,202,192],clamp(lit(a.wr),.05,.85));
    // el cabestrillo (tela clara del cuello a la muñeca)
    const n=null;if(n){g.strokeStyle=rgbma([200,198,190],clamp(lit(J.nb),.05,1.2),.85);g.lineWidth=Math.max(1,s*.03);g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(p1[0],p1[1]);g.stroke()}})}})}
// ================== LA SALA Y EL MUÑECO: medidas ==================
// x a la derecha, z hacia el fondo, y arriba. CAM 1 arriba, en la esquina de delante a la izquierda; mira a la vitrina del fondo.
const SX0=-1.9,SX1=1.9,SZ0=0,SZ1=3.6,SHH=2.9;
const CAM1B={x:-1.5,y:2.5,z:.15};
const CAM1=aimCam(CAM1B,[.3,.86,3.0],1050);
// la vitrina de pie, contra la pared del fondo: zócalo de madera, caja de cristal, remate; la puerta (frente) gira sobre el lado derecho
const VIT={x0:-.1,x1:.7,z0:2.95,z1:3.5,base:.3,top:1.62,cap:1.72};
const VDOOR_OPEN=1.62;                                   // ángulo de la puerta abierta (rad)
const VLOCK=[VIT.x0+.05,.98,VIT.z0-.012];                // la cerradura (lado izquierdo de la puerta)
// la sillita del muñeco dentro de la vitrina (mira hacia la sala)
const DCH={x:.3,z:3.27,yaw:Math.PI,seat:.2,w:.26,d:.24};
// el cordón de terciopelo: dos postes delante de la vitrina
const POSTS=[[-.78,2.0],[1.15,2.0]],ROPE_H=.86;
// el banco del centro de la sala
const BENCH={x0:.05,x1:1.25,z0:1.0,z1:1.34,h:.45};
// ================== EL MUÑECO ==================
// Inventado: 80 cm, cabeza de porcelana grande con el pelo pintado y ojos de cristal oscuros, una grieta en la mejilla izquierda;
// chaqueta de terciopelo oscuro con un cuello redondo blanco de encaje, pantalón corto, calcetines blancos y botines negros.
const DOLL={coat:[58,54,64],collar:[238,234,224],pants:[50,46,54],sock:[226,222,210],shoe:[26,24,24],skin:[238,228,218],hair:[74,56,42],cuff:[230,226,214]};
const DOLLC={s:.4};    // escala para gait() (pasos cortos)
const DHR=.083;        // radio de la cabeza
function dollJ(p){const fr=p.frame||skFrame(p.yaw||0,p.pitch||0,p.roll||0),{R,U,F}=fr,pel=[p.x,p.py,p.z];const up=frRot(fr,p.tw||0,p.hunch||0,0);
  const chest=vC(pel,U,.11),shC=vC(chest,up.U,.105),nb=vC(shC,up.U,.018);
  const shL=vC(shC,up.R,-.083,up.U,-.012),shR=vC(shC,up.R,.083,up.U,-.012);
  const hf=frRot(up,p.hy||0,p.hp||0,p.hr||0),nt=vC(nb,up.U,.03),head=vC(nt,hf.U,.068,hf.F,.01);
  const hipL=vC(pel,R,-.05,U,-.03),hipR=vC(pel,R,.05,U,-.03);
  const arms=[0,1].map(j=>{const sd=j?1:-1,sh=j?shR:shL,tg=(p.hands&&p.hands[j])||vC(sh,up.U,-.2,up.F,.03,up.R,sd*.025);
    const pole=(p.elb&&p.elb[j])||vC([0,0,0],up.F,-.8,up.R,sd*.45,up.U,-.15);const r=ik3(sh,tg,.11,.1,pole);
    const hd=(p.hdir&&p.hdir[j])?vN(p.hdir[j]):vN(vS(r.e,r.j));return {sh,el:r.j,wr:r.e,ht:vC(r.e,hd,.048)}});
  const legs=[0,1].map(j=>{const sd=j?1:-1,hp=j?hipR:hipL;const tg=(p.feet&&p.feet[j])||[hp[0]+R[0]*sd*.01,.03,hp[2]+R[2]*sd*.01];
    const pole=(p.knee&&p.knee[j])||vC([0,0,0],F,1,R,sd*.1);const r=ik3(hp,tg,.17,.165,pole);
    const fwd=vN([F[0],0,F[2]].every(v=>Math.abs(v)<1e-4)?[0,0,1]:[F[0],0,F[2]]);const td=(p.toe&&p.toe[j])?vN(p.toe[j]):fwd;
    return {hp,kn:r.j,an:r.e,toe:vC(r.e,td,.07,[0,1,0],(p.toe&&p.toe[j])?0:-.012)}});
  return {pel,chest,shC,nb,nt,head,hipL,hipR,arms,legs,fr,up,hf,s:1,letter:p.letter||null}}
// la cabeza mira a un punto (giro y cabeceo relativos al pecho)
function dollLook(p,P,k=1){const J=dollJ(Object.assign({},p,{hy:0,hp:0})),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.5,1.5),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.9,1.0),k);return p}
// ---------- posturas ----------
const DCHT=(a,y,f)=>{const s=Math.sin(DCH.yaw),c=Math.cos(DCH.yaw);return [DCH.x+c*a+s*f,VIT.base+y,DCH.z-s*a+c*f]};   // a = a su derecha... (lateral), f = hacia delante
// sentado en la sillita: piernas colgando, manos en el regazo, la cabeza un poco agachada (o.hy/o.hp para girarla)
function dollSit(o={}){const fr=skFrame(DCH.yaw,-.12,0);const pel=DCHT(0,DCH.seat+.045,-.02);
  const p={x:pel[0],z:pel[2],py:pel[1],yaw:DCH.yaw,pitch:-.12,hunch:.06,hy:o.hy??0,hp:o.hp??.42,hr:o.hr??0,
    feet:[DCHT(-.045,.035,.24),DCHT(.045,.035,.235)],knee:[vC([0,0,0],fr.F,1,[0,1,0],.4),vC([0,0,0],fr.F,1,[0,1,0],.4)],toe:[vC([0,0,0],fr.F,1,[0,1,0],-.6),vC([0,0,0],fr.F,1,[0,1,0],-.6)]};
  p.hands=[DCHT(-.035,DCH.seat+.07,.13),DCHT(.035,DCH.seat+.07,.125)];p.elb=[vC([0,0,0],fr.R,-.8,fr.F,-.2),vC([0,0,0],fr.R,.8,fr.F,-.2)];
  p.hdir=[vN(vC([0,0,0],fr.F,.5,fr.R,1)),vN(vC([0,0,0],fr.F,.5,fr.R,-1))];
  if(o.letter){p.hands=[DCHT(-.06,DCH.seat+.1,.15),DCHT(.06,DCH.seat+.1,.15)];p.hdir=[vN(vC([0,0,0],fr.F,.3,fr.R,1,[0,1,0],.4)),vN(vC([0,0,0],fr.F,.3,fr.R,-1,[0,1,0],.4))];p.letter=1}
  return p}
// de pie (sobre el suelo de la vitrina o de la sala)
function dollStand(x,z,yaw,fy=0,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F;return Object.assign({x,z,yaw,py:.385+fy,pitch:.02,feet:[[x-R[0]*.045,.03+fy,z-R[2]*.045],[x+R[0]*.045,.03+fy,z+R[2]*.045]]},o)}
const dollRest=(J,j)=>vC(J.arms[j].sh,J.up.U,-.2,J.up.F,.03,J.up.R,(j?1:-1)*.03);
// los pasos (para el sonido): dónde apoya cada pie
function dollPrints(key,path,step){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.006){const G=gait(path,d,DOLLC,{step});G.feet.forEach((f,j)=>{if(f[1]>.0302)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.06)return;last[j]=q;out.push({x:q[0],z:q[1],j,d})})}
  PRC[key]=out;return out}
const PRC={};
// ---------- dibujo ----------
// el cuerpo: cápsulas sombreadas, de atrás hacia delante; el cuello de encaje es un disco; la cabeza, una esfera con la cara pintada
function dollDraw(g,K,J,o={}){const lit=o.lit||(()=>1),parts=[],C=DOLL;CAPK=.35;
  const add=(a,b,ra,rb,col,nm,post)=>parts.push({a,b,ra,rb,col,nm,post});
  J.legs.forEach((l,j)=>{const m=vM(l.hp,l.kn,.86);add(l.hp,m,.045,.04,C.pants,'th');add(m,l.kn,.03,.028,C.sock,'kn');add(l.kn,l.an,.028,.022,C.sock,'sh');add(l.an,l.toe,.028,.024,C.shoe,'ft')});
  add(J.hipL,J.hipR,.058,.058,C.pants,'pel');
  add(vC(J.pel,J.fr.U,.015),J.chest,.066,.072,C.coat,'abd');
  add(J.chest,vC(J.shC,J.up.U,-.02),.075,.07,C.coat,'rib');
  add(J.arms[0].sh,J.arms[1].sh,.036,.036,C.coat,'yoke');
  // los faldones de la chaqueta
  [0,1].forEach(j=>{const hp=j?J.hipR:J.hipL,sd=j?1:-1;add(vC(hp,J.fr.R,sd*.012,J.fr.U,.03),vC(hp,J.fr.R,sd*.02,J.fr.U,-.035,J.fr.F,.012),.05,.046,C.coat,'skirt')});
  J.arms.forEach((a,j)=>{add(a.sh,a.el,.03,.026,C.coat,'ua');const cf=vM(a.el,a.wr,.82);add(a.el,cf,.026,.024,C.coat,'fa');add(cf,a.wr,.025,.024,C.cuff,'cuff');add(a.wr,a.ht,.019,.015,C.skin,'hand')});
  add(J.nb,J.nt,.024,.022,C.skin,'neck');
  parts.push({collar:1,a:J.nb,b:J.nb});
  parts.push({head:1,a:J.head,b:J.head});
  if(J.letter)parts.push({letter:1,a:vM(J.arms[0].ht,J.arms[1].ht,.5),b:vM(J.arms[0].ht,J.arms[1].ht,.5)});
  parts.forEach(q=>{q.d=K.tr(...vM(q.a,q.b,.5))[2]+(q.head?-.03:q.collar?-.07:q.letter?-.05:0)});parts.sort((x,y)=>y.d-x.d);
  for(const q of parts){if(q.head){dollHead(g,K,J,lit(J.head),o);continue}if(q.collar){dollCollar(g,K,J,lit(J.nb));continue}if(q.letter){letterInHands(g,K,J,lit(q.a));continue}
    const a=K.P(...q.a),b=K.P(...q.b);if(!a||!b)continue;const sa=K.F/a[2],sb=K.F/b[2];capS(g,a,b,Math.max(.6,q.ra*sa),Math.max(.6,q.rb*sb),q.col,lit(vM(q.a,q.b,.5)),o.hl||[0,-.25])}}
// el cuello redondo de encaje: disco festoneado alrededor del cuello, inclinado con el pecho
function dollCollar(g,K,J,L){const up=J.up,c=vC(J.nb,up.U,-.004,up.F,.012),pts=[];for(let i=0;i<=48;i++){const a=i/48*Math.PI*2,r=.078*(1+.07*Math.abs(Math.sin(a*8)));
    const p=K.P(...vC(c,up.R,Math.sin(a)*r,up.F,Math.cos(a)*r*.9,up.U,-.006*(1-Math.cos(a))-.05*Math.max(0,Math.cos(a))));if(!p)return;pts.push(p)}
  g.fillStyle=rgbm(DOLL.collar,L*.82);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const q=K.P(...c);if(q){const s=K.F/q[2];g.strokeStyle=rgbma([120,116,108],L,.5);g.lineWidth=Math.max(.5,s*.002);g.stroke()}}
// la carta entre las manos (un sobre blanco)
function letterInHands(g,K,J,L){const fr=J.fr,c=vC(vM(J.arms[0].ht,J.arms[1].ht,.5),fr.U,.03,fr.F,.012),R=fr.R,U=vN(vC([0,0,0],fr.U,1,fr.F,.35));
  const P4=[vC(c,R,-.07,U,.045),vC(c,R,.07,U,.045),vC(c,R,.07,U,-.045),vC(c,R,-.07,U,-.045)].map(p=>K.P(...p));if(P4.some(p=>!p))return;
  g.fillStyle=rgbm([240,236,226],L*.95);g.beginPath();P4.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  g.strokeStyle=rgbma([90,86,80],L,.6);g.lineWidth=Math.max(.5,K.F*.0015/K.tr(...c)[2]);g.beginPath();g.moveTo(P4[0][0],P4[0][1]);g.lineTo((P4[2][0]+P4[3][0])/2*0+((P4[0][0]+P4[1][0])/2+(P4[3][0]+P4[2][0])/2)/2,((P4[0][1]+P4[1][1])/2+(P4[3][1]+P4[2][1])/2)/2);g.lineTo(P4[1][0],P4[1][1]);g.stroke()}
// ---------- la cabeza de porcelana ----------
// punto de la superficie: th = giro (0 = de frente, + hacia su izquierda... ver signo), ph = altura (rad); ey alarga un poco en vertical
function headPt(J,th,ph,r=DHR,lift=0){const hf=J.hf,c=J.head,k=r+lift;return vC(c,hf.R,Math.sin(th)*Math.cos(ph)*k*.93,hf.U,Math.sin(ph)*k*1.07,hf.F,Math.cos(th)*Math.cos(ph)*k)}
function headN(J,th,ph){const hf=J.hf;return vN(vC([0,0,0],hf.R,Math.sin(th)*Math.cos(ph)/.93,hf.U,Math.sin(ph)/1.07,hf.F,Math.cos(th)*Math.cos(ph)))}
// la línea del pelo: de frente empieza alto (frente), por los lados baja hasta la oreja, por detrás hasta la nuca
const hairLine=th=>{const c=Math.cos(th);return c>0?lerp(.08,.62,Math.pow(c,1.4)):lerp(.08,-.55,Math.pow(-c,.8))};
function dollHead(g,K,J,L,o){const c=K.P(...J.head);if(!c)return;const pr=K.F*DHR/c[2];if(pr<1.2)return;
  const cam=[K.c.x,K.c.y,K.c.z],lp=o.lpos||cam,toL=vN(vS(lp,J.head));const nT=pr>260?64:pr>90?40:pr>30?28:16,nP=Math.round(nT*.62);
  const vis=(p,n)=>vD(n,vS(cam,p))>0;
  const shade=(n,p,base)=>{const df=Math.max(0,vD(n,toL)),v=vN(vS(cam,p)),h=vN(vA(toL,v)),sp=Math.pow(Math.max(0,vD(n,h)),40)*.55;return [base,clamp(.42+.75*df,0,1.25)*L,sp*L]};
  const cells=[];
  for(let i=0;i<nP;i++){const p0=-1.45+i/nP*2.95,p1=-1.45+(i+1)/nP*2.95;for(let j=0;j<nT;j++){const t0=-Math.PI+j/nT*2*Math.PI,t1=-Math.PI+(j+1)/nT*2*Math.PI,tm=(t0+t1)/2,pm=(p0+p1)/2;
    const n=headN(J,tm,pm),pc=headPt(J,tm,pm);if(vD(n,vN(vS(cam,pc)))<-.3)continue;const d=K.tr(...pc)[2];
    const h0=hairLine(t0),h1=hairLine(t1),add=(a0,a1,b0,b1,hair)=>{const Q=[[t0,a0],[t1,a1],[t1,b1],[t0,b0]].map(([a,b])=>K.P(...headPt(J,a,b)));if(Q.some(q=>!q))return;
      const [base,k,sp]=shade(n,pc,hair?DOLL.hair:DOLL.skin);cells.push({Q,col:hair?base.map(v=>v*k+sp*80):base.map(v=>v*k+sp*255),d:d-(hair?1e-4:0)})};
    if(Math.max(h0,h1)<=p0)add(p0,p0,p1,p1,1);else if(Math.min(h0,h1)>=p1)add(p0,p0,p1,p1,0);
    else{const c0=clamp(h0,p0,p1),c1=clamp(h1,p0,p1);add(p0,p0,c0,c1,0);add(c0,c1,p1,p1,1)}}}
  cells.sort((a,b)=>b.d-a.d);
  for(const q of cells){const cs=`rgb(${clamp(q.col[0],0,255)|0},${clamp(q.col[1],0,255)|0},${clamp(q.col[2],0,255)|0})`;g.fillStyle=cs;g.strokeStyle=cs;g.lineWidth=.8;g.beginPath();q.Q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke()}
  const sc=K.F/c[2];   // píxeles por metro a la distancia de la cabeza
  // los rasgos pintados (solo si esa parte de la cara mira a la cámara)
  const fv=(th,ph)=>vD(headN(J,th,ph),vN(vS(cam,headPt(J,th,ph))))>.08;
  const poly=(fn,n,close=true)=>{const o2=[];for(let i=0;i<=n;i++){const q=K.P(...fn(i/n));if(!q)return null;o2.push(q)}return o2};
  const path=(P,close)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(close)g.closePath()};
  const lw=w=>Math.max(.6,sc*w);
  // el pelo pintado: surcos de peine
  if(pr>14){g.strokeStyle=rgbma([30,22,16],L,.35);g.lineWidth=lw(.0012);for(let s=0;s<14;s++){const th=-1.9+s/13*3.8;if(!fv(th,.7))continue;const P=poly(k=>headPt(J,th+.15*Math.sin(k*3),lerp(Math.max(hairLine(th),.1)+.05,1.25,k),DHR,.0008),8);if(P){path(P);g.stroke()}}}
  // mejillas sonrosadas
  [-1,1].forEach(sd=>{const th=sd*.52,ph=-.16;if(!fv(th,ph))return;const q=K.P(...headPt(J,th,ph));if(!q)return;const r=sc*.026,gr=g.createRadialGradient(q[0],q[1],0,q[0],q[1],r);gr.addColorStop(0,rgbma([210,120,112],L,.32));gr.addColorStop(1,rgbma([210,120,112],L,0));g.fillStyle=gr;g.fillRect(q[0]-r,q[1]-r,2*r,2*r)});
  // las cejas
  [-1,1].forEach(sd=>{if(!fv(sd*.36,.26))return;const P=poly(k=>headPt(J,sd*lerp(.17,.56,k),.23+.05*Math.sin(k*Math.PI)-.03*k,DHR,.0005),10);if(!P)return;g.strokeStyle=rgbma([66,46,34],L,.85);g.lineWidth=lw(.0022);g.lineCap='round';path(P);g.stroke()});
  // los ojos de cristal: blanco, iris oscuro casi entero, pupila, brillo; párpado y pestañas pintadas
  [-1,1].forEach(sd=>{const th0=sd*.36,ph0=.03;if(!fv(th0,ph0))return;const ew=.36,eh=.19;
    const E=poly(k=>{const a=k*Math.PI*2;return headPt(J,th0+Math.cos(a)*ew*.5,ph0+Math.sin(a)*eh*.5*(Math.sin(a)>0?1:.8),DHR,.001)},26);if(!E)return;
    g.fillStyle=rgbm([236,232,224],L*.92);path(E,1);g.fill();g.save();path(E,1);g.clip();
    const ic=K.P(...headPt(J,th0+(o.gaze||0),ph0+.005,DHR,.0012));if(ic){const ir=sc*.0155;g.fillStyle=rgbm([46,36,30],L);g.beginPath();g.arc(ic[0],ic[1],ir,0,7);g.fill();
      g.fillStyle=rgbm([8,6,6],1);g.beginPath();g.arc(ic[0],ic[1],ir*.5,0,7);g.fill();g.fillStyle=`rgba(255,255,255,${.85*clamp(L,.3,1)})`;g.beginPath();g.arc(ic[0]-ir*.35,ic[1]-ir*.38,Math.max(.6,ir*.2),0,7);g.fill()}
    // sombra del párpado de arriba
    const lid=poly(k=>{const a=Math.PI*(1-k);return headPt(J,th0+Math.cos(a)*ew*.52,ph0+Math.sin(a)*eh*.52,DHR,.0015)},16);g.restore();
    if(lid){g.strokeStyle=rgbm([20,14,10],L);g.lineWidth=lw(.0026);path(lid);g.stroke();g.lineWidth=lw(.0011);for(let i=1;i<7;i++){const a=Math.PI*(1-i/7),p0=K.P(...headPt(J,th0+Math.cos(a)*ew*.53,ph0+Math.sin(a)*eh*.53,DHR,.0016)),p1=K.P(...headPt(J,th0+Math.cos(a)*ew*.62,ph0+Math.sin(a)*eh*.62+.035,DHR,.0016));if(p0&&p1){g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}}}});
  // la nariz (sombra debajo) y la boca pintada, cerrada
  if(fv(0,-.06)){const n0=K.P(...headPt(J,0,-.05,DHR,.004));if(n0){const r=sc*.012,gr=g.createRadialGradient(n0[0],n0[1]+r*.6,0,n0[0],n0[1]+r*.6,r*1.4);gr.addColorStop(0,rgbma([120,96,86],L,.35));gr.addColorStop(1,rgbma([120,96,86],L,0));g.fillStyle=gr;g.fillRect(n0[0]-r*2,n0[1]-r,r*4,r*3);
    g.fillStyle=`rgba(255,255,255,${.25*L})`;g.beginPath();g.arc(n0[0],n0[1]-r*.3,r*.35,0,7);g.fill()}}
  if(fv(0,-.3)){const M=poly(k=>{const a=k*Math.PI*2,x=Math.cos(a)*.11,y=Math.sin(a)*(Math.sin(a)>0?.03*(1+.6*Math.abs(Math.cos(a*2))):.04);return headPt(J,x,-.3+y,DHR,.001)},24);
    if(M){g.fillStyle=rgbm([168,70,66],L*.9);path(M,1);g.fill();const ml=poly(k=>headPt(J,lerp(-.1,.1,k),-.3+.008*Math.sin(k*Math.PI*2),DHR,.0013),10);if(ml){g.strokeStyle=rgbm([60,20,18],L);g.lineWidth=lw(.0014);path(ml);g.stroke()}}}
  // la grieta de la mejilla izquierda (y una mella)
  {const sd=-1;if(fv(sd*.58,-.2)){const C2=[[.55,-.08],[.58,-.13],[.55,-.18],[.62,-.23],[.6,-.3],[.66,-.36],[.65,-.44]];const P=C2.map(([a,b])=>K.P(...headPt(J,sd*a,b,DHR,.0012)));
    if(P.every(Boolean)){g.strokeStyle=rgbma([40,30,26],L,.85);g.lineWidth=lw(.0013);path(P);g.stroke();const b0=K.P(...headPt(J,sd*.56,-.18,DHR,.0012)),b1=K.P(...headPt(J,sd*.68,-.16,DHR,.0012));if(b0&&b1){g.lineWidth=lw(.0009);g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}
      const ch=[[.63,-.38],[.69,-.41],[.68,-.48],[.62,-.46]].map(([a,b])=>K.P(...headPt(J,sd*a,b,DHR,.0012)));if(ch.every(Boolean)){g.fillStyle=rgbma([150,140,130],L,.9);path(ch,1);g.fill();g.stroke()}}}}
  // orejas
  [-1,1].forEach(sd=>{const th=sd*1.52,ph=-.02;if(!fv(th,ph))return;const q=K.P(...headPt(J,th,ph,DHR,.006));if(!q)return;g.fillStyle=rgbm(DOLL.skin,L*.78);g.beginPath();g.ellipse(q[0],q[1],sc*.011,sc*.019,0,0,7);g.fill()})}
// el muñeco como objeto de la escena (se ordena con su pelvis)
function dollItem(J,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>dollDraw(g,K,J,o)}}
// la sillita: madera oscura, respaldo de barrotes
function dollChair(Q,lit){const T=DCHT,wd=[92,64,44],sy=DCH.seat;const leg=(a,f,h)=>{const p0=T(a,0,f),p1=T(a,h,f);lineItem(Q,[p0,vM(p0,p1,.5),p1],wd,.018,{bias:-.02})};
  leg(-.11,.1,sy);leg(.11,.1,sy);leg(-.11,-.1,sy+.3);leg(.11,-.1,sy+.3);
  const P4=[T(-.13,sy,.12),T(.13,sy,.12),T(.13,sy,-.11),T(-.13,sy,-.11)];quadW(Q,P4,wd.map(v=>v*1.15),{bias:-.01});quadW(Q,[T(-.13,sy,.12),T(.13,sy,.12),T(.13,sy-.03,.12),T(-.13,sy-.03,.12)],wd.map(v=>v*.8),{bias:-.01});
  [-.06,0,.06].forEach(a=>{const p0=T(a,sy,-.1),p1=T(a,sy+.28,-.1);lineItem(Q,[p0,vM(p0,p1,.5),p1],wd.map(v=>v*.9),.012,{bias:-.03})});
  lineItem(Q,[T(-.12,sy+.3,-.1),T(0,sy+.31,-.1),T(.12,sy+.3,-.1)],wd,.022,{bias:-.03})}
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
let SHOT={kind:'cctv',cam:1,place:'SALÓN',date:'10-11-2003',sec:0,zoom:1};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362);
    if(S.ir){g.fillText('IR',70,412)}
    if(S.audio!=null){const y=S.ir?462:412,n=8,lv=clamp(S.audio);g.fillStyle='rgba(240,240,236,.92)';g.fillText('MIC',70,y);for(let i=0;i<n;i++){const on=i<Math.round(lv*n);g.fillStyle=on?(i>=n-2?'rgba(235,60,40,.95)':'rgba(240,240,236,.92)'):'rgba(240,240,236,.25)';g.fillRect(158+i*17,y-30,12,30)}g.fillStyle='rgba(240,240,236,.92)'}
    g.textAlign='right';g.fillText(S.date,W-70,262);g.fillText(hmsStr(S.sec),W-70,312);let y=362;if(S.zoom>1.05){g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y);y+=50}
    if(S.lapse){g.fillStyle='rgba(255,230,120,.95)';g.fillText(`▶▶ ${S.lapse}`,W-70,y)}}
  else if(S.kind==='ins'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
// ================== LA SALA 2 (cámara 1) ==================
// Al fondo, contra la pared, la vitrina del muñeco; a la izquierda un panel de la exposición; a la derecha fotos antiguas y el cartel de
// SALIDA (luz de emergencia, siempre encendida). En la pared derecha, una mesa vitrina con juguetes de hojalata. Delante de la vitrina,
// el cordón de terciopelo entre dos postes; en medio de la sala, un banco. La puerta de la sala está en la pared derecha, fuera de plano.
// El cable de la cámara baja suelto por la pared izquierda hasta una caja de empalme (el muñeco tira de él).
const EXIT={x:1.38,y:2.45,z:SZ1-.03};
const CBOX=[SX0+.02,.3,.42];                                  // la caja de empalme del cable (pared izquierda, abajo)
const CLOOP=[SX0+.1,.8,.4];                                    // lo más bajo del lazo del cable
// la cámara en el suelo (después de caerse): mira hacia arriba, a la esquina, de lado
const FCAM={x:-1.0,y:.07,z:1.1,yaw:-2.33,pitch:.16,roll:-.36,F:1050};
let LENS=[FCAM.x+Math.sin(FCAM.yaw)*Math.cos(FCAM.pitch)*.05,FCAM.y+Math.sin(FCAM.pitch)*.05,FCAM.z+Math.cos(FCAM.yaw)*Math.cos(FCAM.pitch)*.05];
function cam3r(c){const K=cam3(c);if(!c.roll)return K;const cr=Math.cos(c.roll),sr=Math.sin(c.roll),tr0=K.tr;
  K.tr=(x,y,z)=>{const v=tr0(x,y,z);return [v[0]*cr-v[1]*sr,v[0]*sr+v[1]*cr,v[2]]};K.P=(x,y,z)=>{const v=K.tr(x,y,z);return v[2]>.06?[...K.pr(v),v[2]]:null};return K}
// ---------- luz ----------
function salaEnv(mode){const env={lights:[],amb:.04,fall:.35,tint:[1,1,1],max:1.45,mode};
  const ex={x:EXIT.x,y:EXIT.y-.1,z:EXIT.z-.1,i:.22,fall:1.1};
  if(mode==='lit'||mode==='day'){[[.3,2.82,2.45,1.05],[-1.0,2.82,1.7,.75],[1.25,2.82,1.7,.7]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.35}));
    env.lights.push({x:.3,y:VIT.top-.06,z:3.22,i:.5,fall:2.2});env.amb=mode==='day'?.13:.06}
  else if(mode==='flashd'){[[.3,2.82,2.45,1.05],[-1.0,2.82,1.7,.75],[1.25,2.82,1.7,.7]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.35}));env.lights.push({x:.3,y:VIT.top-.06,z:3.22,i:.55,fall:2.2});
    const f=FLASH.dir;env.lights.push({x:f[0],y:f[1],z:f[2],i:3.2,fall:.6});env.amb=.16}
  else if(mode==='irf'){env.lights.push(Object.assign(irLight(FCAM,1.7),{fall:.9}));env.lights.push(ex);env.amb=.006;env.ir=1}
  else{env.lights.push(irLight(CAM1,2.4));env.lights.push(ex);env.amb=.012;env.ir=1}return env}
// ---------- texturas ----------
// pared de museo: zócalo de madera oscura con molduras hasta 1 m, moldura de cuadros a 2,2 m, pintura crema con manchas
function museumWall(x,w,h,seed){x.fillStyle='rgb(206,200,184)';x.fillRect(0,0,w,h);
  for(let i=0;i<90;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h*.7,r=20+hash(seed+i*2.3)*80,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,hash(seed+i)<.6?'rgba(120,108,88,.07)':'rgba(255,252,240,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<1400;i++){x.fillStyle=`rgba(70,60,50,${.03+.05*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*w,hash(seed+i*6.7)*h,1.4,1.4)}
  const Y=v=>h-v*WPX;x.fillStyle='rgb(88,66,48)';x.fillRect(0,Y(1.0),w,1.0*WPX);
  for(let px=12;px<w-30;px+=.62*WPX){x.strokeStyle='rgba(30,20,12,.55)';x.lineWidth=2;x.strokeRect(px,Y(.88),.5*WPX,.68*WPX);x.strokeStyle='rgba(255,230,200,.1)';x.strokeRect(px+2,Y(.88)+2,.5*WPX,.68*WPX)}
  x.fillStyle='rgb(70,52,38)';x.fillRect(0,Y(1.03),w,6);x.fillStyle='rgba(255,230,200,.18)';x.fillRect(0,Y(1.03),w,1.5);x.fillStyle='rgb(60,44,32)';x.fillRect(0,Y(.12),w,.12*WPX);
  x.fillStyle='rgb(120,100,76)';x.fillRect(0,Y(2.22),w,5);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,Y(2.22)+5,w,2)}
function salaBackAlb(){return wallAlbedo('sback',SX1-SX0,SHH,(x,w,h)=>{museumWall(x,w,h,81);const X=v=>(v-SX0)*WPX,Y=v=>(SHH-v)*WPX;
  // el panel de la exposición (izquierda)
  x.fillStyle='rgb(40,44,50)';x.fillRect(X(-1.4),Y(2.0),X(-.42)-X(-1.4),Y(1.2)-Y(2.0));x.fillStyle='rgb(226,220,200)';x.font='700 15px Bask';x.textAlign='left';x.fillText('JUGUETES DE AYER',X(-1.33),Y(1.88));
  x.font='400 10px Bask';x.fillText('Muñecos, autómatas y hojalata · 1880-1930',X(-1.33),Y(1.82));fakeText(x,X(-1.33),Y(1.72),X(-.5)-X(-1.33),7,9.5,7,null,'rgba(220,214,196,.55)');
  // fotos antiguas enmarcadas (derecha)
  [[.9,1.2,1.85,1.5],[1.28,1.55,1.75,1.42],[.95,1.18,1.42,1.2]].forEach(([a,b,c,d],i)=>{x.fillStyle='rgb(44,32,22)';x.fillRect(X(a)-3,Y(c)-3,X(b)-X(a)+6,Y(d)-Y(c)+6);x.fillStyle='rgb(196,180,150)';x.fillRect(X(a)+3,Y(c)+3,X(b)-X(a)-6,Y(d)-Y(c)-6);
    x.fillStyle='rgba(70,54,40,.6)';for(let k=0;k<3+i;k++){const cx=X(a)+(k+.5)/(3+i)*(X(b)-X(a)),cy=Y(d)-8;x.beginPath();x.arc(cx,cy-10,3,0,7);x.fill();x.fillRect(cx-3,cy-7,6,10)}});
  // la sombra de la vitrina en la pared
  x.save();x.filter='blur(6px)';x.fillStyle='rgba(0,0,0,.22)';x.fillRect(X(VIT.x0-.03),Y(VIT.cap+.02),X(VIT.x1+.03)-X(VIT.x0-.03),Y(0)-Y(VIT.cap+.02));x.restore()})}
function salaRightAlb(){return wallAlbedo('sright',SZ1-SZ0,SHH,(x,w,h)=>{museumWall(x,w,h,87);const X=z=>(SZ1-z)*WPX,Y=v=>(SHH-v)*WPX;
  // un cartel antiguo de una juguetería (dibujo sencillo de un caballito)
  x.fillStyle='rgb(40,30,22)';x.fillRect(X(3.25),Y(2.05),X(2.45)-X(3.25),Y(1.25)-Y(2.05));x.fillStyle='rgb(210,196,160)';x.fillRect(X(3.25)+6,Y(2.05)+6,X(2.45)-X(3.25)-12,Y(1.25)-Y(2.05)-12);
  const cx=(X(3.25)+X(2.45))/2,cy=(Y(2.05)+Y(1.25))/2;x.fillStyle='rgb(120,50,40)';x.beginPath();x.ellipse(cx,cy+6,22,11,0,0,7);x.fill();x.fillRect(cx+14,cy-14,8,18);x.beginPath();x.ellipse(cx+22,cy-16,8,5,-.4,0,7);x.fill();
  x.strokeStyle='rgb(90,60,40)';x.lineWidth=3;x.beginPath();x.arc(cx,cy+60,40,-2.4,-.74);x.stroke();x.font='700 9px Bask';x.fillStyle='rgb(60,40,30)';x.textAlign='center';x.fillText('JUGUETERÍA',cx,Y(2.05)+20)})}
function salaLeftAlb(){return wallAlbedo('sleft',SZ1-SZ0,SHH,(x,w,h)=>{museumWall(x,w,h,91);const X=z=>(z-SZ0)*WPX,Y=v=>(SHH-v)*WPX;x.fillStyle='rgb(226,222,210)';x.fillRect(X(1.6),Y(1.2),10,14)})}
function salaFrontAlb(){return wallAlbedo('sfront',SX1-SX0,SHH,(x,w,h)=>museumWall(x,w,h,97))}
function salaCeilAlb(){return wallAlbedo('sceil',SX1-SX0,SZ1-SZ0,(x,w,h)=>{x.fillStyle='rgb(226,224,216)';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(90,84,76,${.03+.04*hash(i*1.3)})`;x.fillRect(hash(i*2.9)*w,hash(i*4.3)*h,2,2)}})}
// suelo de tablas de madera (a lo largo), con el barniz gastado por el paso de la gente
const SFPX=110;
function salaFloorAlb(){return txc('sfloor',Math.round((SX1-SX0)*SFPX),Math.round((SZ1-SZ0)*SFPX),(x,w,h)=>{x.fillStyle='rgb(118,84,56)';x.fillRect(0,0,w,h);const bw=.14*SFPX;
  for(let i=0;i*bw<w;i++){let y=-hash(i*3.3)*200;while(y<h){const l=(1.1+hash(i*7.1+y)*1.6)*SFPX,v=hash(i*13.1+y*.37);x.fillStyle=`rgb(${110+v*40|0},${78+v*30|0},${50+v*20|0})`;x.fillRect(i*bw,y,bw,l);
    x.fillStyle='rgba(30,18,10,.55)';x.fillRect(i*bw,y,bw,1.5);for(let k=0;k<4;k++){x.fillStyle=`rgba(60,38,20,${.08+.08*hash(v*31+k)})`;x.fillRect(i*bw+2+hash(v*7+k)*(bw-4),y+4,1,l-8)}y+=l}
    x.fillStyle='rgba(25,15,8,.6)';x.fillRect(i*bw,0,1.5,h)}
  const X=v=>(v-SX0)*SFPX,Z=v=>(SZ1-v)*SFPX;let gr=x.createRadialGradient(X(.2),Z(1.7),10,X(.2),Z(1.7),260);gr.addColorStop(0,'rgba(220,200,170,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*SFPX,(z1-z0)*SFPX);x.restore()};
  sh(SX0,0,SX0+.05,SZ1,.3,6);sh(SX1-.05,0,SX1,SZ1,.3,6);sh(SX0,SZ1-.05,SX1,SZ1,.3,6);sh(VIT.x0-.04,VIT.z0-.04,VIT.x1+.04,VIT.z1,.45,9);sh(1.38,2.28,SX1,3.38,.35,8)})}
// ---------- el estado de la sala en cada momento ----------
// ls: {mo,u,mode,clock,door (rad),letterTop,dollP (postura),people:[{p,cfg,prop}],cam,fallen,cable}
function sState(mo,u){const D=DAYS[mo];const ls={mo,u,mode:D.mode,clock:D.s0+u,door:0,letterTop:0,letterSeat:0,dollP:null,people:[],cam:CAM1,fallen:0,flash:0,cable:null};
  const look=(p,P,k=1)=>dollLook(p,P,k),CAMP=[CAM1B.x,CAM1B.y,CAM1B.z];
  if(mo==='set1'||mo==='flash')ls.dollP=dollSit();
  if(mo==='flash')flashState(ls,u);
  else if(mo==='turn'){const p=dollSit();ls.dollP=look(p,CAMP,ease(seg01(u,TURN[0],TURN[1])))}
  else if(mo==='monW')ls.dollP=look(dollSit(),CAMP);
  else if(mo==='letter'){ls.dollP=look(dollSit(),CAMP);letterState(ls,u)}
  else if(mo==='inside'){const jump=u>=IN_JUMP;ls.letterTop=jump?0:1;ls.dollP=look(dollSit({letter:jump}),CAMP)}
  else if(mo==='n3')n3State(ls,u);
  else if(mo==='morn'||mo==='last'){const p=dollSit({letter:1});look(p,[-1.25,0,.85]);if(mo==='last'){const k=ease(seg01(u,END_LIFT[0],END_LIFT[1]));const q=look(dollSit({letter:1}),CAMP);p.hy=lerp(p.hy,q.hy,k);p.hp=lerp(p.hp,q.hp,k)}ls.dollP=p}
  return ls}
// el director hace fotos con flash (u de la línea 5)
function flashState(ls,u){const x=.64,z=2.32,yaw=Math.atan2(.3-x,3.2-z);const p=standP(x,z,yaw,{stance:.13});p.pitch=.03;const raise=ez(u,.35,1.2);
  lookAt(p,[.3,.75,3.25],1,DIRC);const J0=skJoints(p,DIRC),cam=vC(J0.head,J0.hf.F,.15,J0.hf.U,-.02),R=J0.hf.R;
  const low=[vC(J0.pel,J0.fr.F,.22,J0.fr.U,.2,J0.fr.R,-.1),vC(J0.pel,J0.fr.F,.22,J0.fr.U,.2,J0.fr.R,.1)];
  p.hands=[vM(low[0],vC(cam,R,-.07,J0.hf.F,-.05,J0.hf.U,-.03),raise),vM(low[1],vC(cam,R,.08,J0.hf.F,-.04,J0.hf.U,-.03),raise)];p.elb=[vC([0,0,0],R,-.8,[0,1,0],-.4),vC([0,0,0],R,.8,[0,1,0],-.4)];
  // entre foto y foto se agacha un poco para encuadrar
  const bob=Math.sin(seg01(u,2.2,3.4)*Math.PI)*.06;p.py-=bob;p.hunch=(p.hunch||0)+bob*1.5;
  let fl=0;FL_AT.forEach(a=>{const d=u-a;if(d>=0&&d<.12)fl=Math.max(fl,1-d/.12)});
  ls.people.push({p,cfg:DIRC,slr:1,fl});ls.flash=fl;if(fl>.3)ls.mode='flashd';FLASH.dir=vC(cam,J0.hf.U,.075,J0.hf.F,.04)}
// el vigilante deja la carta encima de la vitrina (u de la línea 9)
const LET_POS=[.36,VIT.cap+.004,3.17];
const GW_IN=mkPath([[1.7,1.25],[1.48,2.2],[.86,2.64]]),GW_OUT=mkPath([[.86,2.64],[1.42,2.3],[1.72,1.35]]);
function letterState(ls,u){const T_IN=[0,1.35];let p,inHand=1;
  if(u<T_IN[1]){const G=gait(GW_IN,GW_IN.L*ez(u,T_IN[0],T_IN[1]),GUARDC,{step:.62});p=walkP(G)}
  else if(u<LET_BACK[0]){const yaw=Math.atan2(LET_POS[0]-.86,LET_POS[2]-2.64);p=standP(.86,2.64,lerpAng(GW_IN.yaw(GW_IN.L),yaw,ez(u,1.3,1.7)),{stance:.12});p.pitch=.04}
  else{const k=ez(u,LET_BACK[0]+.2,LET_BACK[1]);const G=gait(GW_OUT,GW_OUT.L*k,GUARDC,{step:.62});p=walkP(G);if(u<LET_BACK[0]+.45)p.yaw=lerpAng(Math.atan2(LET_POS[0]-.86,LET_POS[2]-2.64),G.yaw,ez(u,LET_BACK[0],LET_BACK[0]+.45))}
  lookAt(p,u<LET_BACK[0]+.2?[.3,1.2,3.2]:[1.6,1.6,1.2],1,GUARDC);
  const J0=skJoints(p,GUARDC);const hold=vC(J0.pel,J0.fr.F,.25,J0.fr.U,.32,J0.fr.R,.12);
  const kU=ez(u,1.25,LET_PLACE[0]),kD=ez(u,LET_PLACE[1],LET_BACK[0]);const top=vC(LET_POS,[0,1,0],.05,vN(vS([.86,0,2.64],[LET_POS[0],0,LET_POS[2]])),.1);
  let hand=u<LET_PLACE[0]?vM(hold,top,kU):u<LET_PLACE[1]?vM(top,vC(LET_POS,[0,1,0],.03),ez(u,LET_PLACE[0],LET_PLACE[1])):vM(vC(LET_POS,[0,1,0],.06),restHand(J0,1),kD);
  if(u>=LET_BACK[0]+.2)hand=null;if(u>=LET_PLACE[1])inHand=0;
  if(hand){p.hands=[restHand(J0,0),hand];p.hdir=[null,vN(vC([0,0,0],J0.fr.F,1,[0,1,0],-.6))]}
  ls.people.push({p,cfg:GUARDC,env:inHand});ls.letterTop=inHand?0:1;ls.letterHand=inHand}
// ---------- la noche del final ----------
const P_WALK=mkPath([[.3,2.78],[-.5,2.56],[-1.08,2.22],[-1.32,1.2],[-1.6,.5]]);
const D_CORNER=Math.atan2(CLOOP[0]-(-1.6),CLOOP[2]-.5);         // mirando al lazo del cable
const D_APP=[-1.4,.73],D_FACE=Math.atan2(FCAM.x-D_APP[0],FCAM.z-D_APP[1]);
function dMix(A,B,k){if(k<=0)return A;if(k>=1)return B;const o={};['x','z','py','pitch','roll','tw','hunch','hy','hp','hr'].forEach(q=>{o[q]=lerp(A[q]||0,B[q]||0,k)});o.yaw=lerpAng(A.yaw||0,B.yaw||0,k);
  const JA=dollJ(A),JB=dollJ(B);o.hands=[0,1].map(j=>vM((A.hands&&A.hands[j])||JA.arms[j].wr,(B.hands&&B.hands[j])||JB.arms[j].wr,k));o.feet=[0,1].map(j=>vM((A.feet&&A.feet[j])||JA.legs[j].an,(B.feet&&B.feet[j])||JB.legs[j].an,k));
  ['toe','hdir','elb','knee'].forEach(q=>{if(A[q]||B[q])o[q]=[0,1].map(j=>{const a=A[q]&&A[q][j],b=B[q]&&B[q][j];return a&&b?vM(a,b,k):(k<.5?a:b)||null})});o.letter=k<.5?A.letter:B.letter;return o}
const dKF=(list,u)=>{const R=x=>typeof x==='function'?x(u):x;if(u<=list[0][0])return R(list[0][1]);for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(u<t1)return dMix(R(a),R(b),ease((u-t0)/(t1-t0)))}return R(list[list.length-1][1])};
// dónde está la puerta: ángulo → esquina libre
const doorEdge=a=>[VIT.x1-Math.cos(a)*(VIT.x1-VIT.x0),VIT.z0-Math.sin(a)*(VIT.x1-VIT.x0)];
const doorPt=(a,d,y)=>[VIT.x1-Math.cos(a)*d,y,VIT.z0-.012-Math.sin(a)*d];   // un punto de la puerta a d metros de la bisagra
function n3Door(u){if(u<N3_DOOR[0])return u>N3_LOCK&&u<N3_LOCK+.12?.01*Math.sin((u-N3_LOCK)*80):0;const k=seg01(u,N3_DOOR[0],N3_DOOR[1]);return VDOOR_OPEN*(1-Math.pow(1-k,2.2))+(k>=1?.012*Math.sin((u-N3_DOOR[1])*14)*Math.exp(-(u-N3_DOOR[1])*5):0)}
function n3State(ls,u){const CAMP=[CAM1B.x,CAM1B.y,CAM1B.z],look=(p,k=1)=>dollLook(p,CAMP,k);ls.door=n3Door(u);
  const deck=VIT.base,sit=look(dollSit({letter:1})),st=look(dollStand(.3,3.1,Math.PI,deck));
  const mid=look(Object.assign(dollStand(.3,3.16,Math.PI,deck),{py:deck+.33,pitch:.3,hunch:.1,feet:[[.345,deck+.03,3.02],[.255,deck+.03,3.03]]}));
  ls.letterSeat=u>N3_STAND[0]+.5?1:0;
  let p;
  if(u<N3_STAND[0])p=sit;
  else if(u<N3_HAND[0]){p=dKF([[N3_STAND[0],sit],[N3_STAND[0]+.6,mid],[N3_STAND[1],st]],u);if(u<N3_STAND[0]+.5)p.letter=1;else p.letter=0}
  else if(u<N3_STEP[0]){p=look(dollStand(.3,3.1,Math.PI,deck));const J0=dollJ(p);
    // la mano en el cristal; empuja la puerta y la acompaña un poco
    const onGlass=[.36,deck+.5,VIT.z0+.005],kH=ez(u,N3_HAND[0],N3_HAND[1]);let hand=vM(dollRest(J0,0),onGlass,kH);
    if(u>N3_DOOR[0]){const a=Math.min(ls.door,.55),d=VIT.x1-.36;const dp=doorPt(a,d,deck+.5);hand=u<N3_DOOR[0]+.5?dp:vM(dp,dollRest(J0,0),ez(u,N3_DOOR[0]+.5,N3_DOOR[0]+.85));p.x=.3;p.z=lerp(3.1,3.04,ez(u,N3_DOOR[0],N3_DOOR[0]+.4));p.pitch=.08*ez(u,N3_DOOR[0],N3_DOOR[0]+.3)}
    p.hands=[hand,null];p.hdir=[vN([0,.4,-1]),null]}
  else if(u<N3_WALK[0]){const k=seg01(u,N3_STEP[0],N3_STEP[1]),A=dollStand(.3,3.04,Math.PI,deck),B=dollStand(.3,2.8,Math.PI,0);
    p=dMix(A,B,ease(k));const fA=A.feet,fB=B.feet,k0=ease(clamp(k*1.6)),k1=ease(clamp(k*1.6-.6));
    p.feet=[vM(fA[0],fB[0],k1),vM(fA[1],fB[1],k0)];p.feet[1][1]+=.05*Math.sin(Math.PI*k0);p.feet[0][1]+=.05*Math.sin(Math.PI*k1);p.py=lerp(A.py,B.py,ease(clamp(k*1.3)))+.02*Math.sin(Math.PI*k);look(p)}
  else if(u<N3_WALK[1]+.3){const d=P_WALK.L*seg01(u,N3_WALK[0],N3_WALK[1]),G=gait(P_WALK,d,DOLLC,{step:.55});p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.05,feet:G.feet};
    const J0=dollJ(p),sw=G.swing||0;p.hands=[vC(J0.arms[0].sh,J0.up.U,-.2,J0.up.F,-.05*sw,J0.up.R,-.02),vC(J0.arms[1].sh,J0.up.U,-.2,J0.up.F,.05*sw,J0.up.R,.02)];look(p)}
  else p=n3Corner(ls,u);
  ls.dollP=p;
  // la cámara: tirones, caída y en el suelo
  if(u>=N3_FALL[0]){ls.fallen=u>=N3_FALL[1]?1:seg01(u,N3_FALL[0],N3_FALL[1]);if(u>=N3_FALL[1])ls.mode='irf'}}
// debajo de la cámara: coge el lazo del cable, tira dos veces, la tira; luego se da la vuelta, se acerca y se agacha delante del objetivo
function n3Corner(ls,u){const base=dollStand(-1.6,.5,D_CORNER,0);const J0=dollJ(base);
  const grab=CLOOP,pull=t0=>Math.sin(seg01(u,t0,t0+.22)*Math.PI);let hand=vM(dollRest(J0,1),vA(grab,[0,.04,0]),ez(u,N3_WALK[1]+.3,N3_TUG[0]-.05));
  hand=vA(hand,[0,-.14*(pull(N3_TUG[0])+pull(N3_TUG[1])),0]);if(u>N3_FALL[0])hand=vM(vA(grab,[0,.04,0]),[-1.66,.52,.36],ez(u,N3_FALL[0],N3_FALL[0]+.25));
  let p=Object.assign({},base,{hands:[dollRest(J0,0),hand],hdir:[null,vN([-.3,.5,-.3])]});dollLook(p,[CAM1B.x,CAM1B.y,CAM1B.z],u<N3_FALL[0]?1:1-ez(u,N3_FALL[0],N3_FALL[1]+.3));
  p.pitch=-.1*(pull(N3_TUG[0])+pull(N3_TUG[1])+(u>N3_FALL[0]?Math.sin(seg01(u,N3_FALL[0],N3_FALL[0]+.3)*Math.PI):0));
  ls.cable={hand:u<N3_APP[0]+.2?dollJ(p).arms[1].ht:null};
  if(u<N3_APP[0])return p;
  // se da la vuelta (pasitos) y se acerca a la cámara
  const kT=seg01(u,N3_APP[0],N3_APP[0]+.5),kW=ez(u,N3_APP[0]+.45,N3_APP[1]);const yaw=lerpAng(D_CORNER,D_FACE,ease(kT));
  const x=lerp(-1.6,D_APP[0],kW),z=lerp(.5,D_APP[1],kW);let q=dollStand(x,z,yaw,0);if(kT<1)q.feet=turnFeet(-1.6,.5,D_CORNER,D_FACE,kT,.045,.03);
  else if(kW<1){const s=dollStand(-1.6,.5,D_FACE,0).feet,e=dollStand(D_APP[0],D_APP[1],D_FACE,0).feet;const k0=ease(clamp(kW*1.7)),k1=ease(clamp(kW*1.7-.7));q.feet=[vM(s[0],e[0],k0),vM(s[1],e[1],k1)];q.feet[0][1]+=.04*Math.sin(Math.PI*k0);q.feet[1][1]+=.04*Math.sin(Math.PI*k1)}
  const Jq=dollJ(q);q.hands=[dollRest(Jq,0),vM(hand,dollRest(Jq,1),ez(u,N3_APP[0],N3_APP[0]+.4))];
  // se agacha: cuclillas, el cuerpo hacia delante, la cara delante del objetivo, la cabeza ladeada
  // se pone a cuatro patas: rodillas al suelo, manos delante, y acerca la cara al objetivo
  const kB=ease(seg01(u,N3_BEND[0],N3_BEND[1])),kL=ease(seg01(u,N3_BEND[0]+.45,N3_BEND[1]+.5));if(kB>0){const F=[Math.sin(D_FACE),0,Math.cos(D_FACE)],R=[Math.cos(D_FACE),0,-Math.sin(D_FACE)];
    const P0=[D_APP[0],D_APP[1]];q.py=lerp(q.py,.23,kB);q.pitch=lerp(.02,lerp(.75,1.12,kL),kB);q.hunch=.18*kB;q.x=P0[0]+F[0]*(-.06*kB+.05*kL);q.z=P0[1]+F[2]*(-.06*kB+.05*kL);
    const kn=j=>{const sd=j?1:-1;return [q.x+R[0]*sd*.05+F[0]*.1,.035,q.z+R[2]*sd*.05+F[2]*.1]};q.feet=[0,1].map(j=>vM(q.feet[j],vC(kn(j),F,-.17,[0,1,0],-.005),kB));
    q.knee=[vC([0,0,0],F,1,[0,1,0],-.6),vC([0,0,0],F,1,[0,1,0],-.6)];q.toe=[vN(vC([0,0,0],F,-1,[0,1,0],-.3)),vN(vC([0,0,0],F,-1,[0,1,0],-.3))];
    q.hands=[0,1].map(j=>{const sd=j?1:-1;return vM(q.hands[j],[q.x+R[0]*sd*.08+F[0]*lerp(.22,.27,kL),.03,q.z+R[2]*sd*.08+F[2]*lerp(.22,.27,kL)],kB)});
    q.hdir=[vN(vC([0,0,0],F,1,[0,1,0],-.2)),vN(vC([0,0,0],F,1,[0,1,0],-.2))];q.elb=[vC([0,0,0],R,-.5,F,-.4,[0,1,0],.6),vC([0,0,0],R,.5,F,-.4,[0,1,0],.6)]}
  dollLook(q,LENS,clamp(kW*1.2));q.hr=(q.hr||0)+.32*ease(seg01(u,15.0,16.2));
  return q}
// la cámara caída apunta (por cómo ha quedado) a donde el muñeco acerca la cara: la cara queda un poco por encima del centro
{const H=dollJ(n3Corner({},N3_BEND[1]+.6)).head,dx=H[0]-FCAM.x,dz=H[2]-FCAM.z;FCAM.yaw=Math.atan2(dx,dz)+.08;FCAM.pitch=Math.atan2(H[1]-FCAM.y,Math.hypot(dx,dz))-.2;
  LENS=[FCAM.x+Math.sin(FCAM.yaw)*Math.cos(FCAM.pitch)*.05,FCAM.y+Math.sin(FCAM.pitch)*.05,FCAM.z+Math.cos(FCAM.yaw)*Math.cos(FCAM.pitch)*.05]}
// la cámara que cae: del soporte al suelo (posición con gravedad, giros) y un rebote
function fallCam(u){if(u<N3_FALL[0]){const c=Object.assign({},CAM1);const pl=t0=>Math.sin(seg01(u,t0+.05,t0+.2)*Math.PI);const j=pl(N3_TUG[0])+pl(N3_TUG[1]);c.pitch-=.05*j;c.yaw+=.02*j;c.y-=.01*j;return c}
  const k=seg01(u,N3_FALL[0],N3_FALL[1]);if(k<1){const e=k*k;return {x:lerp(CAM1B.x,FCAM.x,k),y:lerp(CAM1B.y,FCAM.y,e),z:lerp(CAM1B.z,FCAM.z,k),yaw:lerp(CAM1.yaw,FCAM.yaw+Math.PI*2,ease(k)),pitch:lerp(CAM1.pitch,FCAM.pitch,k)-1.2*Math.sin(k*Math.PI),roll:lerp(0,FCAM.roll,k)+2.2*Math.sin(k*Math.PI),F:1050}}
  const d=u-N3_FALL[1],b=Math.exp(-d*7);return Object.assign({},FCAM,{pitch:FCAM.pitch+.06*Math.sin(d*28)*b,roll:FCAM.roll+.05*Math.sin(d*23)*b,y:FCAM.y+.015*Math.abs(Math.sin(d*18))*b})}
// ---------- el mundo de la sala ----------
function salaWorld(ls,K){const env=salaEnv(ls.mode),ir=!!env.ir;const lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08,.012,1.35);ls.lit=lit;
  const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall(key,alb,P,env);const cpos=K.c;
  // suelo, paredes y techo horneados
  const fA=salaFloorAlb(),fl=bakedWall('sfl',fA,(i,j)=>[SX0+i/SFPX,0,SZ1-j/SFPX],env);
  QB.push({p:[[SX0,0,SZ1],[SX1,0,SZ1],[SX1,0,SZ0],[SX0,0,SZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[SX0,0,SZ1],[SX1,0,SZ1],[SX0,0,SZ0],[SX1,0,SZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4)=>{const b=LB(key,alb,P);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('sback',salaBackAlb(),(i,j)=>[SX0+i/WPX,SHH-j/WPX,SZ1],[[SX0,SHH,SZ1],[SX1,SHH,SZ1],[SX0,0,SZ1],[SX1,0,SZ1]]);
  wall('sright',salaRightAlb(),(i,j)=>[SX1,SHH-j/WPX,SZ1-i/WPX],[[SX1,SHH,SZ1],[SX1,SHH,SZ0],[SX1,0,SZ1],[SX1,0,SZ0]]);
  if(cpos.x<SX0+1.2||ls.fallen)wall('sleft',salaLeftAlb(),(i,j)=>[SX0,SHH-j/WPX,SZ0+i/WPX],[[SX0,SHH,SZ0],[SX0,SHH,SZ1],[SX0,0,SZ0],[SX0,0,SZ1]]);
  if(ls.fallen)wall('sfront',salaFrontAlb(),(i,j)=>[SX1-i/WPX,SHH-j/WPX,SZ0],[[SX1,SHH,SZ0],[SX0,SHH,SZ0],[SX1,0,SZ0],[SX0,0,SZ0]]);
  wall('sceil',salaCeilAlb(),(i,j)=>[SX0+i/WPX,SHH,SZ1-j/WPX],[[SX0,SHH,SZ1],[SX1,SHH,SZ1],[SX0,SHH,SZ0],[SX1,SHH,SZ0]]);
  // el carril de focos del techo
  lineItem(Q,[[.3,SHH-.03,.7],[.3,SHH-.03,2.0],[.3,SHH-.03,3.3]],[60,60,62],.03,{bias:-.5});
  [[.3,2.45],[.3,1.4],[-1.0,1.7],[1.25,1.7]].forEach(([x,z])=>{const on=ls.mode==='lit'||ls.mode==='day'||ls.mode==='flashd';cylItem(Q,x,z,SHH-.2,SHH-.03,.05,.045,[50,50,52],{lit,bias:-.4,post:(g,K)=>{if(on){const q=K.P(x,SHH-.21,z);if(q)glowAt(g,q[0],q[1],K.F*.35/q[2],[255,240,210],.5)}}})});
  // la salida de emergencia (siempre encendida)
  Q.push({p:[[EXIT.x-.17,EXIT.y-.07,EXIT.z],[EXIT.x+.17,EXIT.y-.07,EXIT.z],[EXIT.x+.17,EXIT.y+.07,EXIT.z]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{texQuad(g,K,[[EXIT.x-.17,EXIT.y+.07,EXIT.z],[EXIT.x+.17,EXIT.y+.07,EXIT.z],[EXIT.x-.17,EXIT.y-.07,EXIT.z],[EXIT.x+.17,EXIT.y-.07,EXIT.z]],170,70,x=>{x.fillStyle='rgb(40,180,90)';x.fillRect(0,0,170,70);x.fillStyle='rgb(240,255,240)';x.font='700 30px Inter';x.textAlign='center';x.fillText('SALIDA',85,47)},false);
    const q=K.P(EXIT.x,EXIT.y,EXIT.z);if(q)glowAt(g,q[0],q[1],K.F*.45/q[2],ir?[255,255,255]:[150,255,180],ir?.22:.18)}});
  // la mesa vitrina de la pared derecha con juguetes de hojalata
  cube(Q,S0,1.4,SX1-.02,0,.78,2.3,3.38,[92,66,46],{bias:.02});cube(Q,S0,1.42,SX1-.04,.78,.8,2.32,3.36,[70,30,34]);
  [[1.52,2.55,[150,40,36]],[1.7,2.7,[50,70,120]],[1.55,3.0,[180,150,60]],[1.74,3.18,[90,110,70]]].forEach(([x,z,c],i)=>cube(Q,S0,x-.05,x+.05,.8,.86+.03*(i%2),z-.08,z+.08,c,{bias:.03}));
  glassBox(Q,1.42,SX1-.04,.8,1.0,2.32,3.36,lit,{noFront:0});
  // el banco
  cube(Q,S0,BENCH.x0,BENCH.x1,BENCH.h-.05,BENCH.h,BENCH.z0,BENCH.z1,[120,88,60]);[[BENCH.x0+.06,BENCH.z0+.05],[BENCH.x1-.06,BENCH.z0+.05],[BENCH.x0+.06,BENCH.z1-.05],[BENCH.x1-.06,BENCH.z1-.05]].forEach(([x,z])=>cube(Q,S0,x-.025,x+.025,0,BENCH.h-.05,z-.025,z+.025,[80,58,40]));
  // los postes y el cordón (no los mueve nadie)
  POSTS.forEach(([x,z])=>{cylItem(Q,x,z,0,.02,.13,.13,[150,120,60],{lit,bias:.01});cylItem(Q,x,z,.02,ROPE_H+.05,.022,.022,[176,140,70],{lit,bias:.02,post:(g,K,L)=>{const q=K.P(x,ROPE_H+.07,z);if(q){g.fillStyle=rgbm([200,164,90],L);g.beginPath();g.arc(q[0],q[1],K.F*.035/q[2],0,7);g.fill()}}})});
  {const [a,b]=POSTS,pts=[];for(let i=0;i<=16;i++){const k=i/16;pts.push([lerp(a[0],b[0],k),ROPE_H-.16*Math.sin(Math.PI*k),lerp(a[1],b[1],k)])}lineItem(Q,pts,[140,26,36],.032,{bias:.03})}
  // la vitrina
  vitrineItems(Q,ls,lit,ir);
  // las personas
  ls.people.forEach(pp=>{const J=skJoints(pp.p,pp.cfg);Q.push(figItem(J,pp.cfg,{lit,hl:[0,-.3],eyes:0,ir,bias:.1}));if(pp.slr)slrItem(Q,J,lit,pp.fl||0);if(pp.env){const h=J.arms[1].ht;envItem(Q,h,lit,J.fr,.5)}});
  // el muñeco
  if(ls.dollP){const J=dollJ(ls.dollP);ls.J=J;const inside=J.pel[2]>VIT.z0-.02&&J.pel[1]>VIT.base;Q.push(dollItem(J,{lit:ls.mode==='irf'?(q=>Math.min(.72,lit(q))):lit,lpos:ls.lpos||(ir?[K.c.x,K.c.y,K.c.z]:[.3,2.6,2.2]),bias:ls.dollBias??(inside?-.05:.05)}))}
  // el cable (cuando la cámara ya está en el suelo)
  if(ls.fallen>=1){const cam=[FCAM.x-Math.sin(FCAM.yaw)*.12,.04,FCAM.z-Math.cos(FCAM.yaw)*.12];const h=ls.cable&&ls.cable.hand;const mid=h?[h[0]+.05,.012,h[2]+.12]:[-1.55,.012,.6];
    const pts=[CBOX,[SX0+.08,.02,.45],[-1.72,.012,.52],...(h?[h,mid]:[mid]),[-1.35,.012,.78],cam];lineItem(Q,pts,[30,30,30],.011,{bias:.2})}
  else lineItem(Q,[CBOX,vA(CBOX,[0,.25,0]),vA(CLOOP,[0,0,.02]),[SX0+.02,1.6,.3],[SX0+.02,2.42,.18]],[32,32,32],.011,{bias:.05});
  cube(Q,S0,SX0,SX0+.05,CBOX[1]-.05,CBOX[1]+.05,CBOX[2]-.06,CBOX[2]+.06,[200,198,190]);
  return {QB,Q,env,lit}}
// una caja de cristal (tapa y laterales casi transparentes, con brillos)
function glassQuad(Q,P4,lit,o={}){Q.push({p:P4,c:[200,214,220],a:o.a??.07,bias:o.bias||0,nocull:1,f:(g,K,it)=>{const s=P4.map(p=>K.P(...p));if(s.some(p=>!p))return;
  const L=clamp(lit(vM(P4[0],P4[2],.5)),0,1.2);g.strokeStyle=`rgba(235,240,240,${.22+.25*L})`;g.lineWidth=Math.max(.8,K.F*.003/it.d);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
  // un reflejo en diagonal
  const a=vM(s[0],s[1],.25),b=vM(s[3],s[2],.05),c=vM(s[0],s[1],.4),d=vM(s[3],s[2],.2);g.fillStyle=`rgba(255,255,255,${(o.sheen??.05)*(.4+L)})`;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.lineTo(b[0],b[1]);g.closePath();g.fill();if(o.post)o.post(g,K,it,s,L)}})}
function glassBox(Q,x0,x1,y0,y1,z0,z1,lit,o={}){glassQuad(Q,[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],lit,{bias:.04});glassQuad(Q,[[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0]],lit,{bias:.04});
  glassQuad(Q,[[x0,y1,z0],[x1,y1,z0],[x1,y0,z0],[x0,y0,z0]],lit,{bias:.04})}
function vitrineItems(Q,ls,lit,ir){const V=VIT,wood=[82,58,40],dk=wood.map(v=>v*.8);
  cube(Q,S0,V.x0-.02,V.x1+.02,0,V.base,V.z0-.02,V.z1,wood,{bias:-.02,front:(g,K,it)=>texQuad(g,K,[[V.x0-.02,V.base,V.z0-.021],[V.x1+.02,V.base,V.z0-.021],[V.x0-.02,0,V.z0-.021],[V.x1+.02,0,V.z0-.021]],240,90,x=>{x.fillStyle='rgb(96,68,46)';x.fillRect(0,0,240,90);
    x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=3;x.strokeRect(14,12,212,62);x.strokeStyle='rgba(255,230,200,.12)';x.strokeRect(17,15,206,56);
    // la cartela de la donación
    x.fillStyle='rgb(232,226,206)';x.fillRect(84,32,72,24);x.fillStyle='rgba(40,30,20,.85)';x.font='700 7px Inter';x.textAlign='center';x.fillText('MUÑECO · h. 1900',120,42);x.font='500 6px Inter';x.fillText('Donación anónima, 1997',120,51)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})});
  // el suelo de terciopelo y el fondo
  quadW(Q,[[V.x0,V.base+.002,V.z1],[V.x1,V.base+.002,V.z1],[V.x1,V.base+.002,V.z0],[V.x0,V.base+.002,V.z0]],[100,44,48],{bias:-.3});
  quadW(Q,[[V.x0,V.top,V.z1-.01],[V.x1,V.top,V.z1-.01],[V.x1,V.base,V.z1-.01],[V.x0,V.base,V.z1-.01]],[92,40,46],{bias:-.3});
  // el remate de arriba (con la luz por dentro)
  cube(Q,S0,V.x0-.025,V.x1+.025,V.top,V.cap,V.z0-.025,V.z1,wood,{bias:.05});
  const on=ls.mode==='lit'||ls.mode==='day'||ls.mode==='flashd';if(on)Q.push({p:[[V.x0+.05,V.top-.01,V.z0+.1],[V.x1-.05,V.top-.01,V.z0+.1],[V.x1-.05,V.top-.01,V.z1-.1]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const q=K.P(.3,V.top-.02,3.2);if(q)glowAt(g,q[0],q[1],K.F*.35/q[2],[255,240,210],.35)}});
  // postes de las esquinas
  [[V.x0,V.z0],[V.x1,V.z0],[V.x0,V.z1],[V.x1,V.z1]].forEach(([x,z])=>cube(Q,S0,x-.012,x+.012,V.base,V.top,z-.012,z+.012,dk,{bias:.03}));
  // cristales laterales
  glassQuad(Q,[[V.x0,V.top,V.z0],[V.x0,V.top,V.z1],[V.x0,V.base,V.z1],[V.x0,V.base,V.z0]],lit,{bias:-.05});glassQuad(Q,[[V.x1,V.top,V.z1],[V.x1,V.top,V.z0],[V.x1,V.base,V.z0],[V.x1,V.base,V.z1]],lit,{bias:-.05});
  // la puerta de cristal (gira sobre la bisagra derecha) con la cerradura de latón
  {const a=ls.door,e=doorEdge(a),z0=V.z0-.012;const P4=[[e[0],V.top-.01,e[1]-.0],[V.x1,V.top-.01,z0],[V.x1,V.base+.01,z0],[e[0],V.base+.01,e[1]]];
    glassQuad(Q,P4,lit,{bias:.0,a:.06,sheen:.07,post:(g,K,it,s,L)=>{const lk=K.P(...doorPt(a,V.x1-V.x0-.045,.98));if(lk){const r=K.F*.022/lk[2];g.fillStyle=rgbm([186,150,80],L*1.1+.1);g.fillRect(lk[0]-r*.6,lk[1]-r,r*1.2,r*2);g.fillStyle='rgba(10,8,6,.9)';g.beginPath();g.arc(lk[0],lk[1]-r*.2,r*.22,0,7);g.fill();g.fillRect(lk[0]-r*.08,lk[1]-r*.2,r*.16,r*.5)}
      // la huella de la mano en el cristal (desde la noche del final)
      if((ls.mo==='n3'&&ls.u>N3_HAND[0]+.2)||ls.mo==='morn'||ls.mo==='last'){const hp=K.P(...doorPt(a,V.x1-.36,VIT.base+.5));if(hp){const r=K.F*.03/hp[2];g.fillStyle=`rgba(230,235,235,${.18*clamp(L+.3,0,1)})`;g.beginPath();g.ellipse(hp[0],hp[1],r*.8,r,0,0,7);g.fill()}}}});
    const fr=[[e[0],V.top-.01,e[1]],[V.x1,V.top-.01,z0],[V.x1,V.base+.01,z0],[e[0],V.base+.01,e[1]],[e[0],V.top-.01,e[1]]];lineItem(Q,fr,[70,50,34],.022,{bias:.03});
    lineItem(Q,[vM(fr[0],fr[3],.0),vM(fr[0],fr[3],1)],[120,100,70],.008,{bias:.035})}
  // la sillita y la carta
  dollChair(Q,lit);
  if(ls.letterTop)envItem(Q,LET_POS,lit,null,0);
  if(ls.letterSeat){const p=DCHT(.02,DCH.seat+.004,.02);envItem(Q,p,lit,null,0,-.04)}}
// un sobre: encima de algo (plano) o en la mano (fr: marco del cuerpo)
function envItem(Q,c,lit,fr,tilt,bias=.06){const R=fr?fr.R:[Math.cos(.25),0,-Math.sin(.25)],F=fr?fr.F:[Math.sin(.25),0,Math.cos(.25)],U=fr?vN(vC([0,0,0],[0,1,0],1-tilt,F,tilt)):[0,1,0];
  const ax=fr?U:F;const P4=[vC(c,R,-.08,ax,.05),vC(c,R,.08,ax,.05),vC(c,R,.08,ax,-.05),vC(c,R,-.08,ax,-.05)];
  Q.push({p:P4,c:[236,232,222],bias,nocull:1,f:(g,K,it)=>{const s=P4.map(p=>K.P(...p));if(s.some(p=>!p))return;g.strokeStyle=rgbma([110,104,96],clamp(it.L,0,1.2),.7);g.lineWidth=Math.max(.6,K.F*.0015/it.d);
    g.beginPath();g.moveTo(s[0][0],s[0][1]);g.lineTo((s[2][0]+s[3][0])/2,(s[2][1]+s[3][1])/2);g.lineTo(s[1][0],s[1][1]);g.stroke()}})}
// ---------- los planos de la cámara 1 ----------
const [RC1,rc1]=OFF(W,H);
function salaFrame(g,ls,cam){const K=cam3r(cam);const M=salaWorld(ls,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
function cam1Shot(g,t,mo,u,o={}){const ls=sState(mo,u);let z=o.zoom||1;let cam=CAM1;if(mo==='n3'){cam=fallCam(u);if(ls.fallen>0)z=1}
  const {K}=salaFrame(rc1,ls,cam);let at=o.at||[.3,.9,3.0];
  const J=ls.J;if(at==='doll')at=J?vM(J.head,J.pel,.45):[.3,.7,3.25];else if(at==='head')at=J?J.head:[.3,.8,3.25];else if(at==='top')at=[.3,1.2,3.15];else if(at==='hands')at=J?vM(J.arms[0].ht,J.head,.35):[.3,.6,3.2];
  else if(at==='lock')at=[VIT.x0+.15,.95,VIT.z0];
  const src=digiZoom(RC1,K,at,z);const ir=ls.mode==='ir'||ls.mode==='irf';const falling=ls.fallen>0&&ls.fallen<1;
  cctv(g,src,t,{soft:falling?2.6:.6,con:ir?1.3:1.14,br:(ir?1.1:1.04),noise:ir?.18:.12,flash:ls.flash?.66*ls.flash:0});
  SHOT={kind:'cctv',cam:1,place:'SALA 2',date:DAYS[mo].date,sec:o.clock??ls.clock,zoom:z,ir:ir,audio:o.audio};return ls}
// ================== LA GARITA (cámara 2) ==================
// Cuartito del vigilante a la entrada del museo. Al fondo, la mesa contra la pared: el monitor de tubo con la CAM 1 en directo, el vídeo
// que graba (con su piloto rojo), el flexo, el libro de registro y el termo. El reloj de pared y el calendario de noviembre de 1997.
// La puerta, en la pared izquierda. La cámara 2 está arriba, en la esquina de delante a la derecha: ve al vigilante de espaldas y el monitor.
const GX0=-1.3,GX1=1.3,GZ0=0,GZ1=2.4,GH=2.5;
const CAM2B={x:1.12,y:2.28,z:.14};
const CAM2=aimCam(CAM2B,[-.25,.95,1.85],1000);
const DK2={x0:-1.2,x1:.62,z0:1.8,z1:2.38,h:.75};
const MON2={cx:-.12,y0:DK2.h+.02,z0:1.93,w:.42,h:.36};
const GDOOR={z0:.4,z1:1.25,h:2.02};
const GCH={x:-.4,z:1.5,yaw:.08};          // la silla del vigilante
const LAMP2=[-.86,1.12,2.06];
function garEnv(mode){const env={lights:[],amb:.05,fall:.5,tint:[1,1,1],max:1.4,mode};
  if(mode==='day'){env.lights.push({x:0,y:GH-.05,z:1.2,i:1.6,fall:.25});env.amb=.2}
  else{env.lights.push({x:LAMP2[0],y:LAMP2[1],z:LAMP2[2],i:1.5,fall:1.3,dir:vN([.35,-1,.05]),pw:1.2});env.lights.push({x:LAMP2[0],y:LAMP2[1],z:LAMP2[2],i:.35,fall:1.0});
    env.lights.push({x:MON2.cx,y:MON2.y0+.2,z:MON2.z0-.3,i:.32,fall:1.2});env.amb=.03}
  return env}
function garWallAlb(key,w,seed){return wallAlbedo(key,w,GH,(x,pw,ph)=>{x.fillStyle='rgb(198,200,186)';x.fillRect(0,0,pw,ph);for(let i=0;i<1200;i++){x.fillStyle=`rgba(70,66,56,${.03+.05*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*pw,hash(seed+i*6.7)*ph,1.5,1.5)}
  for(let i=0;i<50;i++){const px=hash(seed+i*3.7)*pw,py=hash(seed+i*5.1)*ph,r=20+hash(seed+i*2.3)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(110,100,80,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const zh=1.0*WPX;x.fillStyle='rgb(104,116,100)';x.fillRect(0,ph-zh,pw,zh);x.fillStyle='rgba(30,36,30,.5)';x.fillRect(0,ph-zh-2,pw,3)})}
function calTex97(day){return txc('cal97_'+day,200,275,(x,w,h)=>{x.fillStyle='#f4f1e6';x.fillRect(0,0,w,h);x.fillStyle='#7a2a24';x.fillRect(0,0,w,70);x.fillStyle='#fff';x.font='bold 24px Inter';x.textAlign='center';x.fillText('NOVIEMBRE',w/2,32);x.font='bold 22px Inter';x.fillText('1997',w/2,60);
  x.font='15px Inter';for(let r=0;r<6;r++)for(let c=0;c<7;c++){const n=r*7+c-4;if(n>=1&&n<=30){x.fillStyle=c===6?'#c01818':'#333';x.fillText(String(n),20+c*27,98+r*28);if(n<day){x.strokeStyle='rgba(30,30,120,.7)';x.lineWidth=2;x.beginPath();x.moveTo(10+c*27,88+r*28);x.lineTo(30+c*27,102+r*28);x.stroke()}}}})}
function clockFace2(x,sec){x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
  const h=Math.floor(sec/3600)%12,m=Math.floor(sec/60)%60,s=sec%60;const ha=(h+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();
  x.strokeStyle='#b02020';x.lineWidth=2;const sa=Math.floor(s)/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
// ---------- lo que se ve en el monitor: la CAM 1 en directo, recortada a 4:3 ----------
const [MONF,monf]=OFF(W,H),[MON43,mon43]=OFF(480,360);
function monFeed(t,mo,u){const ls=sState(mo,u);const cam=mo==='n3'?fallCam(u):CAM1;salaFrame(rc1,ls,cam);const ir=ls.mode==='ir'||ls.mode==='irf';cctv(monf,RC1,t,{soft:1.6,con:ir?1.3:1.14,br:ir?1.12:1.05,noise:.2,vig:.3});
  const K=cam3(CAM1),q=K.P(.3,.85,3.1)||[W/2,H/2];const cy=clamp(q[1]-405,0,H-810);mon43.drawImage(MONF,0,cy,W,810,0,0,480,360);
  mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.textAlign='left';mon43.fillText('CAM 1',16,30);mon43.textAlign='right';mon43.fillText(hmsStr(ls.clock),464,30);mon43.textAlign='left';return ls}
// ---------- el vigilante ----------
function garSeat(o={}){const c=GCH,fr=skFrame(c.yaw);const p={x:c.x,z:c.z+.05,yaw:c.yaw,py:.6,pitch:o.pitch??-.04,hunch:o.hunch??.08,hy:o.hy||0,hp:o.hp??.1,
  feet:[[c.x-.13,.075,c.z+.45],[c.x+.13,.075,c.z+.43]],knee:[[0,.3,1],[0,.3,1]],hands:[[c.x-.2,DK2.h+.03,DK2.z0+.06],[c.x+.18,DK2.h+.03,DK2.z0+.05]]};return p}
function guardGar(mo,u){let p;const MONC=[MON2.cx,MON2.y0+.2,MON2.z0];
  if(mo==='set2'){p=garSeat({hp:.35});const k=ez(u,.8,1.3);lookAt(p,vM([-.6,DK2.h,DK2.z0+.15],MONC,k),1,GUARDC);p.hands[1]=vM([-.5,DK2.h+.03,DK2.z0+.12],[GCH.x+.18,DK2.h+.03,DK2.z0+.08],k)}
  else if(mo==='wrist'){p=garSeat();lookAt(p,vM(MONC,[-1.0,1.6,.95],ez(u,.5,1.1)),1,GUARDC);p.tw=-.25*ez(u,.5,1.1)}
  else{p=garSeat();const lean=ez(u,N3_STAND[0]+.2,N3_STAND[1]+.3);p.pitch=lerp(-.04,.22,lean);p.hunch=lerp(.08,.2,lean);lookAt(p,MONC,1,GUARDC);
    p.hands=[[GCH.x-.18,DK2.h+.03,DK2.z0+.06+.05*lean],[GCH.x+.18,DK2.h+.03,DK2.z0+.06+.06*lean]]}
  return p}
// el director entra por la puerta con las dos muñecas escayoladas (u de la línea 8)
const DW_IN=mkPath([[GX0-.4,.85],[GX0+.35,.85],[-.75,.95]]);
function directorGar(u){const k=ez(u,0,1.3),G=gait(DW_IN,DW_IN.L*k,DIRC,{step:.6});const p=walkP(G);p.yaw=lerpAng(G.yaw,Math.atan2(GCH.x-(-.75),GCH.z-.95),ez(u,1.1,1.6));
  const J0=skJoints(p,DIRC),F=J0.fr.F,R=J0.fr.R;p.hands=[vC(J0.chest,F,.2,R,.06,[0,1,0],-.06),vC(J0.chest,F,.22,R,-.05,[0,1,0],-.12)];p.elb=[vC([0,0,0],R,-.5,[0,1,0],-1,F,-.2),vC([0,0,0],R,.5,[0,1,0],-1,F,-.2)];
  p.hdir=[vN(vC([0,0,0],R,.6,F,1)),vN(vC([0,0,0],R,-.6,F,1))];lookAt(p,[GCH.x,1.15,GCH.z],ez(u,1.2,1.7),DIRC);return p}
// ---------- el mundo de la garita ----------
function garWorld(mo,u,K,o={}){const mode=DAYS[mo].mode,env=garEnv(mode),lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.1,.02,1.3);const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall(key,alb,P,env);
  const day=parseInt(DAYS[mo].date),clk=DAYS[mo].s0+u;
  // suelo de terrazo, paredes y techo
  for(let x=GX0;x<GX1-1e-6;x+=.4)for(let z=GZ0;z<GZ1-1e-6;z+=.4){const x2=Math.min(GX1,x+.4),z2=Math.min(GZ1,z+.4);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[150,142,128].map(v=>v*(.95+.08*hash(x*5+z*11))),{f:tileF(1,1,'rgba(0,0,0,.2)')})}
  quadW(QB,[[GX0,GH,GZ1],[GX1,GH,GZ1],[GX1,GH,GZ0],[GX0,GH,GZ0]],[196,196,190]);
  const wall=(key,alb,P,c4)=>{const b=LB(key,alb,P);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('gback',garWallAlb('gback',GX1-GX0,11),(i,j)=>[GX0+i/WPX,GH-j/WPX,GZ1],[[GX0,GH,GZ1],[GX1,GH,GZ1],[GX0,0,GZ1],[GX1,0,GZ1]]);
  wall('gleft',garWallAlb('gleft',GZ1-GZ0,13),(i,j)=>[GX0,GH-j/WPX,GZ0+i/WPX],[[GX0,GH,GZ0],[GX0,GH,GZ1],[GX0,0,GZ0],[GX0,0,GZ1]]);
  wall('gright',garWallAlb('gright',GZ1-GZ0,17),(i,j)=>[GX1,GH-j/WPX,GZ1-i/WPX],[[GX1,GH,GZ1],[GX1,GH,GZ0],[GX1,0,GZ1],[GX1,0,GZ0]]);
  // la puerta (pared izquierda): abierta cuando entra el director
  {const open=mo==='wrist'?ez(u,-.5,.2)*(1-ez(u,3.6,4.4)):0,a=open*1.3,hz=GDOOR.z0,len=GDOOR.z1-GDOOR.z0;const fz=hz+Math.cos(a)*len,fx=GX0+Math.sin(a)*len;
    quadW(QB,[[GX0+.002,GDOOR.h,GDOOR.z1],[GX0+.002,GDOOR.h,GDOOR.z0],[GX0+.002,0,GDOOR.z0],[GX0+.002,0,GDOOR.z1]],open>0?[30,30,28]:[60,48,36],{bias:.05});
    if(open>0)quadW(QB,[[GX0-.6,0,GDOOR.z1],[GX0-.6,0,GDOOR.z0],[GX0-.6,GDOOR.h,GDOOR.z0],[GX0-.6,GDOOR.h,GDOOR.z1]],[150,146,136],{bias:-1});
    quadW(Q,[[GX0+.01,GDOOR.h,hz],[fx+.01,GDOOR.h,fz],[fx+.01,0,fz],[GX0+.01,0,hz]],[126,100,74],{bias:.05,nocull:1});
    lineItem(Q,[[fx+.05,1.02,lerp(hz,fz,.92)],[fx+.06,1.02,lerp(hz,fz,.86)]],[200,190,150],.02,{bias:.08})}
  // reloj (la misma hora que el grabador), calendario, cuadro de llaves
  QB.push({p:[[.2,2.1,GZ1-.01],[.5,2.1,GZ1-.01],[.5,1.8,GZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.22,2.12,GZ1-.01],[.48,2.12,GZ1-.01],[.22,1.86,GZ1-.01],[.48,1.86,GZ1-.01]],200,200,x=>clockFace2(x,clk),{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[.82,1.6,GZ1-.01],[1.14,1.6,GZ1-.01],[1.14,1.16,GZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.82,1.6,GZ1-.01],[1.14,1.6,GZ1-.01],[.82,1.16,GZ1-.01],[1.14,1.16,GZ1-.01]],200,275,x=>x.drawImage(calTex97(day),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[GX0+.01,1.75,1.55],[GX0+.01,1.75,1.95],[GX0+.01,1.4,1.95]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[GX0+.01,1.75,1.55],[GX0+.01,1.75,1.95],[GX0+.01,1.4,1.55],[GX0+.01,1.4,1.95]],160,140,x=>{x.fillStyle='#7a5a3c';x.fillRect(0,0,160,140);
    for(let r=0;r<3;r++)for(let c=0;c<5;c++){x.fillStyle='#d8c890';x.beginPath();x.arc(20+c*30,24+r*42,3,0,7);x.fill();if(hash(r*5+c)>.3){x.fillStyle='#b8b0a0';x.fillRect(17+c*30,28+r*42,6,16);x.fillStyle='#c04030';x.fillRect(16+c*30,42+r*42,8,6)}}},{L:clamp(it.L,0,1.1),fk:0,fc:[0,0,0]})});
  // la mesa
  const wood=[140,104,72];cube(Q,S0,DK2.x0,DK2.x1,DK2.h-.035,DK2.h,DK2.z0,DK2.z1,wood);cube(Q,S0,DK2.x0+.02,-.7,0,DK2.h-.035,DK2.z0+.02,DK2.z1-.02,wood.map(v=>v*.9));cube(Q,S0,DK2.x1-.04,DK2.x1,0,DK2.h-.035,DK2.z0+.02,DK2.z1-.02,wood.map(v=>v*.88));
  cube(Q,S0,-.7,DK2.x1-.04,.15,DK2.h-.035,DK2.z1-.05,DK2.z1-.03,wood.map(v=>v*.7),{bias:-.12});
  // el monitor de tubo con la CAM 1
  {const M=MON2,mx0=M.cx-M.w/2,mx1=M.cx+M.w/2,my1=M.y0+M.h;cube(Q,S0,mx0,mx1,M.y0,my1,M.z0,M.z0+.12,[190,186,172]);cube(Q,S0,mx0+.07,mx1-.07,M.y0+.04,my1-.05,M.z0+.12,M.z0+.4,[176,172,158]);
    const on=!o.noMon;if(on)monFeed(o.t||0,o.monMo,o.monU??u);
    Q.push({p:[[mx0+.03,my1-.03,M.z0-.003],[mx1-.03,my1-.03,M.z0-.003],[mx1-.03,M.y0+.06,M.z0-.003],[mx0+.03,M.y0+.06,M.z0-.003]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
      const P4=[[mx0+.035,my1-.035,M.z0-.004],[mx1-.035,my1-.035,M.z0-.004],[mx0+.035,M.y0+.065,M.z0-.004],[mx1-.035,M.y0+.065,M.z0-.004]];
      texQuad(g,K,P4,480,360,x=>{x.fillStyle='#0b0d0c';x.fillRect(0,0,480,360);if(on)x.drawImage(MON43,0,0);const gl=x.createLinearGradient(0,0,480,360);gl.addColorStop(0,'rgba(255,255,255,.08)');gl.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,480,360)},{L:1,fk:0,fc:[0,0,0]});
      const c=K.P(M.cx,M.y0+.2,M.z0-.01);if(c&&on)glowAt(g,c[0],c[1],K.F*.35/c[2],[210,230,220],.2)}});
    Q.push({p:[[mx1-.05,M.y0+.03,M.z0-.01],[mx1-.04,M.y0+.03,M.z0-.01],[mx1-.05,M.y0+.04,M.z0-.01]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const p=K.P(mx1-.05,M.y0+.035,M.z0-.012);if(p)glowAt(g,p[0],p[1],K.F*.03/p[2],[90,255,120],.9)}})}
  // el vídeo que graba (piloto rojo y contador)
  cube(Q,S0,.16,.56,DK2.h,DK2.h+.09,1.95,2.3,[44,44,46],{front:(g,K,it)=>{texQuad(g,K,[[.18,DK2.h+.08,1.949],[.54,DK2.h+.08,1.949],[.18,DK2.h+.01,1.949],[.54,DK2.h+.01,1.949]],380,70,x=>{x.fillStyle='#262628';x.fillRect(0,0,380,70);x.fillStyle='#0a1a10';x.fillRect(200,16,150,38);x.fillStyle='#5dff8a';x.font='bold 30px monospace';x.fillText(hmsStr(clk).slice(0,5),210,46);x.fillStyle='#3a3a3c';x.fillRect(20,28,150,10);if(Math.floor(clk*1.6)%2===0){x.fillStyle='#ff3030';x.beginPath();x.arc(185,35,5,0,7);x.fill()}},{L:1,fk:0,fc:[0,0,0]})}});
  // el flexo
  {const b=[LAMP2[0]-.05,DK2.h,LAMP2[2]+.12];cylItem(Q,b[0],b[2],DK2.h,DK2.h+.02,.07,.07,[40,40,42],{lit});const el=[b[0]+.02,DK2.h+.3,b[2]-.02];lineItem(Q,[[b[0],DK2.h+.02,b[2]],el,[LAMP2[0],LAMP2[1]+.05,LAMP2[2]]],[46,46,48],.014,{bias:.03});
    const on=mode!=='day';cylItem(Q,LAMP2[0],LAMP2[2],LAMP2[1]-.04,LAMP2[1]+.06,.08,.03,[60,90,70],{lit,top:false,bias:.05,post:(g,K)=>{if(on){const q=K.P(LAMP2[0],LAMP2[1]-.05,LAMP2[2]);if(q)glowAt(g,q[0],q[1],K.F*.25/q[2],[255,236,200],.5)}}})}
  // el libro de registro, el bolígrafo y el termo
  quadW(Q,[[-.74,DK2.h+.004,1.86],[-.42,DK2.h+.004,1.86],[-.42,DK2.h+.004,2.1],[-.74,DK2.h+.004,2.1]],[226,222,206],{bias:.03,f:(g,K,it)=>{g.strokeStyle='rgba(40,40,80,.45)';g.lineWidth=1;for(let i=1;i<9;i++){const a=K.P(-.72,DK2.h+.005,1.86+i*.026),b=K.P(-.44,DK2.h+.005,1.86+i*.026);if(a&&b){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  cylItem(Q,.42,2.25,DK2.h+.09,DK2.h+.38,.045,.045,[150,40,36],{lit,bias:.02});
  // la silla de oficina
  {const cs=GCH,cr=[Math.cos(cs.yaw),0,-Math.sin(cs.yaw)],cf=[Math.sin(cs.yaw),0,Math.cos(cs.yaw)],CP=(r,y,f)=>[cs.x+cr[0]*r+cf[0]*f,y,cs.z+cr[2]*r+cf[2]*f];
    for(let i=0;i<5;i++){const a=i/5*Math.PI*2+cs.yaw,e=[cs.x+Math.sin(a)*.3,.06,cs.z+Math.cos(a)*.3];lineItem(Q,[[cs.x,.08,cs.z],e],[34,34,36],.03);obox(Q,e[0],e[2],a,.05,.03,0,.05,[20,20,22])}
    lineItem(Q,[[cs.x,.08,cs.z],[cs.x,.42,cs.z]],[60,60,64],.04);obox(Q,cs.x,cs.z,cs.yaw,.46,.46,.42,.49,[52,58,70]);
    const bk=[CP(-.21,.55,-.24),CP(.21,.55,-.24),CP(.21,.98,-.27),CP(-.21,.98,-.27)];quadW(Q,bk,[48,54,66],{bias:-.05});quadW(Q,[bk[1],bk[0],bk[3],bk[2]],[40,46,56],{bias:-.05})}
  // las personas
  const ir=false;{const J=skJoints(guardGar(mo,u),GUARDC);Q.push(figItem(J,GUARDC,{lit,hl:[0,-.3],eyes:0,bias:.02}))}
  if(mo==='wrist'&&u>.05){const J=skJoints(directorGar(u),DIRC);Q.push(figItem(J,DIRC,{lit,hl:[0,-.3],eyes:0,bias:.1}));castsItem(Q,J,lit)}
  return {QB,Q,env}}
const [RC2,rc2]=OFF(W,H);
function cam2Shot(g,t,mo,u,o={}){const K=cam3(CAM2);const M=garWorld(mo,u,K,{t,monMo:o.monMo,monU:o.monU});rc2.fillStyle='#000';rc2.fillRect(0,0,W,H);drawWorld(rc2,K,M.QB,M.env);drawWorld(rc2,K,M.Q,M.env);
  let at=o.at||[-.2,1.0,1.9];if(at==='mon')at=[MON2.cx,MON2.y0+.2,MON2.z0];const z=o.zoom||1;const src=digiZoom(RC2,K,at,z);
  cctv(g,src,t,{soft:.6,con:1.16,br:DAYS[mo].mode==='day'?1.04:1.12,noise:DAYS[mo].mode==='day'?.12:.16});
  SHOT={kind:'cctv',cam:2,place:'GARITA',date:DAYS[mo].date,sec:DAYS[mo].s0+u,zoom:z,ir:false};}
// ================== INSERTOS: Key West (recreación), las cartas, el libro de la garita y la caja, las doce fotos ==================
const [INS,ins]=OFF(W,H);
// paso de vídeo casero: color apagado, ruido, líneas y viñeta (no es la cámara de seguridad)
function vhsPass(g,src,t,o={}){g.save();g.filter=`blur(${o.soft??.7}px) saturate(${o.sat??.55}) sepia(${o.sep??0}) contrast(${o.con??1.08}) brightness(${o.br??1})`;g.drawImage(src,(o.dx||0),(o.dy||0),W,H);g.filter='none';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.12;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*70)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,70);
  if(hash(fi*2.3)>.93){const y=(hash(fi*3.7)*H)|0;g.drawImage(g.canvas,0,y,W,14,(hash(fi)-.5)*26,y,W,14)}
  const vg=g.createRadialGradient(W/2,H*.52,H*.22,W/2,H*.52,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.6})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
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
function stampRec(x,cx,cy,a,rot=-.12){x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=a;x.strokeStyle='rgb(170,40,40)';x.lineWidth=5;x.strokeRect(-150,-38,300,76);x.font='700 40px Inter';x.fillStyle='rgb(170,40,40)';x.textAlign='center';x.fillText('RECREACIÓN',0,15);x.restore()}
// texto a mano que aparece letra a letra (k de 0 a 1); devuelve dónde acaba
function writeOn(x,txt,X,Y,k,font,col,jit=1,seed=1){x.font=font;x.fillStyle=col;x.textAlign='left';const n=Math.floor(txt.length*clamp(k)+1e-4);let px=X;
  for(let i=0;i<txt.length;i++){const w=x.measureText(txt[i]).width;if(i<n){x.save();x.translate(px,Y+(hash(seed+i*1.3)-.5)*2*jit);x.rotate((hash(seed+i*2.7)-.5)*.05*jit);x.fillText(txt[i],0,0);x.restore()}px+=w}return px}
// matriz de cámara de inserto: escala s alrededor del punto (fx,fy) del lienzo, puesto en (cx,cy)
function insXf(x,fx,fy,cx,cy,s,rot=0){x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.translate(-fx,-fy)}

// ---------- 1) Key West: el atlas y el cuaderno («Robert did it») ----------
const MPW=900,MPH=1250,[MAP,mapc]=OFF(MPW,MPH);let MAP_OK=0;
const MPK=88,mp=(lon,lat)=>[30+(lon+88.4)*MPK,220+(31.5-lat)*MPK*1.12];
const FL_SH=[[-87.6,31.0],[-85.0,31.0],[-85.0,30.75],[-84.85,30.7],[-82.2,30.57],[-82.05,30.75],[-81.45,30.72],[-81.3,30.2],[-81.15,29.6],[-80.7,28.75],[-80.55,28.4],[-80.6,28.0],[-80.35,27.4],[-80.05,26.75],[-80.1,26.0],[-80.3,25.45],[-80.45,25.2],[-80.85,25.15],[-81.15,25.2],[-81.3,25.7],[-81.75,25.95],[-81.95,26.5],[-82.25,26.85],[-82.65,27.45],[-82.75,27.95],[-82.65,28.45],[-82.75,28.95],[-83.1,29.2],[-83.6,29.85],[-84.1,30.05],[-84.4,29.92],[-85.0,29.65],[-85.35,29.7],[-85.5,30.0],[-86.3,30.38],[-87.2,30.35],[-87.5,30.28],[-87.6,30.5]];
const NB_SH=[[-88.6,31.7],[-80.9,31.7],[-81.2,31.2],[-81.45,30.72],[-82.05,30.75],[-82.2,30.57],[-84.85,30.7],[-85.0,31.0],[-87.6,31.0],[-87.6,30.5],[-87.5,30.28],[-88.0,30.4],[-88.6,30.3]];
const CU_SH=[[-85.2,21.6],[-84.95,21.86],[-84.3,22.6],[-83.4,22.95],[-82.4,23.15],[-81.6,23.15],[-80.6,23.05],[-79.6,22.7],[-78.0,22.3],[-78.0,21.0],[-85.2,21.0]];
const KEYS=[[-80.42,25.18],[-80.55,25.03],[-80.72,24.9],[-80.9,24.78],[-81.08,24.7],[-81.28,24.66],[-81.45,24.63],[-81.6,24.6],[-81.78,24.56]];
const KW=mp(-81.78,24.56);
function buildMap(){if(MAP_OK)return;MAP_OK=1;const x=mapc;x.save();paperClip(x,MPW,MPH,'rgb(238,232,214)',41);
  const sea='rgb(196,210,212)',land='rgb(236,226,196)',poly=(S,fill,stroke)=>{x.beginPath();S.forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.fillStyle=fill;x.fill();if(stroke){x.strokeStyle=stroke;x.lineWidth=2;x.stroke()}};
  x.fillStyle=sea;x.fillRect(30,180,MPW-60,MPH-300);
  // líneas de costa repetidas (estilo atlas antiguo)
  [FL_SH,NB_SH,CU_SH].forEach(S=>{for(let r=4;r>=1;r--){x.save();x.beginPath();S.forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.strokeStyle=`rgba(90,120,130,${.12/r})`;x.lineWidth=r*9;x.stroke();x.restore()}});
  poly(NB_SH,'rgb(226,216,186)','rgba(70,60,50,.8)');poly(CU_SH,'rgb(226,216,186)','rgba(70,60,50,.8)');poly(FL_SH,land,'rgba(60,50,40,.9)');
  // la frontera del estado (discontinua)
  x.save();x.setLineDash([10,6]);x.strokeStyle='rgba(120,40,40,.75)';x.lineWidth=2;x.beginPath();FL_SH.slice(0,7).forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();x.restore();
  // los cayos
  x.strokeStyle='rgba(60,50,40,.55)';x.lineWidth=1.5;x.beginPath();KEYS.forEach(([a,b],i)=>{const q=mp(a,b);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();
  KEYS.forEach(([a,b],i)=>{const q=mp(a,b);x.fillStyle=land;x.strokeStyle='rgba(60,50,40,.9)';x.lineWidth=1.5;x.beginPath();x.ellipse(q[0],q[1],7+hash(i)*5,3.5,-.35,0,7);x.fill();x.stroke()});
  // meridianos y paralelos
  x.strokeStyle='rgba(80,90,100,.25)';x.lineWidth=1;x.font='16px Bask';x.fillStyle='rgba(60,60,70,.7)';
  for(let lon=-88;lon<=-80;lon+=2){const a=mp(lon,31.4),b=mp(lon,21.6);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.textAlign='center';x.fillText(`${-lon}° O`,a[0],196)}
  for(let lat=22;lat<=30;lat+=2){const a=mp(-88.3,lat),b=mp(-78.2,lat);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.textAlign='left';x.fillText(`${lat}° N`,a[0]+4,a[1]-4)}
  // rótulos
  x.fillStyle='rgba(40,34,28,.9)';x.textAlign='center';x.font='700 40px Bask';const fl=mp(-81.65,28.3);'FLORIDA'.split('').forEach((c,i)=>x.fillText(c,fl[0]-108+i*36,fl[1]));
  x.font='italic 26px Bask';x.fillStyle='rgba(40,70,90,.8)';const gm=mp(-85.6,27.1);x.fillText('GOLFO',gm[0],gm[1]);x.fillText('DE MÉXICO',gm[0],gm[1]+32);
  x.save();const at=mp(-78.95,28.6);x.translate(...at);x.rotate(-Math.PI/2);x.font='italic 22px Bask';x.fillText('OCÉANO ATLÁNTICO',0,0);x.restore();
  x.font='700 28px Bask';x.fillStyle='rgba(40,34,28,.8)';const cu=mp(-80.9,22.2);x.fillText('CUBA',cu[0],cu[1]);x.font='20px Bask';const ga=mp(-84.0,31.3);x.fillText('GEORGIA',ga[0],ga[1]);const al=mp(-87.4,31.3);x.fillText('ALABAMA',al[0],al[1]);
  [['Tallahassee',-84.28,30.44,1,-1],['Tampa',-82.46,27.95,1,1],['Miami',-80.19,25.77,-1,1],['Key West',-81.78,24.56,1,1]].forEach(([n,a,b,sd,vs])=>{const q=mp(a,b);x.fillStyle='rgb(30,26,22)';x.beginPath();x.arc(q[0],q[1],5,0,7);x.fill();
    x.font=(n==='Key West'?'700 ':'')+'21px Bask';x.textAlign=sd>0?'left':'right';x.fillText(n,q[0]+sd*10,q[1]+(vs>0?24:-10))});
  // cabecera de la página
  x.fillStyle='rgb(40,34,28)';x.font='700 24px Inter';x.textAlign='left';x.fillText('ATLAS ESCOLAR',40,84);x.textAlign='right';x.font='500 20px Inter';x.fillText('AMÉRICA DEL NORTE · FLORIDA',860,84);x.fillRect(40,98,820,3);
  x.textAlign='left';x.font='italic 22px Bask';x.fillText('Escala 1 : 4 000 000',40,138);x.fillRect(40,1120,180,6);x.fillStyle='rgb(238,232,214)';x.fillRect(130,1121,90,4);x.fillStyle='rgb(40,34,28)';x.font='18px Bask';x.fillText('0',36,1148);x.fillText('100 km',196,1148);
  x.textAlign='center';x.font='20px Bask';x.fillText('— 47 —',450,1200);x.restore()}
// el cuaderno: tres renglones de lápiz de un niño (recreación)
const NBW=900,NBH=1200,[NBK,nbk]=OFF(NBW,NBH);let NBK_OK=0;
const NB_LINES=['Robert did it.','Robert did it.','It was Robert!'],NB_Y0=360,NB_LH=96;
function buildNb(){if(NBK_OK)return;NBK_OK=1;const x=nbk;x.save();paperClip(x,NBW,NBH,'rgb(240,238,226)',57);
  x.strokeStyle='rgba(90,130,170,.45)';x.lineWidth=2;for(let y=NB_Y0-NB_LH+8;y<NBH-40;y+=NB_LH/2){x.beginPath();x.moveTo(0,y);x.lineTo(NBW,y);x.stroke()}
  x.strokeStyle='rgba(200,70,70,.55)';x.beginPath();x.moveTo(120,0);x.lineTo(120,NBH);x.stroke();
  [260,600,940].forEach(y=>{x.fillStyle='rgb(46,34,24)';x.beginPath();x.arc(50,y,16,0,7);x.fill()});
  x.font='500 22px Inter';x.fillStyle='rgba(60,60,80,.55)';x.textAlign='left';x.fillText('NAME ____________________',150,120);x.fillText('DATE ________',620,120);
  // las dos primeras líneas ya escritas (lápiz gris, apretando)
  for(let i=0;i<2;i++)writeOn(x,NB_LINES[i],160+i*6,NB_Y0+i*NB_LH,1,'88px Kid','rgba(54,54,60,.86)',2.2,i*17+3);
  x.restore()}
const MP_CIRC=[.3,1.05],MP_PUSH=[.55,3.1],MP_TAG=[2.85,3.75],MP_CUT=3.88,NB_WRITE=[4.55,6.4];
function mapShot(g,t){const u=t-LT(1);tableBG(ins);
  if(u<MP_CUT){buildMap();const k=ez(u,MP_PUSH[0],MP_PUSH[1]);const s=lerp(.98,2.0,k),fx=lerp(MPW/2,KW[0]-20,k),fy=lerp(MPH/2,KW[1]+30,k);
    ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(-.025,-.01,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(MAP,0,0);ins.shadowColor='transparent';
    // el círculo de rotulador rojo alrededor de Key West
    const kc=seg01(u,MP_CIRC[0],MP_CIRC[1]);if(kc>0){ins.strokeStyle='rgba(196,28,28,.88)';ins.lineWidth=5.5;ins.lineCap='round';ins.beginPath();
      for(let i=0;i<=64*kc;i++){const a=-2.2+i/64*6.9,r=1+.07*Math.sin(i*.37);ins.lineTo(KW[0]+Math.cos(a)*62*r,KW[1]+6+Math.sin(a)*38*r)}ins.stroke()}
    const kt=seg01(u,MP_TAG[0],MP_TAG[1]);if(kt>0){writeOn(ins,'Robert · 1904',KW[0]-170,KW[1]+100,kt,'700 46px Hand','rgba(196,28,28,.92)',1,9)}
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'ARCHIVO',sub:'KEY WEST (FLORIDA) · 1904'};return}
  buildNb();const v=u-MP_CUT,k=ez(v,0,3.4);const s=lerp(1.02,1.32,k),fy=lerp(NBH*.45,NB_Y0+NB_LH*1.2,k);
  ins.save();insXf(ins,NBW/2,fy,W/2,H*.47,s,-.04);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NBK,0,0);ins.shadowColor='transparent';
  writeOn(ins,NB_LINES[2],172,NB_Y0+2*NB_LH,seg01(u,NB_WRITE[0],NB_WRITE[1]),'88px Kid','rgba(48,48,56,.9)',2.2,41);
  stampRec(ins,640,NB_Y0+3*NB_LH+90,.85*ez(u,NB_WRITE[1]-.2,NB_WRITE[1]+.1),-.1);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.75});SHOT={kind:'ins',label:'RECREACIÓN',sub:'«LO HIZO ROBERT»'}}

// ---------- 2) el museo: el cartel del permiso y la pared de cartas (recreación) ----------
const CDW=760,CDH=520,[CRD,crd]=OFF(CDW,CDH);let CRD_OK=0;
function buildCard(){if(CRD_OK)return;CRD_OK=1;const x=crd;x.fillStyle='rgb(30,24,18)';x.fillRect(0,0,CDW,CDH);x.fillStyle='rgb(240,236,224)';x.fillRect(18,18,CDW-36,CDH-36);
  x.strokeStyle='rgba(40,34,28,.6)';x.lineWidth=2;x.strokeRect(40,40,CDW-80,CDH-80);x.fillStyle='rgb(36,30,26)';x.textAlign='center';
  x.font='700 50px Bask';x.fillText('PLEASE',CDW/2,140);x.font='700 58px Bask';x.fillText('ASK PERMISSION',CDW/2,222);x.font='700 44px Bask';x.fillText('BEFORE TAKING',CDW/2,300);x.fillText('A PHOTOGRAPH',CDW/2,358);
  x.font='italic 28px Bask';x.fillStyle='rgba(36,30,26,.8)';x.fillText('Thank you.',CDW/2,430)}
const LWW=1500,LWH=2300,[LWL,lwl]=OFF(LWW,LWH);let LWL_OK=0;
const LT_MAIN={x:750,y:1150,w:600,h:700,rot:.035};
const LET_TXT=['Dear Robert,','I am sorry I took your','picture without asking.','Please forgive me','and let us be.','                   — J.'];
function buildWall(){if(LWL_OK)return;LWL_OK=1;const x=lwl;x.fillStyle='rgb(54,62,56)';x.fillRect(0,0,LWW,LWH);
  for(let i=0;i<4000;i++){x.fillStyle=`rgba(${hash(i)>.5?255:0},${hash(i)>.5?255:0},${hash(i)>.5?255:0},.03)`;x.fillRect(hash(i*3.1)*LWW,hash(i*7.7)*LWH,3,3)}
  const paper=(cx,cy,w,h,rot,kind,seed)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=14;x.shadowOffsetY=6;
    const col=kind===0?'rgb(232,226,206)':kind===1?'rgb(244,242,232)':kind===2?'rgb(214,200,170)':'rgb(236,232,220)';x.fillStyle=col;x.fillRect(-w/2,-h/2,w,h);x.shadowColor='transparent';
    if(kind===1){x.strokeStyle='rgba(90,130,170,.35)';x.lineWidth=1.5;for(let y=-h/2+40;y<h/2-10;y+=26){x.beginPath();x.moveTo(-w/2,y);x.lineTo(w/2,y);x.stroke()}}
    if(kind===0){x.strokeStyle='rgba(120,100,70,.35)';x.beginPath();x.moveTo(-w/2,-h/2);x.lineTo(0,h*.08);x.lineTo(w/2,-h/2);x.stroke();x.fillStyle='rgba(150,60,50,.6)';x.fillRect(w/2-62,-h/2+14,46,52)}
    const ink=hash(seed*1.7)>.5?'rgba(30,40,110,.55)':'rgba(30,30,36,.55)';if(kind!==0)fakeText(x,-w/2+24,-h/2+44,w-48,Math.max(2,Math.floor((h-70)/26)),26,seed,null,ink);else fakeText(x,-w*.2,0,w*.55,3,24,seed,null,ink);
    x.fillStyle=['rgb(190,40,40)','rgb(40,90,170)','rgb(230,190,40)','rgb(60,150,80)'][(hash(seed*5.3)*4)|0];x.beginPath();x.arc(0,-h/2+14,9,0,7);x.fill();x.restore()};
  let n=0;for(let gy=0;gy<11;gy++)for(let gx=0;gx<7;gx++){const cx=gx*230+60+hash(n*3.3)*80,cy=gy*220+60+hash(n*5.9)*70,kind=(hash(n*2.1)*4)|0,w=kind===0?260:kind===3?220:200+hash(n)*60,h=kind===0?160:kind===3?150:240+hash(n*7)*80;
    if(Math.abs(cx-LT_MAIN.x)<330&&Math.abs(cy-LT_MAIN.y)<380&&hash(n*9.9)>.3){n++;continue}paper(cx,cy,w,h,(hash(n*4.4)-.5)*.5,kind,n+1);n++}
  // la carta legible (en inglés, recreación)
  x.save();x.translate(LT_MAIN.x,LT_MAIN.y);x.rotate(LT_MAIN.rot);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=20;x.shadowOffsetY=8;x.fillStyle='rgb(246,243,232)';x.fillRect(-LT_MAIN.w/2,-LT_MAIN.h/2,LT_MAIN.w,LT_MAIN.h);x.shadowColor='transparent';
  x.strokeStyle='rgba(90,130,170,.35)';x.lineWidth=1.5;for(let y=-LT_MAIN.h/2+80;y<LT_MAIN.h/2-20;y+=70){x.beginPath();x.moveTo(-LT_MAIN.w/2,y);x.lineTo(LT_MAIN.w/2,y);x.stroke()}
  LET_TXT.forEach((s,i)=>writeOn(x,s,-LT_MAIN.w/2+40,-LT_MAIN.h/2+138+i*70,1,'52px Hand','rgba(26,36,110,.94)',1.2,i*13+5));
  x.fillStyle='rgb(190,40,40)';x.beginPath();x.arc(0,-LT_MAIN.h/2+18,11,0,7);x.fill();x.restore()}
const LW_CUT=3.98,LW_PUSH=[4.6,7.4];
function lettersShot(g,t){const u=t-LT(2);
  if(u<LW_CUT){buildCard();const k=ez(u,0,LW_CUT);ins.fillStyle='rgb(54,62,56)';ins.fillRect(0,0,W,H);for(let i=0;i<900;i++){ins.fillStyle=`rgba(255,255,255,${.02+hash(i)*.02})`;ins.fillRect(hash(i*3.1)*W,hash(i*7.7)*H,3,3)}
    // el canto del cristal de la vitrina a la izquierda
    ins.fillStyle='rgba(200,214,220,.06)';ins.fillRect(0,0,150,H);ins.fillStyle='rgba(220,230,236,.25)';ins.fillRect(148,0,4,H);
    ins.save();insXf(ins,CDW/2,CDH/2,W*.55,H*.47,lerp(1.08,1.3,k),.01);ins.shadowColor='rgba(0,0,0,.6)';ins.shadowBlur=30;ins.shadowOffsetY=10;ins.drawImage(CRD,0,0);ins.restore();
    const sp=ins.createRadialGradient(W*.55,H*.3,50,W*.55,H*.45,H*.7);sp.addColorStop(0,'rgba(255,236,200,.12)');sp.addColorStop(1,'rgba(0,0,0,.55)');ins.fillStyle=sp;ins.fillRect(0,0,W,H);
    vhsPass(g,INS,t,{sat:.5,sep:.1,soft:.8});SHOT={kind:'ins',label:'RECREACIÓN',sub:'«PIDA PERMISO ANTES DE HACER FOTOS»'};return}
  buildWall();const k=ez(u,LW_PUSH[0],LW_PUSH[1]);const s=lerp(.74,1.55,k),fx=lerp(LWW/2,LT_MAIN.x,k),fy=lerp(LWH/2,LT_MAIN.y-60,k);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(0,-.03,k));ins.drawImage(LWL,0,0);ins.restore();
  const sp=ins.createRadialGradient(W*.5,H*.45,80,W*.5,H*.5,H*.75);sp.addColorStop(0,'rgba(255,236,200,.08)');sp.addColorStop(1,'rgba(0,0,0,.6)');ins.fillStyle=sp;ins.fillRect(0,0,W,H);
  vhsPass(g,INS,t,{sat:.5,sep:.1,soft:.8});SHOT={kind:'ins',label:'RECREACIÓN',sub:'«PERDÓNAME POR LA FOTO»'}}

// ---------- 3) el libro de la garita (1997) y la caja de la donación con la nota ----------
const LBW=900,LBH=1250,[LBK,lbk]=OFF(LBW,LBH);let LBK_OK=0;
const LB_ROWS=[['15-11','22:00','Relevo. Rondas sin novedad.'],['15-11','03:00','Ronda salas 1-2-3. Sin novedad.'],['16-11','22:00','Relevo. Sin novedad.'],['16-11','04:10','Gotera en almacén. Avisado.']],
  LB_NEW=['Caja de donación en garita:','muñeco antiguo, con una nota.','Por la mañana, a SALA 2.'],LB_Y0=330,LB_LH=74;
function buildLb(){if(LBK_OK)return;LBK_OK=1;const x=lbk;x.save();paperClip(x,LBW,LBH,'rgb(236,232,212)',73);
  x.fillStyle='rgb(36,40,56)';x.font='700 30px Inter';x.textAlign='left';x.fillText('LIBRO DE INCIDENCIAS',50,84);x.font='500 20px Inter';x.fillText('VIGILANCIA NOCTURNA · TURNO 22:00 – 08:00',50,118);
  x.textAlign='right';x.font='500 22px Inter';x.fillText('MES:',585,84);x.fillRect(50,134,800,3);x.textAlign='left';x.font='700 44px Hand';x.fillStyle='rgba(26,36,110,.95)';x.fillText('Noviembre 1997',598,88);
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,80)';[['FECHA',50],['HORA',160],['INCIDENCIA',260],['FIRMA',760]].forEach(([s,X])=>x.fillText(s,X,LB_Y0-80));
  x.strokeStyle='rgba(40,40,70,.3)';x.lineWidth=1.4;for(let i=0;i<12;i++){const y=LB_Y0-60+i*LB_LH;x.beginPath();x.moveTo(40,y+LB_LH*.0+52);x.lineTo(860,y+52);x.stroke()}
  [148,248,748].forEach(X=>{x.beginPath();x.moveTo(X,LB_Y0-110);x.lineTo(X,LBH-60);x.stroke()});
  LB_ROWS.forEach((r,i)=>{const y=LB_Y0+i*LB_LH;writeOn(x,r[0],56,y,1,'40px Hand','rgba(26,36,110,.92)',1,i*7+1);writeOn(x,r[1],164,y,1,'40px Hand','rgba(26,36,110,.92)',1,i*7+2);writeOn(x,r[2],262,y,1,'40px Hand','rgba(26,36,110,.92)',1,i*7+3);
    x.strokeStyle='rgba(26,36,110,.85)';x.lineWidth=2;x.beginPath();x.moveTo(770,y-6);for(let k=0;k<=12;k++)x.lineTo(770+k*6,y-6-Math.sin(k*1.9)*9);x.stroke()});
  x.restore()}
// el muñeco tumbado en la caja: se pinta de pie, de frente, y se gira 90º (la luz entra «desde arriba»)
const [DBX,dbx]=OFF(W,H);let DBX_OK=0,DBX_PEL=[W/2,H/2];
function buildDollBox(){if(DBX_OK)return;DBX_OK=1;dbx.clearRect(0,0,W,H);const cam=aimCam({x:0,y:.44,z:1.12},[0,.42,0],1500),K=cam3(cam);
  const p=dollStand(0,0,0);p.hands=[[-.03,.46,.075],[.035,.48,.08]];p.elb=[[-1,-.3,.2],[1,-.3,.2]];p.hp=-.02;const J=dollJ(p);
  dollDraw(dbx,K,J,{lit:()=>.92,lpos:[-.5,1.1,1.2]});DBX_PEL=K.P(...J.pel)}
const BXW=1000,BXH=1500,[BOX,bxc]=OFF(BXW,BXH);let BOX_OK=0;
const NOTE={x:700,y:1170,w:360,h:210,rot:.1};
function buildBox(){if(BOX_OK)return;BOX_OK=1;buildDollBox();const x=bxc;x.fillStyle='rgb(150,112,70)';x.fillRect(0,0,BXW,BXH);
  x.fillStyle='rgb(96,70,44)';x.fillRect(70,70,BXW-140,BXH-140);
  for(let i=0;i<60;i++){x.strokeStyle=`rgba(60,40,20,${.05+hash(i)*.08})`;x.lineWidth=1+hash(i*2)*2;x.beginPath();const y=hash(i*5)*BXH;x.moveTo(0,y);x.lineTo(BXW,y+(hash(i*3)-.5)*20);x.stroke()}
  // el papel de seda arrugado
  for(let i=0;i<220;i++){const cx=110+hash(i*3.7)*(BXW-220),cy=110+hash(i*6.1)*(BXH-220),r=50+hash(i*1.9)*110,n=6;x.beginPath();for(let k=0;k<n;k++){const a=k/n*6.283+hash(i+k)*.6,rr=r*(.6+hash(i*7+k)*.5);k?x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):x.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath();
    const l=200+hash(i*9.3)*45;x.fillStyle=`rgba(${l},${l-4},${l-14},.5)`;x.fill();x.strokeStyle='rgba(120,110,96,.25)';x.lineWidth=1.5;x.stroke()}
  // el muñeco
  x.save();x.translate(BXW*.48,BXH*.47);x.rotate(-Math.PI/2+.12);x.scale(.72,.72);x.translate(-DBX_PEL[0],-DBX_PEL[1]+20);x.shadowColor='rgba(40,28,16,.75)';x.shadowBlur=36;x.shadowOffsetY=10;x.drawImage(DBX,0,0);x.restore();
  // la nota, a sus pies
  x.save();x.translate(NOTE.x,NOTE.y);x.rotate(NOTE.rot);x.shadowColor='rgba(40,28,16,.6)';x.shadowBlur=16;x.shadowOffsetY=6;x.fillStyle='rgb(228,216,182)';x.fillRect(-NOTE.w/2,-NOTE.h/2,NOTE.w,NOTE.h);x.shadowColor='transparent';
  x.strokeStyle='rgba(120,90,50,.25)';x.lineWidth=2;x.strokeRect(-NOTE.w/2+8,-NOTE.h/2+8,NOTE.w-16,NOTE.h-16);
  writeOn(x,'No le hagáis fotos',-NOTE.w/2+26,-NOTE.h/2+82,1,'700 46px Hand','rgba(30,24,20,.92)',1.4,61);writeOn(x,'sin pedirle permiso.',-NOTE.w/2+26,-NOTE.h/2+148,1,'700 46px Hand','rgba(30,24,20,.92)',1.4,77);x.restore();
  // la solapa con el rotulador
  x.save();x.translate(BXW/2,40);x.font='700 54px Hand';x.fillStyle='rgba(20,20,24,.85)';x.textAlign='center';x.fillText('DONACIÓN · SALA 2',0,18);x.restore()}
const LB_WRITE=[2.3,4.95],NT_CUT=5.18,NT_PUSH=[7.3,8.6];
function noteShot(g,t){const u=t-LT(3);tableBG(ins);
  if(u<NT_CUT){buildLb();const k=ez(u,0,NT_CUT);const yN=LB_Y0+LB_ROWS.length*LB_LH,s=lerp(1.0,1.28,k),fy=lerp(LBH*.46,yN,k),fx=lerp(LBW/2,LBW*.5,k);
    ins.save();insXf(ins,fx,fy,W/2,H*.48,s,-.02);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(LBK,0,0);ins.shadowColor='transparent';
    const kw=seg01(u,LB_WRITE[0],LB_WRITE[1]),tot=LB_NEW.join('').length+10;let acc=0;const ch=kw*tot;
    writeOn(ins,'16-11',56,yN,clamp(ch/5),'40px Hand','rgba(26,36,110,.95)',1,91);writeOn(ins,'23:05',164,yN,clamp((ch-5)/5),'40px Hand','rgba(26,36,110,.95)',1,92);acc=10;
    LB_NEW.forEach((s,i)=>{writeOn(ins,s,262,yN+i*LB_LH*.62,clamp((ch-acc)/s.length),'40px Hand','rgba(26,36,110,.95)',1,93+i);acc+=s.length});
    ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.5,sep:.12,soft:.75});SHOT={kind:'ins',label:'GARITA',sub:'LIBRO DE INCIDENCIAS · 1997'};return}
  buildBox();const k1=ez(u,NT_CUT,NT_PUSH[0]),k2=ez(u,NT_PUSH[0],NT_PUSH[1]);const s=lerp(lerp(.98,1.12,k1),1.95,k2),fx=lerp(BXW/2,NOTE.x,k2),fy=lerp(BXH*.48,NOTE.y,k2);
  ins.save();insXf(ins,fx,fy,W/2,H*.5,s,lerp(-.02,-.1,k2));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=50;ins.shadowOffsetY=18;ins.drawImage(BOX,0,0);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.55,sep:.12,soft:.75});SHOT={kind:'ins',label:'GARITA',sub:'LA DONACIÓN · 16-11-1997'}}

// ---------- 4) las doce fotos del carrete: en todas mira al objetivo ----------
const PRW=420,PRH=630;let PRM_OK=0;const [PRC0,prc0]=OFF(W,H);
function buildPrintsSrc(){if(PRM_OK)return;PRM_OK=1;const ls=sState('flash',FL_AT[0]+.01);ls.people=[];const E=FLASH.dir.slice();
  ls.dollP=dollLook(dollSit(),E);ls.mode='flashd';ls.flash=1;ls.lpos=E;ls.dollBias=.12;const cam=aimCam({x:E[0],y:E[1],z:E[2]},[.3,.74,3.22],1500);const {K}=salaFrame(prc0,ls,cam);
  // el reflejo del flash en el cristal de la vitrina
  const gp=K.P(E[0],E[1],VIT.z0);PRM_OK={K,glare:gp,ctr:K.P(.3,.74,3.22)}}
function printTile(x,i,X,Y,w,h){const S=PRM_OK,cw=760+hash(i*3.1)*120,ch=cw*1.5,cx=S.ctr[0]+(hash(i*5.7)-.5)*80,cy=S.ctr[1]+(hash(i*2.3)-.5)*90;x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();
  x.filter=`contrast(1.12) saturate(.9) sepia(.12) brightness(${(1.0+(hash(i*8.1)-.5)*.14).toFixed(3)})`;x.drawImage(PRC0,cx-cw/2,cy-ch/2,cw,ch,X,Y,w,h);x.filter='none';
  if(S.glare){const gx=X+(S.glare[0]-(cx-cw/2))/cw*w+(hash(i*4.4)-.5)*20,gy=Y+(S.glare[1]-(cy-ch/2))/ch*h,r=w*.14,gr=x.createRadialGradient(gx,gy,0,gx,gy,r);gr.addColorStop(0,'rgba(255,255,250,.95)');gr.addColorStop(.25,'rgba(255,255,240,.5)');gr.addColorStop(1,'rgba(255,255,240,0)');x.fillStyle=gr;x.fillRect(gx-r,gy-r,2*r,2*r)}
  const vg=x.createRadialGradient(X+w/2,Y+h*.5,w*.2,X+w/2,Y+h*.5,w*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=vg;x.fillRect(X,Y,w,h);
  x.fillStyle='rgba(255,140,40,.92)';x.font=`${Math.round(w*.075)}px VT`;x.textAlign='right';x.fillText("'97 11 17",X+w-w*.06,Y+h-h*.04);x.restore()}
const PR_TILES=[];
function prTile(i){if(PR_TILES[i])return PR_TILES[i];const w=PRW*2,h=PRH*2,[c,x]=OFF(w,h);x.fillStyle='#111';x.fillRect(0,0,w,h);printTile(x,i,0,0,w,h);
  x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(0,0);x.lineTo(w*.6,0);x.lineTo(0,h*.5);x.fill();return PR_TILES[i]=c}
const PR_DEAL=[.2,1.95],PR_PUSH=[3.25,4.4],PR_HERO=4;
function printsShot(g,t){const u=t-LT(7);buildPrintsSrc();tableBG(ins);
  const k=ez(u,PR_PUSH[0],PR_PUSH[1]);const pos=i=>{const c=i%3,r=(i/3)|0;return [W/2+(c-1)*330+(hash(i*3.3)-.5)*24,H*.5+(r-1.5)*445+(hash(i*6.6)-.5)*20,(hash(i*1.7)-.5)*.12]};
  const hp=pos(PR_HERO);ins.save();const s=lerp(.86,2.1,k);ins.translate(W/2,H*.5);ins.scale(s,s);ins.translate(-lerp(W/2,hp[0],k),-lerp(H*.5,hp[1]-60,k));
  for(let i=0;i<12;i++){const t0=PR_DEAL[0]+i*(PR_DEAL[1]-PR_DEAL[0])/12,kd=ez(u,t0,t0+.28);if(kd<=0)continue;const [px,py,rot]=pos(i);
    onTable(ins,prTile(i),PRW,PRH,lerp(W*.5,px,kd),lerp(-H*.3,py,kd),.49,lerp(-.4,rot,kd),.9)}
  ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.65,sep:.08,soft:.7});SHOT={kind:'ins',label:'EL CARRETE',sub:'17-11-1997 · 12 FOTOS'}}
// ================== PLANOS ==================
const mixAt=(list,u)=>{// [[u0,valor],...] con transiciones suaves entre valores (números o puntos)
  if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const P_DIR=[.64,1.25,2.45];
const SC={
  hook:(g,t)=>{const u=t-LT(0)+OFF0;cam1Shot(g,t,'n3',u,{zoom:mixAt([[-.3,1.55],[1.5,1.65],[3.3,1.8],[4.6,2.0],[6.2,1.85],[7.9,1.6]],u),at:mixAt([[-.3,[.3,.75,3.15]],[4.6,[.32,.85,3.0]],[6.6,[.25,.6,2.8]]],u)})},
  real1:(g,t)=>mapShot(g,t),
  letters:(g,t)=>lettersShot(g,t),
  note:(g,t)=>noteShot(g,t),
  cams:(g,t)=>{if(t<T_SET2){const u=t-LT(4);cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.0],[1.4,1.12]],u),at:[.2,1.0,2.6]});return}
    const u=t-T_SET2;cam2Shot(g,t,'set2',u,{zoom:mixAt([[0,1.0],[1.2,1.0],[2.6,1.7],[4,1.75]],u),at:'mon',monMo:'set1',monU:u+51})},
  flash:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'flash',u,{zoom:mixAt([[0,1.1],[1.5,1.25],[4.5,1.4]],u),at:[.45,1.0,2.85]})},
  turn:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'turn',u,{zoom:mixAt([[0,1.7],[1.4,2.3],[3.3,3.0],[5.4,3.2]],u),at:u<1.4?'doll':'head'})},
  prints:(g,t)=>printsShot(g,t),
  wrists:(g,t)=>{const u=t-LT(8);cam2Shot(g,t,'wrist',u,{zoom:mixAt([[0,1.0],[1.9,1.05],[2.4,1.85],[4.6,1.95]],u),at:mixAt([[0,[-.4,1.1,1.4]],[2.0,[-.75,1.15,1.05]]],u),monMo:'monW',monU:u})},
  letter:(g,t)=>{const u=t-LT(9);cam1Shot(g,t,'letter',u,{zoom:mixAt([[0,1.15],[2.0,1.45],[4.5,1.55]],u),at:[.5,1.25,2.9]})},
  inside:(g,t)=>{const u=t-LT(10);cam1Shot(g,t,'inside',u,{zoom:mixAt([[0,1.7],[.9,1.75],[1.25,2.5],[2.9,2.7],[3.3,2.3],[5.8,2.5]],u),at:u<.95?'top':u<3.1?'hands':'lock'})},
  stand:(g,t)=>{const u=U11(t);cam2Shot(g,t,'gar3',u,{zoom:mixAt([[0,1.0],[.9,1.0],[1.8,3.4],[3.9,3.6]],u),at:'mon',monMo:'n3',monU:u})},
  open:(g,t)=>{const u=U12(t);cam1Shot(g,t,'n3',u,{zoom:mixAt([[4.95,1.75],[5.9,1.65],[6.9,1.2],[8.4,1.0]],u),at:mixAt([[4.95,[.3,.8,3.0]],[6.4,[.1,.6,2.6]],[8.0,[-.6,.6,1.7]]],u)})},
  fall:(g,t)=>{const u=U13(t);if(u>=N3_STATIC){lostSignal(g,t,1);return}cam1Shot(g,t,'n3',u,{zoom:1})},
  morning:(g,t)=>{const u=t-LT(14);cam1Shot(g,t,'morn',u,{zoom:mixAt([[0,1.4],[2.0,2.0],[3.4,2.6],[6.4,2.7]],u),at:u<2?'doll':'head'})},
  end:(g,t)=>{const u=t-LT(15);if(u>=TITLE_AT){titleCard(g,t,u-TITLE_AT);return}if(u>=END_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'last',u,{zoom:mixAt([[0,1.6],[3,2.3],[5.8,2.7],[7.2,3.4],[8,3.5]],u),at:u<5.6?'doll':'head'})}};
// la cartela del final: el título y el número del capítulo
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NO LE HAGAS',830,170,k);big(g,'*FOTOS*',1010,200,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 1/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 1 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
window.COVER_AT=LT(13)+(15.55-OFF13);
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(LT),T_SET2,LT(13)+N3_STATIC-OFF13,LT(15)+END_STATIC,LT(15)+TITLE_AT];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(15)+END_STATIC;
// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),K2S=cam3(CAM2),KFS=cam3r(FCAM);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),pan2=p=>panK(K2S,p),panF=p=>panK(KFS,p);
const invU=(fn,d,a,b)=>{for(let i=0;i<40;i++){const m=(a+b)/2;if(fn(m)<d)a=m;else b=m}return (a+b)/2};
// pisadas de una persona: los apoyos del mismo paso que se dibuja
function manPrints(key,path,cfg,step){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.015){const G=gait(path,d,cfg,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;last[j]=q;out.push({x:q[0],z:q[1],j,d})})}
  PRC[key]=out;return out}
const PV=pan1([.3,.8,3.2]),PMON=pan2([MON2.cx,MON2.y0+.2,MON2.z0]),PGU=pan2([GCH.x,1.0,GCH.z]);
const T13F=LT(13)+N3_FALL[1]-OFF13,T13S=LT(13)+N3_STATIC-OFF13,T15S=LT(15)+END_STATIC,T15T=LT(15)+TITLE_AT;
// el micro va en la cámara: más cerca, más fuerte
const near1=p=>clamp(1.7/Math.hypot(p[0]-CAM1B.x,p[1]-CAM1B.y,p[2]-CAM1B.z),.4,1.5);
// ---------- ambientes por plano ----------
[[0,LE(0),'m14ir'],[LT(1),LE(1),'ins14'],[LT(2),LE(2),'mus14'],[LT(3),LE(3),'ins14'],[LT(4),T_SET2,'m14lit'],[T_SET2,LT(5),'g14lamp'],
 [LT(5),LE(5),'m14day'],[LT(6),LE(6),'m14ir'],[LT(7),LE(7),'ins14'],[LT(8),LE(8),'g14day'],[LT(9),LE(9),'m14lit'],[LT(10),LE(10),'m14ir'],
 [LT(11),LE(11),'g14lamp'],[LT(12),LE(12),'m14ir'],[LT(13),T13F,'m14ir'],[T13F,T13S,'f14'],[LT(14),LE(14),'m14day'],[LT(15),T15S,'m14ir']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// ---------- la noche del final: se levanta, abre la vitrina desde dentro, baja, cruza la sala, tira del cable, la cámara cae y se acerca ----------
function n3Snd(t0,u0,u1,o={}){const S=(u,ty,q={})=>{if(u>=u0&&u<u1)snd(t0+u,ty,Object.assign({},q,q.end!=null?{end:t0+Math.min(q.end,u1)}:{}))};
  const VP=[.3,.8,3.15],nv=near1(VP);
  S(N3_STAND[0],'w_joint',{end:N3_STAND[0]+.55,f:340,v:.55*nv,pan:PV});S(N3_STAND[0]+.05,'w_fabric',{end:N3_STAND[1],v:.14*nv,pan:PV});
  S(N3_STAND[0]+.1,'y_creak',{end:N3_STAND[0]+.7,f:210,v:.1,pan:PV});S(N3_STAND[0]+.55,'w_paperglass',{v:.12*nv,pan:PV});
  S(N3_STAND[0]+.65,'w_joint',{end:N3_STAND[1]-.1,f:420,v:.5*nv,pan:PV});S(N3_STAND[1]-.08,'w_tstep',{deck:1,v:.55*nv,pan:PV});
  S(N3_HAND[1]-.04,'w_glasstap',{v:.6*nv,pan:PV});
  S(N3_LOCK,'w_lock',{v:1.0*nv,pan:PV});
  S(N3_DOOR[0],'w_glassdoor',{end:N3_DOOR[1],v:.5*nv,pan:PV});
  S(N3_STEP[0]+.05,'w_tstep',{deck:1,v:.55*nv,pan:PV});S(N3_STEP[0]+.4,'w_hop',{v:.9*nv,pan:PV});S(N3_STEP[0]+.4,'w_fabric',{end:N3_STEP[0]+.7,v:.12,pan:PV});
  dollPrints('snd_n3',P_WALK,.55).forEach(f=>{if(f.d<.03)return;const u=N3_WALK[0]+f.d/P_WALK.L*(N3_WALK[1]-N3_WALK[0]),p=[f.x,0,f.z];S(u,'w_tstep',{v:.8*near1(p),pan:pan1(p)})});
  const PC=pan1([-1.6,.6,.5]);
  [N3_TUG[0],N3_TUG[1]].forEach((a,i)=>{S(a+.02,'w_tug',{v:.7+.2*i,pan:PC});S(a+.02,'hit2')});
  S(N3_FALL[0],'w_camfall',{end:N3_FALL[1],v:1.1});S(N3_FALL[1],'hit');S(N3_FALL[0]+.03,'z_sting',{gain:1.1});
  // ya en el suelo: el micro está al lado de él
  const PA=panF([D_APP[0],.2,D_APP[1]]);S(N3_FALL[1]+.15,'w_buzz',{end:N3_STATIC,v:.05});
  S(N3_APP[0]+.1,'w_tstep',{v:.8,pan:PA});S(N3_APP[0]+.32,'w_tstep',{v:.75,pan:PA});S(N3_APP[0]+.62,'w_joint',{end:N3_APP[0]+.9,f:360,v:.28,pan:PA});
  S(N3_APP[0]+.75,'w_tstep',{v:.95,pan:PA});S(N3_APP[1]-.02,'w_tstep',{v:1.05,pan:PA});
  S(N3_BEND[0],'w_joint',{end:N3_BEND[0]+.5,f:300,v:.4,pan:PA});S(N3_BEND[0]+.1,'w_fabric',{end:N3_BEND[1],v:.22,pan:PA});S(N3_BEND[0]+.45,'w_scuff',{end:N3_BEND[0]+.8,v:.5,pan:PA});
  S(N3_BEND[0]+.8,'w_crawl',{end:N3_BEND[1]+.1,v:.5,pan:PA});S(N3_BEND[1]+.05,'w_scuff',{end:N3_BEND[1]+.3,v:.4,pan:PA});
  S(N3_BEND[1]+.2,'sub',{end:15.0,cut:t0+15.05});S(15.0,'w_porc',{end:16.2,rate:16,v:.75});S(15.02,'hit2');S(15.1,'z_sting',{gain:.9});
  if(o.hook){S(N3_LOCK+.02,'hit2');S(N3_DOOR[0]+.1,'z_sting',{gain:1})}}
n3Snd(LT(0)-OFF0,-.3,LE(0)-LT(0)+OFF0,{hook:1});
n3Snd(LT(12)-OFF12,OFF12,LE(12)-LT(12)+OFF12);
n3Snd(LT(13)-OFF13,OFF13,N3_STATIC);
// sin señal: se corta la cinta y queda la nieve
snd(T13S,'z_tapecut');snd(T13S,'z_static',{end:LE(13)});snd(T13S,'hit2');
// ---------- archivo: el atlas y el cuaderno, el cartel y las cartas, el libro de la garita y la caja ----------
snd(LT(1)+.05,'paper',{cut:LT(1)+MP_CUT});snd(WT(1,MP_CIRC[0]),'z_marker',{end:WT(1,MP_CIRC[1]),pan:.05});snd(WT(1,MP_TAG[0]),'z_marker',{end:WT(1,MP_TAG[1]),pan:-.1,gain:.9});
snd(WT(1,MP_CUT),'paper');snd(WT(1,NB_WRITE[0]),'pen',{end:WT(1,NB_WRITE[1]),rate:1.8,gain:.3});snd(WT(1,NB_WRITE[1])-.05,'z_stamp');snd(WT(1,NB_WRITE[1])-.03,'hit2');
snd(WT(2,LW_CUT),'paper');snd(WT(2,LW_CUT)+.3,'paper');snd(WT(2,6.0),'sub',{end:WT(2,6.54),cut:WT(2,6.6)});snd(WT(2,6.54),'hit2');
snd(LT(3)+.05,'paper',{cut:WT(3,LB_WRITE[0])});snd(WT(3,LB_WRITE[0]),'pen',{end:WT(3,LB_WRITE[1]),rate:2.6,gain:.3});
snd(WT(3,NT_CUT),'w_box',{end:WT(3,NT_CUT+.9),v:.4});snd(WT(3,7.6),'sub',{end:WT(3,8.26),cut:WT(3,8.3)});snd(WT(3,8.26),'hit2');snd(WT(3,8.3),'z_sting',{gain:.7});
// ---------- las cámaras: la sala con los focos y la garita (escribe en el libro y mira el monitor) ----------
snd(T_SET2+.05,'pen',{end:T_SET2+.8,rate:3,gain:.22});snd(T_SET2+.85,'chairsqueak');
// ---------- el flash: disparo, destello, arrastre de la película y el condensador que vuelve a cargar ----------
FL_AT.forEach((a,i)=>{const t=WT(5,a);snd(t-.02,'shutter');snd(t,'flashpop',{big:i===0});snd(t+.3,'ratchet');snd(t+.18,'whine',{end:t+Math.min(1.3,(FL_AT[i+1]||a+1.4)-a-.1)})});
snd(WT(5,FL_AT[0])+.02,'hit2');
// ---------- la primera noche: gira la cabeza hacia la cámara ----------
snd(WT(6,TURN[0])-.6,'sub',{end:WT(6,TURN[0]),cut:WT(6,TURN[0])+.05});snd(WT(6,TURN[0]),'w_porc',{end:WT(6,TURN[1]),rate:20,v:.6,pan:PV});
snd(WT(6,TURN[0])+.15,'z_sting',{gain:.9});snd(WT(6,TURN[1]),'hit2');
// ---------- el carrete: el sobre y las doce fotos que caen en la mesa ----------
snd(LT(7)+.03,'paper');for(let i=0;i<12;i++){const t0=PR_DEAL[0]+i*(PR_DEAL[1]-PR_DEAL[0])/12;snd(WT(7,t0+.24),'z_photo',{pan:((i%3)-1)*.3,gain:.8})}
snd(WT(7,3.0),'sub',{end:WT(7,3.6),cut:WT(7,3.65)});snd(WT(7,3.6),'hit2');
// ---------- las muñecas rotas: el director entra en la garita ----------
{const t0=LT(8),dOf=u=>DW_IN.L*ez(u,0,1.3);manPrints('snd_dir',DW_IN,DIRC,.6).forEach(f=>{if(f.d<.05)return;const u=invU(dOf,f.d,0,1.3);snd(t0+u,'step',{surf:'stone',gain:.4,pan:pan2([f.x,0,f.z])})});
  snd(t0+.5,'chairsqueak');snd(t0+2.3,'hit2')}
// ---------- la carta encima de la vitrina ----------
{const t0=LT(9),dIn=u=>GW_IN.L*ez(u,0,1.35),dOut=u=>GW_OUT.L*ez(u,LET_BACK[0]+.2,LET_BACK[1]);
  manPrints('snd_gin',GW_IN,GUARDC,.62).forEach(f=>{if(f.d<.05)return;const u=invU(dIn,f.d,0,1.35),p=[f.x,0,f.z];snd(t0+u,'step',{surf:'wood',gain:.45*near1(p),pan:pan1(p)})});
  manPrints('snd_gout',GW_OUT,GUARDC,.62).forEach(f=>{if(f.d<.05)return;const u=invU(dOut,f.d,LET_BACK[0]+.2,LET_BACK[1]),p=[f.x,0,f.z];if(t0+u<LE(9))snd(t0+u,'step',{surf:'wood',gain:.45*near1(p),pan:pan1(p)})});
  snd(t0+1.5,'paper');snd(t0+LET_PLACE[1]-.2,'w_paperglass',{v:.4,pan:PV})}
// ---------- la carta, dentro: salto de la grabación; la cerradura sigue echada ----------
snd(WT(10,IN_JUMP)-.02,'glitch');snd(WT(10,IN_JUMP),'hit2');snd(WT(10,IN_JUMP)+.05,'z_sting',{gain:.8});
snd(WT(10,2.5),'sub',{end:WT(10,3.08),cut:WT(10,3.12)});snd(WT(10,3.1),'hit2');
// ---------- la garita: lo ve levantarse en el monitor ----------
{const t0=LT(11)-OFF11;snd(t0+N3_STAND[0]+.2,'chairsqueak');snd(t0+N3_STAND[0]+.25,'hit2');snd(t0+N3_STAND[1]+.1,'z_gasp',{pan:PGU,gain:1.2})}
// ---------- el último: levanta la cabeza hacia la cámara nueva y se corta ----------
{const t0=LT(15);snd(t0+END_LIFT[0]-.7,'sub',{end:t0+END_LIFT[0],cut:t0+END_LIFT[0]+.05});snd(t0+END_LIFT[0],'w_porc',{end:t0+END_LIFT[1],rate:14,v:.7,pan:PV});
  snd(t0+END_LIFT[1]-.15,'z_sting',{gain:1.1});snd(t0+END_LIFT[1],'hit2');
  snd(T15S,'z_tapecut');snd(T15S,'z_static',{end:T15T+.15});snd(T15S,'hit2');snd(T15T,'w_title');snd(T15T,'hit')}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
