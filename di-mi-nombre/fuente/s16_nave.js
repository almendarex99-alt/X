// ================== CAM 1: LA NAVE ==================
// Nave de chapa (12 × 11 m) con suelo de hormigón. En el centro, la cizalla hidráulica grande («la guillotina»), a lo largo del eje x:
// dos bastidores laterales, la mesa de delante (el operario mira hacia +z), la cuchilla de abajo en el canto de atrás de la mesa,
// el carro con la cuchilla de arriba (sube y baja), el pisador, el protector de dedos (se levanta hacia el operario), el plato de
// atrás (donde caen los recortes) con su tope, y el pedal en el suelo. La cámara está en lo alto, detrás y a la izquierda.
const NX0=-6,NX1=6,NZ0=-5,NZ1=6,NC=7.5;
const SH={x0:-1.45,x1:1.45,hz0:.45,hz1:1.45,hy:2.1,tz0:.55,tz1:.975,ty:.85,bz0:.955,bz1:.985,rz0:.78,E0:1.30,E1:.83,pz0:1.0,pz1:2.02,py:.80,gz:.70,gy:1.48,gl:.58};
const PEDAL={x:.62,z:.2,w:.26,d:.30};
const CAM1B={x:-3.8,y:7.0,z:-1.8};
const CAM1=aimCam(CAM1B,[.3,.6,.4],1100);
function env1(mode){const env={lights:[],amb:.14,fall:.05,tint:[.95,1.0,.96],max:1.5,mode};
  if(mode==='lit'){[[.3,4.3,.9,1.05],[3.6,4.3,.6,.75],[-2.6,4.3,-2.4,.6],[3.6,4.3,4.2,.55],[-2.4,4.3,3.6,.5]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.06}))}
  else if(mode==='day'){env.amb=.5;env.tint=[1,.99,.95];[[1,6.5,1,.75],[4,6.5,-2,.5],[-3,6.5,3,.45]].forEach(([x,y,z,i])=>env.lights.push({x,y,z,i,fall:.025}))}
  else if(mode==='ir'){env.lights.push(Object.assign(irLight(CAM1,3.4),{fall:.07,pw:1.6}));env.amb=.02;env.ir=1;env.tint=[1,1,1]}
  return env}
// ---------- texturas ----------
const FPX=36,PPX=110;   // suelo entero (36 px/m) y el parche de alrededor de la cizalla (110 px/m)
const PATCH={x0:-2.6,x1:2.6,z0:-2.2,z1:3.0};
function concrete(x,w,h,ppm,seed){x.fillStyle='rgb(132,132,126)';x.fillRect(0,0,w,h);
  for(let i=0;i<w*h/90;i++){const c=hash(seed+i*1.3)>.5?255:0;x.fillStyle=`rgba(${c},${c},${c},${.03+hash(seed+i*2.1)*.05})`;x.fillRect(hash(seed+i*3.7)*w,hash(seed+i*5.3)*h,1+hash(i)*2,1+hash(i*1.1)*2)}
  for(let i=0;i<30;i++){const px=hash(seed+i*9.1)*w,py=hash(seed+i*4.3)*h,r=ppm*(.2+hash(seed+i*2.2)*.8),gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(40,36,30,${.1+hash(i)*.14})`);gr.addColorStop(1,'rgba(40,36,30,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  // juntas de dilatación cada 3 m
  x.strokeStyle='rgba(50,50,46,.5)';x.lineWidth=Math.max(1,ppm*.012);for(let k=-6;k<=6;k+=3){x.beginPath();x.moveTo((k-NX0)*ppm,0);x.lineTo((k-NX0)*ppm,h);x.stroke()}}
function floorAlb(){return txc('fl16',Math.round((NX1-NX0)*FPX),Math.round((NZ1-NZ0)*FPX),(x,w,h)=>{concrete(x,w,h,FPX,11);
  // pasillo pintado (líneas amarillas)
  x.fillStyle='rgba(214,180,40,.75)';[[-5.6,-4.5,5.6,-4.4],[-5.6,4.9,5.6,5.0]].forEach(([a,b,c,d])=>x.fillRect((a-NX0)*FPX,(NZ1-d)*FPX,(c-a)*FPX,(d-b)*FPX))})}
function patchAlb(){return txc('pa16',Math.round((PATCH.x1-PATCH.x0)*PPX),Math.round((PATCH.z1-PATCH.z0)*PPX),(x,w,h)=>{concrete(x,w,h,PPX,23);
  const X=v=>(v-PATCH.x0)*PPX,Z=v=>(PATCH.z1-v)*PPX;
  // la zona de la máquina: franja amarilla y negra alrededor
  const zx0=-2.25,zx1=2.25,zz0=-.75,zz1=2.55,bw=.1*PPX;x.save();x.beginPath();x.rect(X(zx0),Z(zz1),X(zx1)-X(zx0),Z(zz0)-Z(zz1));x.rect(X(zx0)+bw,Z(zz1)+bw,X(zx1)-X(zx0)-2*bw,Z(zz0)-Z(zz1)-2*bw);x.clip('evenodd');
  x.fillStyle='rgb(206,172,36)';x.fillRect(0,0,w,h);x.fillStyle='rgb(30,28,24)';for(let i=-h;i<w;i+=.2*PPX){x.beginPath();x.moveTo(i,0);x.lineTo(i+.1*PPX,0);x.lineTo(i+.1*PPX+h,h);x.lineTo(i+h,h);x.closePath();x.fill()}x.restore();
  // aceite y desgaste delante de la mesa (donde se pone el operario)
  const gr=x.createRadialGradient(X(.3),Z(.1),10,X(.3),Z(.1),PPX*1.2);gr.addColorStop(0,'rgba(30,28,24,.22)');gr.addColorStop(1,'rgba(30,28,24,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  for(let i=0;i<8;i++){const px=X(-1.5+hash(i*3.3)*3.4),py=Z(-.5+hash(i*5.1)*.9),r=PPX*(.05+hash(i*7.7)*.12);x.fillStyle='rgba(24,22,20,.25)';x.beginPath();x.ellipse(px,py,r*1.4,r,hash(i)*3,0,7);x.fill()}})}
function wallAlb16(key,w,h,o={}){return wallAlbedo(key,w,h,(x,pw,ph)=>{x.fillStyle='rgb(186,190,184)';x.fillRect(0,0,pw,ph);
  // chapa ondulada arriba, bloque pintado abajo (2 m)
  for(let i=0;i<pw;i+=14){const g=x.createLinearGradient(i,0,i+14,0);g.addColorStop(0,'rgba(0,0,0,.10)');g.addColorStop(.5,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,0,.10)');x.fillStyle=g;x.fillRect(i,0,14,ph-2*WPX)}
  const by=ph-2*WPX;x.fillStyle='rgb(120,140,128)';x.fillRect(0,by,pw,2*WPX);x.strokeStyle='rgba(40,50,44,.35)';x.lineWidth=2;for(let y=by;y<ph;y+=.2*WPX){x.beginPath();x.moveTo(0,y);x.lineTo(pw,y);x.stroke()}
  for(let r=0;r<10;r++)for(let i=(r%2)*.2*WPX;i<pw;i+=.4*WPX){x.beginPath();x.moveTo(i,by+r*.2*WPX);x.lineTo(i,by+(r+1)*.2*WPX);x.stroke()}
  for(let i=0;i<40;i++){const px=hash(i*3.3+w)*pw,py=by-hash(i*5.7)*ph*.5,l=20+hash(i*2.1)*120;x.fillStyle='rgba(110,80,50,.12)';x.fillRect(px,py,3,l)}
  if(o.fn)o.fn(x,pw,ph)})}
// ---------- piezas de la cizalla ----------
const STEEL=[150,156,160],BLUEG=[64,92,108],YEL=[214,170,30],DARK=[40,42,44];
function boxQ(Q,x0,x1,y0,y1,z0,z1,c,o={}){cube(Q,S0E,x0,x1,y0,y1,z0,z1,c,o)}
// el carro (la cuchilla de arriba): E = altura del filo
function ramItems(Q,ls,lit){const E=ls.E,b=SH;
  // la hoja: chapa de acero, el filo con brillo, y la sangre del filo
  boxQ(Q,b.x0+.02,b.x1-.02,E,E+.34,b.bz0,b.bz1,[176,180,184],{bias:.05,sideR:null,front:(g,K)=>{const L=lit([.3,E+.15,b.bz0]);
      const P=[[b.x0+.02,E+.34,b.bz0],[b.x1-.02,E+.34,b.bz0],[b.x0+.02,E,b.bz0],[b.x1-.02,E,b.bz0]];
      texQuad(g,K,P,600,70,x=>{const gr=x.createLinearGradient(0,0,0,70);gr.addColorStop(0,rgbm([150,154,158],L));gr.addColorStop(.8,rgbm([190,194,198],L));gr.addColorStop(1,rgbm([236,240,242],L));x.fillStyle=gr;x.fillRect(0,0,600,70);
        x.fillStyle='rgba(30,30,32,.5)';for(let i=0;i<9;i++){x.beginPath();x.arc(30+i*67,18,4,0,7);x.fill()}
        bladeBlood(x,600,70,ls,L)},{L:1,fk:0,fc:[0,0,0]})}});
  // el cuerpo del carro con las franjas de peligro
  boxQ(Q,b.x0,b.x1,E+.30,E+.58,b.rz0,b.bz1,BLUEG,{bias:.04,front:(g,K)=>{const L=lit([.3,E+.45,b.rz0]);const P=[[b.x0,E+.58,b.rz0],[b.x1,E+.58,b.rz0],[b.x0,E+.30,b.rz0],[b.x1,E+.30,b.rz0]];
    texQuad(g,K,P,580,56,x=>{x.fillStyle=rgbm(BLUEG,L*1.05);x.fillRect(0,0,580,56);x.save();x.beginPath();x.rect(0,34,580,22);x.clip();x.fillStyle=rgbm(YEL,L);x.fillRect(0,34,580,22);x.fillStyle=rgbm([24,22,20],L);for(let i=-30;i<600;i+=36){x.beginPath();x.moveTo(i,56);x.lineTo(i+18,56);x.lineTo(i+40,34);x.lineTo(i+22,34);x.closePath();x.fill()}x.restore();
      x.fillStyle=rgbm([230,230,224],L);x.fillRect(250,6,80,22);x.fillStyle=rgbm([40,40,40],L);x.font='700 14px Inter';x.textAlign='center';x.fillText('3000 × 6',290,22)},{L:1,fk:0,fc:[0,0,0]})}})}
// sangre en el filo de la hoja (en la textura de 600×70: x = 0..600 ↔ SH.x0..SH.x1)
function bladeBlood(x,w,h,ls,L){if(!ls.bladeBlood)return;const bb=ls.bladeBlood;bb.forEach(s=>{const px=(s.x-SH.x0)/(SH.x1-SH.x0)*w;x.fillStyle=rgbma(s.col,L,s.a);x.beginPath();x.ellipse(px,h-6,s.w*w/3,s.h*h,0,0,7);x.fill();
  for(let k=0;k<s.n;k++){const dx=px+(hash(s.x*31+k)-.5)*s.w*w/3,dl=h*(.15+hash(s.x*17+k*3)*.6);x.fillRect(dx-1.5,h-dl,3,dl)}})}
// el protector de dedos: bisagra arriba (y = gy, z = gz), cuelga hacia abajo; a = 0 cerrado, ~1.35 levantado hacia el operario
function guardItem(Q,ls,lit){const a=ls.guard,b=SH,ey=b.gy-b.gl*Math.cos(a),ez=b.gz-b.gl*Math.sin(a);
  const P=[[b.x0+.04,b.gy,b.gz],[b.x1-.04,b.gy,b.gz],[b.x0+.04,ey,ez],[b.x1-.04,ey,ez]];
  Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:a>.6?.02:-.02,nocull:1,f:(g,K)=>{const L=lit([.3,(b.gy+ey)/2,(b.gz+ez)/2]);
    texQuad(g,K,P,580,116,x=>{x.clearRect(0,0,580,116);x.strokeStyle=rgbm(YEL,L);x.lineWidth=9;x.strokeRect(5,5,570,106);x.lineWidth=2.5;x.strokeStyle=rgbm([186,150,30],L*.9);
      for(let i=16;i<580;i+=14){x.beginPath();x.moveTo(i,6);x.lineTo(i,110);x.stroke()}for(let j=16;j<110;j+=14){x.beginPath();x.moveTo(6,j);x.lineTo(574,j);x.stroke()}
      x.fillStyle=rgbm([200,40,30],L);x.fillRect(250,40,80,36);x.fillStyle=rgbm([240,236,230],L);x.font='700 15px Inter';x.textAlign='center';x.fillText('PELIGRO',290,64);
      if(ls.guardBlood){x.fillStyle=rgbma([120,8,8],L,.85);[[300,100,22],[330,96,12],[280,104,9]].forEach(([px,py,r])=>{x.beginPath();x.arc(px,py,r,0,7);x.fill()})}},{L:1,fk:0,fc:[0,0,0]})}})}
// el pedal: caja amarilla con la tapa que baja (press 0..1)
function pedalItem(Q,ls,lit){const p=PEDAL,x0=p.x-p.w/2,x1=p.x+p.w/2,z0=p.z-p.d/2,z1=p.z+p.d/2;boxQ(Q,x0,x1,0,.09,z0,z1,YEL,{bias:.02});
  const hy=.16-.06*ls.press;quadW(Q,[[x0+.03,.11,z1-.02],[x1-.03,.11,z1-.02],[x1-.03,hy,z0+.04],[x0+.03,hy,z0+.04]],[70,72,70],{bias:.04});
  quadW(Q,[[x0+.03,.09,z0+.04],[x1-.03,.09,z0+.04],[x1-.03,hy,z0+.04],[x0+.03,hy,z0+.04]],[200,160,30],{bias:.035});
  // el cable hasta el bastidor
  lineItem(Q,[[p.x+.1,.03,z1],[.95,.02,.45],[1.4,.02,.5],[1.5,.25,.5]],[24,24,26],.016,{bias:.01})}
// el precinto (después del 14): tiras rojas y blancas de bastidor a bastidor, por delante del protector
function tapeItems(Q,ls,lit){if(!ls.tape)return;const t=ls.tape;const strip=(a,b,sag,brk)=>{const n=12,pts=[];for(let i=0;i<=n;i++){const k=i/n;const p=vM(a,b,k);p[1]-=sag*Math.sin(Math.PI*k);pts.push(p)}
    Q.push({p:[a,pts[6],b],c:[0,0,0],a:0,bias:.15,f:(g,K)=>{const L=lit(pts[6]);let seg=pts;if(brk!=null){const m=Math.round(brk*n);const A=pts.slice(0,m+1).map((p,i)=>i===m?p:p),B=pts.slice(m);
        const hang=(arr,from)=>arr.map((p,i)=>{const d=Math.abs(i-(from?0:arr.length-1))*.07;return [p[0],Math.max(.05,pts[from?m:m][1]-d*.9-t.fall*.0),p[2]]});seg=null;drawTape(g,K,hang(A,false).reverse().map(x=>x),L);drawTape(g,K,hang(B,true),L);return}
      drawTape(g,K,seg,L)}})};
  strip([SH.x0-.25,1.18,SH.gz-.08],[SH.x1+.25,1.18,SH.gz-.08],.06,t.broken?.45:null);strip([SH.x0-.25,.98,SH.gz-.1],[SH.x1+.25,1.02,SH.gz-.1],.05,t.broken?.52:null)}
function drawTape(g,K,pts,L){const s=pts.map(p=>K.P(...p));if(s.some(q=>!q))return;const w=Math.max(2,K.F*.035/s[0][2]);for(let i=0;i<s.length-1;i++){g.strokeStyle=i%2?rgbm([235,232,226],L):rgbm([200,30,30],L);g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(s[i][0],s[i][1]);g.lineTo(s[i+1][0],s[i+1][1]);g.stroke()}}
function shearItems(Q,ls,lit){const b=SH;
  // bastidores laterales (con tornillería) y el cuadro de mandos del derecho
  [[b.x0-.33,b.x0],[b.x1,b.x1+.33]].forEach(([x0,x1],k)=>{boxQ(Q,x0,x1,0,b.hy,b.hz0,b.hz1,BLUEG,{bias:.0,sideR:k?null:(g,K)=>{},front:(g,K)=>{const L=lit([(x0+x1)/2,1.2,b.hz0]);
    const P=[[x0,b.hy,b.hz0],[x1,b.hy,b.hz0],[x0,0,b.hz0],[x1,0,b.hz0]];texQuad(g,K,P,60,400,x=>{x.fillStyle=rgbm(BLUEG,L*.95);x.fillRect(0,0,60,400);x.fillStyle=rgbm([24,30,34],L);for(let i=0;i<6;i++){x.beginPath();x.arc(14,30+i*64,4,0,7);x.fill();x.beginPath();x.arc(46,30+i*64,4,0,7);x.fill()}
      x.fillStyle=rgbm(YEL,L);x.fillRect(0,388,60,12)},{L:1,fk:0,fc:[0,0,0]})}})});
  // cuadro de mandos (en la cara de fuera del bastidor derecho)
  boxQ(Q,b.x1+.33,b.x1+.45,1.05,1.5,.6,.95,[200,200,192],{bias:.03,sideR:(g,K)=>{const L=lit([b.x1+.45,1.3,.8]);const P=[[b.x1+.451,1.5,.95],[b.x1+.451,1.5,.6],[b.x1+.451,1.05,.95],[b.x1+.451,1.05,.6]];
    texQuad(g,K,P,70,90,x=>{x.fillStyle=rgbm([196,196,188],L);x.fillRect(0,0,70,90);x.fillStyle=rgbm([40,160,60],L*1.1);x.beginPath();x.arc(20,25,7,0,7);x.fill();x.fillStyle=rgbm([30,30,30],L);x.beginPath();x.arc(50,25,7,0,7);x.fill();
      x.fillStyle=rgbm([210,180,30],L);x.fillRect(28,48,30,30);x.fillStyle=rgbm([200,20,20],L*1.1);x.beginPath();x.arc(43,63,11,0,7);x.fill();
      if(ls.mode!=='ir'||1){x.fillStyle=ls.power?'rgba(120,255,140,.95)':'rgba(60,90,60,.8)';x.beginPath();x.arc(20,25,3,0,7);x.fill()}},{L:1,fk:0,fc:[0,0,0]})}});
  // la bancada (debajo de la mesa) y la mesa de delante
  boxQ(Q,b.x0,b.x1,0,b.ty-.05,b.tz0,b.tz1,[58,84,98],{bias:-.01,front:(g,K)=>{const L=lit([.3,.4,b.tz0]);const P=[[b.x0,b.ty-.05,b.tz0],[b.x1,b.ty-.05,b.tz0],[b.x0,0,b.tz0],[b.x1,0,b.tz0]];
    texQuad(g,K,P,580,160,x=>{x.fillStyle=rgbm([58,84,98],L*.92);x.fillRect(0,0,580,160);x.fillStyle=rgbm([200,200,190],L);x.fillRect(40,20,120,40);x.fillStyle=rgbm([60,60,60],L);x.font='700 13px Inter';x.textAlign='left';x.fillText('CIZALLA HIDRÁULICA',46,36);x.fillText('3000 × 6 mm · 1987',46,52);
      x.fillStyle=rgbm(YEL,L);x.fillRect(0,0,580,6);if(ls.frontBlood)frontBlood(x,580,160,ls,L)},{L:1,fk:0,fc:[0,0,0]})}});
  boxQ(Q,b.x0,b.x1,b.ty-.05,b.ty,b.tz0,b.bz0-.02,STEEL,{bias:.0,front:null});
  // la cuchilla de abajo (el canto de atrás de la mesa)
  boxQ(Q,b.x0,b.x1,b.ty-.06,b.ty+.005,b.bz0-.02,b.tz1,[200,204,206],{bias:.01});
  // el pisador (barra con cilindros) delante del carro
  boxQ(Q,b.x0,b.x1,1.52,1.66,.70,.78,BLUEG,{bias:.03});
  for(let i=0;i<7;i++){const x=lerp(b.x0+.18,b.x1-.18,i/6);cylItem(Q,x,.74,1.36,1.52,.035,.035,[60,60,62],{lit,bias:.035})}
  // el plato de atrás (patas) y el tope
  boxQ(Q,b.x0+.05,b.x1-.05,b.py-.05,b.py,b.pz0,b.pz1,[112,116,118],{bias:-.02});
  // las manchas del plato y de la mesa se pintan dentro de su cara (así quedan siempre debajo de lo que haya encima)
  quadW(Q,[[b.x0+.05,b.py+.001,b.pz0],[b.x1-.05,b.py+.001,b.pz0],[b.x1-.05,b.py+.001,b.pz1],[b.x0+.05,b.py+.001,b.pz1]],[123,128,130],{bias:-.018,f:(g,K)=>(ls.decals.plate||[]).forEach(fn=>fn(g,K))});
  quadW(Q,[[b.x0,b.ty+.006,b.tz0],[b.x1,b.ty+.006,b.tz0],[b.x1,b.ty+.006,b.tz1],[b.x0,b.ty+.006,b.tz1]],[0,0,0],{a:0,bias:.012,f:(g,K)=>(ls.decals.table||[]).forEach(fn=>fn(g,K))});
  [[b.x0+.15,b.pz1-.1],[b.x1-.15,b.pz1-.1]].forEach(([x,z])=>boxQ(Q,x-.04,x+.04,0,b.py-.05,z-.04,z+.04,DARK,{bias:-.03}));
  boxQ(Q,b.x0+.12,b.x1-.12,b.py,b.py+.1,1.93,1.98,[180,150,40],{bias:.01});
  // el carro y el protector
  ramItems(Q,ls,lit);guardItem(Q,ls,lit);pedalItem(Q,ls,lit);tapeItems(Q,ls,lit)}
// la sangre de la cara de delante de la bancada (textura 580×160: x ↔ SH.x0..x1, y ↔ .80..0)
function frontBlood(x,w,h,ls,L){ls.frontBlood.forEach(s=>{const px=(s.x-SH.x0)/(SH.x1-SH.x0)*w,py=(1-s.y/(SH.ty-.05))*h;x.fillStyle=rgbma(s.col,L,s.a);x.beginPath();x.ellipse(px,py,s.r*w/2.9,s.r*h/.8*1.2,0,0,7);x.fill();
  if(s.run>0){x.fillRect(px-2,py,4,s.run*h)}})}
// ---------- el resto de la nave ----------
function naveProps(Q,ls,lit){
  // chapas apiladas en un palé (atrás, a la izquierda)
  boxQ(Q,-3.2,-2.0,0,.14,3.4,4.4,[150,120,80],{bias:0});for(let i=0;i<9;i++)boxQ(Q,-3.18+hash(i)*.02,-2.02,.14+i*.035,.14+(i+1)*.035-.004,3.42,4.38,[150+hash(i*3)*30,156+hash(i*3)*30,160+hash(i*3)*30],{bias:.001*i});
  // plegadora al fondo
  boxQ(Q,2.9,5.1,0,2.0,2.5,3.2,[70,96,80],{bias:0});boxQ(Q,3.0,5.0,.9,1.0,2.2,2.5,STEEL,{bias:.01});boxQ(Q,2.9,3.2,0,2.4,2.4,3.3,[64,88,74],{bias:.01});boxQ(Q,4.8,5.1,0,2.4,2.4,3.3,[64,88,74],{bias:.01});
  // banco de trabajo con tornillo (delante a la derecha) y estanterías
  boxQ(Q,3.0,5.0,.86,.92,-3.0,-2.2,[110,84,58],{bias:.01});[[3.05,-2.95],[4.95,-2.95],[3.05,-2.25],[4.95,-2.25]].forEach(([x,z])=>boxQ(Q,x-.03,x+.03,0,.86,z-.03,z+.03,DARK,{bias:0}));
  boxQ(Q,3.3,3.5,.92,1.08,-2.5,-2.3,[60,70,80],{bias:.02});boxQ(Q,5.6,5.95,0,2.2,-4.2,-1.6,[130,70,40],{bias:0});
  for(let k=0;k<4;k++)boxQ(Q,5.55,5.95,.3+k*.5,.34+k*.5,-4.2,-1.6,[150,90,50],{bias:.01});
  // bidón azul y la carretilla de botellas
  cylItem(Q,4.3,1.1,0,.9,.29,.29,[40,70,150],{lit,bias:.02,topCol:[30,52,110]});cylItem(Q,4.8,.5,0,1.5,.11,.11,[60,110,70],{lit,bias:.02});cylItem(Q,5.05,.6,0,1.5,.11,.11,[160,40,40],{lit,bias:.02});
  // extintor en la pared del fondo
  cylItem(Q,NX1-.18,-.6,.9,1.45,.09,.09,[200,30,30],{lit,bias:.03})}
function naveShell(Q,QB,ls,env,lit){const mo=ls.mode;
  const fA=floorAlb(),fl=bakedWall('fl16',fA,(i,j)=>[NX0+i/FPX,0,NZ1-j/FPX],env);
  QB.push({p:[[NX0,0,NZ1],[NX1,0,NZ1],[NX1,0,NZ0],[NX0,0,NZ0]],c:[0,0,0],a:0,bias:-6,nocull:1,f:(g,K)=>texQuad(g,K,[[NX0,0,NZ1],[NX1,0,NZ1],[NX0,0,NZ0],[NX1,0,NZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const pA=patchAlb(),pl=bakedWall('pa16',pA,(i,j)=>[PATCH.x0+i/PPX,0,PATCH.z1-j/PPX],env);const PP=[[PATCH.x0,0,PATCH.z1],[PATCH.x1,0,PATCH.z1],[PATCH.x0,0,PATCH.z0],[PATCH.x1,0,PATCH.z0]];
  QB.push({p:[PP[0],PP[1],PP[3],PP[2]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,PP,pA.width,pA.height,x=>x.drawImage(pl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('w16x',wallAlb16('w16x',NZ1-NZ0,NC,{fn:(x,pw,ph)=>{// el portón corredero y un reloj
      const X=z=>(NZ1-z)*WPX,Y=y=>(NC-y)*WPX;x.fillStyle='rgb(150,156,150)';x.fillRect(X(2.6),Y(4.0),X(-1.4)-X(2.6),Y(0)-Y(4.0));x.strokeStyle='rgba(40,44,40,.5)';x.lineWidth=3;for(let z=-1.4;z<2.6;z+=.25){x.beginPath();x.moveTo(X(z),Y(4.0));x.lineTo(X(z),Y(0));x.stroke()}
      x.fillStyle='rgb(206,172,36)';x.fillRect(X(2.6),Y(4.08),X(-1.4)-X(2.6),12);
      x.fillStyle='rgb(240,240,236)';x.beginPath();x.arc(X(-2.6),Y(3.3),.22*WPX,0,7);x.fill();x.strokeStyle='rgb(30,30,30)';x.lineWidth=4;x.stroke()}}),(i,j)=>[NX1,NC-j/WPX,NZ1-i/WPX],[[NX1,NC,NZ1],[NX1,NC,NZ0],[NX1,0,NZ1],[NX1,0,NZ0]]);
  wall('w16z1',wallAlb16('w16z1',NX1-NX0,NC),(i,j)=>[NX0+i/WPX,NC-j/WPX,NZ1],[[NX0,NC,NZ1],[NX1,NC,NZ1],[NX0,0,NZ1],[NX1,0,NZ1]]);
  wall('w16z0',wallAlb16('w16z0',NX1-NX0,NC,{fn:(x,pw,ph)=>{// la puerta de la oficina y su ventana
      const X=xx=>(NX1-xx)*WPX,Y=y=>(NC-y)*WPX;x.fillStyle='rgb(176,180,170)';x.fillRect(X(-2.0),Y(3.0),X(-5.0)-X(-2.0),Y(0)-Y(3.0));x.fillStyle='rgb(90,110,140)';x.fillRect(X(-2.4),Y(2.6),X(-3.6)-X(-2.4),Y(1.4)-Y(2.6));
      x.fillStyle='rgb(120,100,80)';x.fillRect(X(-4.0),Y(2.1),X(-4.9)-X(-4.0),Y(0)-Y(2.1));x.fillStyle='rgb(40,40,40)';x.fillRect(X(-4.1)-10,Y(1.0),8,20)}}),(i,j)=>[NX1-i/WPX,NC-j/WPX,NZ0],[[NX1,NC,NZ0],[NX0,NC,NZ0],[NX1,0,NZ0],[NX0,0,NZ0]])}
