// ================== INSERTOS ==================
// real1..real4: grabados de 1518 (RECREACIÓN, color apagado). bar (ficción, sin rótulo): la foto del bar con la tele.
const PRG={sat:.5,sep:.3,soft:.85,con:1.1,noise:.1,vig:.62},PHG={sat:.9,sep:.06,soft:.8,con:1.06,noise:.1,vig:.6};
const WK='rgb(34,27,22)',WP='rgb(233,222,198)',PEN24='rgba(22,28,84,.9)',SR24=2,PW24=900,PH24=1300;
function rr24(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wPath(x,pts,close){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(close)x.closePath()}
function wLimb(x,pts,w,lw){x.lineCap='round';x.lineJoin='round';wPath(x,pts);x.strokeStyle=WK;x.lineWidth=w+2*lw;x.stroke();x.strokeStyle=WP;x.lineWidth=w;x.stroke()}
function wShade(x,pathFn,r,ang,gap,lw){x.save();pathFn();x.clip();x.beginPath();x.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);x.clip();x.strokeStyle=WK;x.lineWidth=lw;
  const cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2,R=Math.hypot(r[2]-r[0],r[3]-r[1])/2+2;x.translate(cx,cy);x.rotate(ang);x.beginPath();for(let y=-R;y<=R;y+=gap){x.moveTo(-R,y);x.lineTo(R,y)}x.stroke();x.restore()}
function ik24(S,T,l1,l2,bend){const dx=T[0]-S[0],dy=T[1]-S[1],d=Math.min(Math.hypot(dx,dy),l1+l2-.01),th=Math.atan2(dy,dx),a=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*bend;return [S[0]+Math.cos(th+a)*l1,S[1]+Math.sin(th+a)*l1]}
// figura de grabado. X,Y = pies; h = altura. Ángulos desde «abajo», positivo hacia delante (+x).
function wFig(x,X,Y,h,o={}){const u=h/10,lw=Math.max(1,u*.22);x.save();x.translate(X,Y);if(o.rot)x.rotate(o.rot);if(o.flip)x.scale(-1,1);if(o.lean)x.rotate(o.lean);x.lineJoin='round';x.lineCap='round';
  const A=o.arms||[[-.25,-.1],[.3,.15]],L=o.legs||[[-.08,0],[.1,0]],shB=[-.9*u,-8.05*u],shF=[.9*u,-8.05*u],hc=[.08*u,-9.2*u];
  const limb=(s,a,l1,l2)=>{const e=[s[0]+Math.sin(a[0])*l1,s[1]+Math.cos(a[0])*l1];return [s,e,[e[0]+Math.sin(a[1])*l2,e[1]+Math.cos(a[1])*l2]]};
  const arm=(s,i)=>{const T=o.hands&&o.hands[i];if(T){const e=ik24(s,[T[0]*u,T[1]*u],1.85*u,1.75*u,i?-1:1);return [s,e,[T[0]*u,T[1]*u]]}return limb(s,A[i],1.85*u,1.75*u)};
  const hand=p=>{x.fillStyle=WP;x.strokeStyle=WK;x.lineWidth=lw;x.beginPath();x.arc(p[0],p[1],.33*u,0,7);x.fill();x.stroke()};
  // piernas
  L.forEach((a,i)=>{const p=limb([(i?.35:-.35)*u,-4.6*u],a,2.25*u,2.25*u);wLimb(x,p,.68*u,lw);x.fillStyle=WK;x.beginPath();x.ellipse(p[2][0]+.3*u,p[2][1]-.1*u,.62*u,.26*u,0,0,7);x.fill()});
  const aB=arm(shB,0),aF=arm(shF,1);
  if(o.inst==='bag'){x.lineWidth=lw;x.strokeStyle=WK;x.beginPath();x.moveTo(-.2*u,-7.4*u);x.lineTo(-1.6*u,-11.4*u);x.stroke();x.beginPath();x.moveTo(-.5*u,-7.3*u);x.lineTo(-2.2*u,-10.6*u);x.stroke();x.fillStyle=WK;[[-1.6,-11.4],[-2.2,-10.6]].forEach(([a,b])=>{x.beginPath();x.arc(a*u,b*u,.22*u,0,7);x.fill()})}
  wLimb(x,aB,.56*u,lw);hand(aB[2]);
  // cuerpo
  x.lineWidth=lw;x.strokeStyle=WK;x.fillStyle=WP;let body;const sw=(o.swirl||0)*u;
  if(o.fem||o.robe){const hem=o.robe?-.05*u:-.55*u,hw=o.robe?1.75*u:2.3*u;
    body=()=>{x.beginPath();x.moveTo(-1.0*u,-8.15*u);x.lineTo(1.0*u,-8.15*u);x.lineTo(.78*u,-5.8*u);x.quadraticCurveTo(1.5*u+sw*.5,-3.2*u,hw+sw,hem);
      const n=7;for(let j=1;j<=n;j++){const px=lerp(hw+sw,-hw+sw,j/n),pp=lerp(hw+sw,-hw+sw,(j-.5)/n);x.quadraticCurveTo(pp,hem+(j%2?.5:-.15)*u,px,hem)}
      x.quadraticCurveTo(-1.5*u+sw*.5,-3.2*u,-.78*u,-5.8*u);x.closePath()};
    body();x.fill();x.stroke();
    if(o.robe){wShade(x,body,[-3*u,-8.3*u,3*u,.6*u],.8,.42*u,lw*.7);wShade(x,body,[-3*u,-8.3*u,.2*u,.6*u],-.8,.42*u,lw*.7)}
    else wShade(x,body,[-3.2*u+sw,-8.3*u,-.35*u+sw*.5,.6*u],.9,.4*u,lw*.7);
    x.lineWidth=lw*.8;for(let j=0;j<3;j++){x.beginPath();x.moveTo(lerp(-.5*u,.5*u,j/2),-5.6*u);x.quadraticCurveTo(lerp(-.9*u,.9*u,j/2)+sw*.4,-3*u,lerp(-1.6*u,1.6*u,j/2)+sw,hem-.1*u);x.stroke()}
    if(o.apron&&!o.robe){x.lineWidth=lw;x.beginPath();x.moveTo(.1*u,-5.75*u);x.lineTo(1.1*u,-5.75*u);x.lineTo(1.75*u+sw*.7,-1.5*u);x.lineTo(.35*u+sw*.7,-1.3*u);x.closePath();x.fillStyle=WP;x.fill();x.stroke()}
  }else{body=()=>{x.beginPath();x.moveTo(-1.0*u,-8.15*u);x.lineTo(1.0*u,-8.15*u);x.lineTo(.85*u,-5.8*u);x.lineTo(1.55*u+sw*.3,-3.65*u);x.quadraticCurveTo(0,-3.35*u,-1.55*u+sw*.3,-3.65*u);x.lineTo(-.85*u,-5.8*u);x.closePath()};
    body();x.fill();x.stroke();wShade(x,body,[-2*u,-8.3*u,-.3*u,-3.2*u],.85,.4*u,lw*.7);
    x.lineWidth=lw*.8;x.beginPath();x.moveTo(-.3*u,-5.6*u);x.lineTo(-.6*u,-3.6*u);x.moveTo(.45*u,-5.6*u);x.lineTo(.8*u,-3.6*u);x.stroke()}
  x.lineWidth=lw*1.7;x.beginPath();x.moveTo(-.82*u,-5.8*u);x.lineTo(.82*u,-5.8*u);x.stroke();
  if(o.inst==='bag'){x.lineWidth=lw;x.fillStyle=WP;x.beginPath();x.ellipse(-.1*u,-7.0*u,1.05*u,.72*u,-.3,0,7);x.fill();x.stroke();wShade(x,()=>{x.beginPath();x.ellipse(-.1*u,-7.0*u,1.05*u,.72*u,-.3,0,7)},[-1.3*u,-7.8*u,1*u,-6.2*u],.5,.3*u,lw*.7)}
  // cabeza
  wLimb(x,[[0,-8.1*u],[0,-8.6*u]],.5*u,lw);x.save();if(o.hp){x.translate(0,-8.5*u);x.rotate(o.hp);x.translate(0,8.5*u)}
  x.fillStyle=WP;x.strokeStyle=WK;x.lineWidth=lw;
  if(o.fem){x.beginPath();x.ellipse(hc[0]-.15*u,hc[1]-.12*u,.98*u,1.0*u,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(hc[0]-.9*u,hc[1]+.1*u);x.quadraticCurveTo(hc[0]-1.4*u,hc[1]+.9*u,hc[0]-.75*u,hc[1]+1.4*u);x.lineTo(hc[0]-.3*u,hc[1]+.7*u);x.closePath();x.fill();x.stroke()}
  else if(o.hat==='hood'){x.beginPath();x.ellipse(hc[0]-.12*u,hc[1]-.1*u,.98*u,1.02*u,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(hc[0]-.8*u,hc[1]-.5*u);x.quadraticCurveTo(hc[0]-1.9*u,hc[1]-.2*u,hc[0]-1.7*u,hc[1]+1.6*u);x.lineTo(hc[0]-1.3*u,hc[1]+1.5*u);x.quadraticCurveTo(hc[0]-1.3*u,hc[1]+.3*u,hc[0]-.7*u,hc[1]+.2*u);x.fill();x.stroke();
    wShade(x,()=>{x.beginPath();x.ellipse(hc[0]-.12*u,hc[1]-.1*u,.98*u,1.02*u,0,0,7)},[hc[0]-1.2*u,hc[1]-1.2*u,hc[0]+1*u,hc[1]+1.2*u],.6,.26*u,lw*.6)}
  x.fillStyle=WP;x.beginPath();x.ellipse(hc[0],hc[1],.62*u,.72*u,0,0,7);x.fill();x.stroke();
  x.fillStyle=WK;if(!o.fem&&o.hat==='cap'){x.beginPath();x.ellipse(hc[0]-.05*u,hc[1]-.62*u,.98*u,.3*u,-.08,0,7);x.fill();x.beginPath();x.ellipse(hc[0]-.1*u,hc[1]-.8*u,.6*u,.32*u,0,0,7);x.fill()}
  else if(!o.fem&&o.hat==='bare'){x.beginPath();x.ellipse(hc[0]-.12*u,hc[1]-.3*u,.66*u,.5*u,-.2,Math.PI*.95,Math.PI*2.15);x.fill();x.beginPath();x.ellipse(hc[0]-.45*u,hc[1]-.05*u,.28*u,.55*u,.2,0,7);x.fill()}
  else if(o.hat==='doc'){x.fillRect(hc[0]-.72*u,hc[1]-1.95*u,1.44*u,1.25*u);x.beginPath();x.ellipse(hc[0],hc[1]-.68*u,1.05*u,.25*u,0,0,7);x.fill()}
  if(o.fem){x.lineWidth=lw*.9;x.beginPath();x.moveTo(hc[0]-.6*u,hc[1]-.42*u);x.quadraticCurveTo(hc[0],hc[1]-.68*u,hc[0]+.62*u,hc[1]-.36*u);x.stroke()}
  // cara (mirando a +x)
  x.fillStyle=WK;x.beginPath();x.arc(hc[0]+.3*u,hc[1]-.08*u,.09*u,0,7);x.arc(hc[0]-.1*u,hc[1]-.08*u,.085*u,0,7);x.fill();
  x.lineWidth=lw*.8;x.beginPath();x.moveTo(hc[0]+.14*u,hc[1]-.34*u);x.lineTo(hc[0]+.44*u,hc[1]-.25*u);x.moveTo(hc[0]-.26*u,hc[1]-.24*u);x.lineTo(hc[0]+.02*u,hc[1]-.33*u);x.stroke();
  x.beginPath();x.moveTo(hc[0]+.46*u,hc[1]-.08*u);x.lineTo(hc[0]+.67*u,hc[1]+.17*u);x.lineTo(hc[0]+.46*u,hc[1]+.22*u);x.stroke();
  if(o.mouth){x.beginPath();x.ellipse(hc[0]+.3*u,hc[1]+.43*u,.1*u,.16*u,0,0,7);x.fill()}else{x.beginPath();x.moveTo(hc[0]+.18*u,hc[1]+.42*u);x.lineTo(hc[0]+.42*u,hc[1]+.4*u);x.stroke()}
  if(o.dead){x.lineWidth=lw*.9;x.beginPath();x.moveTo(hc[0]+.2*u,hc[1]-.08*u);x.lineTo(hc[0]+.4*u,hc[1]-.08*u);x.moveTo(hc[0]-.2*u,hc[1]-.08*u);x.lineTo(hc[0],hc[1]-.08*u);x.stroke()}
  x.restore();
  // instrumentos
  x.fillStyle=WP;x.strokeStyle=WK;x.lineWidth=lw;
  if(o.inst==='shawm'||o.inst==='bag'||o.inst==='drum'){const m=[hc[0]+.5*u,hc[1]+.45*u],e=o.inst==='drum'?[hc[0]+1.4*u,hc[1]+2.6*u]:[hc[0]+2.3*u,hc[1]+3.1*u],d=[e[0]-m[0],e[1]-m[1]],n=Math.hypot(...d),q=[-d[1]/n,d[0]/n],r0=.1*u,r1=o.inst==='drum'?.14*u:.34*u;
    wPath(x,[[m[0]+q[0]*r0,m[1]+q[1]*r0],[e[0]+q[0]*r1,e[1]+q[1]*r1],[e[0]-q[0]*r1,e[1]-q[1]*r1],[m[0]-q[0]*r0,m[1]-q[1]*r0]],1);x.fill();x.stroke()}
  if(o.inst==='drum'){const c=[1.5*u,-6.4*u];x.beginPath();x.rect(c[0]-.85*u,c[1],1.7*u,1.3*u);x.fill();x.stroke();x.beginPath();x.ellipse(c[0],c[1],.85*u,.28*u,0,0,7);x.fill();x.stroke();
    x.lineWidth=lw*.7;x.beginPath();for(let j=0;j<=6;j++){const px=c[0]-.85*u+j*1.7*u/6;x.lineTo(px,c[1]+(j%2?1.25:.1)*u)}x.stroke();x.lineWidth=lw;x.beginPath();x.moveTo(aF[2][0],aF[2][1]);x.lineTo(aF[2][0]+.9*u,aF[2][1]-.7*u);x.stroke()}
  if(o.flask){const p=aF[2];x.beginPath();x.arc(p[0]+.1*u,p[1]-.75*u,.5*u,0,7);x.fill();x.stroke();x.beginPath();x.rect(p[0]-.05*u,p[1]-1.65*u,.3*u,.5*u);x.fill();x.stroke()}
  wLimb(x,aF,.56*u,lw);hand(aF[2]);
  x.restore()}
function wPose(i,fem){const r=k=>hash(i*7.13+k*3.31),up=r(1);let arms;
  if(up>.55)arms=[[-2.3-r(7)*.6,-2.7-r(8)*.5],[2.2+r(9)*.7,2.6+r(10)*.6]];
  else if(up>.25)arms=[[-1.3-r(7)*.5,-1.9-r(8)*.6],[2.4+r(9)*.5,2.9+r(10)*.3]];
  else arms=[[-.9-r(7)*.6,-.4],[1.4+r(9)*.5,1.0+r(10)*.6]];
  const legs=r(11)>.5?[[-.12,-.05],[.85+r(12)*.4,.15]]:[[.15,.05],[-.45-r(12)*.3,-1.7]];
  return{fem,arms,legs,lean:(r(3)-.5)*.32,swirl:(r(4)-.5)*1.6,flip:r(5)>.5,mouth:r(6)>.4,hat:['cap','hood','bare'][(r(13)*3)|0],apron:r(14)>.5,hp:(r(15)-.5)*.5}}
// ---------- escenario: cielo, catedral, casas, suelo ----------
function wSky(x,X0,Y0,X1,Y1,night){x.save();x.strokeStyle=WK;const gap=night?6.5:12;for(let y=Y0+5,j=0;y<Y1;y+=gap,j++){x.lineWidth=night?2.6:1.8;let px=X0;
  while(px<X1){const L=night?120+hash(j*5.1+px*.013)*400:40+hash(j*5.1+px*.013)*220,gp=night?(hash(j*2.7+px*.021)>.85?8:3):(hash(j*2.7+px*.021)>.7?18+hash(j+px)*70:7);x.beginPath();x.moveTo(px,y+(hash(j*3+px)-.5)*1.4);x.lineTo(Math.min(X1,px+L),y);x.stroke();px+=L+gp}}x.restore()}
function wSun(x,cx,cy){x.save();x.fillStyle=WP;x.beginPath();x.arc(cx,cy,92,0,7);x.fill();x.strokeStyle=WK;x.lineWidth=3;x.beginPath();x.arc(cx,cy,40,0,7);x.stroke();x.lineWidth=2;
  for(let i=0;i<18;i++){const a=i/18*Math.PI*2;x.beginPath();if(i%2){x.moveTo(cx+Math.cos(a)*50,cy+Math.sin(a)*50);x.lineTo(cx+Math.cos(a)*84,cy+Math.sin(a)*84)}else{for(let k=0;k<=8;k++){const r=50+k*4,w=Math.sin(k*1.6)*.05;x.lineTo(cx+Math.cos(a+w)*r,cy+Math.sin(a+w)*r)}}x.stroke()}x.restore()}
function wMoon(x,cx,cy){x.save();x.fillStyle=WP;x.beginPath();x.arc(cx,cy,52,0,7);x.fill();x.fillStyle=WK;x.beginPath();x.arc(cx+20,cy-12,40,0,7);x.fill();x.strokeStyle=WK;x.lineWidth=2.4;x.beginPath();x.arc(cx,cy,40,0,7);x.stroke();
  x.fillStyle=WP;for(let i=0;i<14;i++){const sx=90+hash(i*3.3)*700,sy=210+hash(i*5.7)*200;x.save();x.translate(sx,sy);x.rotate(.3);x.fillRect(-7,-1.5,14,3);x.fillRect(-1.5,-7,3,14);x.restore()}x.restore()}
function wCath(x,cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.lineWidth=3;x.strokeStyle=WK;x.fillStyle=WP;x.lineJoin='miter';
  const R=(a,b,c,d)=>{x.beginPath();x.rect(a,b,c,d);x.fill();x.stroke()};
  R(-150,-430,90,430);x.beginPath();x.moveTo(-146,-430);x.lineTo(-140,-525);x.lineTo(-70,-525);x.lineTo(-64,-430);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(-142,-525);x.lineTo(-105,-700);x.lineTo(-68,-525);x.closePath();x.fill();x.stroke();
  x.lineWidth=2;for(let k=0;k<9;k++){const y=-540-k*18,w=(1-(k+1)/10)*37;x.beginPath();x.moveTo(-105-w,y);x.lineTo(-105-w-7,y-6);x.moveTo(-105+w,y);x.lineTo(-105+w+7,y-6);x.stroke()}
  x.beginPath();x.moveTo(-105,-700);x.lineTo(-105,-728);x.moveTo(-114,-716);x.lineTo(-96,-716);x.stroke();
  for(let k=0;k<3;k++){const y=-505+k*0;x.beginPath();x.moveTo(-128+k*23,-440);x.lineTo(-128+k*23,-505);x.stroke()}
  x.lineWidth=3;R(-160,-300,310,300);R(60,-345,90,45);
  x.fillStyle=WK;for(const px of [-128,-92]){x.beginPath();x.moveTo(px,-330);x.lineTo(px,-400);x.quadraticCurveTo(px+8,-416,px+16,-400);x.lineTo(px+16,-330);x.fill()}
  x.fillStyle=WP;x.beginPath();x.arc(-5,-190,46,0,7);x.fill();x.stroke();x.beginPath();x.arc(-5,-190,14,0,7);x.stroke();x.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.beginPath();x.moveTo(-5+Math.cos(a)*14,-190+Math.sin(a)*14);x.lineTo(-5+Math.cos(a)*46,-190+Math.sin(a)*46);x.stroke()}
  x.fillStyle=WK;for(const px of [-105,-5,95]){x.beginPath();x.moveTo(px-26,0);x.lineTo(px-26,-58);x.quadraticCurveTo(px-26,-98,px,-112);x.quadraticCurveTo(px+26,-98,px+26,-58);x.lineTo(px+26,0);x.fill()}
  x.strokeStyle=WK;x.lineWidth=1.6;for(let px=-150;px<=140;px+=13){if(px>-60&&px<50)continue;x.beginPath();x.moveTo(px,-290);x.lineTo(px,-130);x.stroke()}
  wShade(x,()=>{x.beginPath();x.rect(60,-345,90,345);x.rect(-75,-430,15,130)},[-200,-760,200,0],-.25,5,1.6);x.restore()}
function wHouse(x,X,by,w,h,n,seed,o={}){x.save();x.lineJoin='miter';x.strokeStyle=WK;x.fillStyle=WP;const fh=h/n,lw=Math.max(1.4,w*.016);let ov=0;
  for(let k=0;k<n;k++){ov=k*w*.04;const x0=X-ov,x1=X+w+ov,y1=by-k*fh,y0=y1-fh;x.lineWidth=lw;x.fillStyle=WP;x.beginPath();x.rect(x0,y0,x1-x0,fh);x.fill();x.stroke();
    x.lineWidth=lw*1.7;x.beginPath();x.moveTo(x0,y0+lw);x.lineTo(x1,y0+lw);x.stroke();const np=4;for(let j=0;j<=np;j++){const px=lerp(x0,x1,j/np);x.beginPath();x.moveTo(px,y0);x.lineTo(px,y1);x.stroke()}
    x.lineWidth=lw;for(let j=0;j<np;j++){const a=lerp(x0,x1,j/np),b=lerp(x0,x1,(j+1)/np),r=hash(seed+k*3.1+j*1.7);
      if(k===0&&j===(seed%2?1:2)){x.fillStyle=WK;x.beginPath();x.moveTo(a+(b-a)*.15,y1);x.lineTo(a+(b-a)*.15,y0+fh*.4);x.quadraticCurveTo((a+b)/2,y0+fh*.12,b-(b-a)*.15,y0+fh*.4);x.lineTo(b-(b-a)*.15,y1);x.fill();
        if(o.door){const P=o.door;wFig(x,(a+b)/2,y1-2,fh*.72,P)}}
      else if(r>.42){const wx0=a+(b-a)*.2,wx1=b-(b-a)*.2,wy0=y0+fh*.24,wy1=y1-fh*.26;x.fillStyle=WK;x.fillRect(wx0,wy0,wx1-wx0,wy1-wy0);
        if(o.peek&&hash(seed*1.3+k*7.7+j*2.9)<o.peek){const hu=(wx1-wx0)*.3;x.fillStyle=WP;x.strokeStyle=WK;x.lineWidth=lw*.7;x.beginPath();x.ellipse((wx0+wx1)/2,wy1-hu*1.1,hu*1.05,hu*1.15,0,0,7);x.fill();x.stroke();x.fillStyle=WK;x.beginPath();x.arc((wx0+wx1)/2+hu*.3,wy1-hu*1.15,hu*.13,0,7);x.arc((wx0+wx1)/2-hu*.2,wy1-hu*1.15,hu*.13,0,7);x.fill();x.lineWidth=lw;}
        else{x.strokeStyle=WP;x.lineWidth=lw*.8;x.beginPath();x.moveTo((wx0+wx1)/2,wy0);x.lineTo((wx0+wx1)/2,wy1);x.moveTo(wx0,(wy0+wy1)/2);x.lineTo(wx1,(wy0+wy1)/2);x.stroke()}x.strokeStyle=WK;x.lineWidth=lw}
      else{x.beginPath();x.moveTo(a,y1);x.lineTo(b,y0+lw);if(r>.2){x.moveTo(a,y0+lw);x.lineTo(b,y1)}x.stroke()}}
    wShade(x,()=>{x.beginPath();x.rect(x0,y0,x1-x0,fh)},[x0,y0+lw*2,x1,y0+fh*.16],.15,3.4,1.2)}
  const top=by-h,gx0=X-ov-w*.03,gx1=X+w+ov+w*.03,ap=top-(gx1-gx0)*.8,mx=(gx0+gx1)/2;x.lineWidth=lw;x.fillStyle=WP;x.beginPath();x.moveTo(gx0,top);x.lineTo(mx,ap);x.lineTo(gx1,top);x.closePath();x.fill();x.stroke();
  x.lineWidth=lw*1.5;x.beginPath();x.moveTo(mx,ap);x.lineTo(mx,top);x.moveTo(lerp(gx0,mx,.45),lerp(top,ap,.45));x.lineTo(lerp(gx1,mx,.45),lerp(top,ap,.45));x.moveTo(gx0+(gx1-gx0)*.18,top);x.lineTo(mx,lerp(top,ap,.45));x.lineTo(gx1-(gx1-gx0)*.18,top);x.stroke();
  x.fillStyle=WK;x.fillRect(mx-w*.05,lerp(top,ap,.62),w*.1,w*.12);
  x.lineWidth=lw*2.6;x.beginPath();x.moveTo(gx0-w*.03,top+3);x.lineTo(mx,ap-5);x.lineTo(gx1+w*.03,top+3);x.stroke();x.restore()}
function wGround(x,y0,y1,night){x.save();x.strokeStyle=WK;for(let y=y0+6,k=0;y<y1+20;k++){const sz=5+(y-y0)*.07;x.lineWidth=Math.max(1.2,sz*.18);const off=(k%2)*sz*.8;for(let px=60+off;px<850;px+=sz*1.7){x.beginPath();x.ellipse(px,y,sz*.75,sz*.38,0,Math.PI*1.05,Math.PI*1.95);x.stroke()}y+=sz*.95}
  if(night)wShade(x,()=>{x.beginPath();x.rect(60,y0,800,y1-y0)},[60,y0,860,y1],.05,5,1.6);x.restore()}
function wStreet(x,o={}){wSky(x,60,180,860,800,o.night);if(o.night)wMoon(x,690,290);else if(!o.nosun)wSun(x,705,290);if(o.cath!==0)wCath(x,455,700,o.cs||.7);
  x.fillStyle=WP;x.fillRect(60,696,800,330);wGround(x,700,1030,o.night);
  const L=[[300,712,96,232,2,11],[198,772,128,345,3,23],[54,872,176,540,3,37]];
  L.forEach(([X,by,w,h,n,s])=>{wHouse(x,X,by,w,h,n,s,{peek:o.peek||0});wHouse(x,900-X-w,by+(s%3)*4,w,h*(1+(s%5)*.03),n,s+5,{peek:o.peek||0})})}
// ---------- láminas ----------
function wSheet(seed,head,sub,cap,draw){const [c,x]=OFF(PW24*SR24,PH24*SR24);x.scale(SR24,SR24);paperClip(x,PW24,PH24,WP,seed);
  x.textAlign='center';x.fillStyle=WK;x.font='700 50px EBG';x.fillText(head,PW24/2,112);x.font='400 26px Bask';x.fillStyle='rgba(40,32,26,.8)';x.fillText(sub,PW24/2,152);
  x.save();x.beginPath();x.rect(70,190,760,820);x.clip();draw(x);
  for(let i=0;i<1600;i++){x.fillStyle=`rgba(233,222,198,${.25+hash(seed+i*1.37)*.45})`;const s=1+hash(seed+i*2.11)*2.6;x.fillRect(70+hash(seed+i*.71)*760,190+hash(seed+i*3.3)*820,s,s*(.6+hash(i)*.8))}x.restore();
  x.strokeStyle=WK;x.lineWidth=9;x.strokeRect(62,182,776,836);x.lineWidth=2;x.strokeRect(74,194,752,812);
  x.textAlign='center';x.font='400 29px Bask';x.fillStyle='rgba(34,27,22,.92)';cap.forEach((l,i)=>x.fillText(l,PW24/2,1072+i*40));return c}
let SH24=null;
function sheets24(){if(SH24)return SH24;SH24={};
  SH24.p1=wSheet(1101,'ESTRASBURGO · JULIO DE 1518','La epidemia de baile',['Una mujer empieza a bailar sola en la calle.','No se detiene en días.'],x=>{wStreet(x,{peek:.35});
    wFig(x,455,905,300,{fem:1,arms:[[-2.55,-2.95],[2.35,2.75]],legs:[[-.1,-.05],[1.0,.2]],lean:-.06,swirl:1.1,mouth:1,hp:-.12,apron:1});
    [[150,975,270,{hat:'cap',hands:[null,[2.8,-8.8]],arms:[[-.2,-.1],[0,0]]}],[248,930,225,{fem:1,hands:[[1.1,-7.6],[1.2,-7.5]]}],[330,800,140,{hat:'hood'}],[600,800,140,{fem:1,flip:1}],[725,950,250,{fem:1,flip:1,mouth:1,hands:[[.9,-9.0],[1.0,-8.9]]}],[805,995,295,{hat:'bare',flip:1,hands:[null,[2.9,-8.4]]}]].forEach(([X,Y,h,o])=>wFig(x,X,Y,h,o))});
  SH24.p2=wSheet(1203,'ESTRASBURGO · 1518','En una semana, decenas. En un mes, cientos.',['El baile se contagia de calle en calle.','Bailan sin poder parar.'],x=>{wStreet(x,{peek:.5,cs:.66});
    const rows=[[735,105,330,600,8],[792,140,215,700,10],[862,185,135,785,9],[962,252,105,815,7]];let i=0;
    rows.forEach(([y,h,a,b,n])=>{for(let k=0;k<n;k++){const X=lerp(a,b,n>1?k/(n-1):.5)+(hash(i*3.7)-.5)*h*.25;wFig(x,X,y+(hash(i*1.9)-.5)*h*.08,h*(.92+hash(i*2.3)*.14),wPose(i+3,hash(i*5.1)>.42));i++}})});
  SH24.p3=wSheet(1307,'EL REMEDIO DE LOS MÉDICOS','Estrasburgo, verano de 1518',['Se levantó un tablado y se pagó a músicos','para que siguieran bailando.'],x=>{wStreet(x,{cath:0,peek:.3});
    // tablado
    x.save();x.strokeStyle=WK;x.fillStyle=WP;x.lineWidth=3;x.beginPath();x.rect(300,660,520,34);x.fill();x.stroke();wShade(x,()=>{x.beginPath();x.rect(300,660,520,34)},[300,660,820,694],1.5708,9,1.6);
    for(const px of [318,446,574,702,806]){x.beginPath();x.rect(px-7,694,14,100);x.fill();x.stroke()}x.lineWidth=2.4;for(let k=0;k<4;k++){const a=[318,446,574,702,806][k],b=[318,446,574,702,806][k+1];x.beginPath();x.moveTo(a+7,700);x.lineTo(b-7,788);x.moveTo(a+7,788);x.lineTo(b-7,700);x.stroke()}
    for(let k=0;k<5;k++){x.beginPath();x.rect(268-k*0,694+k*20,34,20);x.fill();x.stroke()}x.restore();
    wFig(x,365,662,185,Object.assign(wPose(41,true),{flip:0}));wFig(x,470,662,195,{hat:'cap',inst:'drum',hands:[[1.3,-8.0],[.9,-7.4]]});wFig(x,585,662,198,{hat:'hood',inst:'shawm',hands:[[1.5,-7.6],[2.1,-6.9]]});wFig(x,695,662,192,{hat:'bare',inst:'bag',hands:[[1.3,-7.5],[1.9,-6.9]]});wFig(x,785,662,182,Object.assign(wPose(57,true),{flip:1}));
    // banderola
    x.save();x.translate(255,560);x.rotate(-.16);x.fillStyle=WP;x.strokeStyle=WK;x.lineWidth=3;x.beginPath();x.moveTo(-120,-30);x.quadraticCurveTo(0,-46,120,-30);x.lineTo(120,22);x.quadraticCurveTo(0,6,-120,22);x.closePath();x.fill();x.stroke();
    for(const sd of [-1,1]){x.beginPath();x.moveTo(sd*120,-30);x.quadraticCurveTo(sd*150,-10,sd*132,10);x.lineTo(sd*120,22);x.stroke()}x.fillStyle=WK;x.font='700 36px EBG';x.textAlign='center';x.fillText('¡BAILAD MÁS!',0,4);x.restore();
    [[420,880,195,52],[560,872,205,61],[700,884,190,66]].forEach(([X,Y,h,s])=>wFig(x,X,Y,h,wPose(s,hash(s)>.4)));
    wFig(x,248,990,325,{hat:'cap',hands:[[1.1,-7.5],[1.25,-7.4]]});wFig(x,150,1012,368,{robe:1,hat:'doc',flask:1,hands:[[2.6,-6.3],[1.7,-10.4]]});
    [[470,1000,255,71],[640,995,250,83],[800,1005,262,95]].forEach(([X,Y,h,s])=>wFig(x,X,Y,h,wPose(s,hash(s*1.3)>.35)))});
  SH24.p4=wSheet(1409,'ESTRASBURGO · AGOSTO DE 1518','Según algunos relatos',['Dicen que llegaron a morir hasta quince al día.','Otros documentos de la época no hablan de muertes.'],x=>{wStreet(x,{night:1,peek:.15});
    [[250,790,150,11],[420,770,128,12],[610,782,140,13],[720,800,150,14]].forEach(([X,Y,h,s])=>wFig(x,X,Y,h,wPose(s,hash(s*2.1)>.4)));
    const lie=(X,G,h,o)=>wFig(x,X,G-h*.09,h,Object.assign({rot:Math.PI/2,flip:1,arms:[[.25,.1],[-.3,-.5]],legs:[[0,0],[.12,.05]],dead:1},o));
    lie(330,870,170,{hat:'cap'});lie(560,905,190,{fem:1,arms:[[.6,.9],[.2,.1]]});lie(120,955,235,{hat:'hood',flip:0,dead:0,mouth:1});lie(640,1000,265,{fem:1,arms:[[-.4,-.2],[.9,1.3]]});
    wFig(x,560,925+.92*20,215,{fem:1,legs:[[.25,-1.57],[.1,-1.57]],hands:[[1.1,-7.9],[1.2,-7.8]],hp:.35,flip:1});
    wFig(x,820,1005,270,wPose(77,true))});
  return SH24}
function kf24(u,K){if(u<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=ez(u,a[0],b[0]);return a.slice(1).map((v,j)=>lerp(v,b[j+1],k))}return K[K.length-1].slice(1)}
function loop24(cx,cy,rx,ry,turn=1.12,seed=1){const p=[];for(let i=0;i<=60;i++){const a=-2.2+i/60*Math.PI*2*turn,r=1+(i/60)*.08+(hash(seed+i)-.5)*.02;p.push([cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r])}return p}
function sheetShot(g,t,S,u,K,pen,sub){tableBG(ins);const c=kf24(u,K),j=[Math.sin(u*1.3)*3+Math.sin(u*2.9)*1.5,Math.sin(u*1.1+1)*3];
  ins.save();insXf(ins,c[0]+j[0],c[1]+j[1],W/2,H*.53,c[2]*(1+u*.006),c[3]||0);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(S,0,0,PW24,PH24);ins.shadowColor='transparent';
  pen(ins,u);stampTxt(ins,668,1236,.85*ez(u,.25,.55),'RECREACIÓN',-.1,290);ins.restore();lamp(ins);vhsPass(g,INS,t,PRG);SHOT={kind:'ins',label:'RECREACIÓN',sub}}
const HF='700 60px Hand';
function print1Shot(g,t){const u=t-LT(4),S=sheets24().p1;
  sheetShot(g,t,S,u,[[0,450,640,1.12,-.02],[3.3,450,640,1.14,-.02],[4.6,455,760,1.75,-.012],[5.6,455,760,1.78,-.012],[6.4,470,1080,1.5,-.02]],(x,u)=>{
    penPath(x,loop24(455,758,128,190,1.1,3),seg01(u,4.3,5.3),PEN24,5);
    writeOn(x,'julio 1518',96,1220,seg01(u,.6,1.7),HF,PEN24,1,11);
    for(let i=0;i<6;i++){const X=570+i*30;penPath(x,[[X,1170+i%2*3],[X+4,1232]],seg01(u,6.2+i*.22,6.4+i*.22),PEN24,5)}
    writeOn(x,'días',775,1222,seg01(u,7.6,8.1),'700 46px Hand',PEN24,1,13)},'ESTRASBURGO · 1518')}
function print2Shot(g,t){const u=t-LT(5),S=sheets24().p2;
  sheetShot(g,t,S,u,[[0,330,960,1.62,-.015],[3.5,345,950,1.66,-.015],[5.2,450,700,1.1,-.02]],(x,u)=>{
    writeOn(x,'1',110,1222,seg01(u,.2,.35),'700 72px Hand',PEN24,1,21);penPath(x,[[100,1200],[142,1186]],seg01(u,1.5,1.7),PEN24,5);
    penPath(x,[[160,1200],[220,1200],[205,1188],[220,1200],[205,1212]],seg01(u,1.7,1.95),PEN24,5);writeOn(x,'34',240,1222,seg01(u,1.95,2.4),'700 72px Hand',PEN24,1,23);
    penPath(x,[[234,1202],[318,1182]],seg01(u,3.7,3.9),PEN24,5);penPath(x,[[338,1200],[398,1200],[383,1188],[398,1200],[383,1212]],seg01(u,3.9,4.15),PEN24,5);
    writeOn(x,'400',418,1226,seg01(u,4.15,4.8),'700 84px Hand',PEN24,1,25);penPath(x,[[410,1240],[520,1236],[560,1242]],seg01(u,5.0,5.4),PEN24,5)},'ESTRASBURGO · 1518')}
function print3Shot(g,t){const u=t-LT(6),S=sheets24().p3;
  sheetShot(g,t,S,u,[[0,250,640,1.7,-.02],[2.7,260,630,1.72,-.02],[3.8,580,640,1.66,-.01],[5.2,585,650,1.6,-.01],[6.2,470,720,1.2,-.02]],(x,u)=>{
    penPath(x,[[150,592],[256,575],[360,560]],seg01(u,1.5,2.3),PEN24,5);
    penPath(x,loop24(585,545,170,120,1.1,7),seg01(u,4.2,5.1),PEN24,5);
    writeOn(x,'pagados',705,760,seg01(u,5.0,5.8),'700 54px Hand',PEN24,1,31)},'ESTRASBURGO · 1518')}
function print4Shot(g,t){const u=t-LT(7)-3.9,S=sheets24().p4;
  sheetShot(g,t,S,u+.6,[[0,450,760,1.26,-.02],[4,450,800,1.42,-.025]],(x,uu)=>{const v=uu-.6;
    writeOn(x,'15',96,1232,seg01(v,1.15,1.5),'700 84px Hand',PEN24,1,41);writeOn(x,'al día',190,1228,seg01(v,1.5,2.1),'700 62px Hand',PEN24,1,43);
    penPath(x,loop24(560,890,120,62,1.1,9),seg01(v,2.2,2.9),PEN24,5)},'ESTRASBURGO · 1518')}
// ---------- bar: la foto (ficción) ----------
const BPW=820,BPH=1180;let BARP=null,TVIMG=null;
function tvImg(){if(TVIMG)return TVIMG;const rs=cuatroState(46),C=hcam(46,{zl:[[0,1.08,[-.3,1.25,9.5]]],bob:v=>.18});world3DS(rcx,rs,C,{});const [c,x]=OFF(W,H);camcorder(x,RC,46,{});TVIMG=c;return c}
function backPerson(x,p){const {cx,cy,r}=p,sk='rgb(214,160,124)';x.save();
  const sh=()=>{x.beginPath();x.moveTo(cx-2.7*r,1240);x.lineTo(cx-2.5*r,cy+2.1*r);x.quadraticCurveTo(cx-2.3*r,cy+1.15*r,cx-.9*r,cy+1.05*r);x.lineTo(cx+.9*r,cy+1.05*r);x.quadraticCurveTo(cx+2.3*r,cy+1.15*r,cx+2.5*r,cy+2.1*r);x.lineTo(cx+2.7*r,1240);x.closePath()};
  x.save();x.translate(r*.22,-r*.16);x.filter='blur(6px)';x.fillStyle='rgba(0,0,0,.5)';sh();x.fill();x.beginPath();x.ellipse(cx,cy,.9*r,1.04*r,0,0,7);x.fill();x.filter='none';x.restore();
  x.fillStyle=p.shirt;sh();x.fill();
  if(p.check){x.save();sh();x.clip();x.strokeStyle='rgba(240,230,220,.35)';x.lineWidth=r*.12;for(let k=-8;k<9;k++){x.beginPath();x.moveTo(cx+k*r*.42,cy);x.lineTo(cx+k*r*.42,1240);x.stroke();x.beginPath();x.moveTo(cx-3*r,cy+r+k*r*.42+3*r);x.lineTo(cx+3*r,cy+r+k*r*.42+3*r);x.stroke()}x.restore()}
  if(p.stripe){x.save();sh();x.clip();x.fillStyle='rgba(240,240,236,.85)';for(let k=0;k<12;k++)x.fillRect(cx-3*r,cy+1.2*r+k*r*.36,6*r,r*.16);x.restore()}
  x.save();sh();x.clip();const gs=x.createLinearGradient(cx-2.7*r,0,cx+2.7*r,0);gs.addColorStop(0,'rgba(0,0,0,.45)');gs.addColorStop(.35,'rgba(255,255,255,.08)');gs.addColorStop(.6,'rgba(255,255,255,.05)');gs.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=gs;x.fillRect(cx-3*r,cy,6*r,1300);x.restore();
  x.fillStyle=sk;x.fillRect(cx-.42*r,cy+.55*r,.84*r,.62*r);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(cx-.42*r,cy+.55*r,.84*r,.2*r);
  x.translate(cx,cy+.95*r);x.rotate(p.tilt);x.translate(-cx,-(cy+.95*r));
  x.fillStyle=sk;for(const s of [-1,1]){x.beginPath();x.ellipse(cx+s*.86*r,cy+.12*r,.16*r,.27*r,s*.2,0,7);x.fill()}
  const hair=p.hair;
  if(hair==='bald'){x.fillStyle=sk;x.beginPath();x.ellipse(cx,cy,.86*r,1.0*r,0,0,7);x.fill();x.fillStyle='rgb(120,110,100)';x.beginPath();x.ellipse(cx,cy+.35*r,.88*r,.62*r,0,0,Math.PI);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(cx-.15*r,cy-.45*r,.32*r,.2*r,0,0,7);x.fill()}
  else{const col=hair==='gray'?'rgb(150,146,140)':hair==='perm'?'rgb(84,52,32)':'rgb(28,22,18)';x.fillStyle=col;
    if(hair==='perm'){for(let k=0;k<26;k++){const a=k/26*Math.PI*2,rr=r*(.95+hash(k*1.7)*.15);x.beginPath();x.arc(cx+Math.cos(a)*rr*.85,cy+Math.sin(a)*rr*.95,r*.3,0,7);x.fill()}}
    x.beginPath();x.ellipse(cx,cy,.88*r,1.02*r,0,0,7);x.fill();
    if(hair==='pony'){x.beginPath();x.ellipse(cx,cy+1.25*r,.22*r,.55*r,0,0,7);x.fill();x.fillStyle='rgb(160,40,60)';x.fillRect(cx-.2*r,cy+.72*r,.4*r,.14*r);x.fillStyle=col}
    x.strokeStyle='rgba(255,255,255,.09)';x.lineWidth=2;for(let k=0;k<14;k++){x.beginPath();x.moveTo(cx+(hash(k)-.5)*1.3*r,cy-.9*r);x.quadraticCurveTo(cx+(hash(k*2)-.5)*1.6*r,cy,cx+(hash(k*3)-.5)*1.3*r,cy+.8*r);x.stroke()}
    x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.ellipse(cx-.12*r,cy-.42*r,.42*r,.22*r,-.2,0,7);x.fill()}
  x.restore()}
function buildBar(){if(BARP)return;const R=2,[c,x]=OFF(BPW*R,BPH*R);x.scale(R,R);x.fillStyle='rgb(240,238,232)';x.fillRect(0,0,BPW,BPH);
  const X0=24,Y0=24,w=BPW-48,h=BPH-48;x.save();x.beginPath();x.rect(X0,Y0,w,h);x.clip();x.translate(X0,Y0);
  x.fillStyle='rgb(116,96,70)';x.fillRect(0,0,w,h);for(let k=0;k<40;k++){x.fillStyle=`rgba(${hash(k)>.5?140:90},${hash(k)>.5?118:76},${hash(k)>.5?86:54},.25)`;x.fillRect(hash(k*3.1)*w,0,2+hash(k*5.3)*6,h)}
  // calendario
  x.fillStyle='rgb(226,222,210)';x.fillRect(560,40,120,150);x.fillStyle='rgb(150,40,40)';x.fillRect(560,40,120,34);x.fillStyle='rgba(40,40,40,.5)';for(let i=0;i<5;i++)for(let j=0;j<7;j++)x.fillRect(570+j*15,88+i*18,9,9);
  // espejo y botellas
  x.fillStyle='rgb(38,34,32)';x.fillRect(330,230,w-330,350);const hs=x.createRadialGradient(560,360,4,560,360,110);hs.addColorStop(0,'rgba(255,255,250,1)');hs.addColorStop(.25,'rgba(255,250,235,.85)');hs.addColorStop(1,'rgba(255,240,220,0)');x.fillStyle=hs;x.fillRect(430,240,260,260);
  const BC=[[40,90,46],[96,54,22],[210,206,190],[120,30,30],[30,30,30],[170,120,40],[60,90,120]];
  for(const sy of [330,445,560]){x.fillStyle='rgb(118,80,46)';x.fillRect(330,sy,w-330,12);for(let bx=342,k=0;bx<w-20;k++){const bw=20+hash(sy+k*3.1)*10,bh=62+hash(sy*1.3+k)*36,col=BC[(hash(sy+k*7.7)*BC.length)|0];
    x.fillStyle=`rgba(${col},.95)`;x.fillRect(bx,sy-bh*.62,bw,bh*.62);x.beginPath();x.moveTo(bx,sy-bh*.62);x.quadraticCurveTo(bx+bw/2,sy-bh*.8,bx+bw,sy-bh*.62);x.fill();x.fillRect(bx+bw*.35,sy-bh,bw*.3,bh*.25);
    if(hash(k+sy)>.4){x.fillStyle='rgba(230,220,190,.8)';x.fillRect(bx+2,sy-bh*.45,bw-4,bh*.18)}x.fillStyle='rgba(255,255,255,.55)';x.fillRect(bx+bw*.2,sy-bh*.6,2.5,bh*.5);bx+=bw+6+hash(k*2.1)*8}}
  // tele
  x.fillStyle='rgb(40,40,44)';x.fillRect(150,330,26,70);x.fillRect(120,390,90,16);
  const tg=x.createLinearGradient(0,90,0,330);tg.addColorStop(0,'rgb(96,96,102)');tg.addColorStop(.2,'rgb(58,58,62)');tg.addColorStop(1,'rgb(34,34,38)');x.fillStyle=tg;rr24(x,30,90,300,240,16);x.fill();
  x.save();rr24(x,52,110,238,180,22);x.clip();const TI=tvImg();x.drawImage(TI,0,560,1080,810,46,104,250,192);x.fillStyle='rgba(120,170,255,.08)';x.fillRect(52,110,238,180);
  const sg=x.createRadialGradient(171,200,40,171,200,160);sg.addColorStop(0,'rgba(0,0,0,0)');sg.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=sg;x.fillRect(52,110,238,180);x.fillStyle='rgba(0,0,0,.18)';for(let y=110;y<290;y+=3)x.fillRect(52,y,238,1.2);
  const fg=x.createRadialGradient(230,150,2,230,150,48);fg.addColorStop(0,'rgba(255,255,255,.95)');fg.addColorStop(.3,'rgba(255,255,255,.5)');fg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=fg;x.fillRect(150,90,160,130);x.restore();
  x.fillStyle='rgb(26,26,28)';for(let k=0;k<4;k++){x.beginPath();x.arc(310,140+k*30,6,0,7);x.fill()}x.fillStyle='rgb(200,40,30)';x.beginPath();x.arc(310,300,4,0,7);x.fill();
  // barra
  const cg=x.createLinearGradient(0,640,0,700);cg.addColorStop(0,'rgb(170,120,74)');cg.addColorStop(1,'rgb(112,74,42)');x.fillStyle=cg;x.fillRect(0,640,w,60);x.fillStyle='rgba(255,240,210,.35)';x.fillRect(0,646,w,8);
  x.fillStyle='rgb(78,52,32)';x.fillRect(0,700,w,500);x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=3;for(let px=20;px<w;px+=64){x.beginPath();x.moveTo(px,700);x.lineTo(px,1200);x.stroke()}
  for(const [gx,gy,ah] of [[210,640,96],[262,640,92],[520,640,100],[600,640,90]]){x.fillStyle='rgba(200,140,40,.85)';x.fillRect(gx,gy-ah*.82,34,ah*.82);x.fillStyle='rgba(250,246,236,.95)';x.fillRect(gx,gy-ah,34,ah*.18);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(gx+6,gy-ah*.95,4,ah*.9);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.5;x.strokeRect(gx,gy-ah,34,ah)}
  x.fillStyle='rgba(200,210,215,.55)';x.beginPath();x.ellipse(400,634,46,12,0,0,7);x.fill();x.fillStyle='rgba(60,60,60,.6)';x.beginPath();x.ellipse(400,632,26,6,0,0,7);x.fill();
  // gente de espaldas, mirando la tele
  [{cx:110,cy:760,r:70,shirt:'rgb(226,224,214)',hair:'gray',tilt:-.13},{cx:292,cy:722,r:64,shirt:'rgb(44,74,146)',hair:'dark',tilt:-.15},{cx:648,cy:742,r:68,shirt:'rgb(54,112,72)',hair:'perm',tilt:-.12},
   {cx:474,cy:790,r:76,shirt:'rgb(168,44,40)',check:1,hair:'bald',tilt:-.14},{cx:730,cy:960,r:104,shirt:'rgb(30,40,80)',stripe:1,hair:'pony',tilt:-.12},{cx:330,cy:990,r:112,shirt:'rgb(194,172,132)',hair:'dark',tilt:-.15}].forEach(p=>backPerson(x,p));
  const fo=x.createRadialGradient(380,980,180,380,900,1100);fo.addColorStop(0,'rgba(0,0,0,0)');fo.addColorStop(1,'rgba(0,0,0,.62)');x.fillStyle=fo;x.fillRect(0,0,w,h);
  x.fillStyle='rgba(255,200,140,.07)';x.fillRect(0,0,w,h);for(let k=0;k<2600;k++){x.fillStyle=`rgba(${hash(k)>.5?255:0},${hash(k)>.5?255:0},${hash(k)>.5?255:0},${.04+hash(k*1.9)*.06})`;x.fillRect(hash(k*3.3)*w,hash(k*7.1)*h,2,2)}
  x.restore();x.font='400 50px VT';x.textAlign='right';x.fillStyle='rgb(255,150,50)';x.shadowColor='rgba(255,120,30,.9)';x.shadowBlur=10;x.fillText("'98  8  16",BPW-62,BPH-58);x.shadowBlur=0;BARP=c}
function barShot(g,t){const u=t-LT(12);tableBG(ins);buildBar();const c=kf24(u,[[0,420,350,.86,-.03],[.4,420,350,.86,-.03],[3.7,215,270,1.3,-.018]]);
  ins.save();insXf(ins,c[0]+Math.sin(u*1.2)*3,c[1]+Math.sin(u*.9+1)*3,W/2,H*.5,c[2],c[3]);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(BARP,0,0,BPW,BPH);ins.shadowColor='transparent';ins.restore();
  lamp(ins);vhsPass(g,INS,t,PHG);SHOT={kind:'none'}}
