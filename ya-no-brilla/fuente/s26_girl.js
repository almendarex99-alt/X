// ================== ELLA: una pintora de esferas de los años veinte (melena corta con flequillo, blusa clara, pichi oscuro) ==================
// La cara es un relieve iluminado píxel a píxel (s26_face.js); el pelo, el cuerpo y las manos se pintan en 2D.
// G: {cx,cy (centro de la cabeza), s (media anchura de la cabeza en px), look (0 mirando el trabajo .. 1 mirando a la cámara), roll,
//     mouth, smile, gore (0..4), glow (0..1), R/L (manos), brush, eyes, deadEyes, drip, front (delante del mostrador)}
const GIRL={skin:186,hair:30,blouse:150,collar:204,apron:58};
function girlPose(G){const s=G.s,th=lerp(.95,-.05,G.look??0),fy=Math.cos(th),sn=Math.sin(th),ro=G.roll||0,cr=Math.cos(ro),sr=Math.sin(ro);const ox=G.cx,oy=G.cy+s*.32*sn;
  const P=(u,v,z)=>{const dx=u*s,dy=s*(v*fy+z*sn);return [ox+dx*cr-dy*sr,oy+dx*sr+dy*cr]};
  const M=mouthF(G);const o={s,ox,oy,th,fy,sn,P};o.mouth=P(0,MY+M.o/2,.95);o.mouth[2]=1;o.eyeL=P(-.38,-.12,.9);o.eyeR=P(.38,-.12,.9);return o}
function mouthPos(G){return girlPose(G).mouth}
// ---------- el cuerpo (detrás del mostrador: se recorta en el borde, salvo si está delante) ----------
function girlBody(x,G){const s=G.s,cx=G.cx,sy=G.cy+s*1.95;x.save();if(!G.front){x.beginPath();x.rect(-2000,-2000,5000,2000+FAR+2);x.clip()}
  const bot=G.front?sy+s*9:FAR+40;
  // cuello
  x.fillStyle=gy(GIRL.skin-10);x.fillRect(cx-s*.42,G.cy+s*.5,s*.84,s*1.6);
  // blusa: hombros caídos y mangas abullonadas
  x.fillStyle=gy(GIRL.blouse);x.beginPath();x.moveTo(cx-s*2.35,bot);x.lineTo(cx-s*2.45,sy+s*.9);x.bezierCurveTo(cx-s*2.6,sy+s*.15,cx-s*1.9,sy-s*.2,cx-s*.75,sy-s*.18);x.lineTo(cx+s*.75,sy-s*.18);x.bezierCurveTo(cx+s*1.9,sy-s*.2,cx+s*2.6,sy+s*.15,cx+s*2.45,sy+s*.9);x.lineTo(cx+s*2.35,bot);x.closePath();x.fill();
  x.strokeStyle=gy(140,.55);x.lineWidth=s*.06;[[-2.1,.4,-1.7,1.4],[2.1,.4,1.7,1.4],[-2.2,1.2,-2.0,2.4],[2.2,1.2,2.0,2.4]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(cx+a*s,sy+b*s);x.quadraticCurveTo(cx+(a+c)/2*s+s*.15,sy+(b+d)/2*s,cx+c*s,sy+d*s);x.stroke()});
  // pichi oscuro con tirantes
  x.fillStyle=gy(GIRL.apron);x.beginPath();x.moveTo(cx-s*1.25,sy+s*1.05);x.quadraticCurveTo(cx,sy+s*1.25,cx+s*1.25,sy+s*1.05);x.lineTo(cx+s*1.45,bot);x.lineTo(cx-s*1.45,bot);x.closePath();x.fill();
  x.fillRect(cx-s*1.2,sy-s*.05,s*.36,s*1.2);x.fillRect(cx+s*.84,sy-s*.05,s*.36,s*1.2);x.fillStyle=gy(150);x.beginPath();x.arc(cx-s*1.02,sy+s*1.0,s*.08,0,TAU);x.arc(cx+s*1.02,sy+s*1.0,s*.08,0,TAU);x.fill();
  // cuello redondo de la blusa
  x.fillStyle=gy(GIRL.collar);[-1,1].forEach(d=>{x.beginPath();x.moveTo(cx,sy+s*.05);x.quadraticCurveTo(cx+d*s*.5,sy-s*.35,cx+d*s*1.0,sy-s*.2);x.quadraticCurveTo(cx+d*s*1.0,sy+s*.36,cx+d*s*.08,sy+s*.4);x.closePath();x.fill()});
  if(G.gore>1.4)bloodSheet(x,cx,sy-s*.25,s,clamp((G.gore-1.4)/2.6),G.seed||1);
  if(G.gore>=3.5){const sd=G.seed||1;x.fillStyle=gy(10,.95);for(let i=0;i<7;i++){const X=cx+(hash(sd+i*2.7)-.5)*s*.72,y0=G.cy+s*1.1,L=s*(.5+1.1*hash(sd+i*1.3)),w=s*(.025+.03*hash(i*4.1));x.beginPath();x.moveTo(X-w,y0);x.bezierCurveTo(X-w*1.2,y0+L*.3,X-w*.6+(hash(i)-.5)*s*.06,y0+L*.7,X-w*.5,y0+L);x.arc(X,y0+L,w*.75,PI,0,true);x.bezierCurveTo(X+w*.6,y0+L*.7,X+w*1.1,y0+L*.3,X+w,y0);x.closePath();x.fill()}}
  x.restore()}
function bloodSheet(x,cx,y0,s,k,seed){x.fillStyle=gy(12,.94);x.beginPath();x.moveTo(cx-s*.3,y0);const P=[];for(let i=0;i<=18;i++){const a=i/18,X=cx+lerp(-.7,.7,a)*s*(.45+.9*k)+(hash(seed+i*5.1)-.5)*s*.12,Y=y0+s*(.5+2.4*k)*(.5+.5*hash(seed+i*1.7))*(1-.35*Math.abs(a-.5));P.push([X,Y])}
  for(let i=0;i<P.length;i++){const p=P[i],q=P[i-1]||[cx-s*.3,y0];x.quadraticCurveTo(q[0],q[1]+s*.08,(p[0]+q[0])/2,(p[1]+q[1])/2)}x.lineTo(cx+s*.3,y0);x.closePath();x.fill();
  // chorretones con gota al final, salpicaduras alrededor
  for(let i=0;i<9;i++){const X=cx+(hash(seed+i*3.3)-.5)*s*1.6*k,L=s*(.8+hash(seed+i)*2.8)*k,w=s*(.03+hash(i*2)*.05),Y0=y0+s*.4;x.beginPath();x.moveTo(X-w,Y0);x.bezierCurveTo(X-w,Y0+L*.4,X-w*.5+(hash(i*7)-.5)*s*.05,Y0+L*.8,X-w*.45,Y0+L);x.arc(X,Y0+L,w*.7,PI,0,true);x.bezierCurveTo(X+w*.5,Y0+L*.8,X+w,Y0+L*.4,X+w,Y0);x.closePath();x.fill()}
  for(let i=0;i<26;i++){const r=s*(.015+.04*hash(seed+i*9.1))*k,X=cx+(hash(seed+i*4.7)-.5)*s*3.2,Y=y0+s*(.1+3*hash(seed+i*6.3))*k;x.beginPath();x.ellipse(X,Y,r,r*(.7+.6*hash(i)),hash(i*3)*3,0,TAU);x.fill()}}
// ---------- brazos y manos ----------
function arm2(S,Hn,Lu,Lf,dir){const dx=Hn[0]-S[0],dy=Hn[1]-S[1],d=Math.max(1,Math.hypot(dx,dy)),dd=Math.min(d,Lu+Lf-1);const a=(Lu*Lu-Lf*Lf+dd*dd)/(2*dd),h=Math.sqrt(Math.max(0,Lu*Lu-a*a));const ux=dx/d,uy=dy/d;return [S[0]+ux*a-uy*h*dir,S[1]+uy*a+ux*h*dir]}
function limb(x,a,b,w0,w1,col){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;x.fillStyle=col;x.beginPath();x.moveTo(a[0]+nx*w0,a[1]+ny*w0);x.lineTo(b[0]+nx*w1,b[1]+ny*w1);x.arc(b[0],b[1],w1,Math.atan2(ny,nx),Math.atan2(ny,nx)+PI);x.lineTo(a[0]-nx*w0,a[1]-ny*w0);x.arc(a[0],a[1],w0,Math.atan2(-ny,-nx),Math.atan2(-ny,-nx)+PI);x.closePath();x.fill()}
function handShape(x,s,grip){// mano en pinza (sujeta el pincel o el reloj): palma, dedos doblados y pulgar
  x.fillStyle=gy(GIRL.skin);x.beginPath();x.ellipse(s*.2,0,s*.42,s*.3,0,0,TAU);x.fill();
  for(let i=0;i<4;i++){const y=(i-1.5)*s*.15,l=s*(grip?.34:.5)*(1-.12*Math.abs(i-1.5));x.beginPath();x.ellipse(s*.55+l*.5,y,l*.55,s*.075,(i-1.5)*.08,0,TAU);x.fill()}
  x.beginPath();x.ellipse(s*.48,-s*.28,s*.26,s*.08,-.6,0,TAU);x.fill();x.fillStyle=gy(120,.6);for(let i=0;i<4;i++){x.fillRect(s*.5,(i-1.5)*s*.15-s*.01,s*.04,s*.02)}}
function girlArms(x,G,erase){const s=G.s,sy=G.cy+s*2.0;const SL=[G.cx-s*2.15,sy+s*.2],SR=[G.cx+s*2.15,sy+s*.2];const out={};
  [['L',SL,G.L,-1],['R',SR,G.R,1]].forEach(([k,S,Hn,d])=>{if(!Hn)return;const up=clamp((FAR-s*.6-Hn[1])/(s*2.5)),E=G.front?arm2(S,Hn,s*2.9,s*2.7,d):[S[0]+d*s*lerp(.35,.15,up),lerp(FAR+s*.25,FAR-s*.15,up)];out[k]={S,E,Hn};
    if(!erase){x.save();x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=s*.25}limb(x,S,E,s*.6,s*.46,erase||gy(GIRL.blouse-14));limb(x,E,Hn,s*.38,s*.27,erase||gy(GIRL.skin-4));if(!erase)x.restore();
    x.save();x.translate(Hn[0],Hn[1]);x.rotate(Math.atan2(Hn[1]-E[1],Hn[0]-E[0]));if(!erase){x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=s*.22}if(erase){x.fillStyle=erase;x.beginPath();x.ellipse(s*.4,0,s*.8,s*.42,0,0,TAU);x.fill()}else handShape(x,s,1);x.restore()});
  return out}
// el pincel: mango fino; la punta (pelo) donde va la pintura
function brushGeo(G){if(!G.brush)return null;const {tip,ang}=G.brush,L=G.s*1.6;return {tip,end:[tip[0]+Math.cos(ang)*L,tip[1]+Math.sin(ang)*L],ang}}
function brushAlb(x,G,col){const b=brushGeo(G);if(!b)return;x.strokeStyle=col||gy(110);x.lineCap='round';x.lineWidth=G.s*.08;x.beginPath();x.moveTo(b.end[0],b.end[1]);x.lineTo(b.tip[0]+Math.cos(b.ang)*G.s*.22,b.tip[1]+Math.sin(b.ang)*G.s*.22);x.stroke();
  x.strokeStyle=col||gy(150);x.lineWidth=G.s*.06;x.beginPath();x.moveTo(b.tip[0]+Math.cos(b.ang)*G.s*.22,b.tip[1]+Math.sin(b.ang)*G.s*.22);x.lineTo(b.tip[0],b.tip[1]);x.stroke()}
function brushEmi(x,G,a){const b=brushGeo(G);if(!b||a<=0)return;const gr=x.createRadialGradient(b.tip[0],b.tip[1],0,b.tip[0],b.tip[1],G.s*.8);gr.addColorStop(0,gy(255,.45*a));gr.addColorStop(1,gy(255,0));x.fillStyle=gr;x.beginPath();x.arc(b.tip[0],b.tip[1],G.s*.8,0,TAU);x.fill();
  x.strokeStyle=gy(255,.95*a);x.lineWidth=G.s*.07;x.lineCap='round';x.beginPath();x.moveTo(b.tip[0]+Math.cos(b.ang)*G.s*.2,b.tip[1]+Math.sin(b.ang)*G.s*.2);x.lineTo(b.tip[0],b.tip[1]);x.stroke()}
// ---------- el pelo: melena por detrás, flequillo y mechones de los lados por delante (en unidades de la cabeza, ya inclinada) ----------
function hairBackPath(x,Q){const {fy,sn}=Q,top=-Math.hypot(1.48*fy,1.08*sn),bot=.95*fy+.3*sn;x.beginPath();x.moveTo(-.86,bot+.03);x.bezierCurveTo(-1.04,bot+.01,-1.12,bot-.22,-1.13,.3*fy+.15*sn);x.bezierCurveTo(-1.16,-.2*fy,-1.12,top*.55,-.86,top*.84);x.bezierCurveTo(-.6,top*1.03,-.28,top*1.05,0,top*1.05);x.bezierCurveTo(.28,top*1.05,.6,top*1.03,.86,top*.84);x.bezierCurveTo(1.12,top*.55,1.16,-.2*fy,1.13,.3*fy+.15*sn);x.bezierCurveTo(1.12,bot-.22,1.04,bot+.01,.86,bot+.03);x.quadraticCurveTo(0,bot-.14,-.86,bot+.03);x.closePath();
  for(let i=0;i<14;i++){const a=i/13,u=lerp(-1.1,1.1,a),yy=(u<0?-1:1);x.moveTo(u,bot-.05);x.lineTo(u+(hash(i)-.5)*.06,bot+.06+hash(i*3)*.06);x.lineTo(u+.05,bot-.04)}}
function hairFrontPath(x,Q,sd){const {fy,sn}=Q,top=-Math.hypot(1.52*fy,1.12*sn),yf=u=>(-.37+.04*Math.sin(u*9+sd)+.03*hash(sd+Math.round(u*20)))*fy+.86*sn*Math.sqrt(Math.max(0,1-u*u*.8));
  x.beginPath();x.moveTo(-1.18,-.42*fy+.5*sn);x.bezierCurveTo(-1.18,top*.75,-.6,top-.02,0,top-.02);x.bezierCurveTo(.6,top-.02,1.18,top*.75,1.18,-.42*fy+.5*sn);
  for(let i=0;i<=24;i++){const u=lerp(.9,-.9,i/24);x.lineTo(u,yf(u))}x.closePath();
  [-1,1].forEach(d=>{const yt=-.45*fy+.6*sn,yb=.88*fy+.33*sn;x.moveTo(d*.86,yt);x.bezierCurveTo(d*.91,yt+.3*fy,d*.93,.45*fy+.3*sn,d*.89,yb);x.quadraticCurveTo(d*.96,yb+.06,d*1.05,yb-.02);x.bezierCurveTo(d*1.1,.4*fy+.2*sn,d*1.1,yt+.1,d*1.0,yt-.12);x.closePath()})}
function hairStrands(x,Q,sd){const {fy,sn}=Q;x.lineCap='round';for(let i=0;i<34;i++){const u=lerp(-.95,.95,hash(sd+i*1.3)),y0=-1.0*fy-.2*sn+hash(i)*.2,y1=(-.4+.05*hash(i*3))*fy+.84*sn;x.strokeStyle=gy(i%3?60:80,.5);x.lineWidth=.025;x.beginPath();x.moveTo(u*.8,y0);x.quadraticCurveTo(u*.95,(y0+y1)/2,u,y1);x.stroke()}
  [-1,1].forEach(d=>{for(let i=0;i<8;i++){const u=d*(.85+i*.04);x.strokeStyle=gy(70,.5);x.lineWidth=.02;x.beginPath();x.moveTo(u,-.4*fy+.5*sn);x.quadraticCurveTo(u+d*.05,.3*fy+.3*sn,u-d*.03,.97*fy+.3*sn);x.stroke()}})}
// ---------- la cabeza ----------
const glowMode=G=>(G.glow||0)>0;
function faceRender(G,Q){const R=clamp(Math.round(G.s*(G._z||1)*1.1),40,300),M=mouthF(G),F=Object.assign({},G,{jaw:G.gore>=3.5?clamp((G.gore-3.5)*2):0});
  if(glowMode(G)){const a=G.glow,L=[{p:[0,MY+M.o*.5,1.22],i:2.7*a*(.55+.45*clamp((G.mouth||0)*2.5+(G.lips||0))),k:2.2},{p:[.25,2.8,1.6],i:3.0*a*(G.fill??1),k:.18},{p:[-.6,-.4,2.4],i:.35*a,k:.3}];if(G.lips>0)L.push({p:[.1,MY+.02,1.15],i:1.4*a*G.lips,k:4});
    return faceLight(F,R,L,{amb:.02})}
  return faceLight(F,R,[],{amb:.3,dir:{d:[0,.25,1],i:.85},spec:.25})}
function faceDraw(x,G,Q,tex,black){const s=G.s,{fy,sn}=Q;x.save();x.translate(Q.ox,Q.oy);x.rotate(G.roll||0);if(black)x.filter='brightness(0)';x.drawImage(tex,-FU0*s,(-FV0*fy+.9*sn)*s,FUW*s,FVH*fy*s);x.filter='none';x.restore()}
function hairDraw(x,G,Q,which,col){const s=G.s;x.save();x.translate(Q.ox,Q.oy);x.rotate(G.roll||0);x.scale(s,s);x.fillStyle=col||gy(GIRL.hair);if(which==='back')hairBackPath(x,Q);else hairFrontPath(x,Q,G.seed||3);x.fill('nonzero');if(!col&&which!=='back')hairStrands(x,Q,G.seed||3);x.restore()}
// todo junto (albedo): cuerpo, brazos, cabeza, pincel; deja la pose, la cara y los brazos para la luz y lo que brilla
function girlAlb(x,G){const Q=girlPose(G);G._Q=Q;girlBody(x,G);const tex=faceRender(G,Q);G._tex=tex;const front=G.R&&G.R[1]<G.cy+G.s*1.9;
  const head=()=>{hairDraw(x,G,Q,'back');faceDraw(x,G,Q,tex,glowMode(G));hairDraw(x,G,Q,'front')};
  if(!front){G._arms=girlArms(x,G);head()}else{head();G._arms=girlArms(x,G)}brushAlb(x,G);G._front=front;return Q}
function girlEmiAll(x,G){if(!G._Q)return;const Q=G._Q,a=G.glow||0;
  if(glowMode(G)){faceDraw(x,G,Q,G._tex,0);x.save();x.globalCompositeOperation='destination-out';hairDraw(x,G,Q,'front','#000');if(G._front){girlArms(x,G,'#000');brushAlb(x,G,'#000')}x.restore()}
  if(a>0){// uñas pintadas, polvo en la blusa y las manos
    if(G._arms)['L','R'].forEach(k=>{const A=G._arms[k];if(!A)return;const Hn=A.Hn,ang=Math.atan2(Hn[1]-A.E[1],Hn[0]-A.E[0]);for(let i=0;i<4;i++){const l=G.s*.62,X=Hn[0]+Math.cos(ang)*(G.s*.55+l)-Math.sin(ang)*(i-1.5)*G.s*.15,Y=Hn[1]+Math.sin(ang)*(G.s*.55+l)+Math.cos(ang)*(i-1.5)*G.s*.15;x.fillStyle=gy(255,.8*a);x.beginPath();x.arc(X,Y,G.s*.045,0,TAU);x.fill()}
      if(a>.4){const gg=x.createRadialGradient(Hn[0],Hn[1],0,Hn[0],Hn[1],G.s*.9);gg.addColorStop(0,gy(255,.12*(a-.3)));gg.addColorStop(1,gy(255,0));x.fillStyle=gg;x.fillRect(Hn[0]-G.s,Hn[1]-G.s,2*G.s,2*G.s)}});
    if(a>.45){const n=Math.floor(160*(a-.4));for(let i=0;i<n;i++){const X=G.cx+(hash(i*1.7)-.5)*G.s*4.6,Y=G.cy+G.s*(1.7+hash(i*2.9)*2.2);if(Y>FAR&&!G.front)continue;x.fillStyle=gy(255,(.15+.35*hash(i*5))*(a-.4));x.fillRect(X,Y,1.6,1.6)}}
    brushEmi(x,G,a*(G.brushGlow??1))}}
// luces que pone ella en la escena (para el pelo, el cuello, la blusa, las manos y lo que hay en el mostrador)
function girlLights(G){const a=G.glow||0;if(a<=0||!G._Q)return [];const M=G._Q.mouth,L=[];L.push([M[0],M[1]+G.s*.3,G.s*(2.6+1.6*a),.6*a*(.5+.5*clamp((G.mouth||0)*2.5+(G.lips||0)))]);
  const b=brushGeo(G);if(b)L.push([b.tip[0],b.tip[1],G.s*3.4,.75*a*(G.brushGlow??1)]);if(G._arms)['L','R'].forEach(k=>{const A=G._arms[k];if(A)L.push([A.Hn[0],A.Hn[1],G.s*2.8,.45*a])});
  if(a>.5)L.push([G.cx,G.cy+G.s*1.5,G.s*6,.25*(a-.4)]);return L}
