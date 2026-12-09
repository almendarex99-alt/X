// ================== CAM 1: EL DORMITORIO ==================
// Dormitorio de un piso (3,6 × 3,8 m, techo a 2,5). La cama de matrimonio con el cabecero contra la pared del fondo (z = 3,8); Marta
// duerme en la mitad derecha (x ≈ .36) incorporada sobre dos almohadas. La cámara está encima del armario, en la esquina de delante a
// la derecha, mirando a la cabecera. A la izquierda la puerta y la cómoda; a la derecha, la ventana con la persiana bajada.
const DX0=-1.8,DX1=1.8,DZ1=3.8,DHH=2.5;
const BED={x0:-.78,x1:.78,z0:1.72,z1:3.72,top:.55};
const NSL={x0:-1.34,x1:-.88,z0:3.3,z1:3.78,h:.56},NSR={x0:.88,x1:1.34,z0:3.3,z1:3.78,h:.56};
const DRS={x0:DX0,x1:-1.36,z0:2.0,z1:3.0,h:.86};
const DDOOR={z0:.86,z1:1.68,h:2.03};
const DWIN={z0:2.05,z1:3.05,y0:.95,y1:2.1};
const CAM1B={x:1.2,y:2.06,z:.66};
const CAM1=aimCam(CAM1B,[0,.62,3.0],820);
const LENS=[CAM1B.x,CAM1B.y,CAM1B.z];
const LIE={x:.36,z:2.7,py:.62};
const ZE=3.11;   // el borde de arriba del edredón (tapada hasta los hombros; los brazos, debajo)
const PILL=[{cx:-.36,cz:3.46,hx:.29,hz:.2,top:.73},{cx:.36,cz:3.42,hx:.3,hz:.22,top:.86}];
function roomEnv(mode){const env={lights:[],amb:.05,fall:.3,tint:[1,1,1],max:1.45,mode};
  if(mode==='day'){env.lights.push({x:DX1-.1,y:1.6,z:2.55,i:1.35,fall:.22});env.lights.push({x:0,y:2.3,z:1.8,i:.35,fall:.3});env.amb=.26}
  else{env.lights.push(Object.assign(irLight(CAM1,1.95),{fall:.12,pw:1.6}));env.amb=.012;env.ir=1}return env}
// ---------- texturas ----------
function gotele(x,w,h,seed,col=[214,208,196]){x.fillStyle=rgbm(col,1);x.fillRect(0,0,w,h);
  for(let i=0;i<w*h/24;i++){const px=hash(seed+i*1.37)*w,py=hash(seed+i*2.71)*h,r=.7+hash(seed+i*3.3)*1.5;x.fillStyle=hash(seed+i*5.9)<.55?'rgba(255,255,250,.2)':'rgba(70,64,56,.15)';x.fillRect(px-r,py-r,r*2,r*2)}
  for(let i=0;i<40;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=30+hash(seed+i*2.2)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(110,100,84,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const bh=.08*WPX;x.fillStyle='rgb(118,90,62)';x.fillRect(0,h-bh,w,bh);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,h-bh,w,2);x.fillStyle='rgba(255,240,220,.12)';x.fillRect(0,h-bh+2,w,2)}
function frameHole(x,X0,X1,Y0,Y1){x.fillStyle='rgb(104,78,52)';x.fillRect(X0-9,Y0-9,X1-X0+18,Y1-Y0+9);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X0-2,Y0-2,X1-X0+4,Y1-Y0+2);x.clearRect(X0,Y0,X1-X0,Y1-Y0)}
function dBackAlb(){return wallAlbedo('d17back',DX1-DX0,DHH,(x,w,h)=>{gotele(x,w,h,51,[214,210,200]);const X=v=>(v-DX0)*WPX,Y=v=>(DHH-v)*WPX;
  // la lámina de encima del cabecero (un paisaje) y un crucifijo pequeño
  x.fillStyle='rgb(58,42,28)';x.fillRect(X(-.46),Y(1.98),X(.46)-X(-.46),Y(1.42)-Y(1.98));x.fillStyle='rgb(176,170,150)';x.fillRect(X(-.42),Y(1.94),X(.42)-X(-.42),Y(1.46)-Y(1.94));
  const gr=x.createLinearGradient(0,Y(1.94),0,Y(1.46));gr.addColorStop(0,'rgba(150,170,190,.6)');gr.addColorStop(.55,'rgba(200,190,160,.3)');gr.addColorStop(1,'rgba(90,100,70,.6)');x.fillStyle=gr;x.fillRect(X(-.42),Y(1.94),X(.42)-X(-.42),Y(1.46)-Y(1.94));
  x.fillStyle='rgb(60,44,30)';x.fillRect(X(.98),Y(1.72),5,34);x.fillRect(X(.98)-11,Y(1.66),27,5)})}
function dLeftAlb(){return wallAlbedo('d17left',DZ1,DHH,(x,w,h)=>{gotele(x,w,h,57,[214,210,200]);const X=z=>z*WPX,Y=v=>(DHH-v)*WPX;frameHole(x,X(DDOOR.z0),X(DDOOR.z1),Y(DDOOR.h),Y(0));
  // un espejo encima de la cómoda (refleja la pared de enfrente, borroso)
  x.fillStyle='rgb(70,54,38)';x.fillRect(X(2.15),Y(1.75),X(2.85)-X(2.15),Y(1.05)-Y(1.75));const gr=x.createLinearGradient(X(2.2),0,X(2.8),0);gr.addColorStop(0,'rgb(120,124,126)');gr.addColorStop(.5,'rgb(160,162,160)');gr.addColorStop(1,'rgb(110,114,116)');x.fillStyle=gr;x.fillRect(X(2.2),Y(1.7),X(2.8)-X(2.2),Y(1.1)-Y(1.7))})}
function dRightAlb(){return wallAlbedo('d17right',DZ1,DHH,(x,w,h)=>{gotele(x,w,h,61,[214,210,200]);const X=z=>(DZ1-z)*WPX,Y=v=>(DHH-v)*WPX;
  x.fillStyle='rgb(220,216,206)';x.fillRect(X(DWIN.z1)-8,Y(DWIN.y1)-8,X(DWIN.z0)-X(DWIN.z1)+16,Y(DWIN.y0)-Y(DWIN.y1)+16);x.clearRect(X(DWIN.z1),Y(DWIN.y1),X(DWIN.z0)-X(DWIN.z1),Y(DWIN.y0)-Y(DWIN.y1))})}
function dCeilAlb(){return wallAlbedo('d17ceil',DX1-DX0,DZ1,(x,w,h)=>gotele(x,w,h,67,[226,222,214]))}
const DFPX=110;
function dFloorAlb(){return txc('d17floor',Math.round((DX1-DX0)*DFPX),Math.round(DZ1*DFPX),(x,w,h)=>{x.fillStyle='rgb(150,112,74)';x.fillRect(0,0,w,h);
  const L=.36*DFPX,Wd=.07*DFPX;for(let j=0;j*Wd<h;j++){const off=(j%2)*L/2;for(let i=-1;i*L<w;i++){const v=hash(j*13.1+i*7.7);x.fillStyle=`rgb(${130+v*40|0},${96+v*30|0},${62+v*20|0})`;x.fillRect(i*L+off,j*Wd,L-1,Wd-1)}}
  for(let i=0;i<500;i++){x.fillStyle=`rgba(60,40,20,${.05+.08*hash(i)})`;x.fillRect(hash(i*2.3)*w,hash(i*4.1)*h,8+hash(i*5)*20,1)}
  const X=v=>(v-DX0)*DFPX,Z=v=>(DZ1-v)*DFPX;const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*DFPX,(z1-z0)*DFPX);x.restore()};
  sh(BED.x0-.03,BED.z0-.03,BED.x1+.03,BED.z1,.6,10);sh(NSL.x0,NSL.z0,NSL.x1,NSL.z1,.45,6);sh(NSR.x0,NSR.z0,NSR.x1,NSR.z1,.45,6);sh(DRS.x0,DRS.z0,DRS.x1,DRS.z1,.45,7);
  // una alfombrilla a los pies de la cama
  x.fillStyle='rgb(120,110,96)';x.fillRect(X(-.6),Z(1.6),X(.6)-X(-.6),Z(1.05)-Z(1.6));x.strokeStyle='rgba(60,50,40,.5)';x.lineWidth=4;x.strokeRect(X(-.56),Z(1.56),X(.56)-X(-.56),Z(1.09)-Z(1.56))})}
function boxQ(Q,x0,x1,y0,y1,z0,z1,c,o={}){cube(Q,S0E,x0,x1,y0,y1,z0,z1,c,o)}
// ---------- la cama: almohadas y edredón ----------
function pillowH(p,x,z){const dx=(x-p.cx)/p.hx,dz=(z-p.cz)/p.hz,e=1-Math.pow(Math.min(1,Math.abs(dx)),4),f=1-Math.pow(Math.min(1,Math.abs(dz)),4);return BED.top+.02+(p.top-BED.top-.02)*Math.sqrt(Math.max(0,e*f))}
function pillowDraw(g,K,p,lit,dent,bare){const pts=[],pts2=[];for(let i=0;i<32;i++){const a=i/32*Math.PI*2,cx=Math.cos(a),cz=Math.sin(a),sx=Math.sign(cx)*Math.pow(Math.abs(cx),.45),sz=Math.sign(cz)*Math.pow(Math.abs(cz),.45);
    const x=p.cx+sx*p.hx,z=p.cz+sz*p.hz;const q=K.P(x,BED.top+.03,z),q2=K.P(p.cx+sx*p.hx*.9,pillowH(p,p.cx+sx*p.hx*.9,p.cz+sz*p.hz*.88)-.004,p.cz+sz*p.hz*.88);if(!q||!q2)return;pts.push(q);pts2.push(q2)}
  const L=lit([p.cx,p.top,p.cz]),col=bare?[206,198,184]:[226,224,218];g.fillStyle=rgbm(col,L*.62);g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
  g.fillStyle=rgbm(col,L*.86);g.beginPath();pts2.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
  const c=K.P(p.cx,p.top,p.cz);if(c){const gr=g.createRadialGradient(c[0],c[1],0,c[0],c[1],K.F*.3/c[2]);gr.addColorStop(0,rgbma([250,250,246],L,.45));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();pts2.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}
  if(dent){const d=K.P(dent[0],pillowH(p,dent[0],dent[2])-.01,dent[2]);if(d){const gr=g.createRadialGradient(d[0],d[1],0,d[0],d[1],K.F*.17/d[2]);gr.addColorStop(0,'rgba(0,0,0,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(d[0]-K.F*.2/d[2],d[1]-K.F*.2/d[2],K.F*.4/d[2],K.F*.4/d[2])}}
  // la costura del borde
  g.strokeStyle=rgbma([150,146,140],L,.5);g.lineWidth=Math.max(1,K.F*.004/pts2[0][2]);g.beginPath();pts2.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.stroke()}
// el edredón: malla de alturas (el bulto del cuerpo de Marta en su mitad); st {edge, body, thrown}
function duvetH(x,z,st){const b=st.body??1;let y=BED.top+.045;const gx=(c,w)=>Math.exp(-(((x-c)/w)**2)),sm=(a,w)=>clamp((z-a)/w+.5);
  y+=b*(.13+.06*clamp((z-2.4)/.6))*gx(LIE.x,.18)*sm(2.36,.22);
  y+=b*.075*(gx(LIE.x-.1,.075)+gx(LIE.x+.1,.075))*sm(1.86,.1)*(1-sm(2.5,.25));
  y+=b*.055*(gx(LIE.x-.27,.05)+gx(LIE.x+.27,.05))*sm(2.5,.12)*(1-sm(3.12,.12));
  y+=b*.075*(gx(LIE.x-.1,.05)+gx(LIE.x+.1,.05))*Math.exp(-(((z-1.9)/.06)**2));
  if(st.thrown){const e=st.edge;y+=st.thrown*.11*Math.exp(-(((z-e+.08)/.1)**2))*(1+.25*Math.sin(x*11))}
  return y}
function duvetGrid(st){const NX=30,NZ=24,x0=BED.x0-.03,x1=BED.x1+.03,z0=BED.z0-.03,z1=st.edge;const G=[];
  for(let i=0;i<=NX;i++){G.push([]);for(let j=0;j<=NZ;j++){let x=lerp(x0,x1,i/NX),z=lerp(z0,z1,j/NZ),y=duvetH(x,z,st);
    if(i===0||i===NX){y=.3;x+=i?.015:-.015}if(j===0){y=.3;z-=.015}G[i].push([x,y,z])}}return {G,NX,NZ}}
function duvetDraw(g,K,st,lit,env,pat){const {G,NX,NZ}=duvetGrid(st);const P=G.map(r=>r.map(p=>K.P(...p)));const L0=env.lights[0];const cells=[];
  for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const a=G[i][j],c=G[i+1][j+1];const m=[(a[0]+c[0])/2,(a[1]+G[i+1][j][1]+c[1]+G[i][j+1][1])/4,(a[2]+c[2])/2];cells.push({i,j,m,dd:K.tr(...m)[2]})}
  cells.sort((x,y)=>y.dd-x.dd);const c0=pat==='26'?[150,152,160]:[188,182,172];
  for(const q of cells){const {i,j,m}=q;const a=P[i][j],b=P[i+1][j],c=P[i+1][j+1],d=P[i][j+1];if(!a||!b||!c||!d)continue;
    const A=G[i][j],B=G[i+1][j],D=G[i][j+1];let n=vN(vX(vS(D,A),vS(B,A)));if(n[1]<0)n=vK(n,-1);const ld=vN([L0.x-m[0],L0.y-m[1],L0.z-m[2]]);const dif=Math.max(0,vD(n,ld));
    const stripe=pat==='26'?(((i>>1)+(j>>1))%2?.95:1):((i%6===2||i%6===3)?.92:1),fold=j>=NZ-1?1.25:1;const col=j>=NZ-1?[230,228,222]:c0;const Lv=lit(m)*(.4+.75*dif)*stripe*fold;
    const f=rgbm(col,Lv);g.fillStyle=f;g.strokeStyle=f;g.lineWidth=1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke()}}
// ---------- Marta tumbada (boca arriba, incorporada sobre las almohadas, la cara hacia los pies de la cama) ----------
function lieP(o={}){const x=LIE.x,z=LIE.z;const p={x,z,yaw:Math.PI,py:LIE.py,pitch:-Math.PI/2+.26,hunch:.1,hy:o.hy||0,hp:o.hp??.5,hr:o.hr||0,
    feet:[[x+.1,.63,z-.86],[x-.1,.63,z-.86]],knee:[[0,1,0],[0,1,0]],toe:[[0,1,-.4],[0,1,-.4]],elb:[[1,-.2,0],[-1,-.2,0]]};
  p.hands=[[x+.27,.64,2.55],[x-.27,.64,2.57]];return p}
function sitBedP(o={}){const x=LIE.x,z=LIE.z;const p={x,z,yaw:Math.PI,py:.66,pitch:-.06,hunch:o.hunch??.16,hy:o.hy||0,hp:o.hp??.1,hr:o.hr||0,
    feet:[[x+.1,.63,z-.88],[x-.1,.63,z-.88]],knee:[[0,1,0],[0,1,0]],toe:[[0,1,-.3],[0,1,-.3]],elb:[[1,-.3,.2],[-1,-.3,.2]]};
  p.hands=[[x+.26,.7,z-.12],[x-.26,.7,z-.12]];return p}
// los brazos encima del edredón (camiseta de manga corta)
function armsDraw(g,K,J,cfg,lit,o={}){J.arms.forEach((a,j)=>{const m=vM(a.sh,a.el,.42);const P=v=>K.P(...v);const s0=P(a.sh),s1=P(m),s2=P(a.el),s3=P(a.wr),s4=P(a.ht);if(!s0||!s1||!s2||!s3||!s4)return;const S=K.F/s2[2]*(cfg.s||1);
  capS(g,s0,s1,S*.058,S*.052,cfg.top,lit(a.sh),[0,-.3]);capS(g,s1,s2,S*.043,S*.039,cfg.skin,lit(m),[0,-.3]);capS(g,s2,s3,S*.039,S*.03,cfg.skin,lit(a.el),[0,-.3]);capS(g,s3,s4,S*.033,S*.028,cfg.skin,lit(a.wr),[0,-.3]);
  if(o.palms>0)handBlood(g,K,a,o.palms,o.ir)})}
// tumbada: el cuello y los hombros (la camiseta), que el edredón tapa hasta el escote
function shouldersLie(g,K,J,cfg,lit,collar,ir){const up=J.up;const pts=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;const p=K.P(...vC(J.shC,up.R,Math.cos(a)*.23,up.F,Math.sin(a)*.09+.02,up.U,-.03));if(!p)return;pts.push(p)}
  g.fillStyle=rgbm(cfg.top,lit(J.shC)*.9);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  const a=K.P(...J.nb),b=K.P(...J.nt);if(a&&b){const s=K.F/a[2];capS(g,a,b,s*.05,s*.047,cfg.skin,lit(J.nb)*.95,[0,-.3]);
    const cl=K.P(...vC(J.nb,up.F,.03,up.U,-.02));if(cl){g.fillStyle=rgbm(cfg.top,lit(J.nb)*.7);g.beginPath();g.ellipse(cl[0],cl[1],s*.075,s*.025,0,0,7);g.fill()}}
  if(collar>0){const c=K.P(...vC(J.shC,up.F,.06,up.U,.02));if(c){const s=K.F/c[2];g.fillStyle=BLD(.7*clamp(collar),ir);g.beginPath();g.ellipse(c[0],c[1],s*(.06+.06*collar),s*(.03+.02*collar),0,0,7);g.fill()}}}
// ---------- el estado de la habitación en cada momento ----------
// rs: {mo,u,mode,clock,ir,lie,pose,B,tears,nose,mouthB,eyeB,lid,look,glow,duvet,palms,drips,stripped,era,cover,smear,hy}
const WALK=mkPath([[1.02,2.3],[1.05,1.7],[1.0,1.08]]);
const DRIPS=(()=>{const out=[];for(let i=0;i<34;i++){const d=i/33*WALK.L,p=WALK.at(d);out.push({x:p.x+(hash(i*3.3)-.5)*.16,z:p.z+(hash(i*5.1)-.5)*.1,r:.006+.012*hash(i*7.7)**2,d})}
  for(let i=0;i<14;i++)out.push({x:1.0+(hash(i*9.1)-.5)*.2,z:1.05+(hash(i*2.9)-.5)*.16,r:.008+.016*hash(i*4.4),d:WALK.L+.01});
  for(let i=0;i<10;i++)out.push({x:.92+(hash(i*6.6)-.5)*.14,z:2.3+(hash(i*8.2)-.5)*.2,r:.008+.014*hash(i*1.9),d:-.01});return out})();
// ---------- el mundo ----------
function roomWorld(rs,K){const env=roomEnv(rs.mode),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.4);const QB=[],Q=[];
  const fA=dFloorAlb(),fl=bakedWall('d17floor',fA,(i,j)=>[DX0+i/DFPX,0,DZ1-j/DFPX],env);
  QB.push({p:[[DX0,0,DZ1],[DX1,0,DZ1],[DX1,0,0],[DX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[DX0,0,DZ1],[DX1,0,DZ1],[DX0,0,0],[DX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('d17back',dBackAlb(),(i,j)=>[DX0+i/WPX,DHH-j/WPX,DZ1],[[DX0,DHH,DZ1],[DX1,DHH,DZ1],[DX0,0,DZ1],[DX1,0,DZ1]]);
  wall('d17left',dLeftAlb(),(i,j)=>[DX0,DHH-j/WPX,i/WPX],[[DX0,DHH,0],[DX0,DHH,DZ1],[DX0,0,0],[DX0,0,DZ1]]);
  wall('d17right',dRightAlb(),(i,j)=>[DX1,DHH-j/WPX,DZ1-i/WPX],[[DX1,DHH,DZ1],[DX1,DHH,0],[DX1,0,DZ1],[DX1,0,0]]);
  wall('d17ceil',dCeilAlb(),(i,j)=>[DX0+i/WPX,DHH,DZ1-j/WPX],[[DX0,DHH,DZ1],[DX1,DHH,DZ1],[DX0,DHH,0],[DX1,DHH,0]],-4);
  // la persiana de la ventana (de día entra luz entre las lamas)
  Q.push({p:[[DX1-.005,DWIN.y0,DWIN.z0],[DX1-.005,DWIN.y0,DWIN.z1],[DX1-.005,DWIN.y1,DWIN.z1]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>texQuad(g,K,[[DX1-.005,DWIN.y1,DWIN.z1],[DX1-.005,DWIN.y1,DWIN.z0],[DX1-.005,DWIN.y0,DWIN.z1],[DX1-.005,DWIN.y0,DWIN.z0]],200,230,x=>{
    const day=rs.mode==='day';x.fillStyle=day?'rgb(150,140,120)':'rgb(30,28,26)';x.fillRect(0,0,200,230);for(let y=0;y<230;y+=9){x.fillStyle=day?'rgba(255,250,230,.9)':'rgba(70,66,60,.9)';x.fillRect(0,y,200,6);x.fillStyle=day?'rgba(255,255,240,.95)':'rgba(10,10,10,.6)';x.fillRect(0,y+6,200,2)}},{L:rs.mode==='day'?1.15:lit([DX1,1.5,2.5])*.8,fk:0,fc:[0,0,0]})});
  // la puerta (cerrada)
  Q.push({p:[[DX0+.005,0,DDOOR.z0],[DX0+.005,0,DDOOR.z1],[DX0+.005,DDOOR.h,DDOOR.z1]],c:[0,0,0],a:0,bias:.03,f:(g,K)=>texQuad(g,K,[[DX0+.005,DDOOR.h,DDOOR.z0],[DX0+.005,DDOOR.h,DDOOR.z1],[DX0+.005,0,DDOOR.z0],[DX0+.005,0,DDOOR.z1]],160,400,x=>{x.fillStyle='rgb(200,194,180)';x.fillRect(0,0,160,400);x.strokeStyle='rgba(90,80,70,.5)';x.lineWidth=3;x.strokeRect(16,16,128,170);x.strokeRect(16,214,128,170);x.fillStyle='rgb(150,140,110)';x.fillRect(132,196,18,8)},{L:lit([DX0,1,1.3])*.95,fk:0,fc:[0,0,0]})});
  // la lámpara del techo (apagada)
  Q.push({p:[[0,DHH-.01,1.9],[.1,DHH-.01,1.9],[0,DHH-.01,2.0]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const c=K.P(0,DHH-.06,1.9);if(!c)return;const r=K.F*.18/c[2];g.fillStyle=rgbm([210,206,196],lit([0,2.3,1.9])*.9);g.beginPath();g.ellipse(c[0],c[1],r,r*.42,0,0,7);g.fill()}});
  // la cómoda y lo de encima; las mesillas, las lámparas y el radio-despertador
  boxQ(Q,DRS.x0,DRS.x1,0,DRS.h,DRS.z0,DRS.z1,[112,82,56],{bias:0});boxQ(Q,-1.7,-1.5,DRS.h,DRS.h+.2,2.25,2.4,[60,50,40],{bias:.02});boxQ(Q,-1.72,-1.48,DRS.h,DRS.h+.08,2.7,2.86,[90,40,40],{bias:.02});
  [NSL,NSR].forEach(n=>boxQ(Q,n.x0,n.x1,0,n.h,n.z0,n.z1,[104,76,52],{bias:.0}));
  [[-1.13,3.6],[1.16,3.62]].forEach(([x,z],i)=>{cylItem(Q,x,z,NSL.h,NSL.h+.22,.06,.03,[150,140,120],{lit,bias:.03});cylItem(Q,x,z,NSL.h+.2,NSL.h+.36,.13,.08,[226,216,190],{lit,top:false,bias:.04})});
  {const cx=1.02,cz=3.4,y=NSR.h;boxQ(Q,cx-.09,cx+.09,y,y+.09,cz,cz+.1,[36,36,38],{bias:.06});
    Q.push({p:[[cx-.08,y+.08,cz-.002],[cx+.08,y+.08,cz-.002],[cx+.08,y+.01,cz-.002]],c:[0,0,0],a:0,bias:.09,f:(g,K)=>texQuad(g,K,[[cx-.08,y+.08,cz-.003],[cx+.08,y+.08,cz-.003],[cx-.08,y+.01,cz-.003],[cx+.08,y+.01,cz-.003]],150,70,x=>{x.fillStyle='#0c0c0c';x.fillRect(0,0,150,70);x.fillStyle=rs.era==='26'?'rgba(120,200,255,.95)':'rgba(255,70,50,.98)';x.font='48px VT';x.textAlign='center';const s=hmsStr(rs.clock);x.fillText((s[0]==='0'?' '+s.slice(1,5):s.slice(0,5)),75,52)},false)});
    Q.push({p:[[cx,y+.05,cz-.01],[cx+.01,y+.05,cz-.01],[cx,y+.06,cz-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{const c=K.P(cx,y+.045,cz-.01);if(c)glowAt(g,c[0],c[1],K.F*.1/c[2],[255,255,255],ir?.3:.12)}})}
  if(rs.era==='26'){// en 2026: el móvil cargando en la mesilla de él y las gafas de ella
    Q.push({p:[[-1.1,NSL.h+.005,3.4],[-1.0,NSL.h+.005,3.4],[-1.0,NSL.h+.005,3.55]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{polyY(g,K,[[-1.15,3.38],[-1.07,3.38],[-1.07,3.54],[-1.15,3.54]],'rgb(20,20,22)',NSL.h+.008);const c=K.P(-1.08,NSL.h+.01,3.4);if(c)glowAt(g,c[0],c[1],K.F*.03/c[2],[255,255,255],.6)}})}
  // la cama: el somier, el colchón y el cabecero
  boxQ(Q,BED.x0,BED.x1,.1,.32,BED.z0,BED.z1,[110,80,54],{bias:-.02});[[BED.x0+.05,BED.z0+.05],[BED.x1-.05,BED.z0+.05]].forEach(([x,z])=>boxQ(Q,x-.03,x+.03,0,.1,z-.03,z+.03,[80,58,40],{bias:-.03}));
  boxQ(Q,BED.x0+.02,BED.x1-.02,.32,BED.top,BED.z0+.02,BED.z1-.02,rs.stripped?[196,190,178]:[214,212,206],{bias:-.01});
  boxQ(Q,BED.x0-.06,BED.x1+.06,0,1.12,BED.z1,BED.z1+.06,[96,70,46],{bias:0});boxQ(Q,BED.x0-.06,BED.x1+.06,1.12,1.16,BED.z1-.01,BED.z1+.07,[120,90,60],{bias:.01});
  // las gotas del suelo (cuando se levanta)
  if(rs.drips!=null){Q.push({p:[[0,.002,1],[1,.002,1],[1,.002,2]],c:[0,0,0],a:0,bias:-.5,nocull:1,f:(g,K)=>{DRIPS.forEach((d,i)=>{if(d.d>rs.drips)return;stainY(g,K,d.x,d.z,d.r,i*7.3,BLD(.9,ir),.003,1.2)})}})}
  // Marta en la cama (todo en un elemento, en orden: almohadas, pelo, manchas, edredón, cuerpo, brazos, cara)
  let JM=null;
  {const pose=rs.lie?lieP({hy:rs.hy??-.2,hp:rs.hp}):rs.sit?sitBedP({hy:rs.hy,hp:rs.hp,hunch:rs.hunch}):null;const JB=pose?skJoints(toP(pose),rs.cfg):null;JM=JB;
    Q.push({p:[[0,.6,2.6],[.5,.6,2.6],[0,.6,3.2]],c:[0,0,0],a:0,bias:.35,nocull:1,f:(g,K)=>{
      const hd=JB?JB.head:[LIE.x,.86,3.36];
      PILL.forEach((p,i)=>pillowDraw(g,K,p,lit,i===1&&JB&&rs.lie?hd:null,rs.stripped));
      // la sangre en la almohada (y, de la mañana, la del colchón)
      const st=rs.stain||0;if(st>0){const p=PILL[1],y=(x,z)=>pillowH(p,x,z)+.004,R0=.05+.12*Math.sqrt(Math.min(st,2.4)),sc=rs.lie?[hd[0]+.02,hd[2]+.05]:[.4,3.36];
        stainY(g,K,sc[0],sc[1],R0,13,BLD2(.62,ir),y,1.35,.006);stainY(g,K,sc[0],sc[1],R0*.72,13,BLD(.8,ir),y,1.35,.012);if(!rs.lie)[[.25,3.3,.035],[.55,3.45,.028],[.47,3.22,.02]].forEach(([x,z,r],i)=>stainY(g,K,x,z,r,90+i,BLD(.75,ir),y,1.1,.004))}
      if(rs.stripped){const yy=BED.top+.003;stainY(g,K,.34,3.15,.34,41,BLD2(.8,ir),yy,1.25);stainY(g,K,.36,3.2,.22,43,BLD(.9,ir),yy,1.3);stainY(g,K,.5,2.55,.12,47,BLD2(.75,ir),yy,1);stainY(g,K,.62,2.1,.07,49,BLD2(.7,ir),yy,1.3);return}
      // el pelo extendido sobre la almohada
      if(JB&&rs.lie){const hf=JB.hf,p=PILL[1],hc=vC(hd,hf.U,.06,hf.F,-.05);stainY(g,K,hc[0],hc[2],.12,5,rs.cfg.hair,(x,z)=>pillowH(p,x,z)+.006,1.3)}
      if(JB&&rs.lie)shouldersLie(g,K,JB,rs.cfg,lit,rs.collar||0,ir);
      duvetDraw(g,K,rs.duvet||{edge:ZE},lit,env,rs.era);
      // las palmas sangran sobre el edredón
      if(JB&&rs.palms>0&&rs.lie)[[LIE.x+.27,2.56],[LIE.x-.27,2.58]].forEach(([mx,mz],j)=>{const st2=rs.duvet||{edge:ZE},r=.02+.06*Math.sqrt(Math.min(rs.palms,2));stainY(g,K,mx,mz,r,61+j*5,BLD2(.6,ir),(x,z)=>duvetH(x,z,st2)+.004,1.2,.004);stainY(g,K,mx,mz,r*.65,61+j*5,BLD(.75,ir),(x,z)=>duvetH(x,z,st2)+.005,1.2,.008)});
      if(JB){const o={lit,hl:[0,-.3],noHead:1,noLegs:1,ir};if(!rs.lie)skDraw(g,K,JB,rs.cfg,Object.assign({},o,{zcut:{ax:1,z:.74,keep:'in'}}));
        if(!rs.lie){armsDraw(g,K,JB,rs.cfg,lit,{palms:rs.palms,ir});if(rs.collar>0)collarStain(g,K,JB,rs.collar,ir)}
        faceHead(g,K,JB.head,JB.hf,rs.cfg,lit(JB.head),faceOpts(rs,ir))}}})}
  // Marta de pie (se ha levantado)
  if(rs.pose){const J=skJoints(toP(rs.pose),rs.cfg);JM=J;Q.push(figItem16(J,rs.cfg,{lit:q=>Math.min(1.25,lit(q)),hl:[0,-.3],noHead:1,bias:.4,fingers:1,post:(g,K,J)=>{if(rs.collar>0)collarStain(g,K,J,rs.collar,ir);J.arms.forEach(a=>handBlood(g,K,a,rs.palms||0,ir));
    faceHead(g,K,J.head,J.hf,rs.cfg,Math.min(1.3,lit(J.head)),Object.assign(faceOpts(rs,ir),{hairBack:1}))}}))}
  rs.JM=JM;return {QB,Q,env,lit}}
function faceOpts(rs,ir){return {ir,lid:rs.lid||0,look:rs.look||null,glow:ir?(rs.glow||0):0,B:rs.B||0,tears:rs.tears||0,nose:rs.nose||0,mouthB:rs.mouthB||0,eyeB:rs.eyeB||0,mouth:rs.mouth||0,squint:rs.squint||0}}
const [RC1,rc1]=OFF(W,H);
function roomFrame(g,rs,K){const M=roomWorld(rs,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return M}
