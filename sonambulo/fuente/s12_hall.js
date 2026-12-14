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
