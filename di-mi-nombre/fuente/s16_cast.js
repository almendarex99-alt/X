// ================== LA GENTE, EL ACCIDENTE Y LA SANGRE ==================
const INI={s:1,skin:[214,170,140],top:[42,68,132],pants:[42,68,132],shoe:[34,30,28],hair:'#1a1410',sleeve:'long',kind:'civ',hairF:.04,hairU:.06,hairR:.98};
const AIT={s:.98,skin:[206,162,132],top:[72,90,62],pants:[46,56,80],shoe:[38,34,30],hair:'#3a2a1e',sleeve:'long',kind:'civ',hairF:.035,hairU:.055,hairR:.99};
const MAI={s:.93,skin:[220,180,152],top:[156,42,46],pants:[40,40,50],shoe:[30,28,28],hair:'#2a1c14',sleeve:'long',kind:'civ',bun:1,hairF:.05,hairU:.05,hairR:1.0};
// la cabeza no se dibuja si el cuerpo no la tiene
skHead=(orig=>function(g,K,J,cfg,lt,o){if(o&&o.noHead)return;return orig(g,K,J,cfg,lt,o)})(skHead);
// ---------- poses: mezcla de parámetros (números, vectores y listas de vectores) ----------
function pmix(A,B,k){if(k<=0)return A;if(k>=1)return B;const o={};new Set([...Object.keys(A),...Object.keys(B)]).forEach(q=>{const a=A[q],b=B[q];
  if(a==null||b==null){o[q]=k<.5?a:b;return}if(typeof a==='number'){o[q]=lerp(a,b,k);return}
  if(Array.isArray(a)&&typeof a[0]==='number'){o[q]=vM(a,b,k);return}if(Array.isArray(a)){o[q]=a.map((x,i)=>x&&b[i]?vM(x,b[i],k):(k<.5?x:b[i]));return}o[q]=k<.5?a:b});return o}
function kf(list,t){if(t<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(t<t1)return pmix(a,b,ease((t-t0)/(t1-t0)))}return list[list.length-1][1]}
function toP(P){const p=Object.assign({},P);p.frame=frRot(skFrame(P.yaw||0,P.pitch||0,0),P.side||0,0,0);return p}
const off=(P,dx)=>{const o=Object.assign({},P);o.x=(P.x||0)+dx;['hands','feet'].forEach(q=>{if(P[q])o[q]=P[q].map(v=>v?[v[0]+dx,v[1],v[2]]:v)});return o};
// ---------- Íñigo en la cizalla (x = .35); Aitor repite lo mismo (x = .20) ----------
const PEDAL_TOP=p=>.15-.05*p;
const P_STAND={x:.35,z:.28,py:.95,yaw:0,pitch:.28,hp:.35,hy:0,hands:[[.08,.875,.62],[.62,.875,.62]],feet:[[.22,.075,.12],[.47,.075,.14]]};
const P_LOOK=Object.assign({},P_STAND,{pitch:.35,hp:.55,hy:.15});
const P_LEAN={x:.35,z:.44,py:.95,yaw:0,pitch:1.42,hp:.4,hy:0,hands:[[.03,.875,.78],[.67,.875,.78]],feet:[[.20,.075,.10],[.47,.075,.12]]};
const P_LEANF=Object.assign({},P_LEAN,{feet:[[.20,.075,.10],[PEDAL.x,PEDAL_TOP(0)+.075,PEDAL.z-.05]]});
const P_LEANP=Object.assign({},P_LEAN,{feet:[[.20,.075,.10],[PEDAL.x,PEDAL_TOP(1)+.075,PEDAL.z-.05]]});
const P_SLID={x:.35,z:.17,py:.80,yaw:0,pitch:1.22,hp:.3,hy:0,hands:[[.05,.875,.58],[.66,.875,.57]],feet:[[.21,.075,-.22],[.49,.075,-.18]]};
const P_KNEEL=Object.assign(kneelP(.35,-.22,0,{pitch:.95}),{hp:.25,hy:0,hands:[[.12,.5,.3],[.6,.42,.28]],side:0});
const P_DOWN={x:.35,z:-.40,py:.13,yaw:0,pitch:1.57,side:.35,hp:.05,hy:0,feet:[[.22,.07,-1.27],[.52,.07,-1.2]],toe:[[0,-1,-.3],[0,-1,-.3]],knee:[[0,-1,.2],[0,-1,.2]],hands:[[-.06,.06,.0],[.8,.05,-.22]],elb:[[-1,0,0],[1,0,0]]};
// el protector: dónde están las manos que lo levantan (ángulo a)
const guardEdge=(a,x)=>[x,SH.gy-SH.gl*Math.cos(a)-.02,SH.gz-SH.gl*Math.sin(a)-.02];
// la cuchilla: E (altura del filo) para un corte en tc (segundos)
function ramE(t,tc){if(t<tc-.12)return SH.E0;if(t<tc)return lerp(SH.E0,SH.E1,Math.pow((t-tc+.12)/.12,2));if(t<tc+.18)return SH.E1;return lerp(SH.E1,SH.E0,ez(t,tc+.18,tc+1.1))}
function pressAt(t,tc){return t<tc-.3?0:t<tc-.2?ez(t,tc-.3,tc-.2):t<tc+.6?1:1-ez(t,tc+.6,tc+.9)}
// el cuerpo después del corte (tau = segundos desde el corte), desplazado dx en x
function bodyP(tau,dx=0){let P;
  if(tau<B_JERK[1]){P=Object.assign({},P_LEANP);const d=Math.exp(-tau*1.4);P.hunch=.22*Math.sin(tau*23)*d;P.py=P_LEAN.py+.025*Math.sin(tau*17)*d;
    P.hands=P_LEAN.hands.map((h,j)=>[h[0]+(j?.06:-.06)*Math.sin(tau*7+j)*d,h[1]+.14*Math.abs(Math.sin(tau*(8.5+j*1.7)))*d,h[2]-.05*Math.abs(Math.sin(tau*5+j))*d]);
    P.feet=[P_LEAN.feet[0],[PEDAL.x,PEDAL_TOP(pressAt(CT+tau,CT))+.075+.04*Math.abs(Math.sin(tau*11))*d,PEDAL.z-.05]];
    if(tau>B_JERK[1]-.5)P=pmix(P,P_SLID,0)}
  else if(tau<B_SLIDE[1])P=pmix(Object.assign({},P_LEANP,{feet:[P_LEAN.feet[0],[PEDAL.x,PEDAL_TOP(0)+.075,PEDAL.z-.05]]}),P_SLID,ez(tau,B_SLIDE[0],B_SLIDE[1]));
  else if(tau<B_KNEEL[1])P=pmix(P_SLID,P_KNEEL,ez(tau,B_KNEEL[0],B_KNEEL[1]));
  else{P=pmix(P_KNEEL,P_DOWN,clamp((tau-B_DOWN[0])/(B_DOWN[1]-B_DOWN[0]))**1.6);
    // espasmos de las piernas y de una mano
    if(tau>B_DOWN[1]){const d=Math.exp(-(tau-B_DOWN[1])/3.5),q=Math.max(0,Math.sin(tau*13))*Math.max(0,Math.sin(tau*2.3+1));P=Object.assign({},P);
      P.feet=P_DOWN.feet.map((f,j)=>[f[0]+(j?.03:-.02)*q*d,f[1]+(j?.06:.03)*q*d,f[2]+.03*q*d]);P.hands=[P_DOWN.hands[0],[P_DOWN.hands[1][0],P_DOWN.hands[1][1]+.05*Math.max(0,Math.sin(tau*9))*d,P_DOWN.hands[1][2]+.04*Math.sin(tau*3)*d]]}}
  return dx?off(P,dx):P}
// las articulaciones del cuerpo y el muñón (cacheadas cada 1/120 s)
const BJC={};
function bodyJ(tau,dx=0){const key=dx+':'+Math.round(tau*120);if(BJC[key])return BJC[key];const P=toP(bodyP(tau,dx)),J=skJoints(P,INI);const cut=vM(J.nb,J.nt,.41);const r={J,cut,dir:J.up.U,P};BJC[key]=r;return r}
// ---------- la cabeza cortada ----------
const HEAD_F1=vN([-.5,.75,-.35]),HEAD_U1=(()=>{const u=[.75,.25,.6],F=HEAD_F1;return vN(vS(u,vK(F,vD(u,F))))})();
function headAt(tau,dx=0,dz=0){const J0=bodyJ(0,dx).J;const c0=J0.head,F0=J0.hf.F,U0=J0.hf.U;const Fm=vN([-.8,-.2,.55]),Um=vN([.1,.5,.86]);
  const c1=[.30+dx,SH.py+.095,1.70+dz];
  if(tau<=0)return {c:c0,F:F0,U:U0};
  if(tau<.2){const k=tau/.2;return {c:[c0[0],c0[1]-(c0[1]-(SH.py+.1))*k*k,c0[2]+.04*k],F:vN(vM(F0,Fm,k*.4)),U:vN(vM(U0,Um,k*.4))}}
  const k=ez(tau,.2,.95),b=Math.abs(Math.sin(seg01(tau,.2,.7)*Math.PI*2))*.04*(1-seg01(tau,.2,.7));
  const cA=[c0[0],SH.py+.1,c0[2]+.04];const c=vM(cA,c1,k);c[1]+=b;
  let F,U;if(k<.5){F=vN(vM(vN(vM(F0,Fm,.4)),Fm,k*2));U=vN(vM(vN(vM(U0,Um,.4)),Um,k*2))}else{F=vN(vM(Fm,HEAD_F1,k*2-1));U=vN(vM(Um,HEAD_U1,k*2-1))}
  return {c,F,U}}
// dibuja la cabeza: o = {lid 0..1, look:[x,y,z], mouth 0..1, pale 0..1, blood 0..1, dead 0..1, ir, glow}
function cutHead(g,K,Hd,cfg,lt,o={}){const fr=frUF(Hd.U,Hd.F),{R,U,F}=fr,c=Hd.c,q=K.P(...c);if(!q)return;const sc=K.F/q[2],r=.1*sc;
  const pale=o.pale??.5,sk0=cfg.skin.map((v,i)=>lerp(v,[196,186,180][i],pale)),sk=m=>rgbm(sk0,m*lt);
  const cam=K.c,toC=vN([cam.x-c[0],cam.y-c[1],cam.z-c[2]]),fv=vD(F,toC),rv=vD(R,toC),uv=vD(U,toC);
  const P3=(f,u,rr)=>K.P(...vC(c,F,f,U,u,R,rr));const up=P3(0,.1,0),ang=up?Math.atan2(up[0]-q[0],-(up[1]-q[1])):0;
  // el trozo de cuello y el corte
  const n0=vC(c,U,-.06,F,-.012),n1=vC(c,U,-.126,F,-.012),a=K.P(...n0),b=K.P(...n1);
  const cutFace=()=>{if(-uv<=0)return;const pts=[];for(let i=0;i<16;i++){const t=i/16*Math.PI*2;const p=K.P(...vC(n1,R,Math.cos(t)*.047,F,Math.sin(t)*.043));if(!p)return;pts.push(p)}
    g.fillStyle=rgbm([118,14,14],lt);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const in1=K.P(...vC(n1,F,.022)),sp=K.P(...vC(n1,F,-.022));if(in1){g.fillStyle=rgbm([20,4,4],lt);g.beginPath();g.ellipse(in1[0],in1[1],r*.09,r*.06,ang,0,7);g.fill()}
    if(sp){g.fillStyle=rgbm([226,214,196],lt);g.beginPath();g.ellipse(sp[0],sp[1],r*.11,r*.09,ang,0,7);g.fill();g.fillStyle=rgbm([140,40,40],lt);g.beginPath();g.arc(sp[0],sp[1],r*.04,0,7);g.fill()}
    g.strokeStyle=rgbm([190,40,36],lt);g.lineWidth=Math.max(1,r*.05);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()};
  if(a&&b){if(-uv>0&&vD(vS(n1,n0),toC)>0){}capS(g,a,b,Math.max(1,.046*sc),Math.max(1,.048*sc),sk0,lt*.9,[0,-.25])}
  cutFace();
  // la mandíbula y el cráneo
  const jw=P3(.035,-.06,0);if(jw){g.fillStyle=sk(.62);g.beginPath();g.ellipse(jw[0],jw[1],r*.62,r*.62,0,0,7);g.fill()}
  g.save();g.translate(q[0],q[1]);g.rotate(ang);const gr=g.createRadialGradient(-r*.25,-r*.35,r*.1,0,0,r*1.15);gr.addColorStop(0,sk(1.05));gr.addColorStop(.7,sk(.82));gr.addColorStop(1,sk(.55));g.fillStyle=gr;g.beginPath();g.ellipse(0,0,r*.86,r*1.04,0,0,7);g.fill();g.restore();
  [-1,1].forEach(sd=>{if(sd*rv<-.25)return;const e=P3(-.005,-.005,sd*.083);if(!e)return;g.fillStyle=sk(.7);g.beginPath();g.ellipse(e[0],e[1],r*.16*Math.max(.35,Math.abs(fv)+.2),r*.27,ang,0,7);g.fill()});
  if(cfg.hair){const bk=clamp(.15-fv*1.3),hc=K.P(...vC(c,F,-(cfg.hairF??.045)*bk,U,lerp(.098,(cfg.hairU??.055),bk)));if(hc){g.save();g.save();g.beginPath();g.translate(q[0],q[1]);g.rotate(ang);g.ellipse(0,0,r*.9,r*1.08,0,0,7);g.restore();g.clip();
    g.fillStyle=cfg.hair;g.beginPath();g.arc(hc[0],hc[1],r*lerp(.8,(cfg.hairR??1.02),bk),0,7);g.fill();g.restore()}}
  // la cara
  if(fv>.02){const al=clamp((fv-.02)/.3);g.save();g.globalAlpha=al;const fx=Math.max(.3,fv);
    [-1,1].forEach(sd=>{const e=P3(.082,.012,sd*.036);if(!e)return;
      const so=g.createRadialGradient(e[0],e[1],0,e[0],e[1],r*.3);so.addColorStop(0,`rgba(40,10,10,${.45+.2*pale})`);so.addColorStop(1,'rgba(40,10,10,0)');g.fillStyle=so;g.beginPath();g.arc(e[0],e[1],r*.3,0,7);g.fill();
      const lid=clamp(o.lid??0),ew=r*.17,eh=r*.105;g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1);
      if(lid>.04){g.save();g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.quadraticCurveTo(0,eh*1.1*Math.min(1,lid*1.4),-ew,0);g.closePath();g.clip();
        g.fillStyle=o.ir?'rgb(210,210,210)':rgbm([236,222,210],lt);g.fillRect(-ew,-eh*2,ew*2,eh*4);
        if(!o.ir){g.strokeStyle=rgbma([200,40,40],lt,.55);g.lineWidth=Math.max(.6,r*.012);for(let k=0;k<4;k++){g.beginPath();g.moveTo(-ew*(k%2?1:-1),(k-1.5)*eh*.3);g.lineTo(-ew*(k%2?1:-1)*.4,(k-1.5)*eh*.12);g.stroke()}}
        // iris y pupila (miran hacia o.look)
        let ox=0,oy=0;if(o.look){const ep=vC(c,F,.082,U,.012,R,sd*.036),d=vN(vS(o.look,ep));ox=clamp(vD(d,R)*1.3,-.8,.8)*ew*.45/fx;oy=-clamp(vD(d,U)*1.3,-.8,.8)*eh*.5}
        const ir2=r*.065,pu=r*lerp(.024,.042,o.dead||0);g.fillStyle=o.ir?'rgb(120,120,120)':rgbm([92,62,40],lt);g.beginPath();g.arc(ox,oy,ir2,0,7);g.fill();g.fillStyle='rgb(8,6,6)';g.beginPath();g.arc(ox,oy,pu,0,7);g.fill();
        if(o.glow){g.restore();glowAt(g,e[0]+ox*fx,e[1]+oy,Math.max(6,r*.5),[255,255,255],.85*o.glow);glowAt(g,e[0]+ox*fx,e[1]+oy,Math.max(3,r*.22),[255,255,255],o.glow);g.save();g.translate(e[0],e[1]);g.rotate(ang);g.scale(fx,1)}
        else{g.fillStyle=`rgba(255,255,255,${.85*(1-(o.dead||0)*.7)})`;g.beginPath();g.arc(ox-ir2*.35,oy-ir2*.4,Math.max(.6,r*.016),0,7);g.fill()}
        g.restore();
        g.strokeStyle=rgbm([40,22,18],lt);g.lineWidth=Math.max(.8,r*.03);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,-eh*2*lid,ew,0);g.stroke()}
      else{g.strokeStyle=rgbm([60,34,28],lt);g.lineWidth=Math.max(.8,r*.03);g.beginPath();g.moveTo(-ew,0);g.quadraticCurveTo(0,eh*.5,ew,0);g.stroke();g.strokeStyle=rgbm([40,22,18],lt);g.lineWidth=Math.max(.6,r*.018);for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*ew*.25,eh*.3);g.lineTo(k*ew*.28,eh*.6);g.stroke()}}
      g.restore()});
    // cejas
    [-1,1].forEach(sd=>{const b0=P3(.088,.045,sd*.018),b1=P3(.082,.05,sd*.056);if(b0&&b1){g.strokeStyle=cfg.hair||'rgba(40,30,25,.8)';g.lineWidth=Math.max(1,r*.07);g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke()}});
    // nariz
    const na=P3(.096,0,0),nb=P3(.118,-.035,0);if(na&&nb){g.strokeStyle=sk(.55);g.lineWidth=Math.max(1,r*.12);g.lineCap='round';g.beginPath();g.moveTo(na[0],na[1]);g.lineTo(nb[0],nb[1]);g.stroke();g.strokeStyle=sk(1.0);g.lineWidth=Math.max(.7,r*.05);g.beginPath();g.moveTo(na[0],na[1]);g.lineTo(nb[0],nb[1]);g.stroke()}
    // boca y labios
    const m=P3(.09,-.06,0);if(m){const mo=clamp(o.mouth||0);g.save();g.translate(m[0],m[1]);g.rotate(ang);g.scale(fx,1);
      g.fillStyle=rgbm([150,70,70],lt*(1-pale*.4));g.beginPath();g.ellipse(0,r*.035*mo,r*.18,r*(.045+.13*mo),0,0,7);g.fill();
      if(mo>.05){g.fillStyle='rgb(14,4,4)';g.beginPath();g.ellipse(0,r*.04*mo,r*.13,r*.11*mo,0,0,7);g.fill();g.fillStyle=rgbm([220,210,190],lt);g.fillRect(-r*.08,-r*.035*mo+r*.0,r*.16,r*.03*mo)}
      else{g.strokeStyle='rgba(50,16,16,.85)';g.lineWidth=Math.max(1,r*.035);g.beginPath();g.moveTo(-r*.17,0);g.quadraticCurveTo(0,r*.03,r*.17,0);g.stroke()}g.restore()}
    // sangre en la cara: salpicaduras y un hilo por la boca y la nariz
    if((o.blood||0)>0){const bl=o.blood;g.fillStyle=o.ir?`rgba(30,30,30,${.8*bl})`:rgbma([120,8,8],lt,.9*bl);
      [[.07,-.03,.06,.006],[.06,.06,-.05,.005],[.04,-.08,.04,.007],[.085,.0,.07,.004],[.05,.08,.03,.005],[.08,-.04,-.06,.006],[.075,.03,.045,.003],[.09,-.02,-.03,.003]].forEach(([f,u,rr,s])=>{const p=P3(f,u,rr);if(p){g.beginPath();g.arc(p[0],p[1],Math.max(.8,s*sc),0,7);g.fill()}});
      // regueros finos que bajan por la cara hacia el corte
      g.strokeStyle=g.fillStyle;g.lineCap='round';[[[.08,.05,.05],[.06,-.02,.07],[.03,-.07,.075]],[[.09,.03,-.04],[.08,-.03,-.06],[.05,-.08,-.065]],[[.06,.08,.0],[.07,.0,.02]]].forEach((L3,i)=>{const pts=L3.map(([f,u,rr])=>P3(f,u,rr));if(pts.some(v=>!v))return;g.lineWidth=Math.max(.8,r*(.035-.008*i));g.beginPath();pts.forEach((v,j)=>j?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.stroke()});
      const m0=P3(.095,-.07,.02),m1=P3(.07,-.13,.03);if(m0&&m1){g.strokeStyle=g.fillStyle;g.lineWidth=Math.max(1,r*.06);g.beginPath();g.moveTo(m0[0],m0[1]);g.lineTo(m1[0],m1[1]);g.stroke()}
      const s0=P3(.11,-.04,.01),s1=P3(.1,-.07,.012);if(s0&&s1){g.lineWidth=Math.max(1,r*.04);g.beginPath();g.moveTo(s0[0],s0[1]);g.lineTo(s1[0],s1[1]);g.stroke()}}
    g.restore()}
  // sangre en el pelo y el cuello
  if((o.blood||0)>0&&a&&b){g.fillStyle=o.ir?`rgba(30,30,30,${.85*o.blood})`:rgbma([110,6,6],lt,.9*o.blood);g.beginPath();g.ellipse(b[0],b[1],r*.55,r*.3,ang,0,7);g.fill()}}
// el muñón del cuerpo (disco rojo con la tráquea y el hueso)
function stumpDraw(g,K,J,cut,lt,o={}){const ax=J.up.U,toC=vN([K.c.x-cut[0],K.c.y-cut[1],K.c.z-cut[2]]);if(vD(ax,toC)<=0)return;const R=J.up.R,F=J.up.F;const q=K.P(...cut);if(!q)return;const sc=K.F/q[2];
  const pts=[];for(let i=0;i<16;i++){const t=i/16*Math.PI*2,p=K.P(...vC(cut,R,Math.cos(t)*.05,F,Math.sin(t)*.046));if(!p)return;pts.push(p)}
  g.fillStyle=o.ir?'rgb(40,40,40)':rgbm([125,12,12],lt);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const tr=K.P(...vC(cut,F,.024)),sp=K.P(...vC(cut,F,-.024));if(tr){g.fillStyle='rgb(18,3,3)';g.beginPath();g.arc(tr[0],tr[1],sc*.011,0,7);g.fill()}
  if(sp){g.fillStyle=o.ir?'rgb(170,170,170)':rgbm([228,216,200],lt);g.beginPath();g.arc(sp[0],sp[1],sc*.012,0,7);g.fill();g.fillStyle=rgbm([140,30,30],lt);g.beginPath();g.arc(sp[0],sp[1],sc*.005,0,7);g.fill()}
  if(o.wet){const gl=K.P(...vC(cut,R,-.015,F,.015));if(gl)glowAt(g,gl[0],gl[1],sc*.02,[255,200,200],.25)}}
// una figura (con o sin cabeza) como elemento del mundo
function figItem16(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{skDraw(g,K,J,cfg,o);if(o.post)o.post(g,K,J)}}}
// ---------- la sangre ----------
const G9=[0,-9.8,0];
function surfY(x,z){if(x>SH.x0+.05&&x<SH.x1-.05&&z>SH.pz0&&z<SH.pz1)return SH.py;if(x>SH.x0&&x<SH.x1&&z>SH.tz0&&z<SH.tz1)return SH.ty+.005;if(x>SH.x0+.03&&x<SH.x1-.03&&z>SH.tz1&&z<SH.pz0)return SH.ty-.06;return 0}
function surfOf(x,z,y){if(y>SH.py-.01&&y<SH.py+.01&&z>=SH.pz0)return 'plate';if(y>SH.ty-.1)return 'table';return 'floor'}
// las partículas del chorro (deterministas, cacheadas por suceso)
const SPC={};
function sprayList(ev){if(SPC[ev.key])return SPC[ev.key];const out=[];let acc=0,n=0;const dt=1/240;
  for(let tau=.1;tau<8;tau+=dt){const pul=Math.pow(.5+.5*Math.sin(2*Math.PI*1.55*tau-Math.PI/2),3),dec=Math.exp(-tau/2.4),Ip=pul*dec+.12*Math.exp(-tau/1.5);acc+=(230*Ip+10*Math.exp(-tau/4))*dt;
    while(acc>=1){acc-=1;n++;const h1=hash(n*1.37+ev.seed),h2=hash(n*2.71+ev.seed),h3=hash(n*3.17+ev.seed),h4=hash(n*5.3+ev.seed);
      const B=bodyJ(tau,ev.dx),d0=vN(vA(B.dir,[0,.12+Ip*.2,0])),R=B.J.up.R,F=B.J.up.F;const sp=(.55+3.4*Ip)*(.75+.5*h1),cone=.12+.25*(1-Ip);
      const dir=vN(vC(d0,R,(h2-.5)*cone*2,F,(h3-.5)*cone*2));const p0=vC(B.cut,R,(h4-.5)*.03,F,(hash(n*7.7)-.5)*.03);let v=vK(dir,sp);
      // trayectoria hasta chocar con algo (las superficies de la máquina, la cara de delante de la bancada o el suelo)
      let p=p0.slice(),hit=null,th=0;for(let t=.006;t<1.6;t+=.006){const q=[p0[0]+v[0]*t,p0[1]+v[1]*t+.5*G9[1]*t*t,p0[2]+v[2]*t];
        if(v[2]>0&&p[2]<SH.tz0&&q[2]>=SH.tz0&&q[1]<SH.ty-.05&&q[0]>SH.x0&&q[0]<SH.x1){hit={p:[q[0],q[1],SH.tz0-.003],kind:'front'};th=t;break}
        if(v[2]>0&&p[2]<SH.bz0&&q[2]>=SH.bz0&&q[1]>ev.E(tau+t)&&q[1]<ev.E(tau+t)+.34&&q[0]>SH.x0&&q[0]<SH.x1){hit={p:[q[0],q[1],SH.bz0],kind:'blade'};th=t;break}
        const sy=surfY(q[0],q[2]);if(q[1]<=sy&&p[1]>sy-.02){hit={p:[q[0],sy,q[2]],kind:surfOf(q[0],q[2],sy)};th=t;break}p=q}
      if(!hit)continue;const vh=[v[0],v[1]+G9[1]*th,v[2]],spd=vL(vh);out.push({tb:tau,p0,v,th,hit,ang:Math.atan2(vh[2],vh[0]),str:1+clamp(spd*.35,0,2.2),sz:.0028+.0065*h2*h2+.0016*spd})}}
  SPC[ev.key]=out;return out}
// las gotas que caen del filo de la cuchilla cuando sube
function bladeDrips(ev,tau){const out=[];for(let i=0;i<26;i++){const t0=.35+i*.33+hash(i*3.1+ev.seed)*.25;if(tau<t0)break;const x=ev.cx-.12+hash(i*7.7+ev.seed)*.26,E=ev.E(t0),fall=Math.sqrt(2*Math.max(.01,E-SH.ty)/9.8),age=tau-t0;
  out.push({x,y:age<fall?E-4.9*age*age:SH.ty,z:SH.bz0-.005,landed:age>=fall,age})}return out}
// los charcos (centro, radio, forma) para un suceso en tau
function poolsAt(ev,tau){const P=[],dx=ev.dx,hz=ev.hz||0;if(tau<=0)return P;
  // en la mesa (lo que cae del muñón antes de resbalar) y el reguero que deja al resbalar
  P.push({s:'table',c:[.35+dx,SH.ty+.006,.86],r:.2*Math.sqrt(seg01(tau,.15,2.6)),seed:ev.seed+1,sx:1.4});
  if(tau>B_SLIDE[0])P.push({s:'table',smear:1,x:.35+dx,z0:SH.tz1-.02,z1:lerp(SH.tz1-.02,SH.tz0+.01,ez(tau,B_SLIDE[0],B_SLIDE[1])),w:.13,seed:ev.seed+2});
  // el hilo que cae por el canto de la mesa y su charco
  if(tau>2.4)P.push({s:'floor',c:[.36+dx,.004,SH.tz0-.12],r:.3*Math.sqrt(seg01(tau,2.4,9)),seed:ev.seed+3,sx:1.6});
  // el charco grande del cuello (en el suelo, cuando ya está caído)
  if(tau>B_DOWN[0]+.2){const B=bodyJ(Math.min(tau,12),dx);P.push({s:'floor',c:[B.cut[0],.004,B.cut[2]+.1],r:.72*Math.sqrt(seg01(tau,B_DOWN[0]+.2,16)),seed:ev.seed+4,sx:1.35})}
  // debajo de la cabeza, en el plato, y el rastro de cuando rodó
  if(tau>.25){P.push({s:'plate',smear:1,x:.34+dx,z0:SH.pz0+.08,z1:lerp(SH.pz0+.08,1.68+hz,ez(tau,.25,.95)),w:.06,seed:ev.seed+5});P.push({s:'plate',c:[.30+dx,SH.py+.004,1.65+hz],r:.2*Math.sqrt(seg01(tau,.6,10)),seed:ev.seed+6,sx:1.2})}
  return P}
const bloodCol=(age,ir)=>ir?[34,34,34]:age<20?vM([128,10,12],[92,6,8],age/20):age<3600?vM([92,6,8],[66,8,8],clamp((age-20)/600)):[62,20,16];
function poolDraw(g,K,pl,lit,age,ir,dry){const L=lit(pl.c||[pl.x,0,pl.z0]),col=bloodCol(age,ir),y=pl.s==='plate'?SH.py+.004:pl.s==='table'?SH.ty+.007:.004;
  if(pl.smear){const pts=[];const n=10;for(let i=0;i<=n;i++){const z=lerp(pl.z0,pl.z1,i/n);pts.push([pl.x+(hash(pl.seed+i)-.5)*.03,z])}
    if(Math.abs(pl.z1-pl.z0)<.01)return;ribbonY(g,K,pts,i=>pl.w*(.6+.5*hash(pl.seed+i*2.3)),rgbma(col,L,dry?.75:.92),y);
    for(let k=0;k<5;k++){const xx=pl.x+(k-2)*pl.w*.35;ribbonY(g,K,pts.map(p=>[xx+(p[0]-pl.x)*.2,p[1]]),()=>.006,rgbma(col.map(v=>v*.7),L,.7),y+.001)}return}
  if(pl.r<.005)return;const blobY=(cx,cz,r,seed,c2,n=20,sx=1)=>{const pts=[],f1=hash(seed)*6.28,f2=hash(seed+.5)*6.28,f3=hash(seed+.9)*6.28,f4=hash(seed+1.3)*6.28;n=Math.max(28,n*2);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(1+.13*Math.sin(2*a+f1)+.09*Math.sin(3*a+f2)+.05*Math.sin(5*a+f3)+.03*Math.sin(8*a+f4));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}polySY(g,K,pts,c2,y)};
  const c=pl.c,r=pl.r;blobY(c[0],c[2],r,pl.seed,rgbma(col.map(v=>v*.62),L,.96),24,pl.sx);blobY(c[0]+r*.25,c[2]-r*.2,r*.7,pl.seed+5,rgbma(col.map(v=>v*.62),L,.96),18,pl.sx);
  blobY(c[0],c[2],r*.86,pl.seed+9,rgbma(col,L,.96),22,pl.sx);blobY(c[0]+r*.1,c[2]+r*.05,r*.55,pl.seed+13,rgbma(col.map(v=>v*.82),L,.9),16,pl.sx);
  // brillo húmedo (reflejo del fluorescente) y gotitas alrededor
  if(!dry){blobY(c[0]-r*.22,c[2]+r*.18,r*.3,pl.seed+3,rgbma(ir?[200,200,200]:[255,190,190],L,ir?.12:.2),14,pl.sx*1.6);blobY(c[0]-r*.28,c[2]+r*.22,r*.12,pl.seed+4,rgbma([255,235,235],L,.28),10,pl.sx*1.8)}
  for(let i=0;i<10;i++){const a=hash(pl.seed+i*2.9)*6.28,d=r*(1.05+hash(pl.seed+i*4.1)*.35),rr=r*(.03+hash(pl.seed+i*1.3)*.05);blobY(c[0]+Math.cos(a)*d*pl.sx,c[2]+Math.sin(a)*d,rr,pl.seed+i*7,rgbma(col.map(v=>v*.8),L,.92),8,1)}}
function polySY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;const n=s.length,m=i=>{const A=s[i%n],B=s[(i+1)%n];return[(A[0]+B[0])/2,(A[1]+B[1])/2]};g.fillStyle=col;g.beginPath();let q=m(n-1);g.moveTo(q[0],q[1]);for(let i=0;i<n;i++){q=m(i);g.quadraticCurveTo(s[i][0],s[i][1],q[0],q[1])}g.closePath();g.fill()}
function polyY(g,K,pts,col,y){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function ribbonY(g,K,pts,wf,col,y){if(pts.length<2)return;const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,w=wf(i);L.push([p[0]-dz/l*w,p[1]+dx/l*w]);R.push([p[0]+dz/l*w,p[1]-dx/l*w])});polyY(g,K,[...L,...R.reverse()],col,y)}
// las salpicaduras (manchas alargadas) de las partículas que ya han caído
function splatDraw(g,K,s,lit,age,ir){const p=s.hit.p,L=lit(p),col=bloodCol(age,ir);
  if(s.hit.kind==='front'||s.hit.kind==='blade'){const q=K.P(...p);if(!q)return;const sc=K.F/q[2];g.fillStyle=rgbma(col,L,.9);g.beginPath();g.ellipse(q[0],q[1],Math.max(.8,s.sz*sc),Math.max(.8,s.sz*sc*1.3),0,0,7);g.fill();
    if(s.sz>.012&&age>.3){const d=Math.min(.12,(age-.3)*.08)*s.sz/.015;const q2=K.P(p[0],p[1]-d,p[2]);if(q2){g.strokeStyle=g.fillStyle;g.lineWidth=Math.max(.8,s.sz*sc*.5);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q2[0],q2[1]);g.stroke()}}return}
  const ca=Math.cos(s.ang),sa=Math.sin(s.ang),a=s.sz*s.str,b=s.sz,pts=[];for(let i=0;i<10;i++){const t=i/10*Math.PI*2,u=Math.cos(t)*a*(t<Math.PI/2||t>Math.PI*1.5?1.2:.8),v=Math.sin(t)*b;pts.push([p[0]+u*ca-v*sa,p[2]+u*sa+v*ca])}
  polyY(g,K,pts,rgbma(col.map(v=>v*(.8+.3*hash(s.tb*97))),L,.93),p[1]+.002);if(s.str>1.8){const e=[p[0]+ca*a*1.9,p[2]+sa*a*1.9];const q=K.P(e[0],p[1]+.002,e[1]);if(q){g.fillStyle=rgbma(col,L,.9);g.beginPath();g.arc(q[0],q[1],Math.max(.7,K.F*b*.45/q[2]),0,7);g.fill()}}}
