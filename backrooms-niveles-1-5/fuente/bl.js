// Backrooms · Niveles 1 a 5 — video horizontal 1920x1080, cinta de videocámara encontrada
// Basado en las páginas Level 1-5 de la Backrooms Wiki (CC BY-SA 3.0)
const DUR=TL.dur,LINES=TL.lines;window.CINE=1;window.NOLOOP=true;
function lineAt(t){let r=LINES[0];for(const l of LINES){if(t>=l.t)r=l;else break}return r}
const firstOf=s=>LINES.find(l=>l.scene===s),lastOf=s=>LINES.filter(l=>l.scene===s).slice(-1)[0];
const T0=s=>firstOf(s).t,TE=s=>lastOf(s).end;
const CH=[1,2,3,4,5].map(n=>T0('chapter:'+n));
const LV=t=>t<CH[0]?0:t<CH[1]?1:t<CH[2]?2:t<CH[3]?3:t<CH[4]?4:5;
const kb=(g,k,d,fn,z=.06,cx=W/2,cy=H/2)=>{g.save();const s=1+z*clamp(k/Math.max(d,1));g.translate(cx,cy);g.scale(s,s);g.translate(-cx,-cy);fn();g.restore()};
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
// movimiento de cámara en mano
const shake=(t,a=1)=>({yaw:(Math.sin(t*.7)*.012+Math.sin(t*1.9)*.006)*a,pitch:(Math.sin(t*.9+1)*.01+Math.sin(t*2.3)*.004)*a,bob:Math.abs(Math.sin(t*3.1))*.035*a});

// ---------- OSD de videocámara ----------
function osd(g,t,date){if(t<.6)return;g.save();g.font='54px VT';g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=6;const c='rgba(240,240,232,.92)';
  g.fillStyle=Math.floor(t*1.5)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,82,13,0,7);g.fill();g.fillStyle=c;g.fillText('REC',110,100);
  g.strokeStyle=c;g.lineWidth=3;g.strokeRect(232,74,62,30);g.fillRect(294,82,7,14);const bat=t>DUR-40?1:t>DUR*.6?2:3;for(let i=0;i<bat;i++)g.fillRect(238+i*19,79,15,20);
  g.textAlign='right';const s=Math.floor(t)+2*60+17;g.fillText(`0:${String(Math.floor(s/60)%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`,W-70,100);g.fillText(date,W-70,152);
  g.textAlign='left';g.font='38px VT';g.fillText('SP',70,H-62);g.textAlign='right';g.fillText('◀ CINTA RECUPERADA',W-70,H-62);
  g.lineWidth=4;[[44,44],[W-44,44],[44,H-44],[W-44,H-44]].forEach(([x,y])=>{g.beginPath();g.moveTo(x,y+(y<H/2?56:-56));g.lineTo(x,y);g.lineTo(x+(x<W/2?56:-56),y);g.stroke()});g.restore()}
// subtítulos (dos líneas, avanzan con la voz) y rótulos
function subs(g,L,k){if(window.COVERMODE||k>L.dur+.35||L.scene.startsWith('chapter'))return;g.save();g.font='700 42px Inter';g.textAlign='center';g.lineJoin='round';
  const words=L.text.split(' ');const lines=[];let cur='';words.forEach(w=>{const tr=cur?cur+' '+w:w;if(g.measureText(tr).width>1240&&cur){lines.push(cur);cur=w}else cur=tr});lines.push(cur);
  const pages=Math.ceil(lines.length/2),pg=Math.min(pages-1,Math.floor(clamp(k/Math.max(L.dur,.1))*pages));const show=lines.slice(pg*2,pg*2+2);
  show.forEach((l,i)=>{const y=H-(show.length===2?150:104)+i*54;g.strokeStyle='rgba(0,0,0,.92)';g.lineWidth=9;g.strokeText(l,W/2,y);g.fillStyle='#f2ece0';g.fillText(l,W/2,y)});g.restore()}
function lower(g,txt,age){if(!txt||age<0||window.COVERMODE)return;const a=clamp(age/.3)*clamp((5.5-age)/.5);if(a<=0)return;g.save();g.globalAlpha=a;g.font='40px VT';const w=g.measureText(txt).width;
  g.fillStyle='rgba(0,0,0,.72)';g.fillRect(80,H-300,w+64,62);g.fillStyle='#e0162b';g.fillRect(80,H-300,8,62);g.fillStyle='#f2ece0';g.fillText(txt,108,H-256);g.restore()}
const LVNAME=['NIVEL 0','ZONA HABITABLE','PASILLOS DE SERVICIO ABANDONADOS','ESTACIÓN ELÉCTRICA','OFICINA ABANDONADA','HOTEL DEL TERROR'];

// ---------- NIVEL 0 (intro): papel pintado amarillo, moqueta húmeda, fluorescentes ----------
function L0(g,t,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const secs=[sec(0,0,0,26)],S=secs[0],Q=[],env={lights:[],amb:.1,fall:.16,fogD:.07,fogC:[46,42,22],tint:[1.02,1,.86]};
  const w=1.4,h=2.7;buildCorr(Q,S,{w,h,wall:(sd,s)=>{const v=.92+hash(Math.floor(s)*3+sd)*.1;return [200*v,182*v,100*v]},floor:(s,u)=>{const v=.85+hash(Math.floor(s*2)+u*7)*.2;return [126*v,108*v,72*v]},ceil:()=>[196,192,168],
    open:[{side:-1,a:4,b:6,dep:3},{side:1,a:9,b:11,dep:4},{side:-1,a:13,b:14.5,dep:2.5},{side:1,a:17,b:19,dep:3}],endC:[190,172,94],
    wallF:(g,K,it,q)=>{if(it.d>10||!it.all||q.u==null)return;g.strokeStyle='rgba(120,96,30,.16)';g.lineWidth=Math.max(1,K.F*.008/it.d);g.beginPath();for(let s=Math.ceil(q.s0/.3)*.3;s<q.s1;s+=.3){const a=K.P(...wp(q.S,q.u,0,s)),b=K.P(...wp(q.S,q.u,h,s));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke();
      const a=K.P(...wp(q.S,q.u,.12,q.s0)),b=K.P(...wp(q.S,q.u,.12,q.s1));if(a&&b){g.strokeStyle='rgba(90,70,30,.5)';g.lineWidth=Math.max(1,K.F*.02/it.d);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}},
    ceilF:gridF(.6,'rgba(80,76,60,.35)'),floorF:(g,K,it,q)=>{if(it.d>9||!it.all||hash(Math.floor(q.s0)*5+q.u0)>.35)return;const c=K.P(...wp(q.S,(q.u0+q.u1)/2,0,(q.s0+q.s1)/2));if(c){g.fillStyle='rgba(40,30,10,.22)';g.beginPath();g.ellipse(c[0],c[1],K.F*.5/it.d,K.F*.12/it.d,0,0,7);g.fill()}}});
  for(let s=2;s<26;s+=3)tube(Q,env,S,0,h,s,flick(t*.5+s,.25)*(o.fl??1),{lw:.32,ll:.6,col:[245,245,225],gcol:[250,240,190],i:1.1});
  const d=o.d??t*.4,sh=shake(t,.8);const K=cam3({x:Math.sin(t*.4)*.15,y:1.6+sh.bob,z:d,yaw:sh.yaw+(o.yaw||0),pitch:sh.pitch});drawWorld(g,K,Q,env);
  const hz=g.createLinearGradient(0,0,0,H);hz.addColorStop(0,'rgba(255,240,150,.05)');hz.addColorStop(.5,'rgba(255,230,120,.09)');hz.addColorStop(1,'rgba(40,30,0,.15)');g.fillStyle=hz;g.fillRect(0,0,W,H)}

// ---------- NIVEL 1: almacén de hormigón (adaptado de la cinta del Nivel 1) ----------
const FCOL=[112,118,112];
const FOGBAND=(()=>{const c=mk(540,420),x=c.getContext('2d');x.drawImage(FOG,0,0,540,960,0,-120,540,700);x.drawImage(FOG,0,0,540,960,-200,-60,700,600);x.globalCompositeOperation='destination-in';const m=x.createLinearGradient(0,0,0,420);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.45,'rgba(0,0,0,1)');m.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=m;x.fillRect(0,0,540,420);const m2=x.createLinearGradient(0,0,540,0);m2.addColorStop(0,'rgba(0,0,0,0)');m2.addColorStop(.12,'rgba(0,0,0,1)');m2.addColorStop(.88,'rgba(0,0,0,1)');m2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=m2;x.fillRect(0,0,540,420);return c})();
const PIL=[];for(let x=-21;x<=21;x+=6)for(let z=4;z<=90;z+=6)PIL.push({x:x+(hash(x*3+z)-.5)*.6,z,reb:hash(x*7+z*3)>.55,lamp:hash(x+z*5)>.45,id:PIL.length});
const PUD=[...Array(34)].map((_,i)=>({x:(hash(i*3.3)-.5)*34,z:5+hash(i*7.1)*60,r:.6+hash(i*1.9)*1.8}));
function wh(g,t,o={}){const cam=o.cam||{x:0,y:1.6,z:0},yaw=o.yaw||0,F1=720,VP=H*.5+(o.tilt||0)*.55;
  const lightsOn=o.dark?0:1;const P=(x,y,z)=>{const zz=Math.max(z-cam.z,.15);return [W/2+yaw+F1*(x-cam.x)/zz,VP+F1*(cam.y-y)/zz,zz]};
  const fogK=zz=>clamp(1-Math.exp(-zz*.04));const mix=(c,k,b=1)=>`rgb(${c.map((v,i)=>Math.round(lerp(v*b,FCOL[i]*(o.dark?.12:.42),k))).join(',')})`;
  const ce=g.createLinearGradient(0,0,0,VP);ce.addColorStop(0,'#070807');ce.addColorStop(1,mix([30,32,30],.9));g.fillStyle=ce;g.fillRect(0,0,W,VP);
  const fl=g.createLinearGradient(0,VP,0,H);fl.addColorStop(0,mix([46,48,46],.9));fl.addColorStop(1,o.dark?'#040404':'#151615');g.fillStyle=fl;g.fillRect(0,VP,W,H-VP);
  g.strokeStyle=o.dark?'rgba(0,0,0,.4)':'rgba(20,22,20,.35)';g.lineWidth=2;for(let z=Math.ceil(cam.z)+1;z<90;z+=3){const a=P(-60,0,z),b=P(60,0,z);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  for(let x=-45;x<=45;x+=3){const a=P(x,0,cam.z+.3),b=P(x,0,90);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  PUD.forEach(p=>{if(p.z<cam.z+.5)return;const c=P(p.x,0,p.z),rx=F1*p.r/c[2],ry=rx*.18;if(rx<2)return;g.fillStyle=`rgba(10,12,12,${.55*(1-fogK(c[2]))})`;g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,7);g.fill();
    if(!o.dark){g.fillStyle=`rgba(230,240,235,${.12*(1-fogK(c[2]))*(o.fl??1)})`;g.beginPath();g.ellipse(c[0]-rx*.2,c[1],rx*.4,ry*.4,0,0,7);g.fill()}});
  if(o.camp)camp(g,P,t,fogK);
  const items=PIL.filter(p=>p.z>cam.z+.6).map(p=>({...p,k:'p'})).concat((o.crates||[]).map(c=>({...c,k:'c'})));items.sort((a,b)=>b.z-a.z);
  items.forEach(it=>{if(it.k==='c'){crate(g,P,it,mix,fogK,t,o);return}
    const w=.45,h=7;const a=P(it.x-w,h,it.z),b=P(it.x+w,0,it.z);const zz=a[2],fk=fogK(zz);if(b[0]<-200||a[0]>W+200)return;
    const lamp=it.lamp&&lightsOn?flick(t+it.id,o.flk??.5)*(o.fl??1):0;
    const side=it.x>cam.x?-1:1,c=P(it.x+side*w,h,it.z+w*2),d=P(it.x+side*w,0,it.z+w*2);g.fillStyle=mix([70,72,68],fk,.7);g.beginPath();g.moveTo(side>0?b[0]:a[0],a[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.lineTo(side>0?b[0]:a[0],b[1]);g.fill();
    g.fillStyle=mix([104,106,100],fk,o.dark?.2:(.55+.6*lamp));g.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
    g.fillStyle=`rgba(0,0,0,${.12*(1-fk)})`;for(let s=0;s<5;s++)g.fillRect(a[0],a[1]+(b[1]-a[1])*(.15+s*.18),b[0]-a[0],2);
    if(it.reb){g.strokeStyle=mix([70,50,40],fk);g.lineWidth=Math.max(1,F1*.04/zz);for(let r=0;r<3;r++){const p0=P(it.x-.3+r*.3,h,it.z),p1=P(it.x-.35+r*.32+Math.sin(r)*.1,h+.8+r*.2,it.z-.1);g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}}
    if(it.lamp){const l1=P(it.x-.35,3.4,it.z-w-.02),l2=P(it.x+.35,3.2,it.z-w-.02);g.fillStyle=lamp>.3?`rgba(240,250,240,${.95*(1-fk*.7)})`:'rgba(40,44,40,.9)';g.fillRect(l1[0],l1[1],l2[0]-l1[0],Math.max(2,l2[1]-l1[1]));
      if(lamp>.3){const cx=(l1[0]+l2[0])/2,cy=l1[1],r=F1*3.2/zz,gg=g.createRadialGradient(cx,cy,1,cx,cy,r);gg.addColorStop(0,`rgba(225,240,230,${.32*lamp*(1-fk*.6)})`);gg.addColorStop(1,'rgba(225,240,230,0)');g.globalCompositeOperation='lighter';g.fillStyle=gg;g.fillRect(cx-r,cy-r,2*r,2*r);g.globalCompositeOperation='source-over'}}});
  for(let l=0;l<3;l++){g.globalAlpha=(o.dark?.15:.42)*(l+1)/3;const off=(t*(14+l*8))%(W*1.4);g.drawImage(FOGBAND,-off,VP-100+l*40,W*1.4,270-l*35);g.drawImage(FOGBAND,W*1.4-off-20,VP-100+l*40,W*1.4,270-l*35)}g.globalAlpha=1;
  const lf=g.createLinearGradient(0,VP-50,0,VP+160);lf.addColorStop(0,'rgba(170,175,170,0)');lf.addColorStop(.5,`rgba(150,158,150,${o.dark?.04:.12})`);lf.addColorStop(1,'rgba(170,175,170,0)');g.fillStyle=lf;g.fillRect(0,VP-50,W,210);
  if(o.entity){const e=o.entity,c=P(e.x,0,e.z),hh=F1*1.9/c[2];humanoid(g,c[0],c[1],hh,{a:e.a??1,c:e.gray?'rgba(92,94,92,.92)':'#030303',eyes:e.gray?null:'rgba(240,240,230,.95)',t:t*2,long:true})}
  if(o.torch){const tx=W/2+Math.sin(t*.9)*160,ty=H*.6,tg=g.createRadialGradient(tx,ty,20,tx,ty,520);tg.addColorStop(0,'rgba(255,250,225,.3)');tg.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.fillStyle=tg;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}}
function crate(g,P,c,mix,fogK,t,o){const a=c.a??1;if(a<=0)return;const w=.6,h=.9;const f1=P(c.x-w,h,c.z-w),f2=P(c.x+w,0,c.z-w),t1=P(c.x-w,h,c.z+w),t2=P(c.x+w,h,c.z+w);const fk=fogK(f1[2]);
  g.save();g.globalAlpha=a;g.fillStyle=mix([120,92,58],fk,o.dark?.3:1);g.fillRect(f1[0],f1[1],f2[0]-f1[0],f2[1]-f1[1]);g.fillStyle=mix([150,118,76],fk,o.dark?.3:1);g.beginPath();g.moveTo(f1[0],f1[1]);g.lineTo(f2[0],f1[1]);g.lineTo(t2[0],t2[1]);g.lineTo(t1[0],t1[1]);g.fill();
  g.strokeStyle=mix([70,52,30],fk);g.lineWidth=Math.max(1,(f2[0]-f1[0])*.04);g.strokeRect(f1[0],f1[1],f2[0]-f1[0],f2[1]-f1[1]);g.beginPath();g.moveTo(f1[0],f1[1]);g.lineTo(f2[0],f2[1]);g.stroke();
  if(c.open){const cx=(t1[0]+t2[0])/2,cy=f1[1]-(f2[0]-f1[0])*.05,s=(f2[0]-f1[0])/300;(c.items||[]).forEach((it,i)=>{const x=cx+(i-(c.items.length-1)/2)*70*s*3,y=cy-30*s*3+Math.sin(t*2+i)*4;item(g,it,x,y,s*3,t)})}g.restore()}
function item(g,k,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);
  if(k==='agua'){g.fillStyle='rgba(220,235,240,.85)';g.fillRect(-14,-60,28,70);g.fillStyle='#e8e0cc';g.fillRect(-14,-34,28,22);g.fillStyle='#7a4a20';g.font='10px Inter';g.fillText('ALM.',-12,-19);g.fillStyle='#3a6ac8';g.fillRect(-8,-70,16,10)}
  if(k==='pila'){g.fillStyle='#d8b030';g.fillRect(-10,-40,20,40);g.fillStyle='#222';g.fillRect(-10,-40,20,10);g.fillRect(-4,-44,8,4)}
  if(k==='comida'){g.fillStyle='#b8b8b8';g.fillRect(-20,-36,40,36);g.fillStyle='#c33';g.fillRect(-20,-26,40,14)}
  if(k==='medicina'){g.fillStyle='#eee';g.fillRect(-22,-30,44,30);g.fillStyle='#d22';g.fillRect(-4,-26,8,22);g.fillRect(-12,-18,24,8)}
  if(k==='ceras'){['#e33','#36c','#3a3','#fc3'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(-20+i*11,-44,8,44)})}
  if(k==='pieza'){g.strokeStyle='#888';g.lineWidth=8;g.beginPath();g.arc(0,-24,20,0,7);g.stroke();g.fillStyle='#666';g.fillRect(-4,-30,8,12)}
  if(k==='raton'){g.fillStyle='#8a8478';g.beginPath();g.ellipse(0,-12,22,12,0,0,7);g.fill();g.beginPath();g.arc(18,-18,8,0,7);g.fill();g.strokeStyle='#8a8478';g.lineWidth=2;g.beginPath();g.moveTo(-22,-12);g.quadraticCurveTo(-40,-20+Math.sin(t*8)*6,-50,-6);g.stroke();g.fillStyle='#000';g.fillRect(20,-20,3,3)}
  g.restore()}
// campamento lejano: tiendas, luces cálidas y gente
function camp(g,P,t,fogK){const z=34;for(let i=0;i<7;i++){const x=-7+i*2.3+hash(i)*.6,c=P(x,0,z+hash(i*3)*4),s=720/c[2];const fk=fogK(c[2])*.7;
    g.fillStyle=`rgba(${lerp(70,90,fk)|0},${lerp(60,90,fk)|0},${lerp(50,86,fk)|0},1)`;g.beginPath();g.moveTo(c[0]-s*.9,c[1]);g.lineTo(c[0],c[1]-s*1.1);g.lineTo(c[0]+s*.9,c[1]);g.fill();
    if(i%2===0)glowAt(g,c[0],c[1]-s*.35,s*1.6,[255,170,90],.35*(.85+.15*Math.sin(t*9+i)))}
  g.strokeStyle='rgba(40,36,30,.8)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<=24;i++){const x=-8+i*.7,p=P(x,2.4-Math.sin(i/24*Math.PI*3)**2*.4,z-1);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();
  for(let i=0;i<=24;i+=2){const x=-8+i*.7,p=P(x,2.4-Math.sin(i/24*Math.PI*3)**2*.4,z-1);g.fillStyle=`rgba(255,${200+40*hash(i)|0},140,.95)`;g.beginPath();g.arc(p[0],p[1]+3,2.6,0,7);g.fill();glowAt(g,p[0],p[1]+3,16,[255,190,110],.4)}
  [[-3,z-2],[1.5,z-1.5],[4,z-2.5]].forEach(([x,zz],i)=>{const p=P(x+Math.sin(t*.3+i)*.3,0,zz);humanoid(g,p[0],p[1],720*1.75/p[2],{c:'#0b0a09',t:t*2+i})})}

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
  const K=o.K?o.K(secs):walkK(secs,o.d??t*.5,t,{y:o.y,yaw:o.yaw,pitch:o.pitch});if(o.torch)env.torch={x:W/2+Math.sin(t*.8)*120,y:H*.55,i:o.torch};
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
  if(gone>0){g.save();g.globalAlpha=gone*.75;g.fillStyle='rgba(245,244,236,.8)';const hx=W*.52,hy=H*.42;g.beginPath();g.ellipse(hx,hy+40,120,140,0,0,7);g.fill();[-110,-40,30,95].forEach((dx,i)=>{g.beginPath();g.ellipse(hx+dx,hy-180+Math.abs(dx)*.3,30,80,dx*.002,0,7);g.fill()});g.beginPath();g.ellipse(hx+180,hy+60,30,70,-.8,0,7);g.fill();g.restore()}
  const hx=W*.52+(1-press)*60+gone*260,hy=H*.42+gone*500,sc=1.12-press*.12;g.save();g.translate(hx,hy);g.scale(sc,sc);g.globalAlpha=1-gone*.2;g.filter='blur(1.6px) saturate(.75) brightness(.8)';
  g.save();g.translate(26,22);g.fillStyle='rgba(0,0,0,.35)';g.filter='blur(14px)';rr(g,-140,-60,290,260,90);g.fill();[-110,-40,30,95].forEach(dx=>{rr(g,dx-32,-300+Math.abs(dx)*.3,64,280,32);g.fill()});g.filter='none';g.restore();
  const skin=g.createLinearGradient(-200,-300,220,300);skin.addColorStop(0,'#b88a6c');skin.addColorStop(.55,'#8e624a');skin.addColorStop(1,'#4e3426');g.fillStyle=skin;g.strokeStyle='rgba(40,20,10,.5)';g.lineWidth=4;
  rr(g,-140,-60,290,260,90);g.fill();[-110,-40,30,95].forEach((dx,i)=>{rr(g,dx-32,-300+Math.abs(dx)*.3,64,280,32);g.fill();g.stroke()});g.save();g.translate(170,80);g.rotate(-.8);rr(g,-34,-130,68,200,34);g.fill();g.stroke();g.restore();
  g.strokeStyle='rgba(60,34,22,.45)';g.lineWidth=3;[-110,-40,30,95].forEach(dx=>{const y0=-300+Math.abs(dx)*.3;[90,170].forEach(yy=>{g.beginPath();g.moveTo(dx-18,y0+yy);g.quadraticCurveTo(dx,y0+yy+6,dx+18,y0+yy);g.stroke()});g.fillStyle='rgba(225,190,170,.55)';rr(g,dx-20,y0+8,40,46,18);g.fill()});
  g.fillStyle='rgba(250,250,244,'+(.25+gone*.55)+')';[-110,-40,30,95].forEach(dx=>{rr(g,dx-30,-296+Math.abs(dx)*.3,60,70,30);g.fill()});g.fillRect(-120,120,260,60);
  g.fillStyle='#000';g.fillRect(-160,200,340,500);g.restore();
  g.filter='none';
  for(let i=0;i<70;i++){const k=(ks*.4+hash(i))%1,x=W*.5+(hash(i*3)-.5)*500,y=H*.3+k*700;g.fillStyle=`rgba(240,238,230,${.5*(1-k)*gone})`;g.fillRect(x+Math.sin(k*9+i)*10,y,3,3)}
  const vg=g.createRadialGradient(W*.55,H*.42,200,W*.55,H*.42,1100);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=vg;g.fillRect(0,0,W,H);torchFX(g,t,W*.55,H*.4,700,.12);darkOver(g,.12)}

// ---------- NIVEL 3: estación eléctrica ----------
const BRK3=[[124,58,42],[98,82,62],[72,68,64],[142,112,72],[90,48,40],[110,96,84]];
const SPARKS=(()=>{const a=[];let t=CH[2]+1;let i=0;while(t<CH[3]){a.push({t,id:i%4,dur:.08+hash(i*3)*.14});t+=.9+hash(i*7+2)*2.6;i++}return a})();
const sparkOn=(t,id)=>SPARKS.some(s=>s.id===id&&t>=s.t&&t<s.t+s.dur);
function eboxF(id,t){return (g,it,K)=>{g.fillStyle='#8a8c86';g.fillRect(0,0,50,60);g.strokeStyle='#333';g.lineWidth=2;g.strokeRect(3,3,44,54);g.fillStyle='#e2c442';g.beginPath();g.moveTo(25,12);g.lineTo(37,34);g.lineTo(13,34);g.fill();g.fillStyle='#111';g.font='700 14px Inter';g.textAlign='center';g.fillText('!',25,32);
  g.fillStyle=hash(Math.floor(t*3)+id)>.5?'#e0162b':'#401010';g.beginPath();g.arc(40,50,3,0,7);g.fill();
  if(sparkOn(t,id)){g.strokeStyle='#fff6c0';g.shadowColor='#ffd060';g.shadowBlur=20;g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();g.moveTo(25,58);let x=25,y=58;for(let j=0;j<4;j++){x+=(hash(t*99+i*7+j)-.5)*30;y+=6+hash(t*77+i+j)*10;g.lineTo(x,y)}g.stroke()}g.shadowBlur=0}}}
function L3(g,t,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const S=o.S||sec(0,o.z0??0,0,o.len||30),w=o.w??1.15,h=o.h??2.7;const Q=[],env={lights:[],amb:o.amb??.035,fall:.2,fogD:o.fogD??.1,fogC:[9,8,8],tint:[1,.94,.86]};
  buildCorr(Q,S,{w,h,s0:o.s0,wall:(sd,s)=>BRK3[Math.floor(hash(Math.floor(s)*3.7+sd*11)*BRK3.length)],floor:(s,u)=>[96,92,84].map(v=>v*(.85+hash(Math.floor(s*2)+u)*.2)),ceil:()=>[38,36,34],wallF:brickF(.2,.42,'rgba(20,14,10,.4)'),endF:o.endF,endC:o.endC||[70,60,52],
    floorF:(g,K,it,q)=>{if(it.d>8||!it.all)return;g.fillStyle='rgba(200,190,170,.06)';for(let i=0;i<6;i++){const p=K.P(...wp(S,lerp(q.u0,q.u1,hash(q.s0*9+i)),0,lerp(q.s0,q.s1,hash(q.s0*5+i*3))));if(p){g.beginPath();g.ellipse(p[0],p[1],K.F*.25/it.d,K.F*.06/it.d,0,0,7);g.fill()}}}});
  const s0=o.s0??0;
  if(!o.narrow){pipe(Q,S,-1,w,.35,.08,[22,20,20],s0,S.len,{f:(g,K,it,q)=>{if(it.d>10||!it.all)return;const s=(q.s0+q.s1)/2;if(hash(Math.floor(s*3))<.6)return;const p=K.P(...wp(S,q.pu,q.py-q.pr,s));if(!p)return;const k=(t*.9+hash(s))%1;
      g.fillStyle='#050404';g.beginPath();g.ellipse(p[0],p[1]+k*K.F*.3/it.d,K.F*.012/it.d,K.F*.022/it.d,0,0,7);g.fill();g.beginPath();g.ellipse(p[0],p[1],K.F*.015/it.d,K.F*.012/it.d,0,0,7);g.fill()}});
    pipe(Q,S,1,w,h-.35,.1,[20,18,18],s0,S.len);pipe(Q,S,1,w,.6,.05,[88,84,80],s0,S.len)}
  for(let k=0;k<5;k++){const u=-w*.8+k*w*.4;for(let s=Math.max(s0,0)+k*.7;s<S.len-2;s+=2.6){const pts=[];for(let j=0;j<=6;j++){const ss=s+j*2.6/6;pts.push(wp(S,u,h-.06-Math.sin(j/6*Math.PI)*(.18+hash(k+s)*.2),ss))}lineItem(Q,pts,[26,24,22],.014)}}
  if(!o.narrow)[[-1,3,0],[1,7,1],[-1,12,2],[1,17,3],[-1,22,0],[1,26,1]].forEach(([sd,s,id])=>{if(s<S.len-1&&s>s0)wallThing(Q,S,sd,w,s,s+.5,1.2,1.8,[120,122,116],50,60,eboxF(id,t),{off:.08})});
  if(!o.narrow&&!o.noMach)[[1,10],[-1,18]].forEach(([sd,s])=>{if(s+1.8<S.len)box(Q,S,sd,w,s,1.8,.5,0,1.9,[64,70,66],{h,f:(g,K,it,q)=>{if(it.d>14)return;const f=faceW(S,q.u,q.s0,q.s1,q.y0,q.y1);texQuad(g,K,f,180,190,gg=>{machF(gg,it,K,env,t*1.7)})}})});
  for(let s=2;s<S.len;s+=4){const on=o.lightsOn?o.lightsOn(s,t):flick(t*.8+s*2.3,.45)*.8;tube(Q,env,S,0,h,s,on,{lw:.1,ll:.55,i:.85,col:[225,235,215],gcol:[210,225,200]})}
  if(o.bars!=null){const sb=o.bars;const pts=[];for(let u=-w+.07;u<w;u+=.14)lineItem(Q,[wp(S,u,0,sb),wp(S,u,h/2,sb),wp(S,u,h,sb)],[52,40,34],.03,{bias:-.05});[.25,h/2,h-.2].forEach(y=>lineItem(Q,[wp(S,-w,y,sb),wp(S,0,y,sb),wp(S,w,y,sb)],[46,36,30],.035,{bias:-.06}))}
  if(o.extra)o.extra(Q,S,w,h,env);
  const K=o.K?o.K(S):walkK([S],o.d??(t*.45),t,{y:o.y,yaw:o.yaw,pitch:o.pitch,F:o.F,sh:o.sh});if(o.torch)env.torch={x:W/2+Math.sin(t*.8)*110,y:H*.55,i:o.torch};
  drawWorld(g,K,Q,env);if(o.post)o.post(g,K,env,S);if(o.torch)torchFX(g,t,W/2+Math.sin(t*.8)*110,H*.55,560,.2*o.torch)}
// grupo de entidades en formación
function brigade(g,K,t,n,s0,a,S,step=0){for(let i=0;i<n;i++){const u=(i%3-1)*.6,s=s0+Math.floor(i/3)*1.2+hash(i)*.3-step;const p=K.P(...wp(S,u,0,s));if(!p)continue;humanoid(g,p[0],p[1],K.F*1.85/p[2],{a,c:'#020202',eyes:'rgba(255,240,220,.95)',t:t*2+i*.4})}}
// polillas de la muerte en 3D
function mothSwarm(g,K,t,n,cx,cy,cz,spread,sz=.35,col){for(let i=0;i<n;i++){const ph=hash(i*3.1)*7,x=cx+Math.sin(t*(.6+hash(i)*.8)+ph)*spread*(.4+hash(i*5)),y=cy+Math.sin(t*(.9+hash(i*7))+ph*2)*spread*.35,z=cz+Math.cos(t*(.5+hash(i*9)*.6)+ph)*spread*.6;
  const p=K.P(x,y,z);if(p)moth(g,p[0],p[1],K.F*sz/p[2],t,ph,col)}}
function elevDoor(open,t){return (g,it,K)=>{g.fillStyle='#2a2c2c';g.fillRect(0,0,230,270);g.fillStyle='#16110c';g.fillRect(60,50,110,220);
  const o=clamp(open);if(o>0){const gr=g.createLinearGradient(0,50,0,270);gr.addColorStop(0,'#fff8e6');gr.addColorStop(1,'#d8c8a0');g.fillStyle=gr;g.fillRect(115-55*o,50,110*o,220)}
  g.fillStyle='#8a8e8e';g.fillRect(60,50,55*(1-o),220);g.fillRect(115+55*o,50,55*(1-o),220);g.strokeStyle='#4a4e4e';g.lineWidth=2;g.strokeRect(60,50,110,220);
  g.fillStyle='#111';g.fillRect(85,18,60,22);g.fillStyle='#ff8a2a';g.font='18px VT';g.textAlign='center';g.fillText(o>0?'▲ ?':'3',115,35);g.fillStyle='#ccc';g.beginPath();g.arc(190,160,6,0,7);g.fill()}}

// ---------- NIVEL 4: oficina vacía ----------
function winF(trap,t,k){return (g,it,K)=>{g.fillStyle='#cfccc2';g.fillRect(0,0,180,130);if(trap){const gr=g.createLinearGradient(0,8,0,122);gr.addColorStop(0,'#eaf2ff');gr.addColorStop(.55,'#cfe0f4');gr.addColorStop(.56,'#9aa890');gr.addColorStop(1,'#6e7a64');g.fillStyle=gr;g.fillRect(8,8,164,114);
    g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(130,36,10+Math.sin(t*3)*2,0,7);g.fill();if(k>0){g.fillStyle=`rgba(200,20,30,${k*.35})`;g.fillRect(8,8,164,114)}}
  else{g.fillStyle='#050506';g.fillRect(8,8,164,114);g.fillStyle='rgba(255,255,255,.05)';g.beginPath();g.moveTo(20,10);g.lineTo(70,10);g.lineTo(30,120);g.lineTo(10,120);g.fill()}
  g.fillStyle='#bdb9ae';g.fillRect(86,8,8,114);g.fillRect(8,62,164,6)}}
function L4(g,t,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const S=sec(0,0,0,o.len||34),w=o.w??5,h=2.8;const Q=[],env={lights:[],amb:o.amb??.06,fall:.1,fogD:.04,fogC:[30,32,34],tint:[.97,1,.95],max:1.12};
  buildCorr(Q,S,{w,h,cell:1.7,wall:(sd,s)=>[188,184,172].map(v=>v*(.95+hash(Math.floor(s)+sd)*.06)),floor:(s,u)=>[80,84,94].map(v=>v*(.9+hash(Math.floor(s)*3+Math.floor(u))*.14)),ceil:()=>[196,196,190],
    ceilF:gridF(.6,'rgba(80,80,80,.35)'),floorF:gridF(.5,'rgba(0,0,0,.1)'),open:o.open||[{side:-1,a:6,b:9,dep:4},{side:-1,a:19,b:22,dep:5}],endC:[176,172,160],
    wallF:(g,K,it,q)=>{if(it.d>14||!it.all||q.u==null)return;const a=K.P(...wp(q.S,q.u,.1,q.s0)),b=K.P(...wp(q.S,q.u,.1,q.s1));if(a&&b){g.strokeStyle='rgba(60,56,50,.6)';g.lineWidth=Math.max(1,K.F*.03/it.d);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}});
  let li=0;for(let s=1.6;s<S.len;s+=3.2)for(const u of [-w*.55,0,w*.55]){const on=o.lightsOn?o.lightsOn(li,t,s):(hash(li*7.3)>.18?flick(t*.4+li,.15):0);tube(Q,env,S,u,h,s,on,{lw:.3,ll:.3,i:.34,col:[240,244,236],gcol:[220,232,220],gr:.9});li++}
  for(let s=2.5;s<S.len-2;s+=3.4){const trap=o.trapS!=null&&Math.abs(s-o.trapS)<.1;wallThing(Q,S,1,w,s,s+1.8,.95,2.25,trap?[240,244,255]:[10,10,12],180,130,winF(trap,t,o.trapK||0),{e:trap?1:null});
    if(trap){const p=wp(S,w-.2,1.6,s+.9);env.lights.push({x:p[0],y:p[1],z:p[2],i:1.6,on:1})}}
  [[2,9],[-2.2,16],[2,24]].forEach(([u,s])=>cube(Q,S,u-.3,u+.3,0,h,s,s+.6,[176,172,162]));
  (o.props||[]).forEach(p=>{const s=p.s,sd=p.side||-1;
    if(p.k==='cooler'){const u0=sd*(w-.45);cube(Q,S,Math.min(u0,u0+sd*.35),Math.max(u0,u0+sd*.35),0,1.0,s,s+.35,[210,210,206]);cube(Q,S,Math.min(u0,u0+sd*.35)+.04,Math.max(u0,u0+sd*.35)-.04,1.0,1.45,s+.04,s+.31,[110,160,210],{bias:-.02})}
    if(p.k==='vend'){const u1=sd*(w-.85),uw=sd*w;cube(Q,S,Math.min(u1,uw),Math.max(u1,uw),0,1.9,s,s+1,[70,30,32],{[sd<0?'sideR':'sideL']:(g,K,it,q)=>{const f=faceW(S,q.u,q.s0,q.s1,q.y0,q.y1);texQuad(g,K,f,100,190,vendF)}});const p2=wp(S,u1,1.2,s+.5);env.lights.push({x:p2[0],y:p2[1],z:p2[2],i:.5,on:1})}
    if(p.k==='fountain')wallThing(Q,S,sd,w,s,s+.5,.75,1.05,[180,184,186],50,30,(g)=>{g.fillStyle='#b8bcbe';g.fillRect(0,0,50,30);g.fillStyle='#6a6e70';g.fillRect(8,6,34,10);g.fillStyle='#ddd';g.fillRect(22,2,6,6)});
    if(p.k==='stairs')wallThing(Q,S,sd,w,s,s+1.1,0,2.5,[120,116,104],110,250,(g)=>{g.fillStyle='#7c776a';g.fillRect(0,40,110,210);g.fillStyle='#5e5a50';g.fillRect(10,50,90,200);g.fillStyle='#bcb8ac';g.fillRect(18,120,74,8);g.fillStyle='#d8d4c8';g.fillRect(80,150,8,24);
      g.fillStyle='#0b3a1c';g.fillRect(15,2,80,30);g.fillStyle='#4dff8a';g.shadowColor='#4dff8a';g.shadowBlur=14;g.font='700 15px Inter';g.textAlign='center';g.fillText('ESCALERA',55,23);g.shadowBlur=0});
    if(p.k==='chair')cube(Q,S,p.u-.25,p.u+.25,.42,.5,s,s+.5,[40,40,44]);
  });
  const K=o.K?o.K(S):walkK([S],o.d??(t*.45),t,{y:o.y,yaw:o.yaw,pitch:o.pitch,dx:o.dx});drawWorld(g,K,Q,env);if(o.post)o.post(g,K,env,S)}
function vendF(g){g.fillStyle='#5a1e22';g.fillRect(0,0,100,190);g.fillStyle='#1a1418';g.fillRect(8,12,62,130);for(let r=0;r<5;r++)for(let c=0;c<4;c++){const x=14+c*14,y=20+r*24;g.fillStyle='rgba(230,236,240,.85)';g.fillRect(x,y,8,18);g.fillStyle='#e8dcc0';g.fillRect(x,y+7,8,6)}
  const gl=g.createLinearGradient(8,12,70,142);gl.addColorStop(0,'rgba(255,255,255,.18)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(8,12,62,130);g.fillStyle='#e8e0c8';g.font='700 9px Inter';g.fillText('AGUA DE',74,30);g.fillText('ALMENDRAS',73,42);
  g.fillStyle='#222';g.fillRect(76,60,18,30);g.fillStyle='#111';g.fillRect(12,152,56,24)}
// primer plano: máquina expendedora y dispensador
function vendShot(g,t,ks){L4(g,t,{d:14,yaw:-.95+Math.sin(t*.3)*.03,dx:1.2,props:[{k:'vend',s:16,side:-1},{k:'cooler',s:17.4,side:-1},{k:'fountain',s:18.4,side:-1}]})}

// ---------- NIVEL 5: hotel de los años 20-30 ----------
const doorNum=(s,sd,t)=>{let n=100+Math.floor(hash(Math.floor(s*7)+sd*31)*9800);if(t!=null&&hash(Math.floor(t*1.3)+s)>.93)n=100+Math.floor(hash(Math.floor(t*9))*9800);return String(n)};
function doorF(num,o={}){return (g)=>{g.fillStyle='#3a2416';g.fillRect(0,0,100,220);g.fillStyle='#2a1a10';g.fillRect(8,8,84,212);g.strokeStyle='#1a0e06';g.lineWidth=3;g.strokeRect(16,18,68,80);g.strokeRect(16,110,68,96);
  if(o.open>0){g.fillStyle='#030201';g.fillRect(8,8,84*o.open,212)}
  g.fillStyle='#c9a04a';g.fillRect(34,100,32,14);g.fillStyle='#3a2416';g.font='700 10px Inter';g.textAlign='center';g.fillText(num,50,111);g.fillStyle='#d8b060';g.beginPath();g.arc(80,128,5,0,7);g.fill()}}
// puerta que se abre de verdad en 3D: la hoja gira sobre la bisagra hacia dentro de la habitación
function openDoor3D(Q,S,sd,w,ss,k,num){const u=sd*(w-.012),P=faceW(S,u,ss,ss+1,0,2.2),th=k*Math.PI*.5;
  Q.push({p:wq(S,u,0,2.2,ss,ss+1),c:[58,36,22],bias:.2,f:(g,K,it)=>{texQuad(g,K,P,100,220,gg=>{gg.fillStyle='#3a2416';gg.fillRect(0,0,100,220);const gr=gg.createLinearGradient(0,0,0,220);gr.addColorStop(0,'#070403');gr.addColorStop(1,'#1a0c06');gg.fillStyle=gr;gg.fillRect(8,8,84,212)});
    const sp=P.map(p=>K.P(...p));if(sp.some(p=>!p))return;const fu=u+sd*Math.sin(th)*.92,fs=ss+.04+Math.cos(th)*.92;
    const slab=[wp(S,u,2.17,ss+.04),wp(S,fu,2.17,fs),wp(S,u,.02,ss+.04),wp(S,fu,.02,fs)];
    g.save();g.beginPath();g.moveTo(sp[0][0],sp[0][1]);g.lineTo(sp[1][0],sp[1][1]);g.lineTo(sp[3][0],sp[3][1]);g.lineTo(sp[2][0],sp[2][1]);g.closePath();g.clip();
    texQuad(g,K,slab,84,212,gg=>{gg.translate(-8,-8);doorF(num)(gg)},{L:Math.max(.25,it.L*(1-k*.5)),fk:it.fk,fc:[16,7,5]});g.restore()}})}
function paintF(eyeDx,t,o={}){return (g)=>{g.fillStyle='#6a4a1a';g.fillRect(0,0,80,95);g.fillStyle='#a88438';g.fillRect(3,3,74,89);g.fillStyle='#5a3e14';g.fillRect(7,7,66,81);
  const bg=g.createRadialGradient(36,34,3,40,46,52);bg.addColorStop(0,'#4a3a26');bg.addColorStop(.6,'#22180e');bg.addColorStop(1,'#0c0805');g.fillStyle=bg;g.fillRect(9,9,62,77);
  g.fillStyle='#0e0a08';g.beginPath();g.moveTo(10,86);g.quadraticCurveTo(14,60,40,57);g.quadraticCurveTo(66,60,70,86);g.fill();g.fillStyle='#cfc4ae';g.beginPath();g.moveTo(35,58);g.lineTo(40,68);g.lineTo(45,58);g.fill();g.fillStyle='#3a0e10';g.fillRect(39,62,2.4,14);
  const sk=g.createLinearGradient(28,26,52,52);sk.addColorStop(0,'#b89a7a');sk.addColorStop(.6,'#8a6a50');sk.addColorStop(1,'#4a3424');g.fillStyle=sk;g.beginPath();g.ellipse(40,40,11,15,0,0,7);g.fill();g.fillRect(36,50,8,8);
  g.fillStyle='#120c08';g.beginPath();g.ellipse(40,28,12.5,7,0,Math.PI*.95,Math.PI*2.05);g.fill();g.fillRect(28,26,3,8);g.fillRect(49,26,3,8);
  g.strokeStyle='rgba(30,18,10,.8)';g.lineWidth=1;g.beginPath();g.moveTo(31,34.5);g.lineTo(37,34);g.moveTo(43,34);g.lineTo(49,34.5);g.stroke();
  const ex=clamp(eyeDx,-1,1)*1.5,glow=o.glow||0;[35,45].forEach(x=>{g.fillStyle='#bfb29a';g.beginPath();g.ellipse(x,38,2.6,1.4,0,0,7);g.fill();g.fillStyle=glow?`rgba(255,${190-150*glow|0},${110-100*glow|0},1)`:'#160e08';g.beginPath();g.arc(x+ex,38,1.15,0,7);g.fill();if(glow){g.shadowColor='#f30';g.shadowBlur=6*glow;g.fill();g.shadowBlur=0}});
  g.strokeStyle='rgba(50,30,20,.7)';g.beginPath();g.moveTo(40,39);g.lineTo(39,45);g.lineTo(41,45.5);g.stroke();g.strokeStyle='#4a2a1e';g.lineWidth=1.1;g.beginPath();g.moveTo(36.5,49.5);g.quadraticCurveTo(40,50.2+(o.smile||0)*2.2,43.5,49.5);g.stroke();
  g.fillStyle='rgba(190,150,60,.10)';g.fillRect(9,9,62,77);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=.4;g.beginPath();for(let i=0;i<14;i++){const x=9+hash(i*3)*62,y=9+hash(i*5)*77;g.moveTo(x,y);g.lineTo(x+(hash(i*7)-.5)*14,y+(hash(i*9)-.5)*14)}g.stroke();
  const vg=g.createRadialGradient(40,46,20,40,46,50);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=vg;g.fillRect(9,9,62,77)}}
const wpaperF=(g,K,it,q)=>{if(it.d>12||!it.all||q.u==null)return;const {S,u}=q;g.strokeStyle=`rgba(210,170,80,${.32*(1-it.fk)})`;g.lineWidth=Math.max(1,K.F*.012/it.d);g.beginPath();
  for(let s=Math.ceil(q.s0/.33)*.33;s<q.s1;s+=.33){const a=K.P(...wp(S,u,q.y0,s)),b=K.P(...wp(S,u,q.y1-.2,s));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke();
  if(it.d<7){g.fillStyle=`rgba(215,175,85,${.28*(1-it.fk)})`;for(let s=Math.ceil(q.s0/.33)*.33+.165;s<q.s1;s+=.33)for(let y=q.y0+.25;y<q.y1-.3;y+=.4){const p=K.P(...wp(S,u,y,s));if(p){const r=K.F*.045/it.d;g.beginPath();g.moveTo(p[0],p[1]-r);g.lineTo(p[0]+r*.6,p[1]);g.lineTo(p[0],p[1]+r);g.lineTo(p[0]-r*.6,p[1]);g.fill()}}}
  const a=K.P(...wp(S,u,q.y0+.02,q.s0)),b=K.P(...wp(S,u,q.y0+.02,q.s1)),c=K.P(...wp(S,u,q.y1-.15,q.s0)),d=K.P(...wp(S,u,q.y1-.15,q.s1));g.strokeStyle='rgba(200,160,70,.7)';g.lineWidth=Math.max(1.5,K.F*.03/it.d);g.beginPath();if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}if(c&&d){g.moveTo(c[0],c[1]);g.lineTo(d[0],d[1])}g.stroke()};
const wainF=(g,K,it,q)=>{if(it.d>10||!it.all||q.u==null)return;const {S,u}=q;g.strokeStyle='rgba(20,10,4,.5)';g.lineWidth=Math.max(1,K.F*.012/it.d);for(let s=Math.ceil(q.s0/.75)*.75;s<q.s1;s+=.75){const pts=[[s+.08,.15],[s+.67,.15],[s+.67,.8],[s+.08,.8]].map(([ss,y])=>K.P(...wp(S,u,y,ss)));if(pts.some(p=>!p))continue;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke()}};
function L5(g,t,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const S=o.S||sec(0,0,0,o.len||40),w=o.w??1.5,h=o.h??3.1;const Q=[],env={lights:[],amb:o.amb??.05,fall:o.fall??.22,fogD:o.fogD??.085,fogC:o.fogC||[16,7,5],tint:o.tint||[1.14,.95,.76]};
  const marble=o.marble;
  buildCorr(Q,S,{w,h,split:.95,cell:o.cell||1.5,wall:()=>[120,24,26],wallLo:()=>[76,44,28],wallF:wpaperF,wallLoF:wainF,ceil:()=>[132,108,80],endC:o.endC||[110,22,24],endF:o.endF,noEnd:o.noEnd,
    floor:(s,u)=>marble?(((Math.floor(s/1.5)+Math.floor((u+w)/1.5))%2)?[196,190,180]:[58,40,34]):(Math.abs(u+w/(o.cell?1:3))<0?[0,0,0]:[110,22,26]),
    floorF:marble?null:(g,K,it,q)=>{if(it.d>16||!it.all)return;g.strokeStyle=`rgba(200,150,60,${.55*(1-it.fk)})`;g.lineWidth=Math.max(1,K.F*.02/it.d);g.beginPath();[-w+.18,w-.18].forEach(u=>{if(u<q.u0||u>q.u1)return;const a=K.P(...wp(q.S,u,0,q.s0)),b=K.P(...wp(q.S,u,0,q.s1));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}});g.stroke();
      if(it.d<8){g.fillStyle=`rgba(200,150,60,${.3*(1-it.fk)})`;for(let s=Math.ceil(q.s0/.6)*.6;s<q.s1;s+=.6)for(let u=q.u0+.3;u<q.u1;u+=.6){const p=K.P(...wp(q.S,u,0,s));if(p){const r=K.F*.06/it.d;g.beginPath();g.moveTo(p[0],p[1]-r*.4);g.lineTo(p[0]+r,p[1]);g.lineTo(p[0],p[1]+r*.4);g.lineTo(p[0]-r,p[1]);g.fill()}}}}});
  const sp=o.sp||3;
  if(!o.noDoors)for(let s=1;s<S.len-1;s+=sp)[-1,1].forEach(sd=>{const ss=s+(sd>0?sp/2:0);if(ss+1>S.len)return;const od=o.openDoor&&o.openDoor.side===sd&&Math.abs(o.openDoor.s-ss)<.01?o.openDoor.k:0;
    if(od>0){openDoor3D(Q,S,sd,w,ss,od,doorNum(ss,sd,o.numT));return}
    wallThing(Q,S,sd,w,ss,ss+1,0,2.2,[58,36,22],100,220,doorF(doorNum(ss,sd,o.numT)))});
  if(!o.noGap)for(let s=1,k=0;s<S.len-2;s+=sp,k++)[-1,1].forEach(sd=>{const c=s+2+(sd>0?sp/2:0);if(c>S.len-1)return;
    if((k+(sd>0?1:0))%2===0||o.noPaint){const lp=wp(S,sd*(w-.25),2.1,c);const on=o.lightsOn?o.lightsOn(c,sd,t):(.85+.15*Math.sin(t*7+c*3)*Math.sin(t*11.3+c));
      env.lights.push({x:lp[0],y:lp[1],z:lp[2],i:1.05,on});wallThing(Q,S,sd,w,c-.13,c+.13,1.85,2.25,[160,120,50],26,40,(g)=>{g.fillStyle='#a07a30';g.fillRect(9,14,8,26);g.fillRect(2,14,22,4);g.fillStyle='#f0e0c0';g.fillRect(3,4,4,10);g.fillRect(19,4,4,10);g.fillStyle=`rgba(255,${200+40*on|0},140,${on})`;g.beginPath();g.ellipse(5,2,2.5,4,0,0,7);g.ellipse(21,2,2.5,4,0,0,7);g.fill()});
      Q.push({p:[lp,lp,lp],c:[0,0,0],a:0,bias:.25,f:(g,K,it)=>glowAt(g,it.cx,it.cy,K.F*1.1/it.d,[255,180,100],.38*on*(1-it.fk))})}
    else{const cz=o.camZ??0;const dx=sd<0?(cz-c)/3:-(cz-c)/3;wallThing(Q,S,sd,w,c-.4,c+.4,1.3,2.25,[140,104,40],80,95,paintF(dx,t,o.paintO||{}))}});
  if(o.extra)o.extra(Q,S,w,h,env);
  const K=o.K?o.K(S):walkK([S],o.d??(t*.42),t,{y:o.y,yaw:o.yaw,pitch:o.pitch,dx:o.dx,F:o.F,sh:o.sh});drawWorld(g,K,Q,env);if(o.post)o.post(g,K,env,S);
  const hz=g.createLinearGradient(0,0,0,H);hz.addColorStop(0,'rgba(60,20,0,.12)');hz.addColorStop(1,'rgba(30,8,0,.2)');g.fillStyle=hz;g.fillRect(0,0,W,H)}
// tocadiscos antiguo (primer plano)
function jazzShot(g,t,ks){L5(g,t,{d:3+ks*.1,yaw:-.25,amb:.04});darkOver(g,.5);const cx=W*.5,cy=H*.68;g.save();g.translate(cx,cy);
  g.fillStyle='#3a2214';rr(g,-520,-60,1040,520,20);g.fill();g.fillStyle='#2a180c';g.fillRect(-500,-40,1000,40);const gr=g.createLinearGradient(-520,0,520,0);gr.addColorStop(0,'rgba(255,200,120,.0)');gr.addColorStop(.5,'rgba(255,200,120,.12)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(-520,-60,1040,520);
  g.save();g.scale(1,.34);g.translate(-80,-260);g.fillStyle='#0c0a09';g.beginPath();g.arc(0,0,380,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=2;for(let r=90;r<370;r+=9){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
  const a=t*3.5;g.strokeStyle='rgba(255,230,180,.16)';g.lineWidth=30;g.beginPath();g.arc(0,0,250,a,a+.5);g.stroke();g.beginPath();g.arc(0,0,250,a+Math.PI,a+Math.PI+.5);g.stroke();g.fillStyle='#8a1a1a';g.beginPath();g.arc(0,0,85,0,7);g.fill();g.fillStyle='#e8d8b0';g.font='700 30px Inter';g.textAlign='center';g.fillText('JAZZ',0,10);g.fillStyle='#ccc';g.beginPath();g.arc(0,0,8,0,7);g.fill();g.restore();
  g.strokeStyle='#b8a070';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(380,-150);g.lineTo(150,-120+Math.sin(t*20)*1.5);g.stroke();g.fillStyle='#d8c090';g.beginPath();g.arc(380,-150,26,0,7);g.fill();
  g.fillStyle='#1c120a';rr(g,-470,40,940,360,14);g.fill();g.strokeStyle='rgba(180,130,60,.5)';g.lineWidth=3;for(let i=0;i<14;i++){g.beginPath();g.moveTo(-430+i*62,70);g.lineTo(-430+i*62,380);g.stroke()}g.restore();
  glowAt(g,W*.72,H*.2,500,[255,170,90],.18);
  for(let i=0;i<4;i++){const k=(t*.25+i*.25)%1;g.save();g.globalAlpha=(1-k)*.5;g.fillStyle='#e8d0a0';g.font=`${60+k*30}px VT`;g.fillText('♪',W*.45+i*120+Math.sin(t+i)*30,H*.45-k*300);g.restore()}}
// mesa de mahjong bajo la lámpara de araña
function mahjongShot(g,t,ks){g.fillStyle='#0a0504';g.fillRect(0,0,W,H);glowAt(g,W*.5,-60,1100,[255,200,130],.42);
  const pull=clamp((ks-5.2)/3),z=1-pull*.35;g.save();g.translate(W/2,H*.62);g.scale(z,z);
  g.fillStyle='#e8e0d0';g.beginPath();g.moveTo(-700,-190);g.lineTo(700,-190);g.lineTo(960,330);g.lineTo(-960,330);g.fill();g.fillStyle='#1d4a32';g.beginPath();g.moveTo(-560,-170);g.lineTo(560,-170);g.lineTo(760,250);g.lineTo(-760,250);g.fill();
  const tile=(x,y,s,sym,col)=>{g.fillStyle='#2a6a48';g.fillRect(x-s*.5,y-s*.7+s*.12,s,s*1.3);g.fillStyle='#f2ead8';g.fillRect(x-s*.5,y-s*.7,s,s*1.3);g.fillStyle=col;g.font=`700 ${s*.6|0}px Inter`;g.textAlign='center';g.fillText(sym,x,y+s*.15)};
  const syms=['一','二','三','中','發','東','南','●','●●','|||'];for(let r=0;r<2;r++)for(let i=0;i<13;i++){const y=-120+r*70,sc=.75+r*.1,x=(i-6)*58*sc*1.25;tile(x,y,46*sc,syms[(i*3+r)%syms.length],(i+r)%3?'#1a4a8a':'#b01818')}
  for(let i=0;i<9;i++){const x=-300+i*75+(hash(i)-.5)*30,y=120+hash(i*3)*60;g.save();g.translate(x,y);g.rotate((hash(i*5)-.5)*.8);tile(0,0,56,syms[i%syms.length],'#b01818');g.restore()}
  [[-620,40,'rgba(200,120,40,.75)'],[600,10,'rgba(150,20,30,.8)'],[420,180,'rgba(220,180,90,.7)']].forEach(([x,y,c])=>{g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-30,y-110,60,120);g.fillStyle=c;g.fillRect(x-27,y-60,54,68);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-24,y-104,8,100)});g.restore();
  // lámpara de araña
  g.save();g.translate(W/2,90+Math.sin(t*.6)*4);g.strokeStyle='#b89040';g.lineWidth=4;g.beginPath();g.moveTo(0,-100);g.lineTo(0,40);g.stroke();for(let i=0;i<9;i++){const a=i/9*Math.PI*2+t*.05,x=Math.cos(a)*260,y=50+Math.sin(a)*40;g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(x*.5,90,x,y);g.stroke();
    glowAt(g,x,y-14,60,[255,220,160],.6);g.fillStyle='#fff3d8';g.beginPath();g.ellipse(x,y-14,6,12,0,0,7);g.fill();for(let j=0;j<3;j++){g.fillStyle=`rgba(230,240,255,${.5+.5*Math.sin(t*4+i+j)})`;g.fillRect(x-2+j*3-3,y+10+j*14,3,9)}}g.restore();
  if(pull>0){g.fillStyle=`rgba(0,0,0,${pull*.3})`;g.fillRect(0,0,W,H)}}
// sala de calderas
function boilerF(t,id){return (g)=>{g.fillStyle='#3a3430';g.fillRect(0,0,130,340);g.fillStyle='#4a423c';rr(g,6,10,118,320,40);g.fill();g.fillStyle='rgba(0,0,0,.35)';for(let y=30;y<330;y+=26)for(let x=14;x<124;x+=26){g.beginPath();g.arc(x,y,2.4,0,7);g.fill()}
  g.fillStyle='#d8d0bc';g.beginPath();g.arc(65,80,24,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=3;g.stroke();const a=-1.6+Math.sin(t*1.3+id)*.6+.8;g.strokeStyle='#a01010';g.beginPath();g.moveTo(65,80);g.lineTo(65+Math.cos(a)*20,80+Math.sin(a)*20);g.stroke();
  const fl=.7+.3*Math.sin(t*13+id)*Math.sin(t*7.7);g.fillStyle='#120804';rr(g,25,220,80,70,10);g.fill();const fg=g.createRadialGradient(65,262,4,65,262,50);fg.addColorStop(0,`rgba(255,220,120,${fl})`);fg.addColorStop(.5,`rgba(255,110,30,${fl*.8})`);fg.addColorStop(1,'rgba(120,20,0,0)');g.fillStyle=fg;g.fillRect(28,226,74,60);
  g.fillStyle='#222';for(let i=0;i<6;i++)g.fillRect(30+i*13,224,4,62)}}
function L5b(g,t,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const S=sec(0,0,0,o.len||32),w=2.6,h=4.6;const Q=[],env={lights:[],amb:o.amb??.05,fall:.12,fogD:o.fogD??.07,fogC:o.fogC||[34,18,10],tint:o.tint||[1.2,.92,.7]};
  buildCorr(Q,S,{w,h,wall:(sd,s)=>[62,46,38].map(v=>v*(.85+hash(Math.floor(s)+sd*5)*.25)),floor:()=>[54,46,40],ceil:()=>[30,26,24],wallF:brickF(.24,.5,'rgba(10,6,4,.45)'),endC:[40,30,26]});
  const cols=[[150,88,50],[112,62,42],[90,80,70],[130,96,60]];
  [[-1,.5,.12],[-1,1.4,.08],[-1,3.6,.16],[-1,4.2,.07],[1,.7,.14],[1,2.8,.1],[1,3.9,.13],[1,4.35,.06]].forEach(([sd,y,r],i)=>pipe(Q,S,sd,w,y,r,cols[i%4],0,S.len,{off:(i%2)*.06,f:(g,K,it,q)=>{if(it.d>12||it.d<2.2||!it.all)return;const s=(q.s0+q.s1)/2;if(hash(Math.floor(s*1.7)+i)>.25)return;const p=K.P(...wp(S,q.pu,q.py,s));if(!p)return;const rr2=K.F*q.pr*1.8/it.d;
    g.strokeStyle='#8a1010';g.lineWidth=Math.max(1.5,rr2*.18);g.beginPath();g.ellipse(p[0],p[1],rr2*.5,rr2,0,0,7);g.moveTo(p[0],p[1]-rr2);g.lineTo(p[0],p[1]+rr2);g.stroke();
    const k=(t*1.1+hash(s+i))%1,pb=K.P(...wp(S,q.pu,q.py-q.pr,s+.2));if(pb){g.fillStyle='rgba(235,225,190,.8)';g.beginPath();g.ellipse(pb[0],pb[1]+k*K.F*(q.py-q.pr)/it.d,K.F*.012/it.d,K.F*.02/it.d,0,0,7);g.fill()}}}));
  [.8,-.8].forEach((u,i)=>cpipe(Q,S,u,h,.18,cols[i],0,S.len));
  [[-1,3],[1,7],[-1,12],[1,16.5],[-1,21],[1,25.5]].forEach(([sd,s],id)=>{if(s+1.3>S.len)return;box(Q,S,sd,w,s,1.3,1.15,0,3.4,[74,66,60],{h,f:(g,K,it,q)=>{if(it.d>18)return;const f=faceW(S,q.u,q.s0,q.s1,q.y0,q.y1);texQuad(g,K,f,130,340,boilerF(t,id))}});
    const fp=wp(S,sd*(w-1.2),.7,s+.65),fl=.7+.3*Math.sin(t*13+id)*Math.sin(t*7.7);env.lights.push({x:fp[0],y:fp[1],z:fp[2],i:(o.heat?1.8:1.1)*fl,on:1})});
  for(let s=4;s<S.len;s+=7){const p=wp(S,0,h-.5,s);env.lights.push({x:p[0],y:p[1],z:p[2],i:.6,on:flick(t+s,.3)});Q.push({p:[p,p,p],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>{g.fillStyle='#fff0c8';g.beginPath();g.arc(it.cx,it.cy,K.F*.05/it.d,0,7);g.fill();glowAt(g,it.cx,it.cy,K.F*.9/it.d,[255,190,110],.45*(1-it.fk))}})}
  const K=walkK([S],o.d??(t*.4),t,{yaw:o.yaw,pitch:o.pitch,y:o.y});drawWorld(g,K,Q,env);
  // vapor
  g.save();g.globalCompositeOperation='screen';for(let i=0;i<7;i++){const s=3+i*3.6,sd=i%2?1:-1,p=K.P(...wp(S,sd*(w-.6),3.6,s));if(!p)continue;const k=(t*.12+hash(i))%1,sz=K.F*(1.4+k*2)/p[2];g.globalAlpha=(1-k)*.22;g.drawImage(FOG,0,0,540,960,p[0]-sz/2,p[1]-sz*(.6+k),sz,sz*1.7)}g.restore();
  if(o.heat){g.save();for(let y=0;y<H;y+=6){const dx=Math.sin(y*.05+t*7)*o.heat*5;g.drawImage(g.canvas,0,y,W,6,dx,y,W,6)}g.restore();g.fillStyle=`rgba(255,60,10,${.1*o.heat})`;g.fillRect(0,0,W,H)}
  if(o.post)o.post(g,K,env,S)}

// ---------- escenas especiales ----------
function oldStairs(g,t,ks){g.fillStyle='#000';g.fillRect(0,0,W,H);const S=sec(0,0,0,12),Q=[],env={lights:[],amb:.1,fall:.12,fogD:.06,fogC:[24,10,4],tint:[1.2,.95,.72]};const w=.85;{const tp=wp(S,0,2.3,1.2);env.lights.push({x:tp[0],y:tp[1],z:tp[2],i:.9,on:1})}
  [-1,1].forEach(sd=>{for(let s=0;s<12;s+=1)Q.push({p:wq(S,sd*w,-3.2,2.6,s,s+1),c:[78,48,30],f:wainF,S,u:sd*w,s0:s,s1:s+1,y0:-3.2,y1:2.6,side:sd})});
  for(let s=0;s<12;s+=1)Q.push({p:hq(S,-w,w,2.6,s,s+1),c:[70,50,36]});Q.push({p:hq(S,-w,w,0,0,2),c:[86,52,30]});
  for(let i=0;i<14;i++){const s0=2+i*.3,y=-(i+1)*.2;cube(Q,S,-w,w,y-.2,y,s0,s0+.3,[110,68,38].map(v=>v*(.9+hash(i)*.15)))}
  Q.push({p:hq(S,-w,w,-3,6.2,12),c:[96,24,26]});Q.push({p:vq(S,-w,w,-3.2,2.6,12),c:[110,24,26],f:null});
  const lp=wp(S,0,-1.6,9);env.lights.push({x:lp[0],y:lp[1],z:lp[2],i:3.6,on:.9+.1*Math.sin(t*7)});
  lineItem(Q,[wp(S,.72,.95,0),wp(S,.72,.95,2),wp(S,.72,-1.85,6.2)],[130,90,50],.03);
  const K=cam3({x:-.1,y:1.6+Math.sin(t*2.6)*.02,z:.4+ks*.2,yaw:Math.sin(t*.5)*.03,pitch:-.42+Math.sin(t*.7)*.01});drawWorld(g,K,Q,env);
  const p=K.P(...lp);if(p)glowAt(g,p[0],p[1],600,[255,170,90],.35)}
function ballroom(g,t,ks,o={}){const S=sec(0,0,0,26);L5(g,t,{S,w:10,h:8,marble:true,cell:2,sp:2.4,noPaint:true,amb:.07,fall:.035,fogD:.035,fogC:[22,10,6],
  lightsOn:()=>.0,
  extra:(Q,S,w,h,env)=>{const cp=wp(S,0,6.4,13);env.lights.push({x:cp[0],y:cp[1],z:cp[2],i:3.2,on:.92+.08*Math.sin(t*3)});
    for(let s=1;s<25;s+=2.4)[-1,1].forEach(sd=>[2.7,5.4].forEach(y=>{if(hash(s*3+y+sd)>.25)wallThing(Q,S,sd,w,s+(sd>0?1.2:0),s+1+(sd>0?1.2:0),y,y+2.2,[58,36,22],100,220,doorF(doorNum(s+y,sd)))}));
    for(let i=0;i<14;i++){const u=(hash(i*3.3)-.5)*16,s=2+hash(i*7.7)*22;if(Math.abs(u)<2.5&&Math.abs(s-13)<3)continue;[0,h].forEach((y,j)=>{if(j&&hash(i*5)<.3)return;const yy=j?h-.01:.012,pts=[wp(S,u-.5,yy,s),wp(S,u+.5,yy,s),wp(S,u+.5,yy,s+1.1),wp(S,u-.5,yy,s+1.1)];
      Q.push({p:pts,c:[58,36,22],bias:j?.05:-.05,f:(g,K,it)=>{if(!it.all)return;const _q=tq4(pts[j?0:3],pts[j?1:2],pts[j?3:0]);texQuad(g,K,_q,100,220,doorF(doorNum(i*9+j,1)))}})})}
    for(let k=0;k<4;k++){const u=-7.5+k*5;Q.push({p:vq(S,u-.5,u+.5,0,2.2,S.len-.02),c:[58,36,22],bias:.04,f:(g,K,it)=>{if(!it.all)return;const _q=tq4(wp(S,u-.5,2.2,S.len-.02),wp(S,u+.5,2.2,S.len-.02),wp(S,u-.5,0,S.len-.02));texQuad(g,K,_q,100,220,doorF(doorNum(k,3)))}})}
    cube(Q,S,-.8,.8,0,.78,12.4,13.6,[220,214,200]);},
  K:S=>cam3({x:Math.sin(t*.15)*1.5,y:1.65+Math.sin(t*2.4)*.02,z:2+ks*.45,yaw:Math.sin(t*.22)*.25,pitch:.14+Math.sin(t*.4)*.04,F:880}),
  post:(g,K)=>{const p=K.P(0,6.4,13);if(!p)return;const s=K.F/p[2];glowAt(g,p[0],p[1],s*5,[255,214,150],.55);g.strokeStyle='#c8a050';g.lineWidth=Math.max(1,s*.04);
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2+t*.04,x=p[0]+Math.cos(a)*s*1.3,y=p[1]+Math.sin(a)*s*.25;g.beginPath();g.moveTo(p[0],p[1]-s*.3);g.quadraticCurveTo((x+p[0])/2,p[1]+s*.3,x,y);g.stroke();g.fillStyle='#fff3d8';g.beginPath();g.arc(x,y-s*.1,s*.06,0,7);g.fill();
      for(let j=0;j<3;j++){g.fillStyle=`rgba(220,235,255,${.5+.5*Math.sin(t*5+i*2+j)})`;g.fillRect(x-1,y+s*(.05+j*.14),2.5,s*.1)}}
    g.strokeStyle='#8a6a30';g.beginPath();g.moveTo(p[0],p[1]-s*.3);g.lineTo(p[0],p[1]-s*2);g.stroke();
    const tb=K.P(0,.8,13);if(tb){[-.4,.1,.45].forEach((u,i)=>{const q=K.P(u,.8,12.9+i*.2);if(q){const sc=K.F/q[2];g.fillStyle=['rgba(200,120,40,.85)','rgba(150,20,30,.85)','rgba(220,180,90,.8)'][i];g.fillRect(q[0]-sc*.03,q[1]-sc*.12,sc*.06,sc*.12)}});
      g.fillStyle='rgba(240,232,214,.9)';for(let i=0;i<8;i++){const q=K.P(-.5+i*.13,.81,13.3);if(q){const sc=K.F/q[2];g.fillRect(q[0],q[1]-sc*.035,sc*.07,sc*.035)}}}}})}
function lobbyShot(g,t,ks,o={}){const S=sec(0,0,0,12);L5(g,t,{S,w:4,h:4.5,marble:true,cell:1.5,sp:3.5,noPaint:true,amb:.06,fall:.08,
  endF:(g,K,it)=>{if(!it.all)return;const _q=tq4(wp(S,-2.5,3.6,S.len-.02),wp(S,2.5,3.6,S.len-.02),wp(S,-2.5,1.2,S.len-.02));texQuad(g,K,_q,250,120,gg=>{gg.fillStyle='#3a2416';gg.fillRect(0,0,250,120);for(let r=0;r<5;r++)for(let c=0;c<12;c++){gg.fillStyle='#1a0e06';gg.fillRect(6+c*20,6+r*23,16,19);if(hash(r*12+c)>.3){gg.fillStyle='#c9a04a';gg.fillRect(12+c*20,10+r*23,4,9)}}})},
  extra:(Q,S)=>{cube(Q,S,-2.8,2.8,0,1.15,8.2,9.1,[86,50,30]);Q.push({p:hq(S,-2.9,2.9,1.16,8.1,9.15),c:[120,80,50]})},
  K:S=>cam3({x:Math.sin(t*.3)*.3,y:1.6,z:2.5+ks*.35,yaw:Math.sin(t*.25)*.05,pitch:-.03}),
  post:(g,K)=>{const p=K.P(.7,1.16,8.6);if(p){const s=K.F/p[2];g.fillStyle='#d8b060';g.beginPath();g.arc(p[0],p[1]-s*.04,s*.07,Math.PI,0);g.fill();g.fillRect(p[0]-s*.09,p[1]-s*.04,s*.18,s*.02);glowAt(g,p[0],p[1]-s*.06,s*.3,[255,220,150],.3)}}});
  if(o.fade){const a=clamp(o.fade);g.save();g.globalCompositeOperation='saturation';g.fillStyle=`rgba(128,128,128,${a})`;g.fillRect(0,0,W,H);g.restore();g.fillStyle=`rgba(235,232,224,${a*.85})`;g.fillRect(0,0,W,H);noise(g,.25*a,t)}}
function outroShot(g,t,ks){const rew=clamp((ks-1.4)/1.2);if(ks<1.4){L5b(g,t,{d:20+ks*.2,amb:.03});darkOver(g,ks/1.4*.6)}else{g.fillStyle='#0a1a8c';g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++){const y=(hash(i+Math.floor(t*20))*H)|0;g.fillRect(0,y,W,3+hash(i)*10)}
  g.save();g.font='110px VT';g.fillStyle='#e8ecff';g.textAlign='center';g.fillText(rew<1?'◀◀ REBOBINANDO':'■ FIN DE LA CINTA',W/2,H*.42);g.restore();if(rew>=1){g.save();g.textAlign='left';big(g,'¿BAJAMOS AL *NIVEL 6*?',H*.62,120,ks-2.9);g.restore()}}}
function creditsShot(g,t,ks){g.fillStyle='#050505';g.fillRect(0,0,W,H);noise(g,.06,t);const L=[['CRÉDITOS',0],['Basado en la Backrooms Wiki · backrooms-wiki.wikidot.com',1],['',1],
  ['Level 1 – "Habitable Zone" · Praetor3005 y DivineAtlas',2],['Level 2 – "Abandoned Utility Halls" · Greggita Mahayfaio',2],['Level 3 – "Electrical Station" · Natedagreat563',2],['Level 4 – "Abandoned Office" · u/M654zy',2],['Level 5 – "Terror Hotel" · Stretchsterz',2],['',1],
  ['Textos con licencia CC BY-SA 3.0. Este video es una adaptación',1],['y se publica bajo la misma licencia CC BY-SA 3.0.',1],['Enlaces a cada página en la descripción.',1]];
  g.save();g.textAlign='center';L.forEach(([s,k],i)=>{const a=clamp((ks-.3-i*.18)/.5);g.globalAlpha=a;g.fillStyle=k===0?'#e0162b':k===2?'#f2ece0':'#b9b3a8';g.font=k===0?'90px Anton':k===2?'600 40px Inter':'500 32px Inter';g.fillText(s,W/2,130+i*56+(k===0?0:26))});g.restore()}
function cctv(g,t,ks){L3(g,t,{len:9,w:1.4,noMach:true,amb:.06,lightsOn:(s)=>.9,extra:(Q,S,w,h,env)=>{const p=wp(S,0,2.5,7.6);env.lights.push({x:p[0],y:p[1],z:p[2],i:1.3,on:flick(t,.3)})},
  endF:(g,K,it)=>{if(!it.all)return;const S=it.q.S,_q=tq4(wp(S,-1.4,2.7,S.len-.02),wp(S,1.4,2.7,S.len-.02),wp(S,-1.4,0,S.len-.02));texQuad(g,K,_q,280,270,gg=>{gg.fillStyle='#3c3e3c';gg.fillRect(0,0,280,270);gg.fillStyle='#5a5e5a';gg.fillRect(70,40,140,230);gg.strokeStyle='#2a2c2a';gg.lineWidth=4;gg.strokeRect(70,40,140,230);
    for(let y=60;y<260;y+=40){gg.fillStyle='#2e302e';gg.fillRect(78,y,124,6)}gg.fillStyle='#e8e4d8';gg.font='700 20px Inter';gg.textAlign='center';gg.fillText('M.E.G.',140,26);gg.fillStyle='#e2c442';gg.fillRect(90,120,100,30);gg.fillStyle='#111';gg.font='700 15px Inter';gg.fillText('BASE GAMMA',140,141)})},
  K:S=>cam3({x:-1.05,y:2.4,z:.3,yaw:.1,pitch:-.26,F:900}),post:(g,K,env,S)=>{mothSwarm(g,K,t,22,0,1.7,6.4,1.1,.34,[90,82,72]);for(let i=0;i<6;i++){const ph=i*1.7,x=Math.sin(t*1.7+ph)*1.1,y=1+Math.sin(t*2.3+ph)*.9;const p=K.P(x*.8,y,8.6);if(p)moth(g,p[0],p[1],K.F*.34/p[2],t,ph,[90,82,72])}}});
  g.save();g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,W,H);g.restore();g.fillStyle='rgba(20,40,20,.18)';g.fillRect(0,0,W,H);
  g.fillStyle='rgba(0,0,0,.25)';for(let y=0;y<H;y+=3)g.fillRect(0,y,W,1);g.save();g.font='46px VT';g.fillStyle='rgba(230,240,230,.9)';g.fillText('CAM 04 · BASE GAMMA · NIVEL 3',120,220);g.textAlign='right';g.fillText('22/08/2008  02:14:'+String(Math.floor(ks*10)%60).padStart(2,'0'),W-120,220);g.restore()}
function hallMain(g,t,ks){L5(g,t,{w:4.2,h:4.4,marble:true,cell:1.4,sp:5,noGap:true,amb:.06,fall:.1,d:1+ks*.32,yaw:Math.sin(t*.2)*.3,camZ:1+ks*.32,
  extra:(Q,S,w,h,env)=>{for(let s=3;s<30;s+=5){wallThing(Q,S,-1,w,s,s+2,.0,2.6,[60,36,22],200,260,(g)=>{g.fillStyle='#3a2214';g.fillRect(0,0,200,260);for(let r=0;r<5;r++){g.fillStyle='#1a0e06';g.fillRect(8,8+r*50,184,44);let x=12;while(x<186){const bw=6+hash(x*3+r)*10;g.fillStyle=['#5a1a14','#1a3a2a','#2a2a4a','#6a5a30','#3a1a2a'][Math.floor(hash(x+r*7)*5)];g.fillRect(x,14+r*50+hash(x)*8,bw,38-hash(x)*8);x+=bw+1}}});
      cube(Q,S,w-1.1,w-.2,0,.45,s-2.5,s-.3,[120,26,30]);cube(Q,S,w-.35,w-.15,.45,1.0,s-2.5,s-.3,[110,22,26]);
      const cp=wp(S,-1.2,1.6,s+3.5);env.lights.push({x:cp[0],y:cp[1],z:cp[2],i:.9,on:.85+.15*Math.sin(t*9+s)});cube(Q,S,-1.25,-1.15,0,1.5,s+3.45,s+3.55,[150,110,40]);
      Q.push({p:[cp,cp,cp],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>{const sc=K.F/it.d;for(let i=-2;i<=2;i++){const x=it.cx+i*sc*.09,y=it.cy-Math.abs(i)*sc*.02;g.fillStyle='#efe2c4';g.fillRect(x-sc*.012,y,sc*.024,sc*.09);g.fillStyle=`rgba(255,${200+40*hash(t*9+i)|0},120,.95)`;g.beginPath();g.ellipse(x,y-sc*.02,sc*.012,sc*.03,0,0,7);g.fill()}glowAt(g,it.cx,it.cy,sc*.9,[255,180,100],.4*(1-it.fk))}})}}})}

// ---------- tabla de escenas ----------
const wk=(t,ks,sp=.55)=>({x:Math.sin(t*.5)*.25,y:1.6+Math.abs(Math.sin(t*3.2))*.05,z:ks*sp});
const L1S=t=>t-T0('flicker');
const flickDark=t=>{const k=L1S(t);return (k>3&&k<4.2)||(k>6.5&&k<7.1)||k>9};
const SC={
 cold:(g,t,ks)=>L0(g,t,{d:ks*.42}),
 cold2:(g,t,ks,L,k,span)=>{const d=lerp(14,26.4,ease(clamp(ks/(span-.3))));L0(g,t,{d});const e=clamp((ks-(span-1.6))/1.3);darkOver(g,e)},
 title:(g,t,ks)=>{L0(g,t,{d:3+ks*.2,fl:.6});darkOver(g,.72);big(g,'BACKROOMS',H*.47,250,ks-.2);g.save();g.font='64px VT';g.textAlign='center';g.fillStyle='#e9e2d2';g.globalAlpha=clamp((ks-.8)*2);g.fillText('NIVELES  1 · 2 · 3 · 4 · 5',W/2,H*.6);g.restore()},
 enter:(g,t,ks)=>wh(g,t,{cam:wk(t,ks),yaw:Math.sin(t*.3)*60}),
 warehouse:(g,t,ks)=>wh(g,t,{cam:{x:-1.5+ks*.2,y:1.6,z:2+ks*.3},yaw:lerp(-260,260,ease(clamp(ks/6.5))),tilt:-170}),
 fog:(g,t,ks)=>wh(g,t,{cam:{x:.5,y:1.0,z:3+ks*.25},tilt:200}),
 lights:(g,t,ks)=>wh(g,t,{cam:{x:-2.4,y:1.8,z:ks*.3},yaw:260,flk:.3}),
 camp:(g,t,ks)=>wh(g,t,{cam:{x:0,y:1.7,z:2+ks*.5},camp:true,yaw:Math.sin(t*.2)*50}),
 crate:(g,t,ks)=>wh(g,t,{cam:{x:0,y:1.6,z:3.5},crates:[{x:-.2,z:7.5,a:clamp((ks-.4)*3),open:ks>2.2,items:['comida','agua','pila','medicina']}]}),
 odd:(g,t,ks)=>wh(g,t,{cam:{x:0,y:1.5,z:4.6},crates:[{x:-.2,z:7.5,a:clamp(1-(ks-6)*.8),open:1,items:['pieza','ceras','raton']}],tilt:120}),
 flicker:(g,t,ks)=>{const dk=flickDark(t),on=hash(Math.floor(t*7))>.3;wh(g,t,{cam:wk(t,ks,.3),fl:dk?0:on?1:.4,flk:1,dark:dk,torch:L1S(t)>9.3})},
 dark:(g,t,ks)=>wh(g,t,{cam:{x:0,y:1.6,z:6},dark:true,torch:true,entity:{x:.8,z:lerp(26,13,clamp(ks/4.5)),a:clamp((ks-.3)*1.5)}}),
 dark2:(g,t,ks)=>{const turn=ks>5.6;const tilt=ks<2.6?sm(0,-330,ks/1.2):ks<5.4?sm(-330,300,(ks-2.6)/1.2):0;wh(g,t,{cam:{x:0,y:1.6,z:turn?40:7},dark:true,torch:true,yaw:turn?0:sm(0,-420,ks/2),tilt,entity:turn?{x:.3,z:45.5,a:1,gray:true}:{x:3,z:24,a:.5,gray:true}})},
 exit1:(g,t,ks)=>L2(g,t,{l1:true,w:2.4,h:3.6,secs:chain([[34,0]]),d:ks*1.05,fogC:[40,42,40],fogD:.045,amb:.07,tint:[1,1.02,1]}),
 tunnel:(g,t,ks)=>L2(g,t,{d:ks*.55}),
 turn:(g,t,ks)=>L2(g,t,{d:5.5+ks*.95}),
 chalk:(g,t,ks)=>chalkShot(g,t,ks),
 machines:(g,t,ks)=>L2(g,t,{d:2.2+ks*.22,yaw:-.62*ease(clamp(ks/3))+.2*ease(clamp((ks-6.5)/2.5))}),
 series:(g,t,ks)=>L2(g,t,{d:5+ks*.3,lightsOn:(i,t)=>ks<2.5?flick(t*.7+i*1.7,.3):(ks<2.68&&i===2?2.4:0),torch:ks>2.9?1:0,amb:ks>2.68?.012:.05,post:(g)=>{if(ks>2.5&&ks<2.66){g.fillStyle='rgba(255,250,230,.35)';g.fillRect(0,0,W,H)}}}),
 series2:(g,t,ks)=>{const secs=chain([[10,Math.PI/4],[10,-Math.PI/4],[15,0]]),d=7.8+ks*.15;L2(g,t,{secs,d,lightsOn:()=>0,torch:1,amb:.012,post:(g,K)=>{if(ks>2.4&&ks<3.6){const p=along(secs,d+6.5),u=lerp(-1,1,(ks-2.4)/1.2),q=K.P(p.x+u*Math.cos(p.a),0,p.z-u*Math.sin(p.a));if(q)humanoid(g,q[0],q[1],K.F*1.8/q[2],{c:'#030303',t:t*9})}}})},
 window:(g,t,ks)=>{const d=ks<4.2?1+ks*.9:4.8-(ks-4.2)*.6;L2(g,t,{secs:chain([[9,0]]),d,mach:[],endF:(g,K,it)=>{if(!it.all)return;const S=it.q.S,_q=tq4(wp(S,-.5,2,S.len),wp(S,.5,2,S.len),wp(S,-.5,.9,S.len));texQuad(g,K,_q,100,110,gg=>{gg.fillStyle='#2a2826';gg.fillRect(0,0,100,110);const gl=gg.createLinearGradient(0,0,0,110);gl.addColorStop(0,'#8c9290');gl.addColorStop(1,'#4a4e4c');gg.fillStyle=gl;gg.fillRect(8,8,84,94);gg.fillStyle=`rgba(10,10,10,${.35+.2*Math.sin(t*.7)})`;gg.beginPath();gg.ellipse(50+Math.sin(t*.4)*18,60,16,30,0,0,7);gg.fill();gg.fillStyle='#2a2826';gg.fillRect(48,8,4,94);gg.fillRect(8,52,84,4)});const c=K.P(...wp(S,0,1.45,S.len));if(c)glowAt(g,c[0],c[1],K.F*1.6/c[2],[200,210,205],.3)}})},
 doors:(g,t,ks)=>L2(g,t,{secs:chain([[15,0]]),d:1.2+ks*.32,yaw:.55*ease(clamp(ks/2.5)),mach:[],extra:(Q,S,i,w,h)=>wallThing(Q,S,1,w,5,6,0,2.1,[58,42,28],100,210,boardedDoor)}),
 station:(g,t,ks)=>L3(g,t,{d:ks*.4}),
 wires:(g,t,ks)=>L3(g,t,{d:5+ks*.22,pitch:.2+Math.sin(t*.4)*.04,yaw:-.25}),
 narrow:(g,t,ks)=>L3(g,t,{narrow:true,w:.2,h:1.55,y:1.2,d:ks*.3,len:14,torch:.8,amb:.02,F:900,lightsOn:(s)=>s===10?flick(t,.4):0}),
 bars:(g,t,ks)=>L3(g,t,{len:14,bars:9.2,d:Math.min(7.9,3.5+ks*.6),yaw:Math.sin(t*.5)*.08}),
 brigade:(g,t,ks)=>L3(g,t,{d:2+ks*.1,lightsOn:(s,t)=>s===14||s===18?flick(t*2+s,.8)*.9:0,torch:.9,amb:.02,post:(g,K,env,S)=>brigade(g,K,t,9,10.5,clamp((ks-.4)*1.2),S,ks*.3)}),
 brigade2:(g,t,ks)=>{const turn=ease(clamp((ks-3.6)/1));L3(g,t,{S:sec(0,-24,0,30),lightsOn:()=>0,torch:1,amb:.015,noMach:true,K:S=>{const sh=shake(t,1.4);return cam3({x:0,y:1.6+sh.bob,z:2-ks*.05,yaw:Math.PI*turn+sh.yaw,pitch:sh.pitch})},post:(g,K,env,S)=>{if(turn>.3)brigade(g,K,t,9,15-ks*.35,1,S)}})},
 moths:(g,t,ks)=>cctv(g,t,ks),
 elevator:(g,t,ks)=>{const op=clamp((ks-4.2)/1.6);L3(g,t,{len:10,w:1.3,noMach:true,d:Math.min(6.5,1+ks*.75),endF:(g,K,it)=>{if(!it.all)return;const S=it.q.S,_q=tq4(wp(S,-1.3,2.7,S.len-.02),wp(S,1.3,2.7,S.len-.02),wp(S,-1.3,0,S.len-.02));texQuad(g,K,_q,230,270,elevDoor(op,t));if(op>0){const c=K.P(...wp(S,0,1.2,S.len));if(c)glowAt(g,c[0],c[1],K.F*1.8*op/c[2],[255,240,200],.32*op)}}})},
 office:(g,t,ks)=>L4(g,t,{d:ks*.5,props:[{k:'chair',s:12,u:-1.5},{k:'chair',s:21,u:2.2}]}),
 windows:(g,t,ks)=>L4(g,t,{d:6+ks*.3,yaw:.6,dx:-1.8}),
 trap:(g,t,ks)=>L4(g,t,{d:12.4-ks*.3,yaw:.95,dx:2.4,trapS:12.7,trapK:clamp(Math.sin(ks*6)*.5+.5)*clamp(1-ks/2)}),
 cooler:(g,t,ks)=>L4(g,t,{d:4+ks*.35,yaw:-.1,props:[{k:'cooler',s:9,side:-1},{k:'vend',s:10,side:-1},{k:'fountain',s:12,side:1}],lightsOn:(i,t,s)=>s>15?(hash(i*7.3)>.5?flick(t+i,.7)*.6:0):(hash(i*7.3)>.18?1:0),post:(g,K,env,S)=>{const u=lerp(-4,1.5,clamp(ks/8)),p=K.P(...wp(S,u,0,19));if(p)hound(g,p[0],p[1],K.F*1.0/p[2],t,.95)}}),
 cooler2:(g,t,ks)=>vendShot(g,t,ks),
 stairs:(g,t,ks)=>{const pan=ks<2?0:ks<3.2?ease((ks-2)/1.2):ks<4?1-ease((ks-3.2)/.8):0;const gone=ks>3.6;L4(g,t,{d:9.4,yaw:-.85+pan*1.5,dx:-1.5,props:gone?[]:[{k:'stairs',s:11.4,side:-1}],open:[]})},
 stairs2:(g,t,ks)=>oldStairs(g,t,ks),
 hotel:(g,t,ks)=>L5(g,t,{d:ks*.42,camZ:ks*.42}),
 jazz:(g,t,ks)=>jazzShot(g,t,ks),
 hall5:(g,t,ks)=>hallMain(g,t,ks),
 doors5:(g,t,ks)=>L5(g,t,{numT:t,openDoor:{side:-1,s:4,k:clamp((ks-3.6)/2.2)*.7},K:S=>cam3({x:.6,y:1.5,z:4.5,yaw:-1.42+Math.sin(t*.4)*.03,pitch:.02,F:1000}),camZ:4.5}),
 paint:(g,t,ks)=>{const z=3.4+ks*.24,jolt=ks>4.8&&ks<5.1?Math.sin((ks-4.8)*60)*.03:0;L5(g,t,{camZ:z,paintO:{glow:clamp((ks-7.6)/.8),smile:clamp((ks-7.6))},K:S=>cam3({x:-.5,y:1.7,z,yaw:1.38+jolt+Math.sin(t*.3)*.02,pitch:.06,F:1050})})},
 beverly:(g,t,ks)=>ballroom(g,t,ks),
 mahjong:(g,t,ks)=>mahjongShot(g,t,ks),
 boiler:(g,t,ks)=>L5b(g,t,{d:ks*.45}),
 moths5:(g,t,ks)=>L5(g,t,{d:8+ks*.15,camZ:8+ks*.15,post:(g,K,env,S)=>{mothSwarm(g,K,t,14,-1.1,2.1,14,1.1,.3,[120,96,70]);mothSwarm(g,K,t*1.1,10,1.2,2.2,20,1.2,.3,[110,90,66])}}),
 lobby:(g,t,ks)=>lobbyShot(g,t,ks),
 lobby2:(g,t,ks)=>lobbyShot(g,t,ks,{fade:clamp(ks/5)}),
 deeper:(g,t,ks)=>L5b(g,t,{d:14+ks*.6,heat:1,tint:[1.4,.78,.5],fogC:[80,22,6],amb:.08}),
 outro:(g,t,ks)=>outroShot(g,t,ks),
 credits:(g,t,ks)=>creditsShot(g,t,ks)};
const NOZ=['chalk','jazz','mahjong','moths','outro','credits','title','cold2','doors5','paint','stairs','trap'];
const PREV={1:(g,t,k)=>wh(g,t,{cam:{x:0,y:1.6,z:k*.4}}),2:(g,t,k)=>L2(g,t,{d:k*.4}),3:(g,t,k)=>L3(g,t,{d:k*.4}),4:(g,t,k)=>L4(g,t,{d:k*.4}),5:(g,t,k)=>L5(g,t,{d:k*.4})};
function chapterCard(g,t,k,n){PREV[n](g,t,k);darkOver(g,.66);noise(g,.07,t);g.fillStyle='#e0162b';g.fillRect(W/2-360,H*.55,720*ease(clamp(k/.7)),6);
  big(g,'NIVEL '+n,H*.5,240,k-.1);g.save();g.font='72px VT';g.textAlign='center';g.fillStyle='#e9e2d2';g.globalAlpha=clamp((k-.5)*2);g.fillText(LVNAME[n],W/2,H*.66);g.restore()}
const GRADES=['rgba(255,220,90,.06)','rgba(170,195,150,.06)','rgba(200,150,90,.06)','rgba(120,160,255,.05)','rgba(170,190,220,.05)','rgba(255,120,60,.07)'];
function scene(g,t,forLoop){
  if(t<LINES[0].t){L0(g,t,{d:0});darkOver(g,1-clamp((t-.5)/.8));noise(g,.15*(1-clamp(t-.5)),t);return 'NIVEL 0'}
  const L=lineAt(t),k=t-L.t;let i0=L.i;while(i0>0&&LINES[i0-1].scene===L.scene)i0--;const ks=t-LINES[i0].t,span=LINES[L.i].end-LINES[i0].t,key=L.scene;
  g.save();g.translate(W/2,H/2);g.rotate(Math.sin(t*.45)*.004+Math.sin(t*1.3)*.0015);g.translate(-W/2,-H/2);
  if(key.startsWith('chapter'))chapterCard(g,t,k,+key.split(':')[1]);else kb(g,ks,span,()=>SC[key](g,t,ks,L,k,span),NOZ.includes(key)?0:.045);g.restore();
  g.save();g.globalCompositeOperation='soft-light';g.fillStyle=GRADES[LV(t)];g.fillRect(0,0,W,H);g.restore();
  const tg=g.createLinearGradient(0,0,0,220);tg.addColorStop(0,'rgba(0,0,0,.55)');tg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=tg;g.fillRect(0,0,W,220);
  const bg=g.createLinearGradient(0,H-300,0,H);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=bg;g.fillRect(0,H-300,W,300);
  if(!forLoop){lower(g,L.label,k-.5);subs(g,L,k)}
  const lv=LV(t);return key==='moths'?'CAM 04':lv?'NIVEL '+lv:'NIVEL 0'}
window.extraGlitch=t=>{const L=lineAt(t),k=t-L.t;let a=0;if(L.fx==='stinger'&&k<.45)a=.55;
  if(L.scene==='cold2'){const e=L.end-t;if(e<2)a=Math.max(a,clamp(1-e/2)*.8)}
  if(L.scene==='lobby')a=Math.max(a,.12+.3*(hash(Math.floor(t*6))>.75));if(L.scene==='lobby2')a=Math.max(a,.2+.2*Math.sin(t*3));
  if(L.scene==='moths')a=Math.max(a,.08);if(L.scene==='stairs'){const ks=t-T0('stairs');if(ks>3.5&&ks<3.9)a=.6}if(L.scene==='dark2'){const ks=t-T0('dark2');if(ks>5.5&&ks<5.9)a=.7}
  if(L.scene==='series'){const ks=t-T0('series');if(ks>2.5&&ks<2.9)a=.5}if(L.scene==='outro'){const ks=t-T0('outro');if(ks>1.3&&ks<2.7)a=.5}return a};

// ---------- miniatura: los cinco niveles en franjas ----------
let COVER_T=T0('hotel')+3;
function COVER(g){const tmp=mk(W,H),tg=tmp.getContext('2d');const sw=W/5;
  const shots=[[T0('dark')+4.2,'dark',1060],[T0('machines')+4,'machines',1250],[T0('brigade')+6,'brigade',960],[T0('trap')+.25,'trap',1250],[T0('paint')+8.3,'paint',1560]];
  g.fillStyle='#000';g.fillRect(0,0,W,H);shots.forEach(([t,key,cx],i)=>{tg.clearRect(0,0,W,H);let i0=LINES.findIndex(l=>l.scene===key);SC[key](tg,t,t-LINES[i0].t);
    g.save();g.filter='brightness(1.45) contrast(1.15) saturate(1.2)';g.drawImage(tmp,cx-sw/2,0,sw,H,i*sw,0,sw,H);g.restore();g.fillStyle='#000';g.fillRect(i*sw-3,0,6,H);
    g.save();g.font='250px Anton';g.textAlign='center';g.lineJoin='round';g.strokeStyle='#000';g.lineWidth=26;g.strokeText(String(i+1),i*sw+sw/2,H-50);g.fillStyle=i===4?'#e0162b':'#f2ece0';g.fillText(String(i+1),i*sw+sw/2,H-50);g.restore()});
  const bd=g.createLinearGradient(0,0,0,H*.5);bd.addColorStop(0,'rgba(0,0,0,.85)');bd.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=bd;g.fillRect(0,0,W,H*.5);
  g.save();g.font='210px Anton';g.textAlign='center';g.lineJoin='round';g.strokeStyle='#000';g.lineWidth=30;g.strokeText('BACKROOMS',W/2,250);g.fillStyle='#f2ece0';g.fillText('BACKROOMS',W/2,250);
  g.font='100px Anton';g.lineWidth=20;g.strokeText('NO BAJES AL 5',W/2,375);g.fillStyle='#e0162b';g.fillText('NO BAJES AL 5',W/2,375);g.restore()}

// ---------- señales de sonido ----------
const Z=[['l0',0,CH[0]],['l1',CH[0],CH[1]],['l2',CH[1],CH[2]],['l3',CH[2],CH[3]],['l4',CH[3],CH[4]],['l5',CH[4],T0('beverly')],['bev',T0('beverly'),T0('boiler')],['boil',T0('boiler'),T0('moths5')],['l5',T0('moths5'),T0('lobby')],['lobby',T0('lobby'),T0('deeper')],['heat',T0('deeper'),T0('outro')],['tape',T0('outro'),DUR]];
Z.forEach(([kind,a,b])=>cue(a,'zone',{kind,end:b}));
LINES.forEach((l,i)=>{const p=LINES[i-1];if(l.scene.startsWith('chapter')){cue(l.t-.15,'glitch');cue(l.t,'hit')}else if(p&&p.scene!==l.scene){cue(l.t-.15,'glitch');cue(l.t,'hit2')}
  if(l.fx==='hit')cue(l.t+.05,'hit');if(l.fx==='stinger'){cue(l.t-1.2,'riser',{end:l.t-.15});cue(l.t-.15,'silence',{end:l.t});cue(l.t,'stinger')}});
cue(TE('cold2')-2.2,'riser',{end:TE('cold2')-.3});cue(TE('cold2')-.35,'noclip');
[3,6.5,9].forEach(d=>cue(T0('flicker')+d,'clunk'));[4.2,7.1].forEach(d=>cue(T0('flicker')+d,'buzzon'));
cue(T0('dark')+.8,'heart',{end:TE('dark2'),bpm0:70,bpm1:125});cue(T0('dark2')+5.55,'hit');
cue(T0('series')+2.5,'pop');cue(T0('series')+2.68,'clunk');cue(T0('series2')+2.4,'steps',{end:T0('series2')+3.6,rate:7});
cue(T0('window'),'fogpad',{end:TE('window')});
SPARKS.forEach(s=>cue(s.t,'crackle',{dur:s.dur}));
cue(T0('brigade')+.6,'steps',{end:TE('brigade2'),rate:1.7,heavy:1});cue(T0('brigade')+1,'heart',{end:TE('brigade2'),bpm0:80,bpm1:140});cue(T0('brigade2')+3.6,'hit');
cue(T0('moths'),'flutter',{end:TE('moths')});cue(T0('moths5'),'flutter',{end:TE('moths5')});
cue(T0('elevator')+4.0,'ding');cue(T0('elevator')+4.2,'slide',{end:T0('elevator')+5.8});
[1.5,5.2].forEach(d=>cue(T0('cooler2')+d,'glug'));cue(T0('cooler2')+3.2,'clunk');
cue(T0('stairs')+3.5,'noclip');[.8,2.2,3.6].forEach(d=>cue(T0('stairs2')+d,'creak'));
cue(T0('jazz'),'jazzup',{end:TE('jazz')});cue(T0('doors5')+3.6,'creak',{long:1});cue(T0('doors5')+1.5,'stampfx');
cue(T0('paint')+1.2,'chatter',{end:T0('paint')+4});cue(T0('paint')+2.6,'whisper',{end:T0('paint')+4.6});cue(T0('paint')+4.8,'tap');cue(T0('paint')+7.6,'hit');
cue(T0('beverly'),'chatter',{end:TE('beverly')});cue(T0('mahjong')+1,'tiles');cue(T0('mahjong')+5,'heart',{end:TE('mahjong'),bpm0:70,bpm1:110});
[2,7.5,11].forEach(d=>cue(T0('boiler')+d,'steam'));cue(T0('boiler')+9.5,'whisper',{end:T0('boiler')+13.5});
cue(T0('lobby')+2.6,'bell');cue(T0('lobby2'),'tinnitus',{end:TE('lobby2')});cue(T0('outro')+1.4,'rewind',{end:T0('outro')+2.6});cue(T0('outro')+2.6,'eject');
