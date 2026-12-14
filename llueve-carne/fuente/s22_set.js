// ================== EL PATIO (un pueblo de Teruel): el pajar con su portón, el cortado de los buitres, el coche, la caseta del perro ==================
// ---------- piezas (las del Nº 7 y el Nº 8) ----------
function grid(Q,P,a0,a1,b0,b1,c,o={}){const st=o.s||.45,cut=(v0,v1)=>{const s=new Set([v0,v1]);const n=Math.max(1,Math.round((v1-v0)/st));for(let i=1;i<n;i++)s.add(+(v0+(v1-v0)*i/n).toFixed(4));return [...s].sort((a,b)=>a-b)};
  const A=cut(a0,a1),B=cut(b0,b1);for(let i=0;i<A.length-1;i++)for(let j=0;j<B.length-1;j++){const a=(A[i]+A[i+1])/2,b=(B[j]+B[j+1])/2;
    Q.push({p:[P(A[i],B[j]),P(A[i+1],B[j]),P(A[i+1],B[j+1]),P(A[i],B[j+1])],c:o.col?o.col(a,b,i,j):c,bias:o.bias||0,f:o.f})}}
function abox(Q,x0,x1,y0,y1,z0,z1,c,o={}){const f=(p,k)=>Q.push({p,c:c.map(v=>v*k),bias:o.bias||0,f:o.f,e:o.e});
  f([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],1.06);if(!o.nb)f([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],.6);
  f([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],o.kz??.86);f([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],o.kz??.86);
  f([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],o.kx??.74);f([[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],o.kx??.74)}
function leaf(Q,h,d,w,y0,y1,a,s,c,o={}){const ca=Math.cos(a),sa=Math.sin(a)*s,dx=d[0]*ca-d[1]*sa,dz=d[0]*sa+d[1]*ca,fx=h[0]+dx*w,fz=h[1]+dz*w;
  const p=[[h[0],y0,h[1]],[fx,y0,fz],[fx,y1,fz],[h[0],y1,h[1]]];Q.push({p,c,bias:o.bias||0,f:o.f});return {free:[fx,fz],dir:[dx,dz],p}}
const lit3=(env,p)=>lightAt(env,p[0],p[1],p[2]);
const HX0=-.65;   // (lo usa s20_fig.js)
const projPts=(K,pts)=>{const o=[];for(const p of pts){const q=K.P(p[0],p[1],p[2]);if(!q)return null;o.push(q)}return o};
const pathPts=(g,s)=>{g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
// ---------- medidas ----------
const BZ=11,BX0=-3.6,BX1=3.6,BEAVE=4.0,BRIDGE=5.9;             // el frente del pajar (hastial) en z = 11
const DX0=-1.3,DX1=1.3,DH=2.85;                                  // el portón: dos hojas de 1,3 m
const BULB=[0,3.35,BZ-.28];                                      // la bombilla con su tulipa encima del portón
const CAR={x0:-3.5,x1:-1.85,z0:4.2,z1:8.0};                       // el coche viejo (blanco), de culo a la cámara
const LINE={x0:2.5,x1:5.2,z:5.4,y:2.0};                           // el tendedero con dos sábanas
const KEN={x0:2.55,x1:3.35,z0:9.4,z1:10.35,h:.85};              // la caseta del perro, pegada al pajar
const KEN_RING=[2.42,.55,BZ-.02];                                 // la argolla de la cadena en la pared del pajar
const TROUGH={x0:-3.3,x1:-2.0,z0:9.85,z1:10.45,h:.55};            // la pila de piedra
const DOOR_C=[0,0,BZ];                                             // el centro del portón (en el suelo)
const PILE=[.05,0,BZ-1.25];                                        // donde cae siempre la carne: delante del portón
const CAMP={x:.25,y:3.7,z:0,F:760};Object.assign(CAMP,aimCam(CAMP,[0,1.9,BZ],760));const CAMPP=[CAMP.x,CAMP.y,CAMP.z];
// ---------- texturas (en caché) ----------
const groundTex=()=>txc('g22',1400,1100,(x,w,h)=>{x.fillStyle='rgb(150,128,100)';x.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){const px=hash(i*3.1)*w,py=hash(i*5.7)*h,r=8+hash(i*2.2)*60,gr=x.createRadialGradient(px,py,0,px,py,r);const d=hash(i*9.1);gr.addColorStop(0,d<.5?'rgba(110,92,70,.22)':'rgba(190,170,140,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<5200;i++){const px=hash(i*1.3+.2)*w,py=hash(i*7.9+.5)*h,r=1+hash(i*4.4)**3*7,c=120+hash(i*6.6)*100;x.fillStyle=`rgba(${c},${c*.92|0},${c*.8|0},.75)`;x.beginPath();x.ellipse(px,py,r,r*.7,hash(i)*3,0,7);x.fill();if(r>3){x.fillStyle='rgba(40,30,20,.35)';x.beginPath();x.ellipse(px+1,py+r*.5,r,r*.35,0,0,7);x.fill()}}
  // las rodadas del coche y la parte de cemento junto a la casa (abajo)
  x.strokeStyle='rgba(90,72,52,.25)';x.lineWidth=26;[[.18,.25],[.3,.37]].forEach(([a,b])=>{x.beginPath();x.moveTo(a*w,h);x.bezierCurveTo(a*w,h*.6,b*w,h*.5,b*w,h*.25);x.stroke()});
  x.fillStyle='rgba(176,170,160,.9)';x.fillRect(0,h*.86,w,h*.14);for(let i=0;i<30;i++){x.strokeStyle='rgba(90,86,80,.4)';x.lineWidth=1.5;x.beginPath();const sx=hash(i*3.3)*w;x.moveTo(sx,h*.86);x.lineTo(sx+(hash(i)-.5)*80,h)}x.stroke();
  // hierbajos secos junto a las paredes
  for(let i=0;i<260;i++){const side=hash(i*2.7)<.5,px=side?hash(i*3.9)*60:w-hash(i*3.9)*60,py=hash(i*8.3)*h*.86,hh=8+hash(i*5.5)*26;x.strokeStyle=`rgba(${120+hash(i)*50|0},${110+hash(i*2)*40|0},60,.7)`;x.lineWidth=2;x.beginPath();x.moveTo(px,py);x.lineTo(px+(hash(i*7)-.5)*14,py-hh);x.stroke()}});
const stoneWall=(x,w,h,seed,plaster=.55)=>{x.fillStyle='rgb(150,132,108)';x.fillRect(0,0,w,h);
  for(let r=0,y=h;y>0;r++){const rh=22+hash(seed+r*1.7)*22;let px=-hash(seed+r)*40;while(px<w){const sw=34+hash(seed+r*3.3+px)*58,c=110+hash(seed+r+px*.37)*70;x.fillStyle=`rgb(${c},${c*.88|0},${c*.7|0})`;
      x.beginPath();x.roundRect?x.roundRect(px+2,y-rh+2,sw-4,rh-4,6):x.rect(px+2,y-rh+2,sw-4,rh-4);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.fillRect(px+2,y-5,sw-4,3);px+=sw}y-=rh}
  // el enlucido (cal) que queda en la parte alta, desconchado
  if(plaster>0){const yp=h*(1-plaster);for(let i=0;i<w;i+=4){const top=yp+Math.sin(i*.03+seed)*18+hash(seed+i*.1)*20;x.fillStyle='rgba(200,190,170,.82)';x.fillRect(i,0,4,top)}
    for(let i=0;i<70;i++){const px=hash(seed+i*2.9)*w,py=hash(seed+i*6.1)*yp,r=6+hash(seed+i*1.1)*22;x.fillStyle='rgba(150,132,108,.55)';x.beginPath();x.ellipse(px,py,r,r*.6,hash(i)*3,0,7);x.fill()}
    for(let i=0;i<40;i++){const px=hash(seed+i*4.7)*w;const gr=x.createLinearGradient(px,0,px,h);gr.addColorStop(0,'rgba(80,70,55,.12)');gr.addColorStop(1,'rgba(80,70,55,0)');x.fillStyle=gr;x.fillRect(px,0,6+hash(i)*14,h)}}};
const barnTex=()=>txc('b22',792,440,(x,w,h)=>stoneWall(x,w,h,11,.4));
const gableTex=()=>txc('gb22',792,210,(x,w,h)=>stoneWall(x,w,h,23,1));
const doorTx22=(side)=>txc('d22'+side,286,627,(x,w,h)=>{const pl=6;for(let i=0;i<pl;i++){const c=[70+hash(side*9+i)*14,96+hash(side*7+i)*12,92+hash(side*5+i)*10];x.fillStyle=`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;x.fillRect(i*w/pl,0,w/pl,h);
    x.fillStyle='rgba(20,24,20,.55)';x.fillRect(i*w/pl,0,3,h)}
  for(let i=0;i<120;i++){const px=hash(side*3+i*2.1)*w,py=hash(side+i*4.3)*h,r=6+hash(i*3.3)*30;x.fillStyle=`rgba(${120+hash(i)*30|0},${96+hash(i*2)*20|0},70,.85)`;x.beginPath();x.ellipse(px,py,r*.4,r,0,0,7);x.fill()}
  // los travesaños y las bisagras de hierro
  [.12,.5,.88].forEach(k=>{x.fillStyle='rgba(50,60,56,.9)';x.fillRect(0,k*h-14,w,28);x.fillStyle='rgba(30,26,24,.9)';const hx=side?w-110:0;x.fillRect(hx,k*h-6,110,12)});
  if(side===0){x.fillStyle='rgba(30,26,24,.9)';x.fillRect(w-26,h*.47,22,70)}});
const CLZ=105,CLY0=-2,CLY1=46;
const cliffTop=x=>37+5*Math.sin(x*.045+.7)+3*Math.sin(x*.13+2.1)+1.4*Math.sin(x*.41);
const HOLES=[...Array(30)].map((_,i)=>{const x=(hash(i*4.13+.3)-.5)*(i<18?34:280),y=i<18?26+hash(i*6.31)*10:8+hash(i*6.31)*26;return {x,y,w:.9+hash(i*2.2)*1.5,h:.5+hash(i*8.8)*.6}});
// se pinta en metros (x desde x0, y desde arriba), así las dos texturas coinciden
function cliffPaint(x,w,h,ppm,x0){const X=m=>(m-x0)*ppm,Y=m=>(CLY1-m)*ppm,S=m=>m*ppm;const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgb(196,150,110)');gr.addColorStop(.45,'rgb(178,128,92)');gr.addColorStop(1,'rgb(138,100,76)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  const xa=x0,xb=x0+w/ppm;
  // estratos de conglomerado rojizo y bancos de caliza clara, ondulados
  for(let i=0;i<34;i++){const y=1+hash(i*2.3)*44,th=.2+hash(i*3.9)*1.1,c=hash(i*5.1);x.fillStyle=c<.55?`rgba(126,84,60,${.18+c*.3})`:`rgba(222,196,160,${.12+c*.18})`;x.beginPath();
    for(let m=xa;m<=xb+2;m+=2)x.lineTo(X(m),Y(y+Math.sin(m*.05+i)*.8+Math.sin(m*.17+i*2)*.3));for(let m=xb+2;m>=xa-2;m-=2)x.lineTo(X(m),Y(y-th+Math.sin(m*.05+i)*.8));x.closePath();x.fill()}
  // manchas de color (óxido y líquenes)
  for(let i=0;i<Math.ceil((xb-xa)*6);i++){const m=xa+hash(i*1.9+.4)*(xb-xa),y=hash(i*7.3+.2)*44,r=.5+hash(i*3.1)*3;x.fillStyle=hash(i*4.4)<.5?'rgba(110,66,46,.14)':'rgba(232,214,178,.12)';x.beginPath();x.ellipse(X(m),Y(y),S(r*1.6),S(r*.8),0,0,7);x.fill()}
  // el conglomerado: cantos rodados metidos en la roca (con su luz y su sombra)
  const np=Math.ceil((xb-xa)*46*Math.min(1,ppm/12));for(let i=0;i<np;i++){const m=xa+hash(i*.913+.17)*(xb-xa),y=hash(i*.577+.31)*45,r=.06+hash(i*1.37)**2*.32;if(S(r)<.7)continue;const c=120+hash(i*2.9)*90;
    x.fillStyle=`rgba(${c|0},${c*.8|0},${c*.64|0},.8)`;x.beginPath();x.ellipse(X(m),Y(y),S(r),S(r*.75),hash(i)*3,0,7);x.fill();if(S(r)>2){x.fillStyle='rgba(50,30,22,.35)';x.beginPath();x.ellipse(X(m),Y(y)+S(r*.35),S(r*.9),S(r*.3),0,0,7);x.fill();x.fillStyle='rgba(255,240,210,.25)';x.beginPath();x.ellipse(X(m)-S(r*.2),Y(y)-S(r*.3),S(r*.4),S(r*.2),0,0,7);x.fill()}}
  // chorreras oscuras de agua y grietas verticales
  for(let i=0;i<Math.ceil((xb-xa)*.8);i++){const m=xa+hash(i*2.17+.5)*(xb-xa),y=8+hash(i*3.71)*36,l=3+hash(i*1.3)*12,w=.3+hash(i*4.9)*1.2;const g3=x.createLinearGradient(0,Y(y),0,Y(y-l));g3.addColorStop(0,'rgba(70,48,38,.3)');g3.addColorStop(1,'rgba(70,48,38,0)');x.fillStyle=g3;x.fillRect(X(m),Y(y),S(w),S(l))}
  for(let i=0;i<Math.ceil((xb-xa)*.5);i++){const m=xa+hash(i*7.7+.1)*(xb-xa),y=10+hash(i*1.9)*32;x.strokeStyle='rgba(60,38,28,.6)';x.lineWidth=Math.max(1,S(.08+hash(i)*.12));x.beginPath();x.moveTo(X(m),Y(y));let yy=y,mm=m;for(let k=0;k<7;k++){yy-=1+hash(i*k+.3)*2;mm+=(hash(i*3+k)-.5)*.7;x.lineTo(X(mm),Y(yy))}x.stroke()}
  // repisas: sombra debajo, canto claro encima
  for(let i=0;i<Math.ceil((xb-xa)*.9);i++){const m=xa+hash(i*5.3+.7)*(xb-xa),y=4+hash(i*8.1)*36,l=1.5+hash(i*2.6)*6;x.fillStyle='rgba(56,34,26,.45)';x.beginPath();x.moveTo(X(m),Y(y));for(let k=0;k<=6;k++)x.lineTo(X(m+l*k/6),Y(y)+S(.12+.12*hash(i+k)));x.lineTo(X(m+l),Y(y));x.closePath();x.fill();x.fillStyle='rgba(236,214,180,.4)';x.fillRect(X(m),Y(y)-Math.max(1,S(.1)),S(l),Math.max(1,S(.1)))}
  // las buitreras: oquedades irregulares y el blanco de los excrementos que chorrea por debajo
  HOLES.forEach((o,i)=>{if(o.x<xa-3||o.x>xb+3)return;const gx=X(o.x),gy=Y(o.y);
    for(let k=0;k<5;k++){const ox=(hash(i*7+k)-.5)*o.w*.8,l=1.2+hash(i*3+k)*5,w=.08+hash(i*5+k)*.3;const g2=x.createLinearGradient(0,gy,0,gy+S(l));g2.addColorStop(0,'rgba(236,232,220,.7)');g2.addColorStop(1,'rgba(236,232,220,0)');x.fillStyle=g2;
      x.beginPath();x.moveTo(gx+S(ox-w),gy);x.lineTo(gx+S(ox+w),gy);x.quadraticCurveTo(gx+S(ox+w*.6),gy+S(l*.6),gx+S(ox+w*.2),gy+S(l));x.lineTo(gx+S(ox-w*.2),gy+S(l));x.closePath();x.fill()}
    x.fillStyle='rgba(30,20,16,.95)';x.beginPath();for(let k=0;k<10;k++){const a=k/10*Math.PI*2,rr=.75+.4*hash(i*11+k);x.lineTo(gx+Math.cos(a)*S(o.w*.5*rr),gy-S(o.h*.45)+Math.sin(a)*S(o.h*.5*rr)*(a>Math.PI?1:.7))}x.closePath();x.fill();
    x.fillStyle='rgba(232,226,212,.55)';x.fillRect(gx-S(o.w*.55),gy-S(.02),S(o.w*1.1),Math.max(1,S(.14)))});
  // sabinas y matas en repisas y en la ceja
  for(let i=0;i<Math.ceil((xb-xa)*1.2);i++){const m=xa+hash(i*3.7+.9)*(xb-xa),top=cliffTop(m),y=hash(i*9.3)<.4?top-hash(i*5.5)*1.2:2+hash(i*2.9)*34,r=.12+hash(i*4.4)*.3;x.fillStyle=`rgba(${48+hash(i)*18|0},${56+hash(i*2)*18|0},${34+hash(i*3)*10|0},.88)`;for(let k=0;k<4;k++){x.beginPath();x.ellipse(X(m+(hash(i+k)-.5)*r*1.6),Y(y+hash(i*2+k)*r*.6),S(r*(.6+hash(k+i)*.5)),S(r*.55),0,0,7);x.fill()}}
  // abajo, el derrubio con monte bajo
  for(let i=0;i<Math.ceil((xb-xa)*3);i++){const m=xa+hash(i*6.1+.2)*(xb-xa),y=hash(i*2.7)*5,r=.4+hash(i*1.3)*1.1;x.fillStyle=`rgba(${70+hash(i)*30|0},${80+hash(i*2)*24|0},${48+hash(i*3)*16|0},.9)`;x.beginPath();x.ellipse(X(m),Y(y),S(r*1.3),S(r*.8),0,0,7);x.fill()}}
const cliffTexW=()=>txc('cw22',2100,336,(x,w,h)=>cliffPaint(x,w,h,7,-150));
const cliffTexC=()=>txc('cc22',1104,1152,(x,w,h)=>{cliffPaint(x,w,h,24,-23);x.globalCompositeOperation='destination-in';const gr=x.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.12,'rgba(0,0,0,1)');gr.addColorStop(.88,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'});
function cliffItem(Q,m){const top=[];for(let xm=-150;xm<=150;xm+=2)top.push([xm,cliffTop(xm),CLZ]);const poly=top.concat([[150,CLY0,CLZ],[-150,CLY0,CLZ]]);
  Q.push({p:[[-150,CLY1,CLZ],[150,CLY1,CLZ],[150,CLY0,CLZ],[-150,CLY0,CLZ]],c:[150,110,84],bias:-60,f:(g,K,it,q,env)=>{const s=projPts(K,poly.filter((p,i)=>i%1===0));if(!s)return;const L=clamp(lightAt(env,0,20,CLZ)*(m==='d'?1.0:1),0,1.4);
    g.save();pathPts(g,s);g.clip();texQuad(g,K,[[-150,CLY1,CLZ],[150,CLY1,CLZ],[-150,CLY0,CLZ],[150,CLY0,CLZ]],2100,336,x=>x.drawImage(cliffTexW(),0,0),{L,fk:0,fc:[0,0,0]});
    if(K.F>1500)texQuad(g,K,[[-23,CLY1,CLZ-.05],[23,CLY1,CLZ-.05],[-23,CLY0,CLZ-.05],[23,CLY0,CLZ-.05]],1104,1152,x=>x.drawImage(cliffTexC(),0,0),{L,fk:0,fc:[0,0,0]});g.restore()}})}
const fieldTex=()=>txc('f22',1600,500,(x,w,h)=>{x.fillStyle='rgb(150,140,96)';x.fillRect(0,0,w,h);
  for(let i=0;i<1600;i++){const px=hash(i*1.7)*w,py=hash(i*4.9)*h,r=2+hash(i*2.3)*10;x.fillStyle=`rgba(${90+hash(i)*60|0},${96+hash(i*3)*50|0},${50+hash(i*5)*30|0},.6)`;x.beginPath();x.ellipse(px,py,r*1.6,r*.6,0,0,7);x.fill()}
  // almendros (bolas grises verdosas) y una tapia lejana
  for(let i=0;i<34;i++){const px=hash(i*8.1)*w,py=h*(.25+hash(i*2.6)*.6),r=14+hash(i)*20;x.fillStyle='rgba(70,62,50,.9)';x.fillRect(px-2,py,4,r*.9);x.fillStyle=`rgba(${96+hash(i)*20|0},${104+hash(i*2)*20|0},80,.95)`;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
  x.fillStyle='rgba(160,140,110,.95)';x.fillRect(0,h*.86,w,10)});
// ---------- la luz ----------
function patioEnv(rs){const L=[],m=rs.mode||'d';const env={mode:'p'+m,amb:m==='d'?.92:m==='k'?.42:.05,fall:.12,lights:L,max:1.4,tint:[1,1,1]};
  if(m!=='d'&&rs.bulb!==0)L.push({x:BULB[0],y:BULB[1]-.1,z:BULB[2]-.1,i:(m==='n'?1.5:.7)*(rs.bulb??1),fall:.16});
  if(m==='n')L.push({x:-30,y:40,z:-10,i:.06,fall:0});   // la luna, muy poco
  return env}
// el cielo: degradado según la hora (detrás de todo)
function skyFill(x,K,m){const p=K.P(0,0,400)||[W/2,H*.45],hy=clamp(p[1],-400,H+400);const gr=x.createLinearGradient(0,hy-1400,0,hy);
  if(m==='d'){gr.addColorStop(0,'rgb(70,120,190)');gr.addColorStop(.7,'rgb(140,180,220)');gr.addColorStop(1,'rgb(206,214,220)')}
  else if(m==='k'){gr.addColorStop(0,'rgb(36,40,78)');gr.addColorStop(.55,'rgb(130,88,110)');gr.addColorStop(.85,'rgb(226,130,90)');gr.addColorStop(1,'rgb(240,170,110)')}
  else{gr.addColorStop(0,'rgb(4,6,14)');gr.addColorStop(1,'rgb(18,22,36)')}
  x.fillStyle=gr;x.fillRect(0,0,W,H);if(m==='n'){x.fillStyle='rgba(220,220,240,.5)';for(let i=0;i<60;i++){const sx=hash(i*3.3)*W,sy=hash(i*7.1)*(hy-40);if(sy>0)x.fillRect(sx,sy,2,2)}}}
// ---------- el mundo ----------
const tq=(A,B,D)=>[A,B,D,[B[0]+D[0]-A[0],B[1]+D[1]-A[1],B[2]+D[2]-A[2]]];
const BAKED={};
function bakedTex(key,tex,P4,env){const lk=key+'|'+env.mode+'|'+env.amb+'|'+env.lights.map(l=>(l.i*(l.on??1)).toFixed(3)).join(',');if(BAKED[lk])return BAKED[lk];
  const w=tex.width,h=tex.height,[TL,TR,BL]=P4,S=8,gw=Math.ceil(w/S)+1,gh=Math.ceil(h/S)+1,G=new Float32Array(gw*gh);
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const u=Math.min(1,i*S/w),v=Math.min(1,j*S/h);G[j*gw+i]=lightAt(env,TL[0]+(TR[0]-TL[0])*u+(BL[0]-TL[0])*v,TL[1]+(TR[1]-TL[1])*u+(BL[1]-TL[1])*v,TL[2]+(TR[2]-TL[2])*u+(BL[2]-TL[2])*v)}
  const [c,x]=OFF(w,h);x.drawImage(tex,0,0);const d=x.getImageData(0,0,w,h),a=d.data;
  for(let y=0;y<h;y++){const fy=y/S,j0=Math.floor(fy),ty=fy-j0;for(let xx=0;xx<w;xx++){const fx=xx/S,i0=Math.floor(fx),tx_=fx-i0,o0=j0*gw+i0,o1=o0+gw;
    const L=(G[o0]*(1-tx_)+G[o0+1]*tx_)*(1-ty)+(G[o1]*(1-tx_)+G[o1+1]*tx_)*ty,o=(y*w+xx)*4;a[o]=Math.min(255,a[o]*L);a[o+1]=Math.min(255,a[o+1]*L);a[o+2]=Math.min(255,a[o+2]*L)}}
  x.putImageData(d,0,0);return BAKED[lk]=c}
function texItem(Q,P4,tex,o={}){const ctr=vM(P4[0],P4[3],.5);Q.push({p:[P4[0],P4[1],P4[3],P4[2]],c:o.c||[120,110,100],bias:o.bias||0,nocull:o.nocull,
  f:(g,K,it,q,env)=>{const bk=o.bake&&env.lights.length;const T=bk?bakedTex(o.bake,tex,P4,env):tex;const L=bk?1:(o.L!=null?o.L:clamp(lightAt(env,ctr[0],ctr[1],ctr[2])*(o.k||1),0,1.4));
    texQuad(g,K,P4,T.width,T.height,x=>x.drawImage(T,0,0),{L,fk:0,fc:[0,0,0]});if(o.post)o.post(g,K,env)}})}
function patioWorld(rs,env){const Q=[],m=rs.mode||'d';
  // el campo y el cortado del fondo
  texItem(Q,[[-150,0,CLZ+1],[150,0,CLZ+1],[-150,0,13],[150,0,13]],fieldTex(),{bias:-50,k:1});
  cliffItem(Q,m);
  // el suelo del patio
  texItem(Q,[[-7,0,BZ+.05],[7,0,BZ+.05],[-7,0,0],[7,0,0]],groundTex(),{bias:-30,bake:'g22',post:(g,K,env)=>groundDecals(g,K,rs,env)});
  // el pajar: el frente (con el hueco del portón) y el hastial
  const W0=BX0,W1=BX1;
  texItem(Q,[[W0,BEAVE,BZ],[DX0,BEAVE,BZ],[W0,0,BZ],[DX0,0,BZ]],txc('b22l',299,440,(x,w,h)=>x.drawImage(barnTex(),0,0,w,h,0,0,w,h)),{bias:-1,bake:'b22l'});
  texItem(Q,[[DX1,BEAVE,BZ],[W1,BEAVE,BZ],[DX1,0,BZ],[W1,0,BZ]],txc('b22r',253,440,(x,w,h)=>x.drawImage(barnTex(),539,0,w,h,0,0,w,h)),{bias:-1,bake:'b22r'});
  texItem(Q,[[DX0,BEAVE,BZ],[DX1,BEAVE,BZ],[DX0,DH,BZ],[DX1,DH,BZ]],txc('b22t',286,127,(x,w,h)=>x.drawImage(barnTex(),299,0,w,h,0,0,w,h)),{bias:-1,bake:'b22t'});
  // el hastial (triángulo): se dibuja como polígono con la textura recortada
  {const P3=[[W0,BEAVE,BZ],[W1,BEAVE,BZ],[0,BRIDGE,BZ]];Q.push({p:P3,c:[150,132,108],bias:-1,f:(g,K,it,q,env)=>{const s=projPts(K,P3);if(!s)return;g.save();pathPts(g,s);g.clip();
    {const P4=[[W0,BRIDGE,BZ],[W1,BRIDGE,BZ],[W0,BEAVE,BZ],[W1,BEAVE,BZ]],bk=env.lights.length,T=bk?bakedTex('gb22',gableTex(),P4,env):gableTex();texQuad(g,K,P4,792,210,x=>x.drawImage(T,0,0),{L:bk?1:clamp(lightAt(env,0,4.6,BZ),0,1.4),fk:0,fc:[0,0,0]})}g.restore()}});
    // las tejas del alero (el canto del tejado) y el ventanuco
    const tile=[150,72,52];[[W0-.25,BEAVE-.12],[W1+.25,BEAVE-.12]].forEach(([x0,y0])=>{const P=[[x0,y0,BZ-.05],[0,BRIDGE+.12,BZ-.05],[0,BRIDGE+.32,BZ-.08],[x0,y0+.2,BZ-.08]];Q.push({p:P,c:tile,bias:.5})});
    abox(Q,-.45,.45,4.35,5.0,BZ-.06,BZ-.01,[34,26,22],{bias:.4});abox(Q,-.5,.5,4.3,4.36,BZ-.12,BZ,[110,84,60],{bias:.45})}
  // el portón (dos hojas que se abren hacia fuera) y el interior oscuro
  const oL=rs.doorL||0,oR=rs.doorR||0;
  abox(Q,DX0-.12,DX1+.12,DH,DH+.16,BZ-.1,BZ+.02,[96,74,54],{bias:.2});
  {const int=[16,13,11];abox(Q,DX0,DX1,0,DH,BZ+.02,BZ+5,int,{bias:-2,nb:1});
    Q.push({p:[[DX0,0,BZ+.04],[DX1,0,BZ+.04],[DX1,DH,BZ+.04],[DX0,DH,BZ+.04]],c:[8,7,6],bias:-1.6,f:(g,K,it,q,env)=>{if(oL+oR<.02)return;const s=projPts(K,q.p);if(!s)return;
      // lo poco que alumbra la bombilla dentro: el suelo de paja y la primera paca
      const L=lightAt(env,0,1,BZ+1);if(L<.04)return;g.save();pathPts(g,s);g.clip();const A=K.P(0,0,BZ+1.2),B=K.P(0,1.4,BZ+3);if(A&&B){const gr=g.createRadialGradient(A[0],A[1],0,A[0],A[1],Math.abs(A[1]-B[1])*2.2);gr.addColorStop(0,`rgba(150,120,70,${Math.min(.5,L*.4)})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)}g.restore()}})}
  const doorF=(side)=>(g,K,it,q,env)=>{const L=clamp(lightAt(env,side?DX1-.6:DX0+.6,1.4,BZ-.3),0,1.4);texQuad(g,K,[q.p[3],q.p[2],q.p[0],q.p[1]].map((p,i)=>p),286,627,x=>{x.save();if(side){x.translate(286,0);x.scale(-1,1)}x.drawImage(doorTx22(side),0,0);x.restore()},{L,fk:0,fc:[0,0,0]})};
  leaf(Q,[DX0,BZ-.02],[1,0],1.3,0,DH,oL*1.9,-1,[70,96,92],{bias:oL>.02?.6:-.5,f:doorF(0)});
  leaf(Q,[DX1,BZ-.02],[-1,0],1.3,0,DH,oR*1.9,1,[70,96,92],{bias:oR>.02?.6:-.5,f:doorF(1)});
  // la bombilla con su tulipa de chapa
  {const lit=m!=='d'&&rs.bulb!==0;Q.push({p:[[BULB[0]-.2,BULB[1],BULB[2]],[BULB[0]+.2,BULB[1],BULB[2]],[BULB[0],BULB[1]+.25,BULB[2]+.25]],c:[0,0,0],a:0,bias:2,nocull:1,f:(g,K,it,q,env)=>{
    const a=K.P(BULB[0],BULB[1]+.1,BULB[2]+.22),b=K.P(...BULB),c1=K.P(BULB[0]-.18,BULB[1]-.02,BULB[2]),c2=K.P(BULB[0]+.18,BULB[1]-.02,BULB[2]);if(!a||!b||!c1||!c2)return;
    g.strokeStyle='rgb(40,36,34)';g.lineWidth=Math.max(1.5,K.F*.025/b[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
    g.fillStyle=m==='d'?'rgb(70,80,76)':'rgb(30,34,32)';g.beginPath();g.moveTo(c1[0],c1[1]);g.lineTo(c2[0],c2[1]);g.lineTo(b[0],b[1]-(c2[0]-c1[0])*.35);g.closePath();g.fill();
    if(lit){glowAt(g,b[0],b[1]+(c2[0]-c1[0])*.12,(c2[0]-c1[0])*1.4,[255,214,150],.9);g.fillStyle='rgb(255,240,200)';g.beginPath();g.arc(b[0],b[1]+(c2[0]-c1[0])*.1,(c2[0]-c1[0])*.12,0,7);g.fill()}}})}
  // las tapias de los lados
  texItem(Q,[[-6.6,1.9,0],[-6.6,1.9,BZ],[-6.6,0,0],[-6.6,0,BZ]],txc('tw22l',1210,209,(x,w,h)=>stoneWall(x,w,h,41,0)),{bias:-3,bake:'tw22l'});
  abox(Q,-6.75,-6.6,1.9,2.0,0,BZ,[170,160,140],{bias:-2.9});
  texItem(Q,[[6.4,2.6,BZ],[6.4,2.6,0],[6.4,0,BZ],[6.4,0,0]],txc('tw22r',1210,286,(x,w,h)=>stoneWall(x,w,h,57,.7)),{bias:-3,bake:'tw22r'});
  // la pila de piedra con agua
  abox(Q,TROUGH.x0,TROUGH.x1,0,TROUGH.h,TROUGH.z0,TROUGH.z1,[150,144,132],{bias:.1});Q.push({p:[[TROUGH.x0+.08,TROUGH.h+.002,TROUGH.z0+.08],[TROUGH.x1-.08,TROUGH.h+.002,TROUGH.z0+.08],[TROUGH.x1-.08,TROUGH.h+.002,TROUGH.z1-.08],[TROUGH.x0+.08,TROUGH.h+.002,TROUGH.z1-.08]],c:[40,52,56],bias:.15});
  // la caseta del perro (madera, tejadillo a dos aguas, la boca oscura) y su cadena
  {const k=KEN,wood=[132,98,66];abox(Q,k.x0,k.x1,0,k.h,k.z0,k.z1,wood,{bias:.1,kx:.7});
    Q.push({p:[[k.x0-.06,k.h,k.z0-.06],[k.x0+.4,k.h+.32,k.z0-.06],[k.x0+.4,k.h+.32,k.z1+.06],[k.x0-.06,k.h,k.z1+.06]],c:[96,58,40],bias:.2});
    Q.push({p:[[k.x0+.4,k.h+.32,k.z0-.06],[k.x1+.06,k.h,k.z0-.06],[k.x1+.06,k.h,k.z1+.06],[k.x0+.4,k.h+.32,k.z1+.06]],c:[120,74,50],bias:.2});
    Q.push({p:[[k.x0-.002,.02,k.z0+.25],[k.x0-.002,.02,k.z1-.25],[k.x0-.002,.6,k.z1-.25],[k.x0-.002,.6,k.z0+.25]],c:[12,10,9],bias:.25,f:(g,K,it,q)=>{const s=projPts(K,q.p);if(!s)return;g.fillStyle='rgb(10,8,7)';g.beginPath();const a=s[0],b=s[1],c=s[2],d=s[3];g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.quadraticCurveTo((c[0]+d[0])/2,Math.min(c[1],d[1])-(b[1]-c[1])*.25,d[0],d[1]);g.closePath();g.fill()}})}
  // el coche viejo: la carrocería, la cabina con los cristales, las ruedas y los pilotos
  carItem(Q,rs,env);
  // el tendedero: dos postes, el alambre y dos sábanas blancas
  {const l=LINE;[l.x0,l.x1].forEach(x=>{abox(Q,x-.03,x+.03,0,l.y+.08,l.z-.03,l.z+.03,[70,70,72],{bias:.2});abox(Q,x-.03,x+.03,l.y,l.y+.05,l.z-.25,l.z+.25,[70,70,72],{bias:.2})});
    Q.push({p:[[l.x0,l.y,l.z],[l.x1,l.y,l.z],[l.x1,l.y-.01,l.z]],c:[0,0,0],a:0,bias:.3,f:(g,K)=>{const a=K.P(l.x0,l.y+.03,l.z),b=K.P(l.x1,l.y+.03,l.z),mm=K.P((l.x0+l.x1)/2,l.y-.03,l.z);if(!a||!b||!mm)return;g.strokeStyle='rgba(40,40,40,.8)';g.lineWidth=1.2;g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(mm[0]*2-(a[0]+b[0])/2,mm[1]*2-(a[1]+b[1])/2,b[0],b[1]);g.stroke()}});
    SHEETS.forEach((sh,i)=>sheetItem(Q,sh,i,rs,env))}
  // trastos: la carretilla y la pala apoyada en el pajar
  {abox(Q,-3.6,-3.55,0,1.25,BZ-.25,BZ-.15,[110,86,60],{bias:.3});abox(Q,-3.72,-3.43,.0,.32,BZ-.3,BZ-.12,[120,120,124],{bias:.32})}
  return Q}
// ---------- el coche (un utilitario blanco de los ochenta, de culo a la cámara) ----------
function carItem(Q,rs,env){const c=CAR,body=[214,210,198],dark=[26,30,34],x0=c.x0,x1=c.x1,z0=c.z0,z1=c.z1;
  abox(Q,x0,x1,.28,.95,z0,z1,body,{bias:.4,kz:.9,kx:.78});
  // la cabina: el techo y los cristales inclinados
  const cz0=z0+.75,cz1=z1-1.1,yt=1.42;
  Q.push({p:[[x0+.08,yt,cz0+.25],[x1-.08,yt,cz0+.25],[x1-.08,yt,cz1-.1],[x0+.08,yt,cz1-.1]],c:body.map(v=>v*1.04),bias:.55});
  Q.push({p:[[x0+.06,.95,cz0],[x1-.06,.95,cz0],[x1-.08,yt,cz0+.25],[x0+.08,yt,cz0+.25]],c:[60,70,80],bias:.5,f:(g,K,it,q)=>{const s=projPts(K,q.p);if(!s)return;const gr=g.createLinearGradient(s[0][0],s[0][1],s[3][0],s[3][1]);gr.addColorStop(0,'rgba(120,140,160,.5)');gr.addColorStop(1,'rgba(20,24,30,.2)');g.fillStyle=gr;pathPts(g,s);g.fill()}});
  [[x0+.03,-1],[x1-.03,1]].forEach(([x,sd])=>Q.push({p:[[x,.95,cz0+.05],[x,.95,cz1+.05],[x+(sd>0?-.05:.05),yt,cz1-.1],[x+(sd>0?-.05:.05),yt,cz0+.25]],c:[50,58,66],bias:.45}));
  // los pilotos traseros, la matrícula (en blanco) y las ruedas
  [[x0+.1,x0+.32],[x1-.32,x1-.1]].forEach(([a,b])=>abox(Q,a,b,.7,.86,z0-.02,z0,[170,30,26],{bias:.6}));abox(Q,(x0+x1)/2-.26,(x0+x1)/2+.26,.4,.52,z0-.02,z0,[226,226,220],{bias:.6});
  [[x0-.02,z0+.6],[x1+.02,z0+.6],[x0-.02,z1-.6],[x1+.02,z1-.6]].forEach(([x,z])=>{abox(Q,x-.1,x+.1,0,.56,z-.28,z+.28,dark,{bias:.35})});
  // la sombra del coche en el suelo (de día)
  if((rs.mode||'d')==='d')Q.push({p:[[x0+.2,.003,z0+.1],[x1+.55,.003,z0+.1],[x1+.55,.003,z1+.3],[x0+.2,.003,z1+.3]],c:[0,0,0],a:.28,bias:-.5,e:.4})}
// ---------- las sábanas: cuadrícula con ondas del aire; las manchas de sangre se pintan encima ----------
const SHEETS=[{x0:2.6,x1:3.8},{x0:3.9,x1:5.1}];
function sheetItem(Q,sh,i,rs,env){const l=LINE,t=rs.t||0,y0=l.y-.02,y1=.78,wind=rs.wind??1;const P=(a,b)=>{const x=lerp(sh.x0,sh.x1,a),y=lerp(y0,y1,b)+.03*Math.sin(a*9+i)*b,z=l.z+Math.sin(t*1.7+a*3+i*2)*.06*b*wind+Math.sin(t*.9+b*2)*.03*wind;return [x,y,z]};
  Q.push({p:[P(0,0),P(1,0),P(1,1),P(0,1)],c:[0,0,0],a:0,bias:.25,f:(g,K)=>{const L=clamp(lightAt(env,lerp(sh.x0,sh.x1,.5),1.4,l.z),.03,1.3);const N=10,M=6,pts=[];
    for(let a=0;a<=N;a++)pts.push(P(a/N,0));for(let b=1;b<=M;b++)pts.push(P(1,b/M));for(let a=N-1;a>=0;a--)pts.push(P(a/N,1));for(let b=M-1;b>0;b--)pts.push(P(0,b/M));const S=projPts(K,pts);if(!S)return;
    const A=K.P(...P(0,.6)),B=K.P(...P(1,.6));if(!A||!B)return;const gr=g.createLinearGradient(A[0],A[1],B[0],B[1]);for(let k=0;k<=12;k++){const v=.84+.16*Math.sin(t*1.7*wind+k*1.7+i*2);gr.addColorStop(k/12,rgbm([238,236,228],L*v))}
    pathPts(g,S);g.fillStyle=gr;g.fill();const C0=K.P(...P(.5,0)),C1=K.P(...P(.5,1));if(C0&&C1){const g2=g.createLinearGradient(C0[0],C0[1],C1[0],C1[1]);g2.addColorStop(0,'rgba(255,255,255,.06)');g2.addColorStop(1,'rgba(40,36,30,.16)');g.fillStyle=g2;pathPts(g,S);g.fill()}
    g.strokeStyle=rgbma([120,116,108],L,.35);g.lineWidth=1;pathPts(g,S);g.stroke();
    for(let k=0;k<3;k++){const q=K.P(...P(.1+k*.4,0));if(q){g.fillStyle=rgbm([200,60,50],L);g.fillRect(q[0]-2,q[1]-5,4,8)}}
    g.save();pathPts(g,S);g.clip();sheetStains(g,K,sh,i,rs,P);g.restore()}})}
