// ================== CAM 2: LA ENTRADA ==================
// Entrada de techo de vigas (2,9 m) y suelo de losas. Al fondo (z = 4,3) la puerta de la calle (se abre hacia dentro), con caja de
// cerradura y cerrojo; a su izquierda el llavero (cuatro ganchos) y el cesto de la leña. A la izquierda, contra la pared, la escalera
// empinada de madera que sube hacia el fondo hasta la trampilla del desván (la tapa, con bisagras en la pared, se abre hacia abajo y
// se queda colgando contra la pared). Debajo de la escalera, la despensa (puertecita en el lateral). Cámara en la esquina de delante.
const HXL=-1.8,HXR=1.8,HZB=4.3,HC=3.3;
const ST={x0:-1.75,x1:-1.05,z0:1.8,run:.165,n:11,rise:HC/12};
const stY=i=>i<=0?0:i*ST.rise,stZ0=i=>ST.z0+(i-1)*ST.run,stZ1=i=>ST.z0+i*ST.run,stZm=i=>i<=0?ST.z0-.25:(stZ0(i)+stZ1(i))/2;
const HATCH={x0:-1.8,x1:-1.05,z0:2.55,z1:3.75};
const DOOR2={x0:-.2,x1:.7,y1:2.0};
const KB={x0:-.98,x1:-.5,y0:1.36,y1:1.6};
const KHOOK=[-.9,-.78,-.66,-.56];
const DSP={z0:2.88,z1:3.43,y1:1.42,x:-1.05};
const LAMP=[.15,2.45,2.05];
const BASK=[-.68,4.03];
const CAM2B={x:1.6,y:2.15,z:.15};
const CAM2=aimCam(CAM2B,[-.75,2.0,2.9],730);
function env2(mode,ex){const env={lights:[],amb:.05,fall:.25,tint:[1,1,1],max:1.45,mode};
  if(mode==='lit'){env.lights.push({x:LAMP[0],y:LAMP[1]-.15,z:LAMP[2],i:1.15,fall:.22});env.amb=.07}
  else if(mode==='day'){env.lights.push({x:2.6,y:1.7,z:2.4,i:.8,fall:.2});env.lights.push({x:LAMP[0],y:LAMP[1]-.15,z:LAMP[2],i:.6,fall:.25});env.amb=.2}
  else if(mode==='ir'){env.lights.push(Object.assign(irLight(CAM2,2.4),{fall:.16,pw:1.3}));env.amb=.012;env.ir=1}
  (ex||[]).forEach(l=>env.lights.push(l));return env}
// ---------- texturas ----------
const HPX=80;
function slabAlb(){return txc('slab15',Math.round((HXR-HXL)*HPX),Math.round(HZB*HPX),(x,w,h)=>{x.fillStyle='rgb(128,124,116)';x.fillRect(0,0,w,h);
  // losas irregulares en hileras
  let sd=3;for(let r=0;r<8;r++){const y0=r*h/8;let px=-hash(r*5.3)*60;while(px<w){const sw=50+hash(sd++)*60,c=104+hash(sd++)*40;x.fillStyle=`rgb(${c|0},${(c*.97)|0},${(c*.92)|0})`;x.fillRect(px+2,y0+2,sw-4,h/8-4);
    for(let k=0;k<6;k++){x.fillStyle=`rgba(${hash(sd)>.5?255:0},${hash(sd)>.5?255:0},${hash(sd)>.5?255:0},.05)`;x.fillRect(px+hash(sd++)*sw,y0+hash(sd++)*h/8,6+hash(sd++)*14,3)}px+=sw}}
  x.fillStyle='rgba(20,18,16,.12)';for(let i=0;i<500;i++)x.fillRect(hash(i*3.1)*w,hash(i*7.7)*h,2,2);
  // el desgaste del paso de la puerta a la escalera
  const gr=x.createRadialGradient(w*.45,h*.4,10,w*.45,h*.4,w*.55);gr.addColorStop(0,'rgba(255,250,240,.08)');gr.addColorStop(1,'rgba(255,250,240,0)');x.fillStyle=gr;x.fillRect(0,0,w,h)})}
function backWallAlb(){return wallAlbedo('hback15',HXR-HXL,HC,(x,w,h)=>{whitewash(x,w,h,71,.35);
  // el marco de la puerta (madera)
  const dx0=(DOOR2.x0-HXL)*WPX,dx1=(DOOR2.x1-HXL)*WPX,dy=(HC-DOOR2.y1)*WPX;x.fillStyle='rgb(92,72,52)';x.fillRect(dx0-12,dy-12,dx1-dx0+24,12);x.fillRect(dx0-12,dy,12,h-dy);x.fillRect(dx1,dy,12,h-dy);
  // el llavero: tabla de madera con cuatro ganchos
  const kx0=(KB.x0-HXL)*WPX,kx1=(KB.x1-HXL)*WPX,ky0=(HC-KB.y1)*WPX,ky1=(HC-KB.y0)*WPX;x.fillStyle='rgb(118,90,62)';x.fillRect(kx0,ky0,kx1-kx0,ky1-ky0);x.strokeStyle='rgba(40,28,18,.7)';x.lineWidth=2;x.strokeRect(kx0,ky0,kx1-kx0,ky1-ky0);
  KHOOK.forEach(hx=>{const px=(hx-HXL)*WPX;x.fillStyle='rgb(40,38,36)';x.fillRect(px-2,ky0+(ky1-ky0)*.45,4,12);x.beginPath();x.arc(px,ky0+(ky1-ky0)*.45+12,4,0,Math.PI);x.fill()});
  // el interruptor y un calendario viejo
  x.fillStyle='rgb(220,214,200)';x.fillRect((1.0-HXL)*WPX,(HC-1.4)*WPX,16,24);x.fillStyle='rgb(210,200,180)';x.fillRect((-1.55-HXL)*WPX,(HC-1.95)*WPX,48,64);x.fillStyle='rgba(60,40,30,.6)';x.fillRect((-1.55-HXL)*WPX+4,(HC-1.95)*WPX+6,40,10);
  for(let k=0;k<5;k++){x.fillStyle='rgba(60,50,40,.35)';x.fillRect((-1.55-HXL)*WPX+6,(HC-1.95)*WPX+22+k*8,36,3)}})}
function leftWallAlb(){return wallAlbedo('hleft15',HZB,HC,(x,w,h)=>{whitewash(x,w,h,83,.35)})}
function ceilAlb(){return txc('hceil15',Math.round((HXR-HXL)*HPX),Math.round(HZB*HPX),(x,w,h)=>{x.fillStyle='rgb(112,86,60)';x.fillRect(0,0,w,h);
  for(let i=0;i<w;i+=16){x.fillStyle=`rgba(0,0,0,${.18+hash(i)*.12})`;x.fillRect(i,0,2,h);for(let k=0;k<8;k++){x.fillStyle=`rgba(255,220,180,${.03+hash(i+k)*.04})`;x.fillRect(i+3+hash(i*3+k)*10,hash(i*7+k)*h,2,30+hash(k+i)*60)}}})}
// la puerta de la calle (cara de dentro): tablones, caja de cerradura con pomo, cerrojo
function door2Alb(x,w,h,lock,bolt){x.fillStyle='rgb(104,80,56)';x.fillRect(0,0,w,h);for(let i=0;i<5;i++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*w/5,0,3,h)}
  x.fillStyle='rgb(86,64,44)';[.12,.5,.86].forEach(k=>x.fillRect(0,h*k,w,h*.05));x.fillStyle='rgba(0,0,0,.3)';x.fillRect(w*.08,h*.12,w*.06,h*.78);
  // caja de cerradura (a la derecha, junto al canto libre) y el pomo que gira
  const lx=w*.78,ly=h*.47;x.fillStyle='rgb(34,32,30)';x.fillRect(lx,ly,w*.16,h*.11);x.fillStyle='rgb(150,146,136)';x.save();x.translate(lx+w*.08,ly+h*.035);x.rotate(lock*Math.PI/2);x.fillRect(-w*.05,-h*.008,w*.1,h*.016);x.restore();
  x.fillStyle='rgb(10,10,10)';x.fillRect(lx+w*.07,ly+h*.07,w*.02,h*.025);
  // el cerrojo (pasado = metido en la armella del marco)
  const by=h*.3;x.fillStyle='rgb(40,38,36)';x.fillRect(w*.62,by-h*.02,w*.26,h*.04);x.fillStyle='rgb(150,146,138)';x.fillRect(w*.6+bolt*w*.3,by-h*.008,w*.12,h*.016);x.fillRect(w*.68+bolt*w*.3,by-h*.03,w*.025,h*.03)}
// las llaves de un gancho
function keysDraw(g,K,hx,y,z,L,set){const p=K.P(hx,y,z);if(!p)return;const s=K.F/p[2];g.save();g.translate(p[0],p[1]);g.strokeStyle=rgbm([170,160,120],L);g.lineWidth=Math.max(1,s*.004);
  g.beginPath();g.arc(0,s*.025,s*.018,0,7);g.stroke();
  if(set==='house'){[-.012,.012].forEach((dx,i)=>{g.fillStyle=rgbm([150,140,110],L);g.fillRect(s*dx-s*.004,s*.04,s*.008,s*.09+i*s*.01);g.fillRect(s*dx-s*.004,s*.12+i*s*.01,s*.018,s*.01);g.beginPath();g.arc(s*dx,s*.04,s*.011,0,7);g.stroke()})}
  else{g.fillStyle=rgbm([30,30,32],L);g.fillRect(-s*.012,s*.04,s*.024,s*.03);g.fillStyle=rgbm([200,190,150],L);g.fillRect(-s*.003,s*.07,s*.006,s*.04);g.fillStyle=rgbm([200,60,50],L);g.fillRect(s*.015,s*.03,s*.02,s*.03)}
  g.restore()}
// ================== EL ESTADO DE LA ENTRADA ==================
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
const NARI={s:1,skin:[150,118,98],top:[100,96,88],pants:[52,58,72],shoe:[40,36,32],hair:'#1c1814',sleeve:'long',kind:'casual',hairF:.04,hairU:.06,hairR:.98};
const GCC={s:1,skin:[156,124,104],top:[80,92,70],pants:[70,80,62],shoe:[22,22,22],hair:'#2a2420',sleeve:'long',kind:'guard',hairF:.03,hairU:.05,hairR:.97,cap:[66,76,58]};
const GCC2=Object.assign({},GCC,{skin:[148,116,96],s:.97});
// las huellas mojadas de la primera noche (y las de polvo de la noche del final, al revés)
function hallPrintList(){if(PRC.hall)return PRC.hall;const out=[];const P=mkPath([[.32,3.62],[-.38,2.6],[-1.12,1.55]]);
  stridePrints('hfl',P,4,{stride:P.L/4,d0:.15}).forEach(p=>out.push({x:p.x,z:p.z,yaw:p.yaw,j:p.j,y:0}));
  out.push({x:-1.5,z:1.55,yaw:-.25,j:0,y:0},{x:-1.3,z:1.62,yaw:.05,j:1,y:0});
  for(let i=1;i<=ST.n;i++){const j=i%2;out.push({x:-1.4+(j?.11:-.11),z:stZm(i)+.01,yaw:0,j,y:stY(i),tread:i})}
  PRC.hall=out;return out}
const KEYS_GONE=ABS(4,hms(14,0,0)),BLANK_T=ABS(5,hms(12,41,5)+G_BLANK),CAN_T=ABS(5,hms(12,41,5)+G_CAN);
function hallState(mo,u){const D=DAYS[mo],T=ABS(D.day,D.s0+u);const ls={mo,u,T,mode:D.mode,clock:D.s0+u,people:[],lid:0,door:0,lock:0,bolt:0,dsp:0,prints:[],keys:{house:T<KEYS_GONE,car:1},
    blanket:null,can:null,keysFloor:null,dust:[],ex:[],glowHole:0,snowIn:0,beams:[]};
  // las huellas mojadas (aparecen la primera noche y luego se quedan secas, como manchas)
  const L=hallPrintList(),t0=ABS(4,DAYS.inside.s0+IN_FLOOR0);L.forEach((p,i)=>{const Ti=t0+i*IN_DT;if(T<Ti)return;const age=clamp((T-Ti)/.2);const dry=T>Ti+3600;
    ls.prints.push(Object.assign({},p,{age,s:dry?.55:1,kind:dry?'stain':'wet'}))});
  // la manta y la lata (desde la visita de la Guardia Civil)
  if(T>BLANK_T+.45)ls.blanket={x:-.72,z:2.25,rot:.4};if(T>CAN_T+1.3)ls.can={x:-.12,z:1.22,rot:1.1};
  if(mo==='set2'){const p=basketP(u);ls.people.push({p,cfg:NARI});const J=skJoints(p,NARI),hc=vM(p.hands[0],p.hands[1],.5);ls.logs=[];
    for(let i=0;i<3;i++){const held=vC(hc,J.fr.U,.03+(i%2)*.08,J.fr.F,(i-1)*.03),inB=[BASK[0]-.06+i*.06,.36+(i%2)*.05,BASK[1]-.04+i*.03],k=ez(u,1.0+i*.06,1.3+i*.06);
      ls.logs.push({c:u<1.0?held:vM(held,inB,k),ax:u<1.0?J.fr.R:vN(vM(J.fr.R,[.3,0,1],k)),len:.38})}}
  if(mo==='inside'){const uu=u;if(uu>HT_JIG[0]&&uu<HT_JIG[1])ls.lid=.42*Math.sin(Math.PI*seg01(uu,HT_JIG[0],HT_JIG[1]));
    // los pasos de arriba: polvo que cae de las juntas del techo, uno detrás de otro
    [[-.95,3.05],[-.45,2.85],[.05,3.1],[.55,2.9],[1.0,3.15]].forEach(([x,z],k)=>{const a=HT_DUST[0]+k*.48;if(uu>a&&uu<a+1.6)ls.dust.push({x,z,y:HC,age:uu-a,n:14})});
    if(uu>HT_JIG[1]-.05&&uu<HT_JIG[1]+1.4)ls.dust.push({x:-1.42,z:HATCH.z0,y:HC,age:uu-HT_JIG[1]+.05,n:22,w:.7})}
  if(ls.mode==='ir')ls.bolt=1;
  if(mo==='keys')keysState(ls,u);
  if(mo==='guards')guardsState(ls,u);
  if(mo==='climax')climaxState(ls,u);
  return ls}
// el día 2: deja la leña en el cesto
function basketP(u){const p=standP(-.6,3.55,0,{stance:.13});const k=Math.sin(seg01(u,0,1.6)*Math.PI);p.hunch=.5*k;p.py-=.1*k;p.pitch=.1+.3*k;const J=skJoints(p,NARI);const c=vC(J.pel,J.fr.U,.3-.25*k,J.fr.F,.3);
  p.hands=[vC(c,J.fr.R,-.17),vC(c,J.fr.R,.17)];if(u>1.4){p.hands=[restHand(J,0),restHand(J,1)]}return p}
// el día 5 por la mañana: busca las llaves, se toca los bolsillos, va a la despensa y la abre
function keysState(ls,u){let p;const kbP=[.05,3.95];
  if(u<K_WALK[0]){p=standP(kbP[0],kbP[1],-1.1,{stance:.12});const J=skJoints(p,NARI);const reach=Math.sin(seg01(u,K_REACH[0],K_REACH[1]+.1)*Math.PI);
    p.hands=[restHand(J,0),vM(restHand(J,1),[KHOOK[3],1.5,4.2],reach)];const pk=Math.sin(seg01(u,K_POCK[0],K_POCK[1])*Math.PI*2)*.5+.5,pa=ez(u,K_POCK[0],K_POCK[0]+.15)*(1-ez(u,K_POCK[1]-.1,K_POCK[1]));
    if(pa>0){const hip=j=>vC(J.pel,J.fr.R,(j?1:-1)*.19,J.fr.F,.04,J.fr.U,-.02-.05*pk);p.hands=[vM(p.hands[0],hip(0),pa),vM(p.hands[1],hip(1),pa)]}
    lookAt(p,u<K_POCK[0]?[KHOOK[3],1.45,4.3]:[-.3,.9,3.6],1,NARI)}
  else{const P=mkPath([kbP,[-.2,3.5],[-.4,3.0]]);const k=ez(u,K_WALK[0],K_WALK[1]);const G=gait(P,P.L*k,NARI,{step:.55});p=walkP(G);p.yaw=lerpAng(G.yaw,-Math.PI/2,ez(u,K_WALK[1]-.4,K_WALK[1]));
    if(u>K_WALK[1]){p=standP(-.4,3.0,-Math.PI/2,{stance:.12});const J=skJoints(p,NARI);const o=ez(u,K_OPEN[0],K_OPEN[1]);ls.dsp=o*1.3;
      const edge=[DSP.x+.5*Math.sin(ls.dsp),.95,DSP.z1-.5*Math.cos(ls.dsp)];p.hands=[u<K_OPEN[1]+.2?vM(restHand(J,0),edge,ez(u,K_OPEN[0]-.2,K_OPEN[0])*(1-ez(u,K_OPEN[1]+.05,K_OPEN[1]+.4))):restHand(J,0),restHand(J,1)];
      const lean=ez(u,K_OPEN[1],K_OPEN[1]+.8);p.hunch=.35*lean;p.pitch=.05+.2*lean;lookAt(p,[-1.4,.9,3.15],1,NARI)}}
  ls.people.push({p,cfg:NARI})}
// la Guardia Civil sube al desván (u de la línea 10)
function climbP(x,c,cfg){c=clamp(c,0,ST.n-.01);const i=Math.floor(c),f=c-i;const fz=k=>stZm(k)-.03,fy=k=>stY(k)+.075;
  const lo=[x-.1,fy(i),fz(i)],hiA=[x+.1,fy(i),fz(i)],hiB=[x+.1,fy(i+1),fz(i+1)];const mv=vM(hiA,hiB,ease(f));mv[1]+=Math.sin(Math.PI*f)*.1;
  const feet=i%2?[mv,lo]:[lo,mv].map(q=>q);if(i%2){feet[0]=[x-.1,mv[1],mv[2]];feet[1]=[x+.1,lo[1],lo[2]]}else{feet[0]=lo;feet[1]=mv}
  const py=lerp(stY(i),stY(i+1),ease(f))+.88,z=lerp(stZm(i),stZm(i+1),f)-.16;
  const hz=k=>stZm(Math.min(ST.n,k));return {x,z,yaw:0,py,pitch:.32,hunch:.12,feet,hands:[[x-.2,stY(Math.min(ST.n,i+4))+.06,hz(i+4)],[x+.2,stY(Math.min(ST.n,i+5))+.06,hz(i+5)]]}}
function guardsState(ls,u){ls.lid=Math.PI/2;
  // G1: sube y mete medio cuerpo en el desván; tira la manta, una lata y las llaves; empieza a bajar
  let c=u<G_CLIMB[1]?lerp(4.6,7.7,ez(u,G_CLIMB[0],G_CLIMB[1])):u<G_DOWN[0]?7.7:lerp(7.7,5.4,ez(u,G_DOWN[0],G_DOWN[1]));
  const p1=climbP(-1.42,c,GCC);ls.people.push({p:p1,cfg:GCC,ceil:1});
  // G2: abajo con la linterna apuntando a la trampilla
  const p2=standP(-.78,1.45,-.35,{stance:.14});lookAt(p2,[-1.42,HC,3.1],1,GCC2);const J2=skJoints(p2,GCC2);const torch=vC(J2.chest,J2.fr.F,.32,J2.fr.R,.12,J2.fr.U,.02);p2.hands=[restHand(J2,0),torch];
  p2.hdir=[null,vN(vS([-1.42,HC,3.15],torch))];ls.people.push({p:p2,cfg:GCC2,torch:{p:torch,to:[-1.42,HC+.05,3.15]}});
  ls.ex.push({x:torch[0],y:torch[1],z:torch[2],i:.9,fall:.3,dir:vN(vS([-1.42,HC,3.15],torch)),pw:10});
  // la luz de la linterna de G1 dentro del desván
  if(u>G_LOOK[0]-.2&&u<G_DOWN[0]+.3)ls.glowHole=.55+.35*Math.sin(u*3.1)*Math.sin(u*1.7);
  // yo, junto a la puerta
  const p3=standP(.38,3.15,lerpAng(-2.6,-2.85,ez(u,5.6,6.3)),{stance:.12});lookAt(p3,u<G_KEYS?[-1.42,HC-.1,3.1]:[-1.0,.1,1.9],ez(u,0,.4),NARI);const J3=skJoints(p3,NARI);
  p3.hands=[restHand(J3,0),restHand(J3,1)];ls.people.push({p:p3,cfg:NARI});
  // la manta cae (vuela un poco hacia la sala) y se queda arrugada en el suelo
  if(u>G_BLANK&&u<G_BLANK+.45){const k=seg01(u,G_BLANK,G_BLANK+.45);ls.blanketFall={c:[lerp(-1.4,-.72,k),lerp(HC-.05,.05,k*k),lerp(3.05,2.25,k)],rot:k*2.2,k}}
  // la lata: sale del hueco, bota en la escalera y en el suelo, y rueda
  if(u>G_CAN){const k=u-G_CAN;let c2;if(k<.35)c2=[lerp(-1.35,-1.25,k/.35),HC-.05-4.9*k*k+.6*k,lerp(3.0,2.62,k/.35)];
    else if(k<.6){const q=(k-.35)/.25;c2=[lerp(-1.25,-.82,q),stY(4)+.04+Math.sin(Math.PI*q)*.25-q*stY(4),lerp(2.62,2.05,q)]}
    else if(k<1.3){const q=(k-.6)/.7;c2=[lerp(-.82,-.12,ease(q)),.04+Math.abs(Math.sin(q*Math.PI*2))*.06*(1-q),lerp(2.05,1.22,ease(q))]}
    if(c2)ls.can={x:c2[0],y:c2[1],z:c2[2],rot:k*9}}
  // las llaves caen al suelo, al pie de la escalera
  if(u>G_KEYS){const k=clamp((u-G_KEYS)/.38);ls.keysFloor={x:lerp(-1.3,-.98,k),y:lerp(HC-.05,.01,k*k),z:lerp(2.72,1.62,k),fall:k<1}}}
// la noche del final: polvo, la tapa baja de golpe, bajan pasos de polvo, el cerrojo y el pomo, la puerta se abre (u de la línea 12)
function climaxState(ls,u){ls.keys.house=0;ls.blanket={x:-.72,z:2.25,rot:.4};ls.can={x:-.12,z:1.22,rot:1.1};
  if(u>C_DUST)ls.dust.push({x:-1.42,z:3.0,y:HC,age:u-C_DUST,n:24,w:.7});
  const k=seg01(u,C_LID[0],C_LID[1]);ls.lid=k<=0?0:k<1?Math.PI/2*Math.pow(k,2.2):Math.PI/2-.12*Math.exp(-(u-C_LID[1])*7)*Math.abs(Math.cos((u-C_LID[1])*22));
  if(u>C_LID[1])ls.dust.push({x:-1.6,z:3.15,y:2.5,age:u-C_LID[1],n:26,w:1.0});
  // pasos de polvo: bajan la escalera y van a la puerta
  const L=hallPrintList(),N=L.length;ls.prints=ls.prints.filter(p=>p.kind==='stain');
  for(let i=N-1;i>=0;i--){const ord=N-1-i,tt=ord<ST.n?lerp(C_STAIR[0],C_STAIR[1],ord/(ST.n-1)):lerp(C_FLOOR[0],C_FLOOR[1],(ord-ST.n)/(N-ST.n-1));
    if(u<tt)continue;const p=L[i];ls.prints.push(Object.assign({},p,{yaw:p.yaw+Math.PI,x:p.x+(p.tread?.0:.05),age:clamp((u-tt)/.2),s:1,kind:'dust'}))}
  ls.bolt=1-ez(u,C_LOCK-.25,C_LOCK);ls.lock=ez(u,C_LOCK,C_LOCK+.2);ls.door=ez(u,C_DOOR[0],C_DOOR[1])*1.15;if(u>C_DOOR[0]+.1)ls.snowIn=ez(u,C_DOOR[0]+.1,C_DOOR[1]);
  ls.creak=u>C_STAIR[0]&&u<C_STAIR[1]}
// ================== EL MUNDO DE LA CAM 2 ==================
function hallWorld(ls,K){const env=env2(ls.mode,ls.ex),ir=!!env.ir,lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.06,.015,1.4);const QA=[],QB=[],QD=[],Q=[];
  const LB=(key,alb,P)=>bakedWall(key+(ls.ex.length?'_t'+ls.mo:''),alb,P,env);
  // el desván por el hueco (oscuro; con la linterna dentro, una mancha de luz que se mueve)
  QA.push({p:[[HATCH.x0-.3,HC+.9,HATCH.z0-.3],[HATCH.x1+.3,HC+.9,HATCH.z0-.3],[HATCH.x1+.3,HC+.9,HATCH.z1+.3],[HATCH.x0-.3,HC+.9,HATCH.z1+.3]],c:[8,7,6],e:1,f:(g,K)=>{if(ls.glowHole>0){const q=K.P(-1.3+Math.sin(ls.u*2.3)*.3,HC+.7,3.2+Math.cos(ls.u*1.9)*.3);if(q)glowAt(g,q[0],q[1],K.F*.9/q[2],[255,240,200],ls.glowHole)}}});
  [[HATCH.x0,HATCH.z0,HATCH.x1,HATCH.z0],[HATCH.x1,HATCH.z0,HATCH.x1,HATCH.z1],[HATCH.x0,HATCH.z1,HATCH.x1,HATCH.z1]].forEach(([a,b,c,d])=>QA.push({p:[[a,HC,b],[c,HC,d],[c,HC+.18,d],[a,HC+.18,b]],c:[56,44,32]}));
  // suelo, paredes y techo (con el hueco de la trampilla)
  const fA=slabAlb(),fl=LB('hfl',fA,(i,j)=>[HXL+i/HPX,0,HZB-j/HPX]);
  QB.push({p:[[HXL,0,HZB],[HXR,0,HZB],[HXR,0,0],[HXL,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[HXL,0,HZB],[HXR,0,HZB],[HXL,0,0],[HXR,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=LB(key,alb,P);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('hback',backWallAlb(),(i,j)=>[HXL+i/WPX,HC-j/WPX,HZB],[[HXL,HC,HZB],[HXR,HC,HZB],[HXL,0,HZB],[HXR,0,HZB]]);
  wall('hleft',leftWallAlb(),(i,j)=>[HXL,HC-j/WPX,i/WPX],[[HXL,HC,0],[HXL,HC,HZB],[HXL,0,0],[HXL,0,HZB]]);
  const cA=ceilAlb(),cl=LB('hceil',cA,(i,j)=>[HXL+i/HPX,HC,HZB-j/HPX]);
  [[HXL,HXR,0,HATCH.z0],[HXL,HXR,HATCH.z1,HZB],[HATCH.x1,HXR,HATCH.z0,HATCH.z1]].forEach(([x0,x1,z0,z1])=>{const sx=(x0-HXL)*HPX,sw=(x1-x0)*HPX,sy=(HZB-z1)*HPX,sh=(z1-z0)*HPX;
    QB.push({p:[[x0,HC,z1],[x1,HC,z1],[x1,HC,z0],[x0,HC,z0]],c:[0,0,0],a:0,bias:-.3,nocull:1,f:(g,K)=>texQuad(g,K,[[x0,HC,z1],[x1,HC,z1],[x0,HC,z0],[x1,HC,z0]],Math.max(8,sw|0),Math.max(8,sh|0),x=>x.drawImage(cl,sx,sy,sw,sh,0,0,Math.max(8,sw|0),Math.max(8,sh|0)),false)})});
  // el marco de la trampilla (tablas oscuras alrededor del hueco)
  {const t=.08,y=HC-.006,{x0,x1,z0,z1}=HATCH;[[[x0,y,z0-t],[x1+t,y,z0-t],[x1+t,y,z0],[x0,y,z0]],[[x1,y,z0],[x1+t,y,z0],[x1+t,y,z1],[x1,y,z1]],[[x0,y,z1],[x1+t,y,z1],[x1+t,y,z1+t],[x0,y,z1+t]]].forEach(P=>quadW(Q,P,[58,44,30],{bias:-.28}))}
  // vigas
  [.65,1.5,4.05].forEach(z=>cube(Q,S0E,HXL,HXR,HC-.2,HC-.001,z-.09,z+.09,[86,64,44],{bias:-.1}));
  // la tapa de la trampilla (bisagras en la pared izquierda; baja y se queda colgando)
  lidItem(Q,ls,lit);
  // la escalera: peldaños, tabicas y el lateral de tablas con la puerta de la despensa
  for(let i=1;i<=ST.n;i++){const y=stY(i),z0=stZ0(i),z1=stZ1(i);cube(Q,S0E,ST.x0,ST.x1,y-.04,y,z0-.025,z1,[128,98,68],{bias:.02});
    quadW(Q,[[ST.x0,stY(i-1),z0],[ST.x1,stY(i-1),z0],[ST.x1,y-.04,z0],[ST.x0,y-.04,z0]],[92,70,50],{bias:.01});
    quadW(Q,[[ST.x1,0,z0-.025],[ST.x1,0,z1],[ST.x1,y-.04,z1],[ST.x1,y-.04,z0-.025]],[104,82,58],{bias:-.02})}
  quadW(Q,[[ST.x1,0,stZ1(ST.n)],[ST.x1,0,HZB],[ST.x1,HC,HZB],[ST.x1,HC,stZ1(ST.n)]],[104,82,58],{bias:-.02});
  // la cuerda de pasamanos en la pared
  lineItem(Q,[[HXL+.04,.95,ST.z0+.05],[HXL+.04,2.72,HATCH.z0+.05]],[150,130,100],.022,{bias:.05});
  dspItem(Q,ls,lit);
  // la lámpara del techo
  lineItem(Q,[[LAMP[0],HC,LAMP[2]],[LAMP[0],LAMP[1]+.08,LAMP[2]]],[30,30,30],.008,{bias:.1});
  cylItem(Q,LAMP[0],LAMP[2],LAMP[1],LAMP[1]+.1,.17,.05,[200,200,196],{lit,bias:.12,top:false,post:(g,K,L)=>{const q=K.P(LAMP[0],LAMP[1]-.02,LAMP[2]);if(q&&(ls.mode==='lit'||ls.mode==='day')){glowAt(g,q[0],q[1],K.F*.18/q[2],[255,240,210],.7);glowAt(g,q[0],q[1],K.F*.6/q[2],[255,240,210],.18)}}});
  // la puerta de la calle, el felpudo, el cesto de la leña y las llaves
  QD.push({p:[[-.1,0,3.7],[.6,0,3.7],[.6,0,4.25],[-.1,0,4.25]],c:[0,0,0],a:0,f:(g,K)=>{floorPoly(g,K,[[-.1,3.72],[.62,3.72],[.62,4.26],[-.1,4.26]],rgbm([62,56,48],lit([.25,0,4])),.003);}});
  door2Item(Q,ls,lit,ir);
  cylItem(Q,BASK[0],BASK[1],0,.42,.2,.24,[140,112,72],{lit,bias:.05,topCol:[60,46,30],post:(g,K,L)=>{for(let i=0;i<4;i++){const a=K.P(BASK[0]-.15+i*.1,.44,BASK[1]-.05),b=K.P(BASK[0]-.13+i*.08,.46,BASK[1]+.12);if(a&&b){g.strokeStyle=rgbm([120,92,60],L);g.lineWidth=Math.max(2,K.F*.06/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  Q.push({p:[[KB.x0,KB.y0,HZB-.01],[KB.x1,KB.y0,HZB-.01],[KB.x1,KB.y1,HZB-.01]],c:[0,0,0],a:0,bias:.04,f:(g,K)=>{const L=lit([-.7,1.5,4.2]);if(ls.keys.house)keysDraw(g,K,KHOOK[3],KB.y0+.12,HZB-.015,L,'house');if(ls.keys.car)keysDraw(g,K,KHOOK[0],KB.y0+.12,HZB-.015,L,'car')}});
  (ls.logs||[]).forEach(lg=>Q.push(logItem(lg,lit)));
  // las huellas
  ls.prints.forEach(pr=>{const L=lit([pr.x,pr.y||0,pr.z]);const it={p:[[pr.x,pr.y||0,pr.z],[pr.x+.05,pr.y||0,pr.z],[pr.x,pr.y||0,pr.z+.05]],c:[0,0,0],a:0,nocull:1,bias:pr.tread?.03:0,f:(g,K)=>drawPrint(g,K,pr,L,{y:(pr.y||0)+.004,base:pr.tread?128:120,spec:!ir||1})};(pr.tread?Q:QD).push(it)});
  // la manta, la lata y las llaves en el suelo
  if(ls.blanket)QD.push(blanketItem(ls.blanket,lit));if(ls.blanketFall)Q.push(blanketFallItem(ls.blanketFall,lit));
  if(ls.can)Q.push(canItem(ls.can,lit));if(ls.keysFloor)Q.push({p:[[ls.keysFloor.x,ls.keysFloor.y,ls.keysFloor.z],[ls.keysFloor.x+.05,ls.keysFloor.y,ls.keysFloor.z],[ls.keysFloor.x,ls.keysFloor.y+.05,ls.keysFloor.z]],c:[0,0,0],a:0,bias:.2,f:(g,K)=>keysDraw(g,K,ls.keysFloor.x,ls.keysFloor.y+.05,ls.keysFloor.z,lit([ls.keysFloor.x,.2,ls.keysFloor.z]),'house')});
  // las personas (el guardia que mete medio cuerpo en el desván se recorta por el techo)
  ls.people.forEach(pp=>{const J=skJoints(pp.p,pp.cfg);Q.push(figItem15(J,pp.cfg,{lit:ir?lit:(q=>Math.min(.82,lit(q))),hl:[0,-.3],eyes:0,ir,bias:.1,clip:pp.ceil?ceilClip:null,post:pp.torch?(g,K)=>torchDraw(g,K,pp.torch,ls.mode):null}))});
  return {QA,QB,QD,Q,env,lit}}
// el techo como recorte: todo lo que quede por encima se ve sólo por el hueco
function ceilClip(K){const C=clipProj(K,[[HXL,HC,0],[HXR,HC,0],[HXR,HC,HZB],[HXL,HC,HZB]]);const Hh=[[HATCH.x0,HC,HATCH.z0],[HATCH.x1,HC,HATCH.z0],[HATCH.x1,HC,HATCH.z1],[HATCH.x0,HC,HATCH.z1]].map(p=>K.P(...p));
  const r=[[[-10,-10],[W+10,-10],[W+10,H+10],[-10,H+10]]];if(C)r.push(C.s);if(Hh.every(Boolean))r.push(Hh);r.evenodd=1;return r}
function lidItem(Q,ls,lit){const a=ls.lid,w=HATCH.x1-HATCH.x0,ex=HATCH.x0+w*Math.cos(a),ey=HC-.004-w*Math.sin(a),z0=HATCH.z0+.01,z1=HATCH.z1-.01;
  const P4=[[HATCH.x0,HC-.004,z1],[ex,ey,z1],[HATCH.x0,HC-.004,z0],[ex,ey,z0]];
  Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:[0,0,0],a:0,bias:a>.3?-.05:-.25,f:(g,K)=>{const L=lit([HATCH.x0+.3,HC-.3,3.15]);texQuad(g,K,P4,120,180,x=>{x.fillStyle='rgb(100,76,52)';x.fillRect(0,0,120,180);
    for(let i=0;i<6;i++){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(i*20,0,2,180)}x.fillStyle='rgb(80,60,40)';x.fillRect(0,20,120,14);x.fillRect(0,146,120,14);
    x.strokeStyle='rgb(40,38,36)';x.lineWidth=5;x.beginPath();x.arc(96,90,10,0,7);x.stroke();x.fillStyle='rgb(30,28,26)';x.fillRect(0,40,10,22);x.fillRect(0,118,10,22)},{L:L*(a>.3?.85:1),fk:0,fc:[0,0,0]})}})}
// la puerta de la despensa (en el lateral de la escalera)
function dspItem(Q,ls,lit){const b=ls.dsp,w=DSP.z1-DSP.z0,x=DSP.x+.004;const hole=[[x,0,DSP.z0],[x,0,DSP.z1],[x,DSP.y1,DSP.z1],[x,DSP.y1,DSP.z0]];
  Q.push({p:hole,c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const L=lit([DSP.x,.8,3.1]);const hp=hole.map(p=>K.P(...p));if(hp.some(q=>!q))return;
    if(b>.01){// por dentro: oscuro, tres baldas con botes y un hueco donde faltaba la comida
      texQuad(g,K,[[x,DSP.y1,DSP.z0],[x,DSP.y1,DSP.z1],[x,0,DSP.z0],[x,0,DSP.z1]],110,280,xx=>{xx.fillStyle='rgb(18,15,12)';xx.fillRect(0,0,110,280);[70,140,210].forEach((y,k)=>{xx.fillStyle='rgb(70,54,38)';xx.fillRect(0,y,110,6);
        for(let i=0;i<5;i++){if(k===1&&i>1)continue;xx.fillStyle=`rgb(${120+hash(k*9+i)*60|0},${110+hash(k*7+i)*50|0},${90+hash(k*5+i)*40|0})`;xx.fillRect(8+i*20,y-26-hash(i+k)*8,14,26+hash(i+k)*8)}})},{L:L*.8,fk:0,fc:[0,0,0]})}
    const ez2=DSP.z1-w*Math.cos(b),ex=x+w*Math.sin(b);texQuad(g,K,[[x,DSP.y1,DSP.z1],[ex,DSP.y1,ez2],[x,0,DSP.z1],[ex,0,ez2]],110,280,xx=>{xx.fillStyle='rgb(116,90,62)';xx.fillRect(0,0,110,280);
      for(let i=0;i<4;i++){xx.fillStyle='rgba(0,0,0,.25)';xx.fillRect(i*27,0,2,280)}xx.strokeStyle='rgba(30,22,14,.8)';xx.lineWidth=4;xx.strokeRect(2,2,106,276);xx.fillStyle='rgb(40,38,36)';xx.beginPath();xx.arc(92,140,6,0,7);xx.fill()},{L:L*(1-.25*b),fk:0,fc:[0,0,0]})}})}
// la puerta de la calle: se abre hacia dentro; por el hueco se ve la nieve de fuera
function door2Item(Q,ls,lit,ir){const {x0,x1,y1}=DOOR2,z=HZB-.004,a=ls.door,w=x1-x0;
  Q.push({p:[[x0,0,z],[x1,0,z],[x1,y1,z],[x0,y1,z]],c:[0,0,0],a:0,bias:.03,f:(g,K)=>{const L=lit([.25,1,4.1]);
    if(a>.01){const hole=[[x0,0,HZB],[x1,0,HZB],[x1,y1,HZB],[x0,y1,HZB]].map(p=>K.P(...p));if(!hole.some(q=>!q)){g.save();g.beginPath();hole.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip();
      g.fillStyle='rgb(6,6,7)';g.fillRect(0,0,W,H);// la nieve de fuera, iluminada por el foco de la cámara
      const s0=K.P(x0-1,0,HZB+.1),s1=K.P(x1+1,0,HZB+.1),s2=K.P(x1+2,0,HZB+3),s3=K.P(x0-2,0,HZB+3);if(s0&&s1&&s2&&s3){const gr=g.createLinearGradient(0,s0[1],0,s3[1]);gr.addColorStop(0,`rgba(200,200,204,${ir?.8:.5})`);gr.addColorStop(1,'rgba(40,40,42,.4)');g.fillStyle=gr;g.beginPath();[s0,s1,s2,s3].forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}
      g.restore()}}
    const fx=x0+w*Math.cos(a),fz=HZB-.004-w*Math.sin(a);texQuad(g,K,[[x0,y1,z],[fx,y1,fz],[x0,0,z],[fx,0,fz]],180,400,x=>door2Alb(x,180,400,ls.lock,ls.bolt),{L:L*(1-.3*clamp(a)),fk:0,fc:[0,0,0]})}})}
// la manta en el suelo (arrugada) y cayendo
function blanketItem(b,lit){const pts=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=(.42+hash(i*3.7)*.2)*(i%2?.8:1);pts.push([b.x+Math.cos(a+b.rot)*r*1.2,b.z+Math.sin(a+b.rot)*r*.75])}
  return {p:[[b.x,0,b.z],[b.x+.1,0,b.z],[b.x,0,b.z+.1]],c:[0,0,0],a:0,nocull:1,f:(g,K)=>{const L=lit([b.x,0,b.z]);floorPoly(g,K,pts,rgbm([70,58,50],L),.02);
    floorPoly(g,K,pts.map(p=>[lerp(b.x,p[0],.7),lerp(b.z,p[1],.7)]),rgbm([84,70,60],L),.05);for(let k=0;k<3;k++){const a=K.P(b.x-.4+k*.12,.06,b.z-.3),c=K.P(b.x-.2+k*.12,.06,b.z+.32);if(a&&c){g.strokeStyle=rgbm([140,60,50],L);g.lineWidth=Math.max(1,K.F*.03/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.stroke()}}}}}
function blanketFallItem(bf,lit){const c=bf.c;return {p:[c,vA(c,[.1,0,0]),vA(c,[0,.1,0])],c:[0,0,0],a:0,bias:.3,f:(g,K)=>{const L=lit(c);const R=[Math.cos(bf.rot)*.6,Math.sin(bf.rot)*.25,0],F=[0,.15,.45];
  const pts=[vC(c,R,-1,F,-1),vC(c,R,1,F,-1),vC(c,R,1,F,1),vC(c,R,-1,F,1)].map(p=>K.P(...p));if(pts.some(q=>!q))return;g.fillStyle=rgbm([76,62,54],L);g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}}}
function canItem(cn,lit){const y=cn.y??.04,c=[cn.x,y,cn.z];return {p:[c,vA(c,[.05,0,0]),vA(c,[0,.05,0])],c:[0,0,0],a:0,bias:.25,f:(g,K)=>{const q=K.P(...c);if(!q)return;const s=K.F/q[2],L=lit(c);
  g.save();g.translate(q[0],q[1]);g.rotate(cn.rot||0);g.fillStyle=rgbm([170,170,176],L);g.fillRect(-s*.06,-s*.04,s*.12,s*.08);g.fillStyle=rgbm([120,40,36],L);g.fillRect(-s*.03,-s*.04,s*.06,s*.08);g.fillStyle=rgbm([200,200,206],L);g.beginPath();g.ellipse(s*.06,0,s*.012,s*.04,0,0,7);g.fill();g.restore()}}}
// la linterna: el haz en el aire
function torchDraw(g,K,tc,mode){const a=K.P(...tc.p),b=K.P(...tc.to);if(!a||!b)return;const s=K.F/a[2];g.save();g.globalCompositeOperation='lighter';const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,wb=s*.3;
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,`rgba(255,245,220,${mode==='day'?.16:.3})`);gr.addColorStop(1,'rgba(255,245,220,0)');g.fillStyle=gr;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0]+nx*wb,b[1]+ny*wb);g.lineTo(b[0]-nx*wb,b[1]-ny*wb);g.closePath();g.fill();
  glowAt(g,a[0],a[1],s*.08,[255,250,230],.9);g.restore()}
// polvo que cae (partículas) y nieve que entra por la puerta
function dustDraw(g,K,ls,ir,lit){ls.dust.forEach(d=>{for(let i=0;i<d.n;i++){const sd=d.x*31+d.z*17+i*7.3,t=d.age-hash(sd)*.5;if(t<0)continue;const w=d.w||.25;
  const x=d.x+(hash(sd*1.3)-.5)*w,z=d.z+(hash(sd*2.1)-.5)*w*.5,y=d.y-t*t*2.6-t*.3;if(y<0)continue;const q=K.P(x,y,z);if(!q)continue;const L=ir?clamp(lit([x,y,z])*1.4,0,1.5):clamp(lit([x,y,z]),.1,1.2);
  g.fillStyle=`rgba(${225*L|0},${220*L|0},${205*L|0},${clamp(.7-t*.3,0,.7)})`;g.beginPath();g.arc(q[0],q[1],Math.max(.8,K.F*.006/q[2]),0,7);g.fill()}});
  if(ls.snowIn>0){for(let i=0;i<120*ls.snowIn;i++){const sd=i*3.1,ph=(ls.u*(.8+hash(sd)*.6)+hash(sd*2))%1;const x=lerp(.25,-1.2+hash(sd*5)*2.4,ph),y=lerp(.4+hash(sd*7)*1.6,.2+hash(sd*9)*1.5,ph),z=lerp(4.25,1.0+hash(sd*11)*2,ph);
    const q=K.P(x,y,z);if(!q)continue;g.fillStyle=`rgba(240,240,244,${.75*(1-ph)})`;g.beginPath();g.arc(q[0],q[1],Math.max(.8,K.F*.008/q[2]),0,7);g.fill()}}}
// ---------- el cuadro de la CAM 2 ----------
const [RC2,rc2]=OFF(W,H);
function hallFrame(g,ls){const K=cam3(CAM2);const M=hallWorld(ls,K);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QA,M.env);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.QD,M.env);drawWorld(g,K,M.Q,M.env);dustDraw(g,K,ls,!!M.env.ir,M.lit);return {K,M}}
function cam2Shot(g,t,mo,u,o={}){const ls=hallState(mo,u);const z=o.zoom||1;const {K}=hallFrame(rc2,ls);let at=o.at||[-.4,1.3,3.0];
  if(at==='keys')at=[-.74,1.48,4.25];else if(at==='lock')at=[.55,1.3,4.25];else if(at==='hatch')at=[-1.42,2.6,3.15];else if(at==='stairs')at=[-1.3,1.2,2.6];else if(at==='dsp')at=[-1.0,.8,3.1];else if(at==='door')at=[.25,1.0,4.2];
  let zz=z;if(window.DBGZ){const d=typeof DBGZ==="function"?DBGZ(t):DBGZ;at=d.at;zz=d.z}const src=digiZoom(RC2,K,at,zz);const ir=ls.mode==='ir';
  cctv(g,src,t,{soft:.6,con:ir?1.3:1.14,br:ir?1.1:1.04,noise:ir?.18:.12});
  SHOT={kind:'cctv',cam:2,place:'ENTRADA',date:DAYS[mo].date,sec:o.clock??ls.clock,zoom:z,ir,lapse:o.lapse||null};return ls}
