// ================== TIEMPOS ==================
const T_DISS=LT(6)+1.7;                 // la carta se deshace y sale el salón
const T_FIG=LT(9)+.05;                  // aparece la figura detrás del sofá (en la tele)
const T_GRAB=LT(12)+.02,T_PICK=LT(12)+.38,T_OFF=LT(12)+.95;   // coge el mando de la mesa y apaga
const T_ON=LT(17)+1.9;                  // la tele se enciende sola
const nightOf=t=>t<LT(1)?2:t<LT(3)?0:t<LT(4)?1:t<LT(6)?2:t<LT(15)?3:t<LT(17)?-1:4;
const tvState=t=>t<LT(6)?'card':t<T_DISS?'snow':t<T_OFF?'room':t<T_OFF+1.6?'off':t<T_ON?'glass':t<T_ON+.9?'on':'card';
// luz del día: 0 noche · 1 mañana (a través de la ventana)
const dayK=t=>t<LT(15)+.3?0:t<LT(16)-.2?ease(clamp((t-LT(15)-.3)/(LT(16)-LT(15)-.5))):t<LT(17)?1:0;
function clockStr(t){if(t>=LT(15)&&t<LT(17)){const m=t<LT(16)?Math.round(lerp(3*60+21,7*60+6,clamp((t-LT(15)-.3)/(LT(16)-LT(15)-.5)))):7*60+12;return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')} AM`}
  const n=nightOf(t),base=n===0?0:n===4?0:n===3?3:n===1?4:1,mm=Math.min(9,base+Math.floor((t-lineAt(t).t)/20));return `3:${String(mm).padStart(2,'0')} AM`}

// ================== EL SALÓN ==================
const RX0=-2.5,RX1=2.4,RZ0=-3,RZ1=4.0,RHH=2.5;
const SOFA={x0:-2.0,xb:-1.62,x1:-.95,z0:1.55,z1:3.65,seat:.44,back:.98,arm:.64};
const CT={x0:-.55,x1:.25,z0:2.1,z1:2.85,y:.44};             // mesa baja
const REM={x:-.49,z:2.36};                                    // el mando, sobre la mesa
const TVP={x:1.85,z:3.0,y0:.56,w:.6,h:.5,d:.5};               // tele de tubo sobre el mueble
const TVTH=Math.atan2(3.0-2.5,1.85-(-1.4));                  // girada para mirar al sofá
const TVN=[-Math.cos(TVTH),0,-Math.sin(TVTH)],TVT=[-Math.sin(TVTH),0,Math.cos(TVTH)];  // normal de la pantalla y su eje horizontal (hacia la derecha de quien la mira)
const tvPt=(u,v,n=0)=>[TVP.x+TVT[0]*u*-1+TVN[0]*(TVP.d/2+n),TVP.y0+v,TVP.z+TVT[2]*u*-1+TVN[2]*(TVP.d/2+n)];
// la pantalla: u de -SW a SW (izquierda a derecha vista de frente), v en altura
const SW=.235,SH=.18,SCY=.25;
const scrQuad=(n=.004)=>[tvPt(-SW,SCY+SH,n),tvPt(SW,SCY+SH,n),tvPt(-SW,SCY-SH,n),tvPt(SW,SCY-SH,n)];
function rbox(Q,cx,cz,th,w,d,y0,y1,c,o={}){const ca=Math.cos(th),sa=Math.sin(th);const P=(u,y,v)=>[cx+u*ca-v*sa,y,cz+u*sa+v*ca];
  const hw=w/2,hd=d/2,b=o.bias||0;const C=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  quadW(Q,C.map(([u,v])=>P(u,y1,v)),c.map(x=>x*1.08),{bias:b});
  for(let i=0;i<4;i++){const [u0,v0]=C[i],[u1,v1]=C[(i+1)%4];quadW(Q,[P(u0,y0,v0),P(u0,y1,v0),P(u1,y1,v1),P(u1,y0,v1)],c.map(x=>x*[.92,.75,.6,.75][i]),{bias:b})}}
function testFont(x,txt,X,Y,sz,col){x.font=`${sz}px VT`;x.textAlign='center';x.fillStyle=col;x.fillText(txt,X,Y)}
// ---- el mundo 3D ----
// o.mode: 'night' | 'day'; o.tvL: luz que da la tele (0..1.4); o.scr(g2,K,it): pinta la pantalla; o.layer: 'all' | 'back' | 'sofa' | 'front'
function roomWorld(t,o={}){const QB=[],QD=[],QS=[],QSA=[],Q=[],QF=[],day=o.day??dayK(t),tvL=o.tvL??0;
  const env={lights:[],amb:.035+.12*day,fall:.32,tint:lerpA([.82,.9,1.15],[1.06,1.0,.93],day),max:1.15};
  // la tele ilumina el salón (azulada); la farola entra por la ventana; de día, la luz de la mañana
  const sc=tvPt(0,SCY,.3);if(tvL>0)env.lights.push({x:sc[0],y:sc[1],z:sc[2],i:1.25*tvL,on:1});
  env.lights.push({x:.15,y:1.6,z:3.6,i:.28*(1-day)+.95*day,on:1});
  if(o.vcr!==false)env.lights.push({x:1.6,y:.4,z:2.9,i:.05,on:1});
  const wallC=[176,166,142],floorC=[120,86,58],ceilC=[196,194,186];
  for(let x=RX0;x<RX1-1e-6;x+=.5)for(let z=RZ0;z<RZ1-1e-6;z+=.5){const x2=Math.min(RX1,x+.5),z2=Math.min(RZ1,z+.5);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],floorC,{f:plankF});quadW(QB,[[x,RHH,z],[x2,RHH,z],[x2,RHH,z2],[x,RHH,z2]],ceilC)}
  for(let x=RX0;x<RX1-1e-6;x+=.5)for(let y=0;y<RHH-1e-6;y+=.625)quadW(QB,[[x,y,RZ1],[x,y+.625,RZ1],[Math.min(RX1,x+.5),y+.625,RZ1],[Math.min(RX1,x+.5),y,RZ1]],wallC);
  for(let z=RZ0;z<RZ1-1e-6;z+=.5)for(let y=0;y<RHH-1e-6;y+=.625){const z2=Math.min(RZ1,z+.5);quadW(QB,[[RX0,y,z],[RX0,y+.625,z],[RX0,y+.625,z2],[RX0,y,z2]],wallC.map(v=>v*.93));quadW(QB,[[RX1,y,z2],[RX1,y+.625,z2],[RX1,y+.625,z],[RX1,y,z]],wallC.map(v=>v*.9))}
  // zócalos
  quadW(QD,[[RX0,.01,RZ1-.006],[RX0,.1,RZ1-.006],[RX1,.1,RZ1-.006],[RX1,.01,RZ1-.006]],[200,190,170]);quadW(QD,[[RX0+.006,.01,RZ0],[RX0+.006,.1,RZ0],[RX0+.006,.1,RZ1],[RX0+.006,.01,RZ1]],[196,186,166]);
  // ventana del fondo con cortinas: de noche la farola, de día el cielo
  const WP=[[-.45,2.1,RZ1-.01],[.75,2.1,RZ1-.01],[-.45,1.0,RZ1-.01],[.75,1.0,RZ1-.01]];
  QD.push({p:[WP[0],WP[1],WP[3],WP[2]],c:[0,0,0],a:0,f:(g2,K)=>texQuad(g2,K,WP,360,330,x=>{const sk=x.createLinearGradient(0,0,0,330);
      sk.addColorStop(0,lerpC([10,16,34],[150,180,215],day));sk.addColorStop(1,lerpC([42,40,58],[250,214,170],day));x.fillStyle=sk;x.fillRect(0,0,360,330);
      x.fillStyle=lerpC([8,8,14],[96,92,104],day);x.fillRect(0,215,120,115);x.fillRect(160,190,140,140);x.fillRect(310,240,60,90);
      if(day<.6){x.fillStyle=`rgba(255,196,110,${.9*(1-day)})`;[[30,240],[70,262],[190,210],[230,236],[262,262],[200,290]].forEach(([a,b])=>x.fillRect(a,b,12,14));
        const fg=x.createRadialGradient(330,120,5,330,120,140);fg.addColorStop(0,`rgba(255,170,80,${.55*(1-day)})`);fg.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=fg;x.fillRect(0,0,360,330)}
      x.strokeStyle='#e6e0d2';x.lineWidth=14;x.strokeRect(0,0,360,330);x.beginPath();x.moveTo(180,0);x.lineTo(180,330);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(0,120);x.lineTo(360,120);x.stroke()},{L:clamp(.55+.5*day,0,1.1),fk:0,fc:[0,0,0]})});
  const curt=[150,62,48];[[-.72,-.38],[.68,1.02]].forEach(([a,b])=>{for(let k=0;k<4;k++){const xa=lerp(a,b,k/4),xb=lerp(a,b,(k+1)/4),dz=k%2?.03:.0;quadW(QD,[[xa,2.25,RZ1-.04-dz],[xb,2.25,RZ1-.04-(k%2?0:.03)],[xb,.95,RZ1-.04-(k%2?0:.03)],[xa,.95,RZ1-.04-dz]],curt.map(v=>v*(k%2?.8:1)))}});
  lineItem(QD,[[-.8,2.28,RZ1-.05],[.25,2.28,RZ1-.05],[1.1,2.28,RZ1-.05]],[60,50,40],.02,{bias:.2});
  // cuadro en la pared de detrás del sofá (paisaje) y foto en la estantería
  const PP=[[RX0+.012,1.95,2.15],[RX0+.012,1.95,2.85],[RX0+.012,1.35,2.15],[RX0+.012,1.35,2.85]];
  QD.push({p:[PP[0],PP[1],PP[3],PP[2]],c:[0,0,0],a:0,f:(g2,K,it)=>texQuad(g2,K,PP,280,240,x=>{x.fillStyle='#3a2a1a';x.fillRect(0,0,280,240);const s=x.createLinearGradient(0,20,0,220);s.addColorStop(0,'#9fb4c4');s.addColorStop(.55,'#d8cfa8');s.addColorStop(1,'#6c7a48');x.fillStyle=s;x.fillRect(18,18,244,204);
      x.fillStyle='#55603a';x.beginPath();x.moveTo(18,170);x.quadraticCurveTo(90,120,160,160);x.quadraticCurveTo(220,130,262,150);x.lineTo(262,222);x.lineTo(18,222);x.fill();x.fillStyle='#7a6a52';x.fillRect(190,120,30,34);x.beginPath();x.moveTo(184,122);x.lineTo(205,100);x.lineTo(226,122);x.fill()},{L:clamp((it.L||.3)*1.15+.03,0,1.1),fk:0,fc:[0,0,0]})});
  // interruptor y puerta del pasillo (pared derecha, cerrada)
  const DP=[[RX1-.012,2.05,.4],[RX1-.012,2.05,1.25],[RX1-.012,0,.4],[RX1-.012,0,1.25]];
  QD.push({p:[DP[0],DP[1],DP[3],DP[2]],c:[0,0,0],a:0,f:(g2,K,it)=>texQuad(g2,K,DP,300,690,x=>{doorTex(x,'#cfc4ae');x.fillStyle='#c9a659';x.beginPath();x.arc(40,345,14,0,7);x.fill()},{L:clamp((it.L||.3)*1.1+.03,0,1.1),fk:0,fc:[0,0,0]})});
  // ---- muebles ----
  // estantería con libros (fondo derecha)
  cube(Q,S0,1.0,1.95,0,1.95,3.62,RZ1-.01,[92,64,42]);for(let s=0;s<4;s++){const y=.08+s*.47;let x=1.05;let k=0;while(x<1.88){const w=.03+((k*37+s*11)%5)*.012,h=.26+((k*13+s*7)%4)*.04;cube(Q,S0,x,x+w,y,y+h,3.66,3.86,[[150,40,40],[40,70,120],[190,160,80],[60,110,70],[120,100,150],[200,190,170]][(k+s)%6],{bias:.05});x+=w+.006;k++}}
  // lámpara de pie (apagada) junto al sofá
  lineItem(Q,[[-2.2,0,3.78],[-2.2,.8,3.78],[-2.2,1.55,3.78]],[40,36,32],.025,{bias:.1});rbox(Q,-2.2,3.78,0,.32,.32,1.55,1.8,[214,196,160]);cube(Q,S0,-2.32,-2.08,0,.03,3.66,3.9,[40,36,32]);
  // planta en maceta junto a la ventana (hojas largas que se abren desde la tierra)
  cube(Q,S0,-1.28,-1.02,0,.34,3.62,3.88,[150,78,52]);cube(Q,S0,-1.26,-1.04,.3,.33,3.64,3.86,[52,36,24],{bias:.02});
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2+.4,r=.2+.12*hash(k*3.7),h=.75+.35*hash(k*1.9),bx=-1.15,bz=3.75;
    lineItem(Q,[[bx,.33,bz],[bx+Math.cos(a)*r*.5,.33+h*.62,bz+Math.sin(a)*r*.4],[bx+Math.cos(a)*r,.33+h*.8-.12*hash(k),bz+Math.sin(a)*r*.7]],[52,96,48].map(v=>v*(.8+.4*hash(k*5.1))),.028,{bias:.03})}
  // lámpara del techo (apagada)
  rbox(Q,.1,1.6,0,.34,.34,RHH-.12,RHH-.005,[210,204,186]);lineItem(Q,[[.1,RHH-.12,1.6],[.1,RHH-.18,1.6]],[200,190,170],.06,{bias:.05});
  // manta doblada sobre el brazo del fondo del sofá
  cube(QS,S0,-1.82,-1.22,.64,.72,3.44,3.63,[86,104,132],{bias:.06});cube(QS,S0,-1.82,-1.22,.66,.7,3.42,3.44,[120,60,56],{bias:.07});
  // de día: la luz de la ventana dibuja su rectángulo en el suelo
  if(day>.02)QD.push({p:[[-.5,.008,3.95],[.8,.008,3.95],[.8,.008,2.7],[-.5,.008,2.7]],c:[0,0,0],a:0,bias:-.05,f:(g2,K)=>{const P=[[-.55,.008,3.9],[.75,.008,3.9],[1.15,.008,2.75],[-.1,.008,2.75]].map(p=>K.P(...p));if(P.some(p=>!p))return;
    g2.save();g2.globalCompositeOperation='lighter';g2.filter='blur(6px)';g2.fillStyle=`rgba(255,214,160,${.16*day})`;g2.beginPath();P.forEach((p,i)=>i?g2.lineTo(p[0],p[1]):g2.moveTo(p[0],p[1]));g2.closePath();g2.fill();
    g2.strokeStyle=`rgba(40,30,20,${.25*day})`;g2.lineWidth=6;const a=K.P(.13,.008,3.9),b=K.P(.48,.008,2.75);if(a&&b){g2.beginPath();g2.moveTo(a[0],a[1]);g2.lineTo(b[0],b[1]);g2.stroke()}g2.restore()}});
  // alfombra
  const RG=[[-1.05,.006,1.75],[.85,.006,1.75],[-1.05,.006,3.35],[.85,.006,3.35]];
  QD.push({p:[RG[0],RG[1],RG[3],RG[2]],c:[0,0,0],a:0,f:(g2,K,it)=>texQuad(g2,K,RG,380,320,x=>{x.fillStyle='#6a2c2a';x.fillRect(0,0,380,320);x.strokeStyle='#c8a26a';x.lineWidth=10;x.strokeRect(16,16,348,288);x.lineWidth=4;x.strokeRect(40,40,300,240);x.strokeStyle='rgba(200,160,100,.6)';for(let i=0;i<5;i++){x.beginPath();x.arc(190,160,30+i*22,0,7);x.stroke()}},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})});
  // ---- sofá (de cara a la tele) ----
  const sf=[122,96,68],sfD=sf.map(v=>v*.8);const S=SOFA;
  [[S.x0+.04,S.z0+.05],[S.x1-.06,S.z0+.05],[S.x0+.04,S.z1-.05],[S.x1-.06,S.z1-.05]].forEach(([x,z])=>cube(QS,S0,x-.03,x+.03,0,.12,z-.03,z+.03,[40,30,22],{bias:.05}));
  cube(QS,S0,S.x0,S.x1,.12,.34,S.z0+.02,S.z1-.02,sfD);                                  // base
  for(let k=0;k<2;k++){const za=lerp(S.z0+.23,S.z1-.23,k/2)+.004,zb=lerp(S.z0+.23,S.z1-.23,(k+1)/2)-.004;cube(QS,S0,S.xb,S.x1,.34,S.seat,za,zb,sf,{bias:-.02});   // cojines del asiento
    cube(QS,S0,S.x0,S.xb,.34,S.back,za,zb,sf.map(v=>v*.95),{bias:-.03})}                // respaldo
  cube(QSA,S0,S.x0,S.x1,.12,S.arm,S.z0,S.z0+.23,sf.map(v=>v*1.02),{bias:.04});cube(QS,S0,S.x0,S.x1,.12,S.arm,S.z1-.23,S.z1,sf.map(v=>v*1.02),{bias:.04});  // brazos
  // ---- mesa baja con el mando y un vaso de agua (delante del sofá: la pinta encima del personaje) ----
  const ctc=[96,66,44];cube(QF,S0,CT.x0,CT.x1,CT.y-.04,CT.y,CT.z0,CT.z1,ctc,{bias:.1});[[CT.x0+.04,CT.z0+.04],[CT.x1-.04,CT.z0+.04],[CT.x0+.04,CT.z1-.04],[CT.x1-.04,CT.z1-.04]].forEach(([x,z])=>cube(QF,S0,x-.022,x+.022,0,CT.y-.04,z-.022,z+.022,ctc.map(v=>v*.8),{bias:.1}));
  cube(QF,S0,CT.x0+.05,CT.x1-.05,.08,.1,CT.z0+.05,CT.z1-.05,ctc.map(v=>v*.85),{bias:.1});
  if(o.remote!==false)cube(QF,S0,REM.x-.09,REM.x+.09,CT.y,CT.y+.022,REM.z-.025,REM.z+.025,[22,22,24],{bias:.16});
  QF.push({p:[[.02,CT.y,2.62],[.02,CT.y+.13,2.62],[.08,CT.y+.13,2.62]],c:[0,0,0],a:0,bias:.2,f:(g2,K,it)=>{const a=K.P(.05,CT.y,2.62),b=K.P(.05,CT.y+.12,2.62);if(!a||!b)return;const r=K.F*.035/a[2];
    g2.fillStyle=`rgba(200,220,235,${.25+.25*clamp(it.L||.3)})`;g2.beginPath();g2.ellipse(a[0],a[1],r,r*.3,0,0,7);g2.fill();g2.fillRect(a[0]-r,b[1],2*r,a[1]-b[1]);g2.fillStyle=`rgba(230,240,250,${.35+.3*clamp(it.L||.3)})`;g2.beginPath();g2.ellipse(b[0],b[1],r,r*.3,0,0,7);g2.fill();
    g2.strokeStyle='rgba(255,255,255,.35)';g2.lineWidth=Math.max(1,r*.12);g2.beginPath();g2.moveTo(a[0]-r*.6,b[1]+r*.3);g2.lineTo(a[0]-r*.6,a[1]-r*.2);g2.stroke()}});
  // ---- mueble de la tele, vídeo VHS y tele de tubo ----
  cube(Q,S0,1.5,2.25,0,TVP.y0,2.55,3.45,[70,48,32]);quadW(Q,[[1.5-.005,.06,3.38],[1.5-.005,.48,3.38],[1.5-.005,.48,2.62],[1.5-.005,.06,2.62]],[18,14,12],{bias:.08});
  const VF=[[1.5-.012,.36,3.2],[1.5-.012,.36,2.78],[1.5-.012,.27,3.2],[1.5-.012,.27,2.78]];
  Q.push({p:[VF[0],VF[1],VF[3],VF[2]],c:[0,0,0],a:0,bias:.12,f:(g2,K)=>{texQuad(g2,K,VF,420,90,x=>{x.fillStyle='#202024';x.fillRect(0,0,420,90);x.fillStyle='#0a0a0c';x.fillRect(30,22,180,16);x.fillStyle='#08100f';x.fillRect(250,18,140,50);
      x.font='44px VT';x.textAlign='center';x.fillStyle='#7fe8ff';x.shadowColor='#5fd8ff';x.shadowBlur=10;x.fillText(clockStr(t).replace(' AM',''),320,58);x.shadowBlur=0;x.fillStyle='#555';[50,90,130,170].forEach(a=>x.fillRect(a,55,26,12))},{L:1,fk:0,fc:[0,0,0]});
    const p=K.P(1.49,.315,2.86);if(p)glowAt(g2,p[0],p[1],K.F*.12/p[2],[110,220,255],.35)}});
  // carcasa de la tele (caja girada) y su pantalla
  const tc=[34,34,38];rbox(Q,TVP.x,TVP.z,TVTH,TVP.d,TVP.w,TVP.y0,TVP.y0+TVP.h,tc,{bias:.02});
  const SQ=scrQuad();Q.push({p:[SQ[0],SQ[1],SQ[3],SQ[2]],c:[0,0,0],a:0,bias:.3,f:(g2,K,it)=>{if(o.scr)o.scr(g2,K,SQ,it)}});
  // piloto de encendido (verde = encendida, rojo = en reposo)
  Q.push({p:[tvPt(.2,.05,.006),tvPt(.21,.05,.006),tvPt(.21,.06,.006)],c:[0,0,0],a:0,bias:.32,f:(g2,K)=>{const p=K.P(...tvPt(.2,.055,.006));if(!p)return;const r=Math.max(1.2,K.F*.006/p[2]),on=o.led||'g';
    g2.fillStyle=on==='g'?'#5dff8a':'#ff3a2a';g2.beginPath();g2.arc(p[0],p[1],r,0,7);g2.fill();glowAt(g2,p[0],p[1],r*7,on==='g'?[90,255,140]:[255,60,40],.5)}});
  return {QB,QD,QS,QSA,Q,QF,env}}
const lerpA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
