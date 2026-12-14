// ================== INSERTOS (RECREACIÓN): papeles de archivo sobre la mesa, grabados con la videocámara (casi B/N) ==================
// real1: el taller · real2: labio, tinta, pinta · real3: «chicas fantasma» · real4: la mandíbula · real5: lo que queda en una esfera
const PW26=900,PH26=1300,SR26=2,PEN26='rgba(18,22,64,.94)',RED26='rgba(150,16,20,.94)',INK26='rgb(36,31,27)';
const PL26={sat:.12,sep:.16,soft:.75,con:1.12,noise:.13,vig:.62};
const SH26={},HF26='700 52px Hand';
function sheet26(key,seed,fn){if(SH26[key])return SH26[key];const [c,x]=OFF(PW26*SR26,PH26*SR26);x.scale(SR26,SR26);x.save();paperClip(x,PW26,PH26,'rgb(234,229,214)',seed);fn(x);
  for(let i=0;i<2600;i++){x.fillStyle=`rgba(${hash(i)>.5?255:80},${hash(i)>.5?250:70},${hash(i)>.5?236:50},${.03+.05*hash(i*3.1)})`;x.fillRect(hash(seed+i*1.7)*PW26,hash(seed+i*2.9)*PH26,1.2,1.2)}
  for(let i=0;i<14;i++){const X=hash(seed+i*5.3)*PW26,Y=hash(seed+i*7.1)*PH26,r=6+hash(i*2.2)*26;const gr=x.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(120,90,50,.1)');gr.addColorStop(1,'rgba(120,90,50,0)');x.fillStyle=gr;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill()}
  x.restore();SH26[key]=c;return c}
function pT(x,t,X,Y,font,col,al='left'){x.font=font;x.fillStyle=col||INK26;x.textAlign=al;x.fillText(t,X,Y)}
function pHead26(x,doc,tit,sub){x.strokeStyle=INK26;x.lineWidth=1.4;x.strokeRect(40,40,PW26-80,PH26-80);x.lineWidth=.7;x.strokeRect(48,48,PW26-96,PH26-96);
  pT(x,doc,PW26/2,96,'600 20px EBG',INK26,'center');pT(x,tit,PW26/2,140,'italic 600 38px EBG',INK26,'center');if(sub)pT(x,sub,PW26/2,172,'400 20px EBG','rgba(36,31,27,.8)','center');
  x.lineWidth=.8;x.beginPath();x.moveTo(300,190);x.lineTo(600,190);x.stroke()}
function typed26(x,L,X,Y,lh,font='400 25px EBG'){L.forEach((l,i)=>pT(x,l,X,Y+i*lh,font,INK26))}
function lead26(x,a,b,lab,al){x.strokeStyle='rgba(36,31,27,.75)';x.lineWidth=1;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.fillStyle=INK26;x.beginPath();x.arc(a[0],a[1],2.2,0,TAU);x.fill();pT(x,lab,b[0]+(al==='right'?-6:6),b[1]+6,'italic 400 20px EBG',INK26,al||'left')}
function arrH26(x,X,Y,a,s,col,lw){x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(X-Math.cos(a-.5)*s,Y-Math.sin(a-.5)*s);x.lineTo(X,Y);x.lineTo(X-Math.cos(a+.5)*s,Y-Math.sin(a+.5)*s);x.stroke()}
function arrP26(x,pts,k,col,lw,hs=20){penPath(x,pts,k,col,lw);if(k>=.98){const n=pts.length,a=Math.atan2(pts[n-1][1]-pts[n-2][1],pts[n-1][0]-pts[n-2][0]);arrH26(x,pts[n-1][0],pts[n-1][1],a,hs,col,lw)}}
function loop26(cx,cy,rx,ry,turn=1.12,seed=1){const p=[];for(let i=0;i<=60;i++){const a=-2.2+i/60*TAU*turn,r=1+(i/60)*.08+(hash(seed+i)-.5)*.02;p.push([cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r])}return p}
function und26(X0,X1,Y,seed){const p=[];for(let i=0;i<=12;i++)p.push([lerp(X0,X1,i/12),Y+(hash(seed+i)-.5)*4+Math.sin(i*.7)*2]);return p}
function curveP(f,a,b,n=40){const p=[];for(let i=0;i<=n;i++)p.push(f(lerp(a,b,i/n)));return p}
function hatch26(x,clipFn,ang,sp,lw,col){x.save();x.beginPath();clipFn(x);x.clip();x.strokeStyle=col;x.lineWidth=lw;const c=Math.cos(ang),s=Math.sin(ang);x.beginPath();for(let d=-1500;d<1500;d+=sp){x.moveTo(-s*d-c*1500,c*d-s*1500);x.lineTo(-s*d+c*1500,c*d+s*1500)}x.stroke();x.restore()}
function sheetShot26(g,t,S,u,K,pen,sub,stampAt=[668,1210]){tableBG(ins);const c=kf25I(u,K),j=[Math.sin(u*1.3)*3+Math.sin(u*2.9)*1.5,Math.sin(u*1.1+1)*3];
  ins.save();insXf(ins,c[0]+j[0],c[1]+j[1],W/2,H*.53,c[2]*(1+u*.006),c[3]||0);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(S,0,0,PW26,PH26);ins.shadowColor='transparent';
  pen(ins,u);stampTxt(ins,stampAt[0],stampAt[1],.85*ez(u,.25,.55),'RECREACIÓN',-.1,290);ins.restore();lamp(ins);vhsPass(g,INS,t,PL26);SHOT={kind:'ins',label:'RECREACIÓN',sub}}
// ---------- dibujos de grabado ----------
const SKN26='rgb(232,224,210)',BLU26='rgb(238,234,224)';
function painterBody(x,cx,by,k,pose){x.save();x.translate(cx,by);x.scale(k,k);x.lineJoin='round';x.strokeStyle=INK26;x.lineWidth=2/k*.9;
  x.fillStyle=BLU26;x.beginPath();x.moveTo(-80,30);x.bezierCurveTo(-82,-40,-72,-90,-40,-98);x.lineTo(40,-98);x.bezierCurveTo(72,-90,82,-40,80,30);x.closePath();x.fill();x.stroke();
  x.lineWidth=1/k*.9;[[-56,-80,-50,-6],[54,-78,48,-8],[-22,-90,-26,-36],[20,-90,24,-40]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2+6,(b+d)/2,c,d);x.stroke()});
  hatch26(x,y=>{y.moveTo(-80,30);y.bezierCurveTo(-82,-40,-72,-90,-40,-98);y.lineTo(-30,-98);y.bezierCurveTo(-60,-80,-66,-30,-62,30);y.closePath()},.9,5,.7,'rgba(36,31,27,.45)');
  x.lineWidth=1.6/k*.9;x.beginPath();x.moveTo(-24,-98);x.quadraticCurveTo(0,-78,24,-98);x.stroke();
  x.fillStyle=SKN26;x.beginPath();x.rect(-9,-114,18,18);x.fill();x.stroke();
  x.beginPath();x.ellipse(0,-138,23,28,0,0,TAU);x.fill();x.stroke();
  x.fillStyle=INK26;x.beginPath();x.moveTo(-28,-118);x.bezierCurveTo(-34,-152,-22,-172,0,-173);x.bezierCurveTo(22,-172,34,-152,28,-118);x.bezierCurveTo(25,-134,18,-142,9,-144);x.quadraticCurveTo(0,-139,-9,-144);x.bezierCurveTo(-18,-142,-25,-134,-28,-118);x.fill();
  x.lineWidth=1.5/k*.9;if(pose==='lip'){[-9,9].forEach(e=>{x.beginPath();x.arc(e,-134,4.2,PI*1.1,PI*1.9);x.stroke()})}else{[-9,9].forEach(e=>{x.beginPath();x.arc(e,-133,4.5,.15*PI,.85*PI);x.stroke()})}
  x.beginPath();x.moveTo(0,-130);x.lineTo(-2,-121);x.lineTo(2,-120);x.stroke();x.beginPath();x.moveTo(-5,-113);x.quadraticCurveTo(0,-111,5,-113);x.stroke();x.restore()}
function painterArms(x,cx,by,k,pose){x.save();x.translate(cx,by);x.scale(k,k);x.lineJoin='round';x.strokeStyle=INK26;x.lineWidth=2/k*.9;
  const arm=(s,hx,hy)=>{x.fillStyle=BLU26;x.beginPath();x.moveTo(s*74,-46);x.quadraticCurveTo(s*78,(hy-46)/2+6,hx+s*14,hy-4);x.lineTo(hx+s*2,hy+10);x.quadraticCurveTo(s*56,(hy-30)/2,s*54,-40);x.closePath();x.fill();x.stroke();x.fillStyle=SKN26;x.beginPath();x.ellipse(hx,hy,12,9,s*.4,0,TAU);x.fill();x.stroke()};
  arm(-1,-18,24);if(pose==='lip'){arm(1,14,-104);x.lineWidth=3.2/k*.9;x.beginPath();x.moveTo(30,-70);x.lineTo(3,-112);x.stroke()}else{arm(1,18,24);x.lineWidth=3/k*.9;x.beginPath();x.moveTo(30,6);x.lineTo(6,40);x.stroke()}
  x.restore()}
function table26(x,X0,X1,by,k){const d=44*k,f=46*k;x.fillStyle='rgb(206,196,176)';x.fillRect(X0,by,X1-X0,d);hatch26(x,y=>y.rect(X0,by,X1-X0,d),0,4,.5,'rgba(36,31,27,.3)');
  x.fillStyle='rgb(150,136,112)';x.fillRect(X0,by+d,X1-X0,f);hatch26(x,y=>y.rect(X0,by+d,X1-X0,f),.6,4,.8,'rgba(36,31,27,.55)');x.strokeStyle=INK26;x.lineWidth=1.6;x.strokeRect(X0,by,X1-X0,d+f);x.beginPath();x.moveTo(X0,by+d);x.lineTo(X1,by+d);x.stroke()}
function trayDials(x,cx,by,k,seed){x.strokeStyle=INK26;x.lineWidth=1;x.fillStyle='rgb(222,214,196)';x.fillRect(cx-46*k,by+8*k,92*k,30*k);x.strokeRect(cx-46*k,by+8*k,92*k,30*k);
  for(let i=0;i<4;i++){const X=cx-34*k+i*22.5*k,Y=by+23*k;x.fillStyle='rgb(244,240,230)';x.beginPath();x.arc(X,Y,8.5*k,0,TAU);x.fill();x.stroke();for(let j=0;j<12;j+=3){const a=j/12*TAU;x.beginPath();x.moveTo(X+Math.cos(a)*5*k,Y+Math.sin(a)*5*k);x.lineTo(X+Math.cos(a)*7.5*k,Y+Math.sin(a)*7.5*k);x.stroke()}}
  // el botecito de pintura
  const px=cx+62*k,py=by+16*k;x.fillStyle='rgb(120,110,96)';x.beginPath();x.ellipse(px,py+14*k,10*k,4*k,0,0,TAU);x.fill();x.fillRect(px-10*k,py,20*k,14*k);x.strokeRect(px-10*k,py,20*k,14*k);x.fillStyle='rgb(246,244,236)';x.beginPath();x.ellipse(px,py,10*k,4*k,0,0,TAU);x.fill();x.stroke()}
// perfil (mira a la derecha) con el pincel en los labios
function profileLip(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.lineJoin='round';x.strokeStyle=INK26;x.lineWidth=2.2;
  x.fillStyle=SKN26;x.beginPath();x.moveTo(-60,-60);x.bezierCurveTo(-72,-130,10,-160,50,-104);x.bezierCurveTo(58,-90,56,-74,58,-62);x.quadraticCurveTo(62,-46,60,-36);x.quadraticCurveTo(78,-12,84,0);x.quadraticCurveTo(80,8,64,10);x.quadraticCurveTo(70,18,68,24);x.quadraticCurveTo(64,30,62,32);x.quadraticCurveTo(68,38,64,44);x.quadraticCurveTo(62,62,52,70);x.quadraticCurveTo(36,80,26,82);x.lineTo(24,140);x.lineTo(-30,140);x.lineTo(-32,90);x.bezierCurveTo(-60,70,-70,20,-60,-60);x.closePath();x.fill();x.stroke();
  // pelo (media melena) y oreja tapada
  x.fillStyle=INK26;x.beginPath();x.moveTo(50,-100);x.bezierCurveTo(26,-150,-84,-146,-76,-46);x.lineTo(-70,66);x.quadraticCurveTo(-40,74,-12,60);x.bezierCurveTo(-8,22,-2,-30,16,-66);x.quadraticCurveTo(34,-74,50,-100);x.fill();
  hatch26(x,y=>{y.moveTo(-60,-30);y.lineTo(-30,-30);y.lineTo(-24,80);y.lineTo(-60,80);y.closePath()},.8,4,.6,'rgba(36,31,27,.4)');
  // ojo, ceja
  x.lineWidth=1.8;x.beginPath();x.moveTo(30,-50);x.quadraticCurveTo(38,-56,46,-50);x.stroke();x.beginPath();x.moveTo(28,-66);x.quadraticCurveTo(40,-72,52,-66);x.stroke();x.fillStyle=INK26;x.beginPath();x.arc(40,-50,2.4,0,TAU);x.fill();
  // el pincel: el pelo entre los labios, el mango hacia fuera, la mano
  x.lineWidth=4.5;x.beginPath();x.moveTo(66,28);x.lineTo(168,118);x.stroke();x.fillStyle=INK26;x.beginPath();x.moveTo(58,26);x.lineTo(70,24);x.lineTo(74,34);x.closePath();x.fill();
  x.fillStyle=SKN26;x.lineWidth=2;x.beginPath();x.ellipse(132,92,22,14,.7,0,TAU);x.fill();x.stroke();for(let i=0;i<3;i++){x.beginPath();x.ellipse(118+i*7,76+i*8,13,6,.7,0,TAU);x.fill();x.stroke()}
  x.restore()}
function potDip(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=INK26;x.lineWidth=2.2;
  x.fillStyle='rgb(176,166,150)';x.beginPath();x.moveTo(-56,-36);x.lineTo(-46,50);x.quadraticCurveTo(0,66,46,50);x.lineTo(56,-36);x.closePath();x.fill();x.stroke();hatch26(x,y=>{y.moveTo(-56,-36);y.lineTo(-46,50);y.lineTo(-24,56);y.lineTo(-30,-36);y.closePath()},.7,4,.7,'rgba(36,31,27,.55)');
  x.fillStyle='rgb(246,244,236)';x.beginPath();x.ellipse(0,-36,56,15,0,0,TAU);x.fill();x.stroke();x.fillStyle='rgb(200,196,180)';x.beginPath();x.ellipse(0,-33,46,10,0,0,TAU);x.fill();
  for(let i=0;i<40;i++){x.fillStyle=INK26;x.beginPath();x.arc((hash(i*3.1)-.5)*80,-33+(hash(i*5.3)-.5)*16,.9,0,TAU);x.fill()}
  x.lineWidth=4.5;x.beginPath();x.moveTo(8,-34);x.lineTo(84,-150);x.stroke();x.fillStyle=INK26;x.beginPath();x.moveTo(4,-30);x.lineTo(14,-38);x.lineTo(10,-26);x.closePath();x.fill();
  x.fillStyle=SKN26;x.lineWidth=2;x.beginPath();x.ellipse(70,-128,22,14,-1,0,TAU);x.fill();x.stroke();x.restore()}
function dialPaint(x,cx,cy,r){x.save();x.translate(cx,cy);x.strokeStyle=INK26;x.lineWidth=2.2;x.fillStyle='rgb(244,240,230)';x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.stroke();x.beginPath();x.arc(0,0,r*.9,0,TAU);x.lineWidth=1;x.stroke();
  x.font=`${Math.round(r*.3)}px Anton`;x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*TAU-PI/2;if(i===4){x.save();x.globalAlpha=.55;}x.fillStyle=INK26;x.fillText(String(i),Math.cos(a)*r*.68,Math.sin(a)*r*.68);if(i===4)x.restore()}x.textBaseline='alphabetic';
  x.lineWidth=4;x.beginPath();x.moveTo(0,0);x.lineTo(r*.25,-r*.38);x.moveTo(0,0);x.lineTo(-r*.5,-r*.2);x.stroke();
  const a4=4/12*TAU-PI/2,tx=Math.cos(a4)*r*.68+r*.1,ty=Math.sin(a4)*r*.68;x.lineWidth=4.5;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+r*.9,ty+r*.95);x.stroke();x.fillStyle=SKN26;x.lineWidth=2;x.beginPath();x.ellipse(tx+r*.62,ty+r*.66,20,13,.8,0,TAU);x.fill();x.stroke();x.restore()}
// cráneo de perfil (mira a la izquierda) con la mandíbula; jaw = cuánto se ha comido el hueso
function skull26(x,cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.lineJoin='round';x.lineCap='round';x.strokeStyle=INK26;x.lineWidth=2.4;const BON='rgb(236,230,214)';
  // bóveda y cara
  x.fillStyle=BON;x.beginPath();x.moveTo(-170,-40);x.bezierCurveTo(-190,-100,-170,-190,-80,-236);x.bezierCurveTo(10,-262,150,-240,220,-160);x.bezierCurveTo(268,-100,262,10,236,62);x.quadraticCurveTo(214,104,170,118);x.lineTo(150,150);x.lineTo(128,112);
  x.lineTo(108,78);x.quadraticCurveTo(60,64,10,70);x.lineTo(-30,96);x.lineTo(-40,140);x.lineTo(-196,140);x.lineTo(-192,100);x.quadraticCurveTo(-206,70,-200,30);x.quadraticCurveTo(-196,-6,-170,-40);x.closePath();x.fill();x.stroke();
  // sombreado de la bóveda (líneas curvas)
  x.lineWidth=.8;x.strokeStyle='rgba(36,31,27,.5)';for(let i=0;i<14;i++){x.beginPath();x.arc(30,-40,200+i*4,-.15-i*.01,.55+i*.012);x.stroke()}
  x.strokeStyle=INK26;x.lineWidth=1.2;x.beginPath();x.moveTo(-20,-246);x.bezierCurveTo(-10,-200,-40,-150,-22,-100);x.bezierCurveTo(-10,-70,-30,-40,-20,-20);x.stroke();
  x.beginPath();x.moveTo(-20,-20);x.bezierCurveTo(40,-70,140,-60,190,10);x.stroke();
  // fosa temporal y arco cigomático
  hatch26(x,y=>{y.moveTo(-60,-60);y.bezierCurveTo(0,-110,110,-90,140,0);y.lineTo(100,40);y.lineTo(-40,40);y.closePath()},.5,5,.7,'rgba(36,31,27,.35)');
  x.lineWidth=2;x.fillStyle=BON;x.beginPath();x.moveTo(-110,26);x.quadraticCurveTo(-20,12,92,34);x.lineTo(92,56);x.quadraticCurveTo(-20,40,-104,58);x.closePath();x.fill();x.stroke();
  // conducto auditivo y apófisis mastoides
  x.fillStyle=INK26;x.beginPath();x.ellipse(118,62,14,18,.2,0,TAU);x.fill();
  // órbita
  x.fillStyle='rgb(70,62,54)';x.beginPath();x.moveTo(-178,-60);x.bezierCurveTo(-176,-112,-90,-112,-82,-60);x.bezierCurveTo(-80,-14,-110,6,-140,4);x.bezierCurveTo(-170,0,-180,-30,-178,-60);x.fill();x.stroke();
  hatch26(x,y=>{y.ellipse(-130,-52,40,40,0,0,TAU)},.8,3,.8,'rgba(10,8,6,.8)');
  // pómulo y nariz
  x.fillStyle=BON;x.beginPath();x.moveTo(-150,10);x.quadraticCurveTo(-120,26,-96,58);x.quadraticCurveTo(-120,74,-150,64);x.closePath();x.fill();x.stroke();
  x.fillStyle='rgb(60,54,46)';x.beginPath();x.moveTo(-196,20);x.quadraticCurveTo(-216,52,-200,92);x.quadraticCurveTo(-186,70,-178,40);x.closePath();x.fill();x.stroke();
  // maxilar con los dientes de arriba (raíces dentro)
  const UT=[[-192,15],[-176,15],[-160,18],[-140,20],[-118,22],[-92,28],[-62,30]];UT.forEach(([X,w],i)=>{x.fillStyle='rgb(246,242,232)';x.beginPath();rr(x,X,140,w-2,30,5);x.fill();x.stroke();x.lineWidth=.9;x.setLineDash([3,3]);x.beginPath();x.moveTo(X+w*.3,140);x.lineTo(X+w*.4,92);x.moveTo(X+w*.7,140);x.lineTo(X+w*.6,96);x.stroke();x.setLineDash([]);x.lineWidth=2.4});
  // mandíbula: cuerpo, ángulo, rama, cóndilo y coronoides
  const MD=y=>{y.moveTo(-198,178);y.quadraticCurveTo(-206,236,-186,290);y.quadraticCurveTo(-120,312,-20,300);y.quadraticCurveTo(50,292,82,262);y.quadraticCurveTo(96,230,90,180);y.lineTo(104,94);y.quadraticCurveTo(110,80,98,76);y.quadraticCurveTo(84,80,86,94);y.lineTo(66,128);y.quadraticCurveTo(50,110,34,64);y.lineTo(22,70);y.quadraticCurveTo(16,130,-26,176);y.closePath()};
  x.fillStyle=BON;x.beginPath();MD(x);x.fill();x.stroke();
  x.lineWidth=.8;x.strokeStyle='rgba(36,31,27,.5)';for(let i=0;i<10;i++){x.beginPath();x.moveTo(-180+i*4,286-i*3);x.quadraticCurveTo(-60,300-i*4,60,262-i*5);x.stroke()}x.strokeStyle=INK26;x.lineWidth=2.4;
  // dientes de abajo
  const LT2=[[-194,14],[-178,14],[-163,17],[-144,19],[-123,21],[-98,27],[-68,29]];LT2.forEach(([X,w])=>{x.fillStyle='rgb(246,242,232)';x.beginPath();rr(x,X,176,w-2,26,5);x.fill();x.stroke()});
  // agujero mentoniano
  x.fillStyle=INK26;x.beginPath();x.ellipse(-130,248,6,4,0,0,TAU);x.fill();
  x.restore()}
// lo que el radio le hace a la mandíbula (encima del cráneo, en las mismas coordenadas)
function necro26(x,cx,cy,s,k){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=INK26;
  for(let i=0;i<220*k;i++){const X=-190+hash(i*1.7)*270,Y=190+hash(i*2.9)*100;x.fillStyle=`rgba(36,31,27,${.3+.5*hash(i*3)})`;x.beginPath();x.arc(X,Y,.8+hash(i*5)*2.2,0,TAU);x.fill()}
  for(let i=0;i<7*k;i++){const X=-180+hash(i*4.4)*230,Y=200+hash(i*6.1)*70,r=6+hash(i*2)*10;x.fillStyle='rgb(50,44,38)';x.beginPath();for(let j=0;j<=12;j++){const a=j/12*TAU,q=r*(.7+.5*hash(i*13+j));j?x.lineTo(X+Math.cos(a)*q,Y+Math.sin(a)*q*.7):x.moveTo(X+Math.cos(a)*q,Y+Math.sin(a)*q*.7)}x.closePath();x.fill()}
  // grieta
  x.lineWidth=2;x.beginPath();x.moveTo(-60,186);x.lineTo(-52,214);x.lineTo(-66,240);x.lineTo(-54,268);x.lineTo(-62,300);x.stroke();x.restore()}
// ---------- LÁMINA 1: el taller ----------
function sheetTaller(){return sheet26('taller',4.1,x=>{pHead26(x,'DOC. 1','Taller de esferas luminosas','Orange, Nueva Jersey (EE. UU.) · hacia 1917–1926');
  const F=[70,215,760,520];x.save();x.beginPath();x.rect(...F);x.clip();
  x.fillStyle='rgb(222,216,200)';x.fillRect(...F);hatch26(x,y=>y.rect(70,215,760,330),0,7,.6,'rgba(36,31,27,.3)');
  for(let i=0;i<4;i++){const X=105+i*190;x.fillStyle='rgb(242,238,228)';x.fillRect(X,232,130,180);x.strokeStyle=INK26;x.lineWidth=2;x.strokeRect(X,232,130,180);x.lineWidth=1.2;x.beginPath();x.moveTo(X+65,232);x.lineTo(X+65,412);for(let k=1;k<4;k++){x.moveTo(X,232+k*45);x.lineTo(X+130,232+k*45)}x.stroke()}
  // lámparas
  [190,450,710].forEach(X=>{x.strokeStyle=INK26;x.lineWidth=1.2;x.beginPath();x.moveTo(X,215);x.lineTo(X,300);x.stroke();x.fillStyle='rgb(90,82,70)';x.beginPath();x.moveTo(X-26,322);x.lineTo(X-8,300);x.lineTo(X+8,300);x.lineTo(X+26,322);x.closePath();x.fill();x.stroke()});
  // fila de atrás
  const B=[155,300,450,600,745];B.forEach(X=>painterBody(x,X,452,.6,'w'));table26(x,70,830,452,.6);B.forEach((X,i)=>{painterArms(x,X,452,.6,'w');trayDials(x,X,452,.6,i)});
  // fila de delante (una se afila el pincel con los labios)
  const Fr=[170,360,550,735];Fr.forEach((X,i)=>painterBody(x,X,610,1,i===2?'lip':'w'));table26(x,70,830,610,1);Fr.forEach((X,i)=>{painterArms(x,X,610,1,i===2?'lip':'w');trayDials(x,X,610,1,i+7)});
  x.restore();x.strokeStyle=INK26;x.lineWidth=2;x.strokeRect(...F);
  pT(x,'Fig. 1 — Pintoras de esferas en el taller.',PW26/2,766,'italic 400 21px EBG',INK26,'center');
  pT(x,'INFORME — PERSONAL DEL TALLER',90,880,'600 25px EBG',INK26);
  typed26(x,['Puesto: pintora de esferas (números y agujas).','Personal: casi todo mujeres jóvenes.','Material: pintura luminosa de radio','(radio mezclado con sulfuro de zinc).','Se calcula que unas 4.000 en EE. UU. y Canadá.'],90,926,42)})}
function sheet1Shot(g,t){const u=t-LT(2),S=sheetTaller();
  sheetShot26(g,t,S,u,[[0,450,470,1.62,-.02],[1.1,450,520,1.5,-.02],[2.2,450,990,1.62,-.015],[3.2,470,860,1.42,-.012],[5.4,470,900,1.38,-.015]],(x,u)=>{
    penPath(x,loop26(450,600,370,120,1.1,3),seg01(u,1.1,1.9),PEN26,5);
    writeOn(x,'CHICAS JÓVENES',150,822,seg01(u,1.4,2.3),HF26,PEN26,1,11);
    penPath(x,loop26(520,1086,215,30,1.12,5),seg01(u,2.3,2.9),PEN26,4.5);
    penPath(x,und26(320,560,1024,7),seg01(u,3.3,3.8),RED26,5);
    arrP26(x,[[600,1010],[640,900],[630,760],[612,646]],seg01(u,3.7,4.3),RED26,5,18);writeOn(x,'RADIO',652,870,seg01(u,3.9,4.6),HF26,RED26,1,13)},'PINTORAS DE ESFERAS · 1917–1926',[680,1230])}
// ---------- LÁMINA 2: labio, tinta, pinta ----------
function sheetCiclo(){return sheet26('ciclo',6.3,x=>{pHead26(x,'DOC. 2','Instrucciones al personal','(práctica documentada en los talleres)');
  typed26(x,['Para afinar la punta del pincel:','pasarlo por los labios.'],120,238,36,'italic 400 26px EBG');
  profileLip(x,430,440,1.05);potDip(x,690,800,1);dialPaint(x,215,790,96);
  pT(x,'1',300,300,'600 30px EBG');pT(x,'2',760,690,'600 30px EBG');pT(x,'3',108,670,'600 30px EBG');
  typed26(x,['Repetir con cada número.','La pintura es inofensiva.'],120,1030,46,'400 28px EBG')})}
function sheet2Shot(g,t){const u=t-LT(3),S=sheetCiclo();
  sheetShot26(g,t,S,u,[[0,450,330,1.62,-.02],[1.7,450,360,1.58,-.02],[2.6,450,600,1.28,-.015],[4.4,450,620,1.26,-.015],[4.9,450,1050,1.58,-.012],[7.2,460,1070,1.5,-.012]],(x,u)=>{
    penPath(x,und26(120,420,284,9),seg01(u,.8,1.7),PEN26,5);
    writeOn(x,'LABIO',560,420,seg01(u,2.8,3.3),HF26,PEN26,1,21);arrP26(x,[[570,500],[640,560],[684,650]],seg01(u,3.0,3.4),PEN26,5,18);
    writeOn(x,'TINTA',590,950,seg01(u,3.3,3.8),HF26,PEN26,1,23);arrP26(x,[[600,860],[460,880],[330,860]],seg01(u,3.5,3.9),PEN26,5,18);
    writeOn(x,'PINTA',110,950,seg01(u,3.85,4.35),HF26,PEN26,1,25);arrP26(x,[[180,680],[220,580],[300,520]],seg01(u,4.0,4.4),PEN26,5,18);
    penPath(x,loop26(290,1066,210,34,1.12,7),seg01(u,4.6,5.5),RED26,5);penPath(x,und26(118,450,1066,3),seg01(u,5.5,5.8),RED26,4);
    writeOn(x,'FALSO',540,1086,seg01(u,5.7,6.5),'700 64px Hand',RED26,1,27)},'«LABIO, TINTA, PINTA»',[680,1230])}
// ---------- LÁMINA 3: «chicas fantasma» ----------
function sheetFantasma(){return sheet26('fant',8.8,x=>{pHead26(x,'DOC. 3','«Chicas fantasma»','lo que contaban las propias pintoras');
  const P=[150,215,600,540];x.fillStyle='rgb(18,16,14)';x.fillRect(...P);x.save();x.beginPath();x.rect(...P);x.clip();
  // la cara apenas se ve; brillan los dientes, las uñas y el polvo
  x.strokeStyle='rgba(150,146,136,.45)';x.lineWidth=1.6;x.beginPath();x.ellipse(450,480,110,140,0,0,TAU);x.stroke();
  x.beginPath();x.moveTo(330,450);x.bezierCurveTo(320,300,580,300,570,450);x.stroke();
  [-1,1].forEach(s=>{x.beginPath();x.ellipse(450+s*44,450,22,10,0,0,TAU);x.stroke()});
  x.save();x.shadowColor='rgba(255,255,255,.95)';x.shadowBlur=18;x.fillStyle='rgb(252,252,246)';
  for(let i=0;i<10;i++){const a=(i-4.5)/4.5,X=450+a*64,w=12-Math.abs(a)*3;x.beginPath();rr(x,X-w/2,540-4*a*a*3,w,20-Math.abs(a)*5,3);x.fill()}
  for(let i=0;i<8;i++){const a=(i-3.5)/3.5,X=450+a*52;x.beginPath();rr(x,X-5,566-6*a*a,10,13,3);x.fill()}
  x.strokeStyle='rgba(250,250,244,.7)';x.lineWidth=2.5;x.beginPath();x.moveTo(380,548);x.quadraticCurveTo(450,600,520,548);x.stroke();
  // mano junto a la mejilla: solo las uñas
  for(let i=0;i<4;i++){x.beginPath();x.ellipse(612+i*6,400+i*34,9,6,.4,0,TAU);x.fill()}x.beginPath();x.ellipse(570,520,9,6,-.6,0,TAU);x.fill();
  for(let i=0;i<220;i++){x.globalAlpha=.25+.6*hash(i*3);x.fillRect(200+hash(i*1.7)*500,240+hash(i*2.3)*500*(hash(i)>.5?.4:1),2,2)}x.globalAlpha=1;x.restore();
  x.restore();x.strokeStyle=INK26;x.lineWidth=2;x.strokeRect(...P);
  pT(x,'Fig. 3 — A oscuras: dientes, uñas y polvo en la ropa.',PW26/2,790,'italic 400 21px EBG',INK26,'center');
  typed26(x,['Algunas se pintaban los dientes y las uñas','para dar sustos al apagar la luz.','Volvían a casa brillando en la oscuridad:','las llamaban «chicas fantasma».'],100,880,46,'400 28px EBG')})}
function sheet3Shot(g,t){const u=t-LT(4),S=sheetFantasma();
  sheetShot26(g,t,S,u,[[0,450,500,1.7,-.02],[1.2,450,540,1.95,-.02],[1.9,450,960,1.55,-.015],[3.9,450,980,1.5,-.015]],(x,u)=>{
    penPath(x,und26(430,690,888,3),seg01(u,.9,1.5),PEN26,5);
    penPath(x,und26(390,760,980,5),seg01(u,2.0,2.6),PEN26,5);
    penPath(x,loop26(450,1012,165,32,1.12,9),seg01(u,2.6,3.3),RED26,5);writeOn(x,'¡brillaban!',540,1120,seg01(u,2.9,3.7),HF26,RED26,1,31)},'«CHICAS FANTASMA»',[680,1230])}
// ---------- LÁMINA 4: la mandíbula ----------
function elemBox(x,X,Y,num,sym,name){x.strokeStyle=INK26;x.lineWidth=2;x.fillStyle='rgb(240,236,224)';x.fillRect(X,Y,120,120);x.strokeRect(X,Y,120,120);pT(x,String(num),X+10,Y+28,'400 22px EBG');pT(x,sym,X+60,Y+86,'600 54px EBG',INK26,'center');pT(x,name,X+60,Y+112,'italic 400 18px EBG',INK26,'center')}
function sheetMandibula(){return sheet26('mand',2.7,x=>{pHead26(x,'LÁM. 4','Necrosis por radio','maxilar y mandíbula («mandíbula de radio», 1924)');
  elemBox(x,200,215,20,'Ca','calcio');elemBox(x,560,215,88,'Ra','radio');pT(x,'mismo grupo: el cuerpo los trata igual',450,370,'italic 400 20px EBG',INK26,'center');
  skull26(x,470,600,1.0);necro26(x,470,600,1.0,1);
  lead26(x,[300,745],[110,700],'maxilar');lead26(x,[330,880],[110,930],'mandíbula');
  typed26(x,['1924 — un dentista lo llama «mandíbula de radio».','1927 — más de 50 pintoras habían muerto.'],90,1090,44,'400 26px EBG')})}
function sheet4Shot(g,t){const u=t-LT(5),S=sheetMandibula();
  sheetShot26(g,t,S,u,[[0,450,330,1.55,-.02],[1.5,450,520,1.3,-.02],[2.9,440,820,1.55,-.015],[6.4,450,860,1.48,-.015],[7.3,450,1040,1.5,-.012],[8.9,450,1070,1.48,-.012]],(x,u)=>{
    arrP26(x,[[620,345],[640,470],[560,620],[420,800]],seg01(u,.4,1.2),PEN26,5,18);writeOn(x,'HUESO',650,520,seg01(u,.9,1.6),HF26,PEN26,1,41);
    writeOn(x,'≈',338,300,seg01(u,2.0,2.4),'700 90px Hand',PEN26,1,43);
    penPath(x,loop26(370,778,170,30,1.12,4),seg01(u,3.1,3.7),RED26,5);writeOn(x,'SANGRAN',600,900,seg01(u,3.4,4.1),HF26,RED26,1,45);
    [[-150,190],[-100,190]].forEach(([X,Y],i)=>{const k=seg01(u,4.15+i*.22,4.37+i*.22),cx=470+X,cy=600+Y;penPath(x,[[cx-14,cy-12],[cx+14,cy+12]],k,RED26,4.5);penPath(x,[[cx+14,cy-12],[cx-14,cy+12]],seg01(u,4.27+i*.22,4.49+i*.22),RED26,4.5)});
    writeOn(x,'SE CAEN',600,955,seg01(u,4.3,5.0),HF26,RED26,1,47);
    penPath(x,loop26(400,850,220,100,1.15,6),seg01(u,5.5,6.3),RED26,6);writeOn(x,'SE DESHACE',560,1012,seg01(u,5.9,6.8),HF26,RED26,1,49);
    penPath(x,und26(140,560,1146,8),seg01(u,7.5,8.1),RED26,5)},'MANDÍBULA DE RADIO · LÁM. 4',[690,1240])}
// ---------- LÁMINA 5: lo que queda en una esfera ----------
const GX0=150,GX1=800,GY0=300,GY1=740,gxY=yr=>GX0+yr/3200*(GX1-GX0),gyP=p=>GY1-p/100*(GY1-GY0);
function sheetGrafica(){return sheet26('graf',5.5,x=>{pHead26(x,'DOC. 5','Lo que queda en una esfera antigua','brillo de la pintura y radio-226 con los años (esquema)');
  x.strokeStyle='rgba(36,31,27,.25)';x.lineWidth=1;for(let i=1;i<=4;i++){x.beginPath();x.moveTo(GX0,gyP(i*25));x.lineTo(GX1,gyP(i*25));x.stroke();x.beginPath();x.moveTo(gxY(i*800),GY0);x.lineTo(gxY(i*800),GY1);x.stroke()}
  x.strokeStyle=INK26;x.lineWidth=2.2;x.beginPath();x.moveTo(GX0,GY0-20);x.lineTo(GX0,GY1);x.lineTo(GX1+20,GY1);x.stroke();
  [0,25,50,75,100].forEach(p=>pT(x,p+' %',GX0-12,gyP(p)+7,'400 19px EBG',INK26,'right'));[0,800,1600,2400,3200].forEach(y=>pT(x,y.toLocaleString('es-ES').replace(',','.'),gxY(y),GY1+30,'400 19px EBG',INK26,'center'));
  pT(x,'años',GX1,GY1+60,'italic 400 20px EBG',INK26,'right');
  // brillo: se apaga en pocas décadas (a esta escala, casi en vertical)
  x.setLineDash([8,6]);x.lineWidth=3;x.beginPath();curveP(y=>[gxY(y),gyP(100*Math.exp(-y/18))],0,160,40).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.lineTo(GX1,GY1-1);x.stroke();x.setLineDash([]);
  pT(x,'brillo de la pintura',GX0+34,GY0+40,'italic 400 21px EBG',INK26);
  // radio-226: la mitad cada 1.600 años
  x.lineWidth=4.5;x.beginPath();curveP(y=>[gxY(y),gyP(100*Math.pow(2,-y/1600))],0,3200,60).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();
  pT(x,'radio-226',gxY(2500),gyP(38),'italic 600 23px EBG',INK26);
  typed26(x,['Esquema. Una esfera vieja suele estar apagada:','la pintura se degrada; el radio sigue dentro.','A simple vista no se sabe: hace falta un detector.'],90,850,42,'400 25px EBG')})}
function sheet5Shot(g,t){const u=t-LT(6),S=sheetGrafica();
  sheetShot26(g,t,S,u,[[0,470,520,1.42,-.02],[1.0,330,540,1.62,-.02],[2.2,470,530,1.42,-.015],[3.3,460,560,1.5,-.015],[5.2,460,820,1.38,-.012],[6.7,450,960,1.46,-.012]],(x,u)=>{
    arrP26(x,[[212,330],[226,500],[214,690]],seg01(u,.8,1.5),PEN26,5,18);writeOn(x,'SE APAGA',238,520,seg01(u,1.0,1.8),HF26,PEN26,1,51);
    penPath(x,curveP(y=>[gxY(y),gyP(100*Math.pow(2,-y/1600))-8],0,1600,30),seg01(u,2.3,3.1),RED26,5);writeOn(x,'el radio, no',260,282,seg01(u,2.4,3.2),HF26,RED26,1,53);
    const xs=gxY(1600),ys=gyP(50);x.setLineDash([10,8]);penPath(x,[[xs,GY1],[xs,ys]],seg01(u,3.4,3.8),RED26,4);penPath(x,[[xs,ys],[GX0,ys]],seg01(u,3.8,4.2),RED26,4);x.setLineDash([]);
    writeOn(x,'1.600 años',xs-90,GY1+80,seg01(u,3.5,4.3),HF26,RED26,1,55);writeOn(x,'½',GX0-80,ys+16,seg01(u,4.2,4.5),'700 60px Hand',RED26,1,57);writeOn(x,'→ la mitad',xs+16,ys-18,seg01(u,4.6,5.4),HF26,RED26,1,59);
    writeOn(x,'NO BRILLA ≠ NO HAY RADIO',90,1040,seg01(u,5.35,6.2),'700 50px Hand',RED26,1,61);penPath(x,und26(90,780,1056,4),seg01(u,6.2,6.5),RED26,5)},'RADIO-226 · ESQUEMA',[680,1230])}
