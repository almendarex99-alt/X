// ================== EL PISO (Valladolid, 1997): la cocina (CAM 1) y el pasillo con el armario y su altillo (CAM 2) ==================
// ---------- piezas ----------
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
// ================== LA COCINA ==================
const KX0=-1.7,KX1=1.7,KZ1=3.8,KH=2.6;
const KDOOR={z0:.7,z1:1.5,h:2.05};           // la puerta del pasillo (pared izquierda), bisagra en z1, abre hacia la cocina
const FRG={x0:-1.68,x1:-1.08,z0:1.95,z1:2.6,h:1.78,split:1.22};   // la nevera, bisagra en z1
const CNT={x0:KX0,x1:.92,z0:3.2,z1:KZ1,h:.9};
const KTAB={x0:.55,x1:1.3,z0:1.55,z1:2.3,h:.75};
const MILK0=[-1.3,.88,2.2];               // el cartón, en la balda de arriba
const CAM1={x:1.5,y:2.42,z:.25,F:880};Object.assign(CAM1,aimCam(CAM1,[-.95,.9,2.0],880));
function kitchenEnv(rs){const ir=rs.ir,L=[];const env={mode:'k'+(ir?'ir':'d'),amb:ir?.035:.3,fall:.12,lights:L,max:1.45};
  if(ir){const l=irLight(rs.cam||CAM1,1.75);l.fall=.13;L.push(l);env.max=1.2}else{L.push({x:0,y:2.5,z:1.9,i:1.05,fall:.22});L.push({x:-.5,y:1.6,z:3.6,i:.35,fall:.5});if(rs.sun!=null)L.push({x:lerp(-1.2,1.4,rs.sun),y:lerp(1.6,.3,rs.sun),z:lerp(3.5,2.6,rs.sun),i:.55,fall:1.4})}
  if(rs.fridge>0)L.push({x:-1.2,y:1.2,z:2.25,i:1.6*rs.fridge,fall:2.2});return env}
function kitchenWorld(rs,env){const Q=[],ir=rs.ir,y26=rs.y26;
  const tile=(a,b,i,j)=>y26?((i+j)%2?[196,196,194]:[206,206,204]):((i+j)%2?[150,150,146]:[196,194,186]);
  grid(Q,(x,z)=>[x,0,z],KX0,KX1,0,KZ1,null,{s:y26?.6:.3,bias:-10,col:(a,b,i,j)=>tile(a,b,i,j),f:outline('rgba(0,0,0,.18)')});            // suelo de baldosa
  grid(Q,(x,z)=>[x,KH,z],KX0,KX1,0,KZ1,[200,200,196],{s:.6,bias:-10});                                                               // techo
  const az=(a,b)=>y26?[222,222,220]:b<1.55?[214,214,208]:[190,188,180];
  grid(Q,(x,y)=>[x,y,KZ1],KX0,KX1,0,KH,null,{s:.2,col:az,holes:[[-.85,-.15,1.1,2.0]],f:(g,K,it,q)=>{if(q.p[0][1]<1.55)outline('rgba(60,60,60,.22)',.9)(g,K,it)}});  // pared del fondo con azulejos
  grid(Q,(z,y)=>[KX0,y,z],0,KZ1,0,KH,null,{s:.2,col:az,holes:[[KDOOR.z0,KDOOR.z1,0,KDOOR.h]],f:(g,K,it,q)=>{if(q.p[0][1]<1.55)outline('rgba(60,60,60,.22)',.9)(g,K,it)}});
  grid(Q,(z,y)=>[KX1,y,z],0,KZ1,0,KH,[186,184,176],{s:.5});
  // la ventana del patio
  Q.push({p:[[-.85,1.1,KZ1-.01],[-.15,1.1,KZ1-.01],[-.15,2.0,KZ1-.01],[-.85,2.0,KZ1-.01]],c:[255,255,255],e:ir?.16:1.15,bias:.05,f:(g,K)=>{g.strokeStyle='rgba(40,40,40,.9)';g.lineWidth=5;const a=K.P(-.5,1.1,KZ1-.02),b=K.P(-.5,2.0,KZ1-.02),c=K.P(-.85,1.55,KZ1-.02),d=K.P(-.15,1.55,KZ1-.02);if(a&&b&&c&&d){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.moveTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.stroke()}}});
  // el hueco de la puerta: detrás, el pasillo a oscuras
  const dk=ir?[40,40,40]:[90,88,84];Q.push({p:[[KX0-1.2,0,KDOOR.z0-.3],[KX0-1.2,0,KDOOR.z1+.3],[KX0-1.2,2.4,KDOOR.z1+.3],[KX0-1.2,2.4,KDOOR.z0-.3]],c:dk.map(v=>v*.5),e:ir?.05:.35});
  Q.push({p:[[KX0,0,KDOOR.z0],[KX0-1.2,0,KDOOR.z0],[KX0-1.2,0,KDOOR.z1],[KX0,0,KDOOR.z1]],c:dk,e:ir?.06:.4});
  abox(Q,KX0-.02,KX0+.04,KDOOR.h,KDOOR.h+.08,KDOOR.z0-.06,KDOOR.z1+.06,[120,110,96]);
  leaf(Q,[KX0+.02,KDOOR.z1],[0,-1],KDOOR.z1-KDOOR.z0,0,KDOOR.h-.01,rs.kdoor||0,1,[132,120,104],{f:outline('rgba(30,26,20,.5)')});
  // la nevera
  const F=FRG,wc=y26?[206,208,210]:[222,222,218];abox(Q,F.x0,F.x1,F.split,F.h,F.z0,F.z1,wc,{kx:.8});
  [F.z0,F.z1].forEach(z=>Q.push({p:[[F.x0,0,z],[F.x0,F.split,z],[F.x1,F.split,z],[F.x1,0,z]],c:wc.map(v=>v*.84)}));Q.push({p:[[F.x0,0,F.z0],[F.x0,F.split,F.z0],[F.x0,F.split,F.z1],[F.x0,0,F.z1]],c:wc.map(v=>v*.7)});
  const fo=rs.fridge||0;if(fo>0){const e=.3+1.15*fo,ic=[236,238,238],xi=F.x0+.04,yt=F.split-.03,za=F.z0+.03,zb=F.z1-.03;
    Q.push({p:[[xi,.06,za],[xi,.06,zb],[xi,yt,zb],[xi,yt,za]],c:ic,e,bias:-.4});[za,zb].forEach(z=>Q.push({p:[[xi,.06,z],[F.x1,.06,z],[F.x1,yt,z],[xi,yt,z]],c:ic,e:e*.8,bias:-.4}));
    Q.push({p:[[xi,yt,za],[F.x1,yt,za],[F.x1,yt,zb],[xi,yt,zb]],c:ic,e:e*.9,bias:-.4});Q.push({p:[[xi,.06,za],[F.x1,.06,za],[F.x1,.06,zb],[xi,.06,zb]],c:ic,e:e*.7,bias:-.4});
    [.42,.76].forEach(y=>Q.push({p:[[xi,y,za],[F.x1-.03,y,za],[F.x1-.03,y,zb],[xi,y,zb]],c:[190,196,198],e:e*.85,bias:-.3,f:outline('rgba(90,90,90,.7)',2)}));
    [[-1.5,.43,2.05,.09,.18],[-1.48,.43,2.45,.07,.12],[-1.52,.77,2.42,.1,.08]].forEach(([x,y,z,w,h])=>abox(Q,x-w/2,x+w/2,y,y+h,z-.05,z+.05,[200,200,196],{e:e*.75,bias:-.2}))}
  leaf(Q,[F.x1+.005,F.z1],[0,-1],F.z1-F.z0,.03,F.split-.02,(rs.fridgeA||0),1,wc.map(v=>v*.95),{bias:.04,f:outline('rgba(60,60,60,.4)')});
  leaf(Q,[F.x1+.005,F.z1],[0,-1],F.z1-F.z0,F.split+.01,F.h-.02,0,1,wc.map(v=>v*.95),{bias:.04,f:(g,K,it)=>{outline('rgba(60,60,60,.4)')(g,K,it);const a=K.P(F.x1+.01,F.split+.08,F.z0+.06),b=K.P(F.x1+.01,F.split+.3,F.z0+.06);if(a&&b){g.strokeStyle='rgba(50,50,50,.8)';g.lineWidth=4;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}});
  if(!rs.milkHeld&&fo>0)milkItem(Q,MILK0,rs.milk??.6,env,(rs.fridge||0));
  // la encimera, el fregadero, el fogón, los cuchillos
  abox(Q,CNT.x0,CNT.x1,0,CNT.h-.04,CNT.z0+.04,CNT.z1,[176,170,158],{f:outline('rgba(40,36,30,.35)')});abox(Q,CNT.x0,CNT.x1+.02,CNT.h-.04,CNT.h,CNT.z0,CNT.z1,[120,118,114]);
  [-1.2,-.5,.15,.7].forEach(x=>Q.push({p:[[x,.1,CNT.z0+.035],[x,.84,CNT.z0+.035],[x+.005,.84,CNT.z0+.035],[x+.005,.1,CNT.z0+.035]],c:[30,30,30],bias:.03}));
  Q.push({p:[[-.8,CNT.h+.002,CNT.z0+.08],[-.2,CNT.h+.002,CNT.z0+.08],[-.2,CNT.h+.002,CNT.z1-.08],[-.8,CNT.h+.002,CNT.z1-.08]],c:[70,72,74],bias:.05});
  Q.push({p:[[.22,CNT.h+.004,CNT.z0+.1],[.82,CNT.h+.004,CNT.z0+.1],[.82,CNT.h+.004,CNT.z1-.06],[.22,CNT.h+.004,CNT.z1-.06]],c:[200,200,198],bias:.05,f:(g,K)=>{[[.37,3.38],[.67,3.38],[.37,3.6],[.67,3.6]].forEach(([x,z])=>ellOn(g,K,[x,CNT.h+.006,z],[1,0,0],[0,0,1],.07,'rgba(30,30,30,.85)'))}});
  abox(Q,.0,.12,CNT.h,CNT.h+.17,3.4,3.55,[90,70,50]);if(!rs.knifeOut)[[.03,3.44],[.06,3.5],[.09,3.45]].forEach(([x,z],i)=>abox(Q,x-.012,x+.012,CNT.h+.17,CNT.h+.28-.02*i,z-.015,z+.015,[30,28,26]));
  const cab=y26?[226,226,224]:[190,184,170];abox(Q,KX0,-.9,1.5,2.2,3.45,KZ1,cab,{f:outline('rgba(40,36,30,.4)')});abox(Q,.1,.92,1.5,2.2,3.45,KZ1,cab,{f:outline('rgba(40,36,30,.4)')});
  Q.push({p:[[KX0+.012,1.22,1.62],[KX0+.012,1.22,1.72],[KX0+.012,1.36,1.72],[KX0+.012,1.36,1.62]],c:[230,226,214],bias:.05,f:outline('rgba(40,40,40,.6)')});
  // la mesa y las sillas
  const T=KTAB;abox(Q,T.x0,T.x1,T.h-.03,T.h,T.z0,T.z1,[150,140,126]);[[T.x0+.04,T.z0+.04],[T.x1-.04,T.z0+.04],[T.x0+.04,T.z1-.04],[T.x1-.04,T.z1-.04]].forEach(([x,z])=>abox(Q,x-.02,x+.02,0,T.h-.03,z-.02,z+.02,[90,84,76]));
  chairItem(Q,.92,2.62,Math.PI,[110,100,88]);chairItem(Q,.25,1.92,Math.PI/2,[110,100,88]);
  // la lámpara del techo (un tubo) y el reloj de la pared
  abox(Q,-.6,.6,KH-.08,KH-.01,1.84,1.96,[230,230,226],{e:ir?.4:1.4});if(rs.chair)chairItem(Q,rs.chair[0],rs.chair[1],rs.chair[2],[110,100,88]);
  clockItem(Q,[KX0+.01,2.0,3.05],[1,0,0],rs.clock||0);
  return Q}
function chairItem(Q,x,z,yaw,c){const f=[Math.sin(yaw),Math.cos(yaw)],r=[f[1],-f[0]],P=(a,b,y)=>[x+r[0]*a+f[0]*b,y,z+r[1]*a+f[1]*b];
  const bx=(a0,a1,b0,b1,y0,y1)=>{const xs=[P(a0,b0,0)[0],P(a1,b1,0)[0]],zs=[P(a0,b0,0)[2],P(a1,b1,0)[2]];abox(Q,Math.min(...xs),Math.max(...xs),y0,y1,Math.min(...zs),Math.max(...zs),c)};
  bx(-.2,.2,-.2,.2,.42,.46);[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(([a,b])=>bx(a-.015,a+.015,b-.015,b+.015,0,.42));bx(-.2,.2,-.2,-.17,.46,.9)}
function milkItem(Q,p,lvl,env,e){const [x,y,z]=p;abox(Q,x-.035,x+.035,y-.12,y+.1,z-.035,z+.035,[236,236,232],{bias:-.1,e:e?.35+1.1*e:undefined,f:(g,K,it)=>{const a=K.P(x+.036,y-.05,z-.035),b=K.P(x+.036,y-.05,z+.035);if(a&&b){g.strokeStyle='rgba(30,30,30,.8)';g.lineWidth=2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}})}
function clockItem(Q,c,n,sec){Q.push({p:[vC(c,[0,1,0],.13,[0,0,1],.13),vC(c,[0,1,0],.13,[0,0,1],-.13),vC(c,[0,1,0],-.13,[0,0,1],-.13)],c:[0,0,0],a:0,bias:.08,f:(g,K,it)=>{const L=it.L;
  ellOn(g,K,c,[0,1,0],[0,0,1],.13,rgbm([230,228,220],L));const ang=a=>[Math.sin(a),Math.cos(a)];const hand=(a,len,w)=>{const [s,co]=ang(a),p=K.P(...vC(c,[0,0,-1],s*len,[0,1,0],co*len)),o=K.P(...c);if(p&&o){g.strokeStyle='rgba(20,20,20,.9)';g.lineWidth=w;g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(p[0],p[1]);g.stroke()}};
  const h=(sec/3600)%12,m=(sec/60)%60;hand(h/12*Math.PI*2,.065,4);hand(m/60*Math.PI*2,.1,2.5)}})}
// ================== EL PASILLO ==================
const HX0=-.65,HX1=.65,HZ1=7.2,HH=2.6;
const WARD={z0:1.7,z1:2.9,zm:2.3,h:2.02,a0:2.08,a1:2.56,dep:.6};     // el armario empotrado (pared izquierda) y su altillo
const BDOOR={z0:3.5,z1:4.3,h:2.03},KDOORH={z0:4.6,z1:5.4,h:2.03},WCDOOR={z0:5.6,z1:6.3,h:2.03},FDOOR={x0:-.45,x1:.45,h:2.05};
const CAM2={x:.42,y:2.45,z:.15,F:900};Object.assign(CAM2,aimCam(CAM2,[-.1,1.05,4.0],900));
const CAM26={x:.4,y:2.42,z:.2,F:900};Object.assign(CAM26,aimCam(CAM26,[-.12,1.1,4.0],900));
const KNOB=[[HX0+.035,1.0,WARD.zm-.07],[HX0+.035,1.0,WARD.zm+.07]];
function hallEnv(rs){const ir=rs.ir,L=[];const env={mode:'h'+(ir?'ir':'d')+(rs.y26?'26':''),amb:ir?.03:.26,fall:.12,lights:L,max:1.45};
  if(ir){const cam=rs.cam||(rs.y26?CAM26:CAM2),l=irLight(cam,2.0);l.fall=.1;L.push(l);env.max=1.2}else{L.push({x:0,y:2.45,z:2.2,i:.95,fall:.3});L.push({x:0,y:2.45,z:5.2,i:.8,fall:.3});L.push({x:-.9,y:1.4,z:5.0,i:.45,fall:.4})}
  if(rs.torch)L.push({x:-.85,y:2.3,z:2.6,i:1.6*rs.torch,fall:3});return env}
function hallWorld(rs,env){const Q=[],ir=rs.ir,y26=rs.y26;
  const wallC=y26?[214,214,212]:[196,190,176],floorC=y26?[168,160,150]:[176,172,164];
  grid(Q,(x,z)=>[x,0,z],HX0,HX1,0,HZ1,null,{s:y26?.6:.4,bias:-10,col:(a,b,i,j)=>y26?floorC.map(v=>v*(.92+.1*hash(j*1.3))):floorC.map(v=>v*(.9+.14*hash(i*7.1+j*3.3))),f:y26?null:outline('rgba(40,36,30,.2)')});
  grid(Q,(x,z)=>[x,HH,z],HX0,HX1,0,HZ1,[200,198,192],{s:.8,bias:-10});
  const LH=[[WARD.z0,WARD.z1,0,WARD.a1],[KDOORH.z0,KDOORH.z1,0,KDOORH.h]],RH=[[BDOOR.z0,BDOOR.z1,0,BDOOR.h],[WCDOOR.z0,WCDOOR.z1,0,WCDOOR.h]];
  grid(Q,(z,y)=>[HX0,y,z],0,HZ1,0,HH,wallC,{s:.45,holes:LH});grid(Q,(z,y)=>[HX1,y,z],0,HZ1,0,HH,wallC.map(v=>v*.96),{s:.45,holes:RH});
  grid(Q,(x,y)=>[x,y,HZ1],HX0,HX1,0,HH,wallC.map(v=>v*.9),{s:.45,holes:[[FDOOR.x0,FDOOR.x1,0,FDOOR.h]]});
  if(!y26){[[HX0+.005,1],[HX1-.005,-1]].forEach(([x])=>Q.push({p:[[x,.0,0],[x,.0,HZ1],[x,.1,HZ1],[x,.1,0]],c:[110,96,80],bias:.02}))}
  // la puerta de la calle
  Q.push({p:[[FDOOR.x0,0,HZ1-.01],[FDOOR.x1,0,HZ1-.01],[FDOOR.x1,FDOOR.h,HZ1-.01],[FDOOR.x0,FDOOR.h,HZ1-.01]],c:y26?[226,226,224]:[120,100,80],bias:.03,f:outline('rgba(20,16,12,.6)',2)});
  // las puertas: la habitación (enfrente del armario), la cocina (abierta) y el baño
  doorHole(Q,HX1,1,BDOOR,rs.bdoor??.08,y26,ir);doorHole(Q,HX0,-1,KDOORH,1.45,y26,ir,rs.kitchenLit);doorHole(Q,HX1,1,WCDOOR,0,y26,ir);
  // el armario empotrado y su altillo
  wardrobe(Q,rs,env);
  // un cuadro y las lámparas del techo
  if(!y26)Q.push({p:[[HX1-.01,1.3,2.2],[HX1-.01,1.3,2.75],[HX1-.01,1.75,2.75],[HX1-.01,1.75,2.2]],c:[90,84,74],bias:.03,f:outline('rgba(220,210,190,.5)',3)});
  [2.2,5.2].forEach(z=>abox(Q,-.12,.12,HH-.14,HH-.02,z-.12,z+.12,[236,236,230],{e:ir?.3:(rs.lightsOff?.5:1.3)}));if(rs.chair)chairItem(Q,rs.chair[0],rs.chair[1],rs.chair[2],[110,100,88]);
  return Q}
function doorHole(Q,x,side,D,a,y26,ir,litIn){const dk=ir?[22,22,22]:(litIn?[150,148,140]:[64,62,58]);const xb=x+side*1.4;
  Q.push({p:[[xb,0,D.z0-.2],[xb,0,D.z1+.2],[xb,D.h+.2,D.z1+.2],[xb,D.h+.2,D.z0-.2]],c:dk,e:ir?.12:(litIn?.8:.4)});Q.push({p:[[x,0,D.z0],[xb,0,D.z0],[xb,0,D.z1],[x,0,D.z1]],c:dk.map(v=>v*1.2),e:ir?.12:(litIn?.8:.4)});
  abox(Q,Math.min(x,x+side*.05),Math.max(x,x+side*.05),D.h,D.h+.07,D.z0-.06,D.z1+.06,y26?[230,230,228]:[120,104,86]);
  const c=y26?[228,228,226]:[132,114,94];leaf(Q,[x+side*.02,D.z1],[0,-1],D.z1-D.z0,0,D.h-.01,a,side,c,{f:(g,K,it)=>{outline('rgba(30,24,18,.5)',2)(g,K,it)}})}
function wardrobe(Q,rs,env){const W_=WARD,x=HX0,y26=rs.y26,c=y26?[232,232,230]:[150,128,100],xi=x-W_.dep;
  // el hueco del altillo (por dentro): lo que hay guardado
  const ao=rs.altA||0,aL=rs.altL||0;
  if(ao>0||aL>0){const dk=env.mode.includes('ir')?[34,34,34]:[70,66,60],ie=env.mode.includes('ir')?.09:undefined;
    Q.push({p:[[xi,W_.a0,W_.z0],[xi,W_.a0,W_.z1],[xi,W_.a1,W_.z1],[xi,W_.a1,W_.z0]],c:dk.map(v=>v*.7),e:ie,bias:-.6});Q.push({p:[[xi,W_.a0,W_.z0],[x,W_.a0,W_.z0],[x,W_.a0,W_.z1],[xi,W_.a0,W_.z1]],c:dk,e:ie,bias:-.6});
    Q.push({p:[[xi,W_.a1,W_.z0],[x,W_.a1,W_.z0],[x,W_.a1,W_.z1],[xi,W_.a1,W_.z1]],c:dk.map(v=>v*.6),e:ie,bias:-.6});[W_.z0,W_.z1].forEach(z=>Q.push({p:[[xi,W_.a0,z],[x,W_.a0,z],[x,W_.a1,z],[xi,W_.a1,z]],c:dk.map(v=>v*.8),e:ie,bias:-.6}));
    if(rs.altStuff){const ay=W_.a0+.005;for(let i=0;i<5;i++){const z0=W_.z0+.1+i*.2,h=.05+.05*hash(i*3.7);Q.push({p:[[xi+.06,ay,z0],[x-.08,ay+h*.6,z0],[x-.08,ay+h,z0+.2],[xi+.06,ay+h*.8,z0+.2]],c:[128,124,118].map(v=>v*(.85+.25*hash(i))),bias:-.3})}
      abox(Q,xi+.08,xi+.36,ay,ay+.1,W_.z1-.36,W_.z1-.06,[176,170,160],{bias:-.25});
      [[x-.14,W_.zm+.12],[x-.24,W_.zm+.2],[x-.13,W_.zm+.27]].forEach(([bx,bz],i)=>cylItem(Q,bx,bz,ay,ay+.2+.03*i,.035,.03,[214,208,180],{bias:-.2}));
      abox(Q,x-.2,x-.06,ay+.04,ay+.06,W_.z0+.18,W_.z0+.21,[30,28,26],{bias:-.2})}
    if(rs.eyes2>0)Q.push({p:[[xi+.2,W_.a0+.1,W_.zm+.25],[xi+.2,W_.a0+.1,W_.zm+.3],[xi+.2,W_.a0+.14,W_.zm+.3]],c:[0,0,0],a:0,bias:.5,f:(g,K)=>{[-.022,.022].forEach(d=>{const p=K.P(xi+.5,W_.a0+.17,W_.z1-.11+d*1.6);if(p){const sc=K.F/p[2];glowAt(g,p[0],p[1],sc*.03,[255,255,255],.9*rs.eyes2);g.fillStyle=`rgba(255,255,255,${rs.eyes2})`;g.beginPath();g.arc(p[0],p[1],Math.max(2,sc*.007),0,7);g.fill()}})}})}
  // el frente: marco, las puertas de abajo, el larguero y las dos puertecitas del altillo
  abox(Q,x-.02,x+.03,W_.h,W_.a0,W_.z0-.04,W_.z1+.04,c.map(v=>v*.9));abox(Q,x-.02,x+.03,W_.a1,HH,W_.z0-.04,W_.z1+.04,c.map(v=>v*.9));
  abox(Q,x-.02,x+.03,0,HH,W_.z0-.06,W_.z0,c.map(v=>v*.85));abox(Q,x-.02,x+.03,0,HH,W_.z1,W_.z1+.06,c.map(v=>v*.85));
  const dl=rs.wardL||0;leaf(Q,[x+.03,W_.z0],[0,1],W_.zm-W_.z0,.02,W_.h-.01,dl,-1,c,{f:outline('rgba(20,16,12,.45)')});leaf(Q,[x+.03,W_.z1],[0,-1],W_.z1-W_.zm,.02,W_.h-.01,0,-1,c,{f:outline('rgba(20,16,12,.45)')});
  KNOB.forEach(k=>Q.push({p:[vC(k,[0,1,0],.02),vC(k,[0,0,1],.02),vC(k,[0,1,0],-.02)],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>ellOn(g,K,vC(k,[1,0,0],.02),[0,1,0],[0,0,1],.022,rgbm(y26?[180,180,180]:[200,190,150],it.L))}));
  // las puertecitas del altillo: la de la izquierda (bisagra en z0) y la de la derecha (bisagra en z1: es la que se abre)
  const nails=rs.nails||0,bulge=rs.bulge||0;
  leaf(Q,[x+.03,W_.z0],[0,1],W_.zm-W_.z0,W_.a0+.005,W_.a1-.005,aL,-1,c.map(v=>v*.97),{bias:.01,f:outline('rgba(20,16,12,.45)')});
  const R=leaf(Q,[x+.03,W_.z1],[0,-1],W_.z1-W_.zm,W_.a0+.005,W_.a1-.005,Math.max(ao,bulge),1,c.map(v=>v*.97),{bias:.01,f:(g,K,it)=>{outline('rgba(20,16,12,.45)')(g,K,it);
    if(y26&&rs.lock!==0){const p=K.P(x+.04,W_.a0+.18-.02*Math.abs(rs.lockSw||0),W_.zm+.03+.025*(rs.lockSw||0));if(p){g.fillStyle=rgbm([60,60,60],it.L);g.fillRect(p[0]-5,p[1]-4,10,16);g.strokeStyle=rgbm([90,90,90],it.L);g.lineWidth=2.5;g.beginPath();g.arc(p[0],p[1]-6+(rs.lock<0?-5:0),5,Math.PI,0);g.stroke()}}
    if(rs.finger>0){const fe=K.P(x+.04+.06*rs.finger,W_.a0+.24,W_.zm+.04),fb=K.P(x-.02,W_.a0+.24,W_.zm+.03);if(fe&&fb){g.strokeStyle=rgbm([230,226,220],Math.max(.5,it.L*1.3));g.lineCap='round';g.lineWidth=Math.max(2,K.F/fe[2]*.018);g.beginPath();g.moveTo(fb[0],fb[1]);g.lineTo(fe[0],fe[1]);g.stroke()}}}});
  // los clavos (cuatro, en el canto que abre); saltan con el último empujón
  if(nails>0)[[W_.a0+.06],[W_.a0+.18],[W_.a0+.3],[W_.a0+.42]].forEach(([y],i)=>{if(i>=nails)return;const k=clamp((rs.nailPop||0)-i*.04);const p=k>0?[x+.035+.32*k+.05*i*k,Math.max(.012,y-(y-.012)*k*k),W_.zm+.02+(.09*i-.13)*k]:[x+.035,y,W_.zm+.02];
    Q.push({p:[p,vA(p,[0,.01,0]),vA(p,[0,0,.01])],c:[0,0,0],a:0,bias:.2,f:(g,K,it)=>{const q=K.P(...p);if(q){g.fillStyle=rgbm([235,235,235],it.L*1.4);g.beginPath();g.arc(q[0],q[1],2.4,0,7);g.fill()}}})});
  return R}
