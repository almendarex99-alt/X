// ================== EL DORMITORIO (cámara 2) ==================
// La cámara está arriba, en la pared de la cabecera, a la derecha: ve al hombre en la cama de espaldas y, enfrente, la tele
// con el vídeo debajo. La tele enseña en directo la cámara 1 (la cocina). x a la derecha, z hacia la tele.
const BX0=-1.6,BX1=1.6,BZ0=0,BZ1=3.3,BH=2.6;
const CAM2B={x:1.28,y:2.32,z:.12};
const CAM2=aimCam(CAM2B,[-.12,.6,2.2],900);
const BED={x0:-.78,x1:.62,z0:.05,z1:2.05,h:.55};
const DRS={x0:-.78,x1:.78,z0:2.88,h:.78};                    // cómoda
const TV={x0:-.48,x1:.14,y0:DRS.h,y1:DRS.h+.5,z0:2.86,z1:3.26,sx0:-.42,sx1:.07,sy0:DRS.h+.07,sy1:DRS.h+.43};
const VCR={x0:.22,x1:.68,y0:DRS.h,y1:DRS.h+.09,z0:2.92,z1:3.2};
const NST={x0:.72,x1:1.14,z0:.06,z1:.48,h:.55},LAMP=[.93,.98,.27];
const BWIN={z0:.95,z1:1.85,y0:.95,y1:2.0},BDOOR={z0:2.15,z1:2.95,h:2.02};
const WARD={x0:BX0,x1:BX0+.58,z0:2.05,z1:3.25,h:2.05};
function bedEnv(mode,tvI){const env={lights:[],amb:.03,fall:.4,tint:[1,1,1],max:1.25,mode};
  if(mode==='lamp'){env.lights.push({x:LAMP[0],y:LAMP[1],z:LAMP[2],i:1.1,fall:.55});env.amb=.05}
  else{env.lights.push(irLight(CAM2,1.7));env.amb=.015}
  env.lights.push({x:(TV.sx0+TV.sx1)/2,y:(TV.sy0+TV.sy1)/2,z:TV.z0-.25,i:tvI,fall:.7,dir:[0,-.1,-1],pw:1.2});return env}
// ---------- texturas ----------
function wallpaper(x,w,h,seed){x.fillStyle='rgb(196,188,166)';x.fillRect(0,0,w,h);for(let j=0;j<h;j+=34)for(let i=(j/34%2)*20;i<w;i+=40){x.fillStyle='rgba(120,100,80,.22)';x.beginPath();x.ellipse(i,j,6,9,0,0,7);x.fill();x.fillStyle='rgba(90,110,80,.18)';x.fillRect(i-1,j+8,2,10)}
  for(let i=0;i<80;i++){const px=hash(seed+i*3.7)*w,py=hash(seed+i*5.1)*h,r=20+hash(seed+i*2.3)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(90,70,50,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  x.fillStyle='rgb(110,84,60)';x.fillRect(0,h-.12*WPX,w,.12*WPX)}
function bedFloorAlb(){return txc('bfloor',Math.round((BX1-BX0)*120),Math.round((BZ1-BZ0)*120),(x,w,h)=>{const t=.2*120;for(let j=0;j*t<h;j++)for(let i=0;i*t<w;i++){const k=(i+j)%2;x.fillStyle=k?'rgb(170,160,146)':'rgb(132,122,110)';x.fillRect(i*t,j*t,t,t);
    x.strokeStyle='rgba(60,50,40,.35)';x.lineWidth=1.2;x.beginPath();x.arc(i*t+t/2,j*t+t/2,t*.28,0,7);x.stroke();x.strokeStyle='rgba(40,34,28,.4)';x.strokeRect(i*t,j*t,t,t)}
  const X=v=>(v-BX0)*120,Z=v=>(BZ1-v)*120;const sh=(x0,z0,x1,z1,a,bl)=>{x.save();x.filter=`blur(${bl}px)`;x.fillStyle=`rgba(0,0,0,${a})`;x.fillRect(X(x0),Z(z1),(x1-x0)*120,(z1-z0)*120);x.restore()};
  sh(BED.x0-.02,BED.z0,BED.x1+.02,BED.z1+.03,.55,9);sh(DRS.x0,DRS.z0-.03,DRS.x1,BZ1,.45,7);sh(NST.x0,NST.z0,NST.x1,NST.z1+.02,.45,6);sh(WARD.x0,WARD.z0-.03,WARD.x1+.02,WARD.z1,.45,7);
  // alfombrilla junto a la cama y las zapatillas
  x.fillStyle='rgb(110,60,50)';x.fillRect(X(.64),Z(1.6),.55*120,.9*120);x.strokeStyle='rgba(230,200,150,.5)';x.lineWidth=3;x.strokeRect(X(.64)+6,Z(1.6)+6,.55*120-12,.9*120-12)})}
// ---------- la tele: lo que enseña (la cámara 1 en directo, con sus rótulos) ----------
const [TVC,tvc]=OFF(480,360),[RCM,rcm]=OFF(W,H),[MONF,monf]=OFF(W,H);
const N6_JUMP=31*60+7;   // el corte de señal se come media hora
// después del corte: él en la cocina, de pie junto a la tumba hundida, mirando dentro
function manGrave(){return manGraveEnd(0)}
function manGraveEnd(v){const k=ez(v,1.0,1.8);const p=standP(-.86,1.8,Math.PI/2,{pitch:lerp(.12,.0,k)});p.hp=lerp(.62,-.3,k);p.hy=lerp(0,.52,k);p.tw=lerp(0,.12,k);p.hunch=.1;
  const J0=skJoints(p,MANC);p.hands=[restHand(J0,0),restHand(J0,1)];return {p,T:{}}}
function tvFeed(t,mo,u){const gone=mo==='n6'&&u>=N6_GONE();const ks=mo==='cams'?Object.assign(kState('rent',4,{noMan:1}),{door:0,mode:'ir',flash:0,clock:DAYS.cams.s0+u}):kState(mo,u,gone?{man:manGrave()}:{noMan:1});if(gone)ks.clock+=N6_JUMP;
  if(mo==='cams'){ks.fs=fsFor('rent',0)}
  const {K}=kitchenFrame(rcm,ks,CAM1);cctv(monf,RCM,t,{soft:1.1,con:1.3,br:1.15,noise:.2,vig:.35});
  const c=K.P(...FP('F6'))||[W/2,H*.55],cy=clamp(c[1]-420,0,H-810);tvc.drawImage(MONF,0,cy,W,810,0,0,480,360);
  tvc.fillStyle='rgba(255,255,255,.92)';tvc.font='bold 21px monospace';tvc.textAlign='left';tvc.fillText('CAM 1',16,30);tvc.textAlign='right';tvc.fillText(DAYS[mo==='cams'?'cams':mo].date+' '+hmsStr(ks.clock),466,30);tvc.textAlign='left';
  return ks}
// ---------- el hombre ----------
const SITB={x:-.28,z:1.84};
// sentado en el borde de los pies de la cama, de espaldas a la cámara, mirando la tele; pies en el suelo
function sitBedP(u,o={}){const x=SITB.x,z=SITB.z,F=[0,0,1],R=[1,0,0];
  const p={x,z,yaw:0,py:.71+.003*Math.sin(u*1.7),pitch:o.pitch??.14,hunch:o.hunch??.12,tw:o.tw||0,hy:o.hy||0,hp:o.hp??.08,hr:o.hr||0,
    feet:[[x-.13,.075,z+.5],[x+.13,.075,z+.48]],knee:[[0,.5,1],[0,.5,1]]};
  const J0=skJoints(p,MANC),kn=vC(J0.pel,F,.33,[0,1,0],-.02);p.hands=[vC(kn,R,-.1),vC(kn,R,.1)];p.elb=[[-.6,-.3,0],[.6,-.3,0]];return p}
const N6_GONE=()=>END_CUT+.95-LT(13);      // tras el corte: la cama vacía
function manBed(mo,u){let p;
  if(mo==='cams'){// mira la tele; al final se gira y mira a la cámara
    const k=ez(u,C_LOOK,C_LOOK+.75);p=sitBedP(u,{tw:.55*k,hy:1.25*k,hp:lerp(.08,-.55,k),pitch:lerp(.14,.02,k)})}
  else if(mo==='rec'){// de pie delante del vídeo: pulsa REC
    const x=.45,z=2.42;p=standP(x,z,0,{pitch:.18});p.hp=.4;const J0=skJoints(p,MANC),btn=[VCR.x0+.08,VCR.y0+.045,VCR.z0-.01],k=ez(u,.45,.82)*(1-ez(u,1.1,1.5));p.hands=[restHand(J0,0),vM(restHand(J0,1),btn,k)];p.pitch=.18+.12*k}
  else{if(u>=N6_GONE())return null;
    // la noche del 27: sentado, mira la tele; «Tiene gafas»: se toca las gafas; con el golpe se echa hacia delante y se agarra a la cama
    const lean=ez(u,U6_SINK,U6_SINK+.3);p=sitBedP(u,{pitch:lerp(.18,.42,lean),hunch:lerp(.12,.2,lean),hp:lerp(.06,.12,lean)});
    const J0=skJoints(p,MANC),g=ez(u,U6_GLASS-.35,U6_GLASS+.1)*(1-ez(u,U6_GLASS+1.6,U6_GLASS+2.2));
    if(g>0){const tgt=vC(J0.head,J0.hf.F,.11,J0.hf.R,.05,J0.hf.U,.012);p.hands=[p.hands[0],vM(p.hands[1],tgt,g)];p.elb=[p.elb[0],[.7,-.5,-.1]]}
    if(lean>0){const grip=[[SITB.x-.24,.6,SITB.z+.13],[SITB.x+.24,.6,SITB.z+.13]];p.hands=p.hands.map((h,j)=>vM(h,grip[j],lean))}}
  return p}
// ---------- el mundo del dormitorio ----------
function bedWorld(mo,u,t){const lampOn=mo!=='n6',tvI=.55+.18*Math.sin(t*7.3)*Math.sin(t*2.1)+.08*hash(Math.floor(t*12));const env=bedEnv(lampOn?'lamp':'ir',tvI);const lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.08,.02,1.35);
  const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall('b'+key,alb,P,env);
  const fA=bedFloorAlb(),fl=bakedWall('bfl',fA,(i,j)=>[BX0+i/120,0,BZ1-j/120],env);
  QB.push({p:[[BX0,0,BZ1],[BX1,0,BZ1],[BX1,0,BZ0],[BX0,0,BZ0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,0,BZ1],[BX1,0,BZ1],[BX0,0,BZ0],[BX1,0,BZ0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const back=wallAlbedo('bback',BX1-BX0,BH,(x,w,h)=>{wallpaper(x,w,h,5);const X=v=>(v-BX0)*WPX,Y=v=>(BH-v)*WPX;x.fillStyle='rgb(80,60,40)';x.fillRect(X(-.25),Y(2.05),X(.25)-X(-.25),Y(1.55)-Y(2.05));x.fillStyle='rgb(170,160,140)';x.fillRect(X(-.21),Y(2.01),X(.21)-X(-.21),Y(1.59)-Y(2.01))});
  const bw=LB('back',back,(i,j)=>[BX0+i/WPX,BH-j/WPX,BZ1]);QB.push({p:[[BX0,BH,BZ1],[BX1,BH,BZ1],[BX1,0,BZ1],[BX0,0,BZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,BH,BZ1],[BX1,BH,BZ1],[BX0,0,BZ1],[BX1,0,BZ1]],bw.width,bw.height,x=>x.drawImage(bw,0,0),false)});
  const left=wallAlbedo('bleft',BZ1-BZ0,BH,(x,w,h)=>{wallpaper(x,w,h,9);const X=z=>(z-BZ0)*WPX,Y=v=>(BH-v)*WPX;x.fillStyle='rgb(90,70,50)';x.fillRect(X(BWIN.z0)-7,Y(BWIN.y1)-7,X(BWIN.z1)-X(BWIN.z0)+14,Y(BWIN.y0)-Y(BWIN.y1)+14);
    // persiana bajada (lamas)
    for(let y=Y(BWIN.y1);y<Y(BWIN.y0);y+=9){x.fillStyle='rgb(150,140,120)';x.fillRect(X(BWIN.z0),y,X(BWIN.z1)-X(BWIN.z0),7);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(X(BWIN.z0),y+7,X(BWIN.z1)-X(BWIN.z0),2)}});
  const lw=LB('left',left,(i,j)=>[BX0,BH-j/WPX,BZ0+i/WPX]);QB.push({p:[[BX0,BH,BZ0],[BX0,BH,BZ1],[BX0,0,BZ1],[BX0,0,BZ0]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX0,BH,BZ0],[BX0,BH,BZ1],[BX0,0,BZ0],[BX0,0,BZ1]],lw.width,lw.height,x=>x.drawImage(lw,0,0),false)});
  const right=wallAlbedo('bright',BZ1-BZ0,BH,(x,w,h)=>{wallpaper(x,w,h,13);const X=z=>(BZ1-z)*WPX,Y=v=>(BH-v)*WPX;x.fillStyle='rgb(84,62,42)';x.fillRect(X(BDOOR.z1)-8,Y(BDOOR.h)-8,X(BDOOR.z0)-X(BDOOR.z1)+16,Y(0)-Y(BDOOR.h)+8);
    x.fillStyle='rgb(120,90,62)';x.fillRect(X(BDOOR.z1),Y(BDOOR.h),X(BDOOR.z0)-X(BDOOR.z1),Y(0)-Y(BDOOR.h));x.strokeStyle='rgba(40,28,18,.6)';x.lineWidth=4;x.strokeRect(X(BDOOR.z1)+14,Y(BDOOR.h)+14,X(BDOOR.z0)-X(BDOOR.z1)-28,(Y(0)-Y(BDOOR.h))*.42);x.strokeRect(X(BDOOR.z1)+14,Y(BDOOR.h)+(Y(0)-Y(BDOOR.h))*.5,X(BDOOR.z0)-X(BDOOR.z1)-28,(Y(0)-Y(BDOOR.h))*.44);
    x.fillStyle='#c8b070';x.beginPath();x.arc(X(BDOOR.z0)-16,Y(1.0),6,0,7);x.fill()});
  const rw=LB('right',right,(i,j)=>[BX1,BH-j/WPX,BZ1-i/WPX]);QB.push({p:[[BX1,BH,BZ1],[BX1,BH,BZ0],[BX1,0,BZ0],[BX1,0,BZ1]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,[[BX1,BH,BZ1],[BX1,BH,BZ0],[BX1,0,BZ1],[BX1,0,BZ0]],rw.width,rw.height,x=>x.drawImage(rw,0,0),false)});
  QB.push({p:[[BX0,BH,BZ1],[BX1,BH,BZ1],[BX1,BH,BZ0],[BX0,BH,BZ0]],c:[188,184,172],bias:-.2});
  // cama: patas, somier, colchón, cabecero (sin piecero: se sienta en el borde), almohadas y la colcha encima de todo
  const B=BED;[[B.x0+.03,B.z0+.06],[B.x1-.07,B.z0+.06],[B.x0+.03,B.z1-.06],[B.x1-.07,B.z1-.06]].forEach(([x,z])=>cube(Q,S0,x,x+.04,0,.18,z-.02,z+.02,[70,52,36]));
  cube(Q,S0,B.x0,B.x1,.18,.32,B.z0+.02,B.z1,[90,66,46]);cube(Q,S0,B.x0+.02,B.x1-.02,.32,.5,B.z0+.04,B.z1-.02,[176,172,162]);
  cube(Q,S0,B.x0-.03,B.x1+.03,0,1.05,B.z0-.04,B.z0+.02,[96,70,48]);
  [[B.x0+.17,.27],[B.x1-.19,.27]].forEach(([x,z])=>{Q.push({p:[[x-.25,B.h-.03,z-.13],[x+.25,B.h-.03,z-.13],[x+.25,B.h+.17,z+.09],[x-.25,B.h+.17,z+.09]],c:[196,194,186],bias:.2})});
  const BT=.58,Z0=.64;const CP=[[B.x0-.04,BT,Z0],[B.x1+.04,BT,Z0],[B.x0-.05,BT-.01,B.z1+.03],[B.x1+.05,BT-.01,B.z1+.03]];
  Q.push({p:[CP[0],CP[1],CP[3],CP[2]],c:[120,110,140],bias:.35,f:(g,K,it)=>texQuad(g,K,CP,300,420,x=>{x.fillStyle='rgb(150,130,160)';x.fillRect(0,0,300,420);
    x.fillStyle='rgb(214,210,200)';x.fillRect(0,0,300,26);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,26,300,5);
    x.strokeStyle='rgba(60,40,70,.45)';x.lineWidth=5;for(let i=20;i<300;i+=40){x.beginPath();x.moveTo(i,30);x.lineTo(i,420);x.stroke()}
    [[70,30,50,390],[200,30,46,390]].forEach(r=>{const gr=x.createLinearGradient(r[0],0,r[0]+r[2],0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(0,0,0,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(...r)});
    // el hundido donde se sienta (se queda aunque se levante)
    const sx=(SITB.x-B.x0+.04)/(B.x1-B.x0+.08)*300,sz=(SITB.z-Z0)/(B.z1+.03-Z0)*420,gr=x.createRadialGradient(sx,sz,10,sx,sz,120);gr.addColorStop(0,'rgba(0,0,0,.38)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,300,420);
    x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=3;for(let k=0;k<5;k++){x.beginPath();x.arc(sx,sz,40+k*18,-.6-k*.1,.7+k*.1);x.stroke()}},{L:clamp(it.L,0,1.1),fk:0,fc:[0,0,0]})});
  Q.push({p:[[B.x0-.05,BT,Z0],[B.x0-.05,BT,B.z1+.03],[B.x0-.06,.26,B.z1+.03],[B.x0-.06,.26,Z0]],c:[112,98,126],bias:.35});
  Q.push({p:[[B.x1+.05,BT,B.z1+.03],[B.x1+.05,BT,Z0],[B.x1+.06,.26,Z0],[B.x1+.06,.26,B.z1+.03]],c:[112,98,126],bias:.35});
  Q.push({p:[[B.x0-.05,BT,B.z1+.03],[B.x1+.05,BT,B.z1+.03],[B.x1+.06,.26,B.z1+.06],[B.x0-.06,.26,B.z1+.06]],c:[100,88,114],bias:.35});
  // mesilla con lámpara
  cube(Q,S0,NST.x0,NST.x1,0,NST.h,NST.z0,NST.z1,[110,80,54]);cylItem(Q,LAMP[0],LAMP[2],NST.h,NST.h+.28,.03,.025,[150,140,120],{lit});
  cylItem(Q,LAMP[0],LAMP[2],NST.h+.24,NST.h+.44,.15,.09,[230,220,190],{lit:p=>lampOn?1.25:lit(p),top:false});
  if(lampOn)Q.push({p:[LAMP,vA(LAMP,[.01,0,0]),vA(LAMP,[0,.01,0])],c:[0,0,0],a:0,bias:.2,f:(g,K)=>{const q=K.P(LAMP[0],NST.h+.34,LAMP[2]);if(q)glowAt(g,q[0],q[1],K.F*.45/q[2],[255,230,190],.35)}});
  // cómoda, tele y vídeo
  cube(Q,S0,DRS.x0,DRS.x1,0,DRS.h,DRS.z0,BZ1-.01,[104,76,52],{front:(g,K,it)=>{texQuad(g,K,[[DRS.x0,DRS.h-.02,DRS.z0-.001],[DRS.x1,DRS.h-.02,DRS.z0-.001],[DRS.x0,.05,DRS.z0-.001],[DRS.x1,.05,DRS.z0-.001]],300,140,x=>{x.fillStyle='rgb(104,76,52)';x.fillRect(0,0,300,140);x.strokeStyle='rgba(30,20,10,.6)';x.lineWidth=3;[6,50,94].forEach(y=>x.strokeRect(6,y,288,40));x.fillStyle='#c8b070';[26,70,114].forEach(y=>{x.fillRect(80,y-2,24,5);x.fillRect(196,y-2,24,5)})},{L:clamp(it.L,0,1.2),fk:0,fc:[0,0,0]})}});
  cube(Q,S0,TV.x0,TV.x1,TV.y0,TV.y1,TV.z0,TV.z1,[46,44,42],{bias:.02});
  Q.push({p:[[TV.sx0,TV.sy1,TV.z0-.004],[TV.sx1,TV.sy1,TV.z0-.004],[TV.sx1,TV.sy0,TV.z0-.004],[TV.sx0,TV.sy0,TV.z0-.004]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{
    texQuad(g,K,[[TV.sx0,TV.sy1,TV.z0-.004],[TV.sx1,TV.sy1,TV.z0-.004],[TV.sx0,TV.sy0,TV.z0-.004],[TV.sx1,TV.sy0,TV.z0-.004]],480,360,x=>{x.drawImage(TVC,0,0);const gr=x.createRadialGradient(240,180,60,240,180,300);gr.addColorStop(0,'rgba(255,255,255,.06)');gr.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=gr;x.fillRect(0,0,480,360);x.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<360;y+=3)x.fillRect(0,y,480,1)},false);
    const c=K.P((TV.sx0+TV.sx1)/2,(TV.sy0+TV.sy1)/2,TV.z0-.01);if(c)glowAt(g,c[0],c[1],K.F*.5/c[2],[200,210,230],.12*tvI)}});
  cube(Q,S0,VCR.x0,VCR.x1,VCR.y0,VCR.y1,VCR.z0,VCR.z1,[40,40,42],{bias:.02,front:(g,K,it)=>{texQuad(g,K,[[VCR.x0+.005,VCR.y1-.005,VCR.z0-.001],[VCR.x1-.005,VCR.y1-.005,VCR.z0-.001],[VCR.x0+.005,VCR.y0+.005,VCR.z0-.001],[VCR.x1-.005,VCR.y0+.005,VCR.z0-.001]],460,80,x=>{
    x.fillStyle='rgb(36,36,38)';x.fillRect(0,0,460,80);x.fillStyle='rgb(20,20,20)';x.fillRect(150,18,170,22);x.fillStyle='rgb(12,22,14)';x.fillRect(330,14,110,32);
    x.fillStyle='rgba(110,255,150,.95)';x.font='bold 22px monospace';x.fillText(hmsStr(VCRCLK).slice(0,5),338,38);if(VCRREC&&Math.floor(t*2)%2===0){x.fillStyle='rgba(255,60,50,.95)';x.font='bold 14px monospace';x.fillText('● REC',338,62)}
    x.fillStyle='rgb(70,70,72)';[30,62,94].forEach(px=>x.fillRect(px,52,26,12));x.fillStyle='rgb(150,40,36)';x.fillRect(10,52,16,12)},{L:1,fk:0,fc:[0,0,0]})}});
  // armario y la puerta (cerrada)
  cube(Q,S0,WARD.x0+.005,WARD.x1,0,WARD.h,WARD.z0,WARD.z1,[96,72,50]);
  const man=manBed(mo,u),J=man?skJoints(man,MANC):null;if(man)Q.push(figItem(J,MANC,{lit,hl:[0,-.3],glint:0,bias:1.0}));
  return {QB,Q,env,lit,J}}
let VCRCLK=0,VCRREC=false;
function cam2Shot(g,t,mo,u,o={}){const ks=tvFeed(t,mo,u);VCRCLK=ks.clock;VCRREC=mo!=='rec'||u>.8;const z=o.zoom||1;
  const K=cam3(CAM2),M=bedWorld(mo,u,t);rc2.fillStyle='#000';rc2.fillRect(0,0,W,H);drawWorld(rc2,K,M.QB,M.env);drawWorld(rc2,K,M.Q,M.env);
  const at=o.at==='mid'?vM(M.J.head,[(TV.sx0+TV.sx1)/2,(TV.sy0+TV.sy1)/2,TV.z0],.45):o.at==='head'?M.J.head:o.at==='tv'?[(TV.sx0+TV.sx1)/2,(TV.sy0+TV.sy1)/2,TV.z0]:(o.at||[0,1,1.6]);const src=digiZoom(RC2,K,at,z);
  cctv(g,src,t,{soft:.6,con:1.2,br:mo==='n6'?1.12:1.04,noise:.15});SHOT={kind:'cctv',cam:2,place:'DORMITORIO',date:DAYS[mo].date,sec:DAYS[mo].s0+u+(mo==='n6'&&u>=N6_GONE()?N6_JUMP:0),zoom:z,ir:mo==='n6'};return M}
