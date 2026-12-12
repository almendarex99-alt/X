// ================== LA GENTE DE LA VERBENA: ropa de verano del 98, parejas de pasodoble, los que miran, los que no pueden parar ==================
const SKINS=[[214,180,154],[200,166,140],[226,194,170],[190,152,126],[206,172,148],[218,186,160]];
const HAIRC=['#1a1410','#2b1f17','#3a2a1c','#14110e','#4a3420','#231a12'];
const MTOP=[[226,224,216],[150,176,206],[220,206,150],[52,92,72],[40,50,82],[172,52,48],[192,172,132],[112,42,62],[236,236,230],[92,112,142],[200,120,60],[180,190,200]];
const MPANT=[[50,50,56],[62,82,122],[172,152,112],[112,112,114],[40,40,44],[84,70,56]];
const WDRESS=[[182,40,52],[40,52,92],[226,222,212],[222,192,72],[212,122,142],[34,34,38],[62,122,82],[122,62,132],[232,152,92],[200,200,220],[150,40,40],[90,150,200]];
function mkCfg(i,o={}){const h=k=>hash(i*7.31+k*1.97+.123);const fem=o.fem??(h(1)>.5),old=o.old??(h(2)>.8);
  const b={s:(fem?.92:.97)+h(3)*.08,skin:SKINS[(h(4)*SKINS.length)|0],hair:old?(h(5)>.5?'#8a847c':'#b0aaa2'):HAIRC[(h(5)*HAIRC.length)|0],kind:'civ',hairF:.035,hairU:.05,hairR:.98,fem,old};
  if(fem){const d=old?[32,32,36]:WDRESS[(h(6)*WDRESS.length)|0];return Object.assign(b,{top:d,gown:d,pants:b.skin,shoe:old?[30,28,26]:null,sleeve:old||h(7)>.6?'long':'short',thin:.84,hairF:.05,hairU:.05,hairR:1.0},o.cfg||{})}
  return Object.assign(b,{top:old?[70,70,74]:MTOP[(h(6)*MTOP.length)|0],pants:old?[44,44,48]:MPANT[(h(8)*MPANT.length)|0],shoe:[34,30,28],sleeve:h(7)>.55?'long':'short'},o.cfg||{})}
const ELLA24=Object.assign({},ELLA,{s:.94,skin:[222,190,166],top:[34,150,152],gown:[34,150,152],pants:[222,190,166],shoe:[30,28,30],sleeve:'short',thin:.84,hair:'#2a1c12'});   // la mujer: vestido turquesa
const MUSIC=Object.assign({},YO,{top:[200,28,36],pants:[24,24,28],shoe:[16,16,16],sleeve:'long'});                                                                   // los músicos: camisa roja
// ---------- el ritmo ----------
const BPM_PD=118;            // el pasodoble
const BPM_ST=104;            // los pies, a las cuatro (todos a la vez)
const beatPh=(t,bpm)=>t*bpm/60*TAU;
// ---------- posturas ----------
// local → mundo alrededor de (x,z) mirando a yaw
const LW=(x,z,yaw)=>{const R=[Math.cos(yaw),0,-Math.sin(yaw)],F=[Math.sin(yaw),0,Math.cos(yaw)];return (a,b,y)=>[x+R[0]*a+F[0]*b,y,z+R[2]*a+F[2]*b]};
// el baile que no se puede parar: k = cuánto (0 = de pie), u = el ritmo propio o el de todos (unison), arms: 'up', 'limp', 'reach', 'clutch'
function madPose(x,z,yaw,cfg,t,seed,o={}){if(o.trance)return trancePose(x,z,yaw,cfg,t,seed,o);const s=cfg.s,k=o.k??1,ph=o.unison?beatPh(t,o.bpm||BPM_ST)/2+(o.off||0):beatPh(t,o.bpm||(96+hash(seed)*40))/2+seed*TAU;
  const sw=Math.sin(ph),jerk=hash(Math.floor(t*3.3+seed*7))>.82?(hash(Math.floor(t*3.3)*1.7+seed)-.5)*.5*k:0;
  const sx=.07*k*sw,P=standP(x,z,yaw,{s});const L=LW(x,z,yaw);
  const R=[Math.cos(yaw),0,-Math.sin(yaw)];P.x+=R[0]*sx;P.z+=R[2]*sx;
  const bob=Math.abs(Math.sin(ph));P.py=.95*s-(.05+.03*(o.heavy||0))*k*bob;
  const lift=e=>.17*k*Math.pow(Math.max(0,e),1.4)*(1+(o.heavy||0)*.4);P.feet=[L(-.12,.03*sw*k,.075*s+lift(sw)),L(.12,-.03*sw*k,.075*s+lift(-sw))];
  P.roll=.15*k*Math.sin(ph+.4)+jerk*.4;P.pitch=.05*k+.05*k*Math.sin(2*ph)+(o.lean||0);P.tw=.28*k*Math.sin(ph*.5+seed*5)+jerk;P.hunch=.1*k*(.6+.4*Math.sin(ph*.25+seed))+(o.hunch||0);
  P.hp=(o.head??.22)*k+.22*k*Math.sin(ph*.5+seed*3);P.hr=.34*k*Math.sin(ph*.5+seed*2)+jerk*.6;P.hy=.3*k*Math.sin(ph*.31+seed*4);
  const arms=o.arms||['up','limp','reach','clutch'][(hash(seed*3.7)*4)|0],a2=ph+seed;
  if(arms==='up'){P.hands=[L(-.24+.13*Math.sin(a2),.1*Math.cos(ph),(1.8+.14*Math.sin(2*ph+seed))*s),L(.24+.13*Math.sin(a2+1.3),.1*Math.cos(ph+1),(1.82+.14*Math.sin(2*ph+seed+1.7))*s)];P.elb=[L(-1,0,-.2).map((v,i)=>v-[x,0,z][i]),L(1,0,-.2).map((v,i)=>v-[x,0,z][i])]}
  else if(arms==='limp'){P.hands=[L(-.26-.05*bob,.2*Math.sin(ph)*k,(.84+.08*bob)*s),L(.26+.05*bob,-.2*Math.sin(ph)*k,(.84+.08*bob)*s)]}
  else if(arms==='reach'){P.hands=[L(-.2+.1*Math.sin(a2),.45,(1.28+.12*Math.sin(ph*2))*s),L(.32+.15*Math.sin(a2+2),.1,(1.5+.3*Math.sin(ph+1))*s)]}
  else{P.hands=[L(-.12+.08*Math.sin(a2*2),.2,(1.2+.06*sw)*s),L(.12-.08*Math.sin(a2*2),.2,(1.22-.06*sw)*s)];P.elb=[L(-1,.2,0).map((v,i)=>v-[x,0,z][i]),L(1,.2,0).map((v,i)=>v-[x,0,z][i])]}
  if(o.blendTo){const B=o.blendTo,kb=o.blendK;['py','roll','pitch','tw','hunch','hp','hr','hy'].forEach(f=>P[f]=lerp(B[f]??0,P[f]??0,kb));P.feet=P.feet.map((f,i)=>vM(B.feet[i],f,kb));if(B.hands&&P.hands)P.hands=P.hands.map((h,i)=>vM(B.hands[i],h,kb))}
  return P}
// la pareja de pasodoble: c = centro, th = ángulo; devuelve [él, ella]
function pdPair(cx,cz,th,cfgA,cfgB,t,seed,o={}){const D=[Math.sin(th),0,Math.cos(th)],sep=.2,ph=beatPh(t,o.bpm||BPM_PD)/2+seed;
  const pa=[cx+D[0]*sep,cz+D[2]*sep],pb=[cx-D[0]*sep,cz-D[2]*sep],ya=Math.atan2(-D[0],-D[2]),yb=Math.atan2(D[0],D[2]);
  const mk=(p,yaw,cfg,sgn)=>{const P=standP(p[0],p[1],yaw,{s:cfg.s}),L=LW(p[0],p[1],yaw),sw=Math.sin(ph+(sgn>0?0:PI));const step=.06*sw;
    P.feet=[L(-.1,.08+step,.075*cfg.s+.05*Math.max(0,sw)),L(.1,.08-step,.075*cfg.s+.05*Math.max(0,-sw))];P.py=.95*cfg.s-.02*Math.abs(sw);P.pitch=-.03;P.hp=-.05;P.tw=.08*Math.sin(ph*.5);P.roll=.04*sw;return P};
  const A=mk(pa,ya,cfgA,1),B=mk(pb,yb,cfgB,-1);const RA=[Math.cos(ya),0,-Math.sin(ya)];
  const joint=[cx-RA[0]*.42,1.32*cfgA.s,cz-RA[2]*.42];
  A.hands=[joint,[pb[0]+RA[0]*.13-D[0]*.06,1.12*cfgB.s,pb[1]+RA[2]*.13-D[2]*.06]];
  B.hands=[[pa[0]+RA[0]*.17+D[0]*.0,1.36*cfgA.s,pa[1]+RA[2]*.17],vA(joint,[0,-.01,0])];
  A.hy=-.35;B.hy=.35;return [A,B]}
// los que aplauden, los que miran (con las manos cruzadas, en los bolsillos o con un vaso) y los que bailan normal
function clapPose(x,z,yaw,cfg,t,seed,o={}){const P=standP(x,z,yaw,{s:cfg.s}),L=LW(x,z,yaw),f=o.rate||2.2,c=Math.pow(Math.max(0,Math.cos(t*f*TAU+seed)),6);
  P.hands=[L(-.03,.28,1.22*cfg.s),L(.03+.14*(1-c),.28,1.24*cfg.s)];P.elb=[L(-1,-.2,0).map((v,i)=>v-[x,0,z][i]),L(1,-.2,0).map((v,i)=>v-[x,0,z][i])];P.hp=-.05;return P}
function watchPose(x,z,yaw,cfg,t,seed,o={}){const P=standP(x,z,yaw,{s:cfg.s,stance:.1+.03*hash(seed)}),L=LW(x,z,yaw),k=(hash(seed*5.1)*4)|0,sh=.02*Math.sin(t*.7+seed*3);
  P.x+=sh;P.roll=.03*Math.sin(t*.5+seed);
  if(k===0){P.hands=[L(.12,.16,1.1*cfg.s),L(-.12,.16,1.12*cfg.s)];P.elb=[L(-1,.3,-.2).map((v,i)=>v-[x,0,z][i]),L(1,.3,-.2).map((v,i)=>v-[x,0,z][i])]}
  else if(k===1){P.hands=[L(-.2,.02,.9*cfg.s),L(.2,.02,.9*cfg.s)]}
  else if(k===2){P.hands=[L(-.24,0,.83*cfg.s),L(.16,.26,1.18*cfg.s)];P.props={cup:1}}
  if(o.sway){const ph=beatPh(t,o.bpm||BPM_PD)/2+seed;P.roll=.06*o.sway*Math.sin(ph);P.hp=.05;P.feet=[L(-.11,0,.075*cfg.s+.04*o.sway*Math.max(0,Math.sin(ph))),L(.11,0,.075*cfg.s)]}
  if(o.look)lookAtP(P,o.look,cfg,o.lookK??1);return P}
function freePose(x,z,yaw,cfg,t,seed,o={}){const ph=beatPh(t,o.bpm||BPM_PD)/2+seed*TAU,s=cfg.s,P=standP(x,z,yaw,{s}),L=LW(x,z,yaw),sw=Math.sin(ph);
  P.feet=[L(-.12,.05*sw,.075*s+.05*Math.max(0,sw)),L(.12,-.05*sw,.075*s+.05*Math.max(0,-sw))];P.py=.95*s-.025*Math.abs(sw);P.roll=.06*sw;P.tw=.12*Math.sin(ph*.5);
  P.hands=[L(-.3,.15,(1.05+.12*Math.max(0,sw))*s),L(.3,.15,(1.05+.12*Math.max(0,-sw))*s)];P.hp=-.05;return P}
// los músicos: cantar, saxo, trompeta, teclado, batería (sentado)
function musPose(kind,x,z,yaw,t,seed,o={}){const cfg=MUSIC,s=cfg.s,ph=beatPh(t,BPM_PD)/2+seed,L=LW(x,z,yaw),play=o.play??1;
  if(kind==='drum'){const P=sitP(x,z,yaw,cfg,{py:.62,pitch:.05});const hit=play*Math.abs(Math.sin(ph*2));P.hands=[L(-.22,.42,(.98+.18*hit)*s),L(.24,.4,(1.0+.18*Math.abs(Math.cos(ph*2))*play)*s)];P.hp=.12;return P}
  const P=standP(x,z,yaw,{s}),sw=Math.sin(ph);P.roll=.04*sw*play;P.py=.95*s-.015*Math.abs(sw)*play;P.feet=[L(-.12,0,.075*s+.03*Math.max(0,sw)*play),L(.12,0,.075*s)];
  if(kind==='sing'){P.hands=[L(-.04,.2,1.5*s),L(.3+.15*Math.sin(ph*.5),.25,(1.2+.15*sw)*s)];P.hp=-.08}
  else if(kind==='sax'){P.hands=[L(-.05,.22,1.28*s),L(.04,.24,1.08*s)];P.pitch=-.05;P.hp=.05}
  else if(kind==='tpt'){P.hands=[L(-.05,.3,1.5*s),L(.02,.36,1.5*s)];P.pitch=-.08;P.hp=-.12}
  else if(kind==='keys'){P.hands=[L(-.22+.06*Math.sin(ph*2),.42,1.08*s),L(.2+.06*Math.cos(ph*2),.42,1.08*s)];P.hp=.3;P.pitch=.08}
  if(!play){P.hands=[L(-.24,0,.85*s),L(.24,0,.85*s)];P.hp=.05}
  return P}
// los instrumentos en las manos (saxo, trompeta, micro)
function instrItem(Q,J,kind,env){if(kind!=='sax'&&kind!=='tpt'&&kind!=='sing')return;const a=J.arms[0].ht,b=J.arms[1].ht;
  Q.push({p:[a,vA(a,[.01,0,0]),vA(a,[0,.01,0])],c:[0,0,0],a:0,bias:-.05,nocull:1,f:(g,K)=>{const L=clamp(lightAt(env,...a),.05,1.4);g.save();g.lineCap='round';
    if(kind==='sax'){const top=vA(a,[0,.12,0]),bot=vA(b,[0,-.2,0]),bell=vC(bot,J.up.F,.12,[0,1,0],.05);const P=[top,a,b,bot,bell].map(p=>K.P(...p));if(P.every(Boolean)){g.strokeStyle=rgbm([226,178,76],L*1.1);g.lineWidth=Math.max(2,K.F*.05/P[1][2]);g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();glowAt(g,P[3][0],P[3][1],K.F*.12/P[3][2],[255,220,140],.2*L)}}
    else if(kind==='tpt'){const m=vM(a,b,.5),end=vC(m,J.up.F,.42),P=[m,end].map(p=>K.P(...p));if(P.every(Boolean)){g.strokeStyle=rgbm([226,178,76],L*1.1);g.lineWidth=Math.max(2,K.F*.03/P[0][2]);g.beginPath();g.moveTo(P[0][0],P[0][1]);g.lineTo(P[1][0],P[1][1]);g.stroke();g.fillStyle=rgbm([236,190,90],L*1.1);g.beginPath();g.arc(P[1][0],P[1][1],K.F*.06/P[1][2],0,7);g.fill()}}
    else{const m=K.P(...a);if(m){g.fillStyle='rgb(26,26,28)';g.beginPath();g.arc(m[0],m[1],K.F*.03/m[2],0,7);g.fill()}}g.restore()}})}
// el vaso de plástico en la mano
function cupItem(Q,J,env){const h=J.arms[1].ht;Q.push({p:[h,vA(h,[.01,0,0]),vA(h,[0,.01,0])],c:[0,0,0],a:0,bias:-.04,nocull:1,f:(g,K)=>{const p=K.P(...vA(h,[0,.05,0]));if(!p)return;const sc=K.F/p[2],L=clamp(lightAt(env,...h),.05,1.3);g.fillStyle=rgbma([236,236,230],L,.92);g.fillRect(p[0]-.035*sc,p[1]-.06*sc,.07*sc,.11*sc)}})}
// ---------- la gente en la plaza (posiciones fijas, de cerca a lejos) ----------
// la mujer baila en el centro; alrededor, las parejas; en los bordes, los que miran y las sillas
const HPOS={x:-.35,z:7.6};
const PAIRS=[[-2.6,5.2],[1.6,5.0],[-4.4,8.4],[2.9,8.9],[-1.2,10.6],[.9,12.4],[-3.6,12.0],[3.4,12.9],[-2.0,14.0],[1.9,14.6],[-4.8,4.2],[4.2,4.4]].map((p,i)=>({x:p[0],z:p[1],th:hash(i*3.3)*TAU,i,A:mkCfg(100+i*2,{fem:false}),B:mkCfg(101+i*2,{fem:true})}));
// el corro: alrededor de la mujer, a 2,2–3,5 m
const RING=Array.from({length:22},(_,i)=>{const a=i/22*TAU+.13*hash(i),r=2.3+hash(i*4.4)*1.2;return {x:HPOS.x+Math.sin(a)*r,z:HPOS.z+Math.cos(a)*r*1.15,i,cfg:mkCfg(300+i)}}).filter(p=>p.z>3.3);
// los de los bordes y las sillas (gente mayor sentada)
const EDGE=[[-6.2,3.0],[-6.0,6.0],[-6.3,9.4],[-5.9,11.4],[-6.1,14.6],[6.1,3.4],[5.8,7.4],[6.0,11.4],[6.2,14.0],[5.6,15.8],[-5.2,16.6],[3.0,17.2],[4.4,18.6],[2.2,19.6]].map((p,i)=>({x:p[0],z:p[1],i,cfg:mkCfg(500+i)}));
const SITTERS=[0,2,3,5,7,8,10,11].map(i=>({c:CHAIRS[i],cfg:mkCfg(700+i,{old:true,fem:hash(i*1.1)>.35})}));
// a las tres y a las cuatro: la plaza llena de gente que no puede parar (rejilla con desorden)
const MASS=(()=>{const o=[];let i=0;for(let z=4.2;z<16.5;z+=1.05)for(let x=-6.2;x<=5.6;x+=1.05){const jx=(hash(i*2.1)-.5)*.6,jz=(hash(i*3.7)-.5)*.5;if(Math.hypot(x+jx-HPOS.x,z+jz-HPOS.z)<.8){i++;continue}
  o.push({x:x+jx,z:z+jz,i,cfg:mkCfg(900+i),yaw:PI+(hash(i*5.5)-.5)*2.4,arms:['up','limp','reach','clutch','limp','up'][(hash(i*6.6)*6)|0],ord:hash(i*8.8)});i++}return o})();
const BAND=[{kind:'sing',x:STG.x0+3.6,z:STG.z0+.95},{kind:'sax',x:STG.x0+2.1,z:STG.z0+1.1},{kind:'tpt',x:STG.x0+5.0,z:STG.z0+1.15},{kind:'keys',x:STG.x0+1.0,z:STG.z0+2.05},{kind:'drum',x:STG.x0+2.4,z:STG.z1-1.25}];
// ---------- poner a la gente en el mundo ----------
function pushFig(Q,P,cfg,env,o={}){const lit=p=>clamp(lightAt(env,p[0],p[1],p[2]),.03,1.4);const J=figPush20(Q,Object.assign({pose:P,cfg,bias:o.bias??.3,f:Object.assign({lid:1},o.f||{})},o.fig||{}),lit,env);if(P.props&&P.props.cup)cupItem(Q,J,env);return J}

// a las cuatro: ya sin fuerzas; pisan todos a la vez, la cabeza colgando, los brazos muertos (alguno con una mano en alto)
function trancePose(x,z,yaw,cfg,t,seed,o={}){const s=cfg.s,ph=beatPh(t,o.bpm||BPM_ST)/2+(o.off||0),sw=Math.sin(ph),st=Math.abs(sw);const P=standP(x,z,yaw,{s}),L=LW(x,z,yaw),R=[Math.cos(yaw),0,-Math.sin(yaw)];
  const sx=.045*sw;P.x+=R[0]*sx;P.z+=R[2]*sx;P.py=.95*s-.065*Math.pow(1-st,2)-.02;
  const lift=e=>.085*Math.pow(Math.max(0,e),2);P.feet=[L(-.12,.02,.075*s+lift(sw)),L(.12,-.02,.075*s+lift(-sw))];
  P.roll=.07*Math.sin(ph+.5);P.pitch=.1+.04*(1-st);P.hunch=.22+.05*Math.sin(ph*.25+seed);P.tw=.06*Math.sin(ph*.5+seed);
  P.hp=(o.head??.5)+.12*Math.sin(ph*.5+seed*3);P.hr=.22*Math.sin(ph*.5+seed*2);P.hy=.12*Math.sin(ph*.3+seed*5);
  const up=hash(seed*9.1)>.86,sw2=.07*sw;P.hands=[L(-.22-.03*st,.08+sw2,(.8+.03*st)*s),up?L(.18+.05*Math.sin(ph*.5),.25,(1.75+.05*st)*s):L(.22+.03*st,.08-sw2,(.8+.03*st)*s)];
  return P}
