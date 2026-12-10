// ================== LA SALA DE AUTOPSIAS (cámara de seguridad en la esquina del techo) ==================
// Sala de 4,8 × 5,2 m, techo a 3 m. La mesa de acero en el centro (la cabeza hacia -x, los pies hacia +x, con la pila al pie);
// la lámpara redonda encima; detrás de la mesa, la camilla (donde dejan la bolsa) y, al fondo, las neveras de cuerpos y el reloj.
// La puerta de dos hojas en la pared izquierda (al fondo). La cámara, arriba en la esquina de delante a la derecha.
const RX0=-2.4,RX1=2.4,RZ1=5.2,MRH=3.0;
const TB={x0:-1.15,x1:1.1,z0:2.3,z1:3.0,y:.9},ZC=2.65,TY=TB.y+.012;   // TY: la superficie de la mesa (dentro del reborde)
const SINK={x0:1.1,x1:1.5,z0:2.42,z1:2.88,y:.93};
const LMP={x:-.3,y:2.3,z:2.65};
const GUR={x0:-1.0,x1:1.0,z0:3.78,z1:4.32,y:.82,zc:4.05};
const TRAY={x0:.12,x1:.6,z0:3.28,z1:3.6,y:1.04};
const DOORL={z0:3.5,z1:4.7,h:2.15};
const SCALE={x:1.32,y:1.62,z:2.65};
const CAMB={x:2.1,y:2.86,z:.5};
const CAM0=aimCam(CAMB,[-.3,.92,2.75],900);
const CAMP=[CAMB.x,CAMB.y,CAMB.z];
// ---------- la luz ----------
// m04a: solo los fluorescentes (2004); m04b: con la lámpara de la mesa; m26a/m26b: los LED de 2026
function morgEnv(mode){const e26=mode.startsWith('m26'),env={lights:[],amb:e26?.2:.15,fall:.2,tint:e26?[.97,1.0,1.04]:[.96,1.02,.95],max:1.5,mode};
  [[-1.2,2.95,1.5],[1.2,2.95,1.5],[-1.2,2.95,3.9],[1.2,2.95,3.9]].forEach(([x,y,z])=>env.lights.push({x,y,z,i:e26?.46:.4,fall:.22}));
  if(mode.endsWith('b'))env.lights.push({x:LMP.x,y:LMP.y-.1,z:LMP.z,i:e26?.9:.82,fall:1.3});return env}
// ---------- texturas ----------
// azulejo blanco de 15 × 15 hasta 2 m; encima, pintura verde pálida; un rodapié de terrazo
function morgTile(x,w,h,seed,o={}){const Y=v=>(MRH-v)*WPX,ts=.15*WPX,top=2.0;x.fillStyle='rgb(196,210,200)';x.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*Y(top),r=30+hash(seed+i*2.2)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(110,120,100,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const y0=Y(top);for(let j=0;y0+j*ts<h;j++)for(let i=0;i*ts<w;i++){const v=hash(seed+i*3.1+j*7.7);x.fillStyle=`rgb(${226+v*10|0},${230+v*9|0},${226+v*8|0})`;x.fillRect(i*ts+1,y0+j*ts+1,ts-2,ts-2);
    if(hash(seed+i*1.9+j*5.3)>.985){x.fillStyle='rgba(120,110,90,.25)';x.fillRect(i*ts+2,y0+j*ts+2,ts-4,ts-4)}}
  x.fillStyle='rgba(120,128,120,.6)';for(let j=0;y0+j*ts<=h;j++)x.fillRect(0,y0+j*ts-1,w,2);for(let i=0;i*ts<=w;i++)x.fillRect(i*ts-1,y0,2,h-y0);
  x.fillStyle='rgb(180,186,180)';x.fillRect(0,y0-5,w,6);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,y0+1,w,2);
  x.fillStyle='rgb(96,100,96)';x.fillRect(0,Y(.12),w,h-Y(.12));x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<w;i+=7)x.fillRect(i,Y(.12),2,2);
  // la mugre de abajo (agua con lejía)
  const gr=x.createLinearGradient(0,Y(.5),0,Y(.12));gr.addColorStop(0,'rgba(80,90,70,0)');gr.addColorStop(1,'rgba(80,90,70,.18)');x.fillStyle=gr;x.fillRect(0,Y(.5),w,Y(.12)-Y(.5))}
function mBackAlb(){return wallAlbedo('m19back',RX1-RX0,MRH,(x,w,h)=>{morgTile(x,w,h,11);const X=v=>(v-RX0)*WPX,Y=v=>(MRH-v)*WPX;
  // el reloj de pared (las agujas se dibujan aparte) y un cartel de normas
  x.fillStyle='rgb(236,236,230)';x.fillRect(X(-1.7),Y(1.85),.42*WPX,.56*WPX);x.fillStyle='rgb(160,40,36)';x.fillRect(X(-1.7)+4,Y(1.85)+4,.42*WPX-8,.07*WPX);
  x.fillStyle='rgba(30,30,30,.55)';for(let i=0;i<9;i++)x.fillRect(X(-1.7)+8,Y(1.85)+.1*WPX+i*8,(.42*WPX-16)*(.5+.5*hash(i*3.3)),3);
  // el interruptor y el enchufe
  x.fillStyle='rgb(230,230,226)';x.fillRect(X(-.4),Y(1.3),.09*WPX,.09*WPX);x.fillRect(X(-.25),Y(1.3),.09*WPX,.09*WPX)})}
function mLeftAlb(){return wallAlbedo('m19left',RZ1,MRH,(x,w,h)=>{morgTile(x,w,h,17);const X=z=>z*WPX,Y=v=>(MRH-v)*WPX;
  // el marco de la puerta de dos hojas (las hojas se dibujan aparte)
  x.fillStyle='rgb(150,156,150)';x.fillRect(X(DOORL.z0)-8,Y(DOORL.h)-8,X(DOORL.z1)-X(DOORL.z0)+16,Y(0)-Y(DOORL.h)+8);x.clearRect(X(DOORL.z0),Y(DOORL.h),X(DOORL.z1)-X(DOORL.z0),Y(0)-Y(DOORL.h));
  // la manguera enrollada en su soporte
  x.strokeStyle='rgb(60,90,70)';x.lineWidth=7;for(let i=0;i<4;i++){x.beginPath();x.arc(X(1.6),Y(1.3),26+i*7,0,7);x.stroke()}x.fillStyle='rgb(150,150,146)';x.fillRect(X(1.6)-10,Y(1.3)-10,20,20)})}
function mRightAlb(){return wallAlbedo('m19right',RZ1,MRH,(x,w,h)=>{morgTile(x,w,h,23);const X=z=>(RZ1-z)*WPX,Y=v=>(MRH-v)*WPX;
  // el dispensador de papel y el de guantes
  x.fillStyle='rgb(220,222,218)';x.fillRect(X(2.6),Y(1.5),.3*WPX,.35*WPX);x.fillStyle='rgb(90,130,180)';x.fillRect(X(2.0),Y(1.45),.26*WPX,.14*WPX);x.fillStyle='rgb(240,240,236)';x.fillRect(X(2.0)+6,Y(1.45)+4,.26*WPX-12,8)})}
function mCeilAlb(){return wallAlbedo('m19ceil',RX1-RX0,RZ1,(x,w,h)=>{x.fillStyle='rgb(214,216,210)';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,120,116,.5)';x.lineWidth=2;for(let i=0;i*.6*WPX<w;i++){x.beginPath();x.moveTo(i*.6*WPX,0);x.lineTo(i*.6*WPX,h);x.stroke()}for(let j=0;j*.6*WPX<h;j++){x.beginPath();x.moveTo(0,j*.6*WPX);x.lineTo(w,j*.6*WPX);x.stroke()}})}
const MFPX=90;
function mFloorAlb(){return txc('m19floor',Math.round((RX1-RX0)*MFPX),Math.round(RZ1*MFPX),(x,w,h)=>{x.fillStyle='rgb(118,126,118)';x.fillRect(0,0,w,h);const ts=.3*MFPX;
  for(let j=0;j*ts<h;j++)for(let i=0;i*ts<w;i++){const v=hash(i*7.3+j*13.1);x.fillStyle=`rgb(${112+v*16|0},${122+v*14|0},${114+v*12|0})`;x.fillRect(i*ts+1,j*ts+1,ts-2,ts-2);
    for(let k=0;k<22;k++){const c=hash(k+v)>.5;x.fillStyle=c?'rgba(70,74,70,.35)':'rgba(190,196,186,.3)';const r=1+hash(k*3+v)*3;x.fillRect(i*ts+hash(k*1.7+v)*ts,j*ts+hash(k*2.9+v)*ts,r,r)}}
  const X=v=>(v-RX0)*MFPX,Z=v=>(RZ1-v)*MFPX;
  // la sombra de la mesa y de la camilla, y el sumidero (rejilla) delante de la mesa
  const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*MFPX,(z1-z0)*MFPX);x.restore()};
  sh(TB.x0+.1,TB.z0+.05,TB.x1-.1,TB.z1-.05,.35,14);sh(GUR.x0,GUR.z0,GUR.x1,GUR.z1,.3,12);sh(-2.4,4.95,2.4,5.2,.25,8);
  const dx=X(.55),dz=Z(1.85);x.fillStyle='rgb(70,72,70)';x.beginPath();x.arc(dx,dz,.11*MFPX,0,7);x.fill();x.strokeStyle='rgb(150,150,146)';x.lineWidth=3;x.stroke();x.fillStyle='rgb(30,30,30)';for(let i=-3;i<=3;i++)x.fillRect(dx-.08*MFPX,dz+i*3.5-1,.16*MFPX,2);
  // las marcas de agua seca hacia el sumidero
  for(let i=0;i<8;i++){const gr=x.createRadialGradient(dx+(hash(i)-.5)*80,dz+(hash(i*2)-.5)*80,0,dx,dz,60+hash(i*3)*40);gr.addColorStop(0,'rgba(60,70,60,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(dx-120,dz-120,240,240)}})}
const DRAIN=[.55,0,1.85];
function boxQ(Q,x0,x1,y0,y1,z0,z1,c,o={}){cube(Q,S0E,x0,x1,y0,y1,z0,z1,c,o)}
// acero inoxidable cepillado
const STEEL=txc('m19steel',400,140,(x,w,h)=>{x.fillStyle='rgb(176,180,182)';x.fillRect(0,0,w,h);for(let i=0;i<600;i++){x.fillStyle=`rgba(${hash(i)>.5?255:60},${hash(i)>.5?255:64},${hash(i)>.5?255:66},${.03+.05*hash(i*3.3)})`;x.fillRect(0,hash(i*1.7)*h,w,1)}
  const gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(.7,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.1)');x.fillStyle=gr;x.fillRect(0,0,w,h)});
// ---------- una malla paramétrica (cuerpo, sábana, bolsa): caras de espaldas fuera, cada cara con su luz ----------
// S(a,t) → punto; col(a,t,p,n,L) → [r,g,b] (o null); o: {spec, ldir, amb, flip}
function meshDraw(g,K,S,A0,A1,nA,T0,T1,nT,col,lit,o={}){const camP=[K.c.x,K.c.y,K.c.z],Gp=[],Gs=[];
  for(let i=0;i<=nA;i++){const rp=[],rs=[];for(let j=0;j<=nT;j++){const p=S(lerp(A0,A1,i/nA),lerp(T0,T1,j/nT));rp.push(p);rs.push(K.P(...p))}Gp.push(rp);Gs.push(rs)}
  const ld=o.ldir||[0,1,0];
  for(let i=0;i<nA;i++)for(let j=0;j<nT;j++){const a=Gs[i][j],b=Gs[i+1][j],c=Gs[i+1][j+1],d=Gs[i][j+1];if(!a||!b||!c||!d)continue;
    const P00=Gp[i][j],P10=Gp[i+1][j],P11=Gp[i+1][j+1],P01=Gp[i][j+1];const dA=vS(vA(P10,P11),vA(P00,P01)),dT=vS(vA(P01,P11),vA(P00,P10));let n=vN(vX(dA,dT));if(o.flip)n=vK(n,-1);
    const ce=vK(vA(vA(P00,P10),vA(P01,P11)),.25);const v=vN(vS(camP,ce));if(vD(n,v)<=0)continue;
    const L=lit(ce),dif=(o.amb??.58)+(1-(o.amb??.58))*Math.max(0,vD(n,ld));let cc=col(lerp(A0,A1,(i+.5)/nA),lerp(T0,T1,(j+.5)/nT),ce,n,L);if(!cc)continue;
    let r=cc[0]*L*dif,gg=cc[1]*L*dif,bb=cc[2]*L*dif;if(o.spec){const h=vN(vA(ld,v)),s=Math.pow(Math.max(0,vD(n,h)),o.specP||24)*o.spec*L*255;r+=s;gg+=s;bb+=s}
    const cs=`rgb(${clamp(r,0,255)|0},${clamp(gg,0,255)|0},${clamp(bb,0,255)|0})`;g.fillStyle=cs;g.strokeStyle=cs;g.lineWidth=.9;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke()}}
const sp=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
const itp=(list,t)=>{if(t<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(t<=b){const k=(t-a)/(b-a),s=k*k*(3-2*k);return lerp(va,vb,s)}}return list[list.length-1][1]};
// ---------- la mesa, la pila, la lámpara, la báscula, la bandeja, las neveras, la puerta, la camilla y el reloj ----------
function steelTop(g,K,env,x0,x1,z0,z1,y,dw,dh){texQuad(g,K,[[x0,y,z1],[x1,y,z1],[x0,y,z0],[x1,y,z0]],dw,dh,x=>{x.drawImage(STEEL,0,0,dw,dh);const nx=16,nz=6;
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const wx=lerp(x0,x1,(i+.5)/nx),wz=lerp(z1,z0,(j+.5)/nz),L=lightAt(env,wx,y,wz);const k=L*.95;
    x.fillStyle=k<1?`rgba(0,0,0,${clamp(1-k,0,.85)})`:`rgba(255,255,255,${clamp((k-1)*.35,0,.3)})`;x.fillRect(i*dw/nx,j*dh/nz,dw/nx+1,dh/nz+1)}
  // el reflejo de la lámpara en el acero
  if(env.mode.endsWith('b')){const px=(LMP.x-x0)/(x1-x0)*dw,pz=(z1-LMP.z)/(z1-z0)*dh,gr=x.createRadialGradient(px,pz,0,px,pz,dw*.25);gr.addColorStop(0,'rgba(255,255,250,.35)');gr.addColorStop(1,'rgba(255,255,250,0)');x.fillStyle=gr;x.fillRect(0,0,dw,dh)}},false)}
function tableItems(Q,QB,rs,env,lit){const {x0,x1,z0,z1,y}=TB,st=[150,156,158];
  // el pie y la base
  cylItem(QB,0,ZC,.06,y-.05,.12,.1,st,{lit,bias:-.5});boxQ(QB,-.38,.38,0,.06,ZC-.28,ZC+.28,[120,124,126],{bias:-.6});
  // el tablero: los cantos, la superficie de acero y el reborde
  boxQ(Q,x0,x1,y-.05,y,z0,z1,st,{bias:-.35});
  Q.push({p:[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],c:[0,0,0],a:0,bias:-.3,nocull:1,f:(g,K)=>{steelTop(g,K,env,x0,x1,z0,z1,y+.001,600,190);
    // el desagüe del pie (y la canaleta del borde de delante)
    const d=K.P(TB.x1-.1,TY,ZC);if(d){const s=K.F/d[2];g.fillStyle='rgb(20,20,22)';g.beginPath();g.ellipse(d[0],d[1],s*.035,s*.022,0,0,7);g.fill();g.strokeStyle='rgba(220,220,220,.5)';g.lineWidth=Math.max(1,s*.004);g.stroke()}
    const a=K.P(x0+.04,y+.002,z0+.035),b=K.P(x1-.04,y+.002,z0+.035);if(a&&b){g.strokeStyle='rgba(60,64,66,.5)';g.lineWidth=Math.max(1,K.F*.012/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}});
  [[x0,x1,z0,z0+.022],[x0,x1,z1-.022,z1],[x0,x0+.022,z0,z1],[x1-.022,x1,z0,z1]].forEach(([a,b,c,d])=>boxQ(Q,a,b,y,y+.035,c,d,[186,190,192],{bias:-.28}));
  // la pila del pie, con su grifo de cuello de cisne
  const S=SINK;boxQ(Q,S.x0,S.x1,S.y-.28,S.y,S.z0,S.z1,st,{bias:-.32});
  Q.push({p:[[S.x0,S.y,S.z0],[S.x1,S.y,S.z0],[S.x1,S.y,S.z1]],c:[0,0,0],a:0,bias:-.29,nocull:1,f:(g,K)=>{const P=[[S.x0+.025,S.z0+.025],[S.x1-.025,S.z0+.025],[S.x1-.025,S.z1-.025],[S.x0+.025,S.z1-.025]].map(([x,z])=>K.P(x,S.y+.001,z));if(P.some(p=>!p))return;
    g.fillStyle=rgbm([70,74,76],lit([S.x0,S.y,ZC]));g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const k=rs.sinkB||0;if(k>0){g.save();g.clip();const c=K.P((S.x0+S.x1)/2,S.y-.2,ZC);if(c){g.fillStyle=`rgba(${110*lit(c)|0},6,8,.95)`;g.beginPath();g.ellipse(c[0],c[1],K.F*.14*k/c[2],K.F*.09*k/c[2],0,0,7);g.fill()}g.restore()}}});
  lineItem(Q,[[S.x1-.04,S.y,ZC+.12],[S.x1-.04,S.y+.3,ZC+.12],[S.x1-.12,S.y+.36,ZC+.12],[S.x1-.2,S.y+.28,ZC+.12]],[200,204,206],.018,{bias:-.2});
  // el taco de goma para la cabeza
  if(rs.body)boxQ(Q,TB.x0+.16,TB.x0+.32,TY,TY+.065,ZC-.075,ZC+.075,[64,66,70],{bias:-.25})}
function lampItems(Q,rs,env,lit){const on=env.mode.endsWith('b'),{x,y,z}=LMP;
  lineItem(Q,[[x+.6,MRH,z+.1],[x+.6,MRH-.25,z+.1],[x+.15,y+.25,z],[x,y+.12,z]],[170,174,176],.035,{bias:.4});
  Q.push({p:[[x-.3,y,z],[x+.3,y,z],[x,y+.15,z]],c:[0,0,0],a:0,bias:.5,f:(g,K)=>{const rim=[],top=[];for(let i=0;i<28;i++){const a=i/28*Math.PI*2;const p=K.P(x+Math.cos(a)*.3,y,z+Math.sin(a)*.3),q=K.P(x+Math.cos(a)*.18,y+.13,z+Math.sin(a)*.18);if(!p||!q)return;rim.push(p);top.push(q)}
    const all=rim.concat(top);const hull=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of pts.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))};
    const H=hull(all),L=lit([x,y+.2,z]);g.fillStyle=rgbm([200,204,206],L*.9);g.beginPath();H.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    // por debajo (si la cámara la ve desde abajo no; desde arriba se ve la cúpula): el canto
    g.strokeStyle=rgbm([120,124,126],L);g.lineWidth=Math.max(1,K.F*.012/rim[0][2]);g.beginPath();rim.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
    if(on){const c=K.P(x,y-.02,z);if(c)glowAt(g,c[0],c[1],K.F*.5/c[2],[255,250,230],.35)}}})}
function scaleItems(Q,rs,lit){const {x,y,z}=SCALE;lineItem(Q,[[x,MRH,z],[x,y+.12,z]],[150,150,150],.008,{bias:.2});
  Q.push({p:[[x-.1,y,z],[x+.1,y,z],[x,y+.1,z]],c:[0,0,0],a:0,bias:.25,f:(g,K)=>{const c=K.P(x,y,z);if(!c)return;const s=K.F/c[2],L=lit([x,y,z]);
    g.fillStyle=rgbm([200,200,196],L);g.beginPath();g.arc(c[0],c[1],s*.11,0,7);g.fill();g.fillStyle=rgbm([246,246,240],L);g.beginPath();g.arc(c[0],c[1],s*.092,0,7);g.fill();
    g.strokeStyle=rgbm([40,40,40],L);g.lineWidth=Math.max(.6,s*.003);for(let i=0;i<20;i++){const a=i/20*Math.PI*2;g.beginPath();g.moveTo(c[0]+Math.cos(a)*s*.08,c[1]+Math.sin(a)*s*.08);g.lineTo(c[0]+Math.cos(a)*s*.09,c[1]+Math.sin(a)*s*.09);g.stroke()}
    g.strokeStyle='rgb(190,30,30)';g.lineWidth=Math.max(1,s*.006);g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[0]+s*.07*Math.sin(.3),c[1]-s*.07*Math.cos(.3));g.stroke();
    // el plato colgado
    const a=K.P(x,y-.32,z);if(a){g.strokeStyle=rgbm([150,150,150],L);g.lineWidth=Math.max(.6,s*.004);[[-1,0],[1,0],[0,1]].forEach(([dx,dz])=>{const b=K.P(x+dx*.17,y-.32,z+dz*.17);if(b){g.beginPath();g.moveTo(c[0],c[1]+s*.1);g.lineTo(b[0],b[1]);g.stroke()}});
      g.fillStyle=rgbm([176,180,182],L*1.05);g.beginPath();g.ellipse(a[0],a[1],s*.19,s*.08,0,0,7);g.fill();g.fillStyle=rgbm([120,124,126],L);g.beginPath();g.ellipse(a[0],a[1]+s*.01,s*.16,s*.06,0,0,7);g.fill()}}})}
// la bandeja de instrumentos (bisturí, tijeras, pinzas, costotomo, rotulador) y su pie
function trayItems(Q,rs,lit){const {x0,x1,z0,z1,y}=TRAY;cylItem(Q,x1-.04,z1-.04,0,y-.01,.018,.018,[170,174,176],{lit,bias:.0});boxQ(Q,x1-.25,x1+.15,0,.03,z1-.2,z1+.12,[110,114,116],{bias:-.1});
  boxQ(Q,x0,x1,y-.012,y,z0,z1,[176,180,182],{bias:.05});[[x0,x1,z0,z0+.012],[x0,x1,z1-.012,z1],[x0,x0+.012,z0,z1],[x1-.012,x1,z0,z1]].forEach(([a,b,c,d])=>boxQ(Q,a,b,y,y+.018,c,d,[196,200,202],{bias:.06}));
  Q.push({p:[[x0,y,z0],[x1,y,z0],[x1,y,z1]],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{const L=lit([(x0+x1)/2,y,(z0+z1)/2]);const ln=(a,b,col,w)=>{const A=K.P(a[0],y+.006,a[1]),B=K.P(b[0],y+.006,b[1]);if(!A||!B)return;g.strokeStyle=rgbm(col,L);g.lineWidth=Math.max(.8,K.F*w/A[2]);g.lineCap='round';g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()};
    if(!rs.scalpelOut){ln([x0+.06,z0+.06],[x0+.2,z0+.07],[210,212,214],.007);ln([x0+.2,z0+.07],[x0+.24,z0+.072],[240,240,240],.005)}
    ln([x0+.06,z0+.12],[x0+.24,z0+.14],[200,202,204],.006);ln([x0+.06,z0+.14],[x0+.24,z0+.12],[200,202,204],.006);
    ln([x0+.28,z0+.06],[x0+.44,z0+.1],[190,194,196],.005);ln([x0+.28,z0+.08],[x0+.44,z0+.1],[190,194,196],.005);
    ln([x0+.08,z0+.22],[x0+.3,z0+.24],[120,124,128],.016);ln([x0+.3,z0+.24],[x0+.36,z0+.22],[150,154,156],.01);
    if(!rs.markerOut){ln([x0+.32,z0+.16],[x0+.44,z0+.17],[70,40,110],.014);ln([x0+.44,z0+.17],[x0+.46,z0+.172],[230,230,230],.012)}
    // los guantes y la mascarilla de repuesto, la esponja
    const sp2=K.P(x1-.08,y+.01,z1-.07);if(sp2){g.fillStyle=rgbm([210,190,110],L);g.beginPath();g.ellipse(sp2[0],sp2[1],K.F*.03/sp2[2],K.F*.018/sp2[2],0,0,7);g.fill()}}})}
// las neveras de cuerpos (3 × 2 puertas de acero) en la pared del fondo, a la derecha
function fridgeItems(Q,rs,lit){const X0=.05,cw=.74,rows=[[.25,1.05],[1.12,1.92]],z=RZ1;boxQ(Q,X0-.04,X0+3*cw+.04,.18,2.0,z-.06,z,[150,156,158],{bias:-1.2});
  for(let c=0;c<3;c++)rows.forEach(([y0,y1],r)=>{const a=X0+c*cw+.02,b=a+cw-.04;boxQ(Q,a,b,y0,y1,z-.085,z-.06,[182,186,188],{bias:-1.1});
    lineItem(Q,[[b-.08,(y0+y1)/2+.12,z-.1],[b-.08,(y0+y1)/2-.12,z-.1]],[90,92,94],.022,{bias:-1.0});
    Q.push({p:[[a+.1,y1-.12,z-.086],[a+.25,y1-.12,z-.086],[a+.1,y1-.2,z-.086]],c:[0,0,0],a:0,bias:-1.0,f:(g,K)=>{const p=K.P(a+.1,y1-.1,z-.087),q=K.P(a+.26,y1-.19,z-.087);if(!p||!q)return;g.fillStyle=rgbm([236,232,214],lit([a,y1,z]));g.fillRect(p[0],p[1],q[0]-p[0],q[1]-p[1]);
      g.fillStyle='rgba(20,20,40,.6)';g.font=`${Math.max(5,(q[1]-p[1])*.7)|0}px VT`;g.textAlign='left';g.fillText(String(c*2+r+1),p[0]+2,q[1]-1)}})})}
// la puerta de dos hojas (pared izquierda), con ojo de buey; rs.doorL 0..1 (se abre hacia dentro)
function doorItems(Q,rs,lit){const z0=DOORL.z0,z1=DOORL.z1,h=DOORL.h,L=(z1-z0)/2,a=(rs.doorL||0)*1.35,x=RX0+.004;
  Q.push({p:[[x-.01,0,z0],[x-.01,0,z1],[x-.01,h,z1]],c:[0,0,0],a:0,bias:-2,nocull:1,f:(g,K)=>texQuad(g,K,[[x-.02,h,z0],[x-.02,h,z1],[x-.02,0,z0],[x-.02,0,z1]],120,200,c=>{c.fillStyle='rgb(14,16,16)';c.fillRect(0,0,120,200);const gr=c.createLinearGradient(0,0,0,200);gr.addColorStop(0,'rgba(60,64,60,.4)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,120,200)},false)});
  [[z0,1],[z1,-1]].forEach(([hz,sd])=>{const ex=x+L*Math.sin(a),ez=hz+sd*L*Math.cos(a);const P=[[x,h,hz],[ex,h,ez],[x,0,hz],[ex,0,ez]];if(sd<0){P.splice(0,4,[ex,h,ez],[x,h,hz],[ex,0,ez],[x,0,hz])}
    Q.push({p:[[x,0,hz],[ex,0,ez],[ex,h,ez]],c:[0,0,0],a:0,bias:-.8,nocull:1,f:(g,K)=>{const Lt=lit([x+.2,1,(z0+z1)/2]);texQuad(g,K,P,140,400,c=>{c.fillStyle=rgbm([170,186,176],Lt);c.fillRect(0,0,140,400);c.fillStyle=rgbm([110,116,112],Lt);c.fillRect(0,300,140,100);
      c.fillStyle='rgb(30,34,34)';c.beginPath();c.arc(70,120,34,0,7);c.fill();c.strokeStyle=rgbm([200,204,206],Lt);c.lineWidth=6;c.stroke();c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.arc(60,110,14,0,7);c.fill();
      c.fillStyle=rgbm([200,204,206],Lt);c.fillRect(sd>0?118:6,170,16,60)},false)}})})}
// el reloj de pared (encima de las neveras, a la izquierda): marca la hora del grabador
function clockItem(Q,rs,lit){const cx=-.75,cy=2.4,z=RZ1-.012;Q.push({p:[[cx-.17,cy,z],[cx+.17,cy,z],[cx,cy+.17,z]],c:[0,0,0],a:0,bias:-1.5,nocull:1,f:(g,K)=>{const c=K.P(cx,cy,z);if(!c)return;const pt=(r,a)=>K.P(cx+Math.sin(a)*r,cy+Math.cos(a)*r,z);const L=lit([cx,cy,z-.2]);
  const rim=[];for(let i=0;i<30;i++){const p=pt(.17,i/30*Math.PI*2);if(!p)return;rim.push(p)}g.fillStyle=rgbm([40,40,40],L);g.beginPath();rim.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const face=[];for(let i=0;i<30;i++)face.push(pt(.15,i/30*Math.PI*2));g.fillStyle=rgbm([240,240,232],L);g.beginPath();face.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  g.strokeStyle=rgbm([30,30,30],L);for(let i=0;i<12;i++){const a=pt(.13,i/12*Math.PI*2),b=pt(.145,i/12*Math.PI*2);g.lineWidth=Math.max(.6,K.F*.006/c[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  const s=rs.clock||0,hA=((s/3600)%12)/12*Math.PI*2,mA=((s/60)%60)/60*Math.PI*2,sA=(Math.floor(s)%60)/60*Math.PI*2;
  [[hA,.08,.012],[mA,.12,.008]].forEach(([a,r,w])=>{const b=pt(r,a);g.lineWidth=Math.max(1,K.F*w/c[2]);g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(b[0],b[1]);g.stroke()});
  const b=pt(.13,sA);g.strokeStyle='rgb(200,30,30)';g.lineWidth=Math.max(.6,K.F*.003/c[2]);g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(b[0],b[1]);g.stroke()}})}
// la camilla (gx: el centro en x) con la bolsa encima (o vacía y doblada)
function gurneyItems(Q,rs,lit,env){const gx=rs.gurX??0,x0=gx-1.0,x1=gx+1.0,{z0,z1,y}=GUR;
  boxQ(Q,x0,x1,y-.035,y,z0,z1,[168,172,174],{bias:-.05});
  [[x0+.08,z0+.05],[x1-.08,z0+.05],[x0+.08,z1-.05],[x1-.08,z1-.05]].forEach(([x,z])=>{lineItem(Q,[[x,y-.03,z],[x,.1,z]],[150,154,156],.022,{bias:-.08});cylItem(Q,x,z,0,.1,.05,.05,[30,30,32],{lit,bias:-.07})});
  lineItem(Q,[[x0+.08,.28,z0+.05],[x1-.08,.28,z0+.05]],[140,144,146],.02,{bias:-.06});lineItem(Q,[[x0+.08,.28,z1-.05],[x1-.08,.28,z1-.05]],[140,144,146],.02,{bias:-.06});
  if(rs.bag==='full')Q.push({p:[[x0,y,GUR.zc],[x1,y,GUR.zc],[gx,y+.25,GUR.zc]],c:[0,0,0],a:0,bias:.05,nocull:1,f:(g,K)=>bagDraw(g,K,rs,lit,env,gx)});
  else if(rs.bag==='empty')Q.push({p:[[x0,y,GUR.zc],[x1,y,GUR.zc],[gx,y+.05,GUR.zc]],c:[0,0,0],a:0,bias:.05,nocull:1,f:(g,K)=>{const L=lit([gx,y,GUR.zc]);const pts=[[x0+.05,z0+.02],[x1-.1,z0+.04],[x1-.04,z1-.06],[x0+.12,z1-.02]].map(([x,z])=>K.P(x,y+.02,z));if(pts.some(p=>!p))return;
    g.fillStyle=rgbm([34,36,40],L);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;for(let i=0;i<6;i++){const a=K.P(lerp(x0,x1,.1+i*.15),y+.03,z0+.1),b=K.P(lerp(x0,x1,.15+i*.15),y+.03,z1-.12);if(a&&b){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
    const zp=[K.P(x0+.1,y+.035,GUR.zc+.12),K.P(x1-.1,y+.035,GUR.zc+.1)];if(zp[0]&&zp[1]){g.strokeStyle=rgbm([190,190,186],L);g.setLineDash([3,3]);g.lineWidth=2;g.beginPath();g.moveTo(zp[0][0],zp[0][1]);g.lineTo(zp[1][0],zp[1][1]);g.stroke();g.setLineDash([])}}})}
// la bolsa (plástico negro brillante con su cremallera): la cabeza hacia -x; rs.bump {a,amp} (algo empuja desde dentro), rs.heave
function bagDraw(g,K,rs,lit,env,gx){const x0=gx-.95,x1=gx+.95,zc=GUR.zc,y0=GUR.y+.004,b=rs.bump||{a:.3,amp:0};
  const D=a=>itp([[0,.1],[.06,.17],[.13,.15],[.22,.24],[.45,.21],[.6,.2],[.8,.15],[.93,.18],[1,.08]],a)*(1+(rs.heave||0)*.04*Math.sin(a*9)),Wd=a=>itp([[0,.12],[.08,.17],[.2,.27],[.5,.25],[.8,.2],[1,.16]],a);
  const S=(a,th)=>{const w=Wd(a),bump=b.amp*Math.exp(-((a-b.a)**2/.004+(th*th)/.3)),d=D(a)+bump;return [lerp(x0,x1,a),y0+.5*d+.5*d*sp(Math.cos(th),.7),zc+w*sp(Math.sin(th),.75)]};
  const ld=vN([-.2,1,-.3]);meshDraw(g,K,S,0,1,26,-2.3,2.3,22,(a,th)=>Math.abs(th)<.06&&a>.04&&a<.96?[150,150,146]:[30,32,36],lit,{spec:.55,specP:30,ldir:ld,amb:.5,flip:1})}
// un miembro liso (brazo): contorno continuo por los puntos, con su sombra y su brillo
function limbDraw(g,K,pts,rad,col,L){const S=pts.map(p=>K.P(...p));if(S.some(p=>!p))return;const n=S.length,Lp=[],Rp=[];
  for(let i=0;i<n;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const r=Math.max(.8,rad[i]*K.F/S[i][2]);Lp.push([S[i][0]-dy*r,S[i][1]+dx*r]);Rp.push([S[i][0]+dy*r,S[i][1]-dx*r])}
  const r0=rad[0]*K.F/S[0][2],r1=rad[n-1]*K.F/S[n-1][2];g.fillStyle=rgbm(col,L*.86);g.beginPath();Lp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.arc(S[n-1][0],S[n-1][1],r1,Math.atan2(Lp[n-1][1]-S[n-1][1],Lp[n-1][0]-S[n-1][0]),Math.atan2(Rp[n-1][1]-S[n-1][1],Rp[n-1][0]-S[n-1][0]),true);
  for(let i=n-1;i>=0;i--)g.lineTo(Rp[i][0],Rp[i][1]);g.arc(S[0][0],S[0][1],r0,Math.atan2(Rp[0][1]-S[0][1],Rp[0][0]-S[0][0]),Math.atan2(Lp[0][1]-S[0][1],Lp[0][0]-S[0][0]),true);g.closePath();g.fill();
  // el lado de arriba (la luz) más claro
  g.save();g.clip();g.strokeStyle=rgbma(col,L*1.08,.85);g.lineCap='round';g.lineJoin='round';const up=Lp[0][1]<Rp[0][1]?Lp:Rp;g.lineWidth=Math.max(1,rad[2]*K.F/S[2][2]*.9);g.beginPath();S.forEach((p,i)=>{const q=[(p[0]*.45+up[i][0]*.55),(p[1]*.45+up[i][1]*.55)];i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.stroke();g.restore()}
// ================== EL CUERPO EN LA MESA ==================
// Boca arriba, la cabeza hacia -x sobre el taco, los brazos a los lados, una sábana de las caderas a los tobillos y los pies fuera con la etiqueta.
// Coordenadas del tronco: t (0 pelvis → 1 hombros) y th (ángulo de la sección: 0 arriba, - hacia la cámara = lado derecho del cuerpo).
const BWd=t=>itp([[0,.165],[.2,.155],[.4,.148],[.6,.16],[.8,.178],[.95,.19],[1,.172]],t),BDp=t=>itp([[0,.17],[.25,.16],[.5,.17],[.7,.2],[.85,.21],[1,.15]],t);
function mkBody(cfg,o={}){return Object.assign({cfg,xs:-.7,xp:-.1,zc:ZC,ty:TY,belly:0},o)}
function bW(B,t){return BWd(t)*(1+.04*B.belly)}
function bD(B,t){return BDp(t)*(1+(B.breath||0)*.025*clamp((t-.45)*3))+B.belly*.035*Math.exp(-((t-.32)**2)/.03)}
function tPt(B,t,th,lift=0){const w=bW(B,t),d=bD(B,t),h=.5*d,yc=B.ty+.004+h;let x=lerp(B.xp,B.xs,t),y=yc+h*sp(Math.cos(th),.7),z=B.zc+w*sp(Math.sin(th),.78);
  if(lift){const n=vN([0,Math.cos(th)/h,Math.sin(th)/w]);y+=n[1]*lift;z+=n[2]*lift}return [x,y,z]}
function tNrm(B,t,th){const w=bW(B,t),h=.5*bD(B,t);return vN([0,Math.cos(th)/h,Math.sin(th)/w])}
const visP=(K,p,n)=>vD(n,vN(vS([K.c.x,K.c.y,K.c.z],p)))>.02;
// polilínea sobre el tronco (pts en (t,th)), visible por tramos; wf(i) grosor en metros; col css
function tLine(g,K,B,pts,wf,col,lift=.0015){let prev=null;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';for(let i=0;i<pts.length;i++){const [t,th]=pts[i],p=tPt(B,t,th,lift),n=tNrm(B,t,th);const ok=visP(K,p,n);const q=ok?K.P(...p):null;
    if(q&&prev){g.lineWidth=Math.max(.7,wf(i)*K.F/q[2]);g.beginPath();g.moveTo(prev[0],prev[1]);g.lineTo(q[0],q[1]);g.stroke()}prev=q}}
function tDot(g,K,B,t,th,r,col,sx=1,lift=.002){const p=tPt(B,t,th,lift),n=tNrm(B,t,th);if(!visP(K,p,n))return;const q=K.P(...p);if(!q)return;const s=K.F/q[2];g.fillStyle=col;g.beginPath();g.ellipse(q[0],q[1],Math.max(.6,r*s*sx),Math.max(.6,r*s*Math.max(.35,Math.abs(vD(n,vN(vS([K.c.x,K.c.y,K.c.z],p)))))),0,0,7);g.fill()}
// ---------- la Y de la autopsia: los tres tramos en (t,th) ----------
const YA=[[.975,-1.3],[.92,-1.02],[.84,-.72],[.75,-.42],[.67,-.15],[.63,0]],YB=YA.map(([t,th])=>[t,-th]),YC=[[.63,0],[.5,0],[.36,0],[.27,.01],[.235,.06],[.2,.01],[.15,0],[.08,0]];
function resamp(pts,n){const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],(pts[i][1]-pts[i-1][1])*.25));const T=L[L.length-1],o=[];
  for(let k=0;k<=n;k++){const d=T*k/n;let i=1;while(i<L.length-1&&L[i]<d)i++;const f=(d-L[i-1])/((L[i]-L[i-1])||1);o.push([lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f),k/n])}return o}
const YPATH={A:resamp(YA,48),B:resamp(YB,48),C:resamp(YC,70)};
const bloodC=(age,L)=>{const c=vM([150,12,14],[86,6,8],clamp(age/40));return [c[0]*L,c[1]*L,c[2]*L]};
const rgbs=(c,a)=>`rgba(${clamp(c[0],0,255)|0},${clamp(c[1],0,255)|0},${clamp(c[2],0,255)|0},${a})`;
// el estado del corte: fr {A,B,C} (hasta dónde va), tc(k,s) (cuándo pasó por s), ES, die (cuando deja de latir), pulse
function cutState2004(ES){const P=CUTP,f=(a,b)=>clamp((ES-a)/(b-a));let c=0;if(ES>P.c[0])c=ES<P.c[1]?P.cStop*f(P.c[0],P.c[1]):ES<P.c2[0]?P.cStop:lerp(P.cStop,1,f(P.c2[0],P.c2[1]));
  return {ES,fr:{A:f(...P.a),B:f(...P.b),C:c},tc:(k,s)=>k==='A'?lerp(P.a[0],P.a[1],s):k==='B'?lerp(P.b[0],P.b[1],s):s<=P.cStop?lerp(P.c[0],P.c[1],s/P.cStop):lerp(P.c2[0],P.c2[1],(s-P.cStop)/(1-P.cStop)),die:DIE,rate:1}}
function cutState2026(ES){return {ES,fr:{A:clamp(ES/2.3),B:clamp((ES-2.6)/2.2),C:0},tc:(k,s)=>k==='A'?s*2.3:2.6+s*2.2,die:1e9,rate:1.35}}
const heart=(cs)=>cs.ES<cs.die?Math.pow(Math.max(0,Math.sin(2*Math.PI*1.9*cs.ES)),4):0;
const flowK=(cs,t)=>t<cs.die?1:Math.exp(-(t-cs.die)/2.5);
// los regueros: semillas a lo largo de cada tramo
const RIV={};['A','B','C'].forEach(k=>{RIV[k]=[];const P=YPATH[k];const n=k==='C'?12:7;for(let i=0;i<n;i++){const s=(i+.5)/n,h=hash(i*3.71+k.charCodeAt(0)),pt=P[Math.round(s*(P.length-1))];
  RIV[k].push({s,t:pt[0],th:pt[1],dir:k==='A'?-1:k==='B'?1:(h>.4?-1:1),dly:.5+1.6*hash(i*5.3+k.charCodeAt(0)*.7),sp:.55+.8*hash(i*7.1+k.charCodeAt(0)),w:.004+.004*hash(i*9.7),seed:i*13+k.charCodeAt(0)})}});
function rivState(r,k,cs){const T0=cs.tc(k,r.s)+r.dly;if(cs.fr[k]<r.s||cs.ES<T0)return null;const el=cs.ES-T0,ef=el<cs.die-T0?el:(cs.die-T0)+(el-(cs.die-T0))*.25;const ph=1.05*Math.pow(Math.max(0,ef),.72)*r.sp*cs.rate;
  const thEnd=r.dir*2.2,span=Math.abs(thEnd-r.th),len=Math.min(ph,span);const arr=ph>=span?T0+Math.pow(span/(1.05*r.sp*cs.rate),1/.72):null;return {len,span,arr,T0}}
// ---------- dibujar el cuerpo ----------
// rs.B: {cfg, face{...}, marks{A,B,C}, cs (estado del corte o null), skin:{scrape,hair}, twitch, breath}
function bodyDraw(g,K,B,lit,env){const cfg=B.cfg,ty=B.ty,zc=B.zc,xs=B.xs;const L0=lit([xs+.3,ty+.15,zc]);const ld=vN([LMP.x-(xs+.3),LMP.y-ty,LMP.z-zc]);const camP=[K.c.x,K.c.y,K.c.z];
  const skin=cfg.skin,cs=B.cs;
  // los brazos (sd: -1 el de la cámara, +1 el de detrás)
  const arm=sd=>{const sh=[xs+.05,ty+.085,zc+sd*(bW(B,1)+.035)],el=[xs+.33,ty+.055,zc+sd*(bW(B,.55)+.07)],wr=[xs+.58,ty+.045,zc+sd*(bW(B,.25)+.09)],ht=[xs+.74,ty+.035,zc+sd*(bW(B,.1)+.095)];
    const P=[sh,el,wr,ht].map(p=>K.P(...p));if(P.some(p=>!p))return;const s=K.F/P[1][2];limbDraw(g,K,[sh,vM(sh,el,.5),el,vM(el,wr,.5),wr,vM(wr,ht,.6),ht],[.052,.047,.04,.036,.031,.03,.024],skin,lit(el)*1.02);
    // los dedos (el temblor de la mano de la cámara)
    const tw=sd<0?(B.twitch||0):0;for(let f=0;f<4;f++){const c0=vC(ht,[0,0,1],sd*(-.022+f*.014),[1,0,0],-.01),cur=.5+.5*Math.sin(f*1.3)+tw*Math.sin((B.tt||0)*30+f*1.7);const c1=vC(c0,[1,0,0],.06-.006*Math.abs(f-1.5),[0,1,0],.012*cur,[0,0,1],sd*.004);
      const A=K.P(...c0),Bq=K.P(...c1);if(A&&Bq){g.fillStyle=rgbm(skin,lit(ht)*.82);capsule(g,A,Bq,s*.009,s*.008)}}
    // raspones del brazo de la cámara (moto)
    if(sd<0&&B.skin&&B.skin.scrape){const m=K.P(...vM(sh,el,.45));if(m){g.fillStyle=rgbma([150,56,44],lit(sh),.55);g.beginPath();g.ellipse(m[0],m[1],s*.04,s*.022,.3,0,7);g.fill();g.fillStyle='rgba(100,24,20,.6)';for(let i=0;i<10;i++){g.beginPath();g.arc(m[0]+(hash(i)-.5)*s*.06,m[1]+(hash(i*2)-.5)*s*.03,Math.max(.6,s*.003),0,7);g.fill()}}}
    // la sangre que le llega al brazo de la cámara y gotea
    if(sd<0&&B.armB>0){const m=K.P(...vM(sh,el,.2));if(m){g.fillStyle=rgbs(bloodC(5,lit(sh)),.85*clamp(B.armB));g.beginPath();g.ellipse(m[0],m[1],s*.035*clamp(B.armB*1.5),s*.03,0,0,7);g.fill()}}};
  arm(1);
  // el cuello y la cabeza (sobre el taco)
  const hc=[xs-.2,ty+.065+.095,zc],U=vN([-1,.3,0]);let F=vN([.55,1,-.42*(B.turn??1)]);F=vN(vS(F,vK(U,vD(F,U))));const R=vX(U,F);
  {const a=K.P(xs+.02,ty+.09,zc),b=K.P(hc[0]+.075,hc[1]-.045,zc);if(a&&b){const s=K.F/a[2];capS(g,a,b,s*.06,s*.055,skin,lit(hc)*.9,[0,-.3])}}
  const fo=Object.assign({ldir:ld,shade:.55},B.face||{});faceHead(g,K,hc,{R,U,F},cfg,Math.min(1.35,lit(hc)*(B.pale||1)),fo);
  // el tronco
  meshDraw(g,K,(t,th)=>tPt(B,t,th),0,1,22,-2.25,2.25,26,(t,th)=>vM(skin,[214,176,166],clamp((t-.55)*2)*.35*Math.max(0,Math.cos(th))),lit,{ldir:ld,amb:.42});
  // los detalles de la piel
  const sk=(k,a=1)=>rgbma(skin,L0*k,a);
  [-1,1].forEach(sd=>{tDot(g,K,B,.8,sd*.52,.011,rgbma(vM(skin,[170,110,100],.5),L0,.7));tDot(g,K,B,.8,sd*.52,.004,rgbma([150,90,84],L0,.8));tLine(g,K,B,[[.965,sd*.14],[.968,sd*.5],[.955,sd*.85]],()=>.006,sk(1.12,.35));tLine(g,K,B,[[.95,sd*.16],[.952,sd*.5],[.94,sd*.84]],()=>.008,sk(.75,.25))});
  tLine(g,K,B,[[.62,0],[.75,0],[.9,0]],()=>.01,sk(.8,.18));tDot(g,K,B,.22,0,.0075,rgbma([60,30,26],L0,.85),1);
  [.6,.66,.72].forEach(t=>tLine(g,K,B,[[t,-1.25],[t+.03,-1.55],[t+.06,-1.85]],()=>.006,sk(.8,.18)));
  if(B.skin&&B.skin.hair){for(let i=0;i<70;i++){const t=.3+.62*hash(i*2.3),th=(hash(i*4.1)-.5)*(t>.6?1.1:.35);tDot(g,K,B,t,th,.0022,rgbma([200,196,190],L0,.8),1.6)}}
  if(B.skin&&B.skin.scrape){[[.93,-1.3],[.55,-1.6],[.42,-1.45]].forEach(([t0,th0],i)=>{for(let j=0;j<26;j++){const t=t0+(hash(i*7+j)-.5)*.1,th=th0+(hash(i*9+j*1.3)-.5)*.35;tLine(g,K,B,[[t,th],[t+.02+.02*hash(j),th+.04]],()=>.002+.003*hash(j*3.1+i),rgbma(j%4?[160,64,52]:[110,30,24],L0,.35+.3*hash(j*1.7)))}});
    for(let j=0;j<6;j++)tDot(g,K,B,.68+(hash(j)-.5)*.05,-.95+(hash(j*2)-.5)*.2,.012+.012*hash(j*3),rgbma([110,80,120],L0,.12),1.3)}
  // las líneas del rotulador (morado)
  const mk=B.marks||{};['A','B','C'].forEach(k=>{const m=mk[k]||0;if(m<=0)return;const P=YPATH[k].filter(p=>p[2]<=m+1e-6);if(P.length>1)tLine(g,K,B,P.map(p=>[p[0],p[1]]),()=>.0036,rgbma([86,44,150],L0,.92),.0018)});
  // ---------- el corte y la sangre ----------
  if(cs){const pul=heart(cs);
    ['A','B','C'].forEach(k=>{const fr=cs.fr[k];if(fr<=0)return;const P=YPATH[k].filter(p=>p[2]<=fr+1e-6);if(P.length<2)return;const ages=P.map(p=>Math.max(0,cs.ES-cs.tc(k,p[2])));
      // la película de sangre alrededor (lo que rebosa y se extiende), luego la sangre fresca encima del corte, el corte abierto y el brillo
      tLine(g,K,B,P.map(p=>[p[0],p[1]]),i=>(.01+.05*(1-Math.exp(-ages[i]/4.5)))*flowK(cs,cs.ES-ages[i]+ages[i]*.3),rgbs(bloodC(8,L0),.5),.002);
      tLine(g,K,B,P.map(p=>[p[0],p[1]]),i=>(.003+.011*(1-Math.exp(-ages[i]/1.2)))*(1+.3*pul),rgbs(bloodC(ages[P.length>1?0:0]*.2,L0*1.1),.95),.003);
      tLine(g,K,B,P.map(p=>[p[0],p[1]]),i=>.0012+.004*(1-Math.exp(-ages[i]/1.0)),rgbs([46*L0,3,5],.95),.0035);
      tLine(g,K,B,P.map(p=>[p[0],p[1]+.012]),i=>.0012,`rgba(255,${200},${200},${.25*Math.min(1,L0)})`,.0045);
      // las gotas que brotan en la punta del corte
      const tip=P[P.length-1];if(fr<1)for(let j=0;j<3;j++){const q=P[Math.max(0,P.length-1-j*2)];tDot(g,K,B,q[0],q[1]+(hash(j+cs.ES)-.5)*.02,.003+.002*j,rgbs(bloodC(0,L0*1.15),.95))}});
    // los regueros que bajan por los costados hasta la mesa
    ['A','B','C'].forEach(k=>RIV[k].forEach(r=>{const st=rivState(r,k,cs);if(!st||st.len<.02)return;const n=16,pts=[];const dr=(hash(r.seed+1)-.5)*.12,wv=.012+.012*hash(r.seed+2);for(let i=0;i<=n;i++){const f=i/n,th=r.th+r.dir*st.len*f,t=r.t+dr*f*f+wv*Math.sin(f*9+r.seed)*f;pts.push([t,th])}
      const w0=r.w*(1+.3*heart(cs));tLine(g,K,B,pts,i=>lerp(w0,w0*.55,i/n)*(1+.35*Math.sin(i*1.7+r.seed)),rgbs(bloodC(cs.ES-st.T0,L0*1.05),.93),.003);
      const e=pts[n];if(st.len<st.span)tDot(g,K,B,e[0],e[1],w0*.75,rgbs(bloodC(0,L0*1.1),.95),1,.004)}));
    // la sangre en el pelo del pecho / sobre el esternón cuando ya hay mucha
  }
  arm(-1);
  // la sábana (de las caderas a los tobillos) y los pies
  const SHx0=B.xp-.05,SHx1=B.xp+.82;
  meshDraw(g,K,(a,th)=>{const w=itp([[0,.205],[.3,.195],[.6,.17],[1,.16]],a),d=itp([[0,.165],[.15,.175],[.42,.14],[.55,.15],[.75,.12],[1,.11]],a)*(1+.04*Math.sin(a*22+1.3)+.03*Math.sin(th*5+a*7));const ath=Math.abs(th);
    let y,z;if(ath<=Math.PI/2){y=ty+.003+d*Math.pow(Math.cos(th),.75);z=zc+w*sp(Math.sin(th),.6)}else{const k=(ath-Math.PI/2)/.35;y=ty+.003+.004*(1-k);z=zc+Math.sign(th)*w*(1+.28*k)}return [lerp(SHx0,SHx1,a),y,z]},0,1,18,-1.92,1.92,22,(a,th)=>a<.03||a>.97?[176,192,186]:[200,214,208],lit,{ldir:ld,amb:.62,flip:1});
  [-1,1].forEach(sd=>{const A=[SHx1+.02,ty+.07,zc+sd*.085],T=[SHx1+.08,ty+.2,zc+sd*.12];const a=K.P(...A),b=K.P(...T);if(!a||!b)return;const s=K.F/a[2];capS(g,a,b,s*.045,s*.034,skin,lit(A)*.9,[0,-.3]);
    const so=K.P(...vC(vM(A,T,.6),[1,0,0],.03));if(so){g.fillStyle=rgbma(vM(skin,[160,120,110],.4),lit(A)*.8,.8);g.beginPath();g.ellipse(so[0],so[1],s*.025,s*.04,0,0,7);g.fill()}
    // la etiqueta del dedo gordo (el pie de la cámara)
    if(sd<0){const t0=K.P(...vC(T,[0,1,0],-.005,[0,0,1],.01)),t1=K.P(T[0]+.1,ty+.004,zc-.2);if(t0&&t1){g.strokeStyle=rgbm([200,200,196],lit(T));g.lineWidth=Math.max(.6,s*.002);g.beginPath();g.moveTo(t0[0],t0[1]);g.lineTo(t1[0],t1[1]);g.stroke();
      const c=[[T[0]+.08,-.0,zc-.17],[T[0]+.14,0,zc-.2],[T[0]+.12,0,zc-.28],[T[0]+.06,0,zc-.25]].map(([x,_,z])=>K.P(x,ty+.004,z));if(!c.some(p=>!p)){g.fillStyle=rgbm([214,196,150],lit(T));g.beginPath();c.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.fillStyle='rgba(30,30,60,.5)';for(let i=0;i<3;i++){const p=K.P(T[0]+.085+i*.015,ty+.005,zc-.21);if(p)g.fillRect(p[0]-s*.015,p[1],s*.03,Math.max(1,s*.003))}}}}})}
// ---------- la sangre en la mesa y en el suelo ----------
const effT=(cs,t)=>t<cs.die?t:cs.die+(t-cs.die)*.3;
function tableBlood(g,K,B,lit){const cs=B.cs;if(!cs)return;const ES=effT(cs,cs.ES),y=TY+.0015,L=lit([B.xs+.3,TY,B.zc]);
  const col=(age,k=1)=>rgbs(bloodC(age,L*k),.95);
  // charcos donde llega cada reguero
  ['A','B','C'].forEach(k=>RIV[k].forEach(r=>{const st=rivState(r,k,cs);if(!st||!st.arr||cs.ES<st.arr)return;const el=effT(cs,cs.ES)-effT(cs,st.arr),rr=Math.min(.15,.022+.04*Math.sqrt(Math.max(0,el)));
    const x=lerp(B.xp,B.xs,r.t),z=B.zc+r.dir*(bW(B,r.t)*.84+.012+rr*.45);stainY(g,K,x,z,rr,r.seed,col(el*.5,.8),y,1.7,.002);stainY(g,K,x,z,rr*.7,r.seed+3,col(el*.3),y+.0005,1.6)}));
  // el charco largo del lado de la cámara (y el de detrás), que crece hacia el borde
  [-1,1].forEach(sd=>{const T0=sd<0?2.6:4.2;if(ES<T0)return;const wp=Math.min(.24,.015+.017*(ES-T0)),len=clamp((ES-T0)/7);const xa=lerp(B.xp,B.xs,.97),xb=lerp(xa,lerp(B.xp,B.xs,.05),len);
    const n=22,inner=[],outer=[];for(let i=0;i<=n;i++){const f=i/n,x=lerp(xa,xb,f),t=clamp(1-(x-B.xs)/(B.xp-B.xs)*1,0,1),zb=B.zc+sd*(bW(B,clamp((x-B.xp)/(B.xs-B.xp),0,1))*.8);
      const ww=wp*(.55+.45*Math.sin(Math.PI*clamp(f*1.1,0,1)))*(1+.18*Math.sin(f*9+sd*3)+.1*Math.sin(f*23));inner.push([x,zb]);outer.push([x,clamp(zb+sd*ww,TB.z0+.025,TB.z1-.025)])}
    polySY(g,K,inner.concat(outer.reverse()),col(ES-T0,.72),y);
    const hi=[];for(let i=0;i<=n;i++){const p=inner[i],q=outer[n-i];hi.push([p[0],lerp(p[1],q[1],.35)])}for(let i=n;i>=0;i--){const p=inner[i],q=outer[n-i];hi.push([p[0],lerp(p[1],q[1],.55)])}
    polySY(g,K,hi,rgbs(bloodC(ES-T0,L*.95),.6),y+.0005);
    // el brillo húmedo de la lámpara
    const c=K.P(lerp(xa,xb,.35),y,B.zc+sd*(bW(B,.6)*.8+wp*.5));if(c&&L>.6){g.fillStyle='rgba(255,220,220,.18)';g.beginPath();g.ellipse(c[0],c[1],K.F*.05/c[2],K.F*.012/c[2],-.4,0,7);g.fill()}});
  // por la canaleta del borde de delante, hasta el desagüe del pie
  if(ES>5){const k=clamp((ES-5)/5.5),zch=TB.z0+.035,pts=[[lerp(B.xp,B.xs,.6),zch],[B.xp+.3,zch],[TB.x1-.16,zch],[TB.x1-.11,ZC-.1],[TB.x1-.1,ZC]];let tot=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
    let rem=tot*k;const P=[pts[0]];for(let i=1;i<pts.length&&rem>0;i++){const f=Math.min(1,rem/seg[i-1]);P.push([lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f)]);rem-=seg[i-1]}
    if(P.length>1)ribbonY(g,K,P,()=>.011+.006*k,col(ES-5,.8),y+.0003)}
  // la pila del pie se va llenando
  B.sinkK=clamp((ES-10.5)/9)}
function floorBlood(g,K,B,lit){const cs=B.cs;if(!cs)return;const ES=effT(cs,cs.ES),L=lit([0,.1,2.2]);if(ES<11.5)return;const y=.004;
  [[-.52,11.5],[-.3,12.6],[-.06,13.8]].forEach(([x,t0],i)=>{if(ES<t0)return;const el=ES-t0,r=Math.min(.32,.03+.07*Math.sqrt(el)),z=TB.z0-.09;stainY(g,K,x,z,r,40+i,rgbs(bloodC(el,L*.85),.95),y,1.3,.003);
    for(let j=0;j<8;j++){const a=hash(i*9+j)*6.28,d=r*(1.1+.5*hash(i*3+j));stainY(g,K,x+Math.cos(a)*d,z+Math.sin(a)*d*.8,.008+.008*hash(j+i),60+i*9+j,rgbs(bloodC(el,L*.85),.95),y,1)}});
  // hacia el sumidero
  if(ES>15){const k=clamp((ES-15)/6),pts=[[-.06,TB.z0-.12],[.2,2.05],[.4,1.93],[DRAIN[0],DRAIN[2]]];const P=pts.slice(0,1+Math.ceil(k*3)).map((p,i,a)=>i===a.length-1&&k<1?vM2(a[i-1]||p,p,(k*3)%1||1):p);
    if(P.length>1)ribbonY(g,K,P,()=>.03,rgbs(bloodC(ES-15,L*.8),.9),y+.0004)}}
const vM2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
function ribbonY(g,K,pts,wf,col,y){if(pts.length<2)return;const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,w=wf(i);L.push([p[0]-dz/l*w,p[1]+dx/l*w]);R.push([p[0]+dz/l*w,p[1]-dx/l*w])});polySY(g,K,[...L,...R.reverse()],col,y)}
// los hilos que caen del borde de la mesa al suelo (y las gotas)
function dripItems(Q,B,lit){const cs=B.cs;if(!cs)return;const ES=effT(cs,cs.ES);if(ES<11.5)return;
  [[-.52,11.5],[-.3,12.6],[-.06,13.8]].forEach(([x,t0],i)=>{if(ES<t0)return;const z=TB.z0-.012;Q.push({p:[[x,.0,z],[x,TB.y,z],[x+.01,TB.y,z]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{const L=lit([x,.5,z]);const a=K.P(x,TB.y,z),b=K.P(x,.01,z-.03);if(!a||!b)return;
    const flow=cs.ES<cs.die?1:Math.max(0,1-(cs.ES-cs.die)/6);if(flow>.05){g.strokeStyle=rgbs(bloodC(2,L),.85);g.lineWidth=Math.max(.7,K.F*.004*flow/a[2]);g.beginPath();g.moveTo(a[0],a[1]);for(let k=1;k<=10;k++){const yy=lerp(TB.y,.01,k/10),q=K.P(x+.003*Math.sin(k*2+cs.ES*9),yy,z-.03*k/10);if(q)g.lineTo(q[0],q[1])}g.stroke()}
    for(let k=0;k<4;k++){const ph=((cs.ES*1.3+k*.25+i*.17)%1),yy=TB.y-4.9*Math.pow(ph*.43,2)*1;if(yy<.02)continue;const q=K.P(x,yy,z-.01);if(q){g.fillStyle=rgbs(bloodC(1,L),.9);g.beginPath();g.ellipse(q[0],q[1],Math.max(.8,K.F*.004/q[2]),Math.max(1,K.F*.007/q[2]),0,0,7);g.fill()}}
    // el reborde manchado de donde cae
    const e=K.P(x,TB.y+.03,TB.z0);if(e){g.fillStyle=rgbs(bloodC(3,L),.9);g.beginPath();g.ellipse(e[0],e[1],K.F*.02/e[2],K.F*.025/e[2],0,0,7);g.fill()}}})})}
// ================== EL MUNDO ==================
// rs: {mode, clock, body (B), gurX, bag, bump, heave, doorL, people:[{pose,cfg,f,split,o,lk}], tool, scalpelOut, markerOut}
function figPush(Q,fig,lit,env){const J=skJoints(toP(fig.pose),fig.cfg);const fo=Object.assign({},fig.f||{});if(fo.shade==null){fo.ldir=vN([LMP.x-J.head[0],LMP.y-J.head[1],LMP.z-J.head[2]]);fo.shade=.7}
  const L=q=>Math.min(1.3,lit(q)*(fig.lk||1));const post=(g,K,J)=>{if(fig.tool)toolDraw(g,K,J,fig.tool,lit);faceHead(g,K,J.head,J.hf,fig.cfg,Math.min(1.35,L(J.head)),fo)};
  const base=Object.assign({lit:L,hl:[0,-.3],noHead:1,fingers:1},fig.o||{});
  if(fig.split){Q.push(figItem16(J,fig.cfg,Object.assign({},base,{zcut:{ax:1,z:TB.y+.04,keep:'out'},noApron:1,bias:-.05})));
    const it=figItem16(J,fig.cfg,Object.assign({},base,{zcut:{ax:1,z:TB.y+.04,keep:'in'},apronCut:TB.y+.04,post}));it.p=[vA(J.chest,[0,0,-.6]),vA(J.chest,[.01,0,-.6]),vA(J.chest,[0,.01,-.6])];it.bias=.6;Q.push(it)}
  else Q.push(figItem16(J,fig.cfg,Object.assign({},base,{post,bias:fig.bias||0})));return J}
// lo que lleva en la mano derecha: el bisturí o el rotulador (de la mano a la punta)
function toolDraw(g,K,J,tool,lit){const a=J.arms[1],h=a.ht;let tip=tool.tip||vC(h,vN(vS(a.ht,a.wr)),.12);if(vL(vS(tip,h))>.13)tip=vC(h,vN(vS(tip,h)),.11);const back=vC(h,vN(vS(h,tip)),.04);const A=K.P(...back),Bq=K.P(...tip);if(!A||!Bq)return;const s=K.F/A[2],L=lit(h);
  if(tool.kind==='marker'){g.strokeStyle=rgbm([70,40,110],L);g.lineWidth=Math.max(1.5,s*.016);g.lineCap='round';g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(Bq[0],Bq[1]);g.stroke();g.strokeStyle=rgbm([235,235,235],L);g.lineWidth=Math.max(1,s*.01);const m=K.P(...vM(back,tip,.2));if(m){g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(m[0],m[1]);g.stroke()}}
  else{const m=K.P(...vM(back,tip,.78));g.strokeStyle=rgbm([200,204,208],L*1.05);g.lineWidth=Math.max(1.2,s*.008);g.lineCap='round';g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(m[0],m[1]);g.stroke();
    g.strokeStyle=tool.bloody?rgbs(bloodC(1,L),.95):'rgba(250,250,255,.95)';g.lineWidth=Math.max(1,s*.006);g.beginPath();g.moveTo(m[0],m[1]);g.lineTo(Bq[0],Bq[1]);g.stroke();
    if(!tool.bloody&&L>.7){glowAt(g,Bq[0],Bq[1],s*.02,[255,255,255],.35)}}}
function morgWorld(rs,env){const lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.45),QB=[],Q=[];
  const fA=mFloorAlb(),fl=bakedWall('m19floor',fA,(i,j)=>[RX0+i/MFPX,0,RZ1-j/MFPX],env);
  QB.push({p:[[RX0,0,RZ1],[RX1,0,RZ1],[RX1,0,0],[RX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[RX0,0,RZ1],[RX1,0,RZ1],[RX0,0,0],[RX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('m19back',mBackAlb(),(i,j)=>[RX0+i/WPX,MRH-j/WPX,RZ1],[[RX0,MRH,RZ1],[RX1,MRH,RZ1],[RX0,0,RZ1],[RX1,0,RZ1]]);
  wall('m19left',mLeftAlb(),(i,j)=>[RX0,MRH-j/WPX,i/WPX],[[RX0,MRH,0],[RX0,MRH,RZ1],[RX0,0,0],[RX0,0,RZ1]]);
  wall('m19right',mRightAlb(),(i,j)=>[RX1,MRH-j/WPX,RZ1-i/WPX],[[RX1,MRH,RZ1],[RX1,MRH,0],[RX1,0,RZ1],[RX1,0,0]]);
  wall('m19ceil',mCeilAlb(),(i,j)=>[RX0+i/WPX,MRH,RZ1-j/WPX],[[RX0,MRH,RZ1],[RX1,MRH,RZ1],[RX0,MRH,0],[RX1,MRH,0]],-4);
  // los fluorescentes del techo
  [[-1.2,1.5],[1.2,1.5],[-1.2,3.9],[1.2,3.9]].forEach(([x,z])=>Q.push({p:[[x-.3,MRH-.01,z-.6],[x+.3,MRH-.01,z-.6],[x+.3,MRH-.01,z+.6]],c:[0,0,0],a:0,bias:-3,nocull:1,f:(g,K)=>{const P=[[x-.3,z-.6],[x+.3,z-.6],[x+.3,z+.6],[x-.3,z+.6]].map(([a,b])=>K.P(a,MRH-.012,b));if(P.some(p=>!p))return;
    g.fillStyle='rgb(250,252,246)';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();const c=K.P(x,MRH-.02,z);if(c)glowAt(g,c[0],c[1],K.F*.6/c[2],[240,255,240],.18)}}));
  // la sangre del suelo (debajo de todo lo demás)
  if(rs.body&&rs.body.cs)Q.push({p:[[-.6,.004,2.1],[0,.004,2.1],[0,.004,2.0]],c:[0,0,0],a:0,bias:-2.5,nocull:1,f:(g,K)=>floorBlood(g,K,rs.body,lit)});
  const QO=[];tableItems(Q,QB,rs,env,lit);lampItems(Q,rs,env,lit);scaleItems(Q,rs,lit);trayItems(Q,rs,lit);fridgeItems(QB,rs,lit);doorItems(Q,rs,lit);clockItem(QB,rs,lit);gurneyItems(QO,rs,lit,env);
  if(rs.body){const B=rs.body;Q.push({p:[[TB.x0+.1,TY,ZC],[TB.x1-.1,TY,ZC],[0,TY,ZC+.1]],c:[0,0,0],a:0,bias:-.25,nocull:1,f:(g,K)=>tableBlood(g,K,B,lit)});
    Q.push({p:[[B.xs,TY+.1,ZC],[B.xp+.8,TY+.1,ZC],[B.xs,TY+.2,ZC]],c:[0,0,0],a:0,bias:.05,nocull:1,f:(g,K)=>bodyDraw(g,K,B,lit,env)});dripItems(Q,B,lit);rs.sinkB=B.sinkK||0}
  (rs.people||[]).forEach(f=>figPush(f.back?QO:Q,f,lit,env));
  return {QB,Q,QO,env,lit}}
function morgFrame(g,rs,K){const env=morgEnv(rs.mode);if(rs.body&&rs.body.cs){tableBloodPre(rs.body)}const M=morgWorld(rs,env);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,env);
  // lo que está detrás de todo (la camilla y quien la empuja); al cruzar la puerta, solo se ve por el hueco
  if(rs.doorClip){const H4=[[RX0,DOORL.h,DOORL.z0],[RX0,DOORL.h,DOORL.z1],[RX0,0,DOORL.z1],[RX0,0,DOORL.z0]].map(p=>K.P(...p)),W4=[[RX0,MRH,0],[RX0,MRH,RZ1],[RX0,0,RZ1],[RX0,0,0]].map(p=>K.P(...p));
    if(!H4.some(p=>!p)&&!W4.some(p=>!p)){g.save();g.beginPath();g.rect(-50,-50,W+100,H+100);W4.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();H4.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip('evenodd');drawWorld(g,K,M.QO,env);g.restore()}}
  else drawWorld(g,K,M.QO,env);
  drawWorld(g,K,M.Q,env);return M}
function tableBloodPre(B){const ES=effT(B.cs,B.cs.ES);B.sinkK=clamp((ES-10.5)/9)}
// ---------- la imagen de las cámaras ----------
// 2004: cámara de color barata (croma corrido, ruido, grabador de cinta); 2026: cámara IP (nítida, fría, bloques de compresión)
const [RC,rcx]=OFF(W,H),[LO,lox]=OFF(270,480);
function grade04(g,src,t,o={}){sm11.setTransform(1,0,0,1,0,0);sm11.filter=`blur(${o.soft??.6}px)`;sm11.drawImage(src,0,0,540,960);sm11.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=`saturate(${o.sat??.9}) contrast(${o.con??1.12}) brightness(${o.br??1.03})`;g.drawImage(SM11,0,0,W,H);g.filter='none';
  g.globalAlpha=.3;g.globalCompositeOperation='color';g.filter='blur(5px) saturate(1.25)';g.drawImage(SM11,7,0,W,H);g.filter='none';g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.globalCompositeOperation='multiply';g.fillStyle=o.tint||'rgb(236,248,232)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.13;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.03)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.95||o.track>0){const y=(o.track>0?(t*900)%H:hash(fi*3.1)*H)|0,hh=o.track>0?40+90*o.track:18;g.drawImage(g.canvas,0,y,W,hh,(hash(fi)-.5)*30*(1+3*(o.track||0)),y,W,hh)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.2,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${o.vig??.5})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
function grade26(g,src,t,o={}){g.save();g.filter=`blur(.35px) saturate(${o.sat??.96}) contrast(${o.con??1.08}) brightness(${o.br??1.02})`;g.drawImage(src,0,0,W,H);g.filter='none';
  // bloques de compresión (la imagen a baja resolución, sin suavizar, por encima)
  lox.imageSmoothingEnabled=true;lox.drawImage(src,0,0,270,480);g.imageSmoothingEnabled=false;g.globalAlpha=o.blocks??.16;g.drawImage(LO,0,0,W,H);g.imageSmoothingEnabled=true;g.globalAlpha=1;
  g.globalCompositeOperation='multiply';g.fillStyle='rgb(232,242,255)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=o.noise??.06;g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  const vg=g.createRadialGradient(W/2,H*.5,H*.25,W/2,H*.5,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  if(o.flash>0){g.fillStyle=`rgba(255,255,255,${o.flash})`;g.fillRect(0,0,W,H)}g.restore()}
