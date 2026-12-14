// ================== INSERTOS: el artículo de 1998 y la recreación de la onda de 19 Hz ==================
const [PH10,ph10]=OFF(W,H);
const pr10=(i,s=0)=>hash(i*12.9898+s*78.233);
function paperBase(x,w,h,seed,tone=[236,232,218]){x.fillStyle=rgbm(tone,1);x.fillRect(0,0,w,h);
  for(let i=0;i<2600;i++){x.fillStyle=`rgba(0,0,0,${.02+.05*pr10(i,seed)})`;x.fillRect(pr10(i,seed+1)*w,pr10(i,seed+2)*h,1+pr10(i,seed+3)*2,1)}
  const g=x.createRadialGradient(w*.5,h*.45,w*.2,w*.5,h*.5,w*.9);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(60,40,10,.18)');x.fillStyle=g;x.fillRect(0,0,w,h)}
function textLines(x,X,Y,w,n,lh,seed,col='rgba(40,40,40,.55)'){for(let i=0;i<n;i++){const ww=i%9===8?w*(.3+.4*pr10(i,seed)):w*(.92+.08*pr10(i,seed));x.fillStyle=col;let cx=X;while(cx<X+ww){const wl=10+pr10(cx*.1+i,seed)*34;x.fillRect(cx,Y+i*lh,Math.min(wl,X+ww-cx),lh*.42);cx+=wl+7}}}
// la página del artículo (fotocopia sobre la mesa)
function articleTex(){return txc('article',1300,1840,(x,w,h)=>{paperBase(x,w,h,3);
  x.fillStyle='#1b1b1b';x.textAlign='center';x.font='600 30px EBG';x.fillText('JOURNAL OF THE SOCIETY FOR PSYCHICAL RESEARCH',w/2,120);
  x.font='italic 26px EBG';x.fillText('Vol. 62, No. 851 · April 1998',w/2,162);x.fillRect(120,190,w-240,3);
  x.font='700 78px EBG';x.fillText('THE GHOST IN THE MACHINE',w/2,300);
  x.font='500 34px EBG';x.fillText('by VIC TANDY and TONY R. LAWRENCE',w/2,370);
  textLines(x,130,440,w-260,6,34,5,'rgba(30,30,30,.5)');
  textLines(x,110,700,520,22,31,7);textLines(x,w-630,700,520,9,31,9);
  // figura 1: el laboratorio visto desde arriba, el extractor en una pared y la onda estacionaria con el máximo en el centro (donde estaba su mesa)
  const fx=w-640,fy=1000,fw=540,fh=420;x.strokeStyle='#222';x.lineWidth=3;x.strokeRect(fx,fy,fw,fh);
  x.fillStyle='#ddd8c8';x.fillRect(fx+fw-30,fy+150,26,120);x.strokeRect(fx+fw-30,fy+150,26,120);x.font='18px Inter';x.textAlign='center';x.fillStyle='#222';x.fillText('extractor',fx+fw-60,fy+140);
  x.strokeStyle='#333';x.lineWidth=2.5;x.beginPath();for(let i=0;i<=200;i++){const k=i/200,X=fx+20+k*(fw-60),A=Math.sin(Math.PI*k)*120;x.lineTo(X,fy+fh/2-A)}x.stroke();
  x.beginPath();for(let i=0;i<=200;i++){const k=i/200,X=fx+20+k*(fw-60),A=Math.sin(Math.PI*k)*120;x.lineTo(X,fy+fh/2+A)}x.stroke();
  x.fillStyle='#b9a77e';x.fillRect(fx+fw/2-50,fy+fh/2-28,100,56);x.strokeRect(fx+fw/2-50,fy+fh/2-28,100,56);x.fillStyle='#222';x.fillText('mesa',fx+fw/2,fy+fh/2+6);
  x.font='italic 22px EBG';x.textAlign='left';x.fillText('Fig. 1. Onda estacionaria en el laboratorio.',fx,fy+fh+34);
  textLines(x,110,1400,w-220,12,31,11);x.font='22px EBG';x.textAlign='center';x.fillStyle='#333';x.fillText('360',w/2,h-50)})}
function photoGrade(g,t,flashAt){const k=t-flashAt;if(k>=0&&k<.25){g.fillStyle=`rgba(255,255,255,${.85*(1-k/.25)})`;g.fillRect(0,0,W,H)}
  const vg=g.createRadialGradient(W*.5,H*.45,H*.15,W*.5,H*.5,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.62)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
function articleShot(g,t){const k=t-LT(1),T=articleTex();g.fillStyle='#16110c';g.fillRect(0,0,W,H);
  // la mesa: madera oscura con la luz del flexo
  const lg=g.createRadialGradient(W*.55,H*.4,50,W*.55,H*.45,H*.8);lg.addColorStop(0,'rgba(120,86,50,.9)');lg.addColorStop(1,'rgba(20,14,8,1)');g.fillStyle=lg;g.fillRect(0,0,W,H);
  // encuadre: arriba (la cabecera, "1998") → abajo a la derecha (la figura)
  const m=ez(k,2.6,6.0),sc=lerp(.82,1.3,m)+.03*k/7,cx=lerp(650,930,m),cy=lerp(560,1180,m);
  g.save();g.translate(W/2,H*.5);g.rotate(-.035);g.scale(sc,sc);g.translate(-cx,-cy);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.drawImage(T,0,0);g.shadowBlur=0;
  // a boli rojo: círculo en "1998", subrayado de los autores, "≈ 19 Hz" junto a la figura
  g.strokeStyle='rgba(190,20,20,.85)';g.lineWidth=5;g.lineCap='round';
  const c1=clamp((k-.25)/.8);if(c1>0){g.beginPath();g.ellipse(818,153,98,30,-.04,-.4,-.4+c1*Math.PI*2.1);g.stroke()}
  const c2=clamp((k-1.85)/.7);if(c2>0){g.beginPath();g.moveTo(400,384);g.lineTo(400+520*c2,386+4*c2);g.stroke()}
  const c3=clamp((k-3.6)/.9);if(c3>0){g.font='italic 700 50px EBG';g.fillStyle='rgba(190,20,20,.9)';g.save();g.beginPath();g.rect(680,1010,300*c3,80);g.clip();g.fillText('≈ 19 Hz',690,1062);g.restore();
    if(c3>.6){const a=(c3-.6)/.4;g.beginPath();g.moveTo(880,1050);g.lineTo(lerp(880,915,a),lerp(1050,1084,a));g.stroke()}}
  g.restore();photoGrade(g,t,LT(1));cctvPostLite(g,t);SHOT={kind:'photo',label:'ARCHIVO',sub:'J. SOC. PSYCH. RES. · 1998'}}
function cctvPostLite(g,t){const fi=Math.floor(t*25);g.save();g.globalAlpha=.1;g.globalCompositeOperation='overlay';g.drawImage(NZ10[fi%4],0,0,230,420,0,0,W,H);g.restore()}
// ---------- la recreación: osciloscopio (19 Hz), el oído no llega, el ojo resuena, la figura en el rabillo ----------
function sevenSeg(x,str,X,Y,s,on='#ff3a22',off='rgba(80,12,8,.5)'){const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};let cx=X;
  for(const ch of str){if(ch==='.'||ch===','){x.fillStyle=on;x.beginPath();x.arc(cx-s*.12,Y+s*1.9,s*.12,0,7);x.fill();continue}
    const segs=SEG[ch]||'';const P={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[0,2,1,2],e:[0,1,0,2],f:[0,0,0,1],g:[0,1,1,1]};
    for(const k in P){const [a,b,c,d]=P[k];x.strokeStyle=segs.includes(k)?on:off;x.lineWidth=s*.2;x.lineCap='round';x.beginPath();x.moveTo(cx+a*s,Y+b*s);x.lineTo(cx+c*s,Y+d*s);x.stroke()}cx+=s*1.6}}
function scopeShot(g,t){const k=t-LT(2);g.fillStyle='#0b0b0b';g.fillRect(0,0,W,H);
  if(k<3.75){// el osciloscopio: rejilla verde, la traza, y el frecuencímetro
    const X0=120,Y0=700,SW=840,SH=540;g.fillStyle='#2a2b2c';rr(g,X0-60,Y0-60,SW+120,SH+280,30);g.fill();g.fillStyle='#050a06';g.fillRect(X0,Y0,SW,SH);
    g.strokeStyle='rgba(80,200,120,.22)';g.lineWidth=2;for(let i=0;i<=10;i++){g.beginPath();g.moveTo(X0+i*SW/10,Y0);g.lineTo(X0+i*SW/10,Y0+SH);g.stroke()}for(let j=0;j<=8;j++){g.beginPath();g.moveTo(X0,Y0+j*SH/8);g.lineTo(X0+SW,Y0+j*SH/8);g.stroke()}
    // 5 ms/div → 50 ms en pantalla: ~0,95 ciclos a 19 Hz; la traza tiembla un poco
    g.save();g.shadowColor='rgba(120,255,160,.9)';g.shadowBlur=18;g.strokeStyle='rgba(170,255,190,.95)';g.lineWidth=5;g.beginPath();
    for(let i=0;i<=420;i++){const tt=i/420*.05*2,y=Y0+SH/2-Math.sin(2*Math.PI*18.98*tt+k*.4)*SH*.32*(1+.02*Math.sin(i*.9+k*30));if(i)g.lineTo(X0+i/420*SW,y);else g.moveTo(X0,y)}g.stroke();g.restore();
    g.fillStyle='rgba(150,240,170,.9)';g.font='34px VT';g.fillText('CH1  0.5 V/div',X0+16,Y0+40);g.fillText('10 ms/div',X0+SW-180,Y0+40);
    // frecuencímetro de LEDs: 18.98 Hz (cuenta hasta fijarse cuando dice "diecinueve hercios")
    const fix=ez(k,1.3,2.1),val=fix<1?(10+8.98*fix+(1-fix)*hash(Math.floor(k*12))*3).toFixed(2):'18.98';
    g.fillStyle='#120606';g.fillRect(X0+130,Y0+SH+30,SW-260,170);sevenSeg(g,val,X0+190,Y0+SH+60,50);g.fillStyle='#ff6a50';g.font='bold 50px Inter';g.fillText('Hz',X0+SW-230,Y0+SH+165);
    // "no se oye": la escala del oído humano empieza en 20 Hz
    const a=ez(k,2.75,3.1);if(a>0){g.save();g.globalAlpha=a;const yy=Y0+SH-150;g.fillStyle='rgba(8,8,8,.86)';g.fillRect(X0+10,yy-80,SW-20,170);g.strokeStyle='#ddd';g.lineWidth=4;g.beginPath();g.moveTo(X0+250,yy+10);g.lineTo(X0+SW-40,yy+10);g.stroke();
      g.fillStyle='#ddd';g.font='34px VT';g.fillText('20 Hz',X0+215,yy+60);g.fillText('20.000 Hz',X0+SW-190,yy+60);g.font='38px VT';g.fillText('LO QUE OYE EL OÍDO',X0+330,yy-25);
      g.fillStyle='#ff4a3a';g.beginPath();g.arc(X0+110,yy+10,14,0,7);g.fill();g.font='40px VT';g.fillText('19 Hz',X0+62,yy-30);g.restore()}
    SHOT={kind:'scope',label:'RECREACIÓN',sub:'EXTRACTOR · 18,98 Hz'};}
  else{// el ojo: corte de perfil, vibrando · después, el campo de visión con la figura gris en el borde
    const kk=k-3.75,x=ph10;paperBase(x,W,H,21,[226,222,206]);x.textAlign='center';
    if(kk<1.5){const cx=560,cy=990,R=230,vib=Math.sin(t*19*Math.PI*2)*7*ez(kk,.15,.5);
      x.save();x.translate(vib,0);x.strokeStyle='#2a2a2a';x.lineWidth=6;x.fillStyle='rgba(180,200,220,.25)';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.stroke();
      x.beginPath();x.arc(cx-R-30,cy,90,-.95,.95);x.stroke();x.fillStyle='rgba(120,140,170,.5)';x.beginPath();x.ellipse(cx-R+60,cy,40,95,0,0,7);x.fill();x.stroke();
      x.strokeStyle='#8a3a2a';x.lineWidth=10;x.beginPath();x.arc(cx,cy,R-14,-2.3,2.3,false);x.stroke();
      x.fillStyle='#d8c080';x.strokeStyle='#2a2a2a';x.lineWidth=5;x.beginPath();x.moveTo(cx+R-12,cy-40);x.lineTo(cx+R+170,cy-55);x.lineTo(cx+R+170,cy+55);x.lineTo(cx+R-12,cy+40);x.closePath();x.fill();x.stroke();x.restore();
      x.fillStyle='#1a1a1a';x.font='600 44px EBG';x.fillText('GLOBO OCULAR',cx,cy-R-50);x.font='italic 38px EBG';x.fillText('resonancia ≈ 18 Hz',cx,cy+R+75);
      x.font='italic 26px EBG';x.fillStyle='#333';x.fillText('córnea',cx-R-70,cy-120);x.fillText('cristalino',cx-R+60,cy+150);x.fillText('retina',cx+R-20,cy-R+10);x.fillText('nervio óptico',cx+R+90,cy+100);
      x.strokeStyle='#b01a1a';x.lineWidth=6;[-1,1].forEach(s=>{const ax=cx+s*(R+40),ay=cy-R-10;x.beginPath();x.moveTo(ax-30,ay);x.lineTo(ax+30,ay);x.moveTo(ax-30,ay);x.lineTo(ax-14,ay-12);x.moveTo(ax-30,ay);x.lineTo(ax-14,ay+12);x.moveTo(ax+30,ay);x.lineTo(ax+14,ay-12);x.moveTo(ax+30,ay);x.lineTo(ax+14,ay+12);x.stroke()})}
    else{// campo de visión visto desde arriba: el centro nítido y, en el borde, la figura gris
      const vx=540,vy=1390,R=640;x.fillStyle='rgba(60,60,60,.12)';x.beginPath();x.moveTo(vx,vy);x.arc(vx,vy,R,-Math.PI/2-1.2,-Math.PI/2+1.2);x.closePath();x.fill();
      x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(vx,vy);x.arc(vx,vy,R,-Math.PI/2-.28,-Math.PI/2+.28);x.closePath();x.fill();x.strokeStyle='#444';x.lineWidth=3;x.stroke();
      x.fillStyle='#1a1a1a';x.font='italic 34px EBG';x.fillText('visión central',vx,vy-R+120);x.fillText('rabillo del ojo',vx-300,vy-120);x.beginPath();x.arc(vx,vy+18,26,0,7);x.fill();
      x.font='600 40px EBG';x.fillText('LO QUE SE VE',vx,720);
      const fg=ez(kk,1.75,2.3);if(fg>0){x.save();x.globalAlpha=fg*.9;x.filter='blur(5px)';x.fillStyle='#5d5d60';const sx=vx-380,sy=vy-330;x.beginPath();x.ellipse(sx,sy-130,22,30,0,0,7);x.fill();rr(x,sx-26,sy-98,52,130,18);x.fill();x.fillRect(sx-19,sy+24,15,100);x.fillRect(sx+4,sy+24,15,100);x.fillRect(sx-40,sy-90,12,120);x.fillRect(sx+28,sy-90,12,120);x.restore()}}
    g.drawImage(PH10,0,0);photoGrade(g,t,LT(2)+(kk<1.5?3.75:5.25));cctvPostLite(g,t);SHOT={kind:'scope',label:'RECREACIÓN',sub:'EL OJO RESUENA A ≈ 18 Hz'}}}
