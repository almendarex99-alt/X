// X5B · Raccoon City: la ciudad que borraron del mapa (versión detallada)
// Short vertical. Referencias de la obra: logo de Umbrella (8 gajos rojo/blanco con varillas negras), cartel "WELCOME TO RACCOON CITY · HOME OF UMBRELLA",
// entrada del R.P.D. (RE2 1998), calles del centro con neones (RE2/RE3), mansión Spencer, Némesis y el final de RE3 visto desde el helicóptero.
window.CINE=1;window.BED='drone';window.GRADE='rgba(255,140,80,.05)';window.COVER_TEXT=['RACCOON CITY','*BORRADA*'];
const T0=s=>LINES.find(l=>l.scene===s).t,TE=s=>LINES.filter(l=>l.scene===s).slice(-1)[0].end;
window.COVER_AT=T0('streets')+3.4;
window.DATE=L=>({open:'1 OCT. 1998',mansion:'JUL. 1998',streets:'29 SEP. 1998',rpd:'29 SEP. 1998',nemesis:'SEP. 1998',missile:'1 OCT. 1998',end:'1 OCT. 1998'}[L.scene]||'1998');
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
// utilidades del motor 3D compartidas con los videos de Backrooms
function lineItem(Q,pts,col,wid,o={}){const n=pts.length,m=pts[n>>1];Q.push({p:[pts[0],m,pts[n-1]],c:[0,0,0],a:0,bias:o.bias||.1,f:(g,K,it)=>{const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))return;
  g.strokeStyle=o.raw?col:rgba(col.map(v=>v*Math.min(1.2,it.L+.15)),1);g.lineWidth=Math.max(1,K.F*wid/it.d);g.lineCap='round';g.beginPath();sp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}
function cube(Q,S,u0,u1,y0,y1,s0,s1,c,o={}){const b=o.bias||0;Q.push({p:hq(S,u0,u1,y1,s0,s1),c:c.map(v=>v*1.1),bias:b});Q.push({p:vq(S,u0,u1,y0,y1,s0),c:c.map(v=>v*.92),bias:b,f:o.front,S,s0,u0,u1,y0,y1});
  Q.push({p:vq(S,u0,u1,y0,y1,s1),c:c.map(v=>v*.6),bias:b});Q.push({p:wq(S,u0,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideL,S,u:u0,s0,s1,y0,y1});Q.push({p:wq(S,u1,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideR,S,u:u1,s0,s1,y0,y1})}
function wallThing(Q,S,side,w,s0,s1,y0,y1,c,dw,dh,fn,o={}){const u=side*(w-.012-(o.off||0));Q.push({p:wq(S,u,y0,y1,s0,s1),c,e:o.e,bias:.2+(o.bias||0),f:(g,K,it,q,env)=>{const f=faceW(S,u,s0,s1,y0,y1);texQuad(g,K,f,dw,dh,gg=>fn(gg,it,K,env))}})}
const R2=(a,b)=>a+(b-a)*Math.random();
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};

// ---------- logo de Umbrella (fiel: 8 gajos, rojo arriba/abajo/izq/der, blancos en diagonal, varillas y borde negros, borde festoneado) ----------
function umbrellaShape(g,r,i0,i1){const rib=i=>-Math.PI/2-Math.PI/8+i*Math.PI/4;g.beginPath();g.moveTo(0,0);
  for(let i=i0;i<i1;i++){const a0=rib(i),a1=rib(i+1),am=(a0+a1)/2;if(i===i0)g.lineTo(Math.cos(a0)*r,Math.sin(a0)*r);g.quadraticCurveTo(Math.cos(am)*r*.8,Math.sin(am)*r*.8,Math.cos(a1)*r,Math.sin(a1)*r)}g.closePath()}
function umbrellaLogo(g,x,y,R,o={}){g.save();g.translate(x,y);g.rotate(o.rot||0);const op=o.open??1,a=o.alpha??1;g.globalAlpha=a;
  const rib=i=>-Math.PI/2-Math.PI/8+i*Math.PI/4;
  if(op>=1){g.fillStyle=o.dark||'#0b0b0b';g.save();g.beginPath();for(let i=0;i<8;i++){const a0=rib(i),a1=rib(i+1),am=(a0+a1)/2,r=R;if(!i)g.moveTo(Math.cos(a0)*r,Math.sin(a0)*r);g.quadraticCurveTo(Math.cos(am)*r*.8,Math.sin(am)*r*.8,Math.cos(a1)*r,Math.sin(a1)*r)}g.closePath();g.fill();g.restore()}
  for(let i=0;i<8;i++){const k=ease(clamp(op*1.7-i*.09));if(k<=0)continue;g.save();g.rotate((1-k)*-.9);umbrellaShape(g,R*.9*k,i,i+1);
    const red=i%2===0;const gr=g.createLinearGradient(-R,-R,R,R);if(red){gr.addColorStop(0,'#e3151f');gr.addColorStop(1,'#a8070f')}else{gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#d8d8d8')}g.fillStyle=gr;g.fill();g.restore()}
  g.strokeStyle=o.dark||'#0b0b0b';g.lineCap='butt';g.lineWidth=R*.075;for(let i=0;i<8;i++){const a0=rib(i);g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a0)*R*.93*op,Math.sin(a0)*R*.93*op);g.stroke()}
  g.fillStyle=o.dark||'#0b0b0b';g.beginPath();g.arc(0,0,R*.06,0,7);g.fill();
  if(o.gloss){const sh=g.createLinearGradient(-R,-R*1.2,R,R);const p=(o.gloss%1)*1.6-.3;sh.addColorStop(clamp(p-.12),'rgba(255,255,255,0)');sh.addColorStop(clamp(p),'rgba(255,255,255,.35)');sh.addColorStop(clamp(p+.12),'rgba(255,255,255,0)');
    g.globalCompositeOperation='source-atop';umbrellaShape(g,R,0,8);g.fillStyle=sh;g.fill()}
  g.restore()}
// rótulo "Umbrella" (serif con la U y las ll cursivas, como el logotipo)
function umbrellaWord(g,x,y,size,col='#f4f1ea',a=1){g.save();g.globalAlpha=a;g.fillStyle=col;g.textBaseline='alphabetic';const parts=[['U','italic 700'],['mbre','700'],['ll','italic 700'],['a','700']];
  let tw=0;parts.forEach(([s,f])=>{g.font=`${f} ${size}px EBG`;tw+=g.measureText(s).width});let cx=x-tw/2;parts.forEach(([s,f])=>{g.font=`${f} ${size}px EBG`;g.fillText(s,cx,y);cx+=g.measureText(s).width});g.restore();return tw}

// ---------- fuego, humo, lluvia, ceniza ----------
function fire(g,x,y,s,t,seed=0,a=1){g.save();g.globalCompositeOperation='lighter';glowAt(g,x,y-s*.35,s*2.2,[255,120,40],.35*a);
  for(let i=0;i<9;i++){const ph=hash(seed*13+i)*7,f=.65+.35*Math.sin(t*(7+i)+ph)*Math.sin(t*3.1+ph*2),w=s*(.12+hash(seed+i*3)*.14),hh=s*(.5+hash(seed*7+i)*.7)*f,dx=(hash(seed*3+i*5)-.5)*s*.9,sw=Math.sin(t*5+ph)*s*.08;
    const gr=g.createLinearGradient(0,y,0,y-hh);gr.addColorStop(0,`rgba(255,245,190,${.9*a})`);gr.addColorStop(.35,`rgba(255,150,40,${.75*a})`);gr.addColorStop(1,'rgba(200,40,10,0)');g.fillStyle=gr;
    g.beginPath();g.moveTo(x+dx-w,y);g.bezierCurveTo(x+dx-w*.9,y-hh*.45,x+dx+sw-w*.2,y-hh*.7,x+dx+sw*1.6,y-hh);g.bezierCurveTo(x+dx+sw+w*.3,y-hh*.6,x+dx+w*.9,y-hh*.4,x+dx+w,y);g.fill()}g.restore()}
function smoke(g,x,y,s,t,seed=0,a=.35,col=null){g.save();for(let i=0;i<5;i++){const k=((t*.07+hash(seed+i*3))%1),sz=s*(1+k*2.2);g.globalAlpha=a*(1-k)*(k<.1?k*10:1);
  g.drawImage(col||SMOKE,x-sz/2+Math.sin(k*6+i)*s*.3+k*s*.8,y-k*s*4-sz/2,sz,sz)}g.restore()}
const SMOKE=(()=>{const [c,x]=OFF(256,256);for(let i=0;i<26;i++){const px=128+(Math.random()-.5)*120,py=128+(Math.random()-.5)*120,r=30+Math.random()*70,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(40,36,34,.35)');gr.addColorStop(1,'rgba(40,36,34,0)');x.fillStyle=gr;x.fillRect(0,0,256,256)}return c})();
const SMOKEL=(()=>{const [c,x]=OFF(256,256);x.drawImage(SMOKE,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(150,120,100,1)';x.fillRect(0,0,256,256);return c})();
function rain(g,t,n=260,a=.35,ang=.12){g.save();g.strokeStyle=`rgba(200,215,230,${a})`;g.lineWidth=2;g.beginPath();for(let i=0;i<n;i++){const sp=1600+hash(i)*900,x=(hash(i*3)*W*1.3+t*sp*ang)%(W*1.3)-W*.15,y=(hash(i*7)*H+t*sp)%H,l=30+hash(i*5)*50;g.moveTo(x,y);g.lineTo(x-l*ang,y-l)}g.stroke();g.restore()}
function ash(g,t,n=120,col='rgba(230,220,210,.6)'){g.save();g.fillStyle=col;for(let i=0;i<n;i++){const x=(hash(i*3)*W+Math.sin(t*.7+i)*40+t*20)%W,y=(hash(i*7)*H+t*(40+hash(i)*60))%H,s=2+hash(i*5)*4;g.fillRect(x,y,s,s*.7)}g.restore()}
function sparks(g,t,n,x,y,w,h){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const k=(t*(.25+hash(i)*.3)+hash(i*9))%1;const px=x+hash(i*3)*w+Math.sin(t*2+i)*30,py=y+h-k*h;g.fillStyle=`rgba(255,${150+hash(i)*90|0},60,${(1-k)*.9})`;g.fillRect(px,py,3,3)}g.restore()}

// ---------- zombi detallado (frente o espalda), con ropa, heridas, sangre y luz lateral ----------
const ZPAL=[{shirt:[214,208,196],pants:[44,52,74],hair:[30,24,20]},{shirt:[40,58,92],pants:[30,34,48],hair:[18,16,14],cop:1},{shirt:[128,40,36],pants:[96,82,60],hair:[120,92,50]},{shirt:[70,96,72],pants:[38,38,40],hair:[60,44,30]},{shirt:[160,150,120],pants:[60,48,40],hair:[0,0,0],bald:1},{shirt:[96,96,104],pants:[52,58,78],hair:[150,120,70],dress:1}];
const ZB=[];// búfer por tamaño
function zombie(g,x,fy,h,o={}){if(h<6)return;const sc=Math.max(1,Math.ceil(h/2)*2),bw=Math.ceil(sc*.75),bh=Math.ceil(sc*1.08);
  let c=ZB.find(b=>b.canvas.width>=bw&&b.canvas.height>=bh&&b.canvas.width<bw*1.6);if(!c){const cv=mk(bw,bh);c=cv.getContext('2d');ZB.push(c)}c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);
  c.save();c.translate(bw/2,bh-sc*.03);zbody(c,sc,o);c.restore();
  // luz: oscurecer + luz de borde
  c.globalCompositeOperation='source-atop';c.fillStyle=`rgba(4,3,3,${clamp(1-(o.light??.8),0,.9)})`;c.fillRect(0,0,bw,bh);
  if(o.rim){const side=o.rimSide??1,gr=c.createLinearGradient(side>0?bw:0,0,side>0?bw*.55:bw*.45,0);gr.addColorStop(0,rgba(o.rim,.55));gr.addColorStop(1,rgba(o.rim,0));c.fillStyle=gr;c.fillRect(0,0,bw,bh)}
  if(o.fog){c.fillStyle=rgba(o.fogC||[20,16,14],o.fog);c.fillRect(0,0,bw,bh)}c.globalCompositeOperation='source-over';
  g.save();g.fillStyle=`rgba(0,0,0,${.45*(o.shadow??1)})`;g.beginPath();g.ellipse(x,fy,h*.2,h*.035,0,0,7);g.fill();g.drawImage(c.canvas,0,0,bw,bh,x-bw/2*h/sc,fy-(bh-sc*.03)*h/sc,bw*h/sc,bh*h/sc);g.restore()}
function limb(g,P,Wd,c0,c1,c2){const n=P.length,Lp=[],Rp=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;Lp.push([P[i][0]+nx*Wd[i]/2,P[i][1]+ny*Wd[i]/2]);Rp.push([P[i][0]-nx*Wd[i]/2,P[i][1]-ny*Wd[i]/2])}
  const k=n>>1,gr=g.createLinearGradient(Lp[k][0],Lp[k][1],Rp[k][0],Rp[k][1]);gr.addColorStop(0,c0);gr.addColorStop(.42,c1);gr.addColorStop(1,c2||c0);g.fillStyle=gr;
  const sm=(Q,first)=>{if(first)g.moveTo(Q[0][0],Q[0][1]);else g.lineTo(Q[0][0],Q[0][1]);for(let i=1;i<Q.length-1;i++)g.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);g.lineTo(Q[Q.length-1][0],Q[Q.length-1][1])};
  g.beginPath();sm(Lp,true);const e=P[n-1];g.arc(e[0],e[1],Wd[n-1]/2,Math.atan2(Lp[n-1][1]-e[1],Lp[n-1][0]-e[0]),Math.atan2(Rp[n-1][1]-e[1],Rp[n-1][0]-e[0]),false);sm(Rp.slice().reverse(),false);
  const s0=P[0];g.arc(s0[0],s0[1],Wd[0]/2,Math.atan2(Rp[0][1]-s0[1],Rp[0][0]-s0[0]),Math.atan2(Lp[0][1]-s0[1],Lp[0][0]-s0[0]),false);g.closePath();g.fill()}
function zbody(g,h,o){const P=ZPAL[(o.v??0)%ZPAL.length],ph=o.ph||0,st=Math.sin(ph),st2=Math.cos(ph),back=o.back,sd0=(o.seed||1)*7.3;
  const skin=[156,158,134],SK=k=>rgbm(skin,k),SH=k=>rgbm(P.shirt,k),PA=k=>rgbm(P.pants,k),blood='#4a0705';
  g.rotate((o.lean??.04)+Math.sin(ph*.5)*.025);g.translate(0,Math.abs(st)*h*.01);const X=f=>f*h,Y=f=>-f*h;
  // piernas: una arrastra
  const leg=(sd,s,drag)=>{const hx=sd*.052,kx=hx+s*.025+sd*.008,ax=hx+s*.05+sd*.012+(drag?sd*.02:0),ky=.27+(drag?-.01:Math.max(0,s)*.015),ay=.035+Math.max(0,s)*.02;
    limb(g,[[X(hx),Y(.5)],[X(kx+sd*.012),Y(ky)],[X(ax),Y(ay)]],[h*.094,h*.064,h*.05],PA(.42),PA(1.15),PA(.5));
    if(!back&&(o.seed|0)%2===(sd>0?1:0)){g.fillStyle='rgba(20,12,10,.55)';g.beginPath();for(let i=0;i<7;i++){const a=i/7*6.28,r=.018*(.6+hash(i+sd)*.6);g.lineTo(X(kx+Math.cos(a)*r),Y(ky+Math.sin(a)*r*1.4))}g.fill();g.fillStyle=SK(.55);g.beginPath();g.ellipse(X(kx),Y(ky),h*.009,h*.012,0,0,7);g.fill()}
    g.fillStyle='#141110';g.beginPath();g.ellipse(X(ax+sd*.012),Y(ay-.025),h*.048,h*.022,sd*.15,0,7);g.fill()};
  leg(-1,st,(o.seed|0)%3===0);leg(1,-st,false);
  if(P.dress){g.fillStyle=SH(.85);g.beginPath();g.moveTo(X(-.1),Y(.56));g.lineTo(X(.1),Y(.56));g.lineTo(X(.15),Y(.36));for(let i=0;i<8;i++)g.lineTo(X(.15-i*.0375-.019),Y(.36+(i%2?.02:-.015)));g.lineTo(X(-.15),Y(.36));g.fill()}
  // brazos: uno estirado hacia la cámara y otro colgando
  const reachSide=(o.seed|0)%2?1:-1;
  const arm=(sd)=>{const r=sd===reachSide?(o.reach??1):.15,sx=sd*.112,sy=.795,ex=sd*(.17-.03*r)+st2*.01*sd,ey=.65+.04*r,wx=sd*(.17-.07*r),wy=.5+.13*r;
    limb(g,[[X(sx*.93),Y(sy+.005)],[X(ex),Y(ey)],[X(wx),Y(wy)]],[h*.078,h*.054,h*.042],SH(.45),SH(1.12),SH(.5));
    const da=Math.atan2(-(wy-ey),wx-ex),dl=.07+.02*r,tx=wx+Math.cos(da)*dl,ty=wy-Math.sin(da)*dl;limb(g,[[X(wx),Y(wy)],[X((wx+tx)/2),Y((wy+ty)/2)],[X(tx),Y(ty)]],[h*.038,h*.044,h*.03],SK(.55),SK(1.08),SK(.5));
    g.strokeStyle='rgba(50,40,30,.55)';g.lineWidth=h*.004;for(let f=0;f<3;f++){const fx=(wx+tx)/2+Math.cos(da+1.57)*(f-1)*.011,fy=(wy+ty)/2-Math.sin(da+1.57)*(f-1)*.011;g.beginPath();g.moveTo(X(fx),Y(fy));g.lineTo(X(fx+Math.cos(da)*.03),Y(fy-Math.sin(da)*.03));g.stroke()}
    g.fillStyle=SH(.55);g.beginPath();g.moveTo(X(ex-.026),Y(ey-.01));for(let i=0;i<5;i++)g.lineTo(X(ex-.026+i*.013),Y(ey-.02-(i%2?.018:0)));g.lineTo(X(ex+.026),Y(ey-.005));g.fill()};
  if(!back)arm(-reachSide);
  // torso con camisa rasgada
  const tg=g.createLinearGradient(X(-.14),0,X(.14),0);tg.addColorStop(0,SH(.4));tg.addColorStop(.4,SH(1.1));tg.addColorStop(.62,SH(1));tg.addColorStop(1,SH(.38));g.fillStyle=tg;
  g.beginPath();g.moveTo(X(-.03),Y(.835));g.quadraticCurveTo(X(-.1),Y(.83),X(-.125),Y(.79));g.quadraticCurveTo(X(-.135),Y(.7),X(-.105),Y(.6));g.quadraticCurveTo(X(-.1),Y(.54),X(-.11),Y(.48));
  for(let i=0;i<10;i++)g.lineTo(X(-.11+i*.022+.011),Y(.48-(hash(sd0+i)*.04)));g.lineTo(X(.11),Y(.48));g.quadraticCurveTo(X(.1),Y(.54),X(.105),Y(.6));g.quadraticCurveTo(X(.135),Y(.7),X(.125),Y(.79));g.quadraticCurveTo(X(.1),Y(.83),X(.03),Y(.835));g.closePath();g.fill();
  const ao=g.createLinearGradient(0,Y(.62),0,Y(.46));ao.addColorStop(0,'rgba(0,0,0,0)');ao.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=ao;g.fill();
  if(!back){g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=h*.005;g.beginPath();g.moveTo(0,Y(.82));g.lineTo(X(.004),Y(.5));for(let i=0;i<3;i++){g.moveTo(X(-.09+i*.02),Y(.72-i*.03));g.quadraticCurveTo(X(-.04),Y(.7-i*.03),X(-.01+i*.01),Y(.74-i*.04))}g.stroke();
    g.fillStyle=SH(1.25);g.beginPath();g.moveTo(X(-.05),Y(.835));g.lineTo(0,Y(.78));g.lineTo(X(.05),Y(.835));g.lineTo(X(.035),Y(.84));g.lineTo(0,Y(.8));g.lineTo(X(-.035),Y(.84));g.fill();
    if(P.cop){g.fillStyle='#c9a64a';g.beginPath();g.moveTo(X(-.07),Y(.75));g.lineTo(X(-.055),Y(.72));g.lineTo(X(-.07),Y(.69));g.lineTo(X(-.085),Y(.72));g.fill();g.fillStyle='#0d0d10';g.fillRect(X(-.11),Y(.5),h*.22,h*.03);g.fillStyle='#bfbfbf';g.font=`700 ${h*.018|0}px Inter`;g.fillText('R.P.D.',X(.03),Y(.71))}
    // herida abierta y sangre que gotea
    const wx=(hash(sd0)-.5)*.1,wy=.66+hash(sd0*2)*.08;g.fillStyle='#2a0a06';g.beginPath();for(let i=0;i<9;i++){const a=i/9*7,r=.028*(.7+hash(sd0+i)*.6);g.lineTo(X(wx+Math.cos(a)*r),Y(wy+Math.sin(a)*r*1.2))}g.fill();g.fillStyle='#8a2a1e';g.beginPath();g.ellipse(X(wx),Y(wy),h*.014,h*.018,0,0,7);g.fill()}
  g.fillStyle=blood;for(let i=0;i<5;i++){const bx=(hash(sd0+i*11)-.5)*.17,by=.76-hash(sd0+i*13)*.22,bw=.01+hash(sd0+i*5)*.018,bl=.03+hash(sd0+i*7)*.09;g.globalAlpha=.85;g.beginPath();g.ellipse(X(bx),Y(by),h*bw,h*bw*1.2,0,0,7);g.fill();
    g.beginPath();g.moveTo(X(bx-bw*.5),Y(by));g.quadraticCurveTo(X(bx-bw*.2),Y(by-bl*.6),X(bx),Y(by-bl));g.quadraticCurveTo(X(bx+bw*.25),Y(by-bl*.5),X(bx+bw*.5),Y(by));g.fill()}g.globalAlpha=1;
  // cuello y cabeza
  limb(g,[[0,Y(.83)],[0,Y(.862)]],[h*.052,h*.046],SK(.5),SK(.85),SK(.45));
  g.save();g.translate(X(.008),Y(.905));g.rotate((o.tilt??.22)*(reachSide)+Math.sin(ph*.5+1)*.07);
  const hg=g.createRadialGradient(X(-.015),Y(.02),h*.006,0,0,h*.075);hg.addColorStop(0,SK(1.2));hg.addColorStop(.7,SK(.8));hg.addColorStop(1,SK(.45));g.fillStyle=hg;
  g.beginPath();g.moveTo(0,Y(.068));g.bezierCurveTo(X(.06),Y(.068),X(.058),Y(.01),X(.046),Y(-.025));g.quadraticCurveTo(X(.03),Y(-.062),0,Y(-.066));g.quadraticCurveTo(X(-.03),Y(-.062),X(-.046),Y(-.025));g.bezierCurveTo(X(-.058),Y(.01),X(-.06),Y(.068),0,Y(.068));g.fill();
  if(!back){g.fillStyle='rgba(40,34,26,.5)';[-1,1].forEach(s=>{g.beginPath();g.ellipse(X(s*.035),Y(-.022),h*.013,h*.022,s*.2,0,7);g.fill()});
    [-1,1].forEach(s=>{g.fillStyle='#1d1612';g.beginPath();g.ellipse(X(s*.021),Y(.008),h*.014,h*.01,0,0,7);g.fill();g.fillStyle='#a9a48e';g.beginPath();g.ellipse(X(s*.021),Y(.007),h*.0065,h*.0045,0,0,7);g.fill();g.fillStyle='rgba(60,50,40,.7)';g.beginPath();g.arc(X(s*.021+.001),Y(.007),h*.0022,0,7);g.fill();g.fillStyle='rgba(120,20,10,.6)';g.fillRect(X(s*.021-.006),Y(.0),h*.012,h*.002)});
    g.strokeStyle='rgba(40,30,22,.6)';g.lineWidth=h*.004;g.beginPath();g.moveTo(X(-.032),Y(.026));g.lineTo(X(-.01),Y(.022));g.moveTo(X(.01),Y(.022));g.lineTo(X(.032),Y(.026));g.moveTo(0,Y(.0));g.lineTo(X(-.004),Y(-.016));g.stroke();
    const mo=.012+Math.abs(Math.sin(ph*1.3))*.01;g.fillStyle='#150605';g.beginPath();g.ellipse(0,Y(-.036),h*.019,h*mo,0,0,7);g.fill();g.fillStyle='#cfc4a4';g.fillRect(X(-.013),Y(-.026+mo*.3),h*.026,h*.004);
    g.fillStyle=blood;g.beginPath();g.moveTo(X(-.015),Y(-.04));g.quadraticCurveTo(X(-.012),Y(-.09),X(-.006),Y(-.1));g.quadraticCurveTo(X(-.002),Y(-.06),X(.012),Y(-.045));g.fill()}
  if(!P.bald){g.fillStyle=rgbm(P.hair,1);g.beginPath();g.moveTo(X(-.055),Y(.0));g.bezierCurveTo(X(-.065),Y(.07),X(.06),Y(.085),X(.056),Y(.0));g.quadraticCurveTo(X(.04),Y(.045),X(.0),Y(.05));g.quadraticCurveTo(X(-.035),Y(.045),X(-.055),Y(.0));g.fill();
    if(back){g.beginPath();g.ellipse(0,Y(.0),h*.056,h*.064,0,0,7);g.fill()}g.strokeStyle=rgbm(P.hair,1.1);g.lineWidth=h*.004;for(let i=0;i<9;i++){g.beginPath();g.moveTo(X(-.05+i*.0125),Y(.05));g.quadraticCurveTo(X(-.055+i*.013),Y(.02),X(-.058+i*.014+(hash(i+sd0)-.5)*.02),Y(back?-.05:-.002+hash(i)*.02));g.stroke()}}
  g.restore();
  if(back){arm(-1);arm(1)}else arm(reachSide)}
// ---------- Némesis (RE3): enorme, gabardina negra con etiquetas, cabeza calva con cicatrices, lanzacohetes ----------
let NB=null;function nemesisLit(g,x,fy,h,t){const bw=Math.ceil(h*.75),bh=Math.ceil(h*1.12);if(!NB||NB.canvas.width<bw||NB.canvas.height<bh){NB=mk(bw,bh).getContext('2d')}const c=NB;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);nemesis(c,bw/2,bh-2,h,t);
  c.globalCompositeOperation='source-atop';c.fillStyle='rgba(6,4,4,.35)';c.fillRect(0,0,bw,bh);[[bw,0],[0,bw]].forEach(([a,b2],i)=>{const gr=c.createLinearGradient(a,0,a+(b2-a)*.35,0);gr.addColorStop(0,i?'rgba(255,120,40,.55)':'rgba(255,150,60,.45)');gr.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=gr;c.fillRect(0,0,bw,bh)});c.globalCompositeOperation='source-over';
  g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(x,fy,h*.28,h*.05,0,0,7);g.fill();g.drawImage(c.canvas,0,0,bw,bh,x-bw/2,fy-bh+2,bw,bh)}
function nemesis(g,x,fy,h,t,o={}){g.save();g.translate(x,fy);const s=h/100,step=Math.sin(t*3.2),bob=Math.abs(step)*1.2*s;g.translate(0,-bob);
  const coat=(c,k)=>rgbm(c,k),C=[26,24,24];
  g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(0,bob,26*s,4*s,0,0,7);g.fill();
  // piernas y botas
  [[-1,step],[1,-step]].forEach(([sd,st])=>{g.fillStyle=coat(C,.7);g.fillRect(sd*9*s-6*s+st*2*s,-38*s,12*s,36*s);g.fillStyle='#0a0908';g.fillRect(sd*9*s-8*s+st*3*s,-6*s,16*s,6*s)});
  // gabardina
  const gr=g.createLinearGradient(-30*s,0,30*s,0);gr.addColorStop(0,coat(C,.5));gr.addColorStop(.5,coat(C,1.25));gr.addColorStop(1,coat(C,.45));g.fillStyle=gr;
  g.beginPath();g.moveTo(-22*s,-84*s);g.quadraticCurveTo(0,-90*s,22*s,-84*s);g.lineTo(27*s,-12*s+step*2*s);g.lineTo(6*s,-16*s);g.lineTo(0,-30*s);g.lineTo(-6*s,-16*s);g.lineTo(-27*s,-12*s-step*2*s);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.2*s;[-14,-6,8,16].forEach(px=>{g.beginPath();g.moveTo(px*s,-70*s);g.lineTo(px*1.2*s,-14*s);g.stroke()});
  g.fillStyle='#b89a2a';for(let i=0;i<14;i++){const px=(hash(i*3)-.5)*40*s,py=-80*s+hash(i*7)*60*s;g.fillRect(px,py,2.2*s,1.2*s)}
  g.fillStyle=coat(C,.8);g.fillRect(-20*s,-58*s,40*s,4*s);g.fillStyle='#3a3530';g.fillRect(-4*s,-58*s,8*s,4*s);
  // brazos con correas
  g.fillStyle=coat(C,.9);g.save();g.translate(-24*s,-80*s);g.rotate(.22+Math.sin(t*3.2)*.05);g.fillRect(-6*s,0,12*s,34*s);g.fillStyle='#5b5046';for(let i=0;i<4;i++)g.fillRect(-6*s,8*s+i*6*s,12*s,1.6*s);g.fillStyle='#7a6658';g.beginPath();g.ellipse(0,38*s,6.5*s,7*s,0,0,7);g.fill();g.restore();
  // lanzacohetes al hombro
  g.save();g.translate(18*s,-86*s);g.rotate(-.42);const lg=g.createLinearGradient(0,-6*s,0,6*s);lg.addColorStop(0,'#5d6044');lg.addColorStop(.5,'#3c3f2c');lg.addColorStop(1,'#1e2016');g.fillStyle=lg;g.fillRect(-22*s,-6*s,62*s,12*s);g.fillStyle='#2a2c20';g.fillRect(38*s,-7.5*s,6*s,15*s);g.fillRect(-26*s,-7*s,6*s,14*s);g.fillRect(4*s,6*s,6*s,9*s);g.restore();
  g.fillStyle=coat(C,.9);g.save();g.translate(22*s,-80*s);g.rotate(-.5);g.fillRect(-6*s,0,12*s,26*s);g.restore();
  // cabeza: calva, deforme, cicatrices, dientes al aire
  g.save();g.translate(0,-96*s);const hg=g.createRadialGradient(-3*s,-4*s,1*s,0,0,12*s);hg.addColorStop(0,'#9a7a6c');hg.addColorStop(1,'#4a3028');g.fillStyle=hg;g.beginPath();g.ellipse(0,0,10*s,12.5*s,0,0,7);g.fill();
  g.strokeStyle='#3a1e18';g.lineWidth=1*s;g.beginPath();g.moveTo(-8*s,-6*s);g.lineTo(2*s,-11*s);g.moveTo(-4*s,-3*s);g.lineTo(6*s,-8*s);g.moveTo(6*s,2*s);g.lineTo(9*s,-3*s);g.stroke();
  g.fillStyle='#e8e0c8';g.beginPath();g.arc(3.4*s,-1*s,1.6*s,0,7);g.fill();g.fillStyle='#2a0a08';g.beginPath();g.arc(3.4*s,-1*s,.7*s,0,7);g.fill();g.fillStyle='#3a1a14';g.fillRect(-6*s,-2*s,5*s,2.5*s);
  g.fillStyle='#2a0806';g.fillRect(-6*s,5*s,12*s,5*s);g.fillStyle='#d8cca8';for(let i=0;i<7;i++){g.fillRect(-5.5*s+i*1.6*s,5*s,1.1*s,2*s);g.fillRect(-5.5*s+i*1.6*s,8.2*s,1.1*s,1.8*s)}g.restore();
  g.fillStyle=coat(C,.6);g.beginPath();g.moveTo(-14*s,-88*s);g.lineTo(-10*s,-104*s);g.lineTo(-6*s,-86*s);g.fill();g.beginPath();g.moveTo(14*s,-88*s);g.lineTo(10*s,-104*s);g.lineTo(6*s,-86*s);g.fill();
  if(o.rim){g.globalCompositeOperation='source-atop';}g.restore()}

// ---------- horizonte de Raccoon City (pre-renderizado): edificios con ventanas, depósitos de agua, antenas y la torre del reloj de San Miguel ----------
function skylineCanvas(mode){const Wd=1600,Hd=760,[c,x]=OFF(Wd,Hd);const night=mode==='night';let rs=mode==='dawn'?77:11;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647};
  const layer=(base,col,winA,minH,maxH,step)=>{let px=-20;while(px<Wd){const bw=step*(.6+rnd()*.9),bh=minH+rnd()*(maxH-minH),top=Hd-bh;
    const g2=x.createLinearGradient(px,0,px+bw,0);g2.addColorStop(0,rgbm(col,.8));g2.addColorStop(.5,rgbm(col,1.1));g2.addColorStop(1,rgbm(col,.7));x.fillStyle=g2;x.fillRect(px,top,bw,bh);
    x.fillStyle=rgbm(col,1.35);x.fillRect(px,top,bw,3);
    if(rnd()<.35){x.fillStyle=rgbm(col,.9);const tw=bw*.25;x.fillRect(px+bw*.6,top-tw*.9,tw,tw*.7);x.fillRect(px+bw*.6+tw*.1,top-tw*.2,2,tw*.2);x.fillRect(px+bw*.6+tw*.8,top-tw*.2,2,tw*.2);x.beginPath();x.moveTo(px+bw*.6-2,top-tw*.9);x.lineTo(px+bw*.6+tw/2,top-tw*1.25);x.lineTo(px+bw*.6+tw+2,top-tw*.9);x.fill()}
    if(rnd()<.25){x.fillStyle=rgbm(col,.8);x.fillRect(px+bw*.3,top-40-rnd()*50,3,90)}
    const fw=4+rnd()*3,fh=6+rnd()*4;for(let wy=top+10;wy<Hd-8;wy+=fh*2.1)for(let wx=px+5;wx<px+bw-6;wx+=fw*2.2){const r=rnd();if(r<winA){x.fillStyle=r<winA*.15?'rgba(150,190,255,.85)':`rgba(255,${190+rnd()*40|0},${110+rnd()*40|0},${.55+rnd()*.4})`;x.fillRect(wx,wy,fw,fh)}else{x.fillStyle='rgba(0,0,0,.25)';x.fillRect(wx,wy,fw,fh)}}
    px+=bw+rnd()*6}};
  if(night){layer(0,[30,30,40],.05,120,330,70);layer(0,[22,22,30],.28,140,470,90);layer(0,[14,14,18],.35,90,380,110)}
  else{layer(0,[60,48,58],.0,140,330,70);layer(0,[42,32,40],.06,140,470,90);layer(0,[26,20,24],.08,90,380,110)}
  // torre del reloj de San Miguel (RE3) y aguja de iglesia
  const tx=Wd*.62,tb=Hd-80,tc=night?[34,32,38]:[40,30,36];x.fillStyle=rgbm(tc,1);x.fillRect(tx-34,tb-330,68,330);x.fillRect(tx-44,tb-60,88,60);x.fillStyle=rgbm(tc,.8);x.beginPath();x.moveTo(tx-40,tb-330);x.lineTo(tx,tb-470);x.lineTo(tx+40,tb-330);x.fill();
  x.fillStyle=rgbm(tc,1.2);x.fillRect(tx-40,tb-336,80,8);for(let i=-3;i<=3;i++){x.fillRect(tx+i*11-2,tb-350,4,14)}
  x.fillStyle=night?'#efe6c8':'#bfa88a';x.beginPath();x.arc(tx,tb-280,24,0,7);x.fill();x.strokeStyle='#2a2420';x.lineWidth=3;x.beginPath();x.arc(tx,tb-280,24,0,7);x.stroke();x.beginPath();x.moveTo(tx,tb-280);x.lineTo(tx+10,tb-292);x.moveTo(tx,tb-280);x.lineTo(tx,tb-298);x.stroke();
  x.fillStyle='rgba(0,0,0,.5)';for(let i=0;i<3;i++){x.beginPath();x.moveTo(tx-16+i*16,tb-200);x.arc(tx-16+i*16+0,tb-200,6,Math.PI,0);x.lineTo(tx-10+i*16,tb-160);x.lineTo(tx-22+i*16,tb-160);x.fill()}
  x.fillStyle=rgbm(tc,.9);x.fillRect(Wd*.2-10,Hd-300,20,300);x.beginPath();x.moveTo(Wd*.2-14,Hd-300);x.lineTo(Wd*.2,Hd-400);x.lineTo(Wd*.2+14,Hd-300);x.fill();
  for(let i=0;i<9;i++){const bx=rnd()*Wd,by=Hd-200-rnd()*220;x.fillStyle='#ff2a2a';x.fillRect(bx,by,3,3)}
  return c}
const SKY_N=skylineCanvas('night'),SKY_D=skylineCanvas('dawn');
// cielo del amanecer + montañas Arklay
function dawnSky(g,t,y0,glow=1){const s=g.createLinearGradient(0,0,0,y0+120);s.addColorStop(0,'#141a33');s.addColorStop(.45,'#4a3552');s.addColorStop(.78,'#c06a4e');s.addColorStop(1,'#ffb36a');g.fillStyle=s;g.fillRect(0,0,W,H);
  glowAt(g,W*.62,y0+60,900,[255,170,90],.35*glow);g.save();g.globalAlpha=.5;for(let i=0;i<7;i++){const cy=y0-420+i*70+Math.sin(i)*30,cx=((i*260+t*8)%(W+600))-300;g.drawImage(SMOKEL,cx,cy,700,90)}g.restore();
  g.fillStyle='#2a2236';g.beginPath();g.moveTo(0,y0);for(let i=0;i<=12;i++){g.lineTo(i*W/12,y0-80-Math.abs(Math.sin(i*1.7))*120-(i%3)*30)}g.lineTo(W,y0+40);g.lineTo(0,y0+40);g.fill();
  g.fillStyle='#1c1828';g.beginPath();g.moveTo(0,y0+30);for(let i=0;i<=16;i++)g.lineTo(i*W/16,y0-10-Math.abs(Math.sin(i*2.3+1))*60);g.lineTo(W,y0+60);g.lineTo(0,y0+60);g.fill()}
// marco de la puerta del helicóptero + sombra de las palas
function heliFrame(g,t,a=1){g.save();g.globalAlpha=a;g.fillStyle='#0c0d0f';g.beginPath();g.moveTo(0,0);g.lineTo(170,0);g.quadraticCurveTo(110,500,140,1100);g.lineTo(90,H);g.lineTo(0,H);g.fill();
  g.fillStyle='#1d2024';g.fillRect(118,0,14,H);for(let y=60;y<H;y+=140){g.fillStyle='#2c3036';g.beginPath();g.arc(125,y,5,0,7);g.fill()}g.fillStyle='#0c0d0f';g.fillRect(0,0,W,90);g.fillRect(0,H-70,W,70);
  const r=(t*13)%1;if(r<.25){g.fillStyle=`rgba(0,0,0,${.18*(1-r*4)})`;g.fillRect(0,0,W,H)}g.restore()}
function cityAtDawn(g,t,o={}){const y0=1260;dawnSky(g,t,y0,o.glow??1);g.drawImage(SKY_D,200,0,1300,760,-160+Math.sin(t*.1)*20,y0+200-760*1.45,1300*1.45,760*1.45);
  const fy=y0+200;g.fillStyle='#120e12';g.fillRect(0,fy-4,W,H-fy+4);const fg=g.createLinearGradient(0,fy,0,H);fg.addColorStop(0,'#1a1418');fg.addColorStop(1,'#060406');g.fillStyle=fg;g.fillRect(0,fy,W,H-fy);
  for(let i=0;i<30;i++){const x=hash(i*3)*W,y=fy+20+hash(i*7)*(H-fy-60);g.fillStyle='rgba(8,10,8,.9)';g.beginPath();g.moveTo(x,y);g.lineTo(x+18,y+60);g.lineTo(x-18,y+60);g.fill()}
  [[.25,0],[.48,1],[.8,2],[.6,3]].forEach(([fx,i])=>{const x=fx*W,y=fy-40-hash(i)*60;fire(g,x,y,70,t,i,.9);smoke(g,x,y-40,160,t,i,.45)})}
function missileFX(g,t,k,impact){// k 0..1 descenso, impacto en (W*.55, 1240)
  const ix=W*.55,iy=1400,sx=W*1.05,sy=-60;if(k<=0)return;const kk=Math.min(k,1),mx=lerp(sx,ix,kk),my=lerp(sy,iy,kk*kk*.15+kk*.85);
  g.save();g.globalCompositeOperation='lighter';const tr=g.createLinearGradient(sx,sy,mx,my);tr.addColorStop(0,'rgba(255,240,220,0)');tr.addColorStop(1,'rgba(255,240,220,.8)');g.strokeStyle=tr;g.lineWidth=7;g.beginPath();g.moveTo(sx,sy);g.lineTo(mx,my);g.stroke();
  glowAt(g,mx,my,90,[255,230,180],.9);g.restore();g.save();g.globalAlpha=.25;g.drawImage(SMOKEL,lerp(sx,mx,.5)-120,lerp(sy,my,.5)-120,240,240);g.restore()}
function blast(g,t,e){// e = segundos tras el impacto
  const ix=W*.55,iy=1400;if(e<0)return;const sh=Math.max(0,1-e/1.5);
  if(e<.35){g.fillStyle=`rgba(255,252,240,${1-e/.35*.4})`;g.fillRect(0,0,W,H)}
  // anillo de la onda expansiva
  const rr=e*900;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,200,140,${clamp(.6-e*.25)})`;g.lineWidth=24;g.beginPath();g.ellipse(ix,iy+20,rr,rr*.12,0,0,7);g.stroke();g.restore();
  // hongo: tallo + sombrero
  const up=Math.min(1,e/3.2),capY=iy-120-up*560,capR=90+up*260;
  g.save();const st=g.createLinearGradient(0,capY,0,iy);st.addColorStop(0,'rgba(255,160,80,.9)');st.addColorStop(1,'rgba(255,90,30,.85)');g.fillStyle=st;g.beginPath();g.moveTo(ix-40-up*30,iy);g.quadraticCurveTo(ix-30,capY+capR*.5,ix-60-up*40,capY+20);g.lineTo(ix+60+up*40,capY+20);g.quadraticCurveTo(ix+30,capY+capR*.5,ix+40+up*30,iy);g.fill();
  for(let i=0;i<18;i++){const a=i/18*6.28,r=capR*(.6+.4*hash(i)),cx=ix+Math.cos(a)*r*.9,cy=capY+Math.sin(a)*r*.38+Math.sin(t*2+i)*6;const gr=g.createRadialGradient(cx,cy,4,cx,cy,capR*.55);gr.addColorStop(0,`rgba(255,${200-60*up|0},${120-60*up|0},.95)`);gr.addColorStop(.6,`rgba(${200-90*up|0},${80-30*up|0},40,.85)`);gr.addColorStop(1,'rgba(60,30,25,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,capR*.55,0,7);g.fill()}
  const core=g.createRadialGradient(ix,capY,10,ix,capY,capR);core.addColorStop(0,'rgba(255,245,210,.95)');core.addColorStop(.5,'rgba(255,150,60,.6)');core.addColorStop(1,'rgba(255,80,20,0)');g.globalCompositeOperation='lighter';g.fillStyle=core;g.beginPath();g.arc(ix,capY,capR,0,7);g.fill();g.restore();
  g.save();g.globalAlpha=.5;for(let i=0;i<6;i++){const k=(e*.15+i/6)%1;g.drawImage(SMOKE,ix-capR*1.5+i*capR*.5,capY-capR*.8-k*200,capR*1.2,capR*1.2)}g.restore();
  glowAt(g,ix,iy-200,1400,[255,140,60],.35*Math.max(.3,sh))}

// ---------- cartel "WELCOME TO RACCOON CITY · HOME OF UMBRELLA" (RE2) ----------
let SIGN_C=null;const SIGN=()=>SIGN_C||(SIGN_C=(()=>{const [c,x]=OFF(1000,560);x.fillStyle='#e9eee6';x.fillRect(0,0,1000,560);x.fillStyle='#1d6a4c';x.fillRect(14,14,972,532);x.strokeStyle='#e9eee6';x.lineWidth=8;x.strokeRect(30,30,940,500);
  x.fillStyle='#ecefe8';x.font='700 56px Bask';x.textAlign='center';x.fillText('WELCOME  TO',500,112);x.fillStyle='#efe9d8';x.fillRect(30,148,940,150);x.fillStyle='#1b2a22';x.font='400 104px Bask';x.fillText('RACCOON CITY',500,262);
  x.fillStyle='#ecefe8';x.font='400 58px Bask';x.fillText('HOME OF',500,385);x.fillText('UMBRELLA',500,460);umbrellaLogo(x,170,420,64,{dark:'#111'});umbrellaLogo(x,830,420,64,{dark:'#111'});
  x.globalCompositeOperation='source-atop';for(let i=0;i<400;i++){x.fillStyle=`rgba(${hash(i)>.5?255:0},${hash(i)>.5?255:0},${hash(i)>.5?255:0},${.03+hash(i*3)*.05})`;x.fillRect(hash(i*7)*1000,hash(i*11)*560,2+hash(i*5)*30,2+hash(i*13)*4)}
  const rust=x.createLinearGradient(0,400,0,560);rust.addColorStop(0,'rgba(90,50,20,0)');rust.addColorStop(1,'rgba(90,50,20,.35)');x.fillStyle=rust;x.fillRect(0,0,1000,560);return c})());
const PINE=(()=>{const [c,x]=OFF(300,800);x.fillStyle='#000';for(let i=0;i<22;i++){const y=60+i*32,w=20+i*6.2;x.beginPath();x.moveTo(150,y-30);x.lineTo(150-w,y+22+hash(i)*8);for(let k=0;k<5;k++)x.lineTo(150-w+k*w*.4,y+16+(k%2)*10);x.lineTo(150+w,y+22);x.fill()}x.fillRect(142,720,16,80);return c})();
const tintC=(src,col)=>{const [c,x]=OFF(src.width,src.height);x.drawImage(src,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return c};
const PINE_N=tintC(PINE,'#070a0e'),PINE_D=tintC(PINE,'#120c0e'),PINE_FN=tintC(PINE,'#223040'),PINE_FD=tintC(PINE,'#7a4a40');
function signScene(g,t,ks,dawn){const S=sec(0,0,0,40);const K=cam3({x:-.2+ks*.05,y:2.05+Math.sin(t*1.3)*.01,z:.8+ks*.35,yaw:.08+Math.sin(t*.25)*.02,pitch:.1,F:1000});
  if(dawn){dawnSky(g,t,VPH+40,1.2);g.save();g.globalAlpha=.85;blast(g,t,7.5);g.restore()}else{const s=g.createLinearGradient(0,0,0,VPH);s.addColorStop(0,'#05070c');s.addColorStop(1,'#141a24');g.fillStyle=s;g.fillRect(0,0,W,H)}
  // bosque al fondo (pinos en capas)
  for(let L=0;L<3;L++)for(let i=0;i<14;i++){const z=26-L*5,x=-14+i*2.3+hash(i*3+L)*1.4,hh=7+hash(i+L*9)*5,p=K.P(x,0,z);if(!p)continue;const sc=K.F/p[2];g.globalAlpha=1;
    const X0=p[0]-hh*sc*.19,Y0=p[1]-hh*sc,w=hh*sc*.38;g.drawImage(dawn?PINE_D:PINE_N,X0,Y0,w,hh*sc);g.globalAlpha=.6-L*.2;g.drawImage(dawn?PINE_FD:PINE_FN,X0,Y0,w,hh*sc);g.globalAlpha=1}
  const hz=K.P(0,0,60)[1];const gr=g.createLinearGradient(0,hz,0,H);gr.addColorStop(0,dawn?'#2a1e22':'#0e1216');gr.addColorStop(1,dawn?'#0a0708':'#050607');g.fillStyle=gr;g.fillRect(0,hz,W,H-hz);
  // carretera mojada a la izquierda y reflejos
  const r0=K.P(-1.2,0,2),r1=K.P(-1.2,0,60),r2=K.P(-8,0,60),r3=K.P(-8,0,2);if(r0&&r1&&r2&&r3){g.fillStyle=dawn?'#1c1618':'#101418';g.beginPath();g.moveTo(r0[0],r0[1]);g.lineTo(r1[0],r1[1]);g.lineTo(r2[0],r2[1]);g.lineTo(r3[0],r3[1]);g.fill();
    g.strokeStyle='rgba(220,220,200,.35)';g.lineWidth=4;g.setLineDash([60,60]);const a=K.P(-4.5,0,2.5),b=K.P(-4.5,0,60);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.setLineDash([])}
  // valla metálica a la derecha
  for(let z=6;z<40;z+=3){const a=K.P(4.6,0,z),b=K.P(4.6,2.4,z);if(a&&b){g.strokeStyle='#1c2024';g.lineWidth=Math.max(1,K.F*.05/a[2]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
  g.strokeStyle=dawn?'rgba(90,70,70,.35)':'rgba(120,130,140,.28)';g.lineWidth=1;for(let z=6;z<40;z+=.35){const a=K.P(4.6,0,z),b=K.P(4.6,2.4,z+.6),c=K.P(4.6,2.4,z),d=K.P(4.6,0,z+.6);if(a&&b&&c&&d){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.moveTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.stroke()}}
  // farola
  const lp=K.P(-2.2,6.2,16),lb=K.P(-2.2,0,16);if(lp&&lb){g.strokeStyle='#15181c';g.lineWidth=K.F*.12/lb[2];g.beginPath();g.moveTo(lb[0],lb[1]);g.lineTo(lp[0],lp[1]);g.lineTo(lp[0]+K.F*.8/lb[2],lp[1]);g.stroke();if(!dawn){glowAt(g,lp[0]+K.F*.8/lb[2],lp[1]+4,420,[255,190,120],.55);g.fillStyle='#fff1c8';g.fillRect(lp[0]+K.F*.6/lb[2],lp[1],K.F*.4/lb[2],6)}}
  // cartel (perspectiva real) sobre dos postes
  const th=-.32,cx=1.0,cz=7.2,hw=1.7,yb=1.1,yt=yb+1.9;const pt=(u,y)=>[cx+Math.cos(th)*u,y,cz-Math.sin(th)*u];
  [-1.3,1.3].forEach(u=>{const a=K.P(...pt(u,0)),b=K.P(...pt(u,yb+.2));if(a&&b){g.strokeStyle='#1a1d1f';g.lineWidth=K.F*.09/a[2];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}});
  const L=dawn?.55:.95;texQuad(g,K,[pt(-hw,yt),pt(hw,yt),pt(-hw,yb),pt(hw,yb)],1000,560,x=>{x.drawImage(SIGN(),0,0);if(dawn){x.fillStyle='rgba(40,20,10,.25)';x.fillRect(0,0,1000,560)}},{L,fk:0,fc:[0,0,0]});
  if(!dawn){const c=K.P(...pt(0,yt+.1));if(c)glowAt(g,c[0],c[1],K.F*2.2/c[2],[255,200,140],.12)}
  // charcos que reflejan el cartel y la farola
  for(let i=0;i<4;i++){const pz=3.4+i*1.9,px=-2.2+hash(i*5)*3.4,p=K.P(px,0,pz);if(!p)continue;const rw=K.F*(.5+hash(i)*.5)/p[2],rh=rw*.12;g.save();g.beginPath();g.ellipse(p[0],p[1],rw,rh,0,0,7);g.clip();g.fillStyle=dawn?'rgba(70,40,34,.22)':'rgba(20,34,34,.3)';g.fillRect(p[0]-rw,p[1]-rh,rw*2,rh*2);
    const sc=K.P(...pt(0,yb));if(sc){g.globalCompositeOperation='lighter';const gr2=g.createLinearGradient(0,p[1]-rh,0,p[1]+rh);gr2.addColorStop(0,dawn?'rgba(255,140,80,.12)':'rgba(60,160,110,.16)');gr2.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr2;g.fillRect(p[0]-rw,p[1]-rh,rw*2,rh*2)}g.restore();
    if(!dawn){for(let k=0;k<3;k++){const rp=((t*1.3+hash(i*9+k))%1);g.strokeStyle=`rgba(200,220,230,${.4*(1-rp)})`;g.lineWidth=1.5;g.beginPath();g.ellipse(p[0]+(hash(k+i)-.5)*rw,p[1],rw*.2*rp+2,rh*.2*rp+1,0,0,7);g.stroke()}}}
  // hierba en primer plano
  for(let i=0;i<60;i++){const x=hash(i*3)*W,y=H-hash(i*7)*260;g.strokeStyle=dawn?'rgba(20,12,12,.9)':'rgba(8,14,10,.95)';g.lineWidth=3;g.beginPath();g.moveTo(x,H);g.quadraticCurveTo(x+Math.sin(t+i)*10,y+40,x+(hash(i)-.5)*40,y);g.stroke()}
  if(dawn)ash(g,t,160,'rgba(210,190,180,.55)');else rain(g,t,320,.3,.08)}

// ---------- logo de Umbrella (revelación) ----------
function umbrellaScene(g,t,ks){g.fillStyle='#050304';g.fillRect(0,0,W,H);const bg=g.createRadialGradient(W/2,1050,40,W/2,1050,1100);bg.addColorStop(0,'rgba(120,10,16,.55)');bg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.save();g.globalAlpha=.18;for(let i=0;i<5;i++)g.drawImage(SMOKEL,((i*300+t*25)%(W+500))-400,800+i*90,700,300);g.restore();
  // rejilla de suelo reflectante
  g.strokeStyle='rgba(255,60,60,.08)';g.lineWidth=2;for(let i=-10;i<=10;i++){g.beginPath();g.moveTo(W/2+i*40,1500);g.lineTo(W/2+i*260,H);g.stroke()}for(let y=1500;y<H;y+=(y-1490)*.25+8){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  const op=ease(clamp((ks-.1)/1.1)),R=290+ks*6;  glowAt(g,W/2,1080,700,[255,40,40],.25*op);umbrellaLogo(g,W/2,1080,R,{open:op,gloss:op>=1?(ks-1.2)*.45:0});
  const wa=clamp((ks-1.2)/.5);umbrellaWord(g,W/2,1540,150,'#f4f1ea',wa);g.save();g.globalAlpha=clamp((ks-2)/.6);g.font='italic 40px Bask';g.textAlign='center';g.fillStyle='#c9c2b4';g.fillText('Our business is life itself.',W/2,1640);g.restore();
  sparks(g,t,40,0,900,W,900)}

// ---------- laboratorio subterráneo de Umbrella ----------
function labWallSign(x){x.fillStyle='#d9dde0';x.fillRect(0,0,200,120);x.fillStyle='#b8151c';x.fillRect(0,0,200,10);x.fillRect(0,110,200,10);umbrellaLogo(x,50,62,34,{dark:'#111'});
  x.fillStyle='#1a1c1e';x.font='700 22px Inter';x.fillText('UMBRELLA',94,52);x.font='500 13px Inter';x.fillText('CORPORATION',96,70);x.fillStyle='#b8151c';x.font='700 16px Inter';x.fillText('NIVEL B5 · ACCESO',94,96)}
function blastDoor(t){return x=>{x.fillStyle='#5d6266';x.fillRect(0,0,340,290);x.fillStyle='#3d4246';x.fillRect(40,40,260,250);
  for(let i=-6;i<16;i++){x.fillStyle=i%2?'#e3b417':'#141414';x.beginPath();x.moveTo(i*24,0);x.lineTo(i*24+24,0);x.lineTo(i*24+24-30,30);x.lineTo(i*24-30,30);x.fill()}
  x.fillStyle='#2e3236';x.fillRect(168,40,4,250);umbrellaLogo(x,170,150,52,{dark:'#111'});x.fillStyle='#e8e8e8';x.font='700 18px Inter';x.textAlign='center';x.fillText('BIOHAZARD',170,232);x.fillStyle='#e3b417';x.font='700 14px Inter';x.fillText('ZONA RESTRINGIDA · B5',170,256);
  x.fillStyle=Math.floor(t*2)%2?'#ff2020':'#501010';x.beginPath();x.arc(320,20,9,0,7);x.fill()}}
function labCorr(g,t,ks){g.fillStyle='#000';g.fillRect(0,0,W,H);const S=sec(0,0,0,18),w=1.7,h=2.9,Q=[],env={lights:[],amb:.16,fall:.13,fogD:.05,fogC:[22,28,32],tint:[.93,1,1.05]};
  buildCorr(Q,S,{w,h,wall:(sd,s)=>[192,198,202],floor:()=>[66,70,74],ceil:()=>[150,156,160],endC:[110,114,118],
    wallF:(g,K,it,q)=>{if(it.d>12||q.u==null)return;g.strokeStyle='rgba(60,66,70,.45)';g.lineWidth=Math.max(1,K.F*.008/it.d);g.beginPath();for(let s=Math.ceil(q.s0/1.2)*1.2;s<q.s1;s+=1.2){const a=K.P(...wp(q.S,q.u,0,s)),b=K.P(...wp(q.S,q.u,h,s));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
      [1.05,.15].forEach(y=>{const a=K.P(...wp(q.S,q.u,y,q.s0)),b=K.P(...wp(q.S,q.u,y,q.s1));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}});g.stroke();
      const a=K.P(...wp(q.S,q.u,1.05,q.s0)),b=K.P(...wp(q.S,q.u,1.05,q.s1)),c=K.P(...wp(q.S,q.u,.95,q.s1)),d=K.P(...wp(q.S,q.u,.95,q.s0));if(a&&b&&c&&d){g.fillStyle='rgba(180,20,28,.75)';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.fill()}},
    floorF:(g,K,it,q)=>{if(it.d>14)return;[-1,1].forEach(sd=>{const u0=sd*(w-.3),u1=sd*(w-.05);for(let s=Math.floor(q.s0/.5)*.5;s<q.s1;s+=.5){const p=[K.P(...wp(q.S,u0,0,s)),K.P(...wp(q.S,u1,0,s+.25)),K.P(...wp(q.S,u1,0,s+.5)),K.P(...wp(q.S,u0,0,s+.25))];if(p.some(x=>!x))continue;g.fillStyle=`rgba(227,180,23,${.7*(1-it.fk)})`;g.beginPath();p.forEach((x,i)=>i?g.lineTo(x[0],x[1]):g.moveTo(x[0],x[1]));g.fill()}})},
    endF:(g,K,it)=>{const S2=it.q.S;texQuad(g,K,tq4(wp(S2,-1.7,2.9,S2.len-.01),wp(S2,1.7,2.9,S2.len-.01),wp(S2,-1.7,0,S2.len-.01)),340,290,blastDoor(t));const c=K.P(...wp(S2,1.6,2.75,S2.len-.05));if(c&&Math.floor(t*2)%2)glowAt(g,c[0],c[1],K.F*1.5/c[2],[255,30,30],.5)}});
  for(let s=1.5;s<18;s+=2.5)tube(Q,env,S,0,h,s,s>15?flick(t,.6):1,{lw:.35,ll:.5,i:.9,col:[240,248,255],gcol:[210,235,255]});
  [[-1,4],[1,8.5],[-1,13]].forEach(([sd,s])=>wallThing(Q,S,sd,w,s,s+1.6,1.25,2.2,[210,214,218],200,120,labWallSign));
  // tanques de incubación con algo dentro
  [[1,11.5],[1,14]].forEach(([sd,s],k)=>{const p=wp(S,sd*(w-.55),0,s);Q.push({p:[p,p,p],c:[0,0,0],a:0,bias:.3,f:(g,K,it)=>{const b=K.P(p[0],0,p[2]),tp=K.P(p[0],2.4,p[2]);if(!b||!tp)return;const hh=b[1]-tp[1],ww=hh*.32;
    const gl=g.createLinearGradient(b[0]-ww/2,0,b[0]+ww/2,0);gl.addColorStop(0,'rgba(60,200,170,.35)');gl.addColorStop(.5,'rgba(120,255,220,.18)');gl.addColorStop(1,'rgba(60,200,170,.35)');g.fillStyle=gl;g.fillRect(b[0]-ww/2,tp[1],ww,hh);
    g.save();g.globalAlpha=.75;humanoid(g,b[0]+Math.sin(t+k)*ww*.05,b[1]-hh*.08+Math.sin(t*.8+k)*hh*.02,hh*.75,{c:'rgba(20,40,36,.9)',t:0});g.restore();
    for(let i=0;i<8;i++){const kk=(t*.4+hash(i+k*9))%1;g.fillStyle='rgba(200,255,240,.5)';g.beginPath();g.arc(b[0]+(hash(i)-.5)*ww*.7,b[1]-kk*hh,ww*.02,0,7);g.fill()}
    g.fillStyle='#3a3f44';g.fillRect(b[0]-ww*.6,tp[1]-hh*.06,ww*1.2,hh*.07);g.fillRect(b[0]-ww*.6,b[1]-hh*.05,ww*1.2,hh*.05);glowAt(g,b[0],b[1]-hh/2,ww*2,[80,255,200],.25*(1-it.fk))}})});
  const z=.5+ks*1.15,K=cam3({x:Math.sin(t*.5)*.1,y:1.62+Math.sin(t*2.8)*.012,z,yaw:Math.sin(t*.3)*.04,pitch:.02,F:900});drawWorld(g,K,Q,env)}
function vialShot(g,t,k){g.fillStyle='#04080b';g.fillRect(0,0,W,H);for(let i=0;i<22;i++){const x=hash(i*3)*W,y=300+hash(i*7)*1300,r=40+hash(i*5)*120;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,i%3?'rgba(120,200,255,.22)':'rgba(255,80,80,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
  const z=1+k*.04;g.save();g.translate(W/2,1150);g.scale(z,z);g.translate(-W/2,-1150);
  const vial=(x,y,s,blur,lvl)=>{g.save();if(blur)g.filter=`blur(${blur}px)`;g.translate(x,y);g.scale(s,s);
    glowAt(g,0,60,260,[40,160,255],.35);const gl=g.createLinearGradient(-60,0,60,0);gl.addColorStop(0,'rgba(200,230,255,.45)');gl.addColorStop(.18,'rgba(200,230,255,.08)');gl.addColorStop(.8,'rgba(200,230,255,.05)');gl.addColorStop(1,'rgba(200,230,255,.4)');
    const top=-220,bot=260;const lq=g.createLinearGradient(0,bot-lvl,0,bot);lq.addColorStop(0,'#5fd0ff');lq.addColorStop(1,'#0a58c8');g.fillStyle=lq;rr(g,-52,bot-lvl,104,lvl,50);g.fill();
    g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(80,190,255,.35)';rr(g,-52,bot-lvl,104,lvl,50);g.fill();for(let i=0;i<9;i++){const kk=(t*.35+hash(i+x))%1;g.fillStyle='rgba(220,245,255,.6)';g.beginPath();g.arc(-36+hash(i*3+x)*72,bot-kk*lvl,3+hash(i)*4,0,7);g.fill()}g.restore();
    g.fillStyle=gl;rr(g,-60,top,120,bot-top+8,56);g.fill();g.strokeStyle='rgba(220,240,255,.55)';g.lineWidth=3;rr(g,-60,top,120,bot-top+8,56);g.stroke();
    g.fillStyle='rgba(255,255,255,.55)';g.fillRect(-44,top+30,8,bot-top-80);
    const cg=g.createLinearGradient(-66,0,66,0);cg.addColorStop(0,'#2a2e33');cg.addColorStop(.5,'#9aa1a8');cg.addColorStop(1,'#2a2e33');g.fillStyle=cg;g.fillRect(-66,top-70,132,80);g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<8;i++)g.fillRect(-66,top-64+i*9,132,3);
    g.fillStyle='#f1f1ee';g.fillRect(-58,0,116,120);umbrellaLogo(g,-24,40,24,{dark:'#111'});g.fillStyle='#111';g.font='700 19px Inter';g.fillText('T-VIRUS',2,36);g.font='500 12px Inter';g.fillText('LOTE 098-R',4,56);g.fillStyle='#b8151c';g.fillRect(-58,96,116,10);
    g.restore()};
  const rack=()=>{const rg=g.createLinearGradient(0,1320,0,1420);rg.addColorStop(0,'#8c949b');rg.addColorStop(1,'#2a2f34');g.fillStyle=rg;g.fillRect(40,1330,W-80,90);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(40,1410,W-80,12)};
  vial(170,1060,.62,6,200);vial(910,1060,.62,6,180);rack();vial(360,1100,.85,2,220);vial(720,1100,.85,2,230);vial(540,1130,1.05,0,250);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,W,H*.18)}

// ---------- mansión Spencer (RE1): pabellón central con 3 ventanales en arco, pórtico con columnas, tejado de mansarda con buhardillas ----------
const MANSION=(()=>{const [c,x]=OFF(1080,760),st=[86,96,108],S=k=>rgbm(st,k),G=700;
  // tejados de mansarda y buhardillas
  x.fillStyle='#161a21';x.beginPath();x.moveTo(40,340);x.lineTo(90,250);x.lineTo(990,250);x.lineTo(1040,340);x.fill();x.fillStyle='#1d222b';x.beginPath();x.moveTo(370,250);x.lineTo(400,150);x.lineTo(680,150);x.lineTo(710,250);x.fill();
  x.strokeStyle='rgba(60,70,84,.5)';x.lineWidth=2;for(let y=262;y<338;y+=12){x.beginPath();x.moveTo(60,y);x.lineTo(1020,y);x.stroke()}
  [150,270,810,930].forEach(dx=>{x.fillStyle=S(.75);x.fillRect(dx-22,236,44,58);x.beginPath();x.arc(dx,236,22,Math.PI,0);x.fill();x.fillStyle='#0c1016';x.fillRect(dx-12,246,24,40);x.beginPath();x.arc(dx,246,12,Math.PI,0);x.fill()});
  [120,960,450,630].forEach(dx=>{x.fillStyle=S(.6);x.fillRect(dx-14,190,28,60)});
  // fachada de las alas
  const wing=(x0,x1)=>{const gr=x.createLinearGradient(0,340,0,G);gr.addColorStop(0,S(1.05));gr.addColorStop(1,S(.7));x.fillStyle=gr;x.fillRect(x0,340,x1-x0,G-340);x.fillStyle=S(1.3);x.fillRect(x0-6,334,x1-x0+12,10);x.fillRect(x0-4,512,x1-x0+8,8);
    x.strokeStyle='rgba(30,36,44,.25)';x.lineWidth=1;for(let y=350;y<G;y+=16){x.beginPath();x.moveTo(x0,y);x.lineTo(x1,y);x.stroke()}
    for(let i=0;i<4;i++){const wx=x0+30+i*(x1-x0-60)/3.6;x.fillStyle=S(1.25);x.fillRect(wx-4,370,52,94);x.fillStyle='#0b0f15';x.fillRect(wx,378,44,82);x.strokeStyle=S(.9);x.lineWidth=2;x.beginPath();x.moveTo(wx+22,378);x.lineTo(wx+22,460);x.moveTo(wx,420);x.lineTo(wx+44,420);x.stroke();
      x.fillStyle=S(1.3);x.beginPath();x.moveTo(wx-8,370);x.lineTo(wx+22,350);x.lineTo(wx+52,370);x.fill()}};
  wing(60,380);wing(700,1020);
  // ala izquierda: arcada con columnas y balaustrada
  x.fillStyle=S(.55);x.fillRect(60,540,320,160);for(let i=0;i<5;i++){const cx=80+i*72;x.fillStyle=S(1.15);x.fillRect(cx,540,16,160);x.fillStyle='#090c11';x.beginPath();x.moveTo(cx+16,700);x.lineTo(cx+16,590);x.arc(cx+52,590,36,Math.PI,0);x.lineTo(cx+88,700);x.fill()}
  x.fillStyle=S(1.3);x.fillRect(56,520,328,10);for(let bx=64;bx<380;bx+=12){x.fillStyle=S(1.1);x.fillRect(bx,500,6,20)}x.fillRect(56,496,328,6);
  // ala derecha: ventanas bajas
  for(let i=0;i<4;i++){const wx=724+i*76;x.fillStyle=S(1.25);x.fillRect(wx-4,560,52,110);x.fillStyle='#0b0f15';x.fillRect(wx,568,44,102)}
  // pabellón central
  const cg=x.createLinearGradient(380,0,700,0);cg.addColorStop(0,S(.8));cg.addColorStop(.5,S(1.15));cg.addColorStop(1,S(.75));x.fillStyle=cg;x.fillRect(380,250,320,G-250);
  x.fillStyle=S(1.35);x.fillRect(372,244,336,12);[392,520,560,688].forEach(px=>{x.fillStyle=S(1.25);x.fillRect(px-10,256,20,244)});
  // tres ventanales en arco (el central más alto)
  [[440,0],[540,1],[640,0]].forEach(([cx,big])=>{const ww=big?64:52,top=big?286:306,bot=470;x.fillStyle=S(1.4);x.fillRect(cx-ww/2-8,top,ww+16,bot-top+8);x.beginPath();x.arc(cx,top,ww/2+8,Math.PI,0);x.fill();
    x.fillStyle='#0a0e14';x.fillRect(cx-ww/2,top,ww,bot-top);x.beginPath();x.arc(cx,top,ww/2,Math.PI,0);x.fill();x.strokeStyle=S(.95);x.lineWidth=2;x.beginPath();x.moveTo(cx,top-ww/2);x.lineTo(cx,bot);for(let y=top;y<bot;y+=36){x.moveTo(cx-ww/2,y);x.lineTo(cx+ww/2,y)}x.stroke();
    x.fillStyle=S(1.5);x.beginPath();x.arc(cx,top-ww/2-6,7,0,7);x.fill()});
  // remate ornamental con escultura
  x.fillStyle=S(1.3);x.beginPath();x.moveTo(470,150);x.quadraticCurveTo(540,80,610,150);x.fill();x.fillStyle=S(.9);x.beginPath();x.ellipse(540,128,26,18,0,0,7);x.fill();x.fillStyle=S(1.4);x.fillRect(534,70,12,40);x.beginPath();x.arc(540,66,9,0,7);x.fill();
  // pórtico: 4 columnas, frontón triangular, puerta doble
  x.fillStyle=S(1.35);x.beginPath();x.moveTo(440,530);x.lineTo(540,486);x.lineTo(640,530);x.fill();x.fillStyle=S(.8);x.beginPath();x.moveTo(462,524);x.lineTo(540,494);x.lineTo(618,524);x.fill();x.fillStyle=S(1.4);x.fillRect(436,528,208,12);
  [460,500,580,620].forEach(px=>{const cg2=x.createLinearGradient(px-9,0,px+9,0);cg2.addColorStop(0,S(.9));cg2.addColorStop(.5,S(1.6));cg2.addColorStop(1,S(.85));x.fillStyle=cg2;x.fillRect(px-9,540,18,150);x.fillStyle=S(1.5);x.fillRect(px-13,540,26,8);x.fillRect(px-13,682,26,8)});
  x.fillStyle='#2a1a10';x.fillRect(510,580,60,110);x.strokeStyle='#170e08';x.lineWidth=3;x.strokeRect(514,586,24,100);x.strokeRect(542,586,24,100);x.fillStyle='#c9a04a';x.fillRect(536,632,3,8);x.fillRect(542,632,3,8);
  for(let i=0;i<4;i++){x.fillStyle=S(1.2-i*.08);x.fillRect(440-i*14,G+i*12,200+i*28,12)}
  return c})();
// ramas retorcidas que enmarcan la mansión (pre-renderizadas)
const BRANCHES=(()=>{const [c,x]=OFF(W,900);let rs=5;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647};x.strokeStyle='#020304';x.fillStyle='#020304';x.lineCap='round';
  const br=(px,py,ang,len,w,d)=>{if(d>7||w<.8)return;let cx=px,cy=py;x.lineWidth=w;x.beginPath();x.moveTo(cx,cy);const segs=5;for(let i=0;i<segs;i++){ang+=(rnd()-.5)*.5;cx+=Math.cos(ang)*len/segs;cy+=Math.sin(ang)*len/segs;x.lineTo(cx,cy)}x.stroke();
    const n=d<2?3:2;for(let k=0;k<n;k++)br(cx,cy,ang+(rnd()-.5)*1.4,len*(.55+rnd()*.25),w*.62,d+1);if(d>4)for(let k=0;k<4;k++){x.beginPath();x.ellipse(cx+(rnd()-.5)*30,cy+(rnd()-.5)*30,10+rnd()*14,4+rnd()*6,rnd()*3,0,7);x.fill()}};
  br(-30,40,.25,380,34,0);br(-30,320,-.1,300,26,1);br(W+30,20,Math.PI-.3,360,32,0);br(W+30,260,Math.PI+.15,280,24,1);return c})();
function crows(g,t,n){g.fillStyle='#050608';for(let i=0;i<n;i++){const x=((hash(i)*W*1.4+t*(60+hash(i*3)*80))%(W*1.4))-W*.2,y=200+hash(i*7)*400+Math.sin(t*2+i)*20,f=Math.sin(t*12+i*3)*12;g.beginPath();g.moveTo(x-18,y-f);g.quadraticCurveTo(x-8,y-4,x,y);g.quadraticCurveTo(x+8,y-4,x+18,y-f);g.lineTo(x,y+4);g.fill()}}
function mansionScene(g,t,ks){const s=g.createLinearGradient(0,0,0,1200);s.addColorStop(0,'#04060b');s.addColorStop(1,'#16202c');g.fillStyle=s;g.fillRect(0,0,W,H);
  glowAt(g,820,300,500,[180,200,230],.35);g.fillStyle='#dfe6f0';g.beginPath();g.arc(820,300,58,0,7);g.fill();g.fillStyle='rgba(160,170,190,.25)';g.beginPath();g.arc(806,290,12,0,7);g.arc(836,320,8,0,7);g.fill();
  g.save();g.globalAlpha=.55;for(let i=0;i<5;i++)g.drawImage(SMOKEL,((i*330+t*18)%(W+700))-500,180+i*70,800,140);g.restore();
  // árboles del fondo
  for(let i=0;i<16;i++){const x=-60+i*78+hash(i)*30,hh=500+hash(i*3)*300;g.drawImage(PINE_N,x-hh*.2,1260-hh,hh*.4,hh)}
  const mz=1+ks*.012,my=1240;g.save();g.translate(W/2,my);g.scale(mz,mz);g.translate(-W/2,-my);g.drawImage(MANSION,0,my-700,1080,760);
  // ventanas iluminadas (algunas parpadean)
  [[426,316,52,154],[640,316,52,154],[784,568,44,102],[100,378,44,82]].forEach(([wx,wy,ww,wh],i)=>{const f=i===1?flick(t*.6,.8):.9;g.fillStyle=`rgba(255,200,120,${.55*f})`;g.fillRect(wx-ww/2+(i<2?0:ww/2),my-700+wy,ww,wh);glowAt(g,wx+(i<2?0:ww/2),my-700+wy+wh/2,140,[255,180,90],.25*f)});g.restore();
  // estatua a la derecha, niebla y vegetación
  g.fillStyle='#10151c';g.fillRect(900,1180,60,120);g.beginPath();g.ellipse(930,1100,22,30,0,0,7);g.fill();g.fillRect(912,1120,36,70);g.beginPath();g.moveTo(948,1130);g.lineTo(990,1060);g.lineTo(996,1066);g.lineTo(956,1150);g.fill();
  g.save();for(let i=0;i<4;i++){g.globalAlpha=.2;const off=(t*(12+i*6))%(W*1.4);g.drawImage(FOG,0,0,540,960,-off,1160+i*60,W*1.4,260);g.drawImage(FOG,0,0,540,960,W*1.4-off,1120+i*60,W*1.4,260)}g.restore();
  const fg=g.createLinearGradient(0,1240,0,H);fg.addColorStop(0,'#0b1014');fg.addColorStop(1,'#020304');g.fillStyle=fg;g.fillRect(0,1255,W,H-1255);
  g.fillStyle='#1a1d1e';g.beginPath();g.moveTo(470,1260);g.lineTo(610,1260);g.lineTo(820,H);g.lineTo(260,H);g.fill();
  for(let i=0;i<90;i++){const x=hash(i*3)*W,y=1300+hash(i*7)*600;g.fillStyle=`rgba(${8+hash(i)*10|0},${14+hash(i*2)*12|0},${10},.95)`;g.beginPath();g.ellipse(x,y,30+hash(i*5)*60,14+hash(i)*20,0,0,7);g.fill()}
  // ramas que enmarcan
  g.save();g.translate(0,Math.sin(t*.7)*4);g.drawImage(BRANCHES,0,0);g.restore();
  // helicóptero de S.T.A.R.S. con foco
  const hx=W*.25+Math.sin(t*.25)*80,hy=150,ang=.35+Math.sin(t*.6)*.3;g.save();g.globalCompositeOperation='lighter';const bx=hx+Math.sin(ang)*1400,by=hy+Math.cos(ang)*1400;
  const bg=g.createLinearGradient(hx,hy,bx,by);bg.addColorStop(0,'rgba(230,240,255,.4)');bg.addColorStop(1,'rgba(230,240,255,0)');g.fillStyle=bg;g.beginPath();g.moveTo(hx,hy);g.lineTo(bx-180,by);g.lineTo(bx+180,by);g.fill();
  glowAt(g,bx,Math.min(by,1350),300,[220,230,255],.25);g.restore();g.fillStyle='#030405';g.beginPath();g.ellipse(hx,hy,60,22,0,0,7);g.fill();g.fillRect(hx+40,hy-6,90,10);g.fillRect(hx-8,hy-30,16,10);
  g.fillStyle='rgba(20,20,24,.6)';g.fillRect(hx-140,hy-34,280,4);if(Math.floor(t*2.5)%2){g.fillStyle='#ff3030';g.fillRect(hx+125,hy-8,6,6)}
  crows(g,t,7);if(hash(Math.floor(t*1.5))>.93){g.fillStyle='rgba(200,215,255,.25)';g.fillRect(0,0,W,H)}}

// ---------- comisaría R.P.D. (entrada de RE2: letras "R.P.D." y placa "RACCOON POLICE", columnas, faroles y banderas) ----------
let RPD_C=null;const RPDC=()=>RPD_C||(RPD_C=(()=>{const [c,x]=OFF(1080,1500),st=[104,98,86],S=k=>rgbm(st,k);
  const gr=x.createLinearGradient(0,0,0,1300);gr.addColorStop(0,S(.75));gr.addColorStop(1,S(.55));x.fillStyle=gr;x.fillRect(0,80,1080,1220);
  x.strokeStyle='rgba(30,28,24,.3)';x.lineWidth=2;for(let y=90;y<1300;y+=22){x.beginPath();x.moveTo(0,y);x.lineTo(1080,y);x.stroke()}for(let y=90;y<1300;y+=44)for(let xx=(y/44%2)*45;xx<1080;xx+=90){x.beginPath();x.moveTo(xx,y);x.lineTo(xx,y+22);x.stroke()}
  x.fillStyle=S(1.2);x.fillRect(0,70,1080,26);x.fillRect(0,40,1080,12);for(let bx=8;bx<1080;bx+=22){x.fillStyle=S(1);x.fillRect(bx,52,10,20)}
  // ventanas en arco (2 filas) con barrotes en planta baja
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){const cx=95+i*178,top=180+r*270,ww=86,hh=170;x.fillStyle=S(1.25);x.fillRect(cx-ww/2-10,top-10,ww+20,hh+20);x.beginPath();x.arc(cx,top,ww/2+10,Math.PI,0);x.fill();
    x.fillStyle='#0b0d10';x.fillRect(cx-ww/2,top,ww,hh);x.beginPath();x.arc(cx,top,ww/2,Math.PI,0);x.fill();x.strokeStyle=S(.9);x.lineWidth=3;x.beginPath();x.moveTo(cx,top-ww/2);x.lineTo(cx,top+hh);x.moveTo(cx-ww/2,top+hh*.45);x.lineTo(cx+ww/2,top+hh*.45);x.stroke();x.fillStyle=S(1.35);x.fillRect(cx-ww/2-16,top+hh+8,ww+32,10)}
  x.fillStyle=S(1.25);x.fillRect(0,720,1080,18);
  // pórtico de entrada
  x.fillStyle=S(.42);x.fillRect(300,800,480,420);[300,780].forEach(px=>{const cg=x.createLinearGradient(px-48,0,px+48,0);cg.addColorStop(0,S(.75));cg.addColorStop(.5,S(1.35));cg.addColorStop(1,S(.7));x.fillStyle=cg;x.fillRect(px-48,800,96,420);
    x.strokeStyle='rgba(20,18,16,.35)';x.lineWidth=2;for(let k=-36;k<=36;k+=12){x.beginPath();x.moveTo(px+k,840);x.lineTo(px+k,1200);x.stroke()}x.fillStyle=S(1.4);x.fillRect(px-60,790,120,30);x.fillRect(px-60,1200,120,24)});
  x.fillStyle=S(1.3);x.fillRect(250,750,580,50);x.fillStyle='#d9d5c8';x.font='700 70px Anton';x.textAlign='center';x.fillText('R. P. D.',540,880);x.fillStyle='#22201c';x.fillRect(420,900,240,40);x.strokeStyle='#d9d5c8';x.lineWidth=3;x.strokeRect(424,904,232,32);x.fillStyle='#d9d5c8';x.font='700 24px Bask';x.fillText('RACCOON POLICE',540,929);
  // puerta doble metálica verdosa
  const dg=x.createLinearGradient(0,960,0,1200);dg.addColorStop(0,'#3b4a44');dg.addColorStop(1,'#1d2622');x.fillStyle=dg;x.fillRect(430,960,220,240);x.strokeStyle='#141a17';x.lineWidth=5;x.strokeRect(434,964,104,232);x.strokeRect(542,964,104,232);
  x.fillStyle='#0d1210';x.fillRect(456,990,60,70);x.fillRect(564,990,60,70);x.fillStyle='#9aa39e';x.fillRect(528,1080,6,30);x.fillRect(546,1080,6,30);
  // escalones
  for(let i=0;i<4;i++){x.fillStyle=S(1.1-i*.08);x.fillRect(230-i*30,1224+i*18,620+i*60,18)}
  // ventanas bajas con rejas
  [130,950].forEach(cx=>{x.fillStyle=S(1.2);x.fillRect(cx-60,880,120,200);x.fillStyle='#0b0d10';x.fillRect(cx-48,892,96,176);x.fillStyle='#1c1c1c';for(let k=0;k<6;k++)x.fillRect(cx-44+k*17,892,5,176)});
  // hollín y daños
  const so=x.createRadialGradient(150,200,10,150,200,380);so.addColorStop(0,'rgba(10,8,6,.75)');so.addColorStop(1,'rgba(10,8,6,0)');x.fillStyle=so;x.fillRect(0,0,600,700);
  return c})());
function flag(g,x,y,len,ang,t,us){g.save();g.translate(x,y);g.rotate(ang);g.strokeStyle='#c8c0a8';g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.lineTo(len,0);g.stroke();
  const fw=len*.62,fh=len*.42;for(let i=0;i<24;i++){const u=i/24,x0=len-fw+u*fw,w=Math.sin(u*7-t*5)*fh*.06*u;if(us){for(let k=0;k<13;k++){g.fillStyle=k%2?'#e8e4dc':'#a8141c';g.fillRect(x0,k*fh/13+w+4,fw/24+1,fh/13+1)}if(u<.4){g.fillStyle='#1d2f6a';g.fillRect(x0,w+4,fw/24+1,fh*.54)}}else{g.fillStyle=i%6<3?'#1d3d8a':'#24479c';g.fillRect(x0,w+4,fw/24+1,fh)}}g.restore()}
function rpdScene(g,t,ks){const s=g.createLinearGradient(0,0,0,500);s.addColorStop(0,'#120a08');s.addColorStop(1,'#3a1a10');g.fillStyle=s;g.fillRect(0,0,W,H);glowAt(g,200,250,700,[255,110,40],.45);
  const z=1+ks*.018;g.save();g.translate(W/2,900);g.scale(z,z);g.translate(-W/2,-900);
  g.drawImage(RPDC(),0,170,1080,1500);
  // helicóptero estrellado en el tejado, ardiendo (RE2)
  g.fillStyle='#0d0b0a';g.save();g.translate(240,205);g.rotate(-.28);g.beginPath();g.ellipse(0,0,120,40,0,0,7);g.fill();g.fillRect(90,-10,160,16);g.fillRect(-20,-60,10,30);g.fillRect(-150,-64,300,6);g.restore();
  fire(g,200,240,170,t,1);fire(g,320,220,110,t,2);smoke(g,240,120,240,t,3,.55);
  // faroles encendidos y banderas
  [[230,1030],[850,1030]].forEach(([lx,ly],i)=>{g.fillStyle='#141210';g.fillRect(lx-6,ly,12,360);g.fillStyle='#1d1a16';g.fillRect(lx-26,ly-70,52,74);const f=flick(t+i*3,.25);g.fillStyle=`rgba(255,220,150,${.9*f})`;g.fillRect(lx-18,ly-60,36,54);glowAt(g,lx,ly-34,260,[255,190,110],.5*f)});
  flag(g,250,950,260,-2.45,t,false);flag(g,830,950,260,-.7,t,true);g.restore();
  // luces de policía sobre la fachada
  const ph=Math.floor(t*6)%2;g.save();g.globalCompositeOperation='lighter';g.fillStyle=ph?'rgba(255,30,40,.12)':'rgba(40,80,255,.12)';g.fillRect(0,0,W,H);g.restore();
  // valla de hierro y verja
  g.fillStyle='#0a0908';g.fillRect(0,1520,W,16);g.fillRect(0,1700,W,14);for(let x=10;x<W;x+=36){g.fillRect(x,1440,10,300);g.beginPath();g.moveTo(x-6,1444);g.lineTo(x+5,1418);g.lineTo(x+16,1444);g.fill()}
  // zombis empujando la verja (de espaldas) y uno girándose
  const zs=[[150,1840,560,0],[330,1880,600,2],[520,1860,580,3],[720,1890,620,4],[900,1850,570,1],[440,1760,430,5],[640,1770,440,0]];
  zs.sort((a,b)=>a[1]-b[1]).forEach(([x,y,h,v],i)=>zombie(g,x+Math.sin(t*1.6+i)*10,y,h,{v,ph:t*3+i*1.7,seed:i+3,back:i!==4,light:.75,rim:ph?[255,60,60]:[80,120,255],rimSide:i%2?1:-1,reach:1.1}));
  // coche patrulla del R.P.D. en primer plano
  const cx=-40,cy=1700;g.fillStyle='#e8e8e4';rr(g,cx,cy,520,170,30);g.fill();g.fillStyle='#121212';g.fillRect(cx+250,cy,270,170);g.fillStyle='#0e1418';rr(g,cx+60,cy-90,300,100,20);g.fill();g.fillStyle='#111';g.font='700 52px Anton';g.fillText('R.P.D.',cx+90,cy+110);
  g.fillStyle=ph?'#ff2030':'#401010';g.fillRect(cx+110,cy-118,90,26);g.fillStyle=ph?'#102060':'#3050ff';g.fillRect(cx+210,cy-118,90,26);glowAt(g,cx+(ph?155:255),cy-105,420,ph?[255,40,40]:[60,100,255],.6);
  sparks(g,t,30,0,600,W,1000)}

// ---------- calles del centro de Raccoon City en 3D ----------
const PPM=30,SIGNS={2:['KENDO','#ff2a2a','gun'],5:['HOTEL','#3fe0ff','vert'],8:["JACK'S BAR",'#4dff7a','bar'],14:['CINEMA','#ffcc33','cine'],17:['DRUGS','#ff4fd8','drug'],20:['DINER','#ff6a3a','diner']};
const BLDS=(()=>{const a=[];[-1,1].forEach(sd=>{let s=-8,i=0;while(s<118){if(s>46&&s<58){s=58;continue}const w=8+hash(sd*31+i*7)*8,hb=12+hash(sd*17+i*3)*24;a.push({sd,s0:s,s1:Math.min(s+w,s>46?999:46.5),h:hb,id:a.length});s+=w+.2;i++}});return a})();
const FAC={};
function facade(b){if(FAC[b.id])return FAC[b.id];const dw=Math.round((b.s1-b.s0)*PPM),dh=Math.round(b.h*PPM);const [c,x]=OFF(dw,dh),[e,y]=OFF(dw,dh);
  const pals=[[120,62,46],[98,74,60],[134,114,92],[86,88,94],[112,50,42],[150,132,106],[70,64,60]],pal=pals[Math.floor(hash(b.id*3.7)*pals.length)];
  x.fillStyle=rgbm(pal,1);x.fillRect(0,0,dw,dh);for(let yy=0;yy<dh;yy+=7)for(let xx=-(yy/7%2)*7;xx<dw;xx+=14){const v=.82+hash(xx*.37+yy*1.3+b.id)*.3;x.fillStyle=rgbm(pal,v);x.fillRect(xx+1,yy+1,12,5)}
  x.fillStyle='rgba(0,0,0,.18)';for(let yy=6;yy<dh;yy+=7)x.fillRect(0,yy,dw,1);
  const gf=4.6*PPM,fl=3.4*PPM,ww=1.25*PPM,wh=1.9*PPM,sp=2.6*PPM,nx=Math.max(1,Math.floor((dw-PPM)/sp)),ox=(dw-nx*sp)/2+sp/2;const fire_esc=hash(b.id*5.1)>.5;
  for(let f=0;;f++){const yb=dh-gf-f*fl-fl*.8;if(yb<fl*.4)break;for(let i=0;i<nx;i++){const cx=ox+i*sp,wx=cx-ww/2,wy=yb-wh+fl*.35;const r=hash(b.id*13+f*7+i);
      x.fillStyle=rgbm(pal,1.35);x.fillRect(wx-5,wy-8,ww+10,8);x.fillRect(wx-6,wy+wh,ww+12,6);
      const gl=x.createLinearGradient(wx,wy,wx+ww,wy+wh);gl.addColorStop(0,'#1a2330');gl.addColorStop(.5,'#0b0f15');gl.addColorStop(1,'#141b24');x.fillStyle=gl;x.fillRect(wx,wy,ww,wh);
      x.strokeStyle=rgbm(pal,.7);x.lineWidth=2;x.beginPath();x.moveTo(wx,wy+wh*.5);x.lineTo(wx+ww,wy+wh*.5);x.moveTo(wx+ww/2,wy);x.lineTo(wx+ww/2,wy+wh);x.stroke();
      if(r<.3){y.fillStyle=r<.06?'rgba(140,180,255,.85)':`rgba(255,${190+hash(r*99)*40|0},${110+hash(r*77)*40|0},.9)`;y.fillRect(wx,wy,ww,wh);y.fillStyle='rgba(0,0,0,.45)';y.fillRect(wx+ww*.55,wy+wh*.2,ww*.25,wh*.8);y.strokeStyle='rgba(0,0,0,.5)';y.lineWidth=2;y.beginPath();y.moveTo(wx,wy+wh*.5);y.lineTo(wx+ww,wy+wh*.5);y.moveTo(wx+ww/2,wy);y.lineTo(wx+ww/2,wy+wh);y.stroke()}
      else if(r<.4){x.fillStyle='#5a4028';for(let k=0;k<3;k++){x.save();x.translate(wx+ww/2,wy+wh*(.25+k*.25));x.rotate((hash(k+f)-.5)*.4);x.fillRect(-ww*.6,-5,ww*1.2,10);x.restore()}}
      else if(r<.5){x.fillStyle='#030405';x.beginPath();x.moveTo(wx,wy);x.lineTo(wx+ww*.6,wy+wh*.3);x.lineTo(wx+ww*.3,wy+wh*.6);x.lineTo(wx+ww,wy+wh);x.lineTo(wx,wy+wh);x.fill();const so=x.createLinearGradient(0,wy-wh,0,wy);so.addColorStop(0,'rgba(10,8,6,0)');so.addColorStop(1,'rgba(10,8,6,.7)');x.fillStyle=so;x.fillRect(wx-10,wy-wh*1.2,ww+20,wh*1.2)}}
    if(fire_esc&&nx>=2){const px0=ox-ww*.8,px1=ox+sp+ww*.8,py=yb+fl*.38;x.fillStyle='#16120f';x.fillRect(px0,py,px1-px0,5);x.strokeStyle='#16120f';x.lineWidth=2;x.beginPath();for(let k=px0;k<=px1;k+=8){x.moveTo(k,py);x.lineTo(k,py-24)}x.moveTo(px0,py-24);x.lineTo(px1,py-24);x.moveTo(px0+10,py);x.lineTo(px1-20,py-fl+5);x.stroke()}}
  // cornisa
  x.fillStyle=rgbm(pal,1.45);x.fillRect(0,0,dw,14);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,14,dw,6);for(let k=4;k<dw;k+=12){x.fillStyle=rgbm(pal,1.2);x.fillRect(k,14,6,6)}
  // planta baja: escaparate, toldo y rótulo
  const y0=dh-gf;x.fillStyle='#141210';x.fillRect(0,y0,dw,gf);x.fillStyle=rgbm(pal,1.3);x.fillRect(0,y0,dw,16);
  const sg=SIGNS[b.id];const lit=hash(b.id*9.1)>.45;for(let k=0;k<Math.max(1,Math.floor(dw/(4*PPM)));k++){const sx=12+k*4*PPM,sw=3.2*PPM;const gl=x.createLinearGradient(sx,y0+60,sx+sw,dh);gl.addColorStop(0,'#26303a');gl.addColorStop(1,'#0b0e12');x.fillStyle=gl;x.fillRect(sx,y0+60,sw,gf-80);x.strokeStyle='#2a2622';x.lineWidth=4;x.strokeRect(sx,y0+60,sw,gf-80);
    if(lit){y.fillStyle='rgba(255,226,170,.55)';y.fillRect(sx+4,y0+64,sw-8,gf-88);y.fillStyle='rgba(0,0,0,.4)';for(let q=0;q<4;q++)y.fillRect(sx+10+q*sw/4,dh-70-hash(q+k)*60,sw/6,70)}}
  const aw=hash(b.id*2.3);if(aw>.35){const ac=[[150,30,30],[30,80,60],[40,50,110],[160,120,40]][Math.floor(aw*4)%4];for(let k=0;k<dw;k+=20){x.fillStyle=rgbm(ac,(k/20)%2?1:.75);x.beginPath();x.moveTo(k,y0+20);x.lineTo(k+20,y0+20);x.lineTo(k+24,y0+58);x.lineTo(k+4,y0+58);x.fill()}}
  if(sg){const [txt,col,kind]=sg;x.fillStyle='#0c0b0a';const bw=Math.min(dw-20,txt.length*36+50);if(kind==='vert'){x.fillRect(dw-90,y0-fl*2.2,60,fl*2.1);y.save();y.shadowColor=col;y.shadowBlur=22;y.fillStyle=col;y.font='700 44px Inter';y.textAlign='center';txt.split('').forEach((ch,i)=>y.fillText(ch,dw-60,y0-fl*2.2+56+i*fl*.4));y.restore()}
    else{x.fillRect(dw/2-bw/2,y0-56,bw,62);y.save();y.shadowColor=col;y.shadowBlur=24;y.fillStyle=col;y.font=kind==='cine'?'700 50px Anton':'700 44px Inter';y.textAlign='center';y.fillText(txt,dw/2,y0-10);y.strokeStyle=col;y.lineWidth=3;y.strokeRect(dw/2-bw/2+6,y0-50,bw-12,50);
      if(kind==='cine'){for(let k=0;k<bw;k+=16){y.fillStyle='#ffe9a0';y.beginPath();y.arc(dw/2-bw/2+k,y0+8,4,0,7);y.fill()}}y.restore()}}
  const so=x.createLinearGradient(0,dh,0,dh-gf*1.5);so.addColorStop(0,'rgba(0,0,0,.45)');so.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=so;x.fillRect(0,dh-gf*1.5,dw,gf*1.5);
  return FAC[b.id]={base:c,emis:e,dw,dh}}
function car(Q,S,u,s,col,o={}){const L=4.6,hw=.9,bc=o.burnt?[34,30,28]:col,gl=o.burnt?[18,16,15]:[24,30,38];
  const prof=[[0,.32],[0,.82],[.15,.92],[1.25,.98],[1.95,1.42],[3.15,1.45],[3.75,1.0],[4.5,.94],[4.6,.82],[4.6,.32]];
  const P=(uu,[ds,y])=>wp(S,u+uu,y,s+ds);
  [-1,1].forEach(sd=>{Q.push({p:prof.map(pt=>P(sd*hw,pt)),c:bc,bias:-.1});
    Q.push({p:[P(sd*(hw+.005),[1.35,1.0]),P(sd*(hw+.005),[1.97,1.36]),P(sd*(hw+.005),[3.12,1.39]),P(sd*(hw+.005),[3.62,1.02])],c:gl,bias:-.12});
    if(o.police){Q.push({p:[P(sd*(hw+.006),[1.3,.4]),P(sd*(hw+.006),[1.3,.86]),P(sd*(hw+.006),[3.5,.86]),P(sd*(hw+.006),[3.5,.4])],c:[16,16,18],bias:-.13,f:(g,K,it)=>texQuad(g,K,faceW(S,u+sd*(hw+.007),s+1.4,s+3.4,.45,.85),160,40,x=>{x.fillStyle='#eaeae6';x.font='700 30px Anton';x.textAlign='center';x.fillText('POLICE',80,34)})})}});
  for(let i=0;i<prof.length-1;i++){const a2=prof[i],b2=prof[i+1];const glass=(i===3||i===5);Q.push({p:[P(-hw,a2),P(hw,a2),P(hw,b2),P(-hw,b2)],c:glass?gl:bc.map(v=>v*1.1),bias:-.11})}
  [[.85],[3.75]].forEach(([ds])=>[-1,1].forEach(sd=>{const c=P(sd*(hw+.01),[ds,.33]);Q.push({p:[c,c,c],c:[0,0,0],a:0,bias:-.14,f:(g,K,it)=>{const sc=K.F/it.d;g.fillStyle='#0b0b0b';g.beginPath();g.ellipse(it.cx,it.cy,sc*.14,sc*.33,0,0,7);g.fill();g.fillStyle='#3a3a3a';g.beginPath();g.ellipse(it.cx,it.cy,sc*.07,sc*.15,0,0,7);g.fill()}})}));
  if(o.police){const ph=o.ph;Q.push({p:[P(-.55,[2.5,1.46]),P(-.02,[2.5,1.46]),P(-.02,[2.5,1.6]),P(-.55,[2.5,1.6])],c:ph?[255,40,40]:[90,10,10],e:ph?1:.5,bias:-.15});Q.push({p:[P(.02,[2.5,1.46]),P(.55,[2.5,1.46]),P(.55,[2.5,1.6]),P(.02,[2.5,1.6])],c:ph?[40,60,120]:[60,110,255],e:ph?.5:1,bias:-.15});
    const lb=P(0,[2.5,1.55]);Q.push({p:[lb,lb,lb],c:[0,0,0],a:0,bias:-.16,f:(g,K,it)=>glowAt(g,it.cx,it.cy,K.F*1.6/it.d,ph?[255,40,40]:[60,100,255],.55)})}
  if(!o.burnt)[-.62,.62].forEach(du=>{const q=P(du,[L+.02,.72]);Q.push({p:[q,q,q],c:[0,0,0],a:0,bias:-.2,f:(g,K,it)=>glowAt(g,it.cx,it.cy,K.F*.3/it.d,[255,40,30],.55)})})}
function street(g,t,cam,o={}){const S=sec(0,0,0,130),Q=[],env={lights:[],amb:.05,fall:.03,fogD:.028,fogC:[40,22,16],tint:[1.08,.95,.85]};
  // cielo con resplandor de incendios y la ciudad al fondo
  const sg=g.createLinearGradient(0,0,0,H*.6);sg.addColorStop(0,'#0a0608');sg.addColorStop(1,'#4a1e10');g.fillStyle=sg;g.fillRect(0,0,W,H);
  const K=cam3(cam);const hz=K.P(0,0,400);const hy=hz?hz[1]:H/2;g.save();g.globalAlpha=.9;g.drawImage(SKY_N,300,0,1000,760,W/2-560,hy-560,1120,600);g.restore();glowAt(g,W/2,hy-80,800,[255,120,50],.35);
  for(let i=0;i<5;i++)smoke(g,100+i*230,hy-200-hash(i)*200,260,t,i+20,.5);
  const ROAD=[34,33,36],SIDE=[74,70,66];
  for(let s=-4;s<128;s+=(s<30?2:6)){const s2=s+(s<30?2:6);for(let u=-6;u<6;u+=3)Q.push({p:hq(S,u,u+3,0,s,s2),c:ROAD,S,s0:s,s1:s2,u0:u,u1:u+3,f:roadF});[-1,1].forEach(sd=>{Q.push({p:hq(S,sd<0?-9:6,sd<0?-6:9,.16,s,s2),c:SIDE});Q.push({p:wq(S,sd*6,0,.16,s,s2),c:[90,86,80]})})}
  BLDS.forEach(b=>{const u=b.sd*9,P=faceW(S,u,b.s0,b.s1,0,b.h);Q.push({p:wq(S,u,0,b.h,b.s0,b.s1),c:[60,50,46],bias:0,f:(g,K,it)=>{const F=facade(b);texQuad(g,K,P,F.dw,F.dh,x=>x.drawImage(F.base,0,0));g.save();g.globalCompositeOperation='lighter';texQuad(g,K,P,F.dw,F.dh,x=>x.drawImage(F.emis,0,0),{L:1,fk:it.fk*.6,fc:[0,0,0]});g.restore()}})});
  // farolas de sodio
  for(let s=4;s<120;s+=14)[-1,1].forEach(sd=>{const u=sd*6.6,on=hash(s+sd)>.3?flick(t+s,.35):0,lp=wp(S,u-sd*1.2,5.6,s);lineItem(Q,[wp(S,u,0,s),wp(S,u,5.8,s),wp(S,u-sd*1.2,5.8,s)],[22,22,24],.12);
    if(on>0){env.lights.push({x:lp[0],y:lp[1],z:lp[2],i:1.1,on});Q.push({p:[lp,lp,lp],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>{glowAt(g,it.cx,it.cy,K.F*2.2/it.d,[255,170,90],.45*on*(1-it.fk*.5));g.fillStyle='#fff0c8';g.fillRect(it.cx-K.F*.25/it.d,it.cy,K.F*.5/it.d,Math.max(2,K.F*.06/it.d))}})}});
  // semáforo en la intersección
  [-1,1].forEach(sd=>{lineItem(Q,[wp(S,sd*6.4,0,46),wp(S,sd*6.4,4.8,46),wp(S,sd*3,4.8,46)],[24,24,26],.1);const lp=wp(S,sd*3,4.5,46);Q.push({p:[lp,lp,lp],c:[0,0,0],a:0,bias:.05,f:(g,K,it)=>{const sc=K.F/it.d;g.fillStyle='#141414';g.fillRect(it.cx-sc*.18,it.cy-sc*.5,sc*.36,sc*1);g.fillStyle=Math.floor(t)%2?'#ff2a1a':'#4a0a06';g.beginPath();g.arc(it.cx,it.cy-sc*.3,sc*.1,0,7);g.fill();glowAt(g,it.cx,it.cy-sc*.3,sc*.8,[255,40,30],.4)}})});
  // vehículos
  const ph=Math.floor(t*6)%2;car(Q,S,-3.2,12,[220,220,216],{police:1,ph});{const p=wp(S,-3.2,1.8,14.2);env.lights.push({x:p[0],y:p[1],z:p[2],i:1.4,on:1,col:ph})}
  car(Q,S,3.4,20,[80,30,30],{burnt:1});car(Q,S,-4,30,[40,60,90]);car(Q,S,2.6,36,[150,150,140]);car(Q,S,-2.2,64,[30,30,32],{burnt:1});car(Q,S,3.2,72,[220,220,216],{police:1,ph:!ph});
  // vallas de obra
  [[1.5,26],[-.8,40]].forEach(([u,s])=>Q.push({p:[wp(S,u,.6,s),wp(S,u,.6,s),wp(S,u,.6,s)],c:[0,0,0],a:0,bias:-.05,f:(g,K,it)=>{const sc=K.F/it.d;for(let k=0;k<7;k++){g.fillStyle=k%2?'#e86a10':'#eeeeea';g.save();g.translate(it.cx-sc*.9+k*sc*.26,it.cy);g.transform(1,0,-.4,1,0,0);g.fillRect(0,-sc*.12,sc*.26,sc*.24);g.restore()}g.fillStyle='#222';g.fillRect(it.cx-sc*.9,it.cy+sc*.12,sc*.06,sc*.5);g.fillRect(it.cx+sc*.85,it.cy+sc*.12,sc*.06,sc*.5)}}));
  // incendios
  const FIRES=o.fires||[[3.4,22,1.4],[-8.6,34,2.2],[8.6,52,2.6],[-2.2,66,1.6],[8.6,16,1.6]];FIRES.forEach(([u,s,sz],i)=>{const p=wp(S,u,0,s),f=.8+.2*Math.sin(t*9+i)*Math.sin(t*5.3+i);env.lights.push({x:p[0],y:1.5,z:p[2],i:2.2*sz*f,on:1});
    Q.push({p:[p,p,p],c:[0,0,0],a:0,bias:-.3,f:(g,K,it)=>{const sc=K.F/it.d;fire(g,it.cx,it.cy,sc*sz,t,i+3,1-it.fk*.4);smoke(g,it.cx,it.cy-sc*sz,sc*sz*2.2,t,i,.4)}})});
  // zombis
  (o.zombies||[]).forEach((z,i)=>{const p=wp(S,z.u,0,z.s);Q.push({p:[p,p,p],c:[0,0,0],a:0,bias:-.4,f:(g,K,it)=>{const sc=K.F/it.d;zombie(g,it.cx,it.cy,sc*(z.h||1.74),{v:z.v,ph:t*(2.6+hash(i)*.8)+i*1.3,seed:i+2,light:clamp(it.L*1.6+.25,.3,1),rim:[255,130,60],rimSide:z.u<0?1:-1,fog:it.fk*.8,fogC:[40,22,16]})}})});
  if(o.extra)o.extra(Q,S,env);
  drawWorld(g,K,Q,env);
  // reflejos de neón en el asfalto mojado
  g.save();g.globalCompositeOperation='lighter';BLDS.forEach(b=>{const sgn=SIGNS[b.id];if(!sgn)return;const sm2=(b.s0+b.s1)/2,top=K.P(...wp(S,b.sd*5.6,0,sm2)),far=K.P(...wp(S,b.sd*2.5,0,sm2+3));if(!top||!far)return;const len=Math.min(900,K.F*6/top[2]);
    const gr=g.createLinearGradient(top[0],top[1],top[0],top[1]+len);gr.addColorStop(0,sgn[1]+'66');gr.addColorStop(1,sgn[1]+'00');g.fillStyle=gr;g.fillRect(top[0]-K.F*.6/top[2],top[1],K.F*1.2/top[2],len)});g.restore();
  // luces de la patrulla sobre la escena
  g.save();g.globalCompositeOperation='lighter';g.fillStyle=ph?'rgba(255,30,40,.06)':'rgba(40,80,255,.06)';g.fillRect(0,0,W,H);g.restore();
  ash(g,t,90,'rgba(255,190,140,.45)');sparks(g,t,50,0,H*.35,W,H*.6);return K}
function roadF(g,K,it,q){if(it.d>40)return;g.fillStyle=`rgba(210,180,40,${.75*(1-it.fk)})`;const lw=.1;[-0.15,0.15].forEach(u0=>{if(u0<q.u0||u0>q.u1)return;const p=[K.P(...wp(q.S,u0-lw/2,0.01,q.s0)),K.P(...wp(q.S,u0+lw/2,0.01,q.s0)),K.P(...wp(q.S,u0+lw/2,0.01,q.s1)),K.P(...wp(q.S,u0-lw/2,0.01,q.s1))];if(p.some(x=>!x))return;g.beginPath();p.forEach((x,i)=>i?g.lineTo(x[0],x[1]):g.moveTo(x[0],x[1]));g.fill()});
  g.fillStyle=`rgba(225,225,215,${.6*(1-it.fk)})`;[-3,3].forEach(u0=>{if(u0<q.u0-.01||u0>q.u1+.01)return;for(let s=Math.ceil(q.s0/6)*6;s<q.s1;s+=6){const p=[K.P(...wp(q.S,u0-.06,.01,s)),K.P(...wp(q.S,u0+.06,.01,s)),K.P(...wp(q.S,u0+.06,.01,s+3)),K.P(...wp(q.S,u0-.06,.01,s+3))];if(p.some(x=>!x))continue;g.beginPath();p.forEach((x,i)=>i?g.lineTo(x[0],x[1]):g.moveTo(x[0],x[1]));g.fill()}});
  if(q.s0<=44&&q.s1>=44){for(let u=q.u0;u<q.u1;u+=.9){const p=[K.P(...wp(q.S,u,.01,42.5)),K.P(...wp(q.S,u+.5,.01,42.5)),K.P(...wp(q.S,u+.5,.01,45.5)),K.P(...wp(q.S,u,.01,45.5))];if(p.some(x=>!x))continue;g.fillStyle=`rgba(220,220,210,${.55*(1-it.fk)})`;g.beginPath();p.forEach((x,i)=>i?g.lineTo(x[0],x[1]):g.moveTo(x[0],x[1]));g.fill()}}
  if(it.d<14)for(let k=0;k<3;k++){const u=lerp(q.u0,q.u1,hash(q.s0*3+k+q.u0)),s=lerp(q.s0,q.s1,hash(q.s0*7+k)),p=K.P(...wp(q.S,u,.01,s));if(!p)continue;g.fillStyle='rgba(70,60,70,.18)';g.beginPath();g.ellipse(p[0],p[1],K.F*.6/p[2],K.F*.1/p[2],0,0,7);g.fill()}}
const STREET_Z=[{u:-1.1,s:13,v:0},{u:1.5,s:15.5,v:2},{u:.2,s:18,v:3},{u:-2.6,s:19.5,v:5},{u:2.8,s:22,v:4},{u:-.6,s:25,v:1},{u:1.2,s:28,v:2},{u:3.6,s:31,v:0},{u:-3,s:34,v:3},{u:.6,s:38,v:5},{u:-1.8,s:44,v:2},{u:2.4,s:50,v:0},{u:-.4,s:56,v:4},{u:1.9,s:62,v:1}];
function streetsScene(g,t,ks){const zs=STREET_Z.map((z,i)=>({...z,s:z.s-ks*(.5+hash(i)*.3)}));street(g,t,{x:Math.sin(t*.4)*.2,y:1.65+Math.abs(Math.sin(t*3.2))*.03,z:2+ks*.6,yaw:Math.sin(t*.3)*.05,pitch:.07,F:900},{zombies:zs})}
function nemesisScene(g,t,ks){const z0=16,nz=z0+7.5-ks*.85,cam={x:.6+Math.sin(t*.3)*.1,y:.85,z:z0,yaw:-.04,pitch:.17,F:880};
  const K=street(g,t,cam,{zombies:[{u:-3.5,s:z0+22,v:1},{u:3,s:z0+26,v:3}],fires:[[3.4,22,1.4],[-8.6,34,2.2],[8.6,52,2.6],[-2.2,66,1.6],[2.5,z0+13,2.2],[-3.6,z0+15,1.8]],
    extra:(Q,S,env)=>{const p=wp(S,-.3,0,nz);Q.push({p:[p,p,p],c:[0,0,0],a:0,bias:-.5,f:(g,K,it)=>{const sc=K.F/it.d;nemesisLit(g,it.cx,it.cy,sc*2.35,t)}})}});
  const step=Math.abs(Math.sin(t*3.2));if(step>.96){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,0,W,H)}}
// ---------- escena del misil / apertura / final ----------
function openScene(g,t,ks,span){cityAtDawn(g,t);missileFX(g,t,clamp((ks-.8)/(span-1.4)),0);heliFrame(g,t);const e=ks-(span-.55);if(e>0){g.fillStyle=`rgba(255,252,240,${clamp(e/.3)})`;g.fillRect(0,0,W,H)}}
function missileScene(g,t,ks){const imp=2.4;const sh=ks>imp?Math.max(0,1-(ks-imp)/1.6)*28:0;g.save();g.translate((hash(Math.floor(t*30))-.5)*sh,(hash(Math.floor(t*30)+5)-.5)*sh);
  cityAtDawn(g,t);if(ks<imp)missileFX(g,t,ks/imp,0);else blast(g,t,ks-imp);heliFrame(g,t);g.restore()}
const SC={open:(g,t,ks,L,k,span)=>openScene(g,t,ks,span),sign:(g,t,ks)=>signScene(g,t,ks,false),umbrella:umbrellaScene,lab:(g,t,ks)=>ks<2.9?labCorr(g,t,ks):vialShot(g,t,ks-2.9),
  mansion:mansionScene,streets:streetsScene,rpd:rpdScene,nemesis:nemesisScene,missile:missileScene,end:(g,t,ks)=>signScene(g,t,ks+4,true)};
window.NOZOOM=['umbrella','open','missile'];
window.EXTRA_CUES=[[T0('open'),'zone',{kind:'heli',end:T0('sign')}],[T0('sign'),'zone',{kind:'rain',end:T0('umbrella')}],[T0('umbrella'),'zone',{kind:'logo',end:T0('lab')}],[T0('lab'),'zone',{kind:'lab',end:T0('mansion')}],
  [T0('mansion'),'zone',{kind:'forest',end:T0('streets')}],[T0('streets'),'zone',{kind:'city',end:T0('missile')}],[T0('missile'),'zone',{kind:'heli',end:T0('end')}],[T0('end'),'zone',{kind:'dawn',end:TL.dur}],
  [T0('open')+.8,'missile',{end:TE('open')-.55}],[TE('open')-.55,'boom',{small:1}],[T0('sign')+1.4,'thunder'],[T0('umbrella')+.1,'logo'],[T0('lab')+2.9,'vial'],[T0('mansion')+.6,'heli',{end:TE('mansion')}],[T0('mansion')+3,'crow'],
  [T0('streets')+.4,'groan'],[T0('streets')+2.2,'groan'],[T0('rpd')+.2,'siren',{end:TE('rpd')}],[T0('rpd')+1.5,'groan'],[T0('rpd')+2.8,'groan'],[T0('nemesis')+.3,'stomp',{end:TE('nemesis'),rate:1.02}],[T0('nemesis')+2.6,'groan'],
  [T0('missile')+.2,'missile',{end:T0('missile')+2.4}],[T0('missile')+2.4,'boom'],[T0('end')+.5,'wind',{end:TL.dur}]];
window.GLITCH=(t,L,k)=>{if(L.scene==='lab'&&Math.abs(t-T0('lab')-2.9)<.12)return .5;if(L.scene==='missile'){const e=t-T0('missile')-2.4;if(e>0&&e<.5)return .6}return 0};
