// S13 · "EL SILLÓN" — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche) en un piso viejo de
// Zaragoza, noviembre de 2003: CAM 1 en el salón (el sillón orejero en su esquina, el radiador bajo la ventana) y CAM 2 en el pasillo.
// Hecho real de partida: el poltergeist de Enfield (Londres, 1977): una agente de policía declaró por escrito que vio una silla deslizarse
// sola por el suelo; después, una de las niñas de la casa habló con la voz ronca de un hombre que decía haber muerto en el sillón de la
// esquina de abajo. El resto es ficción.
// Consecuencias: cada movimiento raya el parquet (las rayas se quedan); de la calle vuelve empapado y deja un reguero de agua; la cadena se
// queda atada al radiador; cuando lo tira al suelo, el sillón se queda adelantado y la cadena tensa; al final el candado salta.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['ALGUIEN SE','*HA SENTADO*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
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
  set1:{date:'10-11-2003',s0:hms(22,14,8),mode:'lit',cam:1},   set2:{date:'10-11-2003',s0:hms(22,15,41),mode:'lit',cam:2},
  n1:{date:'11-11-2003',s0:hms(3,33,4)-2.55,mode:'ir',cam:1},  m1:{date:'11-11-2003',s0:hms(8,7,15),mode:'day',cam:1},
  n2:{date:'12-11-2003',s0:hms(3,33,0)-.9,mode:'ir',cam:1},    n3:{date:'13-11-2003',s0:hms(3,33,0)-.5,mode:'ir',cam:2},
  drag:{date:'13-11-2003',s0:hms(10,21,36),mode:'day',cam:2},  rain:{date:'14-11-2003',s0:hms(1,47,52),mode:'ir',cam:1},
  back:{date:'14-11-2003',s0:hms(3,33,0)-.9,mode:'ir',cam:2},  ret:{date:'14-11-2003',s0:hms(3,34,48),mode:'ir',cam:1},
  chain:{date:'14-11-2003',s0:hms(11,2,19),mode:'day',cam:1},  sit:{date:'15-11-2003',s0:hms(23,48,20),mode:'lamp',cam:1},
  thr:{date:'16-11-2003',s0:hms(3,33,0)-.6,mode:'ir',cam:1}};
// ---- tiempos de cada plano (u = segundos desde que empieza ese momento) ----
const T_SET2=WT(4,3.62);                                       // «y otra en el pasillo»
const N1_JERK=[2.55,2.78],T_M1=WT(5,3.68);                     // la primera noche: el tirón de 10 cm / la mañana: las dos rayas
const N2_SLIDE=[.9,2.0],N2_TURN=[2.4,3.4],N2_SINK=[4.3,4.75];  // la segunda noche: sale de la esquina, se gira a la cámara, el cojín se hunde
const N2_L6=.6;                                                // en la línea 6 el momento va adelantado (u = t - LT(6) + .6)
const N3_SLIDE=[.45,2.5],N3_SINK=[3.55,4.0];                   // la tercera noche: sale del salón al pasillo y se para delante de mi puerta
const T_RAIN=WT(8,2.2);                                        // «Esa noche llovió»
const BK_BOLT=[.95,1.3],BK_HANDLE=[1.65,1.85],BK_OPEN=[1.95,3.1],BK_IN=[3.35,5.9];   // vuelve: el cerrojo, el picaporte, se abre, entra
const T_CH=WT(10,1.17);                                        // «Lo até al radiador»
const SIT_DOWN=[.3,1.25],SIT_SLEEP=3.3;                        // se sienta / se duerme (cámara rápida)
// la noche del final (líneas 12, 13 y 14 seguidas, u = t - LT(12))
const TH_POP=.62,TH_SHUD=[.95,1.4],TH_LURCH=[1.85,2.32],TH_TIP=[2.85,3.22],TH_FLY=[2.95,3.55],TH_BACK=[3.25,3.7];
const TV_SINK=[5.45,5.95],TV_HEAD=[6.9,7.6],TV_Q=WT(13,3.55)-LT(12);
const TE_PULL=[4.55,4.75],TE_PULL2=[5.25,5.45],TE_SNAP=5.95,TE_CREEP=[6.0,6.45],TE_STATIC=7.4;   // (u de la línea 14) tirones, el candado salta, se acerca, estática
const UTH=t=>t-LT(12);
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
// ================== ÉL ==================
// Jersey oscuro, vaqueros y zapatillas. Se sienta en el sillón, se duerme, y el sillón lo tira al suelo.
const MANC={s:1,skin:[172,140,120],top:[92,96,108],pants:[66,72,94],shoe:[44,40,38],hair:'#2a221c',sleeve:'long',kind:'casual',hairF:.04,hairU:.06,hairR:.98};
// cabeza que mira a un punto (giro y cabeceo relativos al pecho)
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
// las pisadas de un camino (para el sonido): dónde apoya cada pie y a qué distancia del camino (d)
const PRC={};
function printsOf(key,path,step=.55){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.015){const G=gait(path,d,MANC,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;
    last[j]=q;out.push({x:q[0],z:q[1],yaw:path.yaw(d),j,d})})}
  PRC[key]=out;return out}
// sentado en el sillón (va pegado al asiento: si el sillón se vuelca, él también). o.sleep 0..1: la cabeza cae y el cuerpo se afloja
function sitChP(ch,o={}){const T=chT(ch),sl=o.sleep||0,fr=skFrame(ch.yaw,-.2+(ch.tip||0)+.06*sl,0);const pel=T(0,.6-.015*(ch.dent||0),-.07);
  const p={x:pel[0],z:pel[2],py:pel[1],yaw:ch.yaw,pitch:-.2+(ch.tip||0)+.06*sl,hunch:lerp(.08,.2,sl),hy:lerp(o.hy||0,.12,sl),hp:lerp(o.hp??.06,.62,sl),hr:lerp(0,.28,sl),
    feet:[T(-.13,.075,.5+.03*sl),T(.12,.075,.48)],knee:[vC([0,0,0],fr.F,1,[0,1,0],.5),vC([0,0,0],fr.F,1,[0,1,0],.5)]};
  p.hands=[T(-.15,.63-.02*sl,.2+.03*sl),T(.14,.63-.02*sl,.18)];p.elb=[vC([0,0,0],fr.R,-.7,fr.F,-.3),vC([0,0,0],fr.R,.7,fr.F,-.3)];return p}
// boca abajo en el suelo (cabeza hacia yaw); o.up 0..1: levanta la cabeza y se apoya en los codos
function proneP(x,z,yaw,o={}){const up=o.up||0,F=[Math.sin(yaw),0,Math.cos(yaw)],R=[Math.cos(yaw),0,-Math.sin(yaw)],py=lerp(.15,.2,up);
  const p={x,z,py,yaw,pitch:Math.PI/2-.04-.3*up,hunch:-.05-.2*up,hy:o.hy||0,hp:lerp(.15,-.55,up),hr:lerp(.75,.1,up),
    feet:[vC([x,.07,z],F,-.88,R,-.13),vC([x,.07,z],F,-.86,R,.15)],toe:[vN(vC([0,0,0],F,-1,[0,1,0],-.2)),vN(vC([0,0,0],F,-1,[0,1,0],-.2))],knee:[[0,-1,0],[0,-1,0]]};
  p.hands=[vC([x,.045,z],F,lerp(.62,.5,up),R,-.27),vC([x,.045,z],F,lerp(.4,.52,up),R,.3)];p.elb=[vC([0,0,0],R,-1,[0,1,0],.4),vC([0,0,0],R,1,[0,1,0],.4)];
  p.hdir=[vN(vC([0,0,0],F,1,R,.3)),vN(vC([0,0,0],F,1,R,-.3))];return p}
const ENVQ={"q02": [0.0, 0.0, 0.0, 0.077, 0.142, 0.205, 0.47, 0.59, 0.54, 0.291, 0.178, 0.34, 0.722, 0.823, 0.264, 0.629, 0.847, 0.865, 0.584, 0.593, 0.745, 0.667, 0.233, 0.299, 0.378, 0.499, 0.444, 0.299, 0.135, 0.109, 0.125, 0.126, 0.44, 0.438, 0.769, 1.0, 0.854, 0.725, 0.488, 0.472, 0.496, 0.829, 0.59, 0.498, 0.556, 0.532, 0.229, 0.166, 0.143, 0.088, 0.04, 0.082, 0.074, 0.252, 0.169, 0.086, 0.098, 0.125, 0.141, 0.106, 0.049, 0.03, 0.029, 0.029, 0.027, 0.029, 0.028, 0.024, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "q13": [0.0, 0.0, 0.0, 0.104, 1.0, 0.964, 0.633, 0.328, 0.272, 0.185, 0.356, 0.815, 0.9, 0.702, 0.608, 0.688, 0.644, 0.309, 0.23, 0.204, 0.527, 0.8, 0.857, 0.541, 0.188, 0.064, 0.032, 0.155, 0.371, 0.437, 0.222, 0.092, 0.046, 0.023, 0.022, 0.023, 0.024, 0.026, 0.028, 0.033, 0.039, 0.049, 0.029, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]};
// ================== EL SILLÓN ==================
// Sillón orejero de terciopelo, viejo: patas cortas de madera, faldón, brazos, respaldo con orejas y botones (capitoné) y un cojín suelto.
// Todo se construye en coordenadas del sillón (a = a su derecha, y = arriba, f = hacia delante) y se pasa al mundo con su posición, su giro
// (yaw) y su vuelco hacia delante (tip, girando sobre el borde de las patas de delante). Así el sillón se puede girar, arrastrar o volcar
// sin que ninguna pieza atraviese a otra, y el que se sienta va pegado al asiento.
const CHW=.82,CHD=.86,CH_SEAT=.5;
const CHCOL=[84,80,70];                       // terciopelo verde oliva gastado (en blanco y negro, un gris medio)
function chT(ch){const yw=ch.yaw,F=[Math.sin(yw),0,Math.cos(yw)],R=[Math.cos(yw),0,-Math.sin(yw)],tp=ch.tip||0,ct=Math.cos(tp),st=Math.sin(tp),fp=CHD/2,jx=ch.jx||0,jz=ch.jz||0;
  return (a,y,f)=>{const f0=f-fp,f2=fp+f0*ct+y*st,y2=y*ct-f0*st;return [ch.x+jx+R[0]*a+F[0]*f2,y2,ch.z+jz+R[2]*a+F[2]*f2]}}
const chF=ch=>[Math.sin(ch.yaw),0,Math.cos(ch.yaw)],chR=ch=>[Math.cos(ch.yaw),0,-Math.sin(ch.yaw)];
// recorte de un polígono por un plano (eje ax = v): keep 'lt' o 'gt'
function clipPoly(P,ax,v,keep){const inS=p=>keep==='lt'?p[ax]<=v:p[ax]>=v,o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ia=inS(a),ib=inS(b);if(ia)o.push(a);
  if(ia!==ib){const k=(v-a[ax])/(b[ax]-a[ax]);o.push(vM(a,b,k))}}return o}
// las caras van a Q (o, si el sillón está a medias detrás de una pared o de una puerta, lo de detrás va a QB y se pinta antes que la pared)
const FABP=(()=>{const [c,x]=OFF(96,96);const d=x.createImageData(96,96);for(let i=0;i<d.data.length;i+=4){const v=hash(i*.37)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);
  for(let j=0;j<96;j+=3){x.fillStyle=j%6?'rgba(0,0,0,.12)':'rgba(255,255,255,.1)';x.fillRect(0,j,96,1)}return c})();let FABPAT=null;
function fabF(g,K,it){if(!it.s||it.d>7)return;if(!FABPAT)FABPAT=g.createPattern(FABP,'repeat');g.save();g.beginPath();it.s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.globalAlpha=.13;g.globalCompositeOperation='overlay';g.fillStyle=FABPAT;g.fill();g.restore()}
function chPush(Q,QB,ch,P,col,bias,f){const cut=ch.cut;const ff=f?(g,K,it,q,e)=>{fabF(g,K,it);f(g,K,it,q,e)}:fabF;
  const put=(L,poly,b)=>{if(poly.length<3)return;const it={p:poly,c:col,bias:b,f:ff};L.push(it)};
  if(!cut){put(Q,P,bias);return}
  put(Q,clipPoly(P,cut.ax,cut.v,cut.keep),bias);put(QB,clipPoly(P,cut.ax,cut.v,cut.keep==='lt'?'gt':'lt'),-5.5)}
// sombreado de una cara según hacia dónde mira (arriba más clara; de cara a la cámara, como la luz infrarroja)
function chShade(P,cam){const n=vN(vX(vS(P[1],P[0]),vS(P[3]||P[2],P[0])));const c=P.reduce((s,p)=>vA(s,p),[0,0,0]).map(v=>v/P.length);let nn=n;const tc=vN(vS([cam.x,cam.y,cam.z],c));if(vD(nn,tc)<0)nn=vK(nn,-1);
  return .55+.28*Math.max(0,nn[1])+.3*Math.max(0,vD(nn,tc))}
// una caja del sillón (sin la cara de abajo): a0..a1, y0..y1, f0..f1
function chBox(Q,QB,ch,T,cam,b,col,bias,o={}){const [a0,a1,y0,y1,f0,f1]=b;const C=(a,y,f)=>T(a,y,f);
  const faces={top:[C(a0,y1,f0),C(a1,y1,f0),C(a1,y1,f1),C(a0,y1,f1)],front:[C(a0,y0,f1),C(a0,y1,f1),C(a1,y1,f1),C(a1,y0,f1)],back:[C(a1,y0,f0),C(a1,y1,f0),C(a0,y1,f0),C(a0,y0,f0)],
    left:[C(a0,y0,f0),C(a0,y1,f0),C(a0,y1,f1),C(a0,y0,f1)],right:[C(a1,y0,f1),C(a1,y1,f1),C(a1,y1,f0),C(a1,y0,f0)]};
  if(o.bottom)faces.bottom=[C(a0,y0,f1),C(a1,y0,f1),C(a1,y0,f0),C(a0,y0,f0)];
  for(const k in faces){if(o.skip&&o.skip.includes(k))continue;const P=faces[k];const s=chShade(P,cam);chPush(Q,QB,ch,P,col.map(v=>v*s),bias,o.f&&o.f[k]?o.f[k]:null)}}
// el cojín del asiento: la cara de arriba es una malla que se hunde (dent 0..1) en el centro, como si alguien se sentara
const CUSH={a0:-.29,a1:.29,y0:.37,y1:CH_SEAT,f0:-.25,f1:.42};
function cushY(ch,a,f){const d=ch.dent||0,c=CUSH;const ea=1-Math.pow(Math.abs(a)/((c.a1-c.a0)/2),4),ef=1-Math.pow(Math.abs((f-(c.f0+c.f1)/2)/((c.f1-c.f0)/2)),4);
  const dome=.012*ea*ef,hole=d*.11*Math.exp(-((a/.15)**2+((f-.07)/.17)**2))+d*.02*Math.exp(-((a/.24)**2+((f+.12)/.12)**2));return c.y1+dome-hole}
function cushTop(Q,QB,ch,T,cam,col,lit,bias){const c=CUSH,NA=7,NF=7;const G=[];for(let i=0;i<=NA;i++){G.push([]);for(let j=0;j<=NF;j++){const a=lerp(c.a0,c.a1,i/NA),f=lerp(c.f0,c.f1,j/NF);G[i].push(T(a,cushY(ch,a,f),f))}}
  const P4=[G[0][0],G[NA][0],G[NA][NF],G[0][NF]];
  Q.push({p:P4,c:[0,0,0],a:0,bias,f:(g,K)=>{const P=G.map(r=>r.map(p=>K.P(...p)));const cells=[];
    for(let i=0;i<NA;i++)for(let j=0;j<NF;j++){const m=vM(G[i][j],G[i+1][j+1],.5);cells.push({i,j,m,dd:K.tr(...m)[2]})}cells.sort((x,y)=>y.dd-x.dd);
    const tc0=vN(vS([cam.x,cam.y,cam.z],T(0,c.y1,.1)));
    for(const q of cells){const {i,j,m}=q;const a=P[i][j],b=P[i+1][j],cc=P[i+1][j+1],d=P[i][j+1];if(!a||!b||!cc||!d)continue;
      let n=vN(vX(vS(G[i][j+1],G[i][j]),vS(G[i+1][j],G[i][j])));if(n[1]<0)n=vK(n,-1);const k=(.5+.32*Math.max(0,n[1])+.34*Math.max(0,vD(n,tc0)))*(1-.5*Math.min(1,ch.dent||0)*Math.exp(-((lerp(c.a0,c.a1,(i+.5)/NA)/.16)**2+((lerp(c.f0,c.f1,(j+.5)/NF)-.07)/.18)**2)));
      const f=rgbm(col,k*lit(m));g.fillStyle=f;g.strokeStyle=f;g.lineWidth=1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(cc[0],cc[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke()}
    // vivo (cordón) del borde del cojín
    g.strokeStyle=rgbm(col,.45*lit(T(0,c.y1,c.f1)));g.lineWidth=Math.max(1,K.F*.008/Math.max(.5,K.tr(...T(0,c.y1,c.f1))[2]));g.beginPath();for(let i=0;i<=NA;i++){const p=P[i][NF];if(!p)return;i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}})}
// botones del capitoné sobre la cara de delante del respaldo
function tuftF(T,lit,col){return (g,K)=>{for(let r=0;r<3;r++)for(let c=0;c<(r%2?2:3);c++){const a=(r%2?(c-.5):(c-1))*.17,y=.66+r*.11,p=T(a,y,-.255);const q=K.P(...p);if(!q)continue;const s=K.F/q[2];
  g.fillStyle=rgbm(col,.35*lit(p));g.beginPath();g.arc(q[0],q[1],Math.max(1,s*.011),0,7);g.fill();g.strokeStyle=rgbm(col,.6*lit(p));g.lineWidth=Math.max(.6,s*.004);
  [[.08,.055],[-.08,.055],[.08,-.055],[-.08,-.055]].forEach(([da,dy])=>{const e=K.P(...T(a+da*.5,y+dy*.5,-.255));if(e){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(e[0],e[1]);g.stroke()}})}}}
// un rollo acolchado (medio cilindro) entre dos puntos del sillón: la parte de arriba de los brazos y del respaldo
function chRoll(Q,QB,ch,T,cam,A,B,r,col,lit,bias,o={}){const ax=vN(vS(B,A)),n1=[0,1,0];let n2=vN(vX(ax,n1));const N=10;
  const ring=c=>{const o2=[];for(let i=0;i<=N;i++){const a=i/N*Math.PI;o2.push(vC(c,n2,Math.cos(a)*r,n1,Math.sin(a)*r))}return o2};const RA=ring(A),RB=ring(B),mid=vM(A,B,.5);
  const P4=[RA[0],RA[N],RB[N],RB[0]],cut=ch.cut;if(cut&&!(cut.keep==='lt'?mid[cut.ax]<=cut.v:mid[cut.ax]>=cut.v)){bias=-5.5}
  (cut&&bias===-5.5?QB:Q).push({p:P4,c:[0,0,0],a:0,bias,f:(g,K)=>{const pa=RA.map(p=>K.P(...p)),pb=RB.map(p=>K.P(...p));if(pa.some(p=>!p)||pb.some(p=>!p))return;const L=lit(mid);
    for(let i=0;i<N;i++){const nm=vN(vC([0,0,0],n2,Math.cos((i+.5)/N*Math.PI),n1,Math.sin((i+.5)/N*Math.PI)));const tc=vN(vS([cam.x,cam.y,cam.z],mid));const k=.5+.3*Math.max(0,nm[1])+.35*Math.max(0,vD(nm,tc));
      g.fillStyle=rgbm(col,k*L);g.strokeStyle=g.fillStyle;g.lineWidth=1;g.beginPath();g.moveTo(pa[i][0],pa[i][1]);g.lineTo(pa[i+1][0],pa[i+1][1]);g.lineTo(pb[i+1][0],pb[i+1][1]);g.lineTo(pb[i][0],pb[i][1]);g.closePath();g.fill();g.stroke()}
    // el vivo (cordón claro) por arriba y la tapa de delante (espiral del brazo)
    const top=[vC(A,n1,r),vC(B,n1,r)].map(p=>K.P(...p));if(top[0]&&top[1]){g.strokeStyle=rgbm(col,1.25*L);g.lineWidth=Math.max(1,K.F*.006/Math.max(.4,K.tr(...mid)[2]));g.beginPath();g.moveTo(top[0][0],top[0][1]);g.lineTo(top[1][0],top[1][1]);g.stroke()}
    if(o.cap){const cp=(o.cap==='B'?RB:RA).map(p=>K.P(...p));g.fillStyle=rgbm(col,.8*L);g.beginPath();cp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
      // la costura de la tapa: el mismo contorno, encogido hacia el centro (sigue la orientación real de la tapa)
      if(cp.length>2&&cp.every(p=>p)){const cx=cp.reduce((a,p)=>a+p[0],0)/cp.length,cy=cp.reduce((a,p)=>a+p[1],0)/cp.length,s2=K.F/cp[0][2];g.strokeStyle=rgbm(col,.5*L);g.lineWidth=Math.max(.7,s2*.004);
        [.55,.25].forEach(k=>{g.beginPath();cp.forEach((p,i)=>{const X=cx+(p[0]-cx)*k,Y=cy+(p[1]-cy)*k;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.stroke()})}}}})}
// el sillón entero. o: {lit, cam, sitter (hay alguien sentado: el brazo de delante se pinta después), bias}
// ch: {x,z,yaw,tip,dent,wet,cut,jx,jz}
function chairItems(Q,QB,ch,o){const T=chT(ch),cam=o.cam,lit=o.lit,b0=o.bias||0,wet=ch.wet||0;const col=CHCOL.map(v=>v*(1-.26*wet)),wood=[66,48,34].map(v=>v*(1-.2*wet));
  const R=chR(ch),near=vD(R,vS([cam.x,0,cam.z],[ch.x,0,ch.z]))>0?1:-1;   // 1: el brazo derecho es el que da a la cámara
  const bS=o.sitter?-.6:0,bN=o.sitter?.7:.02;
  // patas
  [[-.36,-.38],[.36,-.38],[-.36,.38],[.36,.38]].forEach(([a,f])=>chBox(Q,QB,ch,T,cam,[a-.025,a+.025,0,.1,f-.025,f+.025],wood,b0+bS-.01));
  // faldón del asiento y el cojín
  chBox(Q,QB,ch,T,cam,[-.41,.41,.1,.37,-.43,.43],col.map(v=>v*.96),b0+bS,{f:{front:(g,K)=>{const p0=T(-.3,.36,.431),p1=T(.3,.36,.431),q0=K.P(...p0),q1=K.P(...p1);if(!q0||!q1)return;
    g.strokeStyle=rgbm(col,.4*lit(p0));g.lineWidth=Math.max(1,K.F*.006/q0[2]);g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke()}}});
  chBox(Q,QB,ch,T,cam,[CUSH.a0,CUSH.a1,CUSH.y0,CUSH.y1-.01,CUSH.f0,CUSH.f1],col,b0+bS+.01,{skip:['top','back']});
  cushTop(Q,QB,ch,T,cam,col,lit,b0+bS+.02);
  // respaldo (con botones) y orejas
  chBox(Q,QB,ch,T,cam,[-.41,.41,.37,1.1,-.43,-.26],col,b0+bS-.02,{f:{front:tuftF(T,lit,col)}});
  [-1,1].forEach(sd=>chBox(Q,QB,ch,T,cam,sd<0?[-.41,-.31,.62,1.04,-.27,-.04]:[.31,.41,.62,1.04,-.27,-.04],col.map(v=>v*.97),b0+(sd===near?bN:bS)-.005));
  // brazos (el que da a la cámara va después del que está sentado)
  [-1,1].forEach(sd=>{const bb=sd<0?[-.41,-.29,.1,.64,-.27,.43]:[.29,.41,.1,.64,-.27,.43];chBox(Q,QB,ch,T,cam,bb,col.map(v=>v*1.02),b0+(sd===near?bN:bS),{f:{front:(g,K)=>{
    const p=T(sd*.35,.56,.431),q=K.P(...p);if(!q)return;const s=K.F/q[2];g.strokeStyle=rgbm(col,.45*lit(p));g.lineWidth=Math.max(.8,s*.006);g.beginPath();g.ellipse(q[0],q[1],s*.035,s*.04,0,0,7);g.stroke()}}})});
  // rollos de arriba (brazos y respaldo)
  [-1,1].forEach(sd=>chRoll(Q,QB,ch,T,cam,T(sd*.35,.64,-.27),T(sd*.35,.64,.45),.062,col.map(v=>v*1.04),lit,b0+(sd===near?bN:bS)+.01,{cap:'B'}));
  chRoll(Q,QB,ch,T,cam,T(-.43,1.1,-.345),T(.43,1.1,-.345),.085,col,lit,b0+bS-.015);
  // mojado: gotas que caen del borde del asiento y de los brazos, y el brillo del agua
  if(wet>0){const tt=o.t||0;Q.push({p:[T(-.4,.1,.44),T(.4,.1,.44),T(0,.6,.44)],c:[0,0,0],a:0,bias:b0+bN+.05,f:(g,K)=>{
    for(let i=0;i<9;i++){const a=-.36+i*.09,f=.43,ph=(tt*(.9+hash(i*3.1)*.5)+hash(i*7.7))%1,y0=i===0||i===8?.12:.1,p=T(a+(hash(i)-.5)*.02,y0*(1-ph),f+.01);const q=K.P(...p);if(!q)continue;const s=K.F/q[2];
      g.fillStyle=`rgba(255,255,255,${.55*wet*(1-ph*.4)*Math.min(1,lit(p))})`;g.beginPath();g.ellipse(q[0],q[1],Math.max(.7,s*.004),Math.max(1.2,s*.012),0,0,7);g.fill()}
    [[-.35,.64,.1],[.35,.64,.1],[0,1.1,-.35],[0,.5,.1]].forEach(([a,y,f],i)=>{const p=T(a,y,f),q=K.P(...p);if(q)glowAt(g,q[0],q[1],K.F*.16/q[2],[255,255,255],.22*wet*Math.min(1,lit(p)))})}})}
  return {T,near}}
// ---------- marcas en el suelo ----------
// las patas de delante (o las cuatro) rayan el parquet: una raya por pata entre dos posiciones del sillón
const legPts=(ch,all)=>(all?[[-.36,-.38],[.36,-.38],[-.36,.38],[.36,.38]]:[[-.36,.38],[.36,.38]]).map(([a,f])=>{const p=chT(Object.assign({},ch,{tip:0}))(a,0,f);return [p[0],p[2]]});
function scratchItem(Q,lines,lit,o={}){Q.push({p:[[0,.003,0],[1,.003,0],[0,.003,1]],c:[0,0,0],a:0,bias:o.bias??-4.2,nocull:1,f:(g,K)=>{g.lineCap='round';
  lines.forEach(L=>{const s=L.map(p=>K.P(p[0],.003,p[1]));if(s.some(p=>!p))return;const m=L[L.length>>1],Lv=Math.min(1.1,lit([m[0],0,m[1]]));const sc=K.F/s[0][2];
    g.strokeStyle=rgbma([226,206,170],Lv,.28);g.lineWidth=Math.max(3,sc*.022);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();   // el roce alrededor
    g.strokeStyle=rgbma([246,228,192],Lv*1.1,.9);g.lineWidth=Math.max(1.3,sc*.008);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle=rgbma([40,28,18],Lv,.5);g.lineWidth=Math.max(.6,sc*.002);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0]+1,p[1]+1):g.moveTo(p[0]+1,p[1]+1));g.stroke()})}})}
// raya de cada pata a lo largo de un recorrido del sillón (lista de estados)
function scratchLines(states,all){const n=all?4:2,L=[...Array(n)].map(()=>[]);states.forEach(s=>legPts(s,all).forEach((p,i)=>L[i].push(p)));return L}
// la cadena: catenaria entre dos puntos (eslabones); si la distancia llega al largo, queda recta y tensa
function chainItem(Q,A,B,len,lit,o={}){const d=vL(vS(B,A)),sag=Math.sqrt(Math.max(0,len*len-d*d))*.5;const N=Math.max(8,Math.round(len/.028));const pts=[];
  for(let i=0;i<=N;i++){const k=i/N,p=vM(A,B,k);p[1]-=sag*4*k*(1-k)*(o.drop??1);if(o.floor!=null)p[1]=Math.max(o.floor,p[1]);pts.push(p)}
  Q.push({p:[A,B,vA(vM(A,B,.5),[0,-.05,0])],c:[0,0,0],a:0,bias:o.bias??.8,f:(g,K)=>{for(let i=0;i<N;i++){const a=K.P(...pts[i]),b=K.P(...pts[i+1]);if(!a||!b)continue;const s=K.F/a[2],L=Math.min(1.25,lit(pts[i]));
    const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,an=Math.atan2(b[1]-a[1],b[0]-a[0]),r=Math.max(1.4,Math.hypot(b[0]-a[0],b[1]-a[1])*.62);g.save();g.translate(mx,my);g.rotate(an);
    g.strokeStyle=rgbm([70,70,72],L);g.lineWidth=Math.max(1.2,s*.006);g.beginPath();g.ellipse(0,0,r,i%2?Math.max(.6,r*.18):Math.max(1,r*.45),0,0,7);g.stroke();
    g.strokeStyle=rgbm([200,200,204],L);g.lineWidth=Math.max(.5,s*.0022);g.beginPath();g.ellipse(0,-.4,r*.9,i%2?Math.max(.4,r*.12):Math.max(.7,r*.35),0,Math.PI,2*Math.PI);g.stroke();g.restore()}}});
  return pts}
// el candado (cuerpo de latón y arco de acero); open: el arco salta
function padlockItem(Q,P,lit,o={}){Q.push({p:[P,vA(P,[.01,0,0]),vA(P,[0,.01,0])],c:[0,0,0],a:0,bias:o.bias??.9,f:(g,K)=>{const q=K.P(...P);if(!q)return;const s=K.F/q[2],L=Math.min(1.3,lit(P)),an=o.ang||0;
  g.save();g.translate(q[0],q[1]);g.rotate(an);const w=s*.045,h=s*.038;g.strokeStyle=rgbm([190,190,196],L);g.lineWidth=Math.max(1.2,s*.008);g.beginPath();
  if(o.open){g.arc(-w*.18,-h*.55-s*.012,w*.32,Math.PI,2*Math.PI);g.moveTo(w*.14,-h*.55-s*.012);g.lineTo(w*.14,-h*.1)}else g.arc(0,-h*.5,w*.32,Math.PI,2*Math.PI);g.stroke();
  const gr=g.createLinearGradient(-w/2,0,w/2,0);gr.addColorStop(0,rgbm([120,96,40],L));gr.addColorStop(.45,rgbm([226,196,110],L*1.1));gr.addColorStop(1,rgbm([110,86,36],L));g.fillStyle=gr;g.fillRect(-w/2,-h*.5,w,h);
  g.fillStyle=rgbm([40,30,16],L);g.beginPath();g.arc(0,0,Math.max(.8,s*.005),0,7);g.fill();g.restore()}})}
// ================== EL PASILLO (cámara 2) ==================
// Pasillo estrecho. x a la derecha, z hacia la puerta de casa (al fondo), y arriba. La cámara está arriba, en la pared de delante, en el
// centro. A la derecha (cerca) la puerta de mi cuarto; a la izquierda el paso al salón; la puerta de casa abre hacia dentro con la bisagra
// a la izquierda (abierta del todo queda pegada a la izquierda, y el sillón cabe por el hueco).
const HX0=-.7,HX1=.7,HZ0=0,HZ1=3.7,HH=2.5;
const CAMHB={x:.05,y:2.38,z:.08};
const CAMH=aimCam(CAMHB,[.05,.82,3.3],820);
const FD={x0:-.45,x1:.45,h:2.05,z:HZ1-.03,w:.9};
const BDH={z0:.9,z1:1.7,h:2.0};
const LVD={z0:1.2,z1:2.2,h:2.05};
const HT={x0:.38,x1:HX1,z0:2.2,z1:2.8,h:.8,dz0:2.28,dz1:2.72,dy0:.645,dy1:.755};
const HLAMP=[0,2.45,1.9],MAT={x0:-.36,x1:.36,z0:3.22,z1:3.62};
const BELL_T=[.5,.815,2.32];
function hallEnv(mode){const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.4,mode};if(String(mode).startsWith('flash')){const f=FLASH[mode];env.lights.push({x:f[0],y:f[1],z:f[2],i:2.4,fall:.32});env.amb=.1;return env}
  if(mode==='lit'){env.lights.push({x:HLAMP[0],y:HLAMP[1]-.12,z:HLAMP[2],i:2.4,fall:.3});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:HX0-.9,y:1.4,z:(LVD.z0+LVD.z1)/2,i:1.5,fall:.3});env.lights.push({x:HX1+1.1,y:1.4,z:(BDH.z0+BDH.z1)/2,i:.6,fall:.4});env.amb=.2}
  else{env.lights.push(irLight(CAMH,2.2));env.amb=.015;env.ir=1}return env}
// ---------- la puerta de casa: puntos sobre la hoja (s desde la bisagra, y, off hacia dentro del piso) ----------
function fdPt(a,s,y,off=0){return [FD.x0+Math.cos(a)*s-Math.sin(a)*off,y,FD.z-Math.sin(a)*s-Math.cos(a)*off]}
const fdHandle=(a,hd)=>fdPt(a,.8,1.0,.07);
// ---------- texturas ----------
function gotele(x,w,h,seed,col=[214,208,196]){x.fillStyle=rgbm(col,1);x.fillRect(0,0,w,h);
  for(let i=0;i<w*h/24;i++){const px=hash(seed+i*1.37)*w,py=hash(seed+i*2.71)*h,r=.7+hash(seed+i*3.3)*1.5;x.fillStyle=hash(seed+i*5.9)<.55?'rgba(255,255,250,.2)':'rgba(70,64,56,.15)';x.fillRect(px-r,py-r,r*2,r*2)}
  for(let i=0;i<40;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=30+hash(seed+i*2.2)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(110,100,84,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const bh=.08*WPX;x.fillStyle='rgb(118,90,62)';x.fillRect(0,h-bh,w,bh);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,h-bh,w,2);x.fillStyle='rgba(255,240,220,.12)';x.fillRect(0,h-bh+2,w,2)}
function frameHole(x,X0,X1,Y0,Y1){x.fillStyle='rgb(104,78,52)';x.fillRect(X0-9,Y0-9,X1-X0+18,Y1-Y0+9);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X0-2,Y0-2,X1-X0+4,Y1-Y0+2);x.clearRect(X0,Y0,X1-X0,Y1-Y0)}
function hallFarAlb(){return wallAlbedo('hfar',HX1-HX0,HH,(x,w,h)=>{wallpaper(x,w,h,3,[188,184,168]);const X=v=>(v-HX0)*WPX,Y=v=>(HH-v)*WPX;frameHole(x,X(FD.x0),X(FD.x1),Y(FD.h),Y(0))})}
function hallLeftAlb(){return wallAlbedo('hleft',HZ1-HZ0,HH,(x,w,h)=>{wallpaper(x,w,h,7,[188,184,168]);const X=z=>(z-HZ0)*WPX,Y=v=>(HH-v)*WPX;frameHole(x,X(LVD.z0),X(LVD.z1),Y(LVD.h),Y(0));
  // un cuadro (lámina de un paisaje), el telefonillo y el interruptor
  x.fillStyle='rgb(60,44,30)';x.fillRect(X(2.48),Y(1.74),X(2.92)-X(2.48),Y(1.3)-Y(1.74));x.fillStyle='rgb(200,196,180)';x.fillRect(X(2.51),Y(1.71),X(2.89)-X(2.51),Y(1.33)-Y(1.71));
  const gr=x.createLinearGradient(0,Y(1.71),0,Y(1.33));gr.addColorStop(0,'rgb(140,160,180)');gr.addColorStop(.55,'rgb(190,190,170)');gr.addColorStop(.6,'rgb(90,110,70)');gr.addColorStop(1,'rgb(70,90,60)');x.fillStyle=gr;x.fillRect(X(2.54),Y(1.68),X(2.86)-X(2.54),Y(1.36)-Y(1.68));
  x.fillStyle='rgb(222,218,204)';x.fillRect(X(3.3),Y(1.62),X(3.42)-X(3.3),Y(1.38)-Y(1.62));x.fillStyle='rgb(60,60,60)';x.fillRect(X(3.32),Y(1.58),X(3.4)-X(3.32),Y(1.52)-Y(1.58));for(let i=0;i<4;i++)x.fillRect(X(3.33)+i*3,Y(1.48),2,6);
  x.fillStyle='rgb(230,226,214)';x.fillRect(X(3.52),Y(1.16),X(3.6)-X(3.52),Y(1.04)-Y(1.16));x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X(3.55),Y(1.13),3,10)})}
function hallRightAlb(){return wallAlbedo('hright',HZ1-HZ0,HH,(x,w,h)=>{wallpaper(x,w,h,13,[188,184,168]);const X=z=>(HZ1-z)*WPX,Y=v=>(HH-v)*WPX;frameHole(x,X(BDH.z1),X(BDH.z0),Y(BDH.h),Y(0));
  // lámina enmarcada encima del mueble
  x.fillStyle='rgb(40,34,28)';x.fillRect(X(2.74),Y(1.78),X(2.26)-X(2.74),Y(1.24)-Y(1.78));x.fillStyle='rgb(226,220,204)';x.fillRect(X(2.7),Y(1.74),X(2.3)-X(2.7),Y(1.28)-Y(1.74));
  x.fillStyle='rgba(60,50,40,.7)';x.beginPath();x.ellipse((X(2.7)+X(2.3))/2,(Y(1.74)+Y(1.28))/2,(X(2.3)-X(2.7))*.28,(Y(1.28)-Y(1.74))*.32,0,0,7);x.fill()})}
function hallCeilAlb(){return wallAlbedo('hceil',HX1-HX0,HZ1-HZ0,(x,w,h)=>{gotele(x,w,h,19,[220,216,206]);x.clearRect(0,h-.09*WPX,w,.09*WPX);x.fillStyle='rgb(220,216,206)';x.fillRect(0,h-.09*WPX,w,.09*WPX);
  x.strokeStyle='rgba(80,70,60,.25)';x.lineWidth=3;x.strokeRect(6,6,w-12,h-12)})}
const HFPX=150;
function hallFloorAlb(){return txc('hfloor',Math.round((HX1-HX0)*HFPX),Math.round((HZ1-HZ0)*HFPX),(x,w,h)=>{x.fillStyle='rgb(124,88,56)';x.fillRect(0,0,w,h);
  const L=.42*HFPX,Wd=.075*HFPX;for(let i=0;i*Wd<w;i++){const off=hash(i*3.3)*L;for(let j=-1;j*L<h;j++){const v=hash(i*13.1+j*7.7);x.fillStyle=`rgb(${116+v*44|0},${80+v*32|0},${48+v*22|0})`;x.fillRect(i*Wd,j*L+off,Wd-1,L-1)}}
  for(let i=0;i<300;i++){x.fillStyle=`rgba(60,36,18,${.05+.08*hash(i)})`;x.fillRect(hash(i*2.3)*w,hash(i*4.1)*h,1,8+hash(i*5)*20)}
  const X=v=>(v-HX0)*HFPX,Z=v=>(HZ1-v)*HFPX;let gr=x.createLinearGradient(X(-.3),0,X(.3),0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(220,200,170,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*HFPX,(z1-z0)*HFPX);x.restore()};
  sh(HX0,0,HX0+.05,HZ1,.3,6);sh(HX1-.05,0,HX1,HZ1,.3,6);sh(HX0,HZ1-.05,HX1,HZ1,.3,6);
  x.fillStyle='rgb(120,92,60)';x.fillRect(X(MAT.x0),Z(MAT.z1),(MAT.x1-MAT.x0)*HFPX,(MAT.z1-MAT.z0)*HFPX);for(let i=0;i<900;i++){x.fillStyle=hash(i*3.3)<.5?'rgba(60,40,20,.35)':'rgba(200,170,120,.25)';x.fillRect(X(MAT.x0)+hash(i*1.9)*(MAT.x1-MAT.x0)*HFPX,Z(MAT.z1)+hash(i*2.9)*(MAT.z1-MAT.z0)*HFPX,1.5,3)}
  x.strokeStyle='rgba(40,28,16,.6)';x.lineWidth=3;x.strokeRect(X(MAT.x0)+4,Z(MAT.z1)+4,(MAT.x1-MAT.x0)*HFPX-8,(MAT.z1-MAT.z0)*HFPX-8)})}
// ---------- caminos ----------
const PS2=mkPath([[.0,3.1],[.05,2.3],[.3,1.62],[.9,1.3]]);                     // 10-11: entra en su cuarto
const PN3=[[-1.4,1.7],[-.5,1.7],[.12,1.47]];                                   // 13-11: el sillón sale del salón y se para delante de mi puerta
const PBK=[[0,4.75],[0,3.75],[.02,2.2]];                                       // 14-11: vuelve de la calle
function polyAt(P,k){let L=0;const sg=[];for(let i=0;i<P.length-1;i++){const l=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);sg.push([L,l]);L+=l}const d=clamp(k)*L;
  for(let i=0;i<sg.length;i++){if(d<=sg[i][0]+sg[i][1]||i===sg.length-1){const f=clamp((d-sg[i][0])/(sg[i][1]||1));return [lerp(P[i][0],P[i+1][0],f),lerp(P[i][1],P[i+1][1],f)]}}return P[P.length-1]}
// cerca de una puerta del fondo: lo que queda al otro lado se pinta con las paredes (la pared y la hoja lo tapan) y lo de este lado, encima
function figSplitWall(QB,Q,J,cfg,o,wz,bIn){if(J.pel[2]<wz-.45&&J.head[2]<wz-.3)return false;QB.push(figItem(J,cfg,Object.assign({},o,{bias:-5.5,zcut:{ax:2,z:wz,keep:'in'}})));Q.push(figItem(J,cfg,Object.assign({},o,{bias:bIn,zcut:{ax:2,z:wz,keep:'out'}})));return true}
const LANDK=p=>p[2]>3.72?clamp(1-(p[2]-3.72)*1.6,.06,1):1;      // el rellano: oscuro
// paso: de una postura de pie a otra moviendo un pie y luego el otro
function stepMove(A,B,k){const p=pMix(A,B,clamp(k),MANC);p.feet=[0,1].map(j=>{const kk=clamp((k-j*.5)/.5),f=vM(A.feet[j],B.feet[j],ease(kk));f[1]+=.06*Math.sin(Math.PI*kk);return f});return p}
// ---------- estado del pasillo en cada momento ----------
// ks: {mo,u,mode,fd (ángulo de la puerta de casa),hd (picaporte 0..1),bolt (cerrojo 0..1),bd (puerta de mi cuarto),man,cfg,ch (el sillón),trail,clock}
function hState(mo,u){const D=DAYS[mo];const ks={mo,u,mode:D.mode,fd:0,hd:0,bolt:1,bell:null,key:null,bd:0,man:null,cfg:MANC,eyes:0,prints:[],ch:null,trail:null,clock:D.s0+u};
  if(mo==='set2'){ks.bd=1.3;ks.man=walkP(gait(PS2,Math.max(0,u-.1)*.95,MANC,{step:.6}))}
  else if(mo==='n3'){const k=ez(u,N3_SLIDE[0],N3_SLIDE[1]),p=polyAt(PN3,k);ks.ch={x:p[0],z:p[1],yaw:Math.PI/2,dent:ease(seg01(u,N3_SINK[0],N3_SINK[1])),cut:{ax:0,v:HX0,keep:'gt'}};
    if(u>N3_SINK[0]&&u<N3_SINK[1]+.1)ks.ch.tip=-.012*Math.sin(seg01(u,N3_SINK[0],N3_SINK[1]+.1)*Math.PI)}
  else if(mo==='drag'){ks.fd=1.56;ks.bolt=0;
    // lo saco de espaldas: voy delante, tiro del respaldo y el sillón (de cara a la cámara) se arrastra detrás de mí hacia la puerta de casa
    const z=lerp(1.55,3.35,ez(u,0,2.4)*.2+seg01(u,0,2.4)*.8);ks.ch={x:0,z,yaw:Math.PI,cut:{ax:2,v:FD.z,keep:'lt'}};if(u>.05&&u<2.4)ks.ch.jx=(hash(Math.floor(u*24))-.5)*.006;
    const zm=z+.8,G=gait(mkPath([[0,1.2],[0,5.2]]),zm-1.2,MANC,{step:.4,back:1});const p=walkP(G,{pitch:.16});const T=chT(ks.ch);p.hands=[T(-.27,1.0,-.41),T(.27,1.0,-.41)];p.elb=[[-.6,-.6,-.2],[.6,-.6,-.2]];ks.man=p}
  else if(mo==='back'){ks.bolt=1-ez(u,BK_BOLT[0],BK_BOLT[1]);ks.hd=ez(u,BK_HANDLE[0],BK_HANDLE[1]-.05)*(1-ez(u,BK_OPEN[0]+.3,BK_OPEN[0]+.5));ks.fd=1.56*Math.pow(ease(seg01(u,BK_OPEN[0],BK_OPEN[1])),1.2);
    if(u>BK_OPEN[0])ks.fdJit=.004*Math.sin(u*37)*(1-seg01(u,BK_OPEN[0],BK_OPEN[1]));
    const k=ez(u,BK_IN[0],BK_IN[1]),p=polyAt(PBK,k);ks.ch={x:p[0],z:p[1],yaw:Math.PI,wet:1,cut:{ax:2,v:FD.z,keep:'lt'}};ks.trail=[[0,4.3],[0,Math.min(4.3,p[1]+.25)]];if(p[1]>4.1)ks.trail=null}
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
  // el reguero de agua que deja el sillón mojado
  if(ks.trail){const tr=ks.trail;Q.push({p:[[0,.003,0],[1,.003,0],[0,.003,1]],c:[0,0,0],a:0,bias:-4.2,nocull:1,f:(g,K)=>{const L=lit([0,0,(tr[0][1]+tr[1][1])/2]);ribbon(g,K,tr,()=>.28,rgbma([10,8,6],L,.4));
    for(let i=0;i<22;i++){const z=lerp(tr[0][1],tr[1][1],i/21);blob(g,K,(hash(i*3.3)-.5)*.5,z+(hash(i*5.1)-.5)*.1,.03+hash(i*2.2)*.05,i*7,rgbma([6,6,6],L,.35))}
    if(ks.mode==='ir'){const q=K.P(0,.003,(tr[0][1]+tr[1][1])/2);if(q)glowAt(g,q[0],q[1],K.F*.4/q[2],[255,255,255],.07)}}})}
  // plafón del techo
  Q.push({p:[vA(HLAMP,[-.15,0,0]),vA(HLAMP,[.15,0,0]),vA(HLAMP,[0,0,.15])],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const pts=[];for(let i=0;i<20;i++){const a=i/20*6.28,p=K.P(HLAMP[0]+Math.cos(a)*.17,HH-.005,HLAMP[2]+Math.sin(a)*.17);if(!p)return;pts.push(p)}const c=K.P(HLAMP[0],HH-.07,HLAMP[2]);if(!c)return;
    const on=ks.mode==='lit';g.fillStyle=on?'rgb(255,250,236)':rgbm([214,210,200],lit(HLAMP));g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const r=K.F*.12/c[2];g.beginPath();g.ellipse(c[0],c[1]-r*.15,r*1.35,r*.55,0,0,Math.PI);g.fill();if(on){glowAt(g,c[0],c[1],K.F*.7/c[2],[255,240,210],.5);glowAt(g,c[0],c[1],K.F*.2/c[2],[255,255,250],.8)}}});
  // la puerta del dormitorio (cerca, a la derecha): abre hacia dentro del cuarto (bisagra en z1)
  {const a=ks.bd||0,w=BDH.z1-BDH.z0,ed=[HX1+Math.sin(a)*w,BDH.z1-Math.cos(a)*w];const A=[ed[0],BDH.h-.01,ed[1]],B=[HX1+.005,BDH.h-.01,BDH.z1],C=[HX1+.005,.01,BDH.z1],D=[ed[0],.01,ed[1]];
    Q.push({p:[A,B,C,D],c:[200,196,186],bias:-.1,f:(g,K,it)=>texQuad(g,K,[A,B,D,C],160,400,x=>{x.fillStyle='rgb(206,202,192)';x.fillRect(0,0,160,400);x.strokeStyle='rgba(90,80,70,.5)';x.lineWidth=3;x.strokeRect(16,16,128,170);x.strokeRect(16,214,128,170);
      x.fillStyle='#b8a060';x.fillRect(10,192,22,10)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})})}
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
  // el sillón
  if(ks.ch)chairItems(Q,QB,ks.ch,{lit,cam:K.c,t:ks.u,bias:.2});
  // él
  if(ks.man){const J=skJoints(ks.man,ks.cfg);const o={lit,hl:[0,-.3],eyes:ir&&ks.eyes?1:0,ir};if(!figSplitWall(QB,Q,J,ks.cfg,o,FD.z,.3))Q.push(figItem(J,ks.cfg,Object.assign({},o,{zcut:{ax:0,z:HX1+.02,keep:'out'},bias:.3})));
    ks.J=J}
  return {QB,Q,env,lit}}
// ---------- plano de la cámara 1 ----------
const [RCH,rch]=OFF(W,H);
function hallFrame(g,ks,cam){const K=cam3(cam);const M=hallWorld(ks,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
function camHShot(g,t,mo,u,o={}){const ks=hState(mo,u);const z=o.zoom||1;const {K}=hallFrame(rch,ks,CAMH);let at=o.at||[.05,.9,3.0];if(at==='head')at=ks.J?ks.J.head:[.1,1.5,2];if(at==='feet')at=ks.J?vM(ks.J.legs[0].an,ks.J.legs[1].an,.5):[.1,.1,2];if(at==='chair')at=ks.ch?chT(ks.ch)(0,.55,0):[0,.6,2];if(at==='seat')at=ks.ch?chT(ks.ch)(0,.48,.05):[0,.5,2];
  const src=digiZoom(RCH,K,at,z);const ir=ks.mode==='ir';cctv(g,src,t,{soft:.6,con:ir?1.3:1.16,br:ir?1.12:1.04,noise:ir?.18:.13});
  SHOT={kind:'cctv',cam:2,place:'PASILLO',date:DAYS[mo].date,sec:o.clock??ks.clock,zoom:z,ir,lapse:ks.lapse};return ks}
// ================== EL SALÓN (cámara 1) ==================
// x a la derecha, z hacia el fondo, y arriba. La cámara está arriba, en la pared de delante (a la izquierda del centro) y mira hacia la
// esquina del fondo a la derecha, donde está el sillón. En la pared derecha: la ventana con el radiador debajo; en la del fondo, a la
// izquierda, el paso al pasillo; el reloj de pared, entre los dos. La lámpara de pie, delante del radiador.
const LX0=-1.6,LX1=1.6,LZ0=0,LZ1=4.0,LHH=2.55;
const CAM1B={x:-1.2,y:2.42,z:.14};
const CAM1=aimCam(CAM1B,[0,.55,3.35],900);
const LDR={x0:-1.25,x1:-.3,h:2.05};                         // el paso al pasillo (pared del fondo)
const LWIN={z0:1.95,z1:2.9,y0:1.0,y1:2.15};                  // la ventana (pared derecha)
const RAD={x0:LX1-.13,x1:LX1-.03,y0:.15,y1:.72,z0:2.0,z1:2.82}; // el radiador de hierro
const CHAIN_A=[LX1-.075,.56,2.9];                             // la cadena rodea el tubo del radiador
const CHAIN_L=.39;
const FLAMP={x:1.05,z:2.45,h:1.62};                           // lámpara de pie
const CLAMP=[-.1,LHH,2.1];                                    // plafón
const RUG={x0:-.95,x1:.45,z0:1.05,z1:2.5};
const WCLK={x:.12,y:1.86,r:.16};                              // reloj de pared (pared del fondo)
const CH0={x:1.1,z:3.4,yaw:-1.7};                             // el sillón en su esquina (mira hacia la izquierda)
const chAt=(c,d,o={})=>{const F=chF(c);return Object.assign({},c,{x:c.x+F[0]*d,z:c.z+F[2]*d},o)};
const CH1={x:1.03,z:3.5,yaw:-1.7};                             // la primera noche: 12 cm de lado, hacia el fondo; las dos patas del lado de la cámara rayan el suelo
const N2P={x:.2,z:3.2};const N2Y=Math.atan2(CAM1B.x-N2P.x,CAM1B.z-N2P.z);   // la segunda noche: sale 1 m y se gira hacia la cámara
const chArmL=ch=>chT(ch)(-.36,.6,-.28);                       // dónde se ata la cadena (el brazo izquierdo, por detrás)
// cuánto puede avanzar el sillón hasta que la cadena se tensa
const LURCH=(()=>{let a=0,b=.6;for(let i=0;i<30;i++){const m=(a+b)/2;if(vL(vS(chArmL(chAt(CH0,m)),CHAIN_A))<CHAIN_L)a=m;else b=m}return a})();
const CHL=chAt(CH0,LURCH);                                    // después de tirarlo: adelantado y con la cadena tensa
const BODY_Y=-1.9;                                            // él, en el suelo, delante del sillón
const BODY_P=(()=>{const fr=chT(CHL)(0,0,.43),F=[Math.sin(BODY_Y),0,Math.cos(BODY_Y)];return [fr[0]+F[0]*1.22,fr[2]+F[2]*1.22]})();
const CHE=chAt(CHL,.115);                                     // al final: el candado salta y se acerca a él
function livEnv(mode){const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.4,mode};if(String(mode).startsWith('flash')){const f=FLASH[mode];env.lights.push({x:f[0],y:f[1],z:f[2],i:2.3,fall:.3});env.amb=.12;return env}
  if(mode==='lit'){env.lights.push({x:CLAMP[0],y:CLAMP[1]-.15,z:CLAMP[2],i:2.3,fall:.28});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:LX1+.9,y:1.6,z:(LWIN.z0+LWIN.z1)/2,i:1.8,fall:.2});env.amb=.22}
  else if(mode==='lamp'){env.lights.push({x:FLAMP.x,y:FLAMP.h-.1,z:FLAMP.z,i:1.7,fall:.55});env.amb=.035}
  else{env.lights.push(irLight(CAM1,2.1));env.amb=.015;env.ir=1}return env}
// ---------- texturas ----------
// papel pintado viejo: rayas verticales con un motivo de medallones, amarilleado, con manchas y las marcas de cuadros que ya no están
function wallpaper(x,w,h,seed,col=[198,190,170]){x.fillStyle=rgbm(col,1);x.fillRect(0,0,w,h);const sw=.26*WPX;
  for(let i=0;i*sw<w;i++){x.fillStyle=i%2?'rgba(120,104,80,.10)':'rgba(255,250,236,.06)';x.fillRect(i*sw,0,sw,h);x.fillStyle='rgba(90,76,58,.18)';x.fillRect(i*sw,0,1.5,h);
    if(i%2===0)for(let j=0;j*sw*1.2<h;j++){const cx=i*sw+sw/2,cy=j*sw*1.2+(i%4?sw*.6:0);x.strokeStyle='rgba(96,82,62,.22)';x.lineWidth=1.4;x.beginPath();x.ellipse(cx,cy,sw*.22,sw*.36,0,0,7);x.stroke();
      x.beginPath();x.moveTo(cx,cy-sw*.5);x.lineTo(cx,cy+sw*.5);x.stroke();x.fillStyle='rgba(96,82,62,.16)';x.beginPath();x.arc(cx,cy,sw*.07,0,7);x.fill()}}
  for(let i=0;i<70;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h,r=20+hash(seed+i*2.3)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,hash(seed+i)<.7?'rgba(130,108,70,.09)':'rgba(255,250,235,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<1600;i++){x.fillStyle=`rgba(60,50,40,${.03+.05*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*w,hash(seed+i*6.7)*h,1.4,1.4)}
  // rodapié de madera
  const bh=.09*WPX;x.fillStyle='rgb(96,70,48)';x.fillRect(0,h-bh,w,bh);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,h-bh,w,2);x.fillStyle='rgba(255,240,220,.1)';x.fillRect(0,h-bh+2,w,2)}
function ghostFrame(x,X0,Y0,X1,Y1){x.fillStyle='rgba(255,252,240,.16)';x.fillRect(X0,Y0,X1-X0,Y1-Y0);x.strokeStyle='rgba(90,76,58,.25)';x.lineWidth=1;x.strokeRect(X0,Y0,X1-X0,Y1-Y0);x.fillStyle='rgba(40,30,20,.5)';x.beginPath();x.arc((X0+X1)/2,Y0-8,2,0,7);x.fill()}
function livFarAlb(){return wallAlbedo('lfar',LX1-LX0,LHH,(x,w,h)=>{wallpaper(x,w,h,51);const X=v=>(v-LX0)*WPX,Y=v=>(LHH-v)*WPX;frameHole(x,X(LDR.x0),X(LDR.x1),Y(LDR.h),Y(0));
  ghostFrame(x,X(.55),Y(1.75),X(.95),Y(1.25));   // un cuadro que ya no está
  // una lámina enmarcada (un paisaje de montaña)
  x.fillStyle='rgb(50,38,26)';x.fillRect(X(-.22),Y(1.7),X(-.02)-X(-.22)+0,Y(1.4)-Y(1.7));x.fillStyle='rgb(200,196,180)';x.fillRect(X(-.2),Y(1.68),X(-.04)-X(-.2),Y(1.42)-Y(1.68))})}
function livRightAlb(){return wallAlbedo('lright',LZ1-LZ0,LHH,(x,w,h)=>{wallpaper(x,w,h,57);const X=z=>(LZ1-z)*WPX,Y=v=>(LHH-v)*WPX;
  x.fillStyle='rgb(214,208,192)';x.fillRect(X(LWIN.z1)-9,Y(LWIN.y1)-9,X(LWIN.z0)-X(LWIN.z1)+18,Y(LWIN.y0)-Y(LWIN.y1)+22);x.clearRect(X(LWIN.z1),Y(LWIN.y1),X(LWIN.z0)-X(LWIN.z1),Y(LWIN.y0)-Y(LWIN.y1));
  // la mancha de humedad y la sombra del radiador (el calor ennegrece la pared)
  const gr=x.createLinearGradient(0,Y(1.3),0,Y(.72));gr.addColorStop(0,'rgba(60,50,40,0)');gr.addColorStop(1,'rgba(60,50,40,.22)');x.fillStyle=gr;x.fillRect(X(RAD.z1),Y(1.3),X(RAD.z0)-X(RAD.z1),Y(.72)-Y(1.3));
  // el interruptor junto a la esquina
  x.fillStyle='rgb(228,224,212)';x.fillRect(X(3.75),Y(1.16),10,14)})}
function livLeftAlb(){return wallAlbedo('lleft',LZ1-LZ0,LHH,(x,w,h)=>{wallpaper(x,w,h,61);const X=z=>(z-LZ0)*WPX,Y=v=>(LHH-v)*WPX;ghostFrame(x,X(2.6),Y(1.8),X(3.1),Y(1.35))})}
function livFrontAlb(){return wallAlbedo('lfront',LX1-LX0,LHH,(x,w,h)=>wallpaper(x,w,h,67))}
function livCeilAlb(){return wallAlbedo('lceil',LX1-LX0,LZ1-LZ0,(x,w,h)=>{gotele(x,w,h,71,[222,218,208]);x.strokeStyle='rgba(80,70,60,.22)';x.lineWidth=3;x.strokeRect(8,8,w-16,h-16);
  // la moldura del plafón
  const cx=(CLAMP[0]-LX0)*WPX,cy=(LZ1-CLAMP[2])*WPX;x.strokeStyle='rgba(80,70,60,.25)';x.lineWidth=2;[26,34].forEach(r=>{x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()})})}
// parquet de «punta de Hungría»: tablillas en zigzag, con el barniz gastado por donde se pisa
const LFPX=120;
function livFloorAlb(){return txc('lfloor',Math.round((LX1-LX0)*LFPX),Math.round((LZ1-LZ0)*LFPX),(x,w,h)=>{x.fillStyle='rgb(120,84,52)';x.fillRect(0,0,w,h);
  const cw=.15*LFPX,ph=.07*LFPX*1.414;for(let c=0;c*cw<w+cw;c++){const sl=c%2?1:-1;for(let j=-2;j*ph<h+cw;j++){const v=hash(c*13.1+j*7.7),x0=c*cw,x1=x0+cw,y0=j*ph+(c%2?0:cw)*0;
    x.fillStyle=`rgb(${118+v*44|0},${80+v*34|0},${48+v*24|0})`;x.beginPath();if(sl>0){x.moveTo(x0,y0);x.lineTo(x1,y0+cw);x.lineTo(x1,y0+cw+ph-1);x.lineTo(x0,y0+ph-1)}else{x.moveTo(x0,y0+cw);x.lineTo(x1,y0);x.lineTo(x1,y0+ph-1);x.lineTo(x0,y0+cw+ph-1)}x.closePath();x.fill();
    x.strokeStyle='rgba(40,24,12,.5)';x.lineWidth=1;x.stroke();for(let k=0;k<3;k++){x.strokeStyle=`rgba(60,36,18,${.08+.08*hash(v*31+k)})`;x.beginPath();const yy=y0+ph*(.25+k*.25);if(sl>0){x.moveTo(x0+2,yy+2);x.lineTo(x1-2,yy+cw-2)}else{x.moveTo(x0+2,yy+cw-2);x.lineTo(x1-2,yy+2)}x.stroke()}}}
  // el paso gastado (de la puerta al centro) y sombras junto a las paredes
  const X=v=>(v-LX0)*LFPX,Z=v=>(LZ1-v)*LFPX;let gr=x.createRadialGradient(X(-.6),Z(3.2),10,X(-.6),Z(3.2),170);gr.addColorStop(0,'rgba(220,200,170,.16)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*LFPX,(z1-z0)*LFPX);x.restore()};
  sh(LX0,0,LX0+.05,LZ1,.3,6);sh(LX1-.05,0,LX1,LZ1,.3,6);sh(LX0,LZ1-.05,LX1,LZ1,.3,6);sh(RAD.x0-.02,RAD.z0,LX1,RAD.z1,.35,8)})}
// la alfombra (dibujo persa desvaído)
function rugTex(x,w,h){x.fillStyle='rgb(120,60,50)';x.fillRect(0,0,w,h);x.strokeStyle='rgba(230,210,170,.5)';x.lineWidth=6;x.strokeRect(14,14,w-28,h-28);x.lineWidth=2;x.strokeRect(26,26,w-52,h-52);
  x.fillStyle='rgba(40,30,50,.45)';x.beginPath();x.ellipse(w/2,h/2,w*.22,h*.3,0,0,7);x.fill();x.strokeStyle='rgba(230,210,170,.35)';x.beginPath();x.ellipse(w/2,h/2,w*.16,h*.22,0,0,7);x.stroke();
  for(let i=0;i<900;i++){x.fillStyle=hash(i*1.3)<.5?'rgba(0,0,0,.12)':'rgba(255,240,200,.08)';x.fillRect(hash(i*2.1)*w,hash(i*3.7)*h,2,2)}
  for(let i=0;i<w;i+=6){x.fillStyle='rgba(230,220,190,.6)';x.fillRect(i,0,2,8);x.fillRect(i,h-8,2,8)}}
// ---------- el salón en cada momento ----------
// ls: {mo,u,mode,ch (o null),man,eyes,scr (rayas),trail (0..1),puddle,dust,rain,chain:{on,snap,len},pad,lampOn,flash,clock,lapse}
const chLerp=(A,B,k)=>Object.assign({},A,{x:lerp(A.x,B.x,k),z:lerp(A.z,B.z,k),yaw:lerpAng(A.yaw,B.yaw,k)});
const SCR_N1=[[-.36,-.38],[-.36,.38]].map(([a,f])=>[0,1].map(k=>{const p=chT(chLerp(CH0,CH1,k))(a,0,f);return [p[0],p[2]]}));   // dos rayas: las patas del lado de la cámara
const N2S=k=>{const kS=ease(clamp(k*2)),kT=ease(clamp(k*2-1));return Object.assign({},CH1,{x:lerp(CH1.x,N2P.x,kS),z:lerp(CH1.z,N2P.z,kS),yaw:lerpAng(CH1.yaw,N2Y,kT)})};
const SCR_N2=scratchLines([...Array(24)].map((_,i)=>N2S(i/23)));
const scrPart=(L,k)=>k<=0?[]:L.map(l=>{const n=Math.max(2,Math.ceil(l.length*k));return l.slice(0,n)});
const SCR_TH=scratchLines([CH0,CHL]),SCR_END=scratchLines([CHL,CHE]);
const RET_PATH=[[-.78,4.35],[-.78,3.75],[-.35,3.36],[.3,3.3],[.75,3.37],[1.1,3.4]];
function lState(mo,u){const D=DAYS[mo];const ls={mo,u,mode:D.mode,ch:Object.assign({},CH0),man:null,cfg:MANC,scr:[],trail:0,puddle:0,dust:0,rain:0,chain:null,lampOn:0,clock:D.s0+u};
  if(mo==='set1'){const k=ez(u,1.35,2.1);const p=standP(.3,2.95,lerp(1.25,-2.6,k));p.feet=turnFeet(.3,2.95,1.25,-2.6,k);if(k>.5)lookAt(p,[CAM1B.x,CAM1B.y,CAM1B.z],ez(u,1.8,2.4));
    const J0=skJoints(p,MANC);if(k<.3){p.hands=[restHand(J0,0),vM(restHand(J0,1),chT(CH0)(-.3,1.08,-.35),ez(u,0,.35)*(1-ez(u,1.1,1.4)))]}ls.man=p}
  else if(mo==='n1'){const k=ez(u,N1_JERK[0],N1_JERK[1]);ls.ch=Object.assign({},CH0,{x:lerp(CH0.x,CH1.x,k),z:lerp(CH0.z,CH1.z,k),yaw:lerpAng(CH0.yaw,CH1.yaw,k)});
    if(u>N1_JERK[0]&&u<N1_JERK[1]+.12){ls.ch.jx=(hash(Math.floor(u*60))-.5)*.012}ls.scr=scrPart(SCR_N1,k)}
  else if(mo==='m1'){ls.ch=Object.assign({},CH1);ls.scr=SCR_N1}
  else if(mo==='n2'){const kS=ez(u,N2_SLIDE[0],N2_SLIDE[1]),kT=ez(u,N2_TURN[0],N2_TURN[1]);ls.ch=Object.assign({},CH1,{x:lerp(CH1.x,N2P.x,kS),z:lerp(CH1.z,N2P.z,kS),yaw:lerpAng(CH1.yaw,N2Y,kT),dent:ease(seg01(u,N2_SINK[0],N2_SINK[1]))});
    if(u>N2_SINK[0]&&u<N2_SINK[1]+.1)ls.ch.tip=-.012*Math.sin(seg01(u,N2_SINK[0],N2_SINK[1]+.1)*Math.PI);
    ls.scr=SCR_N1.concat(scrPart(SCR_N2,u<N2_SLIDE[0]?0:u<N2_TURN[0]?kS*.5:.5+kT*.5))}
  else if(mo==='rain'){ls.ch=null;ls.dust=1;ls.rain=1;ls.scr=SCR_N1.concat(SCR_N2)}
  else if(mo==='ret'){ls.ch.wet=1;ls.trail=1;ls.puddle=1;ls.rain=1;ls.scr=SCR_N1.concat(SCR_N2)}
  else if(mo==='chain'){ls.ch.wet=.35;ls.trail=.35;ls.puddle=.3;ls.scr=SCR_N1.concat(SCR_N2);ls.chain={len:CHAIN_L,swing:.7*Math.sin(u*7.5)*Math.exp(-u*1.6)}}
  else if(mo==='sit'){ls.ch.wet=.12;ls.trail=.15;ls.scr=SCR_N1.concat(SCR_N2);ls.chain={len:CHAIN_L};ls.lampOn=1;
    const stP=standP(chT(CH0)(0,0,.7)[0],chT(CH0)(0,0,.7)[2],CH0.yaw,{stance:.12});const sP=sitChP(CH0,{sleep:ez(u,SIT_SLEEP+.1,SIT_SLEEP+1.0)});
    ls.man=u<SIT_DOWN[0]?stP:u<SIT_DOWN[1]?pMix(stP,sP,ease(seg01(u,SIT_DOWN[0],SIT_DOWN[1])),MANC):sP;ls.sitter=u>SIT_DOWN[0]+.25;
    if(u>SIT_SLEEP){ls.lapse='x60';ls.clock=D.s0+SIT_SLEEP+(u-SIT_SLEEP)*60}}
  else if(mo==='thr')thrState(ls,u);
  return ls}
// la noche del final: el sillón tira de la cadena, se vuelca hacia delante y lo tira al suelo; luego el cojín se hunde y, al final, el candado salta
function thrState(ls,u){ls.ch.wet=.08;ls.trail=.12;ls.scr=SCR_N1.concat(SCR_N2);ls.chain={len:CHAIN_L};ls.lampOn=u<TH_POP?1:0;if(u<TH_POP){ls.mode='lamp';if(u>TH_POP-.35)ls.lampOn=hash(Math.floor(u*30))>.45?1:.25}
  if(u>=TH_POP&&u<TH_POP+.5)ls.flash=.75*Math.exp(-(u-TH_POP)*9);
  const v=u-(LT(14)-LT(12));   // u de la línea 14
  // el sillón
  const kL=ez(u,TH_LURCH[0],TH_LURCH[1]);let ch=chAt(CH0,LURCH*Math.pow(kL,1.4));
  if(u>TH_SHUD[0]&&u<TH_SHUD[1]){const k=Math.sin(seg01(u,TH_SHUD[0],TH_SHUD[1])*Math.PI);ch.jx=(hash(Math.floor(u*50))-.5)*.016*k;ch.jz=(hash(Math.floor(u*50)+.5)-.5)*.016*k}
  const tip=.5*ez(u,TH_TIP[0],TH_TIP[1])*(1-Math.pow(seg01(u,TH_BACK[0],TH_BACK[1]),2));ch.tip=tip;
  ch.dent=ease(seg01(u,TV_SINK[0],TV_SINK[1]));
  if(v>TE_PULL[0]){const pl=t0=>Math.sin(seg01(v,t0,t0+.2)*Math.PI);ch=chAt(ch,.03*(pl(TE_PULL[0])+pl(TE_PULL2[0])));ch.tip=.03*(pl(TE_PULL[0])+pl(TE_PULL2[0]))}
  if(v>TE_SNAP){ch=chAt(ch,.115*Math.pow(ez(v,TE_CREEP[0],TE_CREEP[1]),.8));ch.dent=1+.25*ez(v,TE_CREEP[0],TE_CREEP[1])}
  ls.ch=ch;ls.chain.snap=v>TE_SNAP?1:0;ls.chain.snapT=v-TE_SNAP;
  if(u>TH_LURCH[0])ls.scr=ls.scr.concat(scrPart(SCR_TH,kL));if(v>TE_SNAP)ls.scr=ls.scr.concat(scrPart(SCR_END,ez(v,TE_CREEP[0],TE_CREEP[1])));
  // él: dormido en el sillón → volando → boca abajo en el suelo
  const sitNow=()=>sitChP(ch,{sleep:1});
  const F0=chF(CHL),fr=chT(CHL)(0,0,.43),FB=[Math.sin(BODY_Y),0,Math.cos(BODY_Y)];
  const air=Object.assign(proneP(fr[0]+FB[0]*.45,fr[2]+FB[2]*.45,BODY_Y),{py:.62,pitch:1.05,hp:-.2,hr:.3});air.feet=[vC(fr,FB,-.1,[0,1,0],.32,chR(CHL),-.12),vC(fr,FB,-.05,[0,1,0],.25,chR(CHL),.14)];air.toe=null;air.knee=null;
  air.hands=[vC(fr,FB,1.0,[0,1,0],.15,chR(CHL),-.25),vC(fr,FB,1.05,[0,1,0],.2,chR(CHL),.28)];
  const up=.55*ez(u,TV_HEAD[0],TV_HEAD[1])*(1-.2*ez(v,TE_SNAP+.1,TE_SNAP+.5));
  const land=proneP(BODY_P[0],BODY_P[1],BODY_Y,{up,hy:-.25*up});
  if(u<TH_TIP[0]+.06){ls.man=sitNow();ls.sitter=1}
  else if(u<TH_FLY[1]){const k=seg01(u,TH_TIP[0]+.06,TH_FLY[1]);ls.man=k<.5?pMix(sitNow(),air,ease(k*2),MANC):pMix(air,land,ease(k*2-1),MANC);ls.sitter=k<.25}
  else ls.man=land;
  ls.eyes=0}
// ---------- el mundo del salón ----------
function livWorld(ls,K){const env=livEnv(ls.mode),ir=ls.mode==='ir';const lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08*(p[2]>LZ1?clamp(1-(p[2]-LZ1)*1.8,.08,1):1),.015,1.35);ls.lit=lit;
  const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall(key,alb,P,env);const cam=CAM1B,cpos=K.c;
  // detrás del paso: el pasillo (oscuro de noche)
  QB.push({p:[[LDR.x0,0,LZ1],[LDR.x1,0,LZ1],[LDR.x1,2,LZ1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{const m=ls.mode==='day'?.5:ls.mode==='lit'?.14:ls.mode==='lamp'?.05:.15;
    polyFill(g,K,[[LDR.x0-.5,0,LZ1],[LDR.x1+.5,0,LZ1],[LDR.x1+.5,0,LZ1+1.4],[LDR.x0-.5,0,LZ1+1.4]],rgbm([160,150,136],m*.8));polyFill(g,K,[[LDR.x0-.5,0,LZ1+1.4],[LDR.x1+.5,0,LZ1+1.4],[LDR.x1+.5,2.5,LZ1+1.4],[LDR.x0-.5,2.5,LZ1+1.4]],rgbm([200,192,172],m));
    polyFill(g,K,[[LDR.x0-.5,0,LZ1],[LDR.x0-.5,0,LZ1+1.4],[LDR.x0-.5,2.5,LZ1+1.4],[LDR.x0-.5,2.5,LZ1]],rgbm([200,192,172],m*.7))}});
  // la ventana: noche, día o lluvia
  QB.push({p:[[LX1,LWIN.y0,LWIN.z0],[LX1,LWIN.y0,LWIN.z1],[LX1,LWIN.y1,LWIN.z1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>polyFill(g,K,[[LX1+.03,LWIN.y1,LWIN.z0],[LX1+.03,LWIN.y1,LWIN.z1],[LX1+.03,LWIN.y0,LWIN.z1],[LX1+.03,LWIN.y0,LWIN.z0]],ls.mode==='day'?'rgb(246,246,240)':ls.mode==='lit'||ls.mode==='lamp'?'rgb(20,20,22)':'rgb(26,26,28)')});
  // suelo, paredes y techo horneados
  const fA=livFloorAlb(),fl=bakedWall('lfl',fA,(i,j)=>[LX0+i/LFPX,0,LZ1-j/LFPX],env);
  QB.push({p:[[LX0,0,LZ1],[LX1,0,LZ1],[LX1,0,LZ0],[LX0,0,LZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[LX0,0,LZ1],[LX1,0,LZ1],[LX0,0,LZ0],[LX1,0,LZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const fw=LB('lfar',livFarAlb(),(i,j)=>[LX0+i/WPX,LHH-j/WPX,LZ1]);QB.push({p:[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX1,0,LZ1],[LX0,0,LZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX0,0,LZ1],[LX1,0,LZ1]],fw.width,fw.height,x=>x.drawImage(fw,0,0),false)});
  const lw=LB('lleft',livLeftAlb(),(i,j)=>[LX0,LHH-j/WPX,LZ0+i/WPX]);QB.push({p:[[LX0,LHH,LZ0],[LX0,LHH,LZ1],[LX0,0,LZ1],[LX0,0,LZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[LX0,LHH,LZ0],[LX0,LHH,LZ1],[LX0,0,LZ0],[LX0,0,LZ1]],lw.width,lw.height,x=>x.drawImage(lw,0,0),false)});
  const rw=LB('lright',livRightAlb(),(i,j)=>[LX1,LHH-j/WPX,LZ1-i/WPX]);QB.push({p:[[LX1,LHH,LZ1],[LX1,LHH,LZ0],[LX1,0,LZ0],[LX1,0,LZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[LX1,LHH,LZ1],[LX1,LHH,LZ0],[LX1,0,LZ1],[LX1,0,LZ0]],rw.width,rw.height,x=>x.drawImage(rw,0,0),false)});
  if(cpos.z>.3){const frw=LB('lfront',livFrontAlb(),(i,j)=>[LX1-i/WPX,LHH-j/WPX,LZ0]);QB.push({p:[[LX1,LHH,LZ0],[LX0,LHH,LZ0],[LX0,0,LZ0],[LX1,0,LZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[LX1,LHH,LZ0],[LX0,LHH,LZ0],[LX1,0,LZ0],[LX0,0,LZ0]],frw.width,frw.height,x=>x.drawImage(frw,0,0),false)})}
  const cw=LB('lceil',livCeilAlb(),(i,j)=>[LX0+i/WPX,LHH,LZ1-j/WPX]);QB.push({p:[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX1,LHH,LZ0],[LX0,LHH,LZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX0,LHH,LZ0],[LX1,LHH,LZ0]],cw.width,cw.height,x=>x.drawImage(cw,0,0),false)});
  // la alfombra
  {const P4=[[RUG.x0,.006,RUG.z1],[RUG.x1,.006,RUG.z1],[RUG.x0,.006,RUG.z0],[RUG.x1,.006,RUG.z0]];QB.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:-4.5,nocull:1,f:(g,K,it)=>texQuad(g,K,P4,280,290,rugTex,{L:clamp(lit([(RUG.x0+RUG.x1)/2,0,(RUG.z0+RUG.z1)/2]),0,1.2),fk:0,fc:[0,0,0]})})}
  // marcas del suelo: el cuadrado limpio donde estuvo el sillón, el reguero de agua, el charco y las rayas
  if(ls.dust){const pts=[[-.43,-.43],[.43,-.43],[.43,.43],[-.43,.43]].map(([a,f])=>{const p=chT(CH0)(a*.98,0,f*.98);return [p[0],p[2]]});Q.push({p:[[0,.003,0],[1,.003,0],[0,.003,1]],c:[0,0,0],a:0,bias:-4.3,nocull:1,f:(g,K)=>{
    const L=lit([CH0.x,0,CH0.z]);floorPoly(g,K,pts,rgbma([230,190,140],L,.34));g.strokeStyle=rgbma([30,22,14],L,.5);g.lineWidth=2;g.beginPath();pts.forEach(p=>{const q=K.P(p[0],.003,p[1]);if(q)g.lineTo(q[0],q[1])});g.closePath();g.stroke();legPts(CH0,1).forEach(p=>{const q=K.P(p[0],.003,p[1]);if(q){const s=K.F/q[2];g.fillStyle=rgbma([20,12,6],L,.7);g.beginPath();g.ellipse(q[0],q[1],s*.03,s*.016,0,0,7);g.fill()}})}})}
  if(ls.trail>0){Q.push({p:[[0,.003,0],[1,.003,0],[0,.003,1]],c:[0,0,0],a:0,bias:-4.25,nocull:1,f:(g,K)=>{const L=lit([.3,0,3.4]);
    ribbon(g,K,RET_PATH,i=>.27+.04*Math.sin(i*2.1),rgbma([10,8,6],L,.38*ls.trail));for(let i=0;i<40;i++){const k=i/39,s0=Math.min(RET_PATH.length-1.001,k*(RET_PATH.length-1)),a=RET_PATH[s0|0],b=RET_PATH[(s0|0)+1],f=s0%1,p=[lerp(a[0],b[0],f)+(hash(i*3.3)-.5)*.4,lerp(a[1],b[1],f)+(hash(i*5.1)-.5)*.4];
      blob(g,K,p[0],p[1],.03+hash(i*2.2)*.05,i*7,rgbma([6,6,6],L,.35*ls.trail))}
    if(ls.mode==='ir'){const gl=K.P(.2,.003,3.38);if(gl)glowAt(g,gl[0],gl[1],K.F*.5/gl[2],[255,255,255],.08*ls.trail)}}})}
  if(ls.puddle>0&&ls.ch){const c=chT(ls.ch)(0,0,.15);Q.push({p:[[c[0],.004,c[2]],[c[0]+.1,.004,c[2]],[c[0],.004,c[2]+.1]],c:[0,0,0],a:0,bias:-4.1,nocull:1,f:(g,K)=>{const L=lit(c);blob(g,K,c[0],c[2],.5,11,rgbma([8,6,4],L,.42*ls.puddle),22,1.1);
    const q=K.P(c[0]+.1,.004,c[2]-.15);if(q&&ls.mode==='ir')glowAt(g,q[0],q[1],K.F*.18/q[2],[255,255,255],.14*ls.puddle)}})}
  if(ls.scr.length)scratchItem(Q,ls.scr,lit);
  // el radiador de hierro (columnas), sus patas y el tubo del extremo
  {const r=RAD;cube(Q,S0,r.x0,r.x1,r.y0,r.y1,r.z0,r.z1,[124,122,116],{bias:.02,sideL:(g,K,it)=>texQuad(g,K,[[r.x0-.001,r.y1,r.z1],[r.x0-.001,r.y1,r.z0],[r.x0-.001,r.y0,r.z1],[r.x0-.001,r.y0,r.z0]],240,170,x=>{x.fillStyle='rgb(150,146,138)';x.fillRect(0,0,240,170);
      for(let i=0;i<20;i++){const xx=i*12;const gr=x.createLinearGradient(xx,0,xx+12,0);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(.3,'rgba(255,255,255,.12)');gr.addColorStop(.7,'rgba(0,0,0,.05)');gr.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=gr;x.fillRect(xx,6,12,158)}
      x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,240,6);x.fillRect(0,164,240,6)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})});
    [r.z0+.06,r.z1-.06].forEach(z=>cube(Q,S0,r.x0+.02,r.x1-.02,0,r.y0,z-.02,z+.02,[110,108,100],{bias:.01}));
    lineItem(Q,[[CHAIN_A[0],0,CHAIN_A[2]],[CHAIN_A[0],.35,CHAIN_A[2]],[CHAIN_A[0],.62,CHAIN_A[2]-.02],[CHAIN_A[0],.66,r.z1]],[150,148,140],.028,{bias:.03});
    lineItem(Q,[[r.x0+.03,r.y1+.02,r.z0-.03],[r.x0+.03,r.y1+.06,r.z0-.03]],[120,116,108],.03,{bias:.03})}
  // cortinas (hasta el alféizar) y el alféizar
  [[LWIN.z0-.24,LWIN.z0+.1],[LWIN.z1-.1,LWIN.z1+.2]].forEach(([z0,z1],k)=>{const P4=[[LX1-.05,LWIN.y1+.18,z1],[LX1-.05,LWIN.y1+.18,z0],[LX1-.05,LWIN.y0-.04,z1],[LX1-.05,LWIN.y0-.04,z0]];
    Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:.04,f:(g,K,it)=>texQuad(g,K,P4,120,260,x=>{x.fillStyle='rgb(150,130,110)';x.fillRect(0,0,120,260);for(let i=0;i<8;i++){const gr=x.createLinearGradient(i*15,0,i*15+15,0);gr.addColorStop(0,'rgba(0,0,0,.28)');gr.addColorStop(.5,'rgba(255,255,255,.1)');gr.addColorStop(1,'rgba(0,0,0,.28)');x.fillStyle=gr;x.fillRect(i*15,0,15,260)}},{L:clamp(lit([LX1-.1,1.6,(z0+z1)/2]),0,1.2),fk:0,fc:[0,0,0]})})});
  cube(Q,S0,LX1-.12,LX1,LWIN.y0-.04,LWIN.y0,LWIN.z0-.04,LWIN.z1+.04,[200,196,186],{bias:.03});
  // la lluvia en el cristal (gotas y regueros que bajan)
  if(ls.rain){const tt=ls.u;Q.push({p:[[LX1-.02,LWIN.y0,LWIN.z0],[LX1-.02,LWIN.y0,LWIN.z1],[LX1-.02,LWIN.y1,LWIN.z1]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{
    for(let i=0;i<46;i++){const z=lerp(LWIN.z0+.04,LWIN.z1-.04,hash(i*3.9)),sp=.25+hash(i*1.3)*.5,y=LWIN.y1-((tt*sp+hash(i*7.1))%1)*(LWIN.y1-LWIN.y0),len=.04+hash(i*5.5)*.1;
      const a=K.P(LX1-.02,y,z),b=K.P(LX1-.02,Math.min(LWIN.y1,y+len),z);if(!a||!b)continue;g.strokeStyle=`rgba(230,230,230,${ls.mode==='ir'?.35:.25})`;g.lineWidth=Math.max(.8,K.F*.003/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}})}
  // el reloj de pared (marca la misma hora que el grabador)
  {const c=[WCLK.x,WCLK.y,LZ1-.03];Q.push({p:[c,vA(c,[.1,0,0]),vA(c,[0,.1,0])],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{const L=lit(c),ring=(r,z)=>{const o=[];for(let i=0;i<28;i++){const a=i/28*6.283,p=K.P(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,c[2]-z);if(!p)return null;o.push(p)}return o};
    const A=ring(WCLK.r,0),B=ring(WCLK.r*.86,.01);if(!A||!B)return;g.fillStyle=rgbm([70,50,32],L);g.beginPath();A.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill();g.fillStyle=rgbm([226,220,200],L);g.beginPath();B.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill();
    for(let i=0;i<12;i++){const a=i/12*6.283,p=K.P(c[0]+Math.cos(a)*WCLK.r*.75,c[1]+Math.sin(a)*WCLK.r*.75,c[2]-.012);if(p){g.fillStyle=rgbm([40,36,30],L);g.fillRect(p[0]-1.5,p[1]-1.5,3,3)}}
    const s=ls.clock,hh=(s/3600)%12,mm=(s/60)%60,hand=(ang,len,wd)=>{const p0=K.P(c[0],c[1],c[2]-.015),p1=K.P(c[0]+Math.sin(ang)*len,c[1]+Math.cos(ang)*len,c[2]-.015);if(!p0||!p1)return;g.strokeStyle=rgbm([20,18,16],L);g.lineWidth=Math.max(1,K.F*wd/p0[2]);g.lineCap='round';g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()};
    hand(hh/12*6.283,WCLK.r*.45,.012);hand(mm/60*6.283,WCLK.r*.7,.007)}})}
  // la lámpara de pie (encendida: la pantalla brilla)
  {const lx=FLAMP.x,lz=FLAMP.z,on=ls.lampOn||0;cylItem(Q,lx,lz,0,.03,.15,.14,[60,56,50],{lit,bias:.03});lineItem(Q,[[lx,.03,lz],[lx,.8,lz],[lx,FLAMP.h-.2,lz]],[70,64,56],.022,{bias:.05});
    cylItem(Q,lx,lz,FLAMP.h-.24,FLAMP.h,.2,.12,[226,214,186],{lit:p=>on?lerp(lit(p),1.35,on):lit(p),top:false,bias:.06,post:(g,K,L)=>{if(on>0){const q=K.P(lx,FLAMP.h-.14,lz);if(q){glowAt(g,q[0],q[1],K.F*.7/q[2],[255,236,200],.32*on);glowAt(g,q[0],q[1]+K.F*.1/q[2],K.F*.2/q[2],[255,250,235],.5*on)}}}})}
  // el plafón del techo
  Q.push({p:[vA(CLAMP,[-.15,0,0]),vA(CLAMP,[.15,0,0]),vA(CLAMP,[0,0,.15])],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const pts=[];for(let i=0;i<20;i++){const a=i/20*6.28,p=K.P(CLAMP[0]+Math.cos(a)*.2,LHH-.005,CLAMP[2]+Math.sin(a)*.2);if(!p)return;pts.push(p)}const c=K.P(CLAMP[0],LHH-.08,CLAMP[2]);if(!c)return;
    const on=ls.mode==='lit';g.fillStyle=on?'rgb(255,250,236)':rgbm([214,210,200],lit(CLAMP));g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const r=K.F*.14/c[2];g.beginPath();g.ellipse(c[0],c[1]-r*.15,r*1.4,r*.55,0,0,Math.PI);g.fill();if(on){glowAt(g,c[0],c[1],K.F*.8/c[2],[255,240,210],.5);glowAt(g,c[0],c[1],K.F*.22/c[2],[255,255,250],.8)}}});
  // el sillón, la cadena y él
  let J=null;
  if(ls.man){J=skJoints(ls.man,ls.cfg);Q.push(figItem(J,ls.cfg,{lit,hl:[0,-.3],eyes:0,ir,bias:ls.sitter?0:.25}))}
  if(ls.ch){chairItems(Q,QB,ls.ch,{lit,cam:cpos,sitter:ls.sitter,t:ls.u});
    if(ls.chain){const B=chArmL(ls.ch);if(!ls.chain.snap){chainItem(Q,CHAIN_A,B,ls.chain.len,lit,{bias:ls.sitter?.85:.12});padlockItem(Q,vM(B,CHAIN_A,.12),lit,{bias:ls.sitter?.9:.14,ang:ls.chain.swing||0})}
      else{const st=ls.chain.snapT;const end=[B[0]-.05,0,B[2]-.2],fall=vM(vM(B,CHAIN_A,.12),[B[0]-.18,.02,B[2]-.32],ez(st,0,.35));chainItem(Q,CHAIN_A,vM(B,end,ez(st,0,.3)),CHAIN_L,lit,{bias:.12,floor:.012});
        padlockItem(Q,[fall[0],Math.max(.03,fall[1]),fall[2]],lit,{bias:.14,open:1,ang:1.2*ez(st,0,.35)})}}}
  ls.J=J;return {QB,Q,env,lit}}
// ---------- plano de la cámara 1 ----------
const [RC1,rc1]=OFF(W,H);
function livFrame(g,ls,cam){const K=cam3(cam);const M=livWorld(ls,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return {K,M}}
function cam1Shot(g,t,mo,u,o={}){const ls=lState(mo,u);const z=o.zoom||1;const {K}=livFrame(rc1,ls,CAM1);let at=o.at||[.4,.6,3.0];
  const ch=ls.ch||CH0,T=chT(ch);if(at==='chair')at=T(0,.55,0);else if(at==='seat')at=T(0,.48,.05);else if(at==='legs')at=T(0,.03,.4);else if(at==='chain')at=vM(CHAIN_A,chArmL(ch),.5);
  else if(at==='head')at=ls.J?ls.J.head:T(0,.9,0);else if(at==='man')at=ls.J?vM(ls.J.head,ls.J.pel,.5):T(0,.7,0);else if(at==='both')at=ls.J?vM(ls.J.head,T(0,.5,0),.5):T(0,.5,0);
  const src=digiZoom(RC1,K,at,z);const ir=ls.mode==='ir';const lampFl=ls.mode==='lamp'?1+.04*Math.sin(t*31)*hash(Math.floor(t*12)):1;
  cctv(g,src,t,{soft:.6,con:ir?1.3:1.16,br:(ir?1.12:ls.mode==='lamp'?1.1:1.04)*lampFl,noise:ir?.18:ls.mode==='lamp'?.16:.13,flash:ls.flash||0});
  SHOT={kind:'cctv',cam:1,place:'SALÓN',date:DAYS[mo].date,sec:o.clock??ls.clock,zoom:z,ir:ir,lapse:ls.lapse,audio:o.audio};return ls}
// ================== LAS CÁMARAS (blanco y negro, infrarrojos de noche) ==================
// cámara barata de 2003: se graba a 810×1440, sin color; el zoom del grabador amplía la imagen YA GRABADA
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
// ================== INSERTOS: la declaración de la policía (1977), la cinta de la voz y el anuncio del piso (2003) ==================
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


// ---------- 1) la declaración de la agente (Enfield, 1977): traducida y recreada, sin nombres ni dirección ----------
const SPW=900,SPH=1250,[STM,stm]=OFF(SPW,SPH);let STM_OK=0;
const TYPE='25px "Courier 10 Pitch", "Liberation Mono", monospace';
const STM_BODY=['Al llegar al domicilio, hacia la 1:00, en el salón,','vi que una silla se movía ligeramente de un lado','a otro. Se levantó del suelo, quizá un centímetro,','y se deslizó hacia la derecha entre un metro y un','metro veinte, hasta pararse. Nadie la tocaba.','Puse una canica en el suelo: no rodó.','Miré debajo del cojín por si había cables.','No encontré ninguna explicación.'];
const STM_KEY=[3,4];          // las líneas que se subrayan (en la frase «se deslizó… entre un metro y un metro veinte»)
const STM_Y0=420,STM_LH=44;
function buildStm(){if(STM_OK)return;STM_OK=1;const x=stm;x.clearRect(0,0,SPW,SPH);x.save();paperClip(x,SPW,SPH,'rgb(236,232,218)',21);
  // impreso del formulario (genérico)
  x.fillStyle='rgb(40,40,48)';x.textAlign='left';x.font='700 30px Inter';x.fillText('DECLARACIÓN DE TESTIGO',60,92);x.font='500 18px Inter';x.textAlign='right';x.fillText('HOJA 1 DE 1',840,92);
  x.fillRect(60,108,780,3);x.textAlign='left';x.font='italic 400 21px Bask';x.fillStyle='rgb(90,60,50)';x.fillText('Traducida del inglés · RECREACIÓN para este vídeo (sin nombres ni dirección)',60,142);
  x.fillStyle='rgba(40,40,60,.35)';for(let i=0;i<4;i++)x.fillRect(60,214+i*46,780,1.2);
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,70)';[['FECHA',196],['LUGAR',242],['DECLARANTE',288],['TESTIGO',334]].forEach(([s,y])=>x.fillText(s,60,y));
  x.font=TYPE;x.fillStyle='rgb(30,30,36)';x.fillText('1 de septiembre de 1977 · 01:00 aprox.',230,198);x.fillText('Domicilio particular · Enfield (Londres)',230,244);x.fillText('Agente de policía de servicio',230,290);x.fillText('Un segundo agente',230,336);
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,70)';x.fillText('EXPONE:',60,STM_Y0-36);
  x.font=TYPE;x.fillStyle='rgb(26,26,32)';STM_BODY.forEach((s,i)=>{const y=STM_Y0+i*STM_LH;for(let k=0;k<s.length;k++){x.globalAlpha=.78+.22*hash(i*31+k*1.7);x.fillText(s[k],60+k*15.2,y+(hash(i*7+k)-.5)*1.2)}x.globalAlpha=1});
  // croquis a lápiz: la silla y la flecha
  const sx=150,sy=880;x.strokeStyle='rgba(60,60,70,.75)';x.lineWidth=2;x.lineJoin='round';
  const chair=(cx,a)=>{x.globalAlpha=a;x.beginPath();x.moveTo(cx-40,sy+60);x.lineTo(cx-40,sy+10);x.lineTo(cx+40,sy+10);x.lineTo(cx+40,sy+60);x.moveTo(cx-40,sy+30);x.lineTo(cx+40,sy+30);x.moveTo(cx+40,sy+10);x.lineTo(cx+46,sy-40);x.stroke();x.globalAlpha=1};
  chair(sx,.35);chair(sx+330,.9);x.setLineDash([8,7]);x.beginPath();x.moveTo(sx+55,sy+85);x.lineTo(sx+300,sy+85);x.stroke();x.setLineDash([]);x.beginPath();x.moveTo(sx+300,sy+85);x.lineTo(sx+284,sy+76);x.moveTo(sx+300,sy+85);x.lineTo(sx+284,sy+94);x.stroke();
  x.font='italic 400 26px Bask';x.fillStyle='rgba(50,50,60,.85)';x.fillText('≈ 1 m – 1,2 m',sx+110,sy+125);x.fillText('(no salta: se desliza)',sx+420,sy+40);
  // firma
  x.font='500 17px Inter';x.fillStyle='rgb(60,60,70)';x.fillText('FIRMA DE LA DECLARANTE:',60,1132);x.fillStyle='rgba(40,40,60,.4)';x.fillRect(320,1136,320,1.4);
  x.strokeStyle='rgba(20,30,90,.85)';x.lineWidth=2.4;x.beginPath();x.moveTo(330,1128);for(let i=0;i<=40;i++){const k=i/40;x.lineTo(330+k*260,1124-Math.sin(k*19)*14*(1-k*.5)-Math.sin(k*5)*6)}x.stroke();
  x.restore()}
function stampRec(x,cx,cy,a,rot=-.12){x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=a;x.strokeStyle='rgb(170,40,40)';x.lineWidth=5;x.strokeRect(-150,-38,300,76);x.font='700 40px Inter';x.fillStyle='rgb(170,40,40)';x.textAlign='center';x.fillText('RECREACIÓN',0,15);x.restore()}
const ST_PUSH=[2.55,3.4],ST_LINE=[3.9,5.9],ST_SIGN=[6.45,7.2];
function stmShot(g,t){buildStm();const u=t-LT(1);tableBG(ins);
  const k1=ez(u,ST_PUSH[0],ST_PUSH[1]),k2=ez(u,ST_SIGN[0],ST_SIGN[1]);
  const s=lerp(lerp(lerp(.92,.98,ez(u,0,2.5)),1.18,k1),1.15,k2),fy=lerp(lerp(260,STM_Y0+120,k1),1060,k2),cy=lerp(lerp(900,980,k1),1000,k2),rot=lerp(-.03,-.012,k1);
  onTable(ins,STM,SPW/2,fy,W/2,cy,s,rot);
  // el subrayado con bolígrafo rojo (en coordenadas del papel)
  ins.save();ins.translate(W/2,cy);ins.rotate(rot);ins.scale(s,s);ins.translate(-SPW/2,-fy);
  const kl=seg01(u,ST_LINE[0],ST_LINE[1]);STM_KEY.forEach((li,i)=>{const kk=clamp(kl*2-i);if(kk<=0)return;const y=STM_Y0+li*STM_LH+9,len=(li===3?760:150)*kk;ins.strokeStyle='rgba(190,30,30,.85)';ins.lineWidth=3.4;ins.beginPath();
    for(let p=0;p<=len;p+=10)ins.lineTo(60+p,y+Math.sin(p*.05+i)*1.6);ins.stroke()});
  stampRec(ins,700,1030,.85*ez(u,ST_SIGN[1]-.1,ST_SIGN[1]+.05));ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.45,sep:.2,soft:.75});SHOT={kind:'ins',label:'ARCHIVO',sub:'ENFIELD (LONDRES) · 1977 · RECREACIÓN'}}

// ---------- 2) la cinta: la voz ronca (la aguja se mueve con la voz de verdad) ----------
const Q02_AT=WT(2,4.62);
const envAt=(k,tt)=>{const e=ENVQ[k];const i=Math.floor(tt*25);return i>=0&&i<e.length?e[i]:0};
function recorder(x,u,lev,play){const X0=140,Y0=620,RW2=800,RH2=600;x.save();
  // cuerpo de plástico y sombra
  x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=50;x.shadowOffsetY=20;x.fillStyle='rgb(54,52,50)';x.beginPath();x.roundRect(X0,Y0,RW2,RH2,34);x.fill();x.shadowColor='transparent';
  let gr=x.createLinearGradient(0,Y0,0,Y0+RH2);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=gr;x.beginPath();x.roundRect(X0,Y0,RW2,RH2,34);x.fill();
  // altavoz (rejilla)
  x.fillStyle='rgb(30,30,30)';x.beginPath();x.roundRect(X0+40,Y0+300,260,260,20);x.fill();x.fillStyle='rgb(70,68,66)';for(let j=0;j<16;j++)for(let i=0;i<16;i++){x.beginPath();x.arc(X0+58+i*15.3,Y0+318+j*15.3,3.6,0,7);x.fill()}
  // compartimento de la cinta (ventana) y la cinta
  const cx0=X0+340,cy0=Y0+300,cw=410,chh=250;x.fillStyle='rgb(24,24,26)';x.beginPath();x.roundRect(cx0,cy0,cw,chh,14);x.fill();
  x.fillStyle='rgb(210,204,186)';x.fillRect(cx0+30,cy0+28,cw-60,chh-70);x.fillStyle='rgb(150,40,36)';x.fillRect(cx0+30,cy0+28,cw-60,16);
  x.fillStyle='rgb(30,40,90)';x.font='italic 700 30px EBG';x.textAlign='center';x.fillText('Enfield · 1977 (copia)',cx0+cw/2,cy0+80);
  x.fillStyle='rgb(40,36,32)';x.fillRect(cx0+90,cy0+100,cw-180,60);
  [[cx0+135,.95,1],[cx0+cw-135,.55,-1]].forEach(([rx,r,sd])=>{const ry=cy0+130,R2=18+22*r;x.fillStyle='rgb(60,44,30)';x.beginPath();x.arc(rx,ry,R2,0,7);x.fill();x.fillStyle='rgb(230,226,214)';x.beginPath();x.arc(rx,ry,14,0,7);x.fill();
    x.save();x.translate(rx,ry);x.rotate(u*(play?5.5:0)*(1.4-r*.5));x.fillStyle='rgb(40,36,32)';for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.fillRect(-2,6,4,8)}x.restore()});
  x.fillStyle='rgba(255,255,255,.08)';x.fillRect(cx0+10,cy0+10,cw-20,40);
  // teclas: REC, PLAY (hundida), REW, FF, STOP, PAUSE
  ['REC','PLAY','REW','FF','STOP','PAUSA'].forEach((s,i)=>{const bx=X0+60+i*118,down=(s==='PLAY'&&play)?8:0;x.fillStyle=s==='REC'?'rgb(150,40,36)':'rgb(170,168,160)';x.beginPath();x.roundRect(bx,Y0+30+down,96,70,8);x.fill();
    x.fillStyle='rgba(0,0,0,.35)';x.fillRect(bx,Y0+96+down,96,6);x.fillStyle='rgb(30,30,30)';x.font='700 20px Inter';x.textAlign='center';x.fillText(s,bx+48,Y0+74+down)});
  // vúmetro
  const vx=X0+500,vy=Y0+130,vw=250,vh=130;x.fillStyle='rgb(232,220,180)';x.beginPath();x.roundRect(vx,vy,vw,vh,8);x.fill();x.strokeStyle='rgb(40,36,30)';x.lineWidth=2;
  x.beginPath();x.arc(vx+vw/2,vy+vh+40,140,-Math.PI*.78,-Math.PI*.22);x.stroke();x.strokeStyle='rgb(170,40,36)';x.lineWidth=5;x.beginPath();x.arc(vx+vw/2,vy+vh+40,140,-Math.PI*.36,-Math.PI*.22);x.stroke();
  x.fillStyle='rgb(40,36,30)';x.font='700 18px Inter';x.textAlign='center';x.fillText('VU',vx+vw/2,vy+vh-16);
  const an=-Math.PI*.76+lev*Math.PI*.52;x.strokeStyle='rgb(20,20,20)';x.lineWidth=3;x.beginPath();x.moveTo(vx+vw/2,vy+vh+40);x.lineTo(vx+vw/2+Math.cos(an)*150,vy+vh+40+Math.sin(an)*150);x.stroke();
  x.fillStyle='rgb(54,52,50)';x.fillRect(vx-4,vy+vh-4,vw+8,50);
  // piloto rojo
  const led=play?.35+.65*lev:.1;x.fillStyle=`rgba(255,60,40,${led})`;x.beginPath();x.arc(X0+440,Y0+200,10,0,7);x.fill();if(led>.4)glowAt(x,X0+440,Y0+200,40,[255,80,60],led*.6);
  x.fillStyle='rgb(200,196,186)';x.font='700 26px Inter';x.textAlign='left';x.fillText('CASSETTE · 1976',X0+60,Y0+170);
  x.restore()}
function tapeShot(g,t){const u=t-LT(2);tableBG(ins);const tq=t-Q02_AT;let lev=.08+.05*Math.abs(Math.sin(u*9))*hash(Math.floor(u*20));if(tq>-.1)lev=Math.max(lev,clamp(envAt('q02',tq+.04)*1.05,0,1));
  // el micrófono y su cable
  ins.save();ins.strokeStyle='rgb(20,20,20)';ins.lineWidth=10;ins.beginPath();ins.moveTo(980,560);ins.bezierCurveTo(800,420,900,300,620,330);ins.stroke();ins.fillStyle='rgb(40,40,42)';ins.beginPath();ins.roundRect(560,300,120,60,26);ins.fill();ins.restore();
  const k=ez(u,4.2,5.2),s=lerp(lerp(.96,1.02,ez(u,0,4)),1.55,k);ins.save();ins.translate(W/2,H/2);ins.scale(s,s);ins.translate(-lerp(W/2,640+125,k),-lerp(H/2,620+195,k));recorder(ins,u,lev,1);ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.5,sep:.15,soft:.7});SHOT={kind:'ins',label:'ARCHIVO',sub:'GRABACIÓN · ENFIELD, 1977 · RECREACIÓN'}}

// ---------- 3) el anuncio del piso (Zaragoza, 2003) y la foto que hice al verlo ----------
const [ADP,adp]=OFF(SPW,SPH);let ADP_OK=0;
function buildAd(){if(ADP_OK)return;ADP_OK=1;const x=adp;x.clearRect(0,0,SPW,SPH);x.save();paperClip(x,SPW,SPH,'rgb(226,218,196)',33);
  x.fillStyle='rgb(28,24,20)';x.font='700 24px Inter';x.textAlign='left';x.fillText('ANUNCIOS POR PALABRAS',50,64);x.font='500 18px Inter';x.textAlign='right';x.fillText('DOMINGO, 2 DE NOVIEMBRE DE 2003',850,64);x.fillRect(50,78,800,3);
  x.textAlign='left';x.font='700 44px Bask';x.fillText('ALQUILER · PISOS',50,140);x.fillRect(50,156,800,1.5);
  [50,320,590].forEach((cx,c)=>{let y=200;for(let a=0;a<9;a++){const n=3+((hash(c*13+a)*4)|0);if(c===1&&a===3){y+=10;AD_CIRC.y=y-28;x.font='700 19px Bask';x.fillText('DELICIAS.',cx,y);x.font='400 19px Bask';
      ['Piso antiguo, 3 dorm.,','amueblado (sillón','incluido). Calefacción.','260 €. Particular.'].forEach((s,i)=>x.fillText(s,cx,y+26+i*26));y+=26*5+18;continue}
    fakeText(x,cx,y,240,n,24,c*57+a*11,['ACTUR.','CENTRO.','SAN JOSÉ.','TORRERO.','LAS FUENTES.','OLIVER.','ROMAREDA.','ARRABAL.','GRAN VÍA.'][(a+c*3)%9]);y+=n*24+22}});
  x.restore()}
const AD_CIRC={x:320,y:445,w:250,h:140};
const [PHT,pht]=OFF(640,500);let PHT_OK=0;
function buildPhoto(){if(PHT_OK)return;PHT_OK=1;const [C,c]=OFF(W,H);const cam=aimCam({x:-.45,y:1.5,z:1.25},[1.0,.6,3.45],600);const ls=lState('m1',0);ls.mode='day';ls.scr=[];ls.ch=Object.assign({},CH0);ls.clock=hms(17,10,0);
  const K=cam3(cam);const M=livWorld(ls,K);c.fillStyle='#000';c.fillRect(0,0,W,H);drawWorld(c,K,M.QB,M.env);drawWorld(c,K,M.Q,M.env);
  const p=pht;p.fillStyle='rgb(244,242,236)';p.fillRect(0,0,640,500);p.save();p.beginPath();p.rect(20,20,600,450);p.clip();p.filter='contrast(1.1) saturate(.85) sepia(.15) brightness(1.05)';
  const q=K.P(1.0,.6,3.45)||[W/2,H/2];p.drawImage(C,q[0]-560,q[1]-420,1120,840,20,20,600,450);p.filter='none';
  const vg=p.createRadialGradient(320,245,120,320,245,380);vg.addColorStop(0,'rgba(255,250,235,.04)');vg.addColorStop(1,'rgba(0,0,0,.4)');p.fillStyle=vg;p.fillRect(20,20,600,450);
  // la fecha impresa de la cámara (naranja)
  p.fillStyle='rgba(255,150,40,.92)';p.font='26px VT';p.textAlign='right';p.fillText("'03 11 08",600,455);p.restore();
  PHT_OK=2}
const AD_PUSH=[1.0,2.5],AD_PHOTO=[2.85,3.6],AD_ZOOM=[4.3,5.6],AD_NOTE=[5.0,6.4];
function adShot(g,t){buildAd();buildPhoto();const u=t-LT(3);tableBG(ins);
  const k1=ez(u,AD_PUSH[0],AD_PUSH[1]),kP=ez(u,AD_PHOTO[0],AD_PHOTO[1]),kZ=ez(u,AD_ZOOM[0],AD_ZOOM[1]);
  ins.save();const zs=lerp(1,2.05,kZ),zc=[lerp(W/2,W*.5,kZ),lerp(H/2,H*.6,kZ)];ins.translate(W/2,H/2);ins.scale(zs,zs);ins.translate(-zc[0],-zc[1]);
  const s=lerp(.95,1.35,k1),fy=lerp(560,AD_CIRC.y+70,k1),fx=lerp(SPW/2,AD_CIRC.x+120,k1),cy=lerp(H*.48,H*.36,kP);onTable(ins,ADP,fx,fy,W/2,cy,s,-.02);
  // el círculo de rotulador rojo alrededor del anuncio
  ins.save();ins.translate(W/2,cy);ins.rotate(-.02);ins.scale(s,s);ins.translate(-fx,-fy);const kc=ez(u,1.6,2.5);if(kc>0){ins.strokeStyle='rgba(200,30,30,.85)';ins.lineWidth=5;ins.beginPath();
    for(let i=0;i<=60*kc;i++){const a=-1.2+i/60*6.6,r=1+.06*Math.sin(i*.4);ins.lineTo(AD_CIRC.x+AD_CIRC.w/2-10+Math.cos(a)*AD_CIRC.w*.6*r,AD_CIRC.y+AD_CIRC.h/2+Math.sin(a)*AD_CIRC.h*.62*r)}ins.stroke()}ins.restore();
  // la foto (entra por abajo) y lo que escribí en el borde
  if(kP>0){const px=lerp(W*.5,W*.5,kP),py=lerp(H*1.3,H*.66,kP);onTable(ins,PHT,320,250,px,py,1.42,lerp(.25,.04,kP));
    const kn=seg01(u,AD_NOTE[0],AD_NOTE[1]);if(kn>0){ins.save();ins.translate(px,py);ins.rotate(lerp(.25,.04,kP));ins.scale(1.42,1.42);ins.translate(-320,-250);
      // dos renglones sobre la ventana (lo que se ve con el zoom: x 145-515, y 85-350 de la foto) y una flecha al asiento
      ins.font='italic 700 34px EBG';ins.fillStyle='rgba(20,30,110,.95)';ins.textAlign='left';const NL=['aquí murió','el de antes'],NX=NOTE_AT[0],NY=NOTE_AT[1];
      NL.forEach((txt,i)=>{const kk=clamp(kn*1.8-i*.55);if(kk<=0)return;ins.save();ins.beginPath();ins.rect(NX-6+i*14,NY+i*36-40,ins.measureText(txt).width*kk+10,52);ins.clip();ins.fillText(txt,NX+i*14,NY+i*36);ins.restore()});
      if(kn>.62){const k=clamp((kn-.62)/.38),A=[NX-8,NY+44],C=[NX-48,NY+112],E=PHOTO_SEAT;ins.strokeStyle='rgba(20,30,110,.95)';ins.lineWidth=4;ins.lineCap='round';
        const bz=s2=>[(1-s2)*(1-s2)*A[0]+2*(1-s2)*s2*C[0]+s2*s2*E[0],(1-s2)*(1-s2)*A[1]+2*(1-s2)*s2*C[1]+s2*s2*E[1]];ins.beginPath();for(let i=0;i<=24;i++){const q=bz(i/24*k);i?ins.lineTo(q[0],q[1]):ins.moveTo(q[0],q[1])}ins.stroke();
        if(k>.95){const e=bz(1),b0=bz(.9),d=vN([e[0]-b0[0],e[1]-b0[1],0]),pp=[-d[1],d[0]];ins.beginPath();[1,-1].forEach(sg=>{ins.moveTo(e[0],e[1]);ins.lineTo(e[0]-d[0]*17+pp[0]*9*sg,e[1]-d[1]*17+pp[1]*9*sg)});ins.stroke()}}ins.restore()}}
  ins.restore();lamp(ins);
  vhsPass(g,INS,t,{sat:.6,sep:.12,soft:.7});SHOT={kind:'ins',label:'ARCHIVO',sub:'ZARAGOZA · 2003'}}
const PHOTO_CH=[318,215],PHOTO_SEAT=[338,262],NOTE_AT=[318,124];   // el respaldo y el asiento del sillón en la foto; dónde escribí la nota
// ================== PLANOS ==================
const mixAt=(list,u)=>{// [[u0,valor],...] con transiciones suaves entre valores (números o puntos)
  if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
// puntos fijos para encuadrar la noche del final (el sillón ya no se mueve hasta el final)
const P_SEAT=chT(CHL)(0,.48,.05),P_HEAD=skJoints(proneP(BODY_P[0],BODY_P[1],BODY_Y,{up:.5}),MANC).head,P_BOTH=vM(P_SEAT,P_HEAD,.5),P_WIDE=[.2,.5,3.15];
// el micrófono de la cámara 1 en la noche del final: ruido de fondo, los golpes y la voz
function micLevel(t){const u=UTH(t),v=t-LT(14);let a=.05+.05*hash(Math.floor(t*12));const hit=(t0,amp,dec=6)=>{const d=u-t0;if(d>=0)a=Math.max(a,amp*Math.exp(-d*dec))};
  hit(TH_POP,.5);hit(TH_SHUD[0],.35,3);hit(TH_LURCH[1],.9);hit(TH_FLY[1],1);hit(TH_BACK[1],.75);hit(TV_SINK[0],.3,3);
  const tq=u-TV_Q;if(tq>-.05&&tq<2.3)a=Math.max(a,envAt('q13',tq+.04));
  [TE_PULL[0],TE_PULL2[0]].forEach(t0=>{const d=v-t0-.1;if(d>=0)a=Math.max(a,.85*Math.exp(-d*6))});{const d=v-TE_SNAP;if(d>=0)a=Math.max(a,1*Math.exp(-d*4))}return a}
// la segunda noche (gancho y línea 6): misma grabación, distintos zooms
function n2Shot(g,t,u,mode){const zoom=mode==='hook'?mixAt([[0,1.0],[.8,1.05],[2.0,1.45],[2.4,1.5],[3.4,1.85],[4.05,1.9],[4.3,2.55],[5.9,2.8]],u):mixAt([[.6,1.0],[1.0,1.02],[2.0,1.45],[2.4,1.5],[3.4,1.85],[4.05,1.9],[4.3,2.55],[6.3,2.9]],u);
  cam1Shot(g,t,'n2',u,{zoom,at:u<4.1?'chair':'seat'})}
const SC={
  hook:(g,t)=>n2Shot(g,t,t-LT(0),'hook'),
  police:(g,t)=>stmShot(g,t),
  tape:(g,t)=>tapeShot(g,t),
  ad:(g,t)=>adShot(g,t),
  cams:(g,t)=>{if(t<T_SET2){const u=t-LT(4);cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.15],[1.4,1.2],[2.3,1.55]],u),at:mixAt([[0,[.75,.8,3.25]],[1.8,[.3,1.35,2.95]]],u)});return}
    camHShot(g,t,'set2',t-T_SET2,{zoom:1.05,at:[.2,1.0,2.4]})},
  first:(g,t)=>{if(t<T_M1){const u=t-LT(5);cam1Shot(g,t,'n1',u,{zoom:mixAt([[0,1.0],[1.4,1.25],[2.3,1.9]],u),at:'legs'});return}
    const u=t-T_M1;cam1Shot(g,t,'m1',u,{zoom:mixAt([[0,1.7],[.6,3.2],[2.6,3.6]],u),at:(()=>{const p=chT(CH1)(-.36,.02,0);return [p[0]+.035,.02,p[2]-.05]})()})},
  sat:(g,t)=>n2Shot(g,t,t-LT(6)+N2_L6,'sat'),
  hall:(g,t)=>{const u=t-LT(7);camHShot(g,t,'n3',u,{zoom:mixAt([[0,1.0],[2.4,1.0],[2.95,1.35],[4.4,1.5]],u),at:'chair'})},
  street:(g,t)=>{if(t<T_RAIN){const u=t-LT(8);camHShot(g,t,'drag',u,{zoom:mixAt([[0,1.05],[2.2,1.2]],u),at:[0,.9,3.2]});return}
    const u=t-T_RAIN;cam1Shot(g,t,'rain',u,{zoom:mixAt([[0,1.35],[2.2,1.8]],u),at:chT(CH0)(0,.25,.1)})},
  back:(g,t)=>{const u=t-LT(9);camHShot(g,t,'back',u,{zoom:mixAt([[0,1.15],[.6,1.7],[1.95,1.7],[2.6,1.2],[3.3,1.0],[4.9,1.0],[5.5,1.55],[6.0,1.65]],u),at:u<2.3?[.25,1.12,3.6]:u<4.9?[0,.9,3.3]:'chair'})},
  chain:(g,t)=>{if(t<T_CH){const u=t-LT(10);cam1Shot(g,t,'ret',u,{zoom:mixAt([[0,1.5],[1.17,1.8]],u),at:'chair'});return}
    const u=t-T_CH;cam1Shot(g,t,'chain',u,{zoom:mixAt([[0,1.6],[.5,2.7],[3.0,3.0]],u),at:'chain'})},
  sit:(g,t)=>{const u=t-LT(11);cam1Shot(g,t,'sit',u,{zoom:mixAt([[0,1.3],[1.3,1.4],[3.3,1.6],[4.8,1.75]],u),at:'man'})},
  throw:(g,t)=>{const u=UTH(t);cam1Shot(g,t,'thr',u,{zoom:mixAt([[0,1.55],[.9,1.55],[1.5,1.15],[3.8,1.15],[4.3,1.45]],u),at:mixAt([[0,P_SEAT],[1.5,P_WIDE],[3.8,P_WIDE],[4.3,P_BOTH]],u),audio:micLevel(t)})},
  voice:(g,t)=>{const u=UTH(t);cam1Shot(g,t,'thr',u,{zoom:mixAt([[5.25,1.45],[5.45,2.5],[6.5,2.5],[6.9,1.8],[8.5,1.8],[8.8,2.35],[11.2,2.7]],u),at:mixAt([[5.25,P_BOTH],[5.45,P_SEAT],[6.5,P_SEAT],[6.9,P_HEAD],[8.5,P_HEAD],[8.8,P_SEAT]],u),audio:micLevel(t)})},
  end:(g,t)=>{const v=t-LT(14),u=UTH(t);if(v>=TE_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'thr',u,{zoom:mixAt([[0,2.7],[.9,1.25],[3.9,1.3],[4.4,1.55],[5.9,1.6],[6.4,1.7],[7.4,1.75]],v),at:mixAt([[0,P_SEAT],[.9,P_WIDE],[3.9,P_WIDE],[4.4,P_BOTH],[6.4,P_BOTH]],v),audio:micLevel(t)})}};
window.COVER_AT=LT(6)+4.6;
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT),T_SET2,T_M1,T_RAIN,T_CH,LT(14)+TE_STATIC];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(14)+TE_STATIC;
// ================== SONIDO (cada efecto anclado a lo que se ve, y el ambiente de cada sitio) ==================
const K1S=cam3(CAM1),KHS=cam3(CAMH);
const panK=(K,p)=>{const q=K.P(p[0],p[1],p[2]);return q?clamp((q[0]/W-.5)*1.3,-.8,.8):0};
const pan1=p=>panK(K1S,p),panH=p=>panK(KHS,p);
// pisadas: salen de los mismos apoyos que dejan las huellas (d = distancia andada cuando el pie se planta)
function walkSnd(key,path,step,uOf,t0,o,panf,tmin=-1,tmax=1e9){printsOf('snd_'+key,path,step).forEach(f=>{if(f.d<.04)return;const t=t0+uOf(f.d);if(t<tmin||t>tmax)return;snd(t,'z_step',Object.assign({pan:panf([f.x,0,f.z])},o))})}
const invU=(fn,d,a,b)=>{for(let i=0;i<40;i++){const m=(a+b)/2;if(fn(m)<d)a=m;else b=m}return (a+b)/2};
const T_STAT=LT(14)+TE_STATIC,TQ13=LT(12)+TV_Q;
const PCH0=pan1([CH0.x,.4,CH0.z]),PCHN=pan1([CHAIN_A[0],.56,CHAIN_A[2]]),PBODY=pan1([BODY_P[0],.1,BODY_P[1]]),PLAMP=pan1([FLAMP.x,1.5,FLAMP.z]);
const PFD=panH([0,1.1,HZ1]);
// ---------- ambientes por plano ----------
[[0,LE(0),'l13night'],[LT(1),LE(3),'arch13'],[LT(4),T_SET2,'l13lit'],[T_SET2,LT(5),'h13lit'],[LT(5),T_M1,'l13night'],[T_M1,LE(5),'l13day'],
 [LT(6),LE(6),'l13night'],[LT(7),LE(7),'h13night'],[LT(8),T_RAIN,'h13day'],[T_RAIN,LE(8),'l13rain'],[LT(9),LE(9),'h13rain'],[LT(10),T_CH,'l13rain'],[T_CH,LE(10),'l13day'],
 [LT(11),LE(11),'l13lamp'],[LT(12),T_STAT,'l13night']].forEach(([a,b,k])=>snd(a,'zone',{kind:k,end:b}));
// sin señal al final: la cinta se corta y la nieve
snd(T_STAT,'z_tapecut');snd(T_STAT,'z_static',{end:DUR});snd(T_STAT,'hit2');
// ---------- la segunda noche (gancho y línea 6): sale de la esquina, se gira hacia la cámara, el cojín se hunde ----------
function n2Snd(t0,u0,u1){const S=(u,ty,o={})=>{if(u>=u0&&u<u1)snd(t0+u,ty,Object.assign({},o,o.end!=null?{end:t0+o.end}:{}))};
  const PM=pan1([(CH1.x+N2P.x)/2,.4,(CH1.z+N2P.z)/2]),PE=pan1([N2P.x,.4,N2P.z]);
  S(N2_SLIDE[0]-.08,'y_creak',{end:N2_SLIDE[0]+.3,f:170,v:.22,pan:PCH0});
  S(N2_SLIDE[0],'y_scrape',{end:N2_SLIDE[1],v:.6,pan:PM});
  S(N2_TURN[0],'y_scrape',{end:N2_TURN[1],v:.42,lo:260,hi:2200,pan:PE});S(N2_TURN[0]+.1,'y_creak',{end:N2_TURN[1]-.1,f:125,v:.25,pan:PE});
  S(N2_SINK[0],'y_sink',{end:N2_SINK[1],v:.6,pan:PE});S(N2_SINK[0]+.05,'y_creak',{end:N2_SINK[1]+.25,f:115,v:.3,pan:PE});
  S(N2_SINK[0]+.02,'z_sting',{gain:1});S(N2_SINK[0],'hit')}
n2Snd(LT(0),0,LE(0)-LT(0));n2Snd(LT(6)-N2_L6,N2_L6,LE(6)-LT(6)+N2_L6);
// ---------- archivo: la declaración, la cinta, el anuncio ----------
snd(LT(1)+.05,'paper',{cut:LE(1)});
snd(WT(1,ST_LINE[0]),'z_marker',{end:WT(1,(ST_LINE[0]+ST_LINE[1])/2),pan:.1});snd(WT(1,(ST_LINE[0]+ST_LINE[1])/2+.05),'z_marker',{end:WT(1,ST_LINE[1]),pan:-.1,gain:.8});
snd(WT(1,ST_SIGN[1])-.35,'sub',{end:WT(1,ST_SIGN[1])-.05,cut:WT(1,ST_SIGN[1])});snd(WT(1,ST_SIGN[1])-.05,'z_stamp');snd(WT(1,ST_SIGN[1])-.05,'hit2');
snd(LT(2)+.02,'y_tapekey');snd(LT(2)+.05,'y_tape',{end:LE(2)-.02,v:.06});
snd(Q02_AT-.7,'sub',{end:Q02_AT,cut:Q02_AT+.03});snd(Q02_AT,'wav',{file:'w/s13/q02.wav',gain:.7});snd(Q02_AT+.02,'hit2');
snd(LT(3)+.05,'paper',{cut:LE(3)});snd(WT(3,1.6),'z_marker',{end:WT(3,2.5),pan:.1});snd(WT(3,AD_PHOTO[1]-.15),'z_photo',{pan:.25});
snd(WT(3,AD_NOTE[0]),'z_marker',{end:WT(3,AD_NOTE[1]),pan:-.15,gain:.9});snd(WT(3,AD_NOTE[1]),'hit2');
// ---------- las cámaras: el salón (la mano en el respaldo, se gira y mira) y el pasillo ----------
{const t0=LT(4);snd(t0+.15,'y_creak',{end:t0+.6,f:190,v:.12,pan:PCH0});snd(t0+1.55,'z_step',{surf:'wood',v:.3,pan:pan1([.3,0,2.95])});snd(t0+1.95,'z_step',{surf:'wood',v:.3,pan:pan1([.3,0,2.95])})}
walkSnd('set2',PS2,.6,d=>.1+d/.95,T_SET2,{surf:'wood',v:.3},panH,T_SET2,LT(5)-.05);
// ---------- la primera noche: el tirón de diez centímetros ----------
{const t0=LT(5);snd(t0+N1_JERK[0]-.2,'y_creak',{end:t0+N1_JERK[0],f:180,v:.2,pan:PCH0});snd(t0+N1_JERK[0],'y_jerk',{end:t0+N1_JERK[1],v:.6,pan:PCH0});snd(t0+N1_JERK[0]+.03,'hit2')}
snd(T_M1+.65,'hit2');
// ---------- la tercera noche: sale del salón al pasillo y se para delante de mi puerta ----------
{const t0=LT(7),PM=panH([-.5,.4,1.7]),PE=panH([PN3[2][0],.4,PN3[2][1]]);
  snd(t0+N3_SLIDE[0]-.06,'y_creak',{end:t0+N3_SLIDE[0]+.3,f:165,v:.2,pan:PM});snd(t0+N3_SLIDE[0],'y_scrape',{end:t0+N3_SLIDE[1],v:.55,lo:140,hi:1600,pan:PM});
  snd(t0+N3_SINK[0],'y_sink',{end:t0+N3_SINK[1],v:.55,pan:PE});snd(t0+N3_SINK[0]+.05,'y_creak',{end:t0+N3_SINK[1]+.2,f:118,v:.28,pan:PE});snd(t0+N3_SINK[0],'hit2');snd(t0+N3_SINK[0]+.02,'z_sting',{gain:.7})}
// ---------- de día: lo saco a rastras por la puerta de casa ----------
{const t0=LT(8),zOf=u=>lerp(1.55,3.35,ez(u,0,2.4)*.2+seg01(u,0,2.4)*.8),dOf=u=>zOf(u)+.8-1.2;
  snd(t0+.08,'y_scrape',{end:t0+2.4,v:.42,lo:140,hi:1600,pan:panH([0,.4,2.6]),cut:T_RAIN+.05});
  printsOf('snd_drag',mkPath([[0,1.2],[0,5.2]]),.4).forEach(f=>{if(f.d<dOf(0)+.03)return;const u=invU(dOf,f.d,0,2.4);if(t0+u<T_RAIN-.03)snd(t0+u,'z_step',{surf:'wood',v:.3,pan:panH([f.x,0,f.z])})})}
// ---------- esa noche: vuelve. El cerrojo, el picaporte, la puerta, la lluvia de la escalera y el sillón empapado ----------
{const t0=LT(9),PIN=panH([0,.4,3.0]);
  snd(t0+BK_BOLT[0],'y_bolt',{end:t0+BK_BOLT[1],pan:PFD,v:.5});snd(t0+BK_BOLT[1]+.02,'hit2');
  snd(t0+BK_HANDLE[0],'z_handle',{pan:PFD,gain:1.1});snd(t0+BK_OPEN[0]+.4,'z_handle',{up:1,pan:PFD,gain:.6});
  snd(t0+BK_OPEN[0],'z_door',{end:t0+BK_OPEN[1],heavy:1,pan:PFD,gain:.9});snd(t0+BK_OPEN[1],'z_doorstop',{pan:PFD,gain:.5});snd(t0+BK_OPEN[0]+.05,'hit');
  snd(t0+BK_OPEN[0]+.05,'y_rainin',{end:LE(9),rise:1.0,v:.06,pan:PFD});
  snd(t0+BK_IN[0],'y_scrape',{end:t0+BK_IN[1],wet:1,v:.5,lo:140,hi:1600,pan:PIN});snd(t0+BK_IN[0]+.1,'y_squelch',{end:t0+BK_IN[1]-.2,v:.14,pan:PIN});
  snd(t0+BK_IN[0]+.2,'y_drips',{end:LE(9),rate:6,v:.12,pan:PIN});snd(t0+BK_IN[0]+.02,'z_sting',{gain:.9})}
// la vuelta a su esquina: gotea en el charco
snd(LT(10)+.05,'y_drips',{end:T_CH,rate:5,v:.14,pan:PCH0});
// atado al radiador: el candado y la cadena que aún se balancea
snd(T_CH+.02,'y_padlock',{pan:PCHN});snd(T_CH+.05,'y_chain',{end:T_CH+2.4,swing:1,dec:1.6,dens:44,v:.28,pan:PCHN});
// ---------- anoche: me siento, me duermo (cámara rápida) ----------
{const t0=LT(11);snd(t0,'y_hum',{end:LE(11),v:.03,pan:PLAMP});
  snd(t0+SIT_DOWN[0],'y_cloth',{end:t0+SIT_DOWN[1],v:.12,pan:PCH0});snd(t0+SIT_DOWN[0]+.45,'y_sink',{end:t0+SIT_DOWN[1]+.05,v:.5,pan:PCH0});
  snd(t0+SIT_DOWN[0]+.5,'y_creak',{end:t0+SIT_DOWN[1]+.15,f:135,v:.25,pan:PCH0});snd(t0+SIT_DOWN[0]+.55,'y_chain',{end:t0+SIT_DOWN[1]+.3,dens:14,v:.1,pan:PCHN});
  snd(t0+1.6,'y_breath',{end:t0+SIT_SLEEP+.1,per:3.6,v:.05,pan:PCH0});snd(t0+SIT_SLEEP,'z_lapse',{end:LE(11)})}
// ---------- 3:33: la bombilla, la sacudida, la cadena tensa, lo tira al suelo ----------
{const t0=LT(12),S=(u,ty,o={})=>snd(t0+u,ty,Object.assign({},o,o.end!=null?{end:t0+o.end}:{}));
  S(0,'y_hum',{end:TH_POP,flick:TH_POP-.35,v:.035,pan:PLAMP});S(0,'y_breath',{end:TH_LURCH[1],per:4.2,ph:1.2,v:.05,pan:PCH0});
  S(TH_POP,'y_bulb',{pan:PLAMP});S(TH_POP+.01,'hit2');
  S(TH_SHUD[0],'y_scrape',{end:TH_SHUD[1],v:.4,lo:90,hi:900,pan:PCH0});S(TH_SHUD[0],'y_chain',{end:TH_SHUD[1]+.1,dens:50,v:.24,pan:PCHN});S(TH_SHUD[0]+.05,'y_creak',{end:TH_SHUD[1],f:150,v:.22,pan:PCH0});
  S(TH_LURCH[0],'y_scrape',{end:TH_LURCH[1],v:1.15,pan:PCH0});S(TH_LURCH[1],'y_taut',{v:.75,pan:PCHN});S(TH_LURCH[1],'hit');S(TH_LURCH[1]+.06,'z_gasp',{pan:PCH0,gain:1.2});
  S(TH_TIP[0],'y_creak',{end:TH_TIP[1]+.1,f:108,v:.4,pan:PCH0});S(TH_TIP[0]+.05,'y_cloth',{end:TH_FLY[1]-.05,v:.2,pan:PCH0});
  S(TH_FLY[1]-.08,'y_body',{pan:PBODY});S(TH_FLY[1]-.08,'hit');S(TH_FLY[1]-.06,'z_sting',{gain:1.1});
  S(TH_BACK[1],'y_chairdrop',{pan:PCH0});S(TH_BACK[1]+.02,'y_chain',{end:TH_BACK[1]+.8,dens:30,dec:3,v:.2,pan:PCHN});
  S(TH_FLY[1]+.2,'y_groan',{pan:PBODY,v:.16});S(TH_FLY[1]+1.1,'y_breath',{end:T_STAT-t0,per:2.3,v:.07,pan:PBODY});
  // «El cojín se hundió» y la voz ronca en el micrófono
  S(TV_SINK[0]-.6,'sub',{end:TV_SINK[0],cut:t0+TV_SINK[0]+.05});S(TV_SINK[0],'y_sink',{end:TV_SINK[1],v:.6,pan:PCH0});S(TV_SINK[0]+.05,'y_creak',{end:TV_SINK[1]+.25,f:112,v:.3,pan:PCH0});S(TV_SINK[0],'hit2');
  S(TV_HEAD[0],'y_cloth',{end:TV_HEAD[1],v:.12,pan:PBODY})}
snd(TQ13-.8,'sub',{end:TQ13,cut:TQ13+.03});snd(TQ13,'wav',{file:'w/s13/q13.wav',gain:1.5,pan:PCH0*.5});snd(TQ13+2.25,'hit2');
// ---------- hoy: dos tirones de la cadena, el candado salta y el sillón se le acerca ----------
{const t0=LT(14);[TE_PULL,TE_PULL2].forEach(P=>{snd(t0+P[0],'y_scrape',{end:t0+P[1],v:.4,pan:PCH0});snd(t0+P[0]+.08,'y_taut',{v:.6,pan:PCHN})});snd(t0+TE_PULL[0]+.08,'hit2');
  snd(t0+TE_SNAP,'y_snap',{pan:PCHN});snd(t0+TE_SNAP,'hit');snd(t0+TE_SNAP+.02,'z_sting',{gain:1.15});
  snd(t0+TE_CREEP[0],'y_scrape',{end:t0+TE_CREEP[1],v:.6,pan:PCH0});snd(t0+TE_CREEP[0]+.08,'z_gasp',{pan:PBODY,gain:1.1})}
// ---------- cambios de plano: un tirón de estática ----------
CUTS.forEach(t=>snd(t-.02,'glitch'));
{const ex=[];SNDS.forEach(([t,ty,o])=>ex.push([t,ty,o]));window.EXTRA_CUES=ex}
