// ================== EL DEPÓSITO ==================
// x a la derecha, z hacia el fondo. La cámara 2 está arriba, en la esquina delantera izquierda.
const MX0=-2.8,MX1=2.8,MZ0=-.2,MZ1=5.4,MH=2.8,BZ=5.33;
const DCOL=[-1.95,-1.2,-.45],DROW=[1.64,1.0,.36],DW=.68,DH=.56,CDEP=2.1;
// puerta n: bisagra a la DERECHA (se abre hacia la cámara y enseña la cara interior), palanca a la izquierda
const DOOR=n=>{const r=Math.floor((n-10)/3),c=(n-10)%3;return {n,r,c,cx:DCOL[c],y0:DROW[r],y1:DROW[r]+DH,hx:DCOL[c]+DW/2,ty:DROW[r]+.1}};
const D14=DOOR(14),D15=DOOR(15);
const XD={x0:1.15,x1:2.15,h:2.1};                // puerta del pasillo (bisagra a la derecha, abre hacia dentro)
const AUT={x0:1.6,x1:2.3,z0:.9,z1:2.7,h:.9};     // mesa de autopsias
const GUR={len:1.95,w:.6,h:1.0};                 // camilla
const CAM2={x:-.9,y:2.62,z:-.1,yaw:.158,pitch:-.309,F:1150};
// ---------- texturas que no cambian (se pintan una vez) ----------
const TXC={};
function txc(key,w,h,fn){if(!TXC[key]){const [c,x]=OFF(w,h);fn(x,w,h);TXC[key]=c}return TXC[key]}
function steel(x,w,h,k=1){const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,rgbm([196,200,202],k));g.addColorStop(.5,rgbm([168,172,176],k));g.addColorStop(1,rgbm([150,154,158],k));x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<220;i++){const y=hash(i*7.3)*h,l=20+hash(i*3.1)*w*.6,x0=hash(i*1.7)*w;x.fillStyle=hash(i*9.1)<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';x.fillRect(x0,y,l,1)}}
// cara de una puerta de nevera vista de frente: palanca a la izquierda, placa con el número arriba, junta de goma
function doorFront(n,card){return txc('df'+n+(card?'c':''),340,280,(x,w,h)=>{steel(x,w,h,1);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=4;x.strokeRect(2,2,w-4,h-4);
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=2;x.strokeRect(10,10,w-20,h-20);
  // palanca de cierre (vertical, cromada) con su pestillo
  const lg=x.createLinearGradient(26,0,58,0);lg.addColorStop(0,'#5a5e62');lg.addColorStop(.4,'#eef0f2');lg.addColorStop(1,'#6a6e72');x.fillStyle=lg;rr(x,30,70,26,150,10);x.fill();x.fillStyle='#3a3c40';x.fillRect(24,90,38,14);x.fillRect(24,186,38,14);
  // placa negra con el número y portatarjetas
  x.fillStyle='#16181a';rr(x,w/2-40,22,80,48,6);x.fill();x.font='bold 40px Inter';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e8e8e0';x.fillText(String(n),w/2,47);
  x.strokeStyle='rgba(40,40,40,.7)';x.lineWidth=3;x.strokeRect(w/2+70,26,110,70);x.fillStyle='rgba(235,232,220,.92)';x.fillRect(w/2+74,30,102,62);
  if(card){x.fillStyle='rgba(30,30,80,.85)';x.font='italic 500 19px Inter';x.textAlign='left';x.fillText('V. 14',w/2+82,48);x.fillText('03:40',w/2+82,74)}
  else{x.strokeStyle='rgba(120,120,120,.5)';x.lineWidth=1;[48,62,76].forEach(y=>{x.beginPath();x.moveTo(w/2+82,y);x.lineTo(w/2+168,y);x.stroke()})}})}
// cara interior: chapa lisa, la junta negra alrededor y (en la del 14, desde las cuatro) las rayas de sangre de unos dedos sin uñas
function doorInner(n,scr){return txc('di'+n+(scr?'s':''),340,280,(x,w,h)=>{steel(x,w,h,.82);x.strokeStyle='#121214';x.lineWidth=14;rr(x,8,8,w-16,h-16,10);x.stroke();
  if(scr)scratches(x,w,h,7)})}
function scratches(x,w,h,seed){for(let gI=0;gI<11;gI++){const bx=40+hash(gI*3.7+seed)*(w-120),by=30+hash(gI*5.1+seed)*(h-110),len=40+hash(gI*2.3+seed)*110,ang=-.25+hash(gI*7.7+seed)*.5,dry=.55+hash(gI*1.9)*.4;
    for(let f=0;f<4;f++){x.strokeStyle=`rgba(${90+40*hash(gI+f)|0},${8+10*hash(f*3+gI)|0},10,${dry*(1-f*.12)})`;x.lineWidth=2.2+hash(gI*5+f)*3.2;x.lineCap='round';x.beginPath();const ox=bx+f*11*Math.cos(ang),oy=by+f*11*Math.sin(ang)*.3;
      x.moveTo(ox,oy);x.bezierCurveTo(ox+len*.3*Math.sin(ang),oy+len*.35,ox+len*.15*Math.sin(ang),oy+len*.7,ox+len*.25*Math.sin(ang),oy+len);x.stroke();
      x.fillStyle=`rgba(110,12,12,${dry})`;x.beginPath();x.ellipse(ox,oy,3.2,4.5,0,0,7);x.fill()}}
  // una uña entera, arrancada, pegada en la junta
  x.fillStyle='rgba(225,200,180,.95)';x.save();x.translate(w-40,h*.55);x.rotate(.5);x.beginPath();x.ellipse(0,0,7,10,0,0,7);x.fill();x.fillStyle='rgba(120,20,20,.9)';x.fillRect(-6,6,12,4);x.restore()}
// azulejos: líneas de junta proyectadas sobre una cara rectangular (p0 arriba-izq, p1 arriba-der, p3 abajo-izq)
function tileF(nu,nv,col){return (g,K,it,q)=>{if(it.d>9)return;const [A,B,C,D]=q.p;g.strokeStyle=col;g.lineWidth=Math.max(.7,K.F*.004/it.d);g.beginPath();
  for(let i=1;i<nu;i++){const a=K.P(...vM(A,D,i/nu)),b=K.P(...vM(B,C,i/nu));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
  for(let i=1;i<nv;i++){const a=K.P(...vM(A,B,i/nv)),b=K.P(...vM(D,C,i/nv));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}}
// caja orientada (camilla, carro): centro (cx,cz), rumbo yaw (largo a lo largo del rumbo)
function obox(Q,cx,cz,yaw,len,wid,y0,y1,c,o={}){const f=[Math.sin(yaw),0,Math.cos(yaw)],r=[Math.cos(yaw),0,-Math.sin(yaw)],P=(l,y,w)=>[cx+f[0]*l+r[0]*w,y,cz+f[2]*l+r[2]*w],L=len/2,Wd=wid/2,b=o.bias||0;
  quadW(Q,[P(-L,y1,-Wd),P(L,y1,-Wd),P(L,y1,Wd),P(-L,y1,Wd)],c.map(v=>v*1.08),{bias:b});
  [[-L,-Wd,L,-Wd,.75],[L,-Wd,L,Wd,.9],[L,Wd,-L,Wd,.75],[-L,Wd,-L,-Wd,.9]].forEach(([l0,w0,l1,w1,k])=>quadW(Q,[P(l0,y0,w0),P(l0,y1,w0),P(l1,y1,w1),P(l1,y0,w1)],c.map(v=>v*k),{bias:b}))}
// ---------- estado del mundo en el instante wt ----------
// ángulo de las puertas: 0 cerrada · ~1.6 abierta del todo
function door14A(wt){
  if(wt<LT(4)-.6)return 0;                                   // llega el cuerpo: el 14 está cerrado y vacío
  if(wt<T_SHUT)return 1.75;                                  // la bandeja fuera, con él encima
  if(wt<T_SHUT+.45)return lerp(1.75,.6,ez(wt,T_SHUT,T_SHUT+.45));               // la arrastra con la mano mientras se aparta
  if(wt<T_SHUT+.6)return .6*(1-Math.pow(seg01(wt,T_SHUT+.45,T_SHUT+.6),2));       // y se cierra sola (golpe)
  if(wt<T_DOPEN){let a=0;KNOCKS.forEach(k=>{if(wt>k&&wt<k+.25)a=Math.max(a,.012*Math.exp(-(wt-k)*16)*Math.cos((wt-k)*90))});return Math.abs(a)}
  if(wt<LT(7)+.1)return wt<T_DOPEN+.5?1.0*ez(wt,T_DOPEN,T_DOPEN+.5):lerp(1.0,1.6,ez(wt,T_DOPEN+.5,T_DOPEN+.85));
  if(wt<T_BANG)return 0;
  if(wt<T_LATCH14){const k=wt-T_BANG;return .015*Math.exp(-k*12)*Math.abs(Math.cos(k*70))}
  if(wt<T_OPEN14)return .1*ez(wt,T_LATCH14,T_LATCH14+.12);
  return lerp(.1,1.85,ez(wt,T_OPEN14,T_OPEN14+1.3))}
function tray14(wt){
  if(wt<LT(4)-.6)return 0;
  if(wt<T_PUSH)return 1.85;
  if(wt<T_PUSHE)return 1.85*(1-ez(wt,T_PUSH,T_PUSHE));
  if(wt<T_PULL)return 0;
  if(wt<LT(7)+.1)return 1.1*ez(wt,T_PULL,T_PULL+1.0);
  if(wt<T_ROLL)return 0;
  return .9*ez(wt,T_ROLL,T_SLIDE)}
function door15A(wt){if(wt<T_JUMP)return 0;if(wt<T_CLOSE15)return lerp(1.2,.25,ez(wt,T_JUMP,T_CLOSE15));const k=wt-T_CLOSE15;let a=k<.25?.06+.05*Math.exp(-k*14)*Math.abs(Math.cos(k*40)):.06;K15.forEach(q=>{if(wt>q&&wt<q+.3)a+=.012*Math.exp(-(wt-q)*14)*Math.abs(Math.cos((wt-q)*80))});return a}
// la puerta del pasillo: la camilla la empuja; la doctora la abre; la cosa sale
function xdoorA(wt){if(wt>=LT(18))return 0;let a=0;const swing=(t0,open,hold)=>{if(wt<t0)return 0;const k=wt-t0;if(k<.35)return open*ease(k/.35);if(k<.35+hold)return open;const q=k-.35-hold;return open*Math.exp(-q*2.2)*Math.cos(q*3.2)};
  a=Math.max(a,swing(T_GUR-.15,1.45,2.6));a=Math.max(a,swing(T_DOC-.35,1.3,.9));a=Math.max(a,swing(T_EXIT,1.2,.7));return clamp(a,0,1.6)}
const isIR=wt=>wt>=T_IRSW&&wt<LT(18);
const lightsOn=wt=>wt<T_LOFF||wt>=LT(18);
// ---------- el mundo ----------
// o.mode: 'lit' | 'ir' ; o.monoff (sin figuras, para el cuadro del monitor)
function morgueWorld(wt,o={}){const QB=[],QI=[],QF0=[],QD=[],QK=[],Q=[],ir=o.mode==='ir';
  const env={lights:[],amb:ir?.03:.2,fall:ir?.15:.13,tint:ir?[1,1,1]:[.95,1.02,1.0],max:1.35};
  if(ir)env.lights.push({x:CAM2.x+.2,y:CAM2.y-.15,z:CAM2.z+.2,i:3.6,on:1});
  else{const fl=lightsOn(wt)?1:0;env.lights.push({x:-1.0,y:2.72,z:3.6,i:.9*fl,on:1},{x:1.0,y:2.72,z:1.9,i:.9*fl,on:1})}
  env.lights.push({x:1.65,y:2.3,z:5.3,i:.06,on:1});                     // el cartel de salida
  const fl=flashState(wt);if(fl&&fl.on)env.lights.push({x:fl.hit[0],y:fl.hit[1]+.2,z:fl.hit[2],i:.55,on:1});
  // suelo de resina gris (con la pendiente al sumidero), paredes de azulejo blanco y techo de placas
  const fc=[118,120,116],wc=[206,210,204],cc=[180,182,176];
  for(let x=MX0;x<MX1-1e-6;x+=.56)for(let z=MZ0;z<MZ1-1e-6;z+=.56){const x2=Math.min(MX1,x+.56),z2=Math.min(MZ1,z+.56);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],fc.map(v=>v*(.97+.06*hash(x*3+z*7))));quadW(QB,[[x,MH,z],[x2,MH,z],[x2,MH,z2],[x,MH,z2]],cc,{f:tileF(1,1,'rgba(0,0,0,.25)')})}
  const tl='rgba(80,90,88,.35)';
  for(let x=MX0;x<MX1-1e-6;x+=.56)for(let y=0;y<MH-1e-6;y+=.7){const x2=Math.min(MX1,x+.56),y2=Math.min(MH,y+.7);if(x2>XD.x0+.01&&x<XD.x1-.01&&y<XD.h-.01)continue;quadW(QB,[[x,y2,MZ1],[x2,y2,MZ1],[x2,y,MZ1],[x,y,MZ1]],wc,{f:tileF(5,4,tl)})}
  [[XD.x0,XD.x1,XD.h,MH]].forEach(([a,b,y0,y1])=>quadW(QB,[[a,y1,MZ1],[b,y1,MZ1],[b,y0,MZ1],[a,y0,MZ1]],wc,{f:tileF(4,1,tl)}));
  for(let z=MZ0;z<MZ1-1e-6;z+=.56)for(let y=0;y<MH-1e-6;y+=.7){const z2=Math.min(MZ1,z+.56),y2=Math.min(MH,y+.7);quadW(QB,[[MX0,y2,z],[MX0,y2,z2],[MX0,y,z2],[MX0,y,z]],wc.map(v=>v*.94),{f:tileF(5,4,tl)});quadW(QB,[[MX1,y2,z2],[MX1,y2,z],[MX1,y,z],[MX1,y,z2]],wc.map(v=>v*.9),{f:tileF(5,4,tl)})}
  // zócalo sanitario (media caña) y franja verde de azulejo
  [[MX0+.004,MX1-.004]].forEach(([a,b])=>{quadW(QD,[[a,.12,MZ1-.004],[b,.12,MZ1-.004],[b,0,MZ1-.004],[a,0,MZ1-.004]],[110,140,128]);quadW(QD,[[a,1.22,MZ1-.004],[b,1.22,MZ1-.004],[b,1.15,MZ1-.004],[a,1.15,MZ1-.004]],[90,150,132])});
  quadW(QD,[[MX0+.004,.12,MZ0],[MX0+.004,.12,MZ1],[MX0+.004,0,MZ1],[MX0+.004,0,MZ0]],[106,136,124]);quadW(QD,[[MX1-.004,.12,MZ1],[MX1-.004,.12,MZ0],[MX1-.004,0,MZ0],[MX1-.004,0,MZ1]],[100,130,118]);
  quadW(QD,[[MX0+.004,1.22,MZ0],[MX0+.004,1.22,MZ1],[MX0+.004,1.15,MZ1],[MX0+.004,1.15,MZ0]],[88,146,128]);quadW(QD,[[MX1-.004,1.22,MZ1],[MX1-.004,1.22,MZ0],[MX1-.004,1.15,MZ0],[MX1-.004,1.15,MZ1]],[84,140,124]);
  // sumidero redondo en el centro del suelo
  QD.push({p:[[.25,.002,2.65],[.55,.002,2.65],[.55,.002,2.95]],c:[0,0,0],a:0,f:(g,K,it)=>{const c=K.P(.4,.002,2.8),e=K.P(.52,.002,2.8),f=K.P(.4,.002,2.92);if(!c||!e||!f)return;const rx=Math.hypot(e[0]-c[0],e[1]-c[1]),ry=Math.hypot(f[0]-c[0],f[1]-c[1]);
    g.fillStyle=rgbm([40,42,40],clamp(it.L*1.4,.1,1));g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,7);g.fill();g.strokeStyle=rgbm([150,152,150],clamp(it.L*1.4,.1,1));g.lineWidth=1.5;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(c[0]+i*rx/4,c[1]-ry*Math.sqrt(1-(i/4)**2));g.lineTo(c[0]+i*rx/4,c[1]+ry*Math.sqrt(1-(i/4)**2));g.stroke()}}});
  // lo que se ha ido quedando en el suelo: el rastro, la sangre de la doctora, la sábana
  QD.push({p:[[-1.2,.002,4.0],[1,.002,4.0],[0,.002,3.0]],c:[0,0,0],a:0,f:(g,K,it)=>floorMarks(g,K,wt,ir,it.L)});
  // techo: dos pantallas fluorescentes (encendidas o apagadas)
  [[-1.0,3.6],[1.0,1.9]].forEach(([x,z])=>{const on=lightsOn(wt)&&!ir;obox(QK,x,z,0,1.25,.32,MH-.08,MH-.005,on?[255,255,250]:[150,150,146],{bias:.02});
    if(on)QK.push({p:[[x-.1,MH-.09,z],[x+.1,MH-.09,z],[x,MH-.09,z+.1]],c:[0,0,0],a:0,f:(g,K)=>{const p=K.P(x,MH-.1,z);if(p)glowAt(g,p[0],p[1],K.F*.9/p[2],[235,245,240],.35)}})});
  // reloj de pared encima de la puerta (marca lo mismo que el grabador)
  const ck=[.55,2.38,MZ1-.01];QK.push({p:[[ck[0]-.15,ck[1]+.15,ck[2]],[ck[0]+.15,ck[1]+.15,ck[2]],[ck[0]+.15,ck[1]-.15,ck[2]],[ck[0]-.15,ck[1]-.15,ck[2]]],c:[0,0,0],a:0,f:(g,K,it)=>{const P4=[[ck[0]-.15,ck[1]+.15,ck[2]],[ck[0]+.15,ck[1]+.15,ck[2]],[ck[0]-.15,ck[1]-.15,ck[2]],[ck[0]+.15,ck[1]-.15,ck[2]]];
    texQuad(g,K,P4,200,200,x=>{x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
      const [h,m,s]=clockHM(wt);const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();x.strokeStyle='#b02020';x.lineWidth=2;const sa=s/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()},{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})}});
  // cartel de SALIDA (con batería: se queda encendido en el apagón)
  QK.push({p:[[1.4,2.32,MZ1-.03],[1.9,2.32,MZ1-.03],[1.9,2.15,MZ1-.03]],c:[0,0,0],a:0,f:(g,K)=>{const P4=[[1.4,2.33,MZ1-.03],[1.9,2.33,MZ1-.03],[1.4,2.15,MZ1-.03],[1.9,2.15,MZ1-.03]];texQuad(g,K,P4,250,90,x=>{x.fillStyle='#1e8a3a';x.fillRect(0,0,250,90);x.fillStyle='#f4fff4';x.font='bold 50px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('SALIDA',125,47)},{L:1,fk:0,fc:[0,0,0]});const p=K.P(1.65,2.24,MZ1-.04);if(p)glowAt(g,p[0],p[1],K.F*.35/p[2],[120,255,150],ir?.25:.12)}});
  // ---- la pared de neveras: marco, puertas cerradas y los huecos del 14 y el 15 ----
  const bankC=[178,182,184];
  // interior de los compartimentos 14 y 15 (se ve por el hueco cuando su puerta no está cerrada del todo)
  [D14,D15].forEach(D=>{const a=D===D14?door14A(wt):door15A(wt);if(a<.004)return;const x0=D.cx-.31,x1=D.cx+.31,y0=D.y0+.03,y1=D.y1-.03,z1=BZ+CDEP,ic=[60,64,70];
    quadW(QI,[[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1]],ic.map(v=>v*.5));quadW(QI,[[x0,y0,BZ],[x0,y1,BZ],[x0,y1,z1],[x0,y0,z1]],ic.map(v=>v*.8));quadW(QI,[[x1,y0,z1],[x1,y1,z1],[x1,y1,BZ],[x1,y0,BZ]],ic.map(v=>v*.7));
    quadW(QI,[[x0,y1,BZ],[x1,y1,BZ],[x1,y1,z1],[x0,y1,z1]],ic.map(v=>v*.6));quadW(QI,[[x0,y0,z1],[x1,y0,z1],[x1,y0,BZ],[x0,y0,BZ]],ic.map(v=>v*.9));
    // rieles de la bandeja
    [x0+.02,x1-.02].forEach(xr=>lineItem(QI,[[xr,D.ty-.03,BZ],[xr,D.ty-.03,BZ+1],[xr,D.ty-.03,z1]],[120,124,128],.02,{bias:-.1}))});
  // lo que hay dentro del 14 y el 15 (bandeja y cuerpo), antes de pintar la cara de las neveras: solo se ve por el hueco
  QI.push({p:[[D14.cx,D14.ty,BZ+1],[D14.cx+.1,D14.ty,BZ+1],[D14.cx,D14.ty+.1,BZ+1]],c:[0,0,0],a:0,f:(g,K)=>{if(door14A(wt)>.004){drawTray(g,K,D14,tray14(wt),'in',wt,o)}}});
  QI.push({p:[[D15.cx,D15.ty,BZ+1],[D15.cx+.1,D15.ty,BZ+1],[D15.cx,D15.ty+.1,BZ+1]],c:[0,0,0],a:0,f:(g,K)=>{if(door15A(wt)>.004)drawTray(g,K,D15,0,'in',wt,o)}});
  const BX0=-2.36,BX1=-.04,BY0=.2,BY1=2.3;
  // marco: tiras entre los huecos (los huecos del 14 y el 15 quedan abiertos para sus puertas)
  const cells=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)cells.push(DOOR(10+r*3+c));
  const xs=[BX0,...DCOL.flatMap(c=>[c-DW/2,c+DW/2]),BX1],ys=[BY0,...[...DROW].reverse().flatMap(y=>[y,y+DH]),BY1];
  for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const inC=i%2===1&&j%2===1;if(inC)continue;quadW(QF0,[[xs[i],ys[j+1],BZ],[xs[i+1],ys[j+1],BZ],[xs[i+1],ys[j],BZ],[xs[i],ys[j],BZ]],bankC)}
  // laterales y remate de la pared de neveras (sobresale 7 cm)
  quadW(QF0,[[BX1,BY0,BZ],[BX1,BY1,BZ],[BX1,BY1,MZ1],[BX1,BY0,MZ1]],bankC.map(v=>v*.8));quadW(QF0,[[BX0,BY1,BZ],[BX1,BY1,BZ],[BX1,BY1,MZ1],[BX0,BY1,MZ1]],bankC.map(v=>v*1.05));
  quadW(QF0,[[BX0,BY0,BZ],[BX1,BY0,BZ],[BX1,0,BZ],[BX0,0,BZ]],[70,74,78]);
  // puertas cerradas (las que no se mueven nunca)
  cells.forEach(D=>{if(D.n===14||D.n===15)return;const P4=[[D.cx-DW/2,D.y1,BZ-.004],[D.cx+DW/2,D.y1,BZ-.004],[D.cx-DW/2,D.y0,BZ-.004],[D.cx+DW/2,D.y0,BZ-.004]];
    QF0.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[150,150,150],a:0,f:(g,K,it)=>texQuad(g,K,P4,340,280,x=>x.drawImage(doorFront(D.n,0),0,0),{L:clamp(it.L*1.0+.04,0,1.2),fk:0,fc:[0,0,0]})})});
  // puertas 14 y 15: hoja con grosor, cara de fuera, cara de dentro y canto
  [[D14,door14A(wt),wt>=KNOCKS[0]],[D15,door15A(wt),false]].forEach(([D,a,scr])=>leafItems(Q,D,a,scr,wt));
  // ---- la bandeja del 14 / 15 fuera de la nevera (lo que asoma) ----
  Q.push({p:[[D14.cx,D14.ty,BZ-.3],[D14.cx+.1,D14.ty,BZ-.3],[D14.cx,D14.ty,BZ-.6]],c:[0,0,0],a:0,bias:.0,f:(g,K)=>drawTray(g,K,D14,tray14(wt),'out',wt,o)});
  // ---- puerta del pasillo (doble acción, con ventanuco de vidrio armado) ----
  xdoorItems(QB,Q,wt,ir);
  // ---- mesa de autopsias, balanza colgante y carro de instrumental ----
  const ss=[188,192,196];cube(Q,S0,AUT.x0,AUT.x1,AUT.h-.05,AUT.h,AUT.z0,AUT.z1,ss,{bias:.02});
  quadW(Q,[[AUT.x0+.06,AUT.h+.002,AUT.z0+.08],[AUT.x1-.06,AUT.h+.002,AUT.z0+.08],[AUT.x1-.06,AUT.h+.002,AUT.z1-.08],[AUT.x0+.06,AUT.h+.002,AUT.z1-.08]],ss.map(v=>v*.82),{bias:.05});
  cube(Q,S0,(AUT.x0+AUT.x1)/2-.14,(AUT.x0+AUT.x1)/2+.14,0,AUT.h-.05,(AUT.z0+AUT.z1)/2-.3,(AUT.z0+AUT.z1)/2+.3,ss.map(v=>v*.75));
  lineItem(Q,[[1.95,MH,1.4],[1.95,2.2,1.4],[1.95,1.75,1.4]],[90,90,90],.012,{bias:.1});rbox(Q,1.95,1.4,0,.22,.22,1.55,1.75,[200,200,196]);
  QK.push({p:[[1.95,1.5,1.4],[2.05,1.5,1.4],[1.95,1.45,1.5]],c:[0,0,0],a:0,f:(g,K,it)=>{const c=K.P(1.95,1.46,1.4),e=K.P(2.12,1.46,1.4);if(!c||!e)return;const r=Math.abs(e[0]-c[0]);g.fillStyle=rgbm([170,174,176],clamp(it.L*1.3,.1,1.1));g.beginPath();g.ellipse(c[0],c[1],r,r*.35,0,0,Math.PI);g.fill()}});
  cube(Q,S0,.95,1.4,.85,.88,1.7,2.2,ss);[[.97,1.72],[1.38,1.72],[.97,2.18],[1.38,2.18]].forEach(([x,z])=>cube(Q,S0,x-.012,x+.012,0,.85,z-.012,z+.012,[120,120,124]));cube(Q,S0,.95,1.4,.3,.32,1.7,2.2,ss.map(v=>v*.85));
  [[1.02,1.8,.18,.03],[1.08,1.95,.22,.025],[1.2,2.05,.16,.02]].forEach(([x,z,l,w])=>cube(Q,S0,x,x+l,.88,.895,z,z+w,[220,224,228],{bias:.05}));
  // ---- camilla aparcada junto a la pared (después de pasar el cuerpo a la bandeja) ----
  const gp=gurneyAt(wt);if(gp)Q.push({p:[[gp.x,.5,gp.z],[gp.x+.1,.5,gp.z],[gp.x,.6,gp.z]],c:[0,0,0],a:0,f:(g,K)=>drawGurney(g,K,gp,wt,o,env)});
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  return {QB,QI,QF0,QD,QK,Q,env}}
// hoja de una puerta de nevera girada a (bisagra a la derecha)
function leafCorners(D,a,off=0){const d=[-Math.cos(a),0,-Math.sin(a)],n=[Math.sin(a),0,-Math.cos(a)],h=[D.hx,0,BZ],f=vC(h,d,DW);const o=vK(n,off);
  return {d,n,TLf:vA([f[0],D.y1,f[2]],o),TRf:vA([h[0],D.y1,h[2]],o),BLf:vA([f[0],D.y0,f[2]],o),BRf:vA([h[0],D.y0,h[2]],o)}}
function leafItems(Q,D,a,scr,wt){const fr=leafCorners(D,a,.004),bk=leafCorners(D,a,-.05);
  const front=[fr.TLf,fr.TRf,fr.BLf,fr.BRf],back=[bk.TRf,bk.TLf,bk.BRf,bk.BLf];
  Q.push({p:[back[0],back[1],back[3],back[2]],c:[140,140,140],a:0,bias:a<.02?-.03:0,f:(g,K,it)=>texQuad(g,K,back,340,280,x=>x.drawImage(doorInner(D.n,scr),0,0),{L:clamp(it.L*.9+.03,0,1.2),fk:0,fc:[0,0,0]})});
  quadW(Q,[fr.TLf,bk.TLf,bk.BLf,fr.BLf],[150,154,158],{bias:a<.02?-.02:.01});
  Q.push({p:[front[0],front[1],front[3],front[2]],c:[150,150,150],a:0,bias:a<.02?.03:.02,f:(g,K,it)=>{texQuad(g,K,front,340,280,x=>x.drawImage(doorFront(D.n,D.n===14),0,0),{L:clamp(it.L*1.0+.04,0,1.2),fk:0,fc:[0,0,0]});
    // dedos que asoman por la rendija y se agarran al canto (el 14, al abrirse desde dentro)
    if(D.n===14&&wt>=T_LATCH14-.05&&wt<T_SLIDE+.2)edgeFingers(g,K,D,a,wt);if(D.n===15&&wt>=LT(19)+.4)edgeFingers15(g,K,D,a,wt)}})}
// cuatro dedos grises, sin uñas, que salen de dentro y rodean el canto libre de la puerta
function edgeFingers(g,K,D,a,wt){const lc=leafCorners(D,a,0),k=ez(wt,T_LATCH14-.05,T_LATCH14+.35),out=ez(wt,T_SLIDE-.3,T_SLIDE+.1);if(k<=0||out>=1)return;
  for(let f=0;f<4;f++){const y=D.y0+.22+f*.03+.006*Math.sin(wt*9+f),base=vC([lc.TLf[0],y,lc.TLf[2]],lc.n,.04),tip=vC(base,lc.n,-.055*k,lc.d,-.045*k);const A=K.P(...base),B=K.P(...tip),C=K.P(...vC(tip,lc.d,-.02*k));if(!A||!B||!C)continue;const sc=K.F/A[2];
    g.fillStyle=rgbm([168,166,160],.9);g.lineCap='round';capsule(g,A,B,sc*.0095,sc*.0085);capsule(g,B,C,sc*.0085,sc*.0075);g.fillStyle='rgba(110,12,14,.95)';g.beginPath();g.arc(C[0],C[1],sc*.008,0,7);g.fill();
    g.strokeStyle='rgba(120,14,14,.7)';g.lineWidth=Math.max(1,sc*.004);g.beginPath();g.moveTo(C[0],C[1]);g.lineTo(C[0]+sc*.004,C[1]+sc*.03*(1+f%2));g.stroke()}}
function edgeFingers15(g,K,D,a,wt){const lc=leafCorners(D,a,0),k=ez(wt,LT(19)+.4,LT(19)+1.0);if(k<=0)return;
  for(let f=0;f<3;f++){const y=D.y0+.08+f*.032,sc0=Math.sin(wt*7+f*1.3)*.008,base=vC([lc.TLf[0],y,lc.TLf[2]],lc.n,.035),tip=vC(base,lc.n,-.05*k,lc.d,-(.028+sc0)*k);const A=K.P(...base),B=K.P(...tip);if(!A||!B)continue;const sc=K.F/A[2];
    g.fillStyle=rgbm([226,190,170],.95);g.lineCap='round';capsule(g,A,B,sc*.009,sc*.008);g.fillStyle=f===1?'rgba(150,20,30,.95)':'rgba(120,10,12,.95)';g.beginPath();g.arc(B[0],B[1],sc*.0085,0,7);g.fill();
    g.strokeStyle='rgba(120,10,12,.75)';g.lineWidth=Math.max(1,sc*.004);g.beginPath();g.moveTo(B[0],B[1]);g.lineTo(B[0]-sc*.004,B[1]+sc*.035);g.stroke()}}
// la bandeja de acero (fuera: lo que asoma; dentro: lo que se ve por el hueco), con lo que lleve encima
function drawTray(g,K,D,o,part,wt,opt){const x0=D.cx-.27,x1=D.cx+.27,y=D.ty,zf=BZ-o,zb=zf+2.0,za=part==='out'?zf:Math.max(zf,BZ),zz=part==='out'?Math.min(BZ,zb):zb;if(zz>za+.005){
  const L=clamp(opt.lit?opt.lit([D.cx,y,(za+zz)/2]):.8,.05,1.2);const Pq=pp=>pp.map(p=>K.P(...p));
  const poly=(pts,col)=>{const s=Pq(pts);if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
  poly([[x0,y-.03,za],[x1,y-.03,za],[x1,y-.03,zz],[x0,y-.03,zz]],rgbm([120,124,128],L*.7));
  poly([[x0,y,za],[x1,y,za],[x1,y,zz],[x0,y,zz]],rgbm([186,190,194],L));
  [x0,x1].forEach(xx=>poly([[xx,y,za],[xx,y+.025,za],[xx,y+.025,zz],[xx,y,zz]],rgbm([210,214,218],L)));
  if(part==='out'){poly([[x0,y-.03,zf],[x1,y-.03,zf],[x1,y+.025,zf],[x0,y+.025,zf]],rgbm([150,154,158],L));const h0=K.P(D.cx-.12,y+.01,zf-.04),h1=K.P(D.cx+.12,y+.01,zf-.04);if(h0&&h1){g.strokeStyle=rgbm([225,228,230],L);g.lineWidth=Math.max(1.5,K.F*.014/h0[2]);g.beginPath();g.moveTo(h0[0],h0[1]);g.lineTo(h1[0],h1[1]);g.stroke()}}
  // sangre en la bandeja (después de que salga)
  if(D.n===14&&wt>=T_SLIDE){const s=Pq([[D.cx-.12,y+.003,zf+.05],[D.cx+.15,y+.003,zf+.05],[D.cx+.1,y+.003,Math.min(zz,zf+.9)],[D.cx-.14,y+.003,Math.min(zz,zf+.9)]]);if(s.every(Boolean)){g.fillStyle=`rgba(${opt.mode==='ir'?40:90},${opt.mode==='ir'?40:14},${opt.mode==='ir'?40:14},.55)`;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}}
  }if(opt.noFig)return;
  // el que esté en la bandeja
  if(D.n===14){const zc={z:BZ,keep:part};const bs=bodyState(wt);if(bs&&bs.where==='tray'){const J=bs.J;skDraw(g,K,J,CORPSE,{lit:opt.lit,zcut:zc,dead:!bs.alive,eyes:bs.eyes||0,mouth:bs.mouth||0,hl:opt.hl});if(bs.sheet!=null)drawSheet(g,K,bs.sheetP,bs.sheet,opt.lit,zc)}}
  if(D.n===15&&part==='in'&&wt>=T_JUMP){const J=docInDrawer();skDraw(g,K,J,DOCC,{lit:opt.lit,zcut:{z:BZ,keep:'in'},hl:opt.hl})}}
// ---- la sábana: malla sobre el cuerpo tumbado (sigue su perfil) ----
// sp: {o:[x,y,z] cabecera (centro, a la altura del soporte), dir:[x,0,z] hacia los pies, w: ancho del soporte}; top: hasta dónde cubre (0 = desde la cabeza, .3 = desde el pecho)
function drawSheet(g,K,sp,top,lit,zc){const N=14,M=8,len=2.05,hw=.36,D=vN(sp.dir),Rr=[D[2],0,-D[0]],prof=u=>{const L=u*len;return L<.25?.2*Math.sin(clamp(L/.25)*Math.PI*.5+.0)*.9:L<.55?.21:L<.9?.2:L<1.05?.18:L<1.7?.13:L<1.85?.17:.05};
  const pt=(i,j)=>{const u=lerp(top,1,i/N),v=lerp(-1,1,j/M),L=u*len,h=prof(u),cr=Math.max(0,1-Math.pow(Math.abs(v)/.78,2.2));let y=sp.o[1]+.015+h*Math.pow(cr,.55);
      const lat=v*hw;if(Math.abs(v)>.78)y=sp.o[1]+.015-(Math.abs(v)-.78)/.22*.09;return vC(sp.o,D,L,Rr,lat,[0,1,0],y-sp.o[1])};
  const G=[];for(let i=0;i<=N;i++){G.push([]);for(let j=0;j<=M;j++)G[i].push(pt(i,j))}
  const qs=[];for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=G[i][j],b=G[i+1][j],c=G[i+1][j+1],d=G[i][j+1];if(zc){const inn=[a,b,c,d].map(p=>p[2]>zc.z);const keep=zc.keep==='in';if(inn.every(v=>v!==keep))continue}
    const n=vN(vX(vS(b,a),vS(d,a)));qs.push({p:[a,b,c,d],n,dd:K.tr(...vM(a,c,.5))[2]})}
  qs.sort((x,y)=>y.dd-x.dd);const Ld=vN([-.3,1,-.4]);
  qs.forEach(q=>{const s=q.p.map(p=>K.P(...p));if(s.some(p=>!p))return;const sh=.55+.45*Math.abs(vD(q.n,Ld)),L=clamp((lit?lit(q.p[0]):1)*sh,.05,1.15);g.fillStyle=rgbm([236,236,230],L);g.strokeStyle=g.fillStyle;g.lineWidth=.8;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke()});
  // borde de la sábana doblada (cuando está bajada hasta el pecho)
  if(top>.05){const e0=K.P(...G[0][1]),e1=K.P(...G[0][M-1]);if(e0&&e1){g.strokeStyle=rgbm([200,200,194],clamp(lit?lit(G[0][4]):1,.05,1.1));g.lineWidth=Math.max(2,K.F*.025/e0[2]);g.beginPath();g.moveTo(e0[0],e0[1]);G[0].slice(1,M).forEach(p=>{const s=K.P(...p);if(s)g.lineTo(s[0],s[1])});g.stroke()}}}
// ---- la puerta del pasillo ----
function xdoorItems(QB,Q,wt,ir){const a=xdoorA(wt),h=XD.h,hx=XD.x1,w=XD.x1-XD.x0,f=[hx-Math.cos(a)*w,MZ1-Math.sin(a)*w];
  // marco y lo que se ve detrás (el pasillo en penumbra)
  QB.push({p:[[XD.x0,h,MZ1],[XD.x1,h,MZ1],[XD.x1,0,MZ1],[XD.x0,0,MZ1]],c:[0,0,0],a:0,f:(g,K)=>{const P=[[XD.x0,h,MZ1],[XD.x1,h,MZ1],[XD.x1,0,MZ1],[XD.x0,0,MZ1]].map(p=>K.P(...p));if(P.some(p=>!p))return;
    const on=!ir&&lightsOn(wt)||wt>=LT(16)&&wt<LT(18);g.fillStyle=on?'rgb(70,72,66)':'rgb(14,15,14)';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    const fl=K.P(XD.x0+.1,0,MZ1+1.2),fr=K.P(XD.x1-.1,0,MZ1+1.2);if(fl&&fr){g.fillStyle=on?'rgb(96,94,86)':'rgb(22,22,20)';g.beginPath();g.moveTo(P[3][0],P[3][1]);g.lineTo(P[2][0],P[2][1]);g.lineTo(fr[0],fr[1]);g.lineTo(fl[0],fl[1]);g.closePath();g.fill()}}});
  quadW(QB,[[XD.x0-.06,h+.06,MZ1-.006],[XD.x1+.06,h+.06,MZ1-.006],[XD.x1+.06,h,MZ1-.006],[XD.x0-.06,h,MZ1-.006]],[150,154,150]);
  [[XD.x0-.06,XD.x0],[XD.x1,XD.x1+.06]].forEach(([a0,a1])=>quadW(QB,[[a0,h,MZ1-.006],[a1,h,MZ1-.006],[a1,0,MZ1-.006],[a0,0,MZ1-.006]],[150,154,150]));
  const P4=[[f[0],h,f[1]],[hx,h,MZ1],[f[0],0,f[1]],[hx,0,MZ1]];
  Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:-.02,f:(g,K,it)=>texQuad(g,K,P4,300,630,x=>{x.fillStyle='#8c9a94';x.fillRect(0,0,300,630);x.fillStyle='#a8b4ae';x.fillRect(12,12,276,606);
      x.fillStyle=(!ir&&lightsOn(wt))?'#5c6460':'#1a1c1a';x.fillRect(95,70,110,150);x.strokeStyle='rgba(200,210,205,.35)';x.lineWidth=1.5;for(let q=80;q<220;q+=16){x.beginPath();x.moveTo(95,q);x.lineTo(205,q);x.stroke()}for(let q=105;q<205;q+=16){x.beginPath();x.moveTo(q,70);x.lineTo(q,220);x.stroke()}
      x.strokeStyle='#5a625e';x.lineWidth=6;x.strokeRect(95,70,110,150);x.fillStyle='#c8ccc8';x.fillRect(30,300,60,140);x.fillStyle='#7a8680';x.fillRect(0,540,300,90)},{L:clamp(it.L*1.0+.03,0,1.2),fk:0,fc:[0,0,0]})})}
// ---- la camilla ----
function gurneyAt(wt){if(wt>=LT(2)-.2&&wt<LT(3)){const g=gurPath(wt);return g}if(wt>=LT(3))return {x:-2.42,z:2.1,yaw:0,body:false};return null}
function drawGurney(g,K,gp,wt,opt,env){const f=[Math.sin(gp.yaw),0,Math.cos(gp.yaw)],r=[Math.cos(gp.yaw),0,-Math.sin(gp.yaw)],L=GUR.len/2,Wd=GUR.w/2,P=(l,y,w)=>[gp.x+f[0]*l+r[0]*w,y,gp.z+f[2]*l+r[2]*w];
  const lit=opt.lit||(()=>1),Lc=clamp(lit([gp.x,.8,gp.z]),.05,1.2),S=p=>K.P(...p);const poly=(pts,col)=>{const s=pts.map(S);if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
  const ln=(a,b,w,col)=>{const A=S(a),B=S(b);if(!A||!B)return;g.strokeStyle=col;g.lineWidth=Math.max(1,K.F*w/A[2]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()};
  const legs=[[-L+.08,-Wd+.05],[L-.08,-Wd+.05],[-L+.08,Wd-.05],[L-.08,Wd-.05]];
  const toCam=vN([K.c.x-gp.x,0,K.c.z-gp.z]);legs.sort((a,b)=>vD(vS(P(b[0],0,b[1]),P(a[0],0,a[1])),toCam));
  legs.forEach(([l,w])=>{ln(P(l,.1,w),P(l,GUR.h-.06,w),.022,rgbm([150,154,158],Lc));const wh=S(P(l,.05,w));if(wh){g.fillStyle=rgbm([30,30,32],Lc);g.beginPath();g.arc(wh[0],wh[1],K.F*.045/wh[2],0,7);g.fill()}});
  poly([P(-L+.05,.32,-Wd+.04),P(L-.05,.32,-Wd+.04),P(L-.05,.32,Wd-.04),P(-L+.05,.32,Wd-.04)],rgbm([160,164,168],Lc*.85));
  poly([P(-L,GUR.h-.06,-Wd),P(L,GUR.h-.06,-Wd),P(L,GUR.h-.06,Wd),P(-L,GUR.h-.06,Wd)],rgbm([150,154,158],Lc*.8));
  poly([P(-L,GUR.h-.03,-Wd+.02),P(L,GUR.h-.03,-Wd+.02),P(L,GUR.h-.03,Wd-.02),P(-L,GUR.h-.03,Wd-.02)],rgbm([70,90,110],Lc));
  // barandillas y asa de empuje (atrás)
  [-Wd,Wd].forEach(w=>ln(P(-L+.15,GUR.h+.12,w),P(L-.15,GUR.h+.12,w),.016,rgbm([200,204,208],Lc)));ln(P(-L-.02,GUR.h+.1,-Wd+.05),P(-L-.02,GUR.h+.1,Wd-.05),.02,rgbm([210,214,218],Lc));
  if(gp.body){const J=bodyOnGurney(gp);skDraw(g,K,J,CORPSE,{lit,dead:true,hl:opt.hl});drawSheet(g,K,{o:P(L-.05,GUR.h-.03,0),dir:vK(f,-1),w:GUR.w},0,lit)}
  if(!gp.body&&wt>=LT(3)){// la sábana quedó doblada sobre la camilla vacía? no: se fue con el cuerpo; queda la funda de plástico del colchón
  }}
