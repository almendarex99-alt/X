// ================== EL CORRAL (un pueblo de Soria): paredes de piedra encaladas, vigas de madera, paja, el pesebre, el portón ==================
function grid(Q,P,a0,a1,b0,b1,c,o={}){const st=o.s||.45,cut=(v0,v1)=>{const s=new Set([v0,v1]);const n=Math.max(1,Math.round((v1-v0)/st));for(let i=1;i<n;i++)s.add(+(v0+(v1-v0)*i/n).toFixed(4));return [...s].sort((a,b)=>a-b)};
  const A=cut(a0,a1),B=cut(b0,b1);for(let i=0;i<A.length-1;i++)for(let j=0;j<B.length-1;j++){const a=(A[i]+A[i+1])/2,b=(B[j]+B[j+1])/2;
    Q.push({p:[P(A[i],B[j]),P(A[i+1],B[j]),P(A[i+1],B[j+1]),P(A[i],B[j+1])],c:o.col?o.col(a,b,i,j):c,bias:o.bias||0,f:o.f})}}
function abox(Q,x0,x1,y0,y1,z0,z1,c,o={}){const f=(p,k)=>Q.push({p,c:c.map(v=>v*k),bias:o.bias||0,f:o.f,e:o.e});
  f([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],1.06);if(!o.nb)f([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],.6);
  f([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],o.kz??.86);f([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],o.kz??.86);
  f([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],o.kx??.74);f([[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],o.kx??.74)}
const lit3=(env,p)=>lightAt(env,p[0],p[1],p[2]);
const HX0=-.65;   // (lo usa s20_fig.js)
const projPts=(K,pts)=>{const o=[];for(const p of pts){const q=K.P(p[0],p[1],p[2]);if(!q)return null;o.push(q)}return o};
const pathPts=(g,s)=>{g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
// ---------- medidas ----------
const PX0=-3.6,PX1=3.6,PZ1=9.6,EAVE=2.75,RIDGE=4.25;
const TIES=[1.35,3.75,6.15,8.55];                                 // los tirantes de pared a pared
const IDOOR={x0:-2.55,x1:-1.55,h:1.95};                           // la puerta que da a la casa, en la pared del fondo
const GATE={z0:6.7,z1:8.6,h:2.25};                                // el portón, en la pared de la derecha
const WIN={x0:.75,x1:1.3,y0:1.9,y1:2.4};                          // el ventanuco del fondo
const MANGER={x0:2.92,x1:3.6,z0:1.7,z1:5.9,h:.64};                // el pesebre de madera, a lo largo de la pared derecha
const TROUGHB={x0:2.15,x1:3.25,z0:8.75,z1:9.35,h:.46};            // el bebedero de chapa
const CAMP={x:-3.32,y:2.52,z:.3,F:800};Object.assign(CAMP,aimCam(CAMP,[.7,0,5.9],800));const CAMPP=[CAMP.x,CAMP.y,CAMP.z];
const CAMB=(()=>{const cy=Math.cos(CAMP.yaw),sy=Math.sin(CAMP.yaw),cp=Math.cos(CAMP.pitch),sp=Math.sin(CAMP.pitch);return {R:[cy,0,-sy],U:[-sy*sp,cp,-cy*sp],F:[sy*cp,sp,cy*cp]}})();
const camRel=(r,u,f)=>vC(CAMPP,CAMB.R,r,CAMB.U,u,CAMB.F,f);
// ---------- texturas (en caché) ----------
const strawTex=()=>txc('st23',1300,1720,(x,w,h)=>{x.fillStyle='rgb(176,160,124)';x.fillRect(0,0,w,h);
  for(let i=0;i<700;i++){const px=hash(i*3.1)*w,py=hash(i*5.7)*h,r=20+hash(i*2.2)*90,gr=x.createRadialGradient(px,py,0,px,py,r);const d=hash(i*9.1);gr.addColorStop(0,d<.55?'rgba(110,96,70,.2)':'rgba(214,200,160,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  // las briznas de paja, en todas direcciones
  for(let i=0;i<9000;i++){const px=hash(i*1.3+.2)*w,py=hash(i*7.9+.5)*h,a=hash(i*4.4)*TAU,l=10+hash(i*6.6)*34,c=140+hash(i*2.9)*100;x.strokeStyle=`rgba(${c},${c*.9|0},${c*.62|0},${.5+hash(i*8.1)*.4})`;x.lineWidth=1+hash(i*3.7)*2.2;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l*.8);x.stroke()}
  // cagarrutas y manchas de orín
  for(let i=0;i<260;i++){const px=hash(i*2.7+.1)*w,py=hash(i*8.3+.3)*h;if(hash(i*5.5)<.3){x.fillStyle='rgba(70,60,40,.18)';x.beginPath();x.ellipse(px,py,30+hash(i)*60,18+hash(i*2)*30,hash(i*3)*3,0,7);x.fill()}
    else for(let k=0;k<5;k++){x.fillStyle='rgba(40,34,26,.85)';x.beginPath();x.arc(px+(hash(i+k)-.5)*22,py+(hash(i*2+k)-.5)*16,3+hash(i*3+k)*2,0,7);x.fill()}}});
const stoneWall=(x,w,h,seed,plaster=.55)=>{x.fillStyle='rgb(150,140,124)';x.fillRect(0,0,w,h);
  for(let r=0,y=h;y>0;r++){const rh=22+hash(seed+r*1.7)*22;let px=-hash(seed+r)*40;while(px<w){const sw=34+hash(seed+r*3.3+px)*58,c=110+hash(seed+r+px*.37)*70;x.fillStyle=`rgb(${c},${c*.93|0},${c*.82|0})`;
      x.beginPath();x.roundRect?x.roundRect(px+2,y-rh+2,sw-4,rh-4,6):x.rect(px+2,y-rh+2,sw-4,rh-4);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(px+2,y-5,sw-4,3);px+=sw}y-=rh}
  // la cal: arriba entera, abajo desconchada y sucia
  if(plaster>0){const yp=h*(1-plaster);for(let i=0;i<w;i+=4){const top=yp+Math.sin(i*.02+seed)*22+hash(seed+i*.1)*26;x.fillStyle='rgba(222,220,212,.9)';x.fillRect(i,0,4,top)}
    for(let i=0;i<90;i++){const px=hash(seed+i*2.9)*w,py=hash(seed+i*6.1)*yp,r=6+hash(seed+i*1.1)*26;x.fillStyle='rgba(150,140,124,.6)';x.beginPath();x.ellipse(px,py,r,r*.6,hash(i)*3,0,7);x.fill()}
    for(let i=0;i<50;i++){const px=hash(seed+i*4.7)*w;const gr=x.createLinearGradient(px,0,px,h);gr.addColorStop(0,'rgba(80,74,60,.1)');gr.addColorStop(1,'rgba(80,74,60,0)');x.fillStyle=gr;x.fillRect(px,0,6+hash(i)*14,h)}}
  // la mugre de abajo (donde se rozan las ovejas) y telarañas en lo alto
  const gr=x.createLinearGradient(0,h*.7,0,h);gr.addColorStop(0,'rgba(60,52,40,0)');gr.addColorStop(1,'rgba(60,52,40,.55)');x.fillStyle=gr;x.fillRect(0,h*.7,w,h*.3);
  x.strokeStyle='rgba(250,250,250,.16)';x.lineWidth=1;for(let i=0;i<8;i++){const px=hash(seed+i*9.9)*w;x.beginPath();for(let k=0;k<6;k++){x.moveTo(px,0);x.lineTo(px+(k-2.5)*18,20+hash(i+k)*40)}x.stroke()}};
const wallL=()=>txc('wl23',1440,412,(x,w,h)=>stoneWall(x,w,h,11,.62));
const wallR=()=>txc('wr23',1440,412,(x,w,h)=>stoneWall(x,w,h,23,.6));
// la pared del fondo con la puerta de la casa y el ventanuco (dos versiones: de día el ventanuco quema; de noche, negro)
const wallB=(m)=>txc('wb23'+m,1080,412,(x,w,h)=>{stoneWall(x,w,h,37,.62);const X=v=>(v-PX0)/(PX1-PX0)*w,Y=v=>h-v/EAVE*h;
  // la puerta: tablas, travesaños, la cerradura
  const dx0=X(IDOOR.x0),dx1=X(IDOOR.x1),dy=Y(IDOOR.h);x.fillStyle='rgb(30,26,22)';x.fillRect(dx0-8,dy-8,dx1-dx0+16,h-dy+8);
  for(let i=0;i<5;i++){const c=84+hash(i*3.3)*26;x.fillStyle=`rgb(${c},${c*.86|0},${c*.7|0})`;x.fillRect(dx0+i*(dx1-dx0)/5+1,dy,(dx1-dx0)/5-2,h-dy)}
  [.18,.55,.88].forEach(k=>{x.fillStyle='rgba(50,40,30,.9)';x.fillRect(dx0,dy+k*(h-dy)-9,dx1-dx0,18)});x.fillStyle='rgb(20,18,16)';x.fillRect(dx1-30,dy+(h-dy)*.5,12,30);
  x.fillStyle='rgba(0,0,0,.35)';x.fillRect(dx0,h-12,dx1-dx0,12);
  // el ventanuco
  const wx0=X(WIN.x0),wx1=X(WIN.x1),wy0=Y(WIN.y1),wy1=Y(WIN.y0);x.fillStyle='rgb(40,34,28)';x.fillRect(wx0-10,wy0-10,wx1-wx0+20,wy1-wy0+20);
  x.fillStyle=m==='d'?'rgb(250,250,246)':'rgb(6,6,8)';x.fillRect(wx0,wy0,wx1-wx0,wy1-wy0);x.fillStyle='rgb(30,26,22)';x.fillRect((wx0+wx1)/2-3,wy0,6,wy1-wy0);x.fillRect(wx0,(wy0+wy1)/2-3,wx1-wx0,6)});
const gableTex=()=>txc('gb23',1080,220,(x,w,h)=>stoneWall(x,w,h,51,1));
// el techo por debajo: cañizo entre los pares (vigas inclinadas) y tejas que asoman
const roofTex=()=>txc('rf23',1500,560,(x,w,h)=>{x.fillStyle='rgb(150,136,110)';x.fillRect(0,0,w,h);
  for(let i=0;i<1500;i+=5){const c=120+hash(i*1.7)*60;x.fillStyle=`rgba(${c},${c*.92|0},${c*.72|0},.9)`;x.fillRect(i,0,3,h)}          // las cañas (a lo largo de la pendiente)
  for(let j=0;j<h;j+=46){x.fillStyle='rgba(60,50,36,.5)';x.fillRect(0,j,w,4)}                                                      // las cuerdas que atan el cañizo
  for(let i=0;i<120;i++){const px=hash(i*3.9)*w,py=hash(i*7.3)*h,r=20+hash(i)*70;x.fillStyle='rgba(40,34,26,.25)';x.beginPath();x.ellipse(px,py,r,r*.5,0,0,7);x.fill()}
  for(let k=0;k<12;k++){const px=(k+.5)*w/12;const gr=x.createLinearGradient(px-30,0,px+30,0);gr.addColorStop(0,'rgb(70,56,40)');gr.addColorStop(.5,'rgb(116,94,70)');gr.addColorStop(1,'rgb(60,48,34)');x.fillStyle=gr;x.fillRect(px-30,0,60,h)}   // los pares
  x.strokeStyle='rgba(240,240,240,.14)';for(let i=0;i<30;i++){const px=hash(i*5.1)*w,py=hash(i*2.3)*h;x.beginPath();for(let k=0;k<7;k++){x.moveTo(px,py);x.lineTo(px+Math.cos(k)*40,py+Math.sin(k)*40)}x.stroke()}});
const hayTex=()=>txc('hy23',800,200,(x,w,h)=>{x.fillStyle='rgb(150,140,96)';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const px=hash(i*1.9)*w,py=hash(i*4.1)*h,a=hash(i*2.7)*TAU,l=8+hash(i*5.3)*26,c=120+hash(i*3.3)*110;x.strokeStyle=`rgba(${c},${c*.92|0},${c*.6|0},.8)`;x.lineWidth=1.5;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}});
const plankTex=(seed,w0=600,h0=160)=>txc('pl23'+seed,w0,h0,(x,w,h)=>{const n=Math.max(2,Math.round(h/40));for(let i=0;i<n;i++){const c=90+hash(seed+i*3.1)*40;x.fillStyle=`rgb(${c},${c*.84|0},${c*.66|0})`;x.fillRect(0,i*h/n,w,h/n-3);
  for(let k=0;k<30;k++){x.strokeStyle='rgba(50,40,30,.3)';x.lineWidth=1;x.beginPath();const y=i*h/n+hash(seed+i*7+k)*h/n;x.moveTo(0,y);x.bezierCurveTo(w*.3,y+(hash(k)-.5)*8,w*.7,y+(hash(k*2)-.5)*8,w,y);x.stroke()}}
  x.fillStyle='rgba(20,18,16,.6)';for(let i=0;i<8;i++)x.fillRect(hash(seed+i*5.5)*w,hash(seed+i*1.1)*h,6,6)});
const gateTex=(side)=>txc('gt23'+side,400,460,(x,w,h)=>{for(let i=0;i<5;i++){const c=96+hash(side*9+i)*28;x.fillStyle=`rgb(${c},${c*.86|0},${c*.7|0})`;x.fillRect(i*w/5,0,w/5-3,h)}
  [.12,.5,.88].forEach(k=>{x.fillStyle='rgba(60,50,40,.92)';x.fillRect(0,k*h-14,w,28)});x.strokeStyle='rgba(60,50,40,.92)';x.lineWidth=24;x.beginPath();x.moveTo(0,.12*h);x.lineTo(w,.88*h);x.stroke();
  x.fillStyle='rgba(30,26,22,.9)';[.12,.88].forEach(k=>x.fillRect(side?w-90:0,k*h-6,90,12))});
// ---------- la luz ----------
// de noche, solo el foco de infrarrojos de la cámara (lo cercano quema y lo lejano se hunde); de día, la claridad del portón y del ventanuco
function tenEnv(rs){const n=rs.mode==='n';const env=n?{mode:'ir',amb:.012,fall:.085,lights:[{x:CAMP.x+.05,y:CAMP.y-.06,z:CAMP.z+.08,i:2.3,fall:.075}],max:1.45,tint:[1,1,1]}
  :{mode:'d',amb:.5,fall:.14,lights:[{x:3.3,y:1.2,z:7.65,i:(rs.gate??.6)*1.5,fall:.16},{x:1.0,y:2.15,z:9.2,i:.32,fall:.3},{x:-.5,y:2.4,z:3.5,i:.25,fall:.05}],max:1.4,tint:[1,1,1]};
  return env}
// ---------- el mundo ----------
const BAKED={};
function bakedTex(key,tex,P4,env){const lk=key+'|'+env.mode+'|'+env.amb+'|'+env.lights.map(l=>(l.i*(l.on??1)).toFixed(3)).join(',');if(BAKED[lk])return BAKED[lk];
  const w=tex.width,h=tex.height,[TL,TR,BL]=P4,S=8,gw=Math.ceil(w/S)+1,gh=Math.ceil(h/S)+1,G=new Float32Array(gw*gh);
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const u=Math.min(1,i*S/w),v=Math.min(1,j*S/h);G[j*gw+i]=lightAt(env,TL[0]+(TR[0]-TL[0])*u+(BL[0]-TL[0])*v,TL[1]+(TR[1]-TL[1])*u+(BL[1]-TL[1])*v,TL[2]+(TR[2]-TL[2])*u+(BL[2]-TL[2])*v)}
  const [c,x]=OFF(w,h);x.drawImage(tex,0,0);const d=x.getImageData(0,0,w,h),a=d.data;
  for(let y=0;y<h;y++){const fy=y/S,j0=Math.floor(fy),ty=fy-j0;for(let xx=0;xx<w;xx++){const fx=xx/S,i0=Math.floor(fx),tx_=fx-i0,o0=j0*gw+i0,o1=o0+gw;
    const L=(G[o0]*(1-tx_)+G[o0+1]*tx_)*(1-ty)+(G[o1]*(1-tx_)+G[o1+1]*tx_)*ty,o=(y*w+xx)*4;a[o]=Math.min(255,a[o]*L);a[o+1]=Math.min(255,a[o+1]*L);a[o+2]=Math.min(255,a[o+2]*L)}}
  x.putImageData(d,0,0);return BAKED[lk]=c}
function texItem(Q,P4,tex,o={}){const ctr=vM(P4[0],P4[3],.5);Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:o.c||[120,110,100],bias:o.bias||0,nocull:o.nocull,
  f:(g,K,it,q,env)=>{const bk=o.bake&&env.lights.length;const T=bk?bakedTex(o.bake,tex,P4,env):tex;const L=bk?1:(o.L!=null?o.L:clamp(lightAt(env,ctr[0],ctr[1],ctr[2])*(o.k||1),0,1.4));
    texQuad(g,K,P4,T.width,T.height,x=>x.drawImage(T,0,0),{L,fk:0,fc:[0,0,0]});if(o.post)o.post(g,K,env)}})}
// la mancha de suelo: un charco irregular proyectado en el suelo (sangre, orín) — pts en metros
function groundBlob(g,K,cx,cz,r,seed,n=22,vr=.45,y=.004){const s=[];for(let i=0;i<n;i++){const a=i/n*TAU,rr=r*(1-vr/2+vr*hash(seed+i*1.37));const p=K.P(cx+Math.cos(a)*rr,y,cz+Math.sin(a)*rr*.9);if(!p)return null;s.push(p)}
  g.beginPath();for(let i=0;i<n;i++){const a=s[i],b=s[(i+1)%n];const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;i?g.quadraticCurveTo(a[0],a[1],mx,my):g.moveTo(mx,my)}g.closePath();return s}
function tenWorld(rs,env){const Q=[],m=rs.mode==='n'?'n':'d';
  // el suelo de paja (con los charcos de sangre que toque)
  texItem(Q,[[PX0,0,PZ1],[PX1,0,PZ1],[PX0,0,0],[PX1,0,0]],strawTex(),{bias:-30,bake:'st23',post:(g,K,env)=>floorDecals(g,K,rs,env)});
  // las paredes
  texItem(Q,[[PX0,EAVE,PZ1],[PX0,EAVE,0],[PX0,0,PZ1],[PX0,0,0]],wallL(),{bias:-3,bake:'wl23'});
  texItem(Q,[[PX1,EAVE,0],[PX1,EAVE,GATE.z0],[PX1,0,0],[PX1,0,GATE.z0]],txc('wr23a',1003,412,(x,w,h)=>x.drawImage(wallR(),0,0,w,h,0,0,w,h)),{bias:-3,bake:'wr23a'});
  texItem(Q,[[PX1,EAVE,GATE.z1],[PX1,EAVE,PZ1],[PX1,0,GATE.z1],[PX1,0,PZ1]],txc('wr23b',150,412,(x,w,h)=>x.drawImage(wallR(),1290,0,w,h,0,0,w,h)),{bias:-3,bake:'wr23b'});
  texItem(Q,[[PX1,EAVE,GATE.z0],[PX1,EAVE,GATE.z1],[PX1,GATE.h,GATE.z0],[PX1,GATE.h,GATE.z1]],txc('wr23c',285,75,(x,w,h)=>x.drawImage(wallR(),1003,0,w,h,0,0,w,h)),{bias:-3,bake:'wr23c'});
  texItem(Q,[[PX0,EAVE,PZ1],[PX1,EAVE,PZ1],[PX0,0,PZ1],[PX1,0,PZ1]],wallB(m),{bias:-4,bake:'wb23'+m});
  {const P3=[[PX0,EAVE,PZ1],[PX1,EAVE,PZ1],[0,RIDGE,PZ1]];Q.push({p:P3,c:[150,140,124],bias:-4.5,f:(g,K,it,q,env)=>{const s=projPts(K,P3);if(!s)return;g.save();pathPts(g,s);g.clip();
    const P4=[[PX0,RIDGE,PZ1],[PX1,RIDGE,PZ1],[PX0,EAVE,PZ1],[PX1,EAVE,PZ1]],T=bakedTex('gb23',gableTex(),P4,env);texQuad(g,K,P4,1080,220,x=>x.drawImage(T,0,0),{L:1,fk:0,fc:[0,0,0]});g.restore()}})}
  // el techo: las dos aguas por debajo
  texItem(Q,[[PX0,EAVE,0],[0,RIDGE,0],[PX0,EAVE,PZ1],[0,RIDGE,PZ1]],roofTex(),{bias:-6,bake:'rf23l'});
  texItem(Q,[[0,RIDGE,0],[PX1,EAVE,0],[0,RIDGE,PZ1],[PX1,EAVE,PZ1]],roofTex(),{bias:-6,bake:'rf23r'});
  // los tirantes, la cumbrera y una correa a cada lado
  const wood=[108,88,66];TIES.forEach((z,i)=>abox(Q,PX0,PX1,EAVE-.17,EAVE-.01,z-.09,z+.09,wood,{bias:1.5}));
  abox(Q,-.1,.1,RIDGE-.2,RIDGE-.02,0,PZ1,wood.map(v=>v*.9),{bias:-1});[-1.8,1.8].forEach(x=>{const y=EAVE+(RIDGE-EAVE)*(1-Math.abs(x)/3.6)-.14;abox(Q,x-.07,x+.07,y,y+.12,0,PZ1,wood.map(v=>v*.92),{bias:-1})});
  // la bombilla apagada colgando del segundo tirante
  {const B=[.1,EAVE-.62,TIES[1]];Q.push({p:[[B[0]-.05,B[1],B[2]],[B[0]+.05,B[1],B[2]],[B[0],B[1]+.6,B[2]]],c:[0,0,0],a:0,bias:2,nocull:1,f:(g,K,it,q,env)=>{const a=K.P(B[0],EAVE-.17,B[2]),b=K.P(...B);if(!a||!b)return;const L=clamp(lightAt(env,...B),0,1.3);
    g.strokeStyle=rgbm([60,56,50],L);g.lineWidth=Math.max(1.2,K.F*.012/b[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();const r=K.F*.045/b[2];g.fillStyle=rgbm([200,200,196],L);g.beginPath();g.ellipse(b[0],b[1]+r*.8,r*.7,r,0,0,7);g.fill();g.fillStyle=rgbm([70,66,60],L);g.fillRect(b[0]-r*.45,b[1]-r*.3,r*.9,r*.5)}})}
  // el portón (de día, una hoja abierta: entra la claridad)
  {const op=rs.gate??(m==='d'?.6:0);const hz=GATE.z0,lz=GATE.z1-GATE.z0;
    abox(Q,PX1,PX1+.6,0,GATE.h,GATE.z0,GATE.z1,m==='d'?[250,250,248]:[4,4,5],{bias:-3.5,nb:1,e:m==='d'?1.3:.02});
    const leafQ=(z0,dir,ang,side)=>{const ca=Math.cos(ang),sa=Math.sin(ang),w=lz/2,fx=PX1-sa*w,fz=z0+dir*ca*w;const P=[[PX1,GATE.h,z0],[fx,GATE.h,fz],[PX1,0,z0],[fx,0,fz]];texItem(Q,P,gateTex(side),{bias:ang>.05?.4:-2.8})};
    leafQ(GATE.z0,1,0,0);leafQ(GATE.z1,-1,op*1.6,1)}
  // el pesebre: un cajón de tablas con heno, y la rastrillera encima
  {const M=MANGER;abox(Q,M.x0,M.x1,0,M.h,M.z0,M.z1,[112,92,70],{bias:.3,kx:.8,f:(g,K,it,q,env)=>{}});
    texItem(Q,[[M.x0,M.h,M.z1],[M.x0,M.h,M.z0],[M.x0,0,M.z1],[M.x0,0,M.z0]],plankTex(3,900,140),{bias:.35});
    texItem(Q,[[M.x0+.04,M.h-.06,M.z0+.03],[M.x1-.02,M.h-.06,M.z0+.03],[M.x0+.04,M.h-.06,M.z1-.03],[M.x1-.02,M.h-.06,M.z1-.03]],hayTex(),{bias:.36});
    for(let z=M.z0;z<=M.z1+.01;z+=.3)abox(Q,M.x0+.25,M.x0+.29,M.h,1.55,z-.02,z+.02,[100,82,62],{bias:.38});abox(Q,M.x0+.22,M.x0+.32,1.5,1.6,M.z0,M.z1,[100,82,62],{bias:.39})}
  // el bebedero de chapa con agua
  {const T=TROUGHB;abox(Q,T.x0,T.x1,0,T.h,T.z0,T.z1,[150,152,154],{bias:.2});Q.push({p:[[T.x0+.04,T.h-.04,T.z0+.04],[T.x1-.04,T.h-.04,T.z0+.04],[T.x1-.04,T.h-.04,T.z1-.04],[T.x0+.04,T.h-.04,T.z1-.04]],c:[40,44,48],bias:.25})}
  // los sacos de pienso junto a la puerta de casa, una paca de paja, la horca y la escoba apoyadas
  [[-3.3,9.1,0],[-2.95,9.15,1],[-3.15,8.75,2]].forEach(([x,z,i])=>abox(Q,x-.22,x+.22,0,.62,z-.16,z+.16,[196,190,176],{bias:.2+i*.01}));
  abox(Q,-3.15,-2.75,.62,.98,8.95,9.3,[196,190,176],{bias:.24});
  abox(Q,PX0+.02,PX0+.5,0,.48,5.9,7.0,[186,170,124],{bias:.2});
  if(!rs.noBroom)Q.push({p:[[PX0+.08,0,1.75],[PX0+.08,1.5,1.55],[PX0+.1,1.5,1.56]],c:[0,0,0],a:0,bias:.6,f:(g,K,it,q,env)=>tool(g,K,[PX0+.12,.02,1.95],[PX0+.06,1.55,1.6],'broom',env)});
  Q.push({p:[[PX0+.08,0,4.4],[PX0+.08,1.5,4.2],[PX0+.1,1.5,4.21]],c:[0,0,0],a:0,bias:.6,f:(g,K,it,q,env)=>tool(g,K,[PX0+.14,.02,4.55],[PX0+.06,1.65,4.25],'fork',env)});
  return Q}
// la escoba (de mango largo) o la horca: a=abajo, b=arriba
function tool(g,K,a,b,kind,env){const A=K.P(...a),B=K.P(...b);if(!A||!B)return;const L=clamp(lightAt(env,...vM(a,b,.5)),.02,1.35);g.save();g.lineCap='round';
  g.strokeStyle=rgbm([120,100,76],L);g.lineWidth=Math.max(1.5,K.F*.03/A[2]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();
  if(kind==='broom'){const d=vN(vS(b,a)),r=[d[2],0,-d[0]],c0=vC(a,d,-.02),pts=[vC(c0,r,-.16),vC(c0,r,.16),vC(c0,r,.2,d,-.3),vC(c0,r,-.2,d,-.3)].map(p=>K.P(...p));
    if(pts.every(Boolean)){g.fillStyle=rgbm([150,130,90],L);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}}
  else if(kind==='fork'){const d=vN(vS(b,a));for(let k=-1;k<=1;k++){const p0=K.P(...vC(a,[1,0,0],0,[0,0,1],k*.07)),p1=K.P(...vC(a,[0,1,0],.3,[0,0,1],k*.07));if(p0&&p1){g.strokeStyle=rgbm([80,80,82],L);g.lineWidth=Math.max(1,K.F*.012/p0[2]);g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}}}
  g.restore()}
// lo que se pinta en el suelo: la claridad del portón de día, los charcos de sangre (casi negros, con brillo mojado al infrarrojo), los regueros
function floorDecals(g,K,rs,env){const n=rs.mode==='n';
  if(!n&&(rs.gate??.6)>.05){const s=projPts(K,[[PX1,.005,GATE.z0+.2],[PX1,.005,GATE.z1],[1.4,.005,GATE.z1+.6],[1.0,.005,GATE.z0-.4]]);if(s){g.save();g.filter='blur(14px)';g.fillStyle='rgba(255,255,250,.28)';pathPts(g,s);g.fill();g.restore()}}
  (rs.pools||[]).forEach((p,i)=>{const r=p.r*(p.grow!=null?clamp(p.grow):1);if(r<.01)return;const L=clamp(lightAt(env,p.x,.05,p.z),.02,1.3);
    g.save();const s=groundBlob(g,K,p.x,p.z,r*1.08,p.seed||i*7.7,24,.5);if(!s){g.restore();return}g.fillStyle=`rgba(40,30,28,${.5*(p.a??1)})`;g.filter='blur(3px)';g.fill();g.filter='none';
    groundBlob(g,K,p.x,p.z,r,p.seed||i*7.7,24,.5);const C=K.P(p.x,0,p.z);g.fillStyle=n?`rgba(14,12,12,${.94*(p.a??1)})`:`rgba(22,14,14,${.92*(p.a??1)})`;g.fill();
    // el brillo de lo mojado (el foco de la cámara se refleja) y briznas de paja encima
    if(C){g.clip();const sc=K.F/C[2];for(let k=0;k<6;k++){const a=hash((p.seed||i)+k*2.3)*TAU,d=hash((p.seed||i)+k*5.1)*r*.7;const q=K.P(p.x+Math.cos(a)*d,.006,p.z+Math.sin(a)*d);if(!q)continue;g.fillStyle=`rgba(255,255,255,${(n?.32:.16)*L})`;g.beginPath();g.ellipse(q[0],q[1],sc*.05,sc*.012,0,0,7);g.fill()}
      g.strokeStyle=`rgba(190,170,120,${.5*L})`;g.lineWidth=Math.max(1,sc*.006);for(let k=0;k<14;k++){const a=hash((p.seed||i)+k*1.9)*TAU,d=hash((p.seed||i)+k*3.7)*r*.9;const q=K.P(p.x+Math.cos(a)*d,.007,p.z+Math.sin(a)*d);if(!q)continue;const an=hash(k*7.7)*3;g.beginPath();g.moveTo(q[0]-Math.cos(an)*sc*.04,q[1]-Math.sin(an)*sc*.01);g.lineTo(q[0]+Math.cos(an)*sc*.04,q[1]+Math.sin(an)*sc*.01);g.stroke()}}
    g.restore()});
  (rs.drips||[]).forEach((d,i)=>{const C=K.P(d[0],.005,d[1]);if(!C)return;const sc=K.F/C[2];g.fillStyle=n?'rgba(16,14,14,.85)':'rgba(26,18,18,.85)';g.beginPath();g.ellipse(C[0],C[1],sc*(d[2]||.03),sc*(d[2]||.03)*.45,0,0,7);g.fill()})}
