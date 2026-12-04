// ================== EL HOMBRE DEL SOFÁ ==================
const MANC={s:1,top:[78,84,100],pants:[70,68,78],shoe:[150,138,124],skin:[200,152,122],hair:'#2a1e16',hood:1,surf:'wood'};
const MX=-1.42,MZ=2.45,MHY=.52;
const remHeld=t=>t>=T_PICK;
const MAN=mkChar(MANC,{x:MX,z:MZ,hy:MHY,f:1,lean:-.1,head:1,tilt:.05,feet:[[-.84,.08],[-.93,.08]],hands:[L0(.32,.62),L0(.26,.6)],item:null,hs:'none',light:0},[
 // línea 2: se hunde en el sofá, con sueño
 {t:LT(2)+.3,dur:1.2,set:{lean:-.16,tilt:.2},snd:[[.1,'cloth']]},
 // línea 5: el pitido cambia; se incorpora y se inclina hacia la tele, con los antebrazos sobre las rodillas
 {t:LT(5)+.25,dur:.8,set:{lean:.34,tilt:-.04,hands:[L0(.5,.6),L0(.46,.58)]},snd:[[.1,'creak'],[.2,'cloth']]},
 {t:LT(7)+.3,dur:.8,set:{lean:.16,hands:[L0(.36,.63),L0(.3,.61)]},snd:[[.2,'cloth']]},
 // línea 8: levanta la mano despacio, con la palma hacia la pantalla
 {t:LT(8)+.15,dur:.9,set:{hands:[L0(.36,1.28),null]},snd:[[.1,'cloth']]},
 {t:LT(9)+1.0,dur:.6,set:{hands:[L0(.36,.66),null],lean:.12}},
 // línea 10: se gira a mirar detrás del sofá; no hay nadie; vuelve a la pantalla
 {t:LT(10)+.02,dur:.42,set:{head:-1,lean:.02,tilt:-.08},snd:[[.05,'creak'],[.1,'cloth']]},
 {t:LT(10)+1.45,dur:.4,set:{head:1,lean:.12,tilt:-.02}},
 // línea 12: se lanza a por el mando de la mesa, lo coge y apunta a la tele
 {t:T_GRAB,dur:.34,set:{x:MX+.14,lean:.86,tilt:.1,hands:[W0(REM.x,CT.y+.035),null]},snd:[[.04,'creak'],[.12,'cloth']]},
 {t:T_PICK,dur:.4,set:{x:MX+.06,lean:.14,tilt:-.02,hands:[L0(.56,1.0),null]},snd:[[.0,'pickup']]},
 {t:LT(12)+1.7,dur:.7,set:{lean:.06,hands:[L0(.4,.7),null]},snd:[[.2,'cloth']]},
 // amanecer: se deja caer contra el respaldo, agotado
 {t:LT(15)+2.6,dur:1.0,set:{x:MX,lean:-.06,tilt:.12,hands:[L0(.36,.64),null]},snd:[[.2,'cloth'],[.3,'creak']]},
 // noche siguiente: dormido en el sofá con el mando en el regazo; la tele le despierta
 {t:LT(17)-.05,dur:.02,set:{x:MX,lean:-.18,tilt:.42,head:1,hands:[L0(.34,.63),L0(.27,.6)]}},
 {t:T_ON+.08,dur:.32,set:{lean:.06,tilt:-.06},snd:[[.02,'creak'],[.06,'cloth']]},
 {t:LT(18)+.6,dur:1.0,set:{lean:.16,tilt:-.02}}]);
// el mando en la mano (en la escena 3D va sobre la mesa hasta que lo coge)
function drawRemote(g,K,st,a=1){const h=st.hands[0].w,p=K.P(h[0],h[1],st.z-.02);if(!p)return;const sc=K.F/p[2];
  const sh=K.P(st.x+Math.sin(st.lean)*.5,st.hy+Math.cos(st.lean)*.47,st.z);const an=sh?Math.atan2(p[1]-sh[1],p[0]-sh[0]):0;
  g.save();g.translate(p[0],p[1]);g.rotate(an);g.fillStyle=`rgba(20,20,22,${a})`;g.fillRect(-sc*.03,-sc*.022,sc*.17,sc*.044);g.fillStyle='rgba(120,30,30,.9)';g.fillRect(sc*.12,-sc*.008,sc*.012,sc*.016);g.restore();
  g.fillStyle=rgbm(MANC.skin,.55);g.beginPath();g.ellipse(p[0]+sc*.01,p[1]+sc*.01,sc*.05,sc*.034,an,0,7);g.fill()}
// ---- articulaciones en 3D (para verle DE FRENTE desde la tele) ----
function manJoints(st){const l=st.lean||0,x=st.x,z=st.z,hip=[x,st.hy,z],sh=[x+Math.sin(l)*.5,st.hy+Math.cos(l)*.5,z];
  const head=[sh[0]+Math.sin(l)*.07+.02,sh[1]+.2-(st.tilt||0)*.035,z];const legs=[0,1].map(j=>{const hp=[(j?-.03:.02),st.hy],an=[st.feet[j][0]-x,st.feet[j][1]];
    const kn=ikJ(hp,an,LNA.th,LNA.sh,(a,b)=>((an[0]-hp[0])*(a[1]-hp[1])-(an[1]-hp[1])*(a[0]-hp[0]))>0?a:b);const s=j?1:-1;
    return {hp:[x+hp[0],hp[1]+.02,z+s*.1],kn:[x+kn[0],kn[1]+.02,z+s*.115],an:[x+an[0],an[1],z+s*.12]}});
  const arms=[0,1].map(j=>{const s=j?1:-1,spL=[sh[0]-x+(j?-.04:.02),sh[1]-.05],w=st.hands[j].w,wr=[w[0]-x,w[1]];const el=ikJ(spL,wr,LNA.ua,LNA.fa,(a,b)=>a[0]<b[0]?a:b);
    const up=w[1]>sh[1]-.2;return {sp:[x+spL[0],spL[1],z+s*.18],el:[x+el[0],el[1],z+s*(up?.26:.225)],wr:[w[0],w[1],z+s*(up?.24:.17)],up}});
  return {hip,sh,head,legs,arms}}
// cápsula (miembro redondeado) entre dos puntos de pantalla
function capsule(g,a,b,ra,rb){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1e-3,nx=-dy/L,ny=dx/L,an=Math.atan2(ny,nx);
  g.beginPath();g.moveTo(a[0]+nx*ra,a[1]+ny*ra);g.lineTo(b[0]+nx*rb,b[1]+ny*rb);g.arc(b[0],b[1],rb,an,an+Math.PI,true);g.lineTo(a[0]-nx*ra,a[1]-ny*ra);g.arc(a[0],a[1],ra,an+Math.PI,an,true);g.closePath();g.fill()}
// miembro con volumen: sombra en los bordes y luz en el centro (la luz viene de la propia tele, de frente)
function limb3(g,K,a3,b3,wa,wb,col,lt){const a=K.P(...a3),b=K.P(...b3);if(!a||!b)return;const sa=K.F/a[2],sb=K.F/b[2];
  g.fillStyle=rgbm(col,.5*lt);capsule(g,a,b,wa*sa/2,wb*sb/2);g.fillStyle=rgbm(col,.82*lt);capsule(g,a,b,wa*sa*.34,wb*sb*.34);g.fillStyle=rgbm(col,1.02*lt);capsule(g,[a[0]-sa*.004,a[1]],[b[0]-sb*.004,b[1]],wa*sa*.16,wb*sb*.16)}
function manFront(g,K,st,o={}){const J=manJoints(st),P=p=>K.P(p[0],p[1],p[2]),lt=o.lit??1,c=MANC;const ps=P(J.sh);if(!ps)return;const sc=K.F/ps[2];
  const S=(dz,y,dx=0)=>P([J.sh[0]+dx,y,J.sh[2]+dz]),Hp=(dz,y,dx=0)=>P([J.hip[0]+.03+dx,y,J.hip[2]+dz]),sy=J.sh[1],hy=J.hip[1];
  // piernas: muslos de frente (casi en escorzo), espinillas hasta el suelo y zapatillas
  J.legs.forEach(l=>{limb3(g,K,l.hp,l.kn,.17,.14,c.pants,lt*.95);limb3(g,K,l.kn,l.an,.13,.1,c.pants,lt*.85);
    const a=P([l.an[0]+.07,l.an[1]-.02,l.an[2]]);if(a){const s2=K.F/a[2];g.fillStyle=rgbm(c.shoe,.7*lt);g.beginPath();g.ellipse(a[0],a[1],s2*.055,s2*.04,0,0,7);g.fill();g.fillStyle=rgbm(c.shoe,1*lt);g.beginPath();g.ellipse(a[0],a[1]-s2*.008,s2*.04,s2*.022,0,0,7);g.fill();g.fillStyle=rgbm([40,40,40],lt);g.fillRect(a[0]-s2*.055,a[1]+s2*.028,s2*.11,s2*.012)}});
  // capucha recogida detrás del cuello
  const hc=S(0,sy+.035,-.05);if(hc){g.fillStyle=rgbm(c.top,.38*lt);g.beginPath();g.ellipse(hc[0],hc[1],sc*.14,sc*.06,0,0,7);g.fill()}
  // sudadera: hombros redondeados, costados y cintura elástica
  const nL=S(-.07,sy+.03),nR=S(.07,sy+.03),sL=S(-.2,sy-.02),sR=S(.2,sy-.02),cL=S(-.18,sy+.035),cR=S(.18,sy+.035),aL=S(-.2,sy-.22),aR=S(.2,sy-.22),eL=S(-.222,sy-.1),eR=S(.222,sy-.1),wL=Hp(-.165,hy+.06),wR=Hp(.165,hy+.06),bm=Hp(0,hy+.03),nd=S(0,sy-.01,.03);
  if([nL,nR,sL,sR,cL,cR,aL,aR,eL,eR,wL,wR,bm,nd].every(Boolean)){const gr=g.createLinearGradient(sL[0],0,sR[0],0);gr.addColorStop(0,rgbm(c.top,.5*lt));gr.addColorStop(.3,rgbm(c.top,.9*lt));gr.addColorStop(.5,rgbm(c.top,1.05*lt));gr.addColorStop(.7,rgbm(c.top,.9*lt));gr.addColorStop(1,rgbm(c.top,.5*lt));g.fillStyle=gr;
    g.beginPath();g.moveTo(nL[0],nL[1]);g.quadraticCurveTo(cL[0],cL[1],sL[0],sL[1]);g.quadraticCurveTo(eL[0],eL[1],aL[0],aL[1]);g.lineTo(wL[0],wL[1]);g.quadraticCurveTo(bm[0],bm[1],wR[0],wR[1]);g.lineTo(aR[0],aR[1]);g.quadraticCurveTo(eR[0],eR[1],sR[0],sR[1]);g.quadraticCurveTo(cR[0],cR[1],nR[0],nR[1]);g.quadraticCurveTo(nd[0],nd[1],nL[0],nL[1]);g.fill();
    // costuras: cremallera, cordones, bolsillo canguro y elástico de abajo
    g.strokeStyle=rgbm(c.top,.42*lt);g.lineWidth=Math.max(1,sc*.007);const z1=S(0,sy-.01,.04),z2=Hp(0,hy+.07,.03);if(z1&&z2){g.beginPath();g.moveTo(z1[0],z1[1]);g.lineTo(z2[0],z2[1]);g.stroke()}
    [-1,1].forEach(q=>{const d1=S(q*.035,sy-.01,.05),d2=S(q*.045,sy-.17,.06);if(d1&&d2){g.strokeStyle=rgbm([220,220,220],.5*lt);g.beginPath();g.moveTo(d1[0],d1[1]);g.lineTo(d2[0],d2[1]);g.stroke()}});
    const p1=Hp(-.12,hy+.2,.04),p2=Hp(.12,hy+.2,.04),p3=Hp(.14,hy+.08,.04),p4=Hp(-.14,hy+.08,.04);if(p1&&p2&&p3&&p4){g.strokeStyle=rgbm(c.top,.4*lt);g.beginPath();g.moveTo(p4[0],p4[1]);g.lineTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1]);g.lineTo(p3[0],p3[1]);g.stroke()}
    g.fillStyle=rgbm(c.top,.55*lt);g.beginPath();g.moveTo(wL[0],wL[1]);g.quadraticCurveTo(bm[0],bm[1],wR[0],wR[1]);const wR2=Hp(.165,hy+.1),wL2=Hp(-.165,hy+.1),bm2=Hp(0,hy+.07);if(wR2&&wL2&&bm2){g.lineTo(wR2[0],wR2[1]);g.quadraticCurveTo(bm2[0],bm2[1],wL2[0],wL2[1])}g.closePath();g.fill()}
  // brazos: hombro, codo, muñeca (con el puño de la manga) y la mano
  J.arms.forEach((a,j)=>{const k=j?.88:1;limb3(g,K,a.sp,a.el,.105,.09,c.top,lt*k);limb3(g,K,a.el,a.wr,.088,.072,c.top,lt*k);
    const h=P(a.wr);if(!h)return;const s2=K.F/h[2];g.fillStyle=rgbm(c.top,.4*lt);g.beginPath();g.ellipse(h[0],h[1]-(a.up?s2*.0:s2*.012),s2*.038,s2*.02,0,0,7);g.fill();
    if(j===0&&o.remote){g.fillStyle='#141416';g.fillRect(h[0]-s2*.018,h[1]-s2*.02,s2*.036,s2*.11);g.fillStyle='rgba(160,40,40,.9)';g.fillRect(h[0]-s2*.006,h[1]+s2*.075,s2*.012,s2*.01)}
    const sk=(m)=>rgbm(c.skin,m*lt*k);
    if(a.up&&!(j===0&&o.remote)){// palma abierta hacia la pantalla
      g.fillStyle=sk(.85);g.beginPath();g.ellipse(h[0],h[1]-s2*.05,s2*.042,s2*.05,0,0,7);g.fill();g.fillStyle=sk(1);g.beginPath();g.ellipse(h[0],h[1]-s2*.055,s2*.03,s2*.035,0,0,7);g.fill();
      g.strokeStyle=sk(.92);g.lineCap='round';g.lineWidth=s2*.019;for(let f=0;f<4;f++){const fx=h[0]+(f-1.5)*s2*.02;g.beginPath();g.moveTo(fx,h[1]-s2*.085);g.lineTo(fx+(f-1.5)*s2*.006,h[1]-s2*(.15-Math.abs(f-1.5)*.012));g.stroke()}
      const q=j?1:-1;g.beginPath();g.moveTo(h[0]-q*s2*.035,h[1]-s2*.04);g.lineTo(h[0]-q*s2*.065,h[1]-s2*.085);g.stroke()}
    else{g.fillStyle=sk(.8);g.beginPath();g.ellipse(h[0],h[1]+s2*.02,s2*.042,s2*.036,0,0,7);g.fill();g.fillStyle=sk(.95);g.beginPath();g.ellipse(h[0],h[1]+s2*.012,s2*.03,s2*.024,0,0,7);g.fill();
      g.strokeStyle=sk(.6);g.lineWidth=Math.max(1,s2*.005);for(let f=0;f<3;f++){const fx=h[0]+(f-1)*s2*.018;g.beginPath();g.moveTo(fx,h[1]+s2*.035);g.lineTo(fx,h[1]+s2*.055);g.stroke()}}});
  // cuello y cabeza; la cara se va de lado al girarse (head = coseno del giro)
  const nb=P([J.sh[0]+.01,J.sh[1]+.01,J.sh[2]]),ch=P([J.head[0],J.head[1]-.08,J.head[2]]),hd=P(J.head);if(!nb||!hd||!ch)return;const r=K.F/hd[2]*.1;
  g.fillStyle=rgbm(c.skin,.5*lt);capsule(g,nb,ch,sc*.05,r*.45);g.fillStyle=rgbm(c.skin,.68*lt);capsule(g,nb,ch,sc*.03,r*.3);
  const ht=clamp(st.head??1,-1,1),ang=Math.acos(ht),sx=Math.sin(ang)*r*.62,fv=Math.cos(ang);
  g.fillStyle=rgbm(c.skin,.62*lt);[-1,1].forEach(s=>{const ex=hd[0]+s*r*.8*Math.max(.25,Math.abs(fv))-sx*.5;g.beginPath();g.ellipse(ex,hd[1]+r*.02,r*.12,r*.2,0,0,7);g.fill()});
  const hg=g.createRadialGradient(hd[0]-sx*.4,hd[1]-r*.15,r*.15,hd[0],hd[1],r*1.1);hg.addColorStop(0,rgbm(c.skin,1.08*lt));hg.addColorStop(.7,rgbm(c.skin,.88*lt));hg.addColorStop(1,rgbm(c.skin,.6*lt));g.fillStyle=hg;
  g.beginPath();g.moveTo(hd[0]-r*.8,hd[1]-r*.2);g.quadraticCurveTo(hd[0]-r*.82,hd[1]+r*.55,hd[0]-sx*.3,hd[1]+r*1.0);g.quadraticCurveTo(hd[0]+r*.82,hd[1]+r*.55,hd[0]+r*.8,hd[1]-r*.2);g.quadraticCurveTo(hd[0]+r*.8,hd[1]-r*1.0,hd[0],hd[1]-r*1.0);g.quadraticCurveTo(hd[0]-r*.8,hd[1]-r*1.0,hd[0]-r*.8,hd[1]-r*.2);g.fill();
  if(fv>0){const fx=hd[0]-sx,ey=hd[1]-r*.04;g.save();g.globalAlpha=clamp(fv*1.6);const sc2=!!o.scared;
    [-1,1].forEach(s=>{const ex=fx+s*r*.33*fv;if(sc2){g.fillStyle=`rgba(225,222,212,${.85*lt})`;g.beginPath();g.ellipse(ex,ey,r*.11*fv+.5,r*.075,0,0,7);g.fill()}
      g.fillStyle='#1a120e';g.beginPath();g.ellipse(ex,ey,r*.07*fv+.5,r*(st.blink?.012:.055),0,0,7);g.fill();
      g.strokeStyle='#2a1a12';g.lineWidth=r*.06;g.lineCap='round';g.beginPath();g.moveTo(ex-s*r*.13*fv,ey-r*(sc2?.24:.18));g.lineTo(ex+s*r*.13*fv,ey-r*(sc2?.2:.2));g.stroke()});
    g.strokeStyle=rgbm(c.skin,.55*lt);g.lineWidth=r*.045;g.beginPath();g.moveTo(fx+r*.03,ey+r*.05);g.quadraticCurveTo(fx+r*.1,ey+r*.28,fx-r*.02,ey+r*.34);g.stroke();
    g.fillStyle=rgbm(c.skin,.45*lt);[-1,1].forEach(s=>{g.beginPath();g.ellipse(fx+s*r*.06*fv,ey+r*.36,r*.03,r*.018,0,0,7);g.fill()});
    g.strokeStyle='rgba(110,50,42,.9)';g.lineWidth=r*.055;g.beginPath();if(sc2){g.fillStyle='rgba(50,20,18,.9)';g.ellipse(fx,ey+r*.58,r*.09*fv+.5,r*.065,0,0,7);g.fill()}else{g.moveTo(fx-r*.16*fv,ey+r*.57);g.quadraticCurveTo(fx,ey+r*.6,fx+r*.16*fv,ey+r*.57);g.stroke()}g.restore()}
  // pelo corto: flequillo de frente; si se gira, se le ve la nuca
  g.fillStyle=c.hair;g.beginPath();g.moveTo(hd[0]-r*.84,hd[1]-r*.12);g.quadraticCurveTo(hd[0]-r*.9,hd[1]-r*1.1,hd[0]+sx*.2,hd[1]-r*1.08);g.quadraticCurveTo(hd[0]+r*.9,hd[1]-r*1.1,hd[0]+r*.84,hd[1]-r*.12);
  g.quadraticCurveTo(hd[0]+r*.7,hd[1]-r*.5,hd[0]+r*.3-sx,hd[1]-r*.5);g.quadraticCurveTo(hd[0]-sx,hd[1]-r*.62,hd[0]-r*.35-sx,hd[1]-r*.48);g.quadraticCurveTo(hd[0]-r*.72,hd[1]-r*.45,hd[0]-r*.84,hd[1]-r*.12);g.fill();
  if(fv<.25){g.save();g.globalAlpha=clamp((.25-fv)/.5);g.beginPath();g.ellipse(hd[0]+sx*.2,hd[1]-r*.1,r*.82,r*.95,0,0,7);g.fill();g.restore()}}

// ================== LA FIGURA ==================
// poses en 3D vistas desde la tele: de pie detrás del sofá · inclinada sobre él · con la cara junto a la suya
const FP={
  stand:{head:[-2.12,2.04,2.45],sh:[-2.13,1.75,2.45],hip:[-2.14,1.12,2.45],el:[[-2.12,1.42,2.17],[-2.12,1.42,2.73]],hd:[[-2.1,1.02,2.14],[-2.1,1.02,2.76]],tilt:0},
  lean:{head:[-1.68,1.56,2.45],sh:[-1.94,1.6,2.45],hip:[-2.14,1.08,2.45],el:[[-1.98,1.32,2.05],[-1.98,1.32,2.85]],hd:[[-1.8,1.0,2.06],[-1.8,1.0,2.84]],tilt:.12},
  face:{head:[-1.5,1.25,2.69],sh:[-1.92,1.44,2.6],hip:[-2.14,1.05,2.55],el:[[-1.95,1.2,2.2],[-1.9,1.2,2.95]],hd:[[-1.72,.99,2.12],[-1.62,1.08,2.9]],tilt:-.08}};
function figPose(t){const mix=(a,b,k)=>{const o={};for(const q in a){o[q]=Array.isArray(a[q][0])?a[q].map((v,i)=>v.map((x,j)=>lerp(x,b[q][i][j],k))):Array.isArray(a[q])?a[q].map((x,j)=>lerp(x,b[q][j],k)):lerp(a[q],b[q],k)}return o};
  if(t<LT(11))return FP.stand;if(t<LT(14)+.05)return mix(FP.lean,FP.face,.12*clamp((t-LT(11))/(LT(13)-LT(11))));return FP.face}
const figVisTV=t=>t>=T_FIG&&t<T_OFF;            // en la imagen de la tele
const figVisRef=t=>t>=T_OFF+.3&&t<LT(15);        // en el reflejo del cristal (hasta que entra la luz)
const figRefA=t=>t<LT(14)+.05?.38*clamp((t-T_OFF-.3)/1.2):1;
const FSKIN=[214,212,204],FSUIT=[30,30,34];
// la cara: alargada, calva, cuencas hundidas, mejillas chupadas y una boca demasiado ancha que apenas sonríe
function figHead(g,r,lt,o={}){const sk=m=>rgbm(FSKIN,m*lt);
  const fg=g.createRadialGradient(-r*.15,-r*.35,r*.1,0,0,r*1.35);fg.addColorStop(0,sk(1.05));fg.addColorStop(.65,sk(.86));fg.addColorStop(1,sk(.55));g.fillStyle=fg;
  g.beginPath();g.moveTo(0,-r*1.28);g.bezierCurveTo(r*.78,-r*1.28,r*.8,-r*.2,r*.62,r*.5);g.bezierCurveTo(r*.48,r*1.05,r*.2,r*1.28,0,r*1.3);g.bezierCurveTo(-r*.2,r*1.28,-r*.48,r*1.05,-r*.62,r*.5);g.bezierCurveTo(-r*.8,-r*.2,-r*.78,-r*1.28,0,-r*1.28);g.fill();
  const sh=(x,y,rx,ry,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
  sh(0,-r*1.0,r*.55,r*.3,.22);[-1,1].forEach(q=>{sh(q*r*.42,r*.38,r*.2,r*.32,.38);sh(q*r*.28,-r*.12,r*.27,r*.22,.95);sh(q*r*.28,-r*.12,r*.15,r*.11,1)});
  [-1,1].forEach(q=>{g.fillStyle=`rgba(230,235,228,${.8*(o.shine??1)})`;g.beginPath();g.arc(q*r*.27,-r*.1,Math.max(.7,r*.028),0,7);g.fill()});
  g.strokeStyle=sk(.62);g.lineWidth=Math.max(1,r*.035);g.beginPath();g.moveTo(-r*.03,-r*.02);g.lineTo(-r*.05,r*.3);g.stroke();g.fillStyle='rgba(20,14,14,.75)';[-1,1].forEach(q=>{g.beginPath();g.ellipse(q*r*.06,r*.36,r*.03,r*.016,0,0,7);g.fill()});
  g.strokeStyle='rgba(28,14,14,.92)';g.lineWidth=Math.max(1,r*.045);g.lineCap='round';g.beginPath();g.moveTo(-r*.56,r*.6);g.bezierCurveTo(-r*.25,r*.72,r*.25,r*.72,r*.56,r*.6);g.stroke();
  g.lineWidth=Math.max(.8,r*.025);g.strokeStyle='rgba(40,24,22,.6)';[-1,1].forEach(q=>{g.beginPath();g.moveTo(q*r*.56,r*.6);g.quadraticCurveTo(q*r*.64,r*.54,q*r*.66,r*.44);g.stroke()});
  g.strokeStyle=sk(.7);g.lineWidth=Math.max(.8,r*.03);g.beginPath();g.moveTo(-r*.3,r*.8);g.quadraticCurveTo(0,r*.86,r*.3,r*.8);g.stroke()}
function figFront(g,K,F,o={}){const P=p=>K.P(p[0],p[1],p[2]),lt=o.lit??1,a=o.a??1;const ph=P(F.head);if(!ph)return;const r=K.F/ph[2]*.1;g.save();g.globalAlpha=a;
  const s=F.sh,hp=F.hip,dz=.25;
  // piernas hasta el suelo (el respaldo del sofá, que se pinta después, tapa lo que queda por debajo)
  [-1,1].forEach(q=>limb3(g,K,[hp[0],hp[1]-.04,hp[2]+q*.1],[hp[0]-.04,.06,hp[2]+q*.13],.15,.11,FSUIT,lt));
  // brazos larguísimos (detrás del cuerpo en el arranque)
  [0,1].forEach(j=>{const q=j?1:-1;limb3(g,K,[s[0],s[1]-.05,s[2]+q*(dz-.03)],F.el[j],.1,.085,FSUIT,lt*1.1);limb3(g,K,F.el[j],F.hd[j],.085,.065,FSUIT,lt*1.1)});
  // chaqueta con hombreras rectas; solapas, camisa y corbata estrecha
  const sp=(dzz,y,dx=0)=>P([s[0]+dx,y,s[2]+dzz]),hpp=(dzz,y)=>P([hp[0],y,hp[2]+dzz]);
  const T=[sp(-.07,s[1]+.04),sp(-dz,s[1]+.01),sp(-dz+.01,s[1]-.12),hpp(-.16,hp[1]-.02),hpp(.16,hp[1]-.02),sp(dz-.01,s[1]-.12),sp(dz,s[1]+.01),sp(.07,s[1]+.04)];
  if(T.every(Boolean)){const gr=g.createLinearGradient(T[1][0],0,T[6][0],0);gr.addColorStop(0,rgbm(FSUIT,.6*lt));gr.addColorStop(.5,rgbm(FSUIT,1.25*lt));gr.addColorStop(1,rgbm(FSUIT,.6*lt));g.fillStyle=gr;g.beginPath();T.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
    const v0=sp(0,s[1]+.03,.03),vl=sp(-.06,s[1]+.04,.03),vr=sp(.06,s[1]+.04,.03),vb=sp(0,s[1]-.3,.05);if(v0&&vl&&vr&&vb){g.fillStyle=rgbm([200,200,194],.85*lt);g.beginPath();g.moveTo(vl[0],vl[1]);g.lineTo(vr[0],vr[1]);g.lineTo(vb[0],vb[1]);g.closePath();g.fill();
      const tb=sp(0,s[1]-.27,.05);g.strokeStyle='#08080a';g.lineWidth=Math.max(1,K.F/v0[2]*.025);g.beginPath();g.moveTo(v0[0],v0[1]+K.F/v0[2]*.015);g.lineTo(tb[0],tb[1]);g.stroke();
      g.strokeStyle=rgbm(FSUIT,.45*lt);g.lineWidth=Math.max(1,K.F/v0[2]*.012);[vl,vr].forEach(q=>{g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(vb[0],vb[1]);g.stroke()})}}
  // manos pálidas de dedos muy largos
  [0,1].forEach(j=>{const hd=P(F.hd[j]);if(!hd)return;const s2=K.F/hd[2];g.fillStyle=rgbm(FSKIN,.88*lt);g.beginPath();g.ellipse(hd[0],hd[1]+s2*.015,s2*.032,s2*.04,0,0,7);g.fill();g.strokeStyle=rgbm(FSKIN,.82*lt);g.lineCap='round';g.lineWidth=Math.max(1,s2*.011);
    for(let f=0;f<4;f++){g.beginPath();g.moveTo(hd[0]+(f-1.5)*s2*.016,hd[1]+s2*.045);g.quadraticCurveTo(hd[0]+(f-1.5)*s2*.022,hd[1]+s2*.12,hd[0]+(f-1.5)*s2*.019,hd[1]+s2*.18);g.stroke()}});
  // cuello largo y la cabeza
  const nb=sp(0,s[1]+.02,.01);if(nb){g.fillStyle=rgbm(FSKIN,.55*lt);capsule(g,nb,ph,K.F/nb[2]*.04,r*.32)}
  g.save();g.translate(ph[0],ph[1]);g.rotate(F.tilt||0);figHead(g,r*.82,lt,o);g.restore();g.restore()}
// la figura de perfil (solo al final, ya en el salón): de pie detrás del sofá, doblada sobre él
const FIGC={s:1.28,top:FSUIT,pants:FSUIT,shoe:[12,12,12],skin:FSKIN,hair:'rgba(0,0,0,0)',headK:.9,surf:'wood',noFace:1};
// de pie, altísima, detrás del respaldo: las manos apoyadas en el sofá a los lados de él y la cabeza agachada mirándole
const FIG=mkChar(FIGC,{x:-2.24,z:2.62,hy:1.15,f:1,lean:.2,head:1,tilt:.9,feet:[[-2.2,.1],[-2.33,.1]],hands:[W0(-1.86,1.0),W0(-1.92,1.01)],item:null,hs:'none',light:0},[
 {t:LT(19)+.3,dur:3.6,set:{lean:.36,tilt:1.15,hy:1.13},ease:'lin'}]);
const figVisRoom=t=>t>=LT(19)-.02;
function figProfileFace(g,K,st){const hw=headW(st,FIGC),p=K.P(hw[0],hw[1]-(st.tilt||0)*.03*FIGC.s,st.z);if(!p)return;const r=K.F/p[2]*.1*FIGC.s*.9,sk=m=>rgbm(FSKIN,m*.55);
  g.save();g.translate(p[0],p[1]);g.rotate((st.tilt||0)*.35);
  const sh=(x,y,rx,ry,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
  sh(r*.55,-r*.12,r*.24,r*.18,.95);sh(r*.4,r*.4,r*.25,r*.3,.35);g.fillStyle='rgba(230,235,228,.75)';g.beginPath();g.arc(r*.62,-r*.1,Math.max(.7,r*.03),0,7);g.fill();
  g.strokeStyle='rgba(28,14,14,.9)';g.lineWidth=Math.max(1,r*.05);g.lineCap='round';g.beginPath();g.moveTo(r*.32,r*.55);g.quadraticCurveTo(r*.7,r*.62,r*.95,r*.42);g.stroke();g.restore()}
