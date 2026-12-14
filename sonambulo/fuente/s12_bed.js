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
