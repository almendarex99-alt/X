// ================== LA GARITA (cámara 2) ==================
// Cuartito del vigilante a la entrada del museo. Al fondo, la mesa contra la pared: el monitor de tubo con la CAM 1 en directo, el vídeo
// que graba (con su piloto rojo), el flexo, el libro de registro y el termo. El reloj de pared y el calendario de noviembre de 1997.
// La puerta, en la pared izquierda. La cámara 2 está arriba, en la esquina de delante a la derecha: ve al vigilante de espaldas y el monitor.
const GX0=-1.3,GX1=1.3,GZ0=0,GZ1=2.4,GH=2.5;
const CAM2B={x:1.12,y:2.28,z:.14};
const CAM2=aimCam(CAM2B,[-.25,.95,1.85],1000);
const DK2={x0:-1.2,x1:.62,z0:1.8,z1:2.38,h:.75};
const MON2={cx:-.12,y0:DK2.h+.02,z0:1.93,w:.42,h:.36};
const GDOOR={z0:.4,z1:1.25,h:2.02};
const GCH={x:-.4,z:1.5,yaw:.08};          // la silla del vigilante
const LAMP2=[-.86,1.12,2.06];
function garEnv(mode){const env={lights:[],amb:.05,fall:.5,tint:[1,1,1],max:1.4,mode};
  if(mode==='day'){env.lights.push({x:0,y:GH-.05,z:1.2,i:1.6,fall:.25});env.amb=.2}
  else{env.lights.push({x:LAMP2[0],y:LAMP2[1],z:LAMP2[2],i:1.5,fall:1.3,dir:vN([.35,-1,.05]),pw:1.2});env.lights.push({x:LAMP2[0],y:LAMP2[1],z:LAMP2[2],i:.35,fall:1.0});
    env.lights.push({x:MON2.cx,y:MON2.y0+.2,z:MON2.z0-.3,i:.32,fall:1.2});env.amb=.03}
  return env}
function garWallAlb(key,w,seed){return wallAlbedo(key,w,GH,(x,pw,ph)=>{x.fillStyle='rgb(198,200,186)';x.fillRect(0,0,pw,ph);for(let i=0;i<1200;i++){x.fillStyle=`rgba(70,66,56,${.03+.05*hash(seed+i*1.7)})`;x.fillRect(hash(seed+i*4.1)*pw,hash(seed+i*6.7)*ph,1.5,1.5)}
  for(let i=0;i<50;i++){const px=hash(seed+i*3.7)*pw,py=hash(seed+i*5.1)*ph,r=20+hash(seed+i*2.3)*60,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(110,100,80,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const zh=1.0*WPX;x.fillStyle='rgb(104,116,100)';x.fillRect(0,ph-zh,pw,zh);x.fillStyle='rgba(30,36,30,.5)';x.fillRect(0,ph-zh-2,pw,3)})}
function calTex97(day){return txc('cal97_'+day,200,275,(x,w,h)=>{x.fillStyle='#f4f1e6';x.fillRect(0,0,w,h);x.fillStyle='#7a2a24';x.fillRect(0,0,w,70);x.fillStyle='#fff';x.font='bold 24px Inter';x.textAlign='center';x.fillText('NOVIEMBRE',w/2,32);x.font='bold 22px Inter';x.fillText('1997',w/2,60);
  x.font='15px Inter';for(let r=0;r<6;r++)for(let c=0;c<7;c++){const n=r*7+c-4;if(n>=1&&n<=30){x.fillStyle=c===6?'#c01818':'#333';x.fillText(String(n),20+c*27,98+r*28);if(n<day){x.strokeStyle='rgba(30,30,120,.7)';x.lineWidth=2;x.beginPath();x.moveTo(10+c*27,88+r*28);x.lineTo(30+c*27,102+r*28);x.stroke()}}}})}
function clockFace2(x,sec){x.fillStyle='#f0eee6';x.beginPath();x.arc(100,100,96,0,7);x.fill();x.strokeStyle='#202020';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?3:7;x.beginPath();x.moveTo(100+Math.sin(a)*78,100-Math.cos(a)*78);x.lineTo(100+Math.sin(a)*90,100-Math.cos(a)*90);x.stroke()}
  const h=Math.floor(sec/3600)%12,m=Math.floor(sec/60)%60,s=sec%60;const ha=(h+m/60)/12*Math.PI*2,ma=(m+s/60)/60*Math.PI*2;x.lineCap='round';x.lineWidth=9;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ha)*48,100-Math.cos(ha)*48);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(ma)*72,100-Math.cos(ma)*72);x.stroke();
  x.strokeStyle='#b02020';x.lineWidth=2;const sa=Math.floor(s)/60*Math.PI*2;x.beginPath();x.moveTo(100,100);x.lineTo(100+Math.sin(sa)*80,100-Math.cos(sa)*80);x.stroke()}
// ---------- lo que se ve en el monitor: la CAM 1 en directo, recortada a 4:3 ----------
const [MONF,monf]=OFF(W,H),[MON43,mon43]=OFF(480,360);
function monFeed(t,mo,u){const ls=sState(mo,u);const cam=mo==='n3'?fallCam(u):CAM1;salaFrame(rc1,ls,cam);const ir=ls.mode==='ir'||ls.mode==='irf';cctv(monf,RC1,t,{soft:1.6,con:ir?1.3:1.14,br:ir?1.12:1.05,noise:.2,vig:.3});
  const K=cam3(CAM1),q=K.P(.3,.85,3.1)||[W/2,H/2];const cy=clamp(q[1]-405,0,H-810);mon43.drawImage(MONF,0,cy,W,810,0,0,480,360);
  mon43.fillStyle='rgba(255,255,255,.9)';mon43.font='bold 22px monospace';mon43.textAlign='left';mon43.fillText('CAM 1',16,30);mon43.textAlign='right';mon43.fillText(hmsStr(ls.clock),464,30);mon43.textAlign='left';return ls}
// ---------- el vigilante ----------
function garSeat(o={}){const c=GCH,fr=skFrame(c.yaw);const p={x:c.x,z:c.z+.05,yaw:c.yaw,py:.6,pitch:o.pitch??-.04,hunch:o.hunch??.08,hy:o.hy||0,hp:o.hp??.1,
  feet:[[c.x-.13,.075,c.z+.45],[c.x+.13,.075,c.z+.43]],knee:[[0,.3,1],[0,.3,1]],hands:[[c.x-.2,DK2.h+.03,DK2.z0+.06],[c.x+.18,DK2.h+.03,DK2.z0+.05]]};return p}
function guardGar(mo,u){let p;const MONC=[MON2.cx,MON2.y0+.2,MON2.z0];
  if(mo==='set2'){p=garSeat({hp:.35});const k=ez(u,.8,1.3);lookAt(p,vM([-.6,DK2.h,DK2.z0+.15],MONC,k),1,GUARDC);p.hands[1]=vM([-.5,DK2.h+.03,DK2.z0+.12],[GCH.x+.18,DK2.h+.03,DK2.z0+.08],k)}
  else if(mo==='wrist'){p=garSeat();lookAt(p,vM(MONC,[-1.0,1.6,.95],ez(u,.5,1.1)),1,GUARDC);p.tw=-.25*ez(u,.5,1.1)}
  else{p=garSeat();const lean=ez(u,N3_STAND[0]+.2,N3_STAND[1]+.3);p.pitch=lerp(-.04,.22,lean);p.hunch=lerp(.08,.2,lean);lookAt(p,MONC,1,GUARDC);
    p.hands=[[GCH.x-.18,DK2.h+.03,DK2.z0+.06+.05*lean],[GCH.x+.18,DK2.h+.03,DK2.z0+.06+.06*lean]]}
  return p}
// el director entra por la puerta con las dos muñecas escayoladas (u de la línea 8)
const DW_IN=mkPath([[GX0-.4,.85],[GX0+.35,.85],[-.75,.95]]);
function directorGar(u){const k=ez(u,0,1.3),G=gait(DW_IN,DW_IN.L*k,DIRC,{step:.6});const p=walkP(G);p.yaw=lerpAng(G.yaw,Math.atan2(GCH.x-(-.75),GCH.z-.95),ez(u,1.1,1.6));
  const J0=skJoints(p,DIRC),F=J0.fr.F,R=J0.fr.R;p.hands=[vC(J0.chest,F,.2,R,.06,[0,1,0],-.06),vC(J0.chest,F,.22,R,-.05,[0,1,0],-.12)];p.elb=[vC([0,0,0],R,-.5,[0,1,0],-1,F,-.2),vC([0,0,0],R,.5,[0,1,0],-1,F,-.2)];
  p.hdir=[vN(vC([0,0,0],R,.6,F,1)),vN(vC([0,0,0],R,-.6,F,1))];lookAt(p,[GCH.x,1.15,GCH.z],ez(u,1.2,1.7),DIRC);return p}
// ---------- el mundo de la garita ----------
function garWorld(mo,u,K,o={}){const mode=DAYS[mo].mode,env=garEnv(mode),lit=p=>clamp(lightAt(env,p[0],p[1],p[2])*1.1,.02,1.3);const QB=[],Q=[];const LB=(key,alb,P)=>bakedWall(key,alb,P,env);
  const day=parseInt(DAYS[mo].date),clk=DAYS[mo].s0+u;
  // suelo de terrazo, paredes y techo
  for(let x=GX0;x<GX1-1e-6;x+=.4)for(let z=GZ0;z<GZ1-1e-6;z+=.4){const x2=Math.min(GX1,x+.4),z2=Math.min(GZ1,z+.4);quadW(QB,[[x,0,z2],[x2,0,z2],[x2,0,z],[x,0,z]],[150,142,128].map(v=>v*(.95+.08*hash(x*5+z*11))),{f:tileF(1,1,'rgba(0,0,0,.2)')})}
  quadW(QB,[[GX0,GH,GZ1],[GX1,GH,GZ1],[GX1,GH,GZ0],[GX0,GH,GZ0]],[196,196,190]);
  const wall=(key,alb,P,c4)=>{const b=LB(key,alb,P);QB.push({p:[c4[0],c4[1],c4[3],c4[2]],c:[0,0,0],a:0,bias:-.2,nocull:1,f:(g,K)=>texQuad(g,K,c4,b.width,b.height,x=>x.drawImage(b,0,0),false)})};
  wall('gback',garWallAlb('gback',GX1-GX0,11),(i,j)=>[GX0+i/WPX,GH-j/WPX,GZ1],[[GX0,GH,GZ1],[GX1,GH,GZ1],[GX0,0,GZ1],[GX1,0,GZ1]]);
  wall('gleft',garWallAlb('gleft',GZ1-GZ0,13),(i,j)=>[GX0,GH-j/WPX,GZ0+i/WPX],[[GX0,GH,GZ0],[GX0,GH,GZ1],[GX0,0,GZ0],[GX0,0,GZ1]]);
  wall('gright',garWallAlb('gright',GZ1-GZ0,17),(i,j)=>[GX1,GH-j/WPX,GZ1-i/WPX],[[GX1,GH,GZ1],[GX1,GH,GZ0],[GX1,0,GZ1],[GX1,0,GZ0]]);
  // la puerta (pared izquierda): abierta cuando entra el director
  {const open=mo==='wrist'?ez(u,-.5,.2)*(1-ez(u,3.6,4.4)):0,a=open*1.3,hz=GDOOR.z0,len=GDOOR.z1-GDOOR.z0;const fz=hz+Math.cos(a)*len,fx=GX0+Math.sin(a)*len;
    quadW(QB,[[GX0+.002,GDOOR.h,GDOOR.z1],[GX0+.002,GDOOR.h,GDOOR.z0],[GX0+.002,0,GDOOR.z0],[GX0+.002,0,GDOOR.z1]],open>0?[30,30,28]:[60,48,36],{bias:.05});
    if(open>0)quadW(QB,[[GX0-.6,0,GDOOR.z1],[GX0-.6,0,GDOOR.z0],[GX0-.6,GDOOR.h,GDOOR.z0],[GX0-.6,GDOOR.h,GDOOR.z1]],[150,146,136],{bias:-1});
    quadW(Q,[[GX0+.01,GDOOR.h,hz],[fx+.01,GDOOR.h,fz],[fx+.01,0,fz],[GX0+.01,0,hz]],[126,100,74],{bias:.05,nocull:1});
    lineItem(Q,[[fx+.05,1.02,lerp(hz,fz,.92)],[fx+.06,1.02,lerp(hz,fz,.86)]],[200,190,150],.02,{bias:.08})}
  // reloj (la misma hora que el grabador), calendario, cuadro de llaves
  QB.push({p:[[.2,2.1,GZ1-.01],[.5,2.1,GZ1-.01],[.5,1.8,GZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.22,2.12,GZ1-.01],[.48,2.12,GZ1-.01],[.22,1.86,GZ1-.01],[.48,1.86,GZ1-.01]],200,200,x=>clockFace2(x,clk),{L:clamp(it.L*1.1+.05,0,1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[.82,1.6,GZ1-.01],[1.14,1.6,GZ1-.01],[1.14,1.16,GZ1-.01]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[.82,1.6,GZ1-.01],[1.14,1.6,GZ1-.01],[.82,1.16,GZ1-.01],[1.14,1.16,GZ1-.01]],200,275,x=>x.drawImage(calTex97(day),0,0),{L:clamp(it.L*1.05+.04,0,1.1),fk:0,fc:[0,0,0]})});
  QB.push({p:[[GX0+.01,1.75,1.55],[GX0+.01,1.75,1.95],[GX0+.01,1.4,1.95]],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>texQuad(g,K,[[GX0+.01,1.75,1.55],[GX0+.01,1.75,1.95],[GX0+.01,1.4,1.55],[GX0+.01,1.4,1.95]],160,140,x=>{x.fillStyle='#7a5a3c';x.fillRect(0,0,160,140);
    for(let r=0;r<3;r++)for(let c=0;c<5;c++){x.fillStyle='#d8c890';x.beginPath();x.arc(20+c*30,24+r*42,3,0,7);x.fill();if(hash(r*5+c)>.3){x.fillStyle='#b8b0a0';x.fillRect(17+c*30,28+r*42,6,16);x.fillStyle='#c04030';x.fillRect(16+c*30,42+r*42,8,6)}}},{L:clamp(it.L,0,1.1),fk:0,fc:[0,0,0]})});
  // la mesa
  const wood=[140,104,72];cube(Q,S0,DK2.x0,DK2.x1,DK2.h-.035,DK2.h,DK2.z0,DK2.z1,wood);cube(Q,S0,DK2.x0+.02,-.7,0,DK2.h-.035,DK2.z0+.02,DK2.z1-.02,wood.map(v=>v*.9));cube(Q,S0,DK2.x1-.04,DK2.x1,0,DK2.h-.035,DK2.z0+.02,DK2.z1-.02,wood.map(v=>v*.88));
  cube(Q,S0,-.7,DK2.x1-.04,.15,DK2.h-.035,DK2.z1-.05,DK2.z1-.03,wood.map(v=>v*.7),{bias:-.12});
  // el monitor de tubo con la CAM 1
  {const M=MON2,mx0=M.cx-M.w/2,mx1=M.cx+M.w/2,my1=M.y0+M.h;cube(Q,S0,mx0,mx1,M.y0,my1,M.z0,M.z0+.12,[190,186,172]);cube(Q,S0,mx0+.07,mx1-.07,M.y0+.04,my1-.05,M.z0+.12,M.z0+.4,[176,172,158]);
    const on=!o.noMon;if(on)monFeed(o.t||0,o.monMo,o.monU??u);
    Q.push({p:[[mx0+.03,my1-.03,M.z0-.003],[mx1-.03,my1-.03,M.z0-.003],[mx1-.03,M.y0+.06,M.z0-.003],[mx0+.03,M.y0+.06,M.z0-.003]],c:[0,0,0],a:0,bias:.06,f:(g,K,it)=>{
      const P4=[[mx0+.035,my1-.035,M.z0-.004],[mx1-.035,my1-.035,M.z0-.004],[mx0+.035,M.y0+.065,M.z0-.004],[mx1-.035,M.y0+.065,M.z0-.004]];
      texQuad(g,K,P4,480,360,x=>{x.fillStyle='#0b0d0c';x.fillRect(0,0,480,360);if(on)x.drawImage(MON43,0,0);const gl=x.createLinearGradient(0,0,480,360);gl.addColorStop(0,'rgba(255,255,255,.08)');gl.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,480,360)},{L:1,fk:0,fc:[0,0,0]});
      const c=K.P(M.cx,M.y0+.2,M.z0-.01);if(c&&on)glowAt(g,c[0],c[1],K.F*.35/c[2],[210,230,220],.2)}});
    Q.push({p:[[mx1-.05,M.y0+.03,M.z0-.01],[mx1-.04,M.y0+.03,M.z0-.01],[mx1-.05,M.y0+.04,M.z0-.01]],c:[0,0,0],a:0,bias:.08,f:(g,K)=>{const p=K.P(mx1-.05,M.y0+.035,M.z0-.012);if(p)glowAt(g,p[0],p[1],K.F*.03/p[2],[90,255,120],.9)}})}
  // el vídeo que graba (piloto rojo y contador)
  cube(Q,S0,.16,.56,DK2.h,DK2.h+.09,1.95,2.3,[44,44,46],{front:(g,K,it)=>{texQuad(g,K,[[.18,DK2.h+.08,1.949],[.54,DK2.h+.08,1.949],[.18,DK2.h+.01,1.949],[.54,DK2.h+.01,1.949]],380,70,x=>{x.fillStyle='#262628';x.fillRect(0,0,380,70);x.fillStyle='#0a1a10';x.fillRect(200,16,150,38);x.fillStyle='#5dff8a';x.font='bold 30px monospace';x.fillText(hmsStr(clk).slice(0,5),210,46);x.fillStyle='#3a3a3c';x.fillRect(20,28,150,10);if(Math.floor(clk*1.6)%2===0){x.fillStyle='#ff3030';x.beginPath();x.arc(185,35,5,0,7);x.fill()}},{L:1,fk:0,fc:[0,0,0]})}});
  // el flexo
  {const b=[LAMP2[0]-.05,DK2.h,LAMP2[2]+.12];cylItem(Q,b[0],b[2],DK2.h,DK2.h+.02,.07,.07,[40,40,42],{lit});const el=[b[0]+.02,DK2.h+.3,b[2]-.02];lineItem(Q,[[b[0],DK2.h+.02,b[2]],el,[LAMP2[0],LAMP2[1]+.05,LAMP2[2]]],[46,46,48],.014,{bias:.03});
    const on=mode!=='day';cylItem(Q,LAMP2[0],LAMP2[2],LAMP2[1]-.04,LAMP2[1]+.06,.08,.03,[60,90,70],{lit,top:false,bias:.05,post:(g,K)=>{if(on){const q=K.P(LAMP2[0],LAMP2[1]-.05,LAMP2[2]);if(q)glowAt(g,q[0],q[1],K.F*.25/q[2],[255,236,200],.5)}}})}
  // el libro de registro, el bolígrafo y el termo
  quadW(Q,[[-.74,DK2.h+.004,1.86],[-.42,DK2.h+.004,1.86],[-.42,DK2.h+.004,2.1],[-.74,DK2.h+.004,2.1]],[226,222,206],{bias:.03,f:(g,K,it)=>{g.strokeStyle='rgba(40,40,80,.45)';g.lineWidth=1;for(let i=1;i<9;i++){const a=K.P(-.72,DK2.h+.005,1.86+i*.026),b=K.P(-.44,DK2.h+.005,1.86+i*.026);if(a&&b){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}}});
  cylItem(Q,.42,2.25,DK2.h+.09,DK2.h+.38,.045,.045,[150,40,36],{lit,bias:.02});
  // la silla de oficina
  {const cs=GCH,cr=[Math.cos(cs.yaw),0,-Math.sin(cs.yaw)],cf=[Math.sin(cs.yaw),0,Math.cos(cs.yaw)],CP=(r,y,f)=>[cs.x+cr[0]*r+cf[0]*f,y,cs.z+cr[2]*r+cf[2]*f];
    for(let i=0;i<5;i++){const a=i/5*Math.PI*2+cs.yaw,e=[cs.x+Math.sin(a)*.3,.06,cs.z+Math.cos(a)*.3];lineItem(Q,[[cs.x,.08,cs.z],e],[34,34,36],.03);obox(Q,e[0],e[2],a,.05,.03,0,.05,[20,20,22])}
    lineItem(Q,[[cs.x,.08,cs.z],[cs.x,.42,cs.z]],[60,60,64],.04);obox(Q,cs.x,cs.z,cs.yaw,.46,.46,.42,.49,[52,58,70]);
    const bk=[CP(-.21,.55,-.24),CP(.21,.55,-.24),CP(.21,.98,-.27),CP(-.21,.98,-.27)];quadW(Q,bk,[48,54,66],{bias:-.05});quadW(Q,[bk[1],bk[0],bk[3],bk[2]],[40,46,56],{bias:-.05})}
  // las personas
  const ir=false;{const J=skJoints(guardGar(mo,u),GUARDC);Q.push(figItem(J,GUARDC,{lit,hl:[0,-.3],eyes:0,bias:.02}))}
  if(mo==='wrist'&&u>.05){const J=skJoints(directorGar(u),DIRC);Q.push(figItem(J,DIRC,{lit,hl:[0,-.3],eyes:0,bias:.1}));castsItem(Q,J,lit)}
  return {QB,Q,env}}
const [RC2,rc2]=OFF(W,H);
function cam2Shot(g,t,mo,u,o={}){const K=cam3(CAM2);const M=garWorld(mo,u,K,{t,monMo:o.monMo,monU:o.monU});rc2.fillStyle='#000';rc2.fillRect(0,0,W,H);drawWorld(rc2,K,M.QB,M.env);drawWorld(rc2,K,M.Q,M.env);
  let at=o.at||[-.2,1.0,1.9];if(at==='mon')at=[MON2.cx,MON2.y0+.2,MON2.z0];const z=o.zoom||1;const src=digiZoom(RC2,K,at,z);
  cctv(g,src,t,{soft:.6,con:1.16,br:DAYS[mo].mode==='day'?1.04:1.12,noise:DAYS[mo].mode==='day'?.12:.16});
  SHOT={kind:'cctv',cam:2,place:'GARITA',date:DAYS[mo].date,sec:DAYS[mo].s0+u,zoom:z,ir:false};}
