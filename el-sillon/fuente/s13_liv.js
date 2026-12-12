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
