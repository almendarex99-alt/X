// ================== CAM 2: EL SALÓN ==================
// Salón (4 × 4,4 m). Al fondo (z = 4,4) el mueble con la tele de tubo y el vídeo VHS; delante, la mesa baja y el sofá de tres plazas
// de espaldas a la cámara, que está arriba en la esquina de atrás a la izquierda. De noche solo alumbra la tele.
const LX0=-2.0,LX1=2.0,LZ1=4.4,LHH=2.5;
const TVB={x0:-.34,x1:.34,y0:.5,y1:1.0,z0:3.98,z1:4.4};
const TVS={x0:-.27,x1:.27,y0:.56,y1:.965,z:3.972};
const CAB={x0:-.62,x1:.62,z0:3.92,z1:4.4,h:.5};
const SOFA={x0:-1.08,x1:1.08,zb:1.55,zs:1.8,ze:2.42,hs:.44,hb:.92};
const CTAB={x0:-.45,x1:.45,z0:2.7,z1:3.2,h:.4};
const CAM2B={x:-1.75,y:2.25,z:.25};
const CAM2=aimCam(CAM2B,[0,.75,3.8],820);
const NAR_X=.42,HER_X=-.45,SEAT_Z=2.06;
function salonEnv(mode,tvL=1){const env={lights:[],amb:.03,fall:.3,tint:[1,1,1],max:1.4,mode};
  if(mode==='sday'){env.lights.push({x:LX0+.1,y:1.6,z:2.6,i:1.3,fall:.2});env.amb=.3}
  else{env.lights.push({x:0,y:.78,z:3.85,i:1.7*tvL,fall:.3,dir:[0,0,-1],pw:.6});env.lights.push({x:0,y:.78,z:3.5,i:.35*tvL,fall:.6});env.amb=.07}return env}
function sBackAlb(){return wallAlbedo('s17back',LX1-LX0,LHH,(x,w,h)=>{gotele(x,w,h,71,[206,200,186]);const X=v=>(v-LX0)*WPX,Y=v=>(LHH-v)*WPX;
  // un cuadro grande y una estantería con libros
  x.fillStyle='rgb(70,52,36)';x.fillRect(X(-.7),Y(2.0),X(.7)-X(-.7),Y(1.35)-Y(2.0));x.fillStyle='rgb(150,140,120)';x.fillRect(X(-.65),Y(1.95),X(.65)-X(-.65),Y(1.4)-Y(1.95));
  const gr=x.createLinearGradient(0,Y(1.95),0,Y(1.4));gr.addColorStop(0,'rgba(80,100,120,.5)');gr.addColorStop(1,'rgba(120,100,60,.5)');x.fillStyle=gr;x.fillRect(X(-.65),Y(1.95),X(.65)-X(-.65),Y(1.4)-Y(1.95));
  x.fillStyle='rgb(90,66,44)';x.fillRect(X(1.0),Y(1.9),X(1.85)-X(1.0),8);x.fillRect(X(1.0),Y(1.5),X(1.85)-X(1.0),8);for(let i=0;i<26;i++){x.fillStyle=`rgb(${60+hash(i)*120|0},${50+hash(i*2)*90|0},${40+hash(i*3)*70|0})`;const bw=8+hash(i*5)*8;x.fillRect(X(1.02)+i*(X(1.83)-X(1.02))/26,Y(1.9)-(30+hash(i*7)*14),bw,30+hash(i*7)*14)}})}
function sLeftAlb(){return wallAlbedo('s17left',LZ1,LHH,(x,w,h)=>{gotele(x,w,h,73,[206,200,186]);const X=z=>z*WPX,Y=v=>(LHH-v)*WPX;
  // la ventana con la cortina
  x.fillStyle='rgb(30,34,40)';x.fillRect(X(1.9),Y(2.1),X(3.2)-X(1.9),Y(.9)-Y(2.1));x.fillStyle='rgb(170,160,140)';for(let i=0;i<10;i++){x.fillRect(X(1.85)+i*12,Y(2.2),10,Y(.8)-Y(2.2))}for(let i=0;i<10;i++){x.fillRect(X(3.1)+i*12-60,Y(2.2),10,Y(.8)-Y(2.2))}})}
function sRightAlb(){return wallAlbedo('s17right',LZ1,LHH,(x,w,h)=>{gotele(x,w,h,79,[206,200,186]);const X=z=>(LZ1-z)*WPX,Y=v=>(LHH-v)*WPX;frameHole(x,X(1.6),X(.8),Y(2.03),Y(0))})}
function sFloorAlb(){return txc('s17floor',Math.round((LX1-LX0)*DFPX),Math.round(LZ1*DFPX),(x,w,h)=>{x.fillStyle='rgb(160,150,130)';x.fillRect(0,0,w,h);const t=.33*DFPX;
  for(let i=0;i<w/t;i++)for(let j=0;j<h/t;j++){const c=140+hash(i*7.1+j*3.3)*30;x.fillStyle=`rgb(${c|0},${(c*.95)|0},${(c*.85)|0})`;x.fillRect(i*t+1,j*t+1,t-2,t-2)}
  const X=v=>(v-LX0)*DFPX,Z=v=>(LZ1-v)*DFPX;x.fillStyle='rgb(110,80,70)';x.fillRect(X(-1.2),Z(3.5),X(1.2)-X(-1.2),Z(2.3)-Z(3.5));x.strokeStyle='rgba(220,200,160,.4)';x.lineWidth=5;x.strokeRect(X(-1.12),Z(3.42),X(1.12)-X(-1.12),Z(2.38)-Z(3.42))})}
// ---------- la imagen de la tele: la cinta del 16 (con su zoom), o la pantalla azul del vídeo ----------
function cam3s(c,w,h){const cy=Math.cos(c.yaw||0),sy=Math.sin(c.yaw||0),cp=Math.cos(c.pitch||0),sp=Math.sin(c.pitch||0),F=c.F||980;
  const tr=(x,y,z)=>{const dx=x-c.x,dy=y-c.y,dz=z-c.z;const xr=dx*cy-dz*sy,z1=dx*sy+dz*cy;return [xr,dy*cp-z1*sp,dy*sp+z1*cp]};
  const pr=v=>[w/2+F*v[0]/v[2],h/2-F*v[1]/v[2]];return {c,F,tr,pr,P:(x,y,z)=>{const v=tr(x,y,z);return v[2]>.08?[...pr(v),v[2]]:null}}}
const TVW=480,TVH=360;const [TVC,tvc]=OFF(TVW,TVH),[TVR,tvr]=OFF(TVW,TVH);
// la cinta: qué hora del 16 va por la cinta (o null si el vídeo está parado) y qué se veía (zoom)
function tapeAt(mo,clock){if(mo==='brother')return {tc:TAPE0+14+(clock-DAYS.brother.s0),play:clock-DAYS.brother.s0+30};
  if(clock<V_PLAY0)return null;if(clock>=V_STOP&&clock<V_PLAY1)return {stop:1};return {tc:tapeClock(clock),play:clock<V_STOP?clock-V_PLAY0:clock-V_PLAY1}}
function tapeView(tc){const u=tc-(T307-3);return u<2.2?{z:1.6,at:[.1,.7,2.9]}:{z:lerp(1.6,6.5,ez(u,2.2,4.2)),at:'face'}}
function tvImage(mo,clock,t){const tp=tapeAt(mo,clock);tvc.setTransform(1,0,0,1,0,0);
  if(!tp||tp.stop){tvc.fillStyle='rgb(20,40,190)';tvc.fillRect(0,0,TVW,TVH);tvc.fillStyle='rgba(240,240,255,.95)';tvc.font='34px VT';tvc.textAlign='left';tvc.fillText(tp?'STOP ■':'AV1',30,48);if(tp)tvc.fillText(hmsStr(tapeClock(clock)).slice(0,8),30,330);return}
  const v=tapeView(tp.tc),rs=roomState('eyes',tp.tc-DAYS.eyes.s0);let at=v.at;if(at==='face'){const J=skJoints(toP(lieP({hy:rs.hy??-.2,hp:rs.hp})),MAR);at=J.head}
  const base=Object.assign({},CAM1,{F:CAM1.F*TVW/W*1.25});const K=cam3s(zoomCam(base,at,v.z),TVW,TVH);roomFrame(tvr,rs,K);
  tvc.filter='grayscale(1) contrast(1.3) brightness(1.08) blur(.6px)';tvc.drawImage(TVR,0,0);tvc.filter='none';
  // el OSD grabado en la cinta
  tvc.font='22px VT';tvc.fillStyle='rgba(240,240,236,.9)';tvc.textAlign='left';tvc.fillText('CAM 1  DORMITORIO',16,30);tvc.fillText('IR',16,52);tvc.textAlign='right';tvc.fillText('16-03-1999',TVW-16,30);tvc.fillText(hmsStr(tp.tc),TVW-16,52);
  if(v.z>1.05)tvc.fillText(`ZOOM x${v.z.toFixed(1)}`,TVW-16,74);
  if(tp.play<1.6){tvc.textAlign='left';tvc.font='30px VT';tvc.fillText('PLAY ▶',20,TVH-24)}
  // la banda de tracking al arrancar y el ruido de la cinta
  const fi=Math.floor(t*25);if(tp.play<.5){const y=(1-tp.play/.5)*TVH;tvc.drawImage(TVC,0,y,TVW,40,(hash(fi)-.5)*40,y,TVW,40);tvc.fillStyle='rgba(255,255,255,.35)';tvc.fillRect(0,y,TVW,10)}
  tvc.globalAlpha=.18;tvc.drawImage(NZ11[fi%4],0,0,120,90,0,0,TVW,TVH);tvc.globalAlpha=1}
// ---------- el estado del salón ----------
// ss: {mo,u,mode,clock,people:[{P,cfg}],arm (mando hacia la tele 0..1), box (solapas 0..1), tape}
function remoteP(P,cfg,k){if(k<=0)return P;const J=skJoints(toP(P),cfg);const tg=vC(J.arms[1].sh,J.up.F,.42,J.up.U,-.08,J.up.R,.02);P.hands=[P.hands[0],vM(P.hands[1],tg,k)];P.elb=[P.elb[0],[.3,-.8,-.2]];return P}
function salonState(mo,u){const D=DAYS[mo];const ss={mo,u,mode:D.mode,clock:D.s0+u,people:[],box:0,tvL:1};
  if(mo==='after2'){ss.mode='sday';const k=ez(u,.4,2.4);ss.box=k;const P=Object.assign(standP(.05,3.52,Math.PI,{stance:.13}),{pitch:.55,hp:.35});const J0=skJoints(toP(P),NAR);
    const fl=a=>[.0+.17*Math.cos(a)*(1),CTAB.h+.25+.1*Math.sin(a),2.95];const a=lerp(1.4,.1,k);P.hands=[[ .19*Math.cos(a)+.0,CTAB.h+.27+.12*Math.sin(a),2.86],[-.19*Math.cos(a),CTAB.h+.27+.12*Math.sin(a),2.9]];
    if(u>2.5){const k2=ez(u,2.5,3.6);P.hands=[[lerp(.2,-.18,k2),CTAB.h+.27,2.95],[-.22,CTAB.h+.27,2.95]]}ss.people.push({P,cfg:NAR});ss.tape=u>2.5?ez(u,2.5,3.6):0;return ss}
  let arm=0;const pr=(a,b)=>ez(u,a,a+.25)*(1-ez(u,b,b+.35));
  if(mo==='test')arm=pr(1.85,2.55);else if(mo==='proof')arm=Math.max(pr(3.45,4.05),pr(4.55,5.15));
  const P=sitP(NAR_X,SEAT_Z,0,NAR,{py:.5,pitch:-.16,hp:mo==='realize'?-.05:.05});remoteP(P,NAR,Math.max(arm,.25));if(arm>0)P.pitch=-.16+.2*arm;
  if(mo==='realize'){P.pitch=-.16+.25*ez(u,1.8,3.2)}ss.people.push({P,cfg:NAR});ss.arm=arm;
  if(mo==='brother'){const B=sitP(HER_X,SEAT_Z,0,HER,{py:.5,pitch:-.18});const lk=ez(u,.8,1.2)*(1-ez(u,1.8,2.2));B.hy=.6*lk;const lean=ez(u,2.25,3.4);B.pitch=-.18+.55*lean;B.hp=.05-.15*lean;ss.people.push({P:B,cfg:HER})}
  const tp=tapeAt(mo,ss.clock);ss.tvL=!tp||tp.stop?1.25:.85+.15*Math.sin(u*9)*Math.sin(u*2.3);return ss}
// ---------- el mundo ----------
function salonWorld(ss,K,t){const env=salonEnv(ss.mode,ss.tvL),lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.02,1.4);const QB=[],Q=[];
  const fA=sFloorAlb(),fl=bakedWall('s17floor',fA,(i,j)=>[LX0+i/DFPX,0,LZ1-j/DFPX],env);
  QB.push({p:[[LX0,0,LZ1],[LX1,0,LZ1],[LX1,0,0],[LX0,0,0]],c:[0,0,0],a:0,bias:-5,nocull:1,f:(g,K)=>texQuad(g,K,[[LX0,0,LZ1],[LX1,0,LZ1],[LX0,0,0],[LX1,0,0]],fA.width,fA.height,x=>x.drawImage(fl,0,0),false)});
  const wall=(key,alb,P,c4,bias=-.2)=>{const b=bakedWall(key,alb,P,env);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('s17back',sBackAlb(),(i,j)=>[LX0+i/WPX,LHH-j/WPX,LZ1],[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX0,0,LZ1],[LX1,0,LZ1]]);
  wall('s17left',sLeftAlb(),(i,j)=>[LX0,LHH-j/WPX,i/WPX],[[LX0,LHH,0],[LX0,LHH,LZ1],[LX0,0,0],[LX0,0,LZ1]]);
  wall('s17right',sRightAlb(),(i,j)=>[LX1,LHH-j/WPX,LZ1-i/WPX],[[LX1,LHH,LZ1],[LX1,LHH,0],[LX1,0,LZ1],[LX1,0,0]]);
  wall('d17ceil',dCeilAlb(),(i,j)=>[LX0+i/WPX,LHH,LZ1-j/WPX],[[LX0,LHH,LZ1],[LX1,LHH,LZ1],[LX0,LHH,0],[LX1,LHH,0]],-4);
  // el mueble, la tele y el vídeo
  boxQ(Q,CAB.x0,CAB.x1,0,CAB.h,CAB.z0,CAB.z1,[96,72,50],{bias:0,front:(g,K,it)=>{}});
  boxQ(Q,TVB.x0,TVB.x1,TVB.y0,TVB.y1,TVB.z0,TVB.z1,[38,38,40],{bias:.02});
  Q.push({p:[[TVS.x0,TVS.y0,TVS.z],[TVS.x1,TVS.y0,TVS.z],[TVS.x1,TVS.y1,TVS.z]],c:[0,0,0],a:0,bias:.5,nocull:1,f:(g,K)=>{if(ss.mode==='sday'){polyFill(g,K,[[TVS.x0,TVS.y1,TVS.z],[TVS.x1,TVS.y1,TVS.z],[TVS.x1,TVS.y0,TVS.z],[TVS.x0,TVS.y0,TVS.z]],rgbm([50,54,56],lit([0,.8,3.9])));return}
    texQuad(g,K,[[TVS.x0,TVS.y1,TVS.z],[TVS.x1,TVS.y1,TVS.z],[TVS.x0,TVS.y0,TVS.z],[TVS.x1,TVS.y0,TVS.z]],TVW,TVH,x=>{x.drawImage(TVC,0,0);const vg=x.createRadialGradient(TVW/2,TVH/2,TVH*.3,TVW/2,TVH/2,TVH*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=vg;x.fillRect(0,0,TVW,TVH);
      x.fillStyle='rgba(255,255,255,.07)';x.beginPath();x.ellipse(TVW*.3,TVH*.25,TVW*.35,TVH*.18,-.3,0,7);x.fill()},false);
    const c=K.P(0,.76,TVS.z);if(c)glowAt(g,c[0],c[1],K.F*.5/c[2],[200,210,255],.18)}});
  {const y0=.3,y1=.39,z=CAB.z0-.002;Q.push({p:[[-.24,y0,z],[.24,y0,z],[.24,y1,z]],c:[0,0,0],a:0,bias:.04,nocull:1,f:(g,K)=>texQuad(g,K,[[-.24,y1,z],[.24,y1,z],[-.24,y0,z],[.24,y0,z]],240,45,x=>{x.fillStyle='#1a1a1c';x.fillRect(0,0,240,45);x.fillStyle='#050505';x.fillRect(20,12,110,16);x.fillStyle='rgba(120,255,160,.95)';x.font='22px VT';x.textAlign='left';x.fillText(hmsStr(ss.clock).slice(0,5),160,30);
      const tp=ss.mode==='sday'?null:tapeAt(ss.mo,ss.clock);if(tp&&!tp.stop){x.fillStyle='rgba(120,255,160,.95)';x.fillText('▶',140,30)}},{L:lit([0,.35,3.9])*1.1,fk:0,fc:[0,0,0]})})}
  // la mesa baja, el sofá
  boxQ(Q,CTAB.x0,CTAB.x1,CTAB.h-.04,CTAB.h,CTAB.z0,CTAB.z1,[110,82,56],{bias:0});[[CTAB.x0+.04,CTAB.z0+.04],[CTAB.x1-.04,CTAB.z0+.04],[CTAB.x0+.04,CTAB.z1-.04],[CTAB.x1-.04,CTAB.z1-.04]].forEach(([x,z])=>boxQ(Q,x-.02,x+.02,0,CTAB.h-.04,z-.02,z+.02,[80,60,40],{bias:-.01}));
  const sc=[96,86,78];boxQ(Q,SOFA.x0,SOFA.x1,.1,SOFA.hs,SOFA.zs,SOFA.ze,sc,{bias:-.02});boxQ(Q,SOFA.x0,SOFA.x1,.1,SOFA.hb,SOFA.zb,SOFA.zs,sc.map(v=>v*.92),{bias:.3});
  boxQ(Q,SOFA.x0-.16,SOFA.x0,.1,.64,SOFA.zb,SOFA.ze,sc,{bias:.05});boxQ(Q,SOFA.x1,SOFA.x1+.16,.1,.64,SOFA.zb,SOFA.ze,sc,{bias:.05});
  // la caja de las cintas (de día): solapas que se cierran y la cinta de embalar
  if(ss.mode==='sday'){const bx=[-.2,.2],bz=[2.8,3.12],by=[CTAB.h,CTAB.h+.24];boxQ(Q,bx[0],bx[1],by[0],by[1],bz[0],bz[1],[170,140,100],{bias:.1});
    Q.push({p:[[bx[0],by[1],bz[0]],[bx[1],by[1],bz[0]],[bx[1],by[1],bz[1]]],c:[0,0,0],a:0,bias:.16,f:(g,K)=>{const L=lit([0,.7,2.95]),k=ss.box;
      if(k<.9){[[-.15,2.85],[-.02,2.86],[.11,2.84]].forEach(([x,z])=>polyFill(g,K,[[x,by[1]-.01,z],[x+.11,by[1]-.01,z],[x+.11,by[1]-.01,z+.2],[x,by[1]-.01,z+.2]],rgbm([24,24,26],L)))}
      const a=lerp(1.45,0,k),fl=(x0,x1,z0,z1,dir)=>{const h=(z1-z0)/2,hz=dir>0?z0:z1;polyFill(g,K,[[x0,by[1],hz],[x1,by[1],hz],[x1,by[1]+h*Math.sin(a),hz+dir*h*Math.cos(a)],[x0,by[1]+h*Math.sin(a),hz+dir*h*Math.cos(a)]],rgbm([186,156,112],L*(.8+.2*Math.cos(a))))};
      fl(bx[0],bx[1],bz[0],bz[1],1);fl(bx[0],bx[1],bz[0],bz[1],-1);if(ss.tape>0)polyFill(g,K,[[-.03,by[1]+.002,bz[0]],[.03,by[1]+.002,bz[0]],[.03,by[1]+.002,lerp(bz[0],bz[1],ss.tape)],[-.03,by[1]+.002,lerp(bz[0],bz[1],ss.tape)]],rgbm([200,190,160],L*1.2))}})}
  // la gente
  ss.people.forEach(pp=>{const J=skJoints(toP(pp.P),pp.cfg);Q.push(figItem16(J,pp.cfg,{lit:q=>Math.min(1.1,lit(q)),hl:[0,-.3],bias:.2,fingers:1,post:(g,K,J)=>{if(pp.cfg===NAR&&ss.mode!=='sday'){const a=J.arms[1],p=K.P(...a.ht),q=K.P(...vC(a.ht,vN(vS(a.ht,a.wr)),.12));if(p&&q){g.strokeStyle='rgb(20,20,22)';g.lineWidth=Math.max(2,K.F*.035/p[2]);g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}}}}))});
  return {QB,Q,env,lit}}
const [RC2,rc2]=OFF(W,H);
function salonFrame(g,ss,K,t){if(ss.mode!=='sday')tvImage(ss.mo,ss.clock,t);const M=salonWorld(ss,K,t);g.fillStyle='#000';g.fillRect(0,0,W,H);drawWorld(g,K,M.QB,M.env);drawWorld(g,K,M.Q,M.env);return M}
function cam2Shot(g,t,mo,u,o={}){const ss=salonState(mo,u);let z=o.zoom||1,at=o.at||[0,.8,3.6];if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  const K=cam3(zoomCam(CAM2,at,z));salonFrame(rc2,ss,K,t);const day=ss.mode==='sday';
  cctv(g,RC2,t,{soft:.6,con:day?1.12:1.25,br:(day?1.04:1.1)*(o.br||1),noise:day?.13:.2,tint:'rgb(236,236,232)'});
  SHOT={kind:'cctv',cam:2,place:'SALÓN',date:DAYS[mo].date,sec:ss.clock,zoom:z,ir:0};return ss}
// ---------- la pantalla partida del grabador (las dos cámaras a la vez) ----------
const [SPA,spa]=OFF(W,H),[SPB,spb]=OFF(W,H);
function splitShot(g,t,u,oTop,oBot){cam1Shot(spa,t,'proof',u,oTop);cam2Shot(spb,t,'proof',u,oBot);const hh=H/2;
  g.fillStyle='#000';g.fillRect(0,0,W,H);g.drawImage(SPA,0,160,W,hh,0,0,W,hh);g.drawImage(SPB,0,640,W,hh,0,hh,W,hh);g.fillStyle='rgba(235,235,230,.9)';g.fillRect(0,hh-3,W,6);
  g.save();g.font='46px VT';g.fillStyle='rgba(240,240,236,.92)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.textAlign='left';g.fillText('CAM 1  DORMITORIO  IR',40,hh-30);g.fillText('CAM 2  SALÓN',40,H-60);g.restore();
  SHOT={kind:'cctv',cam:'1+2',place:'CUADRANTE',date:DAYS.proof.date,sec:clockOf('proof',u),zoom:1,ir:0}}
