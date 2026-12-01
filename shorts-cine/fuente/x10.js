// X10B · 5 reglas si alguien te habla en un servidor vacío (historia original del canal) — versión detallada
// Cuarto gamer en 3D, interfaz del juego en la pantalla, el mundo del juego en primera persona, el reflejo en el monitor apagado y la partida con horas que no recuerdas.
window.CINE=1;window.BED='tape';window.GRADE='rgba(110,90,255,.06)';window.COVER_TEXT=['SERVIDOR','*VACÍO*'];
const T0=s=>LINES.find(l=>l.scene===s).t,TE=s=>LINES.filter(l=>l.scene===s).slice(-1)[0].end;
window.COVER_AT=T0('lobbyend')+3.6;window.DATE=L=>L.scene==='r5'?'AM 9:12':'AM 3:33';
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
const SMOKE=(()=>{const [c,x]=OFF(256,256);for(let i=0;i<26;i++){const px=128+(Math.random()-.5)*120,py=128+(Math.random()-.5)*120,r=30+Math.random()*70,gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(40,36,34,.35)');gr.addColorStop(1,'rgba(40,36,34,0)');x.fillStyle=gr;x.fillRect(0,0,256,256)}return c})();
function smoke(g,x,y,s,t,seed=0,a=.35,col=null){g.save();for(let i=0;i<5;i++){const k=((t*.07+hash(seed+i*3))%1),sz=s*(1+k*2.2);g.globalAlpha=a*(1-k)*(k<.1?k*10:1);
  g.drawImage(col||SMOKE,x-sz/2+Math.sin(k*6+i)*s*.3+k*s*.8,y-k*s*4-sz/2,sz,sz)}g.restore()}

// ---------- interfaz del juego en el monitor (juego ficticio "HOLLOW PINES") ----------
const [SCR,scx]=OFF(1600,900);const TEAL='#38e1c0',RED='#ff3b4a';
function forestArt(x,X,Y,Wd,Hd,t,dim=1){x.save();x.beginPath();x.rect(X,Y,Wd,Hd);x.clip();const s=x.createLinearGradient(0,Y,0,Y+Hd);s.addColorStop(0,'#0a1222');s.addColorStop(.7,'#1b2c3a');s.addColorStop(1,'#0a0f12');x.fillStyle=s;x.fillRect(X,Y,Wd,Hd);
  x.fillStyle='#dfe8f0';x.beginPath();x.arc(X+Wd*.75,Y+Hd*.22,Hd*.07,0,7);x.fill();for(let L=0;L<3;L++)for(let i=0;i<16;i++){const px=X+(i/15)*Wd+(hash(i+L*7)-.5)*Wd*.08,ph=Hd*(.35+hash(i*3+L)*.35)*(1-L*.15),py=Y+Hd*(.95-L*.05);x.fillStyle=`rgb(${8+L*10},${14+L*12},${18+L*12})`;x.beginPath();x.moveTo(px,py-ph);x.lineTo(px-ph*.22,py);x.lineTo(px+ph*.22,py);x.fill()}
  const fg=x.createLinearGradient(0,Y+Hd*.6,0,Y+Hd);fg.addColorStop(0,'rgba(120,150,170,0)');fg.addColorStop(1,'rgba(120,150,170,.25)');x.fillStyle=fg;x.fillRect(X,Y,Wd,Hd);x.fillStyle=`rgba(0,0,0,${1-dim})`;x.fillRect(X,Y,Wd,Hd);x.restore()}
function panel(x,X,Y,Wd,Hd,title,col=TEAL){x.fillStyle='rgba(10,14,20,.9)';x.fillRect(X,Y,Wd,Hd);x.strokeStyle=col+'66';x.lineWidth=2;x.strokeRect(X,Y,Wd,Hd);if(title){x.fillStyle=col+'22';x.fillRect(X,Y,Wd,48);x.fillStyle=col;x.font='700 24px Inter';x.textAlign='left';x.fillText(title,X+20,Y+32)}}
function micIcon(x,X,Y,s,col,muted){x.save();x.translate(X,Y);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=s*.12;rr(x,-s*.18,-s*.5,s*.36,s*.62,s*.18);x.fill();x.beginPath();x.arc(0,0,s*.32,0,Math.PI);x.stroke();x.beginPath();x.moveTo(0,s*.32);x.lineTo(0,s*.5);x.stroke();if(muted){x.strokeStyle=RED;x.beginPath();x.moveTo(-s*.45,-s*.5);x.lineTo(s*.45,s*.5);x.stroke()}x.restore()}
function wave(x,X,Y,Wd,Hd,t,col,amp=1){x.fillStyle=col;const n=Math.floor(Wd/9);for(let i=0;i<n;i++){const v=Math.abs(Math.sin(t*14+i*.7)*Math.sin(t*5.3+i*.23))*(.3+.7*(hash(Math.floor(t*10)+i)>.4))*amp;const h=Math.max(3,v*Hd);x.fillRect(X+i*9,Y-h/2,5,h)}}
function topBar(x,t){x.fillStyle='rgba(6,8,12,.95)';x.fillRect(0,0,1600,70);x.fillStyle='#e9eef2';x.font='700 34px Anton';x.textAlign='left';x.fillText('HOLLOW PINES',28,48);x.fillStyle=TEAL;x.font='600 22px Inter';x.fillText('SERVIDOR #4471  ·  MAPA: BOSQUE  ·  SUPERVIVENCIA',250,44);
  x.textAlign='right';x.fillStyle='#9fb0bc';x.fillText('PING 12 ms   03:33',1572,44);x.textAlign='left'}
function playerRow(x,X,Y,Wd,name,o={}){x.fillStyle=o.hi?'rgba(56,225,192,.16)':'rgba(255,255,255,.04)';x.fillRect(X,Y,Wd,52);x.fillStyle=o.empty?'#4a5560':'#eef3f6';x.font=`${o.empty?'500':'700'} 26px Inter`;x.fillText(name,X+66,Y+35);
  if(!o.empty){x.fillStyle=o.col||'#5a6dff';x.beginPath();x.arc(X+32,Y+26,17,0,7);x.fill();x.fillStyle='#0b0f14';x.beginPath();x.arc(X+32,Y+21,7,0,7);x.fill();x.beginPath();x.ellipse(X+32,Y+38,11,7,0,Math.PI,0);x.fill()}
  if(o.mic!=null)micIcon(x,X+Wd-36,Y+28,30,o.mic?TEAL:'#5b6670',o.muted);if(o.talk){x.strokeStyle=TEAL;x.lineWidth=3;x.globalAlpha=.5+.5*Math.sin(o.t*10);x.beginPath();x.arc(X+32,Y+26,22,0,7);x.stroke();x.globalAlpha=1}}
function screenUI(mode,t,k){const x=scx;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textAlign='left';
  if(mode==='black'){x.fillStyle='#030304';x.fillRect(0,0,1600,900);// reflejo: el jugador con cascos y una figura detrás
    x.save();x.globalAlpha=.22;const gr=x.createRadialGradient(800,620,40,800,620,520);gr.addColorStop(0,'rgba(170,190,210,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,1600,900);
    x.fillStyle='rgba(150,165,185,1)';x.beginPath();x.ellipse(800,600,120,150,0,0,7);x.fill();x.fillRect(560,720,480,200);x.fillStyle='#030304';x.lineWidth=26;x.strokeStyle='rgba(30,30,36,1)';x.beginPath();x.arc(800,600,150,Math.PI*1.08,Math.PI*1.92);x.stroke();
    x.fillStyle='rgba(30,30,36,1)';x.fillRect(640,560,50,110);x.fillRect(910,560,50,110);x.globalAlpha=.16+.05*Math.sin(t*3);x.fillStyle='rgba(160,170,180,1)';x.beginPath();x.ellipse(1150,300,70,92,0,0,7);x.fill();x.fillRect(1060,380,180,520);
    x.globalAlpha=.9;x.fillStyle='#f0f0e6';x.shadowColor='#fff';x.shadowBlur=18;x.fillRect(1118,290,16,6);x.fillRect(1166,290,16,6);x.restore();return}
  forestArt(x,0,0,1600,900,t,mode==='save'?.35:.55);x.fillStyle='rgba(4,6,10,.45)';x.fillRect(0,0,1600,900);topBar(x,t);
  if(mode==='lobby'||mode==='lobby2'){const two=mode==='lobby2';panel(x,40,100,560,700,`JUGADORES  ${two?2:1}/32`);playerRow(x,56,166,528,'TÚ',{hi:1,mic:0,muted:1,col:'#5a6dff'});
      if(two)playerRow(x,56,228,528,'TÚ',{mic:1,talk:1,t,col:'#5a6dff'});for(let i=two?2:1;i<9;i++)playerRow(x,56,166+i*62,528,'— vacío —',{empty:1});
    panel(x,640,100,920,430,'MAPA: BOSQUE');forestArt(x,656,156,888,358,t,.9);x.fillStyle='#e9eef2';x.font='700 30px Inter';x.fillText('ESPERANDO JUGADORES…',680,500);
    panel(x,640,560,920,240,'CHAT DE VOZ · GENERAL');const who=two?'TÚ':'???';x.fillStyle='#eef3f6';x.font='700 28px Inter';x.fillText('HABLANDO:',670,650);x.fillStyle=two?'#8fa0ff':RED;x.fillText(who,840,650);wave(x,670,720,840,60,t,TEAL);
    x.fillStyle='#9fb0bc';x.font='500 20px Inter';x.fillText(two?'[SISTEMA] TÚ se ha unido al servidor.':'[SISTEMA] ??? se ha unido al servidor.',56,850);return}
  if(mode==='voice'){panel(x,180,130,1240,640,'CHAT DE VOZ · CANAL GENERAL');x.fillStyle='#1c2430';x.beginPath();x.arc(360,360,110,0,7);x.fill();x.strokeStyle=TEAL;x.lineWidth=6;x.globalAlpha=.6+.4*Math.sin(t*12);x.beginPath();x.arc(360,360,124,0,7);x.stroke();x.globalAlpha=1;
    x.fillStyle='#0b0f14';x.beginPath();x.arc(360,330,40,0,7);x.fill();x.beginPath();x.ellipse(360,420,64,40,0,Math.PI,0);x.fill();x.fillStyle=RED;x.font='700 60px Inter';x.fillText('???',520,330);x.fillStyle='#9fb0bc';x.font='500 26px Inter';x.fillText('No aparece en la lista de jugadores',522,372);
    wave(x,520,450,820,90,t,TEAL,1.2);const msg='«¿Hola?… ¿‹TU NOMBRE›?… Sé que estás ahí.»',n=Math.floor(clamp(k/2.6)*msg.length);x.fillStyle='#eef3f6';x.font='italic 500 34px Inter';x.fillText('Subtítulos automáticos:',220,600);x.font='700 40px Inter';x.fillText(msg.slice(0,n),220,660);
    x.fillStyle='rgba(56,225,192,.15)';x.fillRect(220,690,520,56);x.fillStyle=TEAL;x.font='700 26px Inter';x.fillText('PULSA [V] PARA HABLAR',250,728);micIcon(x,700,718,34,'#5b6670',true);return}
  if(mode==='tab'){panel(x,300,110,1000,620,'JUGADORES 1/32');x.fillStyle='#9fb0bc';x.font='600 20px Inter';x.fillText('NOMBRE',330,200);x.fillText('PUNTOS',900,200);x.fillText('PING',1120,200);playerRow(x,316,214,968,'TÚ',{hi:1,mic:0,muted:1});x.fillStyle='#eef3f6';x.font='700 26px Inter';x.fillText('0',920,250);x.fillText('12',1130,250);
    for(let i=1;i<8;i++){playerRow(x,316,214+i*62,968,'',{empty:1});if(i===3){micIcon(x,1250,214+i*62+28,30,TEAL);x.strokeStyle=TEAL;x.lineWidth=3;x.globalAlpha=.5+.5*Math.sin(t*12);x.beginPath();x.arc(1250,214+i*62+26,24,0,7);x.stroke();x.globalAlpha=1}}
    if(k>2.4){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,0,1600,900);panel(x,520,180,560,460,'PAUSA');['CONTINUAR','OPCIONES','SALIR DE LA PARTIDA'].forEach((s,i)=>{const hi=i===2&&k>3.2;x.fillStyle=hi?'rgba(255,59,74,.25)':'rgba(255,255,255,.05)';x.fillRect(560,260+i*110,480,80);x.fillStyle=hi?RED:'#eef3f6';x.font='700 32px Inter';x.fillText(s,590,312+i*110)});
      const cx=lerp(900,820,clamp((k-2.6)/.6)),cy=lerp(620,560,clamp((k-2.6)/.6));x.fillStyle='#fff';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx,cy+40);x.lineTo(cx+11,cy+30);x.lineTo(cx+22,cy+48);x.lineTo(cx+28,cy+44);x.lineTo(cx+18,cy+27);x.lineTo(cx+32,cy+27);x.closePath();x.fill();
      if(k>4){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,1600,900);panel(x,430,300,740,250,'ERROR',RED);x.fillStyle='#eef3f6';x.font='700 34px Inter';x.fillText('No se puede abandonar la partida.',470,410);x.fillStyle='#9fb0bc';x.font='500 26px Inter';x.fillText('Hay un jugador hablando.',470,460)}}return}
  if(mode==='mic'){panel(x,180,160,1240,560,'CHAT DE VOZ · CANAL GENERAL',RED);playerRow(x,210,240,1180,'TÚ',{mic:0,muted:1,col:'#5a6dff'});micIcon(x,232,348,40,RED,true);x.fillStyle=RED;x.font='700 30px Inter';x.fillText('MICRÓFONO SILENCIADO',270,360);
    x.fillStyle='#eef3f6';x.font='700 44px Inter';x.fillText('TRANSMITIENDO…',210,450);wave(x,210,560,1180,140,t,RED,1.3);x.fillStyle='#9fb0bc';x.font='500 24px Inter';x.fillText('Entrada: micrófono de los cascos',210,680);return}
  if(mode==='save'){panel(x,160,110,1280,700,'CARGAR PARTIDA');const slots=[['PARTIDA 1','12 h 04 min','28/11'],['PARTIDA 2','31 h 17 min','ayer 03:40'],['PARTIDA 2','37 h 52 min','HOY 06:40']];
    slots.forEach(([a,b,c],i)=>{const y=190+i*170,bad=i===2;x.fillStyle=bad?'rgba(255,59,74,.18)':'rgba(255,255,255,.05)';x.fillRect(190,y,1220,150);if(bad){x.strokeStyle=RED;x.lineWidth=3;x.strokeRect(190,y,1220,150)}
      x.drawImage(bad?THUMB():SCRTH,210,y+15,213,120);x.fillStyle=bad?RED:'#eef3f6';x.font='700 38px Inter';x.fillText(a,460,y+62);x.fillStyle='#9fb0bc';x.font='500 28px Inter';x.fillText(`${b}  ·  ${c}`,460,y+108);if(bad){x.fillStyle=RED;x.font='700 26px Inter';x.fillText('+6 h que no recuerdas',1030,y+108)}});
    const hi=Math.floor(t*2)%2;x.fillStyle=hi?'rgba(255,59,74,.35)':'rgba(255,59,74,.2)';x.fillRect(1180,730,230,60);x.fillStyle='#fff';x.font='700 30px Inter';x.fillText('CARGAR',1232,771);return}}
const SCRTH=(()=>{const [c,x]=OFF(213,120);forestArt(x,0,0,213,120,0,.8);return c})();
let THUMB_C=null;const THUMB=()=>THUMB_C||(THUMB_C=(()=>{const [c,x]=OFF(213,120);x.fillStyle='#07070b';x.fillRect(0,0,213,120);const gr=x.createRadialGradient(106,60,4,106,60,90);gr.addColorStop(0,'rgba(120,180,255,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,213,120);
  x.fillStyle='rgba(140,190,255,.8)';x.fillRect(74,30,66,38);x.fillStyle='#0a0a0e';x.fillRect(86,70,42,50);x.beginPath();x.arc(107,64,12,0,7);x.fill();x.strokeStyle='#0a0a0e';x.lineWidth=4;x.beginPath();x.arc(107,64,15,Math.PI*1.1,Math.PI*1.9);x.stroke();
  x.fillStyle='#000';x.fillRect(176,20,22,100);x.fillStyle='#fff';x.fillRect(182,34,3,2);x.fillRect(189,34,3,2);return c})());

// ---------- texturas del cuarto ----------
function towerSide(t,red){return x=>{x.fillStyle='#0b0b10';x.fillRect(0,0,180,220);x.fillStyle='rgba(120,140,180,.08)';x.fillRect(8,8,164,204);[[90,60],[90,150]].forEach(([cx,cy],i)=>{const c=red?'255,40,60':(i?'170,60,255':'60,140,255');
  const gr=x.createRadialGradient(cx,cy,10,cx,cy,44);gr.addColorStop(0,`rgba(${c},.0)`);gr.addColorStop(.75,`rgba(${c},.9)`);gr.addColorStop(1,`rgba(${c},0)`);x.fillStyle=gr;x.beginPath();x.arc(cx,cy,44,0,7);x.fill();
  x.save();x.translate(cx,cy);x.rotate(t*12+i);x.fillStyle='rgba(20,20,26,.85)';for(let b=0;b<7;b++){x.rotate(Math.PI*2/7);x.beginPath();x.ellipse(0,-18,8,18,.4,0,7);x.fill()}x.restore();x.fillStyle='#18181e';x.beginPath();x.arc(cx,cy,9,0,7);x.fill()});
  x.fillStyle=red?'rgba(255,40,60,.9)':'rgba(200,80,255,.9)';x.fillRect(8,200,164,4)}}
function kbTop(t,red){return x=>{x.fillStyle='#0c0c10';x.fillRect(0,0,300,90);for(let r=0;r<5;r++)for(let c=0;c<17;c++){const hue=red?0:((c*20+r*10+t*90)%360);x.fillStyle=`hsla(${hue},90%,${red?45:60}%,.85)`;x.fillRect(8+c*17,8+r*16,13,12)}}}
function windowTex(t,day){return x=>{if(day){const g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,'#fff4dc');g.addColorStop(1,'#ffd9a0');x.fillStyle=g;x.fillRect(0,0,200,200)}else{x.fillStyle='#08101c';x.fillRect(0,0,200,200);for(let i=0;i<40;i++){x.fillStyle=`rgba(255,${190+hash(i)*50|0},120,${.4+hash(i*3)*.5})`;x.fillRect(hash(i*7)*200,90+hash(i*5)*100,3,4)}
    x.strokeStyle='rgba(190,210,230,.35)';x.lineWidth=1.5;for(let i=0;i<30;i++){const yy=(hash(i*9)*200+t*160*(1+hash(i)))%200,xx=hash(i*13)*200;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-2,yy+12);x.stroke()}}
  for(let y=0;y<200;y+=14){x.fillStyle=day?'rgba(140,110,80,.85)':'rgba(30,32,40,.92)';x.fillRect(0,y,200,8)}x.strokeStyle='#1a1a20';x.lineWidth=8;x.strokeRect(0,0,200,200)}}
function posterTex(x){x.fillStyle='#0a0f16';x.fillRect(0,0,120,170);forestArt(x,6,6,108,120,0,.9);x.fillStyle='#e9eef2';x.font='700 18px Anton';x.textAlign='center';x.fillText('HOLLOW PINES',60,150);x.fillStyle=RED;x.font='600 9px Inter';x.fillText('NO ESTÁS SOLO',60,164)}
function poster2(x){x.fillStyle='#1a0c10';x.fillRect(0,0,110,150);x.fillStyle='#c81d2a';x.beginPath();x.arc(55,60,34,0,7);x.fill();x.fillStyle='#1a0c10';x.beginPath();x.arc(55,60,22,0,7);x.fill();x.fillStyle='#eee';x.font='700 16px Anton';x.textAlign='center';x.fillText('GAME OVER',55,125)}
// jugador de espaldas en la silla gamer, con cascos RGB y luz del monitor en el borde
function playerBack(g,x,fy,h,o={}){const s=h/100;g.save();g.translate(x,fy);const sp=o.empty;
  // base de 5 patas con ruedas que tocan el suelo
  for(let k=0;k<5;k++){const a=k/5*Math.PI*2+.3,ex=Math.cos(a)*26*s,ey=-3*s+Math.sin(a)*6*s;g.strokeStyle='#0c0c0f';g.lineWidth=4.5*s;g.lineCap='round';g.beginPath();g.moveTo(0,-6*s);g.lineTo(ex,ey-1.5*s);g.stroke();
    g.fillStyle='#050506';g.beginPath();g.ellipse(ex,ey+.8*s,2.6*s,2.2*s,0,0,7);g.fill();g.fillStyle='rgba(120,130,150,.25)';g.beginPath();g.ellipse(ex-.6*s,ey,1*s,.8*s,0,0,7);g.fill()}
  const pg=g.createLinearGradient(-3*s,0,3*s,0);pg.addColorStop(0,'#0a0a0c');pg.addColorStop(.5,'#3a3a44');pg.addColorStop(1,'#0a0a0c');g.fillStyle=pg;g.fillRect(-2.8*s,-38*s,5.6*s,32*s);g.fillStyle='#111114';g.fillRect(-5*s,-16*s,10*s,6*s);
  // asiento y reposabrazos
  g.fillStyle='#141418';g.beginPath();g.ellipse(0,-39*s,27*s,6*s,0,0,7);g.fill();
  [-1,1].forEach(sd=>{g.fillStyle='#101014';g.fillRect(sd*24*s-2*s,-54*s,4*s,15*s);g.fillStyle='#1a1a20';rr(g,sd*24*s-4.5*s,-57*s,9*s,4.5*s,2*s);g.fill()});
  if(!sp){// sudadera: hombros y codos apoyados
    const sh=g.createLinearGradient(0,-86*s,0,-56*s);sh.addColorStop(0,'#30303a');sh.addColorStop(1,'#16161c');g.fillStyle=sh;rr(g,-29*s,-86*s,58*s,30*s,12*s);g.fill();
    [-1,1].forEach(sd=>{const eg=g.createLinearGradient(sd*20*s,0,sd*30*s,0);eg.addColorStop(0,'#1a1a20');eg.addColorStop(1,'#2c2c36');g.fillStyle=eg;rr(g,sd*25*s-(sd<0?6:4)*s,-72*s,10*s,17*s,5*s);g.fill()})}
  const bk=g.createLinearGradient(-22*s,0,22*s,0);bk.addColorStop(0,'#09090c');bk.addColorStop(.5,'#1c1c22');bk.addColorStop(1,'#09090c');g.fillStyle=bk;rr(g,-22*s,-96*s,44*s,64*s,10*s);g.fill();
  g.fillStyle='#a8141f';g.fillRect(-22*s,-90*s,4*s,52*s);g.fillRect(18*s,-90*s,4*s,52*s);g.fillStyle='#2a2a32';rr(g,-12*s,-92*s,24*s,12*s,5*s);g.fill();
  if(!sp){g.fillStyle='#121216';g.beginPath();g.ellipse(0,-104*s,15*s,17*s,0,0,7);g.fill();g.strokeStyle='#0a0a0c';g.lineWidth=2*s;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-12*s+i*3*s,-118*s);g.lineTo(-13*s+i*3.2*s+(hash(i)-.5)*4*s,-96*s);g.stroke()}
    g.strokeStyle='#060608';g.lineWidth=4.5*s;g.beginPath();g.arc(0,-104*s,18*s,Math.PI*1.05,Math.PI*1.95);g.stroke();const hc=o.hs||[170,60,255];
    [-1,1].forEach(sd=>{g.fillStyle='#0b0b0e';rr(g,sd*17*s-5*s,-110*s,10*s,18*s,4*s);g.fill();g.strokeStyle=rgba(hc,.95);g.lineWidth=1.6*s;rr(g,sd*17*s-4*s,-109*s,8*s,16*s,3*s);g.stroke();glowAt(g,sd*18*s,-101*s,14*s,hc,.5)});
    g.globalCompositeOperation='lighter';const rim=g.createLinearGradient(0,-122*s,0,-90*s);rim.addColorStop(0,rgba(o.rim||[90,190,255],.45));rim.addColorStop(1,rgba(o.rim||[90,190,255],0));g.fillStyle=rim;g.beginPath();g.ellipse(0,-108*s,14*s,12*s,0,Math.PI,0);g.fill();g.globalCompositeOperation='source-over'}
  g.restore()}
// el doble: misma sudadera con capucha, cara en sombra, ojos pálidos
function doppel(g,x,fy,h,t,o={}){const s=h/100;g.save();g.translate(x,fy);const sw=Math.sin(t*1.3)*.6;
  g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.ellipse(0,0,15*s,3.4*s,0,0,7);g.fill();
  limb(g,[[-5*s,-48*s],[-6*s,-25*s],[-6*s,-2*s]],[9*s,7*s,6*s],'#0e1018','#262a38','#0e1018');limb(g,[[5*s,-48*s],[6*s,-25*s],[6.5*s,-2*s]],[9*s,7*s,6*s],'#0e1018','#262a38','#0e1018');
  g.fillStyle='#0a0a0c';g.fillRect(-9*s,-3*s,8*s,3*s);g.fillRect(1*s,-3*s,8*s,3*s);
  limb(g,[[-12*s,-82*s],[-15*s,-62*s],[-14*s+sw*s,-40*s]],[8*s,6.5*s,5.5*s],'#14141a','#30303c','#14141a');limb(g,[[12*s,-82*s],[15*s,-62*s],[14*s-sw*s,-40*s]],[8*s,6.5*s,5.5*s],'#14141a','#30303c','#14141a');
  g.fillStyle='#bfb6a8';g.beginPath();g.ellipse(-14*s+sw*s,-37*s,2.5*s,4*s,0,0,7);g.ellipse(14*s-sw*s,-37*s,2.5*s,4*s,0,0,7);g.fill();
  const tg=g.createLinearGradient(-14*s,0,14*s,0);tg.addColorStop(0,'#121218');tg.addColorStop(.5,'#2e2e3a');tg.addColorStop(1,'#121218');g.fillStyle=tg;g.beginPath();g.moveTo(-13*s,-84*s);g.quadraticCurveTo(0,-88*s,13*s,-84*s);g.lineTo(12*s,-48*s);g.lineTo(-12*s,-48*s);g.closePath();g.fill();
  g.fillStyle='#a8141f';g.fillRect(-12.5*s,-70*s,25*s,2*s);g.strokeStyle='#08080a';g.lineWidth=.8*s;g.beginPath();g.moveTo(-4*s,-86*s);g.lineTo(-3*s,-66*s);g.moveTo(4*s,-86*s);g.lineTo(3*s,-66*s);g.stroke();
  g.fillStyle='#1c1c24';g.beginPath();g.ellipse(0,-94*s,9.5*s,11*s,0,0,7);g.fill();g.fillStyle='#030304';g.beginPath();g.ellipse(0,-92*s,6.5*s,8*s,0,0,7);g.fill();
  g.fillStyle=`rgba(235,235,225,${o.eyes??.9})`;g.shadowColor='#fff';g.shadowBlur=6*s;g.fillRect(-3.6*s,-93.5*s,2.2*s,1*s);g.fillRect(1.4*s,-93.5*s,2.2*s,1*s);g.shadowBlur=0;
  if(o.tag){const ts=Math.max(2.6,s);g.font=`700 ${Math.max(22,8*ts)|0}px Inter`;g.textAlign='center';const tw=g.measureText('TÚ').width;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(-tw/2-12,-118*s-Math.max(22,8*ts)*1.1,tw+24+Math.max(22,8*ts),Math.max(22,8*ts)*1.4);g.fillStyle='#eef3f6';g.fillText('TÚ',0,-118*s-4);micIcon(g,tw/2+Math.max(22,8*ts)*.6,-118*s-Math.max(22,8*ts)*.42,Math.max(20,7*ts),TEAL)}
  g.restore()}
// ---------- el cuarto en 3D ----------
function roomWorld(g,t,cam,o={}){g.fillStyle='#000';g.fillRect(0,0,W,H);const S=sec(0,-.6,0,3.8),w=1.9,h=2.6,Q=[],day=o.day,red=o.red;
  const env={lights:[],amb:day?.32:.025,fall:day?.08:1.5,fogD:.02,fogC:day?[40,34,28]:[6,6,10],tint:day?[1.1,1.0,.86]:[.85,.95,1.18],max:1.6};
  buildCorr(Q,S,{w,h,cell:1.9,wall:(sd,s)=>[46,48,58],floor:(s,u)=>[78,56,40].map(v=>v*(.9+hash(Math.floor(u*3))*.15)),ceil:()=>[50,50,58],endC:[60,62,74],open:[{side:1,a:.9,b:1.8,dep:1.8}],
    floorF:(g,K,it,q)=>{if(it.d>6)return;g.strokeStyle='rgba(20,12,8,.45)';g.lineWidth=1.5;g.beginPath();for(let u=Math.ceil(q.u0/.22)*.22;u<q.u1;u+=.22){const a=K.P(...wp(q.S,u,0,q.s0)),b=K.P(...wp(q.S,u,0,q.s1));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}});
  // pantalla (emisiva, en perspectiva) y su luz
  const zS=2.84,sc=[[-.42,1.43,zS],[.42,1.43,zS],[-.42,.96,zS],[.42,.96,zS]];const lit=o.screen!=='off';
  if(lit){const p=[0,1.2,zS-.1];env.lights.push({x:p[0],y:p[1],z:p[2],i:o.screen==='black'?.12:(day?.6:2.2),on:1})}
  const pc=[.98,1.1,2.6];env.lights.push({x:pc[0],y:pc[1],z:pc[2],i:day?.2:.8,on:1});
  if(!day){const wl=[-1.1,1.7,3.1];env.lights.push({x:wl[0],y:wl[1],z:wl[2],i:.35,on:1})}else{env.lights.push({x:-1.1,y:1.8,z:2.9,i:2.2,on:1})}
  // alfombra bajo la silla
  {const rg=[wp(S,-1.0,.004,3.0),wp(S,1.0,.004,3.0),wp(S,-1.0,.004,1.5),wp(S,1.0,.004,1.5)];Q.push({p:[rg[0],rg[1],rg[3],rg[2]],c:[34,32,40],bias:.02,f:(g,K,it)=>texQuad(g,K,rg,400,300,x=>{x.fillStyle='#24222a';x.fillRect(0,0,400,300);x.strokeStyle='rgba(120,90,200,.25)';x.lineWidth=6;x.strokeRect(14,14,372,272);x.fillStyle='rgba(255,255,255,.03)';for(let i=0;i<300;i+=6)x.fillRect(0,i,400,2)})})}
  // sombra de contacto bajo el escritorio
  {const sh=[wp(S,-1.32,.006,3.78),wp(S,1.32,.006,3.78),wp(S,1.32,.006,3.0),wp(S,-1.32,.006,3.0)];Q.push({p:sh,c:[0,0,0],a:0,bias:.03,f:(g,K)=>{const pp=sh.map(q=>K.P(...q));if(pp.some(q=>!q))return;g.save();g.filter='blur(10px)';g.fillStyle=day?'rgba(20,12,6,.45)':'rgba(0,0,0,.6)';g.beginPath();pp.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fill();g.restore()}})}
  // la luz del monitor cae sobre el suelo
  if(!day&&lit&&o.screen!=='black'){const fl=wp(S,0,.01,2.7);Q.push({p:[fl,fl,fl],c:[0,0,0],a:0,bias:.04,f:(g,K)=>{const a=K.P(...fl);if(!a)return;const sc=K.F/a[2];g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(a[0],a[1],4,a[0],a[1],sc*1.4);gr.addColorStop(0,'rgba(90,150,230,.16)');gr.addColorStop(1,'rgba(90,150,230,0)');g.fillStyle=gr;g.save();g.translate(a[0],a[1]);g.scale(1,.28);g.translate(-a[0],-a[1]);g.fillRect(a[0]-sc*1.4,a[1]-sc*1.4,sc*2.8,sc*2.8);g.restore();g.restore()}})}
  // escritorio, monitor, torre, teclado, ratón, latas
  cube(Q,S,-1.3,1.3,.72,.76,3.05,3.75,[26,26,30]);[[-1.26,3.08],[1.2,3.08],[-1.26,3.66],[1.2,3.66]].forEach(([u,s2])=>cube(Q,S,u,u+.06,0,.72,s2,s2+.06,[20,20,24],{bias:.05}));cube(Q,S,-1.26,1.26,.6,.64,3.66,3.72,[18,18,22]);
  cube(Q,S,-.05,.05,.76,.98,3.5,3.56,[16,16,18]);cube(Q,S,-.2,.2,.76,.78,3.4,3.62,[18,18,20]);cube(Q,S,-.45,.45,.93,1.46,3.45,3.5,[12,12,14]);
  Q.push({p:sc,c:[0,0,0],a:0,bias:.35,f:(g,K)=>{screenUI(o.screen||'lobby',t,o.k||0);texQuad(g,K,sc,1600,900,x=>x.drawImage(SCR,0,0),false);
    const c=K.P(0,1.2,zS);if(c&&lit&&o.screen!=='black')glowAt(g,c[0],c[1],K.F*1.1/c[2],[120,190,255],.18)}});
  cube(Q,S,.85,1.12,.76,1.3,3.1,3.55,[14,14,18],{sideL:(g,K,it,q)=>{texQuad(g,K,faceW(S,.849,3.12,3.53,.78,1.28),180,220,towerSide(t,red),false)}});
  {const kb=[wp(S,-.28,.79,3.32),wp(S,.28,.79,3.32),wp(S,-.28,.79,3.17),wp(S,.28,.79,3.17)];cube(Q,S,-.29,.29,.76,.785,3.16,3.33,[12,12,14]);Q.push({p:kb,c:[0,0,0],a:0,bias:.25,f:(g,K)=>texQuad(g,K,kb,300,90,kbTop(t,red),false)})}
  cube(Q,S,.42,.5,.76,.79,3.18,3.3,[14,14,16]);
  [[-.75,3.25],[-.65,3.38]].forEach(([u,s2],i)=>{const p=wp(S,u,.76,s2);Q.push({p:[p,p,p],c:[0,0,0],a:0,bias:.2,f:(g,K,it)=>{const scl=K.F/it.d,hh=.16*scl,ww=.068*scl;const gr=g.createLinearGradient(it.cx-ww/2,0,it.cx+ww/2,0);gr.addColorStop(0,'#0b2a12');gr.addColorStop(.5,i?'#2fd05a':'#28b84f');gr.addColorStop(1,'#0b2a12');g.fillStyle=gr;g.fillRect(it.cx-ww/2,it.cy-hh,ww,hh);g.fillStyle='#c8c8c8';g.fillRect(it.cx-ww/2,it.cy-hh,ww,hh*.08);g.fillStyle='#111';g.font=`700 ${hh*.22|0}px Anton`;g.textAlign='center';g.fillText('Z',it.cx,it.cy-hh*.4)}})});
  // tira LED morada tras el escritorio
  lineItem(Q,[wp(S,-1.25,.78,3.74),wp(S,0,.78,3.74),wp(S,1.25,.78,3.74)],red?'rgba(255,40,60,1)':'rgba(190,80,255,1)',.012,{raw:1});
  if(!day){const lp=wp(S,0,.8,3.74);Q.push({p:[lp,lp,lp],c:[0,0,0],a:0,bias:.1,f:(g,K,it)=>glowAt(g,it.cx,it.cy,K.F*1.4/it.d,red?[255,40,60]:[170,70,255],.35)})}
  // ventana con persianas, pósters y estante
  {const P=tq4(wp(S,-1.65,2.25,3.79),wp(S,-.55,2.25,3.79),wp(S,-1.65,1.2,3.79));Q.push({p:[P[0],P[1],P[3],P[2]],c:[0,0,0],a:0,bias:.05,f:(g,K)=>texQuad(g,K,P,200,200,windowTex(t,day),false)})}
  wallThing(Q,S,-1,w,1.6,2.3,1.35,2.25,[30,30,40],120,170,posterTex);wallThing(Q,S,1,w,2.3,2.9,1.4,2.2,[30,20,24],110,150,poster2);
  cube(Q,S,-1.9,-1.62,1.55,1.58,2.0,2.9,[30,26,22]);[[2.1,[200,60,60]],[2.4,[60,140,220]],[2.7,[230,200,80]]].forEach(([s2,c])=>cube(Q,S,-1.84,-1.72,1.58,1.72,s2,s2+.1,c));
  // la silla con el jugador
  if(!o.noPlayer){const ch=wp(S,o.chairU??0,0,2.35);Q.push({p:[ch,[ch[0],1.35,ch[2]],[ch[0]+.01,.6,ch[2]]],c:[0,0,0],a:0,bias:.7,f:(g,K,it)=>{const a=K.P(...ch);if(!a)return;const sc=K.F/a[2];g.save();g.filter='blur(6px)';g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.ellipse(a[0],a[1],sc*.42,sc*.1,0,0,7);g.fill();g.restore();playerBack(g,a[0],a[1],K.F*1.3/a[2],{empty:o.emptyChair,hs:red?[255,40,60]:[170,70,255],rim:day?[255,220,170]:[90,190,255]})}})}
  // la figura en la puerta
  if(o.fig){const fp=wp(S,2.05,0,1.35);Q.push({p:[fp,[fp[0],1.9,fp[2]],[fp[0]+.01,1,fp[2]]],c:[0,0,0],a:0,bias:.3,f:(g,K,it)=>{const a=K.P(...fp);if(!a)return;const sc=K.F/a[2];g.save();g.globalAlpha=o.fig;g.filter='blur(5px)';g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.ellipse(a[0],a[1],sc*.32,sc*.07,0,0,7);g.fill();g.filter='none';doppel(g,a[0],a[1],K.F*1.95/a[2],t,{eyes:.95});g.restore()}})}
  const K=cam3(cam);drawWorld(g,K,Q,env);
  if(day){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x0=-200+i*150+Math.sin(t*.2)*10;const gr=g.createLinearGradient(x0,0,x0+400,H);gr.addColorStop(0,'rgba(255,220,160,.07)');gr.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x0,0);g.lineTo(x0+60,0);g.lineTo(x0+460,H);g.lineTo(x0+400,H);g.fill()}
    for(let i=0;i<60;i++){const px=(hash(i)*W+t*8*(hash(i*3)-.5)*4+W)%W,py=(hash(i*7)*H+t*(6+hash(i)*8))%H;g.fillStyle='rgba(255,240,210,.35)';g.fillRect(px,py,2,2)}g.restore()}
  return K}
// ---------- el mundo del juego en primera persona ----------
const GTREES=[...Array(90)].map((_,i)=>({x:(hash(i*3.1)-.5)*44,z:4+hash(i*7.7)*60,h:8+hash(i*5.3)*7})).filter(tr=>Math.abs(tr.x)>1.4||tr.z>22).sort((a,b)=>b.z-a.z);
function gameWorld(g,t,ks){const K=cam3({x:0,y:1.65+Math.sin(t*1.1)*.006,z:0,yaw:Math.sin(t*.35)*.004,pitch:.0,F:900});
  const s=g.createLinearGradient(0,0,0,H*.55);s.addColorStop(0,'#03060c');s.addColorStop(1,'#0e1a24');g.fillStyle=s;g.fillRect(0,0,W,H);g.fillStyle='#d8e2ec';g.beginPath();g.arc(760,330,34,0,7);g.fill();glowAt(g,760,330,260,[180,200,230],.3);
  const hz=K.P(0,0,200)[1];const gg=g.createLinearGradient(0,hz,0,H);gg.addColorStop(0,'#0f1a1c');gg.addColorStop(1,'#0a0d0a');g.fillStyle=gg;g.fillRect(0,hz,W,H-hz);
  // niebla al fondo (detrás de todo lo cercano)
  g.save();for(let i=0;i<3;i++){g.globalAlpha=.12;const off=(t*(10+i*5))%(W*1.4);g.drawImage(FOG,0,0,540,960,-off,hz-200+i*40,W*1.4,240);g.drawImage(FOG,0,0,540,960,W*1.4-off,hz-200+i*40,W*1.4,240)}g.restore();
  // sendero de tierra con hojas y hierba en los bordes
  {const pts=[[-1.3,1],[1.5,1],[1.0,45],[-.7,45]].map(([u,z])=>K.P(u,0,z));if(pts.every(Boolean)){const pg=g.createLinearGradient(0,pts[2][1],0,H);pg.addColorStop(0,'#1a1c16');pg.addColorStop(1,'#2e271c');g.fillStyle=pg;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()}
    for(let i=0;i<220;i++){const z=1.5+hash(i*3.3)*30,u=(hash(i*7.7)-.5)*3.4,p=K.P(u,0,z);if(!p)continue;const sc=K.F/p[2];g.fillStyle=`rgba(${60+hash(i)*40|0},${40+hash(i*2)*25|0},${20},${.5*(1-z/32)})`;g.beginPath();g.ellipse(p[0],p[1],sc*.05,sc*.02,hash(i)*3,0,7);g.fill()}
    g.strokeStyle='#0d160f';g.lineCap='round';for(let i=0;i<160;i++){const z=1.5+hash(i*5.1)*28,sd=hash(i*9)>.5?1:-1,u=sd*(1.1+hash(i*4)*2.5),p=K.P(u,0,z);if(!p)continue;const sc=K.F/p[2];g.lineWidth=Math.max(1,sc*.012);for(let k=0;k<3;k++){g.beginPath();g.moveTo(p[0]+k*sc*.02,p[1]);g.quadraticCurveTo(p[0]+k*sc*.02+sc*.02,p[1]-sc*.12,p[0]+(k-1)*sc*.05,p[1]-sc*(.2+hash(i+k)*.15));g.stroke()}}}
  // figura: se acerca a saltos cuando nadie la mira
  const jumps=[[0,12],[1.7,9],[3.3,6.6],[4.8,4.6]];let fz=12;jumps.forEach(([tt,z])=>{if(ks>=tt)fz=z});const fx=.35+Math.sin(ks*.4)*.05;
  const objs=GTREES.map(tr=>({z:tr.z,d:()=>{const p=K.P(tr.x,0,tr.z);if(!p)return;const sc=K.F/p[2],hh=tr.h*sc,X0=p[0]-hh*.2,Y0=p[1]-hh;g.drawImage(PINE_G,X0,Y0,hh*.4,hh);g.globalAlpha=clamp(1-Math.exp(-p[2]*.07));g.drawImage(PINE_GF,X0,Y0,hh*.4,hh);g.globalAlpha=1}}));
  objs.push({z:fz,d:()=>{const p=K.P(fx,0,fz);if(!p)return;const sc=K.F/p[2];g.save();g.globalCompositeOperation='lighter';g.translate(p[0],p[1]);g.scale(1,.25);const lg=g.createRadialGradient(0,0,2,0,0,sc*1.2);lg.addColorStop(0,'rgba(255,245,215,.22)');lg.addColorStop(1,'rgba(255,245,215,0)');g.fillStyle=lg;g.fillRect(-sc*1.2,-sc*1.2,sc*2.4,sc*2.4);g.restore();g.save();g.filter='blur(4px)';g.fillStyle='rgba(0,0,0,.7)';g.beginPath();g.ellipse(p[0]+sc*.08,p[1],sc*.35,sc*.06,0,0,7);g.fill();g.restore();doppel(g,p[0],p[1],K.F*1.85/p[2],t,{tag:1,eyes:.95});g.fillStyle=`rgba(14,22,26,${clamp(1-Math.exp(-p[2]*.06))*.8})`}});
  objs.sort((a,b)=>b.z-a.z).forEach(o=>o.d());
  // linterna
  const tx=W*.5,ty=H*.56,tg=g.createRadialGradient(tx,ty,30,tx,ty,620);tg.addColorStop(0,'rgba(255,250,220,.28)');tg.addColorStop(.5,'rgba(255,250,220,.08)');tg.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=tg;g.fillRect(0,0,W,H);g.restore();
  const vg=g.createRadialGradient(tx,ty,300,tx,ty,1100);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.8)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  // HUD del juego
  g.save();g.fillStyle='rgba(255,255,255,.85)';g.fillRect(W/2-2,H/2-2,4,4);g.font='700 26px Inter';g.fillStyle='rgba(10,14,20,.6)';g.fillRect(40,1500,380,120);g.fillStyle='#eef3f6';g.fillText('SALUD',60,1540);g.fillText('ENERGÍA',60,1595);
  g.fillStyle='#1c2a24';g.fillRect(200,1522,200,20);g.fillStyle='#3fd06b';g.fillRect(200,1522,170,20);g.fillStyle='#2a2618';g.fillRect(200,1577,200,20);g.fillStyle='#e2c442';g.fillRect(200,1577,120,20);
  const mx=W-170,my=1540;g.fillStyle='rgba(10,14,20,.65)';g.beginPath();g.arc(mx,my,110,0,7);g.fill();g.strokeStyle=TEAL+'88';g.lineWidth=3;g.stroke();g.fillStyle=TEAL;g.beginPath();g.moveTo(mx,my-14);g.lineTo(mx-10,my+10);g.lineTo(mx+10,my+10);g.fill();
  g.fillStyle=RED;g.beginPath();g.arc(mx+fx*8,my-fz*5.5,8,0,7);g.fill();g.fillStyle='#eef3f6';g.font='600 22px Inter';g.textAlign='center';g.fillText('LINTERNA 23%',mx,my+150);
  micIcon(g,90,1700,34,'#9fb0bc',true);g.textAlign='left';g.fillStyle='#9fb0bc';g.font='600 24px Inter';g.fillText('MICRÓFONO SILENCIADO',120,1710);g.restore();
  g.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1)}
const PINE=(()=>{const [c,x]=OFF(300,800);x.fillStyle='#000';for(let i=0;i<22;i++){const y=60+i*32,w=20+i*6.2;x.beginPath();x.moveTo(150,y-30);x.lineTo(150-w,y+22+hash(i)*8);for(let k=0;k<5;k++)x.lineTo(150-w+k*w*.4,y+16+(k%2)*10);x.lineTo(150+w,y+22);x.fill()}x.fillRect(142,720,16,80);return c})();
const tintC=(src,col)=>{const [c,x]=OFF(src.width,src.height);x.drawImage(src,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return c};
const PINE_G=tintC(PINE,'#0b1512'),PINE_GF=tintC(PINE,'#1c2a30');

// ---------- escenas ----------
const camRoom=(t,z,o={})=>({x:(o.x||0)+Math.sin(t*.4)*.02,y:(o.y??1.42)+Math.sin(t*1.2)*.004,z,yaw:(o.yaw||0)+Math.sin(t*.3)*.01,pitch:o.pitch??-.03,F:o.F||820});
const SC={
 lobby:(g,t,ks)=>roomWorld(g,t,camRoom(t,.25+ks*.06,{x:-.7,yaw:.24,pitch:-.06}),{screen:'lobby'}),
 r1:(g,t,ks)=>roomWorld(g,t,camRoom(t,2.24+ks*.012,{x:.02,y:1.19,pitch:-.01,F:900}),{screen:'voice',k:ks,noPlayer:1}),
 r2:(g,t,ks)=>roomWorld(g,t,camRoom(t,2.22+ks*.01,{y:1.19,pitch:-.01,F:900}),{screen:'tab',k:ks,noPlayer:1}),
 r3:(g,t,ks)=>gameWorld(g,t,ks),
 r4:(g,t,ks)=>{const bl=ks>3.6;roomWorld(g,t,camRoom(t,.55+ks*.07,{x:.48,y:1.52,yaw:-.1,pitch:-.07,F:860}),{screen:bl?'black':'mic',k:ks,red:1,chairU:-.08})},
 r5:(g,t,ks)=>roomWorld(g,t,camRoom(t,sm(1.2,2.22,(ks-1.2)/2.6),{y:sm(1.5,1.2,(ks-1.2)/2.6),pitch:sm(-.07,-.01,(ks-1.2)/2.6),F:880}),{screen:'save',k:ks,day:1,noPlayer:1}),
 lobbyend:(g,t,ks)=>roomWorld(g,t,camRoom(t,.2,{x:-.6,yaw:sm(.15,.95,(ks-.6)/2.2),pitch:-.03}),{screen:'lobby2',fig:clamp((ks-1.2)/1.2)})};
window.GLITCH=(t,L,k)=>{if(L.scene==='r3'){const ks=t-T0('r3');if([1.7,3.3,4.8].some(j=>ks>j-.05&&ks<j+.18))return .55}if(L.scene==='r4'){const ks=t-T0('r4');if(ks>3.55&&ks<3.85)return .7}return 0};
window.NOZOOM=['r3'];
window.EXTRA_CUES=[[0,'zone',{kind:'room',end:T0('r3')}],[T0('r3'),'zone',{kind:'game',end:T0('r4')}],[T0('r4'),'zone',{kind:'room',end:T0('r5')}],[T0('r5'),'zone',{kind:'morning',end:T0('lobbyend')}],[T0('lobbyend'),'zone',{kind:'room',end:TL.dur}],
  [.4,'notify'],[1.6,'whisper',{end:4.6}],[T0('r1')+.2,'whisper',{end:T0('r1')+3.4}],[T0('r2')+2.4,'click'],[T0('r2')+3.4,'click'],[T0('r2')+4.0,'error'],
  ...[1.7,3.3,4.8].map(j=>[T0('r3')+j,'steps',{end:T0('r3')+j+.35,rate:9}]),[T0('r3')+.5,'heart',{end:TE('r3'),bpm0:70,bpm1:120}],
  [T0('r4')+.4,'feedback',{end:T0('r4')+3.5}],[T0('r4')+3.6,'hit'],[T0('r4')+3.65,'whisper',{end:T0('r4')+5.6}],[T0('r5')+2.6,'click'],[T0('lobbyend')+.3,'notify'],[T0('lobbyend')+1.4,'whisper',{end:TE('lobbyend')}]];
// portada: texto abajo para que se vean los ojos de la figura en la puerta
function COVER(g){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,H);const gr=g.createLinearGradient(0,H*.55,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=gr;g.fillRect(0,H*.55,W,H*.45);big(g,'SERVIDOR',1060,190,1);big(g,'*VACÍO*',1280,220,1)}
