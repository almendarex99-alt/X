// ================== EL BAÑO (videocámara en un trípode) ==================
// Baño de un piso (2,0 × 2,6 m, techo a 2,4). El espejo grande en la pared del fondo (z = 2,6) con una repisa de cristal debajo;
// Lucía en un taburete a ~45 cm del espejo. A la izquierda el lavabo de pie y el váter (con la lamparita encima de la cisterna,
// detrás de ella); a la derecha un ventanuco esmerilado, el toallero y el cesto de la ropa. La puerta, en la pared de delante (detrás
// de la cámara): solo se ve en el espejo. La videocámara está en un trípode detrás de ella, a la derecha; se ve reflejada en el espejo.
const BX0=-1.0,BX1=1.0,BZ1=2.6,BHH=2.4;
const MIR={x0:-.62,x1:.5,y0:.98,y1:1.9},ZM=BZ1-.012;
const SHF={x0:-.62,x1:.5,y:.9,z0:2.47};
const STOOL={x:-.14,z:1.98,h:.58,r:.17};
const LAMP={x:-.9,y:1.08,z:.95};
const DOOR={x0:-.95,x1:-.25,h:2.0};
const CAMB={x:.36,y:1.41,z:.52};
const CAM0=aimCam(CAMB,[-.06,1.12,2.6],900);
const CAMP=[CAMB.x,CAMB.y,CAMB.z];
const MCAM=[CAMB.x,CAMB.y,2*ZM-CAMB.z];   // la cámara reflejada (a dónde mira el reflejo cuando «mira a la cámara»)
const mref=p=>[p[0],p[1],2*ZM-p[2]];
// el proyector reflejado: lo que se ve en el espejo es el mundo con z → 2·ZM − z, visto desde la misma cámara
function mirrorK(K){const tr=(x,y,z)=>K.tr(x,y,2*ZM-z);return {c:Object.assign({},K.c,{z:2*ZM-K.c.z}),F:K.F,tr,pr:K.pr,P:(x,y,z)=>{const v=tr(x,y,z);return v[2]>.08?[...K.pr(v),v[2]]:null}}}
function cam3s(c,w,h){const cy=Math.cos(c.yaw||0),sy=Math.sin(c.yaw||0),cp=Math.cos(c.pitch||0),sp=Math.sin(c.pitch||0),F=c.F||980;
  const tr=(x,y,z)=>{const dx=x-c.x,dy=y-c.y,dz=z-c.z;const xr=dx*cy-dz*sy,z1=dx*sy+dz*cy;return [xr,dy*cp-z1*sp,dy*sp+z1*cp]};
  const pr=v=>[w/2+F*v[0]/v[2],h/2-F*v[1]/v[2]];return {c,F,tr,pr,P:(x,y,z)=>{const v=tr(x,y,z);return v[2]>.08?[...pr(v),v[2]]:null}}}
// ---------- la luz ----------
// b18on: el plafón del techo; b18lamp: solo la lamparita de la cisterna (40 W, detrás de ella); b18ir: modo noche de la cámara
function bathEnv(mode){const env={lights:[],amb:.04,fall:.3,tint:[1,1,1],max:1.45,mode};
  if(mode==='b18on'){env.lights.push({x:0,y:2.3,z:1.3,i:1.2,fall:.22});env.amb=.24}
  else if(mode==='b18lamp'){env.lights.push({x:LAMP.x,y:LAMP.y+.12,z:LAMP.z,i:1.05,fall:.75});env.amb=.05}
  else{env.lights.push(Object.assign(irLight(CAM0,1.7),{fall:.14,pw:1.1}));env.amb=.02;env.ir=1}return env}
// ---------- texturas ----------
// azulejo crema de 20 × 20 hasta 2 m con una cenefa a 1,35; encima, pintura
function tileWall(x,w,h,seed,o={}){const top=(o.top??2.0),Y=v=>(BHH-v)*WPX,ts=.2*WPX;x.fillStyle='rgb(226,224,214)';x.fillRect(0,0,w,h);
  for(let i=0;i<60;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*Y(top),r=20+hash(seed+i*2.2)*70,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(120,110,90,.06)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const y0=Y(top);for(let j=0;y0+j*ts<h;j++)for(let i=0;i*ts<w;i++){const v=hash(seed+i*3.1+j*7.7);x.fillStyle=`rgb(${222+v*10|0},${212+v*10|0},${188+v*8|0})`;x.fillRect(i*ts+1,y0+j*ts+1,ts-2,ts-2);
    const gl=x.createLinearGradient(i*ts,y0+j*ts,i*ts+ts,y0+j*ts+ts);gl.addColorStop(0,'rgba(255,255,250,.18)');gl.addColorStop(.5,'rgba(255,255,250,0)');gl.addColorStop(1,'rgba(0,0,0,.05)');x.fillStyle=gl;x.fillRect(i*ts+1,y0+j*ts+1,ts-2,ts-2)}
  x.fillStyle='rgba(150,140,120,.55)';for(let j=0;y0+j*ts<=h;j++)x.fillRect(0,y0+j*ts-1,w,2);for(let i=0;i*ts<=w;i++)x.fillRect(i*ts-1,y0,2,h-y0);
  // la cenefa (marrón y azul) y el canto del alicatado
  const cb=Y(1.43),ch=.08*WPX;x.fillStyle='rgb(120,84,60)';x.fillRect(0,cb,w,ch);x.fillStyle='rgb(70,96,128)';for(let i=0;i*ch<w;i++){x.beginPath();x.moveTo(i*ch,cb+ch/2);x.lineTo(i*ch+ch/2,cb+2);x.lineTo(i*ch+ch,cb+ch/2);x.lineTo(i*ch+ch/2,cb+ch-2);x.closePath();x.fill()}
  x.fillStyle='rgba(240,236,220,.8)';x.fillRect(0,cb,w,2);x.fillRect(0,cb+ch-2,w,2);x.fillStyle='rgb(200,196,186)';x.fillRect(0,y0-4,w,5);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,y0+1,w,2);
  // la humedad del techo
  for(let i=0;i<6;i++){const px=hash(seed+i*5.5)*w,r=40+hash(seed+i*2.9)*80,gr=x.createRadialGradient(px,0,0,px,0,r);gr.addColorStop(0,'rgba(120,110,80,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,0,2*r,r)}}
function bBackAlb(){return wallAlbedo('b18back',BX1-BX0,BHH,(x,w,h)=>{tileWall(x,w,h,11);const X=v=>(v-BX0)*WPX,Y=v=>(BHH-v)*WPX;
  // la sombra del marco del espejo en la pared y los dos tacos de la repisa
  x.fillStyle='rgba(60,50,40,.35)';x.fillRect(X(MIR.x0)-4,Y(MIR.y1)-4,X(MIR.x1)-X(MIR.x0)+8,Y(MIR.y0)-Y(MIR.y1)+8);
  x.fillStyle='rgb(170,170,166)';[SHF.x0+.06,SHF.x1-.06].forEach(v=>x.fillRect(X(v)-5,Y(SHF.y)-2,10,12));
  // el enchufe y el interruptor (a la derecha del espejo)
  x.fillStyle='rgb(236,234,226)';x.fillRect(X(.72),Y(1.25),.08*WPX,.08*WPX);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(X(.74),Y(1.21),3,3);x.fillRect(X(.775),Y(1.21),3,3)})}
function bLeftAlb(){return wallAlbedo('b18left',BZ1,BHH,(x,w,h)=>{tileWall(x,w,h,17);const X=z=>z*WPX,Y=v=>(BHH-v)*WPX;
  // la toalla de manos en su aro, encima del lavabo
  x.fillStyle='rgb(176,172,160)';x.beginPath();x.arc(X(1.8),Y(1.32),8,0,7);x.fill();x.fillStyle='rgb(150,170,190)';x.fillRect(X(1.8)-24,Y(1.3),48,70);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(X(1.8)-24,Y(1.3)+50,48,4)})}
function bRightAlb(){return wallAlbedo('b18right',BZ1,BHH,(x,w,h)=>{tileWall(x,w,h,23);const X=z=>(BZ1-z)*WPX,Y=v=>(BHH-v)*WPX;
  // el ventanuco (cristal esmerilado, de noche oscuro) y el toallero con la toalla de baño
  x.fillStyle='rgb(196,192,182)';x.fillRect(X(1.75)-8,Y(2.12)-8,X(1.15)-X(1.75)+16,Y(1.62)-Y(2.12)+16);x.fillStyle='rgb(40,46,56)';x.fillRect(X(1.75),Y(2.12),X(1.15)-X(1.75),Y(1.62)-Y(2.12));
  for(let i=0;i<300;i++){x.fillStyle=`rgba(120,130,140,${.08*hash(i*3.3)})`;x.fillRect(X(1.75)+hash(i)*(X(1.15)-X(1.75)),Y(2.12)+hash(i*2.2)*(Y(1.62)-Y(2.12)),3,3)}
  x.fillStyle='rgb(180,180,176)';x.fillRect(X(1.3),Y(1.12),X(.7)-X(1.3),5);x.fillStyle='rgb(200,150,120)';x.fillRect(X(1.25),Y(1.1),X(.78)-X(1.25),.55*WPX);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<5;i++)x.fillRect(X(1.25),Y(1.1)+10+i*11,X(.78)-X(1.25),2)})}
function bFrontAlb(){return wallAlbedo('b18front',BX1-BX0,BHH,(x,w,h)=>{tileWall(x,w,h,29);const X=v=>(BX1-v)*WPX,Y=v=>(BHH-v)*WPX;
  // el marco de la puerta y el hueco (la puerta y el pasillo se dibujan aparte)
  x.fillStyle='rgb(214,208,196)';x.fillRect(X(DOOR.x1)-9,Y(DOOR.h)-9,X(DOOR.x0)-X(DOOR.x1)+18,Y(0)-Y(DOOR.h)+9);x.clearRect(X(DOOR.x1),Y(DOOR.h),X(DOOR.x0)-X(DOOR.x1),Y(0)-Y(DOOR.h));
  // el interruptor junto a la puerta y un calendario de 1998
  x.fillStyle='rgb(236,234,226)';x.fillRect(X(-.12),Y(1.2),.08*WPX,.1*WPX);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X(-.12)+3,Y(1.2)+4,.08*WPX-6,.05*WPX);
  x.fillStyle='rgb(236,232,220)';x.fillRect(X(.62),Y(1.7),.3*WPX,.42*WPX);x.fillStyle='rgb(90,120,150)';x.fillRect(X(.62)+3,Y(1.7)+3,.3*WPX-6,.18*WPX);x.fillStyle='rgba(40,40,40,.5)';for(let j=0;j<5;j++)for(let i=0;i<7;i++)x.fillRect(X(.62)+4+i*4.5,Y(1.7)+.2*WPX+j*4,3,2)})}
function bCeilAlb(){return wallAlbedo('b18ceil',BX1-BX0,BZ1,(x,w,h)=>{x.fillStyle='rgb(230,228,220)';x.fillRect(0,0,w,h);for(let i=0;i<30;i++){const px=hash(i*3.1)*w,py=hash(i*5.3)*h,r=20+hash(i*7.1)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(120,110,80,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}})}
const BFPX=110;
function bFloorAlb(){return txc('b18floor',Math.round((BX1-BX0)*BFPX),Math.round(BZ1*BFPX),(x,w,h)=>{x.fillStyle='rgb(170,146,118)';x.fillRect(0,0,w,h);const ts=.33*BFPX;
  for(let j=0;j*ts<h;j++)for(let i=0;i*ts<w;i++){const v=hash(i*7.3+j*13.1);x.fillStyle=`rgb(${168+v*22|0},${142+v*18|0},${112+v*14|0})`;x.fillRect(i*ts+1.5,j*ts+1.5,ts-3,ts-3);
    for(let k=0;k<14;k++){x.fillStyle=`rgba(${hash(k+v)>.5?110:210},${hash(k+v)>.5?90:190},${hash(k+v)>.5?70:160},.18)`;const r=2+hash(k*3+v)*5;x.fillRect(i*ts+hash(k*1.7+v)*ts,j*ts+hash(k*2.9+v)*ts,r,r)}}
  const X=v=>(v-BX0)*BFPX,Z=v=>(BZ1-v)*BFPX;const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*BFPX,(z1-z0)*BFPX);x.restore()};
  sh(-1,.72,-.4,1.18,.45,8);sh(-1,1.6,-.55,2.04,.3,10);sh(.52,2.08,.92,2.5,.4,8);
  // la alfombrilla azul delante del taburete
  x.fillStyle='rgb(86,104,140)';x.fillRect(X(-.48),Z(1.85),X(.2)-X(-.48),Z(1.38)-Z(1.85));x.strokeStyle='rgba(220,220,230,.35)';x.lineWidth=3;x.strokeRect(X(-.45),Z(1.82),X(.17)-X(-.45),Z(1.41)-Z(1.82))})}
function boxQ(Q,x0,x1,y0,y1,z0,z1,c,o={}){cube(Q,S0E,x0,x1,y0,y1,z0,z1,c,o)}
// ---------- la videocámara en su trípode (solo se ve en el espejo) ----------
function camcorderItems(Q,env,lit){const {x,y,z}=CAMB,ir=!!env.ir;
  boxQ(Q,x-.05,x+.04,y-.055,y+.045,z-.2,z-.03,[44,44,48],{bias:.02});boxQ(Q,x-.075,x-.05,y+.01,y+.06,z-.19,z-.1,[30,30,32],{bias:.03});
  boxQ(Q,x-.025,x+.025,y-.12,y-.055,z-.15,z-.08,[34,34,36],{bias:.01});
  [[x-.3,z-.32],[x+.26,z-.3],[x+.02,z+.18]].forEach(([fx,fz])=>lineItem(Q,[[x,y-.12,z-.11],[lerp(x,fx,.5),y*.45,lerp(z-.11,fz,.5)],[fx,0,fz]],[40,40,42],.016,{bias:.02}));
  // el objetivo (de frente al espejo), el piloto rojo de grabación y, en modo noche, el foco de infrarrojos
  Q.push({p:[[x-.01,y,z],[x+.01,y,z],[x,y+.01,z]],c:[0,0,0],a:0,bias:.2,nocull:1,f:(g,K)=>{const c=K.P(x,y,z-.02);if(!c)return;const r=K.F*.034/c[2];
    g.fillStyle='rgb(26,26,28)';g.beginPath();g.arc(c[0],c[1],r*1.25,0,7);g.fill();const gr=g.createRadialGradient(c[0]-r*.3,c[1]-r*.3,0,c[0],c[1],r);gr.addColorStop(0,ir?'rgb(120,120,140)':'rgb(70,80,110)');gr.addColorStop(.5,'rgb(16,18,26)');gr.addColorStop(1,'rgb(4,4,6)');g.fillStyle=gr;g.beginPath();g.arc(c[0],c[1],r,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(c[0]-r*.35,c[1]-r*.35,r*.14,0,7);g.fill();
    const t=K.P(x+.03,y+.032,z-.03);if(t){glowAt(g,t[0],t[1],K.F*.03/t[2],[255,40,30],.9);g.fillStyle='rgb(255,80,60)';g.beginPath();g.arc(t[0],t[1],Math.max(1,K.F*.004/t[2]),0,7);g.fill()}
    if(ir){const e=K.P(x-.035,y-.035,z-.025);if(e)glowAt(g,e[0],e[1],K.F*.25/e[2],[255,255,255],.95)}}})}
// ---------- la puerta (detrás de la cámara) ----------
function doorItems(Q,rs,lit){const a=(rs.door||0)*1.25,hx=DOOR.x0,L=DOOR.x1-DOOR.x0,ex=hx+L*Math.cos(a),ez=L*Math.sin(a)+.004;
  // el pasillo a oscuras, detrás del hueco
  Q.push({p:[[DOOR.x0,0,-.02],[DOOR.x1,0,-.02],[DOOR.x1,DOOR.h,-.02],[DOOR.x0,DOOR.h,-.02]],c:[0,0,0],a:0,bias:-1,nocull:1,f:(g,K)=>texQuad(g,K,[[DOOR.x1,DOOR.h,-.02],[DOOR.x0,DOOR.h,-.02],[DOOR.x1,0,-.02],[DOOR.x0,0,-.02]],100,280,x=>{x.fillStyle='rgb(8,8,9)';x.fillRect(0,0,100,280);const gr=x.createLinearGradient(0,0,0,280);gr.addColorStop(0,'rgba(40,40,44,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,100,280)},false)});
  Q.push({p:[[hx,0,.004],[ex,0,ez],[ex,DOOR.h,ez]],c:[0,0,0],a:0,bias:.05,nocull:1,f:(g,K)=>texQuad(g,K,[[ex,DOOR.h,ez],[hx,DOOR.h,.004],[ex,0,ez],[hx,0,.004]],160,420,x=>{x.fillStyle='rgb(222,218,208)';x.fillRect(0,0,160,420);x.strokeStyle='rgba(120,110,96,.45)';x.lineWidth=3;x.strokeRect(18,18,124,180);x.strokeRect(18,222,124,180);x.fillStyle='rgb(176,160,110)';x.fillRect(16,206,26,8);x.beginPath();x.arc(30,214,7,0,7);x.fill()},{L:lit([-.6,1,.2])*.95,fk:0,fc:[0,0,0]})})}
// ---------- la cara y el cuerpo de Lucía (y lo del espejo) ----------
// fig: {pose, cfg, f (opciones de la cara)}
function figItems(Q,fig,lit,bias=.3,env){if(!fig)return null;const J=skJoints(toP(fig.pose),fig.cfg);const o=Object.assign({},fig.f||{});if(env&&env.lights[0]&&o.shade==null){const L0=env.lights[0];o.ldir=env.ir?vN(vS(CAMP,J.head)):vN([L0.x-J.head[0],L0.y-J.head[1],L0.z-J.head[2]]);o.shade=env.ir?.6:1}
  Q.push(figItem16(J,fig.cfg,{lit:q=>Math.min(1.3,lit(q)*(fig.lk||1)),hl:[0,-.3],noHead:1,bias,fingers:1,post:(g,K,J)=>faceHead(g,K,J.head,J.hf,fig.cfg,Math.min(1.35,lit(J.head)*(fig.lk||1)),Object.assign({hairBack:1},o))}));return J}
// sentada en el taburete; yaw 0 = mirando al espejo
function stoolP(o={}){const P=sitP(STOOL.x,STOOL.z,o.yaw||0,LUC,{py:.65,pitch:o.pitch??.08,hunch:o.hunch??.12,hp:o.hp??.02,hy:o.hy||0,hr:o.hr||0});if(o.hands)P.hands=o.hands;if(o.elb)P.elb=o.elb;return P}
// ---------- el mundo ----------
// pass: 'main' (lo que ve la cámara) o 'mir' (el mundo que se refleja: sin la pared del espejo, con la pared de delante, la puerta y la cámara)
function bathWorld(rs,env,pass){const lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.4),QB=[],Q=[],M=pass==='mir';
  const fA=bFloorAlb(),fl=bakedWall('b18floor',fA,(i,j)=>[BX0+i/BFPX,0,BZ1-j/BFPX],env);
  QB.push({p:[[BX0,0,BZ1],[BX1,0,BZ1],[BX1,0,0],[BX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,0,BZ1],[BX1,0,BZ1],[BX0,0,0],[BX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  if(!M)wall('b18back',bBackAlb(),(i,j)=>[BX0+i/WPX,BHH-j/WPX,BZ1],[[BX0,BHH,BZ1],[BX1,BHH,BZ1],[BX0,0,BZ1],[BX1,0,BZ1]]);
  if(M)wall('b18front',bFrontAlb(),(i,j)=>[BX1-i/WPX,BHH-j/WPX,0],[[BX1,BHH,0],[BX0,BHH,0],[BX1,0,0],[BX0,0,0]]);
  wall('b18left',bLeftAlb(),(i,j)=>[BX0,BHH-j/WPX,i/WPX],[[BX0,BHH,0],[BX0,BHH,BZ1],[BX0,0,0],[BX0,0,BZ1]]);
  wall('b18right',bRightAlb(),(i,j)=>[BX1,BHH-j/WPX,BZ1-i/WPX],[[BX1,BHH,BZ1],[BX1,BHH,0],[BX1,0,BZ1],[BX1,0,0]]);
  wall('b18ceil',bCeilAlb(),(i,j)=>[BX0+i/WPX,BHH,BZ1-j/WPX],[[BX0,BHH,BZ1],[BX1,BHH,BZ1],[BX0,BHH,0],[BX1,BHH,0]],-4);
  // el plafón del techo
  Q.push({p:[[0,BHH-.01,1.25],[.1,BHH-.01,1.25],[0,BHH-.01,1.35]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const c=K.P(0,BHH-.04,1.3);if(!c)return;const r=K.F*.16/c[2];const on=rs.mode==='b18on';
    g.fillStyle=on?'rgb(255,250,236)':rgbm([220,216,206],lit([0,2.3,1.3])*.9);g.beginPath();g.ellipse(c[0],c[1],r,r*.4,0,0,7);g.fill();if(on)glowAt(g,c[0],c[1],r*3,[255,240,210],.5)}});
  // la repisa de cristal y lo que hay encima (el vaso con los cepillos, el temporizador de cocina, el cepillo del pelo, la colonia)
  boxQ(Q,SHF.x0,SHF.x1,SHF.y,SHF.y+.012,SHF.z0,BZ1,[196,206,200],{bias:.02});
  cylItem(Q,-.48,2.54,SHF.y+.012,SHF.y+.11,.032,.036,[196,206,206],{lit,bias:.05});
  [[-.49,[200,60,60]],[-.47,[60,110,200]],[-.485,[240,200,60]]].forEach(([x0,col],i)=>lineItem(Q,[[x0,SHF.y+.06,2.54],[x0+.008*(i-1),SHF.y+.14,2.54+.004*i],[x0+.014*(i-1),SHF.y+.19,2.545]],col,.009,{bias:.07}));
  cylItem(Q,.32,2.54,SHF.y+.012,SHF.y+.075,.04,.036,[236,234,228],{lit,bias:.05,topCol:[250,250,248],post:(g,K,L)=>{const c=K.P(.32,SHF.y+.045,2.5);if(!c)return;g.fillStyle='rgba(20,20,20,.75)';g.font=`${Math.max(4,K.F*.016/c[2])|0}px VT`;g.textAlign='center';g.fillText('·10·',c[0],c[1])}});
  boxQ(Q,-.16,.02,SHF.y+.012,SHF.y+.035,2.5,2.57,[90,60,44],{bias:.05});
  cylItem(Q,.12,2.55,SHF.y+.012,SHF.y+.12,.022,.018,[150,190,170],{lit,bias:.05});
  // el lavabo de pie con su grifo
  cylItem(Q,-.78,1.8,0,.72,.07,.09,[232,230,224],{lit,bias:.0});boxQ(Q,BX0,-.55,.72,.84,1.56,2.04,[236,234,228],{bias:.01});
  Q.push({p:[[-.98,.86,1.8],[-.9,.86,1.8],[-.9,.98,1.8]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const a=K.P(-.95,.84,1.8),b=K.P(-.95,.96,1.8),c=K.P(-.84,.95,1.8);if(!a||!b||!c)return;g.strokeStyle=rgbm([190,190,196],lit([-.9,.9,1.8])*1.1);g.lineWidth=Math.max(1.5,K.F*.022/a[2]);g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.stroke()}});
  // el váter (la cisterna contra la pared) y la lamparita encima
  boxQ(Q,BX0,-.8,.4,.8,.74,1.16,[234,232,226],{bias:.01});boxQ(Q,-.8,-.4,.32,.42,.78,1.12,[236,234,228],{bias:.02});cylItem(Q,-.62,.95,0,.32,.15,.17,[228,226,220],{lit,bias:.0});
  cylItem(Q,LAMP.x,LAMP.z,.8,LAMP.y,.05,.025,[110,90,70],{lit,bias:.04});
  Q.push({p:[[LAMP.x-.1,LAMP.y,LAMP.z],[LAMP.x+.1,LAMP.y,LAMP.z],[LAMP.x,LAMP.y+.2,LAMP.z]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const a=K.P(LAMP.x,LAMP.y+.2,LAMP.z),b=K.P(LAMP.x,LAMP.y,LAMP.z);if(!a||!b)return;const s=K.F/b[2],on=rs.mode==='b18lamp'&&(rs.lampK??1)>0;
    g.fillStyle=on?'rgb(255,226,170)':rgbm([200,190,160],lit([LAMP.x,LAMP.y+.1,LAMP.z])*.8);g.beginPath();g.moveTo(a[0]-s*.07,a[1]);g.lineTo(a[0]+s*.07,a[1]);g.lineTo(b[0]+s*.12,b[1]);g.lineTo(b[0]-s*.12,b[1]);g.closePath();g.fill();
    if(on){glowAt(g,b[0],b[1],s*.35,[255,200,140],.55*(rs.lampK??1));g.fillStyle='rgba(255,250,230,.9)';g.beginPath();g.ellipse(b[0],b[1],s*.11,s*.02,0,0,7);g.fill()}}});
  // a la derecha: el cesto de mimbre
  cylItem(Q,.72,2.3,0,.55,.17,.19,[170,140,100],{lit,bias:0,topCol:[120,100,70]});
  // el taburete de madera
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>lineItem(Q,[[STOOL.x+a*.1,STOOL.h-.02,STOOL.z+b*.1],[STOOL.x+a*.12,.25,STOOL.z+b*.12],[STOOL.x+a*.14,0,STOOL.z+b*.14]],[120,86,56],.025,{bias:-.02}));
  cylItem(Q,STOOL.x,STOOL.z,STOOL.h-.04,STOOL.h,STOOL.r,STOOL.r,[150,108,70],{lit,bias:-.01,topCol:[170,126,84]});
  if(M){camcorderItems(Q,env,lit);doorItems(Q,rs,lit)}
  // las figuras: en el paso principal, la que está en el baño; en el espejo, lo que se refleja (que no siempre es lo mismo)
  const J=figItems(Q,M?rs.mir:rs.real,lit,.3,env);if(M&&rs.mir2)figItems(Q,rs.mir2,lit,.32,env);
  return {QB,Q,env,lit,J}}
// ---------- el espejo ----------
const [MR,mr]=OFF(W,H);
// manchas de azogue (el espejo es viejo): puntos negros en los bordes
const MSPOT=(()=>{const [c,x]=OFF(560,460);for(let i=0;i<90;i++){const e=hash(i*3.3),side=hash(i*5.1);let px,py;if(side<.5){px=hash(i*7.7)*560;py=e<.5?hash(i*1.9)*34:460-hash(i*1.9)*40}else{py=hash(i*7.7)*460;px=e<.5?hash(i*1.9)*30:560-hash(i*1.9)*30}
  const r=1+5*hash(i*9.9)**2;x.fillStyle=`rgba(20,18,16,${.3+.5*hash(i*2.1)})`;x.beginPath();x.ellipse(px,py,r*1.4,r,hash(i)*3,0,7);x.fill()}
  for(let i=0;i<5;i++){const px=hash(i*4.4)*560,py=440-hash(i*2.4)*24,r=18+20*hash(i*6.1),gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(30,26,22,.55)');gr.addColorStop(1,'rgba(30,26,22,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}return c})();
// la huella de una mano en el cristal (grasa: se ve al darle la luz)
function palmPrint(x,cx,cy,s,a,seed){if(a<=0)return;x.save();x.globalAlpha=clamp(a)*.18;x.fillStyle='rgba(235,235,225,.5)';x.filter=`blur(${2*s}px)`;x.beginPath();x.ellipse(cx,cy,34*s,40*s,0,0,7);x.fill();
  [[-27,-62,10,30],[-9,-74,10,34],[9,-72,10,33],[26,-60,9,27],[-44,-14,9,24]].forEach(([dx,dy,w,h],i)=>{x.beginPath();x.ellipse(cx+dx*s,cy+dy*s,w*s,h*s,(i===4?-.8:0)+(hash(seed+i)-.5)*.2,0,7);x.fill()});
  x.filter='none';x.strokeStyle='rgba(255,255,250,.18)';x.lineWidth=1.5*s;for(let i=0;i<9;i++){x.beginPath();x.ellipse(cx,cy,(10+i*3)*s,(12+i*3.4)*s,0,3.6,5.9);x.stroke()}x.restore()}
function mirrorItem(Q,rs,env){const ir=!!env.ir;Q.push({p:[[MIR.x0,MIR.y0,ZM],[MIR.x1,MIR.y0,ZM],[MIR.x1,MIR.y1,ZM],[MIR.x0,MIR.y1,ZM]],c:[0,0,0],a:0,bias:.02,nocull:1,f:(g,K)=>{
  const C=[[MIR.x0,MIR.y1],[MIR.x1,MIR.y1],[MIR.x1,MIR.y0],[MIR.x0,MIR.y0]].map(([x,y])=>K.P(x,y,ZM));if(C.some(p=>!p))return;
  // el canto del espejo (biselado, un poco más grande)
  const E=[[MIR.x0-.012,MIR.y1+.012],[MIR.x1+.012,MIR.y1+.012],[MIR.x1+.012,MIR.y0-.012],[MIR.x0-.012,MIR.y0-.012]].map(([x,y])=>K.P(x,y,ZM+.004));
  if(!E.some(p=>!p)){g.fillStyle=rgbm([200,206,204],lightAt(env,0,1.4,ZM)*.9);g.beginPath();E.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
  g.save();g.beginPath();C.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();
  const sh=rs.mshake||0,fi=Math.floor((rs.t||0)*40);const jx=sh?(hash(fi)-.5)*24*sh:0,jy=sh?(hash(fi+.5)-.5)*14*sh:0;g.drawImage(MR,jx,jy);
  // el cristal: algo verdoso, un velo y el brillo
  g.fillStyle=ir?'rgba(0,0,0,.12)':'rgba(30,44,38,.12)';g.fillRect(0,0,W,H);
  const bb=C.reduce((a,p)=>[Math.min(a[0],p[0]),Math.min(a[1],p[1]),Math.max(a[2],p[0]),Math.max(a[3],p[1])],[1e9,1e9,-1e9,-1e9]);
  const sg=g.createLinearGradient(bb[0],bb[1],bb[2],bb[3]);sg.addColorStop(0,'rgba(255,255,255,.05)');sg.addColorStop(.45,'rgba(255,255,255,0)');sg.addColorStop(.6,'rgba(255,255,255,.035)');sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.fillRect(bb[0],bb[1],bb[2]-bb[0],bb[3]-bb[1]);
  g.restore();
  // las manchas del azogue y las huellas, pegadas al cristal
  texQuad(g,K,[[MIR.x0,MIR.y1,ZM-.001],[MIR.x1,MIR.y1,ZM-.001],[MIR.x0,MIR.y0,ZM-.001],[MIR.x1,MIR.y0,ZM-.001]],560,460,x=>{x.drawImage(MSPOT,0,0);
    const L=ir?1.6:clamp(lightAt(env,0,1.3,2.3)*1.4,.2,1.2);(rs.prints||[]).forEach((p,i)=>palmPrint(x,(p[0]-MIR.x0)/(MIR.x1-MIR.x0)*560,(MIR.y1-p[1])/(MIR.y1-MIR.y0)*460,p[2]||1,p[3]*L*.8,i*7))},false);
  // el foco de infrarrojos de la cámara, reflejado: un sol blanco
  if(ir){const e=K.P(CAMB.x-.035,CAMB.y-.035,2*ZM-CAMB.z+.025);if(e){g.save();g.beginPath();C.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();glowAt(g,e[0],e[1],K.F*.5/e[2],[255,255,255],.9);glowAt(g,e[0],e[1],K.F*.12/e[2],[255,255,255],1);g.restore()}}}})}
// ---------- un fotograma del baño ----------
function bathFrame(g,rs,K){const env=bathEnv(rs.mode);
  // 1) lo que refleja el espejo (antes, para no anidar drawWorld)
  const Km=mirrorK(K),Mw=bathWorld(rs,env,'mir');mr.setTransform(1,0,0,1,0,0);mr.fillStyle='#000';mr.fillRect(0,0,W,H);drawWorld(mr,Km,Mw.QB,env);drawWorld(mr,Km,Mw.Q,env);
  // 2) el baño
  const Bw=bathWorld(rs,env,'main');mirrorItem(Bw.Q,rs,env);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,Bw.QB,env);drawWorld(g,K,Bw.Q,env);
  rs.J=Bw.J;rs.Jm=Mw.J;return {env}}
// ---------- la imagen de la videocámara (Hi8 de 1998) ----------
const [CC,cc]=OFF(W,H);
// o: gain (poca luz: más brillo y más grano), ir (modo noche verde), flash (exposición automática), black (sin imagen)
function camc(g,src,t,o={}){const fi=Math.floor(t*25),gain=o.gain??1,ir=!!o.ir;
  g.save();g.filter=ir?`grayscale(1) blur(.9px) contrast(1.25) brightness(${1.05*gain})`:`blur(.8px) saturate(${o.sat??.78}) contrast(${o.con??1.1}) brightness(${gain})`;g.drawImage(src,0,0,W,H);g.filter='none';
  // el color se corre a la derecha (croma de vídeo)
  if(!ir){g.globalAlpha=.22;g.globalCompositeOperation='screen';g.filter='blur(3px) saturate(1.6)';g.drawImage(src,5,0,W,H);g.filter='none';g.globalCompositeOperation='source-over';g.globalAlpha=1}
  g.globalCompositeOperation='multiply';g.fillStyle=ir?'rgb(120,255,140)':(o.tint||'rgb(255,236,206)');g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  if(ir){g.globalCompositeOperation='screen';g.fillStyle='rgba(10,40,14,.5)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  else{g.globalCompositeOperation='screen';g.fillStyle=`rgba(26,20,30,${.35+.25*(gain-1)})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  // el grano (más cuanto menos luz)
  const nz=(o.noise??.12)*(ir?1.5:1)*(1+.9*(gain-1));g.globalAlpha=clamp(nz,0,.6);g.globalCompositeOperation='overlay';g.drawImage(NZ11[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.drawImage(NZ11[(fi+1)%4],(hash(fi*2)*40)|0,(hash(fi+.7)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(o.black>0){g.fillStyle=`rgba(0,0,0,${o.black})`;g.fillRect(0,0,W,H);g.globalAlpha=.35*o.black;g.globalCompositeOperation='screen';g.drawImage(NZ11[(fi+2)%4],0,0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  g.fillStyle='rgba(0,0,0,.08)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.5);
  // la franja de abajo (cambio de cabezas) y, a veces, una línea de tracking
  const hy=H-26;g.drawImage(g.canvas,0,hy,W,26,14+(hash(fi)-.5)*12,hy,W,26);g.fillStyle='rgba(240,240,240,.08)';g.fillRect(0,hy+8,W,3);
  if(hash(fi*1.31)>.94||o.track>0){const y=(o.track>0?(t*900)%H:hash(fi*3.1)*H)|0,hh=o.track>0?40+80*o.track:12;g.drawImage(g.canvas,0,y,W,hh,(hash(fi)-.5)*40*(1+3*(o.track||0)),y,W,hh);g.fillStyle=`rgba(255,255,255,${.08+.2*(o.track||0)})`;g.fillRect(0,y+hh*.4,W,2+4*(o.track||0))}
  if(o.flash>0){g.fillStyle=`rgba(255,250,236,${o.flash})`;g.fillRect(0,0,W,H)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.24,W/2,H*.5,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// el rótulo de la videocámara: REC, SP, el contador de cinta, la batería, la fecha y la hora (abajo); NIGHT en modo noche
function camOSD(g,t,tape,o={}){g.save();g.font='58px VT';g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=5;const wc='rgba(246,246,240,.94)';g.fillStyle=wc;g.textAlign='left';
  g.fillStyle='rgba(240,40,30,.95)';g.beginPath();g.arc(86,243,12,0,7);g.fill();g.fillStyle=wc;g.fillText('REC',110,262);g.fillText('SP',70,316);if(o.ir){g.fillText('NIGHT',70,370)}
  g.textAlign='right';g.fillText(cntStr(tape),W-70,262);
  // la batería
  const bx=W-170,by=286;g.strokeStyle=wc;g.lineWidth=4;g.strokeRect(bx,by,86,34);g.fillRect(bx+86,by+10,8,14);const n=o.batt??3;for(let i=0;i<n;i++)g.fillRect(bx+7+i*26,by+7,20,20);
  g.textAlign='left';g.fillText('14. 3.1998',70,1736);g.fillText(clkStr(tape),70,1792);
  if(o.zoom>1.05){const zx=W-330,zy=1760;g.textAlign='left';g.fillText('W',zx,zy);g.fillText('T',zx+230,zy);g.fillRect(zx+36,zy-20,184,4);const k=clamp((o.zoom-1)/9);g.fillRect(zx+36+k*176,zy-34,8,32)}
  g.restore()}
