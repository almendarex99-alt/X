// ================== EL ESTUDIO (Burgos): la cama, la mesilla con el detector, la cocina con la caldera ==================
// ---------- piezas (las del Nº 7) ----------
function grid(Q,P,a0,a1,b0,b1,c,o={}){const st=o.s||.45,cut=(v0,v1,ex)=>{const s=new Set([v0,v1]);const n=Math.max(1,Math.round((v1-v0)/st));for(let i=1;i<n;i++)s.add(+(v0+(v1-v0)*i/n).toFixed(4));(ex||[]).forEach(v=>{if(v>v0+1e-4&&v<v1-1e-4)s.add(v)});return [...s].sort((a,b)=>a-b)};
  const holes=o.holes||[];const A=cut(a0,a1,holes.flatMap(h=>[h[0],h[1]])),B=cut(b0,b1,holes.flatMap(h=>[h[2],h[3]]));
  for(let i=0;i<A.length-1;i++)for(let j=0;j<B.length-1;j++){const a=(A[i]+A[i+1])/2,b=(B[j]+B[j+1])/2;if(holes.some(h=>a>h[0]&&a<h[1]&&b>h[2]&&b<h[3]))continue;
    Q.push({p:[P(A[i],B[j]),P(A[i+1],B[j]),P(A[i+1],B[j+1]),P(A[i],B[j+1])],c:o.col?o.col(a,b,i,j):c,bias:o.bias||0,f:o.f})}}
function abox(Q,x0,x1,y0,y1,z0,z1,c,o={}){const f=(p,k)=>Q.push({p,c:c.map(v=>v*k),bias:o.bias||0,f:o.f,e:o.e});
  f([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],1.06);if(!o.nb)f([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],.6);
  f([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],o.kz??.86);f([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],o.kz??.86);
  f([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],o.kx??.74);f([[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],o.kx??.74)}
const outline=(col,w=1.2)=>(g,K,it)=>{if(!it.all)return;g.strokeStyle=col;g.lineWidth=w;g.beginPath();it.s.forEach((s,i)=>i?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1]));g.closePath();g.stroke()};
// una hoja de puerta que gira sobre su bisagra (vertical): h = bisagra [x,z], d = dirección cerrada (unitaria, en el suelo), a = ángulo abierto, s = sentido
function leaf(Q,h,d,w,y0,y1,a,s,c,o={}){const ca=Math.cos(a),sa=Math.sin(a)*s,dx=d[0]*ca-d[1]*sa,dz=d[0]*sa+d[1]*ca,fx=h[0]+dx*w,fz=h[1]+dz*w;
  const p=[[h[0],y0,h[1]],[fx,y0,fz],[fx,y1,fz],[h[0],y1,h[1]]];Q.push({p,c,bias:o.bias||0,f:o.f});return {free:[fx,fz],dir:[dx,dz]}}
function ellOn(g,K,c,ax,ay,r,col,n=18){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,p=K.P(...vC(c,ax,Math.cos(a)*r,ay,Math.sin(a)*r));if(!p)return;pts.push(p)}g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
const lit3=(env,p)=>lightAt(env,p[0],p[1],p[2]);
const HX0=-.65;   // (lo usa s20_fig.js: la escalera del altillo del Nº 7)
// ================== EL ESTUDIO ==================
const SX0=-1.7,SX1=1.7,SZ1=4.4,SH=2.55;
const BED={x0:-1.66,x1:.28,z0:2.02,z1:3.0,y:.5};
const NS={x0:-1.66,x1:-1.24,z0:3.1,z1:3.5,h:.55};
const DET={x:SX0+.05,y0:.98,y1:1.14,z0:3.72,z1:3.82};          // el detector, enchufado en la pared izquierda (al lado de la mesilla)
const DETP=[SX0+.05,1.07,3.77];
const WIN={x0:-1.25,x1:-.45,y0:1.0,y1:2.1};
const CNT2={x0:.1,x1:SX1,z0:3.8,z1:SZ1,h:.9};
const BOIL={x0:.4,x1:.84,y0:1.3,z0:4.12,xc:.62,zc:4.26};
const PIPE_TOP=y1=>[BOIL.xc,y1,BOIL.zc],PIPE_ELB=[BOIL.xc,2.34,BOIL.zc];
const CAMW={x:1.38,y:2.4,z:.3,F:700};Object.assign(CAMW,aimCam(CAMW,[-.25,.8,2.9],700));
const CAMWP=[CAMW.x,CAMW.y,CAMW.z];
const HEAD0=[-1.4,.71,2.5];      // la cabeza de él en la almohada
function studioEnv(rs){const L=[];const env={mode:'s'+(rs.ir?'ir':'d'),amb:rs.ir?.018:(rs.amb??.3),fall:.12,lights:L,max:rs.ir?1.25:1.4};
  if(rs.ir){const l=irLight(rs.camObj||CAMW,2.3);l.fall=.2;L.push(l)}
  else{if(rs.sun)L.push({x:-.85,y:1.6,z:4.0,i:.9*rs.sun,fall:.2});if(rs.lamp)L.push({x:-1.45,y:.95,z:3.3,i:.95*rs.lamp,fall:.55});if(rs.ceil)L.push({x:.1,y:2.45,z:2.3,i:.8*rs.ceil,fall:.16})}
  if(rs.alarmGlow>0)L.push({x:DETP[0]+.1,y:DETP[1],z:DETP[2],i:.5*rs.alarmGlow,fall:6});
  return env}
// ---------- un tubo (la salida de humos): una línea gruesa con brillo de aluminio ----------
function pipeItem(Q,a,b,r,col,o={}){const m=vM(a,b,.5);Q.push({p:[a,m,b],c:[0,0,0],a:0,bias:o.bias||.05,nocull:1,f:(g,K,it)=>{const A=K.P(...a),B=K.P(...b);if(!A||!B)return;const L=it.L,w=Math.max(2,K.F*2*r/((A[2]+B[2])/2));
  g.lineCap='round';g.strokeStyle=rgbm(col,L*.62);g.lineWidth=w;g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();
  const nx=-(B[1]-A[1]),ny=B[0]-A[0],nl=Math.hypot(nx,ny)||1;g.strokeStyle=rgbm(col,L*1.05);g.lineWidth=w*.3;g.beginPath();g.moveTo(A[0]+nx/nl*w*.12,A[1]+ny/nl*w*.12);g.lineTo(B[0]+nx/nl*w*.12,B[1]+ny/nl*w*.12);g.stroke();
  if(o.rings)o.rings.forEach(k=>{const p=[lerp(A[0],B[0],k),lerp(A[1],B[1],k)];g.strokeStyle=rgbma([30,30,30],1,.35);g.lineWidth=Math.max(1,w*.12);g.beginPath();g.moveTo(p[0]-nx/nl*w*.5,p[1]-ny/nl*w*.5);g.lineTo(p[0]+nx/nl*w*.5,p[1]+ny/nl*w*.5);g.stroke()})}})}
// ---------- el detector de monóxido: la pantalla (ppm) y el piloto ----------
function detScreen(g,K,ir,d,L,A,B,D){onQuad(g,A,B,D,64,60,x=>{const on=d.on;
  x.fillStyle=on?(d.alarm?(ir?'rgb(190,190,190)':'rgb(235,120,110)'):(ir?'rgb(176,180,176)':'rgb(168,196,170)')):(ir?'rgb(40,40,40)':'rgb(52,58,54)');x.fillRect(0,0,64,60);
  if(on){x.fillStyle='rgba(18,22,20,.92)';x.font='700 38px Inter';x.textAlign='right';x.fillText(String(Math.round(d.ppm)),50,42);x.font='700 11px Inter';x.fillText('PPM',60,56);x.textAlign='left';x.fillText('CO',4,12)}
  x.strokeStyle='rgba(20,20,20,.6)';x.lineWidth=2;x.strokeRect(1,1,62,58)})}
function detItem(Q,rs,env){const d=Object.assign({where:'wall',on:1,ppm:0,alarm:0},rs.det||{}),ir=!!rs.ir;
  if(d.where==='wall'){abox(Q,SX0,DET.x-.001,DET.y0,DET.y1,DET.z0,DET.z1,[234,234,230]);
    Q.push({p:[[DET.x,DET.y1,DET.z1],[DET.x,DET.y1,DET.z0],[DET.x,DET.y0,DET.z0],[DET.x,DET.y0,DET.z1]],c:[236,236,232],bias:.03,f:(g,K,it)=>{
      const A=K.P(DET.x+.001,1.125,3.812),B=K.P(DET.x+.001,1.125,3.728),D=K.P(DET.x+.001,1.045,3.812);if(A&&B&&D)detScreen(g,K,ir,d,it.L,A,B,D);
      const p=K.P(DET.x+.001,1.012,3.77);if(p&&d.on){const sc=K.F/p[2],blink=d.alarm?(Math.floor((rs.t||0)*4)%2===0):(Math.floor((rs.t||0)*.5)%4===0);const col=d.alarm?[255,40,30]:[60,255,90];
        g.fillStyle=ir?(blink?'rgba(255,255,255,.95)':'rgba(120,120,120,.9)'):(blink?rgba(col,1):rgba(col.map(v=>v*.45),1));g.beginPath();g.arc(p[0],p[1],Math.max(1.5,sc*.006),0,7);g.fill();if(blink)glowAt(g,p[0],p[1],sc*(d.alarm?.08:.03),ir?[255,255,255]:col,d.alarm?.8:.5)}}})}
  else{// el enchufe vacío; y el detector en el suelo, boca arriba, apagado
    Q.push({p:[[SX0+.004,1.12,3.82],[SX0+.004,1.12,3.72],[SX0+.004,1.0,3.72],[SX0+.004,1.0,3.82]],c:[236,236,232],bias:.02,f:(g,K)=>{[3.75,3.79].forEach(z=>{const p=K.P(SX0+.006,1.06,z);if(p){g.fillStyle='rgba(20,20,20,.9)';g.beginPath();g.arc(p[0],p[1],Math.max(1.2,K.F/p[2]*.0045),0,7);g.fill()}})}});
    if(d.where!=='floor')return;const c=d.at||[-1.34,NS.h,3.24],x0=c[0]-.04,x1=c[0]+.04,z0=c[2]-.06,z1=c[2]+.06;abox(Q,x0,x1,c[1],c[1]+.045,z0,z1,[234,234,230]);
    Q.push({p:[[x0,c[1]+.046,z1],[x1,c[1]+.046,z1],[x1,c[1]+.046,z0],[x0,c[1]+.046,z0]],c:[236,236,232],bias:.03,f:(g,K,it)=>{const A=K.P(x0+.008,c[1]+.047,z0+.012),B=K.P(x1-.008,c[1]+.047,z0+.012),D=K.P(x0+.008,c[1]+.047,z0+.06);if(A&&B&&D)detScreen(g,K,ir,Object.assign({},d,{on:0}),it.L,A,B,D)}});
}}
// ---------- la caldera (la vieja de los ochenta, o la nueva) y el tubo ----------
function boilerItem(Q,rs,env){const old=rs.boiler!=='new',B=BOIL,y1=old?2.05:2.0,ir=!!rs.ir,col=old?[206,194,164]:[238,238,236];
  abox(Q,B.x0,B.x1,B.y0,y1,B.z0,SZ1,col,{kx:.8});
  Q.push({p:[[B.x0,y1,B.z0-.001],[B.x1,y1,B.z0-.001],[B.x1,B.y0,B.z0-.001],[B.x0,B.y0,B.z0-.001]],c:col.map(v=>v*.93),bias:.03,f:(g,K,it)=>{const A=K.P(B.x0,y1,B.z0-.002),Bq=K.P(B.x1,y1,B.z0-.002),D=K.P(B.x0,B.y0,B.z0-.002);if(!A||!Bq||!D)return;const L=it.L;
    onQuad(g,A,Bq,D,440,old?750:700,x=>{x.strokeStyle=rgbma([40,36,30],1,.45);x.lineWidth=4;x.strokeRect(6,6,428,(old?750:700)-12);
      if(old){for(let i=0;i<7;i++){x.fillStyle=rgbma([40,36,30],1,.55);x.fillRect(110,60+i*26,220,9)}
        x.fillStyle=rgbm([70,66,60],L);x.fillRect(150,420,140,110);x.fillStyle=ir?'rgba(30,30,30,.9)':'rgba(16,14,20,.95)';x.fillRect(165,435,110,80);
        if(rs.pilot!==0){x.fillStyle=ir?'rgba(220,220,220,.9)':'rgba(90,150,255,.95)';x.beginPath();x.ellipse(220,495,14,9,0,0,7);x.fill();if(!ir){x.fillStyle='rgba(255,170,60,.85)';x.beginPath();x.ellipse(220,484,6,9,0,0,7);x.fill()}}
        [[140,620],[300,620]].forEach(([cx,cy])=>{x.fillStyle=rgbm([60,56,50],L);x.beginPath();x.arc(cx,cy,34,0,7);x.fill();x.fillStyle=rgbm([150,144,130],L);x.fillRect(cx-6,cy-30,12,26)});
        x.fillStyle=rgbm([150,140,116],L);x.fillRect(170,690,100,24)}
      else{x.fillStyle=ir?'rgba(60,60,60,.9)':'rgba(30,36,44,.95)';x.fillRect(140,470,160,70);x.fillStyle=ir?'rgba(230,230,230,.9)':'rgba(120,200,255,.95)';x.font='700 46px Inter';x.textAlign='center';x.fillText('55°',220,522);
        [[170,610],[270,610]].forEach(([cx,cy])=>{x.fillStyle=rgbm([200,200,198],L);x.beginPath();x.arc(cx,cy,24,0,7);x.fill()})}})}});
  // el tubo de salida de humos: sube y entra en la pared por un codo
  const top=PIPE_TOP(y1),elb=PIPE_ELB,wall=[B.xc,2.34,SZ1],pc=old?[176,174,168]:[200,200,198],off=rs.pipeOff||0;
  pipeItem(Q,elb,wall,.058,pc,{bias:.02});
  if(off<=0)pipeItem(Q,vC(top,[0,1,0],-.01),elb,.055,pc,{bias:.06,rings:[.2,.8]});
  else{// soltado: el tramo cuelga torcido del codo y deja la boca de la caldera abierta
    const end=vC(elb,[0,-1,0],lerp(.3,.27,off),[1,0,0],.16*off,[0,0,1],-.1*off);pipeItem(Q,elb,end,.055,pc,{bias:.08,rings:[.3]});
    Q.push({p:[vC(top,[1,0,0],-.05),vC(top,[1,0,0],.05),vC(top,[0,0,1],.05)],c:[0,0,0],a:0,bias:.09,f:(g,K)=>ellOn(g,K,vC(top,[0,1,0],.002),[1,0,0],[0,0,1],.05,ir?'rgba(12,12,12,.95)':'rgba(20,18,16,.95)')})}
  if(old){// el hollín en la pared alrededor del codo
    Q.push({p:[[B.xc-.3,2.0,SZ1-.004],[B.xc+.3,2.0,SZ1-.004],[B.xc,2.6,SZ1-.004]],c:[0,0,0],a:0,bias:.01,f:(g,K)=>{const p=K.P(B.xc,2.36,SZ1-.004);if(!p)return;const r=K.F/p[2]*.26;const gr=g.createRadialGradient(p[0],p[1]-r*.2,0,p[0],p[1]-r*.2,r);gr.addColorStop(0,'rgba(30,26,22,.55)');gr.addColorStop(.6,'rgba(40,34,28,.25)');gr.addColorStop(1,'rgba(40,34,28,0)');g.fillStyle=gr;g.beginPath();g.ellipse(p[0],p[1]-r*.2,r*.8,r,0,0,7);g.fill()}})}}
// ---------- el edredón (con el bulto de él si está acostado) ----------
function duvetH(rs){const sl=rs.sleep;return (x,z)=>{let h=.535+.012*Math.sin(x*9+z*5);if(sl){const zc=2.5+(sl.dz||0),leg=x<-.25?1:x<.15?lerp(1,.62,(x+.25)/.4):.62;h+=.115*leg*Math.exp(-(((z-zc)/(x<-.25?.23:.17))**2));if(x>.05&&x<.25)h+=.03*Math.exp(-(((z-zc)/.2)**2))}return h}}
function bedItem(Q,rs,env){const B=BED,wood=[112,82,58];
  abox(Q,SX0,SX0+.05,0,1.0,B.z0-.04,B.z1+.04,[118,86,60],{f:outline('rgba(30,20,10,.35)')});                    // el cabecero
  abox(Q,B.x0,B.x1,.1,.3,B.z0,B.z1,wood);[[B.x1-.04,B.z0+.04],[B.x1-.04,B.z1-.04]].forEach(([x,z])=>abox(Q,x-.03,x+.03,0,.1,z-.03,z+.03,wood));
  {const m=[226,224,218],a=B.x0+.02,b=B.x1-.02,c=B.z0+.02,d=B.z1-.02;Q.push({p:[[a,.3,c],[b,.3,c],[b,.49,c],[a,.49,c]],c:m.map(v=>v*.86)});Q.push({p:[[b,.3,c],[b,.3,d],[b,.49,d],[b,.49,c]],c:m.map(v=>v*.74)});Q.push({p:[[a,.3,d],[b,.3,d],[b,.49,d],[a,.49,d]],c:m.map(v=>v*.86)});
    Q.push({p:[[a,.49,c],[-1.1,.49,c],[-1.1,.49,d],[a,.49,d]],c:m,bias:-.1});if(rs.noDuvet)Q.push({p:[[-1.1,.49,c],[b,.49,c],[b,.49,d],[-1.1,.49,d]],c:m,bias:-.1})}
  // la almohada
  abox(Q,-1.63,-1.2,.49,.6,2.16,2.86,[236,234,228],{f:outline('rgba(60,60,60,.25)'),bias:0});
  if(rs.noDuvet)return;
  const hd=duvetH(rs),xs=-1.16,dc=rs.duvetC||[92,104,132],xe=B.x1+.03,za=B.z0-.03,zb=B.z1+.03;
  grid(Q,(x,z)=>[x,hd(x,z),z],xs,xe,za,zb,null,{s:.12,bias:.1,col:(a,b)=>{const s=(hd(a,b-.04)-hd(a,b+.04))/.08;const k=clamp(.98+1.2*s,.62,1.2);return dc.map(v=>v*k)}});
  // el embozo (la sábana doblada) y los lados que cuelgan
  grid(Q,(x,z)=>[x,hd(xs,z)+.012,z],xs-.13,xs+.01,za+.02,zb-.02,[232,230,224],{s:.15,bias:.12});
  grid(Q,(x,b)=>[x,lerp(.33,hd(x,za),b),za-.025*(1-b)],xs,xe,0,1,dc.map(v=>v*.8),{s:.2,bias:.1});grid(Q,(b,z)=>[xe+.025*(1-b),lerp(.33,hd(xe,z),b),z],0,1,za,zb,dc.map(v=>v*.74),{s:.2,bias:.1});
}
// ---------- la habitación ----------
function roomItems(Q,rs,env){const ir=!!rs.ir,wc=[214,206,190];
  grid(Q,(x,z)=>[x,0,z],SX0,SX1,0,SZ1,null,{s:.2,bias:-10,col:(a,b,i,j)=>{const k=.86+.24*hash(j*7.3+Math.floor((a+1.7+hash(j)*1.1)/1.1)*3.1);return [152*k,114*k,80*k]},f:outline('rgba(40,26,14,.2)',.8)});   // tarima
  grid(Q,(x,z)=>[x,SH,z],SX0,SX1,0,SZ1,[222,218,208],{s:.7,bias:-10});
  grid(Q,(z,y)=>[SX0,y,z],0,SZ1,0,SH,wc,{s:.5,bias:-6});grid(Q,(z,y)=>[SX1,y,z],0,SZ1,0,SH,wc.map(v=>v*.96),{s:.5,bias:-6});
  grid(Q,(x,y)=>[x,y,SZ1],SX0,SX1,0,SH,wc,{s:.35,bias:-6,holes:[[WIN.x0,WIN.x1,WIN.y0,WIN.y1]]});
  // los azulejos de la cocina (detrás de la encimera)
  grid(Q,(x,y)=>[x,y,SZ1-.003],CNT2.x0,CNT2.x1,CNT2.h,1.62,[226,226,220],{s:.15,bias:-5,f:outline('rgba(70,70,64,.3)',.8)});
  // la ventana del fondo: de día luz; de noche el cristal negro con el reflejo del foco infrarrojo
  const W_=WIN,day=!ir&&(rs.sun||0)>0;Q.push({p:[[W_.x0,W_.y1,SZ1-.01],[W_.x1,W_.y1,SZ1-.01],[W_.x1,W_.y0,SZ1-.01],[W_.x0,W_.y0,SZ1-.01]],c:day?[238,242,248]:[30,32,36],e:day?1.15*rs.sun:(ir?.05:.12),bias:-4,f:(g,K)=>{
    if(ir){const p=K.P(lerp(W_.x0,W_.x1,.62),lerp(W_.y0,W_.y1,.55),SZ1-.012);if(p)glowAt(g,p[0],p[1],K.F/p[2]*.07,[255,255,255],.85)}
    // la persiana bajada un tercio
    for(let i=0;i<9;i++){const y=W_.y1-.02-i*.04,a=K.P(W_.x0,y,SZ1-.015),b=K.P(W_.x1,y,SZ1-.015);if(a&&b){g.strokeStyle=ir?'rgba(150,150,150,.9)':'rgba(186,176,156,.97)';g.lineWidth=Math.max(2,K.F/a[2]*.034);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
    const m=K.P((W_.x0+W_.x1)/2,W_.y0,SZ1-.015),n=K.P((W_.x0+W_.x1)/2,W_.y1,SZ1-.015);if(m&&n){g.strokeStyle='rgba(60,56,50,.9)';g.lineWidth=Math.max(2,K.F/m[2]*.03);g.beginPath();g.moveTo(m[0],m[1]);g.lineTo(n[0],n[1]);g.stroke()}}});
  [[W_.x0-.04,W_.x0,W_.y0-.04,W_.y1+.04],[W_.x1,W_.x1+.04,W_.y0-.04,W_.y1+.04]].forEach(([a,b,c,d])=>abox(Q,a,b,c,d,SZ1-.04,SZ1,[226,222,212]));abox(Q,W_.x0-.04,W_.x1+.04,W_.y0-.06,W_.y0,SZ1-.12,SZ1,[226,222,212]);
  // el armario (pared izquierda, cerca de la cámara)
  abox(Q,SX0,SX0+.58,0,2.06,.25,1.4,[166,138,104],{f:outline('rgba(40,28,16,.4)')});
  Q.push({p:[[SX0+.581,2.0,.82],[SX0+.581,2.0,.84],[SX0+.581,.06,.84],[SX0+.581,.06,.82]],c:[60,44,30],bias:.04});
  // la mesilla y la lámpara
  abox(Q,NS.x0,NS.x1,0,NS.h,NS.z0,NS.z1,[134,100,72],{f:outline('rgba(40,28,16,.35)')});
  Q.push({p:[[NS.x1+.001,.42,NS.z0+.04],[NS.x1+.001,.42,NS.z1-.04],[NS.x1+.001,.44,NS.z1-.04],[NS.x1+.001,.44,NS.z0+.04]],c:[70,50,34],bias:.04});
  cylItem(Q,-1.52,3.38,NS.h,NS.h+.05,.06,.05,[190,180,160]);cylItem(Q,-1.52,3.38,NS.h+.05,NS.h+.27,.01,.01,[150,140,120]);
  cylItem(Q,-1.52,3.38,NS.h+.25,NS.h+.43,.12,.075,[236,224,196],rs.lamp?{lit:()=>1.45}:{});
  // la cocina: muebles, encimera, fuegos, fregadero
  abox(Q,CNT2.x0,CNT2.x1,0,CNT2.h-.04,CNT2.z0+.03,CNT2.z1,[178,162,136],{f:outline('rgba(40,30,20,.35)')});abox(Q,CNT2.x0,CNT2.x1,CNT2.h-.04,CNT2.h,CNT2.z0,CNT2.z1,[96,92,88]);
  [.55,1.0,1.45].forEach(x=>Q.push({p:[[x,.1,CNT2.z0+.029],[x,.8,CNT2.z0+.029],[x+.006,.8,CNT2.z0+.029],[x+.006,.1,CNT2.z0+.029]],c:[40,34,28],bias:.03}));
  Q.push({p:[[.18,CNT2.h+.003,CNT2.z0+.08],[.72,CNT2.h+.003,CNT2.z0+.08],[.72,CNT2.h+.003,CNT2.z1-.08],[.18,CNT2.h+.003,CNT2.z1-.08]],c:[44,44,46],bias:.05,f:(g,K)=>{[[.32,4.0],[.58,4.2]].forEach(([x,z],i)=>ellOn(g,K,[x,CNT2.h+.005,z],[1,0,0],[0,0,1],i?.085:.07,'rgba(120,120,120,.9)'))}});
  Q.push({p:[[1.05,CNT2.h+.003,CNT2.z0+.1],[1.5,CNT2.h+.003,CNT2.z0+.1],[1.5,CNT2.h+.003,CNT2.z1-.1],[1.05,CNT2.h+.003,CNT2.z1-.1]],c:[176,180,184],bias:.05,f:outline('rgba(60,60,60,.5)',1.5)});
  cylItem(Q,1.28,4.3,CNT2.h,CNT2.h+.3,.012,.012,[190,194,198]);
  // el cuadro encima del cabecero: una foto vieja de una señora (la anterior inquilina)
  abox(Q,SX0,SX0+.025,1.3,1.68,2.36,2.64,[58,42,28]);Q.push({p:[[SX0+.026,1.66,2.62],[SX0+.026,1.66,2.38],[SX0+.026,1.32,2.38],[SX0+.026,1.32,2.62]],c:[200,190,170],bias:.03,f:(g,K,it)=>{
    const A=K.P(SX0+.027,1.655,2.615),B=K.P(SX0+.027,1.655,2.385),D=K.P(SX0+.027,1.325,2.615);if(!A||!B||!D)return;const L=it.L;
    onQuad(g,A,B,D,230,330,x=>{x.fillStyle=rgbm(ir?[150,150,150]:[176,160,130],L);x.fillRect(0,0,230,330);x.fillStyle=rgbm(ir?[110,110,110]:[132,116,92],L);x.fillRect(16,16,198,298);
      x.fillStyle=rgbm(ir?[40,40,40]:[50,40,34],L);x.beginPath();x.ellipse(115,300,84,92,0,0,7);x.fill();x.fillStyle=rgbm(ir?[200,200,200]:[214,196,170],L);x.beginPath();x.ellipse(115,150,46,58,0,0,7);x.fill();
      x.fillStyle=rgbm(ir?[230,230,230]:[226,222,214],L);x.beginPath();x.ellipse(115,112,54,36,0,Math.PI,2*Math.PI);x.fill();x.fillStyle=rgbm([40,34,30],L);[[97,150],[133,150]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,5,0,7);x.fill()});x.fillRect(102,182,26,3)})}});
  // la alfombra
  Q.push({p:[[-1.2,.004,1.32],[-.12,.004,1.32],[-.12,.004,1.96],[-1.2,.004,1.96]],c:[128,58,48],bias:-8,f:(g,K)=>{const a=K.P(-1.1,.005,1.4),b=K.P(-.22,.005,1.4),c=K.P(-.22,.005,1.88),d=K.P(-1.1,.005,1.88);if(a&&b&&c&&d){g.strokeStyle='rgba(210,180,120,.55)';g.lineWidth=2;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.lineTo(...d);g.closePath();g.stroke()}}});
  // la lámpara del techo
  cylItem(Q,.1,2.3,SH-.12,SH,.01,.01,[90,90,90]);cylItem(Q,.1,2.3,SH-.3,SH-.12,.16,.05,[230,226,214],rs.ceil?{lit:()=>1.4}:{});
}
// ---------- él, acostado: solo la cabeza en la almohada (el cuerpo va bajo el edredón) ----------
function sleeperItem(Q,rs,lit,env){const sl=rs.sleep;if(!sl)return;const c=sl.head||HEAD0,F=vN(sl.F||[0,.8,-.6]),fr=frUF([-1,.1,0],F),cfg=sl.cfg||YON;
  Q.push({p:[vA(c,[0,-.06,0]),vA(c,[.02,-.06,0]),vA(c,[0,-.04,.02])],c:[0,0,0],a:0,nocull:1,bias:.22,f:(g,K)=>{const L=Math.min(1.35,lit(c)*(rs.ir?1.7:1.05));
    // el cuello y el hombro que asoman del edredón
    const nk=vC(c,[1,0,0],.17,[0,-1,0],.06),sh=vC(c,[1,0,0],.3,[0,-1,0],.05,[0,0,1],-.16);const A=K.P(...nk),B=K.P(...sh);if(A&&B){g.strokeStyle=rgbm(cfg.skin,L*.8);g.lineCap='round';g.lineWidth=Math.max(2,K.F/A[2]*.1);g.beginPath();g.moveTo(...K.P(...c));g.lineTo(A[0],A[1]);g.stroke();g.strokeStyle=rgbm(cfg.top,L*.85);g.lineWidth=Math.max(2,K.F/A[2]*.13);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}
    faceHead(g,K,c,fr,cfg,L,Object.assign({ir:!!rs.ir,lid:0},sl.f||{}))}})}
// ---------- la silla ----------
function chairItem(Q,x,z,yaw,c){const f=[Math.sin(yaw),Math.cos(yaw)],r=[f[1],-f[0]],P=(a,b,y)=>[x+r[0]*a+f[0]*b,y,z+r[1]*a+f[1]*b];
  const bx=(a0,a1,b0,b1,y0,y1)=>{const xs=[P(a0,b0,0)[0],P(a1,b1,0)[0]],zs=[P(a0,b0,0)[2],P(a1,b1,0)[2]];abox(Q,Math.min(...xs),Math.max(...xs),y0,y1,Math.min(...zs),Math.max(...zs),c)};
  bx(-.2,.2,-.2,.2,.42,.46);[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(([a,b])=>bx(a-.015,a+.015,b-.015,b+.015,0,.42));bx(-.2,.2,-.2,-.17,.46,.9)}
// ---------- todo ----------
function studioWorld(rs,env){const Q=[];roomItems(Q,rs,env);bedItem(Q,rs,env);boilerItem(Q,rs,env);detItem(Q,rs,env);if(rs.chairC)chairItem(Q,rs.chairC[0],rs.chairC[1],rs.chairC[2],[120,96,70]);return Q}
