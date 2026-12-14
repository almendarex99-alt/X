// B1 · Backrooms Nivel 1 "Zona Habitable" — grabación de videocámara encontrada
// Basado en "Level 1 - Habitable Zone" (Backrooms Wiki), CC BY-SA 3.0
window.CINE=1;window.BED='tape';window.GRADE='rgba(170,195,150,.06)';window.COVER_TEXT=['NIVEL 1','*NO TE QUEDES*'];
window.SMALLS={9:'Level 1 · Backrooms Wiki · CC BY-SA 3.0'};
const T0=s=>LINES.find(l=>l.scene===s).t;
window.EXTRA_CUES=[[T0('crate')+.3,'stampfx'],[T0('flicker'),'staticb',{end:T0('flicker')+3}],[T0('dark')+1,'heart',{end:T0('rule'),bpm0:70,bpm1:130}]];
window.DATE=()=>'NIV. 1';
// OSD de videocámara (sustituye al de cinta)
function osd(g,t,date){g.save();g.font='60px VT';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=6;
  g.fillStyle=Math.floor(t*1.5)%2?'#ff3030':'rgba(255,48,48,.25)';g.beginPath();g.arc(86,250,14,0,7);g.fill();g.fillStyle='rgba(240,240,232,.92)';g.fillText('REC',112,270);
  g.textAlign='right';const s=Math.floor(t)+14*60+32;g.fillText('00:'+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),W-70,270);g.fillText('NIVEL 1',W-70,334);
  g.strokeStyle='rgba(240,240,232,.92)';g.lineWidth=4;g.strokeRect(70,300,70,34);g.fillRect(140,310,8,14);g.fillStyle='rgba(240,240,232,.92)';g.fillRect(76,306,40,22);
  // esquinas del visor
  g.lineWidth=5;[[50,200],[W-50,200],[50,H-560],[W-50,H-560]].forEach(([x,y])=>{g.beginPath();g.moveTo(x,y+(y<H/2?70:-70));g.lineTo(x,y);g.lineTo(x+(x<W/2?70:-70),y);g.stroke()});g.restore()}
// ---------- almacén de hormigón en perspectiva ----------
const FCOL=[112,118,112];
const FOGBAND=(()=>{const c=mk(540,420),x=c.getContext('2d');x.drawImage(FOG,0,0,540,960,0,-120,540,700);x.drawImage(FOG,0,0,540,960,-200,-60,700,600);x.globalCompositeOperation='destination-in';const m=x.createLinearGradient(0,0,0,420);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.45,'rgba(0,0,0,1)');m.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=m;x.fillRect(0,0,540,420);const m2=x.createLinearGradient(0,0,540,0);m2.addColorStop(0,'rgba(0,0,0,0)');m2.addColorStop(.12,'rgba(0,0,0,1)');m2.addColorStop(.88,'rgba(0,0,0,1)');m2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=m2;x.fillRect(0,0,540,420);return c})();// color de la niebla
const PIL=[];for(let x=-15;x<=15;x+=6)for(let z=4;z<=90;z+=6)PIL.push({x:x+(hash(x*3+z)-.5)*.6,z,reb:hash(x*7+z*3)>.55,lamp:hash(x+z*5)>.45,id:PIL.length});
const PUD=[...Array(26)].map((_,i)=>({x:(hash(i*3.3)-.5)*24,z:5+hash(i*7.1)*60,r:.6+hash(i*1.9)*1.8}));
const CRATES=[{x:-1.6,z:9},{x:2.4,z:14},{x:-4.5,z:20}];
function wh(g,t,o={}){const cam=o.cam||{x:0,y:1.6,z:0},yaw=o.yaw||0,F=640,VP=900+(o.tilt||0);
  const lightsOn=o.dark?0:1;const P=(x,y,z)=>{const zz=Math.max(z-cam.z,.15);return [W/2+yaw+F*(x-cam.x)/zz,VP+F*(cam.y-y)/zz,zz]};
  const fogK=zz=>clamp(1-Math.exp(-zz*.04));const mix=(c,k,b=1)=>`rgb(${c.map((v,i)=>Math.round(lerp(v*b,FCOL[i]*(o.dark?.12:.42),k))).join(',')})`;
  // techo y suelo
  const ce=g.createLinearGradient(0,0,0,VP);ce.addColorStop(0,'#070807');ce.addColorStop(1,mix([30,32,30],.9));g.fillStyle=ce;g.fillRect(0,0,W,VP);
  const fl=g.createLinearGradient(0,VP,0,H);fl.addColorStop(0,mix([46,48,46],.9));fl.addColorStop(1,o.dark?'#040404':'#151615');g.fillStyle=fl;g.fillRect(0,VP,W,H-VP);
  // juntas del suelo
  g.strokeStyle=o.dark?'rgba(0,0,0,.4)':'rgba(20,22,20,.35)';g.lineWidth=2;for(let z=Math.ceil(cam.z)+1;z<90;z+=3){const a=P(-40,0,z),b=P(40,0,z);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  for(let x=-30;x<=30;x+=3){const a=P(x,0,cam.z+.3),b=P(x,0,90);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  // charcos con reflejo
  PUD.forEach(p=>{if(p.z<cam.z+.5)return;const c=P(p.x,0,p.z),rx=F*p.r/c[2],ry=rx*.18;if(rx<2)return;g.fillStyle=`rgba(10,12,12,${.55*(1-fogK(c[2]))})`;g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,7);g.fill();
    if(!o.dark){g.fillStyle=`rgba(230,240,235,${.12*(1-fogK(c[2]))*(o.fl??1)})`;g.beginPath();g.ellipse(c[0]-rx*.2,c[1],rx*.4,ry*.4,0,0,7);g.fill()}});
  // objetos ordenados de lejos a cerca
  const items=PIL.filter(p=>p.z>cam.z+.6).map(p=>({...p,k:'p'})).concat((o.crates||[]).map(c=>({...c,k:'c'})));items.sort((a,b)=>b.z-a.z);
  items.forEach(it=>{if(it.k==='c'){crate(g,P,it,mix,fogK,t,o);return}
    const w=.45,h=7;const a=P(it.x-w,h,it.z),b=P(it.x+w,0,it.z);const zz=a[2],fk=fogK(zz);if(b[0]<-200||a[0]>W+200)return;
    const lamp=it.lamp&&lightsOn?flick(t+it.id,o.flk??.5)*(o.fl??1):0;
    // cara lateral
    const side=it.x>cam.x?-1:1,c=P(it.x+side*w,h,it.z+w*2),d=P(it.x+side*w,0,it.z+w*2);g.fillStyle=mix([70,72,68],fk,.7);g.beginPath();g.moveTo(side>0?b[0]:a[0],a[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.lineTo(side>0?b[0]:a[0],b[1]);g.fill();
    g.fillStyle=mix([104,106,100],fk,o.dark?.2:(.55+.6*lamp));g.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
    g.fillStyle=`rgba(0,0,0,${.12*(1-fk)})`;for(let s=0;s<5;s++)g.fillRect(a[0],a[1]+(b[1]-a[1])*(.15+s*.18),b[0]-a[0],2);
    if(it.reb){g.strokeStyle=mix([70,50,40],fk);g.lineWidth=Math.max(1,F*.04/zz);for(let r=0;r<3;r++){const p0=P(it.x-.3+r*.3,h,it.z),p1=P(it.x-.35+r*.32+Math.sin(r)*.1,h+.8+r*.2,it.z-.1);g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}}
    if(it.lamp){const l1=P(it.x-.35,3.4,it.z-w-.02),l2=P(it.x+.35,3.2,it.z-w-.02);g.fillStyle=lamp>.3?`rgba(240,250,240,${.95*(1-fk*.7)})`:'rgba(40,44,40,.9)';g.fillRect(l1[0],l1[1],l2[0]-l1[0],Math.max(2,l2[1]-l1[1]));
      if(lamp>.3){const cx=(l1[0]+l2[0])/2,cy=l1[1],r=F*3.2/zz,gg=g.createRadialGradient(cx,cy,1,cx,cy,r);gg.addColorStop(0,`rgba(225,240,230,${.32*lamp*(1-fk*.6)})`);gg.addColorStop(1,'rgba(225,240,230,0)');g.globalCompositeOperation='lighter';g.fillStyle=gg;g.fillRect(cx-r,cy-r,2*r,2*r);g.globalCompositeOperation='source-over'}}});
  // niebla baja a ras de suelo
  for(let l=0;l<3;l++){g.globalAlpha=(o.dark?.15:.42)*(l+1)/3;const off=(t*(14+l*8))%(W*1.4);g.drawImage(FOGBAND,-off,VP-170+l*70,W*1.4,460-l*60);g.drawImage(FOGBAND,W*1.4-off-20,VP-170+l*70,W*1.4,460-l*60)}g.globalAlpha=1;
  const lf=g.createLinearGradient(0,VP-80,0,VP+260);lf.addColorStop(0,'rgba(170,175,170,0)');lf.addColorStop(.5,`rgba(150,158,150,${o.dark?.04:.12})`);lf.addColorStop(1,'rgba(170,175,170,0)');g.fillStyle=lf;g.fillRect(0,VP-80,W,340);
  if(o.entity){const e=o.entity,c=P(e.x,0,e.z),hh=F*2.6/c[2];g.save();g.globalAlpha=e.a??1;g.fillStyle='#030303';g.fillRect(c[0]-hh*.07,c[1]-hh,hh*.14,hh);g.beginPath();g.ellipse(c[0],c[1]-hh,hh*.09,hh*.11,0,0,7);g.fill();
    g.strokeStyle='#030303';g.lineWidth=hh*.03;g.beginPath();g.moveTo(c[0],c[1]-hh*.85);g.lineTo(c[0]-hh*.22,c[1]-hh*.3);g.moveTo(c[0],c[1]-hh*.85);g.lineTo(c[0]+hh*.24,c[1]-hh*.35);g.stroke();
    g.fillStyle='rgba(240,240,230,.95)';g.shadowColor='#fff';g.shadowBlur=12;g.fillRect(c[0]-hh*.05,c[1]-hh*1.01,hh*.03,hh*.015);g.fillRect(c[0]+hh*.02,c[1]-hh*1.01,hh*.03,hh*.015);g.shadowBlur=0;g.restore()}
  if(o.torch){const tx=W/2+Math.sin(t*.9)*120,ty=1150,tg=g.createRadialGradient(tx,ty,20,tx,ty,520);tg.addColorStop(0,'rgba(255,250,225,.28)');tg.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.fillStyle=tg;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}}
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
const walk=(t,ks,sp=.55)=>({x:Math.sin(t*.5)*.25,y:1.6+Math.abs(Math.sin(t*3.2))*.05,z:ks*sp});
const SC={
 enter:(g,t,ks)=>wh(g,t,{cam:walk(t,ks),yaw:Math.sin(t*.3)*40}),
 warehouse:(g,t,ks)=>wh(g,t,{cam:{x:-1.5+ks*.2,y:1.6,z:2+ks*.3},yaw:lerp(-120,120,clamp(ks/6)),tilt:-180}),
 fog:(g,t,ks)=>wh(g,t,{cam:{x:.5,y:1.1,z:3+ks*.25},tilt:260}),
 lights:(g,t,ks)=>wh(g,t,{cam:{x:-2.4,y:1.8,z:ks*.3},yaw:160,flk:.3}),
 crate:(g,t,ks)=>wh(g,t,{cam:{x:0,y:1.6,z:3.5},crates:[{x:-.2,z:7.5,a:clamp((ks-.4)*3),open:ks>2.2,items:['comida','agua','pila','medicina']}]}),
 odd:(g,t,ks)=>wh(g,t,{cam:{x:0,y:1.5,z:4.6},crates:[{x:-.2,z:7.5,a:clamp(1-(ks-6)*.8),open:1,items:['pieza','ceras','raton']}],tilt:120}),
 flicker:(g,t,ks)=>{const on=hash(Math.floor(t*7))>.45;wh(g,t,{cam:walk(t,ks,.35),fl:on?1:.15,flk:1,dark:!on&&hash(Math.floor(t*3))>.6})},
 dark:(g,t,ks)=>wh(g,t,{cam:{x:0,y:1.6,z:6},dark:true,torch:true,entity:{x:.8,z:lerp(26,14,clamp(ks/4)),a:clamp((ks-.8)*1.5)}}),
 rule:(g,t,ks)=>{const on=Math.floor(t*1.2)%3!==0;wh(g,t,{cam:walk(t,ks,.7),fl:on?1:.3,flk:.8})},
 end:(g,t,ks)=>wh(g,t,{cam:walk(t,ks,.4),dark:ks>3,torch:ks>3,entity:ks>3?{x:-1,z:20,a:.8}:null})};
