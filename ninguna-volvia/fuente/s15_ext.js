// ================== CAM 1: LA PUERTA DE LA CASA (desde la borda, a 9 m) ==================
// Casa de piedra del Pirineo: fachada en z = 9 (x de -2,4 a 3,4), puerta de tablones en el centro, ventana con contraventanas a la
// derecha y un ventanuco de la falsa a la izquierda; tejado de losa a dos aguas (cumbrera paralela a la fachada) y chimenea de piedra
// con losa encima. A la derecha, la leñera: un tejadillo sobre dos postes y la pila de troncos. A la izquierda y detrás, el bosque de abetos.
// La cámara está en la pared de la borda, a 3 m de altura. Las huellas son marcas en la nieve que se quedan hasta que vuelve a nevar.
const HX0=-2.4,HX1=3.4,HZ=9.0,EAVE=3.3,RIDGE=5.55,RZ=12.2,EZ=8.55,FH=3.6;
const roofY=z=>EAVE+.12+(z-EZ)*(RIDGE-EAVE)/(RZ-EZ);
const DOOR1={x0:-.45,x1:.45,y1:2.0};
const WIN1={x0:1.5,x1:2.3,y0:1.0,y1:1.85},FALSA={x0:-1.55,x1:-1.05,y0:2.55,y1:2.95};
const CHIM={x0:1.95,x1:2.65,z0:10.7,z1:11.3,y1:6.3};
const SMOKE_P=[2.3,6.45,11.0];
const SHED={x0:3.5,x1:5.05,z0:7.9,z1:9.0,yf:1.95,yb:2.45};
const PILE={x0:3.68,x1:4.88,z:8.32,y1:1.44,r:.088};
const CAM1B={x:.7,y:3.4,z:.8};
const CAM1=aimCam(CAM1B,[.75,2.2,9.0],930);
const S0E=sec(0,0,0,0);
// ---------- luz ----------
function env1(mode){const env={lights:[],amb:.95,fall:.06,tint:[1,1,1],max:1.5,mode};
  if(mode==='dusk')env.amb=.36;
  else if(mode==='ir'){env.lights.push(Object.assign(irLight(CAM1,3.4),{fall:.045,pw:1.6}));env.amb=.012;env.ir=1}
  return env}
// ---------- ruido suave del mundo (para que las texturas encajen entre trozos) ----------
function vnoise(x,z,s){const xi=Math.floor(x),zi=Math.floor(z),fx=x-xi,fz=z-zi,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);const h=(a,b)=>hash(a*12.9898+b*78.233+s*37.719);
  return lerp(lerp(h(xi,zi),h(xi+1,zi),u),lerp(h(xi,zi+1),h(xi+1,zi+1),u),v)}
const fbm=(x,z,s)=>vnoise(x,z,s)*.55+vnoise(x*2.3,z*2.3,s+1)*.3+vnoise(x*5.1,z*5.1,s+2)*.15;
// ---------- el suelo: nieve (o tierra helada antes de nevar) en bandas de profundidad, horneado con la luz ----------
const GBANDS=[[1.2,4,-2.6,4.2,44],[4,7,-3.6,6.2,36],[7,10,-4.6,8.2,28],[10,15,-7.2,11.4,18],[15,24,-11.5,16.5,10],[24,42,-19,27,5]];
function groundAlb(b,snow,yr){const [z0,z1,x0,x1,ppm]=b,w=Math.round((x1-x0)*ppm),h=Math.round((z1-z0)*ppm);
  return txc(`gnd_${z0}_${snow}_${yr}`,w,h,(x)=>{const d=x.createImageData(w,h),a=d.data;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x0+(i+.5)/ppm,Z=z1-(j+.5)/ppm,o=(j*w+i)*4;let v;
      if(snow){v=236+(fbm(X*.35,Z*.35,3)-.5)*18+(fbm(X*1.7,Z*1.7,7)-.5)*7;
        // ondas del viento y el borde de la nieve bajo el alero (menos nieve, más oscuro)
        v+=Math.sin(X*2.1+Z*.7+fbm(X*.5,Z*.5,9)*6)*2.2;if(Z>8.5&&Z<9.05&&X>HX0-.1&&X<HX1+.1)v-=26*clamp((Z-8.5)/.4);
        if(X>SHED.x0-.1&&X<SHED.x1+.1&&Z>SHED.z0+.1&&Z<SHED.z1)v-=60;if(hash(i*7.31+j*3.17+z0)>.996)v+=14}
      else{const gr=fbm(X*.8,Z*.8,4);v=84+(gr-.5)*40+(hash(i*1.7+j*9.3+z0)-.5)*22;
        // el camino pisado de la puerta a la leñera y a la carretera, y restos de nieve vieja a la sombra
        const dP=Math.min(Math.hypot(X-1.8,(Z-8.0)*1.6)-1.9<0?Math.abs(Math.hypot(X-1.8,(Z-8.0)*1.6)-1.9):9,Math.abs((X-.25)-(8.6-Z)*.35)*(Z<8.7?1:9));
        if(dP<.35)v+=18*(1-dP/.35);const old=fbm(X*.6,Z*.6,11);if(old>.62||(Z>8.4&&Z<9.0&&old>.42))v=lerp(v,205,clamp((old-.5)*4))}
      if(yr)v-=4;v=clamp(v,0,255);a[o]=v;a[o+1]=v;a[o+2]=v*(snow?1.01:.96);a[o+3]=255}
    x.putImageData(d,0,0)})}
function groundItems(QG,env,snow,yr){GBANDS.forEach(b=>{const [z0,z1,x0,x1,ppm]=b,alb=groundAlb(b,snow,yr);
  const bk=bakedWall(`g${z0}_${snow}_${yr}`,alb,(i,j)=>[x0+i/ppm,0,z1-j/ppm],env);
  QG.push({p:[[x0,0,z1],[x1,0,z1],[x1,0,z0],[x0,0,z0]],c:[0,0,0],a:0,nocull:1,bias:0,f:(g,K)=>texQuad(g,K,[[x0,0,z1],[x1,0,z1],[x0,0,z0],[x1,0,z0]],bk.width,bk.height,x=>x.drawImage(bk,0,0),false)})})}
// ---------- la fachada: mampostería con cal, esquinas de sillar, dintel de piedra ----------
const FPX=90;
function facadeAlb(yr){const w=Math.round((HX1-HX0)*FPX),h=Math.round(FH*FPX);return txc('fac'+yr,w,h,(x)=>{
  x.fillStyle=yr?'rgb(150,146,136)':'rgb(166,160,148)';x.fillRect(0,0,w,h);
  // piedras irregulares
  let sd=11;for(let row=0;row<26;row++){let px=-hash(row*3.3)*40;const y=row*h/26;while(px<w){const sw=30+hash(sd++)*60,sh=h/26*(.8+hash(sd++)*.5),c=118+hash(sd++)*50;
    x.fillStyle=`rgb(${c|0},${(c*.97)|0},${(c*.9)|0})`;x.beginPath();x.ellipse(px+sw/2,y+sh/2,sw/2-2,sh/2-1.5,(hash(sd++)-.5)*.2,0,7);x.fill();
    x.fillStyle=`rgba(0,0,0,${.1+hash(sd++)*.12})`;x.beginPath();x.ellipse(px+sw/2+2,y+sh/2+2,sw/2-3,sh/2-2,0,0,Math.PI);x.fill();px+=sw+2+hash(sd++)*5}}
  // cal antigua (manchas claras) y churretones bajo el alero
  for(let i=0;i<40;i++){const px=hash(i*5.1)*w,py=hash(i*2.9)*h,r=30+hash(i*7.7)*90,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(225,220,205,${yr?.12:.3})`);gr.addColorStop(1,'rgba(225,220,205,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<30;i++){const px=hash(i*9.3)*w,l=20+hash(i*4.4)*(yr?140:70);x.fillStyle=`rgba(40,36,30,${.06+hash(i)*.08})`;x.fillRect(px,0,3+hash(i*2)*5,l)}
  // esquinas de sillar
  [[0,1],[w-34,-1]].forEach(([qx])=>{for(let k=0;k<9;k++){const y=k*h/9,big=k%2;x.fillStyle=`rgb(${150+hash(k*3+qx)*30|0},${146+hash(k*3+qx)*28|0},${136+hash(k*3+qx)*24|0})`;x.fillRect(qx-(big&&qx?22:0),y+2,34+(big?22:0),h/9-4)}});
  // puerta: jambas y dintel de piedra
  const dx0=(DOOR1.x0-HX0)*FPX,dx1=(DOOR1.x1-HX0)*FPX,dyT=(FH-DOOR1.y1)*FPX;
  x.fillStyle='rgb(176,170,156)';x.fillRect(dx0-16,dyT-26,dx1-dx0+32,26);x.fillRect(dx0-14,dyT,14,h-dyT);x.fillRect(dx1,dyT,14,h-dyT);
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;x.strokeRect(dx0-16,dyT-26,dx1-dx0+32,26);
  // ventana: marco de piedra
  const wx0=(WIN1.x0-HX0)*FPX,wx1=(WIN1.x1-HX0)*FPX,wy0=(FH-WIN1.y1)*FPX,wy1=(FH-WIN1.y0)*FPX;x.fillStyle='rgb(176,170,156)';x.fillRect(wx0-12,wy0-14,wx1-wx0+24,wy1-wy0+28);
  x.fillStyle='rgb(150,146,136)';x.fillRect(wx0-18,wy1+4,wx1-wx0+36,12);
  // ventanuco de la falsa
  const fx0=(FALSA.x0-HX0)*FPX,fx1=(FALSA.x1-HX0)*FPX,fy0=(FH-FALSA.y1)*FPX,fy1=(FH-FALSA.y0)*FPX;x.fillStyle='rgb(14,12,10)';x.fillRect(fx0,fy0,fx1-fx0,fy1-fy0);
  x.fillStyle='rgb(70,56,40)';for(let k=1;k<4;k++)x.fillRect(fx0+k*(fx1-fx0)/4-2,fy0,4,fy1-fy0);x.strokeStyle='rgb(160,154,142)';x.lineWidth=6;x.strokeRect(fx0-3,fy0-3,fx1-fx0+6,fy1-fy0+6);
  // el zócalo húmedo
  const gr=x.createLinearGradient(0,h-60,0,h);gr.addColorStop(0,'rgba(30,28,24,0)');gr.addColorStop(1,'rgba(30,28,24,.35)');x.fillStyle=gr;x.fillRect(0,h-60,w,60)})}
// la puerta: tablones con herrajes
function doorAlbE(x,w,h,yr){x.fillStyle=yr?'rgb(84,70,54)':'rgb(96,74,52)';x.fillRect(0,0,w,h);for(let i=0;i<5;i++){const px=i*w/5;x.fillStyle=`rgba(0,0,0,${.18+hash(i*3.1)*.12})`;x.fillRect(px,0,3,h);
  for(let k=0;k<30;k++){x.fillStyle=`rgba(${hash(i*9+k)>.5?20:140},${hash(i*9+k)>.5?14:110},10,.08)`;x.fillRect(px+4+hash(i*7+k*1.3)*(w/5-8),hash(k*3.3+i)*h,2,20+hash(k)*60)}}
  x.fillStyle='rgb(30,28,26)';[.14,.82].forEach(k=>{x.fillRect(0,h*k,w*.72,h*.035);x.beginPath();x.arc(w*.72,h*(k+.0175),h*.022,0,7);x.fill()});
  x.beginPath();x.arc(w*.85,h*.5,w*.045,0,7);x.fill();x.fillStyle='rgb(20,18,16)';x.fillRect(w*.83,h*.56,w*.04,h*.05);
  if(yr){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,h*.9,w,h*.1)}}
// la pila de leña vista de frente: las testas de los troncos (fila de arriba incompleta según los que quedan)
function pileFace(x,w,h,top,lifted){x.fillStyle='rgb(26,20,14)';x.fillRect(0,0,w,h);const rows=8,rr=h/rows/2;
  for(let r=0;r<rows;r++){const n=7,y=h-(r+.5)*h/rows;for(let i=0;i<n;i++){if(r===rows-1&&(i>=top||(lifted&&lifted.includes(i))))continue;const cx=(i+.5+(r%2?.3:-.1))*w/n,rad=rr*(.82+hash(r*7+i)*.2);
    if(cx+rad>w)continue;x.fillStyle=`rgb(${150+hash(r*3+i)*40|0},${120+hash(r*3+i)*30|0},${86+hash(r*5+i)*20|0})`;x.beginPath();x.arc(cx,y,rad,0,7);x.fill();
    x.strokeStyle='rgba(60,40,20,.6)';x.lineWidth=2;x.beginPath();x.arc(cx,y,rad*.55,0,7);x.stroke();x.strokeStyle='rgba(40,26,14,.9)';x.lineWidth=3;x.beginPath();x.arc(cx,y,rad,0,7);x.stroke()}}}
const PILE_N=7,pileX=i=>PILE.x0+(i+.5+.3)*(PILE.x1-PILE.x0)/PILE_N;
// ---------- los abetos (y la nieve en las ramas) ----------
const FIRS=(()=>{const o=[];let s=5;const add=(n,x0,x1,z0,z1,h0,h1)=>{for(let i=0;i<n;i++){const x=lerp(x0,x1,hash(s++)),z=lerp(z0,z1,hash(s++));
  if(x>HX0-1.2&&x<HX1+1.5&&z<17)continue;if(x>SHED.x0-1&&x<SHED.x1+1.5&&z<11)continue;o.push({x,z,h:lerp(h0,h1,hash(s++)),sd:s++})}};
  add(46,-13,-3.7,12.6,34,7,12);add(14,-8,-4.45,10.6,13.5,6.5,10);add(42,-5,10,21,40,8,13);add(30,7,20,16,40,8,13);add(8,-9,-5,6,12.6,6,10);
  return o.sort((a,b)=>b.z-a.z)})();
function treeItem(Q,tr,snow,lit,ir){const {x,z,h,sd}=tr,base=[x,0,z],top=[x,h,z],R=h*(.17+hash(sd*1.7)*.05);Q.push({p:[base,top,[x+R,h*.3,z]],c:[0,0,0],a:0,bias:-.2,f:(g,K)=>{
  const b=K.P(...base),t=K.P(...top);if(!b||!t)return;const sc=K.F/b[2],L=clamp(lit([x,h*.45,z]),.0,1.3),al=ir?140:52,col=[al*.9,al,al*.92],sn=[236,236,240];
  g.fillStyle=rgbm([40,34,28],L*.8);g.fillRect(b[0]-sc*.1,b[1]-sc*h*.1,sc*.2,sc*h*.1);
  const T=8;for(let k=0;k<T;k++){const f0=k/T,yb=h*(.06+.82*f0),yt=Math.min(h,h*(.06+.82*(k+1)/T)+h*.16),wb=R*(1-f0*.86)*(.88+hash(sd+k)*.26);
    const pb=K.P(x,yb,z),pt=K.P(x,yt,z);if(!pb||!pt)continue;const ww=wb*sc,n=9,th=pb[1]-pt[1];
    const edge=[];for(let i=0;i<=n;i++){const a=i/n,e=Math.abs(a*2-1);edge.push([pb[0]+(a*2-1)*ww,pb[1]+e*ww*.16-(1-e)*th*.05+(hash(sd*3+k*11+i)-.5)*th*.12])}
    g.fillStyle=rgbm(col,L*(.7+.3*k/T));g.beginPath();g.moveTo(pt[0],pt[1]);edge.forEach(q=>g.lineTo(q[0],q[1]));g.closePath();g.fill();
    if(snow){// la nieve encima de las ramas: manchas sueltas sobre la parte de arriba de cada piso
      g.fillStyle=rgbm(sn,L*.97);for(let i=0;i<n;i++){const a0=i/n,a1=(i+1)/n,e0=edge[i],e1=edge[i+1],h0=.55+hash(sd*5+k*7+i)*.3;
        g.beginPath();g.moveTo(lerp(pt[0],e0[0],h0),lerp(pt[1],e0[1],h0));g.lineTo(lerp(pt[0],e1[0],h0),lerp(pt[1],e1[1],h0));g.lineTo(lerp(pt[0],e1[0],h0+.14),lerp(pt[1],e1[1],h0+.14));g.lineTo(lerp(pt[0],e0[0],h0+.1),lerp(pt[1],e0[1],h0+.1));g.closePath();g.fill()}
      g.beginPath();g.moveTo(pt[0],pt[1]);g.lineTo(lerp(pt[0],edge[0][0],.3),lerp(pt[1],edge[0][1],.3));g.lineTo(lerp(pt[0],edge[n][0],.3),lerp(pt[1],edge[n][1],.3));g.closePath();g.fill()}}}})}
// ---------- huellas en la nieve (y mojadas / de polvo en el suelo de la entrada) ----------
// pr: {x,z,yaw,j,s (fuerza 0..1), age (0..1 al aparecer), kind}
function printShape(pr,sc=1){const f=[Math.sin(pr.yaw),Math.cos(pr.yaw)],r=[Math.cos(pr.yaw),-Math.sin(pr.yaw)],P=(a,b)=>[pr.x+f[0]*a+r[0]*b,pr.z+f[1]*a+r[1]*b];
  const ell=(c,l,w,n=12)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.push(P(c+Math.cos(a)*l*sc,Math.sin(a)*w*sc*(pr.j?1:-1)*(Math.cos(a)>0?1:.92)))}return o};
  return pr.kind==='wet'||pr.kind==='dust'||pr.kind==='stain'?[ell(.06,.1,.048),ell(-.1,.045,.042,10)]:[ell(.07,.15,.075),ell(-.12,.07,.066,10)]}
function drawPrint(g,K,pr,L,o={}){const k=clamp(pr.age??1),s=pr.s??1;if(k<=0||s<=0)return;const sh=printShape(pr,lerp(.6,1,ease(k)));const y=o.y||.004;
  const poly=(pts,col)=>{const sp=pts.map(p=>K.P(p[0],y,p[1]));if(sp.some(q=>!q))return null;g.fillStyle=col;g.beginPath();sp.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();return sp};
  const base=o.base||236;
  if(pr.kind==='wet'){sh.forEach(pts=>poly(pts,rgbma([base*.45,base*.45,base*.47],L,.75*s*k)));if(o.spec&&s>.6){const c=K.P(pr.x+Math.sin(pr.yaw)*.05,y,pr.z+Math.cos(pr.yaw)*.05);if(c)glowAt(g,c[0],c[1],K.F*.05/c[2],[255,255,255],.12*s*L)}return}
  if(pr.kind==='dust'){sh.forEach(pts=>poly(pts,rgbma([226,222,212],L,.72*s*k)));printShape(pr,.7).forEach(pts=>poly(pts,rgbma([246,244,236],L,.35*s*k)));return}
  if(pr.kind==='stain'){sh.forEach(pts=>poly(pts,rgbma([base*.82,base*.82,base*.8],L,.5*s)));return}
  // nieve: el hueco (más oscuro), el fondo (aún más) y el labio de la pared del fondo; de noche la pared del fondo brilla con el foco
  const sc=lerp(.6,1,ease(k)),toC=vN(vS([K.c.x,0,K.c.z],[pr.x,0,pr.z])),shift=(pts,d)=>pts.map(p=>[p[0]+toC[0]*d,p[1]+toC[2]*d]);
  const c1=lerp(1,o.ir?.55:.62,s),c2=lerp(1,o.ir?.36:.46,s),c3=lerp(1,o.ir?1.12:.9,s);
  sh.forEach(pts=>poly(pts,rgbm([base*c1,base*c1,base*c1*1.02],L)));
  const inner=printShape(pr,sc*.72);if(s>.25){inner.forEach(pts=>poly(shift(pts,.03),rgbm([base*c2,base*c2,base*c2*1.03],L)));
    const far=printShape(pr,sc*.9);far.forEach(pts=>{const sp=shift(pts,-.035);poly(sp,rgbm([base*c3,base*c3,base*c3],L))});inner.forEach(pts=>poly(shift(pts,.045),rgbm([base*c2,base*c2,base*c2*1.03],L)))}
  // de cerca: los tacos de la suela
  const cc=K.P(pr.x,y,pr.z);if(cc&&s>.5&&K.F*.3/cc[2]>60){const f=[Math.sin(pr.yaw),Math.cos(pr.yaw)],r=[Math.cos(pr.yaw),-Math.sin(pr.yaw)];g.strokeStyle=rgbm([base*c2*.8,base*c2*.8,base*c2*.82],L);g.lineWidth=Math.max(1,K.F*.012/cc[2]);
    [-.17,-.13,-.06,.0,.06,.12,.17].forEach((a,i)=>{const w=i<2?.05:.065,A=K.P(pr.x+f[0]*a*sc+r[0]*w*sc,y,pr.z+f[1]*a*sc+r[1]*w*sc),B=K.P(pr.x+f[0]*a*sc-r[0]*w*sc,y,pr.z+f[1]*a*sc-r[1]*w*sc);if(A&&B){g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}})}
  // al aparecer: un poco de nieve que salta
  if(k<1&&o.pop){const c=K.P(pr.x,.03,pr.z);if(c){const r=K.F*.12/c[2]*(1-k);g.fillStyle=rgbma([250,250,250],L,.45*(1-k));for(let i=0;i<6;i++){const a=hash(pr.x*31+i)*6.28;g.beginPath();g.arc(c[0]+Math.cos(a)*r,c[1]-Math.abs(Math.sin(a))*r*.8,Math.max(1,K.F*.012/c[2]),0,7);g.fill()}}}}
// pisadas de un camino: los apoyos del mismo paso que se dibuja (persona visible) o un apoyo cada «step» (alternando pie)
const PRC={};
function gaitPrints(key,path,cfg,step,o={}){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.012){const G=gait(path,d,cfg,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752*(cfg.s||1))return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;last[j]=q;out.push({x:q[0],z:q[1],j,d,yaw:path.yaw(d)})})}
  PRC[key]=out;return out}
function stridePrints(key,path,n,o={}){if(PRC[key])return PRC[key];const out=[];const st=o.stride||path.L/n,d0=o.d0??st*.5;
  for(let i=0;i<n;i++){const d=Math.min(path.L,d0+i*st),q=path.at(d),yw=path.yaw(d),j=i%2,R=[Math.cos(yw),-Math.sin(yw)],sd=j?1:-1;out.push({x:q[0]+R[0]*sd*.1,z:q[1]+R[1]*sd*.1,j,d,yaw:yw+(hash(i*3.7+n)-.5)*.12,i})}
  PRC[key]=out;return out}
// ================== LOS CAMINOS ==================
const NARC={s:1,skin:[176,142,120],top:[52,56,62],pants:[44,44,48],shoe:[30,28,26],hair:'#1c1814',sleeve:'long',kind:'casual',hairF:.04,hairU:.06,hairR:.98,beanie:[36,36,40]};
const MANC=NARC;
const P_OUT=mkPath([[.02,9.35],[.05,8.75],[.9,8.2],[2.6,7.72],[4.18,7.82]]);
const P_BACK=mkPath([[4.18,7.72],[2.6,7.48],[.9,7.94],[.12,8.62],[.02,9.35]]);
const P_STR=mkPath([[-4.1,10.95],[-3.25,9.35],[-2.3,8.5],[-1.2,8.22],[-.12,8.5]]);
const P_GIN=mkPath([[4.6,1.3],[2.1,5.4],[.35,8.45]]),P_GOUT=mkPath([[.45,8.45],[2.3,5.5],[4.9,1.5]]);
const P_LEAVE=mkPath([[.02,9.35],[.08,8.6],[1.2,6.6],[2.6,3.7],[3.7,1.5]]);
const P_TOCAM=mkPath([[.05,8.55],[.35,5.6],[.55,2.8]]);
const CLX_OFF=[.06,.1];
// pisadas que se quedan en la nieve: [conjunto, hora absoluta en que aparece cada una]
function printSets(){if(PRC.sets)return PRC.sets;const S=[];
  const own=(T0,key,kind,off=[0,0],tm=TRIP)=>{gaitPrints('po',P_OUT,NARC,.66).forEach(p=>{if(p.z>8.82)return;S.push(Object.assign({},p,{x:p.x+off[0],z:p.z+off[1],T:T0+tm.out[0]+p.d/P_OUT.L*(tm.out[1]-tm.out[0]),set:key,kind}))});
    gaitPrints('pb',P_BACK,NARC,.66).forEach(p=>{if(p.z>8.82)return;S.push(Object.assign({},p,{x:p.x+off[0],z:p.z+off[1],T:T0+tm.back[0]+p.d/P_BACK.L*(tm.back[1]-tm.back[0]),set:key,kind}))})};
  own(OWN_T0,'own','snow');
  stridePrints('str',P_STR,STR_N,{stride:P_STR.L/(STR_N-.4),d0:.2}).forEach((p,i)=>S.push(Object.assign({},p,{T:ABS(4,hms(3,20,0))+i*STR_DT,set:'str',kind:'snow'})));
  // la Guardia Civil (dos, uno al lado del otro): entran a las 12:38 y salen a las 13:06
  [-.32,.32].forEach((o,g)=>{const off=q=>{const yw=q.yaw;return [Math.cos(yw)*o,-Math.sin(yw)*o]};
    gaitPrints('gi'+g,P_GIN,NARC,.7).forEach(p=>{const d=off(p);S.push(Object.assign({},p,{x:p.x+d[0],z:p.z+d[1],T:ABS(5,hms(12,38,0))+p.d/1.2,set:'gc',kind:'snow'}))});
    gaitPrints('go'+g,P_GOUT,NARC,.7).forEach(p=>{const d=off(p);S.push(Object.assign({},p,{x:p.x+d[0],z:p.z+d[1],T:ABS(5,hms(13,6,0))+p.d/1.2,set:'gc',kind:'snow'}))})});
  gaitPrints('lv',P_LEAVE,NARC,.68).forEach(p=>{if(p.z>8.82)return;S.push(Object.assign({},p,{T:ABS(5,hms(17,56,30))+LV_WALK[0]+p.d/P_LEAVE.L*(LV_WALK[1]-LV_WALK[0]),set:'lv',kind:'snow'}))});
  own(CLX_T0,'clx','snow',CLX_OFF);
  // 2026
  const E_REF=ABS(901,DAYS.endNight.s0);own(E_REF,'e26','snow',[0,0],{out:E_OUT,back:E_BACK});
  stridePrints('tc',P_TOCAM,6,{stride:.86,d0:.5}).forEach((p,i)=>S.push(Object.assign({},p,{T:E_REF+E_TOCAM[0]+i*.19,set:'tc',kind:'snow'})));
  PRC.sets=S;return S}
// cuánto ha nevado encima entre T0 y T1 (1 = tapadas del todo)
const SNOWFALL=[[ABS(5,hms(18,5,0)),ABS(6,hms(1,30,0))]];
function snowOver(T0,T1){let a=0;SNOWFALL.forEach(([s0,s1])=>{const x0=Math.max(T0,s0),x1=Math.min(T1,s1);if(x1>x0)a+=(x1-x0)/(s1-s0)});return clamp(a)}
// ---- la salida del día 5 (u de la línea 11) ----
const LV_OPEN=[.1,.6],LV_STEP=[.6,1.05],LV_LOCK=[1.1,1.85],LV_WALK=[1.9,4.1];
// ================== EL ESTADO DE CADA MOMENTO ==================
function extState(mo,u){const D=DAYS[mo],T=absOf(mo,u),yr=D.day>=900?1:0;
  const ls={mo,u,T,yr,mode:D.mode,clock:clockOf(mo,u),snow:D.mode==='bare'?0:1,door:0,people:[],logsTop:7,lifted:[],floatLogs:[],smoke:0,snowing:0,win:0,shut:yr,prints:[],pops:0};
  // la leña que queda en la fila de arriba
  if(T>OWN_T0+TRIP.pick[0]+.4)ls.logsTop=4;if(T>CLX_T0+TRIP.pick[0])ls.logsTop=2;if(yr){ls.logsTop=3}
  // humo: si él está en casa (día) o si alguien ha encendido el fuego
  ls.smoke={set1:.8,own:.7,leave:.25,morning:1.0}[mo]||0;
  if(mo==='leave')ls.snowing=lerp(.25,1,ez(u,3.2,5.2));if(mo==='endNight'||mo==='endDay')ls.snowing=mo==='endNight'?.35:.15;if(mo==='hook'||mo==='night')ls.snowing=.12;
  // huellas visibles
  if(ls.snow){const S=printSets();S.forEach(p=>{if(yr!==(p.set==='e26'||p.set==='tc'?1:0))return;if(p.T>T)return;const age=clamp((T-p.T)/.16);const cov=snowOver(p.T,T);
    ls.prints.push(Object.assign({},p,{age,s:lerp(1,.2,cov)}))})}
  // personas y puerta
  if(mo==='set1'){// vuelve de la leñera con leña y entra
    const k=ez(u,.0,2.75),G=gait(P_BACK,P_BACK.L*lerp(.05,.86,k),NARC,{step:.66});const p=walkP(G);carryLogs(p,ls,3);ls.door=ez(u,2.55,3.0)*1.05*(1-ez(u,3.8,4.3));
    if(u>2.75){const k2=ez(u,2.85,3.7);const G2=gait(P_BACK,P_BACK.L*lerp(.86,1,k2),NARC,{step:.66});const p2=walkP(G2);carryLogs(p2,ls,3);if(u<3.75)ls.people.push({p:p2,cfg:NARC})}else ls.people.push({p,cfg:NARC})}
  if(mo==='own'){const tau=ls.clock-(D.s0+1.5);if(tau>-.2)ownTrip(ls,tau,1)}
  if(mo==='leave')leaveState(ls,u);
  if(mo==='endNight')endState(ls,u);
  if(mo==='endDay'){ls.shut=1}
  return ls}
// los troncos en brazos (delante del pecho)
function carryLogs(p,ls,n){const J=skJoints(p,NARC),c=vC(J.pel,J.fr.U,.3,J.fr.F,.26);p.hands=[vC(c,J.fr.R,-.17,J.fr.U,-.06),vC(c,J.fr.R,.17,J.fr.U,-.06)];p.elb=[vC([0,0,0],J.fr.R,-.6,J.fr.U,-.5),vC([0,0,0],J.fr.R,.6,J.fr.U,-.5)];
  for(let i=0;i<n;i++)ls.floatLogs.push({c:vC(c,J.fr.U,.02+(i%2)*.09,J.fr.F,(i-1)*.03,J.fr.R,(i%2?.03:-.02)),ax:J.fr.R,len:.4})}
// la salida a por leña: abre, va a la leñera, coge tres troncos y vuelve (tau en segundos de grabación real)
function ownTrip(ls,tau,vis){ls.door=ez(tau,TRIP.open[0],TRIP.open[1])*1.0*(1-ez(tau,TRIP.close[0],TRIP.close[1]));if(!vis)return;let p;
  if(tau<TRIP.out[0]){const G=gait(P_OUT,.02,NARC,{step:.66});p=walkP(G)}
  else if(tau<TRIP.out[1]){const G=gait(P_OUT,P_OUT.L*ez(tau,TRIP.out[0],TRIP.out[1])*1,NARC,{step:.66});p=walkP(G)}
  else if(tau<TRIP.pick[1]){const yaw=lerpAng(P_OUT.yaw(P_OUT.L),0,ez(tau,TRIP.pick[0],TRIP.pick[0]+.4));p=standP(4.18,7.8,yaw,{stance:.13});const kb=Math.sin(seg01(tau,TRIP.pick[0]+.3,TRIP.pick[1]-.2)*Math.PI);p.hunch=.35*kb;p.py-=.05*kb;
    const J=skJoints(p,NARC);const tgt=[pileX(5),PILE.y1-.05,PILE.z-.02];p.hands=[vM(restHand(J,0),vC(tgt,[1,0,0],-.15),kb),vM(restHand(J,1),tgt,kb)];
    const n=Math.floor(seg01(tau,TRIP.pick[0]+.4,TRIP.pick[1]-.3)*3.99);ls.lifted=[6,5,4].slice(0,n);if(tau>TRIP.pick[1]-.35)carryLogs(p,ls,3);else for(let i=0;i<n;i++)ls.floatLogs.push({c:vC(J.chest,J.fr.F,.25,J.fr.U,-.1+i*.08),ax:J.fr.R,len:.4})}
  else if(tau<TRIP.close[1]+.4){const G=gait(P_BACK,P_BACK.L*ez(tau,TRIP.back[0],TRIP.back[1]),NARC,{step:.66});p=walkP(G);carryLogs(p,ls,3)}
  if(p&&tau<TRIP.back[1]+.05)ls.people.push({p,cfg:NARC})}
function leaveState(ls,u){ls.door=ez(u,LV_OPEN[0],LV_OPEN[1])*.95*(1-ez(u,LV_STEP[1],LV_LOCK[0]+.2));let p;
  if(u<LV_STEP[1]){const G=gait(P_LEAVE,P_LEAVE.L*.1*ez(u,LV_OPEN[0],LV_STEP[1]),NARC,{step:.68});p=walkP(G)}
  else if(u<LV_WALK[0]){p=standP(.08,8.62,0,{stance:.12});const J=skJoints(p,NARC);const lk=[.32,1.05,8.98];const k=ez(u,LV_LOCK[0],LV_LOCK[0]+.3)*(1-ez(u,LV_LOCK[1]-.25,LV_LOCK[1]));p.hands=[restHand(J,0),vM(restHand(J,1),lk,k)];
}
  else{const G=gait(P_LEAVE,P_LEAVE.L*lerp(.1,1,ez(u,LV_WALK[0],LV_WALK[1])),NARC,{step:.68});p=walkP(G)}
  if(u<LV_WALK[1]-.02)ls.people.push({p,cfg:NARC,bag:1})}
// 2026: la puerta se abre sola, huellas a la leñera, dos troncos que vuelven flotando, se cierra, humo, y huellas hacia la cámara
function endState(ls,u){if(u<E_CUT)return;ls.door=ez(u,E_OPEN[0],E_OPEN[1])*1.1*(1-ez(u,E_CLOSE[0],E_CLOSE[1]));
  if(u>E_LIFT[0]){const lift=[ls.logsTop-1,ls.logsTop-2];ls.lifted=lift;const kL=ez(u,E_LIFT[0],E_LIFT[1]);
    lift.forEach((i,n)=>{const from=[pileX(i),PILE.y1-.09,PILE.z+.15];let c;
      if(u<E_BACK[0])c=vM(from,[4.05-n*.04,1.02+n*.1,7.85],kL);
      else{const d=P_BACK.L*ez(u,E_BACK[0],E_BACK[1]);const q=P_BACK.at(Math.min(d,P_BACK.L)),yw=P_BACK.yaw(Math.min(d,P_BACK.L-.05)),F=[Math.sin(yw),0,Math.cos(yw)];c=[q[0]+F[0]*.3,1.02+n*.1+Math.sin(d*5)*.02,q[1]+F[2]*.3]}
      const yw=u<E_BACK[0]?lerp(0,P_BACK.yaw(.1),kL):P_BACK.yaw(Math.min(P_BACK.L-.05,P_BACK.L*ez(u,E_BACK[0],E_BACK[1])));
      if(u<E_CLOSE[0]+.1)ls.floatLogs.push({c,ax:[Math.cos(yw),0,-Math.sin(yw)],len:.4,inDoor:c[2]>8.9})})}
  ls.smoke=.9*ez(u,E_SMOKE,E_SMOKE+1.4)}
// ================== EL MUNDO DE LA CAM 1 ==================
function extWorld(ls,K){const env=env1(ls.mode),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.04,.01,1.45);
  const QG=[],QD=[],Q=[];
  groundItems(QG,env,ls.snow,ls.yr);
  // las huellas (y su sombra)
  const base=ls.snow?236:90;ls.prints.forEach(pr=>{const L=lit([pr.x,0,pr.z]);QD.push({p:[[pr.x,0,pr.z],[pr.x+.05,0,pr.z],[pr.x,0,pr.z+.05]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>drawPrint(g,K,pr,L,{ir,base,pop:1})})});
  // la luz de la puerta abierta sobre la nieve (sólo si hay luz dentro)
  // la fachada
  const fA=facadeAlb(ls.yr),fB=bakedWall('fac'+ls.yr,fA,(i,j)=>[HX0+i/FPX,FH-j/FPX,HZ],env);
  Q.push({p:[[HX0,0,HZ],[HX1,0,HZ],[HX1,FH,HZ],[HX0,FH,HZ]],c:[0,0,0],a:0,bias:-3,nocull:1,f:(g,K)=>texQuad(g,K,[[HX0,FH,HZ],[HX1,FH,HZ],[HX0,0,HZ],[HX1,0,HZ]],fB.width,fB.height,x=>x.drawImage(fB,0,0),false)});
  // el tejado (con nieve), el alero y su sombra
  const rx0=HX0-.32,rx1=HX1+.32,rT=RIDGE+.12;
  const roofC=ls.snow?[232,232,236]:[70,70,74];
  Q.push({p:[[rx0,roofY(EZ),EZ],[rx1,roofY(EZ),EZ],[rx1,rT,RZ],[rx0,rT,RZ]],c:roofC,bias:-1.5,f:(g,K,it)=>{if(!ls.snow){// losas de pizarra
      for(let r=0;r<14;r++){const z=lerp(EZ,RZ,r/14);const a=K.P(rx0,roofY(z),z),b=K.P(rx1,roofY(z),z);if(!a||!b)continue;g.strokeStyle=rgbma([30,30,34],it.L,.7);g.lineWidth=Math.max(1,K.F*.012/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
    else{for(let i=0;i<26;i++){const x=lerp(rx0,rx1,hash(i*3.3)),z=lerp(EZ,RZ,hash(i*7.1)),a=K.P(x,roofY(z),z);if(a){g.fillStyle=rgbma([200,200,206],it.L,.25);g.beginPath();g.ellipse(a[0],a[1],K.F*.4/a[2],K.F*.06/a[2],0,0,7);g.fill()}}}}});
  // el canto del alero y el labio de nieve
  Q.push({p:[[rx0,EAVE,EZ],[rx1,EAVE,EZ],[rx1,EAVE+.12,EZ],[rx0,EAVE+.12,EZ]],c:[60,50,40],bias:-1.4});
  if(ls.snow)Q.push({p:[[rx0,EAVE+.12,EZ-.05],[rx1,EAVE+.12,EZ-.05],[rx1,EAVE+.24,EZ+.05],[rx0,EAVE+.24,EZ+.05]],c:[228,228,232],bias:-1.3,f:(g,K,it)=>{// carámbanos
    for(let i=0;i<40;i++){const x=lerp(rx0+.1,rx1-.1,hash(i*5.7)),l=.05+hash(i*3.9)*.28;if(hash(i*1.3)>.55)continue;const a=K.P(x,EAVE+.02,EZ),b=K.P(x,EAVE+.02-l,EZ);if(!a||!b)continue;
      g.fillStyle=rgbma([220,222,230],it.L,.85);g.beginPath();g.moveTo(a[0]-K.F*.012/a[2],a[1]);g.lineTo(a[0]+K.F*.012/a[2],a[1]);g.lineTo(b[0],b[1]);g.closePath();g.fill()}}});
  // el sofito (bajo el alero, en sombra)
  Q.push({p:[[rx0,EAVE,EZ],[rx1,EAVE,EZ],[rx1,FH,HZ],[rx0,FH,HZ]],c:[44,38,32],bias:-1.45,f:(g,K,it)=>{for(let i=0;i<22;i++){const x=lerp(rx0+.1,rx1-.1,i/21),a=K.P(x,EAVE,EZ),b=K.P(x,FH,HZ);if(!a||!b)continue;g.strokeStyle=rgbm([70,58,44],it.L);g.lineWidth=Math.max(1,K.F*.05/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}});
  // la chimenea (piedra, losa encima sobre cuatro piedras, nieve en la losa)
  const cy0=roofY(CHIM.z0)-.1;cube(Q,S0E,CHIM.x0,CHIM.x1,cy0,CHIM.y1-.2,CHIM.z0,CHIM.z1,[128,122,112],{bias:-1});
  [[CHIM.x0+.06,CHIM.z0+.06],[CHIM.x1-.06,CHIM.z0+.06]].forEach(([x,z])=>cube(Q,S0E,x-.05,x+.05,CHIM.y1-.2,CHIM.y1-.05,z-.05,z+.05,[110,106,98],{bias:-.95}));
  cube(Q,S0E,CHIM.x0-.08,CHIM.x1+.08,CHIM.y1-.05,CHIM.y1+.03,CHIM.z0-.08,CHIM.z1+.08,[96,94,90],{bias:-.9});
  if(ls.snow)cube(Q,S0E,CHIM.x0-.06,CHIM.x1+.06,CHIM.y1+.03,CHIM.y1+.12,CHIM.z0-.06,CHIM.z1+.06,[230,230,234],{bias:-.88});
  // la boca de la chimenea (oscura) entre las piedras
  Q.push({p:[[CHIM.x0+.1,CHIM.y1-.2,CHIM.z0-.001],[CHIM.x1-.1,CHIM.y1-.2,CHIM.z0-.001],[CHIM.x1-.1,CHIM.y1-.05,CHIM.z0-.001],[CHIM.x0+.1,CHIM.y1-.05,CHIM.z0-.001]],c:[14,12,10],bias:-.92});
  // la ventana: contraventanas, cristal y alféizar con nieve
  {const z=HZ-.004,{x0,x1,y0,y1}=WIN1;Q.push({p:[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c:[0,0,0],a:0,bias:.05,f:(g,K,it)=>{texQuad(g,K,[[x0,y1,z],[x1,y1,z],[x0,y0,z],[x1,y0,z]],160,170,x=>{
      if(ls.shut){x.fillStyle='rgb(90,74,56)';x.fillRect(0,0,160,170);for(let i=0;i<8;i++){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,i*21+18,160,3)}x.fillStyle='rgba(0,0,0,.4)';x.fillRect(78,0,4,170);if(ls.yr){x.save();x.translate(120,30);x.rotate(.2);x.fillStyle='rgb(20,18,16)';x.fillRect(-20,0,40,10);x.restore()}return}
      x.fillStyle=ls.win?'rgb(230,200,140)':'rgb(26,28,32)';x.fillRect(0,0,160,170);const gr=x.createLinearGradient(0,0,160,170);gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,160,170);
      x.fillStyle='rgb(220,214,200)';x.fillRect(0,0,160,8);x.fillRect(0,162,160,8);x.fillRect(0,0,8,170);x.fillRect(152,0,8,170);x.fillRect(76,0,8,170);x.fillRect(0,82,160,7)},{L:lit([(x0+x1)/2,(y0+y1)/2,z]),fk:0,fc:[0,0,0]})}});
    if(!ls.shut)[[x0-.42,x0-.02],[x1+.02,x1+.42]].forEach(([a,b],i)=>Q.push({p:[[a,y0,z],[b,y0,z],[b,y1,z],[a,y1,z]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>texQuad(g,K,[[a,y1,z],[b,y1,z],[a,y0,z],[b,y0,z]],80,170,x=>{x.fillStyle='rgb(92,76,58)';x.fillRect(0,0,80,170);for(let k=0;k<8;k++){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,k*21+18,80,3)}},{L:lit([(a+b)/2,(y0+y1)/2,z])*.9,fk:0,fc:[0,0,0]})}));
    cube(Q,S0E,x0-.1,x1+.1,y0-.06,y0,HZ-.12,HZ,[150,146,136],{bias:.07});if(ls.snow)cube(Q,S0E,x0-.08,x1+.08,y0,y0+.07,HZ-.12,HZ-.004,[230,230,234],{bias:.08})}
  // el escalón de piedra de la puerta (con nieve)
  cube(Q,S0E,DOOR1.x0-.15,DOOR1.x1+.15,0,.14,HZ-.32,HZ,ls.snow?[226,226,230]:[150,146,138],{bias:.02});
  // la puerta (se abre hacia dentro: sólo se ve por el hueco)
  doorItem1(Q,ls,lit,ir);
  // la leñera: tejadillo, postes, pila de leña y el tajo con el hacha
  {const {x0,x1,z0,z1,yf,yb}=SHED;[[x0+.08,z0+.06],[x1-.08,z0+.06]].forEach(([x,z])=>cube(Q,S0E,x-.06,x+.06,0,yf,z-.06,z+.06,[90,70,50],{bias:.1}));
    Q.push({p:[[x0-.1,yf,z0-.08],[x1+.1,yf,z0-.08],[x1+.1,yb,z1],[x0-.1,yb,z1]],c:ls.snow?[230,230,234]:[74,64,54],bias:.12});
    Q.push({p:[[x0-.1,yf-.08,z0-.08],[x1+.1,yf-.08,z0-.08],[x1+.1,yf,z0-.08],[x0-.1,yf,z0-.08]],c:[70,56,42],bias:.13});
    const top=ls.logsTop,lifted=ls.lifted;Q.push({p:[[PILE.x0,0,PILE.z],[PILE.x1,0,PILE.z],[PILE.x1,PILE.y1,PILE.z],[PILE.x0,PILE.y1,PILE.z]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>texQuad(g,K,[[PILE.x0,PILE.y1,PILE.z],[PILE.x1,PILE.y1,PILE.z],[PILE.x0,0,PILE.z],[PILE.x1,0,PILE.z]],420,500,x=>pileFace(x,420,500,top,lifted),{L:lit([4.2,.8,8.3]),fk:0,fc:[0,0,0]})});
    Q.push({p:[[PILE.x0,0,PILE.z],[PILE.x0,0,SHED.z1],[PILE.x0,PILE.y1,SHED.z1],[PILE.x0,PILE.y1,PILE.z]],c:[96,74,50],bias:.07});
    cylItem(Q,3.25,7.05,0,.45,.22,.21,[120,96,70],{lit,bias:.1,topCol:[176,150,110],post:(g,K,L)=>{const a=K.P(3.25,.45,7.05),b=K.P(3.42,.95,7.0),c2=K.P(3.2,.52,7.06);if(!a||!b||!c2)return;g.strokeStyle=rgbm([100,80,56],L);g.lineWidth=Math.max(1,K.F*.03/a[2]);g.beginPath();g.moveTo(c2[0],c2[1]);g.lineTo(b[0],b[1]);g.stroke();
      g.fillStyle=rgbm([60,62,66],L);g.beginPath();g.moveTo(c2[0]-K.F*.08/a[2],c2[1]);g.lineTo(c2[0]+K.F*.06/a[2],c2[1]+K.F*.02/a[2]);g.lineTo(c2[0]+K.F*.05/a[2],c2[1]+K.F*.09/a[2]);g.lineTo(c2[0]-K.F*.07/a[2],c2[1]+K.F*.06/a[2]);g.closePath();g.fill()}});
    if(ls.snow)cylItem(Q,3.25,7.05,.45,.5,.21,.2,[232,232,236],{lit,bias:.11,topCol:[236,236,240]})}
  // los árboles
  FIRS.forEach(tr=>treeItem(Q,tr,ls.snow,lit,ir));
  // las personas
  ls.people.forEach(pp=>{const J=skJoints(pp.p,pp.cfg);Q.push(figItem15(J,pp.cfg,{lit,hl:[0,-.3],eyes:0,ir,bias:.3,clipDoor:J.pel[2]>8.86}));if(pp.bag){const h=J.arms[1].ht;bagItem(Q,h,lit)}});
  // los troncos en brazos o flotando
  ls.floatLogs.forEach(lg=>Q.push(logItem(lg,lit)));
  return {QG,QD,Q,env,lit}}
// la puerta de la CAM 1
function doorItem1(Q,ls,lit,ir){const {x0,x1,y1}=DOOR1,z=HZ-.002,a=ls.door;
  Q.push({p:[[x0,0,z],[x1,0,z],[x1,y1,z],[x0,y1,z]],c:[0,0,0],a:0,bias:.04,f:(g,K)=>{const L=lit([0,1,HZ]);
    const hole=[[x0,0,z],[x1,0,z],[x1,y1,z],[x0,y1,z]].map(p=>K.P(...p));if(hole.some(q=>!q))return;
    if(a>.01){g.fillStyle=ir?'rgb(6,6,6)':'rgb(14,12,11)';g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
      g.save();g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip()}
    const w=x1-x0,ex=x0+w*Math.cos(a),ez2=HZ+w*Math.sin(a);
    texQuad(g,K,[[x0,y1,z],[ex,y1,ez2],[x0,0,z],[ex,0,ez2]],180,400,x=>doorAlbE(x,180,400,ls.yr),{L:L*(1-.35*clamp(a)),fk:0,fc:[0,0,0]});
    if(a>.01)g.restore()}})}
// un tronco horizontal (en brazos o flotando)
function logItem(lg,lit){const a=vC(lg.c,lg.ax,-lg.len/2),b=vC(lg.c,lg.ax,lg.len/2);return {p:[a,b,vA(lg.c,[0,.1,0])],c:[0,0,0],a:0,bias:.32,f:(g,K)=>{const pa=K.P(...a),pb=K.P(...b);if(!pa||!pb)return;
  const L=lit(lg.c),r=K.F*.085/pa[2];if(lg.inDoor){const hole=[[DOOR1.x0,0,HZ],[DOOR1.x1,0,HZ],[DOOR1.x1,DOOR1.y1,HZ],[DOOR1.x0,DOOR1.y1,HZ]].map(p=>K.P(...p));if(hole.some(q=>!q))return;g.save();g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip()}
  g.strokeStyle=rgbm([92,70,48],L);g.lineWidth=Math.max(2,r*2);g.lineCap='butt';g.beginPath();g.moveTo(pa[0],pa[1]);g.lineTo(pb[0],pb[1]);g.stroke();
  g.strokeStyle=rgbma([40,30,20],L,.5);g.lineWidth=Math.max(1,r*.4);g.beginPath();g.moveTo(pa[0],pa[1]+r*.5);g.lineTo(pb[0],pb[1]+r*.5);g.stroke();
  const e=pa[2]<pb[2]?pa:pb;g.fillStyle=rgbm([176,146,104],L);g.beginPath();g.ellipse(e[0],e[1],r*.45,r,0,0,7);g.fill();if(lg.inDoor)g.restore()}}}
// la bolsa de viaje en la mano
function bagItem(Q,h,lit){const c=vA(h,[0,-.2,0]);Q.push({p:[c,vA(c,[.1,0,0]),vA(c,[0,.1,0])],c:[0,0,0],a:0,bias:.35,f:(g,K)=>{const q=K.P(...c);if(!q)return;const s=K.F/q[2];g.fillStyle=rgbm([40,42,46],lit(c));g.beginPath();g.roundRect(q[0]-s*.24,q[1]-s*.13,s*.48,s*.26,s*.08);g.fill()}})}
// figura con gorro (o gorra) y recorte por la puerta
function figItem15(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{
  let clip=null;if(o.clipDoor){clip=[[DOOR1.x0,0,HZ],[DOOR1.x1,0,HZ],[DOOR1.x1,DOOR1.y1,HZ],[DOOR1.x0,DOOR1.y1,HZ]].map(q=>K.P(...q));if(clip.some(q=>!q))clip=null}
  if(o.clip)clip=o.clip(K);
  if(clip){g.save();g.beginPath();if(clip.evenodd){clip.forEach(poly=>{poly.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()});g.clip('evenodd')}else{clip.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip()}}
  skDraw(g,K,J,cfg,o);hatDraw(g,K,J,cfg,o);if(o.post)o.post(g,K,J);if(clip)g.restore()}}}
function hatDraw(g,K,J,cfg,o){if(!cfg.beanie&&!cfg.cap)return;const hf=J.hf||J.up,c=J.head,q=K.P(...vC(c,hf.U,.035)),qt=K.P(...vC(c,hf.U,.14));if(!q||!qt)return;const s=K.F/q[2],L=clamp(o.lit?o.lit(c):1,.02,1.3);
  const ang=Math.atan2(qt[0]-q[0],-(qt[1]-q[1]));g.save();g.translate(q[0],q[1]);g.rotate(ang);
  const col=cfg.beanie||cfg.cap;g.fillStyle=rgbm(col,L);g.beginPath();g.ellipse(0,0,s*.105,s*.11,0,Math.PI,2*Math.PI);g.fill();g.fillRect(-s*.105,-s*.005,s*.21,s*.035);
  if(cfg.cap){const f=K.P(...vC(c,hf.U,.05,hf.F,.15));g.restore();if(f){g.fillStyle=rgbm(col.map(v=>v*.7),L);g.beginPath();g.ellipse(f[0],f[1],s*.08,s*.03,0,0,7);g.fill()}return}
  g.fillStyle=rgbm(col.map(v=>v*.8),L);g.fillRect(-s*.108,-s*.03,s*.216,s*.05);g.restore()}
// ---------- la nieve que cae y el humo ----------
function snowfall(g,K,t,k,ir,lit){if(k<=0)return;const n=Math.round(420*k);for(let i=0;i<n;i++){const z=1.2+hash(i*2.71)*16,fall=.7+hash(i*3.3)*.4,y=6-((t*fall+hash(i*5.9)*6)%6);
  const x=-4+((hash(i*1.31)*12+t*.3)%12)+Math.sin(t*.8+i)*.15;const q=K.P(x,y,z);if(!q||q[0]<-5||q[0]>W+5||q[1]<-5||q[1]>H+5)continue;const r=Math.max(.8,K.F*.013/q[2]);const L=ir?clamp(lit([x,y,z])*1.3,0,1.5):.95;
  g.fillStyle=`rgba(${240*L|0},${240*L|0},${244*L|0},${clamp(.65*(ir?1:.8),0,1)})`;g.beginPath();g.arc(q[0],q[1],r,0,7);g.fill()}}
function smokeItem(Q,ls,lit,t){if(ls.smoke<=0)return;const [sx,sy,sz]=SMOKE_P;Q.push({p:[[sx,sy,sz],[sx+.1,sy,sz],[sx,sy+.1,sz]],c:[0,0,0],a:0,bias:-.85,f:(g,K)=>{
  const per=.22,life=6.5,n=Math.ceil(life/per);for(let i=n;i>=0;i--){const t0=Math.floor(t/per)*per-i*per,age=t-t0;if(age<0||age>life)continue;const sd=Math.round(t0/per);
    const P=[sx+age*.55+Math.sin(age*.9+sd)*.12*age,sy+age*.55-age*age*.012,sz+Math.sin(sd*1.7)*.1*age];const q=K.P(...P);if(!q)continue;
    const r=K.F*(.18+age*.2)/q[2],a=ls.smoke*.75*(1-age/life)*clamp(age/.25),L=lit(P),sc0=lerp(92,160,clamp(age/3.5));const gr=g.createRadialGradient(q[0],q[1],0,q[0],q[1],r);gr.addColorStop(0,rgbma([sc0,sc0,sc0+4],L,a));gr.addColorStop(.6,rgbma([sc0,sc0,sc0+4],L,a*.45));gr.addColorStop(1,rgbma([sc0,sc0,sc0+4],L,0));
    g.fillStyle=gr;g.fillRect(q[0]-r,q[1]-r,2*r,2*r)}}})}
// ---------- el cuadro de la CAM 1 ----------
const [RC1,rc1]=OFF(W,H);
function extFrame(g,ls,t){const K=cam3(CAM1);const M=extWorld(ls,K);const ir=!!M.env.ir;
  // el cielo
  const sk=g.createLinearGradient(0,0,0,H*.6);if(ir){sk.addColorStop(0,'rgb(4,4,5)');sk.addColorStop(1,'rgb(10,10,11)')}else if(ls.mode==='dusk'){sk.addColorStop(0,'rgb(70,72,78)');sk.addColorStop(1,'rgb(118,118,120)')}else{sk.addColorStop(0,'rgb(206,208,212)');sk.addColorStop(1,'rgb(236,236,238)')}
  g.fillStyle=sk;g.fillRect(0,0,W,H);
  // la sierra al fondo (de día)
  if(!ir){g.fillStyle=ls.mode==='dusk'?'rgb(88,90,96)':'rgb(186,188,194)';g.beginPath();g.moveTo(0,H);for(let i=0;i<=40;i++){const a=i/40,x=a*W,yy=360+Math.sin(a*7.1)*40+Math.sin(a*17.3)*18+(fbm(a*6,0,2)-.5)*70;g.lineTo(x,yy)}g.lineTo(W,H);g.closePath();g.fill()}
  drawWorld(g,K,M.QG,M.env);drawWorld(g,K,M.QD,M.env);smokeItem(M.Q,ls,M.lit,t);drawWorld(g,K,M.Q,M.env);
  snowfall(g,K,t,ls.snowing,ir,M.lit);return {K,M}}
function cam1Shot(g,t,mo,u,o={}){const ls=extState(mo,u);const z=o.zoom||1;const {K}=extFrame(rc1,ls,t);let at=o.at||[1.0,1.4,8.6];
  if(at==='door')at=[0,1.0,8.8];else if(at==='pile')at=[4.1,.9,8.2];else if(at==='chim')at=[2.3,6.0,11.0];else if(at==='yard')at=[1.9,.3,7.6];
  const src=digiZoom(RC1,K,at,z);const ir=ls.mode==='ir';
  cctv(g,src,t,{soft:.6,con:ir?1.28:1.12,br:ir?1.08:1.02,noise:ir?.17:.12,vig:.45});
  SHOT={kind:'cctv',cam:1,place:'PUERTA',date:DAYS[mo].date,sec:o.clock??ls.clock,zoom:z,ir,lapse:lapseOf(mo,u)};return ls}
