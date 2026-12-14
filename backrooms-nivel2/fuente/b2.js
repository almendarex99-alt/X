// B2 · Backrooms Nivel 2 "Pasillos de Servicio Abandonados" — short vertical, grabación de videocámara encontrada
// Basado en "Level 2 - Abandoned Utility Halls" (Backrooms Wiki), CC BY-SA 3.0. Usa el motor 3D con texturas en perspectiva (bl_eng.js)
window.CINE=1;window.BED='tape';window.GRADE='rgba(200,150,90,.06)';window.COVER_TEXT=['NIVEL 2','*NO TE ACERQUES*'];
window.SMALLS={9:'Level 2 · Backrooms Wiki · CC BY-SA 3.0'};
const T0=s=>LINES.find(l=>l.scene===s).t,TE=s=>LINES.filter(l=>l.scene===s).slice(-1)[0].end;
window.COVER_AT=T0('window')+3.6;window.DATE=()=>'NIV. 2';
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
const shake=(t,a=1)=>({yaw:(Math.sin(t*.7)*.012+Math.sin(t*1.9)*.006)*a,pitch:(Math.sin(t*.9+1)*.01+Math.sin(t*2.3)*.004)*a,bob:Math.abs(Math.sin(t*3.1))*.035*a});
window.EXTRA_CUES=[[0,'zone',{kind:'l1',end:T0('tunnel')}],[T0('tunnel'),'zone',{kind:'l2',end:TL.dur}],[T0('series')+2.5,'pop'],[T0('series')+2.68,'clunk'],
  [T0('series2')+.15,'steps',{end:T0('series2')+1.4,rate:7}],[T0('series2')+.4,'heart',{end:TE('series2'),bpm0:90,bpm1:120}],[T0('window'),'fogpad',{end:TE('window')}],[T0('chalk')+.6,'stampfx']];
window.GLITCH=(t,L,k)=>{const ks=t-T0('series');return ks>2.5&&ks<2.9?.5:0};
function osd(g,t,date){g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  g.fillStyle=Math.floor(t*1.5)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,14,0,7);g.fill();g.fillStyle='rgba(240,240,232,.92)';g.fillText('REC',112,270);
  g.textAlign='right';const s=Math.floor(t)+14*60+32;g.fillText('00:'+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),W-70,270);g.fillText('NIVEL 2',W-70,334);
  g.strokeStyle='rgba(240,240,232,.92)';g.lineWidth=4;g.strokeRect(70,300,70,34);g.fillRect(140,310,8,14);g.fillStyle='rgba(240,240,232,.92)';g.fillRect(76,306,40,22);
  // esquinas del visor
  g.lineWidth=5;[[50,200],[W-50,200],[50,H-560],[W-50,H-560]].forEach(([x,y])=>{g.beginPath();g.moveTo(x,y+(y<H/2?70:-70));g.lineTo(x,y);g.lineTo(x+(x<W/2?70:-70),y);g.stroke()});g.restore()}
// ---------- utilidades de escena ----------
function lineItem(Q,pts,col,wid,o={}){const n=pts.length,m=pts[n>>1];Q.push({p:[pts[0],m,pts[n-1]],c:[0,0,0],a:0,bias:o.bias||.1,f:(g,K,it)=>{const sp=pts.map(p=>K.P(...p));if(sp.some(p=>!p))return;
  g.strokeStyle=o.raw?col:rgba(col.map(v=>v*Math.min(1.2,it.L+.15)),1);g.lineWidth=Math.max(1,K.F*wid/it.d);g.lineCap='round';g.beginPath();sp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}})}
function cube(Q,S,u0,u1,y0,y1,s0,s1,c,o={}){const b=o.bias||0;Q.push({p:hq(S,u0,u1,y1,s0,s1),c:c.map(v=>v*1.1),bias:b});Q.push({p:vq(S,u0,u1,y0,y1,s0),c:c.map(v=>v*.92),bias:b,f:o.front,S,s0,u0,u1,y0,y1});
  Q.push({p:vq(S,u0,u1,y0,y1,s1),c:c.map(v=>v*.6),bias:b});Q.push({p:wq(S,u0,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideL,S,u:u0,s0,s1,y0,y1});Q.push({p:wq(S,u1,y0,y1,s0,s1),c:c.map(v=>v*.75),bias:b,f:o.sideR,S,u:u1,s0,s1,y0,y1})}
// rótulo/objeto en pared: cuadrilátero un poco despegado con dibujo propio (dw×dh unidades)
function wallThing(Q,S,side,w,s0,s1,y0,y1,c,dw,dh,fn,o={}){const u=side*(w-.012-(o.off||0));Q.push({p:wq(S,u,y0,y1,s0,s1),c,e:o.e,bias:.2+(o.bias||0),f:(g,K,it,q,env)=>{const f=faceW(S,u,s0,s1,y0,y1);texQuad(g,K,f,dw,dh,gg=>fn(gg,it,K,env))}})}
function endThing(Q,S,w,h,dw,dh,fn,c,o={}){Q.push({p:vq(S,-w,w,0,h,S.len-.01),c,e:o.e,bias:.05,f:(g,K,it)=>{if(!it.all)return;const _q=tq4(wp(S,-w,h,S.len),wp(S,w,h,S.len),wp(S,-w,0,S.len));texQuad(g,K,_q,dw,dh,gg=>fn(gg,it,K))}})}
function torchFX(g,t,x,y,r=560,a=.32){const tg=g.createRadialGradient(x,y,10,x,y,r);tg.addColorStop(0,`rgba(255,248,225,${a})`);tg.addColorStop(.6,`rgba(255,248,225,${a*.25})`);tg.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=tg;g.fillRect(0,0,W,H);g.restore()}
const darkOver=(g,a)=>{if(a>0){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)}};
function walkK(secs,d,t,o={}){const p=along(secs,d),sh=shake(t,o.sh??1);return cam3({x:p.x+(o.dx||0)*Math.cos(p.a),y:(o.y??1.6)+sh.bob,z:p.z-(o.dx||0)*Math.sin(p.a),yaw:p.a+sh.yaw+(o.yaw||0),pitch:sh.pitch+(o.pitch||0),F:o.F})}

// ---------- NIVEL 2: túneles de servicio (giros de 45°, tramos de ~5 m) ----------
const concreteF=(g,K,it,q)=>{if(it.d>12||!it.all||q.u==null)return;for(let i=0;i<2;i++){const s=q.s0+hash(q.s0*7+i+q.side)*(q.s1-q.s0),len=.6+hash(q.s0*3+i)*1.4;const a=K.P(...wp(q.S,q.u,q.y1,s)),b=K.P(...wp(q.S,q.u,q.y1-len,s));if(!a||!b)continue;
  const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,'rgba(20,16,10,.35)');gr.addColorStop(1,'rgba(20,16,10,0)');g.strokeStyle=gr;g.lineWidth=K.F*.1/it.d;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}};
function machF(g,it,K,env,t){g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=2;g.strokeRect(6,8,148,234);g.strokeRect(14,20,132,60);
  for(let i=0;i<3;i++){const cx=34+i*46,cy=50;g.fillStyle='#d8d2c0';g.beginPath();g.arc(cx,cy,16,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=2;g.stroke();const a=-2.2+i*.9+Math.sin(t*(3+i)+i)*.15;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*13,cy+Math.sin(a)*13);g.strokeStyle='#a01010';g.stroke()}
  g.fillStyle='rgba(0,0,0,.35)';for(let y=100;y<180;y+=9)g.fillRect(20,y,120,4);
  [[30,200,'#3fd06b'],[50,200,'#e0162b'],[70,200,'#e2c442']].forEach(([x,y,c],i)=>{const on=hash(Math.floor(t*(2+i))+i*9)>.4;g.fillStyle=on?c:'#222';g.beginPath();g.arc(x,y,5,0,7);g.fill();if(on){g.shadowColor=c;g.shadowBlur=10;g.fill();g.shadowBlur=0}})}
function L2(g,t,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const secs=o.secs||chain([[10,Math.PI/4],[10,-Math.PI/4],[15,0]]);const w=o.w||1.05,h=o.h||2.5;
  const Q=[],env={lights:[],amb:o.amb??.05,fall:.2,fogD:o.fogD??.09,fogC:o.fogC||[12,11,9],tint:o.tint||[1,.97,.9]};let li=0;
  secs.forEach((S,i)=>{const brick=!o.l1&&(i+(o.bk||0))%2===0;const last=i===secs.length-1;
    buildCorr(Q,S,{w,h,wall:(sd,s)=>o.l1?[108,110,104].map(v=>v*(.9+hash(Math.floor(s)+sd)*.15)):brick?(hash(Math.floor(s*2)+sd*9+i)>.5?[98,64,46]:[54,44,38]):[106,102,94].map(v=>v*(.85+hash(Math.floor(s)+sd)*.2)),
      floor:()=>o.l1?[66,68,64]:[60,58,54],ceil:()=>[42,40,38],wallF:brick?brickF(.22,.5):concreteF,endF:last?o.endF:null,endC:o.endC});
    const pa=o.l1?Math.max(0,8-(S.oz)):0;
    if(!o.l1||true){const s0=o.l1?Math.max(0,6):0;
      pipe(Q,S,-1,w,h-.45,.09,[96,72,52],s0,S.len);pipe(Q,S,-1,w,h-.2,.06,[64,68,74],o.l1?11:0,S.len,{off:.05});
      pipe(Q,S,1,w,.45,.12,[74,62,52],o.l1?9:0,S.len);if(!o.l1||true)pipe(Q,S,1,w,h-.3,.07,[50,54,58],o.l1?14:0,S.len);cpipe(Q,S,.35,h,.1,[58,56,54],o.l1?12:0,S.len)}
    const mach=o.mach??(o.l1?[[-1,15],[1,19]]:[[-1,3.5],[1,7]]);mach.forEach(([sd,s])=>{if(s+1.6<S.len)box(Q,S,sd,w,s,1.6,o.l1?.55:.42,0,h-.02,[52,62,58],{h,f:(g,K,it,q)=>{if(it.d>14)return;const f=faceW(S,q.u,q.s0,q.s1,q.y0,q.y1);texQuad(g,K,f,160,250,gg=>machF(gg,it,K,env,t))}})});
    for(let s=2.5;s<S.len;s+=5){const on=o.lightsOn?o.lightsOn(li,t):flick(t*.7+li*1.7,.3);tube(Q,env,S,0,h,s,on,{col:li%3===1?[255,214,160]:[235,245,240],gcol:li%3===1?[255,190,120]:[220,235,230],i:1.05,lw:.12,ll:.6});li++}
    if(o.extra)o.extra(Q,S,i,w,h,env)});
  const K=o.K?o.K(secs):walkK(secs,o.d??t*.5,t,{y:o.y,yaw:o.yaw,pitch:o.pitch,F:o.F||900});if(o.torch)env.torch={x:W/2+Math.sin(t*.8)*120,y:H*.55,i:o.torch};
  drawWorld(g,K,Q,env);if(o.torch)torchFX(g,t,W/2+Math.sin(t*.8)*120,H*.55,600,.2*o.torch);if(o.post)o.post(g,K,env)}
// puerta tapiada con carteles
function boardedDoor(g,it,K){g.fillStyle='#3a2a1c';g.fillRect(0,0,100,210);g.strokeStyle='#1c140c';g.lineWidth=3;g.strokeRect(4,4,92,206);
  [[20,-.12],[70,.1],[120,-.06],[165,.14]].forEach(([y,r])=>{g.save();g.translate(50,y);g.rotate(r);g.fillStyle='#8a6a44';g.fillRect(-62,-9,124,18);g.fillStyle='#5a4228';g.fillRect(-62,6,124,3);g.fillStyle='#222';g.fillRect(-55,-2,4,4);g.fillRect(51,-2,4,4);g.restore()});
  const sign=(x,y,r,txt,col,bg)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle=bg;g.fillRect(-30,-16,60,32);g.fillStyle=col;g.font='700 11px Inter';g.textAlign='center';txt.split('|').forEach((l,i,a)=>g.fillText(l,0,-2+(i-(a.length-1)/2)*12+4));g.restore()};
  sign(30,48,-.1,'¡NO|ENTRES!','#b01010','#e8e2d0');sign(72,98,.08,'NIVEL 3|PELIGRO','#111','#e2c442');sign(36,145,.05,'VE AL|NIVEL 4 →','#111','#ddd6c4');sign(70,186,-.07,'NO|ABRIR','#b01010','#e8e2d0')}
// primer plano: mano en la pared de tiza
function chalkShot(g,t,ks){const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#8e8a80');bg.addColorStop(1,'#4e4a44');g.fillStyle=bg;g.fillRect(0,0,W,H);
  for(let i=0;i<260;i++){g.fillStyle=`rgba(${hash(i)>.5?255:0},${hash(i)>.5?255:0},${hash(i)>.5?250:0},${.03+hash(i*3)*.06})`;g.beginPath();g.arc(hash(i*7)*W,hash(i*11)*H,4+hash(i*5)*40,0,7);g.fill()}
  g.strokeStyle='rgba(30,26,20,.35)';g.lineWidth=5;for(let y=60;y<H;y+=150){g.beginPath();g.moveTo(0,y);g.lineTo(W,y+8);g.stroke()}
  const press=clamp((ks-.6)/.8)*(1-clamp((ks-2.6)/.9)),gone=clamp((ks-2.6)/.9);
  // marcas de polvo blanco donde estuvo la mano
  if(gone>0){g.save();g.globalAlpha=gone*.75;g.fillStyle='rgba(245,244,236,.8)';const hx=W*.52,hy=H*.6;g.translate(hx,hy);g.scale(1.5,1.5);g.translate(-hx,-hy);g.filter='blur(5px)';g.globalAlpha=gone*.55;g.beginPath();g.ellipse(hx,hy+40,120,140,0,0,7);g.fill();[-110,-40,30,95].forEach((dx,i)=>{g.beginPath();g.ellipse(hx+dx,hy-180+Math.abs(dx)*.3,30,80,dx*.002,0,7);g.fill()});g.beginPath();g.ellipse(hx+180,hy+60,30,70,-.8,0,7);g.fill();g.restore()}
  const hx=W*.52+(1-press)*60+gone*260,hy=H*.6+gone*700,sc=(1.12-press*.12)*1.5;g.save();g.translate(hx,hy);g.scale(sc,sc);g.globalAlpha=1-gone*.2;g.filter='blur(1.6px) saturate(.75) brightness(.8)';
  g.save();g.translate(26,22);g.fillStyle='rgba(0,0,0,.35)';g.filter='blur(14px)';rr(g,-140,-60,290,260,90);g.fill();[-110,-40,30,95].forEach(dx=>{rr(g,dx-32,-300+Math.abs(dx)*.3,64,280,32);g.fill()});g.filter='none';g.restore();
  const skin=g.createLinearGradient(-200,-300,220,300);skin.addColorStop(0,'#b88a6c');skin.addColorStop(.55,'#8e624a');skin.addColorStop(1,'#4e3426');g.fillStyle=skin;g.strokeStyle='rgba(40,20,10,.5)';g.lineWidth=4;
  rr(g,-140,-60,290,260,90);g.fill();[-110,-40,30,95].forEach((dx,i)=>{rr(g,dx-32,-300+Math.abs(dx)*.3,64,280,32);g.fill();g.stroke()});g.save();g.translate(170,80);g.rotate(-.8);rr(g,-34,-130,68,200,34);g.fill();g.stroke();g.restore();
  g.strokeStyle='rgba(60,34,22,.45)';g.lineWidth=3;[-110,-40,30,95].forEach(dx=>{const y0=-300+Math.abs(dx)*.3;[90,170].forEach(yy=>{g.beginPath();g.moveTo(dx-18,y0+yy);g.quadraticCurveTo(dx,y0+yy+6,dx+18,y0+yy);g.stroke()});g.fillStyle='rgba(225,190,170,.55)';rr(g,dx-20,y0+8,40,46,18);g.fill()});
  g.fillStyle='rgba(250,250,244,'+(.25+gone*.55)+')';[-110,-40,30,95].forEach(dx=>{rr(g,dx-30,-296+Math.abs(dx)*.3,60,70,30);g.fill()});g.fillRect(-120,120,260,60);
  {const sl=g.createLinearGradient(-165,0,185,0);sl.addColorStop(0,'#0b0a09');sl.addColorStop(.5,'#24201c');sl.addColorStop(1,'#0b0a09');g.fillStyle=sl;g.fillRect(-165,190,350,1600)}g.restore();
  g.filter='none';
  for(let i=0;i<70;i++){const k=(ks*.4+hash(i))%1,x=W*.5+(hash(i*3)-.5)*500,y=H*.3+k*700;g.fillStyle=`rgba(240,238,230,${.5*(1-k)*gone})`;g.fillRect(x+Math.sin(k*9+i)*10,y,3,3)}
  const vg=g.createRadialGradient(W*.55,H*.42,200,W*.55,H*.42,1100);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=vg;g.fillRect(0,0,W,H);torchFX(g,t,W*.55,H*.4,700,.12);darkOver(g,.12)}


// ---------- escenas (las mismas del capítulo del Nivel 2 del video largo, encuadradas en vertical) ----------
const SECS=chain([[10,Math.PI/4],[10,-Math.PI/4],[15,0]]);
const SC={
 exit1:(g,t,ks)=>L2(g,t,{l1:true,w:2.4,h:3.6,secs:chain([[34,0]]),d:ks*1.05,fogC:[40,42,40],fogD:.045,amb:.07,tint:[1,1.02,1]}),
 tunnel:(g,t,ks)=>L2(g,t,{d:ks*.55}),
 turn:(g,t,ks)=>L2(g,t,{d:5.2+ks*.95}),
 chalk:(g,t,ks)=>chalkShot(g,t,ks),
 machines:(g,t,ks)=>L2(g,t,{d:.6+ks*.25,yaw:-.42*ease(clamp(ks/3))+.2*ease(clamp((ks-5.5)/2.5)),pitch:-.02}),
 series:(g,t,ks)=>L2(g,t,{d:5+ks*.3,lightsOn:(i,t)=>ks<2.5?flick(t*.7+i*1.7,.3):(ks<2.68&&i===2?2.4:0),torch:ks>2.9?1:0,amb:ks>2.68?.012:.05,post:(g)=>{if(ks>2.5&&ks<2.66){g.fillStyle='rgba(255,250,230,.35)';g.fillRect(0,0,W,H)}}}),
 series2:(g,t,ks)=>{const d=6.8+ks*.12;L2(g,t,{secs:SECS,d,lightsOn:()=>0,torch:1,amb:.012,post:(g,K)=>{if(ks<1.5){const p=along(SECS,d+5),u=lerp(-1,1,ks/1.4),q=K.P(p.x+u*Math.cos(p.a),0,p.z-u*Math.sin(p.a));if(q)humanoid(g,q[0],q[1],K.F*1.8/q[2],{c:'#030303',t:t*9,eyes:'rgba(240,240,230,.9)'})}}})},
 window:(g,t,ks)=>{const d=ks<4.2?1+ks*.9:4.8-(ks-4.2)*.6;L2(g,t,{secs:chain([[9,0]]),d,mach:[],endF:(g,K,it)=>{if(!it.all)return;const S=it.q.S;
   texQuad(g,K,tq4(wp(S,-.5,2,S.len),wp(S,.5,2,S.len),wp(S,-.5,.9,S.len)),100,110,gg=>{gg.fillStyle='#2a2826';gg.fillRect(0,0,100,110);const gl=gg.createLinearGradient(0,0,0,110);gl.addColorStop(0,'#8c9290');gl.addColorStop(1,'#4a4e4c');gg.fillStyle=gl;gg.fillRect(8,8,84,94);gg.fillStyle=`rgba(10,10,10,${.35+.2*Math.sin(t*.7)})`;gg.beginPath();gg.ellipse(50+Math.sin(t*.4)*18,60,16,30,0,0,7);gg.fill();gg.fillStyle='#2a2826';gg.fillRect(48,8,4,94);gg.fillRect(8,52,84,4)},false);
   const c=K.P(...wp(S,0,1.45,S.len));if(c)glowAt(g,c[0],c[1],K.F*1.6/c[2],[200,210,205],.3)}})},
 doors:(g,t,ks)=>L2(g,t,{secs:chain([[15,0]]),d:Math.min(3.9,1.2+ks*.3),yaw:.5*ease(clamp(ks/2.5)),mach:[],extra:(Q,S,i,w,h)=>wallThing(Q,S,1,w,5,6,0,2.1,[58,42,28],100,210,boardedDoor)})};
