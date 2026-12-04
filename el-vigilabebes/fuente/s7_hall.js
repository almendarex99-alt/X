// ================== EL PASILLO ==================
const HX0=-4.3,HX1=4.2,HZ1=3.0,HH=2.4,HDZ=[1.7,2.6],HAZ=2.15;
const doorAng=t=>t<LT(13)+1.15?1.45:t<LT(13)+1.7?1.45*(1-ease((t-LT(13)-1.15)/.55)):0;
function hallSet(g,t,cam,o={}){const Q=[],hx=o.hx??0;
  const env={lights:[],amb:.05,fall:.55,tint:[.9,.98,1.12],max:1.2};env.lights.push({x:-.4,y:1.85,z:2.8,i:.55,on:1});env.lights.push({x:1.9,y:.3,z:2.9,i:.28,on:1});env.lights.push({x:hx,y:1.3,z:1.9,i:.4,on:1});
  floorWalls(Q,HX0,HX1,0,HZ1,HH,{floorF:plankF,floor:[112,82,58],wall:[100,96,108],ceil:[64,62,68],noLeft:1,noRight:1});
  quadW(Q,[[HX0,.01,HZ1-.005],[HX0,.11,HZ1-.005],[HX1,.11,HZ1-.005],[HX1,.01,HZ1-.005]],[60,52,46],{bias:.05});
  // pared del fondo del pasillo: puertas cerradas, cuadros y una lámpara de pared
  for(const [a,b] of [[-2.2,-1.3],[.2,1.1],[2.6,3.5]]){const P=[[a,2.05,HZ1-.012],[b,2.05,HZ1-.012],[a,0,HZ1-.012],[b,0,HZ1-.012]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.06,f:(g2,K,it)=>texQuad(g2,K,P,180,410,x=>doorTex(x,'#cfc8b8'),{L:clamp((it.L||.3)*1.15+.04,0,1.1),fk:0,fc:[0,0,0]})})}
  [[-.9,1.9],[1.5,1.8],[-3.3,1.85]].forEach(([cx,cy],i)=>{const P=[[cx-.28,cy+.2,HZ1-.012],[cx+.28,cy+.2,HZ1-.012],[cx-.28,cy-.2,HZ1-.012],[cx+.28,cy-.2,HZ1-.012]];Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.06,f:(g2,K,it)=>texQuad(g2,K,P,280,200,x=>{x.fillStyle='#2a2018';x.fillRect(0,0,280,200);x.fillStyle=['#8aa4b8','#c8a874','#9ab890'][i];x.fillRect(14,14,252,172);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(110+i*30,120,40,0,7);x.fill();x.fillRect(150,90,70,80)},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})})});
  Q.push({p:[[-.4,1.85,HZ1-.02],[-.35,1.85,HZ1-.02],[-.35,1.75,HZ1-.02]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(-.38,1.8,HZ1-.03);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#e8d8b8';g2.fillRect(p[0]-sc*.04,p[1]-sc*.05,sc*.08,sc*.1);glowAt(g2,p[0],p[1],sc*.9,[255,210,140],.3)}});
  // alfombra de pasillo y una lamparita enchufada junto al suelo
  const RP=[[-2.6,.008,1.6],[2.8,.008,1.6],[-2.6,.008,2.7],[2.8,.008,2.7]];Q.push({p:[RP[0],RP[1],RP[3],RP[2]],c:[0,0,0],a:0,bias:-.2,f:(g2,K,it)=>texQuad(g2,K,RP,540,110,x=>{x.fillStyle='#6a3a3a';x.fillRect(0,0,540,110);x.strokeStyle='#caa87a';x.lineWidth=6;x.strokeRect(10,10,520,90)},{L:clamp((it.L||.3)*1.1,0,1.1),fk:0,fc:[0,0,0]})});
  Q.push({p:[[1.8,.3,HZ1-.02],[1.85,.3,HZ1-.02],[1.85,.2,HZ1-.02]],c:[0,0,0],a:0,bias:.3,f:(g2,K)=>{const p=K.P(1.82,.28,HZ1-.03);if(!p)return;const sc=K.F/p[2];g2.fillStyle='#bfe0ff';g2.beginPath();g2.arc(p[0],p[1],sc*.035,0,7);g2.fill();glowAt(g2,p[0],p[1],sc*.8,[150,200,255],.35)}});
  // extremo izquierdo: la puerta del cuarto de Lía (se abre hacia el pasillo)
  wallXs(Q,HX0,0,HDZ[0],0,HH,[100,96,108]);wallXs(Q,HX0,HDZ[1],HZ1,0,HH,[100,96,108]);wallXs(Q,HX0,HDZ[0],HDZ[1],2.05,HH,[100,96,108]);
  const wcenter=hingedDoor(Q,{hx:HX0,hz:HDZ[1],w:HDZ[1]-HDZ[0],plane:'x',out:-1,a:doorAng(t),col:'#d8d2c2',behind:[12,14,28],behind2:[6,8,16],knobSide:true});
  const K=cam3(cam);drawWorld(g,K,Q,env);return {K,env}}
const HALC=Object.assign({},NARR,{surf:'wood'});
const HAL=mkChar(HALC,{x:3.7,z:HAZ,hy:.93,f:-1,lean:.12,head:1,tilt:0,feet:[[3.68,.08],[3.76,.08]],hands:[L0(.06,.86),{l:[.3,1.1],keep:1}],item:null,hs:'none',light:0},[
 // línea 7: corre por el pasillo hacia el cuarto con el monitor en la mano (la lejana)
 {t:T_HALL,walk:{to:-3.0,z:HAZ,v:3.1,surf:'wood'}},
 // línea 13: sale de espaldas con Lía contra el pecho (antebrazo cercano bajo ella) y el monitor delante; como tiene las dos manos ocupadas, cierra la puerta con el pie
 {t:LT(13)-.05,dur:.02,set:{x:-4.25,z:HAZ,f:-1,hy:.93,lean:.06,feet:[[-4.2,.08],[-4.3,.08]],hands:[L0(.27,1.0),L0(.47,1.3)]}},
 {t:LT(13)+.05,dur:.3,step:1,set:{x:-3.95,feet:[[-3.9,.08],[-4.0,.08]]},snd:STP},{t:LT(13)+.4,dur:.3,step:1,set:{x:-3.65,feet:[[-3.6,.08],[-3.7,.08]]},snd:STP},
 {t:LT(13)+.75,dur:.3,step:1,set:{x:-3.35,feet:[[-3.3,.08],[-3.4,.08]]},snd:[[.2,'step',{surf:'wood',soft:1}]]},
 // levanta el pie cercano hasta la hoja de la puerta y la empuja hasta que encaja
 {t:LT(13)+1.05,dur:.28,set:{x:-3.42,lean:-.04,feet:[[-3.62,.3],[-3.36,.08]]}},
 {t:LT(13)+1.33,dur:.34,set:{x:-3.56,lean:-.08,feet:[[-4.12,.32],[-3.4,.08]]}},
 {t:LT(13)+1.8,dur:.35,set:{x:-3.52,lean:.05,feet:[[-3.62,.08],[-3.44,.08]]},snd:[[.3,'step',{surf:'wood',soft:1}]]},
 {t:LT(13)+2.2,dur:.5,set:{lean:.04,tilt:.12,hands:[L0(.27,1.0),L0(.45,1.34)]}}]);
const halScared=t=>t>=T_HALL;

// ================== EL NARRADOR SOBRE EL TABURETE (amanecer) ==================
const TAPC=Object.assign({},NARR,{surf:'wood'});
const TSTX=2.18,TSTZ=.4,STH=.45;
const stripAt=[LT(14)+1.55,LT(14)+2.15,LT(14)+2.75],tapeN=t=>stripAt.filter(a=>t>=a+.35).length;
const TAP=mkChar(TAPC,{x:TSTX,z:TSTZ,hy:.93+STH,f:1,lean:.06,head:1,tilt:-.22,feet:[[TSTX+.07,STH+.08],[TSTX-.05,STH+.08]],hands:[W0(TSTX+.3,1.9),W0(TSTX+.12,1.55)],item:null,hs:'none',light:0},[
 // sube al taburete, alcanza la cámara y va tapando los LED con tiras de cinta
 {t:LT(14)+.5,dur:.7,set:{lean:.12,tilt:-.3,hands:[W0(TSTX+.22,2.1),null]}},{t:stripAt[0]-.3,dur:.3,set:{hands:[W0(TSTX+.24,2.22),null]}},{t:stripAt[0]+.2,dur:.18,set:{hands:[W0(TSTX+.24,2.18),null]}},
 {t:stripAt[1]-.3,dur:.3,set:{hands:[W0(TSTX+.25,2.24),null]}},{t:stripAt[1]+.2,dur:.18,set:{hands:[W0(TSTX+.25,2.2),null]}},
 {t:stripAt[2]-.3,dur:.3,set:{hands:[W0(TSTX+.24,2.14),null]}},{t:stripAt[2]+.2,dur:.18,set:{hands:[W0(TSTX+.24,2.19),null]}},{t:T_TAPE-.15,dur:.2,set:{hands:[W0(TSTX+.24,2.2),null]}},
 {t:T_TAPE+.15,dur:.5,set:{lean:.04,tilt:.05,hands:[W0(TSTX+.12,1.56),W0(TSTX+.1,1.5)]}}]);

// ================== FOTOGRAMA 3D + RECORTES ==================
const [CB,cbx]=OFF(W,H);
const CAMK={x:.3,y:1.45,z:.5,yaw:0,pitch:-.2,F:1000},CAMKW={x:.4,y:1.75,z:-1.0,yaw:.33,pitch:-.2,F:620};
const CAMN={x:.3,y:1.55,z:-.7,yaw:0,pitch:-.12,F:640};
const nurMode=t=>t<T_LON?'dark':t<T_LOFF?'lit':t<LT(14)?'dark':'dawn';
function overlayMonitor(g,K,st,t,o={}){const h=st.hands[1].w,p=K.P(h[0],h[1],st.z);if(!p)return;const sc=K.F/p[2],ws=sc*.17/520;
  const lit=o.lit??1;drawMon(g,p[0]+(o.dx||0)*sc,p[1]-ws*(o.up??95),ws,{feed:window.__feedCur,lvl:monLevel(t),glow:.9,lit,rot:o.rot||0});
  // dedos que lo sujetan
  g.fillStyle=rgbm(SKIN,.8*lit+.2);g.beginPath();g.ellipse(p[0]-ws*30,p[1]-ws*10,ws*66,ws*36,-.15,0,7);g.fill();g.fillStyle=rgbm(SKIN,.65*lit+.15);for(let i=0;i<3;i++){g.beginPath();g.ellipse(p[0]-ws*120+i*ws*8,p[1]+ws*(15+i*34),ws*42,ws*17,.1,0,7);g.fill()}}
function babyCarry(t){return ease(clamp((t-T_LIFT)/.65))}
// Lía en brazos: el sprite tiene la cabeza en el extremo +x; de cara a la derecha se refleja y siempre queda con la cabeza hacia el hombro
function overlayBundle(g,K,st,t,o={}){const f=st.f,hip=st.x,lit=o.lit??1;let cx,cy,cz,ang=o.ang??-1.25;
  if(o.mode==='crib'){const k2=babyCarry(t);cx=lerp(1.0,hip+f*.2,k2);cy=lerp(.66,1.18,k2)+Math.sin(Math.PI*k2)*.12;cz=lerp(3.0,st.z,k2);ang=lerp(0,-1.25,k2)}
  else{cx=hip+f*(o.dx??.2);cy=o.cy??1.18;cz=st.z}
  const p=K.P(cx,cy,cz);if(!p)return;const sc=K.F/p[2];
  g.save();g.translate(p[0],p[1]);g.scale(f>0?-1:1,1);bundleDraw(g,0,0,sc,ang,{lit,eyes:o.eyes??0,fx:0});g.restore()}
// ----- kitchen / nursery / hall / tape frames -----
function kitFrame(t,cam,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);irFeed(t,{});const cm=hh(t,cam,o.hhA??.22);
  const r=kitchenSet(cbx,t,cm,o),K=r.K;const st=charState(KIT,t,{breath:1});st.scared=kitScared(t);
  const night=r.night,mon=r.mon,gl=night&&(t<T_TAPE||t>=LT(16));
  drawPerson(cbx,K,st,NAR,{dark:night?.5:.28,src:lsrc(K,[[MONX,1.05,MONZ-.15,[110,255,150],gl?.42:.12],[.55,1.9,2.9,[255,200,130],t<LT(2)?.34:0],[-.7,1.7,3.7,[130,170,255],night?.14:.05]]),elb:t>=LT(16)-.05?[1,0]:null,mid:t>=LT(16)-.05?liaHook({t,lit:1.1,backHand:1,eyes:t>=LT(17)+.05?2:0,smile:ease(clamp((t-(LT(17)+1.5))/1.8))}):null},t);
  drawWorld(cbx,K,r.QF,r.env);
  if(mon.mode==='hand')overlayMonitor(cbx,K,st,t,{lit:night?.9:1});
  r.st=st;return K}
function nurFrame(t,cam,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);irFeed(t,{});const cm=hh(t,cam,o.hhA??.18),mode=o.mode||nurMode(t);
  const r=nurseryWorld(cbx,t,cm,{mode,tape:tapeN(t),stool:o.stool}),K=r.K;let st=null;
  if(o.who==='tap'){st=charState(TAP,t,{breath:1});st.scared=false;
    // taburete
    drawPerson(cbx,K,st,TAPC,{dark:.2,src:lsrc(K,[[1.4,1.2,.6,[255,190,130],.3]])},t);
    // rollo de cinta en la mano libre
    const h=st.hands[1].w,p=(h[0]-st.x)*st.f>.17?K.P(h[0],h[1],st.z):null;if(p){const sc=K.F/p[2];cbx.fillStyle='#111';cbx.beginPath();cbx.arc(p[0]+sc*.02,p[1],sc*.04,0,7);cbx.fill();cbx.fillStyle='#8a8a90';cbx.beginPath();cbx.arc(p[0]+sc*.02,p[1],sc*.018,0,7);cbx.fill()}}
  else if(t<T_LIFT+2.6){st=charState(NUR,t,{breath:1});st.scared=nurScared(t);const dark=mode==='lit'?.2:.55;
    drawPerson(cbx,K,st,NURC,{dark,src:lsrc(K,[[st.hands[1].w[0],st.hands[1].w[1],st.z,[110,255,150],mode==='lit'?.1:.5],[2.1,.4,3.4,[255,170,90],.12],[.5,2.3,1.9,[255,226,160],mode==='lit'?.3:0]]),elb:t>=T_LIFT+.3?[1,0]:null,mid:t>=LIA_X0?liaHook({t,k:babyCarry(t),lit:1.15,alpha:liaMix(t)}):null},t);
    drawWorld(cbx,K,r.QF,r.env);
    const nz=nurMonVisible(t);if(nz)overlayMonitor(cbx,K,st,t,{lit:mode==='lit'?1:.95});
    r.st=st;return K}
  drawWorld(cbx,K,r.QF,r.env);
  if(o.who==='tap'){/* nada más */}
  return K}
const nurMonVisible=t=>t>=LT(8)-.1&&t<T_LIFT+2.6;
function hallFrame(t,cam,o={}){cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);irFeed(t,{});const st0=charState(HAL,t,{breath:1});const cm=hh(t,cam,o.hhA??.2);cm.x+=o.cx??0;
  const r=hallSet(cbx,t,cm,{hx:st0.x}),K=r.K;const st=st0;st.scared=true;
  drawPerson(cbx,K,st,HALC,{dark:.5,src:lsrc(K,[[st.hands[1].w[0],st.hands[1].w[1],st.z,[110,255,150],.55],[-.4,1.85,2.8,[255,210,140],.2]]),elb:t>=LT(13)-.05?[1,0]:null,mid:t>=LT(13)-.05?liaHook({t,lit:1.15}):null},t);
  drawWorld(cbx,K,r.QF||[],r.env);
  overlayMonitor(cbx,K,st,t,{lit:.95});
  r.st=st;return K}
function camLook(g,o={}){g.save();g.translate(W/2,H/2);const z=o.zoom||1;g.scale(z,z);const cx=clamp(o.cx??W/2,W/(2*z),W-W/(2*z)),cy=clamp(o.cy??H/2,H/(2*z),H-H/(2*z));g.translate(-cx,-cy);g.filter=`contrast(1.08) saturate(.95) brightness(${o.br??1.2})`;g.drawImage(CB,0,0);g.filter='none';g.restore()}
function zshotG(g,t,ks,frame,cam,P0,z0,z1,dur,P1,o={}){const K=frame(t,cam,o),k=ease(clamp(ks/dur)),P=P1?P0.map((v,i)=>lerp(v,P1[i],k)):P0,p=K.P(...P);g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,{zoom:lerp(z0,z1,k),cx:p?p[0]:W/2,cy:p?p[1]:H/2,br:o.br})}
const charP=(C,t,y=1.0)=>{const st=evalChar(C,t);return [st.x,y,st.z]};
