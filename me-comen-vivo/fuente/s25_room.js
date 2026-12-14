// ================== EL CUARTO ==================
// ---------- cama: el rastro de gotitas de la cama al suelo y a la maceta (visto desde arriba; la cama, el suelo y la maceta a su altura) ----------
const RM={Hc:1.32,bed:.56,rim:.34,soil:.3,pot:[.36,.92],pr:.165,pb:.12};
const TRAIL=(()=>{const P=[];let y=-.62;while(y<-.01){P.push({p:[.02*Math.sin(y*7)+(hash(y*91)-.5)*.02,y],r:.0022+hash(y*53)*.0026,bed:1});y+=.035+hash(y*37)*.03}
  const a=[.06,.02],b=[RM.pot[0]-RM.pb*.7,RM.pot[1]-RM.pb*.75];for(let k=0;k<=1;k+=.045+hash(k*71)*.03){P.push({p:[lerp(a[0],b[0],k)+.03*Math.sin(k*9),lerp(a[1],b[1],k)],r:.0032+hash(k*29)*.0025,bed:0})}return P})();
let RM_BED=null,RM_FLOOR=null,RM_SOIL=null,RM_LEAF=null;
const BEDT={s:1500,x0:-.8,y0:-1.4,w:1.6,h:1.42},FLT={s:1300,x0:-.9,y0:-.3,w:2.2,h:1.9};
function dropAt(x,px,py,r,dir,a=1,smear=1){x.save();x.globalAlpha=a;x.fillStyle='rgba(120,10,14,.85)';x.beginPath();x.arc(px,py,r,0,TAU);x.fill();
  if(smear){x.strokeStyle='rgba(120,10,14,.5)';x.lineCap='round';x.lineWidth=r*.9;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(dir+.3)*r*2,py+Math.sin(dir+.3)*r*2,px+Math.cos(dir)*r*4,py+Math.sin(dir)*r*4);x.stroke()}
  x.fillStyle='rgba(70,4,8,.6)';x.beginPath();x.arc(px+r*.2,py+r*.2,r*.55,0,TAU);x.fill();x.restore()}
function buildRoom(){if(RM_BED)return;
  {const [c,x]=OFF(BEDT.w*BEDT.s|0,BEDT.h*BEDT.s|0),S=BEDT.s,tx=p=>[(p[0]-BEDT.x0)*S,(p[1]-BEDT.y0)*S];x.fillStyle='rgb(196,204,218)';x.fillRect(0,0,c.width,c.height);
    for(let i=0;i<30;i++){const a=hash(i*3.7)*PI,cx=hash(i*1.9)*c.width,cy=hash(i*5.3)*c.height,L=1200+hash(i*2.2)*1600,w=60+hash(i*4.4)*200,dk=hash(i*6.6)>.5;x.save();x.translate(cx,cy);x.rotate(a);const gr=x.createLinearGradient(0,-w,0,w);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,dk?'rgba(40,46,70,.2)':'rgba(255,255,255,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(-L/2,-w,L,2*w);x.restore()}
    x.globalAlpha=.05;for(let y=0;y<c.height;y+=5){x.fillStyle=y%10?'#000':'#fff';x.fillRect(0,y,c.width,2)}x.globalAlpha=1;
    // la mancha donde estuvo el tobillo
    const st=tx([-.05,-.78]);bloodStain(x,st[0],st[1],130,3);bloodStain(x,st[0]+90,st[1]-60,60,4,{a:.8});
    TRAIL.filter(d=>d.bed).forEach((d,i)=>{const q=tx(d.p);dropAt(x,q[0],q[1],d.r*S,PI/2+(hash(i)-.5)*.6,.9)});
    // el borde del colchón: la sábana se curva hacia abajo
    const gr=x.createLinearGradient(0,c.height-120,0,c.height);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.6,'rgba(30,30,50,.35)');gr.addColorStop(1,'rgba(10,10,20,.8)');x.fillStyle=gr;x.fillRect(0,c.height-120,c.width,120);RM_BED=c}
  {const [c,x]=OFF(FLT.w*FLT.s|0,FLT.h*FLT.s|0),S=FLT.s,tx=p=>[(p[0]-FLT.x0)*S,(p[1]-FLT.y0)*S];
    // tarima de roble
    const pw=.14*S;for(let i=0;i*pw<c.width;i++){const off=hash(i*3.3)*c.height;for(let j=-1;j<3;j++){const y0=off+j*1.2*S;const base=[150+hash(i*7+j)*30,104+hash(i*5+j)*20,66+hash(i*9+j)*14];x.fillStyle=rgbk(base);x.fillRect(i*pw,y0,pw,1.2*S);
      for(let k=0;k<26;k++){x.strokeStyle=`rgba(${hash(k+i)>.5?90:190},${hash(k+i)>.5?56:140},${hash(k+i)>.5?30:90},${.12+.12*hash(k*3+i)})`;x.lineWidth=1+hash(k*7+i)*3;x.beginPath();const xx=i*pw+hash(k*11+i*3+j)*pw;x.moveTo(xx,y0);x.bezierCurveTo(xx+(hash(k)-.5)*30,y0+.4*S,xx+(hash(k*2)-.5)*30,y0+.8*S,xx+(hash(k*3)-.5)*20,y0+1.2*S);x.stroke()}
      x.fillStyle='rgba(40,24,12,.6)';x.fillRect(i*pw,y0,pw,3);x.fillRect(i*pw,0,3,c.height)}}
    // la sombra bajo el borde de la cama y la de la maceta
    const yb=tx([0,0])[1];let gr=x.createLinearGradient(0,yb-200,0,yb+260);gr.addColorStop(0,'rgba(10,6,4,.85)');gr.addColorStop(.45,'rgba(10,6,4,.55)');gr.addColorStop(1,'rgba(10,6,4,0)');x.fillStyle=gr;x.fillRect(0,0,c.width,yb+260);
    const pc=tx(RM.pot);x.save();x.filter='blur(30px)';x.fillStyle='rgba(10,6,4,.6)';x.beginPath();x.ellipse(pc[0]+.08*S,pc[1]+.1*S,RM.pr*S*1.2,RM.pr*S*1.05,0,0,TAU);x.fill();x.restore();
    TRAIL.filter(d=>!d.bed).forEach((d,i)=>{const q=tx(d.p),dir=Math.atan2(RM.pot[1]-d.p[1],RM.pot[0]-d.p[0])+PI;x.save();x.globalCompositeOperation='multiply';dropAt(x,q[0],q[1],d.r*S*1.15,dir,1);x.restore();dropAt(x,q[0],q[1],d.r*S,dir,.9);x.fillStyle='rgba(255,200,200,.35)';x.beginPath();x.arc(q[0]-d.r*S*.3,q[1]-d.r*S*.3,d.r*S*.25,0,TAU);x.fill()});
    gr=x.createRadialGradient(c.width*.4,c.height*.4,100,c.width*.5,c.height*.5,c.width*.8);gr.addColorStop(0,'rgba(255,200,140,.08)');gr.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);RM_FLOOR=c}
  {const n=900,[c,x]=OFF(n,n);x.fillStyle='rgb(46,32,24)';x.fillRect(0,0,n,n);for(let i=0;i<5200;i++){const px=hash(i*.77)*n,py=hash(i*1.31)*n,r=1+hash(i*2.9)*4.5,k=hash(i*3.7);x.fillStyle=k<.06?'rgba(236,232,224,.9)':`rgba(${30+k*60|0},${20+k*40|0},${14+k*28|0},.9)`;x.beginPath();x.ellipse(px,py,r,r*(.6+.4*hash(i)),hash(i*5)*3,0,TAU);x.fill()}
    // los agujeritos por donde se metieron
    for(let i=0;i<19;i++){const a=hash(i*4.4)*TAU,d=Math.sqrt(hash(i*5.5))*n*.36,px=n/2+Math.cos(a)*d,py=n/2+Math.sin(a)*d;rgrad(x,px,py,10,[[0,'rgba(6,4,2,.95)'],[1,'rgba(6,4,2,0)']]);x.fillStyle='rgba(110,14,16,.6)';x.beginPath();x.arc(px+6,py+4,3,0,TAU);x.fill()}
    RM_SOIL=c}
  {const n=700,[c,x]=OFF(n,n);const leaf=(cx,cy,a,L)=>{x.save();x.translate(cx,cy);x.rotate(a);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(L*.35,-L*.5,L*.95,-L*.35,L,0);x.bezierCurveTo(L*.95,L*.35,L*.35,L*.5,0,0);
      const gr=x.createLinearGradient(0,-L*.4,0,L*.4);gr.addColorStop(0,'rgb(40,90,40)');gr.addColorStop(.5,'rgb(70,140,60)');gr.addColorStop(1,'rgb(30,70,30)');x.fillStyle=gr;x.fill();x.strokeStyle='rgba(180,220,160,.45)';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.lineTo(L*.95,0);x.stroke();
      for(let k=1;k<6;k++){x.lineWidth=1.5;x.beginPath();x.moveTo(L*k/6.5,0);x.lineTo(L*k/6.5+L*.12,-L*.2);x.moveTo(L*k/6.5,0);x.lineTo(L*k/6.5+L*.12,L*.2);x.stroke()}x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.ellipse(L*.5,-L*.12,L*.25,L*.06,0,0,TAU);x.fill();x.restore()};
    [[-2.5,250],[-1.9,270],[-3.0,220],[-2.2,200]].forEach(([a,L])=>leaf(n/2+Math.cos(a)*40,n/2+Math.sin(a)*40,a,L));RM_LEAF=c}}
// dibuja una capa (textura en metros) a una profundidad d
function layerAt(x,c,tex,d,F){x.save();x.translate(W/2,H/2);x.rotate(c.r);x.scale(F/d,F/d);x.translate(-c.x,-c.y);x.translate(tex.x0,tex.y0);x.scale(1/tex.s,1/tex.s);x.drawImage(tex.c,0,0);x.restore()}
const P3=(c,F,p,d)=>{const dx=(p[0]-c.x)*F/d,dy=(p[1]-c.y)*F/d,cr=Math.cos(c.r),sr=Math.sin(c.r);return [W/2+dx*cr-dy*sr,H/2+dx*sr+dy*cr]};
function roomView(x,c){buildRoom();const F=1450*c.z;x.fillStyle='#000';x.fillRect(0,0,W,H);
  layerAt(x,c,{c:RM_FLOOR,x0:FLT.x0,y0:FLT.y0,s:FLT.s},RM.Hc,F);
  // la maceta: pared de barro (de la base al borde), el borde, la tierra y las hojas
  const [px,py]=RM.pot;for(let i=0;i<=24;i++){const f=i/24,h=f*RM.rim,d=RM.Hc-h,r=lerp(RM.pb,RM.pr,f),q=P3(c,F,[px,py],d),rs=r*F/d;x.fillStyle=`rgb(${lerp(90,176,f)|0},${lerp(46,92,f)|0},${lerp(30,60,f)|0})`;x.beginPath();x.arc(q[0],q[1],rs,0,TAU);x.fill()}
  // las gotas que suben por la pared de la maceta
  for(let i=0;i<6;i++){const f=(i+.5)/6,h=f*RM.rim,d=RM.Hc-h,r=lerp(RM.pb,RM.pr,f),a=Math.atan2(-.92+0,-.36)+(hash(i)-.5)*.2+PI*1.1,q=P3(c,F,[px+Math.cos(a)*r,py+Math.sin(a)*r],d);x.fillStyle='rgba(110,8,12,.85)';x.beginPath();x.arc(q[0],q[1],.0025*F/d,0,TAU);x.fill()}
  {const d=RM.Hc-RM.rim,q=P3(c,F,[px,py],d),rs=RM.pr*F/d;x.strokeStyle='rgb(190,104,70)';x.lineWidth=.022*F/d;x.beginPath();x.arc(q[0],q[1],rs,0,TAU);x.stroke();x.strokeStyle='rgba(255,210,180,.35)';x.lineWidth=.006*F/d;x.beginPath();x.arc(q[0],q[1],rs-.006*F/d,PI*.9,PI*1.6);x.stroke();
    const ds=RM.Hc-RM.soil,qs=P3(c,F,[px,py],ds),rss=(RM.pr-.012)*F/ds;x.save();x.beginPath();x.arc(qs[0],qs[1],rss,0,TAU);x.clip();x.translate(qs[0],qs[1]);x.rotate(c.r);x.drawImage(RM_SOIL,-rss,-rss,2*rss,2*rss);
      const gr=x.createRadialGradient(0,0,rss*.6,0,0,rss);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=gr;x.fillRect(-rss,-rss,2*rss,2*rss);x.restore()}
  {const d=RM.Hc-.62,q=P3(c,F,[px-.02,py-.06],d),s=.5*F/d;x.save();x.translate(q[0],q[1]);x.rotate(c.r-.3);x.filter='blur(5px)';x.drawImage(RM_LEAF,-s/2,-s/2,s,s);x.filter='none';x.restore()}
  // la cama (lo más cerca): tapa el suelo donde está
  layerAt(x,c,{c:RM_BED,x0:BEDT.x0,y0:BEDT.y0,s:BEDT.s},RM.Hc-RM.bed,F)}
function bedShot(g,t){const t0=LT(8);heldShot(g,t,'bed',(x,th)=>{const v=th-t0,k=ez(v,.7,5.4),sh=1;
    const cx=lerp(0,RM.pot[0]+.05,k)+.012*(vn(v*1.2,1)-.5),cy=lerp(-.5,RM.pot[1]+.03,k)+.012*(vn(v*1.1,2)-.5),c={x:cx,y:cy,z:lerp(1.25,1.45,ez(v,4.6,6.3)),r:lerp(.1,-.25,k)+.02*(vn(v*.8,3)-.5)};
    rcx.setTransform(1,0,0,1,0,0);roomView(rcx,c);torch(rcx,.5);const spd=Math.abs(ez(v+.05,.7,5.4)-k)*20;phoneCam(x,RC,th,{wb:'lamp',exp:1.0,noise:.13,focus:Math.min(4,spd*3)})});
  SHOT={kind:'rec',sec:4+(t-t0),date:D_18c,bat:.31}}
// ---------- maceta: escarba en la tierra: 19 cápsulas marrones, todas abiertas, vacías ----------
function pupa(x,cx,cy,ang,L,o={}){const w=L*.42;x.save();x.translate(cx,cy);x.rotate(ang);
  x.save();x.filter=`blur(${Math.max(2,L*.06)|0}px)`;x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(L*.06,L*.1,L*.52,w*.6,0,0,TAU);x.fill();x.restore();
  const body=()=>{x.beginPath();if(o.open){x.moveTo(L*.42,-w*.46);x.bezierCurveTo(L*.1,-w*.62,-L*.5,-w*.55,-L*.5,0);x.bezierCurveTo(-L*.5,w*.55,L*.1,w*.62,L*.42,w*.46);x.closePath()}else x.ellipse(0,0,L*.5,w*.5,0,0,TAU)};
  const gr=x.createLinearGradient(0,-w*.5,0,w*.5);gr.addColorStop(0,'rgb(118,56,30)');gr.addColorStop(.3,'rgb(150,76,42)');gr.addColorStop(.65,'rgb(96,42,22)');gr.addColorStop(1,'rgb(46,20,10)');x.fillStyle=gr;body();x.fill();
  x.save();body();x.clip();x.strokeStyle='rgba(50,20,10,.45)';x.lineWidth=Math.max(1,L*.015);for(let i=1;i<11;i++){const px=-L*.5+L*i/11;x.beginPath();x.moveTo(px,-w*.6);x.quadraticCurveTo(px+L*.03,0,px,w*.6);x.stroke()}
  x.fillStyle='rgba(255,230,200,.3)';x.beginPath();x.ellipse(-L*.05,-w*.22,L*.32,w*.06,0,0,TAU);x.fill();for(let i=0;i<14;i++){x.fillStyle=`rgba(${40+hash(i)*30|0},${28+hash(i)*20|0},18,.9)`;x.beginPath();x.arc((hash(i*3.3)-.5)*L*.8,(hash(i*4.4)-.5)*w*.8,L*(.01+.015*hash(i*5.5)),0,TAU);x.fill()}x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-L*.12,-w*.24,L*.08,w*.03,0,0,TAU);x.fill();x.restore();
  if(o.open){x.fillStyle='rgb(22,10,6)';x.beginPath();x.ellipse(L*.42,0,L*.06,w*.44,0,0,TAU);x.fill();x.strokeStyle='rgba(200,120,70,.6)';x.lineWidth=Math.max(1,L*.02);x.stroke();
    x.fillStyle='rgba(230,220,200,.35)';x.beginPath();x.ellipse(L*.36,w*.12,L*.05,w*.12,0,0,TAU);x.fill()}
  x.strokeStyle='rgba(40,16,8,.6)';x.lineWidth=Math.max(1,L*.015);body();x.stroke();
  // los espiráculos de la larva que fue, en la punta de atrás
  x.fillStyle='rgba(30,12,6,.8)';x.beginPath();x.arc(-L*.47,0,w*.12,0,TAU);x.fill();x.restore()}
function capPiece(x,cx,cy,ang,L){x.save();x.translate(cx,cy);x.rotate(ang);x.fillStyle='rgb(140,64,32)';x.beginPath();x.ellipse(0,0,L*.12,L*.2,0,-PI/2,PI/2);x.fill();x.strokeStyle='rgba(40,16,8,.7)';x.lineWidth=2;x.stroke();x.restore()}
const PUP=(()=>{const P=[];let i=0;while(P.length<19&&i<500){i++;const a=hash(i*2.7)*TAU,d=Math.sqrt(hash(i*3.9))*300,px=WW/2+Math.cos(a)*d*1.15,py=WH/2+80+Math.sin(a)*d;if(P.some(p=>Math.hypot(p.x-px,p.y-py)<95))continue;P.push({x:px,y:py,a:hash(i*5.1)*TAU,L:96+hash(i*6.2)*20,i:P.length})}return P})();
let W_SOIL=null,W_DUG=null;
function soilTex(x,seed,dark){x.fillStyle=dark?'rgb(30,20,14)':'rgb(52,36,26)';x.fillRect(0,0,WW,WH);for(let i=0;i<46000;i++){const px=hash(i*.731+seed)*WW,py=hash(i*1.917+seed)*WH,r=1.5+hash(i*2.9+seed)*7,k=hash(i*3.7+seed);
  x.fillStyle=k<.035?'rgba(236,232,222,.95)':k<.05?'rgba(150,110,70,.9)':`rgba(${(dark?18:30)+k*70|0},${(dark?12:20)+k*46|0},${(dark?8:14)+k*32|0},.92)`;x.beginPath();x.ellipse(px,py,r,r*(.55+.45*hash(i+seed)),hash(i*5+seed)*3,0,TAU);x.fill()}
  for(let i=0;i<40;i++){x.strokeStyle=`rgba(200,170,120,${.25+.25*hash(i+seed)})`;x.lineWidth=1.5+hash(i*3)*2;x.beginPath();let px=hash(i*7.7+seed)*WW,py=hash(i*8.8+seed)*WH;x.moveTo(px,py);for(let k=0;k<6;k++){px+=(hash(i*9+k)-.5)*120;py+=(hash(i*11+k)-.5)*120;x.lineTo(px,py)}x.stroke()}}
function worldSoil(){if(W_SOIL)return W_SOIL;const [c,x]=OFF(WW,WH);soilTex(x,1,0);
  // el borde de la maceta arriba a la izquierda
  x.save();x.lineWidth=110;x.strokeStyle='rgb(176,92,58)';x.beginPath();x.arc(WW*1.05,WH*.95,WH*1.02,PI*1.04,PI*1.47);x.stroke();x.lineWidth=20;x.strokeStyle='rgba(255,210,180,.3)';x.beginPath();x.arc(WW*1.05,WH*.95,WH*1.02-30,PI*1.04,PI*1.47);x.stroke();x.restore();
  const vg=x.createRadialGradient(WW/2,WH/2,300,WW/2,WH/2,1500);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=vg;x.fillRect(0,0,WW,WH);W_SOIL=c;return c}
function worldDug(){if(W_DUG)return W_DUG;const [c,x]=OFF(WW,WH);soilTex(x,7,1);PUP.forEach(p=>{pupa(x,p.x,p.y,p.a,p.L,{open:1});if(p.i%3===0)capPiece(x,p.x+Math.cos(p.a)*p.L*.75,p.y+Math.sin(p.a)*p.L*.75+20,p.a+.8,p.L)});W_DUG=c;return c}
// el hoyo que va abriendo con los dedos
function dugPath(x,k){const P=[];for(let i=0;i<48;i++){const a=i/48*TAU,m=1+.22*(vn(i/48*6,4)-.5)*2;P.push([WW/2+Math.cos(a)*420*k*m*1.15,WH/2+80+Math.sin(a)*400*k*m])}smoothPath(x,P);return P}
const PT=WW/2+110,PY0=WH/2+180;
function potShot(g,t){const t0=LT(9),hold=PUP[4];phoneShot(g,t,'pot',t0,{world:worldSoil,rec:{sec0:8,date:D_27,bat:.52},
  cam:v=>({x:WW/2+lerp(40,0,ez(v,0,3)),y:WH/2+lerp(120,60,ez(v,0,3)),z:lerp(1.25,1.75,ez(v,2.4,4.8)),r:.04,sh:1}),
  draw:(x,v)=>{const k=ez(v,.8,3.2);
    if(k>0){x.save();dugPath(x,k);x.clip();x.drawImage(worldDug(),0,0);rgrad(x,WW/2,WH/2+80,520*k,[[.6,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.65)']]);x.restore();
      // la tierra amontonada en el borde
      const P=dugPath(x,k);x.lineWidth=60;x.strokeStyle='rgba(40,26,18,.9)';x.stroke();for(let i=0;i<120;i++){const p=P[(i*7)%48],r=6+hash(i*3.3)*16;x.fillStyle=`rgba(${50+hash(i)*40|0},${34+hash(i)*24|0},${24+hash(i)*16|0},.95)`;x.beginPath();x.arc(p[0]+(hash(i*5)-.5)*90,p[1]+(hash(i*6)-.5)*90,r,0,TAU);x.fill()}}
    // los dedos que escarban; luego cogen una y la acercan
    const pick=ez(v,4.9,6.2),a=ez(v,.3,.9)*(1-ez(v,3.4,4.0));
    if(a>0){const sw=Math.sin(v*7)*28*(v>.9&&v<3.4?1:0);finger(x,WW/2+620,WH+700,lerp(WW/2+500,WW/2+180,a)+sw,lerp(WH+200,WH/2+330,a),70,{sx:24,sy:30,sa:.5,blood:0});finger(x,WW/2+820,WH+600,lerp(WW/2+700,WW/2+380,a)+sw*.8,lerp(WH+300,WH/2+420,a),66,{sx:24,sy:30,sa:.5})}
    if(v>4.6){const b=ez(v,4.6,4.9)*(1-0);finger(x,WW/2+900,WH+600,lerp(WW+200,hold.x+60,b),lerp(WH+300,hold.y+40,b),70,{sx:24,sy:30,sa:.5})}},
  post:(x,v)=>{torch(x,.7);if(v>4.9){const k=ez(v,4.9,6.4),s=lerp(260,1150,k),px=lerp(W*.62,W*.5,k),py=lerp(H*.62,H*.5,k);x.save();x.filter=`blur(${lerp(1,4,k)|0}px)`;
      finger(x,px+700,py+1100,px+90,py+120,lerp(60,200,k),{sx:40,sy:60,sa:.5});pupa(x,px,py,-.35,s,{open:1});x.restore()}},
  look:v=>({wb:'lamp',exp:1.05,noise:.12,focus:v>6.2?.8:0})})}
// ---------- moscas: en el cristal de la ventana, de noche; azul metálico, la cara naranja ----------
let W_WIN=null;
function nightBokeh(x,w,h,seed,n=60){const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgb(10,14,30)');gr.addColorStop(.6,'rgb(20,22,40)');gr.addColorStop(1,'rgb(36,28,30)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  for(let i=0;i<n;i++){const px=hash(seed+i*1.3)*w,py=h*(.35+.65*hash(seed+i*2.9)),r=20+hash(seed+i*4.1)*70,c=[[255,190,110],[255,220,160],[160,200,255],[255,120,80]][(hash(seed+i*5.7)*4)|0];
    const g2=x.createRadialGradient(px,py,0,px,py,r);g2.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${.25+.35*hash(i)})`);g2.addColorStop(.8,`rgba(${c[0]},${c[1]},${c[2]},${.12+.12*hash(i)})`);g2.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`);x.fillStyle=g2;x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}}
function worldWin(){if(W_WIN)return W_WIN;const [c,x]=OFF(WW,WH);const [b,bx]=OFF(WW,WH);nightBokeh(bx,WW,WH,3,70);x.filter='blur(10px)';x.drawImage(b,0,0);x.filter='none';
  // reflejos del cuarto en el cristal (la lámpara), polvo y cagaditas de mosca
  rgrad(x,WW*.25,WH*.3,520,[[0,'rgba(255,200,140,.16)'],[1,'rgba(255,200,140,0)']]);x.fillStyle='rgba(255,255,255,.05)';x.fillRect(0,WH*.62,WW,10);
  for(let i=0;i<900;i++){x.fillStyle=`rgba(200,200,190,${.05+.1*hash(i*3.1)})`;x.fillRect(hash(i*1.7)*WW,hash(i*2.3)*WH,1.5+hash(i)*2,1.5+hash(i*5)*2)}
  for(let i=0;i<160;i++){const px=WW*.3+hash(i*7.1)*WW*.6,py=hash(i*8.3)*WH;x.fillStyle=`rgba(30,26,20,${.5+.4*hash(i)})`;x.beginPath();x.arc(px,py,1.5+hash(i*9)*3,0,TAU);x.fill()}
  // condensación abajo
  for(let i=0;i<500;i++){const py=WH*.86+hash(i*4.4)*WH*.14,px=hash(i*3.3)*WW,r=2+hash(i*5.5)*7;x.fillStyle='rgba(200,210,230,.12)';x.beginPath();x.arc(px,py,r,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.arc(px-r*.3,py-r*.3,r*.3,0,TAU);x.fill()}
  // el marco blanco a la izquierda, con la manilla
  const gr=x.createLinearGradient(0,0,260,0);gr.addColorStop(0,'rgb(170,170,166)');gr.addColorStop(.5,'rgb(228,226,220)');gr.addColorStop(.85,'rgb(190,188,182)');gr.addColorStop(1,'rgb(110,110,106)');x.fillStyle=gr;x.fillRect(0,0,260,WH);
  x.fillStyle='rgb(200,198,192)';rr(x,70,1260,110,300,30);x.fill();x.fillStyle='rgba(255,255,255,.5)';rr(x,84,1275,30,270,14);x.fill();W_WIN=c;return c}
const FLIES=[{p:[[900,1500],[940,1380],[980,1250]],a0:-1.6,s:150,ph:0},{p:[[620,900],[700,960],[760,1000]],a0:.6,s:140,ph:.3},{p:[[1200,700],[1180,820],[1150,900]],a0:1.8,s:150,ph:.6},{p:[[520,1900],[560,1800],[580,1720]],a0:-1.4,s:145,ph:.9},
  {p:[[1300,1900],[1260,2000],[1240,2100]],a0:2.0,s:138,ph:.2},{p:[[1000,480],[1060,520],[1120,560]],a0:.5,s:146,ph:.7},{p:[[400,1300],[400,1300],[400,1300]],a0:-.3,s:150,ph:.5,groom:1}];
function flyAt(F,v){const k=F.groom?0:(v*.18+F.ph)%1,i=k<.5?0:1,f=(k-.5*i)*2,a=F.p[i],b=F.p[i+1];return [lerp(a[0],b[0],f),lerp(a[1],b[1],f),Math.atan2(b[1]-a[1],b[0]-a[0])||F.a0]}
function flyShot(g,t){const t0=LT(10),FX=FLIES[0];phoneShot(g,t,'fly',t0,{world:worldWin,rec:{sec0:5,date:D_27b,bat:.5},
  cam:v=>{const p=flyAt(FX,v);return {x:lerp(WW/2+60,p[0],ez(v,.8,2.6)),y:lerp(WH/2,p[1],ez(v,.8,2.6)),z:lerp(1.05,2.8,ez(v,.8,3.2)),r:.05,sh:1}},
  draw:(x,v)=>{FLIES.forEach((F,i)=>{const [px,py,a]=flyAt(F,v);const walk=!F.groom&&Math.floor(v*3+i)%3!==0;flyDorsal(x,px,py,a+.25*Math.sin(v*1.3+i),F.s,{walk,ph:v*(walk?4:0),wing:.28+.04*Math.sin(v*20)*(i===2?1:0)});
    if(F.groom){x.save();x.translate(px,py);x.rotate(a);x.strokeStyle='rgb(14,14,16)';x.lineWidth=F.s*.025;const r=Math.sin(v*18)*.08*F.s;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(F.s*.18,sd*F.s*.05);x.lineTo(F.s*.4+r*sd,sd*F.s*.02);x.stroke()});x.restore()}})},
  look:v=>({wb:'lamp',exp:1.1,noise:.14,focus:1.4*(1-ez(v,2.2,3.0))})})}
// ---------- ventana: abierta toda la semana; las moscas salen a la calle ----------
let W_OPEN=null;
function worldOpen(){if(W_OPEN)return W_OPEN;const [c,x]=OFF(WW,WH);const [b,bx]=OFF(WW,WH);nightBokeh(bx,WW,WH,11,50);
  // la calle: las fachadas de enfrente con ventanas encendidas y una farola
  for(let i=0;i<5;i++){const x0=i*360-80,top=700+hash(i*3.3)*400;bx.fillStyle=`rgb(${24+i*3},${22+i*2},${30+i*2})`;bx.fillRect(x0,top,340,WH-top);for(let r=0;r<8;r++)for(let k=0;k<3;k++){if(hash(i*31+r*7+k)>.6){const cool=hash(i*7+r*3+k)>.8;bx.fillStyle=cool?`rgba(120,160,255,${.3+.3*hash(i+r)})`:`rgba(255,${180+hash(r+k)*40|0},110,${.3+.4*hash(i+r)})`;bx.fillRect(x0+40+k*100,top+70+r*150,46,76);bx.fillStyle='rgba(0,0,0,.25)';for(let l=0;l<5;l++)bx.fillRect(x0+40+k*100,top+76+r*150+l*15,46,4)}}}
  x.filter='blur(8px)';x.drawImage(b,0,0);x.filter='none';
  x.fillStyle='rgb(14,14,18)';x.fillRect(812,1400,12,1300);x.fillRect(760,1376,70,14);rgrad(x,770,1360,520,[[0,'rgba(255,200,120,.55)'],[.4,'rgba(255,170,90,.18)'],[1,'rgba(255,170,90,0)']]);x.fillStyle='rgb(255,240,210)';x.beginPath();x.ellipse(770,1392,34,14,0,0,TAU);x.fill();x.fillStyle='rgb(18,18,22)';x.beginPath();x.moveTo(722,1392);x.quadraticCurveTo(730,1350,770,1346);x.quadraticCurveTo(810,1350,818,1392);x.closePath();x.fill();x.fillRect(816,1372,14,14);
  // el marco de la ventana (lo de cerca), la hoja abierta hacia dentro con su cristal y la cortina
  x.fillStyle='rgb(214,212,206)';x.fillRect(0,0,WW,150);x.fillRect(0,WH-260,WW,260);x.fillRect(0,0,120,WH);x.fillRect(WW-120,0,120,WH);
  x.fillStyle='rgba(0,0,0,.25)';x.fillRect(120,150,WW-240,30);x.save();x.beginPath();x.moveTo(WW-120,150);x.lineTo(WW-520,330);x.lineTo(WW-520,WH-480);x.lineTo(WW-120,WH-260);x.closePath();x.fillStyle='rgba(200,200,196,.98)';x.fill();
  x.beginPath();x.moveTo(WW-170,230);x.lineTo(WW-470,370);x.lineTo(WW-470,WH-520);x.lineTo(WW-170,WH-330);x.closePath();x.fillStyle='rgba(40,40,56,.85)';x.fill();rgrad(x,WW-320,900,300,[[0,'rgba(255,200,150,.25)'],[1,'rgba(255,200,150,0)']]);x.restore();
  for(let i=0;i<9;i++){const x0=-20+i*22;const gr=x.createLinearGradient(x0,0,x0+40,0);gr.addColorStop(0,'rgba(230,226,214,.0)');gr.addColorStop(.5,'rgba(236,232,220,.85)');gr.addColorStop(1,'rgba(200,196,186,.0)');x.fillStyle=gr;x.fillRect(x0,0,40,WH)}W_OPEN=c;return c}
const OUTF=Array.from({length:44},(_,i)=>({a:hash(i*3.7)*TAU,r:50+hash(i*4.3)*190,sp:(hash(i*8.1)>.5?1:-1)*(1.5+hash(i*5.1)*2.5),ph:hash(i*6.7)*TAU,e:.5+hash(i*9.3)*.5}));
function windowShot(g,t){const t0=LT(11);phoneShot(g,t,'win',t0,{world:worldOpen,rec:{sec0:9,date:D_27c,bat:.49},
  cam:v=>({x:lerp(WW/2,780,ez(v,1.2,5.5)),y:lerp(WH/2,1420,ez(v,1.2,5.5)),z:lerp(1.05,2.6,ez(v,1.2,5.6)),r:.02,sh:1.1}),
  draw:(x,v)=>{// las que salen por la ventana y las que dan vueltas a la farola
    for(let i=0;i<5;i++){const k=clamp((v-i*.5)/1.6);if(k<=0||k>=1)continue;const px=lerp(300+i*120,700+i*90,k),py=lerp(1300+i*80,900-i*60,k)+Math.sin(k*12+i)*40,s=lerp(60,14,k);x.save();x.filter=`blur(${lerp(6,1,k)|0}px)`;x.fillStyle='rgba(10,12,14,.9)';x.beginPath();x.ellipse(px,py,s,s*.6,Math.sin(i),0,TAU);x.fill();x.restore()}
    OUTF.forEach((f,i)=>{const a=f.a+v*f.sp+Math.sin(v*3+f.ph)*.4,a2=a-.025*f.sp,px=770+Math.cos(a)*f.r,py=1400+Math.sin(a*1.3+f.ph)*f.r*f.e,qx=770+Math.cos(a2)*f.r,qy=1400+Math.sin(a2*1.3+f.ph)*f.r*f.e,d=Math.hypot(px-770,py-1400);x.lineCap='round';x.strokeStyle=d<70?'rgba(20,16,14,.85)':`rgba(255,228,186,${(.35+.4*hash(i))*clamp(1.4-d/260)})`;x.lineWidth=3.5+1.5*hash(i*3);x.beginPath();x.moveTo(qx,qy);x.lineTo(px+.01,py);x.stroke()})},
  look:v=>({wb:'night',exp:1.12,noise:.16,blocks:.12})})}
