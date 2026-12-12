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
