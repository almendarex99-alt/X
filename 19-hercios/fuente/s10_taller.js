// ================== EL TALLER (cámara 1) ==================
// x a la derecha, z hacia el fondo. La cámara 1 está arriba, en la esquina delantera izquierda, mirando al banco y al extractor.
const TX0=-3.4,TX1=3.4,TZ0=0,TZ1=6.2,TH=3.6;
const CAM1={x:-2.95,y:2.95,z:1.15,yaw:0.785,pitch:-0.336,F:1000};
const BENCH={x0:-.2,x1:2.8,z0:5.5,h:.9};                       // banco de trabajo contra la pared del fondo
const VISE={x:.5,z:5.6,y:BENCH.h};                              // tornillo de banco en el borde delantero
const BLADE={x:VISE.x,y0:VISE.y+.17,len:.45,z:VISE.z+.01};       // hoja de sierra mecánica sujeta de canto, de pie
const FAN={x:1.5,y:2.55,z:TZ1,r:.44};                           // extractor nuevo (pared del fondo, sobre el banco)
const ISO={x:-.55,y:1.45,z:TZ1};                                // interruptor seccionador del extractor
const DOORT={x:TX1,z0:3.0,z1:3.9,h:2.1};                        // puerta del pasillo (bisagra en z1, abre hacia dentro)
const SHELF={x0:-3.3,x1:-1.65,z0:5.68};                         // estantería metálica contra el fondo, a la izquierda
const LATHE={x0:-2.6,x1:-1.85,z0:2.4,z1:4.2};                   // torno
const DRILL={x:3.02,z:5.0};                                     // taladro de columna
// ---------- estado de las cosas ----------
function doorTA(n,u){if(n!==1)return 0;if(u<N1_DOOR)return 0;if(u<N1_DOOR+.45)return 1.35*ease((u-N1_DOOR)/.45);if(u<1.9)return 1.35;
  const k=u-1.9;return clamp(1.35*Math.exp(-k*1.25)*Math.cos(Math.min(k*.55,Math.PI/2)),0,1.35)*(u<3.4?1:0)}
const T_DLATCH=N1_DOOR+3.15;   // el muelle la cierra y encaja el pestillo
function isoA(n,u){if(n===3){if(u<N3_OFF)return 0;return Math.PI/2*ez(u,N3_OFF,N3_OFF+.16)}return (n===6||n===5)?Math.PI/2:0}   // 0 = ON (vertical) · π/2 = OFF
function lampsTaller(n,u){return {bench:.55,door:.5}}
// ---------- la linterna: rayo contra el taller (suelo, paredes, banco, torno) y contra la figura ----------
function rayBox(p,d,b){let t0=-1e9,t1=1e9,nrm=null;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-9){if(p[i]<b[0][i]||p[i]>b[1][i])return null;continue}
    let a=(b[0][i]-p[i])/d[i],c=(b[1][i]-p[i])/d[i],sg=-1;if(a>c){const q=a;a=c;c=q;sg=1}if(a>t0){t0=a;nrm=i}if(c<t1)t1=c;if(t0>t1)return null}return t0>0?t0:null}
function rayTaller(p,d,fig){let best=1e9,hit=null,isFig=false;
  const planes=[[1,0,0],[1,TH,0],[0,TX0,0],[0,TX1,0],[2,TZ1,0],[2,TZ0,0]];
  for(const [ax,v] of planes){if(Math.abs(d[ax])<1e-6)continue;const t=(v-p[ax])/d[ax];if(t>.05&&t<best){best=t}}
  [[[BENCH.x0,0,BENCH.z0],[BENCH.x1,BENCH.h,TZ1]],[[LATHE.x0,0,LATHE.z0],[LATHE.x1,1.15,LATHE.z1]],[[SHELF.x0,0,SHELF.z0],[SHELF.x1,2.2,TZ1]]].forEach(b=>{const t=rayBox(p,d,b);if(t!=null&&t<best)best=t});
  if(fig){// la figura: cilindro vertical alrededor de su eje
    const c=[fig.pel[0],fig.pel[2]],ox=p[0]-c[0],oz=p[2]-c[1],a=d[0]*d[0]+d[2]*d[2],b=2*(ox*d[0]+oz*d[2]),cc=ox*ox+oz*oz-.2*.2,disc=b*b-4*a*cc;
    if(disc>0&&a>1e-6){const t=(-b-Math.sqrt(disc))/(2*a),y=p[1]+d[1]*t;if(t>.05&&t<best&&y>.1&&y<fig.head[1]+.12){best=t;isFig=true}}}
  return {pt:vC(p,d,best),t:best,fig:isFig}}
// ---------- dibujos de pared ----------
function clockFace(x,sec){x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
  const h=Math.floor(sec/3600),m=Math.floor(sec/60)%60,s=sec%60;const ha=((h%12)+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();
  x.strokeStyle='#b02020';x.lineWidth=2;const sa=Math.floor(s)/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
function wallTex(P4,w,h,fn,L){return (g,K,it)=>texQuad(g,K,P4,w,h,fn,{L:L!=null?L:clamp(it.L*1.05+.03,0,1.1),fk:0,fc:[0,0,0]})}
const onWall=(x0,x1,y0,y1,z)=>[[x0,y1,z],[x1,y1,z],[x0,y0,z],[x1,y0,z]];
const onWallR=(z0,z1,y0,y1,x)=>[[x,y1,z0],[x,y1,z1],[x,y0,z0],[x,y0,z1]];
function gogglesSign(x,w,h){x.fillStyle='#f4f4f0';x.fillRect(0,0,w,h);x.fillStyle='#1f5fb0';x.beginPath();x.arc(w/2,92,74,0,7);x.fill();x.fillStyle='#fff';
  x.beginPath();x.ellipse(w/2-30,96,24,17,0,0,7);x.ellipse(w/2+30,96,24,17,0,0,7);x.fill();x.fillStyle='#1f5fb0';x.beginPath();x.ellipse(w/2-30,96,15,9,0,0,7);x.ellipse(w/2+30,96,15,9,0,0,7);x.fill();x.fillStyle='#fff';x.fillRect(w/2-8,92,16,6);
  x.fillStyle='#1b1b1b';x.font='bold 21px Inter';x.textAlign='center';x.fillText('USO OBLIGATORIO',w/2,196);x.fillText('DE GAFAS',w/2,222)}
function calTaller(x,w,h,day){x.fillStyle='#f3f0e4';x.fillRect(0,0,w,h);x.fillStyle='#a8281e';x.fillRect(0,0,w,60);x.fillStyle='#fff';x.font='bold 24px Inter';x.textAlign='center';x.fillText('MARZO 1998',w/2,40);
  x.font='14px Inter';const first=6;for(let d=1;d<=31;d++){const k=d+first-1,c=k%7,r=Math.floor(k/7);x.fillStyle=c===6?'#a8281e':'#333';x.fillText(String(d),18+c*26,84+r*30);
    if(d<day){x.strokeStyle='rgba(30,30,30,.65)';x.lineWidth=2;x.beginPath();x.moveTo(8+c*26,72+r*30);x.lineTo(28+c*26,90+r*30);x.stroke()}}
  x.fillStyle='#666';x.font='11px Inter';x.fillText('TALLERES METÁLICOS',w/2,h-10)}
// ---------- el extractor: carcasa, conducto, rejilla trasera (lamas), aspas con desenfoque de movimiento, motor y rejilla de alambre ----------
function circPts(cx,cy,z,r,n=28){const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r,z])}return o}
function polyFill(g,K,pts,col){const s=pts.map(p=>K.P(...p));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function fanItems(Q,n,u,lt){const on=fanRPS(n,u),k=on/FAN_RPS,z=FAN.z-.085,R=FAN.r,cx=FAN.x,cy=FAN.y;
  // carcasa cuadrada de chapa galvanizada (nueva: limpia, con la placa de características)
  cube(Q,S0,cx-.52,cx+.52,cy-.52,cy+.52,FAN.z-.08,FAN.z,[140,148,154],{bias:-.02});
  Q.push({p:[[cx-.4,cy+.4,z-.002],[cx+.4,cy+.4,z-.002],[cx,cy-.4,z-.002]],c:[0,0,0],a:0,bias:.03,f:(g,K,it)=>{const L=clamp(it.L*1.1,.05,1.2);
    // el hueco: detrás, las lamas exteriores; se abren con el aire (dejan pasar la luz naranja de la farola de fuera)
    polyFill(g,K,circPts(cx,cy,z-.001,R+.035),rgbm([60,64,68],L));polyFill(g,K,circPts(cx,cy,z+.004,R),'rgb(10,8,6)');
    const open=.15+.85*clamp(k*1.3);for(let i=0;i<9;i++){const y0=cy-R+(i+.5)*(2*R/9),hw=Math.sqrt(Math.max(0,R*R-(y0-cy)**2)),gap=.045*open*(.85+.3*hash(i*3.1+Math.floor(u*19)*.01*k));
      polyFill(g,K,[[cx-hw,y0+gap/2,z+.04],[cx+hw,y0+gap/2,z+.04],[cx+hw,y0-gap/2,z+.04],[cx-hw,y0-gap/2,z+.04]],`rgba(255,${150+20*hash(i)|0},70,${.22+.18*open})`)}
    const c=K.P(cx,cy,z+.05);if(c)glowAt(g,c[0],c[1],K.F*.45/c[2],[255,150,60],.05+.06*open);
    // aspas: 4, con su paso; desenfocadas según la velocidad (obturador de la cámara ~1/50 s)
    const ang=fanAng(n,u)*Math.PI*2,smear=on*Math.PI*2/50,N=on>.05?8:1;g.save();g.globalAlpha=N>1?1/N*2.1:1;
    for(let sI=0;sI<N;sI++){const a0=ang-smear*(sI/Math.max(1,N-1));for(let b=0;b<4;b++){const a=a0+b*Math.PI/2,pts=[];
        for(let q=0;q<=6;q++){const r=lerp(.07,R-.025,q/6),w=lerp(.18,.42,q/6);pts.push([cx+Math.cos(a-w*.5)*r,cy+Math.sin(a-w*.5)*r,z+.01])}
        for(let q=6;q>=0;q--){const r=lerp(.07,R-.025,q/6),w=lerp(.18,.42,q/6);pts.push([cx+Math.cos(a+w*.5+.06*q/6)*r,cy+Math.sin(a+w*.5+.06*q/6)*r,z+.01])}
        polyFill(g,K,pts,rgbm([150,154,158],L*1.05))}}
    g.restore();
    // motor y buje
    polyFill(g,K,circPts(cx,cy,z-.01,.12,18),rgbm([46,48,52],L));polyFill(g,K,circPts(cx,cy,z-.02,.05,14),rgbm([120,124,128],L));
    // rejilla de alambre delante (anillos y radios)
    g.strokeStyle=rgbm([170,174,176],L*.95);g.lineWidth=Math.max(1,K.F*.006/it.d);
    [.16,.27,.37,R].forEach(r=>{const s=circPts(cx,cy,z-.03,r,32).map(p=>K.P(...p));if(s.some(p=>!p))return;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()});
    for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,A=K.P(cx+Math.cos(a)*.12,cy+Math.sin(a)*.12,z-.03),B=K.P(cx+Math.cos(a)*R,cy+Math.sin(a)*R,z-.03);if(A&&B){g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}}
    // placa de características
    texQuad(g,K,onWall(cx+.3,cx+.48,cy-.5,cy-.42,FAN.z-.081),120,52,x=>{x.fillStyle='#e8e6dc';x.fillRect(0,0,120,52);x.fillStyle='#222';x.font='bold 13px Inter';x.fillText('EXTRACTOR AX-500',6,18);x.font='12px Inter';x.fillText('380 V · 1,1 kW',6,34);x.fillText('1425 r.p.m.',6,48)},{L,fk:0,fc:[0,0,0]})}})}
// ---------- la hoja de sierra en el tornillo de banco ----------
function bladeItem(Q,n,u){const amp=bladeAmp(n,u)*.05;Q.push({p:[[BLADE.x-.05,BLADE.y0,BLADE.z],[BLADE.x+.05,BLADE.y0,BLADE.z],[BLADE.x,BLADE.y0+BLADE.len,BLADE.z]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
  // hoja de sierra mecánica (pintada de azul, dientes de acero); vibrando, la cámara la ve como un abanico borroso, más marcado en los extremos
  const L=clamp(it.L*1.15,.05,1.3),N=amp>.001?12:1;g.save();if(N>1)g.globalAlpha=2.6/N;
  for(let i=0;i<N;i++){const ph=N>1?Math.sin(u*19*Math.PI*2*.07+i/N*Math.PI*2):0,dx=amp*ph;
    const pts=[];for(let q=0;q<=8;q++){const y=BLADE.y0+BLADE.len*q/8,sh=dx*Math.pow(q/8,1.8);pts.push([BLADE.x+sh,y,BLADE.z])}
    const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))continue;const w=Math.max(1.4,K.F*.028/it.d);
    g.strokeStyle=rgbm([88,112,156],L);g.lineWidth=w;g.lineCap='butt';g.beginPath();sp.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle=rgbm([214,218,222],L);g.lineWidth=Math.max(.8,w*.28);g.setLineDash([Math.max(1,w*.25),Math.max(1,w*.2)]);g.beginPath();sp.forEach((p,j)=>j?g.lineTo(p[0]+w*.42,p[1]):g.moveTo(p[0]+w*.42,p[1]));g.stroke();g.setLineDash([])}
  g.restore();
  // con la linterna encima, el canto brilla y parpadea al temblar
  const fl=FLASHNOW;if(fl&&fl.on){const tip=K.P(BLADE.x,BLADE.y0+BLADE.len*.75,BLADE.z);const d=vL(vS(fl.hit,[BLADE.x,BLADE.y0+.25,BLADE.z]));if(tip&&d<.3){const gl=amp>.001?.35+.5*Math.abs(Math.sin(u*19*Math.PI*2*1.03)):.55;glowAt(g,tip[0],tip[1],K.F*.06/tip[2],[255,255,240],gl*(1-d/.3))}}}})}
// ---------- el mundo ----------
let FLASHNOW=null;
function tallerWorld(n,u,o={}){const QB=[],Q=[],lamp=lampsTaller(n,u),G=o.noFig?null:guardTaller(n,u),F=o.noFig?null:greyTaller(n,u,G);
  const env={lights:[],amb:.035,fall:.32,tint:[1.0,.97,.92],max:1.35};
  env.lights.push({x:-1.25,y:2.55,z:TZ1-.15,i:lamp.bench,on:1});             // luz de vigilancia (tortuga) en la pared del fondo
  env.lights.push({x:TX1-.15,y:2.45,z:(DOORT.z0+DOORT.z1)/2,i:lamp.door,on:1});// luz de emergencia encima de la puerta
  const fk=fanRPS(n,u)/FAN_RPS;env.lights.push({x:FAN.x,y:FAN.y,z:TZ1-.35,i:(.07+.12*fk)*(1-.18*fk*Math.abs(Math.sin(fanAng(n,u)*Math.PI*8))),on:1});   // la farola de fuera a través de las aspas
  const fl=G&&G.fl;FLASHNOW=null;
  if(fl&&fl.on){const h=rayTaller(fl.pos,fl.dir,F);fl.hit=h.pt;fl.hitFig=h.fig;FLASHNOW=fl;const back=vC(h.pt,fl.dir,-.25);env.lights.push({x:back[0],y:back[1],z:back[2],i:.85*fl.on/(1+h.t*.12),on:1})}
  if(!o.lit)o.lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.12,.03,1.25);
  // suelo de hormigón (losas de 1 m) con manchas de aceite y las líneas amarillas del pasillo
  for(let x=TX0;x<TX1-1e-6;x+=.85)for(let z=TZ0;z<TZ1-1e-6;z+=.775){const x2=Math.min(TX1,x+.85),z2=Math.min(TZ1,z+.775);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[124,122,116].map(v=>v*(.92+.12*hash(x*3.3+z*7.7))),{f:tileF(1,1,'rgba(0,0,0,.18)')})}
  QB.push({p:[[-1,.002,3],[2,.002,3],[0,.002,5]],c:[0,0,0],a:0,bias:-.5,f:(g,K,it)=>{
    const Y=(a,b,c,d,al)=>floorPoly(g,K,[[a,b],[c,b],[c,d],[a,d]],`rgba(214,176,30,${al})`,.004);
    Y(-1.6,2.95,TX1,3.04,.75);Y(-1.6,4.06,TX1,4.15,.75);Y(-1.69,2.95,-1.6,4.15,.75);
    // zona rayada alrededor del taladro
    for(let i=0;i<6;i++)floorPoly(g,K,[[2.55+i*.14,4.55],[2.62+i*.14,4.55],[2.62+i*.14-.12,5.45],[2.55+i*.14-.12,5.45]].map(p=>[Math.min(p[0],TX1),p[1]]),'rgba(214,176,30,.55)',.004);
    [[.9,4.6,.35,2],[-.6,3.5,.22,5],[2.1,2.2,.28,9],[.2,5.25,.3,12]].forEach(([x,z,r,s])=>blob(g,K,x,z,r,s,'rgba(20,18,14,.32)',16,1.4))}});
  // paredes: bloque de hormigón pintado (zócalo verde grisáceo hasta 1,2 m) y techo oscuro con vigas
  const wl=[172,172,164],wd=[86,102,96],tl='rgba(40,40,40,.22)';
  for(let x=TX0;x<TX1-1e-6;x+=.8){const x2=Math.min(TX1,x+.8);quadW(QB,[[x,TH,TZ1],[x2,TH,TZ1],[x2,1.2,TZ1],[x,1.2,TZ1]],wl,{f:tileF(2,6,tl)});quadW(QB,[[x,1.2,TZ1],[x2,1.2,TZ1],[x2,0,TZ1],[x,0,TZ1]],wd,{f:tileF(2,3,tl)})}
  for(let z=TZ0;z<TZ1-1e-6;z+=.775){const z2=Math.min(TZ1,z+.775);
    quadW(QB,[[TX0,TH,z],[TX0,TH,z2],[TX0,1.2,z2],[TX0,1.2,z]],wl.map(v=>v*.93),{f:tileF(2,6,tl)});quadW(QB,[[TX0,1.2,z],[TX0,1.2,z2],[TX0,0,z2],[TX0,0,z]],wd.map(v=>v*.93),{f:tileF(2,3,tl)});
    // pared derecha con el hueco de la puerta
    const inDoor=z2>DOORT.z0+.01&&z<DOORT.z1-.01;
    if(!inDoor){quadW(QB,[[TX1,TH,z2],[TX1,TH,z],[TX1,1.2,z],[TX1,1.2,z2]],wl.map(v=>v*.86),{f:tileF(2,6,tl)});quadW(QB,[[TX1,1.2,z2],[TX1,1.2,z],[TX1,0,z],[TX1,0,z2]],wd.map(v=>v*.86),{f:tileF(2,3,tl)})}}
  quadW(QB,[[TX1,TH,DOORT.z1],[TX1,TH,DOORT.z0],[TX1,DOORT.h,DOORT.z0],[TX1,DOORT.h,DOORT.z1]],wl.map(v=>v*.86));
  [[2.325,DOORT.z0],[DOORT.z1,3.1]].forEach(([a,b])=>{});
  // tramos de pared que faltan junto al hueco de la puerta (la rejilla de .775 no cae justo en el marco)
  {const zs=[];for(let z=TZ0;z<TZ1-1e-6;z+=.775)zs.push([z,Math.min(TZ1,z+.775)]);zs.forEach(([a,b])=>{if(b>DOORT.z0+.01&&a<DOORT.z1-.01){if(a<DOORT.z0){quadW(QB,[[TX1,DOORT.h,DOORT.z0],[TX1,DOORT.h,a],[TX1,0,a],[TX1,0,DOORT.z0]],wd.map(v=>v*.86));quadW(QB,[[TX1,TH,DOORT.z0],[TX1,TH,a],[TX1,DOORT.h,a],[TX1,DOORT.h,DOORT.z0]],wl.map(v=>v*.86))}
      if(b>DOORT.z1){quadW(QB,[[TX1,DOORT.h,b],[TX1,DOORT.h,DOORT.z1],[TX1,0,DOORT.z1],[TX1,0,b]],wd.map(v=>v*.86));quadW(QB,[[TX1,TH,b],[TX1,TH,DOORT.z1],[TX1,DOORT.h,DOORT.z1],[TX1,DOORT.h,b]],wl.map(v=>v*.86))}}})}
  // el pasillo de fuera (oscuro) que se ve por la puerta abierta
  quadW(QB,[[TX1+1.6,2.4,DOORT.z1+.6],[TX1+1.6,2.4,DOORT.z0-.6],[TX1+1.6,0,DOORT.z0-.6],[TX1+1.6,0,DOORT.z1+.6]],[60,62,64],{bias:-1});
  quadW(QB,[[TX1,0,DOORT.z1+.6],[TX1+1.6,0,DOORT.z1+.6],[TX1+1.6,0,DOORT.z0-.6],[TX1,0,DOORT.z0-.6]],[70,70,68],{bias:-1});
  // marco de la puerta
  cube(Q,S0,TX1-.05,TX1+.02,0,DOORT.h+.06,DOORT.z0-.06,DOORT.z0,[90,92,96]);cube(Q,S0,TX1-.05,TX1+.02,0,DOORT.h+.06,DOORT.z1,DOORT.z1+.06,[90,92,96]);cube(Q,S0,TX1-.05,TX1+.02,DOORT.h,DOORT.h+.06,DOORT.z0,DOORT.z1,[90,92,96]);
  // la hoja (chapa gris, barra antipánico) girando sobre su bisagra en z1
  {const a=doorTA(n,u),hz=DOORT.z1,wd_=DOORT.z1-DOORT.z0,ed=[TX1-Math.sin(a)*wd_,hz-Math.cos(a)*wd_],t=.05,nx=-Math.cos(a),nz=Math.sin(a);
    const P=(px,pz,y)=>[px,y,pz];const c0=[TX1-.01,hz],c1=[ed[0]-.01*Math.cos(a),ed[1]];
    quadW(Q,[P(c1[0],c1[1],DOORT.h-.02),P(c0[0],c0[1],DOORT.h-.02),P(c0[0],c0[1],0.01),P(c1[0],c1[1],0.01)],[118,122,126],{bias:.04,f:(g,K,it)=>{
      const A=[c1[0],DOORT.h-.02,c1[1]],B=[c0[0],DOORT.h-.02,c0[1]],D=[c1[0],.01,c1[1]],C=[c0[0],.01,c0[1]];texQuad(g,K,[A,B,D,C],180,380,x=>{x.fillStyle='rgb(118,122,126)';x.fillRect(0,0,180,380);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=3;x.strokeRect(2,2,176,376);
        x.fillStyle='#3a3c40';x.fillRect(14,190,150,12);x.fillStyle='#d8d8d0';x.fillRect(40,70,100,40);x.fillStyle='#b01818';x.font='bold 15px Inter';x.textAlign='center';x.fillText('SALIDA',90,88);x.fillStyle='#222';x.font='12px Inter';x.fillText('MANTENER CERRADA',90,104)},{L:clamp(it.L*1.1,0,1.1),fk:0,fc:[0,0,0]})}});
    obox(Q,(c0[0]+c1[0])/2+nx*.03,(c0[1]+c1[1])/2+nz*.03,Math.atan2(c1[0]-c0[0],c1[1]-c0[1]),wd_*.8,.025,1.02,1.08,[60,62,66],{bias:.06})}
  // luz de emergencia encima de la puerta y extintor
  cube(Q,S0,TX1-.1,TX1,2.3,2.4,(DOORT.z0+DOORT.z1)/2-.17,(DOORT.z0+DOORT.z1)/2+.17,[230,230,224],{bias:.05});
  Q.push({p:[[TX1-.11,2.35,3.4],[TX1-.11,2.35,3.5],[TX1-.11,2.3,3.45]],c:[0,0,0],a:0,bias:.1,f:(g,K)=>{const p=K.P(TX1-.12,2.33,(DOORT.z0+DOORT.z1)/2);if(p)glowAt(g,p[0],p[1],K.F*.5/p[2],[255,236,200],.38)}});
  {const ex=[TX1-.1,4.45];lineItem(Q,[[ex[0],.35,ex[1]],[ex[0],.88,ex[1]]],[170,22,18],.13,{bias:.02});lineItem(Q,[[ex[0],.88,ex[1]],[ex[0],.97,ex[1]]],[40,40,40],.05,{bias:.03});
    Q.push({p:onWallR(4.3,4.6,1.5,1.85,TX1-.01).slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(onWallR(4.3,4.6,1.5,1.85,TX1-.01),120,140,x=>{x.fillStyle='#b81c18';x.fillRect(0,0,120,140);x.fillStyle='#fff';x.font='bold 22px Inter';x.textAlign='center';x.fillText('EXTINTOR',60,80)})})}
  // vigas del techo
  [1.6,3.4,5.2].forEach(z=>cube(QB,S0,TX0,TX1,TH-.32,TH,z-.08,z+.08,[70,72,76],{bias:.02}));
  // tubo fluorescente del techo (apagado de noche)
  [[0,2.3],[0,4.6]].forEach(([x,z])=>obox(QB,x,z,Math.PI/2,1.3,.18,TH-.42,TH-.34,[120,120,116],{bias:.05}));
  // ---- pared del fondo ----
  // luz de vigilancia tipo tortuga (encendida toda la noche)
  {const L0=[-1.25,2.55];obox(Q,L0[0],TZ1-.06,0,.32,.12,L0[1]-.1,L0[1]+.1,[40,40,40],{bias:.05});Q.push({p:[[L0[0]-.1,L0[1],TZ1-.13],[L0[0]+.1,L0[1],TZ1-.13],[L0[0],L0[1]+.1,TZ1-.13]],c:[0,0,0],a:0,bias:.12,f:(g,K)=>{const p=K.P(L0[0],L0[1],TZ1-.13);if(p){glowAt(g,p[0],p[1],K.F*.55/p[2],[255,214,150],.5);glowAt(g,p[0],p[1],K.F*.1/p[2],[255,250,230],.9)}}})}
  // reloj de pared (marca la hora del grabador)
  {const P4=onWall(-.05,.27,2.62,2.94,TZ1-.015);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(P4,200,200,x=>clockFace(x,NIGHT[n]?NIGHT[n].s0+u:o.sec||0))})}
  // calendario y cartel de gafas
  {const day={1:2,2:3,3:5,6:6}[n]||6,P4=onWall(2.92,3.22,1.55,1.98,TZ1-.015);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(P4,200,280,x=>calTaller(x,200,280,day))});
    const P5=onWall(2.92,3.22,2.15,2.55,TZ1-.015);Q.push({p:P5.slice(0,3),c:[0,0,0],a:0,bias:.1,f:wallTex(P5,200,240,x=>gogglesSign(x,200,240))})}
  // panel perforado con herramientas encima del banco
  {const P4=onWall(-.1,1.0,1.2,1.95,TZ1-.012);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.08,f:wallTex(P4,330,225,x=>{x.fillStyle='#8a6e4a';x.fillRect(0,0,330,225);x.fillStyle='rgba(30,20,10,.55)';for(let i=8;i<330;i+=16)for(let j=8;j<225;j+=16){x.beginPath();x.arc(i,j,2.2,0,7);x.fill()}
    x.strokeStyle='#2a2a2e';x.lineCap='round';[[30,40,30,170,9],[60,40,60,150,7],[90,50,90,160,6]].forEach(([a,b,c,d,w])=>{x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
    x.fillStyle='#b8231c';x.fillRect(130,40,24,80);x.fillStyle='#2a2a2e';x.fillRect(122,30,40,18);x.fillStyle='#c9a000';x.fillRect(190,60,90,26);x.fillStyle='#333';x.fillRect(195,95,80,10);
    x.strokeStyle='#555';x.lineWidth=5;x.beginPath();x.arc(250,170,24,0,7);x.stroke()})})}
  // interruptor seccionador (caja amarilla, maneta roja) y el tubo del cable hasta el extractor
  cube(Q,S0,ISO.x-.11,ISO.x+.11,ISO.y-.15,ISO.y+.15,TZ1-.11,TZ1,[206,170,30],{bias:.04});
  {const a=isoA(n,u),c=[ISO.x,ISO.y,TZ1-.125],e=[ISO.x+Math.sin(a)*.1,ISO.y+Math.cos(a)*.1,TZ1-.135],e2=[ISO.x-Math.sin(a)*.035,ISO.y-Math.cos(a)*.035,TZ1-.135];
    lineItem(Q,[e2,c,e],[176,24,20],.045,{bias:.12});
    const P4=onWall(ISO.x-.1,ISO.x+.1,ISO.y-.14,ISO.y-.08,TZ1-.111);Q.push({p:P4.slice(0,3),c:[0,0,0],a:0,bias:.14,f:wallTex(P4,140,44,x=>{x.fillStyle='#f0f0e8';x.fillRect(0,0,140,44);x.fillStyle='#111';x.font='bold 17px Inter';x.textAlign='center';x.fillText('EXTRACTOR',70,19);x.font='bold 14px Inter';x.fillText('0 — OFF   I — ON',70,38)})})}
  lineItem(Q,[[ISO.x,ISO.y+.15,TZ1-.04],[ISO.x,3.15,TZ1-.04],[FAN.x,3.15,TZ1-.04],[FAN.x,FAN.y+.52,TZ1-.04]],[140,142,146],.03,{bias:.01});
  // ---- el banco: tablero de madera gruesa sobre bastidor de acero, balda inferior ----
  cube(Q,S0,BENCH.x0,BENCH.x1,BENCH.h-.06,BENCH.h,BENCH.z0,TZ1-.01,[150,116,78]);
  [[BENCH.x0+.05,BENCH.z0+.05],[BENCH.x1-.05,BENCH.z0+.05]].forEach(([x,z])=>cube(Q,S0,x-.03,x+.03,0,BENCH.h-.06,z-.03,z+.03,[52,70,96]));
  cube(Q,S0,BENCH.x0+.02,BENCH.x1-.02,.18,.22,BENCH.z0+.05,TZ1-.05,[52,70,96]);cube(Q,S0,BENCH.x0+.02,BENCH.x1-.02,BENCH.h-.14,BENCH.h-.06,BENCH.z0,BENCH.z0+.04,[52,70,96]);
  // cosas encima del banco: caja de herramientas, lima, martillo, bote con lápices
  cube(Q,S0,1.9,2.45,BENCH.h,BENCH.h+.2,5.78,6.05,[170,30,24]);cube(Q,S0,1.95,2.4,BENCH.h+.2,BENCH.h+.24,5.86,5.97,[40,40,42]);
  lineItem(Q,[[1.05,BENCH.h+.015,5.62],[1.4,BENCH.h+.015,5.7]],[70,70,74],.012);lineItem(Q,[[1.25,BENCH.h+.02,5.82],[1.55,BENCH.h+.02,5.78]],[120,80,40],.022);obox(Q,1.57,5.78,1.7,.04,.11,BENCH.h,BENCH.h+.035,[50,50,54]);
  cube(Q,S0,2.6,2.7,BENCH.h,BENCH.h+.13,5.6,5.7,[120,124,130]);
  // el tornillo de banco: cuerpo, mordazas, husillo y palanca; la hoja sujeta de canto entre las mordazas
  {const x=VISE.x,y=VISE.y,z=VISE.z;cube(Q,S0,x-.1,x+.1,y,y+.06,z-.02,z+.2,[52,76,104]);cube(Q,S0,x-.11,x+.11,y+.06,y+.17,z-.04,z+.0,[60,86,118]);cube(Q,S0,x-.11,x+.11,y+.06,y+.17,z+.02,z+.08,[60,86,118]);
    cube(Q,S0,x-.105,x+.105,y+.15,y+.17,z-.045,z-.035,[150,152,156],{bias:.01});lineItem(Q,[[x,y+.1,z-.04],[x,y+.1,z-.2]],[150,150,154],.018,{bias:.02});lineItem(Q,[[x-.11,y+.1,z-.2],[x+.11,y+.1,z-.2]],[170,170,174],.012,{bias:.03})}
  bladeItem(Q,n,u);
  // ---- el extractor ----
  fanItems(Q,n,u);
  // ---- estantería metálica (izquierda del fondo): cajas, botes de pintura ----
  {const s=SHELF;[s.x0+.02,s.x1-.02].forEach(x=>[s.z0+.02,TZ1-.03].forEach(z=>lineItem(Q,[[x,0,z],[x,2.2,z]],[70,74,80],.03,{bias:.02})));
    [.12,.68,1.24,1.8,2.18].forEach((y,i)=>{cube(Q,S0,s.x0,s.x1,y,y+.03,s.z0,TZ1-.02,[96,100,106]);
      if(i<4)for(let b=0;b<4;b++){const bx=s.x0+.08+b*.4,w=.3+.06*hash(i*7+b),hh=.28+.16*hash(i*3+b*5);if(hash(i*11+b)<.82)cube(Q,S0,bx,bx+w,y+.03,y+.03+hh,s.z0+.05,s.z0+.42,hash(b+i)<.5?[150,118,78]:[140,108,70])}})}
  // ---- torno (izquierda, delante) ----
  {const l=LATHE;cube(Q,S0,l.x0+.05,l.x1-.05,0,.8,l.z0+.1,l.z0+.4,[70,90,82]);cube(Q,S0,l.x0+.05,l.x1-.05,0,.8,l.z1-.4,l.z1-.1,[70,90,82]);
    cube(Q,S0,l.x0,l.x1,.8,.92,l.z0,l.z1,[78,100,90]);cube(Q,S0,l.x0+.05,l.x1-.05,.92,1.22,l.z0,l.z0+.45,[82,106,96]);cube(Q,S0,l.x0+.15,l.x1-.15,.92,1.1,l.z1-.35,l.z1-.1,[82,106,96]);
    lineItem(Q,[[(l.x0+l.x1)/2,1.06,l.z0+.45],[(l.x0+l.x1)/2,1.06,l.z0+.75]],[150,150,150],.05,{bias:.02});cube(Q,S0,l.x0+.1,l.x1-.1,.92,.98,l.z0+.9,l.z0+1.15,[60,62,66])}
  // ---- taladro de columna (contra la pared derecha) ----
  {const d=DRILL;cube(Q,S0,d.x-.22,d.x+.22,0,.06,d.z-.25,d.z+.25,[60,80,70]);lineItem(Q,[[d.x+.1,0,d.z],[d.x+.1,1.7,d.z]],[140,144,148],.06,{bias:.02});
    cube(Q,S0,d.x-.18,d.x+.22,.75,.8,d.z-.2,d.z+.2,[70,92,80]);cube(Q,S0,d.x-.22,d.x+.24,1.45,1.8,d.z-.16,d.z+.16,[70,92,80]);cube(Q,S0,d.x+.1,d.x+.3,1.62,1.85,d.z-.1,d.z+.1,[60,62,66]);
    lineItem(Q,[[d.x-.06,1.45,d.z],[d.x-.06,1.3,d.z]],[160,160,160],.02,{bias:.03});lineItem(Q,[[d.x-.2,1.6,d.z-.1],[d.x-.38,1.55,d.z-.25]],[150,150,150],.015,{bias:.03})}
  // ---- la gente ----
  if(G)Q.push(figItem(G.J,VIGC,{lit:o.lit,hl:[0,-.3]}));
  if(G&&G.fl)flashlightItem(Q,G.fl,o.lit);
  if(F)Q.push(greyItem(F,o.lit,u));
  return {QB,Q,env,G,F}}
// ---------- la linterna (cuerpo) y su haz ----------
function flashlightItem(Q,fl,lit){const p0=vC(fl.pos,fl.dir,-.24),p1=fl.pos;Q.push({p:[p0,p1,vA(p1,[0,.01,0])],c:[0,0,0],a:0,bias:.02,f:(g,K,it)=>{const A=K.P(...p0),B=K.P(...p1);if(!A||!B)return;const sc=K.F/A[2],L=clamp(lit(p1)*1.3,.15,1.1);
  g.fillStyle=rgbm([36,36,40],L);capsule(g,A,B,sc*.017,sc*.024);g.fillStyle=rgbm([80,80,86],L);capsule(g,A,vM(A,B,.25),sc*.018,sc*.018)}})}
function flashBeam(g,K,fl){if(!fl||!fl.on||!fl.hit)return;const a=K.P(...fl.pos),b=K.P(...fl.hit);if(!a||!b)return;
  g.save();g.globalCompositeOperation='lighter';const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,wb=K.F*.32/b[2];
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,`rgba(255,246,222,${.2*fl.on})`);gr.addColorStop(1,`rgba(255,246,222,${.035*fl.on})`);g.fillStyle=gr;g.filter='blur(7px)';
  g.beginPath();g.moveTo(a[0]+nx*3,a[1]+ny*3);g.lineTo(b[0]+nx*wb,b[1]+ny*wb);g.lineTo(b[0]-nx*wb,b[1]-ny*wb);g.lineTo(a[0]-nx*3,a[1]-ny*3);g.closePath();g.fill();g.filter='none';
  glowAt(g,b[0],b[1],wb*1.7,[255,244,220],(fl.hitFig?.3:.42)*fl.on);glowAt(g,a[0],a[1],K.F*.06/a[2],[255,255,240],.9*fl.on);g.restore()}
function tallerFrame(g,n,u,cam,o={}){const K=cam3(cam);const M=tallerWorld(n,u,o);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);flashBeam(g,K,M.G&&M.G.fl);return {K,M}}
