// ================== LA PLAZA DEL PUEBLO EN FIESTAS (agosto de 1998): fachadas encaladas con balcones, el ayuntamiento, la torre de la
// iglesia con su reloj, el escenario de la orquesta con los focos de colores, guirnaldas de bombillas y banderitas, sillas de plástico ==================
function grid(Q,P,a0,a1,b0,b1,c,o={}){const st=o.s||.45,cut=(v0,v1)=>{const s=new Set([v0,v1]);const n=Math.max(1,Math.round((v1-v0)/st));for(let i=1;i<n;i++)s.add(+(v0+(v1-v0)*i/n).toFixed(4));return [...s].sort((a,b)=>a-b)};
  const A=cut(a0,a1),B=cut(b0,b1);for(let i=0;i<A.length-1;i++)for(let j=0;j<B.length-1;j++){const a=(A[i]+A[i+1])/2,b=(B[j]+B[j+1])/2;
    Q.push({p:[P(A[i],B[j]),P(A[i+1],B[j]),P(A[i+1],B[j+1]),P(A[i],B[j+1])],c:o.col?o.col(a,b,i,j):c,bias:o.bias||0,f:o.f})}}
function abox(Q,x0,x1,y0,y1,z0,z1,c,o={}){const f=(p,k)=>Q.push({p,c:c.map(v=>v*k),bias:o.bias||0,f:o.f,e:o.e});
  f([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],1.06);if(!o.nb)f([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],.6);
  f([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],o.kz??.86);f([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],o.kz??.86);
  f([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],o.kx??.74);f([[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],o.kx??.74)}
const lit3=(env,p)=>lightAt(env,p[0],p[1],p[2]);
const HX0=-.65;   // (lo usa s20_fig.js)
const projPts=(K,pts)=>{const o=[];for(const p of pts){const q=K.P(p[0],p[1],p[2]);if(!q)return null;o.push(q)}return o};
const pathPts=(g,s)=>{g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
// ---------- medidas ----------
const PX0=-7.5,PX1=7.5,PZ0=-2,PZ1=22;
const STG={x0:-5.6,x1:1.4,z0:15.4,z1:20.2,h:1.25,top:6.1};        // el escenario de la orquesta
const TWR={x0:3.3,x1:6.5,z0:21.2,h:16.8,clock:12.6};               // la torre de la iglesia (sobresale de la fachada)
const ALLEY={z0:8.4,z1:10.6};                                       // la calle que sale por la derecha
const CAMP={x:-1.55,y:1.68,z:-.6,F:1180};Object.assign(CAMP,aimCam(CAMP,[.4,1.45,12],1180));
// ---------- texturas (en caché) ----------
const PPM=60;   // píxeles por metro de las fachadas
// el suelo de la plaza: losas de piedra gris, juntas, manchas de bebida, confeti, serpentinas, vasos de plástico, chapas y colillas
const groundTex=()=>txc('gr24',1200,1920,(x,w,h)=>{x.fillStyle='rgb(150,146,138)';x.fillRect(0,0,w,h);
  const sx=w/(PX1-PX0),sz=h/(PZ1-PZ0);
  for(let r=0;r*.6<PZ1-PZ0;r++){const off=(r%2)*.4;for(let c=-1;c*.8<PX1-PX0;c++){const X=(c*.8+off)*sx,Y=h-(r+1)*.6*sz,cc=128+hash(r*7.1+c*3.3)*44;x.fillStyle=`rgb(${cc},${cc*.97|0},${cc*.92|0})`;x.fillRect(X+2,Y+2,.8*sx-4,.6*sz-4);
    x.fillStyle='rgba(255,255,255,.05)';x.fillRect(X+2,Y+2,.8*sx-4,4);if(hash(r*3.9+c*1.7)>.8){x.strokeStyle='rgba(40,38,34,.4)';x.lineWidth=1.5;x.beginPath();x.moveTo(X+hash(r+c)*.8*sx,Y);x.lineTo(X+hash(r*2+c)*.8*sx,Y+.6*sz);x.stroke()}}}
  for(let i=0;i<160;i++){const px=hash(i*3.1)*w,py=hash(i*5.7)*h,r=20+hash(i*2.2)*110,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(${hash(i)>.5?60:90},${hash(i)>.5?50:80},40,${.12+hash(i*4)*.16})`);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  const CF=[[220,40,40],[240,200,40],[40,120,220],[40,170,80],[230,110,180],[245,245,240]];
  for(let i=0;i<3200;i++){const px=hash(i*1.3+.2)*w,py=hash(i*7.9+.5)*h,c=CF[(hash(i*4.4)*6)|0];x.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${.55+hash(i*8.1)*.4})`;x.fillRect(px,py,2+hash(i*2.1)*3,2+hash(i*6.3)*3)}
  for(let i=0;i<70;i++){const c=CF[(hash(i*9.4)*6)|0];x.strokeStyle=`rgba(${c[0]},${c[1]},${c[2]},.8)`;x.lineWidth=3+hash(i)*2;x.beginPath();let px=hash(i*2.9)*w,py=hash(i*6.1)*h;x.moveTo(px,py);for(let k=0;k<6;k++){px+=(hash(i+k*1.1)-.5)*70;py+=(hash(i*2+k)-.5)*50;x.quadraticCurveTo(px+(hash(i+k)-.5)*40,py+20,px,py)}x.stroke()}
  for(let i=0;i<80;i++){const px=hash(i*8.3+.1)*w,py=hash(i*4.7+.3)*h;x.save();x.translate(px,py);x.rotate(hash(i)*6);x.fillStyle='rgba(236,236,230,.9)';x.fillRect(-9,-5,18,10);x.fillStyle='rgba(180,180,176,.9)';x.beginPath();x.ellipse(9,0,3,5,0,0,7);x.fill();x.restore()}
  for(let i=0;i<120;i++){const px=hash(i*5.3+.7)*w,py=hash(i*2.1+.9)*h;x.fillStyle=hash(i)>.5?'rgba(200,190,170,.9)':'rgba(170,150,60,.9)';x.beginPath();x.arc(px,py,2.5,0,7);x.fill()}});
// una fachada del pueblo: zócalo, puertas, ventanas con reja, balcones con contraventanas, alero de teja, cables y manchas
function facadeTex(key,wm,hm,o){return txc(key,Math.round(wm*PPM),Math.round(hm*PPM),(x,w,h)=>{const M=v=>v*PPM,Y=v=>h-v*PPM,sd=o.seed||1;
  x.fillStyle=`rgb(${o.col.join(',')})`;x.fillRect(0,0,w,h);
  for(let i=0;i<w*h/2600;i++){const px=hash(sd+i*3.3)*w,py=hash(sd+i*7.1)*h,r=10+hash(sd+i*2.7)*60;x.fillStyle=`rgba(${hash(i)>.5?90:255},${hash(i)>.5?80:250},${hash(i)>.5?60:240},${.04+hash(i*5)*.06})`;x.beginPath();x.ellipse(px,py,r,r*.7,hash(i)*3,0,7);x.fill()}
  for(let i=0;i<w;i+=7){const gr=x.createLinearGradient(0,Y(hm),0,Y(hm-1.6));gr.addColorStop(0,'rgba(70,60,46,.22)');gr.addColorStop(1,'rgba(70,60,46,0)');if(hash(sd+i*.13)>.6){x.fillStyle=gr;x.fillRect(i,Y(hm),5+hash(i)*9,M(1.6))}}
  x.fillStyle=`rgb(${(o.plinth||[120,112,100]).join(',')})`;x.fillRect(0,Y(.9),w,M(.9));x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,Y(.9),w,4);
  // los vanos: o.bays = [[posición en m, tipo]]; tipos: d (puerta), w (ventana con reja), b (balcón), l (balcón con luz), s (ventana pequeña)
  (o.bays||[]).forEach(([cx,kind,fl],i)=>{const k=hash(sd+i*1.9);const flY=fl===2?6.1:fl===1?3.3:0;
    if(kind==='d'){const dw=1.2,dh=2.4;x.fillStyle='rgb(40,30,22)';x.fillRect(M(cx-dw/2)-6,Y(dh)-6,M(dw)+12,M(dh)+6);const wc=o.door||(k>.5?[86,58,36]:[54,74,58]);
      x.fillStyle=`rgb(${wc.join(',')})`;x.fillRect(M(cx-dw/2),Y(dh),M(dw),M(dh));x.fillStyle='rgba(0,0,0,.35)';x.fillRect(M(cx)-2,Y(dh),4,M(dh));
      for(let j=0;j<2;j++)for(let r=0;r<3;r++){x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=3;x.strokeRect(M(cx-dw/2+.08+j*dw/2),Y(dh-.12-r*.76),M(dw/2-.16),M(.62))}
      if(o.lit&&o.lit.includes(i)){x.fillStyle='rgba(255,200,110,.9)';x.fillRect(M(cx-dw/2+.15),Y(dh-.05),M(dw-.3),M(.35))}}
    else if(kind==='w'||kind==='s'){const ww=kind==='s'?.6:1.0,wh=kind==='s'?.7:1.3,y0=flY+(kind==='s'?1.6:1.1);x.fillStyle='rgb(30,26,22)';x.fillRect(M(cx-ww/2)-8,Y(y0+wh)-8,M(ww)+16,M(wh)+16);
      const lit=o.lit&&o.lit.includes(i);x.fillStyle=lit?'rgb(250,206,120)':'rgb(14,14,18)';x.fillRect(M(cx-ww/2),Y(y0+wh),M(ww),M(wh));
      if(lit){x.fillStyle='rgba(180,60,40,.45)';x.fillRect(M(cx-ww/2),Y(y0+wh),M(ww*.3),M(wh));x.fillRect(M(cx+ww/2-ww*.3),Y(y0+wh),M(ww*.3),M(wh))}
      x.fillStyle=`rgb(${(o.shut||[60,90,66]).join(',')})`;x.fillRect(M(cx-ww/2)-M(ww*.52),Y(y0+wh),M(ww*.5),M(wh));x.fillRect(M(cx+ww/2)+2,Y(y0+wh),M(ww*.5),M(wh));
      x.strokeStyle='rgba(20,20,20,.95)';x.lineWidth=4;for(let b=1;b<5;b++){const bx=M(cx-ww/2+b*ww/5);x.beginPath();x.moveTo(bx,Y(y0+wh));x.lineTo(bx,Y(y0));x.stroke()}x.strokeRect(M(cx-ww/2),Y(y0+wh),M(ww),M(wh))}
    else if(kind==='b'||kind==='l'){const bw=1.1,bh=2.2,y0=flY+.1,lit=kind==='l';x.fillStyle='rgb(26,22,20)';x.fillRect(M(cx-bw/2)-8,Y(y0+bh)-8,M(bw)+16,M(bh)+8);
      x.fillStyle=lit?'rgb(252,212,130)':'rgb(12,12,16)';x.fillRect(M(cx-bw/2),Y(y0+bh),M(bw),M(bh));if(lit){x.fillStyle='rgba(230,226,210,.5)';x.fillRect(M(cx-bw/2),Y(y0+bh),M(bw*.42),M(bh))}
      x.fillStyle=`rgb(${(o.shut||[60,90,66]).join(',')})`;x.fillRect(M(cx-bw/2)-M(.56),Y(y0+bh),M(.54),M(bh));x.fillRect(M(cx+bw/2)+2,Y(y0+bh),M(.54),M(bh));
      // la losa del balcón y la barandilla de hierro
      x.fillStyle='rgb(110,104,96)';x.fillRect(M(cx-bw/2-.35),Y(y0),M(bw+.7),M(.14));x.strokeStyle='rgba(16,16,16,.95)';x.lineWidth=3;x.strokeRect(M(cx-bw/2-.3),Y(y0+.95),M(bw+.6),M(.95));
      for(let b=0;b<=12;b++){const bx=M(cx-bw/2-.3+b*(bw+.6)/12);x.beginPath();x.moveTo(bx,Y(y0+.95));x.lineTo(bx,Y(y0));x.stroke()}
      if(o.flowers&&k>.4){for(let f=0;f<10;f++){x.fillStyle=f%2?'rgb(200,40,60)':'rgb(60,120,50)';x.beginPath();x.arc(M(cx-bw/2-.2+hash(sd+i+f)*(bw+.4)),Y(y0+.95)-4-hash(f+i)*8,5+hash(f)*4,0,7);x.fill()}}}});
  // el alero de teja
  x.fillStyle='rgb(70,46,34)';x.fillRect(0,0,w,M(.32));for(let i=0;i<w;i+=22){x.fillStyle=`rgb(${150+hash(sd+i)*40|0},${70+hash(i)*20|0},${46})`;x.beginPath();x.ellipse(i+11,M(.3),11,9,0,0,PI);x.fill()}
  // cables por la fachada y la placa de la calle
  x.strokeStyle='rgba(20,20,20,.7)';x.lineWidth=2.5;x.beginPath();x.moveTo(0,Y(hm-.9));for(let i=0;i<=8;i++)x.lineTo(i*w/8,Y(hm-.9)+Math.sin(i*1.7+sd)*4+(i%2)*6);x.stroke();
  if(o.plaque){x.fillStyle='rgb(240,236,226)';x.fillRect(M(o.plaque[0])-70,Y(3.1),140,44);x.strokeStyle='rgb(40,60,120)';x.lineWidth=3;x.strokeRect(M(o.plaque[0])-66,Y(3.1)+4,132,36);x.font='700 15px Inter';x.fillStyle='rgb(40,60,120)';x.textAlign='center';x.fillText(o.plaque[1],M(o.plaque[0]),Y(3.1)+28)}})}
// la piedra de la iglesia (sillares), la portada con arco y el rosetón
const ashlar=(x,w,h,sd)=>{x.fillStyle='rgb(168,150,122)';x.fillRect(0,0,w,h);for(let y=h,r=0;y>0;r++){const rh=28+hash(sd+r)*10;let px=-(r%2)*30;while(px<w){const sw=60+hash(sd+r*3+px)*40,c=140+hash(sd+r+px*.3)*40;x.fillStyle=`rgb(${c},${c*.9|0},${c*.74|0})`;x.fillRect(px+2,y-rh+2,sw-4,rh-4);px+=sw}y-=rh}
  for(let i=0;i<60;i++){const px=hash(sd+i*4.1)*w;const gr=x.createLinearGradient(px,0,px,h);gr.addColorStop(0,'rgba(50,44,36,.25)');gr.addColorStop(1,'rgba(50,44,36,0)');x.fillStyle=gr;x.fillRect(px,0,4+hash(i)*10,h)}};
const churchTex=()=>txc('ch24',Math.round(5.6*PPM),Math.round(11*PPM),(x,w,h)=>{ashlar(x,w,h,7);const M=v=>v*PPM,Y=v=>h-v*PPM;
  x.fillStyle='rgb(30,24,20)';x.beginPath();x.moveTo(M(1.1),Y(0));x.lineTo(M(1.1),Y(3.2));x.arc(M(2.0),Y(3.2),M(.9),PI,0);x.lineTo(M(2.9),Y(0));x.fill();
  for(let k=0;k<3;k++){x.strokeStyle=`rgba(120,104,84,${.9-k*.2})`;x.lineWidth=10;x.beginPath();x.arc(M(2.0),Y(3.2),M(1.0+k*.18),PI,0);x.stroke()}
  x.fillStyle='rgb(70,46,30)';x.fillRect(M(1.2),Y(3.0),M(1.6),M(3.0));x.fillStyle='rgba(0,0,0,.4)';x.fillRect(M(2.0)-2,Y(3.0),4,M(3.0));
  x.fillStyle='rgb(26,22,30)';x.beginPath();x.arc(M(2.0),Y(7.2),M(.8),0,7);x.fill();x.strokeStyle='rgba(150,134,110,.9)';x.lineWidth=5;for(let i=0;i<8;i++){const a=i/8*TAU;x.beginPath();x.moveTo(M(2.0),Y(7.2));x.lineTo(M(2.0)+Math.cos(a)*M(.8),Y(7.2)+Math.sin(a)*M(.8));x.stroke()}
  x.beginPath();x.arc(M(2.0),Y(7.2),M(.8),0,7);x.stroke();x.fillStyle='rgb(120,104,84)';x.fillRect(0,0,w,M(.3))});
// la torre: sillares, la esfera del reloj (las agujas se pintan aparte) y el campanario con dos arcos
const towerTex=()=>txc('tw24',Math.round((TWR.x1-TWR.x0)*PPM),Math.round(TWR.h*PPM),(x,w,h)=>{ashlar(x,w,h,19);const M=v=>v*PPM,Y=v=>h-v*PPM,cx=w/2;
  x.fillStyle='rgba(120,104,84,.95)';[5.2,10.8,14.0].forEach(y=>x.fillRect(0,Y(y),w,M(.22)));
  x.fillStyle='rgb(236,232,220)';x.beginPath();x.arc(cx,Y(TWR.clock),M(.78),0,7);x.fill();x.strokeStyle='rgb(40,36,30)';x.lineWidth=6;x.stroke();
  x.fillStyle='rgb(30,28,26)';for(let i=0;i<12;i++){const a=i/12*TAU;x.fillRect(cx+Math.sin(a)*M(.62)-3,Y(TWR.clock)-Math.cos(a)*M(.62)-8,6,16)}
  [[.45,1.35],[1.85,2.75]].forEach(([a,b])=>{x.fillStyle='rgb(12,12,16)';x.beginPath();x.moveTo(M(a),Y(14.1));x.lineTo(M(a),Y(15.7));x.arc(M((a+b)/2),Y(15.7),M((b-a)/2),PI,0);x.lineTo(M(b),Y(14.1));x.fill();
    x.fillStyle='rgb(70,60,40)';x.beginPath();x.moveTo(M((a+b)/2),Y(15.75));x.quadraticCurveTo(M(a+.12),Y(15.3),M(a+.08),Y(14.6));x.lineTo(M(b-.08),Y(14.6));x.quadraticCurveTo(M(b-.12),Y(15.3),M((a+b)/2),Y(15.75));x.fill()});
  x.fillStyle='rgb(110,96,76)';x.fillRect(0,0,w,M(.4))});
// el telón negro del fondo del escenario (pliegues) y la pancarta
const curtainTex=()=>txc('cu24',700,300,(x,w,h)=>{for(let i=0;i<w;i++){const v=18+12*Math.sin(i*.09)+6*Math.sin(i*.31);x.fillStyle=`rgb(${v|0},${v|0},${(v+4)|0})`;x.fillRect(i,0,1,h)}});
const bannerTex=()=>txc('bn24',900,130,(x,w,h)=>{x.fillStyle='rgb(176,28,34)';x.fillRect(0,0,w,h);x.fillStyle='rgb(236,190,60)';x.fillRect(0,0,w,10);x.fillRect(0,h-10,w,10);
  x.font='700 64px Inter';x.textAlign='center';x.fillStyle='rgb(250,244,230)';x.fillText('FIESTAS PATRONALES 1998',w/2,h/2+24)});
const speakerTex=()=>txc('sp24',120,200,(x,w,h)=>{x.fillStyle='rgb(22,22,24)';x.fillRect(0,0,w,h);[[60,60,44],[60,150,40]].forEach(([cx,cy,r])=>{x.fillStyle='rgb(36,36,40)';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='rgb(12,12,14)';x.beginPath();x.arc(cx,cy,r*.4,0,7);x.fill()})});
// ---------- las guirnaldas de bombillas y las banderitas ----------
const GARL=[[[-7.4,5.4,2.6],[7.4,5.2,3.4],.7],[[-7.4,5.6,6.8],[7.4,5.5,6.2],.8],[[-7.4,5.3,11.2],[7.4,5.6,12.4],.75],[[-7.4,5.8,15.0],[STG.x1+.2,STG.top+.1,STG.z0+.3],.5],[[TWR.x0+.6,8.5,TWR.z0],[-1.2,5.6,9.5],1.0],[[TWR.x0+.2,8.2,TWR.z0],[-6.8,5.5,4.0],1.3],[[7.4,5.8,15.8],[2.4,7.2,21.9],.6]];
const BULBC=[[255,226,170],[255,70,50],[70,210,90],[90,140,255],[255,214,60],[255,226,170],[255,120,200]];
function catPts(a,b,sag,n){const o=[];for(let i=0;i<=n;i++){const k=i/n;o.push([lerp(a[0],b[0],k),lerp(a[1],b[1],k)-sag*4*k*(1-k),lerp(a[2],b[2],k)])}return o}
const BULBS=[];GARL.forEach(([a,b,s],gi)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(L/.55);catPts(a,b,s,n).forEach((p,i)=>{if(i>0&&i<n)BULBS.push({p,c:BULBC[(i+gi*3)%BULBC.length],gi,i,dead:hash(gi*31+i*7.7)>.93})})});
const BUNT=[[[-7.4,5.6,5.0],[7.4,5.7,5.6],.45],[[-7.4,5.8,13.4],[7.4,6.0,14.2],.4]];
const FLAGC=[[200,40,40],[236,196,50],[40,110,200],[50,150,70],[236,236,228]];
// ---------- la luz ----------
// las bombillas alumbran la plaza; los focos del escenario, cuando están encendidos; la farola de la esquina; la puerta del bar
function plazaEnv(rs){const L=[];[[-3.5,5.0,3.0,.5],[3.5,5.0,3.2,.46],[-3.0,5.0,6.6,.58],[3.0,5.0,6.4,.5],[-3.5,5.0,11.5,.5],[3.5,5.1,12.1,.44],[-.8,5.6,8.0,.4],[-4.5,5.6,15.2,.36],[4.6,5.4,16.6,.3]].forEach(([x,y,z,i])=>L.push({x,y,z,i:i*(rs.bulbs??1)}));
  L.push({x:-7.0,y:3.6,z:1.2,i:.5});L.push({x:7.2,y:2.4,z:2.0,i:.35});L.push({x:-1.8,y:3.0,z:17.0,i:(rs.stage??0)*1.25});L.push({x:-4.4,y:3.2,z:16.0,i:(rs.stage??0)*.6});
  return {mode:'n',amb:.018,fall:.11,lights:L,max:1.5,tint:[1,1,1]}}
// ---------- el mundo ----------
const BAKED={};
function bakedTex(key,tex,P4,env){const lk=key+'|'+env.lights.map(l=>(l.i*(l.on??1)).toFixed(3)).join(',');if(BAKED[lk])return BAKED[lk];
  const w=tex.width,h=tex.height,[TL,TR,BL]=P4,S=8,gw=Math.ceil(w/S)+1,gh=Math.ceil(h/S)+1,G=new Float32Array(gw*gh);
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const u=Math.min(1,i*S/w),v=Math.min(1,j*S/h);G[j*gw+i]=lightAt(env,TL[0]+(TR[0]-TL[0])*u+(BL[0]-TL[0])*v,TL[1]+(TR[1]-TL[1])*u+(BL[1]-TL[1])*v,TL[2]+(TR[2]-TL[2])*u+(BL[2]-TL[2])*v)}
  const [c,x]=OFF(w,h);x.drawImage(tex,0,0);const d=x.getImageData(0,0,w,h),a=d.data;
  for(let y=0;y<h;y++){const fy=y/S,j0=Math.floor(fy),ty=fy-j0;for(let xx=0;xx<w;xx++){const fx=xx/S,i0=Math.floor(fx),tx_=fx-i0,o0=j0*gw+i0,o1=o0+gw;
    const L=(G[o0]*(1-tx_)+G[o0+1]*tx_)*(1-ty)+(G[o1]*(1-tx_)+G[o1+1]*tx_)*ty,o=(y*w+xx)*4;a[o]=Math.min(255,a[o]*L);a[o+1]=Math.min(255,a[o+1]*L);a[o+2]=Math.min(255,a[o+2]*L)}}
  x.putImageData(d,0,0);return BAKED[lk]=c}
function texItem(Q,P4,tex,o={}){const ctr=vM(P4[0],P4[3],.5);Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:o.c||[120,110,100],bias:o.bias||0,nocull:o.nocull,a:o.a,
  f:(g,K,it,q,env)=>{const bk=o.bake&&env.lights.length;const T=bk?bakedTex(o.bake,tex,P4,env):tex;const L=bk?1:(o.L!=null?o.L:clamp(lightAt(env,ctr[0],ctr[1],ctr[2])*(o.k||1),0,1.4));
    texQuad(g,K,P4,T.width,T.height,x=>x.drawImage(T,0,0),{L,fk:0,fc:[0,0,0]});if(o.post)o.post(g,K,env)}})}
// las fachadas: [x0,x1] en la pared del fondo, [z0,z1] en las de los lados
const LEFT=[{z0:PZ0,z1:4.6,h:7.2,col:[228,222,206],seed:3,bays:[[1.0,'d'],[3.2,'w'],[1.0,'b',1],[3.2,'l',1],[5.5,'s',1]],lit:[]},
  {z0:4.6,z1:10.8,h:8.6,col:[214,178,124],seed:5,bays:[[1.0,'w'],[3.0,'d'],[5.0,'w'],[1.0,'b',1],[3.0,'b',1],[5.0,'l',1],[1.0,'s',2],[3.0,'b',2],[5.0,'s',2]],lit:[0],flowers:1,plaque:[4.2,'PLAZA MAYOR']},
  {z0:10.8,z1:16.4,h:7.6,col:[226,214,200],seed:9,bays:[[1.2,'d'],[3.6,'w'],[1.2,'l',1],[3.6,'b',1]],lit:[1],shut:[96,64,40]},
  {z0:16.4,z1:PZ1,h:8.2,col:[222,196,170],seed:13,bays:[[1.4,'w'],[3.8,'d'],[1.4,'b',1],[3.8,'b',1]],lit:[]}];
const RIGHT=[{z0:PZ0,z1:4.2,h:6.8,col:[232,228,216],seed:21,bays:[[1.2,'w'],[3.2,'d'],[1.2,'b',1],[3.2,'b',1]],lit:[1,2],door:[120,40,30]},
  {z0:4.2,z1:ALLEY.z0,h:8.0,col:[206,170,136],seed:23,bays:[[1.1,'d'],[3.1,'w'],[1.1,'l',1],[3.1,'b',1]],lit:[],flowers:1},
  {z0:ALLEY.z1,z1:16.8,h:9.0,col:[230,224,212],seed:27,bays:[[1.2,'w'],[3.4,'d'],[5.4,'w'],[1.2,'b',1],[3.4,'l',1],[5.4,'b',1],[1.2,'s',2],[3.4,'b',2],[5.4,'s',2]],lit:[0],shut:[70,86,110]},
  {z0:16.8,z1:PZ1,h:7.4,col:[218,206,180],seed:31,bays:[[1.4,'d'],[3.8,'w'],[1.4,'b',1],[3.8,'b',1]],lit:[]}];
const BACKL={x0:PX0,x1:TWR.x0-.9,h:9.6,col:[226,206,170],seed:41,bays:[[1.4,'w'],[4.1,'d'],[6.8,'w'],[9.3,'w'],[1.4,'b',1],[4.1,'b',1],[6.8,'b',1],[9.3,'l',1]],lit:[],shut:[90,60,40]};
function plazaWorld(rs,env){const Q=[];
  texItem(Q,[[PX0,0,PZ1],[PX1,0,PZ1],[PX0,0,PZ0],[PX1,0,PZ0]],groundTex(),{bias:-40,bake:'gr24',post:(g,K,env)=>floorDecals(g,K,rs,env)});
  LEFT.forEach((F,i)=>texItem(Q,[[PX0,F.h,F.z0],[PX0,F.h,F.z1],[PX0,0,F.z0],[PX0,0,F.z1]],facadeTex('fl'+i,F.z1-F.z0,F.h,F),{bias:-8,bake:'fl'+i,nocull:1}));
  RIGHT.forEach((F,i)=>texItem(Q,[[PX1,F.h,F.z1],[PX1,F.h,F.z0],[PX1,0,F.z1],[PX1,0,F.z0]],facadeTex('fr'+i,F.z1-F.z0,F.h,F),{bias:-8,bake:'fr'+i,nocull:1}));
  // la calle de la derecha: dos paredes que se van a lo oscuro
  abox(Q,PX1,PX1+9,0,7.6,ALLEY.z0-.2,ALLEY.z0,[150,140,126],{bias:-9});abox(Q,PX1,PX1+9,0,8.4,ALLEY.z1,ALLEY.z1+.2,[150,140,126],{bias:-9});
  Q.push({p:[[PX1,0,ALLEY.z0],[PX1+9,0,ALLEY.z0],[PX1+9,0,ALLEY.z1],[PX1,0,ALLEY.z1]],c:[70,66,60],bias:-10});
  texItem(Q,[[BACKL.x0,BACKL.h,PZ1],[BACKL.x1,BACKL.h,PZ1],[BACKL.x0,0,PZ1],[BACKL.x1,0,PZ1]],facadeTex('fb',BACKL.x1-BACKL.x0,BACKL.h,BACKL),{bias:-12,bake:'fb'});
  texItem(Q,[[TWR.x0-.9,11,PZ1+.6],[PX1,11,PZ1+.6],[TWR.x0-.9,0,PZ1+.6],[PX1,0,PZ1+.6]],churchTex(),{bias:-13,bake:'ch24'});
  texItem(Q,[[TWR.x0,TWR.h,TWR.z0],[TWR.x1,TWR.h,TWR.z0],[TWR.x0,0,TWR.z0],[TWR.x1,0,TWR.z0]],towerTex(),{bias:-11,bake:'tw24',post:(g,K,env)=>clockHands(g,K,rs,env)});
  abox(Q,TWR.x0,TWR.x1,0,TWR.h,TWR.z0,TWR.z0+3,[160,142,114],{bias:-11.5,kz:.5});
  {const y=TWR.h;Q.push({p:[[TWR.x0-.15,y,TWR.z0-.15],[TWR.x1+.15,y,TWR.z0-.15],[(TWR.x0+TWR.x1)/2,y+2.6,TWR.z0+1.5]],c:[96,60,44],bias:-11})}
  // el escenario
  {const S=STG;abox(Q,S.x0,S.x1,0,S.h,S.z0,S.z1,[34,32,34],{bias:-2,kz:.7});
    for(let k=0;k<4;k++)abox(Q,S.x1,S.x1+.9,0,S.h*(k+1)/4,S.z0+.2+k*.3,S.z0+.5+k*.3,[70,70,74],{bias:-1.9});
    texItem(Q,[[S.x0,S.top,S.z1],[S.x1,S.top,S.z1],[S.x0,S.h,S.z1],[S.x1,S.h,S.z1]],curtainTex(),{bias:-6,L:.6});
    [S.x0+.15,S.x1-.15].forEach(x=>abox(Q,x-.15,x+.15,0,S.top+.3,S.z0+.15,S.z0+.45,[170,170,176],{bias:-1.4,f:(g,K,it,q,env)=>trussLines(g,K,x,S.z0+.3,0,S.top+.3)}));
    abox(Q,S.x0,S.x1,S.top,S.top+.3,S.z0+.15,S.z0+.45,[170,170,176],{bias:-1.3});
    texItem(Q,[[S.x0+.7,S.top-.05,S.z0+.12],[S.x1-.7,S.top-.05,S.z0+.12],[S.x0+.7,S.top-.85,S.z0+.12],[S.x1-.7,S.top-.85,S.z0+.12]],bannerTex(),{bias:-1.2});
    [[S.x0-1.0,-.2],[S.x1+1.0,.2]].forEach(([x,b])=>{abox(Q,x-.45,x+.45,0,2.1,S.z0+.1,S.z0+.8,[24,24,26],{bias:-1.6});texItem(Q,[[x-.45,2.1,S.z0+.09],[x+.45,2.1,S.z0+.09],[x-.45,0,S.z0+.09],[x+.45,0,S.z0+.09]],speakerTex(),{bias:-1.55})});
    Q.push({p:[[S.x0,S.h+.01,S.z0],[S.x1,S.h+.01,S.z0],[S.x1,S.h+.01,S.z1],[S.x0,S.h+.01,S.z1]],c:[0,0,0],a:0,bias:-1.95,f:(g,K,it,q,env)=>stageProps(g,K,rs,env)})}
  // las sillas de plástico a lo largo de las fachadas (algunas con gente mayor sentada)
  CHAIRS.forEach((c,i)=>{if(rs.noChairs&&i>3)return;Q.push({p:[[c[0],.45,c[1]],[c[0]+.01,.45,c[1]],[c[0],.46,c[1]]],c:[0,0,0],a:0,bias:.05,f:(g,K,it,q,env)=>chairDraw(g,K,c[0],c[1],c[2],env)})});
  return Q}
const CHAIRS=[[-6.9,3.2,Math.PI/2],[-6.9,3.8,Math.PI/2],[-6.9,4.4,Math.PI/2],[-6.9,7.2,Math.PI/2],[-6.9,7.8,Math.PI/2],[-6.9,12.6,Math.PI/2],[-6.9,13.2,Math.PI/2],[6.9,5.1,-Math.PI/2],[6.9,5.7,-Math.PI/2],[6.9,6.3,-Math.PI/2],[6.9,12.0,-Math.PI/2],[6.9,12.6,-Math.PI/2],[6.9,13.4,-Math.PI/2]];
function chairDraw(g,K,x,z,yaw,env){const L=clamp(lightAt(env,x,.6,z),.03,1.35),F=[Math.sin(yaw),0,Math.cos(yaw)],R=[Math.cos(yaw),0,-Math.sin(yaw)];const P=(a,y,b)=>K.P(x+R[0]*a+F[0]*b,y,z+R[2]*a+F[2]*b);
  const seat=[P(-.22,.44,-.2),P(.22,.44,-.2),P(.22,.44,.2),P(-.22,.44,.2)],back=[P(-.22,.44,-.22),P(.22,.44,-.22),P(.2,.9,-.26),P(-.2,.9,-.26)];if(!seat.every(Boolean)||!back.every(Boolean))return;
  g.fillStyle=rgbm([226,226,220],L*.9);pathPts(g,back);g.fill();g.fillStyle=rgbm([236,236,230],L);pathPts(g,seat);g.fill();g.strokeStyle=rgbm([200,200,196],L*.85);g.lineWidth=Math.max(1,K.F*.025/seat[0][2]);
  [[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]].forEach(([a,b])=>{const p=P(a,.44,b),q=P(a*1.1,0,b*1.15);if(p&&q){g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}})}
function trussLines(g,K,x,z,y0,y1){g.save();g.strokeStyle='rgba(60,60,64,.8)';g.lineWidth=1;for(let y=y0;y<y1-.3;y+=.3){const a=K.P(x-.15,y,z-.15),b=K.P(x+.15,y+.3,z-.15);if(a&&b){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}g.restore()}
// lo de encima del escenario: la batería, el teclado, los micros, los atriles; si se han ido, los instrumentos tirados
function stageProps(g,K,rs,env){const S=STG,L=p=>clamp(lightAt(env,...p),.04,1.4),y=S.h;
  // la tarima de la batería
  {const a=[S.x0+2.4,y,S.z1-1.8],pts=[[a[0]-1.1,y+.3,a[2]-.8],[a[0]+1.1,y+.3,a[2]-.8],[a[0]+1.1,y+.3,a[2]+.9],[a[0]-1.1,y+.3,a[2]+.9]].map(p=>K.P(...p));if(pts.every(Boolean)){g.fillStyle=rgbm([40,38,40],L(a));pathPts(g,pts);g.fill()}
    const dr=(cx,cy,cz,r,col,tilt=0)=>{const c=K.P(cx,cy,cz);if(!c)return;const sc=K.F/c[2];g.fillStyle=rgbm(col,L([cx,cy,cz]));g.beginPath();g.ellipse(c[0],c[1],r*sc,r*sc*(.35+tilt),0,0,7);g.fill()};
    const bd=K.P(a[0],y+.62,a[2]-.4);if(bd){const sc=K.F/bd[2];g.fillStyle=rgbm([200,30,40],L(a));g.beginPath();g.arc(bd[0],bd[1],.32*sc,0,7);g.fill();g.fillStyle=rgbm([230,226,214],L(a));g.beginPath();g.arc(bd[0],bd[1],.26*sc,0,7);g.fill()}
    dr(a[0]-.55,y+.95,a[2]-.2,.2,[190,40,46]);dr(a[0]+.5,y+.95,a[2]-.2,.22,[190,40,46]);dr(a[0]-.25,y+1.05,a[2]-.45,.13,[200,200,206]);
    const fallen=rs.abandon||0;[[a[0]-.9,1.45,-.3],[a[0]+.95,1.55,-.1]].forEach(([cx,h,dz],i)=>{const st=K.P(cx,y+.3,a[2]+dz),tp=K.P(cx,y+h,a[2]+dz);if(st&&tp){g.strokeStyle=rgbm([160,160,166],L(a));g.lineWidth=Math.max(1,K.F*.012/st[2]);g.beginPath();g.moveTo(st[0],st[1]);g.lineTo(tp[0],tp[1]);g.stroke()}
      dr(cx,y+h,a[2]+dz,.3,[210,170,70],.05);const fl=(rs.flash||0)*hash(i+Math.floor((rs.t||0)*8));if(fl>0.6&&tp)glowAt(g,tp[0],tp[1],K.F*.3/tp[2],[255,230,170],.25)})}
  // el teclado y los micros de la delantera
  {const k=[S.x0+1.0,y,S.z0+1.6];const p0=K.P(k[0]-.6,y+.9,k[2]),p1=K.P(k[0]+.6,y+.9,k[2]),p2=K.P(k[0]+.6,y+.95,k[2]+.3),p3=K.P(k[0]-.6,y+.95,k[2]+.3);if(p0&&p1&&p2&&p3){g.fillStyle=rgbm([20,20,22],L(k));pathPts(g,[p0,p1,p2,p3]);g.fill();g.strokeStyle=rgbm([230,230,226],L(k));g.lineWidth=Math.max(1,K.F*.01/p0[2]);g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}
    const leg=K.P(k[0],y,k[2]+.1),top=K.P(k[0],y+.88,k[2]+.1);if(leg&&top){g.strokeStyle=rgbm([60,60,64],L(k));g.beginPath();g.moveTo(leg[0],leg[1]);g.lineTo(top[0],top[1]);g.stroke()}}
  MICS.forEach((m,i)=>{const down=(rs.abandon||0)>.5&&i===1;const b=[m[0],y,m[1]],t=down?[m[0]+.9,y+.05,m[1]-.5]:[m[0],y+1.55,m[1]];const A=K.P(...b),B=K.P(...t);if(!A||!B)return;g.strokeStyle=rgbm([150,150,156],L(b));g.lineWidth=Math.max(1,K.F*.012/A[2]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();g.fillStyle=rgbm([30,30,32],L(b));g.beginPath();g.arc(B[0],B[1],Math.max(1.5,K.F*.035/B[2]),0,7);g.fill()});
  // los instrumentos tirados en la tarima (cuando los músicos bajan a la plaza)
  if(rs.abandon>0){const sx=[S.x0+3.4,y+.06,S.z0+.9],tp=[S.x0+4.6,y+.05,S.z0+1.3];[[sx,'sax'],[tp,'tpt']].forEach(([p,k])=>{const c=K.P(...p);if(!c)return;const sc=K.F/c[2];g.save();g.translate(c[0],c[1]);g.rotate(k==='sax'?-.3:.2);g.fillStyle=rgbm([214,170,70],L(p)*1.1);
    if(k==='sax'){g.beginPath();g.moveTo(-.35*sc,-.02*sc);g.quadraticCurveTo(0,-.05*sc,.22*sc,0);g.quadraticCurveTo(.34*sc,.03*sc,.3*sc,.09*sc);g.lineTo(.18*sc,.08*sc);g.quadraticCurveTo(0,.03*sc,-.35*sc,.02*sc);g.fill()}
    else{g.fillRect(-.25*sc,-.015*sc,.4*sc,.03*sc);g.beginPath();g.moveTo(.15*sc,0);g.lineTo(.3*sc,-.07*sc);g.lineTo(.3*sc,.07*sc);g.fill()}g.restore();glowAt(g,c[0],c[1],.15*sc,[255,220,150],.25)})}}
const MICS=[[STG.x0+2.0,STG.z0+.6],[STG.x0+3.6,STG.z0+.5],[STG.x0+5.0,STG.z0+.7]];
// las agujas del reloj de la torre: la hora de la cinta
function clockHands(g,K,rs,env){const C=K.P((TWR.x0+TWR.x1)/2,TWR.clock,TWR.z0-.02);if(!C)return;const sc=K.F/C[2],s=rs.clock||0,hA=(s/3600%12)/12*TAU,mA=(s/60%60)/60*TAU;const L=clamp(lightAt(env,(TWR.x0+TWR.x1)/2,TWR.clock,TWR.z0)*1.8,.15,1);
  g.save();g.strokeStyle=rgbm([24,22,20],L*1.3);g.lineCap='round';g.lineWidth=Math.max(1.5,.07*sc);g.beginPath();g.moveTo(C[0],C[1]);g.lineTo(C[0]+Math.sin(hA)*.42*sc,C[1]-Math.cos(hA)*.42*sc);g.stroke();
  g.lineWidth=Math.max(1,.045*sc);g.beginPath();g.moveTo(C[0],C[1]);g.lineTo(C[0]+Math.sin(mA)*.62*sc,C[1]-Math.cos(mA)*.62*sc);g.stroke();g.restore()}
// lo que se pinta en el suelo: las manchas de luz bajo las guirnaldas y los focos de colores del escenario
function floorDecals(g,K,rs,env){if((rs.stage||0)>.05){const S=STG;(rs.washes||[]).forEach((w,i)=>{const c=K.P(w.x,.01,w.z);if(!c)return;const sc=K.F/c[2];g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(c[0],c[1],0,c[0],c[1],w.r*sc);
    gr.addColorStop(0,`rgba(${w.c[0]},${w.c[1]},${w.c[2]},${.22*w.a*rs.stage})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.setTransform(1,0,0,.32,0,c[1]*.68);g.fillRect(c[0]-w.r*sc,c[1]-w.r*sc,2*w.r*sc,2*w.r*sc);g.restore()})}}
// ---------- encima de todo: el cielo, las guirnaldas encendidas, las banderitas y los focos ----------
function skyDraw(x){const gr=x.createLinearGradient(0,0,0,H*.6);gr.addColorStop(0,'rgb(6,8,20)');gr.addColorStop(1,'rgb(18,20,34)');x.fillStyle=gr;x.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){x.fillStyle=`rgba(230,230,255,${.2+hash(i*3.3)*.4})`;x.fillRect(hash(i*7.7)*W,hash(i*5.1)*H*.45,2,2)}}
function garlands(x,K,rs){const on=rs.bulbs??1;if(on<=0)return;x.save();x.lineCap='round';
  GARL.forEach(([a,b,s])=>{const P=catPts(a,b,s,24).map(p=>K.P(...p));x.strokeStyle='rgba(10,10,10,.85)';x.lineWidth=2;x.beginPath();let st=0;P.forEach(p=>{if(!p){st=0;return}st?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);st=1});x.stroke()});
  BUNT.forEach(([a,b,s],bi)=>{const n=Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/.42),P=catPts(a,b,s,n);x.strokeStyle='rgba(20,20,20,.7)';x.lineWidth=1.5;x.beginPath();P.forEach((p,i)=>{const q=K.P(...p);if(q)i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.stroke();
    for(let i=0;i<n;i++){const p=P[i],q=P[i+1],m=vM(p,q,.5),A=K.P(...p),B=K.P(...q),T=K.P(m[0],m[1]-.2,m[2]+.02*Math.sin((rs.t||0)*2+i));if(!A||!B||!T)continue;const c=FLAGC[(i+bi)%5],L=clamp(lightAt(rs._env,...m)*.8,.08,1.1);x.fillStyle=rgbm(c,L);x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.lineTo(T[0],T[1]);x.closePath();x.fill()}});
  BULBS.forEach(b=>{if(b.dead)return;const q=K.P(...b.p);if(!q||q[0]<-60||q[0]>W+60||q[1]<-60||q[1]>H+60)return;const sc=K.F/q[2],fl=on*(.85+.15*hash(b.gi*9+b.i+Math.floor((rs.t||0)*25)*.13));
    glowAt(x,q[0],q[1],Math.max(10,1.5*sc),b.c,.42*fl);glowAt(x,q[0],q[1],Math.max(4,.45*sc),b.c,.7*fl);x.fillStyle=`rgba(${Math.min(255,b.c[0]+60)},${Math.min(255,b.c[1]+60)},${Math.min(255,b.c[2]+60)},${fl})`;x.beginPath();x.arc(q[0],q[1],Math.max(2.2,.07*sc),0,7);x.fill();
    x.fillStyle=`rgba(255,255,245,${.9*fl})`;x.beginPath();x.arc(q[0],q[1],Math.max(1,.028*sc),0,7);x.fill()});x.restore()}
// los focos de colores de la orquesta: las latas en la barra de arriba y los haces en el humo
const PARS=[[-5.0,[255,40,40]],[-4.1,[60,90,255]],[-3.2,[255,180,40]],[-2.3,[40,220,90]],[-1.4,[255,40,180]],[-.5,[60,90,255]],[.4,[255,180,40]]];
function stageLights(x,K,rs){const on=rs.stage||0;if(on<=0)return;const t=rs.t||0;x.save();
  PARS.forEach(([px,c],i)=>{const ph=Math.floor(t*rs.bpm/60*(i%2?1:.5)+i*.37);const a=on*(hash(ph*3.1+i)>.35?1:.25);const P=[px,STG.top-.18,STG.z0+.3],q=K.P(...P);if(!q)return;const sc=K.F/q[2];
    const tgt=[px+Math.sin(t*.7+i)*1.6,0,STG.z0-3.5-2*hash(i)],T=K.P(...tgt);if(T){x.globalCompositeOperation='lighter';const gr=x.createLinearGradient(q[0],q[1],T[0],T[1]);gr.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${.2*a})`);gr.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`);x.fillStyle=gr;
      x.beginPath();x.moveTo(q[0]-.1*sc,q[1]);x.lineTo(T[0]-1.6*K.F/T[2],T[1]);x.lineTo(T[0]+1.6*K.F/T[2],T[1]);x.lineTo(q[0]+.1*sc,q[1]);x.closePath();x.fill()}
    x.globalCompositeOperation='source-over';x.fillStyle='rgb(20,20,22)';x.fillRect(q[0]-.14*sc,q[1]-.18*sc,.28*sc,.3*sc);glowAt(x,q[0],q[1]+.05*sc,Math.max(8,1.2*sc),c,.55*a);x.fillStyle=`rgba(${Math.min(255,c[0]+90)},${Math.min(255,c[1]+90)},${Math.min(255,c[2]+90)},${a})`;x.beginPath();x.arc(q[0],q[1]+.05*sc,.1*sc,0,7);x.fill()});
  x.restore()}
