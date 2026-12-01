// M1 · "No bajes" — terror analógico: alerta de emergencia, la voz de tu madre desde la cocina y la de verdad en el armario.
// Historia original. Personaje con esqueleto e IK: pies y manos tocan exactamente el suelo, el teclado, los cascos y el pomo.
window.CINE=1;window.BED='tape';window.GRADE='rgba(90,110,255,.05)';window.COVER_TEXT=['NO','*BAJES*'];
const T0=s=>LINES.find(l=>l.scene===s).t,TE=s=>LINES.filter(l=>l.scene===s).slice(-1)[0].end;
window.COVER_AT=T0('closet')+3.4;window.DATE=()=>'AM 3:00';
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};

function lineItem(Q,pts,col,wid,o={}){const n=pts.length,m=pts[n>>1];Q.push({p:[pts[0],m,pts[n-1]],c:[0,0,0],a:0,bias:o.bias||.1,f:(g,K,it)=>{const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))return;
  g.strokeStyle=o.raw?col:rgba(col.map(v=>v*Math.min(1.2,it.L+.15)),1);g.lineWidth=Math.max(1,K.F*wid/it.d);g.lineCap='round';g.beginPath();sp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}
function cube(Q,S,u0,u1,y0,y1,s0,s1,c,o={}){const b=o.bias||0;Q.push({p:hq(S,u0,u1,y1,s0,s1),c:c.map(v=>v*1.1),bias:b});Q.push({p:vq(S,u0,u1,y0,y1,s0),c:c.map(v=>v*.92),bias:b,f:o.front,S,s0,u0,u1,y0,y1});
  Q.push({p:vq(S,u0,u1,y0,y1,s1),c:c.map(v=>v*.6),bias:b});Q.push({p:wq(S,u0,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideL,S,u:u0,s0,s1,y0,y1});Q.push({p:wq(S,u1,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideR,S,u:u1,s0,s1,y0,y1})}
function wallThing(Q,S,side,w,s0,s1,y0,y1,c,dw,dh,fn,o={}){const u=side*(w-.012-(o.off||0));Q.push({p:wq(S,u,y0,y1,s0,s1),c,e:o.e,bias:.2+(o.bias||0),f:(g,K,it,q,env)=>{const f=faceW(S,u,s0,s1,y0,y1);texQuad(g,K,f,dw,dh,gg=>fn(gg,it,K,env))}})}
function limb(g,P,Wd,c0,c1,c2){const n=P.length,Lp=[],Rp=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;Lp.push([P[i][0]+nx*Wd[i]/2,P[i][1]+ny*Wd[i]/2]);Rp.push([P[i][0]-nx*Wd[i]/2,P[i][1]-ny*Wd[i]/2])}
  const k=n>>1,gr=g.createLinearGradient(Lp[k][0],Lp[k][1],Rp[k][0],Rp[k][1]);gr.addColorStop(0,c0);gr.addColorStop(.42,c1);gr.addColorStop(1,c2||c0);g.fillStyle=gr;
  const sm=(Q,first)=>{if(first)g.moveTo(Q[0][0],Q[0][1]);else g.lineTo(Q[0][0],Q[0][1]);for(let i=1;i<Q.length-1;i++)g.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);g.lineTo(Q[Q.length-1][0],Q[Q.length-1][1])};
  g.beginPath();sm(Lp,true);const e=P[n-1];g.arc(e[0],e[1],Wd[n-1]/2,Math.atan2(Lp[n-1][1]-e[1],Lp[n-1][0]-e[0]),Math.atan2(Rp[n-1][1]-e[1],Rp[n-1][0]-e[0]),false);sm(Rp.slice().reverse(),false);
  const s0=P[0];g.arc(s0[0],s0[1],Wd[0]/2,Math.atan2(Rp[0][1]-s0[1],Rp[0][0]-s0[0]),Math.atan2(Lp[0][1]-s0[1],Lp[0][0]-s0[0]),false);g.closePath();g.fill()}
function rain(g,t,n=260,a=.35,ang=.12){g.save();g.strokeStyle=`rgba(200,215,230,${a})`;g.lineWidth=2;g.beginPath();for(let i=0;i<n;i++){const sp=1600+hash(i)*900,x=(hash(i*3)*W*1.3+t*sp*ang)%(W*1.3)-W*.15,y=(hash(i*7)*H+t*sp)%H,l=30+hash(i*5)*50;g.moveTo(x,y);g.lineTo(x-l*ang,y-l)}g.stroke();g.restore()}

// ---------- tiempos clave (sincronía con la voz) ----------
const TT={tvOn:T0('tvon')+.15,headTV:T0('tvon')+.55,ph0:T0('phones')+.05,headDoor:T0('call')+.6,st0:T0('stand')+.05,knob0:T0('knob')+.05,lookCloset:T0('closet')+1.4};
TT.momCall=T0('call')+2.95;TT.whisper=T0('closet')+2.45;
const ZCH=.75,ZWALK=.45,CHAIR0=1.65,DOORX=-1.6,KNOB=[-1.56,1.0,ZWALK],STOPX=-1.15,WALKV=1.4;
const ST=TT.st0,STAND_END=ST+.85,TURN_END=STAND_END+.28,WALK_T=(1.72-STOPX)/WALKV,WALK_END=TURN_END+WALK_T;
// ---------- esqueleto e IK ----------
const LN={th:.46,sh:.46,ua:.3,fa:.28,torso:.5};
function ik(a,b,l1,l2,pickLowerBack){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);d=Math.min(d,l1+l2-1e-4);const th=Math.atan2(dy,dx),al=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));
  const j1=[a[0]+l1*Math.cos(th+al),a[1]+l1*Math.sin(th+al)],j2=[a[0]+l1*Math.cos(th-al),a[1]+l1*Math.sin(th-al)];return pickLowerBack(j1,j2)}
const kneeFwd=(a,b)=>a[0]>b[0]?a:b, elbowBack=(a,b)=>(a[1]-a[0]*.6)<(b[1]-b[0]*.6)?a:b;
const lerp2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
// pose en coordenadas locales: x hacia delante del personaje (respecto a la cadera), y = altura real
function sitPose(chairX){const hip=[chairX+.02,.55];return {hip,lean:.24,feet:[[.37,.08],[.31,.08]],hands:[[2.12-hip[0],.8],[2.32-hip[0],.8]]}}
function pose(t){const P={zc:ZCH,f:1,headTurn:1,headset:'head',chairX:CHAIR0,typing:0};let base;
  if(t<ST){base=sitPose(CHAIR0);P.typing=t<TT.ph0?1:0;
    if(t>TT.headTV-.35)P.headTurn=lerp(1,-1,ease(clamp((t-(TT.headTV-.35))/.35)));
    // quitarse los cascos: manos a las orejas → arriba → al escritorio → al regazo
    const k=t-TT.ph0,hip=base.hip,ear=[.15,1.23],up=[.22,1.42],desk=[2.42-hip[0],.81],lap=[.26,.64];
    if(k>0){let tgt,hs='head';if(k<.4)tgt=lerp2(base.hands[0],ear,ease(k/.4));else if(k<.75){tgt=lerp2(ear,up,ease((k-.4)/.35));hs='hands'}else if(k<1.35){tgt=lerp2(up,desk,ease((k-.75)/.6));hs='hands'}else{tgt=lerp2(desk,lap,ease(clamp((k-1.35)/.45)));hs='desk'}
      base.hands=[tgt,[tgt[0]-.03,tgt[1]-.01]];P.headset=hs;P.handHS=[hip[0]+tgt[0],tgt[1]]}
    if(t>TT.headDoor-.4&&P.headTurn<0)P.headTurn=-1;
    Object.assign(P,base);return P}
  P.headset='desk';
  if(t<STAND_END){const k=ease((t-ST)/(STAND_END-ST)),s=sitPose(CHAIR0);// pies atrás, cadera arriba y adelante, la silla se aparta
    const hip=[lerp(s.hip[0],1.72,k),lerp(.55,.93,k)];P.chairX=lerp(CHAIR0,1.28,ease(clamp((t-ST-.15)/.6)));
    const fw=[[lerp(CHAIR0+.39,1.74,ease(clamp(k*2))),.08+.04*Math.sin(Math.PI*clamp(k*2))],[lerp(CHAIR0+.33,1.7,ease(clamp(k*2-.3))),.08]];
    P.hip=hip;P.lean=lerp(.24,.03,k)+.35*Math.sin(Math.PI*k);P.feet=fw.map(f=>[f[0]-hip[0],f[1]]);P.hands=[[.2-.1*k,lerp(.66,.86,k)],[.14,lerp(.66,.88,k)]];P.headTurn=-1;return P}
  if(t<TURN_END){const k=(t-STAND_END)/(TURN_END-STAND_END);P.hip=[1.72,.93];P.lean=.03;P.f=Math.cos(Math.PI*k);P.zc=lerp(ZCH,ZWALK,k);P.feet=[[.02,.08],[-.04,.08]];P.hands=[[.06,.86],[-.02,.88]];P.headTurn=1;P.chairX=1.28;return P}
  P.f=-1;P.zc=ZWALK;P.chairX=1.28;
  if(t<WALK_END){// marcha sin deslizar: cada pie queda fijo mientras apoya
    const d=(t-TURN_END)*WALKV,L=.62,hipx=1.72-d;P.hip=[hipx,.93-.025*Math.abs(Math.sin(d/L*Math.PI))];P.lean=.08;
    const ramp=clamp(d/.35)*clamp((1.72-STOPX-d)/.35);
    P.feet=[0,1].map(j=>{const ph=((d+j*L)%(2*L))/(2*L);let fd,fy=.08;if(ph<.5){const d0=d-ph*2*L;fd=d0+L/2}else{const d0=d-(ph-.5)*2*L-L;const k=(ph-.5)*2;fd=lerp(d0+L/2,d0+2*L+L/2,ease(k));fy=.08+.11*Math.sin(Math.PI*k)}
      const lx=(fd-d);return [lerp(j?-.04:.02,lx,ramp),lerp(.08,fy,ramp)]});
    const sw=Math.sin(d/L*Math.PI)*ramp;P.hands=[[.06-.18*sw,.86+.03*Math.abs(sw)],[.06+.18*sw,.86+.03*Math.abs(sw)]];return P}
  P.hip=[STOPX,.93];P.lean=.05;P.feet=[[.06,.08],[-.06,.08]];
  const kk=ease(clamp((t-TT.knob0)/.5));const knobL=[(KNOB[0]-STOPX)*-1,KNOB[1]];P.hands=[lerp2([.06,.86],knobL,kk),[-.02,.88]];P.knob=kk>=1;
  if(t>TT.lookCloset)P.headTurn=lerp(1,-1,ease(clamp((t-TT.lookCloset)/.5)));return P}
// ---------- dibujo del personaje (perfil, con luz) ----------
const [CH,chx]=OFF(W,H);
const SKIN=[200,152,122],HOOD=[58,62,76],JEAN=[48,62,96];
function drawChar(g,K,t,P,light){const c=chx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.globalCompositeOperation='source-over';
  const s=P.f>=0?1:-1,hip=P.hip,zc=P.zc,X=(lx,y)=>{const p=K.P(hip[0]+P.f*lx,y,zc);return p?[p[0],p[1]]:[0,0]},sc=K.F/(K.P(hip[0],.9,zc)||[0,0,1])[2];
  const sh=[Math.sin(P.lean)*LN.torso,hip[1]+Math.cos(P.lean)*LN.torso],neck=[sh[0]+Math.sin(P.lean)*.07,sh[1]+.08],head=[neck[0]+.02,neck[1]+.11];
  const legs=[0,1].map(j=>{const hp=[j?-.03:.02,hip[1]],an=P.feet[j],kn=ik(hp,an,LN.th,LN.sh,kneeFwd);return {hp,kn,an}});
  const arms=[0,1].map(j=>{const sp=[sh[0]+(j?-.04:.02),sh[1]-.03],wr=P.hands[j],el=ik(sp,wr,LN.ua,LN.fa,elbowBack);return {sp,el,wr}});
  const L=(pts,w,c0,c1,c2)=>limb(c,pts.map(p=>X(p[0],p[1])),w.map(v=>v*sc),c0,c1,c2);
  const shoe=(an,dark)=>{const a=X(an[0]-.06,an[1]-.06),b=X(an[0]+.17,an[1]-.06),tp=X(an[0]+.12,an[1]+.01),bk=X(an[0]-.06,an[1]+.03);c.fillStyle=dark?'#9a9a9a':'#dedede';c.beginPath();c.moveTo(bk[0],bk[1]);c.lineTo(tp[0],tp[1]);c.quadraticCurveTo(b[0],tp[1],b[0],b[1]);c.lineTo(a[0],a[1]);c.closePath();c.fill();c.fillStyle='#202020';c.fillRect(Math.min(a[0],b[0]),a[1]-sc*.02,Math.abs(b[0]-a[0]),sc*.022)};
  const leg=(l,dk)=>{L([l.hp,l.kn,l.an],[.15,.11,.085],rgbm(JEAN,dk*.5),rgbm(JEAN,dk*1.05),rgbm(JEAN,dk*.45));shoe(l.an,dk<1)};
  const arm=(a,dk)=>{L([a.sp,a.el,a.wr],[.105,.085,.07],rgbm(HOOD,dk*.55),rgbm(HOOD,dk*1.1),rgbm(HOOD,dk*.5));const h=X(a.wr[0],a.wr[1]),e=X(a.el[0],a.el[1]);const an=Math.atan2(h[1]-e[1],h[0]-e[0]);c.save();c.translate(h[0],h[1]);c.rotate(an);c.fillStyle=rgbm(SKIN,dk*.95);c.beginPath();c.ellipse(sc*.045,0,sc*.055,sc*.038,0,0,7);c.fill();c.restore()};
  arm(arms[1],.65);leg(legs[1],.7);
  // torso: sudadera con capucha
  const tp=[X(-.11,hip[1]),X(.12,hip[1]),X(sh[0]+.13,sh[1]-.06),X(sh[0]+.04,sh[1]+.05),X(sh[0]-.13,sh[1]+.02),X(sh[0]-.15,sh[1]-.1)];const tg=c.createLinearGradient(tp[5][0],0,tp[2][0],0);tg.addColorStop(0,rgbm(HOOD,.6));tg.addColorStop(.5,rgbm(HOOD,1.15));tg.addColorStop(1,rgbm(HOOD,.75));c.fillStyle=tg;
  c.beginPath();c.moveTo(tp[0][0],tp[0][1]);tp.slice(1).forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill();
  const hd=X(sh[0]-.12,sh[1]+.02);c.fillStyle=rgbm(HOOD,.8);c.beginPath();c.ellipse(hd[0],hd[1],sc*.08,sc*.06,0,0,7);c.fill();
  const pk=[X(.0,hip[1]+.12),X(.11,hip[1]+.12),X(.11,hip[1]+.25),X(.02,hip[1]+.25)];c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=Math.max(1,sc*.008);c.beginPath();pk.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
  leg(legs[0],1);
  // cabeza de perfil (puede girarse hacia atrás)
  const ht=P.headTurn,hc=X(head[0],head[1]),r=sc*.1,fs=P.f*ht>=0?1:-1;c.save();c.translate(hc[0],hc[1]);
  const nk=X(neck[0],neck[1]);c.fillStyle=rgbm(SKIN,.8);c.fillRect(nk[0]-hc[0]-sc*.04,nk[1]-hc[1]-sc*.06,sc*.08,sc*.08);
  c.scale(fs*Math.max(.25,Math.abs(ht)),1);const hg=c.createRadialGradient(r*.3,-r*.3,r*.1,0,0,r*1.1);hg.addColorStop(0,rgbm(SKIN,1.15));hg.addColorStop(1,rgbm(SKIN,.7));c.fillStyle=hg;
  c.beginPath();c.arc(0,0,r,0,7);c.fill();c.beginPath();c.moveTo(r*.55,-r*.2);c.lineTo(r*1.12,r*.02);c.lineTo(r*.9,r*.2);c.quadraticCurveTo(r*.9,r*.75,r*.35,r*.95);c.lineTo(-r*.2,r*.9);c.closePath();c.fill();
  c.fillStyle='#1a120e';c.beginPath();c.ellipse(r*.62,-r*.1,r*.09,r*.06,0,0,7);c.fill();c.strokeStyle='#2a1a12';c.lineWidth=r*.07;c.beginPath();c.moveTo(r*.45,-r*.28);c.lineTo(r*.78,-r*.26);c.stroke();
  c.strokeStyle='rgba(90,40,30,.6)';c.lineWidth=r*.05;c.beginPath();c.moveTo(r*.68,r*.48);c.lineTo(r*.85,r*.46);c.stroke();
  c.fillStyle=rgbm(SKIN,.85);c.beginPath();c.ellipse(-r*.1,r*.02,r*.16,r*.22,0,0,7);c.fill();c.fillStyle=rgbm(SKIN,.6);c.beginPath();c.ellipse(-r*.1,r*.02,r*.07,r*.12,0,0,7);c.fill();
  c.fillStyle='#1e1612';c.beginPath();c.moveTo(-r*1.02,r*.3);c.quadraticCurveTo(-r*1.15,-r*.9,r*.15,-r*1.12);c.quadraticCurveTo(r*.85,-r*1.0,r*.9,-r*.42);c.quadraticCurveTo(r*.5,-r*.62,r*.2,-r*.5);c.quadraticCurveTo(-r*.2,-r*.45,-r*.35,-r*.1);c.quadraticCurveTo(-r*.6,r*.2,-r*1.02,r*.3);c.fill();
  if(P.headset==='head'){c.strokeStyle='#0b0b0e';c.lineWidth=r*.22;c.beginPath();c.arc(-r*.05,-r*.05,r*1.08,Math.PI*1.12,Math.PI*1.95);c.stroke();c.fillStyle='#0d0d10';c.beginPath();c.ellipse(-r*.1,r*.05,r*.34,r*.42,0,0,7);c.fill();
    c.strokeStyle='rgba(180,80,255,.95)';c.lineWidth=r*.07;c.beginPath();c.ellipse(-r*.1,r*.05,r*.26,r*.34,0,0,7);c.stroke()}
  c.restore();
  arm(arms[0],1);
  // cascos en las manos
  if(P.headset==='hands'&&P.handHS){const p=K.P(P.handHS[0],P.handHS[1]+.05,zc);if(p)headsetObj(c,p[0],p[1],sc,.0)}
  // luz: oscurecer + luz de la tele/monitor desde su lado
  c.globalCompositeOperation='source-atop';c.fillStyle=`rgba(4,4,10,${light.dark??.35})`;c.fillRect(0,0,W,H);(light.src||[]).forEach(([lx,ly,col,a])=>{const gr=c.createRadialGradient(lx,ly,10,lx,ly,sc*2.2);gr.addColorStop(0,rgba(col,a));gr.addColorStop(1,rgba(col,0));c.fillStyle=gr;c.fillRect(0,0,W,H)});
  c.globalCompositeOperation='source-over';
  // sombra de contacto bajo los pies (antes del personaje)
  g.save();g.filter='blur(5px)';g.fillStyle='rgba(0,0,0,.55)';legs.forEach(l=>{const p=K.P(hip[0]+P.f*l.an[0],0,zc);if(p&&l.an[1]<.12){g.beginPath();g.ellipse(p[0]+P.f*sc*.05,p[1],sc*.14,sc*.03,0,0,7);g.fill()}});g.restore();
  g.drawImage(CH,0,0)}
function headsetObj(c,x,y,sc,rot){c.save();c.translate(x,y);c.rotate(rot);c.strokeStyle='#0b0b0e';c.lineWidth=sc*.03;c.beginPath();c.arc(0,0,sc*.1,Math.PI*1.05,Math.PI*1.95);c.stroke();[-1,1].forEach(sd=>{c.fillStyle='#0d0d10';c.beginPath();c.ellipse(sd*sc*.1,sc*.02,sc*.035,sc*.05,0,0,7);c.fill();c.strokeStyle='rgba(180,80,255,.9)';c.lineWidth=sc*.01;c.beginPath();c.ellipse(sd*sc*.1,sc*.02,sc*.025,sc*.038,0,0,7);c.stroke()});c.restore()}

// ---------- pantallas: tele CRT con alerta de emergencia ----------
const [TVS,tvx]=OFF(640,480);
function tvScreen(t,mode){const x=tvx;x.setTransform(1,0,0,1,0,0);if(mode==='off'){x.fillStyle='#0b0d0e';x.fillRect(0,0,640,480);const gr=x.createRadialGradient(240,170,10,320,240,380);gr.addColorStop(0,'rgba(120,130,140,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,640,480);return}
  if(mode==='static'){const d=x.createImageData(160,120);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}const [c2,y2]=OFF(160,120);y2.putImageData(d,0,0);x.imageSmoothingEnabled=false;x.drawImage(c2,0,0,640,480);x.imageSmoothingEnabled=true;return}
  x.fillStyle='#0a1a8a';x.fillRect(0,0,640,480);x.fillStyle='#c41420';x.fillRect(0,26,640,64);x.fillStyle='#fff';x.font='44px VT';x.textAlign='center';x.fillText('⚠ ALERTA DE EMERGENCIA ⚠',320,72);
  x.fillStyle='#fff';x.font='30px VT';x.fillText('SISTEMA DE ALERTA LOCAL',320,124);
  const named=mode==='name';const L=named?['ATENCIÓN, ‹TU NOMBRE›:','','NO BAJES.','','ELLA NO ES TU MADRE.']:['SE HAN RECIBIDO INFORMES DE','VOCES QUE IMITAN A FAMILIARES.','','NO RESPONDAN A VOCES CONOCIDAS.','NO ABRAN PUERTAS. NO BAJEN.'];
  const n=Math.max(0,Math.floor((t-(named?TT.nameT:TT.easT))*(named?34:24)));x.font=named?'40px VT':'31px VT';let cnt=0;L.forEach((l,i)=>{const sh=l.slice(0,Math.max(0,n-cnt));cnt+=l.length;x.fillStyle=named&&i>=2?'#ffdf3a':'#ffffff';x.fillText(sh,320,190+i*(named?50:44))});
  x.fillStyle='#000';x.fillRect(0,420,640,44);x.fillStyle='#ffdf3a';x.font='28px VT';x.textAlign='left';const tk=named?'  ELLA NO ES TU MADRE  ·  NO BAJES  ·  NO RESPONDAS  ·':'  PERMANEZCAN EN SUS HABITACIONES  ·  NO RESPONDAN A VOCES CONOCIDAS  ·  NO BAJEN  ·';x.fillText(tk+tk,-((t*120)%(x.measureText(tk).width)),452);
  for(let y=0;y<480;y+=3){x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,y,640,1)}if(hash(Math.floor(t*12))>.85){const y=hash(Math.floor(t*30))*480;x.drawImage(TVS,0,y,640,30,(hash(t)-.5)*40,y,640,30)}}
TT.easT=T0('tvon')+.8;TT.nameT=T0('tvname')+.9;
function tvMode(t){if(t<TT.tvOn)return 'off';if(t<TT.tvOn+.45)return 'static';if(t>=T0('tvname')+.4&&t<T0('tvname')+.85)return 'static';return t>=T0('tvname')+.85?'name':'eas'}
const [MON,mnx]=OFF(320,180);function monScreen(t){const x=mnx;x.fillStyle='#0c1a24';x.fillRect(0,0,320,180);x.fillStyle='#1f6a5a';x.fillRect(0,120,320,60);for(let i=0;i<8;i++){x.fillStyle='#0a1210';x.beginPath();x.moveTo(i*45,120);x.lineTo(i*45+20,40+hash(i)*30);x.lineTo(i*45+40,120);x.fill()}x.fillStyle='#e9eef2';x.font='700 14px Inter';x.fillText('HOLLOW PINES',10,20)}
// ---------- el cuarto (vista lateral) ----------
const S0=sec(0,0,0,0),RZ0=-4.8,RZ1=1.2,RX0=-1.6,RX1=3.4,RH=2.6;
function quadW(Q,p,c,o={}){Q.push(Object.assign({p,c},o))}
function room(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const Q=[],tm=tvMode(t),tvOn=tm!=='off';
  const env={lights:[],amb:.035,fall:.9,fogD:0,fogC:[0,0,0],tint:[.92,.94,1.04],max:1.5};
  if(tvOn)env.lights.push({x:.6,y:1.05,z:.55,i:tm==='static'?1.4:2.1,on:.85+.15*Math.sin(t*23)*Math.sin(t*7)});
  env.lights.push({x:2.55,y:1.0,z:.55,i:.9,on:1});env.lights.push({x:1.85,y:1.7,z:1.1,i:.3,on:1});
  const doorLight=o.hall??1;env.lights.push({x:-1.5,y:.05,z:.55,i:.5*doorLight,on:1});
  // suelo de tarima, paredes y techo
  for(let x=RX0;x<RX1;x+=1)for(let z=RZ0;z<RZ1-1e-6;z+=.6){quadW(Q,[[x,0,z+.6],[x+1,0,z+.6],[x+1,0,z],[x,0,z]],[86,62,44],{f:(g,K,it,q)=>{if(it.d>7)return;g.strokeStyle='rgba(25,15,8,.5)';g.lineWidth=1.2;g.beginPath();for(let xx=q.p[0][0];xx<q.p[1][0];xx+=.18){const a=K.P(xx,0,q.p[2][2]),b=K.P(xx,0,q.p[0][2]);if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}})}
  for(let x=RX0;x<RX1;x+=1)quadW(Q,[[x,0,RZ1],[x,RH,RZ1],[x+1,RH,RZ1],[x+1,0,RZ1]],[42,46,54]);
  for(let z=RZ0;z<RZ1-1e-6;z+=.6){quadW(Q,[[RX0,0,z],[RX0,RH,z],[RX0,RH,z+.6],[RX0,0,z+.6]],[40,44,52]);quadW(Q,[[RX1,0,z+.6],[RX1,RH,z+.6],[RX1,RH,z],[RX1,0,z]],[40,44,52])}
  for(let x=RX0;x<RX1;x+=1)quadW(Q,[[x,RH,RZ0],[x+1,RH,RZ0],[x+1,RH,RZ1],[x,RH,RZ1]],[34,36,42]);
  // zócalo
  lineItem(Q,[[RX0,.05,RZ1-.01],[.9,.05,RZ1-.01],[RX1,.05,RZ1-.01]],[200,200,196],.02);
  // puerta (pared izquierda) con luz del pasillo por debajo y la sombra de unos pies
  const DP=[[RX0+.01,2.05,1.0],[RX0+.01,2.05,.1],[RX0+.01,0,1.0],[RX0+.01,0,.1]];
  quadW(Q,[DP[0],DP[1],DP[3],DP[2]],[0,0,0],{a:0,bias:.05,f:(g,K,it)=>{texQuad(g,K,DP,300,690,x=>{x.fillStyle='#5a4130';x.fillRect(0,0,300,690);x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=6;x.strokeRect(30,40,240,260);x.strokeRect(30,360,240,280);x.fillStyle='#2a1a10';x.fillRect(0,0,300,14);x.fillRect(0,0,14,690);x.fillRect(286,0,14,690)});
    const kb=K.P(KNOB[0]+.03,KNOB[1],KNOB[2]);if(kb){const sc=K.F/kb[2];g.fillStyle='#c9a659';g.beginPath();g.ellipse(kb[0],kb[1],sc*.035,sc*.03,0,0,7);g.fill();g.fillStyle='rgba(255,240,200,.6)';g.beginPath();g.arc(kb[0]-sc*.01,kb[1]-sc*.01,sc*.01,0,7);g.fill()}
    const a=K.P(RX0+.02,.0,1.0),b=K.P(RX0+.02,.0,.1),c2=K.P(RX0+.02,.02,.1),d=K.P(RX0+.02,.02,1.0);if(a&&b&&c2&&d){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,190,110,${.85*doorLight})`;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.lineTo(d[0],d[1]);g.fill();
      const m=K.P(RX0+.05,0,.55);if(m)glowAt(g,m[0],m[1],K.F*.9/m[2],[255,180,100],.35*doorLight);g.restore();
      if(o.feet){const ph=o.feet;g.fillStyle='rgba(0,0,0,.85)';[.35,.7].forEach(zz=>{const zz2=zz+Math.sin(t*1.2+zz*9)*.03*ph,p0=K.P(RX0+.02,.0,zz2),p1=K.P(RX0+.02,.02,zz2+.12);if(p0&&p1)g.fillRect(Math.min(p0[0],p1[0]),p1[1],Math.abs(p1[0]-p0[0])+2,p0[1]-p1[1]+1)})}}}});
  // armario (pared del fondo), con la puerta derecha entreabierta
  const CL=[-.75,-.05],CY=2.1;quadW(Q,[[CL[0],0,RZ1-.02],[CL[0],CY,RZ1-.02],[CL[1],CY,RZ1-.02],[CL[1],0,RZ1-.02]],[0,0,0],{a:0,bias:.05,f:(g,K,it)=>{
    const P=tq4([CL[0],CY,RZ1-.02],[CL[1],CY,RZ1-.02],[CL[0],0,RZ1-.02]);texQuad(g,K,P,280,840,x=>{x.fillStyle='#6b5340';x.fillRect(0,0,280,840);x.fillStyle='#030303';x.fillRect(138,8,(o.gap??22),824);x.strokeStyle='rgba(30,18,10,.6)';x.lineWidth=5;x.strokeRect(14,20,118,800);x.strokeRect(148+(o.gap??22)*.2,20,118,800);x.fillStyle='#c9a659';x.fillRect(120,420,8,30);x.fillRect(152+(o.gap??22),420,8,30)},{L:clamp(it.L*1.3+.15,0,1),fk:0,fc:[0,0,0]});
    if(o.mom){const gx=CL[0]+(138+(o.gap??22)*.5)/280*(CL[1]-CL[0]);const e=K.P(gx,1.56,RZ1-.03);if(e){const sc=K.F/e[2];g.fillStyle=`rgba(235,230,215,${o.mom})`;g.shadowColor='#fff';g.shadowBlur=sc*.02;g.beginPath();g.ellipse(e[0]-sc*.012,e[1],sc*.009,sc*.006,0,0,7);g.fill();g.beginPath();g.ellipse(e[0]+sc*.03,e[1]+sc*.002,sc*.009,sc*.006,0,0,7);g.fill();g.shadowBlur=0;
      for(let k=0;k<4;k++){const f=K.P(gx+.02,1.2-k*.04,RZ1-.04);if(!f)continue;const curl=Math.sin(t*1.5+k)*.008*o.mom;g.fillStyle=`rgba(214,198,184,${o.mom})`;g.beginPath();g.ellipse(f[0]+sc*(.02+curl),f[1],sc*.034,sc*.014,0,0,7);g.fill();g.fillStyle=`rgba(120,90,80,${o.mom*.7})`;g.beginPath();g.ellipse(f[0]+sc*(.045+curl),f[1],sc*.008,sc*.009,0,0,7);g.fill()}
      glowAt(g,e[0],e[1],sc*.25,[200,210,230],.12*o.mom)}}}});
  // mueble con la tele CRT
  cube(Q,S0,.15,1.05,0,.68,.72,1.18,[60,44,34]);cube(Q,S0,.3,.9,.68,1.22,.75,1.15,[30,30,32]);
  const TP=[[.36,1.17,.745],[.84,1.17,.745],[.36,.74,.745],[.84,.74,.745]];quadW(Q,[TP[0],TP[1],TP[3],TP[2]],[0,0,0],{a:0,bias:.3,f:(g,K)=>{tvScreen(t,tm);texQuad(g,K,TP,640,480,x=>x.drawImage(TVS,0,0),false);if(tvOn){const c=K.P(.6,.95,.745);if(c)glowAt(g,c[0],c[1],K.F*1.2/c[2],tm==='static'?[200,210,220]:[70,110,255],.3)}}});
  // ventana con lluvia
  const WP=[[1.35,2.15,RZ1-.01],[2.3,2.15,RZ1-.01],[1.35,1.25,RZ1-.01],[2.3,1.25,RZ1-.01]];quadW(Q,[WP[0],WP[1],WP[3],WP[2]],[0,0,0],{a:0,bias:.05,f:(g,K)=>texQuad(g,K,WP,200,190,x=>{x.fillStyle='#07101c';x.fillRect(0,0,200,190);for(let i=0;i<25;i++){x.fillStyle=`rgba(255,${200+hash(i)*40|0},120,${.3+hash(i*3)*.5})`;x.fillRect(hash(i*7)*200,100+hash(i*5)*80,3,4)}x.strokeStyle='rgba(190,210,230,.35)';for(let i=0;i<30;i++){const yy=(hash(i*9)*190+t*150)%190,xx=hash(i*13)*200;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-2,yy+12);x.stroke()}x.strokeStyle='#1a1a20';x.lineWidth=8;x.strokeRect(0,0,200,190);x.beginPath();x.moveTo(100,0);x.lineTo(100,190);x.stroke()},false)});
  // escritorio con monitor, teclado y tira LED
  cube(Q,S0,2.0,3.3,.72,.76,.2,1.05,[30,30,34]);[[3.24,.22],[2.02,.98],[3.24,.98]].forEach(([x,z])=>cube(Q,S0,x,x+.05,0,.72,z,z+.05,[20,20,24]));const QF=[];cube(QF,S0,2.02,2.07,0,.72,.22,.27,[20,20,24]);
  cube(Q,S0,2.62,2.68,.76,1.02,.55,.65,[16,16,18]);cube(Q,S0,2.6,2.66,.95,1.32,.3,.95,[12,12,14]);
  const MP=[[2.595,1.3,.33],[2.595,1.3,.92],[2.595,.97,.33],[2.595,.97,.92]];quadW(Q,[MP[0],MP[1],MP[3],MP[2]],[0,0,0],{a:0,bias:.2,f:(g,K)=>{monScreen(t);texQuad(g,K,MP,320,180,x=>x.drawImage(MON,0,0),false)}});
  cube(Q,S0,2.08,2.36,.76,.785,.45,.75,[14,14,16]);cube(Q,S0,2.3,2.36,.76,.79,.8,.86,[14,14,16]);
  lineItem(Q,[[2.0,.74,1.05],[2.65,.74,1.05],[3.3,.74,1.05]],'rgba(190,80,255,1)',.012,{raw:1});
  // cascos sobre el escritorio
  if(o.hsDesk){const p=[2.42,.8,.6];quadW(Q,[p,p,p],[0,0,0],{a:0,bias:.3,f:(g,K)=>{const a=K.P(...p);if(a)headsetObj(g,a[0],a[1],K.F/a[2],.15)}})}
  const K=cam3(cam);drawWorld(g,K,Q,env);room.QF=QF;room.env=env;return K}
// silla gamer de perfil (ruedas en el suelo)
function chair(g,K,cx,zc){const P=(x,y)=>K.P(x,y,zc);const c=P(cx,.1);if(!c)return;const sc=K.F/c[2];
  g.save();g.filter='blur(5px)';g.fillStyle='rgba(0,0,0,.5)';const sh=P(cx,0);g.beginPath();g.ellipse(sh[0],sh[1],sc*.36,sc*.05,0,0,7);g.fill();g.restore();
  g.strokeStyle='#0c0c0e';g.lineCap='round';g.lineWidth=sc*.045;[-.3,-.05,.28].forEach(dx=>{const w=P(cx+dx,.06);g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(w[0],w[1]);g.stroke();const wh=P(cx+dx,.03);g.fillStyle='#050506';g.beginPath();g.arc(wh[0],wh[1],sc*.03,0,7);g.fill()});
  const a=P(cx,.12),b=P(cx,.44);g.lineWidth=sc*.05;g.strokeStyle='#26262c';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
  const s0=P(cx-.26,.5),s1=P(cx+.24,.43);g.fillStyle='#16161a';rr(g,s0[0],s0[1],s1[0]-s0[0],s1[1]-s0[1],sc*.03);g.fill();g.fillStyle='#a8141f';g.fillRect(s0[0],s1[1]-sc*.015,s1[0]-s0[0],sc*.012);
  const bb=P(cx-.25,.5),bt=P(cx-.36,1.4),bt2=P(cx-.22,1.4),bb2=P(cx-.12,.5);g.fillStyle='#141418';g.beginPath();g.moveTo(bb[0],bb[1]);g.lineTo(bt[0],bt[1]);g.quadraticCurveTo((bt[0]+bt2[0])/2,bt[1]-sc*.04,bt2[0],bt2[1]);g.lineTo(bb2[0],bb2[1]);g.fill();
  g.strokeStyle='#a8141f';g.lineWidth=sc*.015;g.beginPath();g.moveTo(bb2[0],bb2[1]);g.lineTo(bt2[0],bt2[1]);g.stroke();const ar0=P(cx-.15,.68),ar1=P(cx+.15,.68),ap=P(cx,.5);g.strokeStyle='#101014';g.lineWidth=sc*.03;g.beginPath();g.moveTo(ap[0],ap[1]);g.lineTo(ap[0],ar0[1]);g.moveTo(ar0[0],ar0[1]);g.lineTo(ar1[0],ar1[1]);g.stroke()}

// ---------- escenas ----------
function shot(g,t,cam,o={}){const ps=pose(t);const K=room(g,t,cam,Object.assign({hsDesk:ps.headset==='desk'},o));if(!o.noChar){chair(g,K,ps.chairX,ZCH);
    const src=[];const tm=tvMode(t);if(tm!=='off'){const p=K.P(.6,.95,.745);if(p)src.push([p[0],p[1],tm==='static'?[220,225,235]:[80,120,255],.26])}const m=K.P(2.6,1.1,.6);if(m&&ps.f>0)src.push([m[0],m[1],[90,200,255],.22]);const d=K.P(RX0,.1,.55);if(d&&t>T0('call'))src.push([d[0],d[1],[255,170,90],.22]);
    drawChar(g,K,t,ps,{dark:.2,src})}
  drawWorld(g,K,room.QF,room.env);
  if(o.rain!==false){}return K}
const camW=(t,x=.7,z=-3.5)=>({x:x+Math.sin(t*.3)*.04,y:1.3+Math.sin(t*.9)*.01,z,yaw:Math.sin(t*.25)*.01,pitch:-.05,F:900});
const SC={
 cold:(g,t,ks)=>room(g,t,{x:.5-ks*.08,y:1.15,z:.55,yaw:-Math.PI/2+Math.sin(t*.4)*.01,pitch:-.06,F:820},{feet:1,hall:1}),
 game:(g,t,ks)=>shot(g,t,{x:1.55,y:1.25,z:-2.2+ks*.12,yaw:.02,pitch:-.05,F:900}),
 tvon:(g,t,ks)=>shot(g,t,camW(t,.95,-3.2)),
 phones:(g,t,ks)=>shot(g,t,{x:1.9,y:1.32,z:-.95,yaw:-.06,pitch:-.04,F:950}),
 eas:(g,t,ks)=>room(g,t,{x:.6,y:.96,z:.28-ks*.01,yaw:Math.sin(t*.4)*.01,pitch:0,F:900}),
 call:(g,t,ks)=>shot(g,t,camW(t,.15,-3.9)),
 stand:(g,t,ks)=>shot(g,t,camW(t,sm(.9,-.05,(ks-.6)/2.6),-3.4)),
 knob:(g,t,ks)=>shot(g,t,{x:-.15,y:1.25,z:-1.45,yaw:-.32,pitch:-.05,F:900}),
 closet:(g,t,ks)=>room(g,t,{x:-1.02,y:1.5,z:.32,yaw:.5+Math.sin(t*.5)*.01,pitch:-.03,F:900},{mom:clamp((ks-.6)/1.2),gap:26}),
 tvname:(g,t,ks)=>room(g,t,{x:.6,y:.96,z:.28,yaw:0,pitch:0,F:900}),
 end:(g,t,ks)=>shot(g,t,{x:.3-ks*.05,y:1.3,z:-3.3+ks*.18,yaw:-.08,pitch:-.05,F:900},{mom:.85,gap:26,hall:.7+.3*Math.sin(t*9)})};
window.NOZOOM=['eas','tvname','closet'];
window.GLITCH=(t,L,k)=>{if(t>TT.tvOn&&t<TT.tvOn+.3)return .5;if(L.scene==='tvname'&&k>.4&&k<.85)return .5;return 0};
window.EXTRA_CUES=[[0,'zone',{kind:'room',end:TL.dur}],[TT.tvOn,'staticb',{end:TT.tvOn+.45}],[TT.tvOn+.45,'eas',{end:TT.tvOn+2.2}],[TT.ph0+.4,'click'],[TT.ph0+1.3,'click'],
  [TT.momCall,'wav',{file:'w/m1/mom_call.wav',gain:.9,pan:-.6}],[TT.momCall+.2,'heart',{end:TE('call')+1,bpm0:70,bpm1:110}],[ST+.3,'creak'],[TURN_END,'steps',{end:WALK_END,rate:1/.44*1}],[TT.knob0+.4,'click'],
  [TT.whisper,'wav',{file:'w/m1/mom_whisper.wav',gain:1.0,pan:.5}],[T0('tvname')+.4,'staticb',{end:T0('tvname')+.85}],[T0('tvname')+.85,'eas',{end:T0('tvname')+2.6}],[T0('end')+3.5,'wav',{file:'w/m1/mom_call2.wav',gain:.8,pan:-.6}],[0.6,'steps',{end:3.4,rate:1.1}]];
