// ================== LA CÁMARA DE SEGURIDAD ==================
function rbox(Q,cx,cz,th,w,d,y0,y1,c,o={}){const ca=Math.cos(th),sa=Math.sin(th);const P=(u,y,v)=>[cx+u*ca-v*sa,y,cz+u*sa+v*ca];
  const hw=w/2,hd=d/2,b=o.bias||0;const C=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  quadW(Q,C.map(([u,v])=>P(u,y1,v)),c.map(x=>x*1.08),{bias:b});
  for(let i=0;i<4;i++){const [u0,v0]=C[i],[u1,v1]=C[(i+1)%4];quadW(Q,[P(u0,y0,v0),P(u0,y1,v0),P(u1,y1,v1),P(u1,y0,v1)],c.map(x=>x*[.92,.75,.6,.75][i]),{bias:b})}}
function aimCam(base,P,F){const dx=P[0]-base.x,dy=P[1]-base.y,dz=P[2]-base.z;return Object.assign({},base,{yaw:Math.atan2(dx,dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),F})}
// zoom del grabador: la cámara se re-apunta hacia lo que se mira y cierra el campo
function zoomCam(base,P,z){if(z<=1.001)return base;const a=aimCam(base,P,base.F*z),k=clamp((z-1)/.6);return Object.assign({},base,{yaw:lerpAng(base.yaw,a.yaw,k),pitch:lerp(base.pitch,a.pitch,k),F:base.F*z})}
// ---------- lo que queda en el suelo ----------
function floorPoly(g,K,pts,col,y=.003){const s=pts.map(p=>K.P(p[0],y,p[1]));if(s.some(p=>!p))return;g.fillStyle=col;g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function ribbon(g,K,pts,wf,col){if(pts.length<2)return;const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,w=wf(i);L.push([p[0]-dz/l*w,p[1]+dx/l*w]);R.push([p[0]+dz/l*w,p[1]-dx/l*w])});floorPoly(g,K,[...L,...R.reverse()],col)}
function blob(g,K,cx,cz,r,seed,col,n=18,sx=1){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(.75+.5*hash(seed+i*1.7));pts.push([cx+Math.cos(a)*rr*sx,cz+Math.sin(a)*rr])}floorPoly(g,K,pts,col)}
function handprint(g,K,p,dir,drag,col,seed){const d=vN([dir[0],0,dir[2]]),s=[d[2],0,-d[0]],P2=(a,b)=>[p[0]+d[0]*a+s[0]*b,p[2]+d[2]*a+s[2]*b];
  if(drag>.004)ribbon(g,K,[P2(-drag-.02,0),P2(-.01,0),P2(.02,0)],i=>[.03,.042,.045][i],col.replace(/[\d.]+\)$/,m=>(parseFloat(m)*.55).toFixed(2)+')'));
  const palm=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=1+.18*(hash(seed+i*1.3)-.5);palm.push(P2(Math.cos(a)*.048*r,Math.sin(a)*.04*r))}floorPoly(g,K,palm,col);
  for(let f=0;f<4;f++){const ang=(f-1.5)*.17,len=.075-Math.abs(f-1.5)*.012,b0=P2(.035,(f-1.5)*.019),tip=[b0[0]+(d[0]*Math.cos(ang)+s[0]*Math.sin(ang))*len,b0[1]+(d[2]*Math.cos(ang)+s[2]*Math.sin(ang))*len];
    ribbon(g,K,[b0,vM([b0[0],0,b0[1]],[tip[0],0,tip[1]],.5).filter((v,i)=>i!==1),tip],i=>[.0105,.0095,.008][i],col);blob(g,K,tip[0],tip[1],.009,seed+f*2.7,col,8)}
  const th=P2(.0,.05),te=P2(.04,.085);ribbon(g,K,[th,te],()=>.011,col)}
// mancha de arrastre: muchas vetas a lo largo (lo que deja un cuerpo mojado de sangre al reptar), con huecos y bordes irregulares
function smear(g,K,pts,W0,colA,seed){const n=pts.length;if(n<2)return;const nz=(x,y)=>{const i=Math.floor(x),f=x-i,a=hash(i*7.1+y),b=hash((i+1)*7.1+y);return lerp(a,b,f*f*(3-2*f))};
  ribbon(g,K,pts,i=>W0*(.55+.35*nz(i*.35,seed)),colA(.32));
  for(let l=0;l<9;l++){const off=(l/8-.5)*2*W0*.9,lw=W0*(.05+.09*hash(seed+l*3.3));let run=[];
    const flush=()=>{if(run.length>1){const L=[];run.forEach(([p,i])=>L.push(p));ribbon(g,K,L,i=>lw*(.6+.8*nz((run[i]?run[i][1]:0)*.5,l+seed)),colA(.35+.45*hash(l+seed*.7)))}run=[]};
    for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;
      const gap=nz(i*.45,l*13+seed)<(Math.abs(off)>W0*.5?.45:.18);if(gap){flush();continue}run.push([[pts[i][0]-dz/L*off,pts[i][1]+dx/L*off],i])}flush()}}
function floorMarks(g,K,wt,ir,Lw){const dry=wt>=LT(18),C=a=>dry?`rgba(70,18,12,${a})`:`rgba(104,10,10,${a})`;
  // el rastro: el pecho arrastrándose por el suelo
  if(wt>=T_DROP&&wt<LT(16)||wt>=LT(16)){const uc=wt<T_RISE?crawlU(wt)-.43:U_END-.43,u0=U_FL-.05;if(uc>u0+.02){const pts=[];for(let u=u0;u<=uc;u+=.035){const p=CPATH.at(u);pts.push([p[0],p[2]])}
    smear(g,K,pts,.11,C,3);
    for(let i=0;i<pts.length;i+=3)blob(g,K,pts[i][0]+(hash(i)-.5)*.2,pts[i][1]+(hash(i+.5)-.5)*.2,.012+.012*hash(i*3),i,C(.75),8)}}
  // las manos: cada apoyo deja una mano con los dedos arrastrados
  if(wt>=T_DROP-.15){const uh=wt<T_RISE?crawlU(wt):U_END;[[-1.47,ZE-.62],[-.93,ZE-.62]].forEach((q,j)=>handprint(g,K,[q[0],0,q[1]],[0,0,-1],.05,C(.7),j*7));
    PLANTS.forEach((pl,i)=>{if(uh>=pl.u-.43){const drag=clamp(uh-(pl.u-.43),0,.5)*.35;handprint(g,K,pl.p,pl.dir,drag,C(.75),i*3.3)}})}
  // goteo al pie de la bandeja
  if(wt>=T_SLIDE+.3)for(let i=0;i<9;i++)blob(g,K,D14.cx+(hash(i*2.2)-.5)*.4,ZE-.04-hash(i*1.1)*.22,.01+.014*hash(i*3.9),i*5,C(.8),8);
  // pisadas descalzas, de donde se levantó a la puerta (con sangre de las manos y del pecho)
  if(wt>=T_JUMP){const P=WOUT;for(let d=.3;d<P.L-.9;d+=.62){const q=P.at(d),yw=P.yaw(d),R=[Math.cos(yw),-Math.sin(yw)],sd=(Math.round(d/.62)%2)?1:-1;const fx=q[0]+R[0]*sd*.1,fz=q[1]+R[1]*sd*.1;blob(g,K,fx,fz,.045,d*9,C(.45),10,.55)}}
  // la doctora: el charco donde cayó y el arrastre hasta el 15 (y uno de sus zuecos)
  if(wt>=T_JUMP){blob(g,K,.52,4.22,.23,3.1,C(.82),22);blob(g,K,.4,4.36,.12,8.7,C(.9),14);
    const dr=[];for(let k=0;k<=12;k++){const u=k/12;dr.push([lerp(.42,-.36,u)+.05*Math.sin(u*7),lerp(4.36,5.2,u)])}ribbon(g,K,dr,i=>.07+.03*hash(i*4.4),C(.55));
    const sh=[.92,4.02];const s=[[sh[0]-.13,sh[1]-.04],[sh[0]+.13,sh[1]-.02],[sh[0]+.12,sh[1]+.05],[sh[0]-.12,sh[1]+.04]];floorPoly(g,K,s,ir?'rgb(200,200,200)':'rgb(32,32,36)',.03);floorPoly(g,K,s.map(p=>[p[0],p[1]]),ir?'rgb(230,230,230)':'rgb(48,48,54)',.06)}}
// ---------- la linterna ----------
function flashBeam(g,K,wt){const f=flashState(wt);if(!f||!f.on)return;const a=K.P(...f.pos),b=K.P(...f.hit);if(!a||!b)return;
  g.save();g.globalCompositeOperation='lighter';const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,wb=K.F*.3/b[2];
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,`rgba(255,250,232,${.26*f.on})`);gr.addColorStop(1,`rgba(255,250,232,${.05*f.on})`);g.fillStyle=gr;g.filter='blur(8px)';
  g.beginPath();g.moveTo(a[0]+nx*3,a[1]+ny*3);g.lineTo(b[0]+nx*wb,b[1]+ny*wb);g.lineTo(b[0]-nx*wb,b[1]-ny*wb);g.lineTo(a[0]-nx*3,a[1]-ny*3);g.closePath();g.fill();g.filter='none';
  glowAt(g,b[0],b[1],wb*1.6,[255,248,230],.5*f.on);glowAt(g,a[0],a[1],K.F*.07/a[2],[255,255,240],.9*f.on);g.restore()}
function flashBody(Q,wt){const f=flashState(wt);if(!f||f.held)return;const p0=vC(f.pos,f.dir,-.19),p1=f.pos;
  Q.push({p:[p0,p1,vA(p1,[0,.01,0])],c:[0,0,0],a:0,f:(g,K,it)=>{const A=K.P(...p0),B=K.P(...p1);if(!A||!B)return;const sc=K.F/A[2];g.fillStyle=rgbm([40,40,44],clamp(it.L*1.4,.2,1));capsule(g,A,B,sc*.02,sc*.026);g.fillStyle=rgbm([90,90,96],clamp(it.L*1.4,.2,1));capsule(g,A,vM(A,B,.3),sc*.021,sc*.021)}})}
// ---------- un cuadro del depósito ----------
function figItem(J,cfg,o){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>skDraw(g,K,J,cfg,o)}}
function morgueFrame(g,wt,cam,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),K=cam3(cam),opt={mode,noFig:o.noFig,hl:mode==='ir'?[0,0]:[0,-.3]};
  const M=morgueWorld(wt,opt),env=M.env,lit=opt.lit;g.fillStyle='#000';g.fillRect(0,0,W,H);
  [M.QB,M.QI,M.QF0,M.QD,M.QK].forEach(q=>drawWorld(g,K,q,env));
  if(!o.noFig){const att=attState(wt);if(att)M.Q.push(figItem(att,ATTC,{lit,hl:opt.hl}));
    const bs=bodyState(wt);if(bs&&bs.where==='room')M.Q.push(figItem(bs.J,CORPSE,{lit,hl:opt.hl,eyes:mode==='ir'?bs.eyes:0,mouth:bs.mouth,ribs:bs.ribs||0,rbt:wt,fingers:o.fingers}));
    const doc=docState(wt);if(doc)M.Q.push(figItem(doc,DOCC,{lit,hl:opt.hl}))}
  flashBody(M.Q,wt);drawWorld(g,K,M.Q,env);flashBeam(g,K,wt);return K}
// ---------- el procesado de la imagen: cámara barata de 1997 (color lavado o infrarrojo) ----------
const [RC9,rc9]=OFF(W,H),[SM9,sm9]=OFF(540,960);
const NZ9=[0,1,2,3].map(i=>{const [c,x]=OFF(270,480),d=x.createImageData(270,480);let sd=4321+i*7919;for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
function cctv(g,src,t,mode,o={}){sm9.setTransform(1,0,0,1,0,0);sm9.filter=`blur(${o.soft??.7}px)`;sm9.drawImage(src,0,0,540,960);sm9.filter='none';
  g.save();g.imageSmoothingEnabled=true;g.filter=mode==='ir'?`grayscale(1) contrast(${o.con??1.4}) brightness(${o.br??1.15})`:`saturate(.6) contrast(1.12) brightness(${o.br??1.04})`;g.drawImage(SM9,0,0,W,H);g.filter='none';
  g.globalCompositeOperation='multiply';g.fillStyle=mode==='ir'?'rgb(224,230,236)':'rgb(212,236,224)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  const fi=Math.floor(t*25);g.globalAlpha=mode==='ir'?.2:.1;g.globalCompositeOperation='overlay';g.drawImage(NZ9[fi%4],(hash(fi)*40)|0,(hash(fi+.3)*60)|0,230,420,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='rgba(0,0,0,.13)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.6);
  const bar=((t*55)%(H+300))-150;g.fillStyle='rgba(255,255,255,.035)';g.fillRect(0,bar,W,80);
  if(hash(fi*1.7)>.93){const y=(hash(fi*3.1)*H)|0;g.drawImage(g.canvas,0,y,W,18,(hash(fi)-.5)*30,y,W,18)}
  const vg=g.createRadialGradient(W/2,H*.5,H*.18,W/2,H*.5,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${mode==='ir'?.72:.45})`);g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
// lo que muestra la pantalla: un plano de la cámara 2 en el instante wt (con zoom opcional)
// zoom digital del grabador: se recorta la imagen YA GRABADA (540×960) alrededor del punto y se amplía — el detalle se pierde de verdad
const [REC9,rec9]=OFF(540,960),[DZ9,dz9]=OFF(W,H);
function digiZoom(src,K,P,z){rec9.filter='blur(.6px)';rec9.drawImage(src,0,0,540,960);rec9.filter='none';if(z<=1.001)return src;
  const q=K.P(...P)||[W/2,H/2],cw=540/z,ch=960/z;let cx=q[0]/2-cw/2,cy=q[1]/2-ch/2;cx=clamp(cx,0,540-cw);cy=clamp(cy,0,960-ch);
  dz9.imageSmoothingEnabled=true;dz9.imageSmoothingQuality='high';dz9.drawImage(REC9,cx,cy,cw,ch,0,0,W,H);return DZ9}
function cam2Shot(g,t,wt,o={}){const mode=o.mode||(isIR(wt)?'ir':'lit'),z=o.zoom||1;
  const K=morgueFrame(rc9,wt,CAM2,{mode,fingers:o.fingers});const src=digiZoom(RC9,K,o.at||[-.5,.9,4.2],z);cctv(g,src,t,mode,{soft:.7});SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:mode==='ir',zoom:z,wt}}
// ================== RÓTULOS DEL GRABADOR ==================
let SHOT={kind:'cctv',cam:2,place:'DEPÓSITO',ir:false,zoom:1,wt:0};
function osd(g,t,date){const S=SHOT;if(!S||S.kind==='none')return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=6;g.fillStyle='rgba(240,240,236,.92)';
  if(S.kind==='cctv'){g.textAlign='left';g.fillText(`CAM ${S.cam}`,70,262);g.fillText(S.place,70,312);
    if(Math.floor(t*1.6)%2===0){g.fillStyle='rgba(235,40,30,.95)';g.beginPath();g.arc(84,345,11,0,7);g.fill()}g.fillStyle='rgba(240,240,236,.92)';g.fillText('REC',104,362);
    g.textAlign='right';g.fillText('14-11-1997',W-70,262);g.fillText(dvrStr(S.wt),W-70,312);let y=362;if(S.ir){g.fillText('IR',W-70,y);y+=50}if(S.zoom>1.05)g.fillText(`ZOOM x${S.zoom.toFixed(1)}`,W-70,y)}
  else if(S.kind==='photo'){g.textAlign='left';g.fillText(S.label||'',70,262);g.font='44px VT';g.fillStyle='rgba(240,240,236,.72)';g.fillText(S.sub||'',70,308)}
  g.restore()}
