// ================== LA COCINA (cámara 1) ==================
// x a la derecha, z hacia el fondo, y arriba. La cámara 1 está arriba, en la pared de delante, cerca de la esquina derecha.
// Suelo de cemento: una sola textura (FLOOR) con todo lo que pasa en él: la mancha, las caras, lo picado, el cemento nuevo,
// el agujero, el parche relleno, la grieta y la losa que se hunde. La luz se hornea en la textura con la misma función de luz
// que usan las paredes y el hombre (bombilla, ventana de día, infrarrojos de la cámara).
const KX0=-2.1,KX1=2.1,KZ0=0,KZ1=3.8,KH=2.75;
const CAM1B={x:1.78,y:2.52,z:.14};
let CAM1=aimCam(CAM1B,[-.3,0,2.05],880);
const HE={x0:-1.45,x1:-.35,z0:3.3,hb:.12,my:1.12};            // la chimenea: base, jambas, repisa, campana
const DR={x0:.55,x1:1.35,h:2.05};                              // puerta del patio: bisagra en x1, abre hacia dentro
const FRI={x0:1.55,x1:2.08,z0:3.12,h:1.45};                    // frigorífico
const CT={x1:-1.52,z0:.9,z1:3.2,h:.86};                        // encimera de azulejo contra la pared izquierda
const SINK={z0:1.85,z1:2.45},WIN={z0:1.8,z1:2.5,y0:1.15,y1:1.95},COOK={z0:2.68,z1:3.12};
const TB={x0:.88,x1:1.72,z0:1.5,z1:2.2,h:.76};                 // mesa con hule
const CH1={x:1.3,z:1.2,yaw:0},CH2={x:1.32,z:2.66,yaw:-1.62};
const BULB=[0,2.28,1.9],SWITCH=[.4,1.22,KZ1-.012],CLOCK=[-.02,2.12],BUT=[-1.8,3.5];
// las caras: F1 (la primera), R1 (la que sale en el parche relleno), F2…F5 (una por noche) y F6 (la suya, con gafas)
const FACES={F1:{x:-1.02,z:2.86,s:.62,a:.3,seed:11,open:.5},R1:{x:-1.05,z:2.84,s:.64,a:.18,seed:23,open:.8},F2:{x:-1.15,z:1.86,s:.6,a:.55,seed:37,open:.3},
  F3:{x:.4,z:2.86,s:.58,a:-.35,seed:51,open:.9},F4:{x:-1.3,z:1.02,s:.62,a:.85,seed:67,open:.6},F5:{x:.52,z:.98,s:.6,a:-.2,seed:83,open:1},
  F6:{x:-.17,z:2.3,s:.7,a:0,seed:97,open:.15,glasses:1}};
const HOLE={x0:-1.42,x1:-.66,z0:2.5,z1:3.18,d:1.0};
const PATCH={x0:-1.48,x1:-.62,z0:2.45,z1:3.25};
const GRAVE={x0:-.5,x1:.16,z0:.85,z1:2.72};
const PILE={x:-1.15,z:1.78,r:.46,h:.4};
const MOMENTS=['rent','cams','stain','eyes','pick','trowel','rec','n1','dig','bones','sack','fill','m1','m2','m3','m4','m5','n6'];
const mi=m=>MOMENTS.indexOf(m);
// ---------- luz: puntual con caída propia y foco opcional (infrarrojos de la cámara) ----------
lightAt=function(env,x,y,z){let L=env.amb||0;const f0=env.fall||.08;for(const l of env.lights){const on=l.on??1;if(on<=0)continue;const dx=x-l.x,dy=y-l.y,dz=z-l.z,d=dx*dx+dy*dy*1.4+dz*dz;
  let k=l.i*on/(1+d*(l.fall??f0));if(l.dir){const dl=Math.sqrt(dx*dx+dy*dy+dz*dz)||1,c=(dx*l.dir[0]+dy*l.dir[1]+dz*l.dir[2])/dl;k*=Math.pow(Math.max(0,c),l.pw||2)}L+=k}return Math.min(L,env.max||1.5)};
function irLight(cam,i=2.3){const d=dirYP(cam.yaw,cam.pitch);return {x:cam.x,y:cam.y-.05,z:cam.z,i,fall:.1,dir:d,pw:2.2}}
function kitchenEnv(mode){const env={lights:[],amb:.04,fall:.4,tint:[1,1,1],max:1.45,mode};
  if(mode==='lit'){env.lights.push({x:BULB[0],y:BULB[1]-.08,z:BULB[2],i:3.3,fall:.3});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:KX0-.45,y:1.65,z:(WIN.z0+WIN.z1)/2,i:1.5,fall:.2});env.lights.push({x:DR.x0+.4,y:1.4,z:KZ1+.6,i:.25,fall:.3});env.amb=.36}
  else{env.lights.push(irLight(CAM1B.x!=null?CAM1:CAM1,2.35));env.amb=.02;env.ir=1}
  return env}
// ---------- horneado de luz sobre una textura (albedo × luz, píxel a píxel) ----------
const LMC={};
function lightMap(key,w,h,P,env,extra){if(LMC[key])return LMC[key];const m=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=P(i+.5,j+.5);m[j*w+i]=lightAt(env,p[0],p[1],p[2])+(extra?extra(p):0)}LMC[key]=m;return m}
function bake(dst,src,lm,w,h){const x=dst.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(src,0,0);x.globalCompositeOperation='source-over';const d=x.getImageData(0,0,w,h),a=d.data;
  for(let i=0,n=w*h;i<n;i++){const L=lm[i],o=i*4;a[o]=Math.min(255,a[o]*L);a[o+1]=Math.min(255,a[o+1]*L);a[o+2]=Math.min(255,a[o+2]*L)}x.putImageData(d,0,0)}
// ---------- el suelo ----------
const FPX=200,FW=Math.round((KX1-KX0)*FPX),FH=Math.round((KZ1-KZ0)*FPX);
const fxp=x=>(x-KX0)*FPX,fzp=z=>(KZ1-z)*FPX;
const [FBASE,fbase]=OFF(FW,FH),[FA,fa]=OFF(FW,FH),[FLOOR,floorx]=OFF(FW,FH),[FCV,fcv]=OFF(240,300),[SLAB,slabx]=OFF(FW,FH);
(function(){const x=fbase,w=FW,h=FH;x.fillStyle='rgb(160,156,148)';x.fillRect(0,0,w,h);
  // el cemento viejo: manchas, poros, juntas de llana y grietas finas
  for(let i=0;i<260;i++){const px=hash(i*3.7)*w,py=hash(i*5.1)*h,r=20+hash(i*2.3)*90,gr=x.createRadialGradient(px,py,0,px,py,r);const dk=hash(i*9.7)<.5;gr.addColorStop(0,dk?'rgba(70,64,58,.10)':'rgba(220,216,206,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<9000;i++){x.fillStyle=hash(i*1.31)<.5?`rgba(40,36,32,${.08+.15*hash(i*7.7)})`:`rgba(235,230,220,${.06+.1*hash(i*3.3)})`;x.fillRect(hash(i*4.1)*w,hash(i*6.7)*h,1+hash(i)*2,1+hash(i*2.9)*1.5)}
  x.strokeStyle='rgba(60,56,50,.35)';x.lineWidth=1.2;for(let c=0;c<7;c++){let px=hash(c*11.1)*w,py=hash(c*12.7)*h;x.beginPath();x.moveTo(px,py);for(let s=0;s<14;s++){px+=(hash(c*3+s)-.5)*40;py+=(hash(c*5+s*1.7)-.5)*40;x.lineTo(px,py)}x.stroke()}
  // marcas de la llana de quien echó el suelo (arcos muy suaves)
  x.strokeStyle='rgba(255,255,250,.035)';x.lineWidth=6;for(let i=0;i<70;i++){const px=hash(i*8.1)*w,py=hash(i*9.3)*h;x.beginPath();x.arc(px,py,30+hash(i)*40,hash(i*2)*6,hash(i*2)*6+1.4);x.stroke()}
  // sombras de contacto: junto a las paredes y bajo los muebles (no se mueven nunca)
  const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(fxp(x0),fzp(z1),(x1-x0)*FPX,(z1-z0)*FPX);x.restore()};
  sh(KX0,KZ1-.06,KX1,KZ1,.28,8);sh(KX0,0,KX0+.06,KZ1,.28,8);sh(KX1-.06,0,KX1,KZ1,.28,8);
  sh(KX0,CT.z0,CT.x1+.03,CT.z1,.45,7);sh(HE.x0-.02,HE.z0-.03,HE.x1+.02,KZ1,.35,6);sh(FRI.x0-.03,FRI.z0-.04,FRI.x1,KZ1,.45,7);
  sh(TB.x0+.05,TB.z0+.05,TB.x1-.05,TB.z1-.05,.22,22);[[TB.x0+.04,TB.z0+.04],[TB.x1-.04,TB.z0+.04],[TB.x0+.04,TB.z1-.04],[TB.x1-.04,TB.z1-.04]].forEach(([a,b])=>sh(a-.04,b-.04,a+.04,b+.04,.45,3));
  [CH1,CH2].forEach(c=>{sh(c.x-.22,c.z-.22,c.x+.22,c.z+.22,.16,12)});sh(BUT[0]-.17,BUT[1]-.17,BUT[0]+.17,BUT[1]+.17,.35,6)})();
// ---------- las caras ----------
// Como las de Bélmez: grises, alargadas, con las cuencas oscuras, la boca abierta y el contorno sin cerrar. Salen poco a poco:
// primero una mancha (k 0–.38), luego cuencas y boca (.3–.72), y al final nariz, contorno y detalle (.62–1). F6 lleva gafas.
function faceArt(x,F,k){const cx=120,cy=150,R=i=>hash(F.seed*13.7+i*7.31);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,240,300);
  const k1=ez(k,0,.38),k2=ez(k,.3,.72),k3=ez(k,.62,1),D=a=>`rgba(34,28,24,${a})`,Lc=a=>`rgba(214,208,196,${a})`;
  for(let i=0;i<46;i++){const a=R(i)*7,rr=Math.sqrt(R(i+100))*88,px=cx+Math.cos(a)*rr*.78,py=cy+Math.sin(a)*rr;const r=16+R(i+200)*26,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,D(.16*k1));gr.addColorStop(1,D(0));x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  if(k2>0){const ex=30+R(1)*7,ey=-22+R(2)*8,er=19+R(3)*5;
    [-1,1].forEach(sd=>{const px=cx+sd*ex,py=cy+ey+sd*R(4)*4,gr=x.createRadialGradient(px,py,2,px,py,er*1.5);gr.addColorStop(0,D(1*k2));gr.addColorStop(.55,D(.85*k2));gr.addColorStop(1,D(0));x.fillStyle=gr;x.beginPath();x.ellipse(px,py,er*1.5,er*1.1,sd*.15,0,7);x.fill();
      // el blanco del ojo y la pupila (lo más inquietante de Bélmez: miran)
      if(k3>0){x.fillStyle=Lc(.55*k3);x.beginPath();x.ellipse(px+sd*2,py+1,er*.55,er*.32,0,0,7);x.fill();x.fillStyle=D(.9*k3);x.beginPath();x.arc(px+sd*1+(R(5)-.5)*5,py+1,er*.24,0,7);x.fill()}});
    const mo=F.open,my=cy+52+R(6)*8,mw=18+R(7)*8,mh=6+mo*17,gm=x.createRadialGradient(cx,my,1,cx,my,mw*1.4);gm.addColorStop(0,D(.95*k2));gm.addColorStop(1,D(0));x.fillStyle=gm;x.beginPath();x.ellipse(cx+(R(8)-.5)*6,my,mw*1.3,mh*1.25,(R(9)-.5)*.3,0,7);x.fill()}
  if(k3>0){x.lineCap='round';
    // nariz: sombra larga y fosas
    x.strokeStyle=D(.85*k3);x.lineWidth=9;x.beginPath();x.moveTo(cx+3,cy-14);x.quadraticCurveTo(cx+9,cy+10,cx+5,cy+28);x.stroke();
    x.fillStyle=D(.6*k3);[-1,1].forEach(sd=>{x.beginPath();x.ellipse(cx+sd*8+3,cy+30,5,3.5,0,0,7);x.fill()});x.strokeStyle=Lc(.35*k3);x.lineWidth=3;x.beginPath();x.moveTo(cx-3,cy-12);x.quadraticCurveTo(cx+1,cy+8,cx-2,cy+24);x.stroke();
    // cejas, pómulos y surcos
    x.strokeStyle=D(.6*k3);x.lineWidth=7;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(cx+sd*14,cy-50+sd*R(10)*3);x.quadraticCurveTo(cx+sd*34,cy-62,cx+sd*52,cy-46);x.stroke()});
    x.lineWidth=5;x.strokeStyle=D(.45*k3);[-1,1].forEach(sd=>{x.beginPath();x.moveTo(cx+sd*24,cy+18);x.quadraticCurveTo(cx+sd*36,cy+48,cx+sd*22,cy+72);x.stroke()});
    // contorno sin cerrar
    x.strokeStyle=D(.8*k3);x.lineWidth=9;x.beginPath();for(let i=0;i<=40;i++){const a=-1.25+i/40*(Math.PI*2-.9),jit=(R(30+i)-.5)*6;const px=cx+Math.cos(a+Math.PI/2)*(78+jit),py=cy-6+Math.sin(a+Math.PI/2)*(112+jit);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    // pelo: trazos oscuros arriba
    x.strokeStyle=D(.35*k3);x.lineWidth=5;for(let i=0;i<9;i++){const a=-2.6+i*.18;x.beginPath();x.moveTo(cx+Math.cos(a)*70,cy-8+Math.sin(a)*104);x.lineTo(cx+Math.cos(a)*92,cy-8+Math.sin(a)*128);x.stroke()}}
  if(F.glasses){const kg=ez(k,.55,.95);if(kg>0){const ex=30+R(1)*7,ey=-22+R(2)*8;x.strokeStyle=D(.92*kg);x.lineWidth=8;[-1,1].forEach(sd=>{x.beginPath();x.ellipse(cx+sd*ex,cy+ey+sd*R(4)*4,27,22,0,0,7);x.stroke()});
    x.beginPath();x.moveTo(cx-ex+27,cy+ey-2);x.quadraticCurveTo(cx,cy+ey-12,cx+ex-27,cy+ey+2);x.stroke();x.lineWidth=6;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(cx+sd*(ex+27),cy+ey-4);x.lineTo(cx+sd*80,cy+ey-8);x.stroke()})}}}
function faceOnFloor(x,F,k,o={}){if(k<=0)return;faceArt(fcv,F,k);const hpx=F.s*FPX,wpx=hpx*.8;x.save();x.translate(fxp(F.x),fzp(F.z));x.rotate(F.a);x.globalAlpha=o.a??1;x.filter='blur(1.2px)';x.drawImage(FCV,-wpx/2,-hpx/2,wpx,hpx);x.restore()}
// ---------- formas que se repiten ----------
function jagPoly(x0,z0,x1,z1,seed,amp=.018,step=.04){const P=[],E=[[x0,z1,x1,z1],[x1,z1,x1,z0],[x1,z0,x0,z0],[x0,z0,x0,z1]];
  E.forEach(([a,b,c,d],e)=>{const L=Math.hypot(c-a,d-b),n=Math.max(2,Math.round(L/step));for(let i=0;i<n;i++){const k=i/n,px=lerp(a,c,k),pz=lerp(b,d,k),nx=(d-b)/L,nz=-(c-a)/L,j=(hash(seed+e*31+i*1.7)-.5)*2*amp;P.push([px+nx*j,pz+nz*j])}});return P}
const tracePoly=(x,P)=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(fxp(p[0]),fzp(p[1])):x.moveTo(fxp(p[0]),fzp(p[1])));x.closePath()};
const HOLEP=jagPoly(HOLE.x0,HOLE.z0,HOLE.x1,HOLE.z1,401,.025,.035),PATCHP=jagPoly(PATCH.x0,PATCH.z0,PATCH.x1,PATCH.z1,433,.02,.05);
// la grieta: recorre el contorno de la tumba desde la cabecera (detrás de la cara) por los dos lados hasta los pies
const GRAVEP=(()=>{const g=GRAVE,P=[],add=(a,b,c,d,s)=>{const L=Math.hypot(c-a,d-b),n=Math.round(L/.028);for(let i=0;i<n;i++){const k=i/n,nx=(d-b)/L,nz=-(c-a)/L,j=(hash(s+i*1.37)-.5)*.026+(hash(s+Math.floor(i/5)*3.1)-.5)*.02;P.push([lerp(a,c,k)+nx*j,lerp(b,d,k)+nz*j])}};
  const mx=(g.x0+g.x1)/2;add(mx,g.z1,g.x1,g.z1,1);add(g.x1,g.z1,g.x1,g.z0,2);add(g.x1,g.z0,mx,g.z0,3);add(mx,g.z0,g.x0,g.z0,4);add(g.x0,g.z0,g.x0,g.z1,5);add(g.x0,g.z1,mx,g.z1,6);return P})();
function crackDraw(x,p,lit){const n=GRAVEP.length,half=n/2,m=Math.floor(half*clamp(p));if(m<1)return;x.save();x.lineCap='round';x.lineJoin='round';
  const run=(dir)=>{const pts=[];for(let i=0;i<=m;i++){const q=dir>0?GRAVEP[i%n]:GRAVEP[(n-i)%n];pts.push(q)}return pts};
  [1,-1].forEach(dir=>{const pts=run(dir);x.strokeStyle='rgba(225,220,208,.3)';x.lineWidth=4.5;x.beginPath();pts.forEach((q,i)=>i?x.lineTo(fxp(q[0])+1,fzp(q[1])+1):x.moveTo(fxp(q[0])+1,fzp(q[1])+1));x.stroke();
    x.strokeStyle='rgba(18,14,12,.95)';x.lineWidth=2.6;x.beginPath();pts.forEach((q,i)=>i?x.lineTo(fxp(q[0]),fzp(q[1])):x.moveTo(fxp(q[0]),fzp(q[1])));x.stroke();
    // grietas finas que se ramifican
    x.lineWidth=1.1;x.strokeStyle='rgba(30,26,22,.7)';for(let i=6;i<pts.length;i+=11){const q=pts[i],a=hash(i*7.1+dir)*6.28,l=.03+hash(i*3.3)*.05;x.beginPath();x.moveTo(fxp(q[0]),fzp(q[1]));x.lineTo(fxp(q[0]+Math.cos(a)*l),fzp(q[1]+Math.sin(a)*l));x.stroke()}});
  x.restore()}
// ---------- estado del suelo en cada momento ----------
// fs: {mo, u, faces:{id:k}, wet, crater, trowel, patch, hole, holeD, refill, refillWet, crack, sink, dirt, prints, shadows:[[x,z,r,a]]}
function floorAlbedo(fs){const x=fa;x.globalCompositeOperation='source-over';x.globalAlpha=1;x.filter='none';x.drawImage(FBASE,0,0);
  // humedad de fregar (oscurece el cemento alrededor de la mancha)
  if(fs.wet>0){const p=[fxp(FACES.F1.x),fzp(FACES.F1.z)],r=.42*FPX,gr=x.createRadialGradient(p[0],p[1],r*.2,p[0],p[1],r);gr.addColorStop(0,`rgba(40,36,32,${.32*fs.wet})`);gr.addColorStop(1,'rgba(40,36,32,0)');x.fillStyle=gr;x.fillRect(p[0]-r,p[1]-r,2*r,2*r)}
  // tierra pisada alrededor del agujero y del montón
  if(fs.dirt>0){x.save();x.globalAlpha=fs.dirt;for(let i=0;i<70;i++){const a=hash(i*3.3)*6.28,r=.15+hash(i*5.5)*.6,px=lerp(PILE.x,(HOLE.x0+HOLE.x1)/2,hash(i*2.1))+Math.cos(a)*r*.6,pz=lerp(PILE.z,(HOLE.z0+HOLE.z1)/2,hash(i*2.1))+Math.sin(a)*r*.5,rr=(.03+hash(i*9.9)*.08)*FPX;
      const gr=x.createRadialGradient(fxp(px),fzp(pz),0,fxp(px),fzp(pz),rr);gr.addColorStop(0,'rgba(70,58,44,.5)');gr.addColorStop(1,'rgba(70,58,44,0)');x.fillStyle=gr;x.fillRect(fxp(px)-rr,fzp(pz)-rr,2*rr,2*rr)}
    // pisadas de tierra hacia la puerta
    for(let i=0;i<9;i++){const k=i/8,px=lerp(-.7,.85,k)+(i%2?.07:-.07),pz=lerp(2.3,3.45,k*k);x.save();x.translate(fxp(px),fzp(pz));x.rotate(-.9+k*.5);x.fillStyle='rgba(60,50,40,.35)';x.beginPath();x.ellipse(0,0,10,22,0,0,7);x.fill();x.restore()}x.restore()}
  // las caras que ya están (y la que se está formando)
  for(const id in fs.faces){const F=FACES[id];if(id==='R1'||(fs.patch&&id==='F1'))continue;faceOnFloor(x,F,fs.faces[id])}
  // lo picado: cráter con trozos sueltos
  if(fs.crater>0){const F=FACES.F1,r=fs.crater;x.save();x.translate(fxp(F.x),fzp(F.z));for(let i=0;i<34;i++){const a=i/34*6.28,rr=r*FPX*(.75+.45*hash(i*3.7));x.fillStyle=`rgba(${110+hash(i)*60|0},${104+hash(i)*56|0},${96+hash(i)*50|0},.9)`;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);x.lineTo(Math.cos(a+.2)*rr*.9,Math.sin(a+.2)*rr*.9);x.fill()}
    const gr=x.createRadialGradient(0,0,0,0,0,r*FPX);gr.addColorStop(0,'rgba(40,36,30,.75)');gr.addColorStop(.7,'rgba(70,64,56,.4)');gr.addColorStop(1,'rgba(70,64,56,0)');x.fillStyle=gr;x.beginPath();x.arc(0,0,r*FPX,0,7);x.fill();
    for(let i=0;i<26;i++){const a=hash(i*5.3)*6.28,rr=(r+.04+hash(i*2.2)*.18)*FPX;x.fillStyle=`rgba(${190+hash(i)*30|0},${186+hash(i)*28|0},${176+hash(i)*24|0},.85)`;x.fillRect(Math.cos(a)*rr,Math.sin(a)*rr,3+hash(i*4.4)*6,2+hash(i*6.6)*5)}x.restore()}
  // el parche de cemento nuevo (mojado = oscuro y con brillo; seco = más claro); la llana va alisándolo
  if(fs.patch){const F=FACES.F1,w=.34*FPX,h=.3*FPX;x.save();x.translate(fxp(F.x),fzp(F.z));const wet=fs.patchWet??1;x.fillStyle=`rgb(${lerp(172,104,wet)|0},${lerp(168,100,wet)|0},${lerp(160,94,wet)|0})`;
    x.beginPath();for(let i=0;i<24;i++){const a=i/24*6.28,rr=1+.08*(hash(i*7.7)-.5);i?x.lineTo(Math.cos(a)*w*rr,Math.sin(a)*h*rr):x.moveTo(Math.cos(a)*w*rr,Math.sin(a)*h*rr)}x.closePath();x.fill();
    x.strokeStyle=`rgba(40,36,32,${.5-.2*wet})`;x.lineWidth=2;x.stroke();
    const sm=fs.smooth??1;x.save();x.clip();for(let i=0;i<40;i++){const px=(hash(i*3.1)-.5)*2*w,py=(hash(i*4.7)-.5)*2*h;if((px/w+1)/2>sm){x.fillStyle=`rgba(${wet>.5?60:120},${wet>.5?56:116},${wet>.5?52:110},.6)`;x.beginPath();x.arc(px,py,4+hash(i)*7,0,7);x.fill()}}
    x.strokeStyle=`rgba(255,255,255,${.06+.1*wet})`;x.lineWidth=9;for(let i=0;i<8;i++){if(i/8>sm)break;x.beginPath();x.arc(-w+i*w*.28,-h*.2,h*.9,-.6,.9);x.stroke()}x.restore();x.restore()}
  if(fs.patch&&fs.faces.F1&&fs.faceOnPatch)faceOnFloor(x,FACES.F1,fs.faces.F1);
  // el parche del agujero rellenado
  if(fs.refill){const wet=fs.refillWet??0;x.save();tracePoly(x,PATCHP);x.fillStyle=`rgb(${lerp(176,98,wet)|0},${lerp(172,94,wet)|0},${lerp(162,88,wet)|0})`;x.fill();x.strokeStyle=`rgba(40,36,32,${.55-.2*wet})`;x.lineWidth=2.4;x.stroke();
    x.clip();x.strokeStyle=`rgba(255,255,255,${.05+.1*wet})`;x.lineWidth=10;for(let i=0;i<9;i++){x.beginPath();x.arc(fxp(PATCH.x0)+i*20,fzp(PATCH.z1)+40+hash(i)*60,60,-.8,.8);x.stroke()}x.restore();
    if(fs.faces.R1)faceOnFloor(x,FACES.R1,fs.faces.R1)}
  // el borde roto alrededor del agujero (cemento partido)
  if(fs.hole){x.save();tracePoly(x,HOLEP);x.lineWidth=14;x.strokeStyle='rgba(120,112,100,.55)';x.stroke();x.lineWidth=5;x.strokeStyle='rgba(60,52,44,.7)';x.stroke();x.restore()}
  // sombras del hombre y de lo que hay en el suelo
  (fs.shadows||[]).forEach(([sx,sz,r,a])=>{const rr=r*FPX,gr=x.createRadialGradient(fxp(sx),fzp(sz),0,fxp(sx),fzp(sz),rr);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(fxp(sx)-rr,fzp(sz)-rr,2*rr,2*rr)});
  return FA}
function floorLightKey(env){return 'floor_'+env.mode}
function sunExtra(p){// mancha de sol que entra por la ventana (de día): el rayo hacia el sol pasa por el hueco de la ventana y no lo tapa la encimera
  const d=vN([-.62,.62,.12]),t=(KX0-p[0])/d[0],y=p[1]+d[1]*t,z=p[2]+d[2]*t;if(t<=0)return 0;const yc=p[1]+d[1]*((CT.x1-p[0])/d[0]);if(p[0]>CT.x1&&yc<CT.h+.02)return 0;
  const e=(a,lo,hi,s)=>clamp((a-lo)/s)*clamp((hi-a)/s);let bar=1;for(let i=1;i<5;i++){const zb=lerp(WIN.z0,WIN.z1,i/5);bar*=clamp(Math.abs(z-zb)/.018)}bar*=clamp(Math.abs(y-(WIN.y0+WIN.y1)/2)/.016);
  return .42*e(y,WIN.y0,WIN.y1,.06)*e(z,WIN.z0,WIN.z1,.06)*(.25+.75*bar)}
function floorLit(fs,env){const A=floorAlbedo(fs);const lm=lightMap(floorLightKey(env),FW,FH,(i,j)=>[KX0+i/FPX,0,KZ1-j/FPX],env,env.mode==='day'?sunExtra:null);bake(FLOOR,A,lm,FW,FH);
  const x=floorx;x.filter='none';x.globalAlpha=1;
  // la grieta se dibuja encima con su propia luz (es una raja: negra)
  if(fs.crack>0)crackDraw(x,fs.crack);
  // el agujero y la losa hundida: se recortan del suelo (debajo se ve la tierra)
  if(fs.hole){x.save();x.globalCompositeOperation='destination-out';tracePoly(x,HOLEP);x.fill();x.restore()}
  if(fs.sink>0){slabx.globalCompositeOperation='copy';slabx.drawImage(FLOOR,0,0);slabx.globalCompositeOperation='destination-in';tracePoly(slabx,GRAVEP);slabx.fill();slabx.globalCompositeOperation='source-over';
    x.save();x.globalCompositeOperation='destination-out';tracePoly(x,GRAVEP);x.fill();x.restore()}
  return FLOOR}
// ---------- paredes horneadas ----------
const WPX=110;
function wallAlbedo(key,w,h,fn){return txc('wa_'+key,Math.round(w*WPX),Math.round(h*WPX),(x,pw,ph)=>fn(x,pw,ph))}
function whitewash(x,w,h,seed,zocH=.5){x.fillStyle='rgb(206,202,190)';x.fillRect(0,0,w,h);
  for(let i=0;i<160;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h,r=10+hash(seed+i*2.3)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,hash(seed+i)<.6?'rgba(120,110,95,.08)':'rgba(255,255,250,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<2500;i++){x.fillStyle=`rgba(60,55,50,${.04+.06*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*w,hash(seed+i*6.7)*h,1.5,1.5)}
  // zócalo pintado (gris verdoso) y humedad que sube del suelo
  const zh=zocH*WPX;x.fillStyle='rgb(108,116,108)';x.fillRect(0,h-zh,w,zh);x.fillStyle='rgba(40,44,40,.5)';x.fillRect(0,h-zh-2,w,3);
  for(let i=0;i<14;i++){const px=hash(seed+i*9.1)*w,r=30+hash(seed+i*4.3)*70,gr=x.createRadialGradient(px,h-zh,0,px,h-zh,r);gr.addColorStop(0,'rgba(90,84,70,.16)');gr.addColorStop(1,'rgba(90,84,70,0)');x.fillStyle=gr;x.fillRect(px-r,h-zh-r,2*r,2*r)}}
function bakedWall(key,albedo,P,env){const w=albedo.width,h=albedo.height,ck='bw_'+key+'_'+env.mode;if(TXC[ck])return TXC[ck];const [c]=OFF(w,h);bake(c,albedo,lightMap('lm_'+key+'_'+env.mode,w,h,P,env),w,h);TXC[ck]=c;return c}
// pared del fondo (z = KZ1): con el hueco de la puerta transparente
function backWallAlb(){return wallAlbedo('back',KX1-KX0,KH,(x,w,h)=>{whitewash(x,w,h,11);const X=v=>(v-KX0)*WPX,Y=v=>(KH-v)*WPX;
  // hollín sobre la chimenea
  const gr=x.createRadialGradient(X((HE.x0+HE.x1)/2),Y(1.9),10,X((HE.x0+HE.x1)/2),Y(1.9),140);gr.addColorStop(0,'rgba(40,36,30,.28)');gr.addColorStop(1,'rgba(40,36,30,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  // cerco de la puerta (marco de madera pintado)
  x.fillStyle='rgb(92,70,48)';x.fillRect(X(DR.x0)-9,Y(DR.h)-9,X(DR.x1)-X(DR.x0)+18,Y(0)-Y(DR.h)+9);x.clearRect(X(DR.x0),Y(DR.h),X(DR.x1)-X(DR.x0),Y(0)-Y(DR.h)+1);
  // interruptor de baquelita
  x.fillStyle='rgb(220,214,196)';x.fillRect(X(SWITCH[0])-8,Y(SWITCH[1])-11,16,22);x.fillStyle='rgb(150,140,120)';x.fillRect(X(SWITCH[0])-2,Y(SWITCH[1])-5,4,10);
  // calendario de abril de 1997 (los días tachados los pinta la escena)
  })}
function leftWallAlb(){return wallAlbedo('left',KZ1-KZ0,KH,(x,w,h)=>{whitewash(x,w,h,29);const X=z=>(z-KZ0)*WPX,Y=v=>(KH-v)*WPX;
  // azulejos sobre la encimera
  x.fillStyle='rgb(222,224,214)';x.fillRect(X(CT.z0),Y(1.56),X(CT.z1)-X(CT.z0),Y(CT.h)-Y(1.56));x.strokeStyle='rgba(90,90,84,.45)';x.lineWidth=1.4;
  for(let z=CT.z0;z<=CT.z1+1e-6;z+=.15){x.beginPath();x.moveTo(X(z),Y(1.56));x.lineTo(X(z),Y(CT.h));x.stroke()}for(let y=CT.h;y<=1.561;y+=.15){x.beginPath();x.moveTo(X(CT.z0),Y(y));x.lineTo(X(CT.z1),Y(y));x.stroke()}
  for(let i=0;i<20;i++){const z=CT.z0+hash(i*3.3)*(CT.z1-CT.z0),y=CT.h+hash(i*5.1)*.7;x.fillStyle='rgba(30,60,120,.35)';x.fillRect(X(z)+3,Y(y)+3,10,10)}
  // grasa y hollín encima del fogón
  const gr=x.createRadialGradient(X((COOK.z0+COOK.z1)/2),Y(1.3),5,X((COOK.z0+COOK.z1)/2),Y(1.5),90);gr.addColorStop(0,'rgba(60,50,30,.25)');gr.addColorStop(1,'rgba(60,50,30,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  // hueco de la ventana (transparente: detrás va lo de fuera)
  x.fillStyle='rgb(150,140,124)';x.fillRect(X(WIN.z0)-6,Y(WIN.y1)-6,X(WIN.z1)-X(WIN.z0)+12,Y(WIN.y0)-Y(WIN.y1)+12);x.clearRect(X(WIN.z0),Y(WIN.y1),X(WIN.z1)-X(WIN.z0),Y(WIN.y0)-Y(WIN.y1))})}
function rightWallAlb(){return wallAlbedo('right',KZ1-KZ0,KH,(x,w,h)=>{whitewash(x,w,h,47);
  // un cuadro de la Virgen y un almanaque viejo
  const X=z=>(KZ1-z)*WPX,Y=v=>(KH-v)*WPX;x.fillStyle='rgb(70,50,30)';x.fillRect(X(2.2),Y(1.9),X(1.75)-X(2.2),Y(1.4)-Y(1.9));x.fillStyle='rgb(150,120,90)';x.fillRect(X(2.2)+5,Y(1.9)+5,X(1.75)-X(2.2)-10,Y(1.4)-Y(1.9)-10)})}
function ceilAlb(){return wallAlbedo('ceil',KX1-KX0,KZ1-KZ0,(x,w,h)=>{x.fillStyle='rgb(196,192,180)';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=`rgba(60,50,40,${.05*hash(i)})`;x.fillRect(hash(i*3)*w,hash(i*5)*h,30,6)}
  x.fillStyle='rgba(30,26,20,.12)';for(let i=0;i<5;i++)x.fillRect(0,i*h/5+20,w,14)})}
// ---------- dibujos de pared ----------
function clockFace(x,sec){x.fillStyle='#efece2';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#2a2018';x.lineWidth=10;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.strokeStyle='#202020';x.beginPath();x.moveTo(100+Math.sin(a)*76,100-Math.cos(a)*76);x.lineTo(100+Math.sin(a)*88,100-Math.cos(a)*88);x.stroke()}
  const h=Math.floor(sec/3600),m=Math.floor(sec/60)%60,s=sec%60;const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=10;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*46,100-Math.cos(ha)*46);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*70,100-Math.cos(ma)*70);x.stroke();
  x.strokeStyle='#a02020';x.lineWidth=2.5;const sa=Math.floor(s)/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
function calApril(x,w,h,day){x.fillStyle='#f1eee2';x.fillRect(0,0,w,h);x.fillStyle='#b8281e';x.fillRect(0,0,w,64);x.fillStyle='#fff';x.font='bold 26px Inter';x.textAlign='center';x.fillText('ABRIL 1997',w/2,42);
  x.font='15px Inter';const first=1;for(let d=1;d<=30;d++){const k=d+first-1,c=k%7,r=Math.floor(k/7);x.fillStyle=c===6?'#b8281e':'#333';x.fillText(String(d),18+c*27,92+r*32);
    if(d<day){x.strokeStyle='rgba(30,30,30,.7)';x.lineWidth=2.2;x.beginPath();x.moveTo(8+c*27,78+r*32);x.lineTo(28+c*27,98+r*32);x.stroke()}}
  x.fillStyle='#555';x.font='12px Inter';x.fillText('FERRETERÍA · ULTRAMARINOS',w/2,h-12)}
const wallTex2=(P4,w,h,fn,Lf)=>(g,K,it)=>texQuad(g,K,P4,w,h,fn,{L:Lf(it),fk:0,fc:[0,0,0]});
const onWall=(x0,x1,y0,y1,z)=>[[x0,y1,z],[x1,y1,z],[x0,y0,z],[x1,y0,z]];
const onWallL=(z0,z1,y0,y1,x)=>[[x,y1,z0],[x,y1,z1],[x,y0,z0],[x,y0,z1]];
function polyFill(g,K,pts,col){const s=pts.map(p=>K.P(...p));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
// cilindro (cubo, bombona): elipses de la tapa y del fondo unidas
function cylItem(Q,x,z,y0,y1,r0,r1,col,o={}){const c=[x,(y0+y1)/2,z];Q.push({p:[[x-r0,y0,z],[x+r0,y0,z],[x,y1,z]],c:[0,0,0],a:0,bias:o.bias||0,f:(g,K,it)=>{const L=(o.lit?o.lit(c):it.L);
  const ring=(y,r)=>{const o2=[];for(let i=0;i<20;i++){const a=i/20*Math.PI*2,p=K.P(x+Math.cos(a)*r,y,z+Math.sin(a)*r);if(!p)return null;o2.push(p)}return o2};const A=ring(y0,r0),B=ring(y1,r1);if(!A||!B)return;
  const all=A.concat(B),xs=all.map(p=>p[0]);const mn=Math.min(...xs),mx=Math.max(...xs);
  // cuerpo: casco convexo aproximado (los dos anillos y el contorno)
  const hull=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of pts.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))};
  const H=hull(all),gr=g.createLinearGradient(mn,0,mx,0);gr.addColorStop(0,rgbm(col,.55*L));gr.addColorStop(.4,rgbm(col,1.05*L));gr.addColorStop(1,rgbm(col,.5*L));g.fillStyle=gr;g.beginPath();H.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
  if(o.top!==false){g.fillStyle=o.topCol?rgbm(o.topCol,L):rgbm(col,.35*L);g.beginPath();B.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle=rgbm(col,1.2*L);g.lineWidth=Math.max(1,K.F*.008/it.d);g.stroke()}
  if(o.post)o.post(g,K,L)}})}
// ---------- el mundo de la cocina ----------
// ks: {mo,u,mode, door (ángulo), light (0/1), fs (estado del suelo), man, props:[fn(Q,lit)], clock (segundos), day (día del calendario)}
function kitchenWorld(ks){const QB=[],Q=[],env=kitchenEnv(ks.mode),lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08,.02,1.35);ks.lit=lit;
  const LB=(key,alb,P)=>bakedWall(key,alb,P,env);
  // paredes y techo (horneados)
  const bw=LB('back',backWallAlb(),(i,j)=>[KX0+i/WPX,KH-j/WPX,KZ1]);
  QB.push({p:[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX1,0,KZ1],[KX0,0,KZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX0,0,KZ1],[KX1,0,KZ1]],bw.width,bw.height,x=>x.drawImage(bw,0,0),false)});
  const lw=LB('left',leftWallAlb(),(i,j)=>[KX0,KH-j/WPX,KZ0+i/WPX]);
  QB.push({p:[[KX0,KH,KZ0],[KX0,KH,KZ1],[KX0,0,KZ1],[KX0,0,KZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX0,KH,KZ0],[KX0,KH,KZ1],[KX0,0,KZ0],[KX0,0,KZ1]],lw.width,lw.height,x=>x.drawImage(lw,0,0),false)});
  const rw=LB('right',rightWallAlb(),(i,j)=>[KX1,KH-j/WPX,KZ1-i/WPX]);
  QB.push({p:[[KX1,KH,KZ1],[KX1,KH,KZ0],[KX1,0,KZ0],[KX1,0,KZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX1,KH,KZ1],[KX1,KH,KZ0],[KX1,0,KZ1],[KX1,0,KZ0]],rw.width,rw.height,x=>x.drawImage(rw,0,0),false)});
  const cw=LB('ceil',ceilAlb(),(i,j)=>[KX0+i/WPX,KH,KZ1-j/WPX]);
  QB.push({p:[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX1,KH,KZ0],[KX0,KH,KZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[KX0,KH,KZ1],[KX1,KH,KZ1],[KX0,KH,KZ0],[KX1,KH,KZ0]],cw.width,cw.height,x=>x.drawImage(cw,0,0),false)});
  // lo de detrás de la puerta (pasillo al patio, oscuro) y de la ventana
  const outL=ks.mode==='day'?1:ks.mode==='lit'?.12:.05;
  QB.push({p:[[DR.x0-.3,0,KZ1+1.4],[DR.x1+.3,0,KZ1+1.4],[DR.x1+.3,2.3,KZ1+1.4]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{polyFill(g,K,[[DR.x0-.3,0,KZ1],[DR.x1+.3,0,KZ1],[DR.x1+.3,0,KZ1+1.5],[DR.x0-.3,0,KZ1+1.5]],rgbm([110,104,96],outL*.8));
    polyFill(g,K,[[DR.x0-.3,0,KZ1+1.5],[DR.x1+.3,0,KZ1+1.5],[DR.x1+.3,2.4,KZ1+1.5],[DR.x0-.3,2.4,KZ1+1.5]],rgbm([150,146,136],outL*.7));polyFill(g,K,[[DR.x0-.3,0,KZ1],[DR.x0-.3,0,KZ1+1.5],[DR.x0-.3,2.4,KZ1+1.5],[DR.x0-.3,2.4,KZ1]],rgbm([130,126,118],outL*.6))}});
  QB.push({p:[[KX0-.5,WIN.y0,WIN.z0],[KX0-.5,WIN.y1,WIN.z1],[KX0-.5,WIN.y0,WIN.z1]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>{const day=ks.mode==='day';polyFill(g,K,onWallL(WIN.z0-.2,WIN.z1+.2,WIN.y0-.3,WIN.y1+.4,KX0-.4).slice(0,2).concat(onWallL(WIN.z0-.2,WIN.z1+.2,WIN.y0-.3,WIN.y1+.4,KX0-.4).slice(2).reverse()),day?'rgb(250,250,246)':ks.mode==='ir'?'rgb(14,14,14)':'rgb(8,10,14)');
    if(day){polyFill(g,K,[[KX0-.38,WIN.y0-.3,WIN.z0-.2],[KX0-.38,WIN.y0-.3,WIN.z1+.2],[KX0-.38,WIN.y0+.25,WIN.z1+.2],[KX0-.38,WIN.y0+.1,WIN.z0-.2]],'rgb(170,170,160)')}}});
  // el suelo
  const FL=floorLit(ks.fs,env);
  if(ks.fs.hole||ks.fs.sink>0)QB.push({p:[[KX0,-1,0],[KX1,-1,0],[0,-1,KZ1]],c:[0,0,0],a:0,bias:-9,nocull:1,f:(g,K)=>pitDraw(g,K,ks,env,lit)});
  QB.push({p:[[KX0,0,KZ1],[KX1,0,KZ1],[KX1,0,KZ0],[KX0,0,KZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>{texQuad(g,K,[[KX0,0,KZ1],[KX1,0,KZ1],[KX0,0,KZ0],[KX1,0,KZ0]],FW,FH,x=>x.drawImage(FL,0,0),false);if(ks.underFloor)ks.underFloor(g,K)}});
  furniture(Q,ks,env,lit);
  (ks.props||[]).forEach(f=>f(Q,lit,env));
  return {QB,Q,env,lit}}
// ---------- el agujero (tierra) y la losa hundida ----------
function pitDraw(g,K,ks,env,lit){const fs=ks.fs;
  if(fs.hole){const d=fs.holeD??HOLE.d,h=HOLE,cx=(h.x0+h.x1)/2,cz=(h.z0+h.z1)/2;const L=y=>clamp(lightAt(env,cx,y,cz)*.9,.02,1.2),soil=[96,80,62];
    // paredes de tierra (las que miran a la cámara) y el fondo
    const wl=(P,k)=>{const yy=(P[0][1]+P[2][1])/2,col=rgbm(soil,L(yy)*k);polyFill(g,K,P,col)};
    polyFill(g,K,[[h.x0-.04,-d,h.z0-.04],[h.x1+.04,-d,h.z0-.04],[h.x1+.04,-d,h.z1+.04],[h.x0-.04,-d,h.z1+.04]],rgbm(soil,L(-d)*.55));
    for(let s=0;s<4;s++){const y0=-d*s/4,y1=-d*(s+1)/4,k=lerp(.9,.45,s/3);
      wl([[h.x0-.04,y0,h.z1+.04],[h.x1+.04,y0,h.z1+.04],[h.x1+.04,y1,h.z1+.04],[h.x0-.04,y1,h.z1+.04]],k*.95);
      wl([[h.x0-.04,y0,h.z0-.04],[h.x0-.04,y0,h.z1+.04],[h.x0-.04,y1,h.z1+.04],[h.x0-.04,y1,h.z0-.04]],k*.8);
      wl([[h.x1+.04,y0,h.z0-.04],[h.x1+.04,y0,h.z1+.04],[h.x1+.04,y1,h.z1+.04],[h.x1+.04,y1,h.z0-.04]],k*.7);
      wl([[h.x0-.04,y0,h.z0-.04],[h.x1+.04,y0,h.z0-.04],[h.x1+.04,y1,h.z0-.04],[h.x0-.04,y1,h.z0-.04]],k*.7)}
    // la capa de cemento cortada (gris) en el borde de arriba y piedras en la tierra
    const lip=[[h.x0-.04,0,h.z1+.04],[h.x1+.04,0,h.z1+.04],[h.x1+.04,-.09,h.z1+.04],[h.x0-.04,-.09,h.z1+.04]];polyFill(g,K,lip,rgbm([150,146,138],L(0)*.9));
    polyFill(g,K,[[h.x0-.04,0,h.z0-.04],[h.x0-.04,0,h.z1+.04],[h.x0-.04,-.09,h.z1+.04],[h.x0-.04,-.09,h.z0-.04]],rgbm([150,146,138],L(0)*.75));
    for(let i=0;i<26;i++){const px=lerp(h.x0,h.x1,hash(i*3.1)),py=-d*hash(i*5.7),q=K.P(px,py,h.z1+.035);if(!q)continue;const r=K.F*(.008+.014*hash(i))/q[2];g.fillStyle=rgbm([130,120,104],L(py)*.8);g.beginPath();g.ellipse(q[0],q[1],r*1.3,r,0,0,7);g.fill()}
    if(ks.pitExtra)ks.pitExtra(g,K,L)}
  if(fs.sink>0){const s=fs.sink,G=GRAVE;const L0=clamp(lightAt(env,(G.x0+G.x1)/2,0,(G.z0+G.z1)/2),.02,1.2);
    // el hueco que deja la losa: oscuro, y la losa (con la cara) un poco más abajo
    polyFill(g,K,GRAVEP.map(p=>[p[0],0,p[1]]),'rgb(6,5,4)');
    texQuad(g,K,[[KX0,-s,KZ1],[KX1,-s,KZ1],[KX0,-s,KZ0],[KX1,-s,KZ0]],FW,FH,x=>{x.drawImage(SLAB,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,FW,FH);x.globalCompositeOperation='source-over'},false)}}
// ---------- muebles y cosas fijas ----------
function furniture(Q,ks,env,lit){const Lp=p=>lit(p);
  // chimenea: base, jambas, hogar con hollín, repisa, campana y cañón hasta el techo
  const stone=[176,170,158];cube(Q,S0,HE.x0,HE.x1,0,HE.hb,HE.z0,KZ1-.005,stone.map(v=>v*.9));
  cube(Q,S0,HE.x0,HE.x0+.16,HE.hb,HE.my,HE.z0+.04,KZ1-.005,stone);cube(Q,S0,HE.x1-.16,HE.x1,HE.hb,HE.my,HE.z0+.04,KZ1-.005,stone);
  Q.push({p:[[HE.x0+.16,HE.hb,KZ1-.01],[HE.x1-.16,HE.hb,KZ1-.01],[HE.x0+.16,HE.my,KZ1-.01]],c:[0,0,0],a:0,bias:-.05,f:(g,K)=>{const P=[[HE.x0+.16,HE.my,KZ1-.008],[HE.x1-.16,HE.my,KZ1-.008],[HE.x1-.16,HE.hb,KZ1-.008],[HE.x0+.16,HE.hb,KZ1-.008]];polyFill(g,K,P,rgbm([26,22,18],Lp([HE.x0+.5,.6,KZ1])));
    // ceniza y dos troncos a medio quemar
    polyFill(g,K,[[HE.x0+.2,HE.hb+.002,KZ1-.4],[HE.x1-.2,HE.hb+.002,KZ1-.4],[HE.x1-.2,HE.hb+.002,KZ1-.05],[HE.x0+.2,HE.hb+.002,KZ1-.05]],rgbm([110,104,96],Lp([HE.x0+.5,.2,KZ1-.2])));
    lineItemNow(g,K,[[HE.x0+.3,HE.hb+.05,KZ1-.25],[HE.x1-.35,HE.hb+.06,KZ1-.2]],[40,30,22],.07,Lp([HE.x0+.5,.2,KZ1-.2]));lineItemNow(g,K,[[HE.x0+.4,HE.hb+.1,KZ1-.15],[HE.x1-.25,HE.hb+.09,KZ1-.3]],[52,40,28],.06,Lp([HE.x0+.5,.2,KZ1-.2]))}});
  cube(Q,S0,HE.x0-.06,HE.x1+.06,HE.my,HE.my+.05,HE.z0-.04,KZ1-.005,[120,92,64],{bias:.02});
  Q.push({p:[[HE.x0,HE.my+.05,HE.z0+.02],[HE.x1,HE.my+.05,HE.z0+.02],[HE.x0+.12,1.78,KZ1-.22]],c:stone.map(v=>v*.95),bias:.01});
  Q.push({p:[[HE.x0,HE.my+.05,HE.z0+.02],[HE.x1,HE.my+.05,HE.z0+.02],[HE.x1-.12,1.78,KZ1-.22],[HE.x0+.12,1.78,KZ1-.22]],c:[198,194,182],bias:.01});
  [[HE.x0,HE.x0+.12],[HE.x1,HE.x1-.12]].forEach(([a,b])=>Q.push({p:[[a,HE.my+.05,HE.z0+.02],[b,1.78,KZ1-.22],[b,1.78,KZ1],[a,HE.my+.05,KZ1]],c:[180,176,164]}));
  cube(Q,S0,HE.x0+.12,HE.x1-.12,1.78,KH,KZ1-.22,KZ1-.004,[198,194,182]);
  // en la repisa: dos platos, una aceitera y una foto
  [[HE.x0+.15,.18],[HE.x0+.45,.16]].forEach(([x,r])=>Q.push({p:onWall(x-r/2,x+r/2,HE.my+.05,HE.my+.05+r,KZ1-.03).slice(0,3),c:[0,0,0],a:0,bias:.05,f:wallTex2(onWall(x-r/2,x+r/2,HE.my+.05,HE.my+.05+r,KZ1-.03),100,100,x2=>{x2.fillStyle='#e8e2d2';x2.beginPath();x2.arc(50,50,48,0,7);x2.fill();x2.strokeStyle='#3050a0';x2.lineWidth=6;x2.beginPath();x2.arc(50,50,36,0,7);x2.stroke()},it=>clamp(it.L,0,1.2))}));
  cylItem(Q,HE.x1-.25,KZ1-.12,HE.my+.05,HE.my+.2,.03,.02,[150,140,100],{lit:Lp});
  // reloj y calendario (entre la chimenea y la puerta)
  {const P4=onWall(CLOCK[0]-.15,CLOCK[0]+.15,CLOCK[1]-.15,CLOCK[1]+.15,KZ1-.02);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex2(P4,200,200,x=>clockFace(x,ks.clock||0),()=>clamp(Lp([CLOCK[0],CLOCK[1],KZ1-.1])*1.05,0,1.2))})}
  {const P4=onWall(-.17,.13,1.02,1.45,KZ1-.012);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.08,f:wallTex2(P4,200,286,x=>calApril(x,200,286,ks.day||7),()=>clamp(Lp([0,1.2,KZ1-.1])*1.05,0,1.2))})}
  // la puerta (madera, abre hacia dentro; bisagra a la derecha)
  {const a=ks.door||0,w=DR.x1-DR.x0,hx=DR.x1,hz=KZ1,ed=[hx-Math.cos(a)*w,hz-Math.sin(a)*w];const A=[ed[0],DR.h-.01,ed[1]],B=[hx,DR.h-.01,hz-.005],D=[ed[0],.01,ed[1]],C=[hx,.01,hz-.005];
    Q.push({p:[A,B,C,D],c:[110,84,58],bias:.06,f:(g,K,it)=>texQuad(g,K,[A,B,D,C],160,410,x=>{x.fillStyle='rgb(116,88,60)';x.fillRect(0,0,160,410);x.strokeStyle='rgba(40,28,18,.6)';x.lineWidth=4;x.strokeRect(14,14,132,170);x.strokeRect(14,206,132,190);
      for(let i=0;i<40;i++){x.fillStyle=`rgba(60,40,24,${.15*hash(i)})`;x.fillRect(hash(i*3)*160,0,2,410)}x.fillStyle='#c8b070';x.beginPath();x.arc(20,205,7,0,7);x.fill()},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})})}
  // frigorífico
  {const f=FRI;cube(Q,S0,f.x0,f.x1,0,f.h,f.z0,KZ1-.01,[214,212,204]);lineItem(Q,[[f.x0+.06,f.h-.12,f.z0-.012],[f.x0+.06,f.h-.45,f.z0-.012]],[150,150,146],.025,{bias:.03});lineItem(Q,[[f.x0,f.h-.5,f.z0-.005],[f.x1,f.h-.5,f.z0-.005]],[120,120,116],.008,{bias:.02})}
  // encimera: muebles bajos con cortinilla, encimera de azulejo, fregadero, fogón de butano y la ventana con rejas
  {const c=CT;cube(Q,S0,KX0+.005,c.x1,0,c.h-.04,c.z0,c.z1,[150,140,126],{sideR:(g,K,it,q)=>{texQuad(g,K,[[c.x1+.001,c.h-.05,c.z0],[c.x1+.001,c.h-.05,c.z1],[c.x1+.001,.02,c.z0],[c.x1+.001,.02,c.z1]],460,160,x=>{x.fillStyle='rgb(150,134,112)';x.fillRect(0,0,460,160);
      for(let i=0;i<46;i++){x.fillStyle=i%2?'rgba(60,40,30,.25)':'rgba(255,240,220,.08)';x.fillRect(i*10,0,6,160)}x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,0,460,6)},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})}});
    cube(Q,S0,KX0+.005,c.x1+.02,c.h-.04,c.h,c.z0-.02,c.z1+.01,[224,222,212]);
    Q.push({p:[[KX0+.1,c.h+.002,SINK.z0],[c.x1-.08,c.h+.002,SINK.z0],[c.x1-.08,c.h+.002,SINK.z1]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{polyFill(g,K,[[KX0+.12,c.h+.003,SINK.z0],[c.x1-.08,c.h+.003,SINK.z0],[c.x1-.08,c.h+.003,SINK.z1],[KX0+.12,c.h+.003,SINK.z1]],rgbm([60,60,58],Lp([-1.8,.9,2.1])));
      lineItemNow(g,K,[[KX0+.08,c.h,(SINK.z0+SINK.z1)/2],[KX0+.08,c.h+.28,(SINK.z0+SINK.z1)/2],[KX0+.22,c.h+.3,(SINK.z0+SINK.z1)/2]],[170,170,166],.022,Lp([-1.9,1.1,2.1]))}});
    cube(Q,S0,KX0+.1,c.x1-.04,c.h,c.h+.1,COOK.z0,COOK.z1,[60,60,62],{bias:.02});
    Q.push({p:[[KX0+.15,c.h+.102,COOK.z0],[c.x1-.06,c.h+.102,COOK.z0],[c.x1-.06,c.h+.102,COOK.z1]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{[COOK.z0+.12,COOK.z1-.12].forEach(z=>{const s=[];for(let i=0;i<16;i++){const a=i/16*6.28,p=K.P(-1.81+Math.cos(a)*.08,c.h+.103,z+Math.sin(a)*.08);if(!p)return;s.push(p)}g.strokeStyle=rgbm([20,20,20],1);g.lineWidth=Math.max(1,K.F*.012/s[0][2]);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()})}});
    // rejas de la ventana
    for(let i=1;i<5;i++){const z=lerp(WIN.z0,WIN.z1,i/5);lineItem(Q,[[KX0+.02,WIN.y0,z],[KX0+.02,WIN.y1,z]],[40,40,40],.014,{bias:.04})}lineItem(Q,[[KX0+.02,(WIN.y0+WIN.y1)/2,WIN.z0],[KX0+.02,(WIN.y0+WIN.y1)/2,WIN.z1]],[40,40,40],.012,{bias:.04})}
  // bombona de butano (naranja) en el rincón
  cylItem(Q,BUT[0],BUT[1],0,.58,.15,.15,[200,110,40],{lit:Lp,topCol:[120,70,30],post:(g,K,L)=>{const a=K.P(BUT[0],.58,BUT[1]),b=K.P(BUT[0],.68,BUT[1]);if(a&&b){g.strokeStyle=rgbm([120,120,120],L);g.lineWidth=Math.max(1,K.F*.03/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}});
  lineItem(Q,[[BUT[0],.66,BUT[1]],[-1.75,.5,3.3],[-1.6,.8,COOK.z1-.05]],[50,50,50],.012,{bias:.03});
  // mesa con hule de cuadros
  {const t=TB;Q.push({p:[[t.x0,t.h,t.z0],[t.x1,t.h,t.z0],[t.x1,t.h,t.z1],[t.x0,t.h,t.z1]],c:[0,0,0],a:0,bias:.02,f:(g,K,it)=>{const L=Lp([(t.x0+t.x1)/2,t.h,(t.z0+t.z1)/2]);texQuad(g,K,[[t.x0-.04,t.h+.002,t.z1+.04],[t.x1+.04,t.h+.002,t.z1+.04],[t.x0-.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h+.002,t.z0-.04]],300,250,x=>{x.fillStyle='#e8e4d8';x.fillRect(0,0,300,250);x.fillStyle='rgba(150,30,30,.55)';for(let i=0;i<300;i+=25)x.fillRect(i,0,12,250);for(let j=0;j<250;j+=25)x.fillRect(0,j,300,12)},{L,fk:0,fc:[0,0,0]})}});
    Q.push({p:[[t.x0-.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h-.14,t.z0-.05],[t.x0-.04,t.h-.14,t.z0-.05]],c:[205,196,186],bias:.03});
    Q.push({p:[[t.x1+.04,t.h+.002,t.z0-.04],[t.x1+.04,t.h+.002,t.z1+.04],[t.x1+.05,t.h-.14,t.z1+.04],[t.x1+.05,t.h-.14,t.z0-.04]],c:[180,172,162],bias:.03});
    [[t.x0+.04,t.z0+.04],[t.x1-.04,t.z0+.04],[t.x0+.04,t.z1-.04],[t.x1-.04,t.z1-.04]].forEach(([x,z])=>cube(Q,S0,x-.025,x+.025,0,t.h-.14,z-.025,z+.025,[90,66,44]))}
  [CH1,CH2].forEach(c=>chairItem(Q,c,Lp));
  // la bombilla del techo (con su cable) y su brillo
  lineItem(Q,[[BULB[0],KH,BULB[2]],[BULB[0],BULB[1]+.06,BULB[2]]],[30,30,30],.008,{bias:.02});
  Q.push({p:[[BULB[0]-.04,BULB[1],BULB[2]],[BULB[0]+.04,BULB[1],BULB[2]],[BULB[0],BULB[1]+.06,BULB[2]]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const p=K.P(...BULB);if(!p)return;const r=K.F*.035/p[2],on=ks.mode==='lit';
    g.fillStyle=on?'rgb(255,250,236)':rgbm([150,150,146],Lp(BULB));g.beginPath();g.ellipse(p[0],p[1],r*.8,r,0,0,7);g.fill();if(on){glowAt(g,p[0],p[1],K.F*.6/p[2],[255,240,210],.55);glowAt(g,p[0],p[1],K.F*.15/p[2],[255,255,250],.9)}}})}
function lineItemNow(g,K,pts,col,wid,L){const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))return;g.strokeStyle=rgbm(col,L);g.lineWidth=Math.max(1,K.F*wid/sp[0][2]);g.lineCap='round';g.beginPath();sp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}
// silla de enea: patas, asiento y respaldo (hacia atrás de donde mira)
function chairItem(Q,c,Lp){const f=[Math.sin(c.yaw),0,Math.cos(c.yaw)],r=[Math.cos(c.yaw),0,-Math.sin(c.yaw)],P=(a,y,b)=>[c.x+r[0]*a+f[0]*b,y,c.z+r[2]*a+f[2]*b],w=.2,sh=.45;
  [[-w,-w],[w,-w],[-w,w],[w,w]].forEach(([a,b])=>lineItem(Q,[P(a,0,b),P(a,sh,b)],[90,66,44],.03,{bias:.02}));
  Q.push({p:[P(-w-.02,sh,-w-.02),P(w+.02,sh,-w-.02),P(w+.02,sh,w+.02),P(-w-.02,sh,w+.02)],c:[170,140,90],bias:.03});
  [-w,w].forEach(a=>lineItem(Q,[P(a,sh,-w),P(a*1.02,.95,-w-.06)],[90,66,44],.032,{bias:.03}));
  [.62,.78,.92].forEach(y=>lineItem(Q,[P(-w,y,-w-.06*(y-sh)/.5),P(w,y,-w-.06*(y-sh)/.5)],[100,74,50],.025,{bias:.035}))}
// ---------- plano de la cocina ----------
let KPRE=null;   // pasada previa (lo que está bajo el suelo: el hombre dentro del agujero)
function kitchenFrame(g,ks,cam){const K=cam3(cam);const M=kitchenWorld(ks);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);if(ks.post)ks.post(g,K,M);return {K,M}}
