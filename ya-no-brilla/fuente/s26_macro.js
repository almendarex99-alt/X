// ================== PRIMEROS PLANOS CON LA VIDEOCÁMARA (B/N): la caja del rastro, el trozo de mandíbula, el contenedor ==================
// Se pinta el mundo una vez (caché grande) y cada fotograma se mira con la cámara en la mano (handCam) y el filtro de la videocámara.
const [MAC,mcx]=OFF(W,H);
// un reloj viejo de cerca: caja gastada, esfera amarillenta con craquelado, números de radio ya muertos (pasta oscura y cuarteada)
function oldWatch(x,X,Y,r,o={}){const sd=o.seed||1;x.save();x.translate(X,Y);x.rotate(o.rot||0);
  x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(r*.14,r*.18,r*1.2,r*1.16,0,0,TAU);x.fill();
  if(o.kind==='p'){x.fillStyle=gy(150);x.fillRect(-r*.12,-r*1.34,r*.24,r*.28);x.strokeStyle=gy(176);x.lineWidth=r*.07;x.beginPath();x.arc(0,-r*1.46,r*.2,0,TAU);x.stroke();
    x.strokeStyle=gy(120);x.lineWidth=r*.035;x.setLineDash([r*.06,r*.04]);x.beginPath();x.moveTo(0,-r*1.66);x.bezierCurveTo(r*.5,-r*2.4,r*1.6,-r*2.2,r*1.9,-r*1.5);x.stroke();x.setLineDash([])}
  else{x.fillStyle=gy(50);[-1,1].forEach(s=>{x.beginPath();x.moveTo(-r*.52,s*r*.86);x.lineTo(-r*.5,s*r*2.7);x.lineTo(r*.5,s*r*2.7);x.lineTo(r*.52,s*r*.86);x.closePath();x.fill()});
    x.strokeStyle=gy(28);x.lineWidth=1.6;for(let i=0;i<12;i++){const s=i<6?-1:1,yy=s*r*(1.0+hash(sd+i)*1.6);x.beginPath();x.moveTo(-r*.46,yy);x.lineTo(-r*.1+hash(i*3)*r*.45,yy+r*.05);x.stroke()}
    x.strokeStyle=gy(86);x.lineWidth=2;[-1,1].forEach(s=>{x.beginPath();x.moveTo(-r*.44,s*r*.96);x.lineTo(-r*.43,s*r*2.62);x.moveTo(r*.44,s*r*.96);x.lineTo(r*.43,s*r*2.62);x.stroke()})}
  const cg=x.createRadialGradient(-r*.3,-r*.35,r*.2,0,0,r*1.12);cg.addColorStop(0,gy(206));cg.addColorStop(.7,gy(128));cg.addColorStop(1,gy(78));x.fillStyle=cg;x.beginPath();x.arc(0,0,r*1.1,0,TAU);x.fill();x.strokeStyle=gy(58);x.lineWidth=r*.03;x.stroke();
  const d0=o.dial??212,dg=x.createRadialGradient(-r*.2,-r*.2,r*.1,0,0,r*.92);dg.addColorStop(0,gy(d0));dg.addColorStop(1,gy(d0-40));x.fillStyle=dg;x.beginPath();x.arc(0,0,r*.92,0,TAU);x.fill();
  x.save();x.beginPath();x.arc(0,0,r*.92,0,TAU);x.clip();
  for(let i=0;i<14;i++){const a=hash(sd+i*2.3)*TAU,d=hash(sd+i*4.1)*r*.8,q=r*(.05+.16*hash(i*1.9)),cx=Math.cos(a)*d,cy=Math.sin(a)*d;const gr=x.createRadialGradient(cx,cy,0,cx,cy,q);gr.addColorStop(0,gy(110,.35));gr.addColorStop(1,gy(110,0));x.fillStyle=gr;x.fillRect(cx-q,cy-q,q*2,q*2)}
  x.strokeStyle=gy(104,.5);x.lineWidth=.9;for(let i=0;i<30;i++){let px=(hash(sd+i*3.3)-.5)*r*1.8,py=(hash(sd+i*5.7)-.5)*r*1.8;x.beginPath();x.moveTo(px,py);for(let j=0;j<4;j++){px+=(hash(i*7+j+sd)-.5)*r*.3;py+=(hash(i*11+j+sd)-.5)*r*.3;x.lineTo(px,py)}x.stroke()}
  x.strokeStyle=gy(66);x.lineWidth=Math.max(1,r*.012);x.beginPath();x.arc(0,0,r*.86,0,TAU);x.stroke();for(let i=0;i<60;i++){const a=i/60*TAU;x.beginPath();x.moveTo(Math.cos(a)*r*.82,Math.sin(a)*r*.82);x.lineTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86);x.stroke()}
  x.font=`${Math.round(r*.36)}px Anton`;x.textAlign='center';x.textBaseline='middle';
  for(let i=1;i<=12;i++){const a=i/12*TAU-PI/2,nx=Math.cos(a)*r*.63,ny=Math.sin(a)*r*.63,nc=gy((o.numc??84)+(hash(sd+i)-.5)*24);
    if(o.kind==='p'||i%3===0){x.fillStyle=nc;x.fillText(String(i),nx,ny)}else{x.save();x.translate(nx,ny);x.rotate(a+PI/2);x.fillStyle=nc;x.beginPath();rr(x,-r*.05,-r*.12,r*.1,r*.24,r*.045);x.fill();x.restore()}
    x.strokeStyle=gy(36,.55);x.lineWidth=.8;x.beginPath();x.moveTo(nx-r*.07,ny-r*.03);x.lineTo(nx,ny+r*.01);x.lineTo(nx+r*.06,ny+r*.05);x.stroke();
    if(hash(sd+i*9)>.6){x.fillStyle=gy(d0-20);x.beginPath();x.arc(nx+(hash(i)-.5)*r*.1,ny+(hash(i*2)-.5)*r*.1,r*.025,0,TAU);x.fill()}}
  x.textBaseline='alphabetic';x.restore();
  const ah=hash(sd)*TAU-PI/2,am=hash(sd*2.3)*TAU-PI/2;[[ah,r*.5,r*.08],[am,r*.76,r*.058]].forEach(([a,L,w])=>{x.save();x.rotate(a);x.fillStyle=gy(34);x.beginPath();x.moveTo(-r*.08,0);x.lineTo(L*.4,-w);x.lineTo(L,0);x.lineTo(L*.4,w);x.closePath();x.fill();x.fillStyle=gy(92);x.beginPath();x.moveTo(L*.14,0);x.lineTo(L*.42,-w*.55);x.lineTo(L*.84,0);x.lineTo(L*.42,w*.55);x.closePath();x.fill();x.restore()});
  x.fillStyle=gy(36);x.beginPath();x.arc(0,0,r*.05,0,TAU);x.fill();
  x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.ellipse(-r*.32,-r*.4,r*.52,r*.17,-.65,0,TAU);x.fill();
  if(hash(sd*7)>.45){x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.4;x.beginPath();x.moveTo(-r*.75,r*.22);x.lineTo(-r*.1,r*.05);x.lineTo(r*.32,r*.52);x.moveTo(-r*.1,r*.05);x.lineTo(r*.1,-r*.5);x.stroke()}
  x.restore()}
// ---------- la caja del rastro, de cerca (mundo 1400 × 2000) ----------
let BXC=null;
function boxWorld(){if(BXC)return BXC;const [c,x]=OFF(1400,2000);
  x.fillStyle=gy(54);x.fillRect(0,0,1400,2000);for(let i=0;i<300;i++){x.strokeStyle=gy(40+hash(i)*30,.5);x.lineWidth=1;const y=hash(i*3.1)*2000;x.beginPath();x.moveTo(0,y);x.lineTo(1400,y+(hash(i)-.5)*30);x.stroke()}
  // la caja: paredes de cartón, fondo con periódico arrugado
  const O=[[90,140],[1310,140],[1310,1860],[90,1860]],I=[[180,240],[1220,240],[1220,1760],[180,1760]];
  const wall=(a,b,c2,d,g0)=>{x.fillStyle=gy(g0);poly(x,[a,b,c2,d]);x.fill()};
  wall(O[0],O[1],I[1],I[0],168);wall(O[1],O[2],I[2],I[1],132);wall(O[2],O[3],I[3],I[2],110);wall(O[3],O[0],I[0],I[3],150);
  x.strokeStyle=gy(90,.5);x.lineWidth=2;for(let i=0;i<40;i++){const t=hash(i*1.3);x.beginPath();x.moveTo(lerp(90,1310,t),140+hash(i)*12);x.lineTo(lerp(180,1220,t),240);x.stroke()}
  x.fillStyle=gy(196);poly(x,I);x.fill();
  x.save();poly(x,I);x.clip();x.fillStyle=gy(70,.8);for(let k=0;k<9;k++){const X=200+(k%3)*340,Y=270+Math.floor(k/3)*500;x.font='700 34px EBG';x.fillStyle=gy(60,.75);x.fillText('▬▬▬ ▬▬▬▬',X,Y+30);fakeText(x,X,Y+60,300,12,26,k*7+3,0,gy(80,.7))}
  for(let i=0;i<46;i++){const X=180+hash(i*2.1)*1040,Y=240+hash(i*3.7)*1520,a=hash(i*5.3)*PI;x.strokeStyle=gy(120,.55);x.lineWidth=2+hash(i)*3;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*(80+hash(i*9)*200),Y+Math.sin(a)*(80+hash(i*9)*200));x.stroke();x.strokeStyle=gy(240,.4);x.lineWidth=1.5;x.beginPath();x.moveTo(X+3,Y+3);x.lineTo(X+3+Math.cos(a)*(60+hash(i*9)*160),Y+3+Math.sin(a)*(60+hash(i*9)*160));x.stroke()}
  x.restore();
  // sombra de las paredes
  const sg=x.createLinearGradient(0,240,0,420);sg.addColorStop(0,'rgba(0,0,0,.45)');sg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg;x.fillRect(180,240,1040,180);
  const sg2=x.createLinearGradient(1220,0,1080,0);sg2.addColorStop(0,'rgba(0,0,0,.35)');sg2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg2;x.fillRect(1080,240,140,1520);
  // los relojes
  BXW2.forEach(w=>oldWatch(x,w.X,w.Y,w.r,w));
  BXC=c;return c}
const BXW2=[[330,420,120,'p',.3],[690,380,104,'w',-.5],[1020,450,118,'p',2.1],[420,800,108,'w',1.2],[790,760,132,'p',-.2],[1080,880,98,'w',.7],[300,1160,126,'p',2.8],[660,1170,110,'w',-1.1],[1000,1240,124,'p',.9],[420,1530,104,'w',.4],[760,1560,118,'p',-2.4],[1060,1600,100,'w',1.6]].map(([X,Y,r,kind,rot],i)=>({X,Y,r,kind,rot,seed:31+i*3,dial:206+(hash(i*4.4)-.5)*20,numc:80+hash(i*2.2)*20}));
function boxCloseShot(g,t){const u=t-LT(1)-RS_CUT,off=.0;const S=boxWorld();
  const c=kf25I(u,[[0,640,880,1.14],[1.5,760,1000,1.2],[3.4,700,1060,1.26]]);
  mcx.setTransform(1,0,0,1,0,0);mcx.fillStyle='#000';mcx.fillRect(0,0,W,H);mcx.save();handCam(mcx,{x:c[0],y:c[1],z:c[2],sh:.9},t);mcx.drawImage(S,0,0);mcx.restore();
  // se apaga la luz: nada brilla
  const OFFT=1.62,dk=u<OFFT?0:clamp((u-OFFT)/.12);if(dk>0){mcx.fillStyle=`rgba(0,0,0,${.93*dk})`;mcx.fillRect(0,0,W,H);
    // un poco de la calle por la persiana (de lado) y nada más
    const gr=mcx.createLinearGradient(W,0,0,H*.6);gr.addColorStop(0,gy(255,.05*dk));gr.addColorStop(1,gy(255,0));mcx.fillStyle=gr;mcx.fillRect(0,0,W,H)}
  camcorder(g,MAC,t,{focus:u<.25?(.25-u)*14:0,noise:.13+.2*dk,gain:dk*.5,br:1+dk*.6,con:1.16});
  SHOT={kind:'rec',counter:`0:0${7}:${pad2(12+Math.floor(u))}`,date:'29 NOV 2026'}}
// ---------- el trozo de mandíbula sobre la alfombrilla, de día y muy de cerca (mundo 1080 × 1920) ----------
let JWC=null;
const JWB=[[-360,-60],[-250,-96],[-100,-112],[60,-106],[200,-92],[330,-52],[352,-12],[322,20],[358,60],[318,102],[180,142],[0,158],[-180,142],[-330,102],[-356,62],[-328,30],[-372,-10]];
function jawWorld(){if(JWC)return JWC;const [c,x]=OFF(W,H);
  // la alfombrilla de goma: estrías finas y polvo
  x.fillStyle=gy(46);x.fillRect(0,0,W,H);for(let y=0;y<H;y+=9){x.fillStyle=gy(58,.7);x.fillRect(0,y,W,3)}for(let i=0;i<900;i++){x.fillStyle=gy(hash(i)>.5?120:20,.25+hash(i*3)*.3);x.fillRect(hash(i*1.7)*W,hash(i*2.9)*H,1.5,1.5)}
  x.save();x.translate(540,1010);x.rotate(-.12);
  // la mancha (sangre negra, brillante) debajo y alrededor
  x.fillStyle=gy(10,.96);x.beginPath();for(let i=0;i<=48;i++){const a=i/48*TAU,r=(400+70*vn(i*.5,3)+40*hash(i))*1,X=Math.cos(a)*r*1.05,Y=Math.sin(a)*r*.62+40;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath();x.fill();
  for(let i=0;i<22;i++){const a=hash(i*3.3)*TAU,d=470+hash(i*5.1)*150,r=6+hash(i)*22;x.beginPath();x.ellipse(Math.cos(a)*d*1.05,Math.sin(a)*d*.62+40,r,r*.7,a,0,TAU);x.fill()}
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2.2;for(let i=0;i<14;i++){const a=hash(i*7.7)*TAU,d=200+hash(i*2.9)*220;x.beginPath();x.arc(Math.cos(a)*d,Math.sin(a)*d*.6+40,10+hash(i)*30,a,a+.6+hash(i*4)*.8);x.stroke()}
  // el hueso: un trozo curvo del cuerpo de la mandíbula, roto por los dos lados
  const bone=()=>{x.beginPath();x.moveTo(-350,-50);x.bezierCurveTo(-220,-95,-60,-108,60,-104);x.bezierCurveTo(180,-100,280,-78,335,-48);x.lineTo(352,-20);x.lineTo(330,4);x.lineTo(360,30);x.lineTo(338,58);x.lineTo(350,86);
    x.bezierCurveTo(250,140,80,165,-40,160);x.bezierCurveTo(-180,155,-290,130,-345,92);x.lineTo(-330,66);x.lineTo(-366,40);x.lineTo(-340,10);x.lineTo(-372,-18);x.closePath()};
  x.save();x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=34;x.shadowOffsetY=18;bone();x.fillStyle=gy(186);x.fill();x.restore();
  x.save();bone();x.clip();
  const bg=x.createLinearGradient(0,-110,0,165);bg.addColorStop(0,gy(196));bg.addColorStop(.45,gy(170));bg.addColorStop(1,gy(96));x.fillStyle=bg;x.fillRect(-400,-130,800,310);
  // textura de hueso: vetas finas en horizontal y miles de poros diminutos
  for(let i=0;i<120;i++){const Y=-100+hash(i*1.9)*250,X=(hash(i*3.1)-.5)*700;x.strokeStyle=gy(hash(i)>.5?215:120,.25);x.lineWidth=1;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+40,Y+(hash(i*7)-.5)*8,X+80+hash(i*5)*120,Y+(hash(i*9)-.5)*10);x.stroke()}
  for(let i=0;i<2600;i++){const X=(hash(i*1.31)-.5)*740,Y=-104+hash(i*2.71)*262,r=.5+Math.pow(hash(i*5.3),3)*3;x.fillStyle=gy(60+hash(i*7)*60,.5);x.fillRect(X,Y,r,r*.8)}
  // necrosis: hueso comido junto al borde de los dientes (cráteres irregulares, oscuros por dentro)
  for(let i=0;i<9;i++){const X=-290+hash(i*4.13)*580,Y=-78+hash(i*6.7)*60,r=10+hash(i*3.9)*16;x.save();x.translate(X,Y);x.beginPath();for(let j=0;j<=18;j++){const a=j/18*TAU,q=r*(.7+.5*vn(j*.9,i+5));j?x.lineTo(Math.cos(a)*q*1.3,Math.sin(a)*q*.75):x.moveTo(Math.cos(a)*q*1.3,Math.sin(a)*q*.75)}x.closePath();
    const cg=x.createRadialGradient(0,0,0,0,0,r*1.3);cg.addColorStop(0,gy(16));cg.addColorStop(.7,gy(50));cg.addColorStop(1,gy(110));x.fillStyle=cg;x.fill();x.restore()}
  // una ventana de hueso comido que deja ver la raíz del premolar
  x.save();x.translate(8,-28);x.beginPath();for(let j=0;j<=20;j++){const a=j/20*TAU,q=(.8+.35*vn(j*.8,3));j?x.lineTo(Math.cos(a)*34*q,Math.sin(a)*46*q):x.moveTo(Math.cos(a)*34*q,Math.sin(a)*46*q)}x.closePath();x.fillStyle=gy(20);x.fill();
  const rg=x.createLinearGradient(-16,0,16,0);rg.addColorStop(0,gy(120));rg.addColorStop(.45,gy(205));rg.addColorStop(1,gy(110));x.fillStyle=rg;x.beginPath();x.moveTo(-15,-50);x.lineTo(-9,36);x.quadraticCurveTo(0,46,9,36);x.lineTo(15,-50);x.closePath();x.fill();x.restore();
  // manchas pardas (grises) y sombra interior en los bordes
  for(let i=0;i<9;i++){const X=(hash(i*8.1)-.5)*620,Y=-30+hash(i*2.4)*140,r=34+hash(i)*60;const gr=x.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,gy(80,.32));gr.addColorStop(1,gy(80,0));x.fillStyle=gr;x.fillRect(X-r,Y-r,r*2,r*2)}
  x.save();x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=40;x.lineWidth=30;x.strokeStyle='rgba(0,0,0,.5)';bone();x.stroke();x.restore();
  // sangre negra que lo empapa por abajo (borde blando) — sin chorros rectos
  const bl=x.createLinearGradient(0,10,0,120);bl.addColorStop(0,'rgba(10,10,10,0)');bl.addColorStop(.35,'rgba(10,10,10,.75)');bl.addColorStop(1,'rgba(8,8,8,.96)');x.fillStyle=bl;x.beginPath();x.moveTo(-400,180);x.lineTo(-400,40);for(let i=0;i<=16;i++){const X=-400+i*50,Y=34+30*Math.sin(i*.9+.6)+22*vn(i*.7,9);x.quadraticCurveTo(X-25,Y+(hash(i*3.3)-.5)*12,X,Y)}x.lineTo(400,180);x.closePath();x.fill();
  // brillos húmedos (manchas suaves, no rayas)
  for(let i=0;i<12;i++){const X=(hash(i*9.3)-.5)*620,Y=70+hash(i*4.7)*70,r=8+hash(i)*18;const gr=x.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.beginPath();x.ellipse(X,Y,r*1.6,r*.5,-.1,0,TAU);x.fill()}
  // la médula esponjosa en los extremos rotos
  [[-344,26,34,62],[336,22,30,58]].forEach(([X,Y,rx,ry])=>{x.fillStyle=gy(70);x.beginPath();x.ellipse(X,Y,rx,ry,0,0,TAU);x.fill();for(let i=0;i<80;i++){x.fillStyle=gy(hash(i+X)>.45?150:22,.85);x.beginPath();x.arc(X+(hash(i*2.3+X)-.5)*rx*1.7,Y+(hash(i*3.7+X)-.5)*ry*1.7,1.2+hash(i*5)*3.5,0,TAU);x.fill()}});
  x.restore();
  // contorno fino
  x.strokeStyle=gy(70,.6);x.lineWidth=1.5;bone();x.stroke();
  // los dientes: una muela, un premolar suelto (se le ve la raíz), un alvéolo vacío y un diente roto
  const tooth=(X,Y,w,h,tilt,cusps,root,broken)=>{x.save();x.translate(X,Y);x.rotate(tilt);
    if(root){const rg=x.createLinearGradient(-w/2,0,w/2,0);rg.addColorStop(0,gy(120));rg.addColorStop(.4,gy(196));rg.addColorStop(1,gy(110));x.fillStyle=rg;x.beginPath();x.moveTo(-w*.38,4);x.lineTo(-w*.3,root);x.quadraticCurveTo(0,root+10,w*.3,root);x.lineTo(w*.38,4);x.closePath();x.fill()}
    const tg=x.createLinearGradient(-w/2,0,w/2,0);tg.addColorStop(0,gy(150));tg.addColorStop(.35,gy(236));tg.addColorStop(1,gy(132));x.fillStyle=tg;x.beginPath();x.moveTo(-w*.42,6);
    if(broken){x.lineTo(-w*.5,-h*.55);x.lineTo(-w*.15,-h*.4);x.lineTo(w*.05,-h*.75);x.lineTo(w*.48,-h*.45);x.lineTo(w*.42,6)}
    else{x.bezierCurveTo(-w*.56,-h*.4,-w*.5,-h*.9,-w*.38,-h);for(let k=0;k<cusps;k++){const x0=-w*.38+k*(w*.76/cusps),x1=x0+w*.76/cusps;x.quadraticCurveTo((x0+x1)/2,-h*1.12,x1,-h)}x.bezierCurveTo(w*.5,-h*.9,w*.56,-h*.4,w*.42,6)}
    x.closePath();x.fill();x.strokeStyle=gy(84,.75);x.lineWidth=1.6;x.stroke();
    x.strokeStyle=gy(118,.55);x.lineWidth=1;x.beginPath();x.moveTo(-w*.05,-h*.9);x.lineTo(w*.08,-h*.35);x.stroke();
    x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-w*.2,-h*.62,w*.07,h*.2,0,0,TAU);x.fill();x.restore()};
  // encía: tejido oscuro y blando a lo largo del borde de arriba, con hilos
  const gum=()=>{x.beginPath();x.moveTo(-336,-46);for(let i=0;i<=20;i++){const X=-336+i*664/20;x.lineTo(X,-100+10*Math.sin(i*.9)+(-.5+hash(i*2.7))*10+ (Math.abs(X)>280?20:0))}for(let i=20;i>=0;i--){const X=-336+i*664/20;x.lineTo(X,-74+12*hash(i*4.4)+(Math.abs(X)>280?20:0))}x.closePath()};
  tooth(-160,-96,112,74,-.05,3,0,0);tooth(4,-100,74,82,.16,2,40,0);tooth(252,-84,66,52,.12,1,0,1);
  x.fillStyle=gy(70);gum();x.fill();x.fillStyle=gy(14,.75);for(let i=0;i<12;i++){const X=-320+hash(i*5.9)*640;x.beginPath();x.ellipse(X,-80+hash(i)*8,8+hash(i*2)*16,5+hash(i*3)*5,0,0,TAU);x.fill()}
  x.strokeStyle=gy(76);x.lineWidth=2.5;for(let i=0;i<8;i++){const X=-300+hash(i*5.5)*600;x.beginPath();x.moveTo(X,-76);x.quadraticCurveTo(X+(hash(i)-.5)*30,-30,X+(hash(i*3)-.5)*40,5+hash(i*7)*45);x.stroke()}
  // el alvéolo vacío (donde estaba otro diente)
  x.fillStyle=gy(10);x.beginPath();x.ellipse(128,-90,30,13,0,0,TAU);x.fill();x.strokeStyle=gy(200,.6);x.lineWidth=1.5;x.stroke();
  for(let i=0;i<8;i++){const X=-300+hash(i*3.9)*600;x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(X,-84+hash(i)*10,2,0,TAU);x.fill()}
  x.restore();JWC=c;return c}
function jawMacroShot(g,t){const u=t-LT(10)-N4.macro,S=jawWorld();const c=kf25I(u,[[0,540,1000,1.08],[2.8,560,980,1.32]]);
  mcx.setTransform(1,0,0,1,0,0);mcx.fillStyle='#000';mcx.fillRect(0,0,W,H);mcx.save();handCam(mcx,{x:c[0],y:c[1],z:c[2],sh:.7},t);mcx.drawImage(S,0,0);
  // las pinzas del relojero que lo tocan
  const pk=ez(u,1.3,1.9),px=lerp(1300,760,pk),py=lerp(700,920,pk);mcx.save();mcx.translate(px,py);mcx.rotate(-2.55);const tg=mcx.createLinearGradient(0,-20,0,20);tg.addColorStop(0,gy(110));tg.addColorStop(.5,gy(225));tg.addColorStop(1,gy(90));mcx.fillStyle=tg;
  [[-1],[1]].forEach(([s])=>{mcx.beginPath();mcx.moveTo(0,s*3);mcx.lineTo(600,s*26);mcx.lineTo(600,s*12);mcx.lineTo(0,s*1);mcx.closePath();mcx.fill()});mcx.restore();
  mcx.restore();
  // la luz de la mañana por la persiana: bandas suaves
  mcx.save();mcx.globalCompositeOperation='multiply';for(let i=0;i<9;i++){mcx.fillStyle=`rgba(0,0,0,${.12+.05*(i%2)})`;mcx.save();mcx.translate(0,i*240-60);mcx.rotate(-.22);mcx.fillRect(-200,0,1600,110);mcx.restore()}mcx.restore();
  const foc=u<.6?(.6-u)*10:u>1.75&&u<2.05?2.2:0;camcorder(g,MAC,t,{focus:foc,noise:.12,con:1.2,br:1.04});
  SHOT={kind:'rec',counter:`0:41:${pad2(7+Math.floor(u))}`,date:'04 DIC 2026'}}
// ---------- el contenedor de la calle, de noche: la caja cae dentro, se cierra la tapa (mundo 1080 × 1920) ----------
let BNC=null;
function binWorld(){if(BNC)return BNC;const [c,x]=OFF(W,H);x.fillStyle=gy(14);x.fillRect(0,0,W,H);
  // bolsas de basura negras, brillantes
  for(let i=0;i<16;i++){const X=hash(i*3.1)*W,Y=500+hash(i*5.7)*1500,r=170+hash(i*2.2)*160;x.save();x.translate(X,Y);x.rotate(hash(i)*3);const gr=x.createRadialGradient(-r*.3,-r*.35,r*.05,0,0,r);gr.addColorStop(0,gy(96));gr.addColorStop(.35,gy(36));gr.addColorStop(1,gy(10));x.fillStyle=gr;x.beginPath();for(let j=0;j<=20;j++){const a=j/20*TAU,q=r*(.82+.22*hash(i*17+j));j?x.lineTo(Math.cos(a)*q,Math.sin(a)*q*.8):x.moveTo(Math.cos(a)*q,Math.sin(a)*q*.8)}x.closePath();x.fill();
    x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=3;for(let j=0;j<4;j++){x.beginPath();x.arc(-r*.2,-r*.2,r*(.3+j*.12),3.6+j*.2,4.4+j*.2);x.stroke()}x.restore()}
  x.fillStyle=gy(150,.7);x.save();x.translate(250,1500);x.rotate(.6);x.fillRect(-20,-90,40,180);x.restore();fakeText(x,640,1300,200,4,20,7,0,gy(170,.5));
  // las paredes del contenedor (perspectiva hacia abajo)
  x.fillStyle=gy(70);poly(x,[[0,0],[W,0],[W-150,260],[150,260]]);x.fill();x.fillStyle=gy(46);poly(x,[[0,0],[150,260],[150,H],[0,H]]);x.fill();poly(x,[[W,0],[W-150,260],[W-150,H],[W,H]]);x.fill();
  BNC=c;return c}
function binShot(g,t){const u=t-LT(11),S=binWorld();mcx.setTransform(1,0,0,1,0,0);mcx.fillStyle='#000';mcx.fillRect(0,0,W,H);mcx.save();handCam(mcx,{x:540,y:1000,z:1.0,sh:1.2},t);mcx.drawImage(S,0,0);
  // la caja cae (se aleja), da la vuelta y se esparcen los relojes
  const fk=clamp((u-.15)/.55),land=u>.7;const sc=lerp(1.9,.62,fk*fk),bx=540+60*fk,by=lerp(700,1180,fk);mcx.save();mcx.translate(bx,by);mcx.rotate(lerp(-.2,.55,fk));mcx.scale(sc,sc);
  mcx.fillStyle=gy(150);mcx.fillRect(-300,-210,600,420);mcx.fillStyle=gy(110);mcx.fillRect(-270,-180,540,360);mcx.fillStyle=gy(60);mcx.fillRect(-250,-160,500,320);
  for(let i=0;i<6;i++){oldWatch(mcx,-160+(i%3)*160+(land?(hash(i)-.5)*60:0),-70+Math.floor(i/3)*140,58,{kind:i%2?'w':'p',seed:51+i,rot:hash(i*3)*3})}mcx.restore();
  if(land){const k=clamp((u-.7)/.4);for(let i=0;i<5;i++){const a=hash(i*7.3)*TAU,d=k*(160+hash(i)*160);oldWatch(mcx,bx+Math.cos(a)*d,by+40+Math.sin(a)*d*.6,40,{kind:i%2?'p':'w',seed:71+i,rot:a})}}
  mcx.restore();
  // la farola: luz de lado; y la tapa que se cierra
  const lg=mcx.createRadialGradient(150,200,50,300,600,1500);lg.addColorStop(0,'rgba(255,255,255,.12)');lg.addColorStop(1,'rgba(0,0,0,.5)');mcx.fillStyle=lg;mcx.fillRect(0,0,W,H);
  const ck=ez(u,1.35,1.85);if(ck>0){mcx.fillStyle=gy(22);mcx.fillRect(0,0,W,H*ck);mcx.fillStyle=gy(60);mcx.fillRect(0,H*ck-30,W,30)}
  camcorder(g,MAC,t,{noise:.18,gain:.35,br:1.3,con:1.12,focus:.4});
  SHOT={kind:'rec',counter:`1:02:${pad2(40+Math.floor(u))}`,date:'04 DIC 2026'}}
function kf25I(u,K){if(u<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=ez(u,a[0],b[0]);return a.slice(1).map((v,j)=>lerp(v,b[j+1],k))}return K[K.length-1].slice(1)}
