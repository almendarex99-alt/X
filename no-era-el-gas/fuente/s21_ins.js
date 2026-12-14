// ================== INSERTOS ==================
// real1/real2 (RECREACIÓN): la carta de la «señora H.» (1921) y el dibujo de la casa con la caldera que perdía monóxido.
// setup (ficción): el anuncio del estudio en el móvil, con la foto del piso y la caldera vieja.
const LTW=900,LTH=1300;let LETTER=null;
const LET_LINES=['Nos mudamos a una casa grande y vieja,','que llevaba años vacía.','','De noche oíamos pasos en las habitaciones','y el sonido de unas campanillas.','','Por las mañanas, todos con dolor de cabeza.','Los niños, pálidos y sin fuerzas.','','Empecé a ver a gente que no estaba:','un hombre y una mujer, de pie,','mirándome desde la puerta.'];
const LET_Y0=300,LET_LH=62;
function buildLetter(){if(LETTER)return;const [c,x]=OFF(LTW,LTH);paperClip(x,LTW,LTH,'rgb(232,222,198)',411);x.textAlign='left';
  x.fillStyle='rgba(40,30,22,.85)';x.font='700 30px Bask';x.fillText('CASO CLÍNICO',80,110);x.font='italic 400 26px Bask';x.fillStyle='rgba(50,40,30,.75)';x.fillText('Carta de la señora H. (fragmento)',80,150);
  x.fillStyle='rgba(40,30,22,.45)';x.fillRect(80,172,LTW-160,2);
  x.font='400 29px Bask';x.fillStyle='rgba(32,26,20,.9)';LET_LINES.forEach((l,i)=>{if(l)x.fillText(l,80,LET_Y0+i*LET_LH)});
  fakeText(x,80,LET_Y0+LET_LINES.length*LET_LH+40,LTW-160,4,44,421,null,'rgba(40,32,24,.32)');LET_ULX=LET_UL.map(([li,pre,w,s0])=>[li,x.measureText(pre).width,x.measureText(pre+w).width,s0]);LETTER=c}
// las palabras que se subrayan: [línea, desde, hasta, inicio (u)]
const LET_UL=[[3,'De noche ','oíamos pasos',5.4],[6,'Por las mañanas, todos con ','dolor de cabeza',7.1],[9,'Empecé a ver a ','gente que no estaba',8.5]];let LET_ULX=null;
function letterShot(g,t){const u=t-LT(1);tableBG(ins);buildLetter();const k=ez(u,0,9.8);
  const fy=lerp(LTH*.36,LTH*.62,ez(u,3.0,9.6)),s=lerp(1.02,1.34,ez(u,0,9.8));
  ins.save();insXf(ins,LTW/2,fy,W/2,H*.53,s,lerp(-.03,-.012,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(LETTER,0,0);ins.shadowColor='transparent';
  const pen='rgba(150,24,20,.9)';writeOn(ins,'1921',690,112,seg01(u,1.6,2.4),'700 54px Hand',pen,1,431);
  LET_ULX.forEach(([li,a,b,s0],j)=>{const y=LET_Y0+li*LET_LH+10;const pts=[];for(let i=0;i<=24;i++)pts.push([lerp(80+a,80+b,i/24),y+Math.sin(i*.9+j)*2.2]);penPath(ins,pts,seg01(u,s0,s0+.7),pen,4.5)});
  stampTxt(ins,640,1215,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.65,sep:.08,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'ESTADOS UNIDOS · 1921'}}
// ---------- el dibujo de la casa: la caldera del sótano y el gas que sube ----------
const HSW=900,HSH=1360;let HOUSE=null;
function buildHouse(){if(HOUSE)return;const [c,x]=OFF(HSW,HSH);paperClip(x,HSW,HSH,'rgb(236,234,226)',441);
  const ink='rgba(30,30,40,.85)';x.strokeStyle=ink;x.lineWidth=5;x.lineJoin='round';x.lineCap='round';
  // la casa (dos plantas y el sótano), dibujada a mano alzada
  const wob=(pts,s)=>{x.beginPath();pts.forEach((p,i)=>{const q=[p[0]+(hash(s+i)-.5)*5,p[1]+(hash(s+i*1.7)-.5)*5];i?x.lineTo(...q):x.moveTo(...q)});x.stroke()};
  wob([[150,460],[450,230],[750,460]],1);wob([[180,450],[180,1090],[720,1090],[720,450]],2);wob([[180,700],[720,700]],3);wob([[180,920],[720,920]],4);
  x.setLineDash([14,10]);wob([[120,1090],[780,1090]],5);x.setLineDash([]);wob([[180,1090],[180,1250],[720,1250],[720,1090]],6);
  // camas y figuras
  x.lineWidth=4;wob([[230,670],[400,670],[400,640],[230,640],[230,670]],7);wob([[500,890],[660,890],[660,860],[500,860],[500,890]],8);
  x.beginPath();x.arc(560,560,22,0,7);x.stroke();wob([[560,582],[560,660]],9);x.beginPath();x.arc(300,800,22,0,7);x.stroke();wob([[300,822],[300,900]],10);
  // la caldera (el horno) en el sótano y su tubo
  x.lineWidth=5;wob([[300,1235],[300,1130],[420,1130],[420,1235]],11);x.beginPath();x.arc(360,1190,22,0,7);x.stroke();wob([[400,1130],[400,1060],[480,1020],[480,930]],12);
  x.font='700 34px Hand';x.fillStyle=ink;x.textAlign='left';x.fillText('caldera',440,1215);
  x.font='700 30px Inter';x.fillStyle='rgba(30,30,40,.8)';x.fillText('LA CASA (1912)',80,120);x.font='26px Inter';x.fillStyle='rgba(30,30,40,.6)';x.fillText('Dibujo del caso · sin escala',80,156);HOUSE=c}
function houseShot(g,t){const u=t-LT(2);tableBG(ins);buildHouse();const k=ez(u,0,7.4);
  ins.save();insXf(ins,HSW/2,lerp(lerp(HSH*.62,HSH*.52,ez(u,0,4.6)),HSH*.36,ez(u,3.9,4.7)),W/2,H*.55,lerp(1.0,1.12,k),lerp(-.02,-.008,k));ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(HOUSE,0,0);ins.shadowColor='transparent';
  const red='rgba(170,26,22,.92)',ink='rgba(30,30,40,.88)';
  // el rodeo a la caldera
  {const pts=[];for(let i=0;i<=40;i++){const a=-1.2+i/40*6.9;pts.push([360+Math.cos(a)*(110+i*.4),1185+Math.sin(a)*(80+i*.3)])}penPath(ins,pts,seg01(u,.2,1.1),red,5)}
  // el gas que sube por la casa
  [[470,1000,560,620],[350,1060,300,760],[600,1060,640,560],[260,1060,230,520]].forEach(([x0,y0,x1,y1],i)=>{const s0=1.0+i*.35,kk=seg01(u,s0,s0+1.1);if(kk<=0)return;ins.save();ins.setLineDash([12,10]);
    const pts=[];for(let j=0;j<=20;j++){const f=j/20;pts.push([lerp(x0,x1,f)+Math.sin(f*7+i)*16,lerp(y0,y1,f)])}penPath(ins,pts,kk,'rgba(90,90,100,.85)',4);ins.restore();
    if(kk>.95){const a=pts[19],b=pts[20],an=Math.atan2(b[1]-a[1],b[0]-a[0]);ins.strokeStyle='rgba(90,90,100,.85)';ins.lineWidth=4;ins.beginPath();ins.moveTo(b[0]-Math.cos(an-.5)*22,b[1]-Math.sin(an-.5)*22);ins.lineTo(b[0],b[1]);ins.lineTo(b[0]-Math.cos(an+.5)*22,b[1]-Math.sin(an+.5)*22);ins.stroke()}});
  writeOn(ins,'CO',770,820,seg01(u,1.9,2.3),'700 64px Hand',red,1,451);
  writeOn(ins,'monóxido de carbono',470,1000-24,seg01(u,1.2,2.3),'700 34px Hand',red,1,452);
  writeOn(ins,'no se ve · no huele',80,1318,seg01(u,2.9,3.9),'700 44px Hand',ink,1,453);
  // al final: arreglada, y los fantasmas tachados
  writeOn(ins,'ARREGLADA →',80,250,seg01(u,4.6,5.3),'700 46px Hand',red,1,454);writeOn(ins,'se acabaron',360,250,seg01(u,5.4,5.9),'700 46px Hand',red,1,455);
  writeOn(ins,'los «fantasmas»',360,300,seg01(u,5.8,6.4),'700 46px Hand',red,1,456);
  [[560,560],[300,800]].forEach(([cx,cy],i)=>{const kk=seg01(u,6.0+i*.2,6.4+i*.2);penPath(ins,[[cx-50,cy-60],[cx+50,cy+110]],kk,red,6);penPath(ins,[[cx+50,cy-60],[cx-50,cy+110]],seg01(u,6.15+i*.2,6.55+i*.2),red,6)});
  stampTxt(ins,640,1290,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.6,sep:.04,soft:.8,con:1.1});SHOT={kind:'ins',label:'RECREACIÓN',sub:'ERA LA CALDERA'}}
// ---------- el anuncio en el móvil: la foto del estudio (con la caldera vieja) ----------
const PCAM=Object.assign({x:1.48,y:1.6,z:.32},aimCam({x:1.48,y:1.6,z:.32},[-.4,.95,3.4],640));
const [PH,phx]=OFF(1080,720),[SCR,scx]=OFF(720,1480);let PHOTO_OK=false;
function buildPhoto(){if(PHOTO_OK)return;const rs=sBase({ir:0,sun:1,amb:.36,boiler:'old',det:{where:'none'},t:0});world3DS(rcx,rs,{cam:PCAM});
  phx.filter='saturate(1.12) contrast(1.05) brightness(1.06)';phx.drawImage(RC,0,600,1080,720,0,0,1080,720);phx.filter='none';PHOTO_OK=true}
function drawScreen(u){const x=scx;x.fillStyle='#f4f4f2';x.fillRect(0,0,720,1480);
  x.fillStyle='#111';x.font='600 26px Inter';x.textAlign='left';x.fillText('18:22',36,48);x.textAlign='right';x.fillText('4G  83 %',684,48);
  x.fillStyle='#fff';x.fillRect(0,70,720,84);x.fillStyle='#222';x.font='600 30px Inter';x.textAlign='left';x.fillText('←   Anuncio',30,124);x.textAlign='right';x.fillText('♡   ⋮',690,124);
  x.drawImage(PH,0,154,720,480);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(600,592,96,32);x.fillStyle='#fff';x.font='600 20px Inter';x.textAlign='center';x.fillText('1/12',648,615);
  x.textAlign='left';x.fillStyle='#111';x.font='700 54px Inter';x.fillText('390 €/mes',36,712);
  x.font='600 32px Inter';x.fillStyle='#222';x.fillText('Estudio en el centro · Burgos',36,764);
  x.font='500 26px Inter';x.fillStyle='#555';x.fillText('30 m²  ·  1 habitación  ·  4ª planta sin ascensor',36,810);
  x.fillStyle='#e9e9e4';x.fillRect(36,840,648,2);
  x.fillStyle='#333';x.font='500 27px Inter';['Edificio de 1962. Amueblado.','Calefacción y agua caliente con','caldera de gas propia (original).','Ideal para una persona.'].forEach((l,i)=>x.fillText(l,36,894+i*44));
  x.fillStyle='#e9e9e4';x.fillRect(36,1080,648,2);x.fillStyle='#777';x.font='500 24px Inter';x.fillText('Publicado hace 3 días · Particular',36,1126);
  x.fillStyle='#2f6f4f';rr(x,36,1330,648,96,48);x.fill();x.fillStyle='#fff';x.font='700 34px Inter';x.textAlign='center';x.fillText('Contactar',360,1390)}
function listingShot(g,t){const u=t-LT(3);buildPhoto();drawScreen(u);tableBG(ins);
  // la foto: de toda la pantalla al detalle de la caldera (en la foto, el estudio a la derecha)
  const k=ez(u,1.9,4.6),s=lerp(.98,2.4,k),fx=lerp(360,BOIL_PH[0]-40,k),fy=lerp(700,BOIL_PH[1]+40,k);
  ins.save();insXf(ins,fx,fy,W/2,H*.53,s,lerp(-.02,0,k));ins.shadowColor='rgba(0,0,0,.75)';ins.shadowBlur=50;ins.shadowOffsetY=18;ins.fillStyle='#0c0c0e';rr(ins,-26,-26,772,1532,64);ins.fill();ins.shadowColor='transparent';ins.drawImage(SCR,0,0);
  // el círculo a la caldera (en la foto)
  const kc=seg01(u,3.4,4.3);if(kc>0){const pts=[];for(let i=0;i<=40;i++){const a=-1.4+i/40*6.8;pts.push([BOIL_PH[0]+Math.cos(a)*(46+i*.25),BOIL_PH[1]+Math.sin(a)*(70+i*.2)])}penPath(ins,pts,kc,'rgba(224,22,43,.92)',6)}
  ins.restore();lamp(ins);vhsPass(g,INS,t,{sat:.85,sep:0,soft:.6,con:1.06,noise:.08});SHOT={kind:'ins',label:'EL ANUNCIO',sub:'OCTUBRE DE 2026'}}
// la caldera en coordenadas de la pantalla del móvil
const BOIL_PH=(()=>{const K=cam3(PCAM),p=K.P(BOIL.xc,1.68,BOIL.z0);if(!p)return [500,330];return [p[0]/1080*720,154+(p[1]-600)/720*480]})();
