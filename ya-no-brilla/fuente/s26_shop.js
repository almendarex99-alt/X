// ================== LA RELOJERÍA vista desde la cámara (encima de la puerta): pared de relojes, la puerta de la trastienda,
// la silla, el mostrador con la alfombrilla, la vitrina. Todo se pinta como «albedo» (de qué color es cada cosa) y luego se ilumina:
// de día, el fluorescente; de noche, con la persiana bajada, solo la luz de lo que brilla (y la de los agujeritos de la persiana).
const BS=2;const [BASE,bax]=OFF(W*BS,H*BS);let BASE_OK=0;
const FAR=1010,NEAR=1470;
// el tablero del mostrador: u (0 izquierda .. 1 derecha), v (0 fondo .. 1 delante) → pantalla; sc = escala a esa profundidad
const vv=v=>v*(1+.35*v)/1.35;
function ct(u,v){const k=vv(v);return [lerp(lerp(40,1040,u),lerp(-80,1160,u),k),lerp(FAR,NEAR,k)]}
const csc=v=>lerp(1,1.24,vv(v));
const SQ=.6;   // lo que se aplasta un círculo tumbado en el mostrador, visto desde la cámara
// ---------- relojes de pared ----------
function numeralsRoman(x,r,col,font){const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];x.fillStyle=col;x.font=font;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<12;i++){const a=i/12*TAU-PI/2;x.save();x.translate(Math.cos(a)*r,Math.sin(a)*r);x.rotate(a+PI/2);x.fillText(R[i],0,0);x.restore()}x.textBaseline='alphabetic'}
function ticks(x,r0,r1,n,col,lw){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU;x.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);x.lineTo(Math.cos(a)*r1,Math.sin(a)*r1)}x.stroke()}
function hands(x,r,h,m,col,w=1){const ah=(h%12+m/60)/12*TAU-PI/2,am=m/60*TAU-PI/2;x.strokeStyle=col;x.lineCap='round';x.lineWidth=5*w;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(ah)*r*.52,Math.sin(ah)*r*.52);x.stroke();x.lineWidth=3*w;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(am)*r*.8,Math.sin(am)*r*.8);x.stroke();x.fillStyle=col;x.beginPath();x.arc(0,0,4*w,0,TAU);x.fill()}
function wallClock(x,cx,cy,r,type,seed){x.save();x.translate(cx,cy);const hh=hash(seed)*12,mm=hash(seed*3.1)*60;
  // sombra en la pared
  x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(6,9,r*1.08,r*1.08,0,0,TAU);x.fill();
  if(type==='school'){x.fillStyle=gy(40);x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.fillStyle=gy(222);x.beginPath();x.arc(0,0,r*.86,0,TAU);x.fill();ticks(x,r*.7,r*.8,12,gy(40),4);ticks(x,r*.76,r*.8,60,gy(70),1.2);
    x.fillStyle=gy(40);x.font=`600 ${r*.2|0}px Inter`;x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*TAU-PI/2;x.fillText(String(i),Math.cos(a)*r*.58,Math.sin(a)*r*.58)}x.textBaseline='alphabetic';hands(x,r*.8,hh,mm,gy(30))}
  else if(type==='oct'){x.fillStyle=gy(92);poly(x,Array.from({length:8},(_,i)=>{const a=i/8*TAU+PI/8;return [Math.cos(a)*r*1.12,Math.sin(a)*r*1.12]}));x.fill();x.strokeStyle=gy(60);x.lineWidth=3;x.stroke();
    x.fillStyle=gy(200);x.beginPath();x.arc(0,0,r*.8,0,TAU);x.fill();numeralsRoman(x,r*.64,gy(50),`600 ${r*.17|0}px EBG`);hands(x,r*.7,hh,mm,gy(35),.8)}
  else if(type==='square'){x.fillStyle=gy(84);x.fillRect(-r,-r,2*r,2*r);x.strokeStyle=gy(130);x.lineWidth=4;x.strokeRect(-r+8,-r+8,2*r-16,2*r-16);x.fillStyle=gy(205);x.beginPath();x.arc(0,0,r*.74,0,TAU);x.fill();ticks(x,r*.6,r*.7,12,gy(50),3);hands(x,r*.68,hh,mm,gy(35),.8)}
  else if(type==='reg'){// regulador: caja alta de madera con péndulo
    const w=r*1.25;x.fillStyle=gy(70);x.beginPath();x.moveTo(-w,-r*1.25);x.quadraticCurveTo(0,-r*1.75,w,-r*1.25);x.lineTo(w,r*4.6);x.lineTo(-w,r*4.6);x.closePath();x.fill();
    x.fillStyle=gy(52);x.fillRect(-w*.78,r*1.3,w*1.56,r*3.05);x.fillStyle=gy(34);x.fillRect(-w*.66,r*1.42,w*1.32,r*2.8);
    x.strokeStyle=gy(150);x.lineWidth=3;x.beginPath();x.moveTo(0,r*1.45);x.lineTo(0,r*3.5);x.stroke();x.fillStyle=gy(170);x.beginPath();x.arc(0,r*3.65,r*.32,0,TAU);x.fill();
    x.fillStyle=gy(214);x.beginPath();x.arc(0,0,r*.86,0,TAU);x.fill();x.strokeStyle=gy(150);x.lineWidth=5;x.stroke();numeralsRoman(x,r*.68,gy(45),`600 ${r*.18|0}px EBG`);hands(x,r*.74,hh,mm,gy(30),.9)}
  else {x.fillStyle=gy(160);x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.fillStyle=gy(226);x.beginPath();x.arc(0,0,r*.88,0,TAU);x.fill();ticks(x,r*.72,r*.82,12,gy(50),3);hands(x,r*.78,hh,mm,gy(35),.8)}
  // cristal: un brillo
  x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.ellipse(-r*.3,-r*.35,r*.42,r*.18,-.6,0,TAU);x.fill();x.restore()}
// ---------- relojes de pulsera y de bolsillo tumbados en el mostrador ----------
// o: r (radio), rot, kind ('w' pulsera, 'p' bolsillo), seed, dead (los números muertos: oscuros), h/m (la hora)
function watchGeo(X,Y,o){const r=o.r,s=SQ;return {X,Y,r,s,rot:o.rot||0}}
function watchAlb(x,X,Y,o){const r=o.r;x.save();x.translate(X,Y);x.scale(1,SQ);x.rotate(o.rot||0);
  // correa (pulsera) o cadena (bolsillo)
  if(o.kind==='p'){x.strokeStyle=gy(120);x.lineWidth=2.5;x.setLineDash([4,3]);x.beginPath();x.moveTo(0,-r*1.15);x.bezierCurveTo(r*.6,-r*2.2,r*1.8,-r*1.4,r*2.1,-r*.4);x.stroke();x.setLineDash([]);x.fillStyle=gy(150);x.beginPath();x.arc(0,-r*1.12,r*.16,0,TAU);x.fill()}
  else{x.fillStyle=gy(46);x.fillRect(-r*.55,-r*2.6,r*1.1,r*1.7);x.fillRect(-r*.55,r*.9,r*1.1,r*1.7);x.strokeStyle=gy(70);x.lineWidth=1.5;x.strokeRect(-r*.55,-r*2.6,r*1.1,r*1.7);x.fillStyle=gy(90);x.fillRect(-r*.3,r*1.5,r*.6,r*.16)}
  // caja (cromada, vieja), esfera
  x.fillStyle=gy(o.kind==='p'?165:140);x.beginPath();x.arc(0,0,r*1.08,0,TAU);x.fill();x.strokeStyle=gy(70);x.lineWidth=2;x.stroke();
  x.fillStyle=gy(o.dial??212);x.beginPath();x.arc(0,0,r*.9,0,TAU);x.fill();
  const dead=gy(o.numc??96);x.fillStyle=dead;x.strokeStyle=dead;x.lineCap='round';
  if(o.kind==='p'){x.font=`700 ${Math.max(6,r*.36)|0}px EBG`;x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*TAU-PI/2;x.fillText(String(i),Math.cos(a)*r*.66,Math.sin(a)*r*.66)}x.textBaseline='alphabetic'}
  else for(let i=0;i<12;i++){const a=i/12*TAU-PI/2;x.lineWidth=Math.max(1.5,r*.12);x.beginPath();x.moveTo(Math.cos(a)*r*.58,Math.sin(a)*r*.58);x.lineTo(Math.cos(a)*r*.76,Math.sin(a)*r*.76);x.stroke()}
  hands(x,r*.85,o.h??(hash(o.seed||1)*12),o.m??(hash((o.seed||1)*2.3)*60),gy(70),Math.max(.35,r/38));
  x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(-r*.3,-r*.35,r*.4,r*.16,-.6,0,TAU);x.fill();x.restore()}
// lo que brilla de un reloj: números (de uno en uno: n = cuántos van pintados) y agujas; a = intensidad
function watchEmi(x,X,Y,o,a,n=12){if(a<=0.003)return;const r=o.r;x.save();x.translate(X,Y);x.scale(1,SQ);x.rotate(o.rot||0);
  const hg=x.createRadialGradient(0,0,r*.2,0,0,r*1.7);hg.addColorStop(0,gy(255,.16*a*Math.min(1,n/6)));hg.addColorStop(1,gy(255,0));x.fillStyle=hg;x.beginPath();x.arc(0,0,r*1.7,0,TAU);x.fill();
  x.fillStyle=gy(255,.95*a);x.strokeStyle=gy(255,.95*a);x.lineCap='round';
  for(let i=0;i<Math.min(12,Math.ceil(n));i++){const k=clamp(n-i);const ai=i/12*TAU-PI/2;if(o.kind==='p'){x.beginPath();x.arc(Math.cos(ai)*r*.66,Math.sin(ai)*r*.66,Math.max(1.6,r*.12)*k,0,TAU);x.fill()}
    else{x.lineWidth=Math.max(2,r*.14)*k;x.beginPath();x.moveTo(Math.cos(ai)*r*.58,Math.sin(ai)*r*.58);x.lineTo(Math.cos(ai)*r*lerp(.58,.76,k),Math.sin(ai)*r*lerp(.58,.76,k));x.stroke()}}
  if(n>=12){x.globalAlpha=clamp(n-12+1)*1;hands(x,r*.85,o.h??(hash(o.seed||1)*12),o.m??(hash((o.seed||1)*2.3)*60),gy(255,.9*a),Math.max(.35,r/38))}x.restore()}
// ---------- los relojes de la caja del rastro y los sueltos ----------
const BOXU=[.1,.4],BOXV=[.34,.78];
const BOXW=[];for(let i=0;i<4;i++)for(let j=0;j<3;j++){const u=lerp(.135,.365,i/3)+(hash(i*3+j)-.5)*.02,v=lerp(.43,.69,j/2)+(hash(i*7+j)-.5)*.03,[X,Y]=ct(u,v);BOXW.push({X,Y:Y-10,r:22*csc(v),rot:(hash(i+j*4)-.5)*1.2,kind:(i+j)%3===1?'p':'w',seed:i*3+j+1})}
// sueltos en la alfombrilla: 0 = el de la primera noche (delante de la silla)
const LOOSE=[[.52,.42,27,.3,'p',21],[.66,.6,26,-.4,'w',22],[.74,.36,24,1.1,'w',23],[.6,.82,29,.2,'p',24],[.47,.7,25,-.9,'w',25]].map(([u,v,r,rot,kind,seed])=>{const [X,Y]=ct(u,v);return {X,Y,r:r*csc(v),rot,kind,seed}});
const DISH=(()=>{const [X,Y]=ct(.62,.27);return {X,Y,r:34}})();
function boxDraw(x,st){const [a,b,c,d]=[ct(BOXU[0],BOXV[0]),ct(BOXU[1],BOXV[0]),ct(BOXU[1],BOXV[1]),ct(BOXU[0],BOXV[1])],hh=44;
  // tapa abierta, apoyada hacia atrás
  x.fillStyle=gy(96);poly(x,[[a[0]-6,a[1]],[b[0]+6,b[1]],[b[0]+20,b[1]-150],[a[0]-14,a[1]-150]]);x.fill();x.fillStyle=gy(120);poly(x,[[a[0]+6,a[1]-8],[b[0]-6,b[1]-8],[b[0]+8,b[1]-140],[a[0]-4,a[1]-140]]);x.fill();
  // etiqueta del rastro en la tapa
  x.save();x.translate((a[0]+b[0])/2,a[1]-80);x.rotate(-.04);x.fillStyle=gy(214);x.fillRect(-60,-22,120,44);x.fillStyle=gy(50);x.font='700 22px Hand';x.textAlign='center';x.fillText('LOTE 15 €',0,8);x.restore();
  // paredes y fondo
  x.fillStyle=gy(62);poly(x,[a,b,c,d]);x.fill();
  x.fillStyle=gy(130);poly(x,[[d[0],d[1]],[c[0],c[1]],[c[0],c[1]-hh],[d[0],d[1]-hh]]);x.fill();x.fillStyle=gy(104);poly(x,[[a[0],a[1]],[d[0],d[1]],[d[0],d[1]-hh],[a[0],a[1]-hh]]);x.fill();
  x.fillStyle=gy(112);poly(x,[[b[0],b[1]],[c[0],c[1]],[c[0],c[1]-hh],[b[0],b[1]-hh]]);x.fill();
  x.strokeStyle=gy(150);x.lineWidth=2;x.beginPath();x.moveTo(d[0],d[1]-hh);x.lineTo(c[0],c[1]-hh);x.stroke();
  // fieltro y relojes dentro
  x.fillStyle=gy(44);poly(x,[[a[0]+8,a[1]+4],[b[0]-8,b[1]+4],[c[0]-10,c[1]-hh+4],[d[0]+10,d[1]-hh+4]]);x.fill();
  BOXW.forEach(w=>watchAlb(x,w.X,w.Y,Object.assign({},w,{numc:92})))}
// ---------- el plato de la pintura, el bote de pinceles, la lupa con brazo, pinzas ----------
function dishAlb(x,st){const {X,Y,r}=DISH;x.save();x.translate(X,Y);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(4,6,r*1.1,r*SQ*1.1,0,0,TAU);x.fill();
  x.fillStyle=gy(214);x.beginPath();x.ellipse(0,0,r,r*SQ,0,0,TAU);x.fill();x.fillStyle=gy(182);x.beginPath();x.ellipse(0,2,r*.72,r*SQ*.7,0,0,TAU);x.fill();
  x.fillStyle=gy(st&&st.paint?200:150);x.beginPath();x.ellipse(-2,3,r*.45,r*SQ*.42,0,0,TAU);x.fill();x.restore()}
function dishEmi(x,a){if(a<=0)return;const {X,Y,r}=DISH;x.save();x.translate(X,Y);const hg=x.createRadialGradient(0,2,r*.1,0,2,r*1.6);hg.addColorStop(0,gy(255,.3*a));hg.addColorStop(1,gy(255,0));x.fillStyle=hg;x.beginPath();x.ellipse(0,2,r*1.6,r*1.6*SQ,0,0,TAU);x.fill();
  x.fillStyle=gy(255,.9*a);x.beginPath();x.ellipse(-2,3,r*.45,r*SQ*.42,0,0,TAU);x.fill();x.restore()}
function jarAlb(x){const [X,Y]=ct(.08,.12);x.save();x.translate(X,Y);for(let i=0;i<7;i++){const a=-.35+i*.11+(hash(i)-.5)*.08;x.save();x.rotate(a);x.fillStyle=gy(60+hash(i*3)*60);x.fillRect(-3,-150,6,140);x.fillStyle=gy(40);x.fillRect(-4,-160,8,16);x.restore()}
  x.fillStyle='rgba(170,170,170,.55)';x.beginPath();x.moveTo(-34,-60);x.lineTo(34,-60);x.lineTo(30,10);x.quadraticCurveTo(0,20,-30,10);x.closePath();x.fill();x.strokeStyle='rgba(230,230,230,.5)';x.lineWidth=2;x.stroke();
  x.fillStyle='rgba(255,255,255,.2)';x.fillRect(-24,-52,8,54);x.restore()}
function lampAlb(x){const [X,Y]=ct(.9,.22);x.save();x.fillStyle=gy(60);x.beginPath();x.ellipse(X,Y,46,22,0,0,TAU);x.fill();x.strokeStyle=gy(150);x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(X,Y-8);x.lineTo(X+30,Y-190);x.lineTo(X-120,Y-260);x.stroke();
  x.fillStyle=gy(170);x.beginPath();x.ellipse(X-150,Y-250,78,40,-.15,0,TAU);x.fill();x.fillStyle=gy(70);x.beginPath();x.ellipse(X-150,Y-250,62,30,-.15,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(X-165,Y-258,30,10,-.15,0,TAU);x.fill();x.restore()}
function toolsAlb(x){const T=[[.3,.88,.16,170,-.2],[.4,.9,.2,150,.1],[.8,.62,.14,175,.5],[.86,.75,.12,140,-.3]];T.forEach(([u,v,l,c,a])=>{const [X,Y]=ct(u,v);x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=gy(c);x.fillRect(-l*300,-3,l*600,6);x.fillStyle=gy(c-60);x.fillRect(l*150,-6,l*150,12);x.restore()});
  const [X,Y]=ct(.7,.48);x.save();x.translate(X,Y);x.fillStyle=gy(40);x.beginPath();x.ellipse(0,0,30,22,0,0,TAU);x.fill();x.fillStyle=gy(120);x.beginPath();x.ellipse(0,-4,22,15,0,0,TAU);x.fill();x.restore()}
// ---------- la pared, la puerta de la trastienda, la estantería, la silla, el mostrador y la vitrina ----------
function shopBase(){if(BASE_OK)return BASE;const x=bax;x.setTransform(BS,0,0,BS,0,0);
  // techo
  x.fillStyle=gy(92);x.fillRect(0,0,W,175);x.fillStyle=gy(70);x.fillRect(0,160,W,15);
  x.fillStyle=gy(150);x.fillRect(250,62,580,44);x.fillStyle=gy(190);x.fillRect(262,70,556,26);
  // pared
  x.fillStyle=gy(168);x.fillRect(0,175,W,FAR-175);
  for(let i=0;i<900;i++){const px=hash(i*1.7)*W,py=175+hash(i*2.9)*(FAR-175),r=10+hash(i*3.3)*60;x.fillStyle=gy(hash(i)>.5?190:130,.05);x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}
  for(let i=0;i<14;i++){x.fillStyle=gy(120,.08);x.fillRect(i*80+hash(i)*20,175,3,FAR-175)}
  // zócalo de madera
  x.fillStyle=gy(104);x.fillRect(0,860,W,FAR-860);x.fillStyle=gy(130);x.fillRect(0,856,W,8);for(let i=0;i<9;i++){x.strokeStyle=gy(80);x.lineWidth=2;x.strokeRect(20+i*120,880,100,110)}
  // la puerta de la trastienda (con cortina)
  x.fillStyle=gy(40);x.fillRect(846,500,190,365);x.fillStyle=gy(18);x.fillRect(860,512,162,353);
  x.fillStyle=gy(112);for(let i=0;i<7;i++){const X=866+i*14;x.fillStyle=gy(96+((i%2)*30));x.beginPath();x.moveTo(X,512);x.quadraticCurveTo(X+8,700,X+i*2,865);x.lineTo(X+14+i*2,865);x.quadraticCurveTo(X+20,700,X+14,512);x.closePath();x.fill()}
  x.fillStyle=gy(70);x.fillRect(846,494,190,10);
  // relojes de pared
  wallClock(x,150,300,62,'reg',3);wallClock(x,400,300,84,'school',5);wallClock(x,620,250,52,'round',7);wallClock(x,790,330,66,'square',9);wallClock(x,960,290,58,'oct',11);
  wallClock(x,340,560,58,'oct',13);wallClock(x,540,520,46,'round',15);wallClock(x,700,560,56,'round',17);
  // estantería con despertadores y cajitas
  x.fillStyle=gy(80);x.fillRect(250,760,560,14);x.fillStyle=gy(60);x.fillRect(250,774,560,6);
  [[290,'b'],[352,'c'],[420,'b'],[500,'c'],[580,'b'],[650,'c'],[730,'b']].forEach(([X,k],i)=>{if(k==='b'){x.fillStyle=gy(70+hash(i)*80);x.fillRect(X-26,712,52,48);x.strokeStyle=gy(40);x.lineWidth=1.5;x.strokeRect(X-26,712,52,48)}
    else{x.fillStyle=gy(150);x.beginPath();x.arc(X,724,26,0,TAU);x.fill();x.fillStyle=gy(220);x.beginPath();x.arc(X,724,20,0,TAU);x.fill();x.fillStyle=gy(150);x.beginPath();x.arc(X-18,700,8,0,TAU);x.arc(X+18,700,8,0,TAU);x.fill();x.fillStyle=gy(60);x.fillRect(X-16,746,6,14);x.fillRect(X+10,746,6,14);x.save();x.translate(X,724);hands(x,18,hash(i)*12,hash(i*2)*60,gy(40),.5);x.restore()}});
  // calendario
  x.fillStyle=gy(214);x.fillRect(740,600,64,88);x.fillStyle=gy(60);x.fillRect(740,600,64,18);x.fillStyle=gy(90);for(let r=0;r<5;r++)for(let c=0;c<6;c++)x.fillRect(746+c*10,626+r*12,6,6);
  // la silla de trabajo (respaldo redondo) detrás del mostrador
  chairAlb(x);
  // el mostrador: tablero de madera, alfombrilla de goma, canto
  const q=[ct(0,0),ct(1,0),ct(1,1),ct(0,1)];x.fillStyle=gy(128);poly(x,q);x.fill();
  for(let i=0;i<46;i++){const v=hash(i*1.3),[x0,y0]=ct(0,v),[x1,y1]=ct(1,v);x.strokeStyle=gy(hash(i)>.5?150:100,.35);x.lineWidth=1+hash(i*4)*2;x.beginPath();x.moveTo(x0,y0);x.bezierCurveTo(x0+300,y0+(hash(i*2)-.5)*8,x1-300,y1+(hash(i*3)-.5)*8,x1,y1);x.stroke()}
  const m=[ct(.2,.06),ct(.86,.06),ct(.88,.96),ct(.18,.96)];x.fillStyle=gy(58);poly(x,m);x.fill();x.strokeStyle=gy(84);x.lineWidth=3;x.stroke();
  for(let i=0;i<400;i++){const u=lerp(.2,.86,hash(i*5.1)),v=lerp(.06,.96,hash(i*6.7)),[X,Y]=ct(u,v);x.fillStyle=gy(hash(i)>.5?74:46,.6);x.fillRect(X,Y,2,2)}
  x.fillStyle=gy(96);poly(x,[ct(0,1),ct(1,1),[ct(1,1)[0],NEAR+34],[ct(0,1)[0],NEAR+34]]);x.fill();x.fillStyle=gy(150);x.fillRect(0,NEAR,W,4);
  // la vitrina del mostrador (abajo): cristal, bandejas de terciopelo, relojes expuestos
  x.fillStyle=gy(40);x.fillRect(0,NEAR+34,W,H-NEAR-34);x.fillStyle=gy(80);x.fillRect(0,NEAR+34,W,12);
  for(let row=0;row<3;row++){const Y=NEAR+110+row*130;x.fillStyle=gy(58);x.fillRect(40,Y-40,W-80,96);x.fillStyle=gy(30);x.fillRect(40,Y+56,W-80,6);
    for(let k=0;k<7;k++){const X=110+k*145+(row%2)*40;if(X>W-60)continue;x.save();x.translate(X,Y);x.fillStyle=gy(140);x.beginPath();x.arc(0,0,30,0,TAU);x.fill();x.fillStyle=gy(205);x.beginPath();x.arc(0,0,24,0,TAU);x.fill();hands(x,22,hash(k+row*9)*12,hash(k*3+row)*60,gy(50),.45);x.fillStyle=gy(36);x.fillRect(-12,30,24,22);x.restore()}}
  x.fillStyle='rgba(255,255,255,.07)';x.beginPath();x.moveTo(120,NEAR+40);x.lineTo(300,NEAR+40);x.lineTo(80,H);x.lineTo(-100,H);x.closePath();x.fill();x.beginPath();x.moveTo(700,NEAR+40);x.lineTo(760,NEAR+40);x.lineTo(560,H);x.lineTo(500,H);x.closePath();x.fill();
  // lo que está siempre en el mostrador
  jarAlb(x);lampAlb(x);toolsAlb(x);
  BASE_OK=1;return BASE}
function chairAlb(x){x.save();x.fillStyle=gy(64);x.beginPath();x.moveTo(452,1010);x.lineTo(458,900);x.quadraticCurveTo(540,862,622,900);x.lineTo(628,1010);x.closePath();x.fill();
  x.fillStyle=gy(92);x.beginPath();x.moveTo(466,905);x.quadraticCurveTo(540,872,614,905);x.lineTo(612,930);x.quadraticCurveTo(540,900,468,930);x.closePath();x.fill();x.restore()}
// ---------- el contador Geiger (amarillo en la vida real; aquí, gris claro) con su sonda y su piloto ----------
const GEI=(()=>{const [X,Y]=ct(.5,.56);return {X,Y}})();
function geigerAlb(x){const {X,Y}=GEI;x.save();x.translate(X,Y);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(8,40,120,40,0,0,TAU);x.fill();
  x.fillStyle=gy(172);x.fillRect(-100,-70,200,100);x.fillStyle=gy(140);poly(x,[[-100,-70],[100,-70],[88,-104],[-88,-104]]);x.fill();
  x.fillStyle=gy(90);x.fillRect(-60,-130,120,14);x.fillRect(-60,-130,10,30);x.fillRect(50,-130,10,30);
  x.fillStyle=gy(226);x.fillRect(-80,-58,92,70);x.strokeStyle=gy(60);x.lineWidth=2;x.strokeRect(-80,-58,92,70);x.strokeStyle=gy(60);x.lineWidth=1.5;x.beginPath();x.arc(-34,6,48,PI*1.18,PI*1.82);x.stroke();
  for(let i=0;i<9;i++){const a=PI*1.18+i/8*PI*.64;x.beginPath();x.moveTo(-34+Math.cos(a)*48,6+Math.sin(a)*48);x.lineTo(-34+Math.cos(a)*42,6+Math.sin(a)*42);x.stroke()}
  x.fillStyle=gy(60);for(let i=0;i<4;i++)for(let j=0;j<5;j++){x.beginPath();x.arc(36+j*12,-44+i*12,3,0,TAU);x.fill()}
  x.fillStyle=gy(40);x.beginPath();x.arc(80,10,9,0,TAU);x.fill();
  // la sonda y el cable enrollado
  x.strokeStyle=gy(50);x.lineWidth=4;x.beginPath();x.moveTo(100,0);for(let i=0;i<=30;i++){const k=i/30;x.lineTo(100+k*120+Math.sin(k*30)*10,k*40+Math.cos(k*30)*8)}x.stroke();
  x.fillStyle=gy(120);x.save();x.translate(250,30);x.rotate(-.5);x.fillRect(-14,-60,28,120);x.fillStyle=gy(80);x.fillRect(-16,40,32,24);x.restore();x.restore()}
function geigerNeedle(x,k){const {X,Y}=GEI;x.save();x.translate(X-34,Y+6);const a=PI*1.18+clamp(k)*PI*.64;x.strokeStyle=gy(30);x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*46,Math.sin(a)*46);x.stroke();x.restore()}
const GLED=()=>[GEI.X+80,GEI.Y-84];
// ================== LA LUZ ==================
const [ALB,alx]=OFF(W,H),[LGT,lgx]=OFF(540,960),[EMI,emx]=OFF(W,H);
// la cámara: z (zoom digital) y el punto que queda en el centro (se limita para no salirse del cuadro)
function camXf(x,c,sc=1){const z=c.z||1;let cx=c.cx??W/2,cy=c.cy??H/2;cx=clamp(cx,W/(2*z),W-W/(2*z));cy=clamp(cy,H/(2*z),H-H/(2*z));x.setTransform(sc*z,0,0,sc*z,sc*(W/2-cx*z),sc*(H/2-cy*z))}
// luces: [x, y, radio, intensidad]
function addLights(c,L){lgx.setTransform(1,0,0,1,0,0);camXf(lgx,c,.5);lgx.globalCompositeOperation='lighter';L.forEach(([X,Y,r,i])=>{if(i<=0)return;const gr=lgx.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,gy(255,clamp(i)));gr.addColorStop(.12,gy(255,clamp(i*.72)));gr.addColorStop(.35,gy(255,clamp(i*.32)));gr.addColorStop(.7,gy(255,clamp(i*.09)));gr.addColorStop(1,gy(255,0));lgx.fillStyle=gr;lgx.fillRect(X-r,Y-r,2*r,2*r)});lgx.globalCompositeOperation='source-over'}
// la luz de la calle que entra por los agujeritos de la persiana: puntitos en la pared y en lo que haya delante
const [DOTS,dtx]=OFF(540,960);(()=>{dtx.fillStyle='#000';dtx.fillRect(0,0,540,960);for(let j=0;j<46;j++)for(let i=0;i<44;i++){const X=12+i*12.2+j*1.1,Y=90+j*15+i*.7;if(X>536||Y>930)continue;const a=.55+.45*hash(i*3+j*7);dtx.fillStyle=gy(255,a*.9);dtx.beginPath();dtx.arc(X,Y,3.1,0,TAU);dtx.fill()}
  const gr=dtx.createRadialGradient(240,430,60,260,460,520);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.85)');dtx.fillStyle=gr;dtx.fillRect(0,0,540,960)})();
// compone: albedo × luz + lo que brilla. o: day (0..1: el fluorescente), amb (luz de fondo), dots (la persiana)
function composeShop(c,o,drawAlb,drawEmi,lights){
  alx.setTransform(1,0,0,1,0,0);alx.fillStyle='#000';alx.fillRect(0,0,W,H);camXf(alx,c);alx.drawImage(shopBase(),0,0,W,H);if(drawAlb)drawAlb(alx);
  lgx.setTransform(1,0,0,1,0,0);const day=o.day||0,amb=o.amb??0;lgx.fillStyle=`rgb(${255*clamp(amb+day*.82)},${255*clamp(amb+day*.82)},${255*clamp(amb+day*.82)})`;lgx.fillRect(0,0,540,960);
  if(day>0){const gr=lgx.createLinearGradient(0,0,0,960);gr.addColorStop(0,gy(255,.25*day));gr.addColorStop(.5,gy(255,.12*day));gr.addColorStop(1,gy(0,.2*day));lgx.fillStyle=gr;lgx.fillRect(0,0,540,960)}
  if(o.dots>0){lgx.save();camXf(lgx,c,.5);const sg=lgx.createRadialGradient(540,2300,200,540,2300,2100);sg.addColorStop(0,gy(255,clamp(o.street??o.dots*.6)));sg.addColorStop(1,gy(255,0));lgx.globalCompositeOperation='lighter';lgx.fillStyle=sg;lgx.fillRect(-400,-200,1900,2600);lgx.restore();lgx.save();camXf(lgx,c,.5);lgx.globalCompositeOperation='lighter';lgx.globalAlpha=clamp(o.dots);lgx.drawImage(DOTS,0,0,W,H);lgx.restore()}
  const LL=typeof lights==='function'?lights():lights;if(LL&&LL.length)addLights(c,LL);
  emx.setTransform(1,0,0,1,0,0);emx.clearRect(0,0,W,H);camXf(emx,c);if(day>0){emx.fillStyle=gy(255,.85*day);emx.fillRect(262,70,556,26)}if(drawEmi)drawEmi(emx);
  rcx.setTransform(1,0,0,1,0,0);rcx.globalCompositeOperation='source-over';rcx.globalAlpha=1;rcx.filter='none';rcx.drawImage(ALB,0,0);rcx.globalCompositeOperation='multiply';rcx.drawImage(LGT,0,0,W,H);rcx.globalCompositeOperation='lighter';rcx.drawImage(EMI,0,0);rcx.globalCompositeOperation='source-over'}
