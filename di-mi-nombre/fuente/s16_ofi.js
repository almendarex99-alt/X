// ================== CAM 2: LA OFICINA ==================
// Oficina de obra (3,4 × 3,4 m, techo a 2,6). Al fondo (z = 3,4) la ventana a la nave y la mesa con la lámpara, el teléfono y el
// cargador con el walkie de Íñigo (lleva su nombre en un trozo de cinta). A la izquierda (x = -1,7) la puerta a la nave, el reloj
// y el calendario. A la derecha, el archivador. Cámara en la esquina de delante, arriba.
const OX0=-1.7,OX1=1.7,OZ1=3.4,OC=2.6;
const ODOOR={z0:1.2,z1:2.1,y1:2.05};
const OWIN={x0:-1.3,x1:.5,y0:1.0,y1:2.1};
const DESK={x0:-1.45,x1:.75,z0:2.72,z1:3.36,y:.75};
const WALKIE=[.48,DESK.y,3.12];
const CAM2B={x:1.5,y:2.35,z:.2};
const CAM2=aimCam(CAM2B,[-.45,1.0,2.6],700);
function env2(mode){const env={lights:[{x:0,y:2.5,z:1.6,i:.85,fall:.18},{x:-.9,y:1.15,z:3.05,i:.55,fall:.9}],amb:.12,fall:.2,tint:[1.0,.97,.9],max:1.45,mode};return env}
const OPX=70;
function linoAlb(){return txc('lino16',Math.round((OX1-OX0)*OPX),Math.round(OZ1*OPX),(x,w,h)=>{x.fillStyle='rgb(150,146,134)';x.fillRect(0,0,w,h);const t=.3*OPX;
  for(let i=0;i<w/t;i++)for(let j=0;j<h/t;j++){const c=136+hash(i*7.1+j*3.3)*24;x.fillStyle=`rgb(${c|0},${(c*.97)|0},${(c*.9)|0})`;x.fillRect(i*t+1,j*t+1,t-2,t-2)}
  for(let i=0;i<300;i++){x.fillStyle=`rgba(60,50,40,${.05+hash(i)*.08})`;x.fillRect(hash(i*3.1)*w,hash(i*7.7)*h,2,2)}
  const gr=x.createRadialGradient(w*.35,h*.25,10,w*.35,h*.25,w*.5);gr.addColorStop(0,'rgba(40,30,20,.16)');gr.addColorStop(1,'rgba(40,30,20,0)');x.fillStyle=gr;x.fillRect(0,0,w,h)})}
function oWallAlb(key,w,h,fn){return wallAlbedo(key,w,h,(x,pw,ph)=>{x.fillStyle='rgb(206,200,180)';x.fillRect(0,0,pw,ph);for(let i=0;i<1600;i++){x.fillStyle=`rgba(80,70,50,${.03+hash(i*1.7+w)*.05})`;x.fillRect(hash(i*4.1+w)*pw,hash(i*6.7)*ph,2,2)}
  x.fillStyle='rgb(120,110,96)';x.fillRect(0,ph-.1*WPX,pw,.1*WPX);if(fn)fn(x,pw,ph)})}
// la vista de la nave por la ventana (oscura, con la cizalla bajo un tubo)
function winView(x,w,h,ls){x.fillStyle='rgb(14,16,16)';x.fillRect(0,0,w,h);const gr=x.createRadialGradient(w*.62,h*.18,4,w*.62,h*.3,w*.6);gr.addColorStop(0,'rgba(200,220,210,.5)');gr.addColorStop(1,'rgba(30,36,34,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  x.fillStyle='rgb(230,240,236)';x.fillRect(w*.5,h*.06,w*.24,4);x.fillStyle='rgb(40,56,64)';x.fillRect(w*.42,h*.42,w*.4,h*.3);x.fillStyle='rgb(30,42,48)';x.fillRect(w*.38,h*.3,w*.06,h*.46);x.fillRect(w*.8,h*.3,w*.06,h*.46);
  x.fillStyle='rgb(150,120,30)';x.fillRect(w*.42,h*.42,w*.4,5);x.fillStyle='rgb(36,38,36)';x.fillRect(0,h*.72,w,h*.28);
  if(ls.silh>0){const sx=w*lerp(.15,.42,ls.silh);x.fillStyle='rgb(8,8,8)';x.beginPath();x.ellipse(sx,h*.5,7,9,0,0,7);x.fill();x.fillRect(sx-8,h*.54,16,h*.2)}
  // reflejo del cristal
  x.fillStyle='rgba(255,250,230,.06)';x.beginPath();x.moveTo(w*.1,0);x.lineTo(w*.3,0);x.lineTo(w*.05,h);x.lineTo(0,h);x.closePath();x.fill()}
function walkieLevel(mo,u){const W1=[[.45,.9,.7]];if(mo==='walkie'){W1.push([4.25,5.03,1],[5.75,6.49,1])}if(mo==='go')W1.push([2.7,3.4,1]);let lv=0,on=0;
  W1.forEach(([a,b,k])=>{if(u>a&&u<b){on=1;lv=Math.max(lv,k*(.45+.55*Math.abs(Math.sin(u*31))*Math.abs(Math.sin(u*7.3))))}});return {lv,on}}
function ofiState(mo,u){const D=DAYS[mo];const ls={mo,u,clock:D.s0+u,mode:'office',people:[],door:0,silh:0};const w=walkieLevel(mo,u);ls.rx=w.on;ls.lv=w.lv;
  let P;const yaw=Math.atan2(WALKIE[0]-(-.1),WALKIE[2]-2.15);
  if(mo==='walkie'){if(u<1.2){ls.door=ez(u,.9,1.2)*1.2;P=null}else if(u<2.6){ls.door=1.2;const path=mkPath([[-2.1,1.65],[-1.3,1.7],[-.1,2.15]]);P=walkP16(gait(path,path.L*ez(u,1.2,2.6),AIT,{step:.55}),AIT)}
    else{ls.door=1.2-ez(u,3.0,3.6)*.3;P=Object.assign(standP(-.1,2.15,yaw,{stance:.12}),{pitch:.1});const lean=ez(u,4.3,4.9);P.pitch=.1+.25*lean;P.z+=.08*lean;lookAtP(P,WALKIE,AIT,1)}}
  else{ls.door=.9;if(u<2.25){P=Object.assign(standP(-.1,2.15,yaw,{stance:.12}),{pitch:.3,z:2.23});lookAtP(P,WALKIE,AIT,1)}
    else{const path=mkPath([[-.1,2.2],[-1.3,1.7],[-2.2,1.65]]);P=walkP16(gait(path,path.L*ez(u,2.3,3.55),AIT,{step:.55}),AIT);ls.door=.9+ez(u,2.4,2.9)*.3}
    ls.silh=0}
  if(P)ls.people.push({P,cfg:AIT});return ls}
function ofiWorld(ls,K){const env=env2(ls.mode),lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.03,1.4);const QB=[],Q=[];
  const fA=linoAlb(),fl=bakedWall('lino16',fA,(i,j)=>[OX0+i/OPX,0,OZ1-j/OPX],env);
  QB.push({p:[[OX0,0,OZ1],[OX1,0,OZ1],[OX1,0,0],[OX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[OX0,0,OZ1],[OX1,0,OZ1],[OX0,0,0],[OX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('ob16',oWallAlb('ob16',OX1-OX0,OC,(x,pw,ph)=>{const X=v=>(v-OX0)*WPX,Y=y=>(OC-y)*WPX;x.fillStyle='rgb(150,140,120)';x.fillRect(X(OWIN.x0)-8,Y(OWIN.y1)-8,X(OWIN.x1)-X(OWIN.x0)+16,Y(OWIN.y0)-Y(OWIN.y1)+16);
      // un cartel de seguridad y una lista de turnos
      x.fillStyle='rgb(230,200,40)';x.fillRect(X(.8),Y(2.0),.38*WPX,.5*WPX);x.fillStyle='rgb(30,30,30)';x.font='700 14px Inter';x.textAlign='center';x.fillText('USO OBLIGATORIO',X(.99),Y(1.86));x.fillText('DE PROTECCIONES',X(.99),Y(1.8));
      x.fillStyle='rgb(236,232,220)';x.fillRect(X(-1.6)+0,Y(2.15),.24*WPX,.34*WPX);for(let i=0;i<6;i++){x.fillStyle='rgba(40,40,60,.6)';x.fillRect(X(-1.58),Y(2.1)+i*6,.2*WPX,2)}}),(i,j)=>[OX0+i/WPX,OC-j/WPX,OZ1],[[OX0,OC,OZ1],[OX1,OC,OZ1],[OX0,0,OZ1],[OX1,0,OZ1]]);
  wall('ol16',oWallAlb('ol16',OZ1,OC,(x,pw,ph)=>{const Z=z=>z*WPX,Y=y=>(OC-y)*WPX;x.fillStyle='rgb(10,10,10)';x.fillRect(Z(ODOOR.z0),Y(ODOOR.y1),Z(ODOOR.z1)-Z(ODOOR.z0),Y(0)-Y(ODOOR.y1));
      // el calendario de abril de 1996 y el reloj (lo pinta el elemento)
      x.fillStyle='rgb(240,236,226)';x.fillRect(Z(2.5),Y(2.0),.4*WPX,.55*WPX);x.fillStyle='rgb(180,40,40)';x.fillRect(Z(2.5),Y(2.0),.4*WPX,.1*WPX);x.fillStyle='rgb(240,236,226)';x.font='700 13px Inter';x.textAlign='center';x.fillText('ABRIL 1996',Z(2.7),Y(1.93));
      for(let r=0;r<5;r++)for(let c=0;c<7;c++){x.fillStyle=(r===2&&c===0)?'rgba(190,30,30,.9)':'rgba(40,40,40,.6)';x.fillRect(Z(2.52)+c*6,Y(1.85)+r*8,4,5)}}),(i,j)=>[OX0,OC-j/WPX,i/WPX],[[OX0,OC,0],[OX0,OC,OZ1],[OX0,0,0],[OX0,0,OZ1]]);
  // la ventana a la nave
  Q.push({p:[[OWIN.x0,OWIN.y0,OZ1-.005],[OWIN.x1,OWIN.y0,OZ1-.005],[OWIN.x1,OWIN.y1,OZ1-.005]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{texQuad(g,K,[[OWIN.x0,OWIN.y1,OZ1-.005],[OWIN.x1,OWIN.y1,OZ1-.005],[OWIN.x0,OWIN.y0,OZ1-.005],[OWIN.x1,OWIN.y0,OZ1-.005]],360,220,x=>{winView(x,360,220,ls);x.fillStyle='rgb(90,84,74)';x.fillRect(176,0,8,220);x.fillRect(0,106,360,8)},{L:1,fk:0,fc:[0,0,0]})}});
  // la puerta (abierta hacia dentro; por el hueco, la nave a oscuras)
  const a=ls.door,dw=ODOOR.z1-ODOOR.z0;Q.push({p:[[OX0+.005,0,ODOOR.z0],[OX0+.005,0,ODOOR.z1],[OX0+.005,ODOOR.y1,ODOOR.z1]],c:[0,0,0],a:0,bias:.03,f:(g,K)=>{const L=lit([-1.4,1,1.6]);
    const fx=OX0+.005+dw*Math.sin(a),fz=ODOOR.z0+dw*Math.cos(a);const P=[[OX0+.005,ODOOR.y1,ODOOR.z0],[fx,ODOOR.y1,fz],[OX0+.005,0,ODOOR.z0],[fx,0,fz]];
    texQuad(g,K,P,120,280,x=>{x.fillStyle='rgb(150,120,86)';x.fillRect(0,0,120,280);x.strokeStyle='rgba(60,40,24,.6)';x.lineWidth=3;x.strokeRect(10,12,100,120);x.strokeRect(10,148,100,120);x.fillStyle='rgb(190,186,176)';x.fillRect(100,136,12,8)},{L:L*.95,fk:0,fc:[0,0,0]})}});
  // la mesa, la silla, el archivador
  boxQ(Q,DESK.x0,DESK.x1,DESK.y-.04,DESK.y,DESK.z0,DESK.z1,[150,118,80],{bias:.0});[[DESK.x0+.05,DESK.z0+.05],[DESK.x1-.05,DESK.z0+.05]].forEach(([x,z])=>boxQ(Q,x-.025,x+.025,0,DESK.y-.04,z-.025,z+.025,[60,60,64],{bias:-.01}));
  boxQ(Q,DESK.x0,-.6,0,DESK.y-.04,DESK.z0+.05,DESK.z1,[140,108,74],{bias:-.01});
  boxQ(Q,-.62,-.18,.44,.5,2.15,2.55,[40,40,44],{bias:.01});boxQ(Q,-.62,-.18,.5,.98,2.5,2.56,[40,40,44],{bias:.01});lineItem(Q,[[-.4,0,2.35],[-.4,.44,2.35]],[30,30,30],.03,{bias:.0});
  boxQ(Q,1.15,1.68,0,1.3,2.5,3.38,[132,138,140],{bias:0,front:(g,K)=>{const L=lit([1.4,.7,2.5]);for(let i=0;i<4;i++){const a2=K.P(1.33,1.2-i*.31,2.495),b2=K.P(1.5,1.2-i*.31,2.495);if(a2&&b2){g.strokeStyle=rgbm([60,60,60],L);g.lineWidth=Math.max(2,K.F*.015/a2[2]);g.beginPath();g.moveTo(a2[0],a2[1]);g.lineTo(b2[0],b2[1]);g.stroke()}}}});
  // en la mesa: papeles, el teléfono, la taza, la lámpara (encendida) y el walkie en su cargador
  Q.push({p:[[DESK.x0,DESK.y,DESK.z0],[DESK.x1,DESK.y,DESK.z0],[DESK.x1,DESK.y,DESK.z1]],c:[0,0,0],a:0,bias:.02,f:(g,K)=>{const L=lit([-.3,.8,3]);
    [[-1.2,2.85,.0],[-.75,2.95,.2],[-.3,2.85,-.15]].forEach(([x,z,r])=>{const pts=[[-.15,-.11],[.15,-.11],[.15,.11],[-.15,.11]].map(([a2,b2])=>[x+a2*Math.cos(r)-b2*Math.sin(r),z+a2*Math.sin(r)+b2*Math.cos(r)]);polyY(g,K,pts,rgbm([236,232,222],L),DESK.y+.003)})}});
  boxQ(Q,-.05,.18,DESK.y,DESK.y+.07,2.95,3.15,[180,30,30],{bias:.03});cylItem(Q,-.5,2.9,DESK.y,DESK.y+.1,.04,.04,[230,230,220],{lit,bias:.03});
  lineItem(Q,[[-.95,DESK.y,3.2],[-.95,DESK.y+.35,3.18],[-.85,DESK.y+.45,3.05]],[40,40,40],.015,{bias:.04});cylItem(Q,-.85,3.0,DESK.y+.36,DESK.y+.46,.03,.08,[50,70,60],{lit,bias:.05,top:false,post:(g,K)=>{const q=K.P(-.85,DESK.y+.35,3.0);if(q)glowAt(g,q[0],q[1],K.F*.25/q[2],[255,220,160],.35)}});
  boxQ(Q,WALKIE[0]-.07,WALKIE[0]+.07,DESK.y,DESK.y+.05,WALKIE[2]-.06,WALKIE[2]+.06,[30,30,32],{bias:.04});
  Q.push({p:[[WALKIE[0],DESK.y+.05,WALKIE[2]],[WALKIE[0]+.02,DESK.y+.05,WALKIE[2]],[WALKIE[0],DESK.y+.3,WALKIE[2]]],c:[0,0,0],a:0,bias:.06,f:(g,K)=>{const L=lit([WALKIE[0],.9,WALKIE[2]]);const b0=K.P(WALKIE[0],DESK.y+.05,WALKIE[2]-.02),b1=K.P(WALKIE[0],DESK.y+.25,WALKIE[2]-.02),an=K.P(WALKIE[0]+.025,DESK.y+.42,WALKIE[2]-.02);if(!b0||!b1||!an)return;const s=K.F/b0[2];
    g.strokeStyle=rgbm([24,24,26],L);g.lineWidth=s*.065;g.lineCap='round';g.beginPath();g.moveTo(b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.stroke();g.lineWidth=s*.012;g.beginPath();g.moveTo(b1[0]+s*.02,b1[1]);g.lineTo(an[0],an[1]);g.stroke();
    // la etiqueta con su nombre y el piloto (verde en espera, rojo cuando recibe)
    const lb=K.P(WALKIE[0],DESK.y+.12,WALKIE[2]-.035);if(lb){g.fillStyle=rgbm([236,230,210],L);g.fillRect(lb[0]-s*.028,lb[1]-s*.012,s*.056,s*.024);g.fillStyle='rgba(30,30,60,.9)';g.font=`700 ${Math.max(6,s*.018)|0}px Inter`;g.textAlign='center';g.fillText('ÍÑIGO',lb[0],lb[1]+s*.006)}
    const ld=K.P(WALKIE[0]-.01,DESK.y+.23,WALKIE[2]-.035);if(ld){const c=ls.rx?[255,40,30]:[60,255,90];g.fillStyle=rgba(c,1);g.beginPath();g.arc(ld[0],ld[1],Math.max(1.5,s*.006),0,7);g.fill();glowAt(g,ld[0],ld[1],s*(ls.rx?.06:.025),c,ls.rx?.9:.5)}}});
  // el reloj de pared (las 2:15)
  Q.push({p:[[OX0+.01,2.0,1.0],[OX0+.01,2.0,1.05],[OX0+.01,2.05,1.0]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>{const c=[OX0+.01,1.95,.8],q=K.P(...c);if(!q)return;const s=K.F/q[2];const L=lit(c);const P=(dy,dz)=>K.P(OX0+.01,c[1]+dy,c[2]+dz);
    const pts=[];for(let i=0;i<20;i++){const t=i/20*Math.PI*2;pts.push(P(Math.cos(t)*.14,Math.sin(t)*.14))}if(pts.some(v=>!v))return;g.fillStyle=rgbm([236,236,230],L);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle=rgbm([30,30,30],L);g.lineWidth=Math.max(1,s*.012);g.stroke();
    const sec=ls.clock,hA=((sec/3600)%12)/12*Math.PI*2,mA=((sec/60)%60)/60*Math.PI*2,sA=(sec%60)/60*Math.PI*2;[[hA,.07,.014],[mA,.11,.009],[sA,.12,.004]].forEach(([an,l,w],i)=>{const e=P(Math.cos(an)*l,-Math.sin(an)*l);if(!e)return;g.strokeStyle=i===2?'rgba(200,30,30,.9)':rgbm([20,20,20],L);g.lineWidth=Math.max(1,s*w);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(e[0],e[1]);g.stroke()})}});
  // la persona
  ls.people.forEach(pp=>{const J=skJoints(toP(pp.P),pp.cfg);Q.push(figItem16(J,pp.cfg,{lit:q=>Math.min(1.1,lit(q)),hl:[0,-.3],eyes:0,bias:.1,fingers:1,clip:null}))});
  return {QB,Q,env,lit}}
const [RC2,rc2]=OFF(W,H);
function cam2Shot(g,t,mo,u,o={}){const ls=ofiState(mo,u);let z=o.zoom||1,at=o.at||[-.3,1.1,2.8];if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  const K=cam3(zoomCam(CAM2,at,z));const M=ofiWorld(ls,K);rc2.fillStyle='#000';rc2.fillRect(0,0,W,H);drawWorld(rc2,K,M.QB,M.env);drawWorld(rc2,K,M.Q,M.env);
  cctvC(g,RC2,t,{soft:.55,con:1.1,br:1.05,noise:.12,tint:'rgb(246,240,226)'});
  SHOT={kind:'cctv',cam:2,place:'OFICINA',date:DAYS[mo].date,sec:ls.clock,zoom:z,ir:0,audio:ls.lv};return ls}
